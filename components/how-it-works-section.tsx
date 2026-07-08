import { howItWorks, siteConfig } from "@/lib/site-config";
import { PhoneIcon } from "@/components/icons";

export function HowItWorksSection() {
  return (
    <section className="bg-gray-50 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="section-heading-friendly">How it works</h2>
        <p className="mt-3 max-w-2xl text-navy/70">
          Simple steps from your first call to a fixed car — without a garage trip.
        </p>

        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {howItWorks.map((item) => (
            <li key={item.step} className="relative">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red font-display text-lg font-bold text-white">
                {item.step}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/70">{item.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <a href={siteConfig.phoneTel} className="btn-navy">
            <PhoneIcon className="h-5 w-5" />
            Call now — {siteConfig.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
