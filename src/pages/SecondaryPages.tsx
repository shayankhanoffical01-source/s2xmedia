import React, { useMemo } from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { useDocumentSeo } from '../utils/router';
import { buildWhatsappUrl, isOfferCurrentlyActive } from '../utils/validation';
import { DynamicIcon } from '../components/IconResolver';
import { ContactSection } from '../components/ContactSection';

export function IndustriesPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { bundle } = useCms();
  const industries = [...bundle.industries]
    .filter((i) => i.published)
    .sort((a, b) => a.order - b.order);

  useDocumentSeo(
    'Industries We Serve | S2X Media',
    'Discover how S2X Media builds tailored growth, creative, and e-commerce strategies across 11 industries.',
  );

  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B58A3A] mb-3">
            Industries Served
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#171717]">
            Sector-Specific Strategy & Execution
          </h1>
          <p className="mt-4 text-base text-[#171717]/75">
            Every industry carries distinct buyer psychology, margins, and acquisition dynamics.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind) => (
            <article
              key={ind.id}
              className="bg-[#FAF9F6] border border-[#171717]/10 overflow-hidden flex flex-col justify-between"
              style={{ borderRadius: 'var(--s2x-card-radius)' }}
            >
              {ind.imageUrl && (
                <div className="aspect-[16/10] overflow-hidden bg-[#F3F3F3]">
                  <img
                    src={ind.imageUrl}
                    alt={ind.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6 space-y-3 flex-1">
                <div className="w-10 h-10 rounded-lg bg-white border border-[#D8D0C1] flex items-center justify-center text-[#B58A3A]">
                  <DynamicIcon name={ind.iconName} className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-[#171717]">{ind.name}</h2>
                <p className="text-sm text-[#171717]/75 leading-relaxed">{ind.description}</p>
              </div>
              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B58A3A] hover:underline"
                >
                  <span>Discuss Your Sector</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function OffersPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { bundle } = useCms();
  const activeOffers = useMemo(
    () => bundle.offers.filter((o) => isOfferCurrentlyActive(o)).sort((a, b) => a.order - b.order),
    [bundle.offers],
  );

  useDocumentSeo(
    'Growth Offers & Packages | S2X Media',
    'Explore active S2X Media digital marketing and Shopify launch packages.',
  );

  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B58A3A] mb-3">
            Active Packages
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#171717]">
            {bundle.settings.promoConfig.headline}
          </h1>
          <p className="mt-4 text-base text-[#171717]/75">
            {bundle.settings.promoConfig.subheading}
          </p>
        </div>

        {activeOffers.length === 0 ? (
          <div className="bg-[#FAF9F6] border border-[#171717]/10 rounded-2xl p-10 text-center space-y-4">
            <h2 className="text-xl font-bold text-[#171717]">Custom Growth Scopes Available</h2>
            <p className="text-sm text-[#171717]/70 max-w-lg mx-auto">
              There are no fixed promotional packages active at this moment. Share your project
              requirements and we will prepare a custom proposal.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-6 py-3 rounded-lg bg-[#B58A3A] text-white text-sm font-semibold"
            >
              Request Custom Quote
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {activeOffers.map((offer) => {
              const waHref = buildWhatsappUrl(
                bundle.settings.contactConfig.whatsappInternational,
                `Hello S2X Media, I am interested in the "${offer.packageName}" offer (${offer.price}). Please share availability and next steps.`,
              );
              return (
                <article
                  key={offer.id}
                  className="bg-[#FAF9F6] border border-[#171717]/10 overflow-hidden flex flex-col justify-between"
                  style={{ borderRadius: 'var(--s2x-card-radius)' }}
                >
                  {offer.bannerUrl && (
                    <div className="aspect-[16/9] overflow-hidden bg-[#F3F3F3]">
                      <img
                        src={offer.bannerUrl}
                        alt={offer.packageName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="p-8 space-y-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <h2 className="text-2xl font-bold text-[#171717]">{offer.packageName}</h2>
                        <div className="text-right shrink-0">
                          <p className="text-2xl font-bold text-[#B58A3A] tabular-nums">{offer.price}</p>
                          {offer.discountPercent ? (
                            <p className="text-xs font-semibold text-[#171717]/65 tabular-nums">
                              {offer.discountPercent}% Off
                            </p>
                          ) : null}
                        </div>
                      </div>

                      <p className="mt-3 text-sm text-[#171717]/75 leading-relaxed">
                        {offer.description}
                      </p>

                      {offer.inclusions.length > 0 && (
                        <ul className="mt-5 space-y-2.5 border-t border-[#171717]/10 pt-5">
                          {offer.inclusions.map((inc) => (
                            <li key={inc} className="flex items-start gap-2.5 text-sm text-[#171717]/80">
                              <Check className="w-4 h-4 text-[#B58A3A] shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{inc}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="pt-5 border-t border-[#171717]/10 flex flex-wrap items-center justify-between gap-3">
                      {offer.expiryDate && (
                        <span className="text-xs text-[#171717]/55 tabular-nums">
                          Valid through {offer.expiryDate}
                        </span>
                      )}
                      <div className="flex flex-wrap gap-3">
                        {offer.connectWhatsapp ? (
                          <a
                            href={waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#B58A3A] text-white text-sm font-semibold hover:opacity-90"
                          >
                            <MessageCircle className="w-4 h-4" aria-hidden="true" />
                            <span>{offer.ctaText || 'Claim via WhatsApp'}</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onNavigate(offer.ctaLink || '/contact')}
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#B58A3A] text-white text-sm font-semibold hover:opacity-90"
                          >
                            <span>{offer.ctaText || 'Get Started'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function ContactPage() {
  useDocumentSeo(
    'Contact S2X Media — Start a Project Inquiry',
    'Connect with S2X Media via our project inquiry form, email, or WhatsApp (+923183137226).',
  );
  return <ContactSection />;
}

export function LegalPage({ type }: { type: 'privacy' | 'terms' | 'cookie' }) {
  const { bundle } = useCms();
  const legal = bundle.settings.legalConfig;

  const content =
    type === 'privacy'
      ? { title: legal.privacyPolicyTitle, body: legal.privacyPolicyBody }
      : type === 'terms'
        ? { title: legal.termsTitle, body: legal.termsBody }
        : { title: legal.cookieTitle, body: legal.cookieBody };

  useDocumentSeo(`${content.title} | S2X Media`, content.body.slice(0, 155));

  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B58A3A]">
          Legal & Compliance · Last Updated {legal.lastUpdated}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#171717]">{content.title}</h1>
        <div className="bg-[#FAF9F6] border border-[#171717]/10 rounded-xl p-8 text-base text-[#171717]/80 leading-relaxed whitespace-pre-line">
          {content.body}
        </div>
      </div>
    </div>
  );
}
