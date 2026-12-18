import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { buildWhatsappUrl } from '../utils/validation';

export function FloatingWhatsapp() {
  const { bundle } = useCms();
  const wa = bundle.settings.whatsappConfig;

  if (!wa.visible) return null;

  const href = buildWhatsappUrl(wa.number || '+923183137226', wa.defaultMessage || '');

  const visibilityClass =
    wa.mobileVisible && wa.desktopVisible
      ? 'inline-flex'
      : wa.mobileVisible
        ? 'inline-flex md:hidden'
        : wa.desktopVisible
          ? 'hidden md:inline-flex'
          : 'hidden';

  const posClass = wa.position === 'bottom-left' ? 'left-5' : 'right-5';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with S2X Media on WhatsApp"
      title="Chat on WhatsApp"
      style={{ backgroundColor: wa.buttonColor || '#B58A3A' }}
      className={`${visibilityClass} fixed bottom-5 ${posClass} z-40 items-center gap-2.5 px-4 py-3 rounded-full text-white shadow-lg hover:scale-[1.03] active:scale-[0.98] transition-transform duration-200 border border-white/15`}
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
