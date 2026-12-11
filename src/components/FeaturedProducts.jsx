import React from 'react';
import ProductCard from './ProductCard';
import { ArrowRight, Sparkles } from 'lucide-react';

const FeaturedProducts = ({ products, onQuickView, onProductClick, onViewAll }) => {
  const featured = products.filter((p) => p.is_featured).slice(0, 8);

  return (
    <section className="py-10 sm:py-16 lg:py-20 border-b border-zinc-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-7 sm:mb-10 gap-3 sm:gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-brand-red font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Handpicked by Anand Mangal Sports</span>
            </span>
            <h2 className="font-athletic text-2xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight mt-1">
              Featured Products
            </h2>
            <p className="text-zinc-400 text-sm max-w-xl mt-1">
              Our most sought-after tournament bats, professional racquets, match balls, and high-rebound footwear.
            </p>
          </div>

          <button
            onClick={onViewAll}
            className="flex items-center gap-2 text-xs sm:text-sm font-athletic font-bold uppercase tracking-wider text-white hover:text-brand-red transition-colors group self-start sm:self-auto"
          >
            <span>View All Gear</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
              onProductClick={onProductClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
