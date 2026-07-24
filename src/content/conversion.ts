/**
 * Copy for the two conversion pages, transcribed verbatim from
 * `docs/research/pages/book-demo.md` and `docs/research/pages/waitlist.md`.
 *
 * Typographic quotes and apostrophes (“ ” ’) are the source characters and must
 * stay as they are. Both outlines are the de-duplicated versions — Framer
 * server-renders one copy of the content per responsive breakpoint, so the raw
 * capture repeated every string two or three times.
 */

import type { ConversionFormContent } from "@/components/forms/types";
import type { FaqItem } from "@/types/saaly";

/** Shared by both pages: the site serves one title/description for every route. */
const SHARED_TITLE = "Saaly - AI SaaS & Startups Website Framer template";

const SHARED_DESCRIPTION =
  "Saaly is a modern AI SaaS & Startup website Framer template for AI products, automation platforms, B2B SaaS products and high-growth startups to turn visitors into users. Launch a complete SaaS system with 20+ pages in hours, not weeks.";

export const conversionSeo = {
  title: SHARED_TITLE,
  description: SHARED_DESCRIPTION,
} as const;

/* -------------------------------------------------------------- /book-demo */

/**
 * The three things the demo covers. The source marks the first as an `h2` and
 * the other two as `h3` — a Framer quirk we keep, since `h1 → h2 → h3` is still
 * a well-formed outline.
 */
export interface DemoHighlight {
  title: string;
  level: 2 | 3;
}

export interface Quote {
  /** Includes its own typographic quotation marks, as the source does. */
  text: string;
  company: string;
  role: string;
}

const BOOK_DEMO_FORM: ConversionFormContent = {
  ariaLabel: "Book a demo",
  submitLabel: "Book demo",
  successMessage: "Thanks, we’ll be in touch.",
  fields: [
    {
      name: "first-name",
      label: "First name",
      type: "text",
      required: true,
      autoComplete: "given-name",
      half: true,
    },
    {
      name: "last-name",
      label: "Last name",
      type: "text",
      required: true,
      autoComplete: "family-name",
      half: true,
    },
    {
      name: "company-email",
      label: "Company email",
      type: "email",
      required: true,
      autoComplete: "email",
    },
    {
      // The only field the source marks optional, which is what tells us the
      // rest are required.
      name: "phone",
      label: "Phone number (optional)",
      type: "tel",
      autoComplete: "tel",
    },
    {
      name: "company-name",
      label: "Company name",
      type: "text",
      required: true,
      autoComplete: "organization",
      half: true,
    },
    {
      // A free-text control: the outline captured the label but no options, and
      // inventing a set of ranges would put copy on the page that is not in the
      // source.
      name: "company-size",
      label: "Company size",
      type: "text",
      required: true,
      half: true,
    },
    {
      name: "details",
      label: "Details",
      type: "textarea",
      required: true,
    },
  ],
};

