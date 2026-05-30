import Link from "next/link";
import Image from "next/image";
import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { CheckIcon, LocationIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 opacity-20">
        <Image
          src="/hero-brand.jpg"
          alt=""
          fill
          className="object-cover object-center"
          priority
          aria-hidden="true"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/80" />

      <div className="relative mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-red px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
          <LocationIcon className="h-4 w-4" />
          We come to you — Home · Work · Roadside
        </div>

        <h1 className="font-display text-4xl font-bold uppercase leading-none tracking-tight md:text-6xl lg:text-7xl">
          Completely{" "}
          <span className="text-brand-red">Mobile</span>
        </h1>

        <p className="mt-4 max-w-xl text-lg text-white/90 md:text-xl">
          {siteConfig.tagline} Our fully equipped mobile workshop means we can carry out most repairs and services at your location.
        </p>

        <ul className="mt-6 flex flex-wrap gap-4">
          {["No waiting", "No hassle", "No garage visits"].map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide">
              <CheckIcon className="h-5 w-5 text-brand-red" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-base"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp Us — {siteConfig.whatsappPhone}
          </a>
          <a href={siteConfig.phoneTel} className="btn-secondary text-base">
            <PhoneIcon className="h-5 w-5" />
            Call {siteConfig.phone}
          </a>
          <Link href="/book" className="btn-primary text-base">
            Book a Time Slot
          </Link>
        </div>

        <div className="mt-10 inline-flex items-center gap-3 rounded-full border-2 border-white/30 bg-white/10 px-5 py-2 backdrop-blur-sm">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red font-display text-xs font-bold">
            100%
          </span>
          <span className="font-display text-sm font-bold uppercase tracking-wide">Mobile</span>
        </div>
      </div>
    </section>
  );
}
