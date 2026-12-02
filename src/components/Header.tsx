import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SegProLogo } from './SegProLogo';

const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre nós', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Estrutura operacional', href: '#estrutura' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Contato', href: '#contato' },
];

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#071A35]/95 backdrop-blur-md border-b border-white/10 py-3 shadow-lg'
          : 'bg-gradient-to-b from-[#071A35]/80 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#inicio" aria-label="SegPro Segurança — Início">
          <SegProLogo variant="light" size="md" />
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Navegação Principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-wider text-[#AEB7C2] transition-colors hover:text-white relative after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[#1677D2] after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="#contato"
            className="inline-flex items-center justify-center bg-[#1677D2] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-[#0755A6] focus:outline-none focus:ring-2 focus:ring-[#1677D2] focus:ring-offset-2 focus:ring-offset-[#071A35]"
          >
            Solicitar Orçamento
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          className="inline-flex lg:hidden items-center justify-center p-2 text-white border border-white/20 bg-[#071A35]/60 hover:border-[#1677D2] transition-colors"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        className={`lg:hidden fixed inset-0 top-[68px] z-40 bg-[#071A35] transition-all duration-300 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        <nav className="flex flex-col px-6 py-8 space-y-5" aria-label="Navegação Mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="border-b border-white/10 pb-3 font-display text-base font-semibold uppercase tracking-wider text-white hover:text-[#1677D2] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setMobileOpen(false)}
            className="mt-4 inline-flex items-center justify-center bg-[#1677D2] px-6 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white hover:bg-[#0755A6]"
          >
            Solicitar Orçamento
          </a>
        </nav>
      </div>
    </header>
  );
};
