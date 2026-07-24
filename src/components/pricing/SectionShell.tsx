import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * The section shell every centred block on saaly.framer.ai is built from:
 * a full-bleed white section, the page gutter, a 1233px content column with
 * 80px of top padding, and a centred header 60px above the body.
 *
 * Four of the seven /pricing sections use it verbatim. The plan cards come from
 * `PricingSection`, the logo cloud has its own row layout, and the FAQ is
 * left-aligned in two columns — those three build their own shells.
 */

const GUTTER_CLASS = "px-6 md:px-12 xl:px-24";

const CONTAINER_CLASS =
  "mx-auto flex w-full max-w-[1233px] flex-col gap-[60px] pt-20";

const HEADER_CLASS = "flex flex-col items-center gap-4 px-0 text-center md:px-10";

/* Section h2: Geist 500, 36/43.2/-0.72px, stepping down to 28px below 768. */
const HEADING_CLASS = cn(
  "font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

/* Section lead: Inter 400, 16/25.6. */
const LEAD_CLASS = "text-[16px] leading-[25.6px] text-muted-ink";

interface SectionShellProps {
  heading: string;
  lead: string;
  /**
   * Max-width utility pinning the heading's line wrap, e.g. `max-w-[420px]`.
   * The live site fixes each header's wrap with an explicit width rather than
   * letting the text run the full column.
   */
  headingWidthClass: string;
  leadWidthClass: string;
  /** Extra classes for the content column — the last section adds `pb-20`. */
  containerClassName?: string;
  children: ReactNode;
}

export function SectionShell({
  heading,
  lead,
  headingWidthClass,
  leadWidthClass,
  containerClassName,
  children,
}: SectionShellProps) {
  return (
    <section className="bg-white">
      <div className={GUTTER_CLASS}>
        <div className={cn(CONTAINER_CLASS, containerClassName)}>
          <header className={HEADER_CLASS}>
            <h2 className={cn(HEADING_CLASS, headingWidthClass)}>{heading}</h2>
            <p className={cn(LEAD_CLASS, leadWidthClass)}>{lead}</p>
          </header>

          {children}
        </div>
      </div>
    </section>
  );
}
