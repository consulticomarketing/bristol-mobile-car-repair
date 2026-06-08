import { siteConfig, serviceAreas } from "@/lib/site-config";
import { LocationIcon } from "@/components/icons";

export function ServiceAreaSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex items-center gap-3">
          <LocationIcon className="h-8 w-8 text-brand-red" />
          <h2 className="section-heading-friendly">{siteConfig.serviceArea}</h2>
        </div>
        <p className="mt-3 max-w-2xl text-navy/70">
          We come to you across Bristol and the surrounding areas — at home, at work, or roadside.
        </p>

        <ul className="mt-8 flex flex-wrap gap-2">
          {serviceAreas.map((area) => (
            <li
              key={area}
              className="rounded-full border border-navy/10 bg-white px-4 py-1.5 text-sm font-medium text-navy"
            >
              {area}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
