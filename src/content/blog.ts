import { routes } from "@/lib/routes";

/**
 * The five posts the blog index lists: one featured post in the hero, four in the
 * "Explore all blogs" grid. Copy is verbatim from `docs/research/pages/blog.md`.
 *
 * The outline extraction contains one copy of the page per responsive breakpoint,
 * so every heading and paragraph appears three times in the raw capture. These are
 * the distinct posts once those duplicates are collapsed.
 */

export interface BlogAuthor {
  name: string;
  /** Portrait from the About page's team grid; the same asset backs both pages. */
  avatar: string;
}

export interface BlogPost {
  title: string;
  /**
   * Optional on purpose. Every card except "The rise of All-in-one platforms…"
   * carries a category label; that one renders a date only on the live site, in
   * both the original and the de-duplicated extraction.
   */
  category?: string;
  date: string;
  excerpt: string;
  cover: string;
  coverAlt: string;
  author: BlogAuthor;
}

/**
 * The live post URL is the title lowercased with every run of non-alphanumeric
 * characters collapsed to a single hyphen. Checked against the one post URL the
 * brief quotes: "The future of AI in SaaS: From tools to AI-driven systems growth"
 * resolves to `the-future-of-ai-in-saas-from-tools-to-ai-driven-systems-growth`.
 */
function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** The card's link target. Built off `routes.blog` rather than a literal path. */
export function postHref(post: BlogPost): string {
  return `${routes.blog}/${slugify(post.title)}`;
}

/**
 * Category and date share one type ramp on the card, so they are composed here
 * rather than branched over in JSX. Posts without a category render the date alone.
 */
export function postMetaLine(post: BlogPost): string {
  if (post.category === undefined) return post.date;
  return `${post.category} · ${post.date}`;
}

const ARIN_VALE: BlogAuthor = {
  name: "Arin Vale",
  avatar: "/images/blog/jq0OW2y7FRSAaeFjotX7C3G88vs.png",
};

const RAYAN_KADE: BlogAuthor = {
  name: "Rayan Kade",
  avatar: "/images/blog/eqIEccC8vHLac3GTCT1mbPCvI.png",
};

const EZRA_NOLAN: BlogAuthor = {
  name: "Ezra Nolan",
  avatar: "/images/blog/wQlJQCkYjRJgPVKYIohyYQh3dE.png",
};

const ZAYDEN_NOOR: BlogAuthor = {
  name: "Zayden Noor",
  avatar: "/images/blog/thulP084I895KpX7GNABOAncKlc.png",
};

const ADRIAN_COLE: BlogAuthor = {
  name: "Adrian Cole",
  avatar: "/images/blog/pbIQcuBlOmpsTXAIBqE4Iw395A.png",
};

/** Sits in the hero, above the "Explore all blogs" collection. */
export const FEATURED_POST: BlogPost = {
  title: "The future of AI in SaaS: From tools to AI-driven systems growth",
  category: "Strategy",
  date: "Apr 20, 2026",
  excerpt:
    "How AI is transforming software from simple tools into intelligent, automated systems that make decisions and scale operations.",
  cover: "/images/blog/n18oKpfI3n7uNjJqZG23w83ZA.png",
  coverAlt: "The Saaly wordmark in a blue gradient on a deep navy background.",
  author: ARIN_VALE,
};

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    title: "How to automate your Framer with Saaly AI without hassle",
    category: "Automation",
    date: "Apr 20, 2026",
    excerpt:
      "A step-by-step guide to automating your workflows, saving time, and reducing manual tasks without writing a single line of code.",
    cover: "/images/blog/IhAT3oaVf2h25ipRwirdtifz84.png",
    coverAlt:
      "The Saaly and Framer app icons joined by a connector on a deep navy background.",
    author: RAYAN_KADE,
  },
  {
    title: "Building a scalable SaaS stack: Tools, systems, and strategy",
    category: "Product",
    date: "Apr 20, 2026",
    excerpt:
      "How to design a system that grows with your product, adapts to evolving needs, and scales effortlessly over time.",
    cover: "/images/blog/8Ia8XfbCf3vljq0C5i9oeGNs.png",
    coverAlt:
      "An isometric cube built from small blocks, carrying the Saaly mark, on a near-black background.",
    author: EZRA_NOLAN,
  },
  {
    // No category label on this card, on the live site and in both extractions.
    title: "The rise of All-in-one platforms in SaaS is driven by AI innovation",
    date: "Apr 20, 2026",
    excerpt:
      "Why modern SaaS is moving toward unified, intelligent platforms that enhance efficiency and user experience.",
    cover: "/images/blog/xy823mCFr0dOAWgGvtlS70b9Vl4.png",
    coverAlt:
      "A split panel reading All-in-one platforms beside an orbit diagram of Saaly integration logos.",
    author: ZAYDEN_NOOR,
  },
  {
    title: "7 metrics every SaaS founder should track in 2026 for growth",
    category: "Analytics",
    date: "Apr 20, 2026",
    excerpt:
      "The key numbers that define growth, retention, customer satisfaction, and long-term success.",
    cover: "/images/blog/Sld2J5uEDkULPpCCNC8kyfo2lRE.png",
    coverAlt:
      "Floating analytics cards showing page views, video plays and an AI performance bar chart.",
    author: ADRIAN_COLE,
  },
];

/**
 * "Strategy" is missing from the de-duplicated outline only because the featured
 * post's own label consumed it earlier in document order; the original capture
 * shows it in fourth position.
 */
export const BLOG_FILTERS: readonly string[] = [
  "All",
  "Automation",
  "Analytics",
  "Strategy",
  "Operations",
  "Product",
  "Trends",
];
