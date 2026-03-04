"use client";

import { MessageCircle } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

export function WhatsAppFab() {
  const url = buildWhatsAppUrl(
    BUSINESS.whatsapp,
    "Hola, estoy visitando su tienda online y necesito información."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Contáctanos por WhatsApp"
    >
      {/* Pulse ring */}
      <span className="absolute inset-0 w-14 h-14 bg-[#25D366] rounded-full animate-pulse-glow" />

      {/* Button */}
      <div className="relative w-14 h-14 bg-[#25D366] text-white rounded-full shadow-xl shadow-[#25D366]/30 flex items-center justify-center group-hover:scale-110 group-active:scale-95 transition-transform duration-200">
        <MessageCircle className="w-7 h-7" />
      </div>

      {/* Tooltip */}
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-brand-black text-white text-xs font-medium px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
        ¿Necesitas ayuda?
        <span className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-brand-black" />
      </span>
    </a>
  );
}
