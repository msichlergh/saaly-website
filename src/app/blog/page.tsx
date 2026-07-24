import type { Metadata } from "next";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { FeaturedPost } from "@/components/blog/FeaturedPost";
import {
  FilterChips,
  LoadMoreButton,
} from "@/components/blog/CollectionControls";
import { BLOG_FILTERS } from "@/content/blog";
import { cn } from "@/lib/utils";

/* Title and meta description are taken verbatim from the page outline. They are
   fixed values, so they are declared as a static metadata object — the Next 16
   docs reserve `generateMetadata` for metadata that depends on route params or
   fetched data. */
export const metadata: Metadata = {
  title: "Saaly - AI SaaS & Startups Website Framer template",
  description:
    "Saaly is a modern AI SaaS & Startup website Framer template for AI products, automation platforms, B2B SaaS products and high-growth startups to turn visitors into users. Launch a complete SaaS system with 20+ pages in hours, not weeks.",
};

/* The site-wide section shell: 96px desktop gutter outside a 1233px column, 80px
   of section top padding and a 60px gap from the header to the section body. */
const GUTTER_CLASS = "px-6 md:px-12 xl:px-24";

const CONTAINER_CLASS =
  "mx-auto flex w-full max-w-[1233px] flex-col gap-[60px] pt-20";

const HEADER_CLASS =
  "flex flex-col items-center gap-4 px-0 text-center md:px-6 xl:px-10";

const H1_CLASS = cn(
  "max-w-[640px] font-heading font-medium text-ink",
  "text-[32px] leading-[38.4px] tracking-[-0.64px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
  "lg:text-[48px] lg:leading-[57.6px] lg:tracking-[-1.92px]",
);

const H2_CLASS = cn(
  "font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

const LEAD_CLASS = "max-w-[560px] text-[16px] leading-[25.6px] text-muted-ink";

export default function BlogPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 pt-[68px]">
        {/* Above the fold, so it is not wrapped in <Reveal>. */}
        <section className="bg-white">
          <div className={GUTTER_CLASS}>
            <div className={CONTAINER_CLASS}>
              <header className={HEADER_CLASS}>
                <h1 className={H1_CLASS}>
                  Insights and strategies for modern builders
                </h1>
                <p className={LEAD_CLASS}>
                  Explore ideas, strategies, and real-world insights to help you
                  build, automate, and scale with confidence.
                </p>
              </header>

              <FeaturedPost />
            </div>
          </div>
        </section>

        <Reveal>
          <section className="bg-white">
            <div className={GUTTER_CLASS}>
              <div className={CONTAINER_CLASS}>
                <header className={HEADER_CLASS}>
                  <h2 className={H2_CLASS}>Explore all blogs</h2>
                  <FilterChips
                    label="Filter posts by category"
                    filters={BLOG_FILTERS}
                  />
                </header>

                <div className="flex flex-col gap-10">
                  <BlogGrid />
                  <LoadMoreButton />
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
