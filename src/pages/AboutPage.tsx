import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { useDocumentSeo } from '../utils/router';

export function AboutPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { bundle } = useCms();
  const about = bundle.settings.aboutConfig;

  useDocumentSeo(
    `About S2X Media — ${bundle.settings.brandName}`,
    about.ourStoryBody.slice(0, 155),
  );

  const pillars = [
    { title: about.ourStoryTitle, body: about.ourStoryBody },
    { title: about.whoWeAreTitle, body: about.whoWeAreBody },
    { title: about.missionTitle, body: about.missionBody },
    { title: about.visionTitle, body: about.visionBody },
    { title: about.approachTitle, body: about.approachBody },
    { title: about.expertiseTitle, body: about.expertiseBody },
  ];

  return (
    <div className="bg-white">
      {/* Header Band */}
      <section className="py-16 lg:py-24 bg-[#FAF9F6] border-b border-[#171717]/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B58A3A]">
              {about.kicker}
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-balance text-[#171717]">
              {about.headline}
            </h1>
            <p className="text-base text-[#171717]/75 leading-relaxed">
              {bundle.settings.supportingText}
            </p>
            <div className="pt-2">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#B58A3A] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <span>Start a Strategic Partnership</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#171717]/10 bg-[#F3F3F3]">
              {about.studioImageUrl ? (
                <img
                  src={about.studioImageUrl}
                  alt="S2X Media leadership and strategy studio"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* Core Sections Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((item, idx) => (
            <article
              key={item.title}
              className="bg-[#FAF9F6] border border-[#171717]/10 p-7"
              style={{ borderRadius: 'var(--s2x-card-radius)' }}
            >
              <span className="text-xs font-mono font-semibold text-[#B58A3A] tabular-nums">
                0{idx + 1}.
              </span>
              <h2 className="mt-2 text-xl font-bold text-[#171717]">{item.title}</h2>
              <p className="mt-3 text-sm text-[#171717]/75 leading-relaxed">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Why Choose Us & Working Process */}
      <section className="py-16 lg:py-24 bg-[#FAF9F6] border-t border-[#171717]/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#171717]">
                {about.whyChooseUsTitle}
              </h2>
              <ul className="mt-5 space-y-3">
                {about.whyChooseUsPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-[#171717]/80">
                    <span className="w-5 h-5 rounded-full bg-[#B58A3A]/15 text-[#B58A3A] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-[#171717]/10">
              <h3 className="text-xl font-bold text-[#171717]">{about.workingProcessTitle}</h3>
              <p className="mt-2 text-sm text-[#171717]/75 leading-relaxed">
                {about.workingProcessBody}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#171717]/10 bg-[#F3F3F3]">
              {about.secondaryImageUrl ? (
                <img
                  src={about.secondaryImageUrl}
                  alt="S2X Media creative strategy desk"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
