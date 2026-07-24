import type { ProductQuote, ProductSection as Section } from "@/content/product";
import { cn } from "@/lib/utils";

import { ProductSection } from "./ProductSection";

/**
 * Section 6 — two customer quotes.
 *
 * The homepage `Testimonials` is a three-quote rotator; the product pages carry
 * only two, and show them side by side rather than cross-fading. Two static
 * cards need no client state, so this stays a server component — a quote in the
 * heading typeface over a name and role, each on the site's neutral panel.
 *
 * Two columns at >=768, stacked below that.
 */

const CARD_CLASS = cn(
  "flex flex-col gap-8 bg-surface p-8 md:p-10",
);

/* Same treatment as every 36px heading on the site: Geist 500 with -0.02em
   tracking, stepped down on narrow viewports. */
const QUOTE_CLASS = cn(
  "font-heading font-medium text-ink",
  "text-[22px] leading-[30.8px] tracking-[-0.44px]",
  "md:text-[24px] md:leading-[33.6px] md:tracking-[-0.48px]",
);

const NAME_CLASS = "text-[16px] leading-[25.6px] font-medium text-ink";

const ROLE_CLASS = "mt-1 text-[12px] leading-[18px] text-muted-ink";

function TestimonialCard({ quote, name, role }: ProductQuote) {
  return (
    <figure className={CARD_CLASS}>
      <blockquote className={QUOTE_CLASS}>
        <p>{quote}</p>
      </blockquote>

      <figcaption>
        <span className={cn("block", NAME_CLASS)}>{name}</span>
        <span className={cn("block", ROLE_CLASS)}>{role}</span>
      </figcaption>
    </figure>
  );
}

interface ProductTestimonialsProps {
  readonly section: Section<ProductQuote>;
}

export function ProductTestimonials({ section }: ProductTestimonialsProps) {
  return (
    /* Last section on the page: it carries the 80px of bottom padding that
       separates the content column from the footer, matching the homepage FAQ. */
    <ProductSection
      heading={section.heading}
      lead={section.lead}
      className="pb-20"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {section.items.map((item) => (
          <TestimonialCard key={item.name} {...item} />
        ))}
      </div>
    </ProductSection>
  );
}
