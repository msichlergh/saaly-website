import type { Metadata } from "next";

import { LogoCloud } from "@/components/LogoCloud";
import { PricingSection } from "@/components/PricingSection";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { GrowthImpact } from "@/components/pricing/GrowthImpact";
import { PlanComparison } from "@/components/pricing/PlanComparison";
import { PricingFaq } from "@/components/pricing/PricingFaq";
import { SupportSection } from "@/components/pricing/SupportSection";
import { TrustSection } from "@/components/pricing/TrustSection";
import { pricingMeta } from "@/content/pricing";

export function generateMetadata(): Metadata {
  return {
    title: pricingMeta.title,
    description: pricingMeta.description,
    openGraph: {
      title: pricingMeta.title,
      description: pricingMeta.description,
      type: "website",
    },
  };
}

/**
 * /pricing — seven sections.
 *
 * S1 is the homepage's measured `PricingSection` in its `hero` variant: the
 * page opens straight onto the plan cards, with the shared heading promoted to
 * the page `h1`. S2 is the homepage logo cloud verbatim — same heading, same
 * marks. S3 through S7 are new.
 */
export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      {/* The header is fixed at 68px; the section's own pt-20 supplies the 80px
          below it, exactly as the homepage hero does. */}
      <main className="flex-1 pt-[68px]">
        <PricingSection variant="hero" />
        <Reveal>
          <LogoCloud />
        </Reveal>
        <Reveal>
          <PlanComparison />
        </Reveal>
        <Reveal>
          <GrowthImpact />
        </Reveal>
        <Reveal>
          <TrustSection />
        </Reveal>
        <Reveal>
          <SupportSection />
        </Reveal>
        <Reveal>
          <PricingFaq />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
