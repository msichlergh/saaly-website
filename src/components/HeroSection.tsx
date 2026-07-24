"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  useCallback,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";

import { PlayIcon } from "@/components/icons";
import { cta } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { HeroTab } from "@/types/saaly";

/**
 * Single source of truth for the carousel cadence. The progress bar is a CSS
 * animation whose duration reads `--saaly-slide-duration`, and the carousel
 * advances on that animation's `animationend` — so there is no second timer
 * that could drift out of sync with the bar.
 */
const SLIDE_DURATION_MS = 5000;

const HERO_TABS: readonly HeroTab[] = [
  {
    label: "AI assistant",
    image: "/images/hero/ai-assistant.png",
    alt: "Website dashboard displaying a list of items with various details and options for user interaction.",
  },
  {
    label: "Workflows",
    image: "/images/hero/workflows.png",
    alt: "A website dashboard displaying various items organized in different sections and categories for user navigation.",
  },
  {
    label: "Analytics",
    image: "/images/hero/analytics.png",
    alt: "A dashboard displaying various items, including charts, graphs, and data metrics for analysis and monitoring.",
  },
  {
    label: "Collaboration",
    image: "/images/hero/collaboration.png",
    alt: "Dashboard of a chat app displaying conversation threads, user profiles, and message input area.",
  },
];

/** The panel image is rendered at 1153x802 at the 1440px breakpoint. */
const IMAGE_WIDTH = 1153;
const IMAGE_HEIGHT = 802;

/**
 * `@keyframes` cannot be expressed as a Tailwind utility and `globals.css` is
 * owned elsewhere, so the one keyframe this section needs is hoisted into
 * <head> by React (deduped by `href`).
 */
const PROGRESS_KEYFRAMES = `@keyframes saaly-hero-progress{from{width:0%}to{width:100%}}`;

/** Custom property consumed by the progress-fill animation utility. */
const slideDurationStyle: CSSProperties &
  Record<"--saaly-slide-duration", string> = {
  "--saaly-slide-duration": `${SLIDE_DURATION_MS}ms`,
};

const CTA_BASE =
  "inline-flex h-9 w-full items-center justify-center rounded-[6px] text-[14px]/[20px] font-medium whitespace-nowrap transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:w-[134px]";

const TAB_BASE =
  "relative flex h-[74px] min-w-[200px] grow basis-0 cursor-pointer items-center justify-center bg-white px-10 py-6 text-center text-[16px]/[26px] font-medium text-muted-ink outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand aria-selected:bg-surface aria-selected:text-ink lg:min-w-0";

const SLIDE_BASE =
  "absolute inset-0 opacity-0 transition-opacity duration-400 ease-[ease] data-[active=true]:opacity-100 motion-reduce:transition-none";

const PROGRESS_FILL =
  "block h-full w-0 bg-ink animate-[saaly-hero-progress_var(--saaly-slide-duration)_linear_forwards] group-data-[hero-paused=true]:[animation-play-state:paused] motion-reduce:animate-none";

/** Roving-tabindex key handling for the `tablist`. Returns null for other keys. */
function resolveArrowIndex(
  key: string,
  current: number,
  total: number,
): number | null {
  if (key === "ArrowRight" || key === "ArrowDown") {
    return (current + 1) % total;
  }
  if (key === "ArrowLeft" || key === "ArrowUp") {
    return (current - 1 + total) % total;
  }
  if (key === "Home") return 0;
  if (key === "End") return total - 1;
  return null;
}

