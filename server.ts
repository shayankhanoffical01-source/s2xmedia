import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type Request, type Response } from 'express';
import {
  hashPassword,
  LoginRateLimiter,
  parseCookies,
  signSessionToken,
  timingSafeEqualStrings,
  validatePasswordStrength,
  verifyPasswordHash,
  verifySessionToken,
  type SessionPayload,
} from './src/utils/adminAuth';

const PORT = Number(process.env.PORT || 3000);
const SESSION_COOKIE_NAME = 's2x_admin_session';
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const DATA_DIR = path.resolve(process.cwd(), '.data');
const AUTH_STORE_PATH = path.join(DATA_DIR, 'admin-auth.json');

interface PersistedAdminAuth {
  salt: string;
  hash: string;
  updatedAt: string;
  source: 'bootstrap' | 'changed';
  envFingerprint?: string;
}

const rateLimiter = new LoginRateLimiter(5, 15 * 60 * 1000);
const revokedSessionIds = new Set<string>();
const activeSessionMeta = new Map<
  string,
  { issuedAt: string; expiresAt: string; ipMasked: string; userAgent: string }
>();

function getEnvInitialPassword(): string {
  return (process.env.ADMIN_INITIAL_PASSWORD || '').trim();
}

function fingerprintEnv(pw: string): string {
  return crypto.createHmac('sha256', SESSION_SECRET).update(pw).digest('hex');
}

function readStoredAuth(): PersistedAdminAuth | null {
  try {
    if (!fs.existsSync(AUTH_STORE_PATH)) return null;
    const raw = fs.readFileSync(AUTH_STORE_PATH, 'utf8');
    return JSON.parse(raw) as PersistedAdminAuth;
  } catch {
    return null;
  }
}

function writeStoredAuth(record: PersistedAdminAuth): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(AUTH_STORE_PATH, JSON.stringify(record, null, 2), { mode: 0o600 });
}

function getClientIp(req: Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim();
  }
  return req.ip || 'unknown';
}

function maskIp(ip: string): string {
  if (ip.includes('.')) {
    const parts = ip.split('.');
    return `${parts[0]}.${parts[1]}.x.x`;
  }
  return ip.slice(0, 8) + '...';
}

function isOriginSafe(req: Request): boolean {
  const origin = req.headers.origin;
  const host = (req.headers['x-forwarded-host'] || req.headers.host || '').toString().split(',')[0].trim();
  if (origin) {
    try {
      const parsed = new URL(origin);
      if (host && parsed.host === host) return true;
      if (process.env.APP_URL) {
        const appParsed = new URL(process.env.APP_URL);
        if (parsed.host === appParsed.host) return true;
      }
      return false;
    } catch {
      return false;
    }
  }
  return req.headers['x-requested-with'] === 'XMLHttpRequest';
}

