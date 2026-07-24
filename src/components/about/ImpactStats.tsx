import { stats, statsSummary } from "@/content/about";
import { cn } from "@/lib/utils";

import { SectionShell } from "./SectionShell";
import type { Stat } from "@/types/saaly";

/* Two columns until 768px, then four across the 1153px content box. The 40px
   inset at >=1280 keeps the outer numbers on the same rails as every other
   section body. */
const GRID_CLASS = cn(
  "grid grid-cols-2 gap-x-6 gap-y-10 px-0 md:grid-cols-4 md:px-6 xl:px-10",
);

/* The live page marks these numbers up as h1, not as body text — kept as-is so
   the document outline matches the original. */
const VALUE_CLASS = cn(
  "font-heading font-medium text-ink",
  "text-[32px] leading-[38.4px] tracking-[-1.28px]",
  "xl:text-[40px] xl:leading-[48px] xl:tracking-[-1.6px]",
);

const LABEL_CLASS = "text-[14px] leading-[19.6px] font-medium text-muted-ink";

function StatCell({ value, label }: Stat) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <h1 className={VALUE_CLASS}>{value}</h1>
      <p className={LABEL_CLASS}>{label}</p>
    </div>
  );
}

/* The summary sits *below* the numbers on the live page: the metrics land
   first and the sentence underneath explains who they belong to. */
const SUMMARY_CLASS =
  "flex flex-col items-center gap-4 px-0 text-center md:px-6 xl:px-10";

const SUMMARY_TITLE_CLASS = cn(
  "max-w-[520px] font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

const SUMMARY_LEAD_CLASS =
  "max-w-[440px] text-[16px] leading-[25.6px] text-muted-ink";

export function ImpactStats() {
  return (
    <SectionShell aria-label="Our impact in numbers">
      <div className={GRID_CLASS}>
        {stats.map((stat) => (
          <StatCell key={stat.label} {...stat} />
        ))}
      </div>

      <div className={SUMMARY_CLASS}>
        <h2 className={SUMMARY_TITLE_CLASS}>{statsSummary.title}</h2>
        <p className={SUMMARY_LEAD_CLASS}>{statsSummary.lead}</p>
      </div>
    </SectionShell>
  );
}
