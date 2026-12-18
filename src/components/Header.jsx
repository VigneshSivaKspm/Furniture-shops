import React, { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { BRAND } from '../config/brand';
import BrandLogo from './BrandLogo';
import MobileMenu from './MobileMenu';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-[#F8F6F0]/95 backdrop-blur-sm border-b border-[#D9D1C4] transition-all duration-300 ${
          scrolled ? 'py-2.5 shadow-[0_2px_14px_rgba(41,42,37,0.05)]' : 'py-4'
        }`}
      >
        <div className="container-arch flex items-center justify-between gap-4">
          <a
            href="#home"
            className="inline-flex items-center rounded-[4px] focus-visible:outline-2 focus-visible:outline-[#B76D51]"
            aria-label={`${BRAND.name} — Return to top`}
          >
            <BrandLogo size={scrolled ? 'sm' : 'md'} />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {BRAND.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#292A25] hover:text-[#594437] transition-colors whitespace-nowrap py-1 border-b border-transparent hover:border-[#B76D51]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Primary CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <a
              href={BRAND.primaryCta.href}
              className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold bg-[#594437] text-[#F8F6F0] hover:bg-[#47362B] rounded-[6px] transition-colors whitespace-nowrap"
            >
              {BRAND.primaryCta.label}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[6px] border border-[#D9D1C4] bg-[#EDE7DC]/70 text-[#292A25] hover:bg-[#EDE7DC] transition-colors"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