function setSessionCookie(req: Request, res: Response, token: string): void {
  const isHttps =
    req.secure ||
    req.headers['x-forwarded-proto'] === 'https' ||
    (req.headers.host || '').startsWith('localhost') ||
    (req.headers.host || '').startsWith('127.0.0.1');
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`,
  ];
  if (isHttps) {
    parts.push('Secure', 'SameSite=None', 'Partitioned');
  } else {
    parts.push('SameSite=Lax');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

function clearSessionCookie(req: Request, res: Response): void {
  const isHttps =
    req.secure ||
    req.headers['x-forwarded-proto'] === 'https' ||
    (req.headers.host || '').startsWith('localhost') ||
    (req.headers.host || '').startsWith('127.0.0.1');
  const parts = [`${SESSION_COOKIE_NAME}=`, 'Path=/', 'HttpOnly', 'Max-Age=0'];
  if (isHttps) {
    parts.push('Secure', 'SameSite=None', 'Partitioned');
  } else {
    parts.push('SameSite=Lax');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

function getAuthenticatedSession(req: Request): SessionPayload | null {
  const cookies = parseCookies(req.headers.cookie);
  const token = cookies[SESSION_COOKIE_NAME];
  const payload = verifySessionToken(token, SESSION_SECRET);
  if (!payload) return null;
  if (revokedSessionIds.has(payload.sid)) return null;
  return payload;
}

function issueSession(req: Request, res: Response, mustChangePassword: boolean): SessionPayload {
  const now = Date.now();
  const payload: SessionPayload = {
    sid: crypto.randomUUID(),
    iat: now,
    exp: now + SESSION_TTL_MS,
    mustChangePassword,
  };
  const token = signSessionToken(payload, SESSION_SECRET);
  setSessionCookie(req, res, token);
  activeSessionMeta.set(payload.sid, {
    issuedAt: new Date(now).toISOString(),
    expiresAt: new Date(payload.exp).toISOString(),
    ipMasked: maskIp(getClientIp(req)),
    userAgent: (req.headers['user-agent'] || 'Unknown').slice(0, 120),
  });
  return payload;
}

function isSetupRequired(): boolean {
  const envPass = getEnvInitialPassword();
  const stored = readStoredAuth();
  return !envPass && !stored;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 's2x-media', timestamp: new Date().toISOString() });
  });

  // --- Admin Auth & Session API ---
  app.get('/api/admin/session', (req, res) => {
    const session = getAuthenticatedSession(req);
    const setupRequired = isSetupRequired();
    if (!session) {
      res.json({
        authenticated: false,
        setupRequired,
        mustChangePassword: false,
      });
      return;
    }
    const meta = activeSessionMeta.get(session.sid) || {
      issuedAt: new Date(session.iat).toISOString(),
      expiresAt: new Date(session.exp).toISOString(),
      ipMasked: maskIp(getClientIp(req)),
      userAgent: (req.headers['user-agent'] || 'Unknown').slice(0, 120),
    };
    res.json({
      authenticated: true,
      setupRequired: false,
      mustChangePassword: session.mustChangePassword,
      sessionInfo: meta,
    });
  });

  app.post('/api/admin/bootstrap', (req, res) => {
    if (!isOriginSafe(req)) {
      res.status(403).json({ error: 'Invalid request origin.' });
      return;
    }
    if (!isSetupRequired()) {
      res.status(409).json({ error: 'Admin credential is already configured.' });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const strengthErr = validatePasswordStrength(password);
    if (strengthErr) {
      res.status(400).json({ error: strengthErr });
      return;
    }
    const { salt, hash } = hashPassword(password);
    writeStoredAuth({
      salt,
      hash,
      updatedAt: new Date().toISOString(),
      source: 'bootstrap',
    });
    const session = issueSession(req, res, false);
    res.status(201).json({
      authenticated: true,
      mustChangePassword: false,
      sessionInfo: activeSessionMeta.get(session.sid),
    });
  });

  app.post('/api/admin/login', (req, res) => {
    if (!isOriginSafe(req)) {
      res.status(403).json({ error: 'Invalid request origin.' });
      return;
    }
    const ip = getClientIp(req);
    const rate = rateLimiter.check(ip);
    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSec));
      res.status(429).json({
        error: `Too many login attempts. Try again in ${Math.ceil(rate.retryAfterSec / 60)} minute(s).`,
      });
      return;
    }
    if (isSetupRequired()) {
      res.status(400).json({ error: 'Initial admin setup is required first.' });
      return;
    }

    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password) {
      res.status(400).json({ error: 'Password is required.' });
      return;
    }

    const envPass = getEnvInitialPassword();
    const stored = readStoredAuth();
    let valid = false;
    let mustChange = false;

    if (envPass) {
      const envFp = fingerprintEnv(envPass);
      // If admin changed password after this env password was set, verify stored hash
      if (stored && stored.source === 'changed' && stored.envFingerprint === envFp) {
        valid = verifyPasswordHash(password, stored.salt, stored.hash);
        mustChange = false;
      } else {
        // Configured env passcode overrides any earlier bootstrap fallback
        valid = timingSafeEqualStrings(password, envPass);
        mustChange = valid;
      }
    } else if (stored) {
      valid = verifyPasswordHash(password, stored.salt, stored.hash);
      mustChange = false;
    }

    if (!valid) {
      rateLimiter.recordFailure(ip);
      res.status(401).json({ error: 'Invalid administrator credentials.' });
      return;
    }

    rateLimiter.clear(ip);
    const session = issueSession(req, res, mustChange);
    res.json({
      authenticated: true,
      mustChangePassword: mustChange,
      sessionInfo: activeSessionMeta.get(session.sid),
    });
  });

  app.post('/api/admin/change-password', (req, res) => {
    if (!isOriginSafe(req)) {
      res.status(403).json({ error: 'Invalid request origin.' });
      return;
    }
    const session = getAuthenticatedSession(req);
    if (!session) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const currentPassword = typeof req.body?.currentPassword === 'string' ? req.body.currentPassword : '';
    const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';
    if (!currentPassword || !newPassword) {
      res.status(400).json({ error: 'Current password and new password are required.' });
      return;
    }
    const strengthErr = validatePasswordStrength(newPassword);
    if (strengthErr) {
      res.status(400).json({ error: strengthErr });
      return;
    }
    if (currentPassword === newPassword) {
      res.status(400).json({ error: 'New password must be different from your current password.' });
      return;
    }

    const envPass = getEnvInitialPassword();
    const stored = readStoredAuth();
    let currentValid = false;
    if (envPass) {
      const envFp = fingerprintEnv(envPass);
      if (stored && stored.source === 'changed' && stored.envFingerprint === envFp) {
        currentValid = verifyPasswordHash(currentPassword, stored.salt, stored.hash);
      } else {
        currentValid = timingSafeEqualStrings(currentPassword, envPass);
      }
    } else if (stored) {
      currentValid = verifyPasswordHash(currentPassword, stored.salt, stored.hash);
    }

    if (!currentValid) {
      res.status(401).json({ error: 'Current password verification failed.' });
      return;
    }

    const { salt, hash } = hashPassword(newPassword);
    writeStoredAuth({
      salt,
      hash,
      updatedAt: new Date().toISOString(),
      source: 'changed',
      envFingerprint: envPass ? fingerprintEnv(envPass) : undefined,
    });

    revokedSessionIds.add(session.sid);
    const rotated = issueSession(req, res, false);
    res.json({
      success: true,
      mustChangePassword: false,
      sessionInfo: activeSessionMeta.get(rotated.sid),
    });
  });

  app.post('/api/admin/logout', (req, res) => {
    if (!isOriginSafe(req)) {
      res.status(403).json({ error: 'Invalid request origin.' });
      return;
    }
    const session = getAuthenticatedSession(req);
    if (session) {
      revokedSessionIds.add(session.sid);
      activeSessionMeta.delete(session.sid);
    }
    clearSessionCookie(req, res);
    res.json({ success: true });
  });

  // --- SEO: robots.txt & sitemap.xml ---
  app.get('/robots.txt', (req, res) => {
    const baseUrl =
      process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
        ? process.env.APP_URL.replace(/\/+$/, '')
        : `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /admin',
        `Sitemap: ${baseUrl}/sitemap.xml`,
      ].join('\n'),
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl =
      process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
        ? process.env.APP_URL.replace(/\/+$/, '')
        : `${req.protocol}://${req.get('host')}`;
    const paths = [
      '/',
      '/about',
      '/services',
      '/portfolio',
      '/industries',
      '/offers',
      '/insights',
      '/contact',
      '/privacy-policy',
      '/terms-and-conditions',
      '/cookie-policy',
    ];
    const urls = paths
      .map(
        (p) =>
          `  <url>\n    <loc>${baseUrl}${p}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${p === '/' ? '1.0' : '0.8'}</priority>\n  </url>`,
      )
      .join('\n');
    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
    );
  });

  // --- Vite Dev Middleware or Static Production Build ---
  const isProd = process.env.NODE_ENV === 'production' && fs.existsSync(path.resolve(process.cwd(), 'dist'));
  if (!isProd) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`S2X Media server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start S2X Media server:', err);
  process.exit(1);
});
