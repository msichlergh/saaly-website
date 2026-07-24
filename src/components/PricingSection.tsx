"use client";

import Link from "next/link";
import { useRef, useState, type ComponentType, type KeyboardEvent } from "react";

import {
  AiAssistantIcon,
  AnalyticsIcon,
  ApiIcon,
  CheckAllIcon,
  CollaborationIcon,
  DashboardIcon,
  DedicatedSupportIcon,
  InfrastructureIcon,
  IntegrationsIcon,
  OnboardingIcon,
  PrioritySupportIcon,
  ShieldIcon,
  UsersIcon,
  WorkflowIcon,
  WorkspaceIcon,
  type IconProps,
} from "@/components/icons";
import { cta } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { BillingPeriod, PricingPlan } from "@/types/saaly";

/** A feature row: the outline glyph at the column's left edge plus its label. */
interface PlanFeature {
  Icon: ComponentType<IconProps>;
  label: string;
}

/** A `PricingPlan` whose feature strings carry the glyph that precedes them. */
type PricingPlanEntry = Omit<PricingPlan, "features"> & {
  features: readonly PlanFeature[];
  /** The shared `PricingPlan` shape has no href; the three CTAs split across
   *  the site's two targets — the waitlist for both trials, the demo for sales. */
  ctaHref: string;
};

/* The live toggle could not be actuated (the page's event loop was frozen), so
   the yearly column is derived from the -20% badge: $29 -> $23, free stays free,
   custom stays custom. Correcting it later is a one-word edit here. */
const PLANS: readonly PricingPlanEntry[] = [
  {
    name: "Starter",
    priceMonthly: "$0",
    priceYearly: "$0",
    description: "For individuals and early-stage.",
    ctaLabel: "Start for free",
    ctaHref: cta.startForFree,
    features: [
      { Icon: AiAssistantIcon, label: "Basic AI assistant" },
      { Icon: WorkflowIcon, label: "Limited workflows" },
      { Icon: IntegrationsIcon, label: "3 integrations" },
      { Icon: WorkspaceIcon, label: "Shared workspace" },
      { Icon: UsersIcon, label: "Community support" },
      { Icon: AnalyticsIcon, label: "Activity tracking & logs" },
    ],
  },
  {
    name: "Pro",
    badge: "Most popular",
    highlighted: true,
    priceMonthly: "$29",
    priceYearly: "$23",
    description: "For growing teams and workflows.",
    ctaLabel: "Start free trial",
    ctaHref: cta.startForFree,
    features: [
      { Icon: AiAssistantIcon, label: "Advanced AI assistant" },
      { Icon: WorkflowIcon, label: "Unlimited workflows" },
      { Icon: IntegrationsIcon, label: "All integrations" },
      { Icon: CollaborationIcon, label: "Real-time collaboration" },
      { Icon: DashboardIcon, label: "Custom dashboards" },
      { Icon: PrioritySupportIcon, label: "Priority support" },
      { Icon: AnalyticsIcon, label: "Advanced analytics & insights" },
    ],
  },
  {
    name: "Scale",
    priceMonthly: "Custom",
    priceYearly: "Custom",
    isCustomPrice: true,
    description: "For large teams require more control.",
    ctaLabel: "Contact sales",
    ctaHref: cta.bookDemo,
    features: [
      { Icon: CheckAllIcon, label: "Everything in Pro" },
      { Icon: WorkflowIcon, label: "Advanced automation logic" },
      { Icon: ApiIcon, label: "API & webhooks access" },
      { Icon: ShieldIcon, label: "Enterprise security" },
      { Icon: DedicatedSupportIcon, label: "Dedicated support" },
      { Icon: OnboardingIcon, label: "Custom onboarding" },
      { Icon: InfrastructureIcon, label: "Dedicated infrastructures" },
    ],
  },
];

/** Rendered beside every price except the custom one. */
const PRICE_SUFFIX = "/month";

interface PeriodOption {
  value: BillingPeriod;
  label: string;
  /** The blue savings chip; only the yearly control carries one. */
  saving?: string;
}

const PERIOD_OPTIONS: readonly PeriodOption[] = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly", saving: "-20%" },
];

/* 2 + 83 + 8 + 122 + 2 = 217, the track's measured width — so the two controls
   are pinned rather than sized by their text, and the sliding pill can be
   positioned from the same numbers. */
const CONTROL_WIDTH_CLASS: Record<BillingPeriod, string> = {
  monthly: "w-[83px]",
  yearly: "w-[122px]",
};

const ARROW_KEYS = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

const FOCUS_RING =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const HEADER_CLASS = "flex flex-col items-center gap-4 px-0 text-center md:px-10";

const HEADING_CLASS = cn(
  "max-w-[560px] font-heading font-medium text-ink",
  "text-[28px] leading-[33.6px] tracking-[-0.56px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
);

