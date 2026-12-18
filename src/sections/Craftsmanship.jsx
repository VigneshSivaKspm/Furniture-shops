import React from 'react';
import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const STAGES = [
  {
    stage: 'Stage 1',
    title: 'Design Development',
    description:
      'Explore furniture concepts based on intended aesthetics, dimensions and functionality.',
    image: '/images/craft-1-design.webp',
    alt: 'Furniture layout markings and woodworking measurement tools on timber surface',
  },
  {
    stage: 'Stage 2',
    title: 'Material Selection',
    description:
      'Consider appropriate furniture materials, upholstery and finishes.',
    image: '/images/craft-2-materials.webp',
    alt: 'Natural woven upholstery textile and material texture study',
  },
  {
    stage: 'Stage 3',
    title: 'Component Preparation',
    description:
      'Illustrate the preparation and shaping of furniture components.',
    image: '/images/craft-3-prep.webp',
    alt: 'Hand plane and fresh wood curls on a woodworking bench',
  },
  {
    stage: 'Stage 4',
    title: 'Joinery and Assembly',
    description:
      'Show furniture construction and component assembly concepts.',
    image: '/images/craft-4-joinery.webp',
    alt: 'Artisan assembling wooden furniture frame components in a workshop',
  },
  {
    stage: 'Stage 5',
    title: 'Upholstery and Finishing',
    description:
      'Demonstrate upholstery preparation, surface finishing and furniture detailing.',
    image: '/images/craft-5-upholstery.webp',
    alt: 'Close-up of precision upholstery stitching and fabric tailoring',
  },
  {
    stage: 'Stage 6',
    title: 'Final Inspection',
    description:
      'Illustrate review of furniture appearance, assembly and finishing.',
    image: '/images/craft-6-inspection.webp',
    alt: 'Finished minimalist chair presented cleanly for final visual inspection',
  },
];

export default function Craftsmanship() {
  return (
    <section id="craftsmanship" className="section-pad bg-[#E4E8DD]/45 border-y border-[#D9D1C4]">
      <div className="container-arch space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Craftsmanship & Furniture Construction"
            title="Crafted with Attention to Every Detail."
            description="An illustrative six-stage journey exploring how thoughtful proportions, material pairing and careful joinery come together."
          />

          <div className="p-3.5 rounded-[6px] bg-[#F8F6F0] border border-[#D9D1C4] flex items-start gap-2.5 text-xs text-[#292A25] max-w-md">
            <Info className="w-4 h-4 shrink-0 text-[#594437] mt-0.5" aria-hidden="true" />
            <span>
              Illustrative craftsmanship overview only — LEO Furniture is a demonstration concept
              and does not claim ownership of a manufacturing facility.
            </span>
          </div>
        </div>

        {/* Alternating 6-Stage Sequence */}
        <div className="space-y-8">
          {STAGES.map((item, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={item.stage}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 70}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center bg-[#F8F6F0] border border-[#D9D1C4] rounded-[10px] p-4 sm:p-6"
              >
                <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[16/10] rounded-[8px] overflow-hidden border border-[#D9D1C4] bg-[#EDE7DC]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 space-y-3 px-2 sm:px-4 ${reversed ? 'lg:order-1' : ''}`}>
                  <span className="font-mono-spec text-xs uppercase tracking-widest text-[#B76D51] font-semibold">
                    {item.stage}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#292A25]">
                    {item.title}
                  </h3>
                  <p className="text-base text-[#706F66] leading-relaxed">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
