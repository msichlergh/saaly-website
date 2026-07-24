import type { Metadata } from "next";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { CareerHero } from "@/components/career/CareerHero";
import { CareerBenefits } from "@/components/career/CareerBenefits";
import { OpenRoles } from "@/components/career/OpenRoles";
import { TeamVoices } from "@/components/career/TeamVoices";
import { TeamCulture } from "@/components/career/TeamCulture";
import { CareerFaq } from "@/components/career/CareerFaq";

export const metadata: Metadata = {
  title: "Saaly - AI SaaS & Startups Website Framer template",
  description:
    "Saaly is a modern AI SaaS & Startup website Framer template for AI products, automation platforms, B2B SaaS products and high-growth startups to turn visitors into users. Launch a complete SaaS system with 20+ pages in hours, not weeks.",
};

export default function CareerPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 pt-[68px]">
        <CareerHero />
        <Reveal>
          <CareerBenefits />
        </Reveal>
        <Reveal>
          <OpenRoles />
        </Reveal>
        <Reveal>
          <TeamVoices />
        </Reveal>
        <Reveal>
          <TeamCulture />
        </Reveal>
        <Reveal>
          <CareerFaq />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
