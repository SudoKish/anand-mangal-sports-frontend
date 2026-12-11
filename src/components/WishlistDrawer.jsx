import React from 'react';
import { X, Heart, Trash2, ShoppingBag } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const WishlistDrawer = () => {
  const { wishlist, isWishlistOpen, setIsWishlistOpen, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm">
      <div className="fixed inset-0" onClick={() => setIsWishlistOpen(false)} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-brand-dark border-l border-brand-border flex flex-col shadow-2xl relative z-10">
          {/* Header */}
          <div className="p-6 border-b border-brand-border flex items-center justify-between bg-brand-black">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-brand-red fill-current" />
              <h2 className="font-athletic text-xl font-bold uppercase tracking-wider text-white">
                Saved Wishlist ({wishlist.length})
              </h2>
            </div>
            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-1.5 text-zinc-400 hover:text-white rounded-full hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlist.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <Heart className="w-12 h-12 text-zinc-600 mx-auto" />
                <p className="font-athletic text-lg font-bold uppercase text-zinc-300">Your wishlist is empty</p>
                <p className="text-xs text-zinc-500">Save items you love and buy them whenever you're ready.</p>
              </div>
            ) : (
              wishlist.map((product) => (
                <div
                  key={product.id}
                  className="flex gap-4 p-3 bg-brand-card border border-brand-border/80 rounded-none relative"
                >
                  <div className="w-20 h-20 bg-zinc-950 p-2 shrink-0 border border-zinc-800 flex items-center justify-center">
                    <img src={product.primary_image} alt={product.name} className="w-full h-full object-contain" />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-athletic text-sm font-bold uppercase text-white line-clamp-1">
                        {product.name}
                      </h4>
                      <div className="font-mono text-sm font-bold text-brand-neon mt-1">
                        ₹{parseFloat(product.price).toLocaleString('en-IN')}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => {
                          addToCart(product);
                          toggleWishlist(product);
                        }}
                        className="bg-brand-red hover:bg-brand-redHover text-white text-xs font-athletic font-bold uppercase px-3 py-1.5 flex items-center gap-1.5 shadow"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Move to Bag</span>
                      </button>

                      <button
                        onClick={() => toggleWishlist(product)}
                        className="text-zinc-500 hover:text-brand-red p-1.5"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WishlistDrawer;
