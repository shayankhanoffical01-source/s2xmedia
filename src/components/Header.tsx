import React, { useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { S2XLogo, DynamicIcon } from './IconResolver';

interface HeaderProps {
  pathname: string;
  onNavigate: (path: string) => void;
}

export function Header({ pathname, onNavigate }: HeaderProps) {
  const { bundle } = useCms();
  const { settings, navigation, serviceCategories } = bundle;
  const headerCfg = settings.headerConfig;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  if (!headerCfg.visible) {
    return null;
  }

  const visibleNav = [...navigation]
    .filter((item) => item.visible)
    .sort((a, b) => a.order - b.order);

  const visibleCategories = [...serviceCategories]
    .filter((cat) => cat.published)
    .sort((a, b) => a.order - b.order);

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    setServicesDropdownOpen(false);
    onNavigate(href);
  };

  const bgStyle: React.CSSProperties = {
    backgroundColor: headerCfg.backgroundColor || '#FFFFFF',
    opacity: 1,
    color: headerCfg.textColor || '#171717',
  };

  return (
    <>
      <header
        className={`${
          headerCfg.sticky ? 'sticky top-0 z-40' : 'relative z-40'
        } border-b border-[#171717]/10 transition-colors duration-200 ${
          headerCfg.blurEnabled ? 'backdrop-blur-md' : ''
        }`}
        style={{
          backgroundColor: `color-mix(in srgb, ${headerCfg.backgroundColor || '#FFFFFF'} ${Math.round(
            (headerCfg.opacity ?? 0.9) * 100,
          )}%, transparent)`,
          color: headerCfg.textColor || '#171717',
        }}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Mobile Left: Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#171717]/12 text-[#171717] hover:bg-[#F3F3F3] transition-colors shrink-0"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>

          {/* Zone 1: Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B58A3A] rounded"
          >
            <S2XLogo settings={settings} variant="primary" />
          </a>

          {/* Zone 2: Desktop Single-Line Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] font-medium"
          >
            {visibleNav.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setServicesDropdownOpen((v) => !v)}
                      aria-expanded={servicesDropdownOpen}
                      className={`group inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors ${
                        isActive ? 'text-[#B58A3A]' : 'hover:text-[#B58A3A]'
                      }`}
                    >
                      <span className="relative">
                        {item.label}
                        <span
                          className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-[#B58A3A] transition-all duration-200 ${
                            isActive ? 'w-full' : 'w-0 group-hover:w-full'
                          }`}
                        />
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          servicesDropdownOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {servicesDropdownOpen && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[620px] z-50">
                        <div className="bg-white border border-[#171717]/10 rounded-xl shadow-xl p-5 grid grid-cols-2 gap-3">
                          {visibleCategories.map((cat) => (
                            <a
                              key={cat.id}
                              href={`/services?category=${cat.slug}`}
                              onClick={(e) => handleLinkClick(e, `/services?category=${cat.slug}`)}
                              className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#FAF9F6] transition-colors group"
                            >
                              <div className="w-9 h-9 rounded-lg bg-[#FAF9F6] border border-[#D8D0C1]/60 flex items-center justify-center text-[#B58A3A] shrink-0 group-hover:bg-[#B58A3A] group-hover:text-white transition-colors">
                                <DynamicIcon name={cat.iconName} className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-[#171717] group-hover:text-[#B58A3A] transition-colors">
                                  {cat.title}
                                </p>
                                <p className="text-xs text-[#171717]/65 line-clamp-2 mt-0.5">
                                  {cat.description}
                                </p>
                              </div>
                            </a>
                          ))}
                          <div className="col-span-2 pt-2 border-t border-[#171717]/10 flex items-center justify-between">
                            <span className="text-xs text-[#171717]/60">
                              Explore all specialized agency practices
                            </span>
                            <a
                              href="/services"
                              onClick={(e) => handleLinkClick(e, '/services')}
                              className="text-xs font-semibold text-[#B58A3A] hover:underline whitespace-nowrap"
                            >
                              View All Services
                            </a>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`group relative py-2 whitespace-nowrap shrink-0 transition-colors ${
                    isActive ? 'text-[#B58A3A]' : 'hover:text-[#B58A3A]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 bottom-1 h-[1.5px] bg-[#B58A3A] transition-all duration-200 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action (Desktop) / Contact Icon (Mobile) */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              aria-label="Contact S2X Media"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#B58A3A] text-white hover:opacity-90 transition-opacity shrink-0"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={headerCfg.ctaLink || '/contact'}
              onClick={(e) => handleLinkClick(e, headerCfg.ctaLink || '/contact')}
              style={{
                backgroundColor: headerCfg.ctaBgColor || 'var(--s2x-btn-bg)',
                color: headerCfg.ctaTextColor || 'var(--s2x-btn-text)',
                borderRadius: 'var(--s2x-btn-radius)',
              }}
              className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-semibold whitespace-nowrap shrink-0 shadow-sm hover:opacity-90 transition-all duration-200"
            >
              {headerCfg.ctaText || 'Get Started'}
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-[#171717]/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div
            className="relative w-full max-w-[320px] h-full bg-white shadow-2xl flex flex-col p-6"
            style={bgStyle}
          >
            <div className="shrink-0 flex items-center justify-between pb-4 border-b border-[#171717]/10">
              <S2XLogo settings={settings} variant="primary" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-[#171717]/10 text-[#171717]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 pr-1">
              <nav className="flex flex-col gap-0.5">
                {visibleNav.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                      pathname === item.href
                        ? 'bg-[#FAF9F6] text-[#B58A3A]'
                        : 'text-[#171717] hover:bg-[#FAF9F6]'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="mt-5 pt-4 border-t border-[#171717]/10">
                <p className="text-xs font-semibold text-[#171717]/50 mb-2.5">
                  Service Practices
                </p>
                <div className="flex flex-col gap-1">
                  {visibleCategories.map((cat) => (
                    <a
                      key={cat.id}
                      href={`/services?category=${cat.slug}`}
                      onClick={(e) => handleLinkClick(e, `/services?category=${cat.slug}`)}
                      className="text-sm text-[#171717]/80 hover:text-[#B58A3A] py-1.5 px-2 rounded"
                    >
                      {cat.title}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="shrink-0 pt-4 border-t border-[#171717]/10 space-y-2.5">
              <a
                href={headerCfg.ctaLink || '/contact'}
                onClick={(e) => handleLinkClick(e, headerCfg.ctaLink || '/contact')}
                className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#B58A3A] rounded-lg"
              >
                {headerCfg.ctaText || 'Get Started'}
              </a>
              <p className="text-xs text-[#171717]/60 text-center">
                {settings.contactConfig.email} · {settings.contactConfig.whatsappDisplay}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
