import React from 'react';
import { Product } from '../types';
import { Zap, ShoppingBag } from 'lucide-react';

interface StickyMobileBuyBarProps {
  product: Product;
  onExpressOrder: () => void;
  onAddToCart: () => void;
}

export const StickyMobileBuyBar: React.FC<StickyMobileBuyBarProps> = ({
  product,
  onExpressOrder,
  onAddToCart,
}) => {
  return (
    <div className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-[#FDFBF7]/95 backdrop-blur-md border-t border-[#E8E2D9] p-3 shadow-xl flex items-center justify-between gap-2 animate-fadeIn">
      <div>
        <span className="text-[10px] text-[#8B5E3C] uppercase tracking-wider font-bold block">Prix COD</span>
        <span className="font-serif font-bold text-[#3A2D1F] text-lg">
          {product.price} <span className="text-xs">DH</span>
        </span>
      </div>

      <div className="flex items-center gap-2 flex-1 max-w-[240px]">
        <button
          onClick={onAddToCart}
          className="p-3 bg-[#F9F6F1] hover:bg-[#E8E2D9] text-[#3A2D1F] rounded-sm font-bold text-xs border border-[#E8E2D9] cursor-pointer"
          title="Panier"
        >
          <ShoppingBag className="w-4 h-4 text-[#8B5E3C]" />
        </button>

        <button
          onClick={onExpressOrder}
          className="flex-1 py-3 px-3 bg-[#3A2D1F] hover:bg-[#2D2926] text-white rounded-sm font-bold text-[10px] uppercase tracking-[0.15em] shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
          <span>Acheter (COD)</span>
        </button>
      </div>
    </div>
  );
};
