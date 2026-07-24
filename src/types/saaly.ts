/** Content shapes used across the Saaly landing page sections. */

export interface NavLink {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

/** Hero tab: a label plus the dashboard screenshot it reveals. */
export interface HeroTab {
  label: string;
  image: string;
  alt: string;
}

/** A "problem" or "transformation" card in the fragmentation section. */
export interface ProblemCard {
  title: string;
  description: string;
}

/** A product feature row: copy, bullet list and a screenshot. */
export interface Feature {
  eyebrow: string;
  title: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  image: string;
  alt: string;
}

/** A team-type card in the "One platform" section. */
export interface TeamUseCase {
  title: string;
  description: string;
}

/** A headline metric, e.g. "10X — Faster execution". */
export interface Stat {
  value: string;
  label: string;
}

/** A capability card; `wide` cards span the full grid row. */
export interface Capability {
  title: string;
  description: string;
  image: string;
  alt: string;
  wide?: boolean;
}

/** A benefit in the "Designed to help your business" grid. */
export interface Benefit {
  title: string;
  description: string;
}

/** One step in the sticky "Get started in minutes" scroll section. */
export interface Step {
  index: number;
  title: string;
  image: string;
  alt: string;
}

/** A third-party tool in the integrations grid. */
export interface Integration {
  name: string;
  description: string;
  logo: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export type BillingPeriod = "monthly" | "yearly";

export interface PricingPlan {
  name: string;
  priceMonthly: string;
  priceYearly: string;
  /** Plans with a custom price hide the "/month" suffix. */
  isCustomPrice?: boolean;
  description: string;
  ctaLabel: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}
