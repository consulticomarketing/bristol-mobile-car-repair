import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";

export function CtaStrip() {
  return (
    <section className="bg-navy py-8 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 text-center md:flex-row md:px-6 md:text-left">
        <div>
          <p className="font-display text-xl font-bold md:text-2xl">Need a mobile mechanic?</p>
          <p className="mt-1 text-sm text-white/80">
            Call us first — or message on WhatsApp if that&apos;s easier.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href={siteConfig.phoneTel} className="btn-primary">
            <PhoneIcon className="h-5 w-5" />
            Call {siteConfig.phone}
          </a>
          <a
            href={whatsappUrl()}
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
