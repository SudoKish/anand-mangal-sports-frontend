import React, { useState } from 'react';
import { X, Trash2, ArrowRight, ShoppingBag, Tag, CheckCircle2, AlertCircle, Truck, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';

const CartDrawer = ({ onProceedToCheckout, onNavigateCart }) => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    discount,
    shippingFee,
    total,
    FREE_SHIPPING_THRESHOLD,
    coupon,
    couponError,
    couponSuccess,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const { toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const [couponInput, setCouponInput] = useState('');

  if (!isCartOpen) return null;

  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCoupon(couponInput);
    }
  };

  const handleMoveToWishlist = (item) => {
    toggleWishlist({
      id: item.id,
      name: item.name,
      price: item.price,
      primary_image: item.image,
      category: item.category,
      brand: item.brand,
    });
    removeFromCart(item.id, item.size);
    showToast(`Saved to Wishlist: ${item.name}`, 'info');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/75 backdrop-blur-sm">
      <div className="fixed inset-0" onClick={() => setIsCartOpen(false)} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-zinc-950 border-l border-zinc-800 flex flex-col shadow-2xl relative z-10">
          {/* Drawer Header */}
          <div className="p-5 border-b border-zinc-850 flex items-center justify-between bg-zinc-950">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-brand-red" />
              <h2 className="font-athletic text-lg font-bold uppercase tracking-wider text-white">
                Your Bag ({cart.reduce((sum, i) => sum + i.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1 text-zinc-400 hover:text-white rounded-full hover:bg-zinc-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Alert */}
          <div className="bg-zinc-900/60 px-5 py-3 border-b border-zinc-850">
            <div className="flex items-center justify-between text-xs font-mono mb-1.5">
              <span className="flex items-center gap-1.5 text-zinc-300">
                <Truck className="w-3.5 h-3.5 text-brand-red" />
                {subtotal >= FREE_SHIPPING_THRESHOLD ? (
                  <span className="text-emerald-400 font-bold">🎉 FREE Express Shipping Unlocked!</span>
                ) : (
                  <span>
                    Add <strong className="text-white">₹{freeShippingRemaining.toLocaleString('en-IN')}</strong> for FREE Shipping
                  </span>
                )}
              </span>
              <span className="text-zinc-500 font-bold">{Math.round(progressPercent)}%</span>
            </div>
            <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-red transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-3">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <ShoppingBag className="w-12 h-12 text-zinc-700 mx-auto" />
                <p className="font-athletic text-base font-bold uppercase text-zinc-300">Your bag is empty</p>
                <p className="text-xs text-zinc-500">Add tournament-grade equipment to get started.</p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-2 bg-brand-red hover:bg-brand-redHover text-white text-xs font-athletic font-bold uppercase px-6 py-2.5 rounded transition-colors"
                >
                  Explore Products
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="flex gap-3 p-3 bg-zinc-900/40 border border-zinc-800/80 rounded-lg relative group"
                >
                  <div className="w-16 h-16 bg-zinc-950 rounded p-1.5 shrink-0 border border-zinc-800 flex items-center justify-center">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div className="pr-6">
                      <h4 className="font-athletic text-sm font-bold uppercase text-white line-clamp-1">
                        {item.name}
                      </h4>
                      <div className="text-[11px] font-mono text-zinc-400">
                        Size: <span className="text-white font-semibold">{item.size}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-zinc-800 rounded bg-zinc-900 text-xs">
                        <button
                          onClick={() => updateQuantity(item.id, item.size, -1)}
                          className="px-2 py-0.5 text-zinc-400 hover:text-white"
                        >
                          -
                        </button>
                        <span className="px-2 font-mono font-bold text-white">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.size, 1)}
                          className="px-2 py-0.5 text-zinc-400 hover:text-white"
                        >
                          +
                        </button>
                      </div>

                      <div className="font-mono text-xs font-bold text-white">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>

                  {/* Actions: Save for later & Delete */}
                  <div className="absolute top-2 right-2 flex items-center gap-1.5">
                    <button
                      onClick={() => handleMoveToWishlist(item)}
                      className="text-zinc-500 hover:text-white p-1"
                      title="Move to Wishlist"
                    >
                      <Heart className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id, item.size)}
                      className="text-zinc-500 hover:text-red-400 p-1"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer */}
          {cart.length > 0 && (
            <div className="p-5 bg-zinc-950 border-t border-zinc-850 space-y-3">
              {/* Coupon Form */}
              <div className="space-y-1">
                {coupon ? (
                  <div className="flex items-center justify-between p-2 bg-brand-red/10 border border-brand-red/30 rounded text-xs font-mono">
                    <div className="flex items-center gap-1.5 text-white">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-red" />
                      <span>{coupon.code} (-{coupon.percent}%)</span>
                    </div>
                    <button onClick={removeCoupon} className="text-zinc-400 hover:text-white text-xs underline">
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleCouponSubmit} className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3 h-3 text-zinc-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Coupon code (MANGAL20)"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded pl-7 pr-2 py-1.5 text-xs text-white placeholder-zinc-500 uppercase font-mono focus:outline-none focus:border-brand-red"
                      />
                    </div>
                    <button
                      type="submit"
                      className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-athletic text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded"
                    >
                      Apply
                    </button>
                  </form>
                )}

                {couponError && (
                  <div className="flex items-center gap-1 text-[10px] text-red-400 font-mono">
                    <AlertCircle className="w-3 h-3" />
                    <span>{couponError}</span>
                  </div>
                )}
              </div>

              {/* Subtotal & Total Breakdown */}
              <div className="space-y-1 text-xs font-mono pt-2 border-t border-zinc-850">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal</span>
                  <span className="text-white">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-brand-red">
                    <span>Discount</span>
                    <span>-₹{discount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-400">
                  <span>Shipping</span>
                  <span>{shippingFee === 0 ? <strong className="text-emerald-400">FREE</strong> : `₹${shippingFee}`}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-zinc-800">
                  <span className="font-athletic uppercase tracking-wider">Total</span>
                  <span className="font-mono text-white">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Checkout and View Cart Buttons */}
              <div className="space-y-2 pt-1">
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    onProceedToCheckout();
                  }}
                  className="w-full bg-brand-red hover:bg-brand-redHover text-white py-3 rounded-lg font-athletic text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-brand-red/20 transition-all"
                >
                  <span>Checkout Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {onNavigateCart && (
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      onNavigateCart();
                    }}
                    className="w-full bg-zinc-900 hover:bg-zinc-850 text-zinc-300 hover:text-white border border-zinc-800 py-2 rounded-lg text-xs font-athletic font-semibold uppercase tracking-wider transition-colors"
                  >
                    View Full Cart Page
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
