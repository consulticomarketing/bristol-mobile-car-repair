import Link from "next/link";
import Image from "next/image";
import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/logo.png"
            alt={siteConfig.name}
            width={56}
            height={56}
            className="h-12 w-12 object-contain md:h-14 md:w-14"
            priority
          />
          <span className="hidden font-display text-lg font-bold uppercase italic leading-tight text-navy sm:block">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          <Link href="/" className="text-sm font-semibold uppercase tracking-wide text-navy hover:text-brand-red">
            Home
          </Link>
          <Link href="/book" className="text-sm font-semibold uppercase tracking-wide text-navy hover:text-brand-red">
            Book
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href={siteConfig.phoneTel} className="btn-navy hidden px-4 py-2 text-xs sm:inline-flex">
            <PhoneIcon className="h-4 w-4" />
            Call
          </a>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp px-4 py-2 text-xs"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span className="hidden sm:inline">WhatsApp</span>
            <span className="sm:hidden">Chat</span>
          </a>
          <Link href="/book" className="btn-primary hidden px-4 py-2 text-xs lg:inline-flex">
            Book
          </Link>
        </div>
      </div>
    </header>
  );
}
