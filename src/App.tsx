import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Plus, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CATEGORIES,
  DINING_HOTSPOTS,
  DINING_SHOWCASE_IMAGE,
  HERO_IMAGE,
  LIVING_BANNER_IMAGE,
  PRODUCTS,
} from './data/catalog';
import { CartItem, Product, ProductCategory, ProductVariant } from './types/furniture';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';

const STORAGE_CART_KEY = 'other-furniture-cart-v1';
const STORAGE_WISHLIST_KEY = 'other-furniture-wishlist-v1';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_WISHLIST_KEY);
      return saved ? JSON.parse(saved) : ['carol-armchair'];
    } catch {
      return ['carol-armchair'];
    }
  });

  const [activeCategory, setActiveCategory] = useState<'All' | ProductCategory>('All');
  const [onlySales, setOnlySales] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [searchQuery, setSearchQuery] = useState('');

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<'cart' | 'wishlist'>('cart');

  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);
  const [activeModalVariant, setActiveModalVariant] = useState<ProductVariant | null>(null);

  const [activeHotspotId, setActiveHotspotId] = useState<string>(DINING_HOTSPOTS[2].id);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WISHLIST_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  const handleNavigateSection = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFilterAndScroll = (category: 'All' | ProductCategory, salesOnly = false) => {
    setActiveCategory(category);
    setOnlySales(salesOnly);
    handleNavigateSection('catalog');
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      const item = PRODUCTS.find((p) => p.id === productId);
      if (item) {
        showToast(exists ? `Removed ${item.name} from saved` : `Saved ${item.name}`);
      }
      return next;
    });
  };

  const handleAddToCart = (product: Product, variant: ProductVariant, qty = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.variant.id === variant.id
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + qty,
        };
        return updated;
      }
      return [...prev, { product, variant, quantity: qty }];
    });
    showToast(`Added ${product.name} (${variant.name}) to bag`);
  };

  const handleUpdateCartQty = (productId: string, variantId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.variant.id === variantId) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.variant.id === variantId))
    );
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const popularProducts = useMemo(() => PRODUCTS.filter((p) => p.isPopular), []);
  const saleProducts = useMemo(() => PRODUCTS.filter((p) => Boolean(p.discountPercent)), []);

  const filteredCatalog = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (onlySales && !p.discountPercent) return false;
      if (activeCategory === 'New in' && p.category !== 'New in' && !p.isNew) return false;
      if (activeCategory !== 'All' && activeCategory !== 'New in' && p.category !== activeCategory) {
        return false;
      }
      if (query) {
        const haystack = `${p.name} ${p.subtitle} ${p.category} ${p.materials}`.toLowerCase();
        return haystack.includes(query);
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCategory, onlySales, searchQuery, sortBy]);

  const activeHotspot =
    DINING_HOTSPOTS.find((h) => h.id === activeHotspotId) ?? DINING_HOTSPOTS[0];
  const hotspotProduct =
    PRODUCTS.find((p) => p.id === activeHotspot.productId) ?? PRODUCTS[3];

  const heroQuickCategories: ProductCategory[] = ['New in', 'Sofas', 'Chairs', 'Tables', 'Decor'];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#1B1B19]">
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => {
          setDrawerMode('cart');
          setDrawerOpen(true);
        }}
        onOpenWishlist={() => {
          setDrawerMode('wishlist');
          setDrawerOpen(true);
        }}
        onNavigateSection={handleNavigateSection}
      />

      <main className="flex-1">
        {/* 1. Editorial Split Hero */}
        <section className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 pb-12 lg:pt-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Editorial Column */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-10 py-1">
              <div className="flex items-start justify-between gap-6">
                <motion.h1
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-[42px] sm:text-[52px] lg:text-[56px] font-semibold leading-[1.04] tracking-tight text-[#1B1B19] text-balance"
                >
                  <span className="text-[#D97736]">&amp;</span> other
                  <br />
                  furniture
                </motion.h1>

                {/* Category Quick-Filter Links */}
                <ul className="flex flex-col items-end gap-1.5 pt-2 text-xs sm:text-[13px] font-medium text-[#52504C]">
                  {heroQuickCategories.map((cat) => (
                    <li key={cat}>
                      <button
                        type="button"
                        onClick={() => handleFilterAndScroll(cat)}
                        className="hover:text-[#D97736] transition-colors whitespace-nowrap cursor-pointer py-0.5"
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6 max-w-sm">
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#52504C]">
                  We create furniture, interiors and accessories with respect for our past and future lives.
                </p>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => handleFilterAndScroll('All')}
                    className="h-11 px-7 bg-[#D97736] hover:bg-[#BF6326] text-white text-sm font-medium rounded-sm inline-flex items-center justify-center transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Catalog
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigateSection('showcase')}
                    className="h-11 px-4 text-sm font-medium text-[#1B1B19] hover:text-[#D97736] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Shop the look</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Hero Interior Photograph */}
            <div className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[460px] bg-[#F7F6F3] overflow-hidden rounded-sm">
              <img
                src={HERO_IMAGE}
                alt="Sunlit Scandinavian living space featuring Aarhus black steel and canvas sling chair"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  const aarhus = PRODUCTS.find((p) => p.id === 'aarhus-sling-chair');
                  if (aarhus) {
                    setActiveModalProduct(aarhus);
                    setActiveModalVariant(aarhus.variants[0]);
                  }
                }}
                className="absolute bottom-4 left-4 bg-white/92 backdrop-blur-sm hover:bg-white px-4 py-2.5 rounded-sm shadow-sm text-left transition-colors cursor-pointer"
              >
                <div className="text-xs font-semibold text-[#1B1B19]">Aarhus Sling Chair</div>
                <div className="text-xs text-[#6F6D68] tabular-nums">$680 · View piece →</div>
              </button>
            </div>
          </div>
        </section>

        {/* 2. Dual Editorial Story Banners */}
        <section id="story" className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 space-y-5 pb-16 lg:pb-20">
          {/* Banner 1: Living Room */}
          <div className="relative w-full min-h-[260px] sm:min-h-[320px] rounded-sm overflow-hidden bg-[#2C2A27] flex items-center">
            <img
              src={LIVING_BANNER_IMAGE}
              alt="Scandinavian living room with cream linen sofa, black coffee table, and canvas pet teepee"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/15"
              aria-hidden="true"
            />
            <div className="relative z-10 p-6 sm:p-10 lg:p-14 max-w-xl space-y-5 text-white">
              <p className="text-sm sm:text-base leading-relaxed text-white/95">
                We create furniture &amp; accessories combining a playful aesthetic with a meaningful design perspective based on respect for people, environment and animals.
              </p>
              <button
                type="button"
                onClick={() => handleFilterAndScroll('Sofas')}
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#F4A773] transition-colors cursor-pointer"
              >
                <span>Living room</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Banner 2: Dining Room */}
          <div className="relative w-full min-h-[260px] sm:min-h-[320px] rounded-sm overflow-hidden bg-[#2C2A27] flex items-center">
            <img
              src={DINING_SHOWCASE_IMAGE}
              alt="Sustainable Scandinavian dining room crafted with solid European oak"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-bottom"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/15"
              aria-hidden="true"
            />
            <div className="relative z-10 p-6 sm:p-10 lg:p-14 max-w-xl space-y-5 text-white">
              <p className="text-sm sm:text-base leading-relaxed text-white/95">
                We believe in sustainable design and sustainable business practices. Every material we use is chosen carefully and our pieces are built to last for generations.
              </p>
              <button
                type="button"
                onClick={() => handleFilterAndScroll('Tables')}
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#F4A773] transition-colors cursor-pointer"
              >
                <span>Dining room</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* 3. Popular Pieces Section */}
        <section id="popular" className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-3 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-[#1B1B19]">
                  Popular
                </h2>
                <p className="text-sm leading-relaxed text-[#6F6D68]">
                  Timeless pieces crafted with sustainably harvested timber, tactile bouclé, and cotton velvet.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => handleFilterAndScroll('All')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#1B1B19] hover:text-[#D97736] transition-colors cursor-pointer"
                >
                  <span>Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={(p, v) => handleAddToCart(p, v, 1)}
                  onSelectProduct={(p, v) => {
                    setActiveModalProduct(p);
                    setActiveModalVariant(v);
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 4. Interactive Dining Room Showcase (Shop the Look) */}
        <section id="showcase" className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 lg:pb-24">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-[#1B1B19]">
              Room Study · Dining
            </h2>
            <span className="text-xs text-[#6F6D68]">Select a marker to inspect the piece</span>
          </div>

          <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-sm overflow-hidden bg-[#F7F6F3]">
            <img
              src={DINING_SHOWCASE_IMAGE}
              alt="Interactive dining room showcase featuring Kobe table, Bari chairs, and Sora paper pendant"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />

            {/* Interactive Hotspots */}
            {DINING_HOTSPOTS.map((spot) => {
              const isSelected = spot.id === activeHotspot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveHotspotId(spot.id)}
                  aria-label={`Inspect ${spot.label}`}
                  aria-pressed={isSelected}
                  style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full inline-flex items-center justify-center transition-transform cursor-pointer shadow-md ${
                    isSelected
                      ? 'bg-[#D97736] text-white scale-110 ring-4 ring-white/75'
                      : 'bg-white text-[#1B1B19] hover:scale-110 ring-2 ring-[#1B1B19]/15'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-current" />
                </button>
              );
            })}

            {/* Desktop Floating Product Card */}
            <div className="hidden md:block absolute bottom-6 left-6 w-72 bg-white/95 backdrop-blur-md p-4 rounded-sm shadow-lg border border-[#E7E5E0]">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-[#1B1B19]">
                  {hotspotProduct.name}
                </h3>
                <span className="text-sm font-medium text-[#1B1B19] tabular-nums">
                  ${hotspotProduct.price.toLocaleString()}
                </span>
              </div>
              <p className="text-xs text-[#6F6D68] mt-1 leading-relaxed">
                {hotspotProduct.subtitle}
              </p>
              <div className="pt-3 mt-3 border-t border-[#E7E5E0] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveModalProduct(hotspotProduct);
                    setActiveModalVariant(hotspotProduct.variants[0]);
                  }}
                  className="text-xs font-medium text-[#1B1B19] hover:text-[#D97736] transition-colors cursor-pointer"
                >
                  View details →
                </button>
                <button
                  type="button"
                  onClick={() => handleAddToCart(hotspotProduct, hotspotProduct.variants[0], 1)}
                  className="h-8 px-3 bg-[#1B1B19] hover:bg-[#33322E] text-white text-xs font-medium rounded-sm inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Card Below Image so Hotspots Never Clip */}
          <div className="md:hidden mt-4 p-4 bg-[#F7F6F3] rounded-sm flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-baseline gap-2">
                <h3 className="font-display text-base font-semibold text-[#1B1B19]">
                  {hotspotProduct.name}
                </h3>
                <span className="text-sm font-medium text-[#1B1B19] tabular-nums">
                  ${hotspotProduct.price.toLocaleString()}
                </span>
              </div>
              <p className="text-xs text-[#6F6D68] truncate mt-0.5">{hotspotProduct.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => handleAddToCart(hotspotProduct, hotspotProduct.variants[0], 1)}
              className="h-9 px-3.5 bg-[#D97736] text-white text-xs font-medium rounded-sm shrink-0 cursor-pointer"
            >
              Add to bag
            </button>
          </div>
        </section>

        {/* 5. Seasonal Sales Grid */}
        <section id="sales" className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-3 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-[#1B1B19]">
                  Sales
                </h2>
                <p className="text-sm leading-relaxed text-[#6F6D68]">
                  Enjoy up to 30% savings on selected seasonal designs and archive editions.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => handleFilterAndScroll('All', true)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#1B1B19] hover:text-[#D97736] transition-colors cursor-pointer"
                >
                  <span>Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {saleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={(p, v) => handleAddToCart(p, v, 1)}
                  onSelectProduct={(p, v) => {
                    setActiveModalProduct(p);
                    setActiveModalVariant(v);
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 6. Full Interactive Catalog Section */}
        <section
          id="catalog"
          className="border-t border-[#E7E5E0] bg-[#FAF9F6] py-16 lg:py-20"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1B1B19]">
                  Full Studio Catalog
                </h2>
                <p className="text-sm text-[#6F6D68] mt-1">
                  Showing {filteredCatalog.length} {filteredCatalog.length === 1 ? 'piece' : 'pieces'}
                  {onlySales ? ' · On Sale' : ''}
                  {searchQuery.trim() ? ` · Matching "${searchQuery.trim()}"` : ''}
                </p>
              </div>

              {/* Filter Controls & Sort */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter catalog by category">
                  {CATEGORIES.map((category) => {
                    const active = activeCategory === category && !onlySales;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setOnlySales(false);
                          setActiveCategory(category);
                        }}
                        className={`h-9 px-3.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#1B1B19] text-white'
                            : 'bg-white text-[#52504C] border border-[#E7E5E0] hover:border-[#1B1B19] hover:text-[#1B1B19]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setOnlySales((prev) => !prev)}
                    className={`h-9 px-3.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      onlySales
                        ? 'bg-[#D97736] text-white'
                        : 'bg-white text-[#D97736] border border-[#D97736]/35 hover:border-[#D97736]'
                    }`}
                  >
                    On Sale
                  </button>
                </div>

                <select
                  aria-label="Sort catalog"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="h-9 px-3 text-xs font-medium bg-white border border-[#E7E5E0] rounded-sm text-[#1B1B19] focus:outline-none focus:border-[#1B1B19] cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {filteredCatalog.length === 0 ? (
              <div className="py-16 text-center bg-white rounded-sm border border-[#E7E5E0] space-y-3">
                <p className="font-display text-lg font-medium text-[#1B1B19]">
                  No pieces match your current filter
                </p>
                <p className="text-sm text-[#6F6D68]">
                  Try clearing your search or switching back to all categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('All');
                    setOnlySales(false);
                    setSearchQuery('');
                  }}
                  className="inline-flex items-center gap-2 h-10 px-4 bg-[#1B1B19] text-white text-xs font-medium rounded-sm cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Filters</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                {filteredCatalog.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlistIds.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onAddToCart={(p, v) => handleAddToCart(p, v, 1)}
                    onSelectProduct={(p, v) => {
                      setActiveModalProduct(p);
                      setActiveModalVariant(v);
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 7. Stay in Touch Newsletter Banner */}
        <section className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
          <div className="relative rounded-sm overflow-hidden bg-[#EAE6DF] grid grid-cols-1 md:grid-cols-12 items-center min-h-[280px]">
            <div className="md:col-span-6 p-8 sm:p-12 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1B1B19]">
                Stay in touch
              </h2>
              <p className="text-sm text-[#52504C] max-w-sm leading-relaxed">
                Receive seasonal collection notes, studio invitations, and early access to archive releases.
              </p>

              {newsletterSubscribed ? (
                <div className="inline-flex items-center gap-2 py-2.5 px-4 bg-white rounded-sm text-sm font-medium text-[#3B5733]">
                  <Check className="w-4 h-4" />
                  <span>Subscribed — welcome to the studio journal.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex max-w-sm pt-1">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email address for newsletter"
                    className="flex-1 h-11 px-3.5 bg-white text-sm text-[#1B1B19] placeholder:text-[#8E8B84] rounded-l-sm border border-[#D6D3CB] border-r-0 focus:outline-none focus:border-[#1B1B19]"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="h-11 px-4 bg-[#D97736] hover:bg-[#BF6326] text-white rounded-r-sm inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Minimalist Architectural Console & Organic Mirror Vignette */}
            <div className="md:col-span-6 h-56 md:h-full bg-[#E1DDD4] flex items-end justify-center px-8 pt-6 overflow-hidden">
              <svg viewBox="0 0 420 240" className="w-full max-w-[380px] h-full" fill="none" aria-hidden="true">
                {/* Organic Pebble Wall Mirror */}
                <path
                  d="M115 24 C115 8 305 10 310 56 C315 102 275 118 210 118 C145 118 115 92 115 24 Z"
                  fill="#F3F2EE"
                  stroke="#9D998F"
                  strokeWidth="2.5"
                />
                <path d="M150 38 L185 88" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
                <path d="M168 38 L195 76" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
                {/* Brass Table Lamp */}
                <ellipse cx="78" cy="176" rx="14" ry="3.5" fill="#B5935B" />
                <line x1="78" y1="126" x2="78" y2="176" stroke="#B5935B" strokeWidth="2.5" />
                <path d="M62 128 C62 116 94 116 94 128 Z" fill="#C7A66B" />
                {/* Ceramic Book Stack */}
                <rect x="172" y="168" width="76" height="8" rx="1" fill="#F4F2EC" stroke="#C8C4BA" />
                <rect x="180" y="162" width="60" height="6" rx="1" fill="#D9D4C9" />
                {/* Fluted Frosted Glass Vase */}
                <path d="M334 114 H362 L370 176 H326 Z" fill="#CED3D6" opacity="0.85" />
                <line x1="342" y1="116" x2="338" y2="175" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.55" />
                <line x1="354" y1="116" x2="358" y2="175" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.55" />
                {/* Stone Console Table */}
                <rect x="28" y="176" width="364" height="12" rx="1" fill="#6F767B" />
                <rect x="44" y="188" width="332" height="52" fill="#5D6469" />
                <line x1="210" y1="188" x2="210" y2="240" stroke="#4B5155" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </section>
      </main>

      {/* 8. Clean 5-Column Architectural Footer */}
      <footer id="footer" className="border-t border-[#E7E5E0] bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-10 text-sm">
            {/* Column 1: Brand Mark */}
            <div className="col-span-2 sm:col-span-1 space-y-4">
              <button
                type="button"
                onClick={() => handleNavigateSection('top')}
                aria-label="Scroll to top"
                className="inline-flex items-center gap-2 font-display font-bold text-[#1B1B19] cursor-pointer"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 bg-[#D97736] text-white text-sm font-bold rounded-[3px]">
                  &amp;
                </span>
                <span>other furniture</span>
              </button>
              <p className="text-xs text-[#6F6D68] leading-relaxed max-w-[200px]">
                Thoughtfully proportioned objects crafted for enduring everyday living.
              </p>
            </div>

            {/* Column 2: Shop */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1B1B19]">Shop</h3>
              <ul className="space-y-2 text-xs text-[#6F6D68]">
                {(['New in', 'Sofas', 'Chairs', 'Tables', 'Decor'] as ProductCategory[]).map((cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => handleFilterAndScroll(cat)}
                      className="hover:text-[#1B1B19] transition-colors cursor-pointer"
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: To the Customer */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1B1B19]">
                To the Customer
              </h3>
              <ul className="space-y-2 text-xs text-[#6F6D68]">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigateSection('story')}
                    className="hover:text-[#1B1B19] transition-colors cursor-pointer"
                  >
                    Sustainability &amp; Materials
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerMode('cart');
                      setDrawerOpen(true);
                    }}
                    className="hover:text-[#1B1B19] transition-colors cursor-pointer"
                  >
                    Delivery &amp; Returns
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleFilterAndScroll('All', true)}
                    className="hover:text-[#1B1B19] transition-colors cursor-pointer"
                  >
                    Seasonal Archive
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Social */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1B1B19]">
                Our Social Media
              </h3>
              <ul className="space-y-2 text-xs text-[#6F6D68]">
                <li>
                  <a
                    href="#footer"
                    onClick={(e) => {
                      e.preventDefault();
                      showToast('Instagram · @otherfurniture.studio');
                    }}
                    className="hover:text-[#1B1B19] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="#footer"
                    onClick={(e) => {
                      e.preventDefault();
                      showToast('Pinterest · @otherfurniture');
                    }}
                    className="hover:text-[#1B1B19] transition-colors"
                  >
                    Pinterest
                  </a>
                </li>
                <li>
                  <a
                    href="#footer"
                    onClick={(e) => {
                      e.preventDefault();
                      showToast('LinkedIn · & other furniture Studio');
                    }}
                    className="hover:text-[#1B1B19] transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 5: Contacts */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1B1B19]">
                Contacts
              </h3>
              <ul className="space-y-2 text-xs text-[#6F6D68] tabular-nums">
                <li>+45 33 14 28 90</li>
                <li>hello@otherfurniture.studio</li>
                <li>Bredgade 45, Copenhagen</li>
                <li>Mon–Sat · 10:00–18:00</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#E7E5E0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8E8B84]">
            <span>© {new Date().getFullYear()} &amp; other furniture. All rights reserved.</span>
            <span>Crafted for contemporary living</span>
          </div>
        </div>
      </footer>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={activeModalProduct}
        initialVariant={activeModalVariant}
        isWishlisted={activeModalProduct ? wishlistIds.includes(activeModalProduct.id) : false}
        onClose={() => setActiveModalProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-Over Cart & Wishlist Drawer */}
      <CartDrawer
        isOpen={drawerOpen}
        mode={drawerMode}
        cartItems={cart}
        wishlistProducts={wishlistProducts}
        onClose={() => setDrawerOpen(false)}
        onSwitchMode={setDrawerMode}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
        onMoveWishlistToBag={(product, variant) => {
          handleAddToCart(product, variant, 1);
          setDrawerMode('cart');
        }}
        onRemoveWishlist={handleToggleWishlist}
      />

      {/* Non-intrusive Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#1B1B19] text-white text-xs font-medium px-4 py-3 rounded-sm shadow-lg flex items-center gap-3"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setDrawerMode('cart');
              setDrawerOpen(true);
            }}
            className="text-[#F4A773] hover:text-white underline cursor-pointer"
          >
            View bag
          </button>
        </div>
      )}
    </div>
  );
}
