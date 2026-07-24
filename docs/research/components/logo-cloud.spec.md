# LogoCloud Specification (S2)

## Overview
- **Target file:** `src/components/LogoCloud.tsx`
- **Interaction model:** static

## DOM Structure
```
section (1425x159, bg #fff, flex)
└── div (padding 0 96px, flex)
    └── div (1233x159, padding 60px 40px, flex, gap 32px)
        ├── div (170x39)   ← heading, wraps to 2 lines
        └── div (951x24, flex, gap 40px)  ← 8 logo marks
```

`170 + 32 + 951 = 1153` (= 1233 − 80px horizontal padding). The heading block is
fixed-width and the logo row takes the rest.

## Computed Styles

### Section
- backgroundColor `#fff`; height **159px**; display flex
- Outer padding `0 96px`; inner container width **1233px**, padding **60px 40px**

### Heading
- Text: `Trusted by 250+ teams building with Saaly`
- Inter **14px / 500**, lineHeight **19.6px**, color **`#515154`**
- textAlign **start** (left), measured width **170px** → wraps to 2 lines.
  Set `width: 170px` so the wrap matches.

### Logo row
- display flex; alignItems center; gap **40px**; height 24px; total width 951px
- Each mark: height **24px**, colour **`#515154`** (all 8 are flat, single-colour)
- Widths in order: **98, 130, 111, 128, 131, 93, 96, 83**

The originals are `<div>`s with `background-color: #515154` and a `mask-image`
of the mark. The extracted SVGs are in `public/images/logos/`; each has a
viewBox whose width matches the number above and a height of 24.

## States & Behaviors
None. No hover, no animation beyond the shared section fade-up on enter.

## Assets
`public/images/logos/cloud-1.svg` … `cloud-8.svg`, in that order (they already
match the widths listed above).

Render each with a CSS mask so the colour stays tokenised:
```
<span
  style={{ maskImage: `url(${src})`, WebkitMaskImage: `url(${src})`,
           maskRepeat: "no-repeat", maskSize: "contain" }}
  className="h-6 bg-muted-ink"
/>
```
with an explicit width per logo. (Using `<img>` would render them black — the
source SVGs have no fill of their own, which is why the site masks them.)

## Text Content (verbatim)
`Trusted by 250+ teams building with Saaly`

## Responsive Behavior
- **Desktop (1440px):** as above — heading left, 8 logos in one row.
- **Tablet (768px):** heading above the logos; logos wrap to 2 rows, gap 32px.
- **Mobile (390px):** heading centred above; logos in a 2-column wrapped grid,
  gap 24px, marks scaled to height 20px.
- **Breakpoint:** stack at **1024px**.
