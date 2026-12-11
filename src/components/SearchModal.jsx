import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, Tag, Sparkles, TrendingUp } from 'lucide-react';
import { PRODUCTS, SPORTS_CATEGORIES } from '../data/sportsData';

const POPULAR_SEARCHES = [
  "English Willow Bat",
  "Yonex Astrox",
  "Puma Nitro",
  "Nivia Football",
  "Batting Pads",
  "Gym Dumbbell",
  "Running Shoes",
  "Mavis 350 Shuttles",
];

const SearchModal = ({ isOpen, onClose, onSelectProduct, onSelectCategory }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();

  const matchingProducts = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.brand?.toLowerCase().includes(trimmed) ||
          p.sport.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed)
      ).slice(0, 6)
    : [];

  const matchingCategories = trimmed
    ? SPORTS_CATEGORIES.filter((c) =>
        c.name.toLowerCase().includes(trimmed) || c.description.toLowerCase().includes(trimmed)
      ).slice(0, 3)
    : [];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4">
      {/* Click outside to dismiss */}
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl overflow-hidden z-10 transition-all">
        {/* Search Header Input */}
        <div className="relative flex items-center border-b border-zinc-800 px-4 py-3.5 bg-zinc-900/60">
          <Search className="w-5 h-5 text-zinc-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search sports gear, brands (SG, SS, Yonex, Puma, Nivia)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent border-none px-3 text-sm sm:text-base text-white placeholder-zinc-500 focus:outline-none focus:ring-0"
          />
          {query ? (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-zinc-400 hover:text-white rounded-full transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="text-xs font-mono uppercase text-zinc-500 hover:text-white px-2 py-1 rounded bg-zinc-800"
            >
              ESC
            </button>
          )}
        </div>

        {/* Content Body */}
        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-6">
          {trimmed === '' ? (
            /* Popular Trending Searches */
            <div>
              <div className="flex items-center gap-2 text-xs uppercase font-mono tracking-wider text-zinc-400 mb-3">
                <TrendingUp className="w-4 h-4 text-brand-red" />
                <span>Trending Searches in Arvi Store</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {POPULAR_SEARCHES.map((item) => (
                  <button
                    key={item}
                    onClick={() => setQuery(item)}
                    className="text-xs bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 px-3 py-1.5 rounded-full transition-colors flex items-center gap-1.5"
                  >
                    <Search className="w-3 h-3 text-zinc-500" />
                    <span>{item}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : matchingProducts.length > 0 || matchingCategories.length > 0 ? (
            <div className="space-y-6">
              {/* Category Matches */}
              {matchingCategories.length > 0 && (
                <div>
                  <div className="text-xs uppercase font-mono tracking-wider text-zinc-500 mb-2">
                    Matching Categories
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {matchingCategories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          onSelectCategory(cat.slug);
                          onClose();
                        }}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-900/80 border border-zinc-800 hover:border-brand-red text-left group transition-all"
                      >
                        <span className="text-xs font-semibold text-white group-hover:text-brand-red">
                          {cat.name}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Product Matches */}
              {matchingProducts.length > 0 && (
                <div>
                  <div className="text-xs uppercase font-mono tracking-wider text-zinc-500 mb-2">
                    Products ({matchingProducts.length})
                  </div>
                  <div className="space-y-2">
                    {matchingProducts.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => {
                          onSelectProduct(p);
                          onClose();
                        }}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-900/50 hover:bg-zinc-800/80 border border-zinc-800/60 cursor-pointer transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded bg-zinc-950 p-1 shrink-0 border border-zinc-800 flex items-center justify-center">
                            <img src={p.primary_image} alt={p.name} className="w-full h-full object-contain" />
                          </div>
                          <div>
                            <span className="text-[10px] font-mono uppercase text-brand-red font-bold">
                              {p.brand}
                            </span>
                            <h4 className="text-xs font-medium text-white group-hover:text-brand-red transition-colors line-clamp-1">
                              {p.name}
                            </h4>
                            <span className="text-[11px] text-zinc-400 font-mono">
                              {p.sport} • {p.available_sizes?.slice(0, 2).join(', ')}
                            </span>
                          </div>
                        </div>

                        <div className="text-right pl-3 shrink-0">
                          <div className="text-xs font-bold font-mono text-white">
                            ₹{p.price.toLocaleString('en-IN')}
                          </div>
                          {p.original_price && (
                            <div className="text-[10px] line-through font-mono text-zinc-500">
                              ₹{p.original_price.toLocaleString('en-IN')}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* No Results Found */
            <div className="py-10 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center mx-auto text-zinc-500">
                <Search className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-semibold text-white">
                No matching gear found for "{query}"
              </h4>
              <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                Try searching for brands like <strong className="text-white">SG, SS, Yonex, Nivia</strong> or categories like <strong className="text-white">Cricket, Football, Shoes</strong>.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-2">
                {POPULAR_SEARCHES.slice(0, 4).map((s) => (
                  <button
                    key={s}
                    onClick={() => setQuery(s)}
                    className="text-xs bg-zinc-900 text-zinc-300 px-3 py-1 rounded-full border border-zinc-800 hover:border-zinc-600"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
