import Image from "next/image";

import { cn } from "@/lib/utils";
import type { ProblemCard } from "@/types/saaly";

/** Column 1: the "before" state. */
const PROBLEMS: readonly ProblemCard[] = [
  {
    title: "Scattered workflows",
    description:
      "Your data resides in different systems. Nothing connects properly.",
  },
  {
    title: "Manual work everywhere",
    description:
      "Repetitive tasks squander valuable hours each and every week.",
  },
  {
    title: "No clear insights",
    description:
      "You have data, but no clarity on how to leverage it effectively for impact.",
  },
];

/** Column 3: the "after" state. */
const TRANSFORMATIONS: readonly ProblemCard[] = [
  {
    title: "Connected workflows",
    description:
      "Bring all your tools, data, and processes into one unified place.",
  },
  {
    title: "AI-powered automation",
    description:
      "Automate tasks, workflows, and decisions without any complexity.",
  },
  {
    title: "Real-time insights",
    description:
      "Turn data into clear, actionable, and strategic intelligence instantly.",
  },
];

/* The live image element measures 411x447 with object-fit: contain. The spec sheet
   says "cover", but getComputedStyle on saaly.framer.ai reports contain, and the
   asset is 792x289, so cover would crop it down to an unreadable sliver. */
const IMAGE_SRC = "/images/problem/document.png";
const IMAGE_ALT =
  "A white document featuring printed text, conveying information in a clear and organized manner.";

/* The three columns are flush (411 x 3 = 1233), so the horizontal rhythm comes
   entirely from each column's own padding: 40px at >=1280 leaves 331px of text. */
const COLUMN_PADDING_CLASS = "px-0 md:px-6 xl:px-10";

/* Card titles sit 40px / 189px / 338px below the grid top on the live site, i.e.
   a constant 149px pitch. A card is 21.6 + 8 + (2 x 19.6) = 68.8px tall, so the
   flex gap that reproduces the pitch is 149 - 68.8 = 80.2px. */
const CARD_STACK_CLASS = cn(
  "flex flex-col gap-8",
  "md:gap-[80.2px] md:pt-10",
  COLUMN_PADDING_CLASS,
);

const CARD_CLASS = "flex flex-col gap-2";

const CARD_TITLE_CLASS =
  "font-heading text-[18px] leading-[21.6px] font-medium text-ink";

const CARD_DESCRIPTION_CLASS = "text-[14px] leading-[19.6px] text-muted-ink";

/* On the live site the caption is a 363px block inset 24px inside the 411px cell
   (24 + 363 + 24 = 411) with text-align: center, sitting 403px down the cell. */
const CAPTION_CLASS = cn(
  "text-center text-[14px] leading-[19.6px] text-ink",
  "md:absolute md:inset-x-6 md:top-[403px]",
);

function CardStack({ cards }: { cards: readonly ProblemCard[] }) {
  return (
    <div className={CARD_STACK_CLASS}>
      {cards.map((card) => (
        <div key={card.title} className={CARD_CLASS}>
          <h3 className={CARD_TITLE_CLASS}>{card.title}</h3>
          <p className={CARD_DESCRIPTION_CLASS}>{card.description}</p>
        </div>
      ))}
    </div>
  );
}

export function FragmentationSection() {
  return (
    <section className="bg-white xl:h-[741px]">
      <div className="px-6 md:px-12 xl:px-24">
        <div className="mx-auto flex w-full max-w-[1233px] flex-col gap-[60px] pt-20">
          {/* Centred, not left-aligned: on the live site the h2 sits at x=543 with
              width 340 and the p at x=493 with width 440 — both centre on 713,
              the middle of the 1153px content box. */}
          <header
            className={cn(
              "flex flex-col items-center gap-4 text-center",
              COLUMN_PADDING_CLASS,
            )}
          >
            <h2
              className={cn(
                "max-w-[340px] font-heading font-medium text-ink",
                "text-[28px] leading-[33.6px] tracking-[-0.56px]",
                "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
              )}
            >
              AI workflow without any fragmentation
            </h2>
            <p className="max-w-[440px] text-[16px] leading-[25.6px] text-muted-ink">
              Transform scattered data, manual tasks, and unclear insights into
              automation workflows with AI.
            </p>
          </header>

          {/* Below 768px this collapses to a single column and the DOM order
              (problems, image, transformations) becomes the reading order. */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 xl:h-[447px]">
            <CardStack cards={PROBLEMS} />

            {/* Pinned to 447px from 768px up so the image stays centred in the
                cell and the caption keeps its 403px offset even when the card
                stacks grow taller than the cell on narrow tablets. */}
            <div className="relative flex flex-col gap-8 md:block md:h-[447px]">
              <Image
                src={IMAGE_SRC}
                alt={IMAGE_ALT}
                width={792}
                height={289}
                sizes="(min-width: 1280px) 411px, (min-width: 768px) 33vw, 100vw"
                className="h-auto w-full md:absolute md:inset-0 md:h-full md:object-contain"
              />
              <p className={CAPTION_CLASS}>Your problems → Transformation</p>
            </div>

            <CardStack cards={TRANSFORMATIONS} />
          </div>
        </div>
      </div>
    </section>
  );
}
