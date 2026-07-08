import { siteConfig } from "@/lib/site-config";
import { LocationIcon, ServiceIcon } from "@/components/icons";

export function TrustBar() {
  return (
    <section className="border-y border-navy/10 bg-white py-8 md:py-10">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-3 md:px-6">
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy/5">
            <ServiceIcon name="clock" className="h-6 w-6 text-brand-red" />
          </div>
          <h2 className="mt-3 font-display text-lg font-bold text-navy">
            Typical response {siteConfig.responseTimeShort}
          </h2>
          <p className="mt-1 text-sm text-navy/70">
            We usually get back to you in {siteConfig.responseTime}.
          </p>
        </div>

        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy/5">
            <ServiceIcon name="shield" className="h-6 w-6 text-brand-red" />
          </div>
          <h2 className="mt-3 font-display text-lg font-bold text-navy">Fully insured</h2>
          <p className="mt-1 text-sm text-navy/70">
            Professional mobile repairs with full insurance cover.
          </p>
        </div>

        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy/5">
            <LocationIcon className="h-6 w-6 text-brand-red" />
          </div>
          <h2 className="mt-3 font-display text-lg font-bold text-navy">We come to you</h2>
          <p className="mt-1 text-sm text-navy/70">Home · Work · Roadside across Bristol.</p>
        </div>
      </div>
    </section>
  );
}
