import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * The section shell every Saaly section is built from: full-bleed white band,
 * 24/48/96px page gutter, a 1233px content column, 80px of top padding and a
 * 60px gap between the header and the body.
 *
 * Documented in `docs/research/DESIGN_SYSTEM.md`; hoisted here so the six
 * /about sections declare it once instead of six times.
 */
interface SectionShellProps {
  children: ReactNode;
  /** Anchor target — only the story section needs one. */
  id?: string;
  /** Accessible name for sections whose heading is not their first child. */
  "aria-label"?: string;
  /** Extra classes for the content column (e.g. a different vertical rhythm). */
  className?: string;
}

const GUTTER_CLASS = "px-6 md:px-12 xl:px-24";

const COLUMN_CLASS = "mx-auto flex w-full max-w-[1233px] flex-col gap-[60px] pt-20";

export function SectionShell({
  children,
  id,
  "aria-label": ariaLabel,
  className,
}: SectionShellProps) {
  return (
    <section id={id} aria-label={ariaLabel} className="bg-white">
      <div className={GUTTER_CLASS}>
        <div className={cn(COLUMN_CLASS, className)}>{children}</div>
      </div>
    </section>
  );
}

interface SectionHeaderProps {
  title: string;
  lead: string;
  /** Rendered under the lead — the team section puts its CTA here. */
  children?: ReactNode;
  /** Caps the h2 so it wraps the way the live site does. */
  titleClassName?: string;
}

/* Inner columns inset a further 40px at >=1280 and 24px at >=768; below that
   the page gutter is the only horizontal inset. */
const HEADER_CLASS =
  "flex flex-col items-center gap-4 px-0 text-center md:px-6 xl:px-10";

const TITLE_CLASS = cn(
  "font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

const LEAD_CLASS = "max-w-[440px] text-[16px] leading-[25.6px] text-muted-ink";

/** Centred h2 + lead paragraph — the header shape five of the six sections use. */
export function SectionHeader({
  title,
  lead,
  children,
  titleClassName,
}: SectionHeaderProps) {
  return (
    <header className={HEADER_CLASS}>
      <h2 className={cn(TITLE_CLASS, titleClassName)}>{title}</h2>
      <p className={LEAD_CLASS}>{lead}</p>
      {children}
    </header>
  );
}
