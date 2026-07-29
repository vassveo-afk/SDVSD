import React, { useState } from 'react';
import { Product } from '../types';
import { Star, ShoppingBag, Zap, CheckCircle } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onOpenDetail: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onExpressOrder: (product: Product, e: React.MouseEvent) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenDetail,
  onAddToCart,
  onExpressOrder,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const discountPercent = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  return (
    <div
      onClick={() => onOpenDetail(product)}
      className="group bg-white rounded-sm border border-[#E8E2D9] hover:border-[#8B5E3C] overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between cursor-pointer"
    >
      {/* Top Image Container */}
      <div className="relative aspect-4/3 sm:aspect-square bg-[#F9F6F1] overflow-hidden">
        
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
          {product.isBestSeller && (
            <span className="bg-[#8B5E3C] text-white text-[9px] font-bold tracking-widest uppercase px-2.5 py-1">
              ★ Best-Seller
            </span>
          )}
          {product.isNew && (
            <span className="bg-[#3A2D1F] text-white text-[9px] font-bold tracking-widest uppercase px-2.5 py-1">
              Nouveauté
            </span>
          )}
          {discountPercent > 0 && (
            <span className="bg-[#2D4F1E] text-white text-[9px] font-bold tracking-widest uppercase px-2.5 py-1">
              -{discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Product Photo */}
        <img
          src={product.images[currentImageIndex] || product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />

        {/* Thumbnail Dots on Hover if multiple images */}
        {product.images.length > 1 && (
          <div className="absolute bottom-2 inset-x-0 flex justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentImageIndex(idx);
                }}
                className={`w-2 h-2 rounded-full ${
                  currentImageIndex === idx ? 'bg-[#8B5E3C] scale-125' : 'bg-white/80'
                }`}
              />
            ))}
          </div>
        )}

        {/* COD Quick Tag Badge */}
        <div className="absolute bottom-3 left-3 z-10 bg-[#FDFBF7]/90 border border-[#E8E2D9] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#2D2926] flex items-center gap-1">
          <CheckCircle className="w-3 h-3 text-[#2D4F1E]" />
          <span>Paiement à la livraison</span>
        </div>
      </div>

      {/* Body Info */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-[#6B5E4C] mb-1">
            <span className="font-bold uppercase tracking-[0.15em] text-[10px] text-[#8B5E3C]">
              {product.category}
            </span>
            <div className="flex items-center gap-1 font-semibold text-[#2D2926]">
              <Star className="w-3.5 h-3.5 text-[#8B5E3C] fill-[#8B5E3C]" />
              <span>{product.rating}</span>
              <span className="text-[#A89D8E] font-normal">({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3 className="font-serif italic font-bold text-[#3A2D1F] text-base sm:text-lg leading-snug line-clamp-2 group-hover:text-[#8B5E3C] transition-colors">
            {product.name}
          </h3>

          <p className="text-xs text-[#6B5E4C] line-clamp-1 mt-1 font-light">
            {product.subtitle}
          </p>

          {/* Color Swatches */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-1.5 mt-3">
              <span className="text-[10px] text-[#A89D8E] font-medium uppercase tracking-wider mr-1">Couleurs:</span>
              {product.colors.slice(0, 4).map((c, i) => (
                <span
                  key={i}
                  title={c.name}
                  className="w-3.5 h-3.5 rounded-full border border-[#E8E2D9] shadow-2xs inline-block"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="text-[10px] text-[#6B5E4C] font-medium">
                  +{product.colors.length - 4}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Pricing & CTA buttons */}
        <div className="mt-4 pt-3 border-t border-[#F0ECE7]">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-xl sm:text-2xl font-bold font-serif text-[#3A2D1F]">
              {product.price} <span className="text-xs font-sans font-medium">DH</span>
            </span>
            {product.compareAtPrice && (
              <span className="text-xs sm:text-sm text-[#A89D8E] line-through">
                {product.compareAtPrice} DH
              </span>
            )}
          </div>

          {/* Buttons: Direct COD Purchase + Add to Cart */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={(e) => onAddToCart(product, e)}
              className="w-full py-2.5 px-2 bg-[#F9F6F1] hover:bg-[#E8E2D9] text-[#3A2D1F] border border-[#E8E2D9] text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1"
              title="Ajouter au Panier"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#8B5E3C]" />
              <span>Au Panier</span>
            </button>

            <button
              onClick={(e) => onExpressOrder(product, e)}
              className="w-full py-2.5 px-2 bg-[#3A2D1F] hover:bg-[#8B5E3C] text-white text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1 shadow-xs"
              title="Commander direct avec paiement à la livraison"
            >
              <Zap className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
              <span>Commander</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
