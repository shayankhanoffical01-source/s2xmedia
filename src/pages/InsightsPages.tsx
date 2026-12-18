import React, { useMemo, useState } from 'react';
import { ArrowLeft, Search, Share2 } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { useDocumentSeo } from '../utils/router';
import { isBlogCurrentlyVisible } from '../utils/validation';

export function InsightsHubPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { bundle } = useCms();
  const [selectedCat, setSelectedCat] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useDocumentSeo(
    'Insights & Digital Marketing Blog | S2X Media',
    'Playbooks and research from S2X Media on Meta Ads, Google Ads, Shopify CRO, SEO, AEO & GEO, and Creative Strategy.',
  );

  const visiblePosts = useMemo(
    () =>
      bundle.blogs
        .filter((p) => isBlogCurrentlyVisible(p))
        .filter((p) => (selectedCat === 'All' ? true : p.category === selectedCat))
        .filter((p) => {
          const q = searchQuery.trim().toLowerCase();
          if (!q) return true;
          return (
            p.title.toLowerCase().includes(q) ||
            p.excerpt.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
          );
        }),
    [bundle.blogs, selectedCat, searchQuery],
  );

  const categories = useMemo(
    () => ['All', ...[...bundle.blogCategories].sort((a, b) => a.order - b.order).map((c) => c.name)],
    [bundle.blogCategories],
  );

  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B58A3A] mb-3">
            Insights & Playbooks
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#171717]">
            Strategic Perspectives on Growth, Commerce & Search
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-8 border-b border-[#171717]/10">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  selectedCat === cat
                    ? 'bg-[#171717] text-white'
                    : 'bg-[#FAF9F6] text-[#171717]/75 hover:text-[#171717]'
                }`}
              >
                {cat}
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
              aria-label="Search insights"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FAF9F6] border border-[#171717]/12 rounded-lg focus:outline-none focus:border-[#B58A3A]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePosts.map((post) => (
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
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </a>
              )}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#171717]/60 mb-2">
                    <span className="font-semibold text-[#B58A3A]">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="text-lg font-bold text-[#171717]">
                    <a
                      href={`/insights/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/insights/${post.slug}`);
                      }}
                    >
                      {post.title}
                    </a>
                  </h2>
                  <p className="mt-2 text-sm text-[#171717]/70 line-clamp-3">{post.excerpt}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#171717]/10 flex items-center justify-between text-xs text-[#171717]/60">
                  <span>{post.publishedAt}</span>
                  <a
                    href={`/insights/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/insights/${post.slug}`);
                    }}
                    className="font-semibold text-[#B58A3A]"
                  >
                    Read Article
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

export function BlogDetailPage({
  slug,
  onNavigate,
}: {
  slug: string;
  onNavigate: (path: string) => void;
}) {
  const { bundle } = useCms();
  const post = bundle.blogs.find((p) => p.slug === slug && isBlogCurrentlyVisible(p));
  const [copied, setCopied] = useState(false);

  useDocumentSeo(
    post ? post.seoTitle || `${post.title} | S2X Media` : 'Article Not Found',
    post?.metaDescription || post?.excerpt || 'S2X Media insights article.',
  );

  if (!post) {
    return (
      <div className="max-w-[960px] mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#171717]">Article not found</h1>
        <button
          type="button"
          onClick={() => onNavigate('/insights')}
          className="mt-6 px-5 py-3 rounded-lg bg-[#B58A3A] text-white text-sm font-semibold"
        >
          Back to Insights
        </button>
      </div>
    );
  }

  const related = bundle.blogs
    .filter((b) => b.slug !== post.slug && isBlogCurrentlyVisible(b))
    .slice(0, 3);

  const shareUrl = window.location.href;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restriction
    }
  };

  return (
    <article className="bg-white py-12 lg:py-20">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <button
          type="button"
          onClick={() => onNavigate('/insights')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#171717]/70 hover:text-[#B58A3A]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Insights</span>
        </button>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#171717]/60">
            <span className="font-semibold text-[#B58A3A]">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>By {post.authorName}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#171717]">
            {post.title}
          </h1>
          <p className="text-lg text-[#171717]/75">{post.excerpt}</p>
        </header>

        {post.featuredImageUrl && (
          <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#171717]/10">
            <img
              src={post.featuredImageUrl}
              alt={post.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="prose max-w-none text-base text-[#171717]/85 leading-relaxed whitespace-pre-line">
          {post.content}
        </div>

        {/* Tags & Share */}
        <div className="pt-6 border-t border-[#171717]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs text-[#171717]/60">
            Topics: {post.tags.length > 0 ? post.tags.join(' · ') : post.category}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#171717]/15 text-xs font-semibold hover:border-[#B58A3A]"
            >
              <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copied ? 'Link Copied' : 'Copy Link'}</span>
            </button>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-lg bg-[#171717] text-white text-xs font-semibold"
            >
              Share on LinkedIn
            </a>
          </div>
        </div>

        {related.length > 0 && (
          <section className="pt-10 border-t border-[#171717]/10 space-y-5">
            <h2 className="text-xl font-bold text-[#171717]">Related Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((rel) => (
                <a
                  key={rel.id}
                  href={`/insights/${rel.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/insights/${rel.slug}`);
                  }}
                  className="p-4 bg-[#FAF9F6] border border-[#171717]/10 rounded-xl hover:border-[#B58A3A] transition-colors"
                >
                  <p className="text-xs font-semibold text-[#B58A3A]">{rel.category}</p>
                  <p className="text-sm font-bold text-[#171717] mt-1 line-clamp-2">{rel.title}</p>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
