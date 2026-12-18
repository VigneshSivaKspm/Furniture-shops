import React from 'react';

export default function CollectionFilter({ filters, activeFilter, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Filter furniture collections by room or category"
      className="flex flex-wrap gap-2"
    >
      {filters.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(filter)}
            className={`px-4 py-2 text-sm font-medium rounded-[6px] border transition-colors ${
              isActive
                ? 'bg-[#594437] text-[#F8F6F0] border-[#594437]'
                : 'bg-[#F8F6F0] text-[#292A25] border-[#D9D1C4] hover:border-[#594437] hover:bg-[#EDE7DC]'
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}