/**
 * `/pricing` opens on this block, so the same copy is its page headline rather
 * than a section heading: promoted to `h1` and to the hero type ramp the
 * homepage hero uses (32 -> 36 -> 48px).
 *
 * The 620px cap is a judgement call, not a measurement — the live page's own
 * value was not captured. It holds the headline to two lines at 48px.
 */
const HERO_HEADING_CLASS = cn(
  "max-w-[620px] font-heading font-medium text-ink",
  "text-[32px] leading-[38.4px] tracking-[-0.64px]",
  "md:text-[36px] md:leading-[43.2px] md:tracking-[-0.72px]",
  "lg:text-[48px] lg:leading-[57.6px] lg:tracking-[-1.92px]",
);

/**
 * `section` is the homepage block and stays the default, byte for byte.
 * `hero` is the /pricing page opener.
 */
export type PricingVariant = "section" | "hero";

const HEADING_TAG: Record<PricingVariant, "h1" | "h2"> = {
  section: "h2",
  hero: "h1",
};

const HEADING_CLASS_FOR: Record<PricingVariant, string> = {
  section: HEADING_CLASS,
  hero: HERO_HEADING_CLASS,
};

const LEAD_CLASS = "max-w-[520px] text-[16px] leading-[25.6px] text-muted-ink";

/* The track's own fill measured transparent on the original; #f7f7f7 is the
   neutral control fill the rest of the page uses. */
const TRACK_CLASS =
  "group relative mx-auto flex h-[42px] w-[217px] items-center gap-2 rounded-[6px] bg-surface-2 p-[2px]";

/* One element for both states: 83px wide at x=2 for monthly, 122px wide at
   x=93 (a 91px slide) for yearly. Driven off the track's data-period so no
   class is picked with a ternary. */
const PILL_CLASS = cn(
  "pointer-events-none absolute top-[5px] left-[2px] h-8 w-[83px] rounded-[6px] bg-near-black",
  "transition-[width,transform] duration-200 ease-out motion-reduce:transition-none",
  "group-data-[period=yearly]:w-[122px] group-data-[period=yearly]:translate-x-[91px]",
);

const CONTROL_CLASS = cn(
  "relative z-10 flex h-[38px] cursor-pointer items-center justify-center gap-2 rounded-[6px]",
  "px-[14px] py-[6px] text-[14px] leading-[20px] font-medium whitespace-nowrap",
  "text-ink transition-colors duration-200 aria-checked:text-white",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
);

const SAVING_CLASS =
  "flex h-[18px] w-8 shrink-0 items-center justify-center rounded-[4px] bg-brand text-[12px] leading-[18px] font-medium text-white";

/* Three flush columns (411 x 3 = 1233); every horizontal offset inside a column
   comes from the column's own padding, 40px at >=1280 and 24px at 768-1279,
   which leaves the 331px content width the original measures. Below 768px the
   page gutter is the only inset and the cards stack 40px apart. */
const GRID_CLASS = "grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-0";

const COLUMN_CLASS = "flex flex-col px-0 md:px-6 xl:px-10";

const BADGE_CLASS =
  "flex h-7 w-full items-center justify-center rounded-t-[6px] bg-near-black text-[12px] leading-[18px] font-medium text-white";

/* Reserves the badge's row so all three cards share one baseline once they sit
   side by side; stacked cards need no such alignment. */
const BADGE_SPACER_CLASS = "hidden h-7 w-full md:block";

/* The vertical rhythm inside a card was not measurable; these steps follow the
   page's 8px scale and keep the CTA and feature list on the same lines across
   all three columns. */
/* pb-[58px] at >=768px reproduces the trailing space the original leaves below
   the last feature row — without it the section lands 58px short of its 983px. */
const CARD_CLASS = "flex flex-col pt-6 md:pb-[58px]";

const PLAN_NAME_CLASS =
  "font-heading text-[18px] leading-[21.6px] font-medium text-ink";

const PRICE_ROW_CLASS = "mt-2 flex items-baseline gap-1";

/* 40px everywhere except the 768-1279 range, where the fluid columns are too
   narrow for it and the original drops to 32px. */
const PRICE_CLASS = cn(
  "font-heading font-medium text-ink",
  "text-[40px] leading-[48px]",
  "md:text-[32px] md:leading-[38.4px]",
  "xl:text-[40px] xl:leading-[48px]",
);

const PRICE_SUFFIX_CLASS = "text-[14px] leading-[20px] text-muted-ink";

const PLAN_DESCRIPTION_CLASS = "mt-3 text-[14px] leading-[19.6px] text-muted-ink";

