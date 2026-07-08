import type { Metadata } from "next";
import { BookingForm } from "@/components/booking-form";
import { ContactForm } from "@/components/contact-form";
import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Book a Time Slot",
  description:
    "Book a mobile mechanic in Bristol. For urgent jobs call 0117 235 1625. Or request a slot via WhatsApp.",
};

export default function BookPage() {
  return (
    <>
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-navy/60">
            Mobile mechanic · Bristol
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy md:text-4xl">
            Book a time slot
          </h1>
          <p className="mt-3 text-navy/70">
            For urgent jobs, call us — we typically reply in {siteConfig.responseTime}. Otherwise fill in the form and we&apos;ll open WhatsApp with your details.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={siteConfig.phoneTel} className="btn-navy">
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

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <h2 className="section-heading-friendly">Booking request</h2>
          <p className="mt-2 text-sm text-navy/70">
            Tell us about your vehicle and preferred time. We&apos;ll confirm by phone or WhatsApp.
          </p>
          <div className="mt-6">
            <BookingForm />
          </div>

          <div className="mt-16 border-t border-navy/10 pt-12">
            <h2 className="font-display text-xl font-bold text-navy">Just have a question?</h2>
            <p className="mt-2 text-sm text-navy/70">
              Send a quick message — or call if it&apos;s urgent.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
