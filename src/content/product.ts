/**
 * Content for the four `/product/*` pages.
 *
 * All four pages are the same template: the survey of the live site reports an
 * identical skeleton for each — 6 sections, 29 headings, 35 paragraphs and 12
 * images — and only the strings and asset filenames differ. That is why the
 * page is one dynamic route driven by these four objects rather than four
 * hand-written pages.
 *
 * The section order below is the document order of every outline in
 * `docs/research/pages/product__*.md`:
 *
 *   1. hero          H1  + eyebrow + lead + 2 CTAs   image[0]   5760x4000
 *   2. benefits      H2  + lead + 4 items            image[1-4] 604x672
 *   3. capabilities  H2  + lead + 4 items            image[5-8] 2016x1600
 *   4. integrations  H2  + lead + 10 cards + link    (shared logo SVGs)
 *   5. steps         H2  + lead + 3 items            image[9-11] 2216x2280
 *   6. testimonials  H2  + lead + 2 quotes           (no images)
 *
 * The image roles were read off the intrinsic pixel dimensions, which fall into
 * the same four buckets, in the same order, on all four pages.
 *
 * Copy is verbatim from the outlines, including the typographic quotes around
 * the testimonials. Do not "fix" the grammar — several lines are missing a
 * comma or a word on the live site and the clone reproduces them as-is.
 */

import type { Integration } from "@/types/saaly";

export const PRODUCT_SLUGS = [
  "ai-assistant",
  "intelligent-automation",
  "real-time-insights",
  "team-collaboration",
] as const;

export type ProductSlug = (typeof PRODUCT_SLUGS)[number];

/** An image plus its alternative text. */
export interface ProductMedia {
  readonly src: string;
  /**
   * Empty on every image whose meaning is already carried by the heading and
   * description rendered directly beside it — announcing them twice is noise.
   * Only the hero screenshot, which stands alone, gets a description.
   */
  readonly alt: string;
}

/** A benefit, capability or step: an image with a title and one line of copy. */
export interface ProductCard {
  readonly title: string;
  readonly description: string;
  readonly image: ProductMedia;
}

export interface ProductQuote {
  readonly quote: string;
  readonly name: string;
  readonly role: string;
}

/** Every section on these pages is a centred header plus a list of items. */
export interface ProductSection<TItem> {
  readonly heading: string;
  readonly lead: string;
  readonly items: readonly TItem[];
}

export interface ProductPageContent {
  readonly slug: ProductSlug;
  /** `<title>` and meta description, taken from the outline's header block. */
  readonly metaTitle: string;
  readonly metaDescription: string;
  readonly eyebrow: string;
  readonly headline: string;
  readonly lead: string;
  readonly hero: ProductMedia;
  readonly benefits: ProductSection<ProductCard>;
  readonly capabilities: ProductSection<ProductCard>;
  readonly steps: ProductSection<ProductCard>;
  readonly testimonials: ProductSection<ProductQuote>;
}

/** The two hero CTAs. Identical on all four pages. */
export const productHeroCta = {
  primary: "Start for free",
  secondary: "Book a demo",
} as const;

/** The five marks the live site puts on the upper marquee track. */
const INTEGRATIONS_ROW_ONE: readonly Integration[] = [
  {
    logo: "/images/logos/odeaolabs.svg",
    name: "OdeaoLabs",
    description:
      "Keep teams aligned with real-time communication and shared updates.",
  },
  {
    logo: "/images/logos/lightbox.svg",
    name: "Lightbox",
    description:
      "Organize knowledge, documents, and workflows in one workspace.",
  },
  {
    logo: "/images/logos/ollio.svg",
    name: "Ollio",
    description:
      "Automate tasks and connect workflows across your entire tool stack.",
  },
  {
    logo: "/images/logos/acmecorp.svg",
    name: "AcmeCorp",
    description:
      "Capture user activity and interactions directly from your frontend.",
  },
  {
    logo: "/images/logos/command.svg",
    name: "Command",
    description:
      "Collaborate on designs, systems, and product experiences seamlessly.",
  },
];

