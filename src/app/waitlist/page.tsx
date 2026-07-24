import type { Metadata } from "next";
import type { ComponentType } from "react";
import Image from "next/image";

import { ConversionForm } from "@/components/forms/ConversionForm";
import {
  BoltIcon,
  ClockIcon,
  IdeaIcon,
  LayersIcon,
  OnboardingIcon,
  PrioritySupportIcon,
  type IconProps,
} from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  conversionSeo,
  waitlist,
  type SupportCard,
  type WaitlistBenefit,
  type WaitlistBenefitIcon,
} from "@/content/conversion";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: conversionSeo.title,
    description: conversionSeo.description,
    alternates: { canonical: routes.waitlist },
    openGraph: {
      title: conversionSeo.title,
      description: conversionSeo.description,
      url: routes.waitlist,
      type: "website",
    },
  };
}

const BENEFIT_ICONS: Record<WaitlistBenefitIcon, ComponentType<IconProps>> = {
  bolt: BoltIcon,
  layers: LayersIcon,
  onboarding: OnboardingIcon,
  idea: IdeaIcon,
  clock: ClockIcon,
  prioritySupport: PrioritySupportIcon,
};

/* Standard section shell: 1233px container, 96px desktop gutter, 80px top
   padding, 60px between a header and its body. */
const SECTION_CLASS = "bg-white";
const GUTTER_CLASS = "px-6 md:px-12 xl:px-24";
const CONTAINER_CLASS =
  "mx-auto flex w-full max-w-[1233px] flex-col gap-[60px] pt-20";

const SECTION_HEADER_CLASS =
  "flex flex-col items-center gap-4 px-0 text-center md:px-10";

