/**
 * The three legal documents, transcribed verbatim from
 * `docs/research/pages/legal__*.md`.
 *
 * Each outline lists its headings and body copy twice, because Framer ships a
 * desktop and a mobile copy of the same prose in the DOM, so only the first
 * pass is reproduced here. Block order is the document's structure and must
 * not be rearranged.
 */

import { routes } from "@/lib/routes";

/** Every path under `/legal` declared in `src/lib/routes.ts`. */
type LegalRoute = (typeof routes.legal)[keyof typeof routes.legal];

/** Distributes over the union so each route yields its own `[slug]` segment. */
type SlugOfRoute<Route> = Route extends `/legal/${infer Slug}` ? Slug : never;

/**
 * The `[slug]` values the legal route accepts. Derived from `routes.legal`, so
 * renaming a path in `src/lib/routes.ts` breaks this file at compile time
 * instead of silently 404-ing.
 */
export type LegalSlug = SlugOfRoute<LegalRoute>;

/** One block of prose. Rendered in array order, top to bottom. */
export type LegalBlock =
  | { readonly kind: "heading"; readonly level: 2 | 3; readonly text: string }
  | { readonly kind: "paragraph"; readonly text: string }
  | { readonly kind: "list"; readonly items: readonly string[] }
  /** A closing paragraph whose trailing email address is a `mailto:` link. */
  | { readonly kind: "email"; readonly text: string; readonly address: string };

export interface LegalDocument {
  /** The `<h1>`. */
  readonly title: string;
  /** `<title>`, taken from the outline's `Title:` line. */
  readonly metaTitle: string;
  /** `<meta name="description">`, taken from the outline's `Meta:` line. */
  readonly metaDescription: string;
  /** Split in the source markup, so kept as two strings. */
  readonly lastUpdatedLabel: string;
  readonly lastUpdated: string;
  /** Machine-readable form of `lastUpdated` for the `<time datetime>`. */
  readonly lastUpdatedIso: string;
  /** The lead paragraph, printed between the date and the first heading. */
  readonly intro: string;
  readonly blocks: readonly LegalBlock[];
}

/** Identical across all three pages on the live site. */
const SHARED_META_DESCRIPTION =
  "Saaly is a modern AI SaaS & Startup website Framer template for AI products, automation platforms, B2B SaaS products and high-growth startups to turn visitors into users. Launch a complete SaaS system with 20+ pages in hours, not weeks.";

const SUPPORT_EMAIL = "support@saaly.com";

const LAST_UPDATED_LABEL = "Last updated:";

