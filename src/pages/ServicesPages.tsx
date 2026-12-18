import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Info, Search } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { useDocumentSeo } from '../utils/router';
import { DynamicIcon } from '../components/IconResolver';

export function ServicesHubPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { bundle } = useCms();
  const initialCatSlug =
    new URLSearchParams(window.location.search).get('category') || 'all';
  const [selectedCatSlug, setSelectedCatSlug] = useState(initialCatSlug);
  const [queryText, setQueryText] = useState('');

  useDocumentSeo(
    'Digital Marketing & E-Commerce Services | S2X Media',
    'Explore S2X Media services across Performance Marketing, Shopify Development, Branding, Social Media, SEO, and AI Search Strategy.',
  );

  const categories = useMemo(
    () => [...bundle.serviceCategories].filter((c) => c.published).sort((a, b) => a.order - b.order),
    [bundle.serviceCategories],
  );

  const filteredServices = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return bundle.services
      .filter((s) => s.published)
      .filter((s) => {
        if (selectedCatSlug === 'all') return true;
        const cat = categories.find((c) => c.slug === selectedCatSlug);
        return cat ? s.categoryId === cat.id : true;
      })
      .filter(
        (s) =>
          !q ||
          s.title.toLowerCase().includes(q) ||
          s.shortDescription.toLowerCase().includes(q),
      )
      .sort((a, b) => a.order - b.order);
  }, [bundle.services, categories, selectedCatSlug, queryText]);

  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B58A3A] mb-3">
            Services Directory
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#171717]">
            Specialized Digital Marketing & E-Commerce Solutions
          </h1>
          <p className="mt-4 text-base text-[#171717]/75">
            Every capability is tailored around measurable business outcomes, transparent analytics,
            and creative excellence.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-8 border-b border-[#171717]/10">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCatSlug('all')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                selectedCatSlug === 'all'
                  ? 'bg-[#171717] text-white'
                  : 'bg-[#FAF9F6] text-[#171717]/75 hover:text-[#171717]'
              }`}
            >
              All Practices ({bundle.services.filter((s) => s.published).length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCatSlug(cat.slug)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  selectedCatSlug === cat.slug
                    ? 'bg-[#171717] text-white'
                    : 'bg-[#FAF9F6] text-[#171717]/75 hover:text-[#171717]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-[#171717]/45 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search services"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="Search services..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FAF9F6] border border-[#171717]/12 rounded-lg focus:outline-none focus:border-[#B58A3A]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredServices.map((svc) => {
            const cat = categories.find((c) => c.id === svc.categoryId);
            return (
              <article
                key={svc.id}
                className="bg-[#FAF9F6] border border-[#171717]/10 p-6 flex flex-col justify-between hover:border-[#B58A3A] hover:bg-white transition-all"
                style={{ borderRadius: 'var(--s2x-card-radius)' }}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-white border border-[#D8D0C1]/70 flex items-center justify-center text-[#B58A3A]">
                      <DynamicIcon name={svc.iconName} customUrl={svc.customIconUrl} className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-medium text-[#171717]/60 text-right">
                      {svc.availabilityType === 'emerging_strategy'
                        ? 'Emerging Strategy Only'
                        : cat?.title}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-[#171717]">{svc.title}</h2>
                  <p className="mt-2 text-sm text-[#171717]/70 leading-relaxed">
                    {svc.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#171717]/10 flex items-center justify-between">
                  <a
                    href={`/services/${svc.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/services/${svc.slug}`);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B58A3A] hover:underline"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  {svc.pricingNote && (
                    <span className="text-xs text-[#171717]/55 tabular-nums">{svc.pricingNote}</span>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {filteredServices.length === 0 && (
          <div className="py-16 text-center bg-[#FAF9F6] rounded-xl border border-[#171717]/10">
            <p className="text-base font-semibold text-[#171717]">No matching services found</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCatSlug('all');
                setQueryText('');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-[#171717] text-white text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function ServiceDetailPage({
  slug,
  onNavigate,
}: {
  slug: string;
  onNavigate: (path: string) => void;
}) {
  const { bundle } = useCms();
  const service = bundle.services.find((s) => s.slug === slug && s.published);
  const category = bundle.serviceCategories.find((c) => c.id === service?.categoryId);

  useDocumentSeo(
    service ? `${service.title} | S2X Media` : 'Service Not Found | S2X Media',
    service?.shortDescription || 'S2X Media digital growth service.',
  );

  if (!service) {
    return (
      <div className="max-w-[960px] mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#171717]">Service not found</h1>
        <button
          type="button"
          onClick={() => onNavigate('/services')}
          className="mt-6 px-5 py-3 rounded-lg bg-[#B58A3A] text-white text-sm font-semibold"
        >
          Back to All Services
        </button>
      </div>
    );
  }

  const related = bundle.services.filter(
    (s) =>
      s.published &&
      s.slug !== service.slug &&
      (service.relatedSlugs.includes(s.slug) || s.categoryId === service.categoryId),
  ).slice(0, 3);

  return (
    <div className="bg-white py-12 lg:py-20">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('/services')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#171717]/70 hover:text-[#B58A3A] mb-8"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Services</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#FAF9F6] border border-[#D8D0C1] flex items-center justify-center text-[#B58A3A]">
                <DynamicIcon name={service.iconName} customUrl={service.customIconUrl} className="w-6 h-6" />
              </div>
              <div className="text-xs text-[#171717]/60">
                <span className="font-semibold text-[#B58A3A]">{category?.title}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>
                  {service.availabilityType === 'emerging_strategy'
                    ? 'Strategy & Emerging Advisory'
                    : 'Active Agency Execution'}
                </span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#171717]">
              {service.title}
            </h1>

            <p className="text-lg text-[#171717]/80 leading-relaxed">{service.shortDescription}</p>

            {service.availabilityType === 'emerging_strategy' && (
              <div className="bg-[#FAF9F6] border border-[#D8D0C1] rounded-xl p-4 flex items-start gap-3 text-xs text-[#171717]/80">
                <Info className="w-4 h-4 text-[#B58A3A] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  <strong>Platform Transparency:</strong> This practice focuses on organic AI search
                  readiness, structured entity clarity, and strategic advisory. S2X Media never claims
                  access to unreleased or unavailable third-party AI ad inventory.
                </p>
              </div>
            )}

            {service.imageUrl && (
              <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#171717]/10">
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="pt-4 space-y-4">
              <h2 className="text-xl font-bold text-[#171717]">How We Deliver {service.title}</h2>
              <p className="text-base text-[#171717]/75 leading-relaxed whitespace-pre-line">
                {service.detailedDescription}
              </p>
            </div>

            <div className="pt-4">
              <h2 className="text-xl font-bold text-[#171717] mb-4">Key Benefits</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.benefits.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 bg-[#FAF9F6] border border-[#171717]/10 rounded-xl p-4 text-sm text-[#171717]/80"
                  >
                    <Check className="w-4 h-4 text-[#B58A3A] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#171717] text-white rounded-2xl p-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B58A3A]">
                Start With S2X Media
              </p>
              <h3 className="text-xl font-bold">Ready to Scope {service.title}?</h3>
              <p className="text-sm text-white/75 leading-relaxed">
                Request a tailored roadmap and transparent scope aligned with your current stage and
                budget.
              </p>
              {service.pricingNote && (
                <p className="text-xs text-[#D8D0C1] tabular-nums">
                  Engagement guide: {service.pricingNote}
                </p>
              )}
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="w-full py-3.5 px-5 rounded-lg bg-[#B58A3A] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                {service.ctaText || 'Request Consultation'}
              </button>
            </div>

            {related.length > 0 && (
              <div className="bg-[#FAF9F6] border border-[#171717]/10 rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-bold text-[#171717]">Related Services</h3>
                <div className="space-y-3">
                  {related.map((rel) => (
                    <a
                      key={rel.id}
                      href={`/services/${rel.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/services/${rel.slug}`);
                      }}
                      className="block p-3 bg-white border border-[#171717]/10 rounded-lg hover:border-[#B58A3A] transition-colors"
                    >
                      <p className="text-sm font-semibold text-[#171717]">{rel.title}</p>
                      <p className="text-xs text-[#171717]/60 mt-0.5 line-clamp-1">
                        {rel.shortDescription}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
