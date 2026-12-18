import React from 'react';
import { ArrowRight, Building2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const COMMERCIAL_CATEGORIES = [
  'Executive office furniture',
  'Employee workstations',
  'Conference tables',
  'Reception desks',
  'Visitor seating',
  'Hospitality lounge seating',
  'Restaurant furniture concepts',
  'Commercial storage solutions',
];

const COMMERCIAL_GALLERY = [
  {
    title: 'Contemporary Executive Office',
    image: '/images/commercial-executive.webp',
    alt: 'Contemporary executive office space with natural light and sleek meeting table',
  },
  {
    title: 'Well-Organised Meeting Rooms',
    image: '/images/commercial-conference.webp',
    alt: 'Architectural conference table and modern seating inside sunlit boardroom',
  },
  {
    title: 'Elegant Reception & Waiting Areas',
    image: '/images/room-commercial.webp',
    alt: 'Modern commercial reception corridor with built-in timber cabinetry and waiting seating',
  },
  {
    title: 'Café & Hospitality Interiors',
    image: '/images/commercial-cafe.webp',
    alt: 'Warm timber café and hospitality seating interior with indoor greenery',
  },
];

export default function CommercialFurniture() {
  return (
    <section id="commercial" className="section-pad bg-[#F8F6F0]">
      <div className="container-arch space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div data-aos="fade-up" className="lg:col-span-7">
            <SectionHeading
              eyebrow="Commercial & Office Furniture"
              title="Better Spaces for Better Work."
              description="Explore furniture concepts designed to support the practical needs of professional spaces while maintaining a refined and welcoming aesthetic."
            />
          </div>

          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-5 flex lg:justify-end">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#594437] text-[#F8F6F0] hover:bg-[#47362B] rounded-[6px] transition-colors"
            >
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <span>Explore Workplace Solutions</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 8 Commercial Capabilities */}
        <div
          data-aos="fade-up"
          className="grid grid-cols-2 sm:grid-cols-4 gap-3"
        >
          {COMMERCIAL_CATEGORIES.map((item) => (
            <div
              key={item}
              className="p-4 rounded-[6px] bg-[#EDE7DC]/70 border border-[#D9D1C4] text-sm font-medium text-[#292A25]"
            >
              {item}
            </div>
          ))}
        </div>

        {/* 4 Workplace & Hospitality Interiors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COMMERCIAL_GALLERY.map((card, idx) => (
            <figure
              key={card.title}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className="group rounded-[8px] overflow-hidden border border-[#D9D1C4] bg-[#EDE7DC]"
            >
              <div className="aspect-[4/3] img-zoom-wrap">
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover img-zoom-target"
                />
              </div>
              <figcaption className="p-4 bg-[#F8F6F0] border-t border-[#D9D1C4] font-display text-base font-medium text-[#292A25]">
                {card.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
