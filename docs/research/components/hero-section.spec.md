# HeroSection Specification

## Overview
- **Target file:** `src/components/HeroSection.tsx`
- **Interaction model:** **time-driven** tab carousel (auto-advance) with a per-tab
  progress bar; tabs are also clickable.

## DOM Structure
```
section (w full, bg #fff, h 1398)
├── div  (copy stack: flex column, items-center, gap 16, w 1153)
│   ├── a.pill      "Meet the faster workflow, now with AI  ›"
│   ├── h1          "Build, launch & scale your business with AI"
│   ├── p           subcopy
│   └── div         CTA row: "Start for free" + "Watch demo"
└── div  (media block, w 1233)
    ├── div.tabs    display:grid, 4 x 308px
    └── div.panel   bg #fafafa, padding 40 → image 1153x802, radius 12, overflow clip
```

## Vertical rhythm (absolute page-y; section starts at y=68)
| Element | Top y | Height | Gap to next |
| --- | --- | --- | --- |
| pill | 148 | 28 | 24 |
| h1 | 200 | 115 | 16 |
| subcopy | 331 | 51 | 40 |
| CTA row | 422 | 36 | 52 |
| tab strip | 510 | 74 | 0 |
| media panel | 584 | 882 | — |

Section top padding is **80px** (148 − 68). The media panel runs to the section's
bottom edge.

## Computed Styles (exact values)

### Section
- backgroundColor `#fff`; padding 0; width 100%

### Eyebrow pill (two nested elements — outer ring, inner fill)
- Outer `<a>`: 262x28; backgroundColor **`#e6e6eb`**; borderRadius **30px**; padding **1px**; display flex
- Inner `<div>`: 260x26; backgroundColor **`#fff`**; borderRadius **30px**; padding `4px 14px 4px 16px`; display flex; gap **6px**
- Label: Inter **12px / 500**, lineHeight 18px, color `#020224`
- Trailing chevron-right ~12px, colour `#020224`

### h1
- Geist **48px / 500**, lineHeight **57.6px**, letterSpacing **-1.92px**, color `#020224`
- textAlign center; measured width 580px (wraps to 2 lines) — set `max-width: 580px`

### Subcopy
- Inter **16px / 400**, lineHeight **25.6px**, letterSpacing normal, color **`#515154`**
- textAlign center; width 515px → `max-width: 520px`

### CTA row
- Two buttons side by side, gap **12px**, both height **36px**, borderRadius **6px**,
  label Inter **14px / 500**
- **"Start for free"** — 134x36; backgroundColor `#000014`; color `#fff`; padding `8px 16px`; no border
- **"Watch demo"** — 134x36; backgroundColor `#fff`; color `#020224`; padding `8px 16px 8px 12px`;
  gap 6px; leading play icon 16px (`PlayIcon` from `icons.tsx`, pass `filled`).
  It reads as a bordered/ghost button against the white page — give it
  `border: 1px solid #e6e6eb`.

### Tab strip
- Container: width **1233px**, height **74px**, `display: grid; grid-template-columns: repeat(4, 1fr)` (each 308.3px), gap 0
- Each tab: 308x74; padding **24px 40px**; label Inter **16px / 500**
- **Active tab:** backgroundColor **`#fafafa`**, label colour **`#020224`**
- **Inactive tab:** backgroundColor **`#fff`**, label colour **`#515154`**
- The active tab's `#fafafa` is the same fill as the panel below, so the active
  tab visually merges with the media panel.

### Progress bar (active tab only — inactive tabs render no track)
- Sits at the **bottom edge** of the tab, full tab width
- Track: height **2px**, width 308.3px, backgroundColor **`#e6e6eb`**
- Fill: height **2px**, backgroundColor **`#020224`**, width animates **0 → 100%**
  across the slide duration, then the carousel advances.

### Media panel
- Outer: 1233x882; backgroundColor **`#fafafa`**; padding **40px**
- Image wrapper: 1153x802; borderRadius **12px**; overflow: clip; no border, no shadow
- `<img>`: 1153x802; objectFit **contain**

## States & Behaviors

### Auto-advance (time-driven)
- **Trigger:** a timer; all four slides crossfade in the same stacked position.
- **State A:** inactive slide wrapper `opacity: 0`
- **State B:** active slide wrapper `opacity: 1`
- **Transition:** opacity fade — use **400ms ease** (the site's `transition` shorthand
  resolved to `all`, so exact duration was not recoverable).
- **Duration per slide:** the progress bar was frozen at 4.4/308px so the interval
  could not be measured. Use **5000ms**, and drive the progress bar off the same
  constant so the two always agree.
- Pause the timer while the section is out of view and on `prefers-reduced-motion`
  (in which case show slide 1 statically and hide the progress fill animation).

### Click to select
- Clicking a tab activates that slide immediately and restarts the timer.
  (Assumption — see BEHAVIORS.md "Open questions".)

### Entrance
- The copy stack fades up on load (`opacity 0→1`, `translateY(10px)→0`).

## Per-State Content
All four share the same layout; only the label + image change.

| # | Tab label | Image | Alt |
| --- | --- | --- | --- |
| 1 | `AI assistant` | `/images/hero/ai-assistant.png` | Website dashboard displaying a list of items with various details and options for user interaction. |
| 2 | `Workflows` | `/images/hero/workflows.png` | A website dashboard displaying various items organized in different sections and categories for user navigation. |
| 3 | `Analytics` | `/images/hero/analytics.png` | A dashboard displaying various items, including charts, graphs, and data metrics for analysis and monitoring. |
| 4 | `Collaboration` | `/images/hero/collaboration.png` | Dashboard of a chat app displaying conversation threads, user profiles, and message input area. |

## Assets
- 4 hero screenshots above (already downloaded, 1153x802 display size)
- `PlayIcon` from `src/components/icons.tsx`
- Chevron-right for the pill — `lucide-react` `ChevronRight` at 12px

## Text Content (verbatim)
- Pill: `Meet the faster workflow, now with AI`
- H1: `Build, launch & scale your business with AI`
- Sub: `Replace manual work with intelligent automation, real-time insights, and tools that scale your startup powered by AI.`
- Buttons: `Start for free` · `Watch demo`
- Tabs: `AI assistant` · `Workflows` · `Analytics` · `Collaboration`

## Responsive Behavior
- **Desktop (1440px):** as above; content column 1233px, page gutter 96px.
- **Tablet (768px):** gutter drops to 24–32px; h1 scales to ~36px/43.2px with
  letterSpacing -0.72px; the 4-up tab grid becomes a horizontally scrollable row
  (or 2x2); media panel padding 40 → 24.
- **Mobile (390px):** single column, h1 ~32px/38.4px, buttons stack full-width,
  tab strip scrolls horizontally, media panel padding → 16, image radius stays 12.
- **Breakpoint:** major layout change at **1024px**, type scale steps at **768px**.
