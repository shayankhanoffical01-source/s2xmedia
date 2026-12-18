import React, { useState } from 'react';
import { Copy, KeyRound, LogOut, Save, Shield, Trash2, Upload } from 'lucide-react';
import {
  deleteMediaAssetAdmin,
  saveAdminDocument,
  uploadMediaToFirebaseStorage,
} from '../../lib/cmsService';
import type { MediaAsset, SiteSettings } from '../../types/cms';
import type { AdminSessionState } from './AdminAuthScreen';

const MEDIA_SLOTS = [
  'hero-desktop',
  'hero-mobile',
  'hero-bg',
  'promo-banner',
  'about',
  'service',
  'portfolio',
  'brand-logo',
  'footer',
  'general',
];

export function AdminMediaTab({
  media,
  isFirebaseAdmin,
  onRefresh,
}: {
  media: MediaAsset[];
  isFirebaseAdmin: boolean;
  onRefresh: () => Promise<void>;
}) {
  const [slot, setSlot] = useState('general');
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!isFirebaseAdmin) {
      setMsg('Connect your Google Owner account above to upload media to Firebase Storage.');
      return;
    }
    setUploading(true);
    setMsg(null);
    try {
      const asset = await uploadMediaToFirebaseStorage(file, slot);
      await onRefresh();
      setMsg(`Uploaded "${asset.name}" to Firebase Storage.`);
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleDelete = async (asset: MediaAsset) => {
    if (!isFirebaseAdmin) return;
    await deleteMediaAssetAdmin(asset);
    await onRefresh();
  };

  const copyUrl = async (url: string) => {
    await navigator.clipboard.writeText(url);
    setMsg('Asset URL copied to clipboard.');
  };

  return (
    <div className="space-y-6 text-xs">
      <div>
        <h2 className="text-xl font-bold text-[#171717]">Media Management (Firebase Storage)</h2>
        <p className="text-[#171717]/65">
          Upload images or videos persistently to Firebase Storage and copy their URLs for any section.
        </p>
      </div>

      {msg && <p className="p-3 rounded-lg bg-[#FAF9F6] border border-[#B58A3A]">{msg}</p>}

      <div className="bg-white border border-[#171717]/10 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center gap-4">
        <div>
          <label className="block font-semibold mb-1">Target Slot</label>
          <select
            value={slot}
            onChange={(e) => setSlot(e.target.value)}
            className="px-3 py-2 border border-[#171717]/15 rounded-lg bg-white"
          >
            {MEDIA_SLOTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <label className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#B58A3A] text-white font-semibold cursor-pointer hover:opacity-90 mt-4 sm:mt-0">
          <Upload className="w-4 h-4" aria-hidden="true" />
          <span>{uploading ? 'Uploading to Firebase Storage...' : 'Upload Image / Video'}</span>
          <input
            type="file"
            accept="image/*,video/*"
            disabled={uploading}
            onChange={handleUpload}
            className="sr-only"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {media.map((asset) => (
          <div
            key={asset.id}
            className="bg-white border border-[#171717]/10 rounded-xl overflow-hidden flex flex-col justify-between"
          >
            <div className="aspect-[16/10] bg-[#F3F3F3] overflow-hidden">
              {asset.mimeType.startsWith('video/') ? (
                <video src={asset.url} controls className="w-full h-full object-cover" />
              ) : (
                <img
                  src={asset.url}
                  alt={asset.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="p-4 space-y-2">
              <p className="font-semibold text-[#171717] truncate">{asset.name}</p>
              <p className="text-[#171717]/55">
                {asset.slot} · {Math.round(asset.sizeBytes / 1024)} KB
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-[#171717]/8">
                <button
                  type="button"
                  onClick={() => void copyUrl(asset.url)}
                  className="inline-flex items-center gap-1 text-[#B58A3A] font-semibold"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy URL</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(asset)}
                  className="text-red-600 p-1"
                  aria-label={`Delete ${asset.name}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
        {media.length === 0 && (
          <p className="sm:col-span-3 text-center py-12 bg-white border border-[#171717]/10 rounded-xl text-[#171717]/60">
            No custom uploads in Firebase Storage yet. Built-in generated S2X Media assets are active.
          </p>
        )}
      </div>
    </div>
  );
}

export function AdminSettingsTab({
  settings: initialSettings,
  session,
  isFirebaseAdmin,
  onSaved,
  onLogout,
}: {
  settings: SiteSettings;
  session: AdminSessionState;
  isFirebaseAdmin: boolean;
  onSaved: () => Promise<void>;
  onLogout: () => Promise<void>;
}) {
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwMsg, setPwMsg] = useState<string | null>(null);
  const [pwError, setPwError] = useState<string | null>(null);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);

  const handleSaveSettings = async () => {
    if (!isFirebaseAdmin) {
      setSaveMsg('Connect Google Owner account above to save contact, WhatsApp, and SEO settings.');
      return;
    }
    await saveAdminDocument(
      'site_settings',
      { ...settings, id: 'global', updatedAt: new Date().toISOString() },
      'Updated contact, WhatsApp & SEO settings',
    );
    await onSaved();
    setSaveMsg('Contact, WhatsApp, and SEO settings saved to Cloud Firestore.');
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg(null);
    setPwError(null);
    if (newPassword.length < 10) {
      setPwError('New password must be at least 10 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwError('New passwords do not match.');
      return;
    }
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
      setPwError(data.error || 'Could not update password.');
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPwMsg('Administrator password updated and active session rotated.');
  };

  return (
    <div className="space-y-8 text-xs">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#171717]">Security, Contact & SEO Settings</h2>
          <p className="text-[#171717]/65">
            Manage credentials, active session security, contact numbers, floating WhatsApp, and SEO metadata.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void handleSaveSettings()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#B58A3A] text-white font-semibold"
        >
          <Save className="w-4 h-4" />
          <span>Save Business Settings</span>
        </button>
      </div>

      {saveMsg && <p className="p-3 rounded-lg bg-[#FAF9F6] border border-[#B58A3A]">{saveMsg}</p>}

      {/* Contact & Floating WhatsApp */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-[#171717]">Contact & Business Information</h3>
          <div className="space-y-3">
            <div>
              <label className="block font-semibold mb-1">Business Email</label>
              <input
                type="email"
                value={settings.contactConfig.email}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    contactConfig: { ...settings.contactConfig, email: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">WhatsApp Display Number</label>
              <input
                type="text"
                value={settings.contactConfig.whatsappDisplay}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    contactConfig: { ...settings.contactConfig, whatsappDisplay: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">WhatsApp International Format</label>
              <input
                type="text"
                value={settings.contactConfig.whatsappInternational}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    contactConfig: { ...settings.contactConfig, whatsappInternational: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Phone Number</label>
              <input
                type="text"
                value={settings.contactConfig.phone}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    contactConfig: { ...settings.contactConfig, phone: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-[#171717]">Floating WhatsApp Button</h3>
          <div className="space-y-3">
            <div>
              <label className="block font-semibold mb-1">WhatsApp Number</label>
              <input
                type="text"
                value={settings.whatsappConfig.number}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    whatsappConfig: { ...settings.whatsappConfig, number: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Default Prefilled Message</label>
              <textarea
                rows={2}
                value={settings.whatsappConfig.defaultMessage}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    whatsappConfig: { ...settings.whatsappConfig, defaultMessage: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">Button Color</label>
                <input
                  type="color"
                  value={settings.whatsappConfig.buttonColor}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      whatsappConfig: { ...settings.whatsappConfig, buttonColor: e.target.value },
                    })
                  }
                  className="w-full h-9 p-1 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Position</label>
                <select
                  value={settings.whatsappConfig.position}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      whatsappConfig: {
                        ...settings.whatsappConfig,
                        position: e.target.value as 'bottom-right' | 'bottom-left',
                      },
                    })
                  }
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                >
                  <option value="bottom-right">Bottom Right</option>
                  <option value="bottom-left">Bottom Left</option>
                </select>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 pt-1">
              <label className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={settings.whatsappConfig.visible}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      whatsappConfig: { ...settings.whatsappConfig, visible: e.target.checked },
                    })
                  }
                />
                <span>Enabled</span>
              </label>
              <label className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={settings.whatsappConfig.desktopVisible}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      whatsappConfig: { ...settings.whatsappConfig, desktopVisible: e.target.checked },
                    })
                  }
                />
                <span>Desktop Visible</span>
              </label>
              <label className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={settings.whatsappConfig.mobileVisible}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      whatsappConfig: { ...settings.whatsappConfig, mobileVisible: e.target.checked },
                    })
                  }
                />
                <span>Mobile Visible</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Global SEO */}
      <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-3">
        <h3 className="text-sm font-bold text-[#171717]">Global Website SEO Metadata</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">Default Title</label>
            <input
              type="text"
              value={settings.websiteTitle}
              onChange={(e) => setSettings({ ...settings, websiteTitle: e.target.value })}
              className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Meta Description</label>
            <input
              type="text"
              value={settings.metaDescription}
              onChange={(e) => setSettings({ ...settings, metaDescription: e.target.value })}
              className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Security: Password Change & Active Session */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form onSubmit={handlePasswordChange} className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-3">
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-[#B58A3A]" />
            <h3 className="text-sm font-bold text-[#171717]">Change Administrator Password</h3>
          </div>
          {pwError && <p className="p-2.5 rounded bg-red-50 border border-red-200 text-red-700">{pwError}</p>}
          {pwMsg && <p className="p-2.5 rounded bg-[#FAF9F6] border border-[#B58A3A]">{pwMsg}</p>}
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Current Password"
            className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
          />
          <input
            type="password"
            required
            minLength={10}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New Password (10+ characters)"
            className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
          />
          <input
            type="password"
            required
            minLength={10}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm New Password"
            className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
          />
          <button type="submit" className="px-4 py-2 rounded-lg bg-[#171717] text-white font-semibold">
            Update Password
          </button>
        </form>

        <div className="bg-white border border-[#171717]/10 rounded-xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#B58A3A]" />
              <h3 className="text-sm font-bold text-[#171717]">Active Admin Session</h3>
            </div>
            {session.sessionInfo && (
              <div className="space-y-1.5 bg-[#FAF9F6] p-4 rounded-lg text-[#171717]/80">
                <p><strong>Issued:</strong> {new Date(session.sessionInfo.issuedAt).toLocaleString()}</p>
                <p><strong>Expires:</strong> {new Date(session.sessionInfo.expiresAt).toLocaleString()}</p>
                <p><strong>Client IP:</strong> {session.sessionInfo.ipMasked}</p>
                <p className="truncate"><strong>Agent:</strong> {session.sessionInfo.userAgent}</p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => void onLogout()}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-red-200 text-red-700 font-semibold hover:bg-red-50"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out of Admin Session</span>
          </button>
        </div>
      </div>
    </div>
  );
}
