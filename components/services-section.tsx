import { siteConfig, services, whatsappUrl } from "@/lib/site-config";
import { PhoneIcon, ServiceIcon, WhatsAppIcon } from "@/components/icons";

export function ServicesSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="section-heading-friendly">Services we offer</h2>
        <p className="mt-3 max-w-2xl text-navy/70">
          Professional mobile mechanic services across {siteConfig.serviceArea.toLowerCase()}.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="card-light p-6 transition-colors hover:border-brand-red/30 hover:shadow-md"
            >
              <ServiceIcon name={service.icon} className="h-8 w-8 text-brand-red" />
              <h3 className="mt-4 font-display text-lg font-bold text-navy">{service.title}</h3>
              <p className="mt-2 text-sm text-navy/70">{service.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a href={siteConfig.phoneTel} className="btn-navy">
            <PhoneIcon className="h-5 w-5" />
            Call {siteConfig.phone}
          </a>
          <a
            href={whatsappUrl("Hi, I'd like to enquire about your mobile mechanic services.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
