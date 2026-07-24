"use client";

import { useId, useState } from "react";

import { MinusIcon, PlusIcon } from "@/components/icons";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types/saaly";

/**
 * The FAQ on `/book-demo`.
 *
 * It is visually identical to `@/components/FaqSection` but carries this page's
 * eight questions instead of the homepage's five. `FaqSection` hardcodes its
 * own content and is owned elsewhere, so the accordion is reimplemented here
 * rather than modified there. Folding both into one prop-driven component is
 * the obvious follow-up once that file is in scope.
 */

/** Sentinel for "every item collapsed" — the accordion is single-open. */
const NONE_OPEN = -1;

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/* Left-aligned two-column split: header beside the accordion from 1024px up,
   stacked below it. This is one of the two sections on the site whose header is
   not centred. */
const CONTAINER_CLASS = cn(
  "mx-auto flex w-full max-w-[1233px] flex-col gap-10 py-20",
  "px-0 md:px-6 xl:px-10",
  "lg:flex-row lg:gap-[60px]",
);

const HEADING_CLASS = cn(
  "max-w-[270px] font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

const LEAD_CLASS = "max-w-[410px] text-[16px] leading-[25.6px] text-muted-ink";

const QUESTION_BUTTON_CLASS = cn(
  "flex w-full cursor-pointer items-center justify-between gap-4 rounded-[4px] text-left",
  FOCUS_RING,
);

const QUESTION_TEXT_CLASS =
  "font-heading text-[18px] leading-[21.6px] font-medium text-ink";

/* Both glyphs share one grid cell so the swap is a cross-fade, not a reflow. */
const ICON_BOX_CLASS = "grid size-5 shrink-0 place-items-center text-ink";

const ICON_CLASS = cn(
  "col-start-1 row-start-1 size-5 opacity-0",
  "transition-opacity duration-[250ms] ease-out motion-reduce:transition-none",
);

/* 0fr -> 1fr animates the panel's height without measuring it in JS. */
const PANEL_CLASS = cn(
  "grid grid-rows-[0fr]",
  "transition-[grid-template-rows] duration-[250ms] ease-out motion-reduce:transition-none",
);

const ANSWER_CLASS =
  "max-w-[490px] pt-4 text-[14px] leading-[19.6px] text-muted-ink";

interface DemoFaqProps {
  heading: string;
  lead: string;
  items: readonly FaqItem[];
}

export function DemoFaq({ heading, lead, items }: DemoFaqProps) {
  // The live site loads with the first question expanded.
  const [openIndex, setOpenIndex] = useState(0);
  const baseId = useId();

  function toggle(index: number) {
    setOpenIndex((current) => (current === index ? NONE_OPEN : index));
  }

  return (
    <section className="bg-white">
      <div className="px-6 md:px-12 xl:px-24">
        <div className={CONTAINER_CLASS}>
          <header className="flex flex-col gap-4 lg:min-w-0 lg:flex-1">
            <h2 className={HEADING_CLASS}>{heading}</h2>
            <p className={LEAD_CLASS}>{lead}</p>
          </header>

          {/* 8px of top padding lines the first question up with the h2's cap height. */}
          <div className="flex flex-col gap-4 pt-2 lg:min-w-0 lg:flex-1">
            {items.map((item, index) => {
              const isOpen = index === openIndex;
              const buttonId = `${baseId}-q${index}`;
              const panelId = `${baseId}-a${index}`;

              return (
                <div key={item.question} className="rounded-[8px] p-4 md:p-6">
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(index)}
                      className={QUESTION_BUTTON_CLASS}
                    >
                      <span className={QUESTION_TEXT_CLASS}>
                        {item.question}
                      </span>
                      <span className={ICON_BOX_CLASS}>
                        <PlusIcon
                          className={cn(ICON_CLASS, !isOpen && "opacity-100")}
                        />
                        <MinusIcon
                          className={cn(ICON_CLASS, isOpen && "opacity-100")}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    inert={!isOpen}
                    className={cn(PANEL_CLASS, isOpen && "grid-rows-[1fr]")}
                  >
                    <div className="overflow-hidden">
                      <p className={ANSWER_CLASS}>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
