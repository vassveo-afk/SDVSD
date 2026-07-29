import React from 'react';
import { Order } from '../types';
import { CheckCircle2, MessageCircle, Truck, Copy, PhoneCall, Sparkles, X } from 'lucide-react';

interface OrderConfirmationModalProps {
  order: Order;
  whatsappNumber: string;
  onClose: () => void;
}

export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({
  order,
  whatsappNumber,
  onClose,
}) => {
  // Generate WhatsApp pre-filled text
  const itemsText = order.items
    .map((i) => `• ${i.productName} (${i.variantColor}, ${i.variantSize}) x${i.quantity}`)
    .join('\n');

  const waMessage = `Salam Linens Home! Je confirme ma commande sur votre site:
📌 N° Commande: ${order.id}
👤 Nom: ${order.customerName}
📞 Téléphone: ${order.phone}
📍 Ville: ${order.city}
🏠 Adresse: ${order.address}
🛍️ Produits:
${itemsText}
💰 Total à payer à la livraison: ${order.total} DH`;

  const waLink = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    waMessage
  )}`;

  const handleCopySummary = () => {
    navigator.clipboard.writeText(waMessage);
    alert('Résumé de commande copié dans le presse-papier !');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#2D2926]/80 backdrop-blur-md flex justify-center items-center p-3 sm:p-6 animate-fadeIn">
      <div className="relative bg-[#FDFBF7] w-full max-w-xl rounded-sm shadow-2xl border border-[#E8E2D9] overflow-hidden my-auto p-6 sm:p-8 space-y-6 text-center">
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#E8E2D9] hover:bg-[#8B5E3C] hover:text-white text-[#3A2D1F] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Icon */}
        <div className="w-16 h-16 rounded-full bg-emerald-100/80 text-[#2D4F1E] flex items-center justify-center mx-auto shadow-inner animate-bounce">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        {/* Headlines */}
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-serif italic font-bold text-[#3A2D1F]">
            Merci pour votre commande ❤️
          </h2>
          <p className="text-xs sm:text-sm text-[#6B5E4C] font-light">
            Votre commande a bien été enregistrée sous le numéro:
          </p>
          <div className="inline-block bg-[#8B5E3C] text-white font-bold text-base px-4 py-1.5 rounded-sm tracking-wider">
            {order.id}
          </div>
        </div>

        {/* Details Box */}
        <div className="bg-[#F9F6F1] rounded-sm p-4 text-left border border-[#E8E2D9] space-y-3 text-xs">
          <div className="flex justify-between items-center pb-2 border-b border-[#E8E2D9]">
            <span className="text-[#6B5E4C] font-medium">Client</span>
            <span className="font-bold text-[#3A2D1F]">{order.customerName}</span>
          </div>

          <div className="flex justify-between items-center pb-2 border-b border-[#E8E2D9]">
            <span className="text-[#6B5E4C] font-medium">Téléphone</span>
            <span className="font-bold text-[#3A2D1F]">{order.phone}</span>
          </div>

          <div className="flex justify-between items-center pb-2 border-b border-[#E8E2D9]">
            <span className="text-[#6B5E4C] font-medium">Ville de Livraison</span>
            <span className="font-bold text-[#3A2D1F]">{order.city}</span>
          </div>

          <div className="flex justify-between items-center pb-2 border-b border-[#E8E2D9]">
            <span className="text-[#6B5E4C] font-medium">Adresse</span>
            <span className="font-bold text-[#3A2D1F] text-right max-w-[200px] truncate">{order.address}</span>
          </div>

          <div className="flex justify-between items-baseline pt-1 text-sm font-bold text-[#3A2D1F]">
            <span className="font-serif italic">Montant Total (COD)</span>
            <span className="text-lg text-[#8B5E3C] font-serif">{order.total} DH</span>
          </div>
        </div>

        {/* WhatsApp Fast Confirmation CTA */}
        <div className="space-y-3 pt-2">
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="w-full py-4 px-6 bg-[#2D4F1E] hover:bg-[#233f17] text-white rounded-sm font-bold text-xs uppercase tracking-[0.2em] shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 text-emerald-300" />
            <span>Confirmer ma commande sur WhatsApp 💬</span>
          </a>

          <p className="text-xs text-[#6B5E4C] font-light">
            Un membre de notre équipe vous contactera également par téléphone sous peu pour valider l expédition.
          </p>
        </div>

        {/* Copy Order Summary Button */}
        <div className="flex items-center justify-center gap-2 text-xs text-[#6B5E4C]">
          <button
            onClick={handleCopySummary}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#E8E2D9] hover:bg-[#8B5E3C] hover:text-white text-[#3A2D1F] transition-colors cursor-pointer font-bold text-[10px] uppercase tracking-wider"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copier le détail de la commande</span>
          </button>
        </div>

      </div>
    </div>
  );
};
