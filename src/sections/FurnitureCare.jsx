import React from 'react';
import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const CARE_GUIDES = [
  {
    category: 'Wooden Furniture',
    points: [
      'Use appropriate soft cleaning cloths.',
      'Avoid prolonged standing moisture.',
      'Protect surfaces from unnecessary heat exposure.',
      "Follow the manufacturer's finish-specific instructions.",
    ],
  },
  {
    category: 'Upholstered Furniture',
    points: [
      'Remove surface dust using suitable methods.',
      'Follow fabric-specific cleaning guidance.',
      'Address spills according to the upholstery care instructions.',
    ],
  },
  {
    category: 'Leather and Leather-Style Furniture',
    points: [
      'Use only cleaning products suitable for the actual material.',
      'Avoid inappropriate chemicals.',
      'Protect surfaces according to manufacturer guidance.',
    ],
  },
  {
    category: 'Metal Furniture',
    points: [
      'Use suitable cleaning methods for the finish.',
      'Avoid abrasive products that may damage surfaces.',
    ],
  },
  {
    category: 'Outdoor Furniture',
    points: [
      'Follow relevant weather-exposure and storage instructions.',
      'Consider suitable covers where recommended.',
      'Check material-specific maintenance requirements.',
    ],
  },
];

export default function FurnitureCare() {
  return (
    <section id="furniture-care" className="section-pad bg-[#E4E8DD]/55 border-y border-[#D9D1C4]">
      <div className="container-arch space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Furniture Care & Maintenance"
            title="Keep Your Favourite Pieces Looking Beautiful."
            description="General care reminders across wood, textiles, leather-style finishes, metal hardware and outdoor seating."
          />

          <div className="p-3.5 rounded-[6px] bg-[#F8F6F0] border border-[#D9D1C4] flex items-start gap-2.5 text-xs text-[#292A25] max-w-md">
            <Info className="w-4 h-4 shrink-0 text-[#594437] mt-0.5" aria-hidden="true" />
            <span>
              Care requirements vary according to actual materials, coatings and finishes. Always
              follow guidance provided for a real product.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CARE_GUIDES.map((guide, idx) => (
            <article
              key={guide.category}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 80}
              className="bg-[#F8F6F0] border border-[#D9D1C4] rounded-[8px] p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[#D9D1C4] pb-3">
                <h3 className="font-display text-xl font-medium text-[#292A25]">
                  {guide.category}
                </h3>
                <span className="font-mono-spec text-xs text-[#737B63]">0{idx + 1}</span>
              </div>

              <ul className="space-y-2.5 text-sm text-[#706F66]">
                {guide.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B76D51] mt-2 shrink-0" />
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
