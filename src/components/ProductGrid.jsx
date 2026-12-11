import React from 'react';
import ProductCard from './ProductCard';
import { PackageOpen, Sparkles } from 'lucide-react';

const ProductGrid = ({ products, isLoading, onQuickView, onResetFilters }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 py-12">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bg-brand-card border border-brand-border h-96 animate-pulse p-4 flex flex-col justify-between">
            <div className="bg-zinc-800/80 h-52 w-full rounded" />
            <div className="space-y-2 mt-4">
              <div className="bg-zinc-800 h-4 w-1/3 rounded" />
              <div className="bg-zinc-800 h-6 w-3/4 rounded" />
              <div className="bg-zinc-800 h-4 w-1/2 rounded" />
            </div>
            <div className="bg-zinc-800 h-10 w-full rounded mt-4" />
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="py-20 text-center space-y-4 max-w-md mx-auto">
        <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mx-auto text-zinc-400">
          <PackageOpen className="w-8 h-8" />
        </div>
        <h3 className="font-athletic text-2xl font-bold uppercase text-white">
          No Gear Found
        </h3>
        <p className="text-sm text-zinc-400">
          We couldn't find any products matching your active filters or search terms.
        </p>
        <button
          onClick={onResetFilters}
          className="bg-brand-red hover:bg-brand-redHover text-white px-6 py-2.5 font-athletic text-sm font-bold uppercase tracking-wider transition-colors"
        >
          Reset All Filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 py-8">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onQuickView={onQuickView}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
