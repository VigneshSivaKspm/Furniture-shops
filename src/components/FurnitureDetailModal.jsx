import React, { useEffect, useRef, useState } from 'react';
import { X, Info, Ruler, Layers, MapPin, Sparkles, ArrowRight } from 'lucide-react';

export default function FurnitureDetailModal({ product, onClose }) {
  const closeBtnRef = useRef(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const images = product.detailImages?.length ? product.detailImages : [product.image];
  const currentImg = images[activeImageIdx] || product.image;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="furniture-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="fixed inset-0 bg-[#242B26]/65 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F8F6F0] border border-[#D9D1C4] rounded-[10px] shadow-2xl animate-modal-in">
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 sm:px-7 py-4 bg-[#F8F6F0]/95 backdrop-blur-sm border-b border-[#D9D1C4]">
          <div>
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#737B63] font-semibold">
              {product.category} — Demonstration Concept
            </span>
            <h3
              id="furniture-modal-title"
              className="font-display text-xl sm:text-2xl font-medium text-[#292A25]"
            >
              {product.name}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="w-10 h-10 inline-flex items-center justify-center rounded-[6px] border border-[#D9D1C4] text-[#292A25] hover:bg-[#EDE7DC] transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Photography column */}
          <div className="lg:col-span-6 space-y-3">
            <div className="aspect-[4/3] rounded-[8px] overflow-hidden border border-[#D9D1C4] bg-[#EDE7DC]">
              <img
                src={currentImg}
                alt={product.alt}
                className="w-full h-full object-cover"
              />
            </div>

            {images.length > 1 && (
              <div className="flex items-center gap-3">
                {images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View photograph ${idx + 1} for ${product.name}`}
                    className={`w-20 aspect-[4/3] rounded-[6px] overflow-hidden border-2 transition-all ${
                      idx === activeImageIdx
                        ? 'border-[#594437]'
                        : 'border-[#D9D1C4] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="p-3.5 rounded-[6px] bg-[#E4E8DD]/70 border border-[#D9D1C4] flex items-start gap-2.5 text-xs text-[#292A25]">
              <Info className="w-4 h-4 shrink-0 text-[#594437] mt-0.5" aria-hidden="true" />
              <span>
                Fictional demonstration concept: dimensions, materials and finishes shown are
                illustrative examples only and not offered for online purchase.
              </span>
            </div>
          </div>

          {/* Specification column */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <p className="text-sm sm:text-base text-[#706F66] leading-relaxed">
                {product.shortDescription}
              </p>

              <div className="divide-y divide-[#D9D1C4] border-y border-[#D9D1C4]">
                <div className="py-3 flex items-start gap-3">
                  <Ruler className="w-4 h-4 text-[#594437] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-mono-spec text-[11px] uppercase tracking-wider text-[#706F66]">
                      Illustrative Dimensions
                    </p>
                    <p className="font-mono-spec text-sm text-[#292A25] mt-0.5">
                      {product.illustrativeDimensions}
                    </p>
                  </div>
                </div>

                <div className="py-3 flex items-start gap-3">
                  <Layers className="w-4 h-4 text-[#594437] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-mono-spec text-[11px] uppercase tracking-wider text-[#706F66]">
                      Example Upholstery &amp; Material
                    </p>
                    <p className="text-sm text-[#292A25] mt-0.5">{product.materialSpec}</p>
                  </div>
                </div>

                <div className="py-3 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#594437] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-mono-spec text-[11px] uppercase tracking-wider text-[#706F66]">
                      Suggested Room Placement
                    </p>
                    <p className="text-sm text-[#292A25] mt-0.5">{product.roomPlacement}</p>
                  </div>
                </div>

                <div className="py-3 flex items-start gap-3">
                  <Sparkles className="w-4 h-4 text-[#594437] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-mono-spec text-[11px] uppercase tracking-wider text-[#706F66]">
                      General Care Consideration
                    </p>
                    <p className="text-sm text-[#292A25] mt-0.5">{product.careNotes}</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="font-mono-spec text-[11px] uppercase tracking-wider text-[#706F66] mb-2">
                  Illustrative Colour Concepts
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colourConcepts.map((col) => (
                    <span
                      key={col.name}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] bg-[#EDE7DC] border border-[#D9D1C4] text-xs font-medium text-[#292A25]"
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-[3px] border border-[#292A25]/20"
                        style={{ backgroundColor: col.hex }}
                      />
                      {col.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href="#contact"
                onClick={onClose}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#B76D51] text-[#F8F6F0] hover:bg-[#9F5A40] rounded-[6px] transition-colors"
              >
                <span>Enquire About This Concept</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 text-sm font-semibold border border-[#D9D1C4] text-[#292A25] hover:bg-[#EDE7DC] rounded-[6px] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
