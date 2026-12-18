import React from 'react';

const DEMO_STATS = [
  { label: 'Furniture Design Concepts', value: '300+' },
  { label: 'Furniture Categories', value: '10+' },
  { label: 'Material and Finish Concepts', value: '40+' },
  { label: 'Illustrative Industry Experience', value: '12+ Years' },
];

export default function BrandStats() {
  return (
    <section
      aria-label="Sample Demonstration Capabilities"
      className="bg-[#242B26] text-[#F8F6F0] py-16 sm:py-20 border-y border-[#374039]"
    >
      <div className="container-arch space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#3C463F]">
          {DEMO_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className="py-6 lg:py-2 lg:px-8 first:lg:pl-0 last:lg:pr-0 text-center lg:text-left"
            >
              <p className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#EDE7DC]">
                {stat.value}
              </p>
              <p className="mt-2 text-xs sm:text-sm uppercase tracking-[0.12em] text-[#D9D1C4]/80 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-[#374039] text-center">
          <p className="text-xs font-mono-spec text-[#D9D1C4]/75">
            All figures are fictional demonstration metrics and do not represent verified business
            performance.
          </p>
        </div>
      </div>
    </section>
  );
}
