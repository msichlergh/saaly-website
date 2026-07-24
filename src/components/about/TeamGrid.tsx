import Image from "next/image";

import { team, teamMembers, type TeamMember } from "@/content/about";
import { cn } from "@/lib/utils";

import { SectionHeader, SectionShell } from "./SectionShell";

const CTA_CLASS = cn(
  "mt-4 inline-flex h-9 items-center justify-center rounded-[6px] bg-near-black px-4",
  "text-[14px] leading-[19.6px] font-medium whitespace-nowrap text-white",
  "transition-colors duration-150 hover:bg-near-black/90",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
);

/* 4-up desktop, 2-up tablet, 1-up mobile. */
const GRID_CLASS = cn(
  "grid grid-cols-1 gap-x-6 gap-y-10 px-0",
  "sm:grid-cols-2 md:px-6 xl:grid-cols-4 xl:px-10",
);

/* Square frame on a surface fill. Portraits are `object-contain` like every
   other image on this site, so the ones that are not square sit inside the
   square on the fill rather than being cropped to it. */
const PORTRAIT_FRAME_CLASS =
  "relative aspect-square w-full overflow-hidden rounded-[12px] bg-surface";

const NAME_CLASS =
  "font-heading text-[18px] leading-[21.6px] font-medium text-ink";

const ROLE_CLASS = "text-[14px] leading-[19.6px] text-muted-ink";

function TeamCard({ name, role, portrait }: TeamMember) {
  return (
    <figure className="m-0 flex flex-col gap-4">
      <div className={PORTRAIT_FRAME_CLASS}>
        <Image
          src={portrait.src}
          alt={portrait.alt}
          width={portrait.width}
          height={portrait.height}
          sizes="(min-width: 1280px) 270px, (min-width: 640px) 45vw, 90vw"
          className="h-full w-full object-contain"
        />
      </div>

      <figcaption className="flex flex-col gap-1">
        <h3 className={NAME_CLASS}>{name}</h3>
        <p className={ROLE_CLASS}>{role}</p>
      </figcaption>
    </figure>
  );
}

export function TeamGrid() {
  return (
    <SectionShell>
      <SectionHeader
        title={team.title}
        lead={team.lead}
        titleClassName="max-w-[520px]"
      >
        <a href={team.ctaHref} className={CTA_CLASS}>
          {team.ctaLabel}
        </a>
      </SectionHeader>

      <div className={GRID_CLASS}>
        {teamMembers.map((member) => (
          <TeamCard key={member.name} {...member} />
        ))}
      </div>
    </SectionShell>
  );
}
