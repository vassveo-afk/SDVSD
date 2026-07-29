import React from 'react';
import { Truck, ShieldCheck, PhoneCall } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-[#8B5E3C] text-white text-xs py-2 px-4 border-b border-[#724A2D]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1 sm:gap-4 text-center sm:text-left">
        <div className="flex items-center gap-2 font-medium tracking-widest uppercase text-[11px]">
          <Truck className="w-3.5 h-3.5 text-amber-200 animate-pulse shrink-0" />
          <span>
            Livraison partout au Maroc 🚚 | <strong className="text-amber-100 font-bold">Paiement à la livraison</strong>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-6 text-[10px] uppercase tracking-widest text-stone-100 font-medium">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-200" />
            <span>Satisfait ou Remboursé</span>
          </div>
          <div className="flex items-center gap-1.5">
            <PhoneCall className="w-3.5 h-3.5 text-amber-200" />
            <span>Support WhatsApp: +212 6 61 00 00 00</span>
          </div>
        </div>
      </div>
    </div>
  );
};
