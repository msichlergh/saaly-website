import Image from "next/image";

import { cn } from "@/lib/utils";
import type { Capability } from "@/types/saaly";

/* Six cards in a 2-column grid with zero gutters. The first and last span both
   columns, so the row rhythm reads wide / half+half / half+half / wide. */
const CAPABILITIES: readonly Capability[] = [
  {
    title: "Context-aware AI",
    description:
      "Understand data, users, and workflows to take intelligent automated actions in real time across the systems.",
    image: "/images/capabilities/context-aware-ai.png",
    alt: "Screenshot of a mind map illustrating various types of information and their connections.",
    wide: true,
  },
  {
    title: "Visual workflow builder",
    description:
      "Design, automate, and manage complex processes without writing any code.",
    image: "/images/capabilities/visual-workflow-builder.png",
    alt: "Visual representation of data flow, highlighting different data types and their relationships within the system.",
  },
  {
    title: "Real-time collaboration",
    description:
      "Work across teams with shared context and live updates in a unified workspace.",
    image: "/images/capabilities/real-time-collaboration.png",
    alt: 'A circle containing the words "product" and "market" positioned opposite each other.',
  },
  {
    title: "Deep integrations & API",
    description:
      "Connect your stack and unify data across systems in real time with reliability.",
    image: "/images/capabilities/deep-integrations.png",
    alt: "Black and white image featuring a prominent circle surrounding the central subject.",
  },
  {
    title: "Enterprise-grade security",
    description:
      "Advanced protection, compliance, and scalable infrastructure built in by design.",
    image: "/images/capabilities/enterprise-security.png",
    alt: "A white and blue icon featuring a padlock, symbolizing security and protection.",
  },
  {
    title: "Advanced analytics",
    description:
      "Leverage powerful insights to track performance, forecast trends, and make data-driven decisions.",
    image: "/images/capabilities/advanced-analytics.png",
    alt: "A smart watch featuring a dashboard that presents different health and fitness data readings.",
    wide: true,
  },
];

/* The live cards render their screenshot full-bleed inside the grid cell: no
   horizontal padding, no radius, pinned to 450px tall from 1280px up. Below
   that the fixed height is dropped so the asset keeps its own aspect ratio. */
// Every image on saaly.framer.ai computes to object-fit: contain — including these.
const CARD_IMAGE_CLASS = "h-auto w-full object-contain xl:h-[450px]";

/* Only the copy is inset: 40px from the cell edge, 40px below the image and
   40px above the next card. On mobile the inset collapses to 0 and the 40px
   bottom padding is replaced by the grid's 40px row gap. */
const CARD_TEXT_CLASS = "flex flex-col gap-[7px] pt-10 md:px-10 md:pb-10";

const CARD_TITLE_CLASS =
  "font-heading text-[18px] leading-[21.6px] font-medium text-ink";

/* 400px even on the wide cards, so the description never spans the full row. */
const CARD_DESCRIPTION_CLASS =
  "max-w-[400px] text-[14px] leading-[19.6px] text-muted-ink";

/* Intrinsic asset widths: a wide card fills the 1233px row, a half card its
   616.5px cell. Height is 450 for both. */
const WIDE_IMAGE = {
  width: 1233,
  sizes: "(min-width: 1280px) 1233px, 100vw",
};

const HALF_IMAGE = {
  width: 617,
  sizes: "(min-width: 1280px) 617px, (min-width: 768px) 50vw, 100vw",
};

function CapabilityCard({ capability }: { capability: Capability }) {
  const isWide = capability.wide === true;
  const image = isWide ? WIDE_IMAGE : HALF_IMAGE;

  return (
    <article className={cn("flex flex-col", isWide && "md:col-span-2")}>
      <Image
        src={capability.image}
        alt={capability.alt}
        width={image.width}
        height={450}
        sizes={image.sizes}
        className={CARD_IMAGE_CLASS}
      />
      <div className={CARD_TEXT_CLASS}>
        <h3 className={CARD_TITLE_CLASS}>{capability.title}</h3>
        <p className={CARD_DESCRIPTION_CLASS}>{capability.description}</p>
      </div>
    </article>
  );
}

export function CapabilitiesGrid() {
  return (
    <section className="bg-white">
      <div className="px-6 md:px-12 xl:px-24">
        <div className="mx-auto flex w-full max-w-[1233px] flex-col gap-[60px] pt-20">
          {/* Unlike the other section headers on the site, this one is centred. */}
          <header className="flex flex-col items-center gap-4 text-center md:px-10">
            <h2
              className={cn(
                "max-w-[390px] font-heading font-medium text-ink",
                "text-[28px] leading-[33.6px] tracking-[-0.56px]",
                "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
              )}
            >
              Powerful capabilities behind every workflow
            </h2>
            <p className="max-w-[440px] text-[16px] leading-[25.6px] text-muted-ink">
              From AI-driven execution to real-time data orchestration, together
              to power faster, smarter operations.
            </p>
          </header>

          {/* Below 768px every card drops to a single full-width column and the
              span-2 flag is ignored, so the flow is simply 1 through 6. */}
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-0">
            {CAPABILITIES.map((capability) => (
              <CapabilityCard key={capability.title} capability={capability} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
