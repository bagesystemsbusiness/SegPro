import React from 'react';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import { SmartImage } from './SmartImage';

export const About: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="sobre" className="bg-white py-20 lg:py-28">
      <div
        ref={ref}
        className={`reveal-element ${isVisible ? 'is-visible' : ''} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative overflow-hidden bg-[#071A35] shadow-2xl">
              <SmartImage
                src={siteConfig.media.aboutTeam.src}
                alt={siteConfig.media.aboutTeam.alt}
                fallbackTitle="Profissional SegPro Uniformizado"
                fallbackSubtitle="Retrato institucional de integrante da equipe utilizando o uniforme oficial da SegPro Segurança."
                className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute bottom-0 left-0 h-1.5 w-2/3 bg-[#1677D2]" />
            </div>
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-4 -right-4 -z-10 h-full w-full border-2 border-[#0755A6]/20"
            />
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-10 bg-[#1677D2]" />
              <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-[#0755A6]">
                Sobre a SegPro
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#071A35]">
              SEGURANÇA É NOSSA PRIORIDADE.
            </h2>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#171B22]/85">
              A SegPro Segurança tem como compromisso oferecer soluções de proteção com
              responsabilidade, profissionalismo e dedicação. Trabalhamos para proporcionar
              tranquilidade, confiança e segurança aos nossos clientes, sempre valorizando a
              excelência no atendimento e a qualidade dos serviços.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-[#AEB7C2]/40 py-6">
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-wider text-[#0755A6]">
                  Postura Operacional
                </p>
                <p className="mt-1 text-sm text-[#171B22]/80">
                  Apresentação alinhada, disciplina e atenção contínua aos detalhes.
                </p>
              </div>
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-wider text-[#0755A6]">
                  Relacionamento Direto
                </p>
                <p className="mt-1 text-sm text-[#171B22]/80">
                  Atendimento transparente para compreender a necessidade de cada cliente.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#estrutura"
                className="group inline-flex items-center gap-3 bg-[#071A35] px-7 py-4 font-display text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-[#0755A6]"
              >
                Conheça a SegPro
                <ArrowRight className="h-4 w-4 text-[#1677D2] transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
