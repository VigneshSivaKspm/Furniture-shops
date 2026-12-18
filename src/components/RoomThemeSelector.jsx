import React, { useState } from 'react';
import { Check, Layers, Palette, Sofa } from 'lucide-react';
import { ROOM_THEMES } from '../data/roomThemes';

export default function RoomThemeSelector() {
  const [selectedId, setSelectedId] = useState(ROOM_THEMES[0].id);
  const current = ROOM_THEMES.find((t) => t.id === selectedId) || ROOM_THEMES[0];

  return (
    <div className="space-y-6">
      {/* Theme selector tabs */}
      <div
        role="tablist"
        aria-label="Select interior inspiration theme"
        className="grid grid-cols-1 md:grid-cols-3 gap-3"
      >
        {ROOM_THEMES.map((theme, idx) => {
          const isSelected = theme.id === current.id;
          return (
            <button
              key={theme.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(theme.id)}
              className={`text-left p-4 sm:p-5 rounded-[8px] border transition-all ${
                isSelected
                  ? 'bg-[#594437] text-[#F8F6F0] border-[#594437]'
                  : 'bg-[#F8F6F0] text-[#292A25] border-[#D9D1C4] hover:bg-[#EDE7DC]'
              }`}
            >
              <span
                className={`font-mono-spec text-[11px] uppercase tracking-wider block mb-1 ${
                  isSelected ? 'text-[#EDE7DC]/80' : 'text-[#737B63]'
                }`}
              >
                Theme 0{idx + 1}
              </span>
              <span className="font-display text-lg sm:text-xl font-medium block">
                {theme.name}
              </span>
              <span
                className={`text-xs mt-1 block ${
                  isSelected ? 'text-[#EDE7DC]/90' : 'text-[#706F66]'
                }`}
              >
                {theme.tagline}
              </span>
            </button>
          );
        })}
      </div>

      {/* Full-width composition with compact design info panel */}
      <div className="relative rounded-[10px] overflow-hidden border border-[#D9D1C4] bg-[#EDE7DC]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[470px] bg-[#242B26]">
            <img
              key={current.image}
              src={current.image}
              alt={current.alt}
              className="w-full h-full object-cover animate-fade-in"
            />
          </div>

          <div className="lg:col-span-5 bg-[#F8F6F0] p-6 sm:p-8 lg:p-9 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#D9D1C4]">
            <div className="space-y-5">
              <div>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#737B63] font-semibold">
                  Curated Theme Concept
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#292A25] mt-1">
                  {current.name}
                </h3>
                <p className="mt-2.5 text-sm text-[#706F66] leading-relaxed">
                  {current.description}
                </p>
              </div>

              <div>
                <p className="font-mono-spec text-[11px] uppercase tracking-wider text-[#706F66] mb-2">
                  Design Elements
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#292A25]">
                  {current.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#737B63] shrink-0" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#D9D1C4]">
                <p className="font-mono-spec text-[11px] uppercase tracking-wider text-[#706F66] flex items-center gap-1.5 mb-2">
                  <Sofa className="w-3.5 h-3.5 text-[#594437]" aria-hidden="true" />
                  Suggested Furniture Pieces
                </p>
                <ul className="space-y-1 text-sm text-[#292A25]">
                  {current.suggestedPieces.map((piece) => (
                    <li key={piece} className="font-medium">
                      • {piece}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#D9D1C4]">
                <div>
                  <p className="font-mono-spec text-[11px] uppercase tracking-wider text-[#706F66] flex items-center gap-1.5 mb-2">
                    <Palette className="w-3.5 h-3.5 text-[#594437]" aria-hidden="true" />
                    Recommended Palette
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {current.palette.map((p) => (
                      <div key={p.name} className="flex items-center gap-1.5 text-xs text-[#292A25]">
                        <span
                          className="w-4 h-4 rounded-[4px] border border-[#292A25]/20 shrink-0"
                          style={{ backgroundColor: p.hex }}
                        />
                        <span>{p.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono-spec text-[11px] uppercase tracking-wider text-[#706F66] flex items-center gap-1.5 mb-2">
                    <Layers className="w-3.5 h-3.5 text-[#594437]" aria-hidden="true" />
                    Material Concepts
                  </p>
                  <ul className="space-y-1 text-xs text-[#292A25]">
                    {current.materials.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <p className="mt-5 pt-3 border-t border-[#D9D1C4] text-[11px] text-[#706F66]">
              Static demonstration interior showcase — curated for visual theme exploration.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
