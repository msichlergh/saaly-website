import Image from "next/image";

import { culture, cultureImages, type AboutImage } from "@/content/about";
import { cn } from "@/lib/utils";

import { SectionHeader, SectionShell } from "./SectionShell";

/* Four-tile collage. On desktop it is a 12-column, two-row bento: a wide group
   shot leads each row, a portrait-ish tile closes it. Below 768px it collapses
   to a single stacked column in reading order. Every tile is a surface-filled
   frame with the image `object-contain` inside it — no cropping anywhere. */
const COLLAGE_CLASS = cn(
  "grid grid-cols-1 gap-4 px-0 md:px-6 xl:px-10",
  // The rows need an explicit height: the tiles drop their aspect ratio at md
  // so the two tiles in a row match, and a `1fr` row would size to its content
  // and collapse against a full-height child.
  "md:grid-cols-12 md:auto-rows-[300px] lg:auto-rows-[360px] xl:auto-rows-[420px]",
);

/* Per-tile placement. The wide shots take 7 of 12 columns, the squarer tiles
   take the remaining 5, so each row reads as one landscape + one upright. */
const TILE_SPANS = [
  "md:col-span-7 md:row-start-1",
  "md:col-span-5 md:row-start-1",
  "md:col-span-5 md:row-start-2",
  "md:col-span-7 md:row-start-2",
] as const;

const TILE_CLASS = cn(
  "relative overflow-hidden rounded-[12px] bg-surface",
  "aspect-[4/3] md:aspect-auto md:h-full",
);

interface CultureTileProps {
  image: AboutImage;
  /** Column span and row for this tile, from `TILE_SPANS`. */
  span: string;
}

function CultureTile({ image, span }: CultureTileProps) {
  return (
    <div className={cn(TILE_CLASS, span)}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(min-width: 768px) 50vw, 90vw"
        className="h-full w-full object-contain"
      />
    </div>
  );
}

export function TeamCulture() {
  return (
    <SectionShell>
      <SectionHeader title={culture.title} lead={culture.lead} />

      <div className={COLLAGE_CLASS}>
        {cultureImages.map((image, index) => (
          <CultureTile key={image.src} image={image} span={TILE_SPANS[index]} />
        ))}
      </div>
    </SectionShell>
  );
}
