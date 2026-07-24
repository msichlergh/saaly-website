import Image from "next/image";
import Link from "next/link";

import { cta } from "@/lib/routes";
import { cn } from "@/lib/utils";

const IMAGE_SRC = "/images/cta/laptop-dashboard.png";
const IMAGE_ALT =
  "A laptop displaying a dashboard interface with various metrics and data visualizations on the screen.";

/** Rendered size of the panel image at the 1440px breakpoint. */
const IMAGE_WIDTH = 1153;
const IMAGE_HEIGHT = 550;

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/* The header's own inset sits on top of the page gutter: 96 + 40 = 136px at
   >=1280. Below 768px the gutter alone supplies the 24px the live site uses,
   so the header contributes nothing. */
const HEADER_CLASS = "flex flex-col items-center gap-8 px-0 md:px-10";

const HEADING_CLASS = cn(
  "max-w-[440px] text-center font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

const DESCRIPTION_CLASS =
  "max-w-[440px] text-center text-[16px] leading-[25.6px] text-muted-ink";

// 36px tall · #000014 · radius 6px · padding 8px 16px · Inter 14/500.
// The hover fill is not observable on the original; `near-black/90` is the
// same treatment the header CTA already uses.
const CTA_CLASS = cn(
  "inline-flex h-9 items-center justify-center rounded-[6px] bg-near-black px-4",
  "text-[14px] leading-[19.6px] font-medium whitespace-nowrap text-white",
  "transition-colors duration-150 hover:bg-near-black/90",
  FOCUS_RING,
);

/* 60 + 550 + 80 = 690px at >=1280. The panel is square — unlike the hero's
   media panel it has no border radius. */
const PANEL_CLASS = cn(
  "w-full bg-surface",
  "px-4 pt-8 pb-10",
  "md:px-6 md:pt-10 md:pb-14",
  "xl:h-[690px] xl:px-10 xl:pt-[60px] xl:pb-20",
);

export function MidPageCta() {
  return (
    <section className="bg-white">
      <div className="px-6 md:px-12 xl:px-24">
        <div className="mx-auto flex w-full max-w-[1233px] flex-col gap-[60px] pt-20">
          <header className={HEADER_CLASS}>
            <div className="flex flex-col items-center gap-4">
              <h2 className={HEADING_CLASS}>
                Everything you need to run your business, in one place
              </h2>
              <p className={DESCRIPTION_CLASS}>
                From automation to insights, explore how teams use AI to build
                faster and scale smarter.
              </p>
            </div>

            <Link href={cta.startForFree} className={CTA_CLASS}>
              Start for free
            </Link>
          </header>

          <div className={PANEL_CLASS}>
            {/* The aspect ratio keeps the image at 1153x550 inside the 1153px
                content box at >=1280 and lets it scale below that. */}
            <div className="relative aspect-[1153/550] w-full overflow-hidden">
              <Image
                src={IMAGE_SRC}
                alt={IMAGE_ALT}
                width={IMAGE_WIDTH}
                height={IMAGE_HEIGHT}
                sizes="(min-width: 1440px) 1153px, 100vw"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
