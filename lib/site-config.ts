export const siteConfig = {
  name: "Bristol Mobile Car Repair",
  tagline: "We come to you!",
  trustTagline: "Local. Reliable. Trusted.",
  whatsappSubtext: "Quick response • Friendly service",
  domain: "carrepairbristol.co.uk",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://carrepairbristol.co.uk",
  phone: "0117 235 1625",
  phoneTel: "tel:01172351625",
  whatsappPhone: "07802 415533",
  whatsappNumber: "447802415533",
  // Primary CTA is Call; WhatsApp is secondary
  primaryCta: "call" as const,
  responseTime: "about 90 minutes",
  responseTimeShort: "~90 min",
  insured: true,
  defaultWhatsAppMessage: "Hi, I'd like to book a mobile mechanic in Bristol.",
  serviceArea: "Bristol & surrounding areas",
  owner: "Antonino Vitale",
} as const;

export function whatsappUrl(message?: string): string {
  const text = message ?? siteConfig.defaultWhatsAppMessage;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const services = [
  {
    title: "Servicing",
    description: "Interim and full services with quality parts — done at your home or workplace.",
    icon: "oil",
  },
  {
    title: "Diagnostics",
    description: "We find the fault fast with professional diagnostic equipment, then explain it clearly.",
    icon: "engine",
  },
  {
    title: "Repairs",
    description: "Brakes, batteries, suspension, sensors and more — fixed at your location where possible.",
    icon: "wrench",
  },
  {
    title: "Pre-MOT Inspections",
    description: "A thorough check before your test so you know what needs fixing and can avoid surprises.",
    icon: "clipboard",
  },
  {
    title: "Roadside Assistance & Repairs",
    description: "Broken down? We’ll come to you and get you moving again whenever we can.",
    icon: "warning",
  },
  {
    title: "Tyre Repairs & Replacements",
    description: "Puncture repairs and new tyres fitted on the spot — no need to find a tyre shop.",
    icon: "tyre",
  },
] as const;

export const whyChooseUs = [
  {
    title: "Fully equipped mobile workshop",
    description: "We bring the tools and equipment to get the job done properly.",
    icon: "van",
  },
  {
    title: "Fair, clear pricing",
    description: "High-quality work at honest prices — no garage waiting around.",
    icon: "pound",
  },
  {
    title: "Fully insured",
    description: "Professional, experienced, and fully insured for your peace of mind.",
    icon: "shield",
  },
] as const;

export const howItWorks = [
  {
    step: 1,
    title: "Call or WhatsApp us",
    description: "Tell us what’s wrong and where you are. For urgent jobs, give us a call.",
  },
  {
    step: 2,
    title: "We come to you",
    description: "Home, work, or roadside across Bristol and surrounding areas.",
  },
  {
    step: 3,
    title: "Diagnose and fix",
    description: "We assess the issue and carry out the repair on the spot wherever possible.",
  },
] as const;

/** Primary areas shown as chips; rest summarised as “and nearby”. */
export const featuredServiceAreas = [
  "Bristol",
  "Bedminster",
  "Clifton",
  "Kingswood",
  "Fishponds",
  "Brislington",
  "Portishead",
  "Keynsham",
] as const;

export const serviceAreas = [
  "Bristol",
  "Bedminster",
  "Clifton",
  "Horfield",
  "Kingswood",
  "Fishponds",
  "St George",
  "Knowle",
  "Brislington",
  "Southmead",
  "Henbury",
  "Westbury-on-Trym",
  "Portishead",
  "Clevedon",
  "Weston-super-Mare",
  "Bath",
  "Keynsham",
  "Yate",
  "Thornbury",
  "Nailsea",
] as const;

export function buildBookingMessage(data: {
  name: string;
  phone: string;
  vehicle: string;
  preferredDate: string;
  preferredTime: string;
  location: string;
  issue: string;
}): string {
  return [
    "Hi, I'd like to book a mobile mechanic.",
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Vehicle: ${data.vehicle}`,
    `Preferred date/time: ${data.preferredDate} ${data.preferredTime}`,
    `Location: ${data.location}`,
    `Issue: ${data.issue}`,
  ].join("\n");
}

export function buildContactMessage(data: {
  name: string;
  phone: string;
  message: string;
}): string {
  return [
    "Hi, I'd like to get in touch about a mobile mechanic service.",
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Message: ${data.message}`,
  ].join("\n");
}
