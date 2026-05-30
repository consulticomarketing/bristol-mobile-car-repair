import { HeroSection } from "@/components/hero-section";
import { CtaStrip } from "@/components/cta-strip";
import { ServicesSection } from "@/components/services-section";
import { WhyChooseUsSection } from "@/components/why-choose-us-section";
import { ServiceAreaSection } from "@/components/service-area-section";
import { ContactCtaBlock } from "@/components/contact-cta-block";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CtaStrip />
      <ServicesSection />
      <WhyChooseUsSection />
      <CtaStrip />
      <ServiceAreaSection />
      <ContactCtaBlock />
    </>
  );
}
