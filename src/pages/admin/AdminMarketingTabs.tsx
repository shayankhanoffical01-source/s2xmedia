import React, { useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';
import { deleteAdminDocument, saveAdminDocument } from '../../lib/cmsService';
import type {
  BlogPost,
  CmsBundle,
  FaqItem,
  OfferItem,
  SocialLink,
  TestimonialItem,
} from '../../types/cms';
import { isOfferCurrentlyActive, slugify } from '../../utils/validation';

interface MarketingTabProps {
  bundle: CmsBundle;
  isFirebaseAdmin: boolean;
  onSaved: () => Promise<void>;
}

// 1. Offers Manager
export function AdminOffersTab({ bundle, isFirebaseAdmin, onSaved }: MarketingTabProps) {
  const [offers, setOffers] = useState<OfferItem[]>(bundle.offers);
  const [msg, setMsg] = useState<string | null>(null);

  const addOffer = () => {
    setOffers((prev) => [
      {
        id: `offer-${Date.now()}`,
        packageName: 'New Growth Package',
        price: '$990',
        discountPercent: 10,
        description: 'Custom growth campaign package.',
        inclusions: ['Strategy Kickoff', 'Ad Creative Pack'],
        startDate: new Date().toISOString().slice(0, 10),
        expiryDate: '2027-12-31',
        ctaText: 'Claim Offer',
        connectWhatsapp: true,
        active: true,
        order: prev.length + 1,
      },
      ...prev,
    ]);
  };

  const saveOffer = async (offer: OfferItem) => {
    if (!isFirebaseAdmin) {
      setMsg('Connect Google Owner account to save offers.');
      return;
    }
    await saveAdminDocument('offers', offer, 'Saved offer');
    await onSaved();
    setMsg(`Saved "${offer.packageName}" to Firestore.`);
  };

  const removeOffer = async (id: string) => {
    setOffers((prev) => prev.filter((o) => o.id !== id));
    if (isFirebaseAdmin) {
      await deleteAdminDocument('offers', id, 'Deleted offer');
      await onSaved();
    }
  };

  return (
    <div className="space-y-5 text-xs">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#171717]">Offers & Packages Manager</h2>
          <p className="text-[#171717]/65">Expired offers stop displaying automatically on the live site.</p>
        </div>
        <button
          type="button"
          onClick={addOffer}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#171717] text-white font-semibold"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Create Offer</span>
        </button>
      </div>

      {msg && <p className="p-3 rounded-lg bg-[#FAF9F6] border border-[#B58A3A]">{msg}</p>}

      <div className="space-y-4">
        {offers.map((offer, idx) => {
          const liveNow = isOfferCurrentlyActive(offer);
          const update = (patch: Partial<OfferItem>) =>
            setOffers((prev) => prev.map((o, i) => (i === idx ? { ...o, ...patch } : o)));
          return (
            <div key={offer.id} className="bg-white border border-[#171717]/10 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-[#171717]">
                  {offer.packageName} ·{' '}
                  <span className={liveNow ? 'text-emerald-700' : 'text-[#171717]/50'}>
                    {liveNow ? 'Active & Displaying' : 'Inactive / Expired'}
                  </span>
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => void removeOffer(offer.id)}
                    className="p-1.5 text-red-600 rounded hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void saveOffer(offer)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#B58A3A] text-white font-semibold"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  type="text"
                  value={offer.packageName}
                  onChange={(e) => update({ packageName: e.target.value })}
                  placeholder="Package Name"
                  className="sm:col-span-2 px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
                <input
                  type="text"
                  value={offer.price}
                  onChange={(e) => update({ price: e.target.value })}
                  placeholder="Price"
                  className="px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
                <input
                  type="number"
                  value={offer.discountPercent || 0}
                  onChange={(e) => update({ discountPercent: Number(e.target.value) })}
                  placeholder="Discount %"
                  className="px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
                <input
                  type="date"
                  value={offer.startDate || ''}
                  onChange={(e) => update({ startDate: e.target.value })}
                  className="px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
                <input
                  type="date"
                  value={offer.expiryDate || ''}
                  onChange={(e) => update({ expiryDate: e.target.value })}
                  className="px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
                <input
                  type="text"
                  value={offer.bannerUrl || ''}
                  onChange={(e) => update({ bannerUrl: e.target.value })}
                  placeholder="Banner Image URL"
                  className="sm:col-span-2 px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>

              <textarea
                rows={2}
                value={offer.description}
                onChange={(e) => update({ description: e.target.value })}
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />

              <textarea
                rows={2}
                value={offer.inclusions.join('\n')}
                onChange={(e) =>
                  update({
                    inclusions: e.target.value
                      .split('\n')
                      .map((l) => l.trim())
                      .filter(Boolean),
                  })
                }
                placeholder="Inclusions (one per line)"
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />

              <div className="flex flex-wrap gap-6 pt-1">
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={offer.active}
                    onChange={(e) => update({ active: e.target.checked })}
                  />
                  <span>Active</span>
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={offer.connectWhatsapp}
                    onChange={(e) => update({ connectWhatsapp: e.target.checked })}
                  />
                  <span>Connect CTA to WhatsApp</span>
                </label>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 2. Testimonials Manager
export function AdminTestimonialsTab({ bundle, isFirebaseAdmin, onSaved }: MarketingTabProps) {
  const [items, setItems] = useState<TestimonialItem[]>(bundle.testimonials);
  const [msg, setMsg] = useState<string | null>(null);

  const addItem = () => {
    setItems((prev) => [
      {
        id: `test-${Date.now()}`,
        clientName: 'Client Name',
        clientRole: 'Founder',
        brandName: 'Client Brand',
        feedback: 'Client feedback statement.',
        rating: 5,
        date: new Date().toISOString().slice(0, 7),
        isDemo: false,
        order: prev.length + 1,
        published: true,
      },
      ...prev,
    ]);
  };

  const saveItem = async (item: TestimonialItem) => {
    if (!isFirebaseAdmin) {
      setMsg('Connect Google Owner account to save testimonials.');
      return;
    }
    await saveAdminDocument('testimonials', item, 'Saved testimonial');
    await onSaved();
    setMsg(`Saved testimonial from ${item.clientName}.`);
  };

  const deleteItem = async (id: string) => {
    setItems((prev) => prev.filter((t) => t.id !== id));
    if (isFirebaseAdmin) {
      await deleteAdminDocument('testimonials', id, 'Deleted testimonial');
      await onSaved();
    }
  };

  return (
    <div className="space-y-5 text-xs">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#171717]">Testimonials Manager</h2>
          <p className="text-[#171717]/65">Keep demo templates clearly flagged until replaced with genuine client reviews.</p>
        </div>
        <button
          type="button"
          onClick={addItem}
          className="px-4 py-2 rounded-lg bg-[#171717] text-white font-semibold"
        >
          + Add Testimonial
        </button>
      </div>

      {msg && <p className="p-3 rounded-lg bg-[#FAF9F6] border border-[#B58A3A]">{msg}</p>}

      <div className="space-y-3">
        {items.map((item, idx) => {
          const update = (patch: Partial<TestimonialItem>) =>
            setItems((prev) => prev.map((t, i) => (i === idx ? { ...t, ...patch } : t)));
          return (
            <div key={item.id} className="bg-white border border-[#171717]/10 rounded-xl p-5 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  type="text"
                  value={item.clientName}
                  onChange={(e) => update({ clientName: e.target.value })}
                  placeholder="Client Name"
                  className="px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
                <input
                  type="text"
                  value={item.clientRole}
                  onChange={(e) => update({ clientRole: e.target.value })}
                  placeholder="Role"
                  className="px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
                <input
                  type="text"
                  value={item.brandName}
                  onChange={(e) => update({ brandName: e.target.value })}
                  placeholder="Brand Name"
                  className="px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
                <input
                  type="text"
                  value={item.photoUrl || ''}
                  onChange={(e) => update({ photoUrl: e.target.value })}
                  placeholder="Client Photo URL"
                  className="px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <textarea
                rows={2}
                value={item.feedback}
                onChange={(e) => update({ feedback: e.target.value })}
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={item.isDemo}
                      onChange={(e) => update({ isDemo: e.target.checked })}
                    />
                    <span>Demo Placeholder</span>
                  </label>
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={item.published}
                      onChange={(e) => update({ published: e.target.checked })}
                    />
                    <span>Published</span>
                  </label>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => void deleteItem(item.id)} className="text-red-600 px-2">
                    Delete
                  </button>
                  <button
                    type="button"
                    onClick={() => void saveItem(item)}
                    className="px-4 py-1.5 rounded-lg bg-[#B58A3A] text-white font-semibold"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 3. Blog CMS Manager
export function AdminBlogsTab({ bundle, isFirebaseAdmin, onSaved }: MarketingTabProps) {
  const [posts, setPosts] = useState<BlogPost[]>(bundle.blogs);
  const [selectedId, setSelectedId] = useState<string>(bundle.blogs[0]?.id || '');
  const [msg, setMsg] = useState<string | null>(null);
  const active = posts.find((p) => p.id === selectedId) || posts[0];

  const updateActive = (patch: Partial<BlogPost>) => {
    if (!active) return;
    setPosts((prev) => prev.map((p) => (p.id === active.id ? { ...p, ...patch } : p)));
  };

  const addPost = () => {
    const id = `blog-${Date.now()}`;
    const post: BlogPost = {
      id,
      title: 'New Insights Article',
      slug: `article-${Date.now()}`,
      category: bundle.blogCategories[0]?.name || 'Digital Marketing',
      excerpt: 'Concise summary for listing cards.',
      content: 'Write your full article content here...',
      tags: ['Digital Marketing'],
      authorName: 'S2X Media Team',
      readTime: '4 min read',
      published: false,
      publishedAt: new Date().toISOString().slice(0, 10),
    };
    setPosts((prev) => [post, ...prev]);
    setSelectedId(id);
  };

  const saveSelected = async () => {
    if (!active || !isFirebaseAdmin) {
      setMsg('Connect Google Owner account to save blog posts.');
      return;
    }
    await saveAdminDocument('blogs', active, 'Saved blog post');
    await onSaved();
    setMsg(`Saved "${active.title}".`);
  };

  const deleteSelected = async () => {
    if (!active) return;
    setPosts((prev) => prev.filter((p) => p.id !== active.id));
    if (isFirebaseAdmin) {
      await deleteAdminDocument('blogs', active.id, 'Deleted blog post');
      await onSaved();
    }
  };

  return (
    <div className="space-y-5 text-xs">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#171717]">Insights & Blog CMS ({posts.length})</h2>
          <p className="text-[#171717]/65">Create, schedule, edit SEO metadata, and publish articles.</p>
        </div>
        <button
          type="button"
          onClick={addPost}
          className="px-4 py-2 rounded-lg bg-[#171717] text-white font-semibold"
        >
          + New Article
        </button>
      </div>

      {msg && <p className="p-3 rounded-lg bg-[#FAF9F6] border border-[#B58A3A]">{msg}</p>}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white border border-[#171717]/10 rounded-xl p-3 space-y-1">
          {posts.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg ${
                p.id === active?.id ? 'bg-[#171717] text-white' : 'hover:bg-[#FAF9F6]'
              }`}
            >
              <p className="font-semibold truncate">{p.title}</p>
              <p className="opacity-65 text-[11px]">
                {p.category} · {p.published ? 'Published' : 'Draft'}
              </p>
            </button>
          ))}
        </div>

        {active && (
          <div className="lg:col-span-8 bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="block font-semibold mb-1">Article Title</label>
                <input
                  type="text"
                  value={active.title}
                  onChange={(e) => updateActive({ title: e.target.value, slug: slugify(e.target.value) })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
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
                <label className="block font-semibold mb-1">Category</label>
                <select
                  value={active.category}
                  onChange={(e) => updateActive({ category: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                >
                  {bundle.blogCategories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-1">Featured Image URL</label>
                <input
                  type="text"
                  value={active.featuredImageUrl || ''}
                  onChange={(e) => updateActive({ featuredImageUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Schedule Publication (Optional)</label>
                <input
                  type="datetime-local"
                  value={active.scheduledAt || ''}
                  onChange={(e) => updateActive({ scheduledAt: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">SEO Title</label>
                <input
                  type="text"
                  value={active.seoTitle || ''}
                  onChange={(e) => updateActive({ seoTitle: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">SEO Meta Description</label>
                <input
                  type="text"
                  value={active.metaDescription || ''}
                  onChange={(e) => updateActive({ metaDescription: e.target.value })}
                  className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Excerpt</label>
              <textarea
                rows={2}
                value={active.excerpt}
                onChange={(e) => updateActive({ excerpt: e.target.value })}
                className="w-full px-3 py-2 border border-[#171717]/15 rounded-lg"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Article Content</label>
              <textarea
                rows={6}
                value={active.content}
                onChange={(e) => updateActive({ content: e.target.value })}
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
                <span>Published</span>
              </label>
              <div className="flex gap-2">
                <button type="button" onClick={() => void deleteSelected()} className="text-red-600 px-3">
                  Delete
                </button>
                <button
                  type="button"
                  onClick={() => void saveSelected()}
                  className="px-4 py-2 rounded-lg bg-[#B58A3A] text-white font-semibold"
                >
                  Save Article
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// 4. FAQs & Social Links Manager
export function AdminFaqsAndSocialTab({ bundle, isFirebaseAdmin, onSaved }: MarketingTabProps) {
  const [faqs, setFaqs] = useState<FaqItem[]>(bundle.faqs);
  const [socials, setSocials] = useState<SocialLink[]>(bundle.socialLinks);
  const [msg, setMsg] = useState<string | null>(null);

  const addFaq = () => {
    setFaqs((prev) => [
      ...prev,
      {
        id: `faq-${Date.now()}`,
        question: 'New FAQ Question?',
        answer: 'Detailed answer here.',
        order: prev.length + 1,
        published: true,
      },
    ]);
  };

  const saveFaqs = async () => {
    if (!isFirebaseAdmin) {
      setMsg('Connect Google Owner account to save FAQs.');
      return;
    }
    for (const f of faqs) {
      await saveAdminDocument('faqs', f, 'Saved FAQ');
    }
    await onSaved();
    setMsg('FAQs updated in Firestore.');
  };

  const deleteFaq = async (id: string) => {
    setFaqs((prev) => prev.filter((f) => f.id !== id));
    if (isFirebaseAdmin) {
      await deleteAdminDocument('faqs', id, 'Deleted FAQ');
      await onSaved();
    }
  };

  const saveSocials = async () => {
    if (!isFirebaseAdmin) {
      setMsg('Connect Google Owner account to save social links.');
      return;
    }
    for (const s of socials) {
      await saveAdminDocument('social_links', s, 'Updated social link');
    }
    await onSaved();
    setMsg('Social links updated across header, contact, and footer.');
  };

  return (
    <div className="space-y-8 text-xs">
      {msg && <p className="p-3 rounded-lg bg-[#FAF9F6] border border-[#B58A3A]">{msg}</p>}

      <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#171717]">FAQ Accordion Manager</h2>
          <div className="flex gap-2">
            <button type="button" onClick={addFaq} className="px-3 py-2 rounded-lg border border-[#171717]/15 font-semibold">
              + Add FAQ
            </button>
            <button type="button" onClick={() => void saveFaqs()} className="px-4 py-2 rounded-lg bg-[#B58A3A] text-white font-semibold">
              Save FAQs
            </button>
          </div>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div key={faq.id} className="p-4 bg-[#FAF9F6] rounded-xl space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={faq.question}
                  onChange={(e) =>
                    setFaqs((prev) => prev.map((x, i) => (i === idx ? { ...x, question: e.target.value } : x)))
                  }
                  className="flex-1 px-3 py-2 bg-white border border-[#171717]/15 rounded-lg font-semibold"
                />
                <label className="flex items-center gap-1">
                  <input
                    type="checkbox"
                    checked={faq.published}
                    onChange={(e) =>
                      setFaqs((prev) => prev.map((x, i) => (i === idx ? { ...x, published: e.target.checked } : x)))
                    }
                  />
                  <span>Live</span>
                </label>
                <button type="button" onClick={() => void deleteFaq(faq.id)} className="text-red-600 p-1">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <textarea
                rows={2}
                value={faq.answer}
                onChange={(e) =>
                  setFaqs((prev) => prev.map((x, i) => (i === idx ? { ...x, answer: e.target.value } : x)))
                }
                className="w-full px-3 py-2 bg-white border border-[#171717]/15 rounded-lg"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#171717]">Social Links Manager</h2>
          <button type="button" onClick={() => void saveSocials()} className="px-4 py-2 rounded-lg bg-[#171717] text-white font-semibold">
            Save Social Links
          </button>
        </div>
        <div className="space-y-2.5">
          {socials.map((soc, idx) => (
            <div key={soc.id} className="grid grid-cols-12 gap-2 items-center bg-[#FAF9F6] p-3 rounded-lg">
              <span className="col-span-2 font-semibold">{soc.platform}</span>
              <input
                type="url"
                value={soc.url}
                onChange={(e) =>
                  setSocials((prev) => prev.map((x, i) => (i === idx ? { ...x, url: e.target.value } : x)))
                }
                placeholder="https://..."
                className="col-span-6 px-2.5 py-1.5 bg-white border border-[#171717]/15 rounded"
              />
              <input
                type="text"
                value={soc.customIconUrl || ''}
                onChange={(e) =>
                  setSocials((prev) =>
                    prev.map((x, i) => (i === idx ? { ...x, customIconUrl: e.target.value } : x)),
                  )
                }
                placeholder="Custom icon URL (optional)"
                className="col-span-3 px-2.5 py-1.5 bg-white border border-[#171717]/15 rounded"
              />
              <label className="col-span-1 flex items-center justify-end gap-1">
                <input
                  type="checkbox"
                  checked={soc.enabled}
                  onChange={(e) =>
                    setSocials((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, enabled: e.target.checked } : x)),
                    )
                  }
                />
                <span>On</span>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
