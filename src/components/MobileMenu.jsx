import React, { useEffect, useRef } from 'react';
import { X, ArrowUpRight, MapPin } from 'lucide-react';
import { BRAND } from '../config/brand';
import BrandLogo from './BrandLogo';

export default function MobileMenu({ isOpen, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 lg:hidden flex justify-end"
    >
      <div
        className="fixed inset-0 bg-[#242B26]/55 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-sm bg-[#F8F6F0] h-full border-l border-[#D9D1C4] flex flex-col justify-between p-6 overflow-y-auto animate-modal-in">
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-[#D9D1C4]">
            <BrandLogo size="sm" />
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="w-10 h-10 inline-flex items-center justify-center rounded-[6px] border border-[#D9D1C4] text-[#292A25] hover:bg-[#EDE7DC] transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile menu links" className="mt-6 flex flex-col divide-y divide-[#D9D1C4]/70">
            {BRAND.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="py-3.5 flex items-center justify-between text-base font-medium text-[#292A25] hover:text-[#594437] transition-colors"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-4 h-4 text-[#706F66]" aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-[#D9D1C4] space-y-4">
          <div className="text-xs text-[#706F66] flex items-start gap-2">
            <MapPin className="w-4 h-4 shrink-0 text-[#594437] mt-0.5" aria-hidden="true" />
            <span>{BRAND.contact.location} (Demo Placeholder)</span>
          </div>
          <a
            href="#contact"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold bg-[#B76D51] text-[#F8F6F0] hover:bg-[#9F5A40] rounded-[6px] transition-colors"
          >
            Showroom Enquiry — Demo
          </a>
          <a
            href={BRAND.primaryCta.href}
            onClick={onClose}
            className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold border border-[#594437] text-[#594437] hover:bg-[#EDE7DC] rounded-[6px] transition-colors"
          >
            {BRAND.primaryCta.label}
          </a>
        </div>
      </div>
    </div>
  );
}
