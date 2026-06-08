import Link from "next/link";
import Image from "next/image";
import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { CheckIcon, LocationIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

const benefits = ["No waiting", "No hassle", "No garage visits"] as const;

export function HeroSection() {
  return (
    <section className="bg-gray-50 py-10 md:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="font-script text-2xl text-navy md:text-3xl">{siteConfig.tagline}</p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-red px-4 py-1.5 text-xs font-semibold text-white">
              <LocationIcon className="h-4 w-4" />
              Home · Work · Roadside
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl lg:text-6xl">
              Car repair that{" "}
              <span className="text-brand-red">comes to you</span>
            </h1>

            <p className="mt-4 max-w-xl text-lg leading-relaxed text-navy/80">
              Our fully equipped mobile workshop means we can carry out most repairs and services at your location — saving you time and stress.
            </p>

            <ul className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
              {benefits.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm font-medium text-navy">
                  <CheckIcon className="h-5 w-5 shrink-0 text-brand-red" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-start">
              <div className="flex flex-col gap-1">
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp text-base"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
                <span className="text-xs text-navy/60">{siteConfig.whatsappSubtext}</span>
              </div>
              <a href={siteConfig.phoneTel} className="btn-secondary text-base">
                <PhoneIcon className="h-5 w-5" />
                Call {siteConfig.phone}
              </a>
              <Link href="/book" className="btn-primary text-base">
                Book a time slot
              </Link>
            </div>
          </div>

          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md lg:aspect-[5/4]">
              <Image
                src="/hero.jpg"
                alt="Mobile mechanic servicing a car at the customer's home in Bristol"
                fill
                className="object-cover object-center"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
