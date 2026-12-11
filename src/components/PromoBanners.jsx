import React from 'react';
import { ArrowRight, Tag } from 'lucide-react';
import { PROMOTIONS } from '../data/sportsData';

const PromoBanners = ({ onSelectCategory }) => {
  return (
    <section className="py-10 sm:py-16 lg:py-20 border-b border-zinc-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {PROMOTIONS.map((promo) => (
            <div
              key={promo.id}
              className="relative h-72 sm:h-80 lg:h-96 rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 flex flex-col justify-end p-4 sm:p-6 lg:p-10 group"
            >
              {/* Background Image */}
              <img
                src={promo.image}
                alt={promo.title}
                className="absolute inset-0 w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500 ease-out"
                loading="lazy"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/30" />

              {/* Content */}
              <div className="relative z-10 space-y-3">
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold uppercase tracking-wider text-brand-red bg-zinc-950/80 px-2.5 py-1 rounded border border-brand-red/30">
                  <Tag className="w-3 h-3" />
                  <span>{promo.badge}</span>
                </span>

                <h3 className="font-athletic text-2xl sm:text-3xl lg:text-4xl font-black uppercase text-white tracking-tight leading-none">
                  {promo.title}
                </h3>

                <p className="text-xs sm:text-sm text-zinc-300 font-normal max-w-md leading-relaxed">
                  {promo.subtitle}
                </p>

                <div className="pt-2">
                  <button
                    onClick={() => onSelectCategory(promo.category)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-brand-red text-black hover:text-white px-5 sm:px-6 py-3 rounded-md font-athletic text-sm font-bold uppercase tracking-wider transition-all duration-200 shadow-lg"
                  >
                    <span>{promo.buttonText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromoBanners;
