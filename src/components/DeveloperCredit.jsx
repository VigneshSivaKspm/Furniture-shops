import React from 'react';
import { BRAND } from '../config/brand';

export default function DeveloperCredit() {
  return (
    <div className="border-t border-[#374039] pt-5 pb-6 px-4 text-center">
      <p className="m-0 text-xs sm:text-sm font-semibold tracking-wide text-[#D9D1C4] whitespace-nowrap">
        <span>{BRAND.developer.prefix} </span>
        <a
          href={BRAND.developer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block font-bold transition-all duration-300 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22C8F4] rounded-[4px]"
          style={{
            color: '#22C8F4',
            backgroundImage: 'var(--legendary-one-gradient)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {BRAND.developer.name}
        </a>
      </p>
    </div>
  );
}
