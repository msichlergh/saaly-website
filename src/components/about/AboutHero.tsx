import Image from "next/image";

import { hero, heroAvatars, heroImage } from "@/content/about";
import { cn } from "@/lib/utils";

/* The hero is the one section that is not wrapped in <Reveal>: it is already on
   screen at load, so a fade-up would only delay it. Padding matches the
   homepage hero exactly (24/24/48/96px) so the two pages share a left edge. */
const GUTTER_CLASS =
  "w-full px-4 min-[768px]:px-6 min-[1024px]:px-12 min-[1440px]:px-24";

/* Faces overlap by 8px and each punches a 2px white ring out of the one behind,
   which is what separates them without a border on the image itself. */
const AVATAR_CLASS =
  "size-6 shrink-0 rounded-full bg-surface object-contain ring-2 ring-white -ml-2 first:ml-0";

const BADGE_CLASS =
  "flex items-center gap-2.5 rounded-[30px] border border-line bg-white py-1 pr-3.5 pl-2.5";

const TITLE_CLASS = cn(
  "max-w-[640px] text-center font-heading font-medium text-ink",
  "text-[32px] leading-[38.4px] tracking-[-0.64px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
  "lg:text-[48px] lg:leading-[57.6px] lg:tracking-[-1.92px]",
);

const LEAD_CLASS =
  "max-w-[520px] text-center text-[16px] leading-[25.6px] text-muted-ink";

const CTA_CLASS = cn(
  "inline-flex h-9 items-center justify-center rounded-[6px] bg-near-black px-4",
  "text-[14px] leading-[19.6px] font-medium whitespace-nowrap text-white",
  "transition-colors duration-150 hover:bg-near-black/90",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
);

/* 1153px is the width the live site gives a hero image inside the 1233px
   column. The frame carries the image's own 1402:1122 ratio so `object-contain`
   fills it edge to edge with no letterboxing. */
const FRAME_CLASS =
  "relative mx-auto aspect-[1402/1122] w-full max-w-[1153px] overflow-hidden rounded-[12px] bg-surface";

export function AboutHero() {
  return (
    <section className="w-full bg-white pt-20">
      <div className={GUTTER_CLASS}>
        <div className="mx-auto flex w-full max-w-[1233px] flex-col gap-[60px]">
          <div className="flex flex-col items-center gap-4">
            <div className={cn(BADGE_CLASS, "mb-2")}>
              {/* The faces illustrate the count beside them; the text is the
                  accessible content, so they are hidden from assistive tech. */}
              <span aria-hidden="true" className="flex items-center">
                {heroAvatars.map((avatar) => (
                  <Image
                    key={avatar.src}
                    src={avatar.src}
                    alt={avatar.alt}
                    width={avatar.width}
                    height={avatar.height}
                    sizes="24px"
                    className={AVATAR_CLASS}
                  />
                ))}
              </span>
              <span className="text-[12px] leading-[18px] font-medium text-ink">
                {hero.badge}
              </span>
            </div>

            <h1 className={TITLE_CLASS}>{hero.title}</h1>

            <p className={cn(LEAD_CLASS, "mb-6")}>{hero.lead}</p>

            <a href={hero.ctaHref} className={CTA_CLASS}>
              {hero.ctaLabel}
            </a>
          </div>

          <div className={FRAME_CLASS}>
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              width={heroImage.width}
              height={heroImage.height}
              priority
              sizes="(min-width: 1440px) 1153px, 100vw"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
