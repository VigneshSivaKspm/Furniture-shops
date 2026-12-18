import React from 'react';
import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';

export default function FAQ() {
  return (
    <section id="faq" className="section-pad bg-[#EDE7DC]/55 border-y border-[#D9D1C4]">
      <div className="container-arch">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div data-aos="fade-up" className="lg:col-span-4 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Clarity on Every Concept."
              description="Answers explaining how our demonstration furniture collections, custom concepts, material library and static enquiry interface work."
            />
          </div>

          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-8">
            <FAQAccordion />
          </div>
        </div>
      </div>
    </section>
  );
}
