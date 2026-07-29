import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

interface WhatsAppFloatingButtonProps {
  whatsappNumber: string;
}

export const WhatsAppFloatingButton: React.FC<WhatsAppFloatingButtonProps> = ({
  whatsappNumber,
}) => {
  const [chatOpen, setChatOpen] = useState(false);
  const [userMsg, setUserMsg] = useState('');

  const cleanNum = whatsappNumber.replace(/[^0-9]/g, '');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = userMsg.trim() || 'Salam Linens Home! Je voudrais me renseigner sur vos parures de lit.';
    window.open(`https://wa.me/${cleanNum}?text=${encodeURIComponent(text)}`, '_blank');
    setChatOpen(false);
    setUserMsg('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      
      {/* Quick Chat Popover */}
      {chatOpen && (
        <div className="mb-3 w-80 bg-[#FDFBF7] rounded-sm shadow-2xl border border-[#E8E2D9] overflow-hidden animate-fadeIn space-y-3 p-4">
          <div className="bg-[#2D4F1E] text-white p-3 -m-4 mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs font-serif">
                LH
              </div>
              <div>
                <h4 className="font-bold text-xs">Linens Home Support</h4>
                <span className="text-[10px] text-emerald-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> En ligne (Maroc)
                </span>
              </div>
            </div>

            <button onClick={() => setChatOpen(false)} className="text-white/80 hover:text-white cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-[#2D2926] bg-[#F9F6F1] border border-[#E8E2D9] p-3 rounded-sm font-light leading-relaxed">
            Salam ! 🇲🇦 Comment pouvons-nous vous aider aujourd'hui concernant nos parures de lit, nos serviettes ou la livraison ?
          </p>

          <form onSubmit={handleSend} className="flex gap-2">
            <input
              type="text"
              placeholder="Écrivez votre message..."
              value={userMsg}
              onChange={(e) => setUserMsg(e.target.value)}
              className="flex-1 px-3 py-2 bg-white border border-[#E8E2D9] rounded-sm text-xs text-[#2D2926] focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
            />
            <button
              type="submit"
              className="p-2 bg-[#2D4F1E] hover:bg-[#233f17] text-white rounded-sm transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Trigger Button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="p-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-2xl flex items-center gap-2 group transition-transform hover:scale-105 cursor-pointer border-2 border-white"
        aria-label="Besoin d aide sur WhatsApp"
      >
        <MessageCircle className="w-6 h-6 animate-pulse" />
        <span className="hidden sm:inline text-xs font-bold pr-1">Besoin d'aide ?</span>
      </button>

    </div>
  );
};
