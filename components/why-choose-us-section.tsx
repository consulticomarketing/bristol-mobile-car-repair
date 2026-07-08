import { whyChooseUs } from "@/lib/site-config";
import { ServiceIcon } from "@/components/icons";

export function WhyChooseUsSection() {
  return (
    <section className="bg-gray-50 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="section-heading-friendly">Why choose us?</h2>
        <p className="mt-3 max-w-2xl text-navy/70">
          Your local friendly mechanic — professional, reliable, and fully mobile.
        </p>

        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {whyChooseUs.map((item) => (
            <article key={item.title} className="text-center sm:text-left">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-red shadow-sm sm:mx-0">
                <ServiceIcon name={item.icon} className="h-7 w-7 text-white" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm text-navy/70">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
