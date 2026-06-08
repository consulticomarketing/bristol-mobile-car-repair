import { siteConfig, whyChooseUs } from "@/lib/site-config";
import { ServiceIcon } from "@/components/icons";

export function WhyChooseUsSection() {
  return (
    <section className="bg-gray-50 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="section-heading-friendly">Why choose us?</h2>
        <p className="mt-2 font-script text-2xl text-brand-red md:text-3xl">{siteConfig.trustTagline}</p>
        <p className="mt-3 max-w-2xl text-navy/70">
          Your local friendly mechanic — professional, reliable, and fully mobile.
        </p>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item) => (
            <article key={item.title} className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-red shadow-sm">
                <ServiceIcon name={item.icon} className="h-8 w-8 text-white" />
              </div>
              <h3 className="mt-5 font-display text-base font-bold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm text-navy/70">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
