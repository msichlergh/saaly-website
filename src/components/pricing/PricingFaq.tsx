import { Accordion } from "@/components/pricing/Accordion";
import { faq } from "@/content/pricing";
import { cn } from "@/lib/utils";

/**
 * "Your pricing questions, answered" — the page's closing section.
 *
 * The FAQ is one of the two blocks on this site whose header is left-aligned
 * rather than centred, so it builds its own two-column shell instead of using
 * `SectionShell`: copy on the left, the accordion on the right, stacking below
 * 1024px. `py-20` rather than `pt-20` — this is the last section before the
 * footer.
 */

/* Two 547px columns with a 60px gutter fill the 1153px the 1233px container
   leaves after its 40px side padding. */
const CONTAINER_CLASS = cn(
  "mx-auto flex w-full max-w-[1233px] flex-col gap-10 py-20",
  "px-0 md:px-6 xl:px-10",
  "lg:flex-row lg:gap-[60px]",
);

const HEADER_CLASS = "flex flex-col gap-4 lg:min-w-0 lg:flex-1";

const HEADING_CLASS = cn(
  "max-w-[320px] font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

const LEAD_CLASS = "max-w-[410px] text-[16px] leading-[25.6px] text-muted-ink";

/* 8px of top padding lines the first question up with the h2's cap height. */
const ACCORDION_CLASS = "pt-2 lg:min-w-0 lg:flex-1";

export function PricingFaq() {
  return (
    <section className="bg-white">
      <div className="px-6 md:px-12 xl:px-24">
        <div className={CONTAINER_CLASS}>
          <header className={HEADER_CLASS}>
            <h2 className={HEADING_CLASS}>{faq.heading}</h2>
            <p className={LEAD_CLASS}>{faq.lead}</p>
          </header>

          <Accordion items={faq.items} className={ACCORDION_CLASS} />
        </div>
      </div>
    </section>
  );
}
