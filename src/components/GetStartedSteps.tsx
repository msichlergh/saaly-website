"use client";

import Image from "next/image";
import {
  useCallback,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from "react";

import { cn } from "@/lib/utils";
import type { Step } from "@/types/saaly";

/* `index` doubles as the array position, the React key and the value written to
   `data-step-index`, so there is a single source of truth for "which step". */
const STEPS: readonly Step[] = [
  {
    index: 0,
    title: "Connect your tools & data",
    image: "/images/steps/connect-tools.png",
    alt: "Flow diagram illustrating the sequential steps of a process, with arrows connecting each stage for clarity.",
  },
  {
    index: 1,
    title: "Build workflows with AI",
    image: "/images/steps/build-workflows.png",
    alt: 'Screenshot of a black screen displaying the word "research" in white text.',
  },
  {
    index: 2,
    title: "Monitor, optimize, and scale",
    image: "/images/steps/monitor-scale.png",
    alt: "A dashboard displaying various graphs and numerical data for analysis and performance tracking.",
  },
];

/** Below 768px the sticky/scroll mechanic is dropped and every step is active. */
const STICKY_MEDIA_QUERY = "(min-width: 768px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/* The step rows are real anchors, so each panel needs a stable id. The section
   renders once per page, which is why a plain prefix beats `useId()` here — it
   keeps the fragment in the address bar readable. */
const panelId = (index: number) => `saaly-step-panel-${index}`;

/* The fixed SiteHeader is 68px tall; without this the anchored panel would land
   underneath it. */
const HEADER_OFFSET_CLASS = "scroll-mt-[68px]";

/* A panel becomes active the moment it crosses the viewport's horizontal
   midline, which — with 900px panels and a top-pinned column — means exactly
   one step is ever active. */
const PANEL_ROOT_MARGIN = "-50% 0px -50% 0px";

function subscribeToStickyLayout(onStoreChange: () => void) {
  const query = window.matchMedia(STICKY_MEDIA_QUERY);
  query.addEventListener("change", onStoreChange);
  return () => {
    query.removeEventListener("change", onStoreChange);
  };
}

function getStickyLayoutSnapshot() {
  return window.matchMedia(STICKY_MEDIA_QUERY).matches;
}

/* Nothing in the markup branches on this value — it only decides whether the
   observer attaches — so the desktop assumption cannot cause a hydration
   mismatch. */
function getStickyLayoutServerSnapshot() {
  return true;
}

/* `ease` as a cubic-bezier, so the 300ms indent/colour change matches the
   original exactly. */
const TRANSITION_CLASS = cn(
  "transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)]",
  "motion-reduce:transition-none",
);

const HEADING_CLASS = cn(
  "max-w-[370px] font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

const SUBHEADING_CLASS = cn(
  "mt-4 max-w-[340px] text-[16px] leading-[25.6px] text-muted-ink",
);

/* 21.6px of line-height plus 6px of padding per side gives a 33.6px hit area
   (WCAG 2.2 target size) while keeping the list's 45.5px row pitch. */
const STEP_ROW_CLASS = cn("flex items-center py-[6px]", TRANSITION_CLASS);

const STEP_LABEL_CLASS =
  "font-heading text-[18px] leading-[21.6px] font-medium";

/* The marker sits in a slot that animates between 0 and 24px, so the label
   slides 24px to the right as its step becomes active. */
const STEP_MARKER_SLOT_CLASS = cn(
  "flex items-center justify-center overflow-hidden",
  TRANSITION_CLASS,
);

const STEP_MARKER_CLASS = "size-4 shrink-0 rounded-full bg-ink";

const LEFT_COLUMN_CLASS = cn(
  "flex flex-col px-0 md:px-6 xl:px-10",
  "md:sticky md:top-0 md:h-[700px] md:w-1/2 md:shrink-0 md:self-start",
  "md:pt-[100px] md:pb-20",
  "xl:h-[900px] xl:w-[555px] xl:pt-[148px]",
);

const RIGHT_COLUMN_CLASS = cn(
  "flex flex-col gap-10 md:w-1/2 md:shrink-0 md:gap-0",
  "md:bg-surface xl:w-[678px]",
);

const PANEL_CLASS = cn(
  "flex flex-col gap-4",
  "md:block md:h-[700px] xl:h-[900px]",
  HEADER_OFFSET_CLASS,
);

const PANEL_IMAGE_CLASS = "h-auto w-full object-contain md:h-full";

const FOCUS_RING_CLASS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

function StepMarkerAndLabel({
  title,
  isActive,
}: {
  title: string;
  isActive: boolean;
}) {
  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          STEP_MARKER_SLOT_CLASS,
          isActive && "w-6",
          !isActive && "w-0",
        )}
      >
        <span className={STEP_MARKER_CLASS} />
      </span>
      <span className={STEP_LABEL_CLASS}>{title}</span>
    </>
  );
}

