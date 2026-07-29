import React, { useState } from 'react';
import { CartItem, CityShippingConfig, Order, Product, ProductColor, ProductSize } from '../types';
import { X, CheckCircle, Truck, ShieldCheck, ArrowRight, AlertCircle, Phone, MapPin, User, MessageSquare } from 'lucide-react';

interface ExpressCODCheckoutModalProps {
  singleProduct?: {
    product: Product;
    color: ProductColor;
    size: ProductSize;
    quantity: number;
  };
  cartItems?: CartItem[];
  shippingConfigs: CityShippingConfig[];
  defaultShippingFee: number;
  freeShippingThreshold: number;
  onClose: () => void;
  onOrderSuccess: (order: Order) => void;
}

export const ExpressCODCheckoutModal: React.FC<ExpressCODCheckoutModalProps> = ({
  singleProduct,
  cartItems = [],
  shippingConfigs,
  defaultShippingFee,
  freeShippingThreshold,
  onClose,
  onOrderSuccess,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [sameWhatsapp, setSameWhatsapp] = useState(true);
  const [whatsapp, setWhatsapp] = useState('');
  const [city, setCity] = useState('Casablanca');
  const [address, setAddress] = useState('');
  const [district, setDistrict] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Prepare items list
  const checkoutItems = singleProduct
    ? [
        {
          productId: singleProduct.product.id,
          productName: singleProduct.product.name,
          variantColor: singleProduct.color.name,
          variantSize: singleProduct.size.name,
          quantity: singleProduct.quantity,
          unitPrice: singleProduct.product.price,
          image: singleProduct.product.images[0],
        },
      ]
    : cartItems.map((ci) => ({
        productId: ci.product.id,
        productName: ci.product.name,
        variantColor: ci.selectedColor.name,
        variantSize: ci.selectedSize.name,
        quantity: ci.quantity,
        unitPrice: ci.product.price,
        image: ci.product.images[0],
      }));

  const subtotal = checkoutItems.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);

  // Find shipping fee for selected city
  const matchedCityConfig = shippingConfigs.find(
    (c) => c.city.toLowerCase() === city.toLowerCase()
  );
  const baseShippingFee = matchedCityConfig ? matchedCityConfig.fee : defaultShippingFee;
  const shippingFee = subtotal >= freeShippingThreshold ? 0 : baseShippingFee;
  const total = subtotal + shippingFee;

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!customerName.trim()) {
      setErrorMessage('Veuillez saisir votre nom complet.');
      return;
    }

    if (!phone.trim() || phone.replace(/\D/g, '').length < 9) {
      setErrorMessage('Veuillez saisir un numéro de téléphone marocain valide (ex: 06 61 00 00 00).');
      return;
    }

    if (!address.trim()) {
      setErrorMessage('Veuillez indiquer votre adresse de livraison.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          whatsapp: sameWhatsapp ? phone : whatsapp,
          city,
          address,
          district,
          notes,
          items: checkoutItems,
          source: 'Site Web (COD Express)',
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        onOrderSuccess(data.order);
      } else {
        setErrorMessage(data.error || 'Impossible d enregistrer la commande. Veuillez réespayer.');
      }
    } catch (err) {
      console.error('Error submitting COD order:', err);
      setErrorMessage('Erreur de connexion. Vérifiez votre réseau puis réessayez.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#2D2926]/80 backdrop-blur-md flex justify-center items-center p-3 sm:p-6 animate-fadeIn">
      <div className="relative bg-[#FDFBF7] w-full max-w-2xl rounded-sm shadow-2xl border border-[#E8E2D9] overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-[#3A2D1F] text-white p-5 flex items-center justify-between border-b border-[#2D2926]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#8B5E3C] flex items-center justify-center text-white">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif italic font-bold text-lg text-white">Commande Rapide (COD)</h2>
              <p className="text-xs text-[#D6CDC1] font-light">Paiement en espèces à la livraison au Maroc 🇲🇦</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#4A3B2C] hover:bg-[#8B5E3C] text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmitOrder} className="overflow-y-auto p-5 sm:p-6 space-y-6">
          
          {/* Error Banner */}
          {errorMessage && (
            <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-800 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Items Summary Card */}
          <div className="bg-[#F9F6F1] p-4 border border-[#E8E2D9] space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8B5E3C] block">
              Articles commandés ({checkoutItems.reduce((acc, i) => acc + i.quantity, 0)})
            </span>

            <div className="divide-y divide-[#E8E2D9] max-h-40 overflow-y-auto">
              {checkoutItems.map((item, idx) => (
                <div key={idx} className="py-2 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <img src={item.image} alt="" className="w-10 h-10 object-cover border border-[#E8E2D9]" />
                    <div>
                      <h4 className="font-bold text-[#3A2D1F] line-clamp-1">{item.productName}</h4>
                      <p className="text-[11px] text-[#6B5E4C]">
                        {item.variantColor} • {item.variantSize} x{item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text-[#3A2D1F] font-serif">{item.unitPrice * item.quantity} DH</span>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Details Form */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#3A2D1F] flex items-center gap-2 border-b border-[#E8E2D9] pb-2">
              <User className="w-4 h-4 text-[#8B5E3C]" />
              <span>Informations de Livraison</span>
            </h3>

            {/* Nom Complet */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3A2D1F] mb-1">
                Nom Complet *
              </label>
              <input
                type="text"
                required
                placeholder="Ex: Fatima Zohra Bennani"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-[#E8E2D9] rounded-sm text-sm font-medium text-[#2D2926] placeholder-[#A89D8E] focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]"
              />
            </div>

            {/* Téléphone & WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#3A2D1F] mb-1 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-[#8B5E3C]" />
                  <span>Numéro de Téléphone *</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="06 61 00 00 00"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-[#E8E2D9] rounded-sm text-sm font-medium text-[#2D2926] placeholder-[#A89D8E] focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#3A2D1F] mb-1">
                  Confirmation WhatsApp
                </label>
                <div className="flex items-center pt-2">
                  <input
                    type="checkbox"
                    id="sameWhatsapp"
                    checked={sameWhatsapp}
                    onChange={(e) => setSameWhatsapp(e.target.checked)}
                    className="w-4 h-4 text-[#8B5E3C] border-[#E8E2D9] focus:ring-[#8B5E3C]"
                  />
                  <label htmlFor="sameWhatsapp" className="ml-2 text-xs text-[#6B5E4C] font-medium">
                    Même numéro que le téléphone
                  </label>
                </div>
              </div>
            </div>

            {!sameWhatsapp && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#3A2D1F] mb-1">
                  Numéro WhatsApp
                </label>
                <input
                  type="tel"
                  placeholder="06 XX XX XX XX"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-[#E8E2D9] rounded-sm text-sm font-medium text-[#2D2926] focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]"
                />
              </div>
            )}

            {/* Ville */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3A2D1F] mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#8B5E3C]" />
                <span>Ville de Livraison au Maroc *</span>
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-[#E8E2D9] rounded-sm text-sm font-medium text-[#2D2926] focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]"
              >
                {shippingConfigs.map((cfg, i) => (
                  <option key={i} value={cfg.city}>
                    {cfg.city} ({cfg.fee} DH • {cfg.deliveryEstimateDays})
                  </option>
                ))}
              </select>
            </div>

            {/* Adresse & Quartier */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#3A2D1F] mb-1">
                  Adresse Complète (Rue, Immeuble, Numéro) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Boulevard d Anfa, Résidence Yasmina Appt 4"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-[#E8E2D9] rounded-sm text-sm font-medium text-[#2D2926] placeholder-[#A89D8E] focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#3A2D1F] mb-1">
                  Quartier / Secteur
                </label>
                <input
                  type="text"
                  placeholder="Ex: Anfa / Maârif"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-[#E8E2D9] rounded-sm text-sm font-medium text-[#2D2926] placeholder-[#A89D8E] focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]"
                />
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3A2D1F] mb-1">
                Note de commande (Optionnel)
              </label>
              <input
                type="text"
                placeholder="Ex: Veuillez m appeler 30min avant la livraison"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-[#E8E2D9] rounded-sm text-xs text-[#2D2926] placeholder-[#A89D8E] focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]"
              />
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="bg-[#F9F6F1] p-4 border border-[#E8E2D9] space-y-2 text-xs">
            <div className="flex justify-between text-[#6B5E4C]">
              <span>Sous-total articles</span>
              <span className="font-bold text-[#3A2D1F] font-serif">{subtotal} DH</span>
            </div>

            <div className="flex justify-between text-[#6B5E4C]">
              <span>Frais de livraison ({city})</span>
              <span className="font-bold text-[#3A2D1F]">
                {shippingFee === 0 ? <strong className="text-[#2D4F1E] font-bold">GRATUIT 🚚</strong> : `${shippingFee} DH`}
              </span>
            </div>

            <div className="pt-2 border-t border-[#E8E2D9] flex justify-between items-baseline text-[#3A2D1F]">
              <span className="font-serif italic font-bold text-sm">Total à payer à la livraison</span>
              <span className="text-2xl font-serif font-bold text-[#8B5E3C]">{total} DH</span>
            </div>
            
            <p className="text-[11px] text-[#6B5E4C] font-light italic text-center pt-1">
              "Vous payez en espèces au livreur uniquement lorsque vous recevez votre colis."
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 px-6 bg-[#2D4F1E] hover:bg-[#233f17] disabled:bg-[#A89D8E] text-white rounded-sm font-bold text-xs uppercase tracking-[0.2em] transition-all shadow-md flex items-center justify-center gap-3 cursor-pointer"
          >
            {isSubmitting ? (
              <span>Enregistrement en cours...</span>
            ) : (
              <>
                <CheckCircle className="w-5 h-5 text-emerald-300" />
                <span>Valider ma commande ({total} DH)</span>
              </>
            )}
          </button>

        </form>
      </div>
    </div>
  );
};
