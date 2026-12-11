import React, { useState } from 'react';
import { X, Star, ShoppingBag, Heart, Truck, RotateCcw, Ruler, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';

const ProductModal = ({ product, isOpen, onClose, onProductClick }) => {
  if (!isOpen || !product) return null;

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const [activeImage, setActiveImage] = useState(product.primary_image);
  const [selectedSize, setSelectedSize] = useState(
    product.available_sizes?.[0] || 'Standard'
  );
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0] || 'Default'
  );
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const isFavorited = isInWishlist(product.id);

  const images = [
    product.primary_image,
    product.secondary_image,
    ...(product.additional_images || []),
  ].filter(Boolean);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    showToast(`Added to Bag: ${product.name}`, 'success');
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const handleWishlistToggle = () => {
    toggleWishlist(product);
    showToast(
      isFavorited ? 'Removed from Wishlist' : `Saved to Wishlist: ${product.name}`,
      isFavorited ? 'info' : 'success'
    );
  };

  const discountPercent =
    product.original_price && product.original_price > product.price
      ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
      : null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      {/* Click outside to close */}
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative bg-zinc-950 border border-zinc-800 w-full max-w-4xl max-h-[90vh] overflow-y-auto z-10 rounded-2xl shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-zinc-400 hover:text-white bg-zinc-900/80 rounded-full hover:bg-zinc-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8">
          {/* Left: Product Images */}
          <div className="space-y-3">
            <div className="aspect-square bg-zinc-900/60 rounded-xl border border-zinc-850 p-6 flex items-center justify-center relative overflow-hidden">
              {product.badge && (
                <span className="absolute top-3 left-3 bg-brand-red text-white text-[10px] font-athletic font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                  {product.badge}
                </span>
              )}
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Thumbnail switcher */}
            {images.length > 1 && (
              <div className="flex gap-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`w-14 h-14 bg-zinc-900 rounded-lg border p-1 transition-all ${
                      activeImage === img ? 'border-brand-red' : 'border-zinc-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Details */}
          <div className="space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono uppercase text-zinc-400">
                <span className="text-brand-red font-bold">{product.brand || 'Official AMS'}</span>
                <span className="flex items-center gap-1 text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="font-bold text-white">{parseFloat(product.rating || 4.8).toFixed(1)}</span>
                  <span className="text-zinc-500">({product.reviews_count || 12})</span>
                </span>
              </div>

              <h2 className="font-athletic text-2xl sm:text-3xl font-black uppercase text-white tracking-tight leading-tight">
                {product.name}
              </h2>

              {/* Price */}
              <div className="flex items-baseline gap-3 pt-1">
                <span className="font-mono text-2xl font-bold text-white">
                  ₹{parseFloat(product.price).toLocaleString('en-IN')}
                </span>
                {product.original_price && (
                  <span className="font-mono text-sm text-zinc-500 line-through">
                    ₹{parseFloat(product.original_price).toLocaleString('en-IN')}
                  </span>
                )}
                {discountPercent && (
                  <span className="bg-brand-red text-white font-mono text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                    SAVE {discountPercent}%
                  </span>
                )}
              </div>

              <p className="text-xs text-zinc-300 line-clamp-3 leading-relaxed">
                {product.description}
              </p>

              {/* Size Selector */}
              {product.available_sizes && product.available_sizes.length > 0 && (
                <div className="pt-2">
                  <div className="flex justify-between items-center text-xs font-mono mb-1.5">
                    <span className="text-zinc-400 font-semibold uppercase">Select Size:</span>
                    <button
                      onClick={() => setShowSizeGuide(!showSizeGuide)}
                      className="text-brand-red hover:underline flex items-center gap-1 font-semibold"
                    >
                      <Ruler className="w-3.5 h-3.5" />
                      <span>{showSizeGuide ? 'Hide Guide' : 'Size Chart'}</span>
                    </button>
                  </div>

                  {showSizeGuide && (
                    <div className="mb-2 p-2.5 bg-zinc-900 border border-zinc-800 rounded text-[11px] font-mono text-zinc-300">
                      Standard Indian Footwear / UK Sizes: UK 7 = 26cm, UK 8 = 27cm, UK 9 = 28cm, UK 10 = 29cm.
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {product.available_sizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`px-3 py-1 font-mono text-xs uppercase rounded border transition-all ${
                          selectedSize === sz
                            ? 'border-brand-red bg-brand-red text-white font-bold'
                            : 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="flex items-center gap-3 pt-1">
                <span className="text-xs uppercase font-mono text-zinc-400">Qty:</span>
                <div className="flex items-center border border-zinc-800 rounded bg-zinc-900 text-xs">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-2.5 py-1 text-zinc-300 hover:text-white"
                  >
                    -
                  </button>
                  <span className="px-3 py-1 font-mono font-bold text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-2.5 py-1 text-zinc-300 hover:text-white"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-4 border-t border-zinc-850">
              <div className="flex gap-2">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-brand-red hover:bg-brand-redHover text-white py-3 rounded-lg font-athletic text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md shadow-brand-red/20 transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isAdded ? 'Added to Bag!' : 'Add to Bag'}</span>
                </button>

                <button
                  onClick={handleWishlistToggle}
                  className={`p-3 rounded-lg border transition-colors ${
                    isFavorited
                      ? 'border-brand-red bg-brand-red/20 text-brand-red'
                      : 'border-zinc-800 hover:border-zinc-700 text-zinc-300'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current text-brand-red' : ''}`} />
                </button>
              </div>

              {onProductClick && (
                <button
                  onClick={() => {
                    onClose();
                    onProductClick(product);
                  }}
                  className="w-full text-center text-xs font-mono text-zinc-400 hover:text-white py-1 flex items-center justify-center gap-1"
                >
                  <span>View Full Details & Customer Reviews</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
