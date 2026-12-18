import React from 'react';
import SectionHeading from '../components/SectionHeading';
import MaterialSwatches from '../components/MaterialSwatches';

export default function Materials() {
  return (
    <section id="materials" className="section-pad bg-[#EDE7DC]/70 border-y border-[#D9D1C4]">
      <div className="container-arch space-y-10">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Material & Finish Collections"
            title="Beautiful Materials. Lasting Impressions."
            description="Explore our digital interior-design sample board featuring wood-inspired surfaces, woven textiles, leather-style finishes, metal accents and stone concepts."
          />
        </div>

        <MaterialSwatches />
      </div>
    </section>
  );
}
