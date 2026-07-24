import Image from "next/image";

import type { BlogAuthor } from "@/content/blog";

/**
 * The author row on a post card. The name is a heading on the live site — h3 on
 * the featured post, h4 inside the grid — so the level is passed in rather than
 * fixed, which keeps each card's outline correctly nested under its own title.
 */
interface AuthorBylineProps {
  author: BlogAuthor;
  headingLevel: 3 | 4;
}

/* 32px portrait. Every image on this site computes to object-fit: contain, these
   included, so the tile carries a surface fill: the one portrait that is not
   square letterboxes against it rather than against a hole in the card. */
const AVATAR_CLASS =
  "size-8 shrink-0 overflow-hidden rounded-full bg-surface object-contain";

/* Sized as a label rather than the 18px card-title ramp — it sits beside 14px
   body copy and reads as an attribution, not a second title. */
const NAME_CLASS =
  "font-heading text-[14px] leading-[19.6px] font-medium text-ink";

export function AuthorByline({ author, headingLevel }: AuthorBylineProps) {
  const Heading = headingLevel === 3 ? "h3" : "h4";

  return (
    <div className="flex items-center gap-3">
      <Image
        // Decorative: the author's name sits immediately beside it, so a
        // description here would only repeat what the heading already says.
        alt=""
        src={author.avatar}
        width={64}
        height={64}
        sizes="32px"
        className={AVATAR_CLASS}
      />
      <Heading className={NAME_CLASS}>{author.name}</Heading>
    </div>
  );
}
