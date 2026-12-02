import React from 'react';
import { Instagram, Linkedin, Facebook } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SegProLogo } from './SegProLogo';

interface FooterProps {
  onOpenPrivacy: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy }) => {
  const { social } = siteConfig.contact;
  const socials = [
    { href: social.instagram, label: 'Instagram', Icon: Instagram },
    { href: social.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: social.facebook, label: 'Facebook', Icon: Facebook },
  ].filter((s) => s.href);

  return (
    <footer className="bg-[#071A35] border-t border-white/10 py-10 text-[#AEB7C2]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:px-8 md:flex-row md:items-center">
        <div>
          <SegProLogo variant="light" size="sm" />
          <p className="mt-3 text-xs">{siteConfig.brand.tagline}</p>
        </div>

        <div className="flex flex-col gap-3 text-xs md:items-end">
          {socials.length > 0 && (
            <div className="flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="flex h-9 w-9 items-center justify-center border border-white/20 text-white hover:border-[#1677D2] hover:bg-[#1677D2]">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
          <button type="button" onClick={onOpenPrivacy} className="underline-offset-4 hover:text-white hover:underline">
            Política de Privacidade
          </button>
          <p>© {new Date().getFullYear()} {siteConfig.brand.name}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
