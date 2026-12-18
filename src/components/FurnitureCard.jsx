import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function FurnitureCard({ product, onViewDetails, index = 0 }) {
  return (
    <article
      data-aos="zoom-in"
      data-aos-delay={(index % 4) * 80}
      className="group bg-[#F8F6F0] border border-[#D9D1C4] rounded-[8px] overflow-hidden flex flex-col justify-between transition-colors hover:border-[#594437]/50"
    >
      <div>
        <div className="relative aspect-[4/3] img-zoom-wrap bg-[#EDE7DC] border-b border-[#D9D1C4]">
          <img
            src={product.image}
            alt={product.alt}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover img-zoom-target"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] font-semibold bg-[#F8F6F0]/95 text-[#594437] border border-[#D9D1C4] rounded-[4px]">
            {product.category}
          </span>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-xs uppercase tracking-[0.12em] text-[#737B63] font-semibold">
            {product.designDirection}
          </p>
          <h3 className="font-display text-xl sm:text-[1.35rem] font-medium text-[#292A25] mt-1">
            {product.name}
          </h3>
          <p className="mt-2.5 text-sm text-[#706F66] leading-relaxed">
            {product.shortDescription}
          </p>

          <div className="mt-4 pt-4 border-t border-[#D9D1C4]/80 space-y-2.5">
            <p className="text-xs text-[#292A25]/85">
              <span className="font-mono-spec uppercase tracking-wider text-[11px] text-[#706F66] block mb-0.5">
                Illustrative Material
              </span>
              {product.materialSpec}
            </p>

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[11px] font-mono-spec uppercase tracking-wider text-[#706F66]">
                Colour Concepts
              </span>
              <div className="flex items-center gap-1.5" aria-label="Available colour concepts">
                {product.colourConcepts.map((col) => (
                  <span
                    key={col.name}
                    title={col.name}
                    className="w-4 h-4 rounded-[4px] border border-[#292A25]/20 inline-block"
                    style={{ backgroundColor: col.hex }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 sm:pb-6">
        <button
          type="button"
          onClick={() => onViewDetails(product)}
          className="w-full inline-flex items-center justify-between px-4 py-2.5 text-sm font-semibold border border-[#594437] text-[#594437] hover:bg-[#594437] hover:text-[#F8F6F0] rounded-[6px] transition-colors"
        >
          <span>View Details</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
