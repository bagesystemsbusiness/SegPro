import React from 'react';
import { Award, ShieldCheck, Target, Compass } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const differentials = [
  { title: 'PROFISSIONALISMO', description: 'Compromisso com a qualidade e a responsabilidade.', icon: <Award className="h-6 w-6" /> },
  { title: 'CONFIANÇA', description: 'Relacionamentos construídos com transparência e credibilidade.', icon: <ShieldCheck className="h-6 w-6" /> },
  { title: 'COMPROMETIMENTO', description: 'Dedicação em cada serviço e atendimento.', icon: <Target className="h-6 w-6" /> },
  { title: 'EXCELÊNCIA', description: 'Busca constante pela qualidade e melhoria dos processos.', icon: <Compass className="h-6 w-6" /> },
];

export const Differentials: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="diferenciais" className="relative overflow-hidden bg-[#071A35] py-20 lg:py-28 text-white">
      <div className="absolute inset-0 bg-tactical-grid opacity-30 pointer-events-none" />
      <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#1677D2]/10 blur-3xl pointer-events-none" />

      <div
        ref={ref}
        className={`reveal-element ${isVisible ? 'is-visible' : ''} relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
      >
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-[#1677D2]">
            Pilares Institucionais
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
            Nossos Diferenciais
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentials.map((item) => (
            <div
              key={item.title}
              className="group border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm transition-all duration-300 hover:border-[#1677D2] hover:bg-[#0755A6]/20"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center border border-[#1677D2]/40 bg-[#1677D2]/15 text-[#1677D2] transition-colors group-hover:bg-[#1677D2] group-hover:text-white">
                {item.icon}
              </div>
              <h3 className="font-display text-base font-extrabold uppercase tracking-wider text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#AEB7C2]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
