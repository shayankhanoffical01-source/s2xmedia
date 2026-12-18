import React, { useState } from 'react';
import { ArrowLeft, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { S2XLogo } from '../../components/IconResolver';

export interface AdminSessionState {
  authenticated: boolean;
  setupRequired: boolean;
  mustChangePassword: boolean;
  sessionInfo?: {
    issuedAt: string;
    expiresAt: string;
    ipMasked: string;
    userAgent: string;
  };
}

interface AdminAuthScreenProps {
  session: AdminSessionState;
  onAuthenticated: (next: AdminSessionState) => void;
  onNavigateHome: () => void;
}

export function AdminAuthScreen({
  session,
  onAuthenticated,
  onNavigateHome,
}: AdminAuthScreenProps) {
  const { bundle } = useCms();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleBootstrap = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password.length < 10) {
      setError('Admin password must be at least 10 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/bootstrap', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        credentials: 'include',
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Setup failed.');
        return;
      }
      onAuthenticated({
        authenticated: true,
        setupRequired: false,
        mustChangePassword: false,
        sessionInfo: data.sessionInfo,
      });
    } catch {
      setError('Network error during admin setup.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        credentials: 'include',
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Invalid credentials.');
        return;
      }
      onAuthenticated({
        authenticated: true,
        setupRequired: false,
        mustChangePassword: Boolean(data.mustChangePassword),
        sessionInfo: data.sessionInfo,
      });
    } catch {
      setError('Could not verify credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleForceChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (newPassword.length < 10) {
      setError('New password must be at least 10 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('New passwords do not match.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        credentials: 'include',
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Password update failed.');
        return;
      }
      onAuthenticated({
        authenticated: true,
        setupRequired: false,
        mustChangePassword: false,
        sessionInfo: data.sessionInfo,
      });
    } catch {
      setError('Network error while updating password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col justify-between px-4 py-10">
      <div className="max-w-md w-full mx-auto flex items-center justify-between">
        <S2XLogo settings={bundle.settings} variant="primary" />
        <button
          type="button"
          onClick={onNavigateHome}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717]/70 hover:text-[#B58A3A]"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Website</span>
        </button>
      </div>

      <div className="max-w-md w-full mx-auto my-8 bg-white border border-[#171717]/10 rounded-2xl p-8 shadow-sm">
        {session.authenticated && session.mustChangePassword ? (
          <form onSubmit={handleForceChange} className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#B58A3A]/15 text-[#B58A3A] flex items-center justify-center">
                <KeyRound className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#171717]">Update Initial Password</h1>
                <p className="text-xs text-[#171717]/60">
                  Required before accessing the S2X Media Admin Workspace.
                </p>
              </div>
            </div>

            {error && (
              <div role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="admin-curr-pw" className="block text-xs font-semibold text-[#171717] mb-1.5">
                Current Initial Password
              </label>
              <input
                id="admin-curr-pw"
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#171717]/15 rounded-lg focus:outline-none focus:border-[#B58A3A]"
              />
            </div>

            <div>
              <label htmlFor="admin-new-pw" className="block text-xs font-semibold text-[#171717] mb-1.5">
                New Personal Password (10+ characters)
              </label>
              <input
                id="admin-new-pw"
                type="password"
                required
                minLength={10}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#171717]/15 rounded-lg focus:outline-none focus:border-[#B58A3A]"
              />
            </div>

            <div>
              <label htmlFor="admin-conf-pw" className="block text-xs font-semibold text-[#171717] mb-1.5">
                Confirm New Password
              </label>
              <input
                id="admin-conf-pw"
                type="password"
                required
                minLength={10}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#171717]/15 rounded-lg focus:outline-none focus:border-[#B58A3A]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-lg bg-[#171717] text-white text-sm font-semibold hover:bg-[#B58A3A] transition-colors disabled:opacity-60"
            >
              {submitting ? 'Updating...' : 'Save New Password & Enter'}
            </button>
          </form>
        ) : session.setupRequired ? (
          <form onSubmit={handleBootstrap} className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#B58A3A]/15 text-[#B58A3A] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#171717]">Claim Admin Access</h1>
                <p className="text-xs text-[#171717]/60">
                  First-run setup: set your private administrator password.
                </p>
              </div>
            </div>

            <p className="text-xs text-[#171717]/70 bg-[#FAF9F6] border border-[#D8D0C1] rounded-lg p-3 leading-relaxed">
              This form locks permanently once claimed. You can also configure{' '}
              <code className="font-mono">ADMIN_INITIAL_PASSWORD</code> in server environment
              secrets at any time.
            </p>

            {error && (
              <div role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="admin-setup-pw" className="block text-xs font-semibold text-[#171717] mb-1.5">
                Admin Password (10+ characters)
              </label>
              <input
                id="admin-setup-pw"
                type="password"
                required
                minLength={10}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter strong owner password"
                className="w-full px-3.5 py-2.5 text-sm border border-[#171717]/15 rounded-lg focus:outline-none focus:border-[#B58A3A]"
              />
            </div>

            <div>
              <label htmlFor="admin-setup-conf" className="block text-xs font-semibold text-[#171717] mb-1.5">
                Confirm Admin Password
              </label>
              <input
                id="admin-setup-conf"
                type="password"
                required
                minLength={10}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm password"
                className="w-full px-3.5 py-2.5 text-sm border border-[#171717]/15 rounded-lg focus:outline-none focus:border-[#B58A3A]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-lg bg-[#B58A3A] text-white text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
            >
              {submitting ? 'Claiming Admin Access...' : 'Set Password & Open Dashboard'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#171717] text-[#B58A3A] flex items-center justify-center">
                <Lock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#171717]">Private Admin Login</h1>
                <p className="text-xs text-[#171717]/60">
                  Authorized S2X Media owner access only.
                </p>
              </div>
            </div>

            {error && (
              <div role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="admin-login-pw" className="block text-xs font-semibold text-[#171717] mb-1.5">
                Administrator Password
              </label>
              <input
                id="admin-login-pw"
                type="password"
                required
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter administrator password"
                className="w-full px-3.5 py-2.5 text-sm border border-[#171717]/15 rounded-lg focus:outline-none focus:border-[#B58A3A]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-lg bg-[#171717] text-white text-sm font-semibold hover:bg-[#B58A3A] transition-colors disabled:opacity-60"
            >
              {submitting ? 'Verifying...' : 'Sign In to Dashboard'}
            </button>
          </form>
        )}
      </div>

      <p className="text-center text-xs text-[#171717]/50">
        S2X Media Private CMS & Lead Management · Protected by Server-Side Session Auth
      </p>
    </div>
  );
}