/** The five marks on the lower track. */
const INTEGRATIONS_ROW_TWO: readonly Integration[] = [
  {
    logo: "/images/logos/eightball.svg",
    name: "Eightball",
    description:
      "Manage code, track changes, and collaborate across development teams.",
  },
  {
    logo: "/images/logos/hexahedron.svg",
    name: "Hexahedron",
    description:
      "Structure, manage, and scale your data with flexible databases.",
  },
  {
    logo: "/images/logos/tripe.svg",
    name: "Tripe",
    description:
      "Handle payments, subscriptions, and revenue operations effortlessly.",
  },
  {
    logo: "/images/logos/goodwell.svg",
    name: "Goodwell",
    description:
      "Manage communication and track customer conversations in one place.",
  },
  {
    logo: "/images/logos/webhooks-api.svg",
    name: "Webhooks / API",
    description:
      "Send and receive real-time data between systems without limitations.",
  },
];

/**
 * The integrations section is byte-identical on all four product pages (and on
 * the homepage), so it lives here once rather than in each page object. The
 * only difference from the homepage is the "See more" link underneath.
 */
export const productIntegrations = {
  heading: "Connect with the daily tools you already use",
  lead: "Connect your existing stack, sync data with tools, and build workflows without switching platforms.",
  moreLabel: "See more",
  rowOne: INTEGRATIONS_ROW_ONE,
  rowTwo: INTEGRATIONS_ROW_TWO,
} as const;

/** Shared by all four pages. */
const TESTIMONIALS_HEADING = "Trusted by teams using it every day";
const TESTIMONIALS_LEAD =
  "See how teams use the platform to automate workflows, move faster, and simplify how they work everyday.";

const TESTIMONIAL_QUOTES: readonly ProductQuote[] = [
  {
    quote:
      "“We reduced manual work by over 70%. Tasks that used to take hours, like writing emails, summarizing reports, and planning workflows, now happen in minutes effortlessly.”",
    name: "Sarah Chen",
    role: "Founder",
  },
  {
    quote:
      "“It feels less like a tool and more like a system that understands how we work. The context awareness and automation help our team move faster without second-guessing every step.”",
    name: "Maya Rossi",
    role: "Product Manager",
  },
];

/** Every page shares one meta description on the live site. */
const META_DESCRIPTION =
  "Saaly is a modern AI SaaS & Startup website Framer template for AI products, automation platforms, B2B SaaS products and high-growth startups to turn visitors into users. Launch a complete SaaS system with 20+ pages in hours, not weeks.";

/** Assets live under `/images/product/<slug>/`, keyed by their Framer hash. */
const asset = (slug: ProductSlug, file: string) =>
  `/images/product/${slug}/${file}.png`;

