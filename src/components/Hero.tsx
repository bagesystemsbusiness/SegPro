import React from 'react';
import { ArrowRight, ChevronDown, ShieldCheck, Car, UserCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SegProLogo } from './SegProLogo';
import { SmartImage } from './SmartImage';

export const Hero: React.FC = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-[85vh] flex flex-col justify-between overflow-hidden bg-[#071A35] pt-28 pb-10"
    >
      <div className="absolute inset-0 z-0">
        <SmartImage
          src={siteConfig.media.heroBlazer.src}
          alt={siteConfig.media.heroBlazer.alt}
          fallbackTitle="Frota Oficial SegPro — Chevrolet Blazer"
          fallbackSubtitle="Fotografia em alta resolução da viatura caracterizada com identidade visual SegPro."
          className="h-full w-full object-cover object-center opacity-55 scale-[1.02]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071A35] via-[#071A35]/85 to-[#071A35]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071A35] via-transparent to-[#071A35]/60" />
        <div className="absolute inset-0 bg-tactical-grid opacity-40" />
        <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-[#1677D2]/10 to-transparent pointer-events-none" />
      </div>

      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-3 border-l-2 border-[#1677D2] bg-white/5 px-4 py-2 backdrop-blur-sm">
            <SegProLogo variant="light" size="sm" showWordmark={false} />
            <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#AEB7C2]">
              SegPro Segurança Corporativa &amp; Patrimonial
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[1.08] tracking-tight text-white">
            PROTEÇÃO QUE TRANSMITE <span className="text-[#1677D2]">CONFIANÇA.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#AEB7C2]">
            Segurança, profissionalismo e compromisso em cada operação. Protegemos o que
            realmente importa com excelência e responsabilidade.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <a
              href="#servicos"
              className="group inline-flex items-center justify-center gap-2.5 border border-white/25 bg-white/5 px-7 py-4 font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-all hover:border-[#1677D2] hover:bg-[#0755A6]/40"
            >
              Conheça Nossos Serviços
              <ChevronDown className="h-4 w-4 text-[#1677D2] transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contato"
              className="group inline-flex items-center justify-center gap-2.5 bg-[#1677D2] px-7 py-4 font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-[#1677D2]/20 transition-all hover:bg-[#0755A6]"
            >
              Solicite um Orçamento
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/15 pt-6">
          {[
            { Icon: ShieldCheck, text: 'Atuação Preventiva e Responsável' },
            { Icon: Car, text: 'Frota Caracterizada e Identificada' },
            { Icon: UserCheck, text: 'Equipe Uniformizada e Alinhada' },
          ].map(({ Icon, text }) => (
            <div key={text} className="flex items-center gap-3 text-sm">
              <Icon className="h-5 w-5 shrink-0 text-[#1677D2]" />
              <span className="font-medium text-white/90">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
