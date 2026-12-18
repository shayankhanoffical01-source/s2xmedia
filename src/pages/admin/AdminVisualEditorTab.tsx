import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Save, Trash2 } from 'lucide-react';
import { deleteAdminDocument, saveAdminDocument } from '../../lib/cmsService';
import type { CmsBundle, HomepageSection, NavigationItem, SiteSettings } from '../../types/cms';

interface AdminVisualEditorTabProps {
  bundle: CmsBundle;
  isFirebaseAdmin: boolean;
  onSaved: () => Promise<void>;
  onPreviewSite: () => void;
}

export function AdminVisualEditorTab({
  bundle,
  isFirebaseAdmin,
  onSaved,
  onPreviewSite,
}: AdminVisualEditorTabProps) {
  const [settings, setSettings] = useState<SiteSettings>(bundle.settings);
  const [navItems, setNavItems] = useState<NavigationItem[]>(
    [...bundle.navigation].sort((a, b) => a.order - b.order),
  );
  const [sections, setSections] = useState<HomepageSection[]>(
    [...bundle.sections].sort((a, b) => a.order - b.order),
  );
  const [subTab, setSubTab] = useState<'hero' | 'header' | 'sections' | 'about' | 'process' | 'footer' | 'legal'>('hero');
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const persistSettings = async (msg: string) => {
    if (!isFirebaseAdmin) {
      setStatusMsg('Connect your Google Owner account above to save changes to Firestore.');
      return;
    }
    setSaving(true);
    setStatusMsg(null);
    try {
      await saveAdminDocument(
        'site_settings',
        { ...settings, id: 'global', updatedAt: new Date().toISOString() },
        msg,
      );
      await onSaved();
      setStatusMsg('Saved to Cloud Firestore and published live.');
    } finally {
      setSaving(false);
    }
  };

  const persistNavigation = async () => {
    if (!isFirebaseAdmin) {
      setStatusMsg('Connect your Google Owner account above to save navigation.');
      return;
    }
    setSaving(true);
    try {
      for (const item of navItems) {
        await saveAdminDocument('navigation', item, 'Updated navigation item');
      }
      await onSaved();
      setStatusMsg('Navigation saved to Firestore.');
    } finally {
      setSaving(false);
    }
  };

  const persistSections = async () => {
    if (!isFirebaseAdmin) {
      setStatusMsg('Connect your Google Owner account above to save sections.');
      return;
    }
    setSaving(true);
    try {
      for (const sec of sections) {
        await saveAdminDocument('homepage_sections', sec, 'Updated homepage section');
      }
      await onSaved();
      setStatusMsg('Homepage sections saved to Firestore.');
    } finally {
      setSaving(false);
    }
  };

  const moveSection = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= sections.length) return;
    const copy = [...sections];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setSections(copy.map((s, idx) => ({ ...s, order: idx + 1 })));
  };

  const addNavItem = () => {
    const id = `nav-${Date.now()}`;
    setNavItems((prev) => [
      ...prev,
      { id, label: 'New Link', href: '/contact', order: prev.length + 1, visible: true },
    ]);
  };

  const removeNavItem = async (id: string) => {
    setNavItems((prev) => prev.filter((n) => n.id !== id));
    if (isFirebaseAdmin) {
      await deleteAdminDocument('navigation', id, 'Deleted navigation link');
      await onSaved();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#171717]">Visual Website Editor</h2>
          <p className="text-xs text-[#171717]/65">
            Edit headings, copy, buttons, images, spacing, navigation, section order, and legal pages.
          </p>
        </div>
        <button
          type="button"
          onClick={onPreviewSite}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#171717]/15 bg-white text-xs font-semibold hover:border-[#B58A3A]"
        >
          <Eye className="w-4 h-4 text-[#B58A3A]" aria-hidden="true" />
          <span>Open Live Website</span>
        </button>
      </div>

      {statusMsg && (
        <div className="p-3 rounded-lg bg-[#FAF9F6] border border-[#B58A3A] text-xs font-medium text-[#171717]">
          {statusMsg}
        </div>
      )}

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2 border-b border-[#171717]/10 pb-3">
        {[
          { id: 'hero', label: 'Hero & Promo' },
          { id: 'header', label: 'Header & Navigation' },
          { id: 'sections', label: 'Homepage Sections' },
          { id: 'process', label: '5-Step Process' },
          { id: 'about', label: 'About Page' },
          { id: 'footer', label: 'Footer' },
          { id: 'legal', label: 'Legal Pages' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id as typeof subTab)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              subTab === t.id
                ? 'bg-[#171717] text-white'
                : 'bg-white border border-[#171717]/10 text-[#171717]/75 hover:text-[#171717]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Hero & Promo Editor */}
      {subTab === 'hero' && (
        <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-5">
          <h3 className="text-sm font-bold text-[#171717]">Hero Section Controls</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold mb-1">Small Kicker</label>
              <input
                type="text"
                value={settings.heroConfig.kicker}
                onChange={(e) =>
                  setSettings({ ...settings, heroConfig: { ...settings.heroConfig, kicker: e.target.value } })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Main Headline</label>
              <input
                type="text"
                value={settings.heroConfig.heading}
                onChange={(e) =>
                  setSettings({ ...settings, heroConfig: { ...settings.heroConfig, heading: e.target.value } })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block font-semibold mb-1">Hero Description</label>
              <textarea
                rows={2}
                value={settings.heroConfig.description}
                onChange={(e) =>
                  setSettings({ ...settings, heroConfig: { ...settings.heroConfig, description: e.target.value } })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Primary CTA Text</label>
              <input
                type="text"
                value={settings.heroConfig.primaryCtaText}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    heroConfig: { ...settings.heroConfig, primaryCtaText: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Primary CTA Link</label>
              <input
                type="text"
                value={settings.heroConfig.primaryCtaLink}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    heroConfig: { ...settings.heroConfig, primaryCtaLink: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Secondary CTA Text</label>
              <input
                type="text"
                value={settings.heroConfig.secondaryCtaText}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    heroConfig: { ...settings.heroConfig, secondaryCtaText: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Secondary CTA Link</label>
              <input
                type="text"
                value={settings.heroConfig.secondaryCtaLink}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    heroConfig: { ...settings.heroConfig, secondaryCtaLink: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Desktop Hero Image URL</label>
              <input
                type="text"
                value={settings.heroConfig.desktopImageUrl}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    heroConfig: { ...settings.heroConfig, desktopImageUrl: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Mobile Hero Image URL</label>
              <input
                type="text"
                value={settings.heroConfig.mobileImageUrl}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    heroConfig: { ...settings.heroConfig, mobileImageUrl: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Hero Background Color</label>
              <input
                type="color"
                value={settings.heroConfig.backgroundColor}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    heroConfig: { ...settings.heroConfig, backgroundColor: e.target.value },
                  })
                }
                className="w-full h-9 p-1 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Image Position & Spacing</label>
              <div className="flex gap-2">
                <select
                  value={settings.heroConfig.imagePosition}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      heroConfig: { ...settings.heroConfig, imagePosition: e.target.value as 'left' | 'right' },
                    })
                  }
                  className="flex-1 px-3 py-2 border border-[#171717]/15 rounded-lg"
                >
                  <option value="right">Image Right</option>
                  <option value="left">Image Left</option>
                </select>
                <select
                  value={settings.heroConfig.spacing}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      heroConfig: {
                        ...settings.heroConfig,
                        spacing: e.target.value as 'compact' | 'normal' | 'spacious',
                      },
                    })
                  }
                  className="flex-1 px-3 py-2 border border-[#171717]/15 rounded-lg"
                >
                  <option value="compact">Compact</option>
                  <option value="normal">Normal</option>
                  <option value="spacious">Spacious</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block font-semibold mb-1">Banner Announcement Text</label>
              <input
                type="text"
                value={settings.heroConfig.bannerText}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    heroConfig: { ...settings.heroConfig, bannerText: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div className="flex items-center gap-6 pt-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={settings.heroConfig.bannerEnabled}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      heroConfig: { ...settings.heroConfig, bannerEnabled: e.target.checked },
                    })
                  }
                />
                <span>Show Hero Banner</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={settings.heroConfig.animationEnabled}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      heroConfig: { ...settings.heroConfig, animationEnabled: e.target.checked },
                    })
                  }
                />
                <span>Enable Hero Animations</span>
              </label>
            </div>
          </div>

          <hr className="border-[#171717]/10" />
          <h3 className="text-sm font-bold text-[#171717]">Promotional Banner Section</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold mb-1">Promo Headline</label>
              <input
                type="text"
                value={settings.promoConfig.headline}
                onChange={(e) =>
                  setSettings({ ...settings, promoConfig: { ...settings.promoConfig, headline: e.target.value } })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Promo Subheading</label>
              <input
                type="text"
                value={settings.promoConfig.subheading}
                onChange={(e) =>
                  setSettings({ ...settings, promoConfig: { ...settings.promoConfig, subheading: e.target.value } })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Promo CTA Text</label>
              <input
                type="text"
                value={settings.promoConfig.ctaText}
                onChange={(e) =>
                  setSettings({ ...settings, promoConfig: { ...settings.promoConfig, ctaText: e.target.value } })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Promo CTA Link</label>
              <input
                type="text"
                value={settings.promoConfig.ctaLink}
                onChange={(e) =>
                  setSettings({ ...settings, promoConfig: { ...settings.promoConfig, ctaLink: e.target.value } })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={() => void persistSettings('Updated Hero & Promo settings')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#B58A3A] text-white text-xs font-semibold"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Hero & Promo'}</span>
          </button>
        </div>
      )}

      {/* Header & Navigation Editor */}
      {subTab === 'header' && (
        <div className="space-y-6">
          <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4 text-xs">
            <h3 className="text-sm font-bold text-[#171717]">Header Appearance & CTA</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-semibold mb-1">Background Color</label>
                <input
                  type="color"
                  value={settings.headerConfig.backgroundColor}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      headerConfig: { ...settings.headerConfig, backgroundColor: e.target.value },
                    })
                  }
                  className="w-full h-9 p-1 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Opacity ({settings.headerConfig.opacity})</label>
                <input
                  type="range"
                  min={0.5}
                  max={1}
                  step={0.05}
                  value={settings.headerConfig.opacity}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      headerConfig: { ...settings.headerConfig, opacity: Number(e.target.value) },
                    })
                  }
                  className="w-full"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Text Color</label>
                <input
                  type="color"
                  value={settings.headerConfig.textColor}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      headerConfig: { ...settings.headerConfig, textColor: e.target.value },
                    })
                  }
                  className="w-full h-9 p-1 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">CTA Text</label>
                <input
                  type="text"
                  value={settings.headerConfig.ctaText}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      headerConfig: { ...settings.headerConfig, ctaText: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">CTA Link</label>
                <input
                  type="text"
                  value={settings.headerConfig.ctaLink}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      headerConfig: { ...settings.headerConfig, ctaLink: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div className="flex items-center gap-4 pt-4">
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={settings.headerConfig.visible}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        headerConfig: { ...settings.headerConfig, visible: e.target.checked },
                      })
                    }
                  />
                  <span>Visible</span>
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={settings.headerConfig.blurEnabled}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        headerConfig: { ...settings.headerConfig, blurEnabled: e.target.checked },
                      })
                    }
                  />
                  <span>Blur</span>
                </label>
              </div>
            </div>
            <button
              type="button"
              disabled={saving}
              onClick={() => void persistSettings('Updated Header config')}
              className="px-4 py-2 rounded-lg bg-[#B58A3A] text-white font-semibold"
            >
              Save Header Settings
            </button>
          </div>

          <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#171717]">Navigation Menu Items</h3>
              <button
                type="button"
                onClick={addNavItem}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF9F6] border border-[#171717]/15 font-semibold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Link</span>
              </button>
            </div>
            <div className="space-y-2.5">
              {navItems.map((nav, idx) => (
                <div key={nav.id} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    value={nav.label}
                    onChange={(e) =>
                      setNavItems((prev) =>
                        prev.map((n, i) => (i === idx ? { ...n, label: e.target.value } : n)),
                      )
                    }
                    className="col-span-4 px-2.5 py-2 border border-[#171717]/15 rounded-lg"
                  />
                  <input
                    type="text"
                    value={nav.href}
                    onChange={(e) =>
                      setNavItems((prev) =>
                        prev.map((n, i) => (i === idx ? { ...n, href: e.target.value } : n)),
                      )
                    }
                    className="col-span-4 px-2.5 py-2 border border-[#171717]/15 rounded-lg"
                  />
                  <input
                    type="number"
                    value={nav.order}
                    onChange={(e) =>
                      setNavItems((prev) =>
                        prev.map((n, i) => (i === idx ? { ...n, order: Number(e.target.value) } : n)),
                      )
                    }
                    className="col-span-2 px-2 py-2 border border-[#171717]/15 rounded-lg"
                  />
                  <div className="col-span-2 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setNavItems((prev) =>
                          prev.map((n, i) => (i === idx ? { ...n, visible: !n.visible } : n)),
                        )
                      }
                      aria-label={`Toggle visibility for ${nav.label}`}
                      className="p-1.5 rounded border border-[#171717]/15"
                    >
                      {nav.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => void removeNavItem(nav.id)}
                      aria-label={`Delete ${nav.label}`}
                      className="p-1.5 rounded text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              disabled={saving}
              onClick={() => void persistNavigation()}
              className="px-4 py-2 rounded-lg bg-[#171717] text-white font-semibold"
            >
              Save Navigation Links
            </button>
          </div>
        </div>
      )}

      {/* Homepage Sections Order, Visibility & Content */}
      {subTab === 'sections' && (
        <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4 text-xs">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#171717]">Reorder, Show/Hide & Customize Sections</h3>
            <button
              type="button"
              disabled={saving}
              onClick={() => void persistSections()}
              className="px-4 py-2 rounded-lg bg-[#B58A3A] text-white font-semibold"
            >
              {saving ? 'Saving...' : 'Save All Sections'}
            </button>
          </div>

          <div className="space-y-3">
            {sections.map((sec, idx) => (
              <div
                key={sec.id}
                className="p-4 bg-[#FAF9F6] border border-[#171717]/10 rounded-xl space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-[#B58A3A]">{sec.order}.</span>
                    <span className="font-bold text-sm uppercase">{sec.key}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveSection(idx, -1)}
                      aria-label={`Move ${sec.key} up`}
                      className="p-1.5 bg-white border border-[#171717]/15 rounded"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveSection(idx, 1)}
                      aria-label={`Move ${sec.key} down`}
                      className="p-1.5 bg-white border border-[#171717]/15 rounded"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSections((prev) =>
                          prev.map((s, i) => (i === idx ? { ...s, visible: !s.visible } : s)),
                        )
                      }
                      className={`px-2.5 py-1 rounded font-semibold ${
                        sec.visible ? 'bg-[#171717] text-white' : 'bg-white border border-[#171717]/20'
                      }`}
                    >
                      {sec.visible ? 'Visible' : 'Hidden'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={sec.title}
                    onChange={(e) =>
                      setSections((prev) =>
                        prev.map((s, i) => (i === idx ? { ...s, title: e.target.value } : s)),
                      )
                    }
                    placeholder="Section Title"
                    className="px-2.5 py-2 bg-white border border-[#171717]/15 rounded-lg"
                  />
                  <input
                    type="text"
                    value={sec.subtitle}
                    onChange={(e) =>
                      setSections((prev) =>
                        prev.map((s, i) => (i === idx ? { ...s, subtitle: e.target.value } : s)),
                      )
                    }
                    placeholder="Section Subtitle"
                    className="px-2.5 py-2 bg-white border border-[#171717]/15 rounded-lg"
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={sec.backgroundColor}
                      onChange={(e) =>
                        setSections((prev) =>
                          prev.map((s, i) =>
                            i === idx ? { ...s, backgroundColor: e.target.value } : s,
                          ),
                        )
                      }
                      className="w-10 h-8 p-0.5 bg-white border border-[#171717]/15 rounded"
                    />
                    <select
                      value={sec.spacing}
                      onChange={(e) =>
                        setSections((prev) =>
                          prev.map((s, i) =>
                            i === idx
                              ? { ...s, spacing: e.target.value as 'compact' | 'normal' | 'spacious' }
                              : s,
                          ),
                        )
                      }
                      className="flex-1 px-2 py-2 bg-white border border-[#171717]/15 rounded-lg"
                    >
                      <option value="compact">Compact</option>
                      <option value="normal">Normal</option>
                      <option value="spacious">Spacious</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Process 5-Step Editor */}
      {subTab === 'process' && (
        <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4 text-xs">
          <h3 className="text-sm font-bold text-[#171717]">Strategic Partner 5-Step Process</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              value={settings.processConfig.heading}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  processConfig: { ...settings.processConfig, heading: e.target.value },
                })
              }
              className="px-3 py-2 border border-[#171717]/15 rounded-lg"
            />
            <input
              type="text"
              value={settings.processConfig.subtitle}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  processConfig: { ...settings.processConfig, subtitle: e.target.value },
                })
              }
              className="px-3 py-2 border border-[#171717]/15 rounded-lg"
            />
          </div>
          <div className="space-y-3">
            {settings.processConfig.steps.map((st, idx) => (
              <div key={st.id} className="p-3 bg-[#FAF9F6] rounded-lg grid grid-cols-1 md:grid-cols-3 gap-2">
                <input
                  type="text"
                  value={st.title}
                  onChange={(e) => {
                    const steps = [...settings.processConfig.steps];
                    steps[idx] = { ...st, title: e.target.value };
                    setSettings({ ...settings, processConfig: { ...settings.processConfig, steps } });
                  }}
                  className="px-2.5 py-2 bg-white border border-[#171717]/15 rounded"
                />
                <input
                  type="text"
                  value={st.description}
                  onChange={(e) => {
                    const steps = [...settings.processConfig.steps];
                    steps[idx] = { ...st, description: e.target.value };
                    setSettings({ ...settings, processConfig: { ...settings.processConfig, steps } });
                  }}
                  className="px-2.5 py-2 bg-white border border-[#171717]/15 rounded"
                />
                <input
                  type="text"
                  value={st.detail}
                  onChange={(e) => {
                    const steps = [...settings.processConfig.steps];
                    steps[idx] = { ...st, detail: e.target.value };
                    setSettings({ ...settings, processConfig: { ...settings.processConfig, steps } });
                  }}
                  className="px-2.5 py-2 bg-white border border-[#171717]/15 rounded"
                />
              </div>
            ))}
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={() => void persistSettings('Updated 5-step process')}
            className="px-4 py-2 rounded-lg bg-[#B58A3A] text-white font-semibold"
          >
            Save Process Section
          </button>
        </div>
      )}

      {/* About Page Editor */}
      {subTab === 'about' && (
        <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4 text-xs">
          <h3 className="text-sm font-bold text-[#171717]">About Page Content</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">Page Headline</label>
              <input
                type="text"
                value={settings.aboutConfig.headline}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    aboutConfig: { ...settings.aboutConfig, headline: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Studio Image URL</label>
              <input
                type="text"
                value={settings.aboutConfig.studioImageUrl}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    aboutConfig: { ...settings.aboutConfig, studioImageUrl: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            {(
              [
                ['ourStoryBody', 'Our Story'],
                ['whoWeAreBody', 'Who We Are'],
                ['missionBody', 'Our Mission'],
                ['visionBody', 'Our Vision'],
                ['approachBody', 'Our Approach'],
                ['expertiseBody', 'Our Expertise'],
                ['workingProcessBody', 'Our Working Process'],
              ] as const
            ).map(([field, label]) => (
              <div key={field} className="md:col-span-2">
                <label className="block font-semibold mb-1">{label}</label>
                <textarea
                  rows={2}
                  value={settings.aboutConfig[field]}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      aboutConfig: { ...settings.aboutConfig, [field]: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
            ))}
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={() => void persistSettings('Updated About page content')}
            className="px-4 py-2 rounded-lg bg-[#B58A3A] text-white font-semibold"
          >
            Save About Page
          </button>
        </div>
      )}

      {/* Footer Editor */}
      {subTab === 'footer' && (
        <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4 text-xs">
          <h3 className="text-sm font-bold text-[#171717]">Footer Content & Styling</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block font-semibold mb-1">Brand Description</label>
              <textarea
                rows={2}
                value={settings.footerConfig.brandDescription}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    footerConfig: { ...settings.footerConfig, brandDescription: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Copyright Notice</label>
              <input
                type="text"
                value={settings.footerConfig.copyrightText}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    footerConfig: { ...settings.footerConfig, copyrightText: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Footer Background Color</label>
              <input
                type="color"
                value={settings.footerConfig.backgroundColor}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    footerConfig: { ...settings.footerConfig, backgroundColor: e.target.value },
                  })
                }
                className="w-full h-9 p-1 border border-[#171717]/15 rounded-lg"
              />
            </div>
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={() => void persistSettings('Updated Footer content')}
            className="px-4 py-2 rounded-lg bg-[#B58A3A] text-white font-semibold"
          >
            Save Footer
          </button>
        </div>
      )}

      {/* Legal Pages Editor */}
      {subTab === 'legal' && (
        <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4 text-xs">
          <h3 className="text-sm font-bold text-[#171717]">Legal Pages (Privacy, Terms, Cookies)</h3>
          <div className="space-y-4">
            <div>
              <label className="block font-semibold mb-1">Privacy Policy</label>
              <textarea
                rows={4}
                value={settings.legalConfig.privacyPolicyBody}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    legalConfig: { ...settings.legalConfig, privacyPolicyBody: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Terms & Conditions</label>
              <textarea
                rows={4}
                value={settings.legalConfig.termsBody}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    legalConfig: { ...settings.legalConfig, termsBody: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Cookie Policy</label>
              <textarea
                rows={4}
                value={settings.legalConfig.cookieBody}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    legalConfig: { ...settings.legalConfig, cookieBody: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={() => void persistSettings('Updated Legal pages')}
            className="px-4 py-2 rounded-lg bg-[#B58A3A] text-white font-semibold"
          >
            Save Legal Content
          </button>
        </div>
      )}
    </div>
  );
}
