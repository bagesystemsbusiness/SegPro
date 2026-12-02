import React from 'react';
import { MessageSquare } from 'lucide-react';
import { getWhatsAppUrl } from '../config/siteConfig';
import { trackEvent } from '../utils/analytics';

const btnClass =
  'inline-flex items-center gap-3 bg-white px-8 py-4 font-display text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#071A35] shadow-xl transition-all hover:bg-[#071A35] hover:text-white';

export const CommercialCTA: React.FC = () => {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section className="relative overflow-hidden bg-[#0755A6] py-16 lg:py-20 text-white">
      <div className="absolute inset-0 bg-gradient-to-r from-[#071A35]/80 via-transparent to-[#071A35]/60 pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-white">
              SUA SEGURANÇA MERECE UMA EQUIPE PREPARADA.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-white/90 leading-relaxed">
              Entre em contato com a SegPro e descubra soluções de segurança adequadas às suas necessidades.
            </p>
          </div>

          <div className="shrink-0">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cta_whatsapp_click', { section: 'commercial_cta' })}
                className={btnClass}
              >
                <MessageSquare className="h-5 w-5 text-[#1677D2]" />
                Solicitar Orçamento
              </a>
            ) : (
              <a href="#contato" className={btnClass}>
                <MessageSquare className="h-5 w-5 text-[#1677D2]" />
                Solicitar Orçamento
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