const SECTION_HEADING_CLASS = cn(
  "max-w-[520px] font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

const SECTION_LEAD_CLASS =
  "max-w-[460px] text-[16px] leading-[25.6px] text-muted-ink";

/* The hero column is narrower than the section it sits in: headline, lead and a
   single-field form read better at 560px than across the full grid. */
const HERO_COLUMN_CLASS =
  "mx-auto flex w-full max-w-[560px] flex-col items-center gap-4 text-center";

const HERO_HEADING_CLASS = cn(
  "font-heading font-medium text-ink",
  "text-[32px] leading-[38.4px] tracking-[-0.64px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
  "lg:text-[48px] lg:leading-[57.6px] lg:tracking-[-1.92px]",
);

const SOCIAL_PROOF_TEXT_CLASS =
  "text-[14px] leading-[19.6px] font-medium text-muted-ink";

/* 32px circles overlapping by 8px. The white ring separates them on white. */
const AVATAR_CLASS =
  "size-8 rounded-full border-2 border-white bg-surface object-contain";

const CARD_TITLE_CLASS =
  "font-heading text-[18px] leading-[21.6px] font-medium text-ink";

const CARD_BODY_CLASS = "text-[14px] leading-[19.6px] text-muted-ink";

const BENEFIT_ICON_WRAPPER_CLASS =
  "flex size-8 shrink-0 items-center justify-center rounded-[4px] text-ink";

function BenefitCell({ icon, title, description }: WaitlistBenefit) {
  const Icon = BENEFIT_ICONS[icon];

  return (
    <div className="flex flex-col gap-[13px] px-0 pt-0 md:px-6 md:pt-10 xl:px-10">
      <div className="flex items-center gap-3">
        <span className={BENEFIT_ICON_WRAPPER_CLASS}>
          <Icon className="size-[18px]" />
        </span>
        <h3 className={CARD_TITLE_CLASS}>{title}</h3>
      </div>
      <p className={cn(CARD_BODY_CLASS, "max-w-[331px]")}>{description}</p>
    </div>
  );
}

function SupportPanel({ title, description, image, alt }: SupportCard) {
  return (
    <article className="flex flex-col gap-6">
      {/* bg-surface is the media-panel fill; these illustrations are drawn on
          transparency and would float on pure white without it. */}
      <div className="overflow-hidden rounded-[12px] bg-surface p-6">
        <Image
          src={image}
          alt={alt}
          width={1896}
          height={1600}
          sizes="(min-width: 1280px) 371px, (min-width: 768px) 30vw, 100vw"
          className="h-auto w-full object-contain"
        />
      </div>
      <div className="flex flex-col gap-[7px]">
        <h3 className={CARD_TITLE_CLASS}>{title}</h3>
        <p className={cn(CARD_BODY_CLASS, "max-w-[400px]")}>{description}</p>
      </div>
    </article>
  );
}

export default function WaitlistPage() {
  return (
    <>
      <SiteHeader />

      {/* The header is fixed at 68px; every page starts directly beneath it. */}
      <main className="flex-1 pt-[68px]">
        <section className={SECTION_CLASS}>
          <div className={GUTTER_CLASS}>
            <div className={CONTAINER_CLASS}>
              <div className={HERO_COLUMN_CLASS}>
                <div className="mb-2 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
                  <div className="flex items-center gap-3">
                    {/* Decorative: the count beside the stack carries the meaning. */}
                    <ul aria-hidden="true" className="flex items-center">
                      {waitlist.socialProof.avatars.map((src) => (
                        <li key={src} className="-ml-2 first:ml-0">
                          <Image
                            src={src}
                            alt=""
                            width={32}
                            height={32}
                            className={AVATAR_CLASS}
                          />
                        </li>
                      ))}
                    </ul>
                    <span className={SOCIAL_PROOF_TEXT_CLASS}>
                      {waitlist.socialProof.joined}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="hidden size-1 rounded-full bg-line sm:block"
                  />

                  <span className={SOCIAL_PROOF_TEXT_CLASS}>
                    {waitlist.socialProof.onboarded}
                  </span>
                </div>

                <h1 className={HERO_HEADING_CLASS}>{waitlist.heading}</h1>

                <p className="max-w-[520px] text-[16px] leading-[25.6px] text-muted-ink">
                  {waitlist.lead}
                </p>

                <ConversionForm
                  content={waitlist.form}
                  layout="inline"
                  className="mt-4 max-w-[440px]"
                />
              </div>

              <Image
                src={waitlist.heroImage.src}
                alt={waitlist.heroImage.alt}
                width={1233}
                height={597}
                priority
                sizes="(min-width: 1440px) 1233px, 100vw"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </section>

        <Reveal>
          <section className={SECTION_CLASS}>
            <div className={GUTTER_CLASS}>
              <div className={CONTAINER_CLASS}>
                <header className={SECTION_HEADER_CLASS}>
                  <h2 className={SECTION_HEADING_CLASS}>
                    {waitlist.benefits.heading}
                  </h2>
                  <p className={SECTION_LEAD_CLASS}>{waitlist.benefits.lead}</p>
                </header>

                {/* Two flush rows of three at >=1280, matching the homepage
                    benefits grid; two columns at md, one below that. */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-0 xl:grid-cols-3">
                  {waitlist.benefits.items.map((benefit) => (
                    <BenefitCell key={benefit.title} {...benefit} />
                  ))}
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className={SECTION_CLASS}>
            <div className={GUTTER_CLASS}>
              {/* Last section before the footer, so it closes with the same
                  80px the FAQ uses at the foot of the homepage. */}
              <div className={cn(CONTAINER_CLASS, "pb-20")}>
                <header className={SECTION_HEADER_CLASS}>
                  <h2 className={SECTION_HEADING_CLASS}>
                    {waitlist.support.heading}
                  </h2>
                  <p className={SECTION_LEAD_CLASS}>{waitlist.support.lead}</p>
                </header>

                <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
                  {waitlist.support.items.map((card) => (
                    <SupportPanel key={card.title} {...card} />
                  ))}
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      </main>

      <SiteFooter />
    </>
  );
}
