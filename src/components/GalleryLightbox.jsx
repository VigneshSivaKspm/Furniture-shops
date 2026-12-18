import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Info } from 'lucide-react';

export default function GalleryLightbox({ items, activeIndex, onClose, onNavigate }) {
  const closeRef = useRef(null);
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length);
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Portfolio visual: ${current.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="fixed inset-0 bg-[#242B26]/85 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-4xl bg-[#F8F6F0] border border-[#D9D1C4] rounded-[10px] overflow-hidden shadow-2xl animate-modal-in">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#D9D1C4] bg-[#F8F6F0]">
          <div>
            <span className="font-mono-spec text-[11px] uppercase tracking-wider text-[#737B63]">
              {current.category} • {activeIndex + 1} / {items.length}
            </span>
            <h3 className="font-display text-lg sm:text-xl font-medium text-[#292A25]">
              {current.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery lightbox"
            className="w-9 h-9 inline-flex items-center justify-center rounded-[6px] border border-[#D9D1C4] text-[#292A25] hover:bg-[#EDE7DC] transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative bg-[#242B26] aspect-[16/10] max-h-[68vh] flex items-center justify-center">
          <img
            src={current.image}
            alt={current.alt}
            className="w-full h-full object-contain"
          />

          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous interior visual"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[6px] bg-[#F8F6F0]/90 text-[#292A25] hover:bg-[#F8F6F0] inline-flex items-center justify-center shadow"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next interior visual"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[6px] bg-[#F8F6F0]/90 text-[#292A25] hover:bg-[#F8F6F0] inline-flex items-center justify-center shadow"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-5 py-3.5 bg-[#EDE7DC] border-t border-[#D9D1C4] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#706F66]">
          <span>{current.caption}</span>
          <span className="inline-flex items-center gap-1.5 text-[#594437] font-medium shrink-0">
            <Info className="w-3.5 h-3.5" aria-hidden="true" />
            Illustrative inspiration only — not a completed client project.
          </span>
        </div>
      </div>
    </div>
  );
}
