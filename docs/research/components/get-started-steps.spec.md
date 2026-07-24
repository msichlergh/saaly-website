# GetStartedSteps Specification (S9)

## Overview
- **Target file:** `src/components/GetStartedSteps.tsx`
- **Interaction model:** **SCROLL-DRIVEN**. Not tabs, not clicks. This is the one section
  where getting the model wrong means a rewrite.

## Structure
```
section 1425x2700 (y 9957)
└── div padding 0 96px
    └── div 1233x2700, display flex, flex-direction ROW, gap 0, position relative
        ├── LEFT  555x900  position: sticky; top: 0; padding 148px 40px 80px; flex column
        └── RIGHT 678x2700 background #fafafa, flex column
            ├── child 0: 678x900 sticky top:0        (holds step 1's frame)
            ├── child 1: 678x900 absolute top:0      → step 1 image
            ├── child 2: 678x900 relative            → step 2 image
            └── child 3: 678x900 relative            → step 3 image
```

Section height 2700 = **3 steps x 900px** of scroll travel. The left column stays pinned
for the whole section while the right column's three 900px image panels scroll past it.

## Left column (sticky)
- 555px wide, **900px tall**, `position: sticky; top: 0`, padding **148px 40px 80px**
- **h2:** `Get started in minutes, not hours with AI` — Geist **36px / 500**, lineHeight 43.2px,
  letterSpacing **-0.72px**, color `#020224`, width 370px, left-aligned (starts at y=10105 = section top + 148)
- **p:** Inter **16px / 400**, lineHeight 25.6px, color `#515154`, width 340px
- **Step list** — 3 rows, pitch **~45.5px**, each an `<a href="./#how-it-work-N">`
  containing an Icon div + label:
  - **Active step:** label color **`#020224`**, and a **24px** icon is visible before it,
    so the label starts **24px further right** (x=160 vs x=136)
  - **Inactive steps:** label color **`#515154`**, icon collapsed to zero width (label at x=136)
  - Label type is the same for both: Geist **18px / 500**, lineHeight 21.6px
  - Animate the indent + colour change (`transition: all 300ms ease`) so the marker slides in.

## Right column
- 678px wide, background **`#fafafa`**
- Three image panels, each **678x900**, `object-fit: contain`
- Step 1's panel is pinned (sticky) and panels 2 and 3 scroll over it.

**Simplest faithful implementation:** render the right column as three stacked
`h-[900px]` panels in normal flow and let the left column be `sticky top-0`. Derive the
active step from scroll progress (an IntersectionObserver on each panel, or
`floor(scrollProgress * 3)`). Do not build click-to-switch tabs.

## Steps (verbatim)
1. `Connect your tools & data` — `/images/steps/connect-tools.png`
   alt "Flow diagram illustrating the sequential steps of a process, with arrows connecting each stage for clarity."
2. `Build workflows with AI` — `/images/steps/build-workflows.png`
   alt "Screenshot of a black screen displaying the word \"research\" in white text."
3. `Monitor, optimize, and scale` — `/images/steps/monitor-scale.png`
   alt "A dashboard displaying various graphs and numerical data for analysis and performance tracking."

**Header**
- h2: `Get started in minutes, not hours with AI`
- p: `Set up your data, build intelligent workflows, and automate operations in simple steps.`

## Responsive Behavior
- **>=1280px:** as specified — sticky left, scrolling right.
- **768–1279px:** keep the sticky behaviour but let the columns be fluid (`1fr 1fr`);
  panels drop to 700px tall and the sticky column height matches.
- **<768px:** **abandon the sticky mechanic entirely.** Render a single column: the heading,
  then each step as a plain block (label + image beneath it, image height auto), 40px apart,
  with every step in its "active" style. Sticky two-column scroll-jacking does not work on
  a phone.
- **Breakpoint:** **768px**.
