import React from 'react';
import { Zap, Shield, Target, Activity, Award, Flame, SlidersHorizontal, Check } from 'lucide-react';

const CategoryFilter = ({
  categories,
  activeCategory,
  onSelectCategory,
  activeGender,
  onSelectGender,
  selectedSort,
  onSelectSort,
  productsCount
}) => {
  const iconMap = {
    Zap: Zap,
    Shield: Shield,
    Target: Target,
    Activity: Activity,
    Award: Award,
    Flame: Flame,
  };

  const genders = [
    { label: 'All Athletes', value: 'ALL' },
    { label: 'Men', value: 'MEN' },
    { label: 'Women', value: 'WOMEN' },
    { label: 'Unisex', value: 'UNISEX' },
  ];

  return (
    <div className="space-y-6 pt-10 pb-6 border-b border-brand-border">
      {/* Category Pills Slider */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="font-athletic text-3xl sm:text-4xl font-black uppercase tracking-tight text-white flex items-center gap-3">
            <span>OFFICIAL PERFORMANCE CATALOG</span>
            <span className="text-xs font-mono font-normal bg-zinc-800 text-brand-neon border border-brand-border px-2.5 py-1 rounded-full">
              {productsCount} Items
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Handcrafted bats, carbon racing footwear, tournament balls & pro apparel.
          </p>
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-zinc-400" />
          <span className="text-xs uppercase font-mono text-zinc-400">Sort By:</span>
          <select
            value={selectedSort}
            onChange={(e) => onSelectSort(e.target.value)}
            className="bg-brand-card border border-brand-border text-white text-xs font-medium rounded-lg px-3 py-1.5 focus:outline-none focus:border-brand-neon cursor-pointer"
          >
            <option value="featured">Featured & Best Rated</option>
            <option value="price_asc">Price: Low to High (₹)</option>
            <option value="price_desc">Price: High to Low (₹)</option>
            <option value="rating">Top Customer Rating</option>
            <option value="newest">Newest Arrivals</option>
          </select>
        </div>
      </div>

      {/* Sport Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => onSelectCategory('all')}
          className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
            activeCategory === 'all'
              ? 'bg-brand-red text-white shadow-lg shadow-brand-red/30'
              : 'bg-brand-card border border-brand-border text-zinc-300 hover:text-white hover:border-zinc-500'
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          <span>All Gear</span>
        </button>

        {categories.map((cat) => {
          const Icon = iconMap[cat.icon_name] || Zap;
          const isActive = activeCategory === cat.slug;
          return (
            <button
              key={cat.slug}
              onClick={() => onSelectCategory(cat.slug)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                isActive
                  ? 'bg-brand-red text-white shadow-lg shadow-brand-red/30'
                  : 'bg-brand-card border border-brand-border text-zinc-300 hover:text-white hover:border-zinc-500'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Gender Quick Filters */}
      <div className="flex items-center gap-2 pt-1">
        <span className="text-xs uppercase font-mono text-zinc-500 mr-2">Gender:</span>
        {genders.map((g) => (
          <button
            key={g.value}
            onClick={() => onSelectGender(g.value)}
            className={`px-3 py-1 text-xs rounded font-medium transition-colors ${
              activeGender === g.value
                ? 'bg-zinc-200 text-black font-semibold'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
