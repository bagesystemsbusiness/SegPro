import React, { useEffect, useState } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import { SmartImage } from './SmartImage';

export const OperationalStructure: React.FC = () => {
  const { ref, isVisible } = useReveal();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const items = siteConfig.operationalGallery;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') setSelectedIndex((p) => (p === null ? null : (p + 1) % items.length));
      if (e.key === 'ArrowLeft') setSelectedIndex((p) => (p === null ? null : (p - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, items.length]);

  const selected = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <section id="estrutura" className="bg-[#171B22] py-20 lg:py-28 text-white">
      <div
        ref={ref}
        className={`reveal-element ${isVisible ? 'is-visible' : ''} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
      >
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[2px] w-10 bg-[#1677D2]" />
            <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-[#1677D2]">
              Nossa Estrutura Operacional
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
            ESTRUTURA PREPARADA PARA PROTEGER.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#AEB7C2] leading-relaxed">
            Uma identidade profissional, uma apresentação alinhada e uma estrutura voltada à
            excelência operacional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, index) => {
            const isFeatured = item.span === 'featured';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className={`group relative overflow-hidden bg-[#071A35] text-left border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#1677D2] ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  fallbackSubtitle={item.category}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071A35] via-[#071A35]/30 to-transparent opacity-90 transition-opacity group-hover:opacity-95" />
                <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center bg-[#071A35]/80 text-white border border-white/20 opacity-80 transition-all group-hover:opacity-100 group-hover:bg-[#1677D2] group-hover:border-[#1677D2]">
                  <Maximize2 className="h-4 w-4" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#1677D2]">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-display text-lg sm:text-xl font-bold uppercase text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#AEB7C2] line-clamp-2">{item.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {selected && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071A35]/95 p-4 backdrop-blur-md"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-[#171B22] border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Fechar visualização"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center bg-[#071A35]/90 text-white border border-white/20 hover:bg-[#1677D2] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-[#071A35]">
              <SmartImage
                key={selected.id}
                src={selected.src}
                alt={selected.alt}
                fallbackTitle={selected.title}
                fallbackSubtitle={selected.description}
                className="h-full w-full object-contain"
              />
              <button
                type="button"
                aria-label="Imagem anterior"
                onClick={() => setSelectedIndex((selectedIndex - 1 + items.length) % items.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-[#071A35]/85 text-white border border-white/20 hover:bg-[#1677D2]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Próxima imagem"
                onClick={() => setSelectedIndex((selectedIndex + 1) % items.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-[#071A35]/85 text-white border border-white/20 hover:bg-[#1677D2]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 border-t border-white/10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#1677D2]">{selected.category}</span>
              <h3 className="mt-1 font-display text-xl font-bold uppercase text-white">{selected.title}</h3>
              <p className="mt-2 text-sm text-[#AEB7C2]">{selected.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
