import Link from "next/link";
import Image from "next/image";
import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6 md:py-4">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/logo.png"
            alt={siteConfig.name}
            width={80}
            height={80}
            className="h-14 w-14 object-contain md:h-16 md:w-16"
            priority
          />
          <span className="hidden font-script text-xl leading-tight text-navy md:block lg:text-2xl">
            {siteConfig.tagline}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          <Link href="/" className="text-sm font-semibold text-navy hover:text-brand-red">
            Home
          </Link>
          <Link href="/book" className="text-sm font-semibold text-navy hover:text-brand-red">
            Book
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href={siteConfig.phoneTel} className="btn-navy px-4 py-2 text-xs sm:text-sm">
            <PhoneIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Call {siteConfig.phone}</span>
            <span className="sm:hidden">Call</span>
          </a>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary px-3 py-2 text-xs sm:px-4"
          >
            <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
