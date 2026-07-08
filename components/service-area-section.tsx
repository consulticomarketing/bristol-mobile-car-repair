import { siteConfig, featuredServiceAreas } from "@/lib/site-config";
import { LocationIcon } from "@/components/icons";

export function ServiceAreaSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex items-center gap-3">
          <LocationIcon className="h-7 w-7 text-brand-red" />
          <h2 className="section-heading-friendly">{siteConfig.serviceArea}</h2>
        </div>
        <p className="mt-3 max-w-2xl text-navy/70">
          We come to you across Bristol and nearby — at home, at work, or roadside.
        </p>

        <ul className="mt-8 flex flex-wrap gap-2">
          {featuredServiceAreas.map((area) => (
            <li
              key={area}
              className="rounded-full border border-navy/10 bg-gray-50 px-3 py-1 text-sm font-medium text-navy"
            >
              {area}
            </li>
          ))}
          <li className="rounded-full border border-dashed border-navy/20 bg-white px-3 py-1 text-sm font-medium text-navy/60">
            and nearby
          </li>
        </ul>
      </div>
    </section>
  );
}
