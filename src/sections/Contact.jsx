import React from 'react';
import { MapPin, Phone, Mail, Clock, Info } from 'lucide-react';
import { BRAND } from '../config/brand';
import SectionHeading from '../components/SectionHeading';
import DemoEnquiry from '../components/DemoEnquiry';

export default function Contact() {
  return (
    <section id="contact" className="section-pad bg-[#EDE7DC]/70 border-t border-[#D9D1C4]">
      <div className="container-arch space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Contact & Furniture Enquiry"
            title="Let's Find the Right Furniture for Your Space."
            description="Review demonstration showroom placeholder details alongside a static, non-submitting enquiry interface preview."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Demonstration Contact & Location Placeholder */}
          <div data-aos="fade-up" className="lg:col-span-5 space-y-6">
            <div className="bg-[#F8F6F0] border border-[#D9D1C4] rounded-[10px] overflow-hidden">
              <div className="aspect-[16/10] bg-[#EDE7DC] border-b border-[#D9D1C4]">
                <img
                  src="/images/showroom-interior.webp"
                  alt="Static demonstration showroom interior placeholder"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 space-y-5">
                <div>
                  <span className="font-mono-spec text-[11px] uppercase tracking-wider text-[#737B63]">
                    Showroom Placeholder
                  </span>
                  <h3 className="font-display text-2xl font-medium text-[#292A25] mt-0.5">
                    {BRAND.contact.businessName}
                  </h3>
                </div>

                <dl className="space-y-3.5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#B76D51] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <dt className="font-mono-spec text-[10px] uppercase tracking-wider text-[#706F66]">
                        Location (Placeholder)
                      </dt>
                      <dd className="text-[#292A25] font-medium">{BRAND.contact.location}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#B76D51] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <dt className="font-mono-spec text-[10px] uppercase tracking-wider text-[#706F66]">
                        Phone (Placeholder)
                      </dt>
                      <dd className="font-mono-spec text-[#292A25] font-medium">
                        {BRAND.contact.phone}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#B76D51] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <dt className="font-mono-spec text-[10px] uppercase tracking-wider text-[#706F66]">
                        Email (Placeholder)
                      </dt>
                      <dd className="text-[#292A25] font-medium">{BRAND.contact.email}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#B76D51] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <dt className="font-mono-spec text-[10px] uppercase tracking-wider text-[#706F66]">
                        Business Hours (Placeholder)
                      </dt>
                      <dd className="text-[#292A25] font-medium">{BRAND.contact.hours}</dd>
                    </div>
                  </div>
                </dl>

                <div className="p-3.5 rounded-[6px] bg-[#E4E8DD]/75 border border-[#D9D1C4] flex items-start gap-2.5 text-xs text-[#292A25]">
                  <Info className="w-4 h-4 shrink-0 text-[#594437] mt-0.5" aria-hidden="true" />
                  <span>{BRAND.contact.placeholderNotice}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Static Demo Enquiry Form */}
          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-7">
            <DemoEnquiry />
          </div>
        </div>
      </div>
    </section>
  );
}
