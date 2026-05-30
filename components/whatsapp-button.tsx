"use client";

import { whatsappUrl } from "@/lib/site-config";
import { WhatsAppIcon } from "@/components/icons";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-20 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-transform hover:scale-105 hover:bg-whatsapp-dark md:bottom-24 md:right-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
