import type { ComponentType } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SaalyMark } from "@/components/Logo";
import { routes } from "@/lib/routes";
import {
  SocialInstagramIcon,
  SocialLinkedInIcon,
  SocialThreadsIcon,
  SocialXIcon,
  type IconProps,
} from "@/components/icons";
import { cn } from "@/lib/utils";
import type { FooterColumn, NavLink } from "@/types/saaly";

/** A footer link, optionally carrying a pill (the blue "Hiring" tag). */
interface FooterLink extends NavLink {
  badge?: string;
}

interface FooterNavColumn extends Omit<FooterColumn, "links"> {
  links: readonly FooterLink[];
}

interface SocialLink {
  /** Doubles as the link's accessible name. */
  label: string;
  href: string;
  Icon: ComponentType<IconProps>;
}

const FOOTER_COLUMNS: readonly FooterNavColumn[] = [
  {
    title: "Company",
    links: [
      { label: "About", href: routes.about },
      { label: "Pricing", href: routes.pricing },
      { label: "Blog", href: routes.blog },
      { label: "Career", href: routes.career, badge: "Hiring" },
      { label: "Changelog", href: routes.changelog },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: routes.legal.privacy },
      { label: "Terms of Service", href: routes.legal.terms },
      { label: "Cookies policy", href: routes.legal.cookies },
    ],
  },
];

/* Off-site profiles, in the live footer's order. The template ships bare
   platform homepages rather than real Saaly profiles, so these are the actual
   targets, not placeholders of ours. The fourth platform is Threads, not
   YouTube — confirmed by pairing each URL with its icon in the served HTML. */
const SOCIAL_LINKS: readonly SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/", Icon: SocialLinkedInIcon },
  { label: "X", href: "https://x.com/", Icon: SocialXIcon },
  { label: "Instagram", href: "https://www.instagram.com/", Icon: SocialInstagramIcon },
  { label: "Threads", href: "https://www.threads.com/", Icon: SocialThreadsIcon },
];

/* The live newsletter posts to a Framer form endpoint we deliberately do not
   reproduce. A no-op Server Action keeps the markup a real <form> — submitting
   never navigates and never sends anything — while letting this whole file stay
   a Server Component with zero client-side JavaScript. */
async function subscribeToNewsletter() {
  "use server";
}

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/* 80px block padding + a 196px link row + an 80px gap + the 32px legal row make
   the live footer's 468px. Below 768 the padding drops to 40px and every gap
   collapses to 40px. */
const CONTAINER_CLASS = cn(
  "mx-auto flex w-full max-w-[1233px] flex-col gap-10 py-10",
  "px-0 md:gap-20 md:px-6 md:py-20 xl:px-10",
);

/* Brand block beside the link columns at >=1024; stacked above them below that. */
const TOP_ROW_CLASS = "flex flex-col gap-10 lg:flex-row lg:justify-between";

const BRAND_CLASS = "flex flex-col gap-6 lg:max-w-[420px] lg:flex-1";

const WORDMARK_LINK_CLASS = cn(
  "flex w-fit items-center gap-1.5 rounded-[6px] text-ink",
  FOCUS_RING,
);

const WORDMARK_CLASS =
  "font-heading text-[20px] leading-[24px] font-medium text-ink";

const TAGLINE_CLASS =
  "max-w-[300px] text-[14px] leading-[22.4px] text-muted-ink";

const NEWSLETTER_LABEL_CLASS =
  "text-[16px] leading-[25.6px] font-medium text-ink";

const FORM_CLASS = "relative w-full max-w-[320px]";

const INPUT_CLASS = cn(
  "h-10 w-full rounded-[6px] border border-line bg-white pl-3 pr-11",
  "text-[14px] leading-[19.6px] text-ink placeholder:text-grey-400",
  FOCUS_RING,
);

/* 32px control inset 4px inside the 40px field. */
const SUBMIT_CLASS = cn(
  "absolute right-1 top-1 inline-flex size-8 items-center justify-center",
  "cursor-pointer rounded-[4px] bg-near-black text-white",
  "transition-colors duration-150 hover:bg-near-black/90",
  FOCUS_RING,
);

/* Two columns side by side from 768 up, stacked below it. */
const COLUMNS_CLASS = "flex flex-col gap-10 md:flex-row lg:shrink-0";

const COLUMN_CLASS = "flex flex-col gap-4 md:w-[180px]";

const COLUMN_TITLE_CLASS =
  "font-heading text-[18px] leading-[21.6px] font-medium text-ink";

/* 19.6px line + 12px of block padding gives the live 31.5px row pitch and keeps
   the hit target above the WCAG 2.2 minimum. */
const COLUMN_LINK_CLASS = cn(
  "inline-flex w-fit items-center gap-2 rounded-[4px] py-[6px]",
  "text-[14px] leading-[19.6px] font-medium text-muted-ink",
  "transition-colors duration-150 hover:text-ink",
  FOCUS_RING,
);

const BADGE_CLASS = cn(
  "rounded-[4px] bg-brand px-1.5 py-0.5",
  "text-[12px] leading-[16px] font-medium text-white",
);

const BOTTOM_ROW_CLASS = cn(
  "flex flex-col gap-4",
  "md:min-h-8 md:flex-row md:items-center md:justify-between md:gap-6",
);

const COPYRIGHT_CLASS = "text-[14px] leading-[19.6px] text-muted-ink";

const SOCIAL_LIST_CLASS = "flex items-center gap-3";

const SOCIAL_LINK_CLASS = cn(
  "inline-flex items-center justify-center rounded-[4px] p-1 text-muted-ink",
  "transition-colors duration-150 hover:text-ink",
  FOCUS_RING,
);

const SOCIAL_ICON_CLASS = "size-[18px]";

export function SiteFooter() {
  return (
    <footer className="bg-white">
      <div className="px-6 md:px-12 xl:px-24">
        <div className={CONTAINER_CLASS}>
          <div className={TOP_ROW_CLASS}>
            <div className={BRAND_CLASS}>
              <div className="flex flex-col gap-3">
                <Link href={routes.home} className={WORDMARK_LINK_CLASS}>
                  <SaalyMark className="size-5" />
                  <span className={WORDMARK_CLASS}>Saaly</span>
                </Link>
                <p className={TAGLINE_CLASS}>
                  Build, automate, and scale your business with AI everything in
                  one platform.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <p className={NEWSLETTER_LABEL_CLASS}>
                  Stay updated with our newsletter
                </p>
                <form action={subscribeToNewsletter} className={FORM_CLASS}>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    aria-label="Email address"
                    placeholder="Enter your email"
                    className={INPUT_CLASS}
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to the newsletter"
                    className={SUBMIT_CLASS}
                  >
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                </form>
              </div>
            </div>

            <div className={COLUMNS_CLASS}>
              {FOOTER_COLUMNS.map((column) => (
                <div key={column.title} className={COLUMN_CLASS}>
                  <h3 className={COLUMN_TITLE_CLASS}>{column.title}</h3>
                  <ul className="flex flex-col">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <Link href={link.href} className={COLUMN_LINK_CLASS}>
                          {link.label}
                          {link.badge ? (
                            <span className={BADGE_CLASS}>{link.badge}</span>
                          ) : null}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className={BOTTOM_ROW_CLASS}>
            <p className={COPYRIGHT_CLASS}>
              @ Saaly Inc. 2026 all rights reserved
            </p>
            <ul className={SOCIAL_LIST_CLASS}>
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={SOCIAL_LINK_CLASS}
                  >
                    <Icon className={SOCIAL_ICON_CLASS} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
