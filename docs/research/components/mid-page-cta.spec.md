# MidPageCta Specification (S5)

## Overview
- **Target file:** `src/components/MidPageCta.tsx`
- **Interaction model:** static

## Structure
```
section 1425x1051 (bg #fff)
└── div padding 0 96px
    └── div 1233x1051, padding 80px 0 0, flex column, gap 60px
        ├── header 1233x221, padding 0 40px, flex column, gap 32px   (CENTRED)
        │   ├── div (h2 + p, flex column, gap 16px)
        │   └── a  "Start for free"
        └── panel 1233x690, padding 60px 40px 80px, bg #fafafa, flex
            └── img 1153x550
```

## Computed Styles

### Header (centred)
- padding `0 40px`; flex column; **gap 32px**; align-items center; height 221px
- Inner text block: flex column, **gap 16px**
- **h2:** Geist **36px / 500**, lineHeight **43.2px**, letterSpacing **-0.72px**,
  color `#020224`, text-align center, measured width **440px** (2 lines)
- **p:** Inter **16px / 400**, lineHeight **25.6px**, color `#515154`,
  text-align center, measured width **440px** (2 lines)
- **Button "Start for free":** **117x36**; backgroundColor **`#000014`**; color `#fff`;
  borderRadius **6px**; padding **8px 16px**; label Inter **14px / 500**; horizontally centred

### Panel
- 1233x690; backgroundColor **`#fafafa`**; padding **`60px 40px 80px`**
- **borderRadius: 0** — unlike the hero panel, this one is square
- Image: **1153x550**, `object-fit: contain`, **no border-radius**, wrapper `overflow: clip`,
  no border, no shadow
- 60 + 550 + 80 = 690 ✓

## States & Behaviors
None beyond the shared fade-up on enter. Button hover not measurable — use
`#000014 → #1a1a2e`, `transition-colors duration-150`.

## Assets
- `/images/cta/laptop-dashboard.png` — displayed 1153x550
- Alt: "A laptop displaying a dashboard interface with various metrics and data visualizations on the screen."

## Text Content (verbatim)
- h2: `Everything you need to run your business, in one place`
  (the live DOM has a trailing space — trim it)
- p: `From automation to insights, explore how teams use AI to build faster and scale smarter.`
- Button: `Start for free`

## Responsive Behavior
- **>=1280px:** as specified.
- **768–1279px:** panel padding → `40px 24px 56px`; image scales with the container.
- **<768px:** header padding → `0 24px`; h2 → 28px / 33.6px / -0.56px; button stays
  auto-width and centred; panel padding → `32px 16px 40px`. Section height auto.
- **Breakpoint:** **768px**.
