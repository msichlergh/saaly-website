import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * The shell every section on saaly.framer.ai is built from, plus the handful of
 * type classes the product template repeats across its five body sections.
 *
 * Keeping them here rather than re-declaring them per section is the only way
 * the four pages stay pixel-identical to each other as they get edited: a
 * heading that drifts to 34px in one section drifts in exactly one place.
 */

/** Page gutter: 24 / 48 / 96px. The 96px is the measured desktop gutter. */
export const PRODUCT_GUTTER_CLASS = "px-6 md:px-12 xl:px-24";

/**
 * Inner columns inset a further 40px from 1280px up. Below 768px the page
 * gutter is the only inset, which is why this starts at `px-0`.
 */
export const PRODUCT_COLUMN_PADDING_CLASS = "px-0 md:px-6 xl:px-10";

/** Section h2: 36/43.2/-0.72px, dropping to 28/33.6/-0.56px below 768px. */
export const PRODUCT_HEADING_CLASS = cn(
  "font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

/** Section lead: Inter 16/25.6. */
export const PRODUCT_LEAD_CLASS = "text-[16px] leading-[25.6px] text-muted-ink";

/** Card / item title: Geist 500 18/21.6. */
export const PRODUCT_CARD_TITLE_CLASS =
  "font-heading text-[18px] leading-[21.6px] font-medium text-ink";

/** Card body copy: Inter 14/19.6. */
export const PRODUCT_CARD_BODY_CLASS =
  "text-[14px] leading-[19.6px] text-muted-ink";

/* Every image on this site computes to object-fit: contain. Never cover. */
export const PRODUCT_IMAGE_CLASS = "h-auto w-full object-contain";

interface ProductSectionProps {
  readonly heading: string;
  readonly lead: string;
  readonly children: ReactNode;
  /** Applied to the 1233px content column, for a section-specific gap or pad. */
  readonly className?: string;
}

/**
 * A centred header over a body. Every body section on the four product pages
 * has this shape — only the header strings and the body layout change.
 */
export function ProductSection({
  heading,
  lead,
  children,
  className,
}: ProductSectionProps) {
  return (
    <section className="bg-white">
      <div className={PRODUCT_GUTTER_CLASS}>
        <div
          className={cn(
            "mx-auto flex w-full max-w-[1233px] flex-col gap-[60px] pt-20",
            className,
          )}
        >
          <header
            className={cn(
              "flex flex-col items-center gap-4 text-center",
              PRODUCT_COLUMN_PADDING_CLASS,
            )}
          >
            <h2 className={cn(PRODUCT_HEADING_CLASS, "max-w-[520px]")}>
              {heading}
            </h2>
            <p className={cn(PRODUCT_LEAD_CLASS, "max-w-[520px]")}>{lead}</p>
          </header>

          {children}
        </div>
      </div>
    </section>
  );
}
