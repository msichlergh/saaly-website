import Image from "next/image";

import type { ProductCard, ProductSection as Section } from "@/content/product";
import { cn } from "@/lib/utils";

import {
  PRODUCT_CARD_BODY_CLASS,
  PRODUCT_CARD_TITLE_CLASS,
  PRODUCT_IMAGE_CLASS,
  ProductSection,
} from "./ProductSection";

/**
 * Section 5 — three "how it works" steps.
 *
 * Unlike the homepage `GetStartedSteps`, which is a scroll-driven sticky
 * two-column, the product-page version is a plain three-up grid: each step is a
 * UI fragment centred on a `bg-surface` panel, with the numbered title and one
 * line of copy below it. The three assets are 2216x2280 (near-square) with the
 * fragment floating in whitespace, so `object-contain` on a padded panel
 * reproduces the framing the live site uses.
 *
 * Three flush columns at >=768; a single stacked column below that.
 */

const IMAGE_WIDTH = 2216;
const IMAGE_HEIGHT = 2280;

const IMAGE_SIZES =
  "(min-width: 1280px) 411px, (min-width: 768px) 33vw, 100vw";

const CELL_CLASS = "flex flex-col gap-6";

/* The fragment sits on the same neutral panel as the hero and mid-page CTA,
   here square-cropped so all three cards keep an equal height. */
const PANEL_CLASS = cn(
  "flex aspect-square w-full items-center justify-center overflow-hidden bg-surface",
  "p-6 md:p-8",
);

/* A filled dot marks each step, echoing the homepage step list's marker. */
const MARKER_CLASS = "size-4 shrink-0 rounded-full bg-ink";

function StepCard({ title, description, image }: ProductCard) {
  return (
    <article className={CELL_CLASS}>
      <div className={PANEL_CLASS}>
        <Image
          src={image.src}
          alt={image.alt}
          width={IMAGE_WIDTH}
          height={IMAGE_HEIGHT}
          sizes={IMAGE_SIZES}
          className={cn(PRODUCT_IMAGE_CLASS, "max-h-full")}
        />
      </div>

      <div className="flex flex-col gap-[7px]">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className={MARKER_CLASS} />
          <h3 className={PRODUCT_CARD_TITLE_CLASS}>{title}</h3>
        </div>
        <p className={cn(PRODUCT_CARD_BODY_CLASS, "max-w-[360px]")}>
          {description}
        </p>
      </div>
    </article>
  );
}

interface ProductStepsProps {
  readonly section: Section<ProductCard>;
}

export function ProductSteps({ section }: ProductStepsProps) {
  return (
    <ProductSection heading={section.heading} lead={section.lead}>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        {section.items.map((item) => (
          <StepCard key={item.title} {...item} />
        ))}
      </div>
    </ProductSection>
  );
}
