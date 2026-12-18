import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { useDocumentSeo } from '../utils/router';

export function PortfolioHubPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { bundle } = useCms();
  const [selectedCategory, setSelectedCategory] = useState('All');

  useDocumentSeo(
    'Portfolio & Case Studies | S2X Media',
    'Explore S2X Media case studies and demonstration templates across performance marketing, Shopify development, branding, and SEO.',
  );

  const publishedProjects = useMemo(
    () => [...bundle.portfolio].filter((p) => p.published).sort((a, b) => a.order - b.order),
    [bundle.portfolio],
  );

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(publishedProjects.map((p) => p.category)))],
    [publishedProjects],
  );

  const filtered =
    selectedCategory === 'All'
      ? publishedProjects
      : publishedProjects.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B58A3A] mb-3">
            Portfolio & Case Studies
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#171717]">
            Strategic Execution Across Commerce & Growth
          </h1>
          <p className="mt-4 text-base text-[#171717]/75">
            Initial entries below serve as editable demonstration templates until replaced with your
            live client engagements inside Admin.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pb-8 mb-8 border-b border-[#171717]/10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#171717] text-white'
                  : 'bg-[#FAF9F6] text-[#171717]/75 hover:text-[#171717]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((proj) => (
            <article
              key={proj.id}
              className="group bg-[#FAF9F6] border border-[#171717]/10 overflow-hidden flex flex-col justify-between hover:border-[#B58A3A] transition-colors"
              style={{ borderRadius: 'var(--s2x-card-radius)' }}
            >
              <a
                href={`/portfolio/${proj.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/portfolio/${proj.slug}`);
                }}
                className="block aspect-[16/10] overflow-hidden bg-[#F3F3F3]"
              >
                {proj.coverImageUrl ? (
                  <img
                    src={proj.coverImageUrl}
                    alt={`${proj.brandName} — ${proj.projectTitle}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                ) : null}
              </a>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#171717]/60 mb-2">
                    <span className="font-semibold text-[#B58A3A]">{proj.brandName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{proj.industry}</span>
                    {proj.isDemoTemplate && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Demonstration Template</span>
                      </>
                    )}
                  </div>

                  <h2 className="text-lg font-bold text-[#171717]">
                    <a
                      href={`/portfolio/${proj.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/portfolio/${proj.slug}`);
                      }}
                    >
                      {proj.projectTitle}
                    </a>
                  </h2>
                  <p className="mt-2 text-sm text-[#171717]/70 line-clamp-3">
                    {proj.projectDescription}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#171717]/10 flex items-center justify-between">
                  <span className="text-xs text-[#171717]/60">{proj.category}</span>
                  <a
                    href={`/portfolio/${proj.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/portfolio/${proj.slug}`);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#B58A3A]"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PortfolioDetailPage({
  slug,
  onNavigate,
}: {
  slug: string;
  onNavigate: (path: string) => void;
}) {
  const { bundle } = useCms();
  const project = bundle.portfolio.find((p) => p.slug === slug && p.published);

  useDocumentSeo(
    project ? `${project.brandName}: ${project.projectTitle} | S2X Media` : 'Project Not Found',
    project?.projectDescription || 'S2X Media portfolio case study.',
  );

  if (!project) {
    return (
      <div className="max-w-[960px] mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#171717]">Case study not found</h1>
        <button
          type="button"
          onClick={() => onNavigate('/portfolio')}
          className="mt-6 px-5 py-3 rounded-lg bg-[#B58A3A] text-white text-sm font-semibold"
        >
          Back to Portfolio
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white py-12 lg:py-20">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <button
          type="button"
          onClick={() => onNavigate('/portfolio')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#171717]/70 hover:text-[#B58A3A]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </button>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#171717]/60">
            {project.brandLogoUrl && (
              <img
                src={project.brandLogoUrl}
                alt={project.brandName}
                referrerPolicy="no-referrer"
                className="h-7 w-auto object-contain"
              />
            )}
            <span className="font-semibold text-[#B58A3A]">{project.brandName}</span>
            <span aria-hidden="true">·</span>
            <span>{project.industry}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            {project.isDemoTemplate && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#171717]">Demonstration Template</span>
              </>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#171717]">
            {project.projectTitle}
          </h1>
          <p className="text-lg text-[#171717]/75 max-w-3xl">{project.projectDescription}</p>
        </header>

        {project.coverImageUrl && (
          <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#171717]/10 bg-[#F3F3F3]">
            <img
              src={project.coverImageUrl}
              alt={project.projectTitle}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FAF9F6] border border-[#171717]/10 rounded-xl p-7">
            <h2 className="text-lg font-bold text-[#171717]">Business Challenge</h2>
            <p className="mt-3 text-sm text-[#171717]/75 leading-relaxed">
              {project.businessChallenge}
            </p>
          </div>
          <div className="bg-[#FAF9F6] border border-[#171717]/10 rounded-xl p-7">
            <h2 className="text-lg font-bold text-[#171717]">Marketing Strategy</h2>
            <p className="mt-3 text-sm text-[#171717]/75 leading-relaxed">
              {project.marketingStrategy}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 bg-white border border-[#171717]/10 rounded-xl p-7">
            <h2 className="text-lg font-bold text-[#171717] mb-3">Services Delivered</h2>
            <ul className="space-y-2 text-sm text-[#171717]/80">
              {project.servicesDelivered.map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <span className="text-[#B58A3A] font-bold">—</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 bg-[#171717] text-white rounded-xl p-7 space-y-4">
            <h2 className="text-lg font-bold text-white">Outcomes & Notes</h2>
            <p className="text-sm text-white/80 leading-relaxed">{project.results}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              {project.externalUrl && (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#B58A3A] text-white text-xs font-semibold"
                >
                  <span>Visit Live Project</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="px-4 py-2.5 rounded-lg border border-white/20 text-xs font-semibold text-white hover:border-[#B58A3A]"
              >
                Plan a Similar Project
              </button>
            </div>
          </div>
        </div>

        {project.videoUrl && (
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-[#171717]">Campaign Video</h2>
            <video
              src={project.videoUrl}
              controls
              className="w-full rounded-xl border border-[#171717]/10 max-h-[480px] bg-black"
            />
          </div>
        )}

        {project.galleryImages.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-[#171717]">Campaign & Storefront Gallery</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.galleryImages.map((imgUrl, idx) => (
                <div
                  key={`${imgUrl}-${idx}`}
                  className="aspect-[4/3] rounded-xl overflow-hidden border border-[#171717]/10 bg-[#F3F3F3]"
                >
                  <img
                    src={imgUrl}
                    alt={`${project.brandName} visual ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
