import React from 'react';
import { ArrowRight, ShieldCheck, Truck, Star, Clock, CheckCircle2 } from 'lucide-react';

interface HeroSectionProps {
  onExploreClick: () => void;
  onExpressOrderClick: () => void;
  currentLanguage: 'FR' | 'DAR' | 'AR';
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreClick,
  onExpressOrderClick,
  currentLanguage,
}) => {
  return (
    <section className="relative bg-[#F9F6F1] text-[#2D2926] border-b border-[#E8E2D9] overflow-hidden">
      {/* Background Subtle Watermark */}
      <div className="absolute top-10 left-10 opacity-[0.04] font-serif text-[240px] leading-none pointer-events-none select-none text-[#3A2D1F]">
        LH
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Content */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 text-[#8B5E3C] text-xs font-bold tracking-[0.3em] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#8B5E3C] inline-block animate-pulse"></span>
              <span>
                {currentLanguage === 'DAR'
                  ? 'Collection Premium f l-Maghrib 🇲🇦'
                  : 'Collection Premium – Linens Home Maroc 🇲🇦'}
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#3A2D1F] leading-[1.12] italic font-bold">
              {currentLanguage === 'DAR' ? (
                <>
                  Le confort qui <br />
                  <span className="text-[#8B5E3C] not-italic">transforme votre maison.</span>
                </>
              ) : (
                <>
                  Le confort qui <br />
                  <span className="text-[#8B5E3C] not-italic">transforme votre maison.</span>
                </>
              )}
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-[#6B5E4C] font-light leading-relaxed max-w-xl">
              {currentLanguage === 'DAR'
                ? 'Découvrez notre sélection de linge de maison pensée pour apporter douceur et élégance à votre intérieur. Paiement à la livraison.'
                : 'Découvrez notre sélection exclusive de linge de lit en satin de coton peigné, serviettes en coton égyptien et plaids artisanaux pensés pour apporter douceur et élégance à votre intérieur.'}
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="bg-[#3A2D1F] text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#8B5E3C] transition-colors shadow-md flex items-center justify-center gap-3 cursor-pointer"
              >
                <span>Découvrir la collection</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onExpressOrderClick}
                className="border border-[#3A2D1F] text-[#3A2D1F] bg-white/80 hover:bg-[#3A2D1F] hover:text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 text-[#8B5E3C] group-hover:text-white" />
                <span>Paiement à la livraison</span>
              </button>
            </div>

            {/* Social Trust Bar */}
            <div className="pt-6 flex items-center gap-4">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-[#F9F6F1] bg-[url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80')] bg-cover"></div>
                <div className="w-10 h-10 rounded-full border-2 border-[#F9F6F1] bg-[url('https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80')] bg-cover"></div>
                <div className="w-10 h-10 rounded-full border-2 border-[#F9F6F1] bg-[url('https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80')] bg-cover"></div>
              </div>
              <div>
                <p className="text-[10px] text-[#6B5E4C] font-bold tracking-widest uppercase">
                  +2,500 Clientes Satisfaites au Maroc
                </p>
                <div className="flex items-center gap-1 text-[#8B5E3C] text-xs">
                  <span>★★★★★</span>
                  <span className="text-[10px] text-[#6B5E4C] font-normal ml-1">4.9/5 satisfaction client</span>
                </div>
              </div>
            </div>

          </div>

          {/* Featured Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="bg-white p-6 border border-[#E8E2D9] shadow-xl space-y-5 rounded-sm">
              
              <div className="relative aspect-4/3 overflow-hidden bg-[#F9F6F1]">
                <img
                  src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80"
                  alt="Parure Satin Linens Home"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 bg-[#8B5E3C] text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1">
                  Coup de Cœur
                </span>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#8B5E3C] font-bold block mb-0.5">
                  Linge de Lit Royal
                </span>
                <h3 className="text-xl font-serif italic text-[#3A2D1F] font-bold">
                  Parure Satin de Coton Peigné 300 TC
                </h3>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="text-2xl font-serif font-bold text-[#2D2926]">850 DH</span>
                  <span className="text-sm text-[#A89D8E] line-through">1 100 DH</span>
                  <span className="text-xs text-[#2D4F1E] font-bold ml-auto bg-[#E2EEDD] px-2 py-0.5 rounded-sm">
                    Stock Limité 🇲🇦
                  </span>
                </div>
              </div>

              {/* Quick Cash-on-delivery Order Box */}
              <div className="p-4 bg-[#FDFBF7] border border-[#E8E2D9] rounded-sm space-y-3">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#8B5E3C]">
                  <span>Commander en 1-Clic (Paiement Cash)</span>
                  <Truck className="w-4 h-4" />
                </div>
                <button
                  onClick={onExpressOrderClick}
                  className="w-full bg-[#2D4F1E] hover:bg-[#233f17] text-white py-3.5 text-xs font-bold uppercase tracking-[0.2em] transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  <span>Commander Cash on Delivery</span>
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
