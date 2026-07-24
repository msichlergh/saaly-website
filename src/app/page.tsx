import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { LogoCloud } from "@/components/LogoCloud";
import { FragmentationSection } from "@/components/FragmentationSection";
import { FeatureShowcase } from "@/components/FeatureShowcase";
import { MidPageCta } from "@/components/MidPageCta";
import { TeamsSection } from "@/components/TeamsSection";
import { CapabilitiesGrid } from "@/components/CapabilitiesGrid";
import { BenefitsGrid } from "@/components/BenefitsGrid";
import { GetStartedSteps } from "@/components/GetStartedSteps";
import { IntegrationsSection } from "@/components/IntegrationsSection";
import { Testimonials } from "@/components/Testimonials";
import { PricingSection } from "@/components/PricingSection";
import { FaqSection } from "@/components/FaqSection";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <SiteHeader />
      {/* The header is fixed at 68px; the original starts its hero directly beneath it. */}
      <main className="flex-1 pt-[68px]">
        <HeroSection />
        <Reveal>
          <LogoCloud />
        </Reveal>
        <Reveal>
          <FragmentationSection />
        </Reveal>
        <Reveal>
          <FeatureShowcase />
        </Reveal>
        <Reveal>
          <MidPageCta />
        </Reveal>
        <Reveal>
          <TeamsSection />
        </Reveal>
        <Reveal>
          <CapabilitiesGrid />
        </Reveal>
        <Reveal>
          <BenefitsGrid />
        </Reveal>
        {/* NOT wrapped in <Reveal>: this section relies on position: sticky, and
            Reveal's translateY would create a containing block and break the pinning. */}
        <GetStartedSteps />
        <Reveal>
          <IntegrationsSection />
        </Reveal>
        <Reveal>
          <Testimonials />
        </Reveal>
        <Reveal>
          <PricingSection />
        </Reveal>
        <Reveal>
          <FaqSection />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
