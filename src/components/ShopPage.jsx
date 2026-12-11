import React, { useState } from 'react';
import { SlidersHorizontal, X, RotateCcw, ChevronRight, Check, Search } from 'lucide-react';
import ProductCard from './ProductCard';
import { SPORTS_CATEGORIES } from '../data/sportsData';

const BRANDS = ['SG', 'SS', 'DSC', 'Yonex', 'Nivia', 'Cosco', 'Puma', 'Nike'];
const GENDERS = [
  { label: 'All', value: 'ALL' },
  { label: 'Men', value: 'MEN' },
  { label: 'Women', value: 'WOMEN' },
  { label: 'Unisex', value: 'UNISEX' },
];

const PRICE_BRACKETS = [
  { label: 'Under ₹1,000', min: 0, max: 1000 },
  { label: '₹1,000 - ₹3,000', min: 1000, max: 3000 },
  { label: '₹3,000 - ₹7,000', min: 3000, max: 7000 },
  { label: '₹7,000 & Above', min: 7000, max: 50000 },
];

const SIZES = ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11', 'S', 'M', 'L', 'XL', 'SH'];

const ShopPage = ({
  products,
  isLoading,
  activeCategory,
  onSelectCategory,
  activeBrand,
  onSelectBrand,
  activeGender,
  onSelectGender,
  selectedSort,
  onSelectSort,
  priceRange,
  onSelectPriceRange,
  selectedSize,
  onSelectSize,
  inStockOnly,
  onToggleInStock,
  minRating,
  onSelectMinRating,
  searchQuery,
  onSearchChange,
  onResetFilters,
  onQuickView,
  onProductClick,
  onNavigateHome,
}) => {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const activeCategoryObj = SPORTS_CATEGORIES.find(
    (c) => c.slug.toLowerCase() === activeCategory?.toLowerCase()
  );

  const hasActiveFilters =
    activeCategory !== 'all' ||
    activeBrand !== 'ALL' ||
    activeGender !== 'ALL' ||
    priceRange.min > 0 ||
    priceRange.max < 50000 ||
    selectedSize !== 'ALL' ||
    inStockOnly ||
    minRating > 0 ||
    searchQuery !== '';

  const FilterPanel = () => (
    <div className="space-y-6 text-xs">
      {/* Active Filter Clear Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
        <span className="font-athletic text-base font-bold uppercase text-white tracking-wider flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-brand-red" />
          <span>Filters</span>
        </span>
        {hasActiveFilters && (
          <button
            onClick={onResetFilters}
            className="text-brand-red hover:underline flex items-center gap-1 font-medium font-mono"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset All</span>
          </button>
        )}
      </div>

      {/* 1. Category / Sport Filter */}
      <div className="space-y-2">
        <label className="font-athletic text-xs font-bold uppercase tracking-wider text-zinc-400 block">
          Sports Category
        </label>
        <div className="space-y-1">
          <button
            onClick={() => onSelectCategory('all')}
            className={`w-full text-left px-3 py-1.5 rounded text-xs flex items-center justify-between transition-colors ${
              activeCategory === 'all'
                ? 'bg-zinc-800 text-brand-red font-semibold'
                : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
            }`}
          >
            <span>All Gear</span>
            {activeCategory === 'all' && <Check className="w-3.5 h-3.5" />}
          </button>

          {SPORTS_CATEGORIES.map((cat) => {
            const isSel = activeCategory?.toLowerCase() === cat.slug.toLowerCase();
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.slug)}
                className={`w-full text-left px-3 py-1.5 rounded text-xs flex items-center justify-between transition-colors ${
                  isSel
                    ? 'bg-zinc-800 text-brand-red font-semibold'
                    : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                }`}
              >
                <span>{cat.name}</span>
                {isSel && <Check className="w-3.5 h-3.5" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Brand Filter */}
      <div className="space-y-2 pt-2 border-t border-zinc-850">
        <label className="font-athletic text-xs font-bold uppercase tracking-wider text-zinc-400 block">
          Authentic Brands
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            onClick={() => onSelectBrand('ALL')}
            className={`px-2.5 py-1 rounded text-center font-mono border transition-all ${
              activeBrand === 'ALL'
                ? 'bg-brand-red border-brand-red text-white font-bold'
                : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white'
            }`}
          >
            All Brands
          </button>
          {BRANDS.map((b) => (
            <button
              key={b}
              onClick={() => onSelectBrand(b)}
              className={`px-2.5 py-1 rounded text-center font-mono border transition-all ${
                activeBrand === b
                  ? 'bg-brand-red border-brand-red text-white font-bold'
                  : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Price Brackets */}
      <div className="space-y-2 pt-2 border-t border-zinc-850">
        <label className="font-athletic text-xs font-bold uppercase tracking-wider text-zinc-400 block">
          Price Range (INR)
        </label>
        <div className="space-y-1">
          {PRICE_BRACKETS.map((bracket, i) => {
            const isBracketActive =
              priceRange.min === bracket.min && priceRange.max === bracket.max;
            return (
              <button
                key={i}
                onClick={() =>
                  isBracketActive
                    ? onSelectPriceRange({ min: 0, max: 50000 })
                    : onSelectPriceRange({ min: bracket.min, max: bracket.max })
                }
                className={`w-full text-left px-3 py-1.5 rounded font-mono text-xs flex items-center justify-between transition-colors ${
                  isBracketActive
                    ? 'bg-zinc-800 text-brand-red font-bold'
                    : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
                }`}
              >
                <span>{bracket.label}</span>
                {isBracketActive && <Check className="w-3.5 h-3.5" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Gender */}
      <div className="space-y-2 pt-2 border-t border-zinc-850">
        <label className="font-athletic text-xs font-bold uppercase tracking-wider text-zinc-400 block">
          Gender
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {GENDERS.map((g) => (
            <button
              key={g.value}
              onClick={() => onSelectGender(g.value)}
              className={`px-2.5 py-1 rounded text-center font-mono border transition-all ${
                activeGender === g.value
                  ? 'bg-zinc-200 text-black border-zinc-200 font-bold'
                  : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {/* 5. In Stock Only */}
      <div className="pt-2 border-t border-zinc-850">
        <label className="flex items-center justify-between cursor-pointer py-1">
          <span className="font-athletic text-xs font-bold uppercase tracking-wider text-zinc-300">
            In Stock Only (Arvi Store)
          </span>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onToggleInStock(e.target.checked)}
            className="w-4 h-4 rounded border-zinc-700 text-brand-red focus:ring-0 bg-zinc-900"
          />
        </label>
      </div>

      {/* 6. Rating Filter */}
      <div className="space-y-2 pt-2 border-t border-zinc-850">
        <label className="font-athletic text-xs font-bold uppercase tracking-wider text-zinc-400 block">
          Customer Rating
        </label>
        <div className="flex gap-2">
          {[
            { label: 'All', value: 0 },
            { label: '4.5★+', value: 4.5 },
            { label: '4.8★+', value: 4.8 },
          ].map((r) => (
            <button
              key={r.value}
              onClick={() => onSelectMinRating(r.value)}
              className={`flex-1 py-1 rounded font-mono text-xs border ${
                minRating === r.value
                  ? 'bg-zinc-800 border-brand-red text-white font-bold'
                  : 'bg-zinc-900/60 border-zinc-800 text-zinc-400'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-6">
          <button onClick={onNavigateHome} className="hover:text-white transition-colors">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-zinc-300">Shop</span>
          {activeCategory !== 'all' && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-brand-red uppercase font-semibold">
                {activeCategoryObj ? activeCategoryObj.name : activeCategory}
              </span>
            </>
          )}
          {activeBrand !== 'ALL' && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-white font-semibold">{activeBrand}</span>
            </>
          )}
        </nav>

        {/* Top Header: Title, Search, Sort & Mobile Filter Toggle */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-zinc-850 gap-4">
          <div>
            <h1 className="font-athletic text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
              {activeCategory !== 'all' && activeCategoryObj
                ? activeCategoryObj.name
                : 'Official Sports Catalog'}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
              Showing <strong className="text-white font-mono">{products.length}</strong> authentic sports items
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap">
            {/* Inline search filter */}
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Filter by keyword or model..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-red"
              />
              <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>

            {/* Sort Dropdown */}
            <select
              value={selectedSort}
              onChange={(e) => onSelectSort(e.target.value)}
              className="bg-zinc-900 border border-zinc-800 text-white text-xs font-medium rounded-lg px-3 py-2 focus:outline-none focus:border-brand-red cursor-pointer shrink-0"
            >
              <option value="featured">Featured Picks</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price_asc">Price: Low to High (₹)</option>
              <option value="price_desc">Price: High to Low (₹)</option>
              <option value="rating">Highest Customer Rating</option>
            </select>

            {/* Mobile Filter Drawer Button */}
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-white px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider shrink-0"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-brand-red" />
              <span>Filters</span>
              {hasActiveFilters && (
                <span className="w-2 h-2 rounded-full bg-brand-red" />
              )}
            </button>
          </div>
        </div>

        {/* Active Filter Badges */}
        {hasActiveFilters && (
          <div className="flex items-center gap-2 flex-wrap py-3 border-b border-zinc-850 text-xs">
            <span className="text-zinc-500 font-mono text-[11px]">Active Filters:</span>
            {activeCategory !== 'all' && (
              <span className="inline-flex items-center gap-1.5 bg-zinc-800 text-white px-2.5 py-1 rounded text-[11px] font-mono">
                <span>Category: {activeCategory}</span>
                <button onClick={() => onSelectCategory('all')}>✕</button>
              </span>
            )}
            {activeBrand !== 'ALL' && (
              <span className="inline-flex items-center gap-1.5 bg-zinc-800 text-white px-2.5 py-1 rounded text-[11px] font-mono">
                <span>Brand: {activeBrand}</span>
                <button onClick={() => onSelectBrand('ALL')}>✕</button>
              </span>
            )}
            {activeGender !== 'ALL' && (
              <span className="inline-flex items-center gap-1.5 bg-zinc-800 text-white px-2.5 py-1 rounded text-[11px] font-mono">
                <span>Gender: {activeGender}</span>
                <button onClick={() => onSelectGender('ALL')}>✕</button>
              </span>
            )}
            {searchQuery && (
              <span className="inline-flex items-center gap-1.5 bg-zinc-800 text-white px-2.5 py-1 rounded text-[11px] font-mono">
                <span>Keyword: "{searchQuery}"</span>
                <button onClick={() => onSearchChange('')}>✕</button>
              </span>
            )}
            {inStockOnly && (
              <span className="inline-flex items-center gap-1.5 bg-zinc-800 text-white px-2.5 py-1 rounded text-[11px] font-mono">
                <span>In Stock Only</span>
                <button onClick={() => onToggleInStock(false)}>✕</button>
              </span>
            )}
            <button
              onClick={onResetFilters}
              className="text-brand-red text-[11px] underline font-mono ml-2"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Main Layout: Sidebar Filters + Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 bg-zinc-950/60 border border-zinc-850 p-5 rounded-xl h-fit sticky top-28">
            <FilterPanel />
          </aside>

          {/* Right Product Grid */}
          <main className="lg:col-span-9">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-zinc-900/40 border border-zinc-800 h-80 rounded-xl animate-pulse p-4" />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="py-20 text-center space-y-4 max-w-md mx-auto">
                <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-zinc-500">
                  <SlidersHorizontal className="w-8 h-8" />
                </div>
                <h3 className="font-athletic text-2xl font-bold uppercase text-white">
                  No Gear Matches Your Criteria
                </h3>
                <p className="text-zinc-400 text-xs leading-relaxed">
                  Try clearing some filters or search for another sport brand like SG, SS, Yonex, Nivia or Puma.
                </p>
                <button
                  onClick={onResetFilters}
                  className="bg-brand-red hover:bg-brand-redHover text-white px-6 py-2.5 rounded text-xs font-athletic font-bold uppercase tracking-wider transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={onQuickView}
                    onProductClick={onProductClick}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Slide-Out Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-sm lg:hidden">
          <div className="fixed inset-0" onClick={() => setMobileFilterOpen(false)} />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-sm bg-zinc-950 border-l border-zinc-800 p-6 flex flex-col justify-between overflow-y-auto z-10">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-6">
                  <span className="font-athletic text-lg font-bold uppercase text-white tracking-wider">
                    Filter Gear
                  </span>
                  <button
                    onClick={() => setMobileFilterOpen(false)}
                    className="p-1.5 text-zinc-400 hover:text-white rounded-full hover:bg-zinc-900"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <FilterPanel />
              </div>

              <div className="pt-6 border-t border-zinc-850 mt-6">
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-full bg-brand-red hover:bg-brand-redHover text-white py-3 rounded text-sm font-athletic font-bold uppercase tracking-wider transition-colors"
                >
                  Apply Filters ({products.length} Items)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShopPage;
