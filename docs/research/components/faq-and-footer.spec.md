# FaqSection (S13) + SiteFooter Specification

---

# FaqSection

## Overview
- **Target file:** `src/components/FaqSection.tsx`
- **Interaction model:** **click-driven accordion**. Item 1 is **open on load**.

## Structure — a two-column row, NOT a centred stack
```
section 1425x655 (y 14813)
└── div padding 0 96px
    └── div 1233x655, padding 80px 40px, display flex, flex-direction ROW, gap 60px
        ├── header    547x154 at x=136  (left, LEFT-ALIGNED)
        └── accordion 547x495 at x=743, padding 8px 0 0
```
547 + 60 + 547 = 1154 ✓

## Header (left column, left-aligned — unlike most sections, this one is NOT centred)
- **h2:** `Frequently asked questions` — Geist **36px / 500**, lineHeight 43.2px,
  letterSpacing -0.72px, color `#020224`, width 270px
- **p:** Inter **16px / 400**, lineHeight 25.6px, color `#515154`, width 410px
- Gap between them: 16px

## Accordion items
- Width **547px**, padding **24px**, borderRadius **8px**, transparent background, **no border**
- **Closed height: 70px** (24 + 22 question row + 24)
- **Open height: 144px** (24 + 22 + 16 gap + ~58 answer + 24)
- **Question:** Geist **18px / 500**, lineHeight 21.6px, color `#020224`
- **Answer:** Inter **14px / 400**, lineHeight 19.6px, color `#515154`, width **490px**,
  starting 16px below the question
- **Icon** at the row's right edge, **20px**:
  - open → `MinusIcon`, closed → `PlusIcon` (both from `@/components/icons`; they are
    box-with-line glyphs, not bare +/−)
- Animate open/close height + the icon swap, ~250ms ease.
- Only one item open at a time (item 1 open initially).

## FAQ content (verbatim)
1. `How long does it take to get started?` — `You can get started in minutes. Simply connect your tools, set up your workspace, and begin building workflows right away no complex setup required. Fast and simple.`
2. `Do I need technical skills to use this?` — `No. The platform is designed to be intuitive and easy to use, even for non-technical teams. You can create workflows, automate tasks, and use AI features without writing single line of code.`
3. `Can I integrate with my existing tools?` — `Yes. You can connect with popular tools like Slack, Notion, Google Drive, and more. We also provide API and webhook support for any type of custom integrations.`
4. `Is my data secure?` — `Yes. We use industry-standard security practices, including encryption, role-based access control, and reliable infrastructure to keep your data safe and secure.`
5. `Can I change or cancel anytime later?` — `Absolutely. You can upgrade, downgrade, or cancel your plan at any time. There are no long-term commitments or hidden fees.`

**Header**
- h2: `Frequently asked questions`
- p: `Everything you need to know to get started, integrate your tools, and scale with confidence.`

## Responsive
- **>=1024px:** two columns as specified.
- **<1024px:** stack — header above, accordion below, both full width, 40px gap.
- **<768px:** h2 → 28px / 33.6px / -0.56px; item padding 16px. Section height auto.

---

# SiteFooter

## Overview
- **Target file:** `src/components/SiteFooter.tsx`
- **Interaction model:** static (plus a newsletter form that does not submit anywhere)

## Structure
```
footer 1425x468 (y 15849, bg #fff)
└── div padding 0 96px
    └── div 1233x468, padding 80px 40px, flex column, gap 80px
        ├── row 1  1153x196, flex row, gap 40px
        │   ├── brand block (logo, tagline, newsletter)
        │   └── link columns: "Company" at x=828, "Legal" at x=1070
        └── row 2  1153x32, flex row, gap 24px
            ├── copyright (left)
            └── 4 social icons (right)
```

## Row 1 — brand block (starts x=136)
- Logo: `SaalyMark` 20x20 in `#020224` + wordmark `Saaly` — Geist **20px / 500**, color `#020224`
  (mark at x=136, wordmark at x=162 → 6px gap). Reuse `SaalyMark` from `src/components/Logo.tsx`.
- Tagline (y=15965): `Build, automate, and scale your business with AI everything in one platform.`
  — Inter **14px / 400**, color `#515154`
- Newsletter label (y=16044): `Stay updated with our newsletter` — Inter **16px / 500**, color `#020224`
- Below it: an email input plus a **32x32** submit button, borderRadius **4px**, holding a
  small arrow icon. The live input could not be measured (Framer form) — style it to match the
  page: white fill, `1px solid #e6e6eb`, radius 6px, height 40px, placeholder Inter 14px `#9c9c9c`.
  The form must not navigate; `preventDefault` on submit.

## Row 1 — link columns
- Column heading: Geist **18px / 500**, color `#020224`
- Links: Inter **14px / 500**, color `#515154`, **~31.5px** row pitch
- **Company** (x=828): `About`, `Pricing`, `Blog`, `Career`, `Changelog`
  - `Career` carries a **`Hiring`** badge to its right (x=887): Inter **12px / 500** in **white**
    → filled pill, use **`#3c6cf0`**, radius ~4px, padding ~2px 6px
- **Legal** (x=1070): `Privacy policy`, `Terms of Service`, `Cookies policy`
- Hover: `#515154 → #020224`, `transition-colors duration-150`

## Row 2
- Copyright (x=136): `@ Saaly Inc. 2026 all rights reserved` — Inter **14px / 400**, color `#515154`
  (note: a literal `@`, not `©`)
- 4 social icons, **18px**, right-aligned, from `@/components/icons`:
  `SocialXIcon`, `SocialLinkedInIcon`, `SocialInstagramIcon`, `SocialYouTubeIcon`,
  colour `#515154`, hover `#020224`. Give each an `aria-label`.

## Responsive
- **>=1024px:** as specified.
- **768–1023px:** brand block full width on top, the two link columns side by side below, gap 40px.
- **<768px:** everything stacked, 40px gaps; row 2 stacks the copyright above the social row,
  both left-aligned; padding 40px 24px. Footer height auto.
