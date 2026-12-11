import React from 'react';
import { ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import abrosShoes from "../assets/images/abros_shoes.png";

const HeroBanner = ({ onShopNow, onExploreCategories }) => {
  return (
    <div className="relative overflow-hidden bg-zinc-950 border-b border-zinc-850">
      {/* Background Subtle Gradient & Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#270a0a,transparent_60%)] pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-brand-red text-xs font-semibold tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-red" />
              <span>Anand Mangal Sports • Arvi, Wardha</span>
            </div>

            <h1 className="font-athletic text-4xl sm:text-6xl lg:text-8xl font-black uppercase tracking-tight text-white leading-[0.95]">
              Gear Up.<br />
              <span className="text-brand-red">Play Better.</span>
            </h1>

            <p className="text-zinc-300 text-sm sm:text-base lg:text-lg max-w-xl font-normal leading-relaxed">
              Premium sports equipment, footwear and accessories for every athlete. Handcrafted English Willow bats, championship racquets, FIFA-approved footballs, and high-speed running shoes.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
              <button
                onClick={onShopNow}
                className="w-full sm:w-auto justify-center flex items-center gap-2 bg-brand-red hover:bg-brand-redHover text-white px-7 py-3.5 rounded-md font-athletic text-lg font-bold uppercase tracking-wider transition-all transform hover:-translate-y-0.5 shadow-lg shadow-brand-red/20 "
              >
                <span>Shop Now</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onExploreCategories}
                className="w-full sm:w-auto justify-center flex items-center gap-2 bg-zinc-900 hover:bg-zinc-850 text-white border border-zinc-800 hover:border-zinc-700 px-6 py-3.5 rounded-md font-athletic text-lg font-bold uppercase tracking-wider transition-all"
              >
                <span>Explore Categories</span>
              </button>
            </div>

            {/* Credibility Micro-Stats */}
            <div className="pt-6 sm:pt-8 border-t border-zinc-850 grid grid-cols-3 gap-2 sm:gap-6 max-w-md">
              <div>
                <div className="font-athletic text-2xl sm:text-3xl font-bold text-white">100%</div>
                <div className="text-[11px] text-zinc-400 uppercase font-mono">Original Brands</div>
              </div>
              <div>
                <div className="font-athletic text-2xl sm:text-3xl font-bold text-brand-red">Arvi</div>
                <div className="text-[11px] text-zinc-400 uppercase font-mono">Store Pickup</div>
              </div>
              <div>
                <div className="font-athletic text-2xl sm:text-3xl font-bold text-white">₹1,999+</div>
                <div className="text-[11px] text-zinc-400 uppercase font-mono">Free Delivery</div>
              </div>
            </div>
          </div>

          {/* Right Hero Composition: Clean Athlete & Product Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md w-full bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4 sm:p-6 shadow-2xl overflow-hidden group">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono uppercase bg-brand-red text-white font-bold px-2 py-0.5 rounded">
                  Season 2026 Drop
                </span>
                <span className="text-xs text-zinc-400 font-mono">ABROS SHOE</span>
              </div>

              {/* Product Hero Image */}
              <div className="relative h-56 sm:h-64 lg:h-72 rounded-xl bg-zinc-950 flex items-center justify-center p-3 sm:p-4 overflow-hidden">
                <img
                  src={abrosShoes}
                  alt="Abros Shoes"
                  className="w-full h-full object-contain transform -rotate-12 group-hover:scale-105 group-hover:rotate-0 transition-transform duration-500"
                />
              </div>

              {/* Card Meta */}
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <h3 className="font-athletic text-xl font-bold uppercase text-white tracking-wide">
                    Abros
                  
                  </h3>
                  <p className="text-xs text-zinc-400">Dual-Density Nitrogen Marathon Foam</p>
                </div>
                <div className="text-right">
                  <div className="font-mono text-lg font-bold text-white">₹1799</div>
                  <div className="text-xs text-zinc-500 line-through font-mono">₹2199</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
