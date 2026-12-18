import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="LEO Furniture Introduction"
      className="relative bg-[#F8F6F0] pt-6 pb-14 md:pt-10 md:pb-24 lg:pb-28 overflow-x-clip"
    >
      <div className="container-arch">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-0">
          {/* Primary Interior Photograph — ~2/3 width on desktop */}
          <div className="lg:col-span-8 lg:col-start-5 relative animate-hero-reveal">
            <div className="relative aspect-[16/11] sm:aspect-[16/10] rounded-[10px] overflow-hidden border border-[#D9D1C4] bg-[#EDE7DC]">
              <img
                src="/images/hero-living.webp"
                alt="Luxury contemporary living room featuring an oat sofa, warm wooden coffee table, accent seating and natural daylight"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div
                className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#242B26]/15 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Secondary Close-Up Detail Photograph */}
            <div className="hidden md:block absolute -bottom-8 right-6 xl:right-10 w-44 xl:w-52 aspect-[4/5] rounded-[8px] overflow-hidden border-2 border-[#F8F6F0] shadow-[0_12px_32px_rgba(36,43,38,0.14)] bg-[#EDE7DC] animate-hero-reveal-delay-2">
              <img
                src="/images/hero-detail.webp"
                alt="Close-up of warm wood table texture beside living room sofa upholstery"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Warm Ivory Overlapping Text Panel */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 relative z-10 lg:pr-4">
            <div className="bg-[#F8F6F0]/96 lg:bg-[#F8F6F0] border border-[#D9D1C4] rounded-[10px] p-6 sm:p-9 lg:p-11 shadow-[0_12px_40px_rgba(41,42,37,0.06)]">
              <span className="inline-block text-xs uppercase tracking-[0.2em] font-semibold text-[#737B63] mb-4 animate-hero-reveal">
                Designed for Living. Made for Life.
              </span>

              <h1
                className="font-display font-medium text-[#292A25] tracking-tight leading-[1.06] animate-hero-reveal-delay-1"
                style={{ fontSize: 'clamp(2.15rem, 4.2vw, 3.85rem)' }}
              >
                Beautiful Furniture.
                <br />
                <span className="text-[#594437]">Better Everyday Living.</span>
              </h1>

              <p className="mt-5 text-base sm:text-[1.0625rem] text-[#706F66] leading-relaxed max-w-xl animate-hero-reveal-delay-2">
                Discover thoughtfully designed furniture for every corner of your home and
                workspace — where timeless craftsmanship, modern comfort and practical living come
                together.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 animate-hero-reveal-delay-2">
                <a
                  href="#collections"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#B76D51] text-[#F8F6F0] hover:bg-[#9F5A40] rounded-[6px] transition-colors"
                >
                  <span>Explore Our Collections</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#rooms"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold border border-[#594437] text-[#594437] hover:bg-[#EDE7DC] rounded-[6px] transition-colors"
                >
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>Discover Your Room</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
