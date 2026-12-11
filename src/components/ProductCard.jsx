import React, { useState } from 'react';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';

const ProductCard = ({ product, onQuickView, onProductClick }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();
  const [isHovered, setIsHovered] = useState(false);

  const isFavorited = isInWishlist(product.id);

  const discountPercent =
    product.original_price && product.original_price > product.price
      ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
      : null;

  const handleAddToCartClick = (e) => {
    e.stopPropagation();
    const defaultSize = product.available_sizes?.[0] || 'Standard';
    addToCart(product, defaultSize, null, 1);
    showToast(`Added to Bag: ${product.name}`, 'success');
  };

  const handleWishlistClick = (e) => {
    e.stopPropagation();
    toggleWishlist(product);
    showToast(
      isFavorited ? `Removed from Wishlist: ${product.name}` : `Added to Wishlist: ${product.name}`,
      isFavorited ? 'info' : 'success'
    );
  };

  const handleCardClick = () => {
    if (onProductClick) {
      onProductClick(product);
    } else if (onQuickView) {
      onQuickView(product);
    }
  };

  return (
    <div
      className="group relative bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 rounded-xl transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      {/* Top Image Container */}
      <div className="relative aspect-square w-full bg-zinc-950/80 overflow-hidden flex items-center justify-center p-6">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1 items-start">
          {product.badge && (
            <span className="bg-brand-red text-white text-[10px] font-athletic font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow-sm">
              {product.badge}
            </span>
          )}
          {discountPercent && (
            <span className="bg-zinc-800 text-white text-[10px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border border-zinc-700">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-all ${
            isFavorited
              ? 'bg-brand-red text-white shadow-md shadow-brand-red/30'
              : 'bg-zinc-900/70 text-zinc-300 hover:text-white hover:bg-zinc-800'
          }`}
          title={isFavorited ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
        </button>

        {/* Image with smooth hover zoom & alternate view */}
        <img
          src={isHovered && product.secondary_image ? product.secondary_image : product.primary_image}
          alt={product.name}
          className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-300 ease-out"
          loading="lazy"
        />

        {/* Quick Actions Hover Drawer */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-200 flex items-center justify-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView?.(product);
            }}
            className="flex-1 bg-zinc-900/90 hover:bg-zinc-800 text-white border border-zinc-700 text-xs font-medium py-2 rounded flex items-center justify-center gap-1.5 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>

          <button
            onClick={handleAddToCartClick}
            className="flex-1 bg-brand-red hover:bg-brand-redHover text-white text-xs font-medium py-2 rounded flex items-center justify-center gap-1.5 transition-colors shadow-sm"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add to Bag</span>
          </button>
        </div>
      </div>

      {/* Content Meta Container */}
      <div className="p-4 flex flex-col flex-grow justify-between space-y-2.5">
        <div>
          {/* Brand & Sport */}
          <div className="flex items-center justify-between text-[11px] font-mono uppercase text-zinc-400">
            <span className="font-bold text-white tracking-wider">{product.brand || 'AMS'}</span>
            <span className="text-zinc-500">{product.sport}</span>
          </div>

          {/* Product Name */}
          <h3 className="font-athletic text-base font-bold text-white uppercase tracking-tight line-clamp-1 mt-1 group-hover:text-brand-red transition-colors">
            {product.name}
          </h3>

          {/* Rating and Reviews count */}
          <div className="flex items-center gap-1.5 text-xs text-amber-400 mt-1">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="font-semibold text-white">{parseFloat(product.rating || 4.5).toFixed(1)}</span>
            <span className="text-zinc-500 font-mono text-[11px]">({product.reviews_count || 12})</span>
          </div>
        </div>

        {/* Pricing & Add Button */}
        <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-base font-bold text-white">
              ₹{parseFloat(product.price).toLocaleString('en-IN')}
            </span>
            {product.original_price && (
              <span className="font-mono text-xs text-zinc-500 line-through">
                ₹{parseFloat(product.original_price).toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCartClick}
            className="p-2 rounded bg-zinc-900 hover:bg-brand-red text-zinc-300 hover:text-white transition-colors"
            title="Add to Bag"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
