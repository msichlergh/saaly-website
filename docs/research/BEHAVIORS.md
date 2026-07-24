# Behaviors — saaly.framer.ai

## Extraction caveat (read this first)

The browser pane reports `document.visibilityState === "hidden"`, which throttles
`requestAnimationFrame`. On the live site that means Framer's entrance
animations, the hero carousel timer, and scroll-linked effects are **paused**,
and elements sit frozen at their pre-animation values (e.g. `opacity: 0;
transform: matrix(1,0,0,1,0,10)`).

Consequences:

1. Every reference screenshot was taken after running a `__unfreeze()` helper
   that clears those inline `opacity: 0` / small-translate styles, so
   screenshots show the **settled** state — which is what we clone.
2. The hero carousel's auto-advance **interval could not be measured**; the
   progress bar stayed pinned at 4.4px of its 308px track. See "Open questions".

## Global

**Smooth scroll — Lenis.** `<html>` carries `lenis lenis-autoToggle` and the page
loads `lenis@1.3.23/dist/lenis.css`. Reproduced with the `lenis` npm package in
`SmoothScroll.tsx`. Without it, scrolling feels perceptibly different.

**Entrance animation (site-wide).** Below-the-fold blocks fade up as they enter
the viewport:

- **State A (before):** `opacity: 0`, `transform: translateY(10px)`
- **State B (after):** `opacity: 1`, `transform: none`
- **Trigger:** element enters viewport (IntersectionObserver)
- Implemented as the `.reveal` / `.is-visible` utility pair in `globals.css`
  plus the `useRevealOnScroll` hook.

**No scroll-snap** anywhere on the page (`scroll-snap-type` is `none` on every
element). **No page-level keyframe animations** beyond Framer's loading spinner.

## Header (fixed)

`position: fixed; top: 0; height: 68px; width: 100%`, white background.
Diffing computed styles at scrollY 0 vs 1600 showed **no change** — the header
does not shrink, gain a shadow, or change background on scroll. It is simply
always fixed.

## S1 — Hero tab carousel

- **Interaction model: time-driven** (auto-advancing), with a progress indicator.
- 4 slides — AI assistant / Workflows / Analytics / Collaboration.
- The 4 images are **absolutely stacked at the same origin** (all at x=136) and
  crossfade: the active slide's wrapper is `opacity: 1`, the other three are
  `opacity: 0`. It is a fade, **not** a sliding track.
- Active tab styling: background `#fafafa` (inactive `#fff`), label colour
  `#020224` (inactive `#515154`).
- Under the active tab only: a **2px** track, full tab width **308.3px**, colour
  `#e6e6eb`, with a fill bar in `#020224` whose width animates 0 → 308px over the
  slide's dwell time. Inactive tabs render no track at all.

## S9 — Get started (scroll-driven)

- **Interaction model: scroll-driven**, not click-driven. Do not build tabs.
- Two `position: sticky; top: 0; height: 900px` columns (555px text, 678px image)
  inside a 2700px-tall section — 900px of scroll travel per step.
- The active step in the left-hand list highlights, and the right-hand image
  swaps, as scroll progresses. Derive the active index from the section's scroll
  progress (`IntersectionObserver` per step band, or scroll offset ÷ 900).

## S12 — Pricing toggle

- **Interaction model: click-driven.** Monthly / Yearly segmented control with a
  `-20%` badge on Yearly. Switching swaps the displayed price on the Starter and
  Pro plans; Scale stays "Custom".

## S13 — FAQ accordion

- **Interaction model: click-driven.** Item 1 ("How long does it take to get
  started?") is **open on load** and uses the minus icon (`#650073895`); the
  other four are closed and use the plus icon (`#465907804`).

## Marquees (S2 and S10) — found late, worth recording

Two sections that look like static rows are actually Framer **tickers**, caught frozen
mid-animation:

- **S2 logo cloud.** The 8-mark track sits at `translateX(-40px)` inside a 951px
  `overflow: clip` row. The track (8 marks + 7 x 40px gaps = 1150px) is wider than the row,
  so marks bleed off both edges. Rebuilt as a leftward marquee (~35s).
- **S10 integrations.** Framer names the container `Integrations Row 1`; the two inner
  tracks read `translateX(-0.5px)` and `translateX(-23.5px)` — both leftward, captured at
  different points. Each row's 5-card track (1396px) exceeds the 1153px viewport. Rebuilt
  as two leftward marquees (~40s) with row 2 offset so they are not in lockstep.

Both pause on hover and are disabled under `prefers-reduced-motion`. Exact speeds were not
measurable.

**Lesson for any future pass:** a frozen ticker is indistinguishable from a deliberately
clipped static row in a screenshot. Check for a non-zero `translateX` on the inner track
before concluding a row is static.

## Object fit

**Every** image on the page computes to `object-fit: contain` — hero, features, CTA, teams,
capabilities and steps alike. An early spec said `cover` for S3; that was wrong and was
corrected in the components.

## Open questions / assumptions

1. **Hero carousel interval.** Not measurable (see caveat). Implemented at
   **5s per slide**, the common default for this template genre, with the
   progress bar animating across that duration.
2. **Are the hero tabs clickable?** A trusted click on "Analytics" did not
   change the active slide — but the whole page's event/animation loop was
   frozen, so this is not conclusive. Implemented as **clickable** (clicking
   selects that slide and restarts the timer), which is a superset of the
   observed behaviour and cannot look wrong in a static comparison.

Both should be re-checked in a normal browser tab before calling the clone final.