export const legalDocuments: Readonly<Record<LegalSlug, LegalDocument>> = {
  "privacy-policy": {
    title: "Privacy policy",
    metaTitle: "Privacy policy - Saaly AI SaaS & Startups Framer template",
    metaDescription: SHARED_META_DESCRIPTION,
    lastUpdatedLabel: LAST_UPDATED_LABEL,
    lastUpdated: "May 9, 2026",
    lastUpdatedIso: "2026-05-09",
    intro:
      "Your privacy matters to us. This page explains how we collect, use, and protect your information when you use our platform.",
    blocks: [
      { kind: "heading", level: 2, text: "1. Information we collect" },
      {
        kind: "paragraph",
        text: "We collect information you provide directly, such as your name, email address, and account details. We may also collect usage data, device information, and interactions with our platform to improve performance and user experience.",
      },
      { kind: "heading", level: 2, text: "2. How we use your information" },
      { kind: "paragraph", text: "We use your information to:" },
      {
        kind: "list",
        items: [
          "Provide and improve our services",
          "Personalize your experience",
          "Communicate updates and important information",
          "Ensure platform security and reliability, and performance.",
        ],
      },
      { kind: "heading", level: 2, text: "3. Data sharing" },
      {
        kind: "paragraph",
        text: "We do not sell your personal data. We may share information with trusted service providers who help us operate our platform, such as hosting, analytics, and support tools.",
      },
      { kind: "heading", level: 2, text: "4. Data security" },
      {
        kind: "paragraph",
        text: "We take security seriously and implement industry-standard measures to protect your data. However, no system is completely secure, and we continuously improve our safeguards to ensure your ongoing protection.",
      },
      { kind: "heading", level: 2, text: "5. Your rights" },
      {
        kind: "paragraph",
        text: "You have the right to access, update, or delete your personal data. You can also request information about how your data is used.",
      },
      { kind: "heading", level: 2, text: "6. Cookies & tracking" },
      {
        kind: "paragraph",
        text: "We use cookies and similar technologies to enhance user experience, analyze usage, and improve our platform.",
      },
      { kind: "heading", level: 2, text: "7. Updates to this policy" },
      {
        kind: "paragraph",
        text: "We may update this Privacy Policy from time to time. We encourage you to review this page periodically for any changes.",
      },
      { kind: "heading", level: 2, text: "8. Contact us" },
      {
        kind: "email",
        text: "If you have any questions about this policy, you can contact us at:",
        address: SUPPORT_EMAIL,
      },
    ],
  },

  "terms-of-service": {
    title: "Terms of Service",
    metaTitle: "Terms of Service - Saaly AI SaaS & Startups Framer template",
    metaDescription: SHARED_META_DESCRIPTION,
    lastUpdatedLabel: LAST_UPDATED_LABEL,
    lastUpdated: "May 16, 2026",
    lastUpdatedIso: "2026-05-16",
    intro:
      "These terms outline the rules and guidelines for using our platform. By using our services, you agree to these terms.",
    blocks: [
      { kind: "heading", level: 2, text: "1. Use of service" },
      {
        kind: "paragraph",
        text: "You agree to use our platform only for lawful purposes and in a way that does not disrupt or interfere with the service or other users.",
      },
      { kind: "heading", level: 2, text: "2. Accounts" },
      {
        kind: "paragraph",
        text: "You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.",
      },
      { kind: "heading", level: 2, text: "3. Acceptable use" },
      {
        kind: "paragraph",
        text: "You agree not to misuse the platform, including attempting to access restricted areas, reverse-engineer the system, or use the service for harmful, unlawful, or illegal activities.",
      },
      { kind: "heading", level: 2, text: "4. Payments & subscriptions" },
      {
        kind: "paragraph",
        text: "Some features may require a paid subscription. Pricing, billing cycles, and renewal terms will be clearly communicated and outlined at the time of purchase.",
      },
      { kind: "heading", level: 2, text: "5. Intellectual property" },
      {
        kind: "paragraph",
        text: "All content, features, and functionality of the platform are owned by us and are protected by applicable intellectual property laws.",
      },
      { kind: "heading", level: 2, text: "6. Service availability" },
      {
        kind: "paragraph",
        text: "We aim to provide a reliable service, but we do not guarantee uninterrupted access. Features may be updated, modified, or discontinued at any time.",
      },
      { kind: "heading", level: 2, text: "7. Limitation of liability" },
      {
        kind: "paragraph",
        text: "We are not liable for any indirect, incidental, or consequential damages resulting from the use or inability to use our services.",
      },
      { kind: "heading", level: 2, text: "8. Termination" },
      {
        kind: "paragraph",
        text: "We reserve the right to suspend or terminate accounts that violate these terms or misuse the platform.",
      },
      { kind: "heading", level: 2, text: "9. Changes to terms" },
      {
        kind: "paragraph",
        text: "We may update these Terms from time to time. Continued use of the platform indicates acceptance of the updated terms.",
      },
      { kind: "heading", level: 2, text: "10. Contact us" },
      {
        kind: "email",
        text: "If you have any questions about these Terms, contact us at:",
        address: SUPPORT_EMAIL,
      },
    ],
  },

  "cookies-policy": {
    title: "Cookies policy",
    metaTitle: "Cookies policy - Saaly AI SaaS & Startups Framer template",
    metaDescription: SHARED_META_DESCRIPTION,
    lastUpdatedLabel: LAST_UPDATED_LABEL,
    lastUpdated: "May 9, 2026",
    lastUpdatedIso: "2026-05-09",
    intro:
      "This Cookies Policy explains how we use cookies to improve your experience, analyze usage, and support our platform.",
    blocks: [
      { kind: "heading", level: 2, text: "1. What are cookies?" },
      {
        kind: "paragraph",
        text: "Cookies are small text files stored on your device when you visit a website. They help us recognize your browser and remember certain information.",
      },
      { kind: "heading", level: 2, text: "2. How we use cookies" },
      { kind: "paragraph", text: "We use cookies to:" },
      {
        kind: "list",
        items: [
          "Keep you signed in",
          "Improve performance and usability",
          "Understand how users interact with the platform",
          "Personalize your experience",
        ],
      },
      { kind: "heading", level: 2, text: "3. Types of cookies we use" },
      { kind: "heading", level: 3, text: "Essential cookies" },
      {
        kind: "paragraph",
        text: "Required for the platform to function properly, such as security.",
      },
      { kind: "heading", level: 3, text: "Analytics cookies" },
      {
        kind: "paragraph",
        text: "Help us understand how users engage with the platform, enabling us to enhance our product performance.",
      },
      /* The outline lists four cookie-type paragraphs against three H3s, so this
         one has no heading of its own on the live page. Both sequences are kept
         in their published order rather than inventing a fourth heading. */
      {
        kind: "paragraph",
        text: "Remember your preferences and settings for a better experience.",
      },
      { kind: "heading", level: 3, text: "Marketing cookies" },
      {
        kind: "paragraph",
        text: "Used to deliver relevant content and measure campaign effectiveness.",
      },
      { kind: "heading", level: 2, text: "4. Managing cookies" },
      {
        kind: "paragraph",
        text: "You can control cookies through your browser settings. Please note that disabling certain cookies may affect how the platform functions.",
      },
      { kind: "heading", level: 2, text: "5. Third-party cookies" },
      {
        kind: "paragraph",
        text: "We may use trusted third-party services (such as analytics providers) that set cookies to help us improve our services.",
      },
      { kind: "heading", level: 2, text: "6. Updates to this policy" },
      {
        kind: "paragraph",
        text: "We may update this Cookies Policy from time to time. Changes will be reflected on this Cookies policy page.",
      },
      { kind: "heading", level: 2, text: "7. Contact us" },
      {
        kind: "email",
        text: "If you have any questions about our use of cookies, contact us at:",
        address: SUPPORT_EMAIL,
      },
    ],
  },
};

/** Narrows an arbitrary route segment to a document we actually publish. */
export function isLegalSlug(value: string): value is LegalSlug {
  return value in legalDocuments;
}

/** The three slugs, for `generateStaticParams`. */
export const legalSlugs: readonly LegalSlug[] =
  Object.keys(legalDocuments).filter(isLegalSlug);
