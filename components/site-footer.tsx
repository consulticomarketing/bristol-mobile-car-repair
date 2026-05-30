import Link from "next/link";
import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { LocationIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="bg-navy-dark text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h2 className="font-display text-xl font-bold uppercase italic">{siteConfig.name}</h2>
            <p className="mt-2 text-sm text-white/80">{siteConfig.tagline}</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-white/80">
              <LocationIcon className="h-4 w-4 shrink-0 text-brand-red" />
              {siteConfig.serviceArea}
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wide">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/" className="text-white/80 hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/book" className="text-white/80 hover:text-white">
                  Book a Time Slot
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wide">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={siteConfig.phoneTel} className="flex items-center gap-2 text-white/80 hover:text-white">
                  <PhoneIcon className="h-4 w-4 text-brand-red" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/80 hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
                  WhatsApp {siteConfig.whatsappPhone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/60">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
