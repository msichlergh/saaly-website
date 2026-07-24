import Image from "next/image";

import type { ChangelogEntry as Entry } from "@/content/changelog";
import { cn } from "@/lib/utils";

/**
 * One release in the changelog: a version and date rail on the left, the release
 * notes on the right. Entries are separated by a hairline rule rather than being
 * boxed as cards.
 */
interface ChangelogEntryProps {
  entry: Entry;
}

const ROW_CLASS = "flex flex-col gap-6 md:flex-row md:gap-12";

/* The rail sits inline above the notes on mobile and becomes a fixed 160px column
   from the medium breakpoint up. */
const RAIL_CLASS = cn(
  "flex items-center gap-3",
  "md:w-[160px] md:shrink-0 md:flex-col md:items-start md:gap-3",
);

const CHIP_CLASS = cn(
  "inline-flex w-fit items-center rounded-[6px] bg-surface-2 px-2 py-1",
  "text-[12px] leading-[18px] font-medium text-ink",
);

const DATE_CLASS = "text-[14px] leading-[19.6px] font-medium text-muted-ink";

const TITLE_CLASS =
  "font-heading text-[18px] leading-[21.6px] font-medium text-ink";

const BODY_CLASS = "max-w-[680px] text-[14px] leading-[19.6px] text-muted-ink";

/* The live link opens the release's own CMS entry. There is no route for it in
   `routes.ts` and the extraction never captured its target, so it stays on `#`
   rather than pointing at an invented URL — the same call the footer makes for
   its social links. */
const LINK_CLASS = cn(
  "w-fit rounded-[4px] text-[14px] leading-[19.6px] font-medium text-ink",
  "transition-colors duration-150 hover:text-muted-ink",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
);

const IMAGE_CLASS = "h-auto w-full rounded-[8px] object-contain";

export function ChangelogEntry({ entry }: ChangelogEntryProps) {
  return (
    <li className="border-b border-line py-10">
      <article className={ROW_CLASS}>
        <div className={RAIL_CLASS}>
          <span className={CHIP_CLASS}>{entry.version}</span>
          <span className={DATE_CLASS}>{entry.date}</span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <span className={CHIP_CLASS}>{entry.category}</span>
          <h3 className={TITLE_CLASS}>{entry.title}</h3>
          <p className={BODY_CLASS}>{entry.body}</p>

          <Image
            src={entry.image}
            alt={entry.imageAlt}
            width={2216}
            height={1400}
            sizes="(min-width: 1280px) 1000px, 100vw"
            className={IMAGE_CLASS}
          />

          {entry.hasLearnMore && (
            <a href="#" className={LINK_CLASS}>
              Learn more
            </a>
          )}
        </div>
      </article>
    </li>
  );
}
