import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, Shield, Phone, Sparkles } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAdmin: () => void;
  onSelectCategory: (catSlug: string) => void;
  onSearch: (term: string) => void;
  currentLanguage: 'FR' | 'DAR' | 'AR';
  onChangeLanguage: (lang: 'FR' | 'DAR' | 'AR') => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onOpenAdmin,
  onSelectCategory,
  onSearch,
  currentLanguage,
  onChangeLanguage,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm);
    setSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#E8E2D9] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#4A3B2C] hover:bg-[#F9F6F1] transition-colors"
            aria-label="Menu Mobile"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Desktop Navigation Left */}
          <nav className="hidden lg:flex items-center gap-8 text-[11px] uppercase tracking-widest font-semibold text-[#6B5E4C]">
            <button
              onClick={() => {
                onSelectCategory('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#8B5E3C] transition-colors py-1 border-b-2 border-transparent hover:border-[#8B5E3C]"
            >
              Accueil
            </button>

            <button
              onClick={() => {
                onSelectCategory('all');
                document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-[#8B5E3C] transition-colors py-1 border-b-2 border-transparent hover:border-[#8B5E3C]"
            >
              Boutique
            </button>

            <button
              onClick={() => {
                onSelectCategory('nouveautes');
                document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-[#8B5E3C] transition-colors py-1 flex items-center gap-1 text-[#8B5E3C]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#8B5E3C]" />
              Nouveautés
            </button>
          </nav>

          {/* Brand Logo Treatment Centered / Distinctive */}
          <div className="text-center">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onSelectCategory('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group inline-flex flex-col items-center"
            >
              <h1 className="text-2xl font-serif tracking-tight leading-none text-[#4A3B2C] italic font-bold group-hover:text-[#8B5E3C] transition-colors">
                Linens Home
              </h1>
              <p className="text-[10px] uppercase tracking-[0.2em] mt-1 font-semibold text-[#8B5E3C]">
                Linge de Maison
              </p>
            </a>
          </div>

          {/* Right Navigation & Actions */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              onClick={() => {
                document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hidden lg:block text-[11px] uppercase tracking-widest font-semibold text-[#6B5E4C] hover:text-[#8B5E3C] transition-colors"
            >
              À Propos
            </button>

            {/* Search Button */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-[#4A3B2C] hover:text-[#8B5E3C] hover:bg-[#F9F6F1] rounded-full transition-colors"
              title="Rechercher un produit"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Language Selector */}
            <div className="hidden sm:flex items-center bg-[#F9F6F1] border border-[#E8E2D9] rounded-full p-0.5 text-[10px] font-bold text-[#6B5E4C]">
              <button
                onClick={() => onChangeLanguage('FR')}
                className={`px-2 py-0.5 rounded-full transition-all ${
                  currentLanguage === 'FR' ? 'bg-[#3A2D1F] text-white shadow-xs' : 'hover:text-[#3A2D1F]'
                }`}
              >
                FR
              </button>
              <button
                onClick={() => onChangeLanguage('DAR')}
                className={`px-2 py-0.5 rounded-full transition-all ${
                  currentLanguage === 'DAR' ? 'bg-[#3A2D1F] text-white shadow-xs' : 'hover:text-[#3A2D1F]'
                }`}
                title="Moroccan Darija"
              >
                دارجة
              </button>
            </div>

            {/* Espace Admin Button */}
            <button
              onClick={onOpenAdmin}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-[10px] uppercase tracking-wider font-bold text-[#4A3B2C] bg-[#F9F6F1] border border-[#E8E2D9] hover:border-[#8B5E3C] rounded-full transition-all"
              title="Espace Admin"
            >
              <Shield className="w-3.5 h-3.5 text-[#8B5E3C]" />
              <span>Admin</span>
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 bg-[#3A2D1F] text-white rounded-full hover:bg-[#8B5E3C] transition-all shadow-xs flex items-center gap-2 group cursor-pointer"
              aria-label="Mon Panier"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-105 transition-transform" />
              <span className="hidden md:inline text-xs font-semibold pr-1 uppercase tracking-widest">Panier</span>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#8B5E3C] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Live Search Input Bar overlay */}
        {searchOpen && (
          <form onSubmit={handleSearchSubmit} className="py-3 px-1 border-t border-[#E8E2D9] animate-fadeIn">
            <div className="relative max-w-2xl mx-auto flex items-center">
              <Search className="absolute left-3.5 w-5 h-5 text-[#8B5E3C]" />
              <input
                type="text"
                placeholder="Rechercher: draps, housse de couette, serviettes, lin, satin..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
                className="w-full pl-11 pr-24 py-2.5 bg-[#F9F6F1] border border-[#E8E2D9] rounded-full text-xs text-[#2D2926] placeholder-[#8B5E3C]/60 focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]"
              />
              <button
                type="submit"
                className="absolute right-1.5 px-4 py-1.5 bg-[#3A2D1F] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#8B5E3C] transition-colors"
              >
                Chercher
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-stone-50 px-4 pt-4 pb-6 space-y-4 animate-fadeIn">
          <nav className="flex flex-col space-y-3 font-medium text-stone-800">
            <button
              onClick={() => {
                onSelectCategory('all');
                setMobileMenuOpen(false);
              }}
              className="text-left py-2 px-3 rounded-lg hover:bg-stone-200/60"
            >
              🏠 Accueil
            </button>
            <button
              onClick={() => {
                onSelectCategory('all');
                setMobileMenuOpen(false);
                document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-left py-2 px-3 rounded-lg hover:bg-stone-200/60"
            >
              🛍️ Toute la Boutique
            </button>
            <button
              onClick={() => {
                onSelectCategory('nouveautes');
                setMobileMenuOpen(false);
                document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-left py-2 px-3 rounded-lg hover:bg-stone-200/60 text-amber-900 font-semibold"
            >
              ✨ Nouveautés & Promos
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-left py-2 px-3 rounded-lg hover:bg-stone-200/60"
            >
              📜 Notre Histoire
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                document.getElementById('faq-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-left py-2 px-3 rounded-lg hover:bg-stone-200/60"
            >
              ❓ Foire aux Questions
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="text-left py-2 px-3 rounded-lg bg-stone-200 font-semibold text-amber-900 flex items-center justify-between"
            >
              <span>⚙️ Espace Administration</span>
              <span className="text-[10px] bg-amber-800 text-white px-2 py-0.5 rounded-full">Commandes</span>
            </button>
          </nav>

          <div className="pt-2 border-t border-stone-200 flex items-center justify-between text-xs text-stone-600">
            <div className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-amber-700" />
              <span>Commande par WhatsApp</span>
            </div>
            <a
              href="https://wa.me/212661000000"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full"
            >
              +212 6 61 00 00 00
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
