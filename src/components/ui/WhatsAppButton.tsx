"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";

export function WhatsAppButton() {
  const pathname = usePathname();

  // Hide in admin dashboard
  if (pathname.startsWith("/admin")) return null;

  const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919695478967";
  const defaultMessage = encodeURIComponent(
    process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT_MESSAGE || 
    "Hello Snapsee Studio! I would like to inquire about initiating a brand or digital design project."
  );

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${defaultMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center group">
      {/* Tooltip hint on hover */}
      <span className="hidden sm:inline-block mr-3 px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#B9A995]/30 text-[#24221F] text-xs font-medium shadow-[0_10px_25px_-5px_rgba(36,34,31,0.08)] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        Inquire via WhatsApp
      </span>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Inquire via WhatsApp"
        className="relative flex items-center justify-center w-13 h-13 p-3.5 rounded-full bg-[#C66A3D] hover:bg-[#B25C31] text-white shadow-[0_10px_25px_rgba(198,106,61,0.35)] hover:scale-105 active:scale-95 transition-all duration-300"
      >
        <MessageCircle size={22} className="fill-white/10" />
      </a>
    </div>
  );
}