const aiAssistant: ProductPageContent = {
  slug: "ai-assistant",
  metaTitle: "AI assistant - Saaly AI SaaS & Startups Framer template",
  metaDescription: META_DESCRIPTION,
  eyebrow: "AI assistant",
  headline: "Work faster with an AI that deeply understands your business",
  lead: "Turn questions into actions with an AI that understands your data, workflows, and context in real time.",
  hero: {
    src: asset("ai-assistant", "tzU3sOFY0ksmM7nhAkkpl2njl4"),
    alt: "Saaly dashboard asking what you would like to build, with AI workflow, chatbot, knowledge base and agent templates beside an open assistant panel.",
  },
  benefits: {
    heading: "Turn thinking into action with AI",
    lead: "Automate decisions, reduce effort, and generate AI-powered outputs that understand your workflows.",
    items: [
      {
        title: "Instant task execution",
        description:
          "Generate content, responses, and actions in seconds no manual steps required.",
        image: {
          src: asset("ai-assistant", "LNeT2RV56BcRT2CU2o1iBIeh8"),
          alt: "",
        },
      },
      {
        title: "Context-aware intelligence",
        description:
          "Understands your data, workflows, and intent to deliver more accurate results.",
        image: {
          src: asset("ai-assistant", "VazD2snWu30jbgBKN5liMo8XO0"),
          alt: "",
        },
      },
      {
        title: "Reduced manual work",
        description:
          "Eliminate repetitive thinking and execution with automated, AI-driven workflows.",
        image: {
          src: asset("ai-assistant", "fc5BwmtvWeXTO63e5WBgGVuliE"),
          alt: "",
        },
      },
      {
        title: "Always-on productivity",
        description:
          "Get consistent output and seamless progress without bottlenecks or delays.",
        image: {
          src: asset("ai-assistant", "LYjQFcAGPEesaQhTeo557d8oHMc"),
          alt: "",
        },
      },
    ],
  },
  capabilities: {
    heading: "Unlock intelligent actions powered by AI",
    lead: "From content generation to workflow assistance, your AI companion handles tasks in real-time.",
    items: [
      {
        title: "Natural language commands",
        description:
          "Easily interact with the system using natural, conversational commands for smooth, efficient results.",
        image: {
          src: asset("ai-assistant", "iihVvynwcswh9uAyMe0qKjS8mY"),
          alt: "",
        },
      },
      {
        title: "Workflows & insights generation",
        description:
          "Automatically generate tailored emails, detailed reports, and structured workflows to drive productivity instantly.",
        image: {
          src: asset("ai-assistant", "5DykPzw9rvZ9Wg59rV0Y5RLbHQ"),
          alt: "",
        },
      },
      {
        title: "Context retention",
        description:
          "Remember past interactions and adapt to evolving needs for personalized, context-aware responses.",
        image: {
          src: asset("ai-assistant", "mtBJNEKJTBVMsGqsFQys3a01Do"),
          alt: "",
        },
      },
      {
        title: "Task suggestions & automation",
        description:
          "Automate repetitive tasks and receive intelligent recommendations, freeing up time for high-impact work.",
        image: {
          src: asset("ai-assistant", "dzhiXGrw6NJ1cl7KmjnIqw3jk"),
          alt: "",
        },
      },
    ],
  },
  steps: {
    heading: "From prompt to result in seconds",
    lead: "Interact naturally, process context instantly, powered by AI that knows your workflows.",
    items: [
      {
        title: "Input your request",
        description:
          "Type a prompt, question, or task in natural language, no setup required.",
        image: {
          src: asset("ai-assistant", "NzZAJXJvhqAK70ZlZ2zfwcE3Pc"),
          alt: "",
        },
      },
      {
        title: "AI understands context",
        description:
          "Analyzes your data, workflows, and past interactions to generate accurate results.",
        image: {
          src: asset("ai-assistant", "r3470E3UcVCcO16MZA6nR3vrw"),
          alt: "",
        },
      },
      {
        title: "Get actionable output",
        description:
          "Receive structured outputs, actions, or suggestions instantly without complexity.",
        image: {
          src: asset("ai-assistant", "UTQ7SvzzlXx62slLE7wEOT1Bbko"),
          alt: "",
        },
      },
    ],
  },
  testimonials: {
    heading: TESTIMONIALS_HEADING,
    lead: TESTIMONIALS_LEAD,
    items: TESTIMONIAL_QUOTES,
  },
};

