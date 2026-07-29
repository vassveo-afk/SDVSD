import React, { useState } from 'react';
import { Product, ProductColor, ProductSize } from '../types';
import {
  X,
  Star,
  ShoppingBag,
  Zap,
  Truck,
  ShieldCheck,
  Check,
  ChevronRight,
  Plus,
  Minus,
  MessageCircle,
  Sparkles,
  Info,
} from 'lucide-react';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, color: ProductColor, size: ProductSize, quantity: number) => void;
  onDirectCheckout: (product: Product, color: ProductColor, size: ProductSize, quantity: number) => void;
  allProducts: Product[];
  onSelectProduct: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onDirectCheckout,
  allProducts,
  onSelectProduct,
}) => {
  const [selectedImage, setSelectedImage] = useState<string>(product.images[0] || '');
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0] || { name: 'Standard', hex: '#000000' });
  const [selectedSize, setSelectedSize] = useState<ProductSize>(product.sizes[0] || { name: 'Standard', inStock: true });
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'composition' | 'wash' | 'pack'>('desc');

  const discountPercent = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  // Frequently bought together item (e.g. duo taies or plaid)
  const bundleAddon = allProducts.find((p) => p.id !== product.id && p.price < 350) || allProducts[0];
  const [includeAddon, setIncludeAddon] = useState(false);

  const handleBuyNow = () => {
    onDirectCheckout(product, selectedColor, selectedSize, quantity);
  };

  const handleAddCart = () => {
    onAddToCart(product, selectedColor, selectedSize, quantity);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#2D2926]/80 backdrop-blur-sm flex justify-center items-start sm:p-4 md:p-6 animate-fadeIn">
      <div className="relative bg-[#FDFBF7] w-full max-w-5xl rounded-none sm:rounded-sm shadow-2xl border border-[#E8E2D9] overflow-hidden my-0 sm:my-8 max-h-[100vh] sm:max-h-[90vh] flex flex-col">
        
        {/* Top Sticky Bar */}
        <div className="sticky top-0 z-20 bg-[#F9F6F1] border-b border-[#E8E2D9] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8B5E3C] bg-amber-100/60 px-2.5 py-1 rounded-sm">
              {product.category}
            </span>
            <span className="text-xs text-[#6B5E4C] hidden sm:inline">• Paiement à la livraison 🇲🇦</span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#E8E2D9] hover:bg-[#8B5E3C] hover:text-white text-[#3A2D1F] transition-colors cursor-pointer"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-4 sm:p-8 space-y-10">
          
          {/* Main Product Showcase Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Gallery Column */}
            <div className="space-y-4">
              <div className="relative aspect-square rounded-sm overflow-hidden bg-[#F9F6F1] border border-[#E8E2D9] shadow-xs">
                <img
                  src={selectedImage || product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />

                {discountPercent > 0 && (
                  <span className="absolute top-4 left-4 bg-[#8B5E3C] text-white font-bold text-[10px] tracking-widest uppercase px-3 py-1 rounded-sm shadow-md">
                    -{discountPercent}% Promo
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-2">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(img)}
                      className={`relative w-20 h-20 rounded-sm overflow-hidden border transition-all shrink-0 cursor-pointer ${
                        selectedImage === img ? 'border-[#8B5E3C] scale-105 shadow-md' : 'border-[#E8E2D9] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              )}

              {/* Trust Callout */}
              <div className="bg-[#F9F6F1] rounded-sm p-4 border border-[#E8E2D9] space-y-2 text-xs text-[#2D2926]">
                <div className="flex items-center gap-2 font-bold text-[#3A2D1F]">
                  <ShieldCheck className="w-4 h-4 text-[#8B5E3C]" />
                  <span>Garantie Qualité Linens Home</span>
                </div>
                <p className="font-light text-[#6B5E4C]">
                  Chaque parure est contrôlée à la main. Si le produit ne correspond pas à vos attentes, vous pouvez le refuser directement auprès du livreur.
                </p>
              </div>
            </div>

            {/* Info & Purchase Form Column */}
            <div className="space-y-6">
              
              {/* Title & Rating */}
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#6B5E4C] mb-1">
                  <div className="flex items-center text-amber-600">
                    <Star className="w-4 h-4 fill-amber-500" />
                    <span className="ml-1 text-[#3A2D1F] font-bold">{product.rating}</span>
                  </div>
                  <span>({product.reviewCount} avis vérifiés au Maroc)</span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-serif italic font-bold text-[#3A2D1F] leading-tight">
                  {product.name}
                </h1>
                <p className="text-xs sm:text-sm text-[#6B5E4C] mt-1 font-light">{product.subtitle}</p>
              </div>

              {/* Pricing Box */}
              <div className="p-4 bg-[#F9F6F1] rounded-sm border border-[#E8E2D9] flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#8B5E3C] uppercase tracking-wider font-bold block">Prix Spécial Maroc</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-serif font-bold text-[#3A2D1F]">
                      {product.price} <span className="text-base font-medium">DH</span>
                    </span>
                    {product.compareAtPrice && (
                      <span className="text-sm text-[#A89D8E] line-through">
                        {product.compareAtPrice} DH
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#2D4F1E]/10 text-[#2D4F1E] text-[10px] font-bold tracking-wider uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2D4F1E] animate-ping"></span>
                    En Stock – Expédition 24h
                  </span>
                </div>
              </div>

              {/* Color Selector */}
              {product.colors && product.colors.length > 0 && (
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-[0.2em] text-[#3A2D1F] flex justify-between">
                    <span>Couleur: <strong className="text-[#8B5E3C]">{selectedColor.name}</strong></span>
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {product.colors.map((color, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedColor(color)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-sm border text-xs font-medium transition-all cursor-pointer ${
                          selectedColor.name === color.name
                            ? 'border-[#8B5E3C] bg-amber-900/10 text-[#3A2D1F] font-bold ring-1 ring-[#8B5E3C]'
                            : 'border-[#E8E2D9] hover:border-[#8B5E3C] text-[#2D2926]'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-[#E8E2D9] shadow-2xs"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selector */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-[0.2em] text-[#3A2D1F] flex justify-between">
                    <span>Taille: <strong className="text-[#8B5E3C]">{selectedSize.name}</strong></span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.sizes.map((size, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedSize(size)}
                        className={`py-2.5 px-3 rounded-sm border text-xs font-medium text-left transition-all cursor-pointer ${
                          selectedSize.name === size.name
                            ? 'border-[#8B5E3C] bg-amber-900/10 text-[#3A2D1F] font-bold ring-1 ring-[#8B5E3C]'
                            : 'border-[#E8E2D9] hover:border-[#8B5E3C] text-[#2D2926]'
                        }`}
                      >
                        {size.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 pt-1">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#3A2D1F]">Quantité:</span>
                <div className="flex items-center border border-[#E8E2D9] rounded-sm overflow-hidden bg-[#F9F6F1]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 text-[#3A2D1F] hover:bg-[#E8E2D9] transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-bold text-[#3A2D1F] font-serif">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 text-[#3A2D1F] hover:bg-[#E8E2D9] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Prominent Action Buttons */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleBuyNow}
                  className="w-full py-4 px-6 bg-[#3A2D1F] hover:bg-[#2D2926] text-white rounded-sm font-bold text-xs uppercase tracking-[0.2em] transition-all shadow-md flex items-center justify-center gap-3 cursor-pointer"
                >
                  <Zap className="w-5 h-5 text-amber-300 fill-amber-300 animate-pulse" />
                  <span>Commander Maintenant (Paiement à la Livraison)</span>
                </button>

                <button
                  onClick={handleAddCart}
                  className="w-full py-3.5 px-6 bg-[#F9F6F1] hover:bg-[#E8E2D9] text-[#3A2D1F] rounded-sm font-bold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 border border-[#E8E2D9] cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#8B5E3C]" />
                  <span>Ajouter au Panier</span>
                </button>
              </div>

              {/* COD Moroccan Delivery Banner */}
              <div className="bg-[#2D2926] text-white p-4 rounded-sm space-y-2 text-xs border border-[#3A2D1F]">
                <div className="flex items-center gap-2 font-bold text-amber-200 uppercase tracking-wider">
                  <Truck className="w-4 h-4 text-[#8B5E3C]" />
                  <span>Livraison partout au Maroc 🇲🇦</span>
                </div>
                <p className="font-light text-[#D6CDC1]">
                  Casablanca (24h) • Rabat & Salé (24h-48h) • Marrakech, Tanger, Fès, Agadir & autres villes (48h).
                  <br />
                  <strong className="text-white">Vous ne payez que lors de la réception de votre colis.</strong>
                </p>
              </div>

            </div>
          </div>

          {/* Frequently Bought Together / Pack Promo Section */}
          {bundleAddon && (
            <div className="p-5 bg-[#F9F6F1] rounded-sm border border-[#E8E2D9] space-y-4">
              <div className="flex items-center gap-2 font-serif italic font-bold text-[#3A2D1F] text-lg">
                <Sparkles className="w-5 h-5 text-[#8B5E3C]" />
                <h3>Achetés souvent ensemble</h3>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-sm border border-[#E8E2D9]">
                <div className="flex items-center gap-3">
                  <img src={bundleAddon.images[0]} alt="" className="w-16 h-16 rounded-sm object-cover border border-[#E8E2D9]" />
                  <div>
                    <h4 className="font-bold text-[#3A2D1F] text-sm">{bundleAddon.name}</h4>
                    <p className="text-xs text-[#6B5E4C]">{bundleAddon.subtitle}</p>
                    <span className="text-xs font-bold text-[#8B5E3C] mt-0.5 block">+ {bundleAddon.price} DH</span>
                  </div>
                </div>

                <button
                  onClick={() => setIncludeAddon(!includeAddon)}
                  className={`px-4 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    includeAddon
                      ? 'bg-[#2D4F1E] text-white'
                      : 'bg-[#3A2D1F] hover:bg-[#8B5E3C] text-white'
                  }`}
                >
                  {includeAddon ? '✓ Ajouté au Pack' : '+ Ajouter pour compléter votre lit'}
                </button>
              </div>
            </div>
          )}

          {/* Product Tabs Details */}
          <div className="space-y-6 pt-4 border-t border-[#E8E2D9]">
            <div className="flex border-b border-[#E8E2D9] overflow-x-auto gap-4 sm:gap-8 text-xs font-bold uppercase tracking-wider">
              <button
                onClick={() => setActiveTab('desc')}
                className={`pb-3 transition-colors shrink-0 cursor-pointer ${
                  activeTab === 'desc'
                    ? 'border-b-2 border-[#8B5E3C] text-[#8B5E3C] font-bold'
                    : 'text-[#6B5E4C] hover:text-[#3A2D1F]'
                }`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab('composition')}
                className={`pb-3 transition-colors shrink-0 cursor-pointer ${
                  activeTab === 'composition'
                    ? 'border-b-2 border-[#8B5E3C] text-[#8B5E3C] font-bold'
                    : 'text-[#6B5E4C] hover:text-[#3A2D1F]'
                }`}
              >
                Composition & Matériaux
              </button>
              <button
                onClick={() => setActiveTab('wash')}
                className={`pb-3 transition-colors shrink-0 cursor-pointer ${
                  activeTab === 'wash'
                    ? 'border-b-2 border-[#8B5E3C] text-[#8B5E3C] font-bold'
                    : 'text-[#6B5E4C] hover:text-[#3A2D1F]'
                }`}
              >
                Conseils de Lavage
              </button>
              <button
                onClick={() => setActiveTab('pack')}
                className={`pb-3 transition-colors shrink-0 cursor-pointer ${
                  activeTab === 'pack'
                    ? 'border-b-2 border-[#8B5E3C] text-[#8B5E3C] font-bold'
                    : 'text-[#6B5E4C] hover:text-[#3A2D1F]'
                }`}
              >
                Ce qui est inclus
              </button>
            </div>

            <div className="text-[#2D2926] text-xs sm:text-sm leading-relaxed font-light">
              {activeTab === 'desc' && <p>{product.description}</p>}
              {activeTab === 'composition' && (
                <div className="space-y-2">
                  <p><strong>Matière principale:</strong> {product.composition}</p>
                  <p><strong>Dimensions:</strong> {product.dimensions}</p>
                </div>
              )}
              {activeTab === 'wash' && <p>{product.washingInstructions}</p>}
              {activeTab === 'pack' && <p>{product.includedInPack}</p>}
            </div>
          </div>

          {/* Customer Reviews Section */}
          <div className="space-y-4 pt-6 border-t border-[#E8E2D9]">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-serif italic font-bold text-[#3A2D1F]">
                Avis Clients au Maroc ({product.reviews?.length || 3})
              </h3>
              <span className="text-[10px] text-[#8B5E3C] font-bold uppercase tracking-widest bg-[#F9F6F1] px-3 py-1 rounded-sm border border-[#E8E2D9]">
                100% Vérifiés
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(product.reviews || []).map((rev) => (
                <div key={rev.id} className="p-4 bg-[#F9F6F1] rounded-sm border border-[#E8E2D9] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#3A2D1F] text-sm">{rev.author}</span>
                    <span className="text-xs text-[#6B5E4C]">{rev.city} • {rev.date}</span>
                  </div>
                  <div className="flex text-amber-500 text-xs">
                    {[...Array(rev.rating)].map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-xs text-[#6B5E4C] font-light">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
