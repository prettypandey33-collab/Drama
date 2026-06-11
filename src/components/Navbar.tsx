import { useState } from 'react';
import { Search, Heart, Menu, X, Coffee } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: string, params?: any) => void;
  currentPage: string;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  wishlistCount: number;
}

export default function Navbar({
  onNavigate,
  currentPage,
  searchQuery,
  onSearchChange,
  wishlistCount
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'K-Drama', id: 'k-drama' },
    { label: 'C-Drama', id: 'c-drama' },
    { label: 'J-Drama', id: 'j-drama' },
    { label: 'Thai Lakorn', id: 'thai-lakorn' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-brand-cream/95 backdrop-blur-md border-b border-brand-pink/20 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo & Brand ID */}
          <button
            onClick={() => {
              onNavigate('home');
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-2 group text-left focus:outline-hidden cursor-pointer"
            id="logo-button"
          >
            <div className="relative w-10 h-10 bg-brand-pink rounded-full flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform duration-300">
              <Coffee className="w-5 h-5 text-white animate-pulse" />
              <Heart className="w-3 h-3 text-brand-peach fill-brand-peach absolute -top-1 -right-1 rotate-12 drop-shadow-sm" />
            </div>
            <div>
              <span className="font-serif font-bold text-2xl tracking-tight text-brand-charcoal hover:text-brand-pink transition-colors">
                Cute Drama
              </span>
              <p className="text-[10px] uppercase tracking-widest text-brand-sage font-medium font-sans">
                Cozy Asian Reviews
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-4 py-2 rounded-full font-sans text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-brand-pink/15 text-brand-charcoal font-semibold shadow-2xs border border-brand-pink/35'
                      : 'text-brand-charcoal/70 hover:text-brand-pink hover:bg-brand-pink/5'
                  }`}
                  id={`nav-item-${item.id}`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right utility items */}
          <div className="hidden sm:flex items-center gap-4">
            {/* Search Input Control */}
            <div className="relative flex items-center">
              {showSearchInput || searchQuery ? (
                <input
                  type="text"
                  placeholder="Find your next drama..."
                  value={searchQuery}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                  }}
                  className="w-48 sm:w-60 px-4 py-2 pl-9 bg-white border border-brand-pink/30 rounded-full text-sm font-sans text-brand-charcoal focus:outline-hidden focus:ring-1 focus:ring-brand-peach focus:border-brand-peach transition-all"
                  autoFocus
                />
              ) : null}
              <button
                onClick={() => setShowSearchInput(!showSearchInput)}
                className="p-2 text-brand-charcoal hover:text-brand-pink rounded-full hover:bg-brand-pink/10 transition-colors focus:outline-hidden"
                aria-label="Search"
                id="search-toggle"
              >
                <Search className="w-5 h-5" />
              </button>
              {showSearchInput && (
                <span className="absolute left-3 text-brand-charcoal/40">
                  <Search className="w-4 h-4" />
                </span>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              onClick={() => onNavigate('wishlist')}
              className={`relative p-2.5 rounded-full border transition-all cursor-pointer ${
                currentPage === 'wishlist'
                  ? 'bg-brand-pink text-white border-brand-pink'
                  : 'bg-white text-brand-pink border-brand-pink/30 hover:bg-brand-pink/10 hover:shadow-xs'
              }`}
              title="My Wishlist"
              id="wishlist-btn"
            >
              <Heart className={`w-5 h-5 ${currentPage === 'wishlist' ? 'fill-white' : 'fill-brand-pink/10'}`} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-peach text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center animate-bounce shadow-sm">
                  {wishlistCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile controllers */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Wishlist Icon on mobile */}
            <button
              onClick={() => onNavigate('wishlist')}
              className="relative p-2 text-brand-pink rounded-full hover:bg-brand-pink/10"
              id="mobile-wishlist-btn"
            >
              <Heart className="w-5 h-5 fill-brand-pink/10" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 bg-brand-peach text-white text-[9px] font-bold h-4.5 w-4.5 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Hamburger button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-brand-charcoal hover:bg-brand-pink/10 transition-colors"
              aria-label="Toggle menu"
              id="hamburger-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-brand-cream border-t border-brand-pink/20 shadow-md">
          <div className="px-4 pt-2 pb-6 space-y-2">
            
            {/* Mobile Search */}
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Search cozy reviews..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full px-4 py-2 pl-10 bg-white border border-brand-pink/30 rounded-full text-sm text-brand-charcoal focus:outline-hidden"
              />
              <Search className="w-4 h-4 text-brand-charcoal/40 absolute left-3.5 top-3" />
            </div>

            {/* Mobile Navigation Links */}
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2.5 rounded-xl font-sans text-[15px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-brand-pink/15 text-brand-charcoal font-semibold border-l-4 border-brand-pink'
                      : 'text-brand-charcoal/80 hover:bg-brand-pink/5 hover:text-brand-pink'
                  }`}
                  id={`mobile-nav-item-${item.id}`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
