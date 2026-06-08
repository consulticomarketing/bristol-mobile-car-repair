import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, Caveat } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { WhatsAppStickyBar } from "@/components/whatsapp-sticky-bar";
import { LocalBusinessSchema } from "@/components/local-business-schema";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Mobile Mechanic Bristol | Bristol Mobile Car Repair",
    template: "%s | Bristol Mobile Car Repair",
  },
  description:
    "Bristol Mobile Car Repair — professional mobile mechanic covering Bristol & surrounding areas. We come to you at home, work, or roadside. WhatsApp 07802 415533 or call 0117 235 1625 to book.",
  keywords: [
    "mobile mechanic Bristol",
    "mobile car repair Bristol",
    "car repair Bristol",
    "roadside assistance Bristol",
    "pre-MOT inspection Bristol",
  ],
  openGraph: {
    title: "Mobile Mechanic Bristol | Bristol Mobile Car Repair",
    description:
      "Professional mobile mechanic in Bristol. We come to you — home, work, or roadside. WhatsApp 07802 415533 or call 0117 235 1625.",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Mobile Mechanic Bristol | Bristol Mobile Car Repair",
    description:
      "Professional mobile mechanic in Bristol. WhatsApp 07802 415533 or call 0117 235 1625.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body className={`${barlow.variable} ${barlowCondensed.variable} ${caveat.variable} font-body antialiased`}>
        <LocalBusinessSchema />
        <SiteHeader />
        <main className="pb-16">{children}</main>
        <SiteFooter />
        <WhatsAppButton />
        <WhatsAppStickyBar />
      </body>
    </html>
  );
}
