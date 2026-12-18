import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section aria-label="Showroom Call to Action" className="section-pad bg-[#F8F6F0]">
      <div className="container-arch">
        <div
          data-aos="fade-up"
          className="relative rounded-[12px] overflow-hidden border border-[#D9D1C4] bg-[#242B26]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[440px]">
              <img
                src="/images/cta-evening.webp"
                alt="Contemporary living room illuminated by warm evening golden-hour sunlight"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div
                className="hidden lg:block absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#242B26]/80"
                aria-hidden="true"
              />
            </div>

            <div className="lg:col-span-5 relative z-10 bg-[#242B26] text-[#F8F6F0] p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <div className="lg:-ml-16 bg-[#242B26]/95 border border-[#3C463F] rounded-[10px] p-6 sm:p-8 shadow-xl space-y-5">
                <span className="font-mono-spec text-[11px] uppercase tracking-[0.18em] text-[#D9D1C4]">
                  LEO Furniture Showroom Concept
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-medium leading-[1.12] text-[#F8F6F0]">
                  Let&apos;s Turn Your Space
                  <br />
                  Into Somewhere You Love.
                </h2>
                <p className="text-sm sm:text-base text-[#EDE7DC]/85 leading-relaxed">
                  Discover furniture concepts that bring comfort, function and individual character
                  to your home or workspace.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                  <a
                    href="#collections"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#B76D51] text-[#F8F6F0] hover:bg-[#9F5A40] rounded-[6px] transition-colors"
                  >
                    <span>Explore Furniture Collections</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#showroom"
                    className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold border border-[#D9D1C4]/60 text-[#F8F6F0] hover:bg-[#F8F6F0]/10 rounded-[6px] transition-colors"
                  >
                    Visit Our Showroom
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
