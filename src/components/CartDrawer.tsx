import React from 'react';
import { CartItem } from '../types';
import { X, Trash2, Plus, Minus, ShoppingBag, Truck, Zap } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onProceedToCheckout: () => void;
  freeShippingThreshold: number;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  freeShippingThreshold,
}) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#2D2926]/70 backdrop-blur-xs animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FDFBF7] shadow-2xl flex flex-col justify-between border-l border-[#E8E2D9]">
          
          {/* Header */}
          <div className="p-5 border-b border-[#E8E2D9] bg-[#F9F6F1] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#8B5E3C]" />
              <h2 className="font-serif italic font-bold text-lg text-[#3A2D1F]">Votre Panier</h2>
              <span className="text-[10px] bg-amber-100/80 text-[#8B5E3C] font-bold px-2.5 py-0.5 rounded-sm uppercase tracking-wider">
                {cartItems.reduce((acc, i) => acc + i.quantity, 0)} articles
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-[#E8E2D9] text-[#3A2D1F] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Bar */}
          <div className="bg-[#F9F6F1] px-5 py-3 border-b border-[#E8E2D9] text-xs">
            {remainingForFreeShipping > 0 ? (
              <div className="space-y-1.5">
                <div className="flex justify-between font-medium text-[#3A2D1F]">
                  <span>Livraison Gratuite dès {freeShippingThreshold} DH</span>
                  <strong className="text-[#8B5E3C]">Encore {remainingForFreeShipping} DH</strong>
                </div>
                <div className="w-full h-1.5 bg-[#E8E2D9] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#8B5E3C] transition-all duration-500"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 font-bold text-[#2D4F1E]">
                <Truck className="w-4 h-4 text-[#2D4F1E]" />
                <span>🎉 Bravo ! Vous bénéficiez de la LIVRAISON GRATUITE partout au Maroc !</span>
              </div>
            )}
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 divide-y divide-[#E8E2D9]">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <ShoppingBag className="w-16 h-16 text-[#A89D8E] mx-auto stroke-1" />
                <p className="text-xs text-[#6B5E4C] font-light">Votre panier est actuellement vide.</p>
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-[#3A2D1F] text-white rounded-sm text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#8B5E3C] transition-colors cursor-pointer"
                >
                  Découvrir les produits
                </button>
              </div>
            ) : (
              cartItems.map((item, idx) => (
                <div key={idx} className="pt-4 first:pt-0 flex gap-4">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-20 rounded-sm object-cover border border-[#E8E2D9] shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-serif italic font-bold text-[#3A2D1F] text-sm line-clamp-1">
                          {item.product.name}
                        </h3>
                        <button
                          onClick={() => onRemoveItem(idx)}
                          className="text-[#A89D8E] hover:text-red-600 transition-colors p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-[11px] text-[#6B5E4C] mt-0.5">
                        {item.selectedColor.name} • {item.selectedSize.name}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-[#E8E2D9] rounded-sm bg-[#F9F6F1]">
                        <button
                          onClick={() => onUpdateQuantity(idx, Math.max(1, item.quantity - 1))}
                          className="p-1 text-[#3A2D1F] hover:bg-[#E8E2D9] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold font-serif">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                          className="p-1 text-[#3A2D1F] hover:bg-[#E8E2D9] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-serif font-bold text-[#3A2D1F] text-sm">
                        {item.product.price * item.quantity} DH
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Bar */}
          {cartItems.length > 0 && (
            <div className="p-5 border-t border-[#E8E2D9] bg-[#F9F6F1] space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#6B5E4C]">
                  <span>Sous-total</span>
                  <span className="font-bold text-[#3A2D1F] font-serif">{subtotal} DH</span>
                </div>
                <div className="flex justify-between text-[#6B5E4C]">
                  <span>Paiement</span>
                  <span className="font-bold text-[#2D4F1E]">À la livraison (COD)</span>
                </div>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="w-full py-4 bg-[#3A2D1F] hover:bg-[#2D2926] text-white rounded-sm font-bold text-xs uppercase tracking-[0.2em] shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
                <span>Valider ma commande ({subtotal} DH)</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
