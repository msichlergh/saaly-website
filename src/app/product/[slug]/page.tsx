import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ProductBenefits } from "@/components/product/ProductBenefits";
import { ProductCapabilities } from "@/components/product/ProductCapabilities";
import { ProductHero } from "@/components/product/ProductHero";
import { ProductIntegrations } from "@/components/product/ProductIntegrations";
import { ProductSteps } from "@/components/product/ProductSteps";
import { ProductTestimonials } from "@/components/product/ProductTestimonials";
import { PRODUCT_SLUGS, getProductPage } from "@/content/product";

/**
 * The four `/product/*` pages.
 *
 * They are one route, not four files: the survey of the live site reports the
 * same skeleton on every one of them — 6 sections, 29 headings, 35 paragraphs,
 * 12 images — with only the strings and the asset filenames changing. The
 * content lives in `@/content/product`; this file is just the assembly order.
 */

interface ProductPageProps {
  /** Next 16 hands `params` to the page as a promise. */
  readonly params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCT_SLUGS.map((slug) => ({ slug }));
}

/** Anything outside `PRODUCT_SLUGS` is a 404, not an on-demand render. */
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getProductPage(slug);

  if (page === null) return {};

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `/product/${page.slug}` },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `/product/${page.slug}`,
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const page = getProductPage(slug);

  if (page === null) notFound();

  return (
    <>
      <SiteHeader />
      {/* The header is fixed at 68px; the hero starts directly beneath it. */}
      <main className="flex-1 pt-[68px]">
        <ProductHero page={page} />
        <Reveal>
          <ProductBenefits section={page.benefits} />
        </Reveal>
        <Reveal>
          <ProductCapabilities section={page.capabilities} />
        </Reveal>
        <Reveal>
          <ProductIntegrations />
        </Reveal>
        <Reveal>
          <ProductSteps section={page.steps} />
        </Reveal>
        <Reveal>
          <ProductTestimonials section={page.testimonials} />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
