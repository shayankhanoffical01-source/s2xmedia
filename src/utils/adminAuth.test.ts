import test from 'node:test';
import assert from 'node:assert/strict';
import {
  hashPassword,
  LoginRateLimiter,
  signSessionToken,
  validatePasswordStrength,
  verifyPasswordHash,
  verifySessionToken,
} from './adminAuth';

test('scrypt password hashing and verification succeed for matching password and fail otherwise', () => {
  const { salt, hash } = hashPassword('MySecureAgencyPass2026');
  assert.equal(verifyPasswordHash('MySecureAgencyPass2026', salt, hash), true);
  assert.equal(verifyPasswordHash('WrongPassword123', salt, hash), false);
});

test('HMAC session token signs, verifies, and rejects expired or tampered tokens', () => {
  const secret = 'test-signing-secret-key';
  const now = 1_700_000_000_000;
  const token = signSessionToken(
    { sid: 'sess-1', iat: now, exp: now + 60_000, mustChangePassword: true },
    secret,
  );
  const verified = verifySessionToken(token, secret, now + 1000);
  assert.ok(verified);
  assert.equal(verified.sid, 'sess-1');
  assert.equal(verified.mustChangePassword, true);

  assert.equal(verifySessionToken(token, secret, now + 61_000), null);
  assert.equal(verifySessionToken(`${token}tampered`, secret, now + 1000), null);
});

test('LoginRateLimiter locks out after 5 attempts within window and clears on success', () => {
  const limiter = new LoginRateLimiter(5, 15 * 60 * 1000);
  const t0 = 1_700_000_000_000;
  for (let i = 0; i < 5; i += 1) {
    assert.equal(limiter.check('ip-1', t0 + i * 1000).allowed, true);
    limiter.recordFailure('ip-1', t0 + i * 1000);
  }
  const blocked = limiter.check('ip-1', t0 + 10_000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSec > 0);

  limiter.clear('ip-1');
  assert.equal(limiter.check('ip-1', t0 + 10_000).allowed, true);
});

test('validatePasswordStrength enforces minimum 10 chars', () => {
  assert.ok(validatePasswordStrength('short'));
  assert.equal(validatePasswordStrength('StrongPass2026!'), null);
});
