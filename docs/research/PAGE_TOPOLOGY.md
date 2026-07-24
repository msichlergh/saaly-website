# Page Topology — saaly.framer.ai

Captured at 1440px viewport. Document height **16316px**. Page background is
`#fff` throughout; there is no dark section.

Content width: sections are full-bleed; the inner container is **1233px** wide
(hero media) / **1153px** (hero image), centred, with **96px** side gutters at
1440px.

## Layer stack

| Layer | Element | Notes |
| --- | --- | --- |
| z-top | Header | `position: fixed; top: 0`, height **68px**, full width, white |
| flow | `<main>` — 13 sections | normal document flow |
| flow | Footer | height **468px**, starts at y=15849 |

Excluded from the clone (Framer template chrome, not part of the design):
the "Create a free website with Framer" badge, the "Saaly Template / Preview
Package / $99" pill, and the cookie consent banner.

## Sections, in visual order

| # | Component | Top (px) | Height (px) | Interaction model |
| --- | --- | --- | --- | --- |
| — | `SiteHeader` | 0 (fixed) | 68 | static, always fixed |
| S1 | `HeroSection` | 68 | 1398 | **time-driven** tab carousel (4 slides, crossfade) |
| S2 | `LogoCloud` | 1466 | 159 | static |
| S3 | `FragmentationSection` | 1625 | 741 | static (3 problem cards → 3 transformation cards) |
| S4 | `FeatureShowcase` | 2365 | 2094 | static — 4 stacked alternating rows |
| S5 | `MidPageCta` | 4459 | 1051 | static — copy + CTA + laptop image |
| S6 | `TeamsSection` | 5510 | 1146 | static — 4 use-case cards, 1 diagram, 4 stats |
| S7 | `CapabilitiesGrid` | 6656 | 2689 | static — 6 cards (2 wide + 4 half) |
| S8 | `BenefitsGrid` | 9345 | 612 | static — 6 icon + text cells |
| S9 | `GetStartedSteps` | 9957 | 2700 | **scroll-driven** sticky two-column, 3 steps |
| S10 | `IntegrationsSection` | 12657 | 645 | static — 10 logo cards |
| S11 | `Testimonials` | 13302 | 528 | static — 3 quotes side by side |
| S12 | `PricingSection` | 13830 | 983 | **click-driven** monthly/yearly toggle, 3 plans |
| S13 | `FaqSection` | 14813 | 655 | **click-driven** accordion, item 1 open by default |
| — | `SiteFooter` | 15849 | 468 | static |

## S9 — sticky scroll mechanics (the one genuinely complex layout)

Both columns are `position: sticky; top: 0; height: 900px`:

- Left column: **555px** wide — heading, subcopy, and the 3-step list where the
  active step highlights as you scroll.
- Right column: **678px** wide — the step image, swapped per active step.

Section height 2700px = **3 steps x 900px** of scroll travel. The active step is
derived from scroll progress through the section, not from clicks.

## Assembly order for `page.tsx`

```
<SiteHeader />            // fixed
<main>
  S1 … S13 in the order above
</main>
<SiteFooter />
```

`<SmoothScroll />` (Lenis) mounts once in `layout.tsx`; the header's 68px height
is offset by top padding on the hero, matching the original.
