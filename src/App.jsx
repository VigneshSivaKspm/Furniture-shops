import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import BrandPhilosophy from './sections/BrandPhilosophy';
import Rooms from './sections/Rooms';
import FurnitureCollections from './sections/FurnitureCollections';
import FeaturedFurniture from './sections/FeaturedFurniture';
import RoomInspiration from './sections/RoomInspiration';
import FurnitureShowcase from './sections/FurnitureShowcase';
import About from './sections/About';
import Materials from './sections/Materials';
import CustomFurniture from './sections/CustomFurniture';
import Craftsmanship from './sections/Craftsmanship';
import CommercialFurniture from './sections/CommercialFurniture';
import SmallSpaces from './sections/SmallSpaces';
import WhyChooseUs from './sections/WhyChooseUs';
import FurnitureCare from './sections/FurnitureCare';
import Portfolio from './sections/Portfolio';
import Showroom from './sections/Showroom';
import BrandStats from './sections/BrandStats';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import CTA from './sections/CTA';
import Contact from './sections/Contact';

export default function App() {
  const [collectionFilter, setCollectionFilter] = useState('All Furniture');

  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 90,
      easing: 'ease-out-cubic',
      once: true,
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
  }, []);

  const handleRoomSelect = (filterCategory) => {
    setCollectionFilter(filterCategory || 'All Furniture');
    const target = document.getElementById('collections');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F0] text-[#292A25]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#594437] focus:text-[#F8F6F0] focus:rounded-[6px] focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <Hero />
        <BrandPhilosophy />
        <Rooms onSelectRoom={handleRoomSelect} />
        <FurnitureCollections
          activeFilter={collectionFilter}
          onFilterChange={setCollectionFilter}
        />
        <FeaturedFurniture />
        <RoomInspiration />
        <FurnitureShowcase />
        <About />
        <Materials />
        <CustomFurniture />
        <Craftsmanship />
        <CommercialFurniture />
        <SmallSpaces />
        <WhyChooseUs />
        <FurnitureCare />
        <Portfolio />
        <Showroom />
        <BrandStats />
        <Testimonials />
        <FAQ />
        <CTA />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
