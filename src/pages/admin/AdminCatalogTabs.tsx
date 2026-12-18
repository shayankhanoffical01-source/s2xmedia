import React, { useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';
import { deleteAdminDocument, saveAdminDocument } from '../../lib/cmsService';
import type {
  BrandPartner,
  CmsBundle,
  IndustryItem,
  PortfolioItem,
  ServiceItem,
  StatisticItem,
} from '../../types/cms';
import { slugify } from '../../utils/validation';

interface CatalogTabProps {
  bundle: CmsBundle;
  isFirebaseAdmin: boolean;
  onSaved: () => Promise<void>;
}

// 1. Services & Categories Manager
export function AdminServicesTab({ bundle, isFirebaseAdmin, onSaved }: CatalogTabProps) {
  const [services, setServices] = useState<ServiceItem[]>(bundle.services);
  const [selectedId, setSelectedId] = useState<string>(bundle.services[0]?.id || '');
  const [msg, setMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const active = services.find((s) => s.id === selectedId) || services[0];

  const updateActive = (patch: Partial<ServiceItem>) => {
    if (!active) return;
    setServices((prev) => prev.map((s) => (s.id === active.id ? { ...s, ...patch } : s)));
  };

  const addService = () => {
    const id = `svc-${Date.now()}`;
    const item: ServiceItem = {
      id,
      categoryId: bundle.serviceCategories[0]?.id || 'cat-performance',
      title: 'New Growth Service',
      slug: `new-service-${Date.now()}`,
      iconName: 'Sparkles',
      shortDescription: 'Describe the core outcome of this service.',
      detailedDescription: 'Full scope and execution details.',
      benefits: ['Clear ROI focus', 'Weekly reporting'],
      relatedSlugs: [],
      ctaText: 'Inquire Now',
      availabilityType: 'available',
      order: services.length + 1,
      published: true,
    };
    setServices((prev) => [item, ...prev]);
    setSelectedId(id);
  };

  const saveSelected = async () => {
    if (!active || !isFirebaseAdmin) {
      setMsg('Connect your Google Owner account to save services to Firestore.');
      return;
    }
    setSaving(true);
    try {
      await saveAdminDocument('services', active, 'Saved service');
      await onSaved();
      setMsg(`Saved "${active.title}" to Firestore.`);
    } finally {
      setSaving(false);
    }
  };

  const deleteSelected = async () => {
    if (!active) return;
    setServices((prev) => prev.filter((s) => s.id !== active.id));
    if (isFirebaseAdmin) {
      await deleteAdminDocument('services', active.id, 'Deleted service');
      await onSaved();
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#171717]">Services Manager ({services.length})</h2>
          <p className="text-xs text-[#171717]/65">Add, edit, reorder, or publish services across A–F categories.</p>
        </div>
        <button
          type="button"
          onClick={addService}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#171717] text-white text-xs font-semibold"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Service</span>
        </button>
      </div>

      {msg && <p className="p-3 rounded-lg bg-[#FAF9F6] border border-[#B58A3A] text-xs">{msg}</p>}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white border border-[#171717]/10 rounded-xl p-3 max-h-[540px] overflow-y-auto space-y-1">
          {services.map((svc) => (
            <button
              key={svc.id}
              type="button"
              onClick={() => setSelectedId(svc.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-xs transition-colors ${
                svc.id === active?.id ? 'bg-[#171717] text-white' : 'hover:bg-[#FAF9F6] text-[#171717]'
              }`}
            >
              <p className="font-semibold truncate">{svc.title}</p>
              <p className="opacity-65 text-[11px]">
                {svc.published ? 'Published' : 'Draft'} · {svc.availabilityType}
              </p>
            </button>
          ))}
        </div>

        {active && (
          <div className="lg:col-span-8 bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-1">Service Title</label>
                <input
                  type="text"
                  value={active.title}
                  onChange={(e) => updateActive({ title: e.target.value, slug: slugify(e.target.value) })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Category</label>
                <select
                  value={active.categoryId}
                  onChange={(e) => updateActive({ categoryId: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                >
                  {bundle.serviceCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-1">URL Slug</label>
                <input
                  type="text"
                  value={active.slug}
                  onChange={(e) => updateActive({ slug: slugify(e.target.value) })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Availability Classification</label>
                <select
                  value={active.availabilityType}
                  onChange={(e) =>
                    updateActive({ availabilityType: e.target.value as 'available' | 'emerging_strategy' })
                  }
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                >
                  <option value="available">Available Live Service</option>
                  <option value="emerging_strategy">Emerging Strategy / Advisory Only</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-1">Service Image URL</label>
                <input
                  type="text"
                  value={active.imageUrl || ''}
                  onChange={(e) => updateActive({ imageUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Pricing Note (Optional)</label>
                <input
                  type="text"
                  value={active.pricingNote || ''}
                  onChange={(e) => updateActive({ pricingNote: e.target.value })}
                  placeholder="e.g. From $1,200/mo"
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Short Description</label>
              <textarea
                rows={2}
                value={active.shortDescription}
                onChange={(e) => updateActive({ shortDescription: e.target.value })}
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Detailed Page Content</label>
              <textarea
                rows={4}
                value={active.detailedDescription}
                onChange={(e) => updateActive({ detailedDescription: e.target.value })}
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Benefits (One per line)</label>
              <textarea
                rows={3}
                value={active.benefits.join('\n')}
                onChange={(e) =>
                  updateActive({
                    benefits: e.target.value
                      .split('\n')
                      .map((l) => l.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 font-semibold">
                <input
                  type="checkbox"
                  checked={active.published}
                  onChange={(e) => updateActive({ published: e.target.checked })}
                />
                <span>Published on Live Website</span>
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void deleteSelected()}
                  className="px-3 py-2 rounded-lg text-red-600 border border-red-200 hover:bg-red-50"
                >
                  Delete
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void saveSelected()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#B58A3A] text-white font-semibold"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{saving ? 'Saving...' : 'Save Service'}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// 2. Portfolio Manager
export function AdminPortfolioTab({ bundle, isFirebaseAdmin, onSaved }: CatalogTabProps) {
  const [projects, setProjects] = useState<PortfolioItem[]>(bundle.portfolio);
  const [selectedId, setSelectedId] = useState<string>(bundle.portfolio[0]?.id || '');
  const [msg, setMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const active = projects.find((p) => p.id === selectedId) || projects[0];
  const updateActive = (patch: Partial<PortfolioItem>) => {
    if (!active) return;
    setProjects((prev) => prev.map((p) => (p.id === active.id ? { ...p, ...patch } : p)));
  };

  const addProject = () => {
    const id = `case-${Date.now()}`;
    const item: PortfolioItem = {
      id,
      brandName: 'New Client Brand',
      industry: 'E-commerce & Retail',
      category: 'Performance Marketing',
      projectTitle: 'Full-Funnel Growth Engagement',
      slug: `client-case-${Date.now()}`,
      projectDescription: 'Describe the project scope and visual direction.',
      businessChallenge: 'Outline the core growth bottleneck.',
      marketingStrategy: 'Explain the implemented strategy.',
      servicesDelivered: ['Meta Ads Management', 'Shopify CRO'],
      coverImageUrl: '',
      galleryImages: [],
      results: 'Verified outcomes achieved.',
      isDemoTemplate: false,
      featured: true,
      order: projects.length + 1,
      published: true,
    };
    setProjects((prev) => [item, ...prev]);
    setSelectedId(id);
  };

  const saveSelected = async () => {
    if (!active || !isFirebaseAdmin) {
      setMsg('Connect your Google Owner account to save portfolio projects.');
      return;
    }
    setSaving(true);
    try {
      await saveAdminDocument('portfolio', active, 'Saved portfolio project');
      await onSaved();
      setMsg(`Saved "${active.brandName}" to Firestore.`);
    } finally {
      setSaving(false);
    }
  };

  const deleteSelected = async () => {
    if (!active) return;
    setProjects((prev) => prev.filter((p) => p.id !== active.id));
    if (isFirebaseAdmin) {
      await deleteAdminDocument('portfolio', active.id, 'Deleted portfolio project');
      await onSaved();
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#171717]">Portfolio & Case Studies ({projects.length})</h2>
          <p className="text-xs text-[#171717]/65">
            Replace the 5 demonstration templates or add unlimited new client case studies.
          </p>
        </div>
        <button
          type="button"
          onClick={addProject}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#171717] text-white text-xs font-semibold"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Case Study</span>
        </button>
      </div>

      {msg && <p className="p-3 rounded-lg bg-[#FAF9F6] border border-[#B58A3A] text-xs">{msg}</p>}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white border border-[#171717]/10 rounded-xl p-3 space-y-1.5">
          {projects.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-xs ${
                p.id === active?.id ? 'bg-[#171717] text-white' : 'hover:bg-[#FAF9F6] text-[#171717]'
              }`}
            >
              <p className="font-semibold truncate">{p.brandName}</p>
              <p className="opacity-65 text-[11px] truncate">
                {p.isDemoTemplate ? 'Demo Template' : 'Live Case'} · {p.industry}
              </p>
            </button>
          ))}
        </div>

        {active && (
          <div className="lg:col-span-8 bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-1">Brand Name</label>
                <input
                  type="text"
                  value={active.brandName}
                  onChange={(e) => updateActive({ brandName: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Project Title</label>
                <input
                  type="text"
                  value={active.projectTitle}
                  onChange={(e) => updateActive({ projectTitle: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Industry</label>
                <input
                  type="text"
                  value={active.industry}
                  onChange={(e) => updateActive({ industry: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Category</label>
                <input
                  type="text"
                  value={active.category}
                  onChange={(e) => updateActive({ category: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Cover Image URL</label>
                <input
                  type="text"
                  value={active.coverImageUrl}
                  onChange={(e) => updateActive({ coverImageUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Brand Logo URL</label>
                <input
                  type="text"
                  value={active.brandLogoUrl || ''}
                  onChange={(e) => updateActive({ brandLogoUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Project Video URL (Optional)</label>
                <input
                  type="text"
                  value={active.videoUrl || ''}
                  onChange={(e) => updateActive({ videoUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">External Live Link</label>
                <input
                  type="text"
                  value={active.externalUrl || ''}
                  onChange={(e) => updateActive({ externalUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Project Summary</label>
              <textarea
                rows={2}
                value={active.projectDescription}
                onChange={(e) => updateActive({ projectDescription: e.target.value })}
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-1">Business Challenge</label>
                <textarea
                  rows={3}
                  value={active.businessChallenge}
                  onChange={(e) => updateActive({ businessChallenge: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Marketing Strategy</label>
                <textarea
                  rows={3}
                  value={active.marketingStrategy}
                  onChange={(e) => updateActive({ marketingStrategy: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Gallery Image URLs (One per line)</label>
              <textarea
                rows={2}
                value={active.galleryImages.join('\n')}
                onChange={(e) =>
                  updateActive({
                    galleryImages: e.target.value
                      .split('\n')
                      .map((l) => l.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Results</label>
              <input
                type="text"
                value={active.results}
                onChange={(e) => updateActive({ results: e.target.value })}
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex flex-wrap gap-4">
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={active.isDemoTemplate}
                    onChange={(e) => updateActive({ isDemoTemplate: e.target.checked })}
                  />
                  <span>Mark as Demo Template</span>
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={active.featured}
                    onChange={(e) => updateActive({ featured: e.target.checked })}
                  />
                  <span>Featured on Homepage</span>
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={active.published}
                    onChange={(e) => updateActive({ published: e.target.checked })}
                  />
                  <span>Published</span>
                </label>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => void deleteSelected()}
                  className="px-3 py-2 rounded-lg text-red-600 border border-red-200"
                >
                  Delete
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void saveSelected()}
                  className="px-4 py-2 rounded-lg bg-[#B58A3A] text-white font-semibold"
                >
                  {saving ? 'Saving...' : 'Save Case Study'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// 3. Brand Logo Slider Manager
export function AdminBrandsTab({ bundle, isFirebaseAdmin, onSaved }: CatalogTabProps) {
  const [brands, setBrands] = useState<BrandPartner[]>(bundle.brands);
  const [name, setName] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [msg, setMsg] = useState<string | null>(null);

  const addBrand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !logoUrl.trim()) return;
    if (!isFirebaseAdmin) {
      setMsg('Connect Google Owner account to upload & save partner brands.');
      return;
    }
    const item: BrandPartner = {
      id: `brand-${Date.now()}`,
      name: name.trim(),
      logoUrl: logoUrl.trim(),
      featured: true,
      order: brands.length + 1,
      published: true,
    };
    await saveAdminDocument('brands', item, 'Added genuine brand collaboration');
    setBrands((prev) => [...prev, item]);
    setName('');
    setLogoUrl('');
    await onSaved();
  };

  const removeBrand = async (id: string) => {
    if (!isFirebaseAdmin) return;
    await deleteAdminDocument('brands', id, 'Deleted brand logo');
    setBrands((prev) => prev.filter((b) => b.id !== id));
    await onSaved();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#171717]">Brand Logo Slider Manager</h2>
        <p className="text-xs text-[#171717]/65">
          Only genuine uploaded brand collaborations are shown on the public slider.
        </p>
      </div>

      {msg && <p className="p-3 rounded-lg bg-[#FAF9F6] border border-[#B58A3A] text-xs">{msg}</p>}

      <form onSubmit={addBrand} className="bg-white border border-[#171717]/10 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Partner Brand Name"
          className="px-3 py-2 border border-[#171717]/15 rounded-lg"
        />
        <input
          type="text"
          required
          value={logoUrl}
          onChange={(e) => setLogoUrl(e.target.value)}
          placeholder="Logo Image URL (from Media Library)"
          className="px-3 py-2 border border-[#171717]/15 rounded-lg"
        />
        <button type="submit" className="px-4 py-2 rounded-lg bg-[#B58A3A] text-white font-semibold">
          Add Brand Collaboration
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {brands.map((b) => (
          <div key={b.id} className="bg-white border border-[#171717]/10 rounded-xl p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img src={b.logoUrl} alt={b.name} className="h-8 w-14 object-contain" />
              <span className="text-xs font-semibold truncate">{b.name}</span>
            </div>
            <button type="button" onClick={() => void removeBrand(b.id)} className="text-red-600 p-1">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        {brands.length === 0 && (
          <p className="sm:col-span-3 text-xs text-[#171717]/60 bg-white border border-[#171717]/10 rounded-xl p-8 text-center">
            No brand collaborations uploaded yet. The homepage slider remains hidden until you add genuine brands.
          </p>
        )}
      </div>
    </div>
  );
}

// 4. Statistics & Industries Manager
export function AdminStatsAndIndustriesTab({ bundle, isFirebaseAdmin, onSaved }: CatalogTabProps) {
  const [stats, setStats] = useState<StatisticItem[]>(bundle.statistics);
  const [industries, setIndustries] = useState<IndustryItem[]>(bundle.industries);
  const [msg, setMsg] = useState<string | null>(null);

  const saveStats = async () => {
    if (!isFirebaseAdmin) {
      setMsg('Connect Google Owner account to save statistics.');
      return;
    }
    for (const s of stats) {
      await saveAdminDocument('statistics', s, 'Updated statistic');
    }
    await onSaved();
    setMsg('Statistics updated in Firestore.');
  };

  const addStat = () => {
    setStats((prev) => [
      ...prev,
      {
        id: `stat-${Date.now()}`,
        value: '10',
        numericTarget: 10,
        suffix: '+',
        heading: 'New Milestone',
        description: 'Custom agency metric.',
        iconName: 'Award',
        order: prev.length + 1,
        visible: true,
      },
    ]);
  };

  const removeStat = async (id: string) => {
    setStats((prev) => prev.filter((s) => s.id !== id));
    if (isFirebaseAdmin) {
      await deleteAdminDocument('statistics', id, 'Deleted statistic');
      await onSaved();
    }
  };

  const saveIndustries = async () => {
    if (!isFirebaseAdmin) {
      setMsg('Connect Google Owner account to save industries.');
      return;
    }
    for (const ind of industries) {
      await saveAdminDocument('industries', ind, 'Updated industry');
    }
    await onSaved();
    setMsg('Industries updated in Firestore.');
  };

  return (
    <div className="space-y-8 text-xs">
      {msg && <p className="p-3 rounded-lg bg-[#FAF9F6] border border-[#B58A3A]">{msg}</p>}

      <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#171717]">Animated Statistics Cards</h2>
          <div className="flex gap-2">
            <button type="button" onClick={addStat} className="px-3 py-2 rounded-lg border border-[#171717]/15 font-semibold">
              + Add Stat
            </button>
            <button type="button" onClick={() => void saveStats()} className="px-4 py-2 rounded-lg bg-[#B58A3A] text-white font-semibold">
              Save Statistics
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          {stats.map((st, idx) => (
            <div key={st.id} className="grid grid-cols-12 gap-2 items-center bg-[#FAF9F6] p-3 rounded-lg">
              <input
                type="number"
                value={st.numericTarget ?? 0}
                onChange={(e) =>
                  setStats((prev) =>
                    prev.map((x, i) =>
                      i === idx ? { ...x, numericTarget: Number(e.target.value), value: e.target.value } : x,
                    ),
                  )
                }
                className="col-span-2 px-2 py-1.5 bg-white border border-[#171717]/15 rounded"
              />
              <input
                type="text"
                value={st.suffix || ''}
                onChange={(e) =>
                  setStats((prev) => prev.map((x, i) => (i === idx ? { ...x, suffix: e.target.value } : x)))
                }
                placeholder="Suffix"
                className="col-span-1 px-2 py-1.5 bg-white border border-[#171717]/15 rounded"
              />
              <input
                type="text"
                value={st.heading}
                onChange={(e) =>
                  setStats((prev) => prev.map((x, i) => (i === idx ? { ...x, heading: e.target.value } : x)))
                }
                className="col-span-3 px-2 py-1.5 bg-white border border-[#171717]/15 rounded"
              />
              <input
                type="text"
                value={st.description}
                onChange={(e) =>
                  setStats((prev) => prev.map((x, i) => (i === idx ? { ...x, description: e.target.value } : x)))
                }
                className="col-span-4 px-2 py-1.5 bg-white border border-[#171717]/15 rounded"
              />
              <div className="col-span-2 flex justify-end gap-2">
                <label className="flex items-center gap-1">
                  <input
                    type="checkbox"
                    checked={st.visible}
                    onChange={(e) =>
                      setStats((prev) =>
                        prev.map((x, i) => (i === idx ? { ...x, visible: e.target.checked } : x)),
                      )
                    }
                  />
                  <span>Show</span>
                </label>
                <button type="button" onClick={() => void removeStat(st.id)} className="text-red-600">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#171717]">Industries Served ({industries.length})</h2>
          <button type="button" onClick={() => void saveIndustries()} className="px-4 py-2 rounded-lg bg-[#171717] text-white font-semibold">
            Save Industries
          </button>
        </div>

        <div className="space-y-2.5">
          {industries.map((ind, idx) => (
            <div key={ind.id} className="grid grid-cols-12 gap-2 items-center bg-[#FAF9F6] p-3 rounded-lg">
              <input
                type="text"
                value={ind.name}
                onChange={(e) =>
                  setIndustries((prev) => prev.map((x, i) => (i === idx ? { ...x, name: e.target.value } : x)))
                }
                className="col-span-3 px-2 py-1.5 bg-white border border-[#171717]/15 rounded"
              />
              <input
                type="text"
                value={ind.description}
                onChange={(e) =>
                  setIndustries((prev) =>
                    prev.map((x, i) => (i === idx ? { ...x, description: e.target.value } : x)),
                  )
                }
                className="col-span-5 px-2 py-1.5 bg-white border border-[#171717]/15 rounded"
              />
              <input
                type="text"
                value={ind.imageUrl || ''}
                onChange={(e) =>
                  setIndustries((prev) => prev.map((x, i) => (i === idx ? { ...x, imageUrl: e.target.value } : x)))
                }
                placeholder="Image URL"
                className="col-span-3 px-2 py-1.5 bg-white border border-[#171717]/15 rounded"
              />
              <label className="col-span-1 flex items-center gap-1 justify-end">
                <input
                  type="checkbox"
                  checked={ind.published}
                  onChange={(e) =>
                    setIndustries((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, published: e.target.checked } : x)),
                    )
                  }
                />
                <span>Live</span>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
