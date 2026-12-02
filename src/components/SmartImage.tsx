import React, { useState } from 'react';
import { Shield } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  priority?: boolean;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#071A35] via-[#0B2549] to-[#171B22] text-white p-6 ${className}`}
      >
        <div className="absolute inset-0 bg-tactical-grid opacity-50" />
        <div className="relative z-10 flex flex-col items-center text-center max-w-sm">
          <div className="mb-3 flex h-12 w-12 items-center justify-center border border-[#1677D2]/50 bg-[#0755A6]/20 text-[#1677D2]">
            <Shield className="h-6 w-6" />
          </div>
          <p className="font-display text-sm font-bold uppercase tracking-wider text-white">
            {fallbackTitle}
          </p>
          {fallbackSubtitle && (
            <p className="mt-1.5 text-xs text-[#AEB7C2] leading-relaxed">{fallbackSubtitle}</p>
          )}
          <span className="mt-3 border border-[#AEB7C2]/25 px-2.5 py-1 text-[10px] uppercase tracking-widest text-[#AEB7C2]">
            Inserir foto em {src}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