const BOOK_DEMO_FAQS: readonly FaqItem[] = [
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

export const bookDemo = {
  heading: "Schedule a demo",
  lead: "Share your goals, explore the product, and get custom suggestions to drive your success.",
  highlights: [
    { title: "Share your goals", level: 2 },
    { title: "Live product walkthrough", level: 3 },
    { title: "Custom recommendations", level: 3 },
  ] satisfies readonly DemoHighlight[],
  quote: {
    text: "“The platform completely changed how we manage workflows. Setup was fast, and the support team was very responsive.”",
    company: "HeyTurin",
    role: "CEO & Founder, Turin Labs",
  } satisfies Quote,
  form: BOOK_DEMO_FORM,
  faq: {
    heading: "Frequently asked questions",
    lead: "Everything you need to know to get started, integrate your tools, and scale with confidence.",
    items: BOOK_DEMO_FAQS,
  },
} as const;

/* --------------------------------------------------------------- /waitlist */

/** Keyed to an icon in `@/components/icons` by the page that renders it. */
export type WaitlistBenefitIcon =
  | "bolt"
  | "layers"
  | "onboarding"
  | "idea"
  | "clock"
  | "prioritySupport";

export interface WaitlistBenefit {
  icon: WaitlistBenefitIcon;
  title: string;
  description: string;
}

export interface SupportCard {
  title: string;
  description: string;
  image: string;
  alt: string;
}

/**
 * The single-field waitlist form.
 *
 * The outline captured no form copy for this page — Framer renders the field
 * and the button with markup the extractor does not read — so the two strings
 * here are taken from elsewhere on the same site: the placeholder is the
 * footer's newsletter placeholder, and the button reuses the wording of this
 * page's own "Join the waitlist for exclusive access…" line.
 */
const WAITLIST_FORM: ConversionFormContent = {
  ariaLabel: "Join the waitlist",
  submitLabel: "Join the waitlist",
  successMessage: "Thanks, we’ll be in touch.",
  fields: [
    {
      name: "email",
      label: "Email address",
      labelHidden: true,
      type: "email",
      required: true,
      autoComplete: "email",
      placeholder: "Enter your email",
    },
  ],
};

const WAITLIST_BENEFITS: readonly WaitlistBenefit[] = [
  {
    icon: "bolt",
    title: "Exclusive early access",
    description:
      "Be one of the first to explore and test features before launch.",
  },
  {
    icon: "layers",
    title: "Unlock exclusive capabilities",
    description:
      "Gain access to advanced tools and features not available after launch.",
  },
  {
    icon: "onboarding",
    title: "Personalized onboarding",
    description:
      "Skip the waitlist and enjoy priority setup to get started faster.",
  },
  {
    icon: "idea",
    title: "Shape the product",
    description:
      "Influence the platform’s future by providing feedback and prioritizing.",
  },
  {
    icon: "clock",
    title: "Achieve results faster",
    description:
      "Get a head start by building workflows and seeing results first.",
  },
  {
    icon: "prioritySupport",
    title: "Special early-user perks",
    description: "Gain exclusive discounts, early releases, and priority access.",
  },
];

/**
 * Alt text is written here rather than transcribed: the source page ships these
 * illustrations without alt attributes, and a decorative-only fallback would
 * lose information the surrounding copy does not repeat.
 */
const WAITLIST_SUPPORT_CARDS: readonly SupportCard[] = [
  {
    title: "Onboarding that gets you started instantly fast.",
    description:
      "Get set up in minutes with a simple, intuitive onboarding process designed specifically for your team’s needs.",
    image: "/images/waitlist/vTpvmuKHcwv6C1YBShUwIIJ4gQw.png",
    alt: "A stack of onboarding cards, with “Quick Start with AI” highlighted in the centre.",
  },
  {
    title: "Instant support when you need it",
    description:
      "Access 24/7 live chat and fast support to solve issues as they arise whether you’re building or scaling workflows.",
    image: "/images/waitlist/fIwp1fwRrwlbY9AXmYEh4xGddcA.png",
    alt: "The Saaly mark at the centre of concentric rings of user avatars.",
  },
  {
    title: "Personalized success for your growing team",
    description:
      "As your business scales, receive dedicated onboarding, expert guidance, and priority support for your workflows.",
    image: "/images/waitlist/Qj4YHp9x423o9jwtE2ymZD85dU.png",
    alt: "A product notification reading “AI-Driven Success for Your Team”, above three teammate avatars with completion ticks.",
  },
];

/** Purely decorative: the count beside them carries the meaning. */
const WAITLIST_AVATARS: readonly string[] = [
  "/images/waitlist/zIWQbe5AkF9FZ0pJ7NfYQUiUc.png",
  "/images/waitlist/rldXMWaN1Sqxij0d1vhzuHgdA.png",
  "/images/waitlist/uWFSXQkdHKOGf72AzTFAhEmqDYQ.png",
];

export const waitlist = {
  heading: "The next generation of AI-powered SaaS starts here",
  lead: "Join thousands of founders and teams gaining early access to a smarter way to automate workflows, unify data, and scale with AI.",
  socialProof: {
    avatars: WAITLIST_AVATARS,
    joined: "5,200+ people joined",
    onboarded: "120+ teams onboarded",
  },
  form: WAITLIST_FORM,
  heroImage: {
    src: "/images/waitlist/ey9KwVCXAZPzqzN2Im6h41E9dDE.png",
    alt: "The Saaly dashboard on a laptop, asking “What would you like to build?” above templates for AI workflows, chatbots and agents.",
  },
  benefits: {
    heading: "Why join early?",
    lead: "Join the waitlist for exclusive access, shape the product, and stay ahead as we build next-gen AI-powered SaaS.",
    items: WAITLIST_BENEFITS,
  },
  support: {
    heading: "We’re with you every step of the way here",
    lead: "From setup to full-scale support, get expert guidance and help at every stage efficiently.",
    items: WAITLIST_SUPPORT_CARDS,
  },
} as const;
