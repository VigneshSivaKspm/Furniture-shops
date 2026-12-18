import React from 'react';
import SectionHeading from '../components/SectionHeading';

const SMALL_SPACE_IDEAS = [
  {
    name: 'Storage Beds',
    note: 'Illustrative under-bed storage concepts helping keep apartment bedrooms uncluttered.',
  },
  {
    name: 'Nesting Coffee Tables',
    note: 'Layered tables that tuck neatly underneath one another when extra floor area is needed.',
  },
  {
    name: 'Extendable Dining Tables',
    note: 'Compact everyday footprints that adapt smoothly for occasional weekend hosting.',
  },
  {
    name: 'Compact Study Desks',
    note: 'Slim-depth writing and work desks suited to living corners or bedroom nooks.',
  },
  {
    name: 'Modular Seating',
    note: 'Reconfigurable sofa modules adaptable to changing apartment floor plans.',
  },
  {
    name: 'Multipurpose Benches',
    note: 'Entryway, dining or foot-of-bed seating combining compact scale with tidy storage.',
  },
  {
    name: 'Vertical Storage',
    note: 'Wall-hugging bookcases and tall consoles drawing utility upward rather than outward.',
  },
  {
    name: 'Space-Efficient Wardrobes',
    note: 'Sliding-door and slim-profile wardrobe concepts tailored for tighter walkways.',
  },
];

export default function SmallSpaces() {
  return (
    <section id="small-spaces" className="section-pad bg-[#EDE7DC]/65 border-y border-[#D9D1C4]">
      <div className="container-arch space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Small-Space Furniture Solutions"
            title="Make More of Every Square Foot."
            description="Practical furniture concepts proportioned for urban apartments and compact rooms, demonstrating how thoughtful silhouettes keep everyday spaces open and usable."
          />
        </div>

        {/* Comparative Apartment Arrangements */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div data-aos="fade-up" className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <figure className="rounded-[8px] overflow-hidden border border-[#D9D1C4] bg-[#F8F6F0]">
              <div className="aspect-[4/5] bg-[#EDE7DC]">
                <img
                  src="/images/smallspace-compact.webp"
                  alt="Compact apartment vertical wall-mounted cabinet leaving open floor space"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-4 border-t border-[#D9D1C4]">
                <span className="font-mono-spec text-[11px] uppercase tracking-wider text-[#737B63] block">
                  Living &amp; Wall Solution
                </span>
                <span className="font-display text-lg font-medium text-[#292A25]">
                  Vertical &amp; Wall-Mounted Storage
                </span>
              </figcaption>
            </figure>

            <figure className="rounded-[8px] overflow-hidden border border-[#D9D1C4] bg-[#F8F6F0]">
              <div className="aspect-[4/5] bg-[#EDE7DC]">
                <img
                  src="/images/smallspace-bedroom.webp"
                  alt="Compact sunlit apartment bedroom with low-profile bed and side console"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-4 border-t border-[#D9D1C4]">
                <span className="font-mono-spec text-[11px] uppercase tracking-wider text-[#737B63] block">
                  Compact Suite Layout
                </span>
                <span className="font-display text-lg font-medium text-[#292A25]">
                  Proportioned Bedroom Concepts
                </span>
              </figcaption>
            </figure>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {SMALL_SPACE_IDEAS.map((idea) => (
              <div
                key={idea.name}
                className="p-4 sm:p-5 rounded-[8px] bg-[#F8F6F0] border border-[#D9D1C4]"
              >
                <h3 className="font-display text-lg font-medium text-[#292A25]">{idea.name}</h3>
                <p className="mt-1.5 text-sm text-[#706F66] leading-relaxed">{idea.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
