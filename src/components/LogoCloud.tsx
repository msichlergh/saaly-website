import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

interface LogoMark {
  /** File name inside `public/images/logos/`. */
  readonly file: string;
  /** Intrinsic width in px at the native 24px mark height (the SVG viewBox width). */
  readonly width: number;
}

/**
 * The eight marks in the order the live site renders them. These are unnamed
 * placeholder brands in the Framer template, so they carry no accessible label.
 */
const LOGO_MARKS: readonly LogoMark[] = [
  { file: "cloud-1.svg", width: 98 },
  { file: "cloud-2.svg", width: 130 },
  { file: "cloud-3.svg", width: 111 },
  { file: "cloud-4.svg", width: 128 },
  { file: "cloud-5.svg", width: 131 },
  { file: "cloud-6.svg", width: 93 },
  { file: "cloud-7.svg", width: 96 },
  { file: "cloud-8.svg", width: 83 },
];

/** Below 768px the marks drop from 24px to 20px tall; widths scale with them. */
const SMALL_MARK_SCALE = 20 / 24;

const HEADING_ID = "logo-cloud-heading";

const ROW_CLASS = "saaly-logo-marquee";
const TRACK_CLASS = "saaly-logo-marquee-track";

/**
 * The track holds two identical sets and animates to -50%, so the second set
 * lands exactly where the first began. For that to be seamless each set has to
 * be exactly half the track, which means the 40px separator must live *inside*
 * the set (`lg:pr-10`) rather than as a `gap` on the track. A track-level gap
 * would make the halves unequal and the loop would jump 20px every cycle.
 *
 * Duration is not recoverable from the live site — its rAF loop was frozen when
 * we captured it, so the offset we measured was a paused frame, not a rate.
 * 35s across the 1190px set width is ~34px/s, which reads calm rather than busy.
 */
const MARQUEE_CSS = `
@keyframes saaly-logo-marquee-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@media (min-width: 1024px) {
  .${TRACK_CLASS} {
    animation: saaly-logo-marquee-scroll 35s linear infinite;
    will-change: transform;
  }
  .${ROW_CLASS}:hover .${TRACK_CLASS} {
    animation-play-state: paused;
  }
}
@media (prefers-reduced-motion: reduce) {
  .${TRACK_CLASS} {
    animation: none;
  }
}
`;

/**
 * The source SVGs have no fill of their own — the live site paints a coloured
 * div and punches the mark out with a CSS mask. Rendering them as image tags
 * would come out black instead.
 * The per-mark width travels as a custom property so the responsive width can
 * stay in Tailwind while the mask URL stays data-driven.
 */
interface MaskStyle extends CSSProperties {
  "--mark-w": string;
  "--mark-w-sm": string;
}

const MARK_CLASS = cn(
  "h-5 w-[var(--mark-w-sm)] shrink-0 bg-muted-ink",
  "md:h-6 md:w-[var(--mark-w)]",
);

/**
 * Below lg this is the wrapping logo row itself. At lg it becomes one half of
 * the marquee track: fixed 40px gaps, plus the trailing 40px that keeps the two
 * halves equal.
 */
const MARK_SET_CLASS = cn(
  "flex w-full flex-wrap items-center justify-center gap-6",
  "md:justify-start md:gap-8",
  "lg:w-auto lg:shrink-0 lg:flex-nowrap lg:gap-10 lg:pr-10",
);

function markStyle({ file, width }: LogoMark): MaskStyle {
  const url = `url(/images/logos/${file})`;

  return {
    "--mark-w": `${width}px`,
    "--mark-w-sm": `${width * SMALL_MARK_SCALE}px`,
    maskImage: url,
    WebkitMaskImage: url,
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskSize: "contain",
    WebkitMaskSize: "contain",
  };
}

export function LogoCloud() {
  const marks = LOGO_MARKS.map((mark) => (
    <span
      key={mark.file}
      aria-hidden="true"
      className={MARK_CLASS}
      style={markStyle(mark)}
    />
  ));

  return (
    <section
      aria-labelledby={HEADING_ID}
      className="flex justify-center bg-white lg:h-[159px]"
    >
      <style>{MARQUEE_CSS}</style>

      {/* Outer gutter: 24px until lg, then 96px — matches SiteHeader so the two
          sections share a left edge. At a 1440px window this resolves to the
          1233px inner container the live site reports.
          min-w-0 matters: without it this flex item takes its automatic minimum
          size from the marquee track and overflows the viewport. */}
      <div className="max-w-[1440px] min-w-0 flex-1 px-6 lg:px-24">
        <div
          className={cn(
            "flex flex-col items-center gap-6 py-10",
            "md:items-start md:gap-8 md:py-12",
            "lg:h-[159px] lg:flex-row lg:items-center lg:px-10 lg:py-[60px]",
          )}
        >
          {/* 170px on desktop is load-bearing: it forces the exact 2-line wrap
              ("Trusted by 250+ teams" / "building with Saaly"). */}
          <h2
            id={HEADING_ID}
            className={cn(
              "w-full text-center font-sans text-[14px] leading-[19.6px] font-medium text-muted-ink",
              "md:text-left",
              "lg:w-[170px] lg:shrink-0",
            )}
          >
            Trusted by 250+ teams building with Saaly
          </h2>

          {/* 951px viewport onto the marquee. Marks bleeding off both edges is
              correct here — the track is always moving. Below lg there is no
              marquee and no clipping: the marks simply wrap. */}
          <div
            className={cn(
              ROW_CLASS,
              "w-full lg:h-6 lg:w-auto lg:min-w-0 lg:flex-1 lg:overflow-hidden",
            )}
          >
            <div className={cn(TRACK_CLASS, "lg:flex lg:w-max lg:items-center")}>
              <div className={MARK_SET_CLASS}>{marks}</div>
              {/* Second set exists only to make the loop seamless. */}
              <div
                aria-hidden="true"
                className={cn(MARK_SET_CLASS, "hidden lg:flex")}
              >
                {marks}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
