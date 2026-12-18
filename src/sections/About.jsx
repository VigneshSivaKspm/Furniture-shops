import React from 'react';
import SectionHeading from '../components/SectionHeading';

export default function About() {
  return (
    <section id="about" className="section-pad bg-[#F8F6F0]">
      <div className="container-arch">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Editorial Spread Photography */}
          <div data-aos="fade-up" className="lg:col-span-6 relative">
            <div className="aspect-[4/3] rounded-[10px] overflow-hidden border border-[#D9D1C4] bg-[#EDE7DC]">
              <img
                src="/images/about-editorial.webp"
                alt="Architectural contemporary home interior uniting warm timber cabinetry and bright dining seating"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-5 sm:mt-0 sm:w-56 sm:absolute sm:-bottom-8 sm:-right-4 aspect-[4/3] rounded-[8px] overflow-hidden border-2 border-[#F8F6F0] shadow-[0_12px_30px_rgba(36,43,38,0.14)] bg-[#EDE7DC]">
              <img
                src="/images/about-craft.webp"
                alt="Close-up of fine woodworking craftsmanship and timber shavings"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Editorial Text & Mission/Vision */}
          <div data-aos="fade-up" data-aos-delay="120" className="lg:col-span-6 lg:pl-6 space-y-6">
            <SectionHeading
              eyebrow="About LEO Furniture"
              title="Good Furniture Makes Everyday Life Better."
            />

            <div className="space-y-4 text-base text-[#706F66] leading-relaxed">
              <p>
                LEO Furniture represents a contemporary furniture destination inspired by the
                connection between thoughtful design and everyday living.
              </p>
              <p>
                Our demonstration collections bring together beautiful furniture concepts, practical
                functionality, comfortable materials and adaptable designs for residential and
                commercial interiors.
              </p>
              <p>
                From a welcoming living room to a peaceful bedroom or productive workspace, LEO
                Furniture showcases how well-considered furniture can transform the character and
                experience of a space.
              </p>
            </div>

            <div className="pt-6 border-t border-[#D9D1C4] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2 border-l-2 border-[#594437] pl-4">
                <h3 className="font-mono-spec text-xs uppercase tracking-widest text-[#594437] font-semibold">
                  Mission
                </h3>
                <p className="text-sm text-[#292A25] leading-relaxed">
                  To demonstrate furniture concepts that combine distinctive design, comfort and
                  practical everyday functionality.
                </p>
              </div>

              <div className="space-y-2 border-l-2 border-[#737B63] pl-4">
                <h3 className="font-mono-spec text-xs uppercase tracking-widest text-[#737B63] font-semibold">
                  Vision
                </h3>
                <p className="text-sm text-[#292A25] leading-relaxed">
                  To represent a modern furniture destination where every space can be thoughtfully
                  considered and beautifully furnished.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
