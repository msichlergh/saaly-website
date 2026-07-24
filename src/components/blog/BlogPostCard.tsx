import Image from "next/image";
import Link from "next/link";

import { AuthorByline } from "@/components/blog/AuthorByline";
import { postHref, postMetaLine, type BlogPost } from "@/content/blog";
import { cn } from "@/lib/utils";

/**
 * One card in the "Explore all blogs" grid: cover, category and date, title,
 * excerpt, author. The whole card is the link target, as on the live site.
 *
 * The post routes it points at do not exist yet — the individual posts are out of
 * scope for this pass — so these links 404 by design until those pages are built.
 */
interface BlogPostCardProps {
  post: BlogPost;
}

const CARD_CLASS = cn(
  "group flex h-full flex-col gap-4 rounded-[8px]",
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
);

/* Every cover is 1696x1200, so the grid's rows line up without a forced height. */
const COVER_CLASS = "h-auto w-full rounded-[8px] object-contain";

const META_CLASS = "text-[12px] leading-[18px] font-medium text-muted-ink";

const TITLE_CLASS =
  "font-heading text-[18px] leading-[21.6px] font-medium text-ink";

const EXCERPT_CLASS = "text-[14px] leading-[19.6px] text-muted-ink";

export function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <li className="flex">
      <Link href={postHref(post)} className={CARD_CLASS}>
        <Image
          src={post.cover}
          alt={post.coverAlt}
          width={1696}
          height={1200}
          sizes="(min-width: 1280px) 395px, (min-width: 768px) 50vw, 100vw"
          className={COVER_CLASS}
        />

        <div className="flex flex-col gap-2">
          <p className={META_CLASS}>{postMetaLine(post)}</p>
          <h3 className={TITLE_CLASS}>{post.title}</h3>
          <p className={EXCERPT_CLASS}>{post.excerpt}</p>
        </div>

        <div className="mt-auto pt-2">
          <AuthorByline author={post.author} headingLevel={4} />
        </div>
      </Link>
    </li>
  );
}