const intelligentAutomation: ProductPageContent = {
  slug: "intelligent-automation",
  metaTitle:
    "Intelligent automation - Saaly AI SaaS & Startups Framer template",
  metaDescription: META_DESCRIPTION,
  eyebrow: "Intelligent automation",
  headline: "Automate workflows without complexity or manual effort",
  lead: "Design and run workflows that automate repetitive tasks, connect systems, and scale operations without manual effort.",
  hero: {
    src: asset("intelligent-automation", "IAYtm4VnXEZC5Bx8HKtRn1EEUcA"),
    alt: "Saaly workflows canvas showing a trigger branching into research and switch steps, beside a panel of completed runs and workflow totals.",
  },
  benefits: {
    heading: "Build and run automated workflows",
    lead: "Design, execute, and scale workflows that connect systems, eliminate manual work, and run in background.",
    items: [
      {
        title: "End-to-end automation",
        description:
          "Automate entire workflows from input to output across tools, systems, and data.",
        image: {
          src: asset("intelligent-automation", "DFhJBR6VI17EcxachsxryoIST0"),
          alt: "",
        },
      },
      {
        title: "No-code simplicity",
        description:
          "Build and manage workflows without writing code or relying on engineering.",
        image: {
          src: asset("intelligent-automation", "Xsv87yWX7f6ly86K50IT1dPwXA"),
          alt: "",
        },
      },
      {
        title: "Error reduction",
        description:
          "Replace manual steps with reliable execution to reduce errors and accurate.",
        image: {
          src: asset("intelligent-automation", "XXkvXdQuuBIZ7McHs6fEfBj3AI"),
          alt: "",
        },
      },
      {
        title: "Scalable operations",
        description:
          "Run and scale workflows as your business grows without increasing workload.",
        image: {
          src: asset("intelligent-automation", "eNdGFPabm8zktOmQMkCzP4vDd8"),
          alt: "",
        },
      },
    ],
  },
  capabilities: {
    heading: "Effortlessly build and run your workflows",
    lead: "Design workflows that connect tools, process data, and execute actions without manual intervention.",
    items: [
      {
        title: "Workflow builder",
        description:
          "Build multi-step workflows with a simple, visual editor, no coding required, and automate tasks seamlessly.",
        image: {
          src: asset("intelligent-automation", "eJJzKQkST8fQoNnPHjdHb6C6I"),
          alt: "",
        },
      },
      {
        title: "Trigger-based actions",
        description:
          "Set triggers for workflows based on events, time schedules, or custom inputs to automate your processes instantly.",
        image: {
          src: asset("intelligent-automation", "sHG2MesZPxhjeyhyCQxDMT0RZTk"),
          alt: "",
        },
      },
      {
        title: "Cross-tool integration logic",
        description:
          "Integrate apps effortlessly and automate data flow across your tools to keep your systems connected and productive.",
        image: {
          src: asset("intelligent-automation", "89577hPnCd3voOcoKmfSnBzDraM"),
          alt: "",
        },
      },
      {
        title: "Conditional logic & branching",
        description:
          "Design workflows with conditional logic, ensuring tasks execute when conditions are met, automating decisions.",
        image: {
          src: asset("intelligent-automation", "ztM5WVrKXFZThni8S6prb4KpMM"),
          alt: "",
        },
      },
    ],
  },
  steps: {
    heading: "Build workflows that run self",
    lead: "Create, connect, and automate workflows across tools so processes run automatically.",
    items: [
      {
        title: "Define your workflow",
        description:
          "Choose triggers, actions, and connected tools to map how your process runs.",
        image: {
          src: asset("intelligent-automation", "YDmJ1ShQ7uABhHbZzcZLqySaXEY"),
          alt: "",
        },
      },
      {
        title: "Configure logic",
        description:
          "Set conditions, rules, and branching to easily control how workflows behave in different scenarios.",
        image: {
          src: asset("intelligent-automation", "KAst7wPScIDsE9pYgsBq7Ma1uc4"),
          alt: "",
        },
      },
      {
        title: "Automate execution",
        description:
          "Run workflows automatically across systems no manual steps or constant monitoring required.",
        image: {
          src: asset("intelligent-automation", "b2K1rKCVtTmqzS9jzgUMt7mkTN0"),
          alt: "",
        },
      },
    ],
  },
  testimonials: {
    heading: TESTIMONIALS_HEADING,
    lead: TESTIMONIALS_LEAD,
    items: TESTIMONIAL_QUOTES,
  },
};

