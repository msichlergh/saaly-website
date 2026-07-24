# SiteHeader Specification

## Overview
- **Target file:** `src/components/SiteHeader.tsx`
- **Interaction model:** static (always fixed; verified no change between scrollY 0 and 1600)

## DOM Structure
```
div.fixed(top:0, z-9)
└── header (h 68, bg #fff, flex, center)
    └── div (max-w 1440, px 96, flex-1)
        └── div (w 1233, px 40, py 16, flex, gap 16)
            ├── div (flex-1, flex, items-center, gap 32)   ← logo + nav
            │   ├── a  (logo, flex, gap 6)
            │   │   ├── div 20x20  ← masked SVG mark, bg #020224
            │   │   └── p "Saaly"
            │   └── nav (flex, gap 12)
            │       └── 4 items
            └── div (w 119, flex, gap 12)                  ← "Book a demo"
```

## Computed Styles (exact, from getComputedStyle)

### Fixed wrapper
- position: fixed; top: 0; left: 0; right: 0; zIndex: 9
- height: 67.6px (treat as **68px**); width: 100%

### header
- backgroundColor: `#fff`
- height: 67.6px; display: flex; justifyContent: center; alignItems: center
- **borderBottom: none; boxShadow: none** — the header has no divider

### Inner container
- maxWidth: **1440px**; padding: `0 96px`; flex: 1 0 0
- Inner row: width 1233px; padding: `16px 40px`; display: flex; alignItems: center; gap: 16px

### Left group (logo + nav)
- display: flex; alignItems: center; gap: **32px**; flex: 1 0 0; height 35.6px

### Logo
- `<a>`: 78x24; display: flex; alignItems: center; gap: **6px**
- Mark: **20x20**, `backgroundColor: #020224`, shape applied via `mask-image`.
  Use the `SaalyMark` component (see Assets) — it is 4 rounded diamonds on a
  24x24 viewBox, rendered at 20x20.
- Wordmark `<p>` "Saaly": Geist, **20px / 500**, lineHeight 24px, color `#020224`

### Nav
- `<nav>`: display: flex; alignItems: center; gap: **12px**
- Each item: padding `8px 12px`; borderRadius **6px**; display flex; alignItems center; gap 6px;
  background transparent
- Labels: Inter, **14px / 500**, lineHeight 19.6px, color **`#515154`**
- Item widths: Product 92.5 (with chevron), Pricing 70.8, Resources 110.5 (with chevron), About 64.2
- "Product" and "Resources" carry a trailing chevron-down (~12px, currentColor).
  "Pricing" and "About" are plain links.

### "Book a demo" button
- 119x36; backgroundColor **`#000014`**; color `#fff`; borderRadius **6px**
- padding `8px 16px`; border: none
- Label: Inter **14px / 500**

## States & Behaviors
- **Scroll:** none. Computed styles are identical at scrollY 0 and scrollY 1600.
- **Hover (not directly measurable — page event loop was frozen):** apply a
  restrained, conventional treatment consistent with the design — nav labels
  `#515154 → #020224` and the button `#000014 → #1a1a2e`, both
  `transition: colors 150ms ease`. Flagged as an assumption in BEHAVIORS.md.

## Per-State Content
N/A — single state.

## Assets
- Logo mark: create `src/components/Logo.tsx` exporting `SaalyMark`, viewBox `0 0 24 24`,
  single path, `fill="currentColor"`, wrapper coloured `#020224`:
  ```
  M 10.574 0.591 C 11.361 -0.197 12.639 -0.197 13.426 0.591 L 16.278 3.443 C 17.066 4.231 17.066 5.508 16.278 6.295 L 13.426 9.148 C 12.639 9.935 11.361 9.935 10.574 9.148 L 7.722 6.295 C 6.934 5.508 6.934 4.231 7.722 3.443 Z M 17.705 7.722 C 18.492 6.934 19.769 6.934 20.557 7.722 L 23.409 10.574 C 24.197 11.361 24.197 12.639 23.409 13.426 L 20.557 16.278 C 19.769 17.066 18.492 17.066 17.705 16.278 L 14.852 13.426 C 14.065 12.639 14.065 11.361 14.852 10.574 Z M 3.443 7.722 C 4.231 6.934 5.508 6.934 6.295 7.722 L 9.148 10.574 C 9.935 11.361 9.935 12.639 9.148 13.426 L 6.295 16.278 C 5.508 17.066 4.231 17.066 3.443 16.278 L 0.591 13.426 C -0.197 12.639 -0.197 11.361 0.591 10.574 Z M 10.574 14.852 C 11.361 14.065 12.639 14.065 13.426 14.852 L 16.278 17.705 C 17.066 18.492 17.066 19.769 16.278 20.557 L 13.426 23.409 C 12.639 24.197 11.361 24.197 10.574 23.409 L 7.722 20.557 C 6.934 19.769 6.934 18.492 7.722 17.705 Z
  ```
- Chevron: use `lucide-react`'s `ChevronDown` at 12px — the original's is a plain
  chevron and lucide matches it closely.

## Text Content (verbatim)
- Logo: `Saaly`
- Nav: `Product` · `Pricing` · `Resources` · `About`
- Button: `Book a demo`

## Responsive Behavior
- **Desktop (1440px):** as specified above.
- **Tablet (768px) / Mobile (390px):** the 96px gutter must reduce (use `px-6`
  under 1024px) and the `nav` + "Book a demo" collapse behind a hamburger that
  opens a simple vertical menu panel. The original's mobile menu could not be
  opened for extraction, so keep the mobile panel minimal and conventional:
  white sheet, the four links stacked at Inter 16/500, and the dark
  "Book a demo" button full-width beneath them.
- **Breakpoint:** switch at **1024px**.
