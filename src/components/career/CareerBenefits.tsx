import Image from "next/image";

import { careerBenefits, careerBenefitsHeader } from "@/content/career";
import { cn } from "@/lib/utils";

/* The header carries the same 40px inset a grid cell does at >=768; below that
   the page gutter alone supplies the live site's 24px. */
const HEADER_CLASS =
  "flex flex-col items-center gap-4 px-0 text-center md:px-10";

const HEADING_CLASS = cn(
  "max-w-[520px] font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

const LEAD_CLASS = "max-w-[440px] text-[16px] leading-[25.6px] text-muted-ink";

/* Four flush columns at >=1280 (308 x 4 = 1233). Two up at 768-1279, stacked
   below that with the live site's 32px gap between cells. */
const GRID_CLASS = cn(
  "grid grid-cols-1 gap-8",
  "md:grid-cols-2 md:gap-y-10",
  "xl:grid-cols-4 xl:gap-y-0",
);

/* Same cell inset as the homepage BenefitsGrid: the offset comes from the
   cell's own padding, never from a gutter on the grid. */
const CELL_CLASS = "flex flex-col gap-[13px] px-0 md:px-6 xl:px-10";

/* The illustrations are 604x672 line art, so the box is sized on height and the
   width follows — no crop, no letterbox. */
const ILLUSTRATION_CLASS = "h-20 w-auto object-contain";

const TITLE_CLASS =
  "font-heading text-[18px] leading-[21.6px] font-medium text-ink";

const DESCRIPTION_CLASS =
  "max-w-[331px] text-[14px] leading-[19.6px] text-muted-ink";

export function CareerBenefits() {
  return (
    <section className="bg-white">
      <div className="px-6 md:px-12 xl:px-24">
        <div className="mx-auto flex w-full max-w-[1233px] flex-col gap-[60px] pt-20">
          <header className={HEADER_CLASS}>
            <h2 className={HEADING_CLASS}>{careerBenefitsHeader.title}</h2>
            <p className={LEAD_CLASS}>{careerBenefitsHeader.lead}</p>
          </header>

          <div className={GRID_CLASS}>
            {careerBenefits.map((benefit) => (
              <div key={benefit.title} className={CELL_CLASS}>
                <Image
                  src={benefit.image}
                  alt={benefit.alt}
                  width={72}
                  height={80}
                  className={ILLUSTRATION_CLASS}
                />
                <h3 className={TITLE_CLASS}>{benefit.title}</h3>
                <p className={DESCRIPTION_CLASS}>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
