import React, { useState } from 'react';
import { BRAND } from '../config/brand';

export default function BrandLogo({ dark = false, size = 'md', showTagline = false }) {
  const [imgSrc, setImgSrc] = useState(BRAND.logo.localPath);

  const heightClass = size === 'sm' ? 'h-8' : size === 'lg' ? 'h-11' : 'h-9 sm:h-10';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`inline-flex items-center justify-center rounded-[6px] px-1.5 py-1 shrink-0 ${
          dark ? 'bg-[#F8F6F0]/95' : 'bg-transparent'
        }`}
      >
        <img
          src={imgSrc}
          alt={BRAND.logo.alt}
          onError={() => {
            if (imgSrc !== BRAND.logo.fallbackUrl) {
              setImgSrc(BRAND.logo.fallbackUrl);
            }
          }}
          className={`${heightClass} w-auto object-contain block`}
          loading="eager"
          decoding="async"
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`font-display font-semibold tracking-tight text-lg sm:text-xl whitespace-nowrap ${
            dark ? 'text-[#F8F6F0]' : 'text-[#292A25]'
          }`}
        >
          {BRAND.name}
        </span>
        {showTagline && (
          <span
            className={`text-[11px] tracking-[0.06em] uppercase font-medium ${
              dark ? 'text-[#D9D1C4]' : 'text-[#706F66]'
            }`}
          >
            {BRAND.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
