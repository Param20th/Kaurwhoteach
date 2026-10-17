import React, { useState, useEffect } from "react";
import { siteConfig } from "../data/siteContent";
import { MessageSquare, X } from "lucide-react";

export const FloatingWhatsApp: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (dismissed || !visible) return null;

  const whatsAppUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hello Ms. Kaur, I'm visiting your website and would like to enquire about mathematics tuition for Classes 6–12."
  )}`;

  return (
    <aside
      aria-label="Quick WhatsApp Consultation"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300"
    >
      <div className="hidden sm:flex items-center gap-2 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-full border border-[#D7B58D]/50 shadow-xl shadow-[#30251F]/10 text-xs font-semibold text-[#30251F]">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span>Ask Ms. Kaur on WhatsApp</span>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="ml-1 text-[#776A60] hover:text-[#30251F] focus:outline-none"
          aria-label="Dismiss quick chat notification"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <a
        href={whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Direct WhatsApp Consultation with Ms. Kaur"
        className="w-13 h-13 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-700/30 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
      >
        <MessageSquare className="w-6 h-6 fill-current stroke-[1.5]" />
      </a>
    </aside>
  );
};
