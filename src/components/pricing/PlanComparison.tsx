import Link from "next/link";

import { CheckAllIcon, MinusIcon } from "@/components/icons";
import { SectionShell } from "@/components/pricing/SectionShell";
import { PRIMARY_BUTTON_CLASS } from "@/components/pricing/styles";
import { comparison, type PlanCell } from "@/content/pricing";
import { cn } from "@/lib/utils";

/**
 * "Compare plans at a glance" — one real table, four columns.
 *
 * The live site swaps to a stacked card list on phones. This clone keeps a
 * single table and lets it scroll inside its own container instead: the same
 * information, one DOM, and a header row that assistive tech can associate with
 * every cell. The page body never scrolls sideways.
 */

/* Below the table's natural width the columns would crush; 680px is the point
   at which the four columns still read, so that is where scrolling starts. */
const SCROLLER_CLASS = "overflow-x-auto";

const TABLE_CLASS = "w-full min-w-[680px] border-collapse text-left";

/* A hairline under every row is the only rule the table draws. */
const ROW_BORDER_CLASS = "border-b border-line";

/* Cells run flush to the container's edges so the table shares the 1233px
   column's left and right edges with the section header above it. */
const CELL_INSET_CLASS = "px-4 first:pl-0 last:pr-0";

const COLUMN_HEAD_CLASS = cn(
  ROW_BORDER_CLASS,
  CELL_INSET_CLASS,
  "pb-4 align-bottom font-heading text-[18px] leading-[21.6px] font-medium text-ink",
);

/* The badge repeats the plan cards' treatment one step smaller: near-black
   fill, Inter 500 12/18. */
const BADGE_CLASS =
  "ml-2 inline-flex h-[18px] items-center rounded-[4px] bg-near-black px-2 align-middle text-[12px] leading-[18px] font-medium text-white";

/* Feature names are h6 on the live site; as row headers they carry the same
   16px Geist 500 with the scale's -0.02em tracking. */
const ROW_HEAD_CLASS = cn(
  ROW_BORDER_CLASS,
  CELL_INSET_CLASS,
  "py-[18px] font-heading text-[16px] leading-[19.2px] font-medium tracking-[-0.32px] text-ink",
);

const CELL_CLASS = cn(
  ROW_BORDER_CLASS,
  CELL_INSET_CLASS,
  "py-[18px] text-[14px] leading-[19.6px] text-ink",
);

const CTA_CELL_CLASS = cn(CELL_INSET_CLASS, "pt-6");

/* Cells hold either a bare string or a glyph, so the glyph is inline-level and
   sits on the text's centre line rather than its baseline. */
const ICON_CLASS = "inline-block size-4 align-middle text-ink";

/* An absent feature is muted rather than coloured — the palette carries no
   negative colour, and #9c9c9c is the tertiary grey the site already uses. */
const ABSENT_ICON_CLASS = "inline-block size-4 align-middle text-grey-400";

function ComparisonValue({ cell }: { cell: PlanCell }) {
  if (cell.kind === "text") {
    return cell.label;
  }

  if (cell.kind === "included") {
    return (
      <>
        <CheckAllIcon aria-hidden="true" className={ICON_CLASS} />
        <span className="sr-only">Included</span>
      </>
    );
  }

  return (
    <>
      <MinusIcon aria-hidden="true" className={ABSENT_ICON_CLASS} />
      <span className="sr-only">Not included</span>
    </>
  );
}

export function PlanComparison() {
  return (
    <SectionShell
      heading={comparison.heading}
      lead={comparison.lead}
      headingWidthClass="max-w-[420px]"
      leadWidthClass="max-w-[520px]"
    >
      <div className={SCROLLER_CLASS}>
        <table className={TABLE_CLASS}>
          <caption className="sr-only">{comparison.heading}</caption>

          {/* The feature column takes a third; the three plans split the rest. */}
          <colgroup>
            <col className="w-[34%]" />
            <col className="w-[22%]" />
            <col className="w-[22%]" />
            <col className="w-[22%]" />
          </colgroup>

          <thead>
            <tr>
              <th scope="col" className={COLUMN_HEAD_CLASS}>
                {comparison.featuresLabel}
              </th>
              {comparison.columns.map((column) => (
                <th key={column.plan} scope="col" className={COLUMN_HEAD_CLASS}>
                  {column.plan}
                  {column.badge !== undefined && (
                    <span className={BADGE_CLASS}>{column.badge}</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {comparison.rows.map((row) => (
              <tr key={row.feature}>
                <th scope="row" className={ROW_HEAD_CLASS}>
                  {row.feature}
                </th>
                {row.cells.map((cell, index) => (
                  <td
                    key={comparison.columns[index].plan}
                    className={CELL_CLASS}
                  >
                    <ComparisonValue cell={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>

          <tfoot>
            <tr>
              <td className={CTA_CELL_CLASS} />
              {comparison.columns.map((column) => (
                <td key={column.plan} className={CTA_CELL_CLASS}>
                  <Link
                    href={column.ctaHref}
                    className={cn(PRIMARY_BUTTON_CLASS, "w-full")}
                  >
                    {column.ctaLabel}
                  </Link>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </SectionShell>
  );
}
