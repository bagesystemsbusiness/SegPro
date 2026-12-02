import React from 'react';
import { Shield, Eye, Building2, Users, Lock, SlidersHorizontal, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import type { ServiceItem } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

const iconMap: Record<ServiceItem['icon'], React.ReactNode> = {
  shield: <Shield className="h-6 w-6" />,
  eye: <Eye className="h-6 w-6" />,
  building: <Building2 className="h-6 w-6" />,
  users: <Users className="h-6 w-6" />,
  lock: <Lock className="h-6 w-6" />,
  sliders: <SlidersHorizontal className="h-6 w-6" />,
};

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const { ref, isVisible } = useReveal();
  const activeServices = siteConfig.services.filter((s) => s.enabled);

  const handleRequestInfo = (title: string) => {
    onSelectService(title);
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="servicos" className="bg-[#F5F7FA] py-20 lg:py-28 border-t border-[#AEB7C2]/30">
      <div
        ref={ref}
        className={`reveal-element ${isVisible ? 'is-visible' : ''} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-10 bg-[#1677D2]" />
              <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-[#0755A6]">
                Áreas de Atuação
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#071A35]">
              Soluções em Segurança
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#171B22]/75 leading-relaxed">{siteConfig.servicesNote}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeServices.map((service) => (
            <article
              key={service.id}
              className="group relative flex flex-col justify-between bg-white p-8 border border-[#AEB7C2]/40 transition-all duration-300 hover:-translate-y-1 hover:border-[#1677D2] hover:shadow-xl"
            >
              <div>
                <div className="mb-6 flex h-12 w-12 items-center justify-center bg-[#071A35] text-[#1677D2] transition-colors group-hover:bg-[#1677D2] group-hover:text-white">
                  {iconMap[service.icon]}
                </div>
                <h3 className="font-display text-lg font-bold uppercase tracking-tight text-[#071A35]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#171B22]/75">{service.description}</p>
              </div>
              <div className="mt-7 pt-5 border-t border-[#AEB7C2]/30">
                <button
                  type="button"
                  onClick={() => handleRequestInfo(service.title)}
                  className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-[#0755A6] transition-colors hover:text-[#1677D2]"
                >
                  Solicitar informações
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
