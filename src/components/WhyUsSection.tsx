import React from 'react';
import { Award, Truck, ShieldCheck, Headphones, Zap } from 'lucide-react';

export const WhyUsSection: React.FC = () => {
  const features = [
    {
      icon: Award,
      title: 'Matières Nobles',
      desc: 'Matières 100% nobles: Satin de coton peigné 300 TC, Lin lavé pur et Coton Égyptien ultra-absorbant.',
    },
    {
      icon: Truck,
      title: 'Livraison Partout au Maroc',
      desc: 'Expédition rapide en 24h à Casablanca et 24h à 48h dans toutes les villes du Royaume.',
    },
    {
      icon: ShieldCheck,
      title: 'Paiement à la Livraison',
      desc: 'Aucun paiement en ligne requis. Vous inspectez votre colis et payez le livreur en espèces.',
    },
    {
      icon: Headphones,
      title: 'Service Client Dédié',
      desc: 'Une équipe marocaine à votre écoute 7j/7 sur WhatsApp et téléphone pour vous conseiller.',
    },
    {
      icon: Zap,
      title: 'Commande en 30 Secondes',
      desc: 'Passez votre commande simplement et rapidement avec paiement cash à la réception.',
    },
  ];

  return (
    <section className="py-16 bg-[#FDFBF7] border-y border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold tracking-[0.25em] text-[#8B5E3C] uppercase">
            L Engagement Linens Home
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif italic font-bold text-[#3A2D1F]">
            Pourquoi nos clients nous font confiance ?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {features.map((feat, i) => {
            const IconComponent = feat.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-sm bg-[#F9F6F1] border border-[#E8E2D9] hover:border-[#8B5E3C] transition-all text-center space-y-3 group"
              >
                <div className="w-12 h-12 rounded-full bg-[#E8E2D9]/60 text-[#8B5E3C] group-hover:bg-[#8B5E3C] group-hover:text-white transition-colors flex items-center justify-center mx-auto">
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="font-serif italic font-bold text-[#3A2D1F] text-base">{feat.title}</h3>
                <p className="text-xs text-[#6B5E4C] font-light leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