export function GetStartedSteps() {
  const [activeIndex, setActiveIndex] = useState(0);

  const isStickyLayout = useSyncExternalStore(
    subscribeToStickyLayout,
    getStickyLayoutSnapshot,
    getStickyLayoutServerSnapshot,
  );

  /* Memoised for correctness, not speed: a fresh identity would make React
     detach the ref and rebuild the observer on every render. Changing
     `isStickyLayout` is exactly when we *want* that teardown to happen. */
  const observePanels = useCallback(
    (node: HTMLDivElement | null) => {
      if (node === null || !isStickyLayout) return;

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const index = entry.target.getAttribute("data-step-index");
            if (index === null) continue;
            setActiveIndex(Number(index));
          }
        },
        { rootMargin: PANEL_ROOT_MARGIN },
      );

      for (const panel of node.querySelectorAll("[data-step-index]")) {
        observer.observe(panel);
      }

      return () => {
        observer.disconnect();
      };
    },
    [isStickyLayout],
  );

  /* Scroll position stays the source of truth — the click just moves the page
     to the panel and lets the observer decide what that means. */
  function handleStepClick(
    event: MouseEvent<HTMLAnchorElement>,
    index: number,
  ) {
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;

    const panel = document.getElementById(panelId(index));
    if (panel === null) return;

    event.preventDefault();
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section className="bg-white">
      <div className="px-6 md:px-12 xl:px-24">
        <div
          className={cn(
            "mx-auto flex w-full max-w-[1233px] flex-col gap-10 pt-20",
            "md:flex-row md:gap-0 md:pt-0",
          )}
        >
          <div className={LEFT_COLUMN_CLASS}>
            <h2 className={HEADING_CLASS}>
              Get started in minutes, not hours with AI
            </h2>
            <p className={SUBHEADING_CLASS}>
              Set up your data, build intelligent workflows, and automate
              operations in simple steps.
            </p>

            {/* 34px = the 40px gap under the copy less the row's 6px of padding. */}
            <ul className="mt-[34px] hidden flex-col gap-[11.9px] md:flex">
              {STEPS.map((step) => {
                const isActive = step.index === activeIndex;

                return (
                  <li key={step.index}>
                    <a
                      href={`#${panelId(step.index)}`}
                      aria-current={isActive || undefined}
                      onClick={(event) => handleStepClick(event, step.index)}
                      className={cn(
                        STEP_ROW_CLASS,
                        FOCUS_RING_CLASS,
                        isActive && "text-ink",
                        !isActive && "text-muted-ink",
                      )}
                    >
                      <StepMarkerAndLabel
                        title={step.title}
                        isActive={isActive}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div ref={observePanels} className={RIGHT_COLUMN_CLASS}>
            {STEPS.map((step) => (
              <div
                key={step.index}
                id={panelId(step.index)}
                data-step-index={step.index}
                className={PANEL_CLASS}
              >
                {/* Below 768px the label lives with its panel and is always
                    rendered in the active style. */}
                <p className={cn(STEP_ROW_CLASS, "text-ink md:hidden")}>
                  <StepMarkerAndLabel title={step.title} isActive />
                </p>

                <Image
                  src={step.image}
                  alt={step.alt}
                  width={678}
                  height={900}
                  sizes="(min-width: 1280px) 678px, (min-width: 768px) 50vw, 100vw"
                  className={PANEL_IMAGE_CLASS}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
