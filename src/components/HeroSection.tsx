import React, { useState } from 'react';
import { ArrowRight, BarChart3, Layers, TrendingUp } from 'lucide-react';
import { useCms } from '../context/CmsContext';

interface HeroSectionProps {
  onNavigate: (path: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { bundle } = useCms();
  const { settings } = bundle;
  const hero = settings.heroConfig;
  const [imgError, setImgError] = useState(false);

  const spacingMap = {
    compact: 'py-12 lg:py-16',
    normal: 'py-16 lg:py-24',
    spacious: 'py-16 lg:py-28',
  };

  const handleAction = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <section
      id="hero"
      className={`relative overflow-hidden border-b border-[#171717]/8 ${spacingMap[hero.spacing || 'spacious']}`}
      style={{
        backgroundColor: hero.backgroundColor || '#FAF9F6',
        color: hero.textColor || '#171717',
      }}
    >
      {hero.backgroundImageUrl && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none"
          style={{ backgroundImage: `url(${hero.backgroundImageUrl})` }}
          aria-hidden="true"
        />
      )}

      <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {hero.bannerEnabled && hero.bannerText && (
          <div className="mb-6 pb-3 border-b border-[#D8D0C1]/60 flex items-center gap-3 text-xs font-medium text-[#171717]/75">
            <span className="text-[#B58A3A] font-semibold">Announcement</span>
            <span aria-hidden="true">/</span>
            <span>{hero.bannerText}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Copy Column */}
          <div
            className={`lg:col-span-6 flex flex-col justify-center ${
              hero.imagePosition === 'left' ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B58A3A] mb-4">
              {hero.kicker}
            </p>

            <h1
              className="font-bold tracking-tight text-balance leading-[1.08]"
              style={{
                fontSize: hero.headlineSize || 'clamp(2.25rem, 4vw, 3.75rem)',
                color: hero.textColor || 'var(--s2x-heading)',
              }}
            >
              {hero.heading}
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#171717]/75 max-w-xl">
              {hero.description}
            </p>

            <p className="mt-3 text-sm font-medium text-[#171717]/60">
              {settings.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={hero.primaryCtaLink || '/contact'}
                onClick={(e) => handleAction(e, hero.primaryCtaLink || '/contact')}
                style={{
                  backgroundColor: 'var(--s2x-btn-bg)',
                  color: 'var(--s2x-btn-text)',
                  borderRadius: 'var(--s2x-btn-radius)',
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold shadow-sm hover:opacity-90 transition-all duration-200 whitespace-nowrap"
              >
                <span>{hero.primaryCtaText}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={hero.secondaryCtaLink || '/portfolio'}
                onClick={(e) => handleAction(e, hero.secondaryCtaLink || '/portfolio')}
                style={{ borderRadius: 'var(--s2x-btn-radius)' }}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold border border-[#171717]/20 text-[#171717] bg-white/80 hover:bg-white hover:border-[#B58A3A] transition-colors whitespace-nowrap"
              >
                {hero.secondaryCtaText}
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-[#171717]/10 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <p className="text-xs text-[#171717]/55">Performance</p>
                <p className="text-sm font-semibold text-[#171717] mt-1">Meta & Google Ads</p>
              </div>
              <div>
                <p className="text-xs text-[#171717]/55">Storefronts</p>
                <p className="text-sm font-semibold text-[#171717] mt-1">Shopify & CRO</p>
              </div>
              <div>
                <p className="text-xs text-[#171717]/55">Visibility</p>
                <p className="text-sm font-semibold text-[#171717] mt-1">Brand, SEO & AEO</p>
              </div>
            </div>
          </div>

          {/* Right Visual Composition */}
          <div
            className={`lg:col-span-6 flex items-stretch ${
              hero.imagePosition === 'left' ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            <div
              className="relative w-full min-h-[340px] lg:min-h-[480px] rounded-2xl overflow-hidden border border-[#171717]/10 bg-[#F3F3F3] shadow-sm"
              style={{ borderRadius: 'var(--s2x-card-radius)' }}
            >
              {!imgError && (hero.desktopImageUrl || hero.mobileImageUrl) ? (
                <>
                  <img
                    src={hero.desktopImageUrl}
                    alt="S2X Media digital marketing and e-commerce growth studio"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="hidden sm:block w-full h-full object-cover"
                  />
                  <img
                    src={hero.mobileImageUrl || hero.desktopImageUrl}
                    alt="S2X Media digital marketing and e-commerce growth studio"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="sm:hidden w-full h-full object-cover"
                  />
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-10 bg-gradient-to-br from-[#FAF9F6] to-[#E9E4D8] text-center">
                  <BarChart3 className="w-12 h-12 text-[#B58A3A] mb-3" aria-hidden="true" />
                  <p className="text-base font-semibold text-[#171717]">S2X Media Growth Studio</p>
                  <p className="text-sm text-[#171717]/65 mt-1">
                    Performance Marketing · Creative Direction · Shopify Architecture
                  </p>
                </div>
              )}

              {/* Subtle contrast scrim & structured studio overlay */}
              <div
                className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#171717]/80 via-[#171717]/30 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-end justify-between gap-4">
                <div
                  className={`bg-white/95 backdrop-blur-md border border-[#D8D0C1]/60 rounded-xl px-4 py-3 shadow-md max-w-xs ${
                    hero.animationEnabled ? 'transition-transform duration-300 hover:-translate-y-0.5' : ''
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#B58A3A]">
                    <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Integrated Growth System</span>
                  </div>
                  <p className="text-xs text-[#171717]/80 mt-1 leading-snug">
                    Paid acquisition, conversion design, and search visibility engineered as one funnel.
                  </p>
                </div>

                <div
                  className={`hidden sm:flex items-center gap-2.5 bg-[#171717]/90 backdrop-blur-md text-white px-4 py-2.5 rounded-xl border border-white/10 ${
                    hero.animationEnabled ? 'transition-transform duration-300 hover:-translate-y-0.5' : ''
                  }`}
                >
                  <Layers className="w-4 h-4 text-[#B58A3A]" aria-hidden="true" />
                  <span className="text-xs font-medium tabular-nums">6 Specialized Practices</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
