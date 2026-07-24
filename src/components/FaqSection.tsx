"use client";

import { useId, useState } from "react";

import { MinusIcon, PlusIcon } from "@/components/icons";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types/saaly";

const FAQS: readonly FaqItem[] = [
  {
    question: "How long does it take to get started?",
    answer:
      "You can get started in minutes. Simply connect your tools, set up your workspace, and begin building workflows right away no complex setup required. Fast and simple.",
  },
  {
    question: "Do I need technical skills to use this?",
    answer:
      "No. The platform is designed to be intuitive and easy to use, even for non-technical teams. You can create workflows, automate tasks, and use AI features without writing single line of code.",
  },
  {
    question: "Can I integrate with my existing tools?",
    answer:
      "Yes. You can connect with popular tools like Slack, Notion, Google Drive, and more. We also provide API and webhook support for any type of custom integrations.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Yes. We use industry-standard security practices, including encryption, role-based access control, and reliable infrastructure to keep your data safe and secure.",
  },
  {
    question: "Can I change or cancel anytime later?",
    answer:
      "Absolutely. You can upgrade, downgrade, or cancel your plan at any time. There are no long-term commitments or hidden fees.",
  },
];

/** Sentinel for "every item collapsed" — the accordion is single-open. */
const NONE_OPEN = -1;

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/* Two 547px columns with a 60px gutter fill the 1153px the 1233px container
   leaves after its 40px side padding. Below 1024 the columns stack with the
   live site's 40px gap and the header sits above the accordion. */
const CONTAINER_CLASS = cn(
  "mx-auto flex w-full max-w-[1233px] flex-col gap-10 py-20",
  "px-0 md:px-6 xl:px-10",
  "lg:flex-row lg:gap-[60px]",
);

/* Unlike most sections on this page the header is left-aligned, not centred. */
const HEADER_CLASS = "flex flex-col gap-4 lg:min-w-0 lg:flex-1";

const HEADING_CLASS = cn(
  "max-w-[270px] font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

const LEAD_CLASS = "max-w-[410px] text-[16px] leading-[25.6px] text-muted-ink";

/* 8px of top padding lines the first question up with the h2's cap height. */
const ACCORDION_CLASS = "flex flex-col gap-4 pt-2 lg:min-w-0 lg:flex-1";

/* Transparent, borderless card: 24px padding around a 21.6px question line
   gives the live site's 70px closed row (16px padding below 768). */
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

/* 0fr -> 1fr animates the panel's height without measuring it in JS. */
const PANEL_CLASS = cn(
  "grid grid-rows-[0fr]",
  "transition-[grid-template-rows] duration-[250ms] ease-out motion-reduce:transition-none",
);

const PANEL_OPEN_CLASS = "grid-rows-[1fr]";

/* The 16px top padding lives inside the clipped track so it collapses too. */
const ANSWER_CLASS =
  "max-w-[490px] pt-4 text-[14px] leading-[19.6px] text-muted-ink";

interface FaqRowProps {
  item: FaqItem;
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

export function FaqSection() {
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
            <h2 className={HEADING_CLASS}>Frequently asked questions</h2>
            <p className={LEAD_CLASS}>
              Everything you need to know to get started, integrate your tools,
              and scale with confidence.
            </p>
          </header>

          <div className={ACCORDION_CLASS}>
            {FAQS.map((item, index) => (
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
