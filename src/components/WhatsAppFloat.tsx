import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../config/siteConfig';
import { trackEvent } from '../utils/analytics';

export const WhatsAppFloat: React.FC = () => {
  const url = getWhatsAppUrl();
  if (!url) return null; // só aparece quando o número estiver configurado

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      onClick={() => trackEvent('cta_whatsapp_click', { section: 'floating' })}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-105"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
};
