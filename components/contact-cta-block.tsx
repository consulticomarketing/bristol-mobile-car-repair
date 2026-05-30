import Link from "next/link";
import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";

export function ContactCtaBlock() {
  return (
    <section className="bg-navy py-16 text-white md:py-20">
      <div className="mx-auto max-w-6xl px-4 text-center md:px-6">
        <WhatsAppIcon className="mx-auto h-14 w-14 text-whatsapp" />
        <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
          Contact Us Today
        </h2>
        <p className="mt-3 text-lg text-white/80">
          Get in touch on WhatsApp or give us a call — we&apos;re ready to help.
        </p>
        <p className="mt-6 font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
          {siteConfig.whatsappPhone}
        </p>
        <p className="mt-2 text-sm text-white/70">
          Or call us on {siteConfig.phone}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp w-full text-base sm:w-auto"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp Us
          </a>
          <a href={siteConfig.phoneTel} className="btn-secondary w-full text-base sm:w-auto">
            <PhoneIcon className="h-5 w-5" />
            Call Now
          </a>
          <Link href="/book" className="btn-primary w-full text-base sm:w-auto">
            Book a Time Slot
          </Link>
        </div>
      </div>
    </section>
  );
}
