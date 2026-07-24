/**
 * Class strings shared by more than one /pricing section. Anything used in a
 * single place stays next to the markup that uses it.
 */

import { cn } from "@/lib/utils";

export const FOCUS_RING =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/**
 * Columns across the site are flush (411 x 3 = 1233), so every horizontal
 * offset inside a column comes from the column's own padding: 40px at >=1280,
 * 24px at 768-1279. Below 768 the page gutter is the only inset.
 */
export const COLUMN_PADDING_CLASS = "px-0 md:px-6 xl:px-10";

/** "Card / item title" from the type scale: Geist 500, 18/21.6. */
export const CARD_TITLE_CLASS =
  "font-heading text-[18px] leading-[21.6px] font-medium text-ink";

/** "Body / card copy": Inter 400, 14/19.6. */
export const CARD_DESCRIPTION_CLASS =
  "text-[14px] leading-[19.6px] text-muted-ink";

/** The site's primary button: 36px tall, 6px radius, 8px/16px padding. */
export const PRIMARY_BUTTON_CLASS = cn(
  "inline-flex h-9 items-center justify-center rounded-[6px] bg-near-black px-4 py-2",
  "text-[14px] leading-[19.6px] font-medium whitespace-nowrap text-white",
  "transition-colors duration-150 hover:bg-near-black/90",
  FOCUS_RING,
);
