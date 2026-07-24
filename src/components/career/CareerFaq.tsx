"use client";

import { useId, useState } from "react";

import { MinusIcon, PlusIcon } from "@/components/icons";
import { careerFaqHeader, careerFaqs, type CareerFaqItem } from "@/content/career";
import { cn } from "@/lib/utils";

/** Sentinel for "every item collapsed" — the accordion is single-open. */
const NONE_OPEN = -1;

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/* Same two-column split the homepage FAQ uses: a left-aligned header beside the
   accordion at >=1024, stacked below that. */
const CONTAINER_CLASS = cn(
  "mx-auto flex w-full max-w-[1233px] flex-col gap-10 py-20",
  "px-0 md:px-6 xl:px-10",
  "lg:flex-row lg:gap-[60px]",
);

const HEADER_CLASS = "flex flex-col gap-4 lg:min-w-0 lg:flex-1";

const HEADING_CLASS = cn(
  "max-w-[320px] font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

const LEAD_CLASS = "max-w-[410px] text-[16px] leading-[25.6px] text-muted-ink";

const ACCORDION_CLASS = "flex flex-col gap-4 pt-2 lg:min-w-0 lg:flex-1";

const ITEM_CLASS = "rounded-[8px] p-4 md:p-6";

const QUESTION_BUTTON_CLASS = cn(
  "flex w-full cursor-pointer items-center justify-between gap-4 rounded-[4px] text-left",
  FOCUS_RING,
);

const QUESTION_TEXT_CLASS =
  "font-heading text-[18px] leading-[21.6px] font-medium text-ink";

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

const ANSWER_CLASS =
  "max-w-[490px] pt-4 text-[14px] leading-[19.6px] text-muted-ink";

interface FaqRowProps {
  item: CareerFaqItem;
  isOpen: boolean;
  buttonId: string;
  panelId: string;
  onToggle: () => void;
}

function FaqRow({ item, isOpen, buttonId, panelId, onToggle }: FaqRowProps) {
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

export function CareerFaq() {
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
          <header className={HEADER_CLASS}>
            <h2 className={HEADING_CLASS}>{careerFaqHeader.title}</h2>
            <p className={LEAD_CLASS}>{careerFaqHeader.lead}</p>
          </header>

          <div className={ACCORDION_CLASS}>
            {careerFaqs.map((item, index) => (
              <FaqRow
                key={item.question}
                item={item}
                isOpen={index === openIndex}
                buttonId={`${baseId}-q${index}`}
                panelId={`${baseId}-a${index}`}
                onToggle={() => toggle(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
