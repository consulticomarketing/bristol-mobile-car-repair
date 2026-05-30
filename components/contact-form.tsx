"use client";

import { useState, FormEvent } from "react";
import { buildContactMessage, whatsappUrl } from "@/lib/site-config";
import { WhatsAppIcon } from "@/components/icons";

type FormErrors = Partial<Record<string, string>>;

export function ContactForm() {
  const [errors, setErrors] = useState<FormErrors>({});

  function validate(formData: FormData): FormErrors {
    const next: FormErrors = {};
    const required = ["name", "phone", "message"];

    for (const field of required) {
      if (!String(formData.get(field) ?? "").trim()) {
        next[field] = "This field is required";
      }
    }

    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    const message = buildContactMessage({
      name: String(formData.get("name")),
      phone: String(formData.get("phone")),
      message: String(formData.get("message")),
    });

    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="contact-name" className="block text-sm font-semibold text-navy">
          Your Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          placeholder="John Smith"
          className="mt-1 w-full rounded-md border border-navy/20 px-4 py-2.5 text-navy focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
        />
        {errors.name && (
          <p id="contact-name-error" className="mt-1 text-sm text-brand-red" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-phone" className="block text-sm font-semibold text-navy">
          Phone Number
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          placeholder="07xxx xxxxxx"
          className="mt-1 w-full rounded-md border border-navy/20 px-4 py-2.5 text-navy focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "contact-phone-error" : undefined}
        />
        {errors.phone && (
          <p id="contact-phone-error" className="mt-1 text-sm text-brand-red" role="alert">
            {errors.phone}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-navy">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="How can we help?"
          className="mt-1 w-full rounded-md border border-navy/20 px-4 py-2.5 text-navy focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1 text-sm text-brand-red" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <button type="submit" className="btn-whatsapp w-full text-base">
        <WhatsAppIcon className="h-5 w-5" />
        Send via WhatsApp
      </button>
    </form>
  );
}
