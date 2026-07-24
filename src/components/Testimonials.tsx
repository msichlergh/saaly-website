"use client";

import { useCallback, useState, type CSSProperties } from "react";

import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types/saaly";

/**
 * Dwell time per quote.
 *
 * The clock is a CSS animation, not a JS timer: the ticker element below runs
 * for exactly this long and the carousel advances on its `animationend`. That
 * makes "pause while off-screen" and `prefers-reduced-motion` pure CSS
 * concerns, and leaves nothing that can drift or leak on unmount.
 *
 * The live site's interval was not measurable (its rAF was frozen while the
 * page was inspected), so 6000ms is a deliberate choice rather than a reading.
 */
const SLIDE_DURATION_MS = 6000;

/** All three quotes render at the same coordinates — this is a rotator, not a row. */
const TESTIMONIALS: readonly Testimonial[] = [
  {
    quote:
      "“We automated workflows that took hours every week. The impact was immediate. Now, our team focuses on growth, not repetitive work.”",
    name: "Sarah Chen",
    role: "Head of Operations, EasyTax",
  },
  {
    quote:
      "“Everything we need lives in one place now. From data to workflows to insights it finally feels like our tools are working together, not against us.”",
    name: "Daniel Ross",
    role: "Founder, Clandestine",
  },
  {
    quote:
      "“The AI isn’t just a feature it’s built into everything. It helps us make faster decisions and gives us insights we didn’t even know we needed this.”",
    name: "Alex Carter",
    role: "Product Lead, kintsugi",
  },
];

/**
 * `@keyframes` cannot be expressed as a Tailwind utility and `globals.css` is
 * owned elsewhere, so the one keyframe this section needs is hoisted into
 * <head> by React (deduped by `href`). The opacity delta keeps the animation
 * observable to the compositor while staying invisible on a 1px element.
 */
const TICK_KEYFRAMES =
  "@keyframes saaly-testimonial-tick{from{opacity:0}to{opacity:0.01}}";

/** Custom property consumed by the ticker's animation utility. */
const slideDurationStyle: CSSProperties &
  Record<"--saaly-testimonial-duration", string> = {
  "--saaly-testimonial-duration": `${SLIDE_DURATION_MS}ms`,
};

/* The 1233x528 box, padded 80px/40px at >=1280 so the quote stack lands at
   1153x368. Below that the section height is free — forcing 528px would clip
   the quote once it wraps past four lines. */
const CONTAINER_CLASS = cn(
  "relative mx-auto w-full max-w-[1233px] overflow-hidden",
  "p-6 md:px-10 md:py-20",
  "xl:h-[528px]",
);

/* 96x96 dot tile, repeated. The radial mask dissolves it toward the middle so
   the dots read at the edges and never sit behind the words. */
const PATTERN_CLASS = cn(
  "pointer-events-none absolute inset-0",
  "bg-[url('/images/testimonial-pattern.svg')] bg-repeat [background-size:96px_96px]",
  "[mask-image:radial-gradient(ellipse_62%_58%_at_50%_50%,transparent_0%,transparent_36%,#000_100%)]",
);

/* Sized for four lines of the quote plus the attribution, so the stack keeps a
   constant height and the section never jumps between quotes. */
const STACK_CLASS = cn(
  "relative w-full",
  "min-h-[200px] md:min-h-[212px] lg:min-h-[250px]",
);

const FIGURE_CLASS = cn(
  "absolute inset-0 m-0 flex flex-col items-center justify-center",
  "opacity-0 transition-opacity duration-400 ease-[ease]",
  "data-[active=true]:opacity-100 motion-reduce:transition-none",
);

/* min-height = four lines at the breakpoint's line-height, so a three-line
   quote and a four-line quote put the name on the same baseline. */
const QUOTE_CLASS = cn(
  "flex items-center justify-center text-center font-heading font-medium text-ink",
  // -0.02em tracking, matching every other 36px heading on the page. Confirmed
  // on the live site: the quote computes to letter-spacing -0.72px at 36px.
  "min-h-[123.2px] max-w-full text-[22px] leading-[30.8px] tracking-[-0.44px]",
  "md:min-h-[134.4px] md:max-w-[90%] md:text-[28px] md:leading-[33.6px] md:tracking-[-0.56px]",
  "lg:min-h-[172.8px] lg:max-w-[700px] lg:text-[36px] lg:leading-[43.2px] lg:tracking-[-0.72px]",
);

const NAME_CLASS = "text-[16px] leading-[25.6px] font-medium text-ink";

const ROLE_CLASS = "mt-2 text-[12px] leading-[18px] text-muted-ink";

/* The clock. Invisible and inert; its only job is to fire `animationend` once
   the dwell elapses. Paused while the section is off-screen, and disabled
   outright under reduced motion — which leaves quote 1 on screen for good. */
const TICKER_CLASS = cn(
  "pointer-events-none absolute bottom-0 left-0 h-px w-px opacity-0",
  "animate-[saaly-testimonial-tick_var(--saaly-testimonial-duration)_linear_forwards]",
  "group-data-[testimonials-paused=true]:[animation-play-state:paused]",
  "motion-reduce:animate-none",
);

const DOT_BUTTON_CLASS = cn(
  "cursor-pointer p-2 outline-none",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
);

const DOT_CLASS = cn(
  "block size-[6px] rounded-full bg-line",
  "transition-colors duration-200 data-[active=true]:bg-ink",
  "motion-reduce:transition-none",
);

export function Testimonials() {
  /**
   * `token` increments on every selection so the ticker remounts (and its
   * animation restarts) even when the already-active dot is clicked.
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

  return (
    <section
      ref={sectionRef}
      aria-label="Customer testimonials"
      data-testimonials-paused={!isInView}
      style={slideDurationStyle}
      className="group bg-white"
    >
      <style href="saaly-testimonial-tick" precedence="default">
        {TICK_KEYFRAMES}
      </style>

      <div className="px-6 md:px-12 xl:px-24">
        <div className={CONTAINER_CLASS}>
          <div aria-hidden="true" className={PATTERN_CLASS} />

          <div className="relative flex w-full flex-col items-center justify-center xl:h-full">
            <div className={STACK_CLASS}>
              {TESTIMONIALS.map((testimonial, index) => (
                <figure
                  key={testimonial.name}
                  data-active={index === activeIndex}
                  aria-hidden={index !== activeIndex}
                  className={FIGURE_CLASS}
                >
                  <blockquote className={QUOTE_CLASS}>
                    <p>{testimonial.quote}</p>
                  </blockquote>

                  <figcaption className="mt-6 text-center">
                    <span className={cn("block", NAME_CLASS)}>
                      {testimonial.name}
                    </span>
                    <span className={cn("block", ROLE_CLASS)}>
                      {testimonial.role}
                    </span>
                  </figcaption>
                </figure>
              ))}

              <span
                key={slide.token}
                aria-hidden="true"
                onAnimationEnd={() =>
                  selectSlide((activeIndex + 1) % TESTIMONIALS.length)
                }
                className={TICKER_CLASS}
              />
            </div>

            <div className="mt-8 flex items-center justify-center">
              {TESTIMONIALS.map((testimonial, index) => (
                <button
                  key={testimonial.name}
                  type="button"
                  onClick={() => selectSlide(index)}
                  aria-label={`Show testimonial ${index + 1} of ${TESTIMONIALS.length}`}
                  aria-current={index === activeIndex}
                  className={DOT_BUTTON_CLASS}
                >
                  <span
                    data-active={index === activeIndex}
                    className={DOT_CLASS}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
