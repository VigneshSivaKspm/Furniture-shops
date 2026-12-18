import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const CUSTOM_CONCEPTS = [
  'Custom sofa sizes',
  'Modular seating configurations',
  'Custom wardrobe dimensions',
  'Space-specific storage units',
  'Personalised dining furniture',
  'Home office furniture',
  'Bespoke TV units',
  'Custom upholstery choices',
  'Furniture finish selection',
];

const CUSTOM_PROCESS = [
  'Discuss your room and furniture requirements.',
  'Explore suitable design concepts.',
  'Consider example dimensions and layouts.',
  'Review material and finish options.',
  'Discuss a proposed furniture configuration.',
  'Explore the final design concept.',
];

export default function CustomFurniture() {
  return (
    <section id="custom-furniture" className="section-pad bg-[#F8F6F0]">
      <div className="container-arch">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Content & Process */}
          <div data-aos="fade-right" className="lg:col-span-7 space-y-8">
            <SectionHeading
              eyebrow="Custom Furniture Solutions"
              title="Your Space. Your Style. Your Furniture."
              description="Every home and commercial interior carries unique proportions. Explore how customisable furniture concepts adapt dimensions, layouts and finishes around real spaces."
            />

            <div>
              <h3 className="font-mono-spec text-xs uppercase tracking-widest text-[#737B63] mb-3">
                Custom Furniture Concepts
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {CUSTOM_CONCEPTS.map((concept) => (
                  <div
                    key={concept}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-[6px] bg-[#EDE7DC]/75 border border-[#D9D1C4] text-xs sm:text-sm font-medium text-[#292A25]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#737B63] shrink-0" aria-hidden="true" />
                    <span>{concept}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-[8px] bg-[#EDE7DC]/60 border border-[#D9D1C4]">
              <h3 className="font-mono-spec text-xs uppercase tracking-widest text-[#594437] mb-4">
                Demonstration Customisation Process
              </h3>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CUSTOM_PROCESS.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="font-mono-spec text-xs font-semibold w-7 h-7 rounded-[4px] bg-[#594437] text-[#F8F6F0] inline-flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-sm text-[#292A25] leading-snug pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#B76D51] text-[#F8F6F0] hover:bg-[#9F5A40] rounded-[6px] transition-colors"
              >
                <span>Discuss Your Furniture Requirements</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <span className="text-xs text-[#706F66]">
                Demonstration workflow only — no real custom-order uploads or pricing calculators.
              </span>
            </div>
          </div>

          {/* Right: Design Workbench Visuals */}
          <div data-aos="fade-left" className="lg:col-span-5 space-y-4">
            <div className="aspect-[4/3] rounded-[10px] overflow-hidden border border-[#D9D1C4] bg-[#EDE7DC]">
              <img
                src="/images/custom-workbench.webp"
                alt="Furniture layout markings, woodworking chisels and timber craft preparation on workbench"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[4/3] rounded-[8px] overflow-hidden border border-[#D9D1C4] bg-[#EDE7DC]">
                <img
                  src="/images/mat-wood.webp"
                  alt="Wood finish sample appearance"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-[8px] overflow-hidden border border-[#D9D1C4] bg-[#EDE7DC]">
                <img
                  src="/images/mat-linen.webp"
                  alt="Woven upholstery swatch texture"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
