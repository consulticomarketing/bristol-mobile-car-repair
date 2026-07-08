import Link from "next/link";
import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { LocationIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

export function ContactCtaBlock() {
  return (
    <section className="border-t border-navy/10">
      <div className="mx-auto grid max-w-6xl md:grid-cols-3">
        {/* WhatsApp — secondary */}
        <div className="flex flex-col items-center bg-gray-50 px-6 py-12 text-center md:order-1 md:py-16">
          <WhatsAppIcon className="h-10 w-10 text-whatsapp" />
          <p className="mt-4 font-display text-lg font-bold text-navy">WhatsApp</p>
          <p className="mt-1 text-sm text-navy/70">{siteConfig.whatsappPhone}</p>
          <p className="mt-2 text-xs text-navy/60">{siteConfig.whatsappSubtext}</p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mt-8 w-full max-w-xs"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Message us
          </a>
        </div>

        {/* Call — primary centre */}
        <div className="flex flex-col items-center bg-navy px-6 py-12 text-center text-white md:order-2 md:py-16">
          <PhoneIcon className="h-12 w-12 text-brand-red" />
          <p className="mt-4 font-display text-lg font-bold">Call us</p>
          <p className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
            {siteConfig.phone}
          </p>
          <p className="mt-2 text-sm text-white/75">
            Typical reply {siteConfig.responseTimeShort} · Fully insured
          </p>
          <a href={siteConfig.phoneTel} className="btn-primary mt-8 w-full max-w-xs">
            <PhoneIcon className="h-5 w-5" />
            Call now
          </a>
        </div>

        {/* Book — tertiary */}
        <div className="flex flex-col items-center bg-white px-6 py-12 text-center md:order-3 md:py-16">
          <LocationIcon className="h-10 w-10 text-navy" />
          <p className="mt-4 font-display text-lg font-bold text-navy">{siteConfig.serviceArea}</p>
          <p className="mt-2 text-sm text-navy/70">Prefer to request a slot online?</p>
          <Link href="/book" className="btn-secondary mt-8 w-full max-w-xs">
            Book a time slot
          </Link>
        </div>
      </div>
    </section>
  );
}
