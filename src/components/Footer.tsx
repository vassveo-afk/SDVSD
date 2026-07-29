import React from 'react';
import { Instagram, Phone, Truck, ShieldCheck, MapPin, Heart } from 'lucide-react';

interface FooterProps {
  onOpenLegal: (tab: 'cgv' | 'delivery' | 'privacy') => void;
  onOpenAdmin: () => void;
  onSelectCategory: (slug: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenLegal,
  onOpenAdmin,
  onSelectCategory,
}) => {
  return (
    <footer className="bg-[#2D2926] text-[#D6CDC1] pt-16 pb-12 border-t border-[#3A2D1F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-col items-start">
              <span className="text-2xl font-serif italic font-bold text-white tracking-tight">
                Linens Home
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#8B5E3C] font-semibold">
                Linge de Maison – Maroc
              </span>
            </div>
            <p className="text-xs text-[#A89D8E] font-light leading-relaxed max-w-sm">
              Votre référence marocaine de linge de maison d exception. Satin de coton peigné 300 TC, lin lavé, coton égyptien et créations artisanales pour embellir vos nuits et votre intérieur.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/linenshome.lingedemaison/"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#3A2D1F] border border-[#4A3B2C] hover:border-[#8B5E3C] hover:text-white flex items-center justify-center transition-colors text-[#D6CDC1]"
                title="Instagram @linenshome.lingedemaison"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/212661000000"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#3A2D1F] border border-[#4A3B2C] hover:border-emerald-500 hover:text-emerald-300 flex items-center justify-center transition-colors text-[#D6CDC1]"
                title="WhatsApp Support"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Boutique Categories Col */}
          <div className="space-y-3">
            <h4 className="font-serif italic font-bold text-white text-sm">Nos Collections</h4>
            <ul className="space-y-2 text-xs text-[#A89D8E] font-light">
              <li>
                <button
                  onClick={() => onSelectCategory('linge-de-lit')}
                  className="hover:text-amber-200 transition-colors"
                >
                  Linge de Lit Royal
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('housses-de-couette')}
                  className="hover:text-amber-200 transition-colors"
                >
                  Housses de Couette
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('serviettes')}
                  className="hover:text-amber-200 transition-colors"
                >
                  Serviettes & Peignoirs
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('couvertures')}
                  className="hover:text-amber-200 transition-colors"
                >
                  Plaids & Couvertures
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('taies-d-oreiller')}
                  className="hover:text-amber-200 transition-colors"
                >
                  Taies d Oreiller Satin
                </button>
              </li>
            </ul>
          </div>

          {/* Delivery Cities Col */}
          <div className="space-y-3">
            <h4 className="font-serif italic font-bold text-white text-sm">Livraison Maroc 🇲🇦</h4>
            <p className="text-xs text-[#A89D8E] font-light leading-relaxed">
              Casablanca, Rabat, Salé, Tanger, Marrakech, Fès, Meknès, Agadir, Oujda, Kenitra, El Jadida, Safi, Tétouan, Mohammedia & toutes les villes du Royaume.
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs text-amber-200 font-bold pt-1">
              <Truck className="w-4 h-4 text-[#8B5E3C]" />
              <span>Paiement à la livraison (COD)</span>
            </div>
          </div>

          {/* Legal Links Col */}
          <div className="space-y-3">
            <h4 className="font-serif italic font-bold text-white text-sm">Informations</h4>
            <ul className="space-y-2 text-xs text-[#A89D8E] font-light">
              <li>
                <button onClick={() => onOpenLegal('cgv')} className="hover:text-amber-200 transition-colors">
                  Conditions Générales de Vente
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('delivery')} className="hover:text-amber-200 transition-colors">
                  Livraison & Retours au Maroc
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('privacy')} className="hover:text-amber-200 transition-colors">
                  Politique de Confidentialité
                </button>
              </li>
              <li>
                <button onClick={onOpenAdmin} className="text-[#8B5E3C] font-bold hover:underline">
                  ⚙️ Espace Administration
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#3A2D1F] flex flex-col sm:flex-row items-center justify-between text-xs text-[#A89D8E] font-light gap-4">
          <p>© 2026 Linens Home – Linge de Maison Maroc. Tous droits réservés.</p>
          <div className="flex items-center gap-1 text-[#D6CDC1]">
            <span>Conçu avec</span>
            <Heart className="w-3.5 h-3.5 text-[#8B5E3C] fill-[#8B5E3C]" />
            <span>pour nos clients au Maroc</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
