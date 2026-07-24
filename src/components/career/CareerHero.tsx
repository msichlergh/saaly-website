import Image from "next/image";
import Link from "next/link";

import { PlayIcon } from "@/components/icons";
import {
  OPEN_ROLES_ID,
  careerHero,
  careerHeroAvatars,
  careerHeroMedia,
} from "@/content/career";
import { cn } from "@/lib/utils";

const FOCUS_RING =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

/* Same three-step ramp the homepage h1 uses: 32 -> 36 -> 48, with the -0.02em
   tracking the design system pins to each size. */
const HEADING_CLASS = cn(
  "max-w-[580px] text-center font-heading font-medium text-ink",
  "text-[32px] leading-[38.4px] tracking-[-0.64px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
  "lg:text-[48px] lg:leading-[57.6px] lg:tracking-[-1.92px]",
);

const LEAD_CLASS =
  "max-w-[520px] text-center text-[16px] leading-[25.6px] text-muted-ink";

// 36px tall, radius 6px, padding 8px 16px, Inter 14/500 — the primary button.
const CTA_CLASS = cn(
  "mt-2 inline-flex h-9 items-center justify-center rounded-[6px] bg-near-black px-4",
  "text-[14px] leading-[19.6px] font-medium whitespace-nowrap text-white",
  "transition-colors duration-150 hover:bg-near-black/90",
  FOCUS_RING,
);

/* The stack overlaps by 8px and each portrait carries a white ring so the
   circles read as separate discs against the page. */
const AVATAR_STACK_CLASS = "mt-6 flex items-center -space-x-2";

const AVATAR_CLASS =
  "size-10 rounded-full bg-surface-2 object-contain ring-2 ring-white";

/* "+90" is the page's only badge, so it takes the footer's `Hiring` treatment:
   Inter 12/500 white on `bg-brand`. It sits inside the stack, so it is a disc
   rather than the footer's 4px pill. */
const AVATAR_COUNT_CLASS = cn(
  "grid size-10 shrink-0 place-items-center rounded-full bg-brand ring-2 ring-white",
  "text-[12px] leading-[18px] font-medium text-white",
);

const MEDIA_HEADING_CLASS = cn(
  "max-w-[520px] text-center font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

/* The square media panel the whole site uses for screenshots and stills. */
const PANEL_CLASS = "w-full bg-surface p-4 md:p-6 lg:p-8 xl:p-10";

/* The still keeps its own 1402x1122 ratio so `object-contain` fills the frame
   edge to edge instead of letterboxing inside a forced 16:9 box. */
const FRAME_CLASS =
  "relative aspect-[1402/1122] w-full overflow-hidden rounded-[12px]";

/* Both overlay controls are white pills, which keeps them legible over any
   part of the photograph without dropping a scrim over it. */
const OVERLAY_LABEL_CLASS = cn(
  "absolute top-4 left-4 inline-flex h-8 items-center rounded-[6px] bg-white px-3 md:top-6 md:left-6",
  "text-[12px] leading-[18px] font-medium text-ink",
);

const PLAY_BUTTON_CLASS = cn(
  "absolute top-1/2 left-1/2 inline-flex h-9 -translate-x-1/2 -translate-y-1/2 items-center gap-1.5",
  "rounded-[6px] border border-line bg-white py-2 pr-4 pl-3",
  "text-[14px] leading-[19.6px] font-medium whitespace-nowrap text-ink",
);

export function CareerHero() {
  return (
    <section className="bg-white pt-20">
      <div className="px-6 md:px-12 xl:px-24">
        <div className="mx-auto flex w-full max-w-[1233px] flex-col gap-[60px]">
          <header className="flex flex-col items-center gap-4">
            <h1 className={HEADING_CLASS}>{careerHero.title}</h1>
            <p className={LEAD_CLASS}>{careerHero.lead}</p>

            <Link href={`#${OPEN_ROLES_ID}`} className={CTA_CLASS}>
              {careerHero.ctaLabel}
            </Link>

            <div className={AVATAR_STACK_CLASS}>
              {careerHeroAvatars.map((avatar) => (
                <Image
                  key={avatar.src}
                  src={avatar.src}
                  alt={avatar.alt}
                  width={40}
                  height={40}
                  className={AVATAR_CLASS}
                />
              ))}
              <span className={AVATAR_COUNT_CLASS}>
                {careerHero.overflowCount}
              </span>
            </div>
          </header>

          <div className="flex flex-col gap-[60px]">
            <h2 className={cn(MEDIA_HEADING_CLASS, "self-center")}>
              {careerHero.mediaTitle}
            </h2>

            <div className={PANEL_CLASS}>
              <div className={FRAME_CLASS}>
                <Image
                  src={careerHeroMedia.src}
                  alt={careerHeroMedia.alt}
                  width={careerHeroMedia.width}
                  height={careerHeroMedia.height}
                  priority
                  sizes="(min-width: 1440px) 1073px, 100vw"
                  className="h-full w-full object-contain"
                />

                <span className={OVERLAY_LABEL_CLASS}>
                  {careerHero.mediaLabel}
                </span>

                {/* The live site's clip is served from Framer's asset CDN and
                    was not captured, so the affordance is presentational: a
                    focusable control that cannot play anything would be worse
                    than none at all. */}
                <span className={PLAY_BUTTON_CLASS}>
                  <PlayIcon
                    filled
                    aria-hidden="true"
                    className="size-4 shrink-0"
                  />
                  {careerHero.mediaPlayLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
