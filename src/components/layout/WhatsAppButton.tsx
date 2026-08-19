"use client";

import { INSTITUTE } from "@/lib/utils";
import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const href = `https://wa.me/${INSTITUTE.whatsappE164}?text=${encodeURIComponent(
    "Hello NSI Siliguri, I would like guidance on courses and admission."
  )}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-20 right-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-3 py-2 text-sm font-semibold text-white shadow-lift md:bottom-6"
      aria-label="WhatsApp support"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
