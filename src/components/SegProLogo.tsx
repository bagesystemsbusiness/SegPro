import React from 'react';
import { siteConfig } from '../config/siteConfig';

interface SegProLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export const SegProLogo: React.FC<SegProLogoProps> = ({
  variant = 'light',
  size = 'md',
  showWordmark = true,
}) => {
  const dimensions = { sm: 'h-9 w-9', md: 'h-11 w-11', lg: 'h-14 w-14' }[size];
  const textColor = variant === 'light' ? 'text-white' : 'text-[#071A35]';
  const subColor = variant === 'light' ? 'text-[#AEB7C2]' : 'text-[#0755A6]';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {siteConfig.brand.useCustomLogoImage ? (
        <img
          src={siteConfig.brand.logoImageSrc}
          alt="Logotipo SegPro Segurança"
          className={`${dimensions} object-contain`}
        />
      ) : (
        <svg
          viewBox="0 0 64 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${dimensions} shrink-0 drop-shadow-md`}
          aria-hidden="true"
        >
          <path
            d="M32 3L6 13.5V34.5C6 51.2 17.1 63.4 32 69C46.9 63.4 58 51.2 58 34.5V13.5L32 3Z"
            fill="#071A35"
            stroke="#1677D2"
            strokeWidth="2.5"
          />
          <path
            d="M32 8L11 16.5V34.2C11 48.2 19.9 58.6 32 63.6C44.1 58.6 53 48.2 53 34.2V16.5L32 8Z"
            fill="#0755A6"
          />
          <path
            d="M32 16C34.2 16 36.1 17.5 36.6 19.7L39.5 20.6L37.4 22.8C41.8 23.6 46.8 25.8 50 29.8C45.8 29.6 42.1 30.8 39.2 32.8C42.6 33.4 45.7 35 48 37.8C43.7 37.6 39.8 38.9 37 41.2L34.7 51L32 47.4L29.3 51L27 41.2C24.2 38.9 20.3 37.6 16 37.8C18.3 35 21.4 33.4 24.8 32.8C21.9 30.8 18.2 29.6 14 29.8C17.2 25.8 22.2 23.6 26.6 22.8L24.5 20.6L27.4 19.7C27.9 17.5 29.8 16 32 16Z"
            fill="#FFFFFF"
          />
        </svg>
      )}

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className={`font-display text-lg sm:text-xl font-extrabold tracking-tight ${textColor}`}>
            Seg<span className="text-[#1677D2]">Pro</span>
          </span>
          <span className={`text-[10px] font-semibold tracking-[0.28em] uppercase mt-0.5 ${subColor}`}>
            Segurança
          </span>
        </div>
      )}
    </div>
  );
};
