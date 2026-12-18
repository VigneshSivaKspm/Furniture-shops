import React from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Linkedin } from 'lucide-react';
import { BRAND } from '../config/brand';
import BrandLogo from './BrandLogo';
import DeveloperCredit from './DeveloperCredit';

const ROOM_LINKS = [
  'Living Room',
  'Bedroom',
  'Dining Room',
  'Home Office',
  'Outdoor Living',
  'Commercial Spaces',
];

const COLLECTION_LINKS = [
  'Sofas and Sectionals',
  'Beds',
  'Dining Furniture',
  'Wardrobes',
  'Office Furniture',
  'Custom Furniture',
];

const EXPERIENCE_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Materials and Finishes', href: '#materials' },
  { label: 'Furniture Care', href: '#furniture-care' },
  { label: 'Showroom Experience', href: '#showroom' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="bg-[#242B26] text-[#EDE7DC] border-t border-[#374039]">
      <div className="container-arch pt-14 sm:pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#374039]">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" className="inline-block rounded-[4px]">
              <BrandLogo dark size="md" showTagline />
            </a>
            <p className="text-sm text-[#D9D1C4]/90 leading-relaxed max-w-sm">
              A demonstration furniture destination showcasing contemporary designs, comfortable
              living solutions and thoughtfully considered furniture concepts.
            </p>

            {/* Demonstration Contact Details */}
            <div className="space-y-2 text-xs text-[#D9D1C4]/85 pt-1">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#B76D51] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND.contact.location} (Demo)</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#B76D51] shrink-0" aria-hidden="true" />
                <span>{BRAND.contact.phone} (Demo)</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#B76D51] shrink-0" aria-hidden="true" />
                <span>{BRAND.contact.email} (Demo)</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#B76D51] shrink-0" aria-hidden="true" />
                <span>{BRAND.contact.hours} (Demo)</span>
              </p>
            </div>

            {/* Social Media Demonstration Placeholders (not linked to invented accounts) */}
            <div className="pt-2">
              <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#D9D1C4]/70 block mb-2">
                Social Channels — Demonstration Placeholders
              </span>
              <div className="flex items-center gap-2.5">
                {[
                  { Icon: Instagram, label: 'Instagram — Demo Placeholder' },
                  { Icon: Facebook, label: 'Facebook — Demo Placeholder' },
                  { Icon: Linkedin, label: 'LinkedIn — Demo Placeholder' },
                ].map(({ Icon, label }) => (
                  <span
                    key={label}
                    title={label}
                    aria-label={label}
                    className="w-9 h-9 rounded-[6px] border border-[#3E4841] bg-[#2D352F] text-[#D9D1C4]/80 inline-flex items-center justify-center"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2 — Shop by Room */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="font-display text-base font-medium text-[#F8F6F0] mb-4">
              Shop by Room
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D9D1C4]/85">
              {ROOM_LINKS.map((room) => (
                <li key={room}>
                  <a href="#rooms" className="hover:text-[#F8F6F0] transition-colors">
                    {room}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Collections */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-medium text-[#F8F6F0] mb-4">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D9D1C4]/85">
              {COLLECTION_LINKS.map((item) => (
                <li key={item}>
                  <a href="#collections" className="hover:text-[#F8F6F0] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Customer Experience */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-medium text-[#F8F6F0] mb-4">
              Customer Experience
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D9D1C4]/85">
              {EXPERIENCE_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-[#F8F6F0] transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal & Fictional Business Notice */}
        <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#D9D1C4]/75">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Copyright © 2026 {BRAND.name}</span>
            <span className="text-[#D9D1C4]/50">•</span>
            <span>Privacy Policy — Demo</span>
            <span className="text-[#D9D1C4]/50">•</span>
            <span>Terms and Conditions — Demo</span>
          </div>
          <p className="max-w-xl text-[#D9D1C4]/80 leading-relaxed">{BRAND.demoNotice}</p>
        </div>
      </div>

      {/* Mandatory Legendary One Developer Attribution */}
      <DeveloperCredit />
    </footer>
  );
}
