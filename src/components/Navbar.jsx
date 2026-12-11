import React, { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Search, Menu, X, User, MapPin, Zap } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { STORE_INFO } from '../data/sportsData';

const Navbar = ({
  currentView,
  onNavigate,
  activeCategory,
  onSelectCategory,
  onOpenSearch,
  onOpenAccount,
}) => {
  const { totalItemsCount, setIsCartOpen, subtotal } = useCart();
  const { wishlist, setIsWishlistOpen } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', type: 'view', value: 'home' },
    { label: 'Shop', type: 'view', value: 'shop' },
    { label: 'Cricket', type: 'category', value: 'cricket' },
    { label: 'Football', type: 'category', value: 'football' },
    { label: 'Badminton', type: 'category', value: 'badminton' },
    { label: 'Fitness', type: 'category', value: 'fitness' },
    { label: 'Sports Shoes', type: 'category', value: 'shoes' },
    { label: 'Accessories', type: 'category', value: 'accessories' },
  ];

  const handleNavClick = (item) => {
    if (item.type === 'view') {
      onNavigate(item.value);
    } else {
      onSelectCategory(item.value);
    }
    setMobileMenuOpen(false);
  };

  const isItemActive = (item) => {
    if (item.type === 'view') {
      return currentView === item.value;
    }
    return currentView === 'shop' && activeCategory === item.value;
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300"> 
      {/* Top Announcement Bar */}
      <div className="bg-zinc-950 text-zinc-300 border-b border-zinc-800/80 py-1.5 px-4 text-xs tracking-wider flex justify-between items-center">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between text-[11px] font-mono">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-brand-red animate-pulse" />
            <span className="hidden sm:inline text-zinc-400">Arvi, Wardha Store:</span>
            <span className="text-white font-semibold">100% Genuine SG, SS, Yonex, Nivia & Puma Gear</span>
          </div>

          <div className="flex items-center gap-4 text-zinc-400">
            <span className="hidden md:inline">FREE DELIVERY OVER ₹1,999</span>
            <span className="text-brand-red font-semibold">USE CODE: MANGAL20</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <div
        className={`w-full transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-zinc-950/90 backdrop-blur-md border-zinc-800/80 py-2.5 shadow-lg shadow-black/40'
            : 'bg-zinc-950 border-zinc-900 py-4'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-16">
          <div className="flex items-center justify-between gap-2 sm:gap-4 min-w-0">
            {/* Left: Brand Logo */}
            <div
              className="flex items-center gap-2 sm:gap-3 cursor-pointer select-none min-w-0"
              onClick={() => onNavigate('home')}
            >
              <div className="w-10 h-10 bg-brand-red rounded-lg flex items-center justify-center shadow-md shadow-brand-red/20 transform -skew-x-6">
                <span className="text-white font-athletic text-2xl font-black italic tracking-tight transform skew-x-6">
                  AMS
                </span>
              </div>
              <div>
                <div className="font-athletic text-sm sm:text-xl lg:text-2xl font-bold tracking-tight text-white uppercase leading-none truncate">
                  Anand Mangal <span className="text-brand-red">Sports</span>
                </div>
                <div className="text-[10px] uppercase font-mono tracking-widest text-zinc-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-2.5 h-2.5 text-brand-red" />
                  <span>Arvi • Wardha</span>
                </div>
              </div>
            </div>

            {/* Center: Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center space-x-1">
              {navItems.map((item) => {
                const active = isItemActive(item);
                return (
                  <button
                    key={item.label}
                    onClick={() => handleNavClick(item)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold tracking-wide uppercase transition-all duration-150 ${
                      active
                        ? 'text-white bg-zinc-900 border border-brand-red/60 shadow-sm'
                        : 'text-zinc-300 hover:text-white hover:bg-zinc-900/60'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Right: Search, Wishlist, Cart, Account */}
            <div className="flex items-center gap-0.5 sm:gap-2 shrink-0">
              {/* Search Trigger Button */}
              <button
                onClick={onOpenSearch}
                className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-3 py-1.5 rounded-full text-xs text-zinc-400 hover:text-white transition-colors"
                title="Search Products (Press to open)"
              >
                <Search className="w-4 h-4 text-zinc-400" />
                <span className="hidden md:inline font-mono">Search gear...</span>
              </button>

              {/* Wishlist Button */}
              <button
                onClick={() => setIsWishlistOpen(true)}
                className="relative p-1.5 sm:p-2 rounded-full hover:bg-zinc-900 text-zinc-300 hover:text-white transition-colors"
                title="Wishlist"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-brand-red text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </button>

              {/* Shopping Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-brand-red/60 px-3 py-1.5 rounded-full text-white transition-all group"
                title="Shopping Bag"
                aria-label="Cart"
              >
                <div className="relative">
                  <ShoppingBag className="w-4 h-4 text-brand-red group-hover:scale-110 transition-transform" />
                  {totalItemsCount > 0 && (
                    <span className="absolute -top-2 -right-2 w-4 h-4 bg-brand-red text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                      {totalItemsCount}
                    </span>
                  )}
                </div>
                <span className="hidden sm:inline font-mono text-xs font-semibold text-zinc-200">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </button>

              {/* User Account Trigger */}
              <button
                onClick={onOpenAccount}
                className="hidden sm:block p-2 rounded-full hover:bg-zinc-900 text-zinc-300 hover:text-white transition-colors"
                title="My Account"
                aria-label="Account"
              >
                <User className="w-5 h-5" />
              </button>

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden p-1.5 sm:p-2 text-zinc-300 hover:text-white rounded-md hover:bg-zinc-900"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Out Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-0 top-[102px] z-50 bg-black/75 backdrop-blur-md">
          <div className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-zinc-950 border-r border-zinc-800 p-6 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                <span className="font-athletic text-lg font-bold uppercase text-white tracking-wider">
                  Menu
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-zinc-400 hover:text-white rounded-full hover:bg-zinc-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation list */}
              <div className="space-y-1">
                {navItems.map((item) => {
                  const active = isItemActive(item);
                  return (
                    <button
                      key={item.label}
                      onClick={() => handleNavClick(item)}
                      className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold uppercase tracking-wider flex items-center justify-between transition-all ${
                        active
                          ? 'bg-brand-red text-white'
                          : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-zinc-400">→</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Drawer Footer Info */}
            <div className="pt-6 border-t border-zinc-800/80 space-y-3 text-xs text-zinc-400">
              <div className="flex items-center gap-2 text-white font-medium">
                <MapPin className="w-4 h-4 text-brand-red shrink-0" />
                <span>Arvi, District Wardha, Maharashtra</span>
              </div>
              <p className="text-[11px] text-zinc-500">
                Local Store Pickup Available • Delivery Pan-India
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
