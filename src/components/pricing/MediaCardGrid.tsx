import Image from "next/image";

import {
  CARD_DESCRIPTION_CLASS,
  CARD_TITLE_CLASS,
  COLUMN_PADDING_CLASS,
} from "@/components/pricing/styles";
import type { MediaCard } from "@/content/pricing";
import { cn } from "@/lib/utils";

/**
 * A flush row of three illustrated cards — the layout both "Built to deliver
 * real growth impact" and "We're with you every step of the way here" use.
 *
 * Follows the homepage capability cards: the asset runs full-bleed to the cell
 * edge and only the copy is inset. Below 768px the columns stack 40px apart.
 */

const GRID_CLASS = "grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-0";

/**
 * The six assets range from 1.20:1 to 1.58:1. A fixed box keeps all three
 * titles on one baseline whatever a card's asset measures, and `contain` (the
 * computed value for every image on this site) letterboxes the difference.
 */
const MEDIA_CLASS = "relative aspect-[5/4] w-full";

const IMAGE_CLASS = "object-contain";

const TEXT_CLASS = cn(
  "flex flex-col gap-[7px] pt-6 md:pb-10",
  COLUMN_PADDING_CLASS,
);

/* One third of the 1233px column at >=1280, half the viewport on tablets. */
const IMAGE_SIZES = "(min-width: 1280px) 411px, (min-width: 768px) 33vw, 100vw";

interface MediaCardGridProps {
  cards: readonly MediaCard[];
}

export function MediaCardGrid({ cards }: MediaCardGridProps) {
  return (
    <div className={GRID_CLASS}>
      {cards.map((card) => (
        <article key={card.title} className="flex flex-col">
          <div className={MEDIA_CLASS}>
            <Image
              src={card.image}
              alt={card.alt}
              fill
              sizes={IMAGE_SIZES}
              className={IMAGE_CLASS}
            />
          </div>

          <div className={TEXT_CLASS}>
            <h3 className={CARD_TITLE_CLASS}>{card.title}</h3>
            <p className={CARD_DESCRIPTION_CLASS}>{card.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
