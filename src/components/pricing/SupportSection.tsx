import { MediaCardGrid } from "@/components/pricing/MediaCardGrid";
import { SectionShell } from "@/components/pricing/SectionShell";
import { support } from "@/content/pricing";

/**
 * "We're with you every step of the way here" — the same three-up media row the
 * /waitlist page closes with, sharing its three assets.
 */
export function SupportSection() {
  return (
    <SectionShell
      heading={support.heading}
      lead={support.lead}
      headingWidthClass="max-w-[480px]"
      leadWidthClass="max-w-[500px]"
    >
      <MediaCardGrid cards={support.cards} />
    </SectionShell>
  );
}
