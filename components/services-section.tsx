import Link from "next/link";
import { siteConfig, services, whatsappUrl } from "@/lib/site-config";
import { ServiceIcon, WhatsAppIcon } from "@/components/icons";

export function ServicesSection() {
  return (
    <section className="bg-navy py-16 text-white md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
          Services We Offer
        </h2>
        <p className="mt-3 max-w-2xl text-white/80">
          Professional mobile mechanic services across {siteConfig.serviceArea.toLowerCase()}.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-lg border border-white/10 bg-navy-light/50 p-6 transition-colors hover:border-brand-red/50"
            >
              <ServiceIcon name={service.icon} className="h-8 w-8 text-brand-red" />
              <h3 className="mt-4 font-display text-lg font-bold uppercase">{service.title}</h3>
              <p className="mt-2 text-sm text-white/75">{service.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={whatsappUrl("Hi, I'd like to enquire about your mobile mechanic services.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Message us on WhatsApp
          </a>
          <Link href="/book" className="btn-secondary border-white/30">
            Book a Time Slot
          </Link>
        </div>
      </div>
    </section>
  );
}
