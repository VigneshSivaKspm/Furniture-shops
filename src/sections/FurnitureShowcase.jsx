import React from 'react';
import SectionHeading from '../components/SectionHeading';
import FurnitureSelector from '../components/FurnitureSelector';

export default function FurnitureShowcase() {
  return (
    <section id="specifications" className="section-pad bg-[#EDE7DC]/55 border-b border-[#D9D1C4]">
      <div className="container-arch space-y-10">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Interactive Specification Showcase"
            title="Thoughtfully Designed Down to the Detail."
            description="Explore illustrative dimensions, material pairings and room applications across four signature demonstration designs."
          />
        </div>

        <div data-aos="fade-up" data-aos-delay="100">
          <FurnitureSelector />
        </div>
      </div>
    </section>
  );
}
