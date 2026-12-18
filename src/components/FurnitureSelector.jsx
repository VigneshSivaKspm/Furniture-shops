import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { SPECIFICATIONS } from '../data/specifications';

export default function FurnitureSelector() {
  const [selectedId, setSelectedId] = useState(SPECIFICATIONS[0].id);
  const current = SPECIFICATIONS.find((item) => item.id === selectedId) || SPECIFICATIONS[0];

  return (
    <div className="space-y-6">
      {/* Selector tabs */}
      <div
        role="tablist"
        aria-label="Select illustrative furniture specification"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {SPECIFICATIONS.map((item) => {
          const isSelected = item.id === current.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(item.id)}
              className={`text-left p-4 rounded-[8px] border transition-all ${
                isSelected
                  ? 'bg-[#594437] text-[#F8F6F0] border-[#594437]'
                  : 'bg-[#F8F6F0] text-[#292A25] border-[#D9D1C4] hover:bg-[#EDE7DC]'
              }`}
            >
              <span
                className={`font-mono-spec text-[11px] uppercase tracking-wider block ${
                  isSelected ? 'text-[#EDE7DC]/80' : 'text-[#737B63]'
                }`}
              >
                {item.category}
              </span>
              <span className="font-display text-base sm:text-lg font-medium block mt-1">
                {item.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Specification panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 bg-[#F8F6F0] border border-[#D9D1C4] rounded-[10px] overflow-hidden p-5 sm:p-8 items-center">
        <div className="lg:col-span-6">
          <div className="aspect-[4/3] rounded-[8px] overflow-hidden border border-[#D9D1C4] bg-[#EDE7DC]">
            <img
              key={current.image}
              src={current.image}
              alt={current.alt}
              className="w-full h-full object-cover animate-fade-in"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div>
            <span className="font-mono-spec text-[11px] uppercase tracking-widest text-[#737B63]">
              {current.category}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#292A25] mt-1">
              {current.name}
            </h3>
            <p className="mt-2 text-sm text-[#706F66] leading-relaxed">{current.summary}</p>
          </div>

          <dl className="divide-y divide-[#D9D1C4] border-y border-[#D9D1C4]">
            {current.specs.map((spec) => (
              <div
                key={spec.label}
                className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4"
              >
                <dt className="font-mono-spec text-xs uppercase tracking-wider text-[#706F66]">
                  {spec.label}
                </dt>
                <dd className="font-mono-spec text-sm font-medium text-[#292A25] sm:text-right">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="p-3.5 rounded-[6px] bg-[#E4E8DD]/75 border border-[#D9D1C4] flex items-start gap-2.5 text-xs text-[#292A25]">
            <Info className="w-4 h-4 shrink-0 text-[#594437] mt-0.5" aria-hidden="true" />
            <span>
              All dimensions, materials and construction details shown above are illustrative
              demonstration examples rather than verified product specifications.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