// 36px tall - #000014 - radius 6px - padding 8px 16px - Inter 14/500, full
// column width. The hover fill is not observable on the original; near-black/90
// is the treatment the page's other CTAs already use.
const CTA_CLASS = cn(
  "mt-6 inline-flex h-9 w-full items-center justify-center rounded-[6px] bg-near-black px-4 py-2",
  "text-[14px] leading-[19.6px] font-medium whitespace-nowrap text-white",
  "transition-colors duration-150 hover:bg-near-black/90",
  FOCUS_RING,
);

const FEATURE_LIST_CLASS = "mt-6 flex flex-col";

/* Fixed row height rather than a gap, so the pitch stays 38px whatever the
   label wraps to. */
const FEATURE_ROW_CLASS =
  "flex h-[38px] items-center gap-2 text-[16px] leading-[25.6px] text-ink";

const FEATURE_ICON_CLASS = "size-4 shrink-0 text-ink";

function priceFor(plan: PricingPlanEntry, period: BillingPeriod): string {
  return period === "yearly" ? plan.priceYearly : plan.priceMonthly;
}

function PlanBadge({ label }: { label?: string }) {
  if (label === undefined) {
    return <div aria-hidden="true" className={BADGE_SPACER_CLASS} />;
  }
  return <p className={BADGE_CLASS}>{label}</p>;
}

function PlanColumn({
  plan,
  period,
}: {
  plan: PricingPlanEntry;
  period: BillingPeriod;
}) {
  return (
    <div className={COLUMN_CLASS}>
      <PlanBadge label={plan.badge} />

      <div className={CARD_CLASS}>
        <h3 className={PLAN_NAME_CLASS}>{plan.name}</h3>

        <p className={PRICE_ROW_CLASS}>
          <span className={PRICE_CLASS}>{priceFor(plan, period)}</span>
          {!plan.isCustomPrice && (
            <span className={PRICE_SUFFIX_CLASS}>{PRICE_SUFFIX}</span>
          )}
        </p>

        <p className={PLAN_DESCRIPTION_CLASS}>{plan.description}</p>

        <Link href={plan.ctaHref} className={CTA_CLASS}>
          {plan.ctaLabel}
        </Link>

        <ul className={FEATURE_LIST_CLASS}>
          {plan.features.map(({ Icon, label }) => (
            <li key={label} className={FEATURE_ROW_CLASS}>
              <Icon className={FEATURE_ICON_CLASS} />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

interface PricingSectionProps {
  /** Defaults to `section`, the homepage rendering. */
  variant?: PricingVariant;
}

export function PricingSection({ variant = "section" }: PricingSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [period, setPeriod] = useState<BillingPeriod>("monthly");
  const Heading = HEADING_TAG[variant];

  /* Roving-tabindex arrow handling for the radiogroup: with two options every
     arrow key lands on the other one. */
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (!ARROW_KEYS.has(event.key)) return;
    event.preventDefault();

    const current = PERIOD_OPTIONS.findIndex(
      (option) => option.value === period,
    );
    const nextIndex = (current + 1) % PERIOD_OPTIONS.length;
    setPeriod(PERIOD_OPTIONS[nextIndex].value);

    const nextControl =
      trackRef.current?.querySelectorAll('[role="radio"]')[nextIndex];
    if (nextControl instanceof HTMLElement) {
      nextControl.focus();
    }
  }

  return (
    <section className="bg-white">
      <div className="px-6 md:px-12 xl:px-24">
        <div className="mx-auto flex w-full max-w-[1233px] flex-col gap-[60px] pt-20">
          <header className={HEADER_CLASS}>
            <Heading className={HEADING_CLASS_FOR[variant]}>
              Simple &amp; transparent pricing for every stage
            </Heading>
            <p className={LEAD_CLASS}>
              Choose a plan that fits your workflow, scale operations, and
              unlock more power as your business grows.
            </p>
          </header>

          {/* 78px between the toggle and the plan grid — measured on the live
              site's body flex, not the 40px the spec originally guessed. */}
          <div className="flex flex-col gap-10 md:gap-[78px]">
            <div
              ref={trackRef}
              role="radiogroup"
              aria-label="Billing period"
              data-period={period}
              className={TRACK_CLASS}
            >
              <span aria-hidden="true" className={PILL_CLASS} />

              {PERIOD_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={option.value === period}
                  tabIndex={option.value === period ? 0 : -1}
                  onClick={() => setPeriod(option.value)}
                  onKeyDown={handleKeyDown}
                  className={cn(
                    CONTROL_CLASS,
                    CONTROL_WIDTH_CLASS[option.value],
                  )}
                >
                  {option.label}
                  {option.saving !== undefined && (
                    <span className={SAVING_CLASS}>{option.saving}</span>
                  )}
                </button>
              ))}
            </div>

            <div className={GRID_CLASS}>
              {PLANS.map((plan) => (
                <PlanColumn key={plan.name} plan={plan} period={period} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
