import Image from "next/image";
import Link from "next/link";

import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Feature } from "@/types/saaly";

/* Saaly's feature rows carry a name ("AI assistant") plus a one-line
   description under it — there is no eyebrow above the name, so the shared
   `Feature` shape is reused minus that field. */
type FeatureRow = Omit<Feature, "eyebrow"> & { description: string };

/* Rendered top to bottom; rows alternate sides from the first one onwards. */
const FEATURES: readonly FeatureRow[] = [
  {
    title: "AI assistant",
    description:
      "Work faster with an AI that deeply understands your business",
    bullets: [
      "Natural language commands",
      "Workflows & insights generation",
      "Context retention",
    ],
    ctaLabel: "Explore product",
    ctaHref: routes.product.aiAssistant,
    image: "/images/features/ai-assistant.png",
    alt: "Screenshot of the help page for David, displaying FAQs and support options for user assistance.",
  },
  {
    title: "Intelligent automation",
    description: "Automate workflows without complexity or manual effort",
    bullets: [
      "Workflow builder",
      "Trigger-based actions",
      "Cross-tool integration logic",
    ],
    ctaLabel: "Explore product",
    ctaHref: routes.product.intelligentAutomation,
    image: "/images/features/intelligent-automation.png",
    alt: "Screenshot showing the steps to create a new task in a project management application interface.",
  },
  {
    title: "Real-time insights",
    description: "Turn data into decisions, instantly with real-time insights",
    bullets: [
      "Live data dashboards",
      "Custom report builder",
      "Data aggregation engine",
    ],
    ctaLabel: "Explore product",
    ctaHref: routes.product.realTimeInsights,
    image: "/images/features/real-time-insights.png",
    alt: "Screenshot of a performance tracking app displaying key metrics and analytics for a company's financial performance.",
  },
  {
    title: "Team collaboration",
    description: "Work together in real time, without friction and delays",
    bullets: [
      "Shared workspaces",
      "Real-time editing & updates",
      "Task & workflow management",
    ],
    ctaLabel: "Explore product",
    ctaHref: routes.product.teamCollaboration,
    image: "/images/features/team-collaboration.png",
    alt: "Diagram illustrating individuals linked to a project, showcasing their roles and connections within the team structure.",
  },
];

/* 40px of inset at >=1280 is what puts the left-hand text at x=136 on a 1425px
   viewport; the same inset applies on the inner side, so the copy measures the
   live site's ~537px. Below 768 the copy runs edge to edge. */
const COLUMN_PADDING_CLASS = "px-0 md:px-6 xl:px-10";

/* 617px is the image's fixed width at >=1280; the copy takes the remaining
   616px of the 1233px content column. Rows are flush (gap 0) at that size. */
const ROW_CLASS = cn(
  "flex flex-col gap-6",
  "md:grid md:grid-cols-2 md:items-center md:gap-0",
  "xl:h-[450px]",
);

const TEXT_COLUMN_CLASS = cn("flex flex-col gap-8", COLUMN_PADDING_CLASS);

const IMAGE_CLASS = "w-full h-auto object-contain xl:h-[450px]";

const TITLE_CLASS =
  "font-heading text-[18px] leading-[21.6px] font-medium text-ink";

const DESCRIPTION_CLASS = "text-[14px] leading-[19.6px] text-muted-ink";

/* A 4px dot centred in a 6px box; 6 + 12 of gap puts each label 18px in. */
const BULLET_MARKER_CLASS = "mx-px size-1 shrink-0 rounded-[5px] bg-muted-ink";

const CTA_CLASS = cn(
  "inline-flex h-9 items-center justify-center self-start rounded-[6px] px-4",
  "bg-surface-2 text-[14px] font-medium leading-5 text-ink",
  "transition-colors duration-150 hover:bg-line",
  "focus-visible:outline-2 focus-visible:outline-offset-2",
);

function FeatureRowBlock({
  feature,
  textFirst,
}: {
  feature: FeatureRow;
  textFirst: boolean;
}) {
  return (
    /* The DOM order is image then copy, which is the reading order below 768px
       where the alternation is dropped. `order` re-sides the pair from 768 up. */
    <div
      className={cn(
        ROW_CLASS,
        textFirst && "xl:grid-cols-[1fr_617px]",
        !textFirst && "xl:grid-cols-[617px_1fr]",
      )}
    >
      <Image
        src={feature.image}
        alt={feature.alt}
        width={617}
        height={450}
        sizes="(min-width: 1280px) 617px, (min-width: 768px) 50vw, 100vw"
        className={cn(
          IMAGE_CLASS,
          textFirst && "md:order-2",
          !textFirst && "md:order-1",
        )}
      />

      <div
        className={cn(
          TEXT_COLUMN_CLASS,
          textFirst && "md:order-1",
          !textFirst && "md:order-2",
        )}
      >
        <div className="flex flex-col gap-[7px]">
          <h3 className={TITLE_CLASS}>{feature.title}</h3>
          <p className={DESCRIPTION_CLASS}>{feature.description}</p>
        </div>

        <ul className="flex flex-col gap-[6px]">
          {feature.bullets.map((bullet) => (
            <li key={bullet} className="flex h-5 items-center gap-3">
              <span aria-hidden="true" className={BULLET_MARKER_CLASS} />
              <span className={DESCRIPTION_CLASS}>{bullet}</span>
            </li>
          ))}
        </ul>

        <Link href={feature.ctaHref} className={CTA_CLASS}>
          {feature.ctaLabel}
        </Link>
      </div>
    </div>
  );
}

export function FeatureShowcase() {
  return (
    <section className="bg-white">
      <div className="px-6 md:px-12 xl:px-24">
        <div className="mx-auto flex w-full max-w-[1233px] flex-col gap-[60px] pt-20">
          <header
            className={cn(
              "flex flex-col items-center gap-4 text-center",
              COLUMN_PADDING_CLASS,
            )}
          >
            <h2
              className={cn(
                "max-w-[390px] font-heading font-medium text-ink",
                "text-[28px] leading-[33.6px] tracking-[-0.56px]",
                "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
              )}
            >
              Everything you need to build &amp; scale with AI
            </h2>
            <p className="max-w-[430px] text-[16px] leading-[25.6px] text-muted-ink">
              AI-driven tools to streamline tasks, generate insights, and boost
              your team&rsquo;s new levels of productivity.
            </p>
          </header>

          <div className="flex flex-col gap-10 xl:gap-0">
            {FEATURES.map((feature, index) => (
              <FeatureRowBlock
                key={feature.title}
                feature={feature}
                textFirst={index % 2 === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
