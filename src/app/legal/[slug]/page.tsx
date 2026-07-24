import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  isLegalSlug,
  legalDocuments,
  legalSlugs,
  type LegalBlock,
  type LegalSlug,
} from "@/content/legal";
import { cn } from "@/lib/utils";

interface LegalPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: LegalSlug }[] {
  return legalSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: LegalPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!isLegalSlug(slug)) return {};

  const legalDocument = legalDocuments[slug];
  return {
    title: legalDocument.metaTitle,
    description: legalDocument.metaDescription,
  };
}

/* These pages carry no measurements of their own: the live site renders them as
   plain prose with no <section> wrappers. The gutter and the 80px top padding
   are the standard section shell; only the column cap changes, from the 1233px
   content grid down to a 720px reading measure. */
const GUTTER_CLASS = "px-6 md:px-12 xl:px-24";

const COLUMN_CLASS = "mx-auto w-full max-w-[720px] pt-20 pb-[120px]";

const TITLE_CLASS = cn(
  "font-heading font-medium text-ink",
  "text-[36px] leading-[43.2px] tracking-[-0.72px]",
);

const LAST_UPDATED_CLASS = "text-[14px] leading-[19.6px] text-muted-ink";

const SECTION_HEADING_CLASS = cn(
  "mt-10 font-heading text-[18px] leading-[21.6px] font-medium text-ink",
);

/* Sub-headings share the 18px heading token (the only one the design system
   defines) and read as subordinate through a tighter top margin. */
const SUB_HEADING_CLASS = cn(
  "mt-8 font-heading text-[18px] leading-[21.6px] font-medium text-ink",
);

const PARAGRAPH_CLASS = "mt-4 text-[16px] leading-[25.6px] text-muted-ink";

/* Same 4px dot as the feature bullets. The 10.8px offset is (25.6 - 4) / 2,
   which centres the marker on the first line of a label that wraps. */
const BULLET_MARKER_CLASS =
  "mx-px mt-[10.8px] size-1 shrink-0 rounded-[5px] bg-muted-ink";

const BULLET_LABEL_CLASS = "text-[16px] leading-[25.6px] text-muted-ink";

const EMAIL_LINK_CLASS = cn(
  "underline underline-offset-4 text-ink",
  "transition-colors duration-150 hover:text-muted-ink",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
);

function LegalBlockView({ block }: { block: LegalBlock }) {
  switch (block.kind) {
    case "heading":
      if (block.level === 3) {
        return <h3 className={SUB_HEADING_CLASS}>{block.text}</h3>;
      }
      return <h2 className={SECTION_HEADING_CLASS}>{block.text}</h2>;

    case "paragraph":
      return <p className={PARAGRAPH_CLASS}>{block.text}</p>;

    case "list":
      return (
        <ul className="mt-4 flex flex-col gap-2">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span aria-hidden="true" className={BULLET_MARKER_CLASS} />
              <span className={BULLET_LABEL_CLASS}>{item}</span>
            </li>
          ))}
        </ul>
      );

    case "email":
      return (
        <p className={PARAGRAPH_CLASS}>
          {block.text}
          <a href={`mailto:${block.address}`} className={EMAIL_LINK_CLASS}>
            {block.address}
          </a>
        </p>
      );
  }
}

export default async function LegalPage({ params }: LegalPageProps) {
  const { slug } = await params;
  if (!isLegalSlug(slug)) notFound();

  const legalDocument = legalDocuments[slug];

  return (
    <>
      <SiteHeader />
      {/* The header is fixed at 68px; the prose starts directly beneath it. */}
      <main className="flex-1 pt-[68px]">
        <article className={GUTTER_CLASS}>
          <div className={COLUMN_CLASS}>
            <header className="flex flex-col items-center gap-3 text-center">
              <h1 className={TITLE_CLASS}>{legalDocument.title}</h1>
              <p className={LAST_UPDATED_CLASS}>
                {legalDocument.lastUpdatedLabel}{" "}
                <time dateTime={legalDocument.lastUpdatedIso}>
                  {legalDocument.lastUpdated}
                </time>
              </p>
            </header>

            {/* No <Reveal>: legal copy has to be readable the moment it lands. */}
            <div className="mt-12">
              <p className={cn(PARAGRAPH_CLASS, "mt-0")}>
                {legalDocument.intro}
              </p>
              {legalDocument.blocks.map((block, index) => (
                <LegalBlockView key={`${block.kind}-${index}`} block={block} />
              ))}
            </div>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
