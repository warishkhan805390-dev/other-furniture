import React, { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  searchQuery,
  onSearchChange,
  onOpenCart,
  onOpenWishlist,
  onNavigateSection,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E7E5E0]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('top');
          }}
          className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-[#1B1B19] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97736] rounded-sm"
        >
          <span className="inline-flex items-center justify-center w-6 h-6 bg-[#D97736] text-white text-sm font-bold rounded-[3px]">
            &amp;
          </span>
          <span>other furniture</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52504C]"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('catalog')}
            className="hover:text-[#1B1B19] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Shop
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('popular')}
            className="hover:text-[#1B1B19] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Collections
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('story')}
            className="hover:text-[#1B1B19] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('footer')}
            className="hover:text-[#1B1B19] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Search, Wishlist, Bag + Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {searchOpen ? (
            <div className="flex items-center border-b border-[#1B1B19] pb-1 w-36 sm:w-48">
              <Search className="w-4 h-4 text-[#6F6D68] shrink-0 mr-2" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  if (e.target.value.trim()) {
                    onNavigateSection('catalog');
                  }
                }}
                placeholder="Search pieces..."
                autoFocus
                aria-label="Search catalog"
                className="w-full text-sm bg-transparent text-[#1B1B19] placeholder:text-[#8E8B84] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  setSearchOpen(false);
                }}
                aria-label="Close search"
                className="p-1 text-[#6F6D68] hover:text-[#1B1B19] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search catalog"
              className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#1B1B19] hover:bg-[#F7F6F3] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.75]" />
            </button>
          )}

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Open saved items (${wishlistCount})`}
            className="relative w-10 h-10 inline-flex items-center justify-center rounded-md text-[#1B1B19] hover:bg-[#F7F6F3] transition-colors cursor-pointer"
          >
            <Heart className="w-[18px] h-[18px] stroke-[1.75]" />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 bg-[#1B1B19] text-white text-[10px] font-semibold tabular-nums rounded-full inline-flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="inline-flex items-center gap-2 h-10 px-3.5 bg-[#1B1B19] text-white text-xs font-medium rounded-md hover:bg-[#33322E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.75]" />
            <span className="hidden sm:inline">Bag</span>
            <span className="tabular-nums font-semibold">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-md text-[#1B1B19] hover:bg-[#F7F6F3] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E7E5E0] bg-white px-5 py-4 flex flex-col gap-1"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('catalog')}
            className="w-full text-left py-2.5 text-base font-medium text-[#1B1B19] hover:text-[#D97736] transition-colors"
          >
            Shop All
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('popular')}
            className="w-full text-left py-2.5 text-base font-medium text-[#1B1B19] hover:text-[#D97736] transition-colors"
          >
            Popular Collections
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('story')}
            className="w-full text-left py-2.5 text-base font-medium text-[#1B1B19] hover:text-[#D97736] transition-colors"
          >
            Our Ethos
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('sales')}
            className="w-full text-left py-2.5 text-base font-medium text-[#1B1B19] hover:text-[#D97736] transition-colors"
          >
            Seasonal Archive Sales
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('footer')}
            className="w-full text-left py-2.5 text-base font-medium text-[#1B1B19] hover:text-[#D97736] transition-colors"
          >
            Contacts &amp; Showroom
          </button>
        </nav>
      )}
    </header>
  );
};
