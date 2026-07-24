import Image from "next/image";

import {
  teamCultureHeader,
  teamCulturePhotos,
  type CulturePhoto,
} from "@/content/career";
import { cn } from "@/lib/utils";

const HEADER_CLASS =
  "flex flex-col items-center gap-4 px-0 text-center md:px-10";

const HEADING_CLASS = cn(
  "max-w-[520px] font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

const LEAD_CLASS = "max-w-[440px] text-[16px] leading-[25.6px] text-muted-ink";

/* A two-column bento at >=768: the landscape selfie and the wide company photo
   stack in the left column, the two square stills fill the right. Below that
   the four photos stack in document order. The inner 40px inset matches every
   other section body. */
const GRID_CLASS = cn(
  "grid grid-cols-1 items-start gap-6",
  "md:grid-cols-2",
  "px-0 md:px-6 xl:px-10",
);

const COLUMN_CLASS = "flex flex-col gap-6";

/* Every tile is a `bg-surface` panel with the site's 12px media radius; the
   photo is `object-contain` inside its own aspect ratio, never cropped. */
const TILE_CLASS = "relative w-full overflow-hidden rounded-[12px] bg-surface";

function CultureTile({ src, alt, width, height }: CulturePhoto) {
  return (
    <div className={TILE_CLASS} style={{ aspectRatio: `${width} / ${height}` }}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="h-full w-full object-contain"
      />
    </div>
  );
}

export function TeamCulture() {
  const [selfie, company, studio, cafe] = teamCulturePhotos;

  return (
    <section aria-label={teamCultureHeader.title} className="bg-white">
      <div className="px-6 md:px-12 xl:px-24">
        <div className="mx-auto flex w-full max-w-[1233px] flex-col gap-[60px] pt-20">
          <header className={HEADER_CLASS}>
            <h2 className={HEADING_CLASS}>{teamCultureHeader.title}</h2>
            <p className={LEAD_CLASS}>{teamCultureHeader.lead}</p>
          </header>

          <div className={GRID_CLASS}>
            <div className={COLUMN_CLASS}>
              <CultureTile {...selfie} />
              <CultureTile {...company} />
            </div>
            <div className={COLUMN_CLASS}>
              <CultureTile {...studio} />
              <CultureTile {...cafe} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
