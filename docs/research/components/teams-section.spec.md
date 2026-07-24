# TeamsSection Specification (S6)

## Overview
- **Target file:** `src/components/TeamsSection.tsx`
- **Interaction model:** static — all 4 use cases show their description at once.
  It is **not** an accordion and **not** a tab set.

## Structure
```
section 1425x1146 (bg #fff)
└── div padding 0 96px
    └── div 1233x1146, padding 80px 0, flex column, gap 60px
        ├── header 1233x154, padding 0 40px, flex column, gap 16px  (CENTRED)
        ├── body   1233x637, flex row, gap 0
        │   ├── img 678x637                      ← flush left, no padding
        │   └── div 555x637, flex column, gap 0  ← 4 use cases, 159.25px each
        └── stats  1233x76, padding 0 40px, flex row, column-gap 24px, row-gap 40px
```

## Computed Styles

### Header (centred)
- **h2:** `One platform. Built for every team` — Geist **36px / 500**, lineHeight **43.2px**,
  letterSpacing **-0.72px**, color `#020224`, centred, measured width **320px**
- **p:** Inter **16px / 400**, lineHeight **25.6px**, color `#515154`, centred, width **440px**

### Body — image
- **678x637**, `object-fit: contain`, flush to the section's left edge (x=96), no padding

### Body — use-case column
- **555px** wide, starts at x=774 (= 96 + 678), flex column, gap 0
- Each item is **159.25px** tall (637 / 4)
- Item internals:
  - Icon wrapper: **32x32**, borderRadius **4px**, transparent background, at x=**814**
    (i.e. 40px padding inside the column)
  - Icon: **18x18**, centred in the wrapper
  - Title: starts at x=**858** (= 814 + 32 + 12 gap) — Geist **18px / 500**,
    lineHeight **21.6px**, color `#020224`
  - Icon and title sit on one row: `flex; align-items: center; gap: 12px`
  - Description: starts at x=**814** (aligned with the **icon**, not the title),
    width **400px** — Inter **14px / 400**, lineHeight **19.6px**, color `#515154`
  - Gap between the title row and the description: **~13px**
- First title baseline sits 45px below the body top.

### Stats row
- 1233x76; padding `0 40px`; flex row; **column-gap 24px**, row-gap 40px; 4 equal cells
- Each cell is **270px** wide (4 x 270 + 3 x 24 = 1152 ≈ 1153) and **centre-aligned**
- **Value:** Geist **40px / 500**, lineHeight **48px**, letterSpacing **-1.6px**, color `#020224`
- **Label:** Inter **14px / 500**, lineHeight **19.6px**, color `#515154`
- Gap between value and label: **8px**

## States & Behaviors
None. Section fades up on enter.

## Assets
- `/images/teams/process-diagram.png` — displayed 678x637
- Alt: "Diagram illustrating various types of business processes, including operational, management, and support processes."
- Icons from `@/components/icons`, in order:
  `AiAssistantIcon`, `AnalyticsIcon`, `UsersIcon`, `OperationsIcon` — 18px, `currentColor` at `#020224`

## Text Content (verbatim)

**Header**
- h2: `One platform. Built for every team`
- p: `From product to growth, unify workflows, automate processes, and move faster your business with AI.`

**Use cases**
1. `Product & engineering` — `Ship faster with AI-assisted workflows and smarter seamless execution for high-growth modern teams.`
2. `Marketing & growth` — `Turn data into actionable insights and build driving scalable growth systems with AI-powered intelligence.`
3. `Sales & CRM` — `Manage pipelines, automate follow-ups, and accelerate high-value deals efficiently across your sales workflow.`
4. `Operations & automation` — `Streamline processes and optimize operations without manual overhead using AI-driven automation.`

**Stats**
1. `10X` — `Faster execution`
2. `50M+` — `Workflows processed`
3. `90%` — `Workstream reduced`
4. `24/7` — `Automated execution`

## Responsive Behavior
- **>=1280px:** as specified (678 image + 555 list, 4 stats in a row).
- **768–1279px:** image and list become `1fr 1fr`; list padding 24px; stats stay 4-up
  but value drops to 32px / lineHeight 38.4px.
- **<768px:** single column — image first (full width, height auto), then the 4 use
  cases stacked with 32px gaps; stats become a **2x2 grid** (row-gap 40px is already
  specified for exactly this), value 32px. Section height auto.
- **Breakpoint:** **768px**.
