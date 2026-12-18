import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function RoomCard({ room, onSelectRoom, className = '', aspectClass = 'aspect-[4/3]' }) {
  return (
    <article
      className={`group relative rounded-[8px] overflow-hidden border border-[#D9D1C4] bg-[#EDE7DC] flex flex-col ${className}`}
    >
      <button
        type="button"
        onClick={() => onSelectRoom(room.collectionFilter)}
        className="relative w-full h-full text-left flex flex-col focus-visible:outline-2 focus-visible:outline-[#B76D51]"
      >
        <div className={`relative w-full ${aspectClass} img-zoom-wrap bg-[#EDE7DC]`}>
          <img
            src={room.image}
            alt={room.alt}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover img-zoom-target"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#242B26]/85 via-[#242B26]/25 to-transparent transition-opacity duration-300"
            aria-hidden="true"
          />

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-[#F8F6F0]">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#EDE7DC]/80 font-medium mb-1">
                  {room.subtitle}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-medium tracking-tight">
                  {room.name}
                </h3>
              </div>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] bg-[#F8F6F0]/15 border border-[#F8F6F0]/30 text-[#F8F6F0] group-hover:bg-[#B76D51] group-hover:border-[#B76D51] transition-colors shrink-0">
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {room.showcases.slice(0, 4).map((item) => (
                <span
                  key={item}
                  className="text-[11px] px-2 py-0.5 rounded-[4px] bg-[#242B26]/65 border border-[#F8F6F0]/20 text-[#EDE7DC]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </button>
    </article>
  );
}
