import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MessageCircle,
  Star,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import type { HomepageSection, StatisticItem } from '../types/cms';
import { buildWhatsappUrl, isBlogCurrentlyVisible, isOfferCurrentlyActive } from '../utils/validation';
import { DynamicIcon } from './IconResolver';

// 1. Horizontal Brand Logo Slider (Only genuine uploaded collaborations)
export function BrandSliderSection({ sectionMeta }: { sectionMeta?: HomepageSection }) {
  const { bundle } = useCms();
  const { settings, brands } = bundle;
  const activeBrands = brands.filter((b) => b.published && b.logoUrl).sort((a, b) => a.order - b.order);

  if (!settings.brandSliderEnabled || activeBrands.length === 0) {
    return null;
  }

  const repeated = activeBrands.length < 6 ? [...activeBrands, ...activeBrands, ...activeBrands] : [...activeBrands, ...activeBrands];

  return (
    <section
      className="py-10 border-b border-[#171717]/8 overflow-hidden"
      style={{ backgroundColor: sectionMeta?.backgroundColor || '#FFFFFF' }}
      aria-label="Brand Collaborations"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex items-center justify-between">
        <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#171717]/50">
          {sectionMeta?.title || 'Genuine Brand Collaborations'}
        </p>
        <p className="text-xs text-[#171717]/45 tabular-nums">{activeBrands.length} Verified Partners</p>
      </div>
      <div className="relative overflow-hidden">
        <div className="animate-brand-marquee flex items-center gap-12 px-4">
          {repeated.map((brand, idx) => (
            <div
              key={`${brand.id}-${idx}`}
              className="flex items-center gap-3 shrink-0 opacity-80 hover:opacity-100 transition-opacity"
            >
              <img
                src={brand.logoUrl}
                alt={brand.name}
                referrerPolicy="no-referrer"
                className="h-9 w-auto max-w-[140px] object-contain"
              />
              <span className="text-xs font-semibold text-[#171717]/70 whitespace-nowrap">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 2. Comprehensive Services Section with Category Tabs A-F
export function ServicesSection({
  sectionMeta,
  onNavigate,
}: {
  sectionMeta?: HomepageSection;
  onNavigate: (path: string) => void;
}) {
  const { bundle } = useCms();
  const categories = useMemo(
    () => [...bundle.serviceCategories].filter((c) => c.published).sort((a, b) => a.order - b.order),
    [bundle.serviceCategories],
  );
  const [selectedCatId, setSelectedCatId] = useState<string>(categories[0]?.id || 'cat-performance');
  const [expandedCatId, setExpandedCatId] = useState<string | null>(null);

  useEffect(() => {
    if (categories.length > 0 && !categories.some((c) => c.id === selectedCatId)) {
      setSelectedCatId(categories[0].id);
    }
  }, [categories, selectedCatId]);

  const activeCategory = categories.find((c) => c.id === selectedCatId) || categories[0];
  const categoryServices = useMemo(
    () =>
      bundle.services
        .filter((s) => s.published && s.categoryId === activeCategory?.id)
        .sort((a, b) => a.order - b.order),
    [bundle.services, activeCategory],
  );
  const isExpanded = expandedCatId === activeCategory?.id;
  const displayedServices = isExpanded ? categoryServices : categoryServices.slice(0, 6);

  return (
    <section
      id="services"
      className="py-16 lg:py-24"
      style={{
        backgroundColor: sectionMeta?.backgroundColor || '#FFFFFF',
        color: sectionMeta?.textColor || '#171717',
      }}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B58A3A] mb-3">
              Capabilities & Practices
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
              {sectionMeta?.title || 'Full-Spectrum Growth Capabilities'}
            </h2>
            <p className="mt-3 text-base text-[#171717]/70">
              {sectionMeta?.subtitle ||
                'Six specialized practices engineered to build brand demand and measurable revenue.'}
            </p>
          </div>
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/services');
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#171717] hover:text-[#B58A3A] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore Full Service Directory</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Category Selector Tabs */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="flex flex-wrap gap-2 p-1.5 bg-[#FAF9F6] border border-[#171717]/10 rounded-xl mb-8"
        >
          {categories.map((cat) => {
            const active = cat.id === activeCategory?.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCatId(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#171717] text-white shadow-sm'
                    : 'text-[#171717]/75 hover:text-[#171717] hover:bg-white'
                }`}
              >
                <DynamicIcon name={cat.iconName} className="w-4 h-4 text-[#B58A3A]" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {activeCategory && (
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#171717]/10">
            <div>
              <h3 className="text-xl font-bold text-[#171717]">{activeCategory.title}</h3>
              <p className="text-sm text-[#171717]/70 mt-1 max-w-2xl">{activeCategory.description}</p>
            </div>
            {activeCategory.slug === 'ai-search-and-emerging-marketing' && (
              <p className="text-xs text-[#171717]/75 bg-[#FAF9F6] border border-[#D8D0C1] rounded-lg px-3.5 py-2 max-w-md">
                Transparency notice: We clearly distinguish live AEO/GEO & AI workflow capabilities from
                strategy-only emerging AI advertising research.
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedServices.map((svc) => (
            <article
              key={svc.id}
              className="group bg-[#FAF9F6] border border-[#171717]/10 p-6 flex flex-col justify-between hover:border-[#B58A3A] hover:bg-white transition-all duration-200"
              style={{ borderRadius: 'var(--s2x-card-radius)' }}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-white border border-[#D8D0C1]/70 flex items-center justify-center text-[#B58A3A] shrink-0 group-hover:bg-[#B58A3A] group-hover:text-white transition-colors">
                    <DynamicIcon name={svc.iconName} customUrl={svc.customIconUrl} className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-medium text-[#171717]/55 text-right">
                    {svc.availabilityType === 'emerging_strategy'
                      ? 'Strategy & Readiness'
                      : activeCategory?.title}
                  </span>
                </div>

                <h4 className="text-base font-bold text-[#171717] group-hover:text-[#B58A3A] transition-colors">
                  {svc.title}
                </h4>
                <p className="mt-2 text-sm text-[#171717]/70 leading-relaxed line-clamp-3">
                  {svc.shortDescription}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#171717]/8 flex items-center justify-between">
                <a
                  href={`/services/${svc.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/services/${svc.slug}`);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] group-hover:text-[#B58A3A] transition-colors"
                >
                  <span>View Service Details</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                {svc.pricingNote && (
                  <span className="text-xs text-[#171717]/55 tabular-nums">{svc.pricingNote}</span>
                )}
              </div>
            </article>
          ))}
        </div>

        {categoryServices.length > 6 && activeCategory && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#171717]/8">
            <p className="text-xs text-[#171717]/60 tabular-nums">
              Showing {displayedServices.length} of {categoryServices.length} services in {activeCategory.title}
            </p>
            <button
              type="button"
              onClick={() => setExpandedCatId(isExpanded ? null : activeCategory.id)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#171717]/15 bg-[#FAF9F6] text-xs font-semibold text-[#171717] hover:border-[#B58A3A] hover:bg-white transition-colors"
            >
              <span>{isExpanded ? 'Show Compact View (6)' : `Show All ${categoryServices.length} Services`}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

// 3. Smooth Animated Statistics Section
function AnimatedStatCounter({ stat }: { stat: StatisticItem }) {
  const [displayNum, setDisplayNum] = useState<number>(stat.numericTarget ?? 0);
  const hasAnimated = useRef(false);
  const elRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const target = stat.numericTarget;
    if (typeof target !== 'number' || Number.isNaN(target)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayNum(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 900;
          const start = performance.now();
          const tick = (now: number) => {
            const elapsed = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            setDisplayNum(Math.round(eased * target));
            if (elapsed < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 },
    );

    if (elRef.current) observer.observe(elRef.current);
    return () => observer.disconnect();
  }, [stat.numericTarget]);

  return (
    <div
      ref={elRef}
      className="bg-white border border-[#171717]/10 p-6 flex flex-col justify-between"
      style={{ borderRadius: 'var(--s2x-card-radius)' }}
    >
      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="text-xs font-semibold text-[#171717]/55">{stat.heading}</span>
        <div className="w-8 h-8 rounded-lg bg-[#FAF9F6] border border-[#D8D0C1]/70 flex items-center justify-center text-[#B58A3A]">
          <DynamicIcon name={stat.iconName} className="w-4 h-4" />
        </div>
      </div>
      <p className="text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] tabular-nums">
        {typeof stat.numericTarget === 'number' ? `${displayNum}${stat.suffix || ''}` : stat.value}
      </p>
      <p className="mt-2 text-xs text-[#171717]/65 leading-relaxed">{stat.description}</p>
    </div>
  );
}

export function StatisticsSection({ sectionMeta }: { sectionMeta?: HomepageSection }) {
  const { bundle } = useCms();
  const visibleStats = [...bundle.statistics]
    .filter((s) => s.visible)
    .sort((a, b) => a.order - b.order);

  if (visibleStats.length === 0) return null;

  return (
    <section
      className="py-14 lg:py-20 border-y border-[#171717]/8"
      style={{
        backgroundColor: sectionMeta?.backgroundColor || '#FAF9F6',
        color: sectionMeta?.textColor || '#171717',
      }}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B58A3A] mb-2">
              Agency Snapshot
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {sectionMeta?.title || 'Measured Agency Milestones'}
            </h2>
          </div>
          <p className="text-sm text-[#171717]/65 max-w-md">
            {sectionMeta?.subtitle ||
              'Transparent baseline figures managed dynamically from the agency dashboard.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {visibleStats.map((stat) => (
            <AnimatedStatCounter key={stat.id} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}

// 4. Portfolio Showcase (5 Sample Case Study Templates + Admin Projects)
export function PortfolioSection({
  sectionMeta,
  onNavigate,
}: {
  sectionMeta?: HomepageSection;
  onNavigate: (path: string) => void;
}) {
  const { bundle } = useCms();
  const projects = [...bundle.portfolio]
    .filter((p) => p.published && p.featured)
    .sort((a, b) => a.order - b.order);

  return (
    <section
      id="portfolio"
      className="py-16 lg:py-24"
      style={{
        backgroundColor: sectionMeta?.backgroundColor || '#FFFFFF',
        color: sectionMeta?.textColor || '#171717',
      }}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B58A3A] mb-3">
              Case Studies & Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
              {sectionMeta?.title || 'Selected Case Study Templates'}
            </h2>
            <p className="mt-3 text-base text-[#171717]/70">
              {sectionMeta?.subtitle}
            </p>
          </div>
          <a
            href="/portfolio"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/portfolio');
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#171717] hover:text-[#B58A3A] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Full Portfolio</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj, index) => (
            <article
              key={proj.id}
              className={`group border border-[#171717]/10 bg-[#FAF9F6] overflow-hidden flex flex-col justify-between hover:border-[#B58A3A] transition-all duration-200 ${
                index === 0 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
              style={{ borderRadius: 'var(--s2x-card-radius)' }}
            >
              <a
                href={`/portfolio/${proj.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/portfolio/${proj.slug}`);
                }}
                className="block relative aspect-[16/10] overflow-hidden bg-[#F3F3F3]"
              >
                {proj.coverImageUrl ? (
                  <img
                    src={proj.coverImageUrl}
                    alt={`${proj.brandName} — ${proj.projectTitle}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#F3F3F3] text-sm font-semibold text-[#171717]/50">
                    {proj.brandName}
                  </div>
                )}
              </a>

              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#171717]/60 mb-2">
                    <span className="font-semibold text-[#B58A3A]">{proj.brandName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{proj.industry}</span>
                    {proj.isDemoTemplate && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#171717]/75">Demonstration Template</span>
                      </>
                    )}
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#171717] group-hover:text-[#B58A3A] transition-colors">
                    <a
                      href={`/portfolio/${proj.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/portfolio/${proj.slug}`);
                      }}
                    >
                      {proj.projectTitle}
                    </a>
                  </h3>
                  <p className="mt-2 text-sm text-[#171717]/70 leading-relaxed line-clamp-2">
                    {proj.projectDescription}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#171717]/10 flex items-center justify-between gap-4">
                  <span className="text-xs text-[#171717]/60 truncate">
                    {proj.servicesDelivered.slice(0, 3).join(' · ')}
                  </span>
                  <a
                    href={`/portfolio/${proj.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/portfolio/${proj.slug}`);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#171717] hover:text-[#B58A3A] whitespace-nowrap shrink-0"
                  >
                    <span>Inspect Case</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// 5. Industries Section
export function IndustriesSection({
  sectionMeta,
  onNavigate,
}: {
  sectionMeta?: HomepageSection;
  onNavigate: (path: string) => void;
}) {
  const { bundle } = useCms();
  const industries = [...bundle.industries]
    .filter((i) => i.published)
    .sort((a, b) => a.order - b.order);

  return (
    <section
      id="industries"
      className="py-16 lg:py-24 border-y border-[#171717]/8"
      style={{
        backgroundColor: sectionMeta?.backgroundColor || '#FAF9F6',
        color: sectionMeta?.textColor || '#171717',
      }}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B58A3A] mb-3">
              Sector Expertise
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
              {sectionMeta?.title || 'Industries We Serve'}
            </h2>
            <p className="mt-3 text-base text-[#171717]/70">{sectionMeta?.subtitle}</p>
          </div>
          <a
            href="/industries"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/industries');
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#171717] hover:text-[#B58A3A] transition-colors whitespace-nowrap"
          >
            <span>All Sector Playbooks</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((ind) => (
            <div
              key={ind.id}
              className="bg-white border border-[#171717]/10 p-6 flex flex-col justify-between hover:border-[#B58A3A] transition-colors h-full"
              style={{ borderRadius: 'var(--s2x-card-radius)' }}
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-[#FAF9F6] border border-[#D8D0C1]/70 flex items-center justify-center text-[#B58A3A] mb-4">
                  <DynamicIcon name={ind.iconName} className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#171717]">{ind.name}</h3>
                <p className="mt-2 text-xs text-[#171717]/70 leading-relaxed">
                  {ind.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 6. Interactive 5-Step Strategic Partner Process
export function ProcessSection({ sectionMeta }: { sectionMeta?: HomepageSection }) {
  const { bundle } = useCms();
  const process = bundle.settings.processConfig;
  const [activeIndex, setActiveIndex] = useState(0);

  if (!process.visible || process.steps.length === 0) return null;
  const activeStep = process.steps[activeIndex] || process.steps[0];

  return (
    <section
      id="process"
      className="py-16 lg:py-24"
      style={{
        backgroundColor: sectionMeta?.backgroundColor || '#FFFFFF',
        color: sectionMeta?.textColor || '#171717',
      }}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B58A3A] mb-3">
            {process.kicker}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {process.heading}
          </h2>
          <p className="mt-3 text-base text-[#171717]/70">{process.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Interactive Timeline */}
          <div className="lg:col-span-6 space-y-2.5">
            {process.steps.map((step, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={selected}
                  className={`w-full text-left p-5 rounded-xl border transition-all duration-200 flex items-start gap-4 ${
                    selected
                      ? 'bg-[#171717] text-white border-[#171717] shadow-sm'
                      : 'bg-[#FAF9F6] text-[#171717] border-[#171717]/10 hover:border-[#B58A3A]'
                  }`}
                >
                  <span
                    className={`text-sm font-mono font-semibold tabular-nums mt-0.5 ${
                      selected ? 'text-[#B58A3A]' : 'text-[#171717]/45'
                    }`}
                  >
                    {step.stepNumber}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold tracking-wide">{step.title}</p>
                    <p
                      className={`text-xs sm:text-sm mt-1 ${
                        selected ? 'text-white/80' : 'text-[#171717]/70'
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Step Visual Composition */}
          <div className="lg:col-span-6 flex">
            <div
              className="w-full bg-[#FAF9F6] border border-[#171717]/10 p-8 sm:p-10 flex flex-col justify-between"
              style={{ borderRadius: 'var(--s2x-card-radius)' }}
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#171717]/10 pb-5 mb-6">
                  <span className="text-xs font-mono font-semibold text-[#B58A3A] tabular-nums">
                    Stage {activeStep.stepNumber} of 0{process.steps.length}
                  </span>
                  <span className="text-xs font-medium text-[#171717]/55">S2X Growth Methodology</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-[#171717]">
                  {activeStep.title}
                </h3>
                <p className="mt-3 text-base font-medium text-[#171717]/85">
                  {activeStep.description}
                </p>
                <p className="mt-4 text-sm text-[#171717]/70 leading-relaxed">
                  {activeStep.detail}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#171717]/10">
                <div className="grid grid-cols-5 gap-2">
                  {process.steps.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select step ${s.title}`}
                      className={`h-2 rounded-full transition-colors ${
                        idx <= activeIndex ? 'bg-[#B58A3A]' : 'bg-[#D8D0C1]/60'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// 7. Testimonials Carousel
export function TestimonialsSection({ sectionMeta }: { sectionMeta?: HomepageSection }) {
  const { bundle } = useCms();
  const items = [...bundle.testimonials]
    .filter((t) => t.published)
    .sort((a, b) => a.order - b.order);
  const [idx, setIdx] = useState(0);

  if (items.length === 0) return null;
  const current = items[idx % items.length];

  return (
    <section
      className="py-16 lg:py-24 border-y border-[#171717]/8"
      style={{
        backgroundColor: sectionMeta?.backgroundColor || '#FAF9F6',
        color: sectionMeta?.textColor || '#171717',
      }}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B58A3A] mb-2">
              Client Voices
            </p>
            <h2 className="text-3xl font-bold tracking-tight">
              {sectionMeta?.title || 'Client Perspectives'}
            </h2>
            <p className="text-sm text-[#171717]/65 mt-1">{sectionMeta?.subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIdx((prev) => (prev - 1 + items.length) % items.length)}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-lg border border-[#171717]/15 bg-white flex items-center justify-center hover:border-[#B58A3A] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIdx((prev) => (prev + 1) % items.length)}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-lg border border-[#171717]/15 bg-white flex items-center justify-center hover:border-[#B58A3A] transition-colors"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="bg-white border border-[#171717]/10 p-8 sm:p-12"
          style={{ borderRadius: 'var(--s2x-card-radius)' }}
        >
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-1 text-[#B58A3A]" aria-label={`${current.rating} out of 5 stars`}>
              {Array.from({ length: Math.min(5, Math.max(1, current.rating)) }).map((_, sIdx) => (
                <Star key={sIdx} className="w-4 h-4 fill-[#B58A3A]" aria-hidden="true" />
              ))}
            </div>
            <div className="text-xs text-[#171717]/55 flex items-center gap-2">
              {current.isDemo && <span className="font-semibold text-[#B58A3A]">Demo Placeholder</span>}
              {current.date && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{current.date}</span>
                </>
              )}
            </div>
          </div>

          <blockquote className="text-lg sm:text-2xl font-medium text-[#171717] leading-relaxed max-w-4xl">
            “{current.feedback}”
          </blockquote>

          <div className="mt-8 pt-6 border-t border-[#171717]/10 flex items-center gap-4">
            {current.photoUrl ? (
              <img
                src={current.photoUrl}
                alt={current.clientName}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover border border-[#D8D0C1]"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-[#FAF9F6] border border-[#D8D0C1] flex items-center justify-center text-sm font-bold text-[#B58A3A]">
                {current.clientName.slice(0, 2).toUpperCase()}
              </div>
            )}
            <div>
              <p className="text-sm font-bold text-[#171717]">{current.clientName}</p>
              <p className="text-xs text-[#171717]/65">
                {current.clientRole} · {current.brandName}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// 8. Promotional Growth Banner & Active Offers Preview
export function PromoSection({
  sectionMeta,
  onNavigate,
}: {
  sectionMeta?: HomepageSection;
  onNavigate: (path: string) => void;
}) {
  const { bundle } = useCms();
  const promo = bundle.settings.promoConfig;
  const activeOffers = useMemo(
    () => bundle.offers.filter((o) => isOfferCurrentlyActive(o)).sort((a, b) => a.order - b.order),
    [bundle.offers],
  );

  if (!promo.visible && sectionMeta?.visible === false) return null;

  return (
    <section className="relative overflow-hidden py-16 lg:py-24 bg-[#171717] text-[#FAF9F6]">
      {promo.bannerImageUrl && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none"
          style={{ backgroundImage: `url(${promo.bannerImageUrl})` }}
          aria-hidden="true"
        />
      )}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#171717] via-[#171717]/90 to-[#171717]/80 pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B58A3A]">
              Growth Packages & Offers
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance text-white">
              {promo.headline}
            </h2>
            <p className="text-base text-white/75 max-w-xl leading-relaxed">{promo.subheading}</p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={promo.ctaLink || '/offers'}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(promo.ctaLink || '/offers');
                }}
                style={{ borderRadius: 'var(--s2x-btn-radius)' }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#B58A3A] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <span>{promo.ctaText || 'Explore Our Offers'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsappUrl(
                  bundle.settings.contactConfig.whatsappInternational,
                  bundle.settings.whatsappConfig.defaultMessage,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/20 text-sm font-medium text-white hover:border-[#B58A3A] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#B58A3A]" aria-hidden="true" />
                <span>Discuss Custom Package</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {activeOffers.slice(0, 2).map((offer) => (
              <div
                key={offer.id}
                className="bg-white/5 border border-white/12 p-5 rounded-xl flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-white">{offer.packageName}</h3>
                    <p className="text-xs text-white/70 mt-1 line-clamp-2">{offer.description}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-lg font-bold text-[#B58A3A] tabular-nums">{offer.price}</p>
                    {offer.discountPercent ? (
                      <p className="text-[11px] text-[#D8D0C1] tabular-nums">
                        Save {offer.discountPercent}%
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// 9. Insights / Blog Preview Section
export function InsightsSection({
  sectionMeta,
  onNavigate,
}: {
  sectionMeta?: HomepageSection;
  onNavigate: (path: string) => void;
}) {
  const { bundle } = useCms();
  const posts = useMemo(
    () => bundle.blogs.filter((p) => isBlogCurrentlyVisible(p)).slice(0, 3),
    [bundle.blogs],
  );

  if (posts.length === 0) return null;

  return (
    <section
      id="insights"
      className="py-16 lg:py-24"
      style={{ backgroundColor: sectionMeta?.backgroundColor || '#FFFFFF' }}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B58A3A] mb-2">
              Agency Journal
            </p>
            <h2 className="text-3xl font-bold tracking-tight">
              {sectionMeta?.title || 'Agency Insights & Playbooks'}
            </h2>
            <p className="text-sm text-[#171717]/65 mt-1">{sectionMeta?.subtitle}</p>
          </div>
          <a
            href="/insights"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/insights');
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#171717] hover:text-[#B58A3A] whitespace-nowrap"
          >
            <span>All Insights</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group bg-[#FAF9F6] border border-[#171717]/10 overflow-hidden flex flex-col justify-between hover:border-[#B58A3A] transition-colors"
              style={{ borderRadius: 'var(--s2x-card-radius)' }}
            >
              {post.featuredImageUrl && (
                <a
                  href={`/insights/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/insights/${post.slug}`);
                  }}
                  className="block aspect-[16/10] overflow-hidden bg-[#F3F3F3]"
                >
                  <img
                    src={post.featuredImageUrl}
                    alt={post.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </a>
              )}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#171717]/55 mb-2">
                    <span className="font-semibold text-[#B58A3A]">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#171717] group-hover:text-[#B58A3A] transition-colors leading-snug">
                    <a
                      href={`/insights/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/insights/${post.slug}`);
                      }}
                    >
                      {post.title}
                    </a>
                  </h3>
                  <p className="mt-2 text-sm text-[#171717]/70 line-clamp-2">{post.excerpt}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#171717]/8 flex items-center justify-between text-xs text-[#171717]/60">
                  <span>{post.publishedAt}</span>
                  <a
                    href={`/insights/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/insights/${post.slug}`);
                    }}
                    className="font-semibold text-[#171717] group-hover:text-[#B58A3A]"
                  >
                    Read Article
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// 10. Animated FAQ Accordion
export function FaqSection({ sectionMeta }: { sectionMeta?: HomepageSection }) {
  const { bundle } = useCms();
  const faqs = useMemo(
    () => [...bundle.faqs].filter((f) => f.published).sort((a, b) => a.order - b.order),
    [bundle.faqs],
  );
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);

  if (faqs.length === 0) return null;

  return (
    <section
      id="faq"
      className="py-16 lg:py-24 border-t border-[#171717]/8"
      style={{ backgroundColor: sectionMeta?.backgroundColor || '#FAF9F6' }}
    >
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B58A3A] mb-2">
            Frequently Asked Questions
          </p>
          <h2 className="text-3xl font-bold tracking-tight">
            {sectionMeta?.title || 'Answers Before We Begin'}
          </h2>
          <p className="mt-2 text-sm text-[#171717]/65">{sectionMeta?.subtitle}</p>
        </div>

        <div className="divide-y divide-[#171717]/10 border-y border-[#171717]/10 bg-white rounded-xl px-5 sm:px-8">
          {faqs.map((faq) => {
            const open = openId === faq.id;
            return (
              <div key={faq.id} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : faq.id)}
                  aria-expanded={open}
                  className="w-full flex items-center justify-between gap-4 text-left py-2"
                >
                  <span className="text-base font-semibold text-[#171717]">{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#B58A3A] shrink-0 transition-transform duration-200 ${
                      open ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {open && (
                  <div className="pt-2 pb-3 text-sm text-[#171717]/75 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
