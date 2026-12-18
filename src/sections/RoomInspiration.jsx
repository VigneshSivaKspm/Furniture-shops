import React from 'react';
import SectionHeading from '../components/SectionHeading';
import RoomThemeSelector from '../components/RoomThemeSelector';

export default function RoomInspiration() {
  return (
    <section id="room-inspiration" className="section-pad bg-[#E4E8DD]/55 border-y border-[#D9D1C4]">
      <div className="container-arch space-y-10">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Interactive Room Inspiration Experience"
            title="Imagine the Possibilities of Your Space."
            description="Switch between three static interior themes to preview how coordinated silhouettes, colour palettes and tactile finishes shape the mood of a room."
          />
        </div>

        <div data-aos="fade-up" data-aos-delay="100">
          <RoomThemeSelector />
        </div>
      </div>
    </section>
  );
}