const realTimeInsights: ProductPageContent = {
  slug: "real-time-insights",
  metaTitle: "Real-time insights - Saaly AI SaaS & Startups Framer template",
  metaDescription: META_DESCRIPTION,
  eyebrow: "Real-time insights",
  headline: "Turn data into decisions, instantly with real-time insights",
  lead: "Get instant visibility into your data with live insights that help you make faster, smarter decisions.",
  hero: {
    src: asset("real-time-insights", "dG1vZLAGc5FG0VMGYZ1erq3EwSE"),
    alt: "Saaly reports dashboard with signals processed, customer insights and churn prediction cards above a performance chart and a live activity feed.",
  },
  benefits: {
    heading: "Turn live data into confident decisions",
    lead: "Unify your data, monitor performance in real time, and turn insights into actions that drive business forward.",
    items: [
      {
        title: "Live data visibility",
        description:
          "Access real-time insights across your systems without delays or manual refresh.",
        image: {
          src: asset("real-time-insights", "WVJwllJAwwLr2h80tuBLx4w4w"),
          alt: "",
        },
      },
      {
        title: "Actionable analytics",
        description:
          "Turn raw data into clear signals you can act on not just reports you review.",
        image: {
          src: asset("real-time-insights", "6KJFioNzT25Z0cliLm57gwHu0"),
          alt: "",
        },
      },
      {
        title: "Unified data sources",
        description:
          "Bring data from multiple tools into one consistent, clear, reliable view.",
        image: {
          src: asset("real-time-insights", "BrdfOtJGbxg5mGkyYyuLrnUbIGM"),
          alt: "",
        },
      },
      {
        title: "Faster decision-making",
        description:
          "Reduce lag between insight and action with always up-to-date information.",
        image: {
          src: asset("real-time-insights", "fc5BwmtvWeXTO63e5WBgGVuliE"),
          alt: "",
        },
      },
    ],
  },
  capabilities: {
    heading: "Analyze and act on real-time live data",
    lead: "Monitor performance, track metrics, and generate insights instantly from your data streams.",
    items: [
      {
        title: "Live data dashboards",
        description:
          "Visualize real-time metrics and KPIs in a single, easy-to-use dashboard, helping you make informed decisions instantly.",
        image: {
          src: asset("real-time-insights", "2EqCvQtEJBWweGI6wXEgD9ImFY"),
          alt: "",
        },
      },
      {
        title: "Custom report builder",
        description:
          "Generate custom reports based on metrics, and choose preferred data formats for easy sharing and analysis.",
        image: {
          src: asset("real-time-insights", "TXTAja7NsW3clSQXJSrfQWurUI"),
          alt: "",
        },
      },
      {
        title: "Data aggregation engine",
        description:
          "Aggregate data from multiple sources into a unified view, eliminating silos and providing insights for decision-making.",
        image: {
          src: asset("real-time-insights", "OtTG0YL1BHoj2Ya8w0E8oAFaAM"),
          alt: "",
        },
      },
      {
        title: "Alert & notification system",
        description:
          "Receive instant alerts when key metrics change, enabling proactive responses and real-time adjustments.",
        image: {
          src: asset("real-time-insights", "YeUnd2ZupJQXkxQT1x552wBVPm4"),
          alt: "",
        },
      },
    ],
  },
  steps: {
    heading: "Turn live data into smarter decisions",
    lead: "Connect your data, visualize performance, and take action powered by real-time insights.",
    items: [
      {
        title: "Connect your data",
        description:
          "Integrate multiple data sources and sync information in real time across systems.",
        image: {
          src: asset("real-time-insights", "pSO7uxMpHdOZD2nMyVLklV1hiCs"),
          alt: "",
        },
      },
      {
        title: "Analyze and visualize insights",
        description:
          "Track metrics, identify trends, and reveal valuable insights, not just raw data.",
        image: {
          src: asset("real-time-insights", "shSyA5Wa2rG51c0KGBWtgZrOsA"),
          alt: "",
        },
      },
      {
        title: "Take action instantly",
        description:
          "Act on insights with alerts, decisions, and automated responses in real time.",
        image: {
          src: asset("real-time-insights", "ksBbUCmnMHo0dHx9V6EuY1P4ig4"),
          alt: "",
        },
      },
    ],
  },
  testimonials: {
    heading: TESTIMONIALS_HEADING,
    lead: TESTIMONIALS_LEAD,
    items: TESTIMONIAL_QUOTES,
  },
};

