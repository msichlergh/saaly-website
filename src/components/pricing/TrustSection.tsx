import { SectionShell } from "@/components/pricing/SectionShell";
import {
  CARD_DESCRIPTION_CLASS,
  CARD_TITLE_CLASS,
  COLUMN_PADDING_CLASS,
} from "@/components/pricing/styles";
import { trust, type TrustPillar } from "@/content/pricing";
import { cn } from "@/lib/utils";

/**
 * "Built on trust, security, and reliability" — four glyph-and-copy cells,
 * built from the homepage benefits grid's cell: a transparent 32px square that
 * sets the title row's height, the title beside it, copy underneath.
 *
 * Four across at >=1280 and two at 768-1279, so the cells stay flush with the
 * 1233px column at both widths.
 */

const GRID_CLASS = cn(
  "grid grid-cols-1 gap-8",
  "md:grid-cols-2 md:gap-0",
  "xl:grid-cols-4",
);

const CELL_CLASS = cn("flex flex-col gap-[13px] pt-0 md:pt-10", COLUMN_PADDING_CLASS);

/* Transparent square: it exists to give the glyph its optical inset and to set
   the height of the title row, not to paint anything. */
const ICON_WRAPPER_CLASS =
  "flex size-8 shrink-0 items-center justify-center rounded-[4px] text-ink";

function TrustCell({ Icon, title, description }: TrustPillar) {
  return (
    <div className={CELL_CLASS}>
      <div className="flex items-center gap-3">
        <span className={ICON_WRAPPER_CLASS}>
          <Icon className="size-[18px]" />
        </span>
        <h3 className={CARD_TITLE_CLASS}>{title}</h3>
      </div>
      <p className={CARD_DESCRIPTION_CLASS}>{description}</p>
    </div>
  );
}

export function TrustSection() {
  return (
    <SectionShell
      heading={trust.heading}
      lead={trust.lead}
      headingWidthClass="max-w-[480px]"
      leadWidthClass="max-w-[560px]"
    >
      <div className={GRID_CLASS}>
        {trust.pillars.map((pillar) => (
          <TrustCell key={pillar.title} {...pillar} />
        ))}
      </div>
    </SectionShell>
  );
}
