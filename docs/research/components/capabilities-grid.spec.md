# CapabilitiesGrid Specification (S7)

## Overview
- **Target file:** `src/components/CapabilitiesGrid.tsx`
- **Interaction model:** static

## Structure
```
section 1425x2689 (bg #fff)
└── div padding 0 96px
    └── div 1233x2689, padding 80px 0 0, flex column, gap 60px
        ├── header 1233x154, padding 0 40px, flex column, gap 16px — CENTRED
        └── grid   1233x2395, display grid,
                   grid-template-columns: 616.5px 616.5px, gap 0, 6 cards
```

Cards **1** and **6** span **both columns**; cards 2–5 are half width.

| # | Title | Span | Image | Image box | Image x |
| --- | --- | --- | --- | --- | --- |
| 1 | Context-aware AI | 2 cols | context-aware-ai.png | 1233x450 | 96 |
| 2 | Visual workflow builder | 1 col | visual-workflow-builder.png | 617x450 | 96 |
| 3 | Real-time collaboration | 1 col | real-time-collaboration.png | 617x450 | 713 |
| 4 | Deep integrations & API | 1 col | deep-integrations.png | 617x450 | 96 |
| 5 | Enterprise-grade security | 1 col | enterprise-security.png | 617x450 | 713 |
| 6 | Advanced analytics | 2 cols | advanced-analytics.png | 1233x450 | 96 |

## Card anatomy (measured on card 1)
```
image  (full-bleed inside the cell, height 450, NO padding, NO radius)
40px gap
title
~7px gap
description
40px bottom padding
```
Total card height ≈ **598px** (450 + 40 + 21.6 + 7.4 + 39.2 + 40).

- **Image:** fills the full cell width — 617px for half cards, 1233px for wide cards.
  It is **not** inset. Height 450px.
- **Title:** Geist **18px / 500**, lineHeight **21.6px**, color `#020224`.
  Inset **40px** from the cell edge (x=136 in col 1, x=753 in col 2).
  Available width 537px (half) / 1153px (wide).
- **Description:** Inter **14px / 400**, lineHeight **19.6px**, color `#515154`,
  **max-width 400px** (on both half and wide cards — do not let it run the full width).
  Same 40px inset as the title.

## Header (centred)
- **h2:** `Powerful capabilities behind every workflow` — Geist **36px / 500**,
  lineHeight 43.2px, letterSpacing **-0.72px**, color `#020224`, centred, width 390px
- **p:** Inter **16px / 400**, lineHeight 25.6px, color `#515154`, centred, width 440px

## States & Behaviors
None. Cards fade up on enter.

## Content (verbatim)

**Header**
- h2: `Powerful capabilities behind every workflow`
- p: `From AI-driven execution to real-time data orchestration, together to power faster, smarter operations.`

**Cards**
1. `Context-aware AI` — `Understand data, users, and workflows to take intelligent automated actions in real time across the systems.`
   · `/images/capabilities/context-aware-ai.png` · alt "Screenshot of a mind map illustrating various types of information and their connections."
2. `Visual workflow builder` — `Design, automate, and manage complex processes without writing any code.`
   · `/images/capabilities/visual-workflow-builder.png` · alt "Visual representation of data flow, highlighting different data types and their relationships within the system."
3. `Real-time collaboration` — `Work across teams with shared context and live updates in a unified workspace.`
   · `/images/capabilities/real-time-collaboration.png` · alt "A circle containing the words \"product\" and \"market\" positioned opposite each other."
4. `Deep integrations & API` — `Connect your stack and unify data across systems in real time with reliability.`
   · `/images/capabilities/deep-integrations.png` · alt "Black and white image featuring a prominent circle surrounding the central subject."
5. `Enterprise-grade security` — `Advanced protection, compliance, and scalable infrastructure built in by design.`
   · `/images/capabilities/enterprise-security.png` · alt "A white and blue icon featuring a padlock, symbolizing security and protection."
6. `Advanced analytics` — `Leverage powerful insights to track performance, forecast trends, and make data-driven decisions.`
   · `/images/capabilities/advanced-analytics.png` · alt "A smart watch featuring a dashboard that presents different health and fitness data readings."

## Responsive Behavior
- **>=1280px:** 2 columns; cards 1 and 6 span both.
- **768–1279px:** still 2 fluid columns (`1fr 1fr`), cards 1 and 6 keep `span 2`;
  image height auto rather than a fixed 450px.
- **<768px:** single column — every card full width, `span 1`; image height auto;
  text inset 0; 40px gap between cards; h2 → 28px / 33.6px / -0.56px.
- **Breakpoint:** **768px**.
