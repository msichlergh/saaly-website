# FeatureShowcase Specification (S4)

## Overview
- **Target file:** `src/components/FeatureShowcase.tsx`
- **Interaction model:** static — 4 stacked rows that alternate sides. Not a tab set.

## Structure
```
section 1425x2094 (bg #fff)
└── div padding 0 96px
    └── div 1233x2094, padding 80px 0 0, flex column, gap 60px
        ├── header 1233x154, padding 0 40px, flex column, gap 16px  (CENTRED)
        └── rows   1233x1800, flex column, gap 0   → 4 rows x 450px
```

## Header (centred — differs from S3, which is also centred; confirm both)
- **h2:** `Everything you need to build & scale with AI` — Geist **36px / 500**,
  lineHeight **43.2px**, letterSpacing **-0.72px**, color `#020224`, **text-align center**,
  measured width 390px (2 lines)
- **p:** Inter **16px / 400**, lineHeight **25.6px**, color `#515154`, **text-align center**,
  measured width 430px (2 lines)

## Rows — 1233 x 450 each, `display: flex`, gap 0
Rows **alternate**:

| Row | Text side | Text x | Image side | Image x |
| --- | --- | --- | --- | --- |
| 1 AI assistant | left | 136 | right | 713 |
| 2 Intelligent automation | right | 753 | left | 96 |
| 3 Real-time insights | left | 136 | right | 713 |
| 4 Team collaboration | right | 753 | left | 96 |

Section content box starts at x=96. So:
- **Text column: 537px wide**, with **40px** padding on its outer side
  (left rows: starts at 96+40; right rows: starts at 96+617+40 = 753)
- **Image: 617x450**, `object-fit: contain`, flush to its edge (no padding on the image side)
- 537 + 617 = 1154, +40 padding + ~39 slack = 1233
- The text block is **vertically centred** in the 450px row.

### Text block (top to bottom)
1. **Title** — Geist **18px / 500**, lineHeight **21.6px**, color `#020224`
2. **~7px gap**, then **description** — Inter **14px / 400**, lineHeight **19.6px**, color `#515154`
3. **~32px gap**, then the **bullet list**
4. **~32px gap**, then the **CTA**

### Bullets
- Each bullet: `display: flex; flex-direction: row; gap: 12px; align-items: center`, height 20px
- Marker: a **4x4px** dot, `border-radius: 5px` (fully round), backgroundColor **`#515154`**,
  centred inside a **6px**-wide box → text begins 18px in from the block's left edge
- Bullet label: Inter **14px / 400**, lineHeight **19.6px**, color `#515154`
- Gap between bullets: **6px** (26px pitch − 20px height)

### CTA — "Explore product"
- **138x36**; backgroundColor **`#f7f7f7`**; borderRadius **6px**; padding **8px 16px**; no border
- Label: Inter **14px / 500**, color **`#020224`**
- Aligned to the text column's left edge (x=136 / x=753)

## States & Behaviors
No interactive state. Each row fades up on enter (shared `.reveal`).
Hover on the CTA was not measurable — use a restrained `#f7f7f7 → #e6e6eb`,
`transition-colors duration-150`.

## Content (verbatim)

**Header**
- h2: `Everything you need to build & scale with AI`
- p: `AI-driven tools to streamline tasks, generate insights, and boost your team’s new levels of productivity.`
  (note the typographic apostrophe in `team’s`)

**Row 1 — image right** · `/images/features/ai-assistant.png`
- Title: `AI assistant`
- Desc: `Work faster with an AI that deeply understands your business`
- Bullets: `Natural language commands` · `Workflows & insights generation` · `Context retention`
- Alt: "Screenshot of the help page for David, displaying FAQs and support options for user assistance."

**Row 2 — image left** · `/images/features/intelligent-automation.png`
- Title: `Intelligent automation`
- Desc: `Automate workflows without complexity or manual effort`
- Bullets: `Workflow builder` · `Trigger-based actions` · `Cross-tool integration logic`
- Alt: "Screenshot showing the steps to create a new task in a project management application interface."

**Row 3 — image right** · `/images/features/real-time-insights.png`
- Title: `Real-time insights`
- Desc: `Turn data into decisions, instantly with real-time insights`
- Bullets: `Live data dashboards` · `Custom report builder` · `Data aggregation engine`
- Alt: "Screenshot of a performance tracking app displaying key metrics and analytics for a company's financial performance."

**Row 4 — image left** · `/images/features/team-collaboration.png`
- Title: `Team collaboration`
- Desc: `Work together in real time, without friction and delays`
- Bullets: `Shared workspaces` · `Real-time editing & updates` · `Task & workflow management`
- Alt: "Diagram illustrating individuals linked to a project, showcasing their roles and connections within the team structure."

All four CTAs read `Explore product`, href `#`.

## Responsive Behavior
- **>=1280px:** as specified.
- **768–1279px:** row becomes fluid — text column and image share the width
  (`grid-cols-2`), image height auto; row height auto (drop the fixed 450px).
- **<768px:** single column, **image first then text for every row** (drop the
  alternation so the rhythm stays consistent), image full-width height auto,
  text padding 0, 40px gap between rows, h2 → 28px / 33.6px / -0.56px.
- **Breakpoint:** stack at **768px**; alternation only applies at >=768px.
