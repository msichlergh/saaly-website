import type { Metadata } from "next";

import { FaqSection } from "@/components/FaqSection";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutTestimonials } from "@/components/about/AboutTestimonials";
import { ImpactStats } from "@/components/about/ImpactStats";
import { OurStory } from "@/components/about/OurStory";
import { TeamCulture } from "@/components/about/TeamCulture";
import { TeamGrid } from "@/components/about/TeamGrid";
import { aboutMeta } from "@/content/about";

export function generateMetadata(): Metadata {
  return {
    title: aboutMeta.title,
    description: aboutMeta.description,
  };
}

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      {/* The header is fixed at 68px; the hero starts directly beneath it. */}
      <main className="flex-1 pt-[68px]">
        <AboutHero />
        <Reveal>
          <OurStory />
        </Reveal>
        <Reveal>
          <AboutTestimonials />
        </Reveal>
        <Reveal>
          <ImpactStats />
        </Reveal>
        <Reveal>
          <TeamGrid />
        </Reveal>
        <Reveal>
          <TeamCulture />
        </Reveal>
        <Reveal>
          {/* Identical to the homepage FAQ — same five questions, heading and
              lead — so the existing section is reused rather than duplicated. */}
          <FaqSection />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
