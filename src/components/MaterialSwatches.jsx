import React, { useState } from 'react';
import { MATERIAL_CATEGORIES } from '../data/materials';

export default function MaterialSwatches() {
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const currentCategory = MATERIAL_CATEGORIES[activeCategoryIdx];
  const [activeSwatchId, setActiveSwatchId] = useState(currentCategory.swatches[0].id);

  const selectedSwatch =
    currentCategory.swatches.find((s) => s.id === activeSwatchId) || currentCategory.swatches[0];

  const handleCategorySelect = (idx) => {
    setActiveCategoryIdx(idx);
    setActiveSwatchId(MATERIAL_CATEGORIES[idx].swatches[0].id);
  };

  return (
    <div className="space-y-8">
      {/* Category Selector Tabs */}
      <div
        role="tablist"
        aria-label="Material categories"
        className="flex flex-wrap gap-2"
      >
        {MATERIAL_CATEGORIES.map((cat, idx) => {
          const isActive = idx === activeCategoryIdx;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleCategorySelect(idx)}
              className={`px-4 py-2 text-sm font-medium rounded-[6px] border transition-colors ${
                isActive
                  ? 'bg-[#594437] text-[#F8F6F0] border-[#594437]'
                  : 'bg-[#F8F6F0] text-[#292A25] border-[#D9D1C4] hover:bg-[#EDE7DC]'
              }`}
            >
              {cat.category}
            </button>
          );
        })}
      </div>

      {/* Sample Board Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        {/* Left: Swatch Picker */}
        <div
          data-aos="fade-up"
          className="lg:col-span-5 bg-[#EDE7DC] border border-[#D9D1C4] rounded-[8px] p-6 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <span className="font-mono-spec text-[11px] uppercase tracking-wider text-[#737B63] block mb-1">
              Sample Board Category
            </span>
            <h3 className="font-display text-2xl font-medium text-[#292A25]">
              {currentCategory.category}
            </h3>
            <p className="mt-2 text-sm text-[#706F66] leading-relaxed">
              {currentCategory.summary}
            </p>

            <div className="mt-6 space-y-3" role="radiogroup" aria-label="Select material swatch">
              {currentCategory.swatches.map((swatch, idx) => {
                const selected = swatch.id === selectedSwatch.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    data-aos="fade-up"
                    data-aos-delay={idx * 70}
                    onClick={() => setActiveSwatchId(swatch.id)}
                    className={`w-full text-left p-3.5 rounded-[6px] border flex items-center gap-3.5 transition-all ${
                      selected
                        ? 'bg-[#F8F6F0] border-[#594437] shadow-xs'
                        : 'bg-[#F8F6F0]/60 border-[#D9D1C4] hover:bg-[#F8F6F0]'
                    }`}
                  >
                    <span
                      className="w-10 h-10 rounded-[6px] border border-[#292A25]/15 shrink-0"
                      style={{ backgroundColor: swatch.color }}
                    />
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-[#292A25]">
                        {swatch.name}
                      </span>
                      <span className="block text-xs text-[#706F66] truncate">
                        {swatch.visualTexture}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-6 pt-4 border-t border-[#D9D1C4] text-[11px] text-[#706F66]">
            Illustrative material concepts only. Actual finish tones, composition and leather/synthetic specifications must be verified with an actual supplier.
          </p>
        </div>

        {/* Right: Selected Swatch Macro Details */}
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="lg:col-span-7 bg-[#F8F6F0] border border-[#D9D1C4] rounded-[8px] overflow-hidden flex flex-col"
        >
          <div className="relative h-56 sm:h-72 bg-[#EDE7DC] border-b border-[#D9D1C4]">
            <img
              key={selectedSwatch.id}
              src={selectedSwatch.textureImage}
              alt={`${selectedSwatch.name} macro texture appearance`}
              className="w-full h-full object-cover animate-fade-in"
            />
            <div className="absolute bottom-3 left-3 inline-flex items-center gap-2.5 px-3 py-1.5 rounded-[6px] bg-[#242B26]/85 text-[#F8F6F0] text-xs">
              <span
                className="w-3.5 h-3.5 rounded-[3px] border border-[#F8F6F0]/40"
                style={{ backgroundColor: selectedSwatch.color }}
              />
              <span className="font-medium">{selectedSwatch.name}</span>
            </div>
          </div>

          <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1">
            <div>
              <p className="font-mono-spec text-[11px] uppercase tracking-wider text-[#706F66]">
                Visual Texture
              </p>
              <p className="mt-1 text-sm text-[#292A25] leading-relaxed">
                {selectedSwatch.visualTexture}
              </p>
            </div>

            <div>
              <p className="font-mono-spec text-[11px] uppercase tracking-wider text-[#706F66]">
                General Design Characteristics
              </p>
              <p className="mt-1 text-sm text-[#292A25] leading-relaxed">
                {selectedSwatch.characteristics}
              </p>
            </div>

            <div>
              <p className="font-mono-spec text-[11px] uppercase tracking-wider text-[#706F66]">
                Suitable Furniture Applications
              </p>
              <p className="mt-1 text-sm text-[#292A25] leading-relaxed">
                {selectedSwatch.applications}
              </p>
            </div>

            <div>
              <p className="font-mono-spec text-[11px] uppercase tracking-wider text-[#706F66]">
                Relevant Care Considerations
              </p>
              <p className="mt-1 text-sm text-[#292A25] leading-relaxed">
                {selectedSwatch.care}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
