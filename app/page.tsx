import { HeroSection } from "@/components/hero-section";
import { TrustBar } from "@/components/trust-bar";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { ServicesSection } from "@/components/services-section";
import { CtaStrip } from "@/components/cta-strip";
import { WhyChooseUsSection } from "@/components/why-choose-us-section";
import { ServiceAreaSection } from "@/components/service-area-section";
import { ContactCtaBlock } from "@/components/contact-cta-block";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <HowItWorksSection />
      <ServicesSection />
      <CtaStrip />
      <WhyChooseUsSection />
      <ServiceAreaSection />
      <ContactCtaBlock />
    </>
  );
}
