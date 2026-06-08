import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { WhatsAppIcon } from "@/components/icons";

export function CtaStrip() {
  return (
    <section className="bg-brand-red py-6 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center md:flex-row md:px-6 md:text-left">
        <div>
          <p className="font-display text-lg font-bold md:text-xl">
            No job too big or too small
          </p>
          <p className="mt-1 font-script text-xl text-white/95 md:text-2xl">
            We&apos;ve got you covered
          </p>
          <p className="mt-2 text-sm text-white/90">
            Contact us today on WhatsApp — {siteConfig.whatsappPhone}
          </p>
        </div>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand-red transition-colors hover:bg-white/90"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Message on WhatsApp
        </a>
      </div>
    </section>
  );
}
