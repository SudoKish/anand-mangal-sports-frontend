import React, { useState } from 'react';
import {
  Star,
  ShoppingBag,
  Heart,
  Truck,
  RotateCcw,
  ShieldCheck,
  Ruler,
  ChevronRight,
  ArrowRight,
  MapPin,
  CheckCircle2,
  Share2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import ProductCard from './ProductCard';

const ProductDetailsPage = ({
  product,
  allProducts,
  onNavigateHome,
  onNavigateShop,
  onSelectProduct,
  onProceedToCheckout,
}) => {
  if (!product) return null;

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
  const [activeTab, setActiveTab] = useState('features'); // features, specs, delivery, reviews
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [zoomStyle, setZoomStyle] = useState({ display: 'none' });

  const isFavorited = isInWishlist(product.id);

  const images = [
    product.primary_image,
    product.secondary_image,
    ...(product.additional_images || []),
  ].filter(Boolean);

  const discountPercent =
    product.original_price && product.original_price > product.price
      ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
      : null;

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    showToast(`Added to Bag (${quantity}x): ${product.name}`, 'success');
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    onProceedToCheckout();
  };

  const handleWishlistToggle = () => {
    toggleWishlist(product);
    showToast(
      isFavorited ? `Removed from Wishlist` : `Saved to Wishlist: ${product.name}`,
      isFavorited ? 'info' : 'success'
    );
  };

  // Image zoom on hover
  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      display: 'block',
      backgroundPosition: `${x}% ${y}%`,
      backgroundImage: `url(${activeImage})`,
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none' });
  };

  // Related products
  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="py-8 sm:py-12 text-zinc-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-8">
          <button onClick={onNavigateHome} className="hover:text-white">
            Home
          </button>
          <ChevronRight className="w-3 h-3" />
          <button onClick={() => onNavigateShop(product.category)} className="hover:text-white capitalize">
            {product.category}
          </button>
          <ChevronRight className="w-3 h-3" />
          <span className="text-zinc-300 line-clamp-1">{product.name}</span>
        </nav>

        {/* Top Section: Media Gallery + Buying Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-zinc-850">
          {/* Left: Product Images Gallery (Col 7) */}
          <div className="lg:col-span-7 space-y-4">
            <div
              className="relative aspect-square w-full rounded-2xl bg-zinc-950 border border-zinc-800 p-8 flex items-center justify-center overflow-hidden cursor-crosshair group"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              {/* Badges */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
                {product.badge && (
                  <span className="bg-brand-red text-white text-xs font-athletic font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                    {product.badge}
                  </span>
                )}
                {discountPercent && (
                  <span className="bg-zinc-800 text-white text-xs font-mono font-bold uppercase px-2 py-0.5 rounded border border-zinc-700">
                    SAVE {discountPercent}%
                  </span>
                )}
              </div>

              {/* Main Image */}
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-contain"
              />

              {/* Zoom Lens Overlay */}
              <div
                className="absolute inset-0 bg-no-repeat bg-cover pointer-events-none transition-opacity duration-150"
                style={{
                  ...zoomStyle,
                  backgroundSize: '200%',
                }}
              />
            </div>

            {/* Thumbnail Selectors */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`w-20 h-20 rounded-lg bg-zinc-950 border p-2 shrink-0 transition-all ${
                      activeImage === img
                        ? 'border-brand-red ring-1 ring-brand-red'
                        : 'border-zinc-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Buy Controls Column (Col 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Brand & Stock Pill */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-red bg-zinc-900 px-2.5 py-1 rounded border border-brand-red/30">
                  {product.brand || 'Official AMS'}
                </span>

                <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>In Stock at Arvi Store</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="font-athletic text-3xl sm:text-4xl font-black uppercase text-white tracking-tight leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 text-xs">
                <div className="flex items-center gap-1 text-amber-400">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-bold text-white text-sm">{parseFloat(product.rating).toFixed(1)}</span>
                </div>
                <span className="text-zinc-500 font-mono">({product.reviews_count} Verified Customer Reviews)</span>
              </div>

              {/* Price Display */}
              <div className="py-2 flex items-baseline gap-3 border-y border-zinc-850">
                <span className="font-mono text-3xl font-extrabold text-white">
                  ₹{parseFloat(product.price).toLocaleString('en-IN')}
                </span>
                {product.original_price && (
                  <span className="font-mono text-lg text-zinc-500 line-through">
                    ₹{parseFloat(product.original_price).toLocaleString('en-IN')}
                  </span>
                )}
                <span className="text-xs text-zinc-400 font-mono">
                  (Inclusive of all taxes)
                </span>
              </div>

              {/* Short Intro */}
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {product.description}
              </p>

              {/* Size Selector */}
              {product.available_sizes && product.available_sizes.length > 0 && (
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-zinc-300 uppercase font-semibold">Select Size:</span>
                    <button
                      onClick={() => setShowSizeGuide(true)}
                      className="text-brand-red hover:underline flex items-center gap-1 font-semibold"
                    >
                      <Ruler className="w-3.5 h-3.5" />
                      <span>Size Guide (UK / IND)</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {product.available_sizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`px-3.5 py-2 font-mono text-xs uppercase rounded-md border transition-all ${
                          selectedSize === sz
                            ? 'bg-brand-red border-brand-red text-white font-bold shadow-md shadow-brand-red/20'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-600'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Variants */}
              {product.colors && product.colors.length > 0 && (
                <div className="space-y-2 pt-2">
                  <div className="text-xs font-mono uppercase text-zinc-300 font-semibold">
                    Colorways:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((c) => (
                      <button
                        key={c}
                        onClick={() => setSelectedColor(c)}
                        className={`text-xs px-3 py-1.5 rounded-md border transition-colors ${
                          selectedColor === c
                            ? 'bg-zinc-800 border-white text-white font-medium'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Stepper */}
              <div className="flex items-center gap-4 pt-2">
                <span className="text-xs uppercase font-mono text-zinc-400 font-semibold">Quantity:</span>
                <div className="flex items-center border border-zinc-800 rounded-md bg-zinc-900 text-xs">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1.5 text-zinc-400 hover:text-white"
                  >
                    -
                  </button>
                  <span className="px-4 py-1.5 font-mono font-bold text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1.5 text-zinc-400 hover:text-white"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons: Add to Cart & Buy Now & Wishlist */}
            <div className="space-y-3 pt-6 border-t border-zinc-850">
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700 py-3.5 rounded-md font-athletic text-base font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <ShoppingBag className="w-5 h-5 text-brand-red" />
                  <span>Add to Bag</span>
                </button>

                <button
                  onClick={handleWishlistToggle}
                  className={`p-3.5 rounded-md border transition-colors ${
                    isFavorited
                      ? 'bg-brand-red/20 border-brand-red text-brand-red'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                  title={isFavorited ? 'Remove from Wishlist' : 'Add to Wishlist'}
                >
                  <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current text-brand-red' : ''}`} />
                </button>
              </div>

              <button
                onClick={handleBuyNow}
                className="w-full bg-brand-red hover:bg-brand-redHover text-white py-3.5 rounded-md font-athletic text-base font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-brand-red/20 transition-all"
              >
                <span>Instant Buy Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Local Arvi Store & Pan-India Delivery Note */}
              <div className="p-3 bg-zinc-900/60 rounded-lg border border-zinc-850 space-y-1.5 text-xs text-zinc-400 font-mono">
                <div className="flex items-center gap-2 text-white">
                  <MapPin className="w-3.5 h-3.5 text-brand-red shrink-0" />
                  <span>Available for immediate pickup at Arvi store</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                  <span>Express Courier: 24–48h Vidarbha • 2–4 days Pan-India</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Tabs for Features, Specs, Delivery & Reviews */}
        <div className="py-12 border-b border-zinc-850">
          <div className="flex border-b border-zinc-800 gap-4 sm:gap-8 overflow-x-auto scrollbar-none mb-6">
            {[
              { id: 'features', label: 'Features & Description' },
              { id: 'specs', label: 'Technical Specifications' },
              { id: 'delivery', label: 'Delivery & Local Pickup' },
              { id: 'reviews', label: `Customer Reviews (${product.reviews_count || 12})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3 font-athletic text-sm font-bold uppercase tracking-wider transition-colors shrink-0 ${
                  activeTab === tab.id
                    ? 'text-white border-b-2 border-brand-red'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab 1: Features */}
          {activeTab === 'features' && (
            <div className="space-y-4 max-w-3xl text-sm leading-relaxed">
              <p className="text-zinc-300">{product.description}</p>
              {product.features && (
                <div className="space-y-2 pt-2">
                  <h4 className="font-athletic text-base font-bold uppercase text-white tracking-wide">
                    Performance Highlights
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300 list-disc list-inside">
                    {product.features.map((feat, i) => (
                      <li key={i}>{feat}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Specs */}
          {activeTab === 'specs' && (
            <div className="max-w-2xl bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden">
              <table className="w-full text-xs font-mono">
                <tbody>
                  {product.tech_specs &&
                    Object.entries(product.tech_specs).map(([k, v], idx) => (
                      <tr key={idx} className={idx % 2 === 0 ? 'bg-zinc-900/40' : 'bg-transparent'}>
                        <td className="p-3 text-zinc-400 font-bold border-b border-zinc-800/80 w-1/3">
                          {k}
                        </td>
                        <td className="p-3 text-white border-b border-zinc-800/80">
                          {v}
                        </td>
                      </tr>
                    ))}
                  <tr>
                    <td className="p-3 text-zinc-400 font-bold w-1/3">Authenticity</td>
                    <td className="p-3 text-brand-red font-bold">100% Genuine with Manufacturer Warranty</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* Tab 3: Delivery */}
          {activeTab === 'delivery' && (
            <div className="max-w-3xl space-y-4 text-xs sm:text-sm">
              <div className="p-4 bg-zinc-900/60 rounded-lg border border-zinc-800 space-y-2">
                <h4 className="font-bold text-white flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-red" />
                  <span>Store Pickup in Arvi, Wardha:</span>
                </h4>
                <p className="text-zinc-400 leading-relaxed text-xs">
                  Collect free of charge directly from our physical store at Main Market Road, Arvi, District Wardha. Open Monday to Saturday 9:30 AM to 9:00 PM.
                </p>
              </div>

              <div className="p-4 bg-zinc-900/60 rounded-lg border border-zinc-800 space-y-2">
                <h4 className="font-bold text-white flex items-center gap-2">
                  <Truck className="w-4 h-4 text-brand-red" />
                  <span>Doorstep Courier Shipping:</span>
                </h4>
                <p className="text-zinc-400 leading-relaxed text-xs">
                  • Vidarbha Region (Wardha, Nagpur, Amravati, Yavatmal, Chandrapur): 24 to 48 hours.<br />
                  • Rest of Maharashtra & Pan-India: 2 to 4 business days.<br />
                  • Orders over ₹1,999 qualify for <strong>FREE Express Shipping</strong>.
                </p>
              </div>

              <div className="p-4 bg-zinc-900/60 rounded-lg border border-zinc-800 space-y-2">
                <h4 className="font-bold text-white flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-brand-red" />
                  <span>14-Day Replacement & Exchange Policy:</span>
                </h4>
                <p className="text-zinc-400 leading-relaxed text-xs">
                  We provide free size exchanges if your footwear or apparel does not fit comfortably. Simply contact us with your order number.
                </p>
              </div>
            </div>
          )}

          {/* Tab 4: Reviews */}
          {activeTab === 'reviews' && (
            <div className="max-w-3xl space-y-4 text-xs sm:text-sm">
              <div className="flex items-center gap-4 p-4 bg-zinc-900/60 rounded-lg border border-zinc-800">
                <div className="text-center pr-4 border-r border-zinc-800">
                  <div className="font-athletic text-4xl font-black text-white">
                    {parseFloat(product.rating).toFixed(1)}
                  </div>
                  <div className="flex text-amber-400 justify-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] text-zinc-500 font-mono">Out of 5 Stars</span>
                </div>
                <div>
                  <h4 className="font-bold text-white">Verified Athlete Rating</h4>
                  <p className="text-zinc-400 text-xs">
                    100% of reviewers recommend this equipment for competitive league and tournament matches.
                  </p>
                </div>
              </div>

              {/* Sample Reviews */}
              <div className="space-y-3 pt-2">
                <div className="p-3 bg-zinc-950 border border-zinc-850 rounded-lg space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white text-xs">Vikas D. (Wardha District Cricket League)</span>
                    <span className="text-[10px] font-mono text-zinc-500">Verified Buyer • 2 days ago</span>
                  </div>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                  <p className="text-zinc-300 text-xs">
                    "Authentic product picked up directly from the Arvi store. The balance and pickup is extraordinary. Truly Grade 1 willow."
                  </p>
                </div>

                <div className="p-3 bg-zinc-950 border border-zinc-850 rounded-lg space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white text-xs">Pranay K. (Nagpur)</span>
                    <span className="text-[10px] font-mono text-zinc-500">Verified Buyer • 1 week ago</span>
                  </div>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                  <p className="text-zinc-300 text-xs">
                    "Fast shipping to Nagpur in just 24 hours. The packaging was rock solid and the gear performs like a dream."
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Related Products Carousel */}
        {relatedProducts.length > 0 && (
          <div className="py-12">
            <h3 className="font-athletic text-2xl font-bold uppercase text-white tracking-wide mb-6">
              You May Also Like
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  onProductClick={onSelectProduct}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="fixed inset-0" onClick={() => setShowSizeGuide(false)} />
          <div className="relative w-full max-w-lg bg-zinc-950 border border-zinc-800 rounded-xl p-6 shadow-2xl z-10 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="font-athletic text-lg font-bold uppercase text-white">
                Official Indian Size Conversion Chart
              </h3>
              <button onClick={() => setShowSizeGuide(false)} className="text-zinc-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="text-xs font-mono space-y-2">
              <p className="text-zinc-400">
                Note: In India, footwear sizes follow the <strong>UK standard (UK = IND)</strong>.
              </p>
              <div className="border border-zinc-800 rounded-lg overflow-hidden">
                <table className="w-full text-center">
                  <thead className="bg-zinc-900 text-brand-red">
                    <tr>
                      <th className="p-2">UK / IND</th>
                      <th className="p-2">US</th>
                      <th className="p-2">EU</th>
                      <th className="p-2">CM</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-850 text-zinc-300">
                    <tr><td className="p-2 font-bold text-white">UK 6</td><td>US 7</td><td>EU 40</td><td>25.0 cm</td></tr>
                    <tr><td className="p-2 font-bold text-white">UK 7</td><td>US 8</td><td>EU 41</td><td>26.0 cm</td></tr>
                    <tr><td className="p-2 font-bold text-white">UK 8</td><td>US 9</td><td>EU 42</td><td>27.0 cm</td></tr>
                    <tr><td className="p-2 font-bold text-white">UK 9</td><td>US 10</td><td>EU 43</td><td>28.0 cm</td></tr>
                    <tr><td className="p-2 font-bold text-white">UK 10</td><td>US 11</td><td>EU 44.5</td><td>29.0 cm</td></tr>
                    <tr><td className="p-2 font-bold text-white">UK 11</td><td>US 12</td><td>EU 46</td><td>30.0 cm</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <button
              onClick={() => setShowSizeGuide(false)}
              className="w-full bg-brand-red hover:bg-brand-redHover text-white py-2.5 rounded-lg text-xs font-athletic font-bold uppercase tracking-wider"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailsPage;
