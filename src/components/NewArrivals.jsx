import React from 'react';
import ProductCard from './ProductCard';
import { ArrowRight, Flame } from 'lucide-react';

const NewArrivals = ({ products, onQuickView, onProductClick, onViewAll }) => {
  const newItems = products.filter((p) => p.is_new || p.badge === 'NEW DROP').slice(0, 6);
  // Fallback to latest products if count is low
  const displayItems = newItems.length >= 4 ? newItems : products.slice(0, 6);

  return (
    <section className="py-10 sm:py-16 lg:py-20 border-b border-zinc-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-7 sm:mb-10 gap-3 sm:gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-brand-red font-bold flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 fill-brand-red" />
              <span>Just In For 2026</span>
            </span>
            <h2 className="font-athletic text-2xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight mt-1">
              New Arrivals
            </h2>
            <p className="text-zinc-400 text-sm max-w-xl mt-1">
              Fresh stock direct from manufacturer factories — latest model cricket armor, racing shoes, and carbon racquets.
            </p>
          </div>

          <button
            onClick={onViewAll}
            className="flex items-center gap-2 text-xs sm:text-sm font-athletic font-bold uppercase tracking-wider text-white hover:text-brand-red transition-colors group self-start sm:self-auto"
          >
            <span>View All New Gear</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Product Cards Container with Mobile Horizontal Scroll */}
        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 overflow-x-auto pb-4 sm:pb-0 scrollbar-none snap-x snap-mandatory">
          {displayItems.map((product) => (
            <div key={product.id} className="min-w-[78vw] xs:min-w-[280px] sm:min-w-0 snap-start flex-1">
              <ProductCard
                product={product}
                onQuickView={onQuickView}
                onProductClick={onProductClick}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
