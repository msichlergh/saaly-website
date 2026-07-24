import { cn } from "@/lib/utils";
import type { Integration } from "@/types/saaly";

const HEADING_ID = "integrations-heading";

/** The five marks the live site puts on the upper track. */
const ROW_ONE: readonly Integration[] = [
  {
    logo: "/images/logos/odeaolabs.svg",
    name: "OdeaoLabs",
    description:
      "Keep teams aligned with real-time communication and shared updates.",
  },
  {
    logo: "/images/logos/lightbox.svg",
    name: "Lightbox",
    description:
      "Organize knowledge, documents, and workflows in one workspace.",
  },
  {
    logo: "/images/logos/ollio.svg",
    name: "Ollio",
    description:
      "Automate tasks and connect workflows across your entire tool stack.",
  },
  {
    logo: "/images/logos/acmecorp.svg",
    name: "AcmeCorp",
    description:
      "Capture user activity and interactions directly from your frontend.",
  },
  {
    logo: "/images/logos/command.svg",
    name: "Command",
    description:
      "Collaborate on designs, systems, and product experiences seamlessly.",
  },
];

/** The five marks on the lower track. */
const ROW_TWO: readonly Integration[] = [
  {
    logo: "/images/logos/eightball.svg",
    name: "Eightball",
    description:
      "Manage code, track changes, and collaborate across development teams.",
  },
  {
    logo: "/images/logos/hexahedron.svg",
    name: "Hexahedron",
    description:
      "Structure, manage, and scale your data with flexible databases.",
  },
  {
    logo: "/images/logos/tripe.svg",
    name: "Tripe",
    description:
      "Handle payments, subscriptions, and revenue operations effortlessly.",
  },
  {
    logo: "/images/logos/goodwell.svg",
    name: "Goodwell",
    description:
      "Manage communication and track customer conversations in one place.",
  },
  {
    logo: "/images/logos/webhooks-api.svg",
    name: "Webhooks / API",
    description:
      "Send and receive real-time data between systems without limitations.",
  },
];

const TRACK_CLASS = "saaly-integrations-track";

/**
 * Each track holds the same five cards twice and animates to -50%, so the
 * second set lands exactly where the first began and the loop is invisible.
 *
 * For that to hold, each set must be exactly half the track — which is why the
 * 24px separator between the two sets lives *inside* the set as trailing
 * padding (`pr-6`) rather than as a `gap` on the track. A track-level gap would
 * make the halves unequal and the loop would jump 12px every cycle. It also
 * keeps the maths correct at both card widths (220px and 260px).
 *
 * The live site was captured mid-animation (row 1 at translateX(-0.5px), row 2
 * at -23.5px), so the offset we measured is a frame, not a rate. 40s over the
 * 1420px set is ~36px/s — slow enough to read a card as it passes.
 */
const MARQUEE_CSS = `
@keyframes saaly-integrations-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
.${TRACK_CLASS} {
  animation: saaly-integrations-scroll 40s linear infinite;
  will-change: transform;
}
.${TRACK_CLASS}:hover {
  animation-play-state: paused;
}
@media (prefers-reduced-motion: reduce) {
  .${TRACK_CLASS} {
    animation: none;
  }
}
`;

/* The header carries the same 40px inset as the marquee at >=768; below that
   the page gutter alone supplies the live site's 24px. */
const HEADER_CLASS =
  "flex flex-col items-center gap-4 px-0 text-center md:px-10";

const HEADING_CLASS = cn(
  "max-w-[520px] font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

const LEAD_CLASS = "max-w-[440px] text-[16px] leading-[25.6px] text-muted-ink";

/* overflow-clip cuts at the padding box, so the 40px inset positions the track
   without narrowing the window: cards deliberately bleed past both edges of the
   1233px container, exactly as the live site paints them. */
const MARQUEE_CLASS = "overflow-hidden px-0 md:px-10";

/* w-max keeps the two sets at their natural width inside a container that is
   narrower than they are; without it the flex line would compress them. */
const TRACK_LAYOUT_CLASS = "flex w-max";

const SET_CLASS = "flex shrink-0 gap-6 pr-6";

/* Transparent card, no border — the 8px radius only shows on hover-free
   surfaces as the shape of the padding box, which is why the live site can get
   away with omitting a background. */
const CARD_CLASS = cn(
  "flex w-[220px] shrink-0 flex-col gap-3 rounded-[8px] p-4",
  "md:w-[260px]",
);

const NAME_CLASS = "text-[14px] leading-[19.6px] font-medium text-ink";

/* 12/18 over the 228px content box (260 minus the 32px padding) puts every
   description on two lines, which is what makes each row 131.5px tall and the
   two-row stack the 287px the live site reports. */
const DESCRIPTION_CLASS = "text-[12px] leading-[18px] text-muted-ink";

function IntegrationCard({ logo, name, description }: Integration) {
  return (
    <li className={CARD_CLASS}>
      {/* These ten marks carry their own fills (Tripe's white-on-indigo, the
          webhook glyph's two-tone pink and slate), so they have to be painted
          as images. A CSS mask — the technique LogoCloud uses for the
          single-colour cloud marks — would flatten them to one colour.
          next/image is not an option either: the optimizer rejects SVG unless
          next.config sets dangerouslyAllowSVG. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo}
        alt=""
        width={20}
        height={20}
        className="size-5 shrink-0"
      />
      <p className={NAME_CLASS}>{name}</p>
      <p className={DESCRIPTION_CLASS}>{description}</p>
    </li>
  );
}

interface MarqueeRowProps {
  readonly items: readonly Integration[];
  /**
   * Negative delay to start the row part-way through its cycle. Row 2 runs
   * ~2s ahead so the two tracks never line up card-for-card.
   */
  readonly delay?: string;
}

function MarqueeRow({ items, delay }: MarqueeRowProps) {
  const cards = items.map((item) => (
    <IntegrationCard key={item.name} {...item} />
  ));

  return (
    <div
      className={cn(TRACK_CLASS, TRACK_LAYOUT_CLASS)}
      style={{ animationDelay: delay }}
    >
      <ul className={SET_CLASS}>{cards}</ul>
      {/* Duplicate set: it exists only to close the loop, so it is hidden from
          assistive tech and each integration is announced once. */}
      <ul aria-hidden="true" className={SET_CLASS}>
        {cards}
      </ul>
    </div>
  );
}

export function IntegrationsSection() {
  return (
    <section aria-labelledby={HEADING_ID} className="bg-white">
      <style>{MARQUEE_CSS}</style>

      <div className="px-6 md:px-12 xl:px-24">
        <div className="mx-auto flex w-full max-w-[1233px] flex-col gap-[52px] pt-20 pb-[72px]">
          <header className={HEADER_CLASS}>
            <h2 id={HEADING_ID} className={HEADING_CLASS}>
              Connect with the daily tools you already use
            </h2>
            <p className={LEAD_CLASS}>
              Connect your existing stack, sync data with tools, and build
              workflows without switching platforms.
            </p>
          </header>

          <div className={MARQUEE_CLASS}>
            <div className="flex flex-col gap-6">
              <MarqueeRow items={ROW_ONE} />
              <MarqueeRow items={ROW_TWO} delay="-2s" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
