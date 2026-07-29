import React from 'react';
import { Category } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface FeaturedCategoriesProps {
  categories: Category[];
  onSelectCategory: (slug: string) => void;
}

export const FeaturedCategories: React.FC<FeaturedCategoriesProps> = ({
  categories,
  onSelectCategory,
}) => {
  return (
    <section id="categories-section" className="py-16 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold tracking-[0.25em] text-[#8B5E3C] uppercase">
            Nos Univers Linge de Maison
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif italic font-bold text-[#3A2D1F]">
            Explorez nos Catégories
          </h2>
          <p className="text-[#6B5E4C] text-xs sm:text-sm font-light">
            Une sélection soignée de matières nobles pour sublimer chaque pièce de votre maison.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => {
                onSelectCategory(cat.slug);
                document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative h-64 sm:h-80 rounded-sm overflow-hidden cursor-pointer shadow-xs hover:shadow-xl border border-[#E8E2D9] transition-all duration-300"
            >
              {/* Background Image */}
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />

              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D2926]/90 via-[#2D2926]/30 to-transparent group-hover:from-[#2D2926]/95 transition-all"></div>

              {/* Text & Icon Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-bold tracking-[0.2em] text-white uppercase bg-[#8B5E3C] px-2.5 py-1 inline-block mb-1.5">
                      {cat.itemCount} Modèles
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif italic font-bold text-white group-hover:text-amber-200 transition-colors">
                      {cat.name}
                    </h3>
                  </div>

                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#8B5E3C] group-hover:text-white transition-all transform group-hover:rotate-45">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                <p className="text-xs text-[#D6CDC1] font-light mt-2 line-clamp-2">
                  {cat.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
