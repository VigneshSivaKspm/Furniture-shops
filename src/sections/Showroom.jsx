import React from 'react';
import { ArrowRight, Check, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const SHOWROOM_EXPERIENCES = [
  'Exploring furniture collections',
  'Comparing finishes',
  'Considering upholstery options',
  'Discussing room requirements',
  'Reviewing furniture dimensions',
  'Exploring coordinated interior themes',
];

export default function Showroom() {
  return (
    <section id="showroom" className="section-pad bg-[#EDE7DC]/75 border-y border-[#D9D1C4]">
      <div className="container-arch">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div data-aos="fade-up" className="lg:col-span-7">
            <div className="relative aspect-[16/10] rounded-[10px] overflow-hidden border border-[#D9D1C4] bg-[#242B26]">
              <img
                src="/images/showroom-interior.webp"
                alt="Spacious contemporary furniture showroom gallery with curated seating vignettes and timber displays"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="120" className="lg:col-span-5 space-y-6">
            <SectionHeading
              eyebrow="Showroom Experience"
              title="Experience Furniture Beyond the Photograph."
              description="A thoughtfully arranged furniture showroom can help customers discover how furniture looks, feels and fits within different interior concepts."
            />

            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 pt-2">
              {SHOWROOM_EXPERIENCES.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-[6px] bg-[#F8F6F0] border border-[#D9D1C4] text-sm font-medium text-[#292A25]"
                >
                  <Check className="w-4 h-4 text-[#737B63] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-3 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#B76D51] text-[#F8F6F0] hover:bg-[#9F5A40] rounded-[6px] transition-colors"
              >
                <span>Explore Our Showroom</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <p className="flex items-start gap-2 text-xs text-[#706F66]">
                <Info className="w-4 h-4 shrink-0 text-[#594437] mt-0.5" aria-hidden="true" />
                <span>
                  Showroom photography and facility descriptions represent illustrative
                  demonstration content.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
