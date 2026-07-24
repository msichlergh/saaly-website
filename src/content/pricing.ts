/**
 * Every string on /pricing, taken verbatim from
 * `docs/research/pages/pricing.md`. Typographic apostrophes are preserved.
 *
 * That outline is de-duplicated: Framer server-renders one copy of the page per
 * responsive breakpoint, so the raw capture repeated most blocks ~3x. Each block
 * is authored once here and made responsive in CSS.
 *
 * De-duplication is global and first-occurrence-wins, which also drops repeats
 * *within* a section — the comparison table's second "Unlimited"/"All", and its
 * whole trailing CTA row, are absent from the outline because those strings
 * appear in the plan cards further up. Both were read off the pre-de-duplication
 * capture, where each breakpoint variant listed its cells in full.
 */

import type { ComponentType } from "react";

import {
  CheckAllIcon,
  InfrastructureIcon,
  ShieldIcon,
  UsersIcon,
  type IconProps,
} from "@/components/icons";
import { cta } from "@/lib/routes";
import type { FaqItem, Stat } from "@/types/saaly";

/** `Title:` and `Meta:` from the page outline. */
export const pricingMeta = {
  title: "Saaly - AI SaaS & Startups Website Framer template",
  description:
    "Saaly is a modern AI SaaS & Startup website Framer template for AI products, automation platforms, B2B SaaS products and high-growth startups to turn visitors into users. Launch a complete SaaS system with 20+ pages in hours, not weeks.",
} as const;

/* -------------------------------------------------- S3 · comparison table */

/**
 * A single plan's answer for one feature row. The outline captures text only,
 * so a row whose cells carry no text is a row rendered as glyphs on the live
 * site — see `COMPARISON_ROWS` for how each of those was resolved.
 */
export type PlanCell =
  | { readonly kind: "text"; readonly label: string }
  | { readonly kind: "included" }
  | { readonly kind: "excluded" };

export interface ComparisonColumn {
  readonly plan: string;
  readonly badge?: string;
  readonly ctaLabel: string;
  readonly ctaHref: string;
}

export interface ComparisonRow {
  readonly feature: string;
  /** One cell per column, in `COMPARISON_COLUMNS` order. */
  readonly cells: readonly [PlanCell, PlanCell, PlanCell];
}

const INCLUDED: PlanCell = { kind: "included" };
const EXCLUDED: PlanCell = { kind: "excluded" };

function value(label: string): PlanCell {
  return { kind: "text", label };
}

/**
 * The three CTAs are the trailing row of the table on the live site. Their
 * destinations are the site-wide ones from `@/lib/routes`: the two sign-up
 * labels lead to the waitlist, "Contact sales" to the demo booking page.
 */
const COMPARISON_COLUMNS: readonly ComparisonColumn[] = [
  { plan: "Starter", ctaLabel: "Start for free", ctaHref: cta.startForFree },
  {
    plan: "Pro",
    badge: "Popular",
    ctaLabel: "Start free trial",
    ctaHref: cta.startForFree,
  },
  { plan: "Scale", ctaLabel: "Contact sales", ctaHref: cta.bookDemo },
];

/**
 * Rows whose cells the outline records as text are transcribed as-is. Three
 * cells carry no text at all and are resolved against the plan cards higher up
 * the same page:
 *
 * - **AI assistant** — every plan ships one (Basic / Advanced / Everything in
 *   Pro), so all three cells are ticks.
 * - **Integrations** — Starter has "3 integrations", so its cell is a tick;
 *   Pro and Scale spell out "All".
 * - **API access** — only Scale lists "API & webhooks access", so Starter and
 *   Pro are struck through and Scale is ticked.
 */
const COMPARISON_ROWS: readonly ComparisonRow[] = [
  { feature: "AI assistant", cells: [INCLUDED, INCLUDED, INCLUDED] },
  {
    feature: "Workflows",
    cells: [value("Limited"), value("Unlimited"), value("Unlimited")],
  },
  { feature: "Integrations", cells: [INCLUDED, value("All"), value("All")] },
  { feature: "API access", cells: [EXCLUDED, EXCLUDED, INCLUDED] },
  {
    feature: "Collaboration",
    cells: [value("Basic"), value("Advanced"), value("Advanced")],
  },
  {
    feature: "Security",
    cells: [value("Standard"), value("Advanced"), value("Enterprise")],
  },
  {
    feature: "Support",
    cells: [value("Basic"), value("Priority"), value("Dedicated")],
  },
];

export const comparison = {
  heading: "Compare plans at a glance",
  lead: "Everything you need, clearly broken down to help you choose the perfect plan for your business",
  /** Heading of the first column. */
  featuresLabel: "Features",
  columns: COMPARISON_COLUMNS,
  rows: COMPARISON_ROWS,
} as const;

/* ------------------------------------------------------- S4 · growth impact */

/**
 * An illustration or UI mock with the copy that sits beneath it. The asset is
 * rendered into a fixed-aspect box (`next/image` `fill`), so no intrinsic size
 * is carried here.
 */
export interface MediaCard {
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly alt: string;
}

/* Alt text is ours throughout: the outline records page copy only, and these
   graphics carry meaning alongside their headings, so an empty alt would lose
   information rather than save noise. */
