import React from 'react';
import SectionHeading from '../components/SectionHeading';

const ADVANTAGES = [
  {
    title: 'Design Versatility',
    description:
      'Furniture concepts spanning contemporary, minimal, traditional and warm natural aesthetics.',
  },
  {
    title: 'Practical Functionality',
    description:
      'Thoughtful design ideas addressing seating, storage, workspace and room-layout needs.',
  },
  {
    title: 'Material Variety',
    description: 'A range of illustrative material and finish possibilities.',
  },
  {
    title: 'Personalised Furniture Concepts',
    description:
      'Customisation ideas for individual design preferences and spatial requirements.',
  },
  {
    title: 'Coordinated Room Collections',
    description:
      'Furniture combinations designed to create a cohesive interior atmosphere.',
  },
  {
    title: 'Showroom-Focused Experience',
    description:
      'A professional presentation designed around discovering, comparing and exploring furniture.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-leo" className="section-pad bg-[#F8F6F0]">
      <div className="container-arch">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div data-aos="fade-up" className="lg:col-span-5">
            <div className="aspect-[4/5] rounded-[10px] overflow-hidden border border-[#D9D1C4] bg-[#EDE7DC]">
              <img
                src="/images/why-choose.webp"
                alt="Curated living corner featuring sculpted armchair, brass floor lamp and wooden console"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-7 space-y-8">
            <SectionHeading
              eyebrow="Why Choose LEO Furniture"
              title="Furniture Designed Around Real Life."
              description="Every concept in our showroom presentation focuses on clarity, calm proportions and everyday liveability."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 divide-y sm:divide-y-0 border-t border-[#D9D1C4] pt-6">
              {ADVANTAGES.map((adv, idx) => (
                <div key={adv.title} className="pt-4 sm:pt-0 space-y-1.5">
                  <span className="font-mono-spec text-xs text-[#B76D51] font-medium">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-xl font-medium text-[#292A25]">{adv.title}</h3>
                  <p className="text-sm text-[#706F66] leading-relaxed">{adv.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
