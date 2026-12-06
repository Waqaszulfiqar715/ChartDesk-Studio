import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { Hero } from "@/components/home/Hero";
import { FeatureGrid } from "@/components/home/FeatureGrid";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Positioning } from "@/components/home/Positioning";
import { Faq } from "@/components/home/Faq";
import { ContactCallout } from "@/components/home/ContactCallout";
import { site } from "@/config/site";

export default function Home() {
  useDocumentTitle(
    `${site.brand} — Charting & Backtesting Data Workspace for Research`,
  );

  return (
    <>
      <Hero />
      <FeatureGrid />
      <HowItWorks />
      <Positioning />
      <Faq />
      <ContactCallout />
    </>
  );
}
