# Testimonials Specification (S11)

## Overview
- **Target file:** `src/components/Testimonials.tsx`
- **Interaction model:** **time-driven carousel** — one quote visible at a time

## Evidence
All three quotes render at the **same coordinates** (x=363, y=13438, width 700), stacked on
top of each other. A section only 528px tall cannot show three 36px quotes at once, so this
is a rotating carousel, not a 3-up row. (Exactly which quote is active could not be read —
the page's animation loop was frozen — so treat quote 1 as the initial slide.)

## Structure
```
section 1425x528 (y 13302, bg #fff)
└── div padding 0 96px
    └── div 1233x528, padding 80px 40px, flex column, position relative
        ├── div 1233x528 absolute — "Background Pattern"
        └── div 1153x368 relative — the quote stack
```

## Background pattern
- An absolutely positioned layer covering the full 1233x528 section box
- Tiled from `/images/testimonial-pattern.svg` — a **96x96** SVG of small **4px-radius dots**
  in **`#D6D6DD`**, laid out at the tile's quarter points
- `background-repeat: repeat; background-size: 96px 96px`
- Sits **behind** the quote (z-index below), and the quote text must stay fully legible.
  Fade the pattern toward the centre (a radial white mask) if it competes with the text.

## Quote block (1153x368, centred)
- **Quote:** Geist **36px / 500**, lineHeight ~43.2px, color `#020224`,
  **width 700px**, horizontally centred (x=363 → centre 713 = container centre)
- **Name:** Inter **16px / 500**, color `#020224`, centred, at y=13635
- **Role:** Inter **12px / 400**, color `#515154`, centred, at y=13664 (8px below the name)
- Vertical rhythm: quote top y=13438, name y=13635 → the quote block is ~197px tall
  (up to 4 lines at 43.2px), then the attribution.

## Content (verbatim — note the typographic quote marks and apostrophes)
1. `“We automated workflows that took hours every week. The impact was immediate. Now, our team focuses on growth, not repetitive work.”`
   — `Sarah Chen` · `Head of Operations, EasyTax`
2. `“Everything we need lives in one place now. From data to workflows to insights it finally feels like our tools are working together, not against us.”`
   — `Daniel Ross` · `Founder, Clandestine`
3. `“The AI isn’t just a feature it’s built into everything. It helps us make faster decisions and gives us insights we didn’t even know we needed this.”`
   — `Alex Carter` · `Product Lead, kintsugi`

## Behavior
- Auto-advance every **6000ms**, crossfading (opacity 0 → 1, ~400ms ease).
- Pause when off-screen; `prefers-reduced-motion` → show quote 1 statically.
- Interval not measurable on the live site (frozen rAF) — flagged in BEHAVIORS.md.
- Because all three slides occupy the same box, give the stack a fixed min-height so the
  section does not jump between quotes of different lengths.

## Responsive Behavior
- **>=1024px:** quote width 700px, 36px type.
- **768–1023px:** quote max-width 90%, 28px / lineHeight 33.6px.
- **<768px:** quote 22px / lineHeight 30.8px, padding 24px, min-height recalculated.
  Section height auto.
