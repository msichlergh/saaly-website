import Image from "next/image";
import Link from "next/link";

import { AuthorByline } from "@/components/blog/AuthorByline";
import { postHref, postMetaLine, FEATURED_POST } from "@/content/blog";
import { cn } from "@/lib/utils";

/**
 * The single highlighted post beneath the blog hero heading. It reads as a wide
 * banner card — cover left, copy right from the medium breakpoint up — and its
 * title is the page's one h2, above the "Explore all blogs" collection.
 */

const CARD_CLASS = cn(
  "group grid grid-cols-1 gap-6 rounded-[8px] md:grid-cols-2 md:items-center md:gap-10",
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
);

const COVER_CLASS = "h-auto w-full rounded-[8px] object-contain";

const META_CLASS = "text-[12px] leading-[18px] font-medium text-muted-ink";

/* The featured title carries the section-title ramp, a step up from the 18px grid
   cards, so the hero post reads as the lead item. */
const TITLE_CLASS = cn(
  "font-heading font-medium text-ink",
  "text-[24px] leading-[28.8px] tracking-[-0.48px]",
  "md:text-[28px] md:leading-[33.6px] md:tracking-[-0.56px]",
);

const EXCERPT_CLASS =
  "max-w-[460px] text-[14px] leading-[19.6px] text-muted-ink";

export function FeaturedPost() {
  const post = FEATURED_POST;

  return (
    <Link href={postHref(post)} className={CARD_CLASS}>
      <Image
        src={post.cover}
        alt={post.coverAlt}
        width={2132}
        height={1200}
        priority
        sizes="(min-width: 768px) 50vw, 100vw"
        className={COVER_CLASS}
      />

      <div className="flex flex-col gap-3">
        <p className={META_CLASS}>{postMetaLine(post)}</p>
        <h2 className={TITLE_CLASS}>{post.title}</h2>
        <p className={EXCERPT_CLASS}>{post.excerpt}</p>
        <div className="pt-3">
          <AuthorByline author={post.author} headingLevel={3} />
        </div>
      </div>
    </Link>
  );
}
