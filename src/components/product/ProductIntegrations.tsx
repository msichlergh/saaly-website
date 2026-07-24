import Link from "next/link";

import { productIntegrations } from "@/content/product";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Integration } from "@/types/saaly";

import { ProductSection } from "./ProductSection";

/**
 * Section 4 — the two-row logo marquee.
 *
 * Identical to the homepage `IntegrationsSection` except for the "See more"
 * link underneath, which only the product pages carry. The homepage component
 * keeps its own copy of the marquee rather than being generalised, so the two
 * can be tuned independently; the ten cards themselves are shared, and live in
 * `@/content/product`.
 */

const TRACK_CLASS = "saaly-product-integrations-track";

/**
 * Each track holds the same five cards twice and animates to -50%, so the
 * second set lands exactly where the first began and the loop is invisible.
 *
 * For that to hold, each set must be exactly half the track — which is why the
 * 24px separator between the two sets lives *inside* the set as trailing
 * padding (`pr-6`) rather than as a `gap` on the track. A track-level gap would
 * make the halves unequal and the loop would jump 12px every cycle.
 */
const MARQUEE_CSS = `
@keyframes saaly-product-integrations-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
.${TRACK_CLASS} {
  animation: saaly-product-integrations-scroll 40s linear infinite;
  will-change: transform;
}
.${TRACK_CLASS}:hover {
  animation-play-state: paused;
}
@media (prefers-reduced-motion: reduce) {
  .${TRACK_CLASS} {
    animation: none;
  }
}
`;

/* overflow-hidden cuts at the padding box, so the 40px inset positions the
   track without narrowing the window: cards deliberately bleed past both edges
   of the 1233px container, exactly as the live site paints them. */
const MARQUEE_CLASS = "overflow-hidden px-0 md:px-10";

/* w-max keeps the two sets at their natural width inside a container that is
   narrower than they are; without it the flex line would compress them. */
const TRACK_LAYOUT_CLASS = "flex w-max";

const SET_CLASS = "flex shrink-0 gap-6 pr-6";

const CARD_CLASS = cn(
  "flex w-[220px] shrink-0 flex-col gap-3 rounded-[8px] p-4",
  "md:w-[260px]",
);

const NAME_CLASS = "text-[14px] leading-[19.6px] font-medium text-ink";

/* 12/18 over the 228px content box (260 minus the 32px padding) puts every
   description on two lines, which is what makes each row 131.5px tall. */
const DESCRIPTION_CLASS = "text-[12px] leading-[18px] text-muted-ink";

/* Tertiary button: the surface-2 chip, not the dark primary. */
const MORE_CLASS = cn(
  "inline-flex h-9 items-center justify-center rounded-[6px] px-4",
  "bg-surface-2 text-[14px] leading-[19.6px] font-medium text-ink",
  "transition-colors duration-150 hover:bg-line outline-none",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
);

function IntegrationCard({ logo, name, description }: Integration) {
  return (
    <li className={CARD_CLASS}>
      {/* These ten marks carry their own fills (Tripe's white-on-indigo, the
          webhook glyph's two-tone pink and slate), so they have to be painted
          as images rather than masked to a single colour. next/image is not an
          option either: the optimizer rejects SVG unless next.config sets
          dangerouslyAllowSVG. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo}
        alt=""
        width={20}
        height={20}
        className="size-5 shrink-0"
      />
      <p className={NAME_CLASS}>{name}</p>
      <p className={DESCRIPTION_CLASS}>{description}</p>
    </li>
  );
}

interface MarqueeRowProps {
  readonly items: readonly Integration[];
  /**
   * Negative delay to start the row part-way through its cycle. Row 2 runs
   * ~2s ahead so the two tracks never line up card-for-card.
   */
  readonly delay?: string;
}

function MarqueeRow({ items, delay }: MarqueeRowProps) {
  const cards = items.map((item) => (
    <IntegrationCard key={item.name} {...item} />
  ));

  return (
    <div
      className={cn(TRACK_CLASS, TRACK_LAYOUT_CLASS)}
      style={{ animationDelay: delay }}
    >
      <ul className={SET_CLASS}>{cards}</ul>
      {/* Duplicate set: it exists only to close the loop, so it is hidden from
          assistive tech and each integration is announced once. */}
      <ul aria-hidden="true" className={SET_CLASS}>
        {cards}
      </ul>
    </div>
  );
}

export function ProductIntegrations() {
  return (
    <>
      <style>{MARQUEE_CSS}</style>

      <ProductSection
        heading={productIntegrations.heading}
        lead={productIntegrations.lead}
        className="gap-[52px]"
      >
        <div className="flex flex-col items-center gap-10">
          <div className={cn(MARQUEE_CLASS, "w-full")}>
            <div className="flex flex-col gap-6">
              <MarqueeRow items={productIntegrations.rowOne} />
              <MarqueeRow items={productIntegrations.rowTwo} delay="-2s" />
            </div>
          </div>

          <Link href={routes.home} className={MORE_CLASS}>
            {productIntegrations.moreLabel}
          </Link>
        </div>
      </ProductSection>
    </>
  );
}
