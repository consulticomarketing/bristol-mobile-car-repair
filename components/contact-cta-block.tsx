import Link from "next/link";
import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { LocationIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

export function ContactCtaBlock() {
  return (
    <section className="border-t border-navy/10">
      <div className="mx-auto grid max-w-6xl md:grid-cols-3">
        {/* Left — navy column */}
        <div className="flex flex-col items-center bg-navy px-6 py-12 text-center text-white md:items-center md:py-16">
          <PhoneIcon className="h-10 w-10 text-brand-red" />
          <p className="mt-4 font-script text-2xl">{siteConfig.tagline}</p>
          <p className="mt-3 text-sm text-white/80">
            Home · Work · On site
            <br />
            at a time that suits you
          </p>
          <a href={siteConfig.phoneTel} className="btn-primary mt-8 w-full max-w-xs">
            <PhoneIcon className="h-5 w-5" />
            Call {siteConfig.phone}
          </a>
        </div>

        {/* Centre — WhatsApp */}
        <div className="flex flex-col items-center bg-gray-50 px-6 py-12 text-center md:py-16">
          <WhatsAppIcon className="h-12 w-12 text-whatsapp" />
          <p className="mt-4 font-display text-3xl font-bold text-navy md:text-4xl">
            {siteConfig.whatsappPhone}
          </p>
          <p className="mt-2 text-sm text-navy/70">{siteConfig.whatsappSubtext}</p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mt-8 w-full max-w-xs"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Chat on WhatsApp
          </a>
        </div>

        {/* Right — service area */}
        <div className="flex flex-col items-center bg-white px-6 py-12 text-center md:py-16">
          <LocationIcon className="h-10 w-10 text-navy" />
          <p className="mt-4 font-display text-lg font-bold text-navy">{siteConfig.serviceArea}</p>
          <p className="mt-3 font-script text-2xl text-brand-red">{siteConfig.trustTagline}</p>
          <Link href="/book" className="btn-navy mt-8 w-full max-w-xs">
            Book a time slot
          </Link>
        </div>
      </div>
    </section>
  );
}
