import Image from "next/image";
import Link from "next/link";

import { productHeroCta, type ProductPageContent } from "@/content/product";
import { cta } from "@/lib/routes";
import { cn } from "@/lib/utils";

import {
  PRODUCT_COLUMN_PADDING_CLASS,
  PRODUCT_GUTTER_CLASS,
  PRODUCT_LEAD_CLASS,
} from "./ProductSection";

/**
 * The product hero: eyebrow, h1, lead, two CTAs, then the app screenshot on the
 * same `bg-surface` media panel the homepage hero uses. The asset is a 4x export
 * of a 1440x1000 frame, so it lands at 1153x801 inside the 1233px column once
 * the panel's 40px padding is taken off — the homepage's 1153x802 panel to
 * within a pixel.
 */

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

/* 36px tall, radius 6px, padding 8px 16px, Inter 14/500 — the site's one
   button box. Full width below 768px, where the pair stacks. */
const CTA_BASE = cn(
  "inline-flex h-9 w-full items-center justify-center rounded-[6px] px-4",
  "text-[14px] leading-[19.6px] font-medium whitespace-nowrap",
  "transition-colors duration-150 outline-none md:w-[134px]",
  FOCUS_RING,
);

/* The site's badge shape: a 30px-radius pill on a hairline border. Unlike the
   homepage badge this one is a label, not a link, so it carries no chevron. */
const EYEBROW_CLASS = cn(
  "mb-2 rounded-[30px] border border-line bg-white py-1 pr-3.5 pl-4",
  "text-[12px] leading-[18px] font-medium text-ink",
);

const HEADLINE_CLASS = cn(
  "max-w-[640px] font-heading font-medium text-ink",
  "text-[32px] leading-[38.4px] tracking-[-0.64px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
  "lg:text-[48px] lg:leading-[57.6px] lg:tracking-[-1.92px]",
);

/* Square panel, matching the mid-page CTA's: the radius lives on the image. */
const PANEL_CLASS = cn(
  "w-full bg-surface",
  "p-4 md:p-6 lg:p-8 xl:p-10",
);

/** Intrinsic size of the hero export; the aspect is exactly 36:25. */
const HERO_IMAGE_WIDTH = 5760;
const HERO_IMAGE_HEIGHT = 4000;

interface ProductHeroProps {
  readonly page: ProductPageContent;
}

export function ProductHero({ page }: ProductHeroProps) {
  return (
    <section className="bg-white">
      <div className={PRODUCT_GUTTER_CLASS}>
        <div className="mx-auto flex w-full max-w-[1233px] flex-col gap-[60px] pt-20">
          <header
            className={cn(
              "flex flex-col items-center gap-4 text-center",
              PRODUCT_COLUMN_PADDING_CLASS,
            )}
          >
            <p className={EYEBROW_CLASS}>{page.eyebrow}</p>

            <h1 className={HEADLINE_CLASS}>{page.headline}</h1>

            <p className={cn(PRODUCT_LEAD_CLASS, "mb-6 max-w-[560px]")}>
              {page.lead}
            </p>

            <div className="flex w-full max-w-[320px] flex-col gap-3 md:w-auto md:max-w-none md:flex-row">
              <Link
                href={cta.startForFree}
                className={cn(
                  CTA_BASE,
                  "bg-near-black text-white hover:bg-near-black/90",
                )}
              >
                {productHeroCta.primary}
              </Link>
              <Link
                href={cta.bookDemo}
                className={cn(
                  CTA_BASE,
                  "border border-line bg-white text-ink hover:bg-surface-2",
                )}
              >
                {productHeroCta.secondary}
              </Link>
            </div>
          </header>

          <div className={PANEL_CLASS}>
            <Image
              src={page.hero.src}
              alt={page.hero.alt}
              width={HERO_IMAGE_WIDTH}
              height={HERO_IMAGE_HEIGHT}
              priority
              sizes="(min-width: 1440px) 1153px, 100vw"
              className="h-auto w-full rounded-[12px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
