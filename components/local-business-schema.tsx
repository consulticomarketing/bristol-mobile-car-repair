import { siteConfig, services } from "@/lib/site-config";

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: siteConfig.name,
    description:
      "Mobile mechanic in Bristol. We come to you at home, work, or roadside for servicing, diagnostics, repairs, pre-MOT inspections, and tyre replacements.",
    url: siteConfig.siteUrl,
    telephone: siteConfig.phone,
    areaServed: {
      "@type": "City",
      name: "Bristol",
    },
    serviceType: services.map((s) => s.title),
    priceRange: "££",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
