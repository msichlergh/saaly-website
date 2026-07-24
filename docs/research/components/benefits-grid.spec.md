# BenefitsGrid Specification (S8)

## Overview
- **Target file:** `src/components/BenefitsGrid.tsx`
- **Interaction model:** static

## Structure
```
section 1425x612 (bg #fff)
└── div padding 0 96px
    └── div 1233x612, padding 80px 0 0, flex column, gap 60px
        ├── header 1233x154, padding 0 40px, flex column, gap 16px — CENTRED
        └── grid   1233x318, display grid,
                   grid-template-columns: repeat(3, 411px), gap 0, 6 items
```
Two rows of three; each item occupies **411 x 159**.

## Item anatomy — identical to the use-case items in `TeamsSection`
- Icon wrapper **32x32**, borderRadius 4px, transparent, inset **40px** from the cell edge
- Icon **18x18**, colour `#020224`
- Title on the same row: `flex; align-items center; gap 12px` → title starts **44px** in
  (x=180 for col 1, 591 for col 2, 1002 for col 3)
- **Title:** Geist **18px / 500**, lineHeight **21.6px**, color `#020224`
- **Description:** aligned with the **icon** (x=136 / 547 / 958), **max-width 331px** —
  Inter **14px / 400**, lineHeight **19.6px**, color `#515154`
- Gap between the title row and the description: **~13px**
- First title sits **45px** below the grid top; row pitch **159px**

## Header (centred)
- **h2:** `Designed to help your business move faster and smarter` — Geist **36px / 500**,
  lineHeight 43.2px, letterSpacing **-0.72px**, color `#020224`, centred, width **520px** (2 lines)
- **p:** Inter **16px / 400**, lineHeight 25.6px, color `#515154`, centred, width 440px

## Content (verbatim), with icons from `@/components/icons`

| # | Icon | Title | Description |
| --- | --- | --- | --- |
| 1 | `ClockIcon` | `Save hours weekly` | `Automate repetitive work and focus on what actually matters.` |
| 2 | `BoltIcon` | `Faster, with less effort` | `Simplify workflows so your team can execute without friction.` |
| 3 | `IdeaIcon` | `Make smarter decisions` | `Turn data into clear, actionable insights with advanced AI.` |
| 4 | `LayersIcon` | `Replace multiple tools` | `Bring everything together on one powerful, unified digital platform.` |
| 5 | `AnalyticsIcon` | `Grow without hassle` | `Grow your workflows, data, and team without breaking systems.` |
| 6 | `CollaborationIcon` | `Keep your team aligned` | `Collaborate seamlessly in real time and stay on the same page.` |

**Header**
- h2: `Designed to help your business move faster and smarter`
- p: `Unify workflows, automate decisions, and move your entire business forward with AI-driven systems.`

## States & Behaviors
None. Grid fades up on enter.

## Responsive Behavior
- **>=1280px:** 3 columns at 411px.
- **768–1279px:** 2 fluid columns; item inset 24px.
- **<768px:** 1 column; items stacked with 32px gaps; inset 0;
  h2 → 28px / 33.6px / -0.56px. Section height auto.
- **Breakpoint:** **768px** to 1 column, **1280px** to 2.
