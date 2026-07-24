"use client";

import { useCallback, useState, type CSSProperties } from "react";

import { testimonials } from "@/content/about";
import { cn } from "@/lib/utils";

/**
 * Dwell time per quote.
 *
 * The clock is a CSS animation, not a JS timer: the progress bar under the
 * active author runs for exactly this long and the rotator advances on its
 * `animationend`. That makes "pause while off-screen" and
 * `prefers-reduced-motion` pure CSS concerns and leaves nothing that can drift
 * or leak on unmount. Same mechanism as `HeroSection` and `Testimonials`.
 *
 * The live site's interval was not measurable, so 6000ms is a deliberate choice
 * rather than a reading — it matches the homepage rotator.
 */
const SLIDE_DURATION_MS = 6000;

/**
 * `@keyframes` cannot be expressed as a Tailwind utility and `globals.css` is
 * owned elsewhere, so the one keyframe this section needs is hoisted into
 * <head> by React (deduped by `href`).
 */
const PROGRESS_KEYFRAMES =
  "@keyframes saaly-about-quote-progress{from{width:0%}to{width:100%}}";

/** Custom property consumed by the progress-fill animation utility. */
const slideDurationStyle: CSSProperties &
  Record<"--saaly-quote-duration", string> = {
  "--saaly-quote-duration": `${SLIDE_DURATION_MS}ms`,
};

const CONTAINER_CLASS =
  "mx-auto flex w-full max-w-[1233px] flex-col gap-10 pt-20 md:gap-[60px]";

/* Three equal columns from 768px up; stacked below, where a full-width rail per
   author reads better than three cramped ones. */
const STRIP_CLASS = "grid grid-cols-1 md:grid-cols-3";

/* `relative` is load-bearing: the stretched hit area inside the button and the
   progress rail on top both position against it. The active/inactive colour is
   set here and inherited by the name below, so the two never disagree. */
const TAB_CLASS = cn(
  "relative flex flex-col items-center gap-1 px-4 py-6 text-center",
  "text-muted-ink data-[active=true]:text-ink",
  "transition-colors duration-200 motion-reduce:transition-none",
);

const RAIL_CLASS =
  "pointer-events-none absolute inset-x-0 top-0 block h-[2px] bg-line";

const PROGRESS_FILL_CLASS = cn(
  "block h-full w-0 bg-ink",
  "animate-[saaly-about-quote-progress_var(--saaly-quote-duration)_linear_forwards]",
  "group-data-[quotes-paused=true]:[animation-play-state:paused]",
  "motion-reduce:animate-none",
);

/* The heading wraps the button rather than the other way round: a heading is
   flow content and is not valid inside a <button>. The button's trailing span
   stretches its hit area over the whole tab. */
const NAME_CLASS =
  "font-heading text-[16px] leading-[25.6px] font-medium text-current";

const NAME_BUTTON_CLASS = cn(
  "cursor-pointer rounded-[4px] outline-none",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
);

const ROLE_CLASS = "text-[12px] leading-[18px] text-muted-ink";

/* Sized for four lines of the quote so the section never jumps between slides;
   the three figures share these coordinates and cross-fade in place. */
const STACK_CLASS = cn(
  "relative w-full px-0 md:px-6 xl:px-10",
  "min-h-[200px] md:min-h-[212px] lg:min-h-[250px]",
);

const FIGURE_CLASS = cn(
  "absolute inset-0 m-0 flex flex-col items-center justify-center",
  "opacity-0 transition-opacity duration-400 ease-[ease]",
  "data-[active=true]:opacity-100 motion-reduce:transition-none",
);

/* -0.02em tracking, matching every other 36px heading on the site. */
const QUOTE_CLASS = cn(
  "text-center font-heading font-medium text-ink",
  "max-w-full text-[22px] leading-[30.8px] tracking-[-0.44px]",
  "md:max-w-[90%] md:text-[28px] md:leading-[33.6px] md:tracking-[-0.56px]",
  "lg:max-w-[700px] lg:text-[36px] lg:leading-[43.2px] lg:tracking-[-0.72px]",
);

export function AboutTestimonials() {
  /**
   * `token` increments on every selection so the progress fill remounts (and
   * therefore restarts) even when the already-active author is clicked.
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
      data-quotes-paused={!isInView}
      style={slideDurationStyle}
      className="group bg-white"
    >
      <style href="saaly-about-quote-progress" precedence="default">
        {PROGRESS_KEYFRAMES}
      </style>

      <div className="px-6 md:px-12 xl:px-24">
        <div className={CONTAINER_CLASS}>
          <div className={STRIP_CLASS}>
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                data-active={index === activeIndex}
                className={TAB_CLASS}
              >
                <span className={RAIL_CLASS}>
                  {index === activeIndex && (
                    <span
                      key={slide.token}
                      onAnimationEnd={() =>
                        selectSlide((activeIndex + 1) % testimonials.length)
                      }
                      className={PROGRESS_FILL_CLASS}
                    />
                  )}
                </span>

                <h2 className={NAME_CLASS}>
                  <button
                    type="button"
                    onClick={() => selectSlide(index)}
                    aria-current={index === activeIndex}
                    className={NAME_BUTTON_CLASS}
                  >
                    {testimonial.name}
                    {/* Stretches the button's hit area over the whole tab. */}
                    <span aria-hidden="true" className="absolute inset-0" />
                  </button>
                </h2>

                <h3 className={ROLE_CLASS}>{testimonial.role}</h3>
              </div>
            ))}
          </div>

          <div className={STACK_CLASS}>
            {testimonials.map((testimonial, index) => (
              <figure
                key={testimonial.name}
                data-active={index === activeIndex}
                aria-hidden={index !== activeIndex}
                className={FIGURE_CLASS}
              >
                <blockquote>
                  <h3 className={QUOTE_CLASS}>{testimonial.quote}</h3>
                </blockquote>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
