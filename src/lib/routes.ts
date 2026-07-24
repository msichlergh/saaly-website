/**
 * Every route on saaly.framer.ai, taken from its sitemap.xml.
 * Import these instead of hardcoding path strings.
 */

export const routes = {
  home: "/",
  pricing: "/pricing",
  about: "/about",
  bookDemo: "/book-demo",
  changelog: "/changelog",
  waitlist: "/waitlist",
  career: "/career",
  blog: "/blog",
  product: {
    aiAssistant: "/product/ai-assistant",
    intelligentAutomation: "/product/intelligent-automation",
    realTimeInsights: "/product/real-time-insights",
    teamCollaboration: "/product/team-collaboration",
  },
  legal: {
    privacy: "/legal/privacy-policy",
    terms: "/legal/terms-of-service",
    cookies: "/legal/cookies-policy",
  },
} as const;

/** The two primary calls to action, used across every page. */
export const cta = {
  /** "Start for free" points at the waitlist on the live site. */
  startForFree: routes.waitlist,
  bookDemo: routes.bookDemo,
} as const;

export interface MenuItem {
  label: string;
  href: string;
  description: string;
}

/**
 * The "Product" dropdown — the four product pages, matching the four features
 * on the homepage.
 */
export const productMenu: readonly MenuItem[] = [
  {
    label: "AI assistant",
    href: routes.product.aiAssistant,
    description: "Work faster with an AI that understands your business",
  },
  {
    label: "Intelligent automation",
    href: routes.product.intelligentAutomation,
    description: "Automate workflows without complexity or manual effort",
  },
  {
    label: "Real-time insights",
    href: routes.product.realTimeInsights,
    description: "Turn data into decisions, instantly",
  },
  {
    label: "Team collaboration",
    href: routes.product.teamCollaboration,
    description: "Work together in real time, without friction",
  },
];

/**
 * The "Resources" dropdown. Blog, changelog and career each appear exactly
 * twice in the homepage markup — once in the footer, once here — which is how
 * the dropdown's contents were identified.
 */
export const resourcesMenu: readonly MenuItem[] = [
  {
    label: "Blog",
    href: routes.blog,
    description: "Insights on AI, automation and building SaaS",
  },
  {
    label: "Changelog",
    href: routes.changelog,
    description: "Every update and improvement we ship",
  },
  {
    label: "Career",
    href: routes.career,
    description: "Join the team building Saaly",
  },
];
