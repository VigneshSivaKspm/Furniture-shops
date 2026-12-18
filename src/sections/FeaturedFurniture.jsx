import React, { useState } from 'react';
import { FEATURED_PRODUCTS } from '../data/furniture';
import SectionHeading from '../components/SectionHeading';
import FurnitureCard from '../components/FurnitureCard';
import FurnitureDetailModal from '../components/FurnitureDetailModal';

export default function FeaturedFurniture() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <section id="featured-furniture" className="section-pad bg-[#F8F6F0]">
      <div className="container-arch space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Featured Furniture Designs"
            title="The Pieces That Bring a Room Together."
            description="Eight fictional demonstration furniture concepts curated to illustrate form, upholstery tones and spatial versatility."
          />
          <p className="text-xs text-[#706F66] bg-[#EDE7DC] border border-[#D9D1C4] px-3.5 py-2 rounded-[6px] self-start lg:self-auto">
            All pieces shown are fictional demonstration concepts — not available for online purchase.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_PRODUCTS.map((product, idx) => (
            <FurnitureCard
              key={product.id}
              product={product}
              index={idx}
              onViewDetails={setSelectedProduct}
            />
          ))}
        </div>
      </div>

      <FurnitureDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
