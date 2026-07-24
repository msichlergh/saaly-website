/**
 * Every string and asset the /about page renders.
 *
 * Copy is verbatim from `docs/research/pages/about.md` (the de-duplicated
 * capture of saaly.framer.ai/about) — typographic quotes and apostrophes
 * included. Do not "fix" the punctuation: the straight quote that opens
 * `missionPullQuoteWide` and the missing closing quote are on the live site.
 */

import { routes } from "@/lib/routes";
import type { Stat, Testimonial } from "@/types/saaly";

/** A downloaded raster with its intrinsic size, so `next/image` never guesses. */
export interface AboutImage {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

/** One card in the "innovative people building Saaly" grid. */
export interface TeamMember {
  readonly name: string;
  readonly role: string;
  readonly portrait: AboutImage;
}

/** Page title and meta description, straight off the live `<head>`. */
export const aboutMeta = {
  title: "Saaly - AI SaaS & Startups Website Framer template",
  description:
    "Saaly is a modern AI SaaS & Startup website Framer template for AI products, automation platforms, B2B SaaS products and high-growth startups to turn visitors into users. Launch a complete SaaS system with 20+ pages in hours, not weeks.",
} as const;

/**
 * The hero's "Learn more about us" button scrolls to the story section rather
 * than leaving the page — /about *is* the "about us" destination, so there is
 * no route to send it to.
 */
export const STORY_SECTION_ID = "our-story";

/* ------------------------------------------------------------------ 1. hero */

export const hero = {
  badge: "Trusted by 250+ teams worldwide",
  title: "We’re building the system behind modern work",
  lead: "We’re building a unified platform that helps teams automate workflows, connect data, and move faster without fragmented tools.",
  ctaLabel: "Learn more about us",
  ctaHref: `#${STORY_SECTION_ID}`,
} as const;

/**
 * The three faces stacked inside the "Trusted by 250+ teams worldwide" pill.
 * They carry no accessible name — the pill's own text is the message.
 */
export const heroAvatars: readonly AboutImage[] = [
  {
    src: "/images/about/zIWQbe5AkF9FZ0pJ7NfYQUiUc.png",
    alt: "",
    width: 800,
    height: 802,
  },
  {
    src: "/images/about/rldXMWaN1Sqxij0d1vhzuHgdA.png",
    alt: "",
    width: 900,
    height: 906,
  },
  {
    src: "/images/about/uWFSXQkdHKOGf72AzTFAhEmqDYQ.png",
    alt: "",
    width: 707,
    height: 703,
  },
];

export const heroImage: AboutImage = {
  src: "/images/about/uZSTzwRkbPO2X6nt2eHS8uqsw.png",
  alt: "Four colleagues talking around a laptop at a wooden table in a bright office.",
  width: 1402,
  height: 1122,
};

/* ----------------------------------------------------------------- 2. story */

export const story = {
  title: "It started with a simple frustration: work felt harder than it should",
  missionHeading: "Our mission is simple:",
  /**
   * Two variants of the pull quote ship on the live page — Framer renders one
   * per breakpoint and the two were edited out of sync. They are kept apart
   * here because the wording genuinely differs; only one is ever visible.
   */
  missionPullQuoteWide:
    '"Make powerful systems feel seamlessly effortless, so teams can focus on what actually matters.',
  missionPullQuoteNarrow:
    "Make powerful systems feel effortless, so teams can focus on what actually matters.",
  paragraphs: [
    "We kept seeing the same pattern across teams: more time spent managing tools than actually getting meaningful work fully done.",
    "Workflows were scattered, processes were every new tool added complexity instead of removing it.",
    "So, we decided to build something entirely different.",
    "A platform where workflows are connected, automation happens naturally, and data flows without friction. Where AI works quietly in the background helping teams move faster without getting in the way.",
    "Today, we’re building for startups, growing teams, and modern businesses that want to operate with clarity, speed, and less complexity.",
  ],
} as const;

/* ---------------------------------------------------------- 3. testimonials */

/** The same three customers the homepage quotes, in the same order. */
export const testimonials: readonly Testimonial[] = [
  {
    quote:
      "“We automated workflows that took hours every week. The impact was immediate. Now, our team focuses on growth, not repetitive work.”",
    name: "Sarah Chen",
    role: "Head of Operations, EasyTax",
  },
  {
    quote:
      "“Everything we need lives in one place now. From data to workflows to insights it finally feels like our tools are working together, not against us.”",
    name: "Daniel Ross",
    role: "Founder, Clandestine",
  },
  {
    quote:
      "“The AI isn’t just a feature it’s built into everything. It helps us make faster decisions and gives us insights we didn’t even know we needed this.”",
    name: "Alex Carter",
    role: "Product Lead, kintsugi",
  },
];

/* ----------------------------------------------------------------- 4. stats */

export const stats: readonly Stat[] = [
  { value: "10X", label: "Faster execution" },
  { value: "50M+", label: "Workflows processed" },
  { value: "90%", label: "Workstream reduced" },
  { value: "24/7", label: "Automated execution" },
];

/** The statement that closes the stats band — it sits *below* the numbers. */
export const statsSummary = {
  title: "Trusted by worldwide teams are building modern products",
  lead: "From startups to SaaS companies, teams use our platform to streamline workflows, unify, and move faster.",
} as const;

/* ------------------------------------------------------------------ 5. team */

export const team = {
  title: "The innovative people building Saaly",
  lead: "A team of builders, designers, and operators creating tools that help teams move faster and work smarter.",
  ctaLabel: "Join with us",
  ctaHref: routes.career,
} as const;

export const teamMembers: readonly TeamMember[] = [
  {
    name: "Aarav Malik",
    role: "Founder & CEO",
    portrait: {
      src: "/images/about/RRan56IxnQiGtbUi6C93aQMgJzI.png",
      alt: "Aarav Malik, Founder & CEO",
      width: 1151,
      height: 1111,
    },
  },
  {
    name: "Emily Carter",
    role: "Co-Founder",
    portrait: {
      src: "/images/about/KfgtPWvdjCvmv485Q7s0vI9g6o.png",
      alt: "Emily Carter, Co-Founder",
      width: 900,
      height: 968,
    },
  },
  {
    name: "Ayesha Rahman",
    role: "Product Designer",
    portrait: {
      src: "/images/about/thulP084I895KpX7GNABOAncKlc.png",
      alt: "Ayesha Rahman, Product Designer",
      width: 900,
      height: 902,
    },
  },
  {
    name: "Daniel Kim",
    role: "Head of Product",
    portrait: {
      src: "/images/about/jq0OW2y7FRSAaeFjotX7C3G88vs.png",
      alt: "Daniel Kim, Head of Product",
      width: 678,
      height: 674,
    },
  },
  {
    name: "Ava Rossi",
    role: "Growth Lead",
    portrait: {
      src: "/images/about/8lcD8oyGE06ma6WzF51stcMmyt0.png",
      alt: "Ava Rossi, Growth Lead",
      width: 900,
      height: 900,
    },
  },
  {
    name: "Ibrahim Hassan",
    role: "Backend Engineer",
    portrait: {
      src: "/images/about/eqIEccC8vHLac3GTCT1mbPCvI.png",
      alt: "Ibrahim Hassan, Backend Engineer",
      width: 736,
      height: 734,
    },
  },
  {
    name: "Sophia Nguyen",
    role: "Customer Success",
    portrait: {
      src: "/images/about/wQlJQCkYjRJgPVKYIohyYQh3dE.png",
      alt: "Sophia Nguyen, Customer Success",
      width: 947,
      height: 946,
    },
  },
  {
    name: "Arjun Patel",
    role: "AI Engineer",
    portrait: {
      src: "/images/about/pbIQcuBlOmpsTXAIBqE4Iw395A.png",
      alt: "Arjun Patel, AI Engineer",
      width: 673,
      height: 859,
    },
  },
];

/* --------------------------------------------------------------- 6. culture */

export const culture = {
  title: "The heart of our success: Team culture",
  lead: "Our team is fueled by creativity, trust, and a shared vision to build transformative solutions.",
} as const;

export const cultureImages: readonly AboutImage[] = [
  {
    src: "/images/about/rfrHpVawjo8o5FFt8HxQALYObpk.jpg",
    alt: "The team crowded together, laughing, for a group selfie outdoors.",
    width: 736,
    height: 491,
  },
  {
    src: "/images/about/Mgj1xzUTx25uFtBe4ZhXBj1kbo.png",
    alt: "The whole company waving at the camera in the office lounge.",
    width: 1402,
    height: 1122,
  },
  {
    src: "/images/about/Ok0Ap7bkdFWeXmAZBw23OduAFs.jpg",
    alt: "Colleagues sitting in a row, listening to a talk in the office lounge.",
    width: 901,
    height: 904,
  },
  {
    src: "/images/about/6JFDHwxEyBiWl0xxhPHOednJ1ck.png",
    alt: "Two colleagues reviewing work together on a tablet at a cafe table.",
    width: 1200,
    height: 1200,
  },
];
