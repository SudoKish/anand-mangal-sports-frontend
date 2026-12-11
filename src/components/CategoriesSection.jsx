import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SPORTS_CATEGORIES } from '../data/sportsData';

const CategoriesSection = ({ onSelectCategory }) => {
  return (
    <section className="py-10 sm:py-16 lg:py-20 border-b border-zinc-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-brand-red font-bold">
              Explore by Sport
            </span>
            <h2 className="font-athletic text-2xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight mt-1">
              Sports Categories
            </h2>
            <p className="text-zinc-400 text-sm max-w-xl mt-1">
              Explore specialized gear curated for professional tournaments, club matches, and daily athletic training.
            </p>
          </div>
        </div>

        {/* 8 Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {SPORTS_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.slug)}
              className="group relative h-64 sm:h-72 lg:h-80 rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800/80 hover:border-brand-red/70 transition-all duration-300 cursor-pointer flex flex-col justify-end p-3 sm:p-4 lg:p-6"
            >
              {/* Category Background Image */}
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500 ease-out"
                loading="lazy"
              />

              {/* Dark Gradient Overlay for Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/20 group-hover:from-black/95 transition-all" />

              {/* Category Content */}
              <div className="relative z-10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                    {cat.tagline}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-brand-red bg-zinc-900/80 px-2 py-0.5 rounded">
                    {cat.itemCount} Items
                  </span>
                </div>

                <h3 className="font-athletic text-lg sm:text-xl lg:text-2xl font-bold uppercase text-white tracking-wide group-hover:text-brand-red transition-colors">
                  {cat.name}
                </h3>

                <p className="text-[10px] sm:text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>

                {/* Shop Now Link */}
                <div className="pt-2 flex items-center gap-2 text-xs font-athletic font-bold uppercase tracking-wider text-white group-hover:text-brand-red transition-colors">
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
