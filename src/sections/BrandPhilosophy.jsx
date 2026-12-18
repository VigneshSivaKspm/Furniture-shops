import React from 'react';
import { Compass, Layers, Armchair, SlidersHorizontal } from 'lucide-react';

const PRINCIPLES = [
  {
    icon: Compass,
    title: 'Thoughtful Design',
    description:
      'Furniture concepts developed around everyday living and practical functionality.',
  },
  {
    icon: Layers,
    title: 'Material-Focused Craftsmanship',
    description:
      'Designs inspired by quality materials, thoughtful finishes and furniture construction.',
  },
  {
    icon: Armchair,
    title: 'Comfort-Centred Living',
    description:
      'Furniture collections reflecting different preferences for comfort and lifestyle.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Personalised Spaces',
    description:
      'Customisable furniture concepts for individual rooms and spatial requirements.',
  },
];

export default function BrandPhilosophy() {
  return (
    <section
      aria-label="The LEO Furniture Philosophy"
      className="bg-[#EDE7DC] border-y border-[#D9D1C4] py-12 sm:py-16"
    >
      <div className="container-arch">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-y-8 lg:divide-x divide-[#D9D1C4]">
          {PRINCIPLES.map(({ icon: Icon, title, description }, idx) => (
            <div
              key={title}
              data-aos="fade-up"
              data-aos-delay={idx * 90}
              className="py-5 sm:py-2 lg:px-7 first:lg:pl-0 last:lg:pr-0 flex flex-col gap-3"
            >
              <div className="w-10 h-10 rounded-[6px] bg-[#F8F6F0] border border-[#D9D1C4] inline-flex items-center justify-center text-[#594437]">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-lg sm:text-xl font-medium text-[#292A25]">
                {title}
              </h2>
              <p className="text-sm text-[#706F66] leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
