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
    description: "Keep your vehicle running at its best.",
    icon: "oil",
  },
  {
    title: "Diagnostics",
    description: "Advanced diagnostics to find the problem fast.",
    icon: "engine",
  },
  {
    title: "Repairs",
    description: "Professional repairs carried out at your location.",
    icon: "wrench",
  },
  {
    title: "Pre-MOT Inspections",
    description: "Make sure your car is ready for its test.",
    icon: "clipboard",
  },
  {
    title: "Roadside Assistance & Repairs",
    description: "Breakdown? We'll come to you.",
    icon: "warning",
  },
  {
    title: "Tyre Repairs & Replacements",
    description: "Puncture repairs and new tyres fitted on the spot.",
    icon: "tyre",
  },
] as const;

export const whyChooseUs = [
  {
    title: "Fully Equipped Mobile Workshop",
    description: "We have the tools & equipment to get the job done.",
    icon: "van",
  },
  {
    title: "Saves You Time",
    description: "No need to travel — we work around you.",
    icon: "clock",
  },
  {
    title: "Competitive Pricing",
    description: "High quality service at fair prices.",
    icon: "pound",
  },
  {
    title: "Reliable & Professional",
    description: "Trusted, experienced & fully insured.",
    icon: "shield",
  },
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
