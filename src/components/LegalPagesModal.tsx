import React, { useState } from 'react';
import { X, ShieldCheck, Truck, FileText } from 'lucide-react';

interface LegalPagesModalProps {
  initialTab?: 'cgv' | 'delivery' | 'privacy';
  onClose: () => void;
}

export const LegalPagesModal: React.FC<LegalPagesModalProps> = ({
  initialTab = 'cgv',
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'cgv' | 'delivery' | 'privacy'>(initialTab);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#2D2926]/80 backdrop-blur-md flex justify-center items-center p-4 animate-fadeIn">
      <div className="relative bg-[#FDFBF7] w-full max-w-3xl rounded-sm shadow-2xl border border-[#E8E2D9] overflow-hidden max-h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 bg-[#F9F6F1] border-b border-[#E8E2D9] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#8B5E3C]" />
            <h2 className="font-serif italic font-bold text-lg text-[#3A2D1F]">Informations Légales & Politiques</h2>
          </div>

          <button onClick={onClose} className="p-2 rounded-full hover:bg-[#E8E2D9] text-[#3A2D1F] transition-colors cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Buttons */}
        <div className="flex border-b border-[#E8E2D9] bg-[#F9F6F1]/50 px-5 text-[11px] font-bold uppercase tracking-wider text-[#6B5E4C] gap-4 overflow-x-auto">
          <button
            onClick={() => setActiveTab('cgv')}
            className={`py-3 transition-colors border-b-2 cursor-pointer shrink-0 ${
              activeTab === 'cgv' ? 'border-[#8B5E3C] text-[#8B5E3C] font-bold' : 'border-transparent hover:text-[#3A2D1F]'
            }`}
          >
            Conditions Générales de Vente (CGV)
          </button>
          <button
            onClick={() => setActiveTab('delivery')}
            className={`py-3 transition-colors border-b-2 cursor-pointer shrink-0 ${
              activeTab === 'delivery' ? 'border-[#8B5E3C] text-[#8B5E3C] font-bold' : 'border-transparent hover:text-[#3A2D1F]'
            }`}
          >
            Politique de Livraison & Retours au Maroc
          </button>
          <button
            onClick={() => setActiveTab('privacy')}
            className={`py-3 transition-colors border-b-2 cursor-pointer shrink-0 ${
              activeTab === 'privacy' ? 'border-[#8B5E3C] text-[#8B5E3C] font-bold' : 'border-transparent hover:text-[#3A2D1F]'
            }`}
          >
            Politique de Confidentialité
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto font-light text-xs sm:text-sm text-[#2D2926] space-y-4 leading-relaxed">
          
          {activeTab === 'cgv' && (
            <div className="space-y-4">
              <h3 className="text-base font-serif italic font-bold text-[#3A2D1F]">Conditions Générales de Vente – Linens Home</h3>
              <p>
                <strong>1. Champ d application:</strong> Les présentes conditions régissent les ventes de linge de maison effectuées par la boutique en ligne <em>Linens Home – Linge de Maison</em> sur le territoire marocain.
              </p>
              <p>
                <strong>2. Commande et Validation:</strong> Toute commande passée sur notre plateforme en ligne fait l objet d une vérification préalable par téléphone ou par message WhatsApp auprès du client avant l expédition du colis.
              </p>
              <p>
                <strong>3. Prix et Monnaie:</strong> Tous les prix affichés sur le site sont exprimés en Dirhams Marocains (DH / MAD) toutes taxes comprises.
              </p>
              <p>
                <strong>4. Modalités de Paiement:</strong> Le mode de paiement par défaut est le <strong>Paiement à la livraison (Cash on Delivery - COD)</strong>. Le client s engager à régler le montant exact en espèces directement au livreur partenaire à la réception de sa commande.
              </p>
            </div>
          )}

          {activeTab === 'delivery' && (
            <div className="space-y-4">
              <h3 className="text-base font-serif italic font-bold text-[#3A2D1F]">Politique de Livraison & Retours – Maroc 🇲🇦</h3>
              <p>
                <strong>1. Zones et Délais de Livraison:</strong>
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Grand Casablanca & Mohammedia:</strong> Livraison sous 24 heures ouvrables.</li>
                <li><strong>Rabat, Salé, Tanger, Marrakech, Fès, Agadir, Meknès:</strong> Livraison sous 24h à 48h.</li>
                <li><strong>Autres Villes du Royaume:</strong> Livraison sous 48h à 72h.</li>
              </ul>
              <p>
                <strong>2. Inspection à la Livraison:</strong> Le client est invité à vérifier l état extérieur du colis à la livraison. Si l article présente un défaut de fabrication flagrant ou n est pas conforme au modèle commandé, le client a le droit de refuser la livraison sans frais.
              </p>
              <p>
                <strong>3. Échanges et Retours:</strong> Vous disposez d un délai de 7 jours après la réception pour demander un échange d article (sous réserve que le produit n ait été ni lavé, ni utilisé, dans son emballage d origine).
              </p>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <h3 className="text-base font-serif italic font-bold text-[#3A2D1F]">Politique de Confidentialité des Données</h3>
              <p>
                <strong>1. Collecte des Informations:</strong> Nous collectons uniquement les informations nécessaires au traitement et à la livraison de vos commandes au Maroc (Nom complet, numéro de téléphone, adresse complète, ville).
              </p>
              <p>
                <strong>2. Utilisation des Données:</strong> Vos données de contact ne sont utilisées que pour la confirmation téléphonique de votre commande, la coordination du livreur et l envoi du récapitulatif par WhatsApp/SMS. Elles ne sont jamais revendues à des tiers.
              </p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
