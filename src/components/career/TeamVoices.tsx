import Image from "next/image";
import type { CSSProperties } from "react";

import { teamVoices, teamVoicesHeader, type TeamVoice } from "@/content/career";
import { cn } from "@/lib/utils";

/** How long one full copy of the quote track takes to scroll past. */
const MARQUEE_DURATION_MS = 45000;

/** Custom property consumed by the track's animation utility. */
const marqueeDurationStyle: CSSProperties &
  Record<"--saaly-marquee-duration", string> = {
  "--saaly-marquee-duration": `${MARQUEE_DURATION_MS}ms`,
};

const HEADER_CLASS =
  "flex flex-col items-center gap-4 px-0 text-center md:px-10";

const HEADING_CLASS = cn(
  "max-w-[560px] font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

const LEAD_CLASS = "max-w-[480px] text-[16px] leading-[25.6px] text-muted-ink";

/* A fixed-width card so every quote occupies the same track pitch as it scrolls
   past. 360px matches the live card at the desktop breakpoint. */
const CARD_CLASS = cn(
  "flex w-[300px] shrink-0 flex-col justify-between gap-8 rounded-[12px] border border-line bg-white p-6",
  "md:w-[360px]",
);

const QUOTE_CLASS =
  "text-[16px] leading-[25.6px] font-normal text-ink";

const AVATAR_CLASS = "size-11 rounded-full bg-surface-2 object-contain";

const NAME_CLASS = "text-[16px] leading-[22.4px] font-medium text-ink";

const ROLE_CLASS = "text-[14px] leading-[19.6px] font-normal text-muted-ink";

/* The marquee runs on a CSS animation (never a JS timer): the track holds two
   back-to-back copies of the quotes and translates by exactly -50%, so the
   loop is seamless and pauses on hover. `motion-reduce` freezes it and the
   duplicate track is hidden from assistive tech. */
const MARQUEE_VIEWPORT_CLASS = cn(
  "group/marquee relative flex overflow-hidden",
  "[mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]",
);

const MARQUEE_TRACK_CLASS = cn(
  "flex w-max shrink-0 items-stretch gap-6 pr-6",
  "animate-[saaly-team-marquee_var(--saaly-marquee-duration)_linear_infinite]",
  "group-hover/marquee:[animation-play-state:paused]",
  "motion-reduce:animate-none",
);

const MARQUEE_KEYFRAMES =
  "@keyframes saaly-team-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}";

function VoiceCard({ quote, name, role, image, alt }: TeamVoice) {
  return (
    <figure className={CARD_CLASS}>
      <blockquote className={QUOTE_CLASS}>{quote}</blockquote>
      <figcaption className="flex items-center gap-3">
        <Image
          src={image}
          alt={alt}
          width={44}
          height={44}
          className={AVATAR_CLASS}
        />
        <span className="flex flex-col">
          <span className={NAME_CLASS}>{name}</span>
          <span className={ROLE_CLASS}>{role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function TeamVoices() {
  return (
    <section
      aria-label={teamVoicesHeader.title}
      style={marqueeDurationStyle}
      className="bg-white"
    >
      <style href="saaly-team-marquee" precedence="default">
        {MARQUEE_KEYFRAMES}
      </style>

      <div className="px-6 md:px-12 xl:px-24">
        <div className="mx-auto flex w-full max-w-[1233px] flex-col gap-[60px] pt-20">
          <header className={HEADER_CLASS}>
            <h2 className={HEADING_CLASS}>{teamVoicesHeader.title}</h2>
            <p className={LEAD_CLASS}>{teamVoicesHeader.lead}</p>
          </header>
        </div>
      </div>

      {/* Full-bleed so the cards scroll edge to edge, outside the 1233px cap. */}
      <div className="mt-[60px] w-full">
        <div className={MARQUEE_VIEWPORT_CLASS}>
          <div className={MARQUEE_TRACK_CLASS}>
            {teamVoices.map((voice) => (
              <VoiceCard key={voice.name} {...voice} />
            ))}
          </div>
          <div className={MARQUEE_TRACK_CLASS} aria-hidden="true">
            {teamVoices.map((voice) => (
              <VoiceCard key={`${voice.name}-clone`} {...voice} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
