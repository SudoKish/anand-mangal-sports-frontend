import React from 'react';
import { Heart, ShoppingBag, Trash2, Star, ChevronRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const WishlistPage = ({ onNavigateShop, onNavigateHome, onProductClick }) => {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleMoveToCart = (product) => {
    addToCart(product);
    toggleWishlist(product);
    showToast(`Moved to Cart: ${product.name}`, 'success');
  };

  const handleRemove = (product) => {
    toggleWishlist(product);
    showToast(`Removed from Wishlist: ${product.name}`, 'info');
  };

  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-6">
          <button onClick={onNavigateHome} className="hover:text-white">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-zinc-300">Wishlist</span>
        </nav>

        <h1 className="font-athletic text-3xl sm:text-4xl font-black uppercase text-white tracking-tight mb-8">
          My Saved Wishlist ({wishlist.length})
        </h1>

        {wishlist.length === 0 ? (
          <div className="py-20 text-center space-y-4 max-w-md mx-auto bg-zinc-950 border border-zinc-850 p-8 rounded-2xl">
            <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-zinc-500">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="font-athletic text-2xl font-bold uppercase text-white">
              Your Wishlist is Empty
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Explore professional gear from SG, SS, Yonex, Nivia, and Puma and save items for upcoming tournament matches.
            </p>
            <button
              onClick={() => onNavigateShop('all')}
              className="bg-brand-red hover:bg-brand-redHover text-white px-8 py-3 rounded-lg text-xs font-athletic font-bold uppercase tracking-wider transition-colors inline-block"
            >
              Explore Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlist.map((product) => (
              <div
                key={product.id}
                className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between space-y-4 group hover:border-zinc-700 transition-all"
              >
                <div
                  className="relative aspect-square w-full rounded-lg bg-zinc-950 p-4 flex items-center justify-center cursor-pointer"
                  onClick={() => onProductClick?.(product)}
                >
                  <img
                    src={product.primary_image}
                    alt={product.name}
                    className="w-full h-full object-contain transform group-hover:scale-105 transition-transform"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemove(product);
                    }}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-zinc-900/80 text-zinc-400 hover:text-red-400"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase text-brand-red font-bold">
                    {product.brand || 'Official'}
                  </span>
                  <h3
                    onClick={() => onProductClick?.(product)}
                    className="font-athletic text-base font-bold uppercase text-white tracking-wide line-clamp-1 cursor-pointer hover:text-brand-red transition-colors"
                  >
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="font-semibold text-white">{parseFloat(product.rating || 4.8).toFixed(1)}</span>
                    <span className="text-zinc-500 text-[11px] font-mono">• In Stock</span>
                  </div>
                  <div className="font-mono text-base font-bold text-white pt-1">
                    ₹{parseFloat(product.price).toLocaleString('en-IN')}
                  </div>
                </div>

                <button
                  onClick={() => handleMoveToCart(product)}
                  className="w-full bg-brand-red hover:bg-brand-redHover text-white py-2.5 rounded-lg text-xs font-athletic font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Move to Cart</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
