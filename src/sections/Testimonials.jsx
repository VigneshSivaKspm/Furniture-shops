import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS, TESTIMONIALS_DISCLAIMER } from '../data/testimonials';
import SectionHeading from '../components/SectionHeading';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad bg-[#F8F6F0]">
      <div className="container-arch space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Sample Customer Testimonials"
            title="Inspired by Homes and Everyday Life."
            description="Illustrative perspectives showing how coordinated collections, compact solutions and workspace concepts support different spaces."
          />

          <p className="text-xs font-mono-spec text-[#594437] bg-[#EDE7DC] border border-[#D9D1C4] px-3.5 py-2 rounded-[6px] self-start lg:self-auto">
            {TESTIMONIALS_DISCLAIMER}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <blockquote
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={idx * 90}
              className="bg-[#EDE7DC]/55 border border-[#D9D1C4] rounded-[8px] p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <Quote className="w-6 h-6 text-[#B76D51]" aria-hidden="true" />
                <p className="font-display text-lg sm:text-xl text-[#292A25] leading-relaxed">
                  “{item.quote}”
                </p>
              </div>

              <footer className="pt-4 border-t border-[#D9D1C4]">
                <cite className="not-italic block text-sm font-semibold text-[#594437]">
                  {item.role}
                </cite>
                <span className="block text-xs text-[#706F66] mt-0.5">{item.context}</span>
                <span className="block font-mono-spec text-[10px] uppercase tracking-wider text-[#737B63] mt-2">
                  Fictional Demo Quote
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