const teamCollaboration: ProductPageContent = {
  slug: "team-collaboration",
  metaTitle: "Team collaboration - Saaly AI SaaS & Startups Framer template",
  metaDescription: META_DESCRIPTION,
  eyebrow: "Team collaboration",
  headline: "Work together in real time, without friction and delays",
  lead: "Keep your team aligned with shared workflows, real-time updates, and a single source of truth across tools.",
  hero: {
    src: asset("team-collaboration", "oDr86yCXx94BIc1xEQfmzNuMUbs"),
    alt: "Saaly conversations screen with a message list, an open team thread and a details panel listing members, shared files and links.",
  },
  benefits: {
    heading: "Keep your entire team aligned in one system",
    lead: "Unify communication, workflows, and ownership in one workspace so your team moves faster with clarity.",
    items: [
      {
        title: "Centralized communication",
        description:
          "Keep conversations, tasks, and updates connected in one shared workspace.",
        image: {
          src: asset("team-collaboration", "kSExMY6nvL8dXSBMS0eNQU7VFZ8"),
          alt: "",
        },
      },
      {
        title: "Real-time collaboration",
        description:
          "Work together across workflows with live updates and shared context.",
        image: {
          src: asset("team-collaboration", "EraXKK1t4FGeM1sbAMEU19Xjm0M"),
          alt: "",
        },
      },
      {
        title: "Clear task ownership",
        description:
          "Assign responsibility and track progress with full visibility across your team.",
        image: {
          src: asset("team-collaboration", "fhhLY0Fb0PpHQj0yLXJmyvEo7dw"),
          alt: "",
        },
      },
      {
        title: "Improved team alignment",
        description:
          "Keep everyone focused on shared goals with connected workflows and data.",
        image: {
          src: asset("team-collaboration", "9PBZL9PBo6pep9QDTUgfxh6mfo"),
          alt: "",
        },
      },
    ],
  },
  capabilities: {
    heading: "Work together without any friction",
    lead: "Enable seamless communication, task management, and collaboration across teams and projects.",
    items: [
      {
        title: "Shared workspaces",
        description:
          "Centralize projects, tasks, and communication in one place, enabling real-time collaboration across teams.",
        image: {
          src: asset("team-collaboration", "eI6rHQYbiGDnHJ61Sk7bOeH2vs"),
          alt: "",
        },
      },
      {
        title: "Real-time editing & updates",
        description:
          "Collaborate seamlessly in real time, allowing simultaneous updates and ensuring team alignment at every step.",
        image: {
          src: asset("team-collaboration", "CA36AJnKVEz0thYq932jckbzh8"),
          alt: "",
        },
      },
      {
        title: "Task & workflow management",
        description:
          "Assign, track, and manage tasks and workflows across teams, ensuring optimal efficiency and accountability.",
        image: {
          src: asset("team-collaboration", "ZNSNmFvSA2fiDDhufYWTp7uoajc"),
          alt: "",
        },
      },
      {
        title: "Commenting & feedback system",
        description:
          "Provide real-time feedback within workflows, ensuring continuous collaboration and task completion.",
        image: {
          src: asset("team-collaboration", "6YpwGBIrHKPuaOdF6cXREx3tOY"),
          alt: "",
        },
      },
    ],
  },
  steps: {
    heading: "Work together in real time easily",
    lead: "Create, collaborate, and track work in one shared workspace so your team stays aligned.",
    items: [
      {
        title: "Create & assign work",
        description:
          "Set up tasks, projects, and responsibilities with clear ownership across your team.",
        image: {
          src: asset("team-collaboration", "5oREHT58clnHRGkjmEBXL8YIe8"),
          alt: "",
        },
      },
      {
        title: "Collaborate in real-time",
        description:
          "Collaborate seamlessly with shared updates, comments, and live changes across workflows.",
        image: {
          src: asset("team-collaboration", "ebeImgCiV9XG4u81ap62bak8Xw"),
          alt: "",
        },
      },
      {
        title: "Track progress",
        description:
          "Monitor progress, updates, and outcomes in one place without losing context.",
        image: {
          src: asset("team-collaboration", "fNP6Sy8fYVJZuTwt4EJqbat3b4Q"),
          alt: "",
        },
      },
    ],
  },
  testimonials: {
    heading: TESTIMONIALS_HEADING,
    lead: TESTIMONIALS_LEAD,
    items: TESTIMONIAL_QUOTES,
  },
};

/* Keyed by slug so TypeScript fails the build if a page is ever added to
   `PRODUCT_SLUGS` without content to go with it. */
const PRODUCT_PAGES: Readonly<Record<ProductSlug, ProductPageContent>> = {
  "ai-assistant": aiAssistant,
  "intelligent-automation": intelligentAutomation,
  "real-time-insights": realTimeInsights,
  "team-collaboration": teamCollaboration,
};

/**
 * Resolves an arbitrary route segment to a page, or `null` so the route can
 * call `notFound()`. Searching the values rather than indexing the record keeps
 * this free of the type assertion an `unknown string -> ProductSlug` index
 * would otherwise need.
 */
export function getProductPage(slug: string): ProductPageContent | null {
  return Object.values(PRODUCT_PAGES).find((page) => page.slug === slug) ?? null;
}
