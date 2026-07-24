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
 * Section 3 — four capability cards, each a product screenshot over its copy.
 *
 * These assets are 2016x1600, the same export size the homepage `CapabilitiesGrid`
 * half-cards use, so they get the same treatment: full-bleed inside the grid
 * cell, pinned to 450px tall from 1280px up, with only the copy inset.
 */

const IMAGE_WIDTH = 2016;
const IMAGE_HEIGHT = 1600;

const IMAGE_SIZES =
  "(min-width: 1280px) 617px, (min-width: 768px) 50vw, 100vw";

/* The fixed height only applies once the two columns are at their full 616.5px;
   below that the asset keeps its own aspect ratio. */
const CARD_IMAGE_CLASS = cn(PRODUCT_IMAGE_CLASS, "xl:h-[450px]");

/* 40px from the cell edge, 40px below the image, 40px above the next card. On
   mobile the inset collapses and the grid's 40px row gap does the separating. */
const CARD_TEXT_CLASS = "flex flex-col gap-[7px] pt-10 md:px-10 md:pb-10";

function CapabilityCard({ title, description, image }: ProductCard) {
  return (
    <article className="flex flex-col">
      <Image
        src={image.src}
        alt={image.alt}
        width={IMAGE_WIDTH}
        height={IMAGE_HEIGHT}
        sizes={IMAGE_SIZES}
        className={CARD_IMAGE_CLASS}
      />

      <div className={CARD_TEXT_CLASS}>
        <h3 className={PRODUCT_CARD_TITLE_CLASS}>{title}</h3>
        <p className={cn(PRODUCT_CARD_BODY_CLASS, "max-w-[400px]")}>
          {description}
        </p>
      </div>
    </article>
  );
}

interface ProductCapabilitiesProps {
  readonly section: Section<ProductCard>;
}

export function ProductCapabilities({ section }: ProductCapabilitiesProps) {
  return (
    <ProductSection heading={section.heading} lead={section.lead}>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-0">
        {section.items.map((item) => (
          <CapabilityCard key={item.title} {...item} />
        ))}
      </div>
    </ProductSection>
  );
}
