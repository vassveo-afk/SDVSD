import React, { useState, useEffect } from 'react';
import { CartItem, Category, CityShippingConfig, Order, Product, ProductColor, ProductSize, StoreSettings } from './types';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS, INITIAL_SHIPPING_CONFIGS, INITIAL_STORE_SETTINGS } from './data/mockData';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FeaturedCategories } from './components/FeaturedCategories';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ExpressCODCheckoutModal } from './components/ExpressCODCheckoutModal';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { CartDrawer } from './components/CartDrawer';
import { WhyUsSection } from './components/WhyUsSection';
import { InstagramSection } from './components/InstagramSection';
import { FAQSection } from './components/FAQSection';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { StickyMobileBuyBar } from './components/StickyMobileBuyBar';
import { AdminDashboard } from './components/AdminDashboard';
import { LegalPagesModal } from './components/LegalPagesModal';
import { Footer } from './components/Footer';
import { Sparkles, CheckCircle2, ShieldCheck, Filter } from 'lucide-react';

export default function App() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [settings, setSettings] = useState<StoreSettings>(INITIAL_STORE_SETTINGS);
  const [shippingConfigs, setShippingConfigs] = useState<CityShippingConfig[]>(INITIAL_SHIPPING_CONFIGS);

  // Cart State with localStorage persistence
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('linenshome_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('linenshome_cart', JSON.stringify(cartItems));
    } catch (err) {
      console.error('Failed to save cart to localStorage:', err);
    }
  }, [cartItems]);

  // Modals & Active State
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTabFilter, setActiveTabFilter] = useState<'all' | 'bestseller' | 'nouveautes' | 'promo'>('all');
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);

  // Checkout Modal State
  const [checkoutModalOpen, setCheckoutModalOpen] = useState<boolean>(false);
  const [checkoutSingleProduct, setCheckoutSingleProduct] = useState<{
    product: Product;
    color: ProductColor;
    size: ProductSize;
    quantity: number;
  } | undefined>(undefined);

  // Confirmation Modal State
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  // Cart Drawer State
  const [cartDrawerOpen, setCartDrawerOpen] = useState<boolean>(false);

  // Admin Dashboard Modal
  const [adminOpen, setAdminOpen] = useState<boolean>(false);

  // Legal Modal
  const [legalModalTab, setLegalModalTab] = useState<'cgv' | 'delivery' | 'privacy' | null>(null);

  // Language
  const [currentLanguage, setCurrentLanguage] = useState<'FR' | 'DAR' | 'AR'>('FR');

  // Load backend products and settings if server API is alive
  useEffect(() => {
    async function loadBackendData() {
      try {
        const [resProducts, resSettings] = await Promise.all([
          fetch('/api/products'),
          fetch('/api/settings'),
        ]);

        if (resProducts.ok) {
          const prodsData = await resProducts.json();
          if (Array.isArray(prodsData) && prodsData.length > 0) {
            setProducts(prodsData);
          }
        }

        if (resSettings.ok) {
          const settingsData = await resSettings.json();
          if (settingsData) {
            setSettings(settingsData);
            if (settingsData.shippingConfigs) {
              setShippingConfigs(settingsData.shippingConfigs);
            }
          }
        }
      } catch (err) {
        console.log('Using initial static dataset.');
      }
    }
    loadBackendData();
  }, []);

  // Add JSON-LD Structured Data to Head for Moroccan SEO
  useEffect(() => {
    const jsonLdOrg = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Linens Home – Linge de Maison',
      url: window.location.href,
      logo: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=300&q=80',
      sameAs: ['https://www.instagram.com/linenshome.lingedemaison/'],
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'MA',
        addressLocality: 'Casablanca',
      },
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'jsonld-org';
    script.innerHTML = JSON.stringify(jsonLdOrg);
    document.head.appendChild(script);

    return () => {
      const old = document.getElementById('jsonld-org');
      if (old) old.remove();
    };
  }, []);

  // Cart Operations
  const handleAddToCart = (
    product: Product,
    color?: ProductColor,
    size?: ProductSize,
    quantity: number = 1
  ) => {
    const selectedColor = color || product.colors[0] || { name: 'Standard', hex: '#000000' };
    const selectedSize = size || product.sizes[0] || { name: 'Standard', inStock: true };

    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (ci) =>
          ci.product.id === product.id &&
          ci.selectedColor.name === selectedColor.name &&
          ci.selectedSize.name === selectedSize.name
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, selectedColor, selectedSize, quantity }];
      }
    });

    setCartDrawerOpen(true);
  };

  const handleUpdateCartQty = (index: number, newQty: number) => {
    setCartItems((prev) => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  // Express 1-click COD Order Trigger
  const handleOpenExpressCheckout = (
    product?: Product,
    color?: ProductColor,
    size?: ProductSize,
    quantity: number = 1
  ) => {
    if (product) {
      setCheckoutSingleProduct({
        product,
        color: color || product.colors[0] || { name: 'Standard', hex: '#000' },
        size: size || product.sizes[0] || { name: 'Standard', inStock: true },
        quantity,
      });
    } else {
      setCheckoutSingleProduct(undefined);
    }
    setCheckoutModalOpen(true);
  };

  const handleOrderSuccess = (order: Order) => {
    setCheckoutModalOpen(false);
    setDetailProduct(null);
    setCartItems([]); // Clear cart
    setCompletedOrder(order);
  };

  // Filtering Products
  const filteredProducts = products.filter((p) => {
    // Category filter
    let matchesCat = true;
    if (selectedCategory === 'nouveautes') {
      matchesCat = !!p.isNew;
    } else if (selectedCategory !== 'all') {
      const targetCat = categories.find((c) => c.slug === selectedCategory);
      if (targetCat) {
        matchesCat = p.category.toLowerCase() === targetCat.name.toLowerCase();
      }
    }

    // Search query filter
    let matchesSearch = true;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      matchesSearch =
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
    }

    // Tab filter
    let matchesTab = true;
    if (activeTabFilter === 'bestseller') matchesTab = !!p.isBestSeller;
    if (activeTabFilter === 'nouveautes') matchesTab = !!p.isNew;
    if (activeTabFilter === 'promo') matchesTab = !!p.compareAtPrice && p.compareAtPrice > p.price;

    return matchesCat && matchesSearch && matchesTab;
  });

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans antialiased flex flex-col justify-between selection:bg-amber-800 selection:text-white">
      
      {/* Top Banner Announcement */}
      <AnnouncementBar />

      {/* Main Header */}
      <Header
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        onOpenCart={() => setCartDrawerOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
        onSelectCategory={(slug) => {
          setSelectedCategory(slug);
          setSearchQuery('');
        }}
        onSearch={(term) => setSearchQuery(term)}
        currentLanguage={currentLanguage}
        onChangeLanguage={(lang) => setCurrentLanguage(lang)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        
        {/* Hero Banner Section */}
        <HeroSection
          onExploreClick={() => {
            document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onExpressOrderClick={() => {
            const firstProduct = products[0];
            if (firstProduct) {
              handleOpenExpressCheckout(firstProduct);
            }
          }}
          currentLanguage={currentLanguage}
        />

        {/* Featured Categories */}
        <FeaturedCategories
          categories={categories}
          onSelectCategory={(slug) => {
            setSelectedCategory(slug);
            document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Main Catalog Section */}
        <section id="catalog-section" className="py-16 bg-[#FDFBF7] border-t border-[#E8E2D9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            
            {/* Catalog Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold tracking-[0.25em] text-[#8B5E3C] uppercase flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#8B5E3C]" />
                  <span>
                    {selectedCategory === 'all'
                      ? 'Tous nos modèles'
                      : categories.find((c) => c.slug === selectedCategory)?.name || 'Collection'}
                  </span>
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif italic font-bold text-[#3A2D1F] mt-1">
                  Linge de Maison d'Exception
                </h2>
              </div>

              {/* Quick Tab Filters */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 text-xs font-bold uppercase tracking-wider">
                <button
                  onClick={() => setActiveTabFilter('all')}
                  className={`px-4 py-2 rounded-full transition-all shrink-0 cursor-pointer ${
                    activeTabFilter === 'all'
                      ? 'bg-[#3A2D1F] text-white shadow-xs font-bold'
                      : 'bg-[#F9F6F1] text-[#3A2D1F] hover:bg-[#E8E2D9] border border-[#E8E2D9]'
                  }`}
                >
                  Tous les modèles ({products.length})
                </button>
                <button
                  onClick={() => setActiveTabFilter('bestseller')}
                  className={`px-4 py-2 rounded-full transition-all shrink-0 cursor-pointer ${
                    activeTabFilter === 'bestseller'
                      ? 'bg-[#3A2D1F] text-white shadow-xs font-bold'
                      : 'bg-[#F9F6F1] text-[#3A2D1F] hover:bg-[#E8E2D9] border border-[#E8E2D9]'
                  }`}
                >
                  ★ Best-Sellers
                </button>
                <button
                  onClick={() => setActiveTabFilter('nouveautes')}
                  className={`px-4 py-2 rounded-full transition-all shrink-0 cursor-pointer ${
                    activeTabFilter === 'nouveautes'
                      ? 'bg-[#3A2D1F] text-white shadow-xs font-bold'
                      : 'bg-[#F9F6F1] text-[#3A2D1F] hover:bg-[#E8E2D9] border border-[#E8E2D9]'
                  }`}
                >
                  Nouveautés
                </button>
                <button
                  onClick={() => setActiveTabFilter('promo')}
                  className={`px-4 py-2 rounded-full transition-all shrink-0 cursor-pointer ${
                    activeTabFilter === 'promo'
                      ? 'bg-[#3A2D1F] text-white shadow-xs font-bold'
                      : 'bg-[#F9F6F1] text-[#3A2D1F] hover:bg-[#E8E2D9] border border-[#E8E2D9]'
                  }`}
                >
                  Promotions %
                </button>
              </div>
            </div>

            {/* Active Filters Bar */}
            {(selectedCategory !== 'all' || searchQuery) && (
              <div className="flex items-center gap-2 text-xs bg-[#F9F6F1] p-3 rounded-sm border border-[#E8E2D9]">
                <Filter className="w-4 h-4 text-[#8B5E3C]" />
                <span className="text-[#2D2926]">
                  Filtres actifs: {selectedCategory !== 'all' && <strong className="text-[#8B5E3C]">Catégorie ({selectedCategory})</strong>}{' '}
                  {searchQuery && <strong className="text-[#8B5E3C]">Recherche ("{searchQuery}")</strong>}
                </span>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="ml-auto text-[#8B5E3C] font-bold uppercase tracking-wider text-[10px] hover:underline cursor-pointer"
                >
                  Effacer les filtres
                </button>
              </div>
            )}

            {/* Product Cards Grid */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-3xl border border-stone-200 space-y-3">
                <p className="text-stone-500 font-light text-base">Aucun produit ne correspond à votre recherche.</p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                    setActiveTabFilter('all');
                  }}
                  className="px-6 py-2.5 bg-amber-800 text-white rounded-full text-xs font-bold shadow-md hover:bg-amber-900"
                >
                  Voir toute la collection
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpenDetail={(p) => setDetailProduct(p)}
                    onAddToCart={(p, e) => {
                      e.stopPropagation();
                      handleAddToCart(p);
                    }}
                    onExpressOrder={(p, e) => {
                      e.stopPropagation();
                      handleOpenExpressCheckout(p);
                    }}
                  />
                ))}
              </div>
            )}

          </div>
        </section>

        {/* Why Choose Us Section */}
        <WhyUsSection />

        {/* Instagram Feed Section */}
        <InstagramSection />

        {/* FAQ Accordion Section */}
        <FAQSection />

      </main>

      {/* Footer */}
      <Footer
        onOpenLegal={(tab) => setLegalModalTab(tab)}
        onOpenAdmin={() => setAdminOpen(true)}
        onSelectCategory={(slug) => {
          setSelectedCategory(slug);
          document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Floating WhatsApp Chat Button */}
      <WhatsAppFloatingButton whatsappNumber={settings.whatsappNumber} />

      {/* Sticky Mobile Buy Bar if viewing product detail */}
      {detailProduct && (
        <StickyMobileBuyBar
          product={detailProduct}
          onExpressOrder={() => handleOpenExpressCheckout(detailProduct)}
          onAddToCart={() => handleAddToCart(detailProduct)}
        />
      )}

      {/* Modals & Drawers */}

      {/* Product Detail Modal */}
      {detailProduct && (
        <ProductDetailModal
          product={detailProduct}
          onClose={() => setDetailProduct(null)}
          onAddToCart={(p, color, size, qty) => {
            handleAddToCart(p, color, size, qty);
          }}
          onDirectCheckout={(p, color, size, qty) => {
            handleOpenExpressCheckout(p, color, size, qty);
          }}
          allProducts={products}
          onSelectProduct={(p) => setDetailProduct(p)}
        />
      )}

      {/* Express Cash On Delivery Checkout Modal */}
      {checkoutModalOpen && (
        <ExpressCODCheckoutModal
          singleProduct={checkoutSingleProduct}
          cartItems={checkoutSingleProduct ? undefined : cartItems}
          shippingConfigs={shippingConfigs}
          defaultShippingFee={settings.defaultShippingFee}
          freeShippingThreshold={settings.freeShippingThreshold}
          onClose={() => setCheckoutModalOpen(false)}
          onOrderSuccess={handleOrderSuccess}
        />
      )}

      {/* Order Confirmation Screen */}
      {completedOrder && (
        <OrderConfirmationModal
          order={completedOrder}
          whatsappNumber={settings.whatsappNumber}
          onClose={() => setCompletedOrder(null)}
        />
      )}

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => handleOpenExpressCheckout()}
        freeShippingThreshold={settings.freeShippingThreshold}
      />

      {/* Admin Dashboard */}
      {adminOpen && <AdminDashboard onClose={() => setAdminOpen(false)} />}

      {/* Legal Pages Modal */}
      {legalModalTab && (
        <LegalPagesModal initialTab={legalModalTab} onClose={() => setLegalModalTab(null)} />
      )}

    </div>
  );
}
