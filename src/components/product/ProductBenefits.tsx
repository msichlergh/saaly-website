import Image from "next/image";

import type { ProductCard, ProductSection as Section } from "@/content/product";
import { cn } from "@/lib/utils";

import {
  PRODUCT_CARD_BODY_CLASS,
  PRODUCT_CARD_TITLE_CLASS,
  PRODUCT_COLUMN_PADDING_CLASS,
  PRODUCT_IMAGE_CLASS,
  ProductSection,
} from "./ProductSection";

/**
 * Section 2 — four benefits, each an isometric line drawing over a title and
 * one line of copy.
 *
 * Four flush columns at >=1280 (1233 / 4 = 308.25 each), two at >=768, one
 * below that. Like every other grid on the site the columns carry no gutter:
 * the horizontal rhythm comes from each cell's own 40px inset.
 */

/** Intrinsic size of the benefit illustrations. */
const IMAGE_WIDTH = 604;
const IMAGE_HEIGHT = 672;

const IMAGE_SIZES =
  "(min-width: 1280px) 228px, (min-width: 768px) 50vw, 100vw";

const GRID_CLASS = cn(
  "grid grid-cols-1 gap-10",
  "md:grid-cols-2 md:gap-0",
  "xl:grid-cols-4",
);

const CELL_CLASS = cn("flex flex-col gap-4", PRODUCT_COLUMN_PADDING_CLASS);

function BenefitCard({ title, description, image }: ProductCard) {
  return (
    <article className={CELL_CLASS}>
      <Image
        src={image.src}
        alt={image.alt}
        width={IMAGE_WIDTH}
        height={IMAGE_HEIGHT}
        sizes={IMAGE_SIZES}
        className={PRODUCT_IMAGE_CLASS}
      />

      <div className="flex flex-col gap-[7px]">
        <h3 className={PRODUCT_CARD_TITLE_CLASS}>{title}</h3>
        <p className={PRODUCT_CARD_BODY_CLASS}>{description}</p>
      </div>
    </article>
  );
}

interface ProductBenefitsProps {
  readonly section: Section<ProductCard>;
}

export function ProductBenefits({ section }: ProductBenefitsProps) {
  return (
    <ProductSection heading={section.heading} lead={section.lead}>
      <div className={GRID_CLASS}>
        {section.items.map((item) => (
          <BenefitCard key={item.title} {...item} />
        ))}
      </div>
    </ProductSection>
  );
}