export function HeroSection() {
  const baseId = useId();
  const panelId = `${baseId}-panel`;
  const tabListRef = useRef<HTMLDivElement>(null);

  /**
   * `token` increments on every selection so the progress fill remounts (and
   * therefore restarts) even when the already-active tab is clicked.
   */
  const [slide, setSlide] = useState({ index: 0, token: 0 });
  const [isInView, setIsInView] = useState(true);
  const activeIndex = slide.index;

  function selectSlide(index: number) {
    setSlide((current) => ({ index, token: current.token + 1 }));
  }

  // Memoised so the observer is not torn down and rebuilt on every re-render.
  const sectionRef = useCallback((node: HTMLElement | null) => {
    if (node === null || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0 },
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const nextIndex = resolveArrowIndex(
      event.key,
      activeIndex,
      HERO_TABS.length,
    );
    if (nextIndex === null) return;

    event.preventDefault();
    selectSlide(nextIndex);

    const nextTab = tabListRef.current?.querySelectorAll('[role="tab"]')[
      nextIndex
    ];
    if (nextTab instanceof HTMLElement) {
      nextTab.focus();
    }
  }

  return (
    <section
      ref={sectionRef}
      data-hero-paused={!isInView}
      style={slideDurationStyle}
      className="group w-full bg-white pt-20"
    >
      <style href="saaly-hero-progress" precedence="default">
        {PROGRESS_KEYFRAMES}
      </style>

      {/* Breakpoints stay in one arbitrary-min-width group: Tailwind emits
          `min-[…]` variants before the named scale, so mixing `lg:` with
          `min-[1440px]:` would let the 1024px rule win at 1440px. */}
      <div className="w-full px-4 min-[768px]:px-6 min-[1024px]:px-12 min-[1440px]:px-24">
        <div className="mx-auto flex w-full max-w-[1233px] flex-col">
          {/* ---------------------------------------------------------- copy */}
          <div className="flex flex-col items-center gap-4">
            {/* Not a link. The live pill carries no href — checked against the
                served HTML, there is no anchor anywhere around this element.
                The chevron is decoration, so this stays a plain <div>. */}
            <div className="mb-2 flex items-center rounded-[30px] bg-line p-px">
              <div className="flex items-center gap-1.5 rounded-[30px] bg-white py-1 pr-3.5 pl-4">
                <span className="text-[12px]/[18px] font-medium text-ink">
                  Meet the faster workflow, now with AI
                </span>
                <ChevronRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-3 shrink-0 text-ink"
                />
              </div>
            </div>

            <h1 className="max-w-[580px] text-center text-[32px]/[38.4px] font-medium tracking-[-0.64px] text-ink md:text-[36px]/[43.2px] md:tracking-[-0.72px] lg:text-[48px]/[57.6px] lg:tracking-[-1.92px]">
              Build, launch &amp; scale your business with AI
            </h1>

            <p className="mb-6 max-w-[520px] text-center text-[16px]/[25.6px] font-normal text-muted-ink">
              Replace manual work with intelligent automation, real-time
              insights, and tools that scale your startup powered by AI.
            </p>

            <div className="flex w-full max-w-[320px] flex-col gap-3 md:w-auto md:max-w-none md:flex-row">
              <Link
                href={cta.startForFree}
                className={cn(CTA_BASE, "bg-near-black px-4 py-2 text-white")}
              >
                Start for free
              </Link>
              <Link
                href={cta.bookDemo}
                className={cn(
                  CTA_BASE,
                  "gap-1.5 border border-line bg-white py-2 pr-4 pl-3 text-ink",
                )}
              >
                <PlayIcon filled className="size-4 shrink-0" />
                Watch demo
              </Link>
            </div>
          </div>

          {/* ----------------------------------------------------- tab strip */}
          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Product highlights"
            className="mt-13 flex w-full overflow-x-auto [scrollbar-width:none] lg:grid lg:grid-cols-4 lg:overflow-visible [&::-webkit-scrollbar]:hidden"
          >
            {HERO_TABS.map((tab, index) => (
              <button
                key={tab.label}
                type="button"
                role="tab"
                id={`${baseId}-tab-${index}`}
                aria-controls={panelId}
                aria-selected={index === activeIndex}
                tabIndex={index === activeIndex ? 0 : -1}
                onClick={() => selectSlide(index)}
                onKeyDown={handleTabKeyDown}
                className={TAB_BASE}
              >
                {tab.label}
                {index === activeIndex && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 block h-[2px] bg-line"
                  >
                    <span
                      key={slide.token}
                      onAnimationEnd={() =>
                        selectSlide((activeIndex + 1) % HERO_TABS.length)
                      }
                      className={PROGRESS_FILL}
                    />
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* --------------------------------------------------- media panel */}
          <div
            role="tabpanel"
            id={panelId}
            aria-labelledby={`${baseId}-tab-${activeIndex}`}
            tabIndex={0}
            className="w-full bg-surface p-4 outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand min-[768px]:p-6 min-[1024px]:p-8 min-[1440px]:p-10"
          >
            <div className="relative aspect-[1153/802] w-full overflow-hidden rounded-[12px]">
              {HERO_TABS.map((tab, index) => (
                <div
                  key={tab.label}
                  data-active={index === activeIndex}
                  aria-hidden={index !== activeIndex}
                  className={SLIDE_BASE}
                >
                  <Image
                    src={tab.image}
                    alt={tab.alt}
                    width={IMAGE_WIDTH}
                    height={IMAGE_HEIGHT}
                    priority={index === 0}
                    sizes="(min-width: 1440px) 1153px, 100vw"
                    className="h-full w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
