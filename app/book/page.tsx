import type { Metadata } from "next";
import { BookingForm } from "@/components/booking-form";
import { ContactForm } from "@/components/contact-form";
import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Book a Time Slot",
  description:
    "Book a mobile mechanic in Bristol. Request a time slot via WhatsApp (07802 415533) or call 0117 235 1625. We come to you at home, work, or roadside.",
};

export default function BookPage() {
  return (
    <>
      <section className="bg-navy py-12 text-white md:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h1 className="font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Book a Time Slot
          </h1>
          <p className="mt-3 max-w-2xl text-white/80">
            Fill in the form below and we&apos;ll open WhatsApp with your booking details. You can also call or message us directly.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp {siteConfig.whatsappPhone}
            </a>
            <a href={siteConfig.phoneTel} className="btn-secondary">
              <PhoneIcon className="h-5 w-5" />
              Call {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2 md:px-6">
          <div>
            <h2 className="section-heading">Booking Request</h2>
            <p className="mt-2 text-sm text-navy/70">
              Tell us about your vehicle and preferred time. We&apos;ll confirm your slot by WhatsApp or phone.
            </p>
            <div className="mt-6">
              <BookingForm />
            </div>
          </div>

          <div>
            <h2 className="section-heading">General Enquiry</h2>
            <p className="mt-2 text-sm text-navy/70">
              Have a question? Send us a message and we&apos;ll get back to you as soon as possible.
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
