"use client";

import { useId, useState } from "react";

import { MinusIcon, PlusIcon } from "@/components/icons";
import { FOCUS_RING } from "@/components/pricing/styles";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types/saaly";

/**
 * The site's FAQ accordion, lifted out of `FaqSection` so /pricing can reuse
 * the behaviour rather than fork it: single-open, first item expanded on load,
 * plus/minus glyph swap.
 *
 * Height is animated by the `grid-rows` 0fr -> 1fr trick, so there is no
 * measuring pass and no JS timer driving the transition.
 */

/** Sentinel for "every item collapsed". */
const NONE_OPEN = -1;

/* Transparent, borderless card: 24px of padding around a 21.6px question line
   gives the live site's 70px closed row (16px below 768). */
const ITEM_CLASS = "rounded-[8px] p-4 md:p-6";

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

const ICON_ACTIVE_CLASS = "opacity-100";

const PANEL_CLASS = cn(
  "grid grid-rows-[0fr]",
  "transition-[grid-template-rows] duration-[250ms] ease-out motion-reduce:transition-none",
);

const PANEL_OPEN_CLASS = "grid-rows-[1fr]";

/* The 16px of top padding lives inside the clipped track so it collapses too. */
const ANSWER_CLASS =
  "max-w-[490px] pt-4 text-[14px] leading-[19.6px] text-muted-ink";

interface AccordionRowProps {
  item: FaqItem;
  isOpen: boolean;
  buttonId: string;
  panelId: string;
  onToggle: () => void;
}

function AccordionRow({
  item,
  isOpen,
  buttonId,
  panelId,
  onToggle,
}: AccordionRowProps) {
  return (
    <div className={ITEM_CLASS}>
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className={QUESTION_BUTTON_CLASS}
        >
          <span className={QUESTION_TEXT_CLASS}>{item.question}</span>
          <span className={ICON_BOX_CLASS}>
            <PlusIcon className={cn(ICON_CLASS, !isOpen && ICON_ACTIVE_CLASS)} />
            <MinusIcon className={cn(ICON_CLASS, isOpen && ICON_ACTIVE_CLASS)} />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!isOpen}
        className={cn(PANEL_CLASS, isOpen && PANEL_OPEN_CLASS)}
      >
        <div className="overflow-hidden">
          <p className={ANSWER_CLASS}>{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

interface AccordionProps {
  items: readonly FaqItem[];
  className?: string;
  /** Index expanded on load; the live site opens the first item. */
  defaultOpenIndex?: number;
}

export function Accordion({
  items,
  className,
  defaultOpenIndex = 0,
}: AccordionProps) {
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);
  const baseId = useId();

  function toggle(index: number) {
    setOpenIndex((current) => (current === index ? NONE_OPEN : index));
  }

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {items.map((item, index) => (
        <AccordionRow
          key={item.question}
          item={item}
          isOpen={index === openIndex}
          buttonId={`${baseId}-q${index}`}
          panelId={`${baseId}-a${index}`}
          onToggle={() => toggle(index)}
        />
      ))}
    </div>
  );
}
