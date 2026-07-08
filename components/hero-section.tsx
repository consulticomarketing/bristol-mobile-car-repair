import Link from "next/link";
import Image from "next/image";
import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { CheckIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

const benefits = ["No waiting", "No hassle", "No garage visits"] as const;

export function HeroSection() {
  return (
    <section className="bg-gray-50 py-10 md:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-navy/60">
              Mobile mechanic · Bristol
            </p>

            <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl lg:text-6xl">
              Car repair that{" "}
              <span className="text-brand-red">comes to you</span>
            </h1>

            <p className="mt-4 max-w-xl text-lg leading-relaxed text-navy/80">
              Fully equipped mobile workshop for servicing, diagnostics and repairs — at home, work, or roadside across Bristol and surrounding areas.
            </p>

            <ul className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
              {benefits.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm font-medium text-navy">
                  <CheckIcon className="h-5 w-5 shrink-0 text-brand-red" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a href={siteConfig.phoneTel} className="btn-navy text-base">
                <PhoneIcon className="h-5 w-5" />
                Call {siteConfig.phone}
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-base"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp
              </a>
              <Link
                href="/book"
                className="text-center text-sm font-semibold text-navy underline-offset-4 hover:underline sm:text-left"
              >
                Or book a time slot
              </Link>
            </div>

            <p className="mt-6 text-sm text-navy/65">
              Typical reply {siteConfig.responseTimeShort} · Fully insured · We come to you
            </p>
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
