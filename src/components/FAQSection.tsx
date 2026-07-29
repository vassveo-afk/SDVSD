import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { INITIAL_FAQS } from '../data/mockData';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq-section" className="py-16 bg-[#FDFBF7]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-2 mb-10">
          <span className="text-xs font-bold tracking-[0.25em] text-[#8B5E3C] uppercase flex items-center justify-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-[#8B5E3C]" />
            <span>Questions Fréquentes</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif italic font-bold text-[#3A2D1F]">
            Tout ce que vous devez savoir
          </h2>
          <p className="text-xs sm:text-sm text-[#6B5E4C] font-light">
            Une question sur la livraison, les formats de draps ou le paiement à la réception ?
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-3">
          {INITIAL_FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="bg-[#F9F6F1] rounded-sm border border-[#E8E2D9] overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full p-5 text-left font-serif italic font-bold text-[#3A2D1F] text-base sm:text-lg flex items-center justify-between gap-4 hover:text-[#8B5E3C] transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#8B5E3C] transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#6B5E4C] font-light leading-relaxed border-t border-[#E8E2D9]/60 animate-fadeIn">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct WhatsApp Callout */}
        <div className="mt-10 p-6 sm:p-8 bg-[#2D4F1E] text-white rounded-sm text-center space-y-3 flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#233f17]">
          <div className="text-left space-y-1">
            <h3 className="font-serif italic font-bold text-lg text-amber-100">
              Vous avez une question spécifique ?
            </h3>
            <p className="text-xs text-stone-200 font-light max-w-xl">
              Notre équipe à Casablanca est disponible sur WhatsApp pour vous conseiller la bonne taille ou la meilleure couleur.
            </p>
          </div>

          <a
            href="https://wa.me/212661000000"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3.5 bg-white text-[#2D4F1E] hover:bg-amber-100 text-xs font-bold uppercase tracking-[0.2em] transition-all shadow-md flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#2D4F1E]" />
            <span>Discuter sur WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