const GROWTH_CARDS: readonly MediaCard[] = [
  {
    title: "Save time every week",
    description:
      "Automate routine tasks so your team can focus on what drives growth.",
    image: "/images/pricing/mwb6HiA6xgKOrOC8QNwFYyeTI.png",
    alt: "Line illustration of two isometric blocks, one short beside one tall.",
  },
  {
    title: "Replace multiple tools",
    description:
      "Simplify your tech stack by unifying all your tools into one platform.",
    image: "/images/pricing/2kDk9XZ9PHuM7cYyMxfjY1jUmA.png",
    alt: "Line illustration of several isometric blocks joined into one form.",
  },
  {
    title: "Move faster, choose better",
    description:
      "Drive smarter decisions with AI insights that scale with your growth.",
    image: "/images/pricing/MWXRgPfrm7UtzANbT6uvURheHkw.png",
    alt: "Line illustration of a sphere circled by two dashed orbits.",
  },
];

/** The same four headline metrics the homepage carries. */
const GROWTH_STATS: readonly Stat[] = [
  { value: "10X", label: "Faster execution" },
  { value: "50M+", label: "Workflows processed" },
  { value: "90%", label: "Workstream reduced" },
  { value: "24/7", label: "Automated execution" },
];

export const growthImpact = {
  heading: "Built to deliver real growth impact",
  lead: "Streamline tools, reduce manual work, and enable faster decision-making in a scalable platform.",
  cards: GROWTH_CARDS,
  stats: GROWTH_STATS,
} as const;

/* --------------------------------------------------------------- S5 · trust */

/** A trust pillar: an outline glyph, a title and one line of copy. */
export interface TrustPillar {
  readonly Icon: ComponentType<IconProps>;
  readonly title: string;
  readonly description: string;
}

/* Glyphs are picked from the extracted sprite to match each pillar; the live
   site's mapping was not recorded in the outline. */
const TRUST_PILLARS: readonly TrustPillar[] = [
  {
    Icon: ShieldIcon,
    title: "End-to-end data protection",
    description:
      "Your data is encrypted in transit and at rest using industry-standard security protocols.",
  },
  {
    Icon: UsersIcon,
    title: "Advanced access control",
    description:
      "Define roles and permissions to ensure the right people have the right level of access.",
  },
  {
    Icon: InfrastructureIcon,
    title: "Reliable & scalable infrastructure",
    description:
      "Powered by globally distributed systems with 99.9% uptime and continuous monitoring.",
  },
  {
    // Verbatim: the live copy ends without a full stop.
    Icon: CheckAllIcon,
    title: "Compliance & standards",
    description:
      "Built to meet industry standards with secure data handling and compliance-ready architecture",
  },
];

export const trust = {
  heading: "Built on trust, security, and reliability",
  lead: "Protect your data, control access, and run operations on infrastructure designed for scale and reliability.",
  pillars: TRUST_PILLARS,
} as const;

/* ------------------------------------------------------------- S6 · support */

/* The same three mocks the /waitlist page uses for this block; the shared
   asset list is how each one was matched to its heading. */
const SUPPORT_CARDS: readonly MediaCard[] = [
  {
    title: "Onboarding that gets you started instantly fast.",
    description:
      "Get set up in minutes with a simple, intuitive onboarding process designed specifically for your team’s needs.",
    image: "/images/pricing/vTpvmuKHcwv6C1YBShUwIIJ4gQw.png",
    alt: "A stack of onboarding option cards with one option highlighted.",
  },
  {
    title: "Instant support when you need it",
    description:
      "Access 24/7 live chat and fast support to solve issues as they arise whether you’re building or scaling workflows.",
    image: "/images/pricing/fIwp1fwRrwlbY9AXmYEh4xGddcA.png",
    alt: "The Saaly mark at the centre of concentric rings of user avatars.",
  },
  {
    title: "Personalized success for your growing team",
    description:
      "As your business scales, receive dedicated onboarding, expert guidance, and priority support for your workflows.",
    image: "/images/pricing/Qj4YHp9x423o9jwtE2ymZD85dU.png",
    alt: "A product notification card above three team member avatars.",
  },
];

export const support = {
  heading: "We’re with you every step of the way here",
  lead: "From setup to full-scale support, get expert guidance and help at every stage efficiently.",
  cards: SUPPORT_CARDS,
} as const;

/* ----------------------------------------------------------------- S7 · FAQ */

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "Is there a free trial?",
    answer:
      "Yes. You can start with a free plan or trial to explore the platform before upgrading no credit card required.",
  },
  {
    question: "Can I change my plan later?",
    answer:
      "Absolutely. You can upgrade or downgrade your plan at any time as your needs evolve.",
  },
  {
    question: "What happens if I exceed my plan limits?",
    answer:
      "You’ll be notified when approaching your limits. Upgrade anytime to unlock more capacity without interruption.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "We offer flexible billing, and if you have any issues, our support team is here to help find the best solution for you.",
  },
  {
    // Verbatim, including the live site's "Is there have".
    question: "Is there have a discount for yearly billing?",
    answer:
      "Yes. You can save up to 20% by choosing annual billing instead of the monthly plan.",
  },
  {
    question: "Do I need to enter a credit card to start?",
    answer:
      "No. You can get started for free without entering any type of payment details or credit card information.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards. For enterprise plans, we also support invoicing and custom billing options.",
  },
  {
    question: "Do you offer custom plans for larger teams?",
    answer:
      "Yes. Our Scale plan is fully customizable, with advanced features, dedicated support, and tailored pricing.",
  },
];

export const faq = {
  heading: "Your pricing questions, answered",
  lead: "Everything you need to know to make an informed decision before choosing your plan.",
  items: FAQ_ITEMS,
} as const;
