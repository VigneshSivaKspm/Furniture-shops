import React from 'react';
import { COLLECTION_FILTERS, FURNITURE_COLLECTIONS } from '../data/furniture';
import SectionHeading from '../components/SectionHeading';
import CollectionFilter from '../components/CollectionFilter';

export default function FurnitureCollections({ activeFilter, onFilterChange }) {
  const filteredCollections =
    activeFilter === 'All Furniture'
      ? FURNITURE_COLLECTIONS
      : FURNITURE_COLLECTIONS.filter((item) => item.filterCategory === activeFilter);

  return (
    <section id="collections" className="section-pad bg-[#EDE7DC]/65 border-y border-[#D9D1C4]">
      <div className="container-arch space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Premium Furniture Collections"
            title="Made for the Way You Live."
            description="Browse ten demonstration furniture categories combining practical daily comfort, restrained architectural styling and adaptable material possibilities."
          />

          <CollectionFilter
            filters={COLLECTION_FILTERS}
            activeFilter={activeFilter}
            onChange={onFilterChange}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-aos="fade-up">
          {filteredCollections.map((collection) => (
            <article
              key={collection.id}
              className="group bg-[#F8F6F0] border border-[#D9D1C4] rounded-[8px] overflow-hidden grid grid-cols-1 sm:grid-cols-12 transition-colors hover:border-[#594437]/50 animate-fade-in"
            >
              <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto img-zoom-wrap bg-[#EDE7DC] border-b sm:border-b-0 sm:border-r border-[#D9D1C4]">
                <img
                  src={collection.image}
                  alt={collection.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover img-zoom-target"
                />
              </div>

              <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] uppercase tracking-[0.15em] font-semibold text-[#737B63]">
                      {collection.tag}
                    </span>
                    <span className="font-mono-spec text-[11px] px-2 py-0.5 rounded-[4px] bg-[#EDE7DC] text-[#594437]">
                      {collection.filterCategory}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-medium text-[#292A25]">
                    {collection.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#706F66] leading-relaxed">
                    {collection.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {collection.items.map((item) => (
                      <li
                        key={item}
                        className="text-xs px-2.5 py-1 rounded-[4px] bg-[#EDE7DC]/80 border border-[#D9D1C4] text-[#292A25]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="pt-3 border-t border-[#D9D1C4]/80 text-xs text-[#706F66]">
                  <span className="font-mono-spec uppercase tracking-wider text-[10px] text-[#594437] mr-1.5">
                    Materials:
                  </span>
                  {collection.materialNote}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
