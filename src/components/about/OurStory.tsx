import { STORY_SECTION_ID, story } from "@/content/about";
import { cn } from "@/lib/utils";

import { SectionShell } from "./SectionShell";

/* Unlike most sections on this page the story header is left-aligned, and the
   two columns split the 1153px the container leaves after its 40px inset. */
const GRID_CLASS = cn(
  "grid grid-cols-1 gap-10 px-0 md:px-6 xl:px-10",
  "lg:grid-cols-2 lg:gap-[60px]",
);

const TITLE_CLASS = cn(
  "max-w-[480px] font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

const PARAGRAPH_CLASS =
  "max-w-[547px] text-[16px] leading-[25.6px] text-muted-ink";

/* The mission callout is a filled panel, not a bordered card — the only fill
   the design system allows outside a media panel. */
const CALLOUT_CLASS = "flex flex-col gap-3 rounded-[8px] bg-surface p-6";

const CALLOUT_HEADING_CLASS =
  "font-heading text-[18px] leading-[21.6px] font-medium text-ink";

const CALLOUT_QUOTE_CLASS =
  "max-w-[420px] text-[16px] leading-[25.6px] text-muted-ink";

export function OurStory() {
  return (
    <SectionShell id={STORY_SECTION_ID}>
      <div className={GRID_CLASS}>
        {/* Left column: the headline and — from 768px up — the mission panel. */}
        <div className="flex flex-col gap-8">
          <h2 className={TITLE_CLASS}>{story.title}</h2>

          <div className={cn(CALLOUT_CLASS, "hidden md:flex")}>
            <h3 className={CALLOUT_HEADING_CLASS}>{story.missionHeading}</h3>
            <p className={CALLOUT_QUOTE_CLASS}>{story.missionPullQuoteWide}</p>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {story.paragraphs.map((paragraph) => (
            <p key={paragraph} className={PARAGRAPH_CLASS}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {/* The narrow-viewport variant of the mission panel. Framer ships both
          copies with slightly different wording, so neither can be dropped —
          each breakpoint gets the text the live site shows it. */}
      <div className={cn(CALLOUT_CLASS, "md:hidden")}>
        <h6 className={CALLOUT_HEADING_CLASS}>{story.missionHeading}</h6>
        <p className={CALLOUT_QUOTE_CLASS}>{story.missionPullQuoteNarrow}</p>
      </div>
    </SectionShell>
  );
}
