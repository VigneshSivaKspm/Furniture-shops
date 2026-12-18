import React from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className = '',
}) {
  const alignClasses =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-3xl ${alignClasses} ${className}`}>
      {eyebrow && (
        <span
          className={`text-xs uppercase tracking-[0.18em] font-semibold mb-3 ${
            dark ? 'text-[#D9D1C4]' : 'text-[#737B63]'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display font-medium tracking-tight leading-[1.12] text-3xl sm:text-4xl lg:text-[2.75rem] ${
          dark ? 'text-[#F8F6F0]' : 'text-[#292A25]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[1.0625rem] leading-relaxed max-w-2xl ${
            dark ? 'text-[#EDE7DC]/85' : 'text-[#706F66]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
