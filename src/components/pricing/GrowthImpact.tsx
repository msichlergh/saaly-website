import { MediaCardGrid } from "@/components/pricing/MediaCardGrid";
import { SectionShell } from "@/components/pricing/SectionShell";
import { COLUMN_PADDING_CLASS } from "@/components/pricing/styles";
import { growthImpact } from "@/content/pricing";
import { cn } from "@/lib/utils";
import type { Stat } from "@/types/saaly";

/**
 * "Built to deliver real growth impact" — three illustrated cards above the
 * four headline metrics, both inside the one section shell.
 *
 * The outline marks the metrics as `h1`. That is Framer applying the hero type
 * ramp to a number, not a document outline; they render as text here for the
 * same reason the homepage's identical block does — one `h1` per page.
 */

const STATS_CLASS = cn(
  "grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4",
  COLUMN_PADDING_CLASS,
);

/* "Big stat" from the type scale: Geist 500, 40/48/-1.6px, one step down where
   the columns get narrow. */
const STAT_VALUE_CLASS = cn(
  "font-heading font-medium text-ink",
  "text-[32px] leading-[38.4px] tracking-[-1.28px]",
  "xl:text-[40px] xl:leading-[48px] xl:tracking-[-1.6px]",
);

const STAT_LABEL_CLASS = "text-[14px] leading-[19.6px] font-medium text-muted-ink";

function StatCell({ value, label }: Stat) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <p className={STAT_VALUE_CLASS}>{value}</p>
      <p className={STAT_LABEL_CLASS}>{label}</p>
    </div>
  );
}

export function GrowthImpact() {
  return (
    <SectionShell
      heading={growthImpact.heading}
      lead={growthImpact.lead}
      headingWidthClass="max-w-[440px]"
      leadWidthClass="max-w-[520px]"
    >
      <MediaCardGrid cards={growthImpact.cards} />

      <div className={STATS_CLASS}>
        {growthImpact.stats.map((stat) => (
          <StatCell key={stat.label} {...stat} />
        ))}
      </div>
    </SectionShell>
  );
}
