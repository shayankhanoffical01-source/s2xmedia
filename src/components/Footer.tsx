import React from 'react';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { buildWhatsappUrl } from '../utils/validation';
import { DynamicIcon, S2XLogo } from './IconResolver';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { bundle } = useCms();
  const { settings, navigation, serviceCategories, socialLinks } = bundle;
  const footer = settings.footerConfig;
  const contact = settings.contactConfig;

  const quickLinks = [...navigation]
    .filter((n) => n.visible)
    .sort((a, b) => a.order - b.order)
    .slice(0, 6);

  const categories = [...serviceCategories]
    .filter((c) => c.published)
    .sort((a, b) => a.order - b.order);

  const activeSocials = [...socialLinks]
    .filter((s) => s.enabled && s.url)
    .sort((a, b) => a.order - b.order);

  const whatsappHref = buildWhatsappUrl(
    contact.whatsappInternational || '+923183137226',
    settings.whatsappConfig.defaultMessage,
  );

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer
      className="border-t border-[#171717]/15"
      style={{
        backgroundColor: footer.backgroundColor || '#171717',
        color: footer.textColor || '#FAF9F6',
      }}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="/" onClick={(e) => go(e, '/')} className="inline-block">
              <S2XLogo settings={settings} variant="footer" />
            </a>
            <p className="text-sm font-medium text-[#D8D0C1]">{settings.tagline}</p>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              {footer.brandDescription}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              {activeSocials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.platform}
                  title={soc.platform}
                  className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-white/80 hover:text-white hover:border-[#B58A3A] hover:bg-[#B58A3A]/20 transition-colors"
                >
                  <DynamicIcon name={soc.iconName} customUrl={soc.customIconUrl} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#D8D0C1] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => go(e, item.href)}
                    className="text-white/75 hover:text-[#B58A3A] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#D8D0C1] mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`/services?category=${cat.slug}`}
                    onClick={(e) => go(e, `/services?category=${cat.slug}`)}
                    className="text-white/75 hover:text-[#B58A3A] transition-colors"
                  >
                    {cat.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#D8D0C1] mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#B58A3A] shrink-0 mt-0.5" aria-hidden="true" />
                <a href={`mailto:${contact.email}`} className="hover:text-white transition-colors">
                  {contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#B58A3A] shrink-0 mt-0.5" aria-hidden="true" />
                <a href={`tel:${contact.phone}`} className="hover:text-white transition-colors tabular-nums">
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B58A3A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{contact.officeLocation}</span>
              </li>
            </ul>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#B58A3A] text-white text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>{footer.copyrightText}</p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="/privacy-policy"
              onClick={(e) => go(e, '/privacy-policy')}
              className="hover:text-white transition-colors"
            >
              {footer.privacyLabel || 'Privacy Policy'}
            </a>
            <a
              href="/terms-and-conditions"
              onClick={(e) => go(e, '/terms-and-conditions')}
              className="hover:text-white transition-colors"
            >
              {footer.termsLabel || 'Terms & Conditions'}
            </a>
            <a
              href="/cookie-policy"
              onClick={(e) => go(e, '/cookie-policy')}
              className="hover:text-white transition-colors"
            >
              {footer.cookieLabel || 'Cookie Policy'}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
