import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { saveAdminDocument } from '../../lib/cmsService';
import type { SiteSettings } from '../../types/cms';

interface AdminAppearanceTabProps {
  settings: SiteSettings;
  isFirebaseAdmin: boolean;
  onSaved: () => Promise<void>;
}

export function AdminAppearanceTab({
  settings: initialSettings,
  isFirebaseAdmin,
  onSaved,
}: AdminAppearanceTabProps) {
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const theme = settings.themeConfig;

  const updateTheme = <K extends keyof typeof theme>(key: K, val: (typeof theme)[K]) => {
    setSettings((prev) => ({
      ...prev,
      themeConfig: { ...prev.themeConfig, [key]: val },
    }));
  };

  const handleSave = async () => {
    if (!isFirebaseAdmin) {
      setMsg('Connect your Google Owner account above to persist theme & brand updates.');
      return;
    }
    setSaving(true);
    setMsg(null);
    try {
      await saveAdminDocument(
        'site_settings',
        { ...settings, id: 'global', updatedAt: new Date().toISOString() },
        'Updated website theme & brand identity',
      );
      await onSaved();
      setMsg('Theme and brand identity saved to Cloud Firestore.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#171717]">Theme, Colors & Brand Identity</h2>
          <p className="text-xs text-[#171717]/65">
            Customize typography, palette, radii, logo assets, and preview changes before publishing.
          </p>
        </div>
        <button
          type="button"
          disabled={saving}
          onClick={() => void handleSave()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#B58A3A] text-white text-xs font-semibold hover:opacity-90"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save Theme & Identity'}</span>
        </button>
      </div>

      {msg && (
        <div className="p-3 rounded-lg bg-[#FAF9F6] border border-[#B58A3A] text-xs font-medium text-[#171717]">
          {msg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-6">
          {/* Logo & Brand Identity */}
          <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4 text-xs">
            <h3 className="text-sm font-bold text-[#171717]">Brand Identity & Logo URLs</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-1">Brand Name</label>
                <input
                  type="text"
                  value={settings.brandName}
                  onChange={(e) => setSettings({ ...settings, brandName: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Website Title</label>
                <input
                  type="text"
                  value={settings.websiteTitle}
                  onChange={(e) => setSettings({ ...settings, websiteTitle: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Primary Logo URL</label>
                <input
                  type="text"
                  value={settings.primaryLogoUrl}
                  onChange={(e) => setSettings({ ...settings, primaryLogoUrl: e.target.value })}
                  placeholder="Leave blank for custom S2X SVG mark"
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Alternative / Light Logo URL</label>
                <input
                  type="text"
                  value={settings.altLogoUrl}
                  onChange={(e) => setSettings({ ...settings, altLogoUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Footer Logo URL</label>
                <input
                  type="text"
                  value={settings.footerLogoUrl}
                  onChange={(e) => setSettings({ ...settings, footerLogoUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Favicon URL</label>
                <input
                  type="text"
                  value={settings.faviconUrl}
                  onChange={(e) => setSettings({ ...settings, faviconUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Logo Width (px)</label>
                <input
                  type="number"
                  value={settings.logoWidth}
                  onChange={(e) => setSettings({ ...settings, logoWidth: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Logo Height (px)</label>
                <input
                  type="number"
                  value={settings.logoHeight}
                  onChange={(e) => setSettings({ ...settings, logoHeight: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Colors & Typography */}
          <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4 text-xs">
            <h3 className="text-sm font-bold text-[#171717]">Color Palette & Typography</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {(
                [
                  ['primaryColor', 'Primary Color'],
                  ['secondaryColor', 'Secondary (Champagne)'],
                  ['accentColor', 'Accent (Dark Gold)'],
                  ['backgroundColor', 'Page Background'],
                  ['surfaceColor', 'Surface Light'],
                  ['textColor', 'Body Text'],
                  ['headingColor', 'Headings'],
                  ['buttonColor', 'Button Fill'],
                  ['hoverColor', 'Hover Accent'],
                ] as const
              ).map(([key, label]) => (
                <div key={key}>
                  <label className="block font-semibold mb-1">{label}</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={theme[key]}
                      onChange={(e) => updateTheme(key, e.target.value)}
                      className="w-9 h-8 p-0.5 border border-[#171717]/15 rounded"
                    />
                    <span className="font-mono text-[11px]">{theme[key]}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div>
                <label className="block font-semibold mb-1">Font Family</label>
                <select
                  value={theme.fontFamily}
                  onChange={(e) => updateTheme('fontFamily', e.target.value as 'Plus Jakarta Sans' | 'Manrope')}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                >
                  <option value="Plus Jakarta Sans">Plus Jakarta Sans</option>
                  <option value="Manrope">Manrope</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-1">Card Radius</label>
                <input
                  type="text"
                  value={theme.cardRadius}
                  onChange={(e) => updateTheme('cardRadius', e.target.value)}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Button Radius</label>
                <input
                  type="text"
                  value={theme.buttonRadius}
                  onChange={(e) => updateTheme('buttonRadius', e.target.value)}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Live Theme Preview */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4 sticky top-24">
            <h3 className="text-sm font-bold text-[#171717]">Live Theme Preview</h3>
            <div
              className="p-6 border border-[#171717]/10 space-y-4"
              style={{
                backgroundColor: theme.surfaceColor,
                color: theme.textColor,
                fontFamily: theme.fontFamily,
                borderRadius: theme.cardRadius,
              }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: theme.accentColor }}>
                {settings.brandName} Preview
              </p>
              <h4 className="text-2xl font-bold" style={{ color: theme.headingColor }}>
                {settings.tagline}
              </h4>
              <p className="text-sm opacity-75">{settings.supportingText}</p>
              <button
                type="button"
                style={{
                  backgroundColor: theme.buttonColor,
                  color: theme.buttonTextColor,
                  borderRadius: theme.buttonRadius,
                }}
                className="px-5 py-2.5 text-xs font-semibold"
              >
                Sample Primary CTA
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
