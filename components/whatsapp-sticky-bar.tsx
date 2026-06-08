"use client";

import { whatsappUrl } from "@/lib/site-config";
import { WhatsAppIcon } from "@/components/icons";

export function WhatsAppStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-whatsapp-dark/20 bg-whatsapp shadow-lg">
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-4 py-3 text-white transition-colors hover:bg-whatsapp-dark"
      >
        <WhatsAppIcon className="h-6 w-6 shrink-0" />
        <span className="text-sm font-semibold md:text-base">
          <span className="md:hidden">Chat with us</span>
          <span className="hidden md:inline">Chat with us — friendly, quick response</span>
        </span>
      </a>
    </div>
  );
}
