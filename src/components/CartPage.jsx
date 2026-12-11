import React, { useState } from 'react';
import { Trash2, Heart, ArrowRight, ShoppingBag, Tag, CheckCircle2, AlertCircle, Truck, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';

const CartPage = ({ onProceedToCheckout, onNavigateShop, onNavigateHome }) => {
  const {
    cart,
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

  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();
  const [couponInput, setCouponInput] = useState('');

  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCoupon(couponInput);
    }
  };

  const handleSaveForLater = (item) => {
    toggleWishlist({
      id: item.id,
      name: item.name,
      price: item.price,
      primary_image: item.image,
      category: item.category,
      brand: item.brand,
    });
    removeFromCart(item.id, item.size);
    showToast(`Moved to Wishlist: ${item.name}`, 'info');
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
          <span className="text-zinc-300">Shopping Cart</span>
        </nav>

        <h1 className="font-athletic text-3xl sm:text-4xl font-black uppercase text-white tracking-tight mb-8">
          Shopping Cart ({cart.reduce((sum, i) => sum + i.quantity, 0)} Items)
        </h1>

        {cart.length === 0 ? (
          <div className="py-20 text-center space-y-4 max-w-md mx-auto bg-zinc-950 border border-zinc-850 p-8 rounded-2xl">
            <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-zinc-500">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="font-athletic text-2xl font-bold uppercase text-white">
              Your Bag is Empty
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Explore authentic gear from SG, SS, Yonex, Nivia, and Puma to gear up for your next match.
            </p>
            <button
              onClick={() => onNavigateShop('all')}
              className="bg-brand-red hover:bg-brand-redHover text-white px-8 py-3 rounded-lg text-xs font-athletic font-bold uppercase tracking-wider transition-colors inline-block"
            >
              Explore Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Cart Items List (8 Cols) */}
            <div className="lg:col-span-8 space-y-6">
              {/* Free Shipping Progress Alert */}
              <div className="bg-zinc-900/60 border border-zinc-800 p-4 rounded-xl space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="flex items-center gap-2 text-zinc-300">
                    <Truck className="w-4 h-4 text-brand-red" />
                    {subtotal >= FREE_SHIPPING_THRESHOLD ? (
                      <span className="text-emerald-400 font-bold">
                        🎉 Unlocked FREE Express Shipping across India!
                      </span>
                    ) : (
                      <span>
                        Add <strong className="text-white">₹{freeShippingRemaining.toLocaleString('en-IN')}</strong> more for <strong>FREE Delivery</strong>
                      </span>
                    )}
                  </span>
                  <span className="text-zinc-400 font-bold">{Math.round(progressPercent)}%</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-red transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Items Card List */}
              <div className="divide-y divide-zinc-800/80 bg-zinc-950/60 border border-zinc-850 rounded-xl overflow-hidden">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="p-4 sm:p-6 flex gap-4 sm:gap-6 items-center">
                    {/* Item Thumbnail */}
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-zinc-900 border border-zinc-800 p-2 shrink-0 flex items-center justify-center">
                      <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                    </div>

                    {/* Item Info */}
                    <div className="flex-1 space-y-1">
                      <h3 className="font-athletic text-base sm:text-lg font-bold uppercase text-white tracking-wide line-clamp-1">
                        {item.name}
                      </h3>
                      <div className="text-xs font-mono text-zinc-400 flex items-center gap-3">
                        <span>Size: <strong className="text-white">{item.size}</strong></span>
                        {item.color && item.color !== 'Default' && (
                          <span>Color: <strong className="text-white">{item.color}</strong></span>
                        )}
                      </div>

                      {/* Quantity & Actions row */}
                      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center border border-zinc-800 rounded bg-zinc-900 text-xs">
                          <button
                            onClick={() => updateQuantity(item.id, item.size, -1)}
                            className="px-2.5 py-1 text-zinc-400 hover:text-white"
                          >
                            -
                          </button>
                          <span className="px-3 py-1 font-mono font-bold text-white">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.size, 1)}
                            className="px-2.5 py-1 text-zinc-400 hover:text-white"
                          >
                            +
                          </button>
                        </div>

                        <div className="flex items-center gap-4 text-xs font-mono">
                          <button
                            onClick={() => handleSaveForLater(item)}
                            className="text-zinc-400 hover:text-white flex items-center gap-1"
                          >
                            <Heart className="w-3.5 h-3.5" />
                            <span>Save for Later</span>
                          </button>

                          <button
                            onClick={() => removeFromCart(item.id, item.size)}
                            className="text-zinc-500 hover:text-red-400 flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Subtotal for line */}
                    <div className="text-right pl-2 shrink-0">
                      <div className="font-mono text-base sm:text-lg font-bold text-white">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </div>
                      <div className="text-[11px] font-mono text-zinc-500">
                        ₹{item.price.toLocaleString('en-IN')} each
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Order Summary Card (4 Cols) */}
            <div className="lg:col-span-4 bg-zinc-950/80 border border-zinc-850 rounded-xl p-6 space-y-6 sticky top-28">
              <h2 className="font-athletic text-xl font-bold uppercase text-white tracking-wider pb-3 border-b border-zinc-800">
                Order Summary
              </h2>

              {/* Coupon Form */}
              <div className="space-y-2">
                {coupon ? (
                  <div className="p-3 bg-brand-red/10 border border-brand-red/40 rounded-lg flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2 text-white">
                      <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0" />
                      <span>{couponSuccess || `${coupon.code} Applied (${coupon.percent}% OFF)`}</span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-zinc-400 hover:text-white text-xs underline font-bold"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleCouponSubmit} className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Coupon code (e.g. MANGAL20)"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-8 pr-3 py-2 text-xs text-white placeholder-zinc-500 uppercase font-mono focus:outline-none focus:border-brand-red"
                      />
                    </div>
                    <button
                      type="submit"
                      className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-athletic text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-lg"
                    >
                      Apply
                    </button>
                  </form>
                )}

                {couponError && (
                  <div className="flex items-center gap-1.5 text-[11px] text-red-400 font-mono">
                    <AlertCircle className="w-3 h-3" />
                    <span>{couponError}</span>
                  </div>
                )}
              </div>

              {/* Cost Math */}
              <div className="space-y-2 text-xs font-mono pt-2 border-t border-zinc-800">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal</span>
                  <span className="text-white font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-brand-red font-semibold">
                    <span>Discount ({coupon?.code})</span>
                    <span>-₹{discount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between text-zinc-400">
                  <span>Estimated Shipping</span>
                  <span>{shippingFee === 0 ? <strong className="text-emerald-400">FREE</strong> : `₹${shippingFee}`}</span>
                </div>

                <div className="flex justify-between text-lg font-bold text-white pt-4 border-t border-zinc-800">
                  <span className="font-athletic uppercase tracking-wider">Total</span>
                  <span className="font-mono text-white">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={onProceedToCheckout}
                className="w-full bg-brand-red hover:bg-brand-redHover text-white py-3.5 rounded-lg font-athletic text-base font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-brand-red/20 transition-all"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Local Arvi pickup notice */}
              <p className="text-[11px] text-zinc-500 font-mono text-center">
                Local store pickup available in Arvi, Wardha at checkout with ₹0 delivery charge.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
