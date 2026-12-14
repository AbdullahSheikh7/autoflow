import Hero from "@/components/homepage/hero";
import {
  FAQSection,
  FeatureBento,
  FounderNote,
  HowItWorks,
  IntegrationStrip,
  IntegrationsShowcase,
  PricingPreview,
  TemplatesShowcase,
} from "@/components/homepage/sections";
import { CTABand } from "@/components/marketing/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntegrationStrip />
      <FeatureBento />
      <HowItWorks />
      <IntegrationsShowcase />
      <TemplatesShowcase />
      <PricingPreview />
      <FounderNote />
      <FAQSection />
      <CTABand />
    </>
  );
}
