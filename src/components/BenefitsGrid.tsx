import type { ComponentType } from "react";

import {
  AnalyticsIcon,
  BoltIcon,
  ClockIcon,
  CollaborationIcon,
  IdeaIcon,
  LayersIcon,
  type IconProps,
} from "@/components/icons";
import { cn } from "@/lib/utils";
import type { Benefit } from "@/types/saaly";

/** A `Benefit` plus the outline glyph that sits beside its title. */
type BenefitEntry = Benefit & { Icon: ComponentType<IconProps> };

const BENEFITS: readonly BenefitEntry[] = [
  {
    Icon: ClockIcon,
    title: "Save hours weekly",
    description:
      "Automate repetitive work and focus on what actually matters.",
  },
  {
    Icon: BoltIcon,
    title: "Faster, with less effort",
    description:
      "Simplify workflows so your team can execute without friction.",
  },
  {
    Icon: IdeaIcon,
    title: "Make smarter decisions",
    description:
      "Turn data into clear, actionable insights with advanced AI.",
  },
  {
    Icon: LayersIcon,
    title: "Replace multiple tools",
    description:
      "Bring everything together on one powerful, unified digital platform.",
  },
  {
    Icon: AnalyticsIcon,
    title: "Grow without hassle",
    description:
      "Grow your workflows, data, and team without breaking systems.",
  },
  {
    Icon: CollaborationIcon,
    title: "Keep your team aligned",
    description:
      "Collaborate seamlessly in real time and stay on the same page.",
  },
];

/* The three columns are flush (411 x 3 = 1233), so every horizontal offset in a
   cell comes from the cell's own padding: 40px at >=1280 leaves the 331px text
   column the live site measures. Below 768px the page gutter is the only inset. */
const CELL_PADDING_CLASS = "px-0 md:px-6 xl:px-10";

/* 40px of top padding puts the 21.6px title line, vertically centred in the
   32px icon row, 45.2px below the grid top — the live site's 45px. */
const CELL_CLASS = cn(
  "flex flex-col gap-[13px] pt-0 md:pt-10",
  CELL_PADDING_CLASS,
);

/* Transparent 32px square: it exists to give the icon its 7px optical inset and
   to set the height of the title row, not to paint anything. */
const ICON_WRAPPER_CLASS =
  "flex size-8 shrink-0 items-center justify-center rounded-[4px] text-ink";

const ICON_CLASS = "size-[18px]";

/* Icon wrapper + 12px gap push the title 44px past the cell's content edge, so
   the title clears the icon while the description below stays flush with it. */
const TITLE_ROW_CLASS = "flex items-center gap-3";

const TITLE_CLASS =
  "font-heading text-[18px] leading-[21.6px] font-medium text-ink";

const DESCRIPTION_CLASS =
  "max-w-[331px] text-[14px] leading-[19.6px] text-muted-ink";

/* The header carries the same 40px inset as a cell at >=768; below that the page
   gutter alone supplies the live site's 24px, so the header contributes nothing. */
const HEADER_CLASS =
  "flex flex-col items-center gap-4 px-0 text-center md:px-10";

const HEADING_CLASS = cn(
  "max-w-[520px] font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

const DESCRIPTION_LEAD_CLASS =
  "max-w-[440px] text-[16px] leading-[25.6px] text-muted-ink";

/* Two flush rows of three at >=1280, each row pinned to the live 159px pitch.
   At 768-1279 the pitch comes from the cells' own top padding instead, and
   below 768 the columns collapse and a 32px gap separates the stacked cells. */
const GRID_CLASS = cn(
  "grid grid-cols-1 gap-8",
  "md:grid-cols-2 md:gap-0",
  "xl:grid-cols-3 xl:auto-rows-[159px]",
);

function BenefitCell({ Icon, title, description }: BenefitEntry) {
  return (
    <div className={CELL_CLASS}>
      <div className={TITLE_ROW_CLASS}>
        <span className={ICON_WRAPPER_CLASS}>
          <Icon className={ICON_CLASS} />
        </span>
        <h3 className={TITLE_CLASS}>{title}</h3>
      </div>
      <p className={DESCRIPTION_CLASS}>{description}</p>
    </div>
  );
}

export function BenefitsGrid() {
  return (
    <section className="bg-white">
      <div className="px-6 md:px-12 xl:px-24">
        <div className="mx-auto flex w-full max-w-[1233px] flex-col gap-[60px] pt-20">
          <header className={HEADER_CLASS}>
            <h2 className={HEADING_CLASS}>
              Designed to help your business move faster and smarter
            </h2>
            <p className={DESCRIPTION_LEAD_CLASS}>
              Unify workflows, automate decisions, and move your entire business
              forward with AI-driven systems.
            </p>
          </header>

          <div className={GRID_CLASS}>
            {BENEFITS.map((benefit) => (
              <BenefitCell key={benefit.title} {...benefit} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
