"use client";

import { useState, FormEvent } from "react";
import { buildBookingMessage, whatsappUrl } from "@/lib/site-config";
import { WhatsAppIcon } from "@/components/icons";

type FormErrors = Partial<Record<string, string>>;

export function BookingForm() {
  const [errors, setErrors] = useState<FormErrors>({});

  function validate(formData: FormData): FormErrors {
    const next: FormErrors = {};
    const required = ["name", "phone", "vehicle", "preferredDate", "preferredTime", "location", "issue"];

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

    const message = buildBookingMessage({
      name: String(formData.get("name")),
      phone: String(formData.get("phone")),
      vehicle: String(formData.get("vehicle")),
      preferredDate: String(formData.get("preferredDate")),
      preferredTime: String(formData.get("preferredTime")),
      location: String(formData.get("location")),
      issue: String(formData.get("issue")),
    });

    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  const fields = [
    { name: "name", label: "Your Name", type: "text", placeholder: "John Smith" },
    { name: "phone", label: "Phone Number", type: "tel", placeholder: "07xxx xxxxxx" },
    { name: "vehicle", label: "Vehicle (make, model, reg)", type: "text", placeholder: "Ford Focus, AB12 CDE" },
    { name: "preferredDate", label: "Preferred Date", type: "date" },
    { name: "preferredTime", label: "Preferred Time", type: "time" },
    { name: "location", label: "Location (home / work / roadside + postcode)", type: "text", placeholder: "Home — BS3 1AA" },
    { name: "issue", label: "Describe the Issue", type: "textarea", placeholder: "Tell us what's wrong with your vehicle..." },
  ] as const;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {fields.map((field) => (
        <div key={field.name}>
          <label htmlFor={field.name} className="block text-sm font-semibold text-navy">
            {field.label}
          </label>
          {field.type === "textarea" ? (
            <textarea
              id={field.name}
              name={field.name}
              rows={4}
              placeholder={"placeholder" in field ? field.placeholder : undefined}
              className="mt-1 w-full rounded-md border border-navy/20 px-4 py-2.5 text-navy focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red"
              aria-invalid={!!errors[field.name]}
              aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
            />
          ) : (
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              placeholder={"placeholder" in field ? field.placeholder : undefined}
              className="mt-1 w-full rounded-md border border-navy/20 px-4 py-2.5 text-navy focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red"
              aria-invalid={!!errors[field.name]}
              aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
            />
          )}
          {errors[field.name] && (
            <p id={`${field.name}-error`} className="mt-1 text-sm text-brand-red" role="alert">
              {errors[field.name]}
            </p>
          )}
        </div>
      ))}

      <button type="submit" className="btn-whatsapp w-full text-base">
        <WhatsAppIcon className="h-5 w-5" />
        Send via WhatsApp
      </button>
    </form>
  );
}
