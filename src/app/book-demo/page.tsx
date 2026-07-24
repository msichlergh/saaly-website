import type { Metadata } from "next";

import { ConversionForm } from "@/components/forms/ConversionForm";
import { CheckAllIcon } from "@/components/icons";
import { LogoCloud } from "@/components/LogoCloud";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { bookDemo, conversionSeo, type DemoHighlight } from "@/content/conversion";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

import { DemoFaq } from "./DemoFaq";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: conversionSeo.title,
    description: conversionSeo.description,
    alternates: { canonical: routes.bookDemo },
    openGraph: {
      title: conversionSeo.title,
      description: conversionSeo.description,
      url: routes.bookDemo,
      type: "website",
    },
  };
}

/* The source marks the first highlight h2 and the other two h3. Mapping the
   level to a tag keeps that quirk without a conditional in the markup. */
const HEADING_TAG = { 2: "h2", 3: "h3" } as const;

/* A form page, not a landing page: the column caps at 560px inside the standard
   1233px container so the fields keep a comfortable measure. */
const COLUMN_CLASS = "mx-auto flex w-full max-w-[560px] flex-col gap-10";

const HEADING_CLASS = cn(
  "font-heading font-medium text-ink",
  "text-[32px] leading-[38.4px] tracking-[-0.64px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
  "lg:text-[48px] lg:leading-[57.6px] lg:tracking-[-1.92px]",
);

const LEAD_CLASS = "max-w-[480px] text-[16px] leading-[25.6px] text-muted-ink";

const HIGHLIGHT_TITLE_CLASS =
  "font-heading text-[14px] leading-[19.6px] font-medium text-ink";

const QUOTE_CLASS =
  "font-heading text-[18px] leading-[27px] font-medium text-balance text-ink";

function Highlight({ title, level }: DemoHighlight) {
  const Tag = HEADING_TAG[level];

  return (
    <li className="flex items-center gap-2">
      <CheckAllIcon aria-hidden="true" className="size-4 shrink-0 text-ink" />
      <Tag className={HIGHLIGHT_TITLE_CLASS}>{title}</Tag>
    </li>
  );
}

export default function BookDemoPage() {
  return (
    <>
      <SiteHeader />

      {/* The header is fixed at 68px; every page starts directly beneath it. */}
      <main className="flex-1 pt-[68px]">
        <section className="bg-white">
          <div className="px-6 md:px-12 xl:px-24">
            <div className="mx-auto w-full max-w-[1233px] pt-20">
              <div className={COLUMN_CLASS}>
                <header className="flex flex-col items-center gap-4 text-center">
                  <h1 className={HEADING_CLASS}>{bookDemo.heading}</h1>
                  <p className={LEAD_CLASS}>{bookDemo.lead}</p>
                </header>

                <ul className="flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-3">
                  {bookDemo.highlights.map((highlight) => (
                    <Highlight key={highlight.title} {...highlight} />
                  ))}
                </ul>

                {/* Social proof sits between the pitch and the ask, matching the
                    order the source renders it in. */}
                <figure className="flex flex-col items-center gap-4 border-y border-line py-8 text-center">
                  <blockquote className={QUOTE_CLASS}>
                    <p>{bookDemo.quote.text}</p>
                  </blockquote>
                  <figcaption className="flex flex-col gap-1">
                    <h4 className="text-[16px] leading-[25.6px] font-medium text-ink">
                      {bookDemo.quote.company}
                    </h4>
                    <p className="text-[12px] leading-[18px] text-muted-ink">
                      {bookDemo.quote.role}
                    </p>
                  </figcaption>
                </figure>

                <ConversionForm content={bookDemo.form} layout="stacked" />
              </div>
            </div>
          </div>
        </section>

        <Reveal>
          <LogoCloud />
        </Reveal>

        <Reveal>
          <DemoFaq
            heading={bookDemo.faq.heading}
            lead={bookDemo.faq.lead}
            items={bookDemo.faq.items}
          />
        </Reveal>
      </main>

      <SiteFooter />
    </>
  );
}
