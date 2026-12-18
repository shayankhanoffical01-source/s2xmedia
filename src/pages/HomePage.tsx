import React from 'react';
import { useCms } from '../context/CmsContext';
import { useDocumentSeo } from '../utils/router';
import { HeroSection } from '../components/HeroSection';
import { ContactSection } from '../components/ContactSection';
import {
  BrandSliderSection,
  FaqSection,
  IndustriesSection,
  InsightsSection,
  PortfolioSection,
  ProcessSection,
  PromoSection,
  ServicesSection,
  StatisticsSection,
  TestimonialsSection,
} from '../components/HomeSections';

export function HomePage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { bundle } = useCms();
  const { settings, sections } = bundle;

  useDocumentSeo(
    settings.websiteTitle || 'S2X Media — We Build Brands. We Drive Growth.',
    settings.metaDescription,
  );

  const orderedSections = [...sections]
    .filter((s) => s.visible)
    .sort((a, b) => a.order - b.order);

  return (
    <div>
      {orderedSections.map((sec) => {
        switch (sec.key) {
          case 'hero':
            return <HeroSection key={sec.id} onNavigate={onNavigate} />;
          case 'brands':
            return <BrandSliderSection key={sec.id} sectionMeta={sec} />;
          case 'services':
            return <ServicesSection key={sec.id} sectionMeta={sec} onNavigate={onNavigate} />;
          case 'stats':
            return <StatisticsSection key={sec.id} sectionMeta={sec} />;
          case 'portfolio':
            return <PortfolioSection key={sec.id} sectionMeta={sec} onNavigate={onNavigate} />;
          case 'industries':
            return <IndustriesSection key={sec.id} sectionMeta={sec} onNavigate={onNavigate} />;
          case 'process':
            return <ProcessSection key={sec.id} sectionMeta={sec} />;
          case 'testimonials':
            return <TestimonialsSection key={sec.id} sectionMeta={sec} />;
          case 'promo':
            return <PromoSection key={sec.id} sectionMeta={sec} onNavigate={onNavigate} />;
          case 'insights':
            return <InsightsSection key={sec.id} sectionMeta={sec} onNavigate={onNavigate} />;
          case 'faq':
            return <FaqSection key={sec.id} sectionMeta={sec} />;
          case 'contact':
            return <ContactSection key={sec.id} sectionMeta={sec} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
