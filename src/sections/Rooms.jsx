import React from 'react';
import { ROOMS } from '../data/rooms';
import SectionHeading from '../components/SectionHeading';
import RoomCard from '../components/RoomCard';

export default function Rooms({ onSelectRoom }) {
  const living = ROOMS[0];
  const bedroom = ROOMS[1];
  const dining = ROOMS[2];
  const office = ROOMS[3];
  const outdoor = ROOMS[4];
  const commercial = ROOMS[5];

  return (
    <section id="rooms" className="section-pad bg-[#F8F6F0]">
      <div className="container-arch space-y-12">
        <div data-aos="fade-up" className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Explore Furniture by Room"
            title="Every Room Has a Story."
            description="Discover carefully curated furniture concepts for the spaces where you relax, work, gather and create memories."
          />
          <p className="text-xs font-mono-spec uppercase tracking-wider text-[#706F66]">
            Select any room to filter collections
          </p>
        </div>

        {/* Architectural Photographic Mosaic */}
        <div className="space-y-5">
          {/* Row 1: 1 Dominant Living Room + 2 Complementary Portrait Rooms */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div data-aos="fade-up" className="lg:col-span-6">
              <RoomCard
                room={living}
                onSelectRoom={onSelectRoom}
                className="h-full"
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[460px]"
              />
            </div>

            <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-3">
              <RoomCard
                room={bedroom}
                onSelectRoom={onSelectRoom}
                className="h-full"
                aspectClass="aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[460px]"
              />
            </div>

            <div data-aos="fade-up" data-aos-delay="180" className="lg:col-span-3">
              <RoomCard
                room={dining}
                onSelectRoom={onSelectRoom}
                className="h-full"
                aspectClass="aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[460px]"
              />
            </div>
          </div>

          {/* Row 2: 3 Balanced Landscape Compositions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[office, outdoor, commercial].map((room, idx) => (
              <div key={room.id} data-aos="fade-up" data-aos-delay={idx * 90}>
                <RoomCard room={room} onSelectRoom={onSelectRoom} aspectClass="aspect-[16/10]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
