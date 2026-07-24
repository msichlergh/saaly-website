# FragmentationSection Specification (S3)

## Overview
- **Target file:** `src/components/FragmentationSection.tsx`
- **Interaction model:** static

## DOM Structure
```
section (1425x741, bg #fff)
└── div (padding 0 96px)
    └── div (1233x741, padding 80px 0 0, flex column, gap 60px)
        ├── div (1233x154, padding 0 40px, flex column, gap 16px)   ← header
        │   ├── h2
        │   └── p
        └── div (1233x447, display grid, grid-template-columns: 411px 411px 411px)
            ├── col 1 — 3 "problem" cards
            ├── col 2 — full-bleed image + caption
            └── col 3 — 3 "transformation" cards
```

## Computed Styles

### Section
- backgroundColor `#fff`; height 741px
- Outer padding `0 96px`; container width **1233px**, padding **`80px 0 0`**,
  flex column, gap **60px**

### Header block
- padding `0 40px`; flex column; gap **16px**; height 154px
- **h2:** `AI workflow without any fragmentation` — Geist **36px / 500**,
  lineHeight **43.2px**, letterSpacing **-0.72px**, color `#020224`.
  Measured width 340px → wraps to 2 lines. Left-aligned.
- **p:** Inter **16px / 400**, lineHeight **25.6px**, color `#515154`.
  Measured width 440px → wraps to 2 lines. Left-aligned.

### Grid
- `display: grid; grid-template-columns: repeat(3, 411px)`; **gap 0**; height 447px
- Total 1233px — the columns are flush, no gutters.

### Columns 1 and 3 — card stacks
- Each column is 411px wide, flex column, no padding on the column itself.
- Cards start **40px** below the grid top (first title at y=1958, grid at y=1918).
- Card pitch: **149px** (title tops at y 1958, 2107, 2256).
- Card text is **331px** wide inside the 411px column → **40px** horizontal
  padding on each side.
- **Card title:** Geist **18px / 500**, lineHeight **21.6px**, color `#020224`
- **Card description:** Inter **14px / 400**, lineHeight **19.6px**, color `#515154`
- Gap between title and description: **8px** (title top 1958 + 21.6 → desc top 1988)

### Column 2 — image + caption
- The image fills the whole cell: **411x447**, `object-fit: cover`
- Source: `/images/problem/document.png`
- Caption sits over the lower part of the image at y=2322 (≈404px down the cell):
  `Your problems → Transformation` — Inter **14px / 400**, lineHeight 19.6px,
  color **`#020224`**, measured width 363px, horizontally centred in the column.

## States & Behaviors
No interactive states. Section fades up on enter (shared `.reveal` utility).

## Per-State Content
N/A.

## Assets
- `/images/problem/document.png` (displayed 411x447)

## Text Content (verbatim)

**Header**
- h2: `AI workflow without any fragmentation`
- p: `Transform scattered data, manual tasks, and unclear insights into automation workflows with AI.`

**Column 1 — problems**
1. `Scattered workflows` — `Your data resides in different systems. Nothing connects properly.`
2. `Manual work everywhere` — `Repetitive tasks squander valuable hours each and every week.`
3. `No clear insights` — `You have data, but no clarity on how to leverage it effectively for impact.`

**Column 2 — caption**
- `Your problems → Transformation`

**Column 3 — transformations**
1. `Connected workflows` — `Bring all your tools, data, and processes into one unified place.`
2. `AI-powered automation` — `Automate tasks, workflows, and decisions without any complexity.`
3. `Real-time insights` — `Turn data into clear, actionable, and strategic intelligence instantly.`

Note: the trailing whitespace after each column-1 title on the live site is
incidental — trim it.

## Responsive Behavior
- **Desktop (>=1280px):** 3 columns at 411px as specified.
- **Tablet (768–1279px):** columns become fluid `1fr 1fr 1fr`; card padding
  reduces to 24px; h2 stays 36px.
- **Mobile (<768px):** single column in reading order — the 3 problem cards,
  then the image (full width, height auto, caption below it rather than
  overlaid), then the 3 transformation cards. Card padding 0; gap 32px between
  cards. h2 → 28px / lineHeight 33.6px / letterSpacing -0.56px.
- **Breakpoint:** collapse to one column at **768px**.
