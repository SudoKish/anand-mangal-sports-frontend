import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import FeatureBar from './components/FeatureBar';
import CategoriesSection from './components/CategoriesSection';
import FeaturedProducts from './components/FeaturedProducts';
import NewArrivals from './components/NewArrivals';
import PromoBanners from './components/PromoBanners';
import ShopPage from './components/ShopPage';
import ProductDetailsPage from './components/ProductDetailsPage';
import CartPage from './components/CartPage';
import WishlistPage from './components/WishlistPage';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import SearchModal from './components/SearchModal';
import AccountModal from './components/AccountModal';
import Footer from './components/Footer';

import { fetchProducts } from './services/api';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider } from './context/ToastContext';

function MainApp() {
  // Navigation View State: 'home', 'shop', 'product', 'cart', 'wishlist'
  const [currentView, setCurrentView] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Products and Category State
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Filters State for Shop Page
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeBrand, setActiveBrand] = useState('ALL');
  const [activeGender, setActiveGender] = useState('ALL');
  const [selectedSort, setSelectedSort] = useState('featured');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 50000 });
  const [selectedSize, setSelectedSize] = useState('ALL');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  // Modals & Drawers State
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  // Fetch products with active filters
  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true);
      const data = await fetchProducts({
        category: activeCategory,
        brand: activeBrand,
        gender: activeGender,
        ordering: selectedSort,
        min_price: priceRange.min > 0 ? priceRange.min : null,
        max_price: priceRange.max < 50000 ? priceRange.max : null,
        in_stock_only: inStockOnly,
        min_rating: minRating,
        search: searchQuery,
      });
      setProducts(data);
      setIsLoading(false);
    };

    const timer = setTimeout(loadProducts, 100);
    return () => clearTimeout(timer);
  }, [
    activeCategory,
    activeBrand,
    activeGender,
    selectedSort,
    priceRange,
    inStockOnly,
    minRating,
    searchQuery,
  ]);

  // Sync with URL Hash for smooth browser navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash || hash === 'home') {
        setCurrentView('home');
      } else if (hash === 'shop') {
        setCurrentView('shop');
      } else if (hash === 'cart') {
        setCurrentView('cart');
      } else if (hash === 'wishlist') {
        setCurrentView('wishlist');
      } else if (hash.startsWith('category-')) {
        const cat = hash.replace('category-', '');
        setActiveCategory(cat);
        setCurrentView('shop');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (view, extra = null) => {
    setCurrentView(view);
    if (view === 'product' && extra) {
      setSelectedProduct(extra);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try {
      window.location.hash = view;
    } catch {}
  };

  const handleSelectCategory = (categorySlug) => {
    setActiveCategory(categorySlug);
    setCurrentView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try {
      window.location.hash = `category-${categorySlug}`;
    } catch {}
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setActiveBrand('ALL');
    setActiveGender('ALL');
    setSelectedSort('featured');
    setPriceRange({ min: 0, max: 50000 });
    setSelectedSize('ALL');
    setInStockOnly(false);
    setMinRating(0);
    setSearchQuery('');
  };

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    setCurrentView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-white selection:bg-brand-red selection:text-white font-sans antialiased">
      {/* Sticky Top Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={(view) => navigateTo(view)}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
      />

      {/* Main Content Area Based on Active View */}
      <main className="flex-1">
        {currentView === 'home' && (
          <>
            <HeroBanner
              onShopNow={() => navigateTo('shop')}
              onExploreCategories={() => {
                const el = document.getElementById('categories-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                else navigateTo('shop');
              }}
            />
            <FeatureBar />
            <div id="categories-section">
              <CategoriesSection onSelectCategory={handleSelectCategory} />
            </div>
            <FeaturedProducts
              products={products}
              onQuickView={(p) => setQuickViewProduct(p)}
              onProductClick={handleProductSelect}
              onViewAll={() => navigateTo('shop')}
            />
            <NewArrivals
              products={products}
              onQuickView={(p) => setQuickViewProduct(p)}
              onProductClick={handleProductSelect}
              onViewAll={() => navigateTo('shop')}
            />
            <PromoBanners onSelectCategory={handleSelectCategory} />
          </>
        )}

        {currentView === 'shop' && (
          <ShopPage
            products={products}
            isLoading={isLoading}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            activeBrand={activeBrand}
            onSelectBrand={setActiveBrand}
            activeGender={activeGender}
            onSelectGender={setActiveGender}
            selectedSort={selectedSort}
            onSelectSort={setSelectedSort}
            priceRange={priceRange}
            onSelectPriceRange={setPriceRange}
            selectedSize={selectedSize}
            onSelectSize={setSelectedSize}
            inStockOnly={inStockOnly}
            onToggleInStock={setInStockOnly}
            minRating={minRating}
            onSelectMinRating={setMinRating}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onResetFilters={handleResetFilters}
            onQuickView={(p) => setQuickViewProduct(p)}
            onProductClick={handleProductSelect}
            onNavigateHome={() => navigateTo('home')}
          />
        )}

        {currentView === 'product' && (
          <ProductDetailsPage
            product={selectedProduct}
            allProducts={products}
            onNavigateHome={() => navigateTo('home')}
            onNavigateShop={(cat) => handleSelectCategory(cat || 'all')}
            onSelectProduct={handleProductSelect}
            onProceedToCheckout={() => setIsCheckoutOpen(true)}
          />
        )}

        {currentView === 'cart' && (
          <CartPage
            onProceedToCheckout={() => setIsCheckoutOpen(true)}
            onNavigateShop={() => navigateTo('shop')}
            onNavigateHome={() => navigateTo('home')}
          />
        )}

        {currentView === 'wishlist' && (
          <WishlistPage
            onNavigateShop={() => navigateTo('shop')}
            onNavigateHome={() => navigateTo('home')}
            onProductClick={handleProductSelect}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer
        onSelectCategory={handleSelectCategory}
        onNavigateShop={() => navigateTo('shop')}
        onNavigateHome={() => navigateTo('home')}
      />

      {/* Global Drawers & Modals */}
      <ProductModal
        product={quickViewProduct}
        isOpen={Boolean(quickViewProduct)}
        onClose={() => setQuickViewProduct(null)}
        onProductClick={handleProductSelect}
      />

      <CartDrawer
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
        onNavigateCart={() => navigateTo('cart')}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={handleProductSelect}
        onSelectCategory={handleSelectCategory}
      />

      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <WishlistProvider>
          <MainApp />
        </WishlistProvider>
      </CartProvider>
    </ToastProvider>
  );
}
