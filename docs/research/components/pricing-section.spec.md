# PricingSection Specification (S12)

## Overview
- **Target file:** `src/components/PricingSection.tsx`
- **Interaction model:** **click-driven** monthly/yearly toggle

## Structure
```
section 1425x983 (y 13830)
└── div padding 0 96px
    └── div 1233x983, padding 80px 0 0, flex column, gap 60px
        ├── header 1233x154, padding 0 40px, flex column, gap 16px — CENTRED
        └── body   1233x689
            ├── toggle (centred, 217x42)
            └── 3 plan columns at x 136 / 547 / 958 (pitch 411, content width 331)
```

## Header (centred)
- **h2:** `Simple & transparent pricing for every stage` — Geist **36px / 500**,
  lineHeight 43.2px, letterSpacing -0.72px, color `#020224`
- **p:** Inter **16px / 400**, lineHeight 25.6px, color `#515154`

## Toggle
- Track: **217x42**, padding **2px**, borderRadius **6px**, gap **8px**, horizontally centred.
  Track fill was reported transparent — use **`#f7f7f7`** to match the page's other
  neutral control fill.
- **Monthly** (active): pill **83x32**, padding **6px 14px**, label Inter **14px / 500**
  in **white** → the active pill is filled **`#000014`**, radius 6px (inset 2px in the track)
- **Yearly** (inactive): **122x38**, padding 6px 14px, gap 8px, label Inter **14px / 500**
  in `#020224`, transparent pill
- **`-20%` badge** next to the Yearly label: **32x18**, Inter **12px / 500** in **white**
  → filled pill, use **`#3c6cf0`** (the page's only accent colour), radius ~4px
- Switching updates the Starter and Pro prices; Scale stays `Custom`.

## Plan column (331px of content inside a 411px track → 40px padding each side)
Top to bottom, with measured y offsets:
- **"Most popular" badge** (Pro only) — a bar spanning the Pro column's full 399px width at
  y=14220, Inter **12px / 500** in **white** → filled **`#000014`**, sits directly above the card
- **Plan name** — Geist **18px / 500**, color `#020224` (y=14284)
- **Price** — Geist **40px / 500**, color `#020224` (y=14322), with the **`/month`** suffix
  inline beside it: Inter **14px / 400**, color `#515154`, baseline-aligned toward the bottom
  (suffix at x=193, i.e. immediately after the price)
- **Description** — Inter **14px / 400**, color `#515154` (y=14378)
- **CTA button** — **331x36** (full column width), background **`#000014`**, color `#fff`,
  borderRadius **6px**, padding **8px 16px**, label Inter **14px / 500** (y=14421).
  All three plans use the same dark button.
- **Feature list** — starts y=14481, **38px pitch**. Each row: a **16px** icon at the column's
  left edge, **8px** gap, then the label at x+24. Label: Inter **16px / 400**, color **`#020224`**.

## Plans (verbatim)

**Starter** — `$0` /month — `For individuals and early-stage.` — CTA `Start for free`
- `Basic AI assistant` (AiAssistantIcon)
- `Limited workflows` (WorkflowIcon)
- `3 integrations` (IntegrationsIcon)
- `Shared workspace` (WorkspaceIcon)
- `Community support` (UsersIcon)
- `Activity tracking & logs` (AnalyticsIcon)

**Pro** — badge `Most popular` — `$29` /month — `For growing teams and workflows.` — CTA `Start free trial`
- `Advanced AI assistant` (AiAssistantIcon)
- `Unlimited workflows` (WorkflowIcon)
- `All integrations` (IntegrationsIcon)
- `Real-time collaboration` (CollaborationIcon)
- `Custom dashboards` (DashboardIcon)
- `Priority support` (PrioritySupportIcon)
- `Advanced analytics & insights` (AnalyticsIcon)

**Scale** — `Custom` (no `/month` suffix) — `For large teams require more control.` — CTA `Contact sales`
- `Everything in Pro` (CheckAllIcon)
- `Advanced automation logic` (WorkflowIcon)
- `API & webhooks access` (ApiIcon)
- `Enterprise security` (ShieldIcon)
- `Dedicated support` (DedicatedSupportIcon)
- `Custom onboarding` (OnboardingIcon)
- `Dedicated infrastructures` (InfrastructureIcon)

### Yearly prices
The live site's yearly figures could not be read (the toggle would not switch — the page's
event loop was frozen). The badge says **-20%**, so derive them: Starter stays `$0`,
Pro becomes **`$23`**, Scale stays `Custom`. Flagged as an assumption in BEHAVIORS.md.

## Responsive Behavior
- **>=1280px:** 3 columns at 411px.
- **768–1279px:** 3 fluid columns, padding 24px, price 32px.
- **<768px:** single column, cards stacked 40px apart, Pro first is **not** required —
  keep source order. Toggle stays centred. h2 → 28px / 33.6px / -0.56px.
- **Breakpoint:** **768px**.
