import React, { useState } from 'react';
import { Expand, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import GalleryLightbox from '../components/GalleryLightbox';

const PORTFOLIO_ITEMS = [
  {
    id: 'p-1',
    title: 'Sunlit Contemporary Living Room',
    category: 'Living Room Inspiration',
    caption: 'Balanced sofa seating, wooden coffee table and natural light framing.',
    image: '/images/hero-living.webp',
    alt: 'Contemporary living room interior inspiration with modern sofa and wooden coffee table',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'p-2',
    title: 'Warm Minimalist Bedroom',
    category: 'Bedroom Inspiration',
    caption: 'Restrained natural tones, low-profile bed and soft morning light.',
    image: '/images/room-bedroom.webp',
    alt: 'Warm minimalist bedroom inspiration with neutral linen bed and wooden console',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'p-3',
    title: 'Natural Timber Dining Room',
    category: 'Dining Inspiration',
    caption: 'Long timber dining table paired with tailored seating for family gatherings.',
    image: '/images/room-dining.webp',
    alt: 'Luxury dining room inspiration with wooden dining table and matching chairs',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'p-4',
    title: 'Compact Apartment Interior',
    category: 'Small-Space Inspiration',
    caption: 'Proportion-conscious apartment living area maximising open circulation.',
    image: '/images/room-living.webp',
    alt: 'Compact apartment living interior with warm tan sofa, round table and armchairs',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'p-5',
    title: 'Natural Wood-Inspired Arrangement',
    category: 'Material & Timber Inspiration',
    caption: 'Open oak shelving and dining chair celebrating warm grain textures.',
    image: '/images/portfolio-storage.webp',
    alt: 'Natural wood-inspired dining chair and open timber storage shelf arrangement',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'p-6',
    title: 'Serene Home Office Suite',
    category: 'Home Office Inspiration',
    caption: 'Calm work desk, supportive task seating and soft daylight.',
    image: '/images/room-office.webp',
    alt: 'Premium home office interior inspiration with modern work desk and task chair',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'p-7',
    title: 'Executive Boardroom Interior',
    category: 'Executive Office Inspiration',
    caption: 'Architectural timber shelving framing a refined dark conference table.',
    image: '/images/portfolio-executive.webp',
    alt: 'Executive office meeting room inspiration with timber bookshelf and conference table',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'p-8',
    title: 'Covered Outdoor Balcony Lounge',
    category: 'Outdoor Living Inspiration',
    caption: 'Sheltered terrace seating nestled among coastal foliage.',
    image: '/images/room-outdoor.webp',
    alt: 'Outdoor balcony seating inspiration surrounded by landscaped greenery',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'p-9',
    title: 'Modern Commercial Reception & Corridor',
    category: 'Commercial Reception Inspiration',
    caption: 'Warm built-in timber cabinetry and waiting-area seating.',
    image: '/images/room-commercial.webp',
    alt: 'Modern commercial reception and corridor seating interior inspiration',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'p-10',
    title: 'Contemporary Curved TV Console',
    category: 'Entertainment Unit Inspiration',
    caption: 'Low-slung solid-wood-inspired media console in sunlit oak flooring.',
    image: '/images/portfolio-entertainment.webp',
    alt: 'Contemporary entertainment unit inspiration with curved wooden TV console',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'p-11',
    title: 'Quiet Reading & Lounge Corner',
    category: 'Reading Nook Inspiration',
    caption: 'Sculpted armchair, floor reading lamp and uncluttered gallery wall.',
    image: '/images/why-choose.webp',
    alt: 'Stylish reading corner inspiration with armchair and brass floor lamp',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'p-12',
    title: 'Storage-Focused Bedroom Display',
    category: 'Storage Bedroom Inspiration',
    caption: 'Coordinated full-height wardrobe and upholstered bed composition.',
    image: '/images/col-wardrobes.webp',
    alt: 'Practical storage-focused bedroom inspiration with freestanding wardrobe and bed',
    aspect: 'aspect-[4/3]',
  },
];

export default function Portfolio() {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  return (
    <section id="portfolio" className="section-pad bg-[#F8F6F0]">
      <div className="container-arch space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Premium Interior Portfolio"
            title="Spaces Inspired by Beautiful Living."
            description="Twelve architectural room visualisations exploring light, proportion and cohesive furniture pairing across homes and commercial spaces."
          />

          <div className="p-3.5 rounded-[6px] bg-[#EDE7DC] border border-[#D9D1C4] flex items-start gap-2.5 text-xs text-[#292A25] max-w-md">
            <Info className="w-4 h-4 shrink-0 text-[#594437] mt-0.5" aria-hidden="true" />
            <span>
              All interior photographs are presented strictly as illustrative inspiration — not
              verified completed client projects.
            </span>
          </div>
        </div>

        {/* Architectural Masonry Gallery */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {PORTFOLIO_ITEMS.map((item, idx) => (
            <article
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 80}
              className="break-inside-avoid group rounded-[8px] overflow-hidden border border-[#D9D1C4] bg-[#EDE7DC]"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Open ${item.title} in gallery lightbox`}
                className="w-full text-left block relative focus-visible:outline-2 focus-visible:outline-[#B76D51]"
              >
                <div className={`relative w-full ${item.aspect} img-zoom-wrap`}>
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover img-zoom-target"
                  />
                  <div
                    className="absolute inset-0 bg-[#242B26]/0 group-hover:bg-[#242B26]/30 transition-colors flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] bg-[#F8F6F0]/95 text-[#292A25] text-xs font-semibold">
                      <Expand className="w-3.5 h-3.5" />
                      View Inspiration
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-5 bg-[#F8F6F0] border-t border-[#D9D1C4]">
                  <span className="font-mono-spec text-[11px] uppercase tracking-wider text-[#737B63] block">
                    {item.category}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-medium text-[#292A25] mt-0.5">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#706F66]">{item.caption}</p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      <GalleryLightbox
        items={PORTFOLIO_ITEMS}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </section>
  );
}
