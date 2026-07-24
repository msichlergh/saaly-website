import { cn } from "@/lib/utils";

/**
 * The two controls that wrap a Framer CMS collection. Both the blog grid and the
 * changelog list use them, so they are defined once here and imported by both
 * pages rather than duplicated per feature folder.
 *
 * Neither is interactive in the clone. The live controls page and filter a Framer
 * collection; this build renders the whole collection statically, so there is
 * nothing to filter and nothing left to load. They are rendered inert rather than
 * as live-looking buttons that would advertise an action they cannot perform —
 * the same call the footer makes for its social links, which stay on `#` instead
 * of pointing at an invented URL.
 */

interface FilterChipsProps {
  /** Names the group for assistive tech, e.g. "Filter posts by category". */
  label: string;
  filters: readonly string[];
}

const LIST_CLASS = "flex flex-wrap items-center justify-center gap-2";

/* The design system's tertiary chip on the site's standard 36px control box. */
const CHIP_CLASS = cn(
  "inline-flex h-9 items-center rounded-[6px] px-4",
  "text-[14px] leading-[19.6px] font-medium text-muted-ink",
);

const ACTIVE_CHIP_CLASS = "bg-surface-2 text-ink";

export function FilterChips({ label, filters }: FilterChipsProps) {
  return (
    <ul aria-label={label} className={LIST_CLASS}>
      {filters.map((filter, index) => {
        // "All" is the collection's default state on load.
        const isActive = index === 0;

        return (
          <li
            key={filter}
            aria-current={isActive || undefined}
            className={cn(CHIP_CLASS, isActive && ACTIVE_CHIP_CLASS)}
          >
            {filter}
          </li>
        );
      })}
    </ul>
  );
}

/* Secondary button: white fill, hairline border, 36px box, 6px radius. */
const LOAD_MORE_CLASS = cn(
  "inline-flex h-9 items-center justify-center rounded-[6px] px-4",
  "border border-line bg-white",
  "text-[14px] leading-[19.6px] font-medium text-ink",
);

export function LoadMoreButton() {
  return (
    <div className="flex justify-center">
      {/* Disabled, not merely inert: the collection is fully rendered, so the
          control has nothing to fetch and should not take focus. */}
      <button type="button" disabled className={LOAD_MORE_CLASS}>
        Load more
      </button>
    </div>
  );
}
