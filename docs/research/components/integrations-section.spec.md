# IntegrationsSection Specification (S10)

## Overview
- **Target file:** `src/components/IntegrationsSection.tsx`
- **Interaction model:** **time-driven marquee** (two continuously scrolling rows)

## Evidence for the marquee
Framer names the container `Integrations Row 1`, and the two inner tracks carry live
transforms captured mid-animation: row 1 at `translateX(-0.5px)`, row 2 at
`translateX(-23.5px)`. Both move **leftward**. Every wrapper is `overflow: clip` and the
5-card track (5 x 260 + 4 x 24 = 1396px) is wider than the 1153px viewport, so cards
deliberately bleed off both edges.

## Structure
```
section 1425x645 (y 12657)
└── div padding 0 96px
    └── div 1233x645, padding 80px 0 72px, flex column, gap 52px
        ├── header 1233x154, padding 0 40px, flex column, gap 16px — CENTRED
        └── marquee 1233x287, padding 0 40px, overflow clip
            └── track 1153x287, flex column, gap 24px
                ├── row 1 (1153x124) — 5 cards, gap 24, scrolling left
                └── row 2 (1153x124) — 5 cards, gap 24, scrolling left, offset
```

## Card
- **260x124**; padding **16px**; borderRadius **8px**; **transparent background**; **no border**
- `display: flex; flex-direction: column; gap: 12px`
- Logo: **20x20**, full colour (these are the only coloured marks on the page)
- **Name:** Inter **14px / 500**, color `#020224`
- **Description:** Inter **12px / 400**, color `#515154`, width 228px (= 260 − 32 padding)

## Header (centred)
- **h2:** `Connect with the daily tools you already use` — Geist **36px / 500**,
  lineHeight 43.2px, letterSpacing -0.72px, color `#020224`
- **p:** Inter **16px / 400**, lineHeight 25.6px, color `#515154`

## Content (verbatim) — logos in `public/images/logos/`
| # | Row | Logo file | Name | Description |
| --- | --- | --- | --- | --- |
| 1 | 1 | odeaolabs.svg | `OdeaoLabs` | `Keep teams aligned with real-time communication and shared updates.` |
| 2 | 1 | lightbox.svg | `Lightbox` | `Organize knowledge, documents, and workflows in one workspace.` |
| 3 | 1 | ollio.svg | `Ollio` | `Automate tasks and connect workflows across your entire tool stack.` |
| 4 | 1 | acmecorp.svg | `AcmeCorp` | `Capture user activity and interactions directly from your frontend.` |
| 5 | 1 | command.svg | `Command` | `Collaborate on designs, systems, and product experiences seamlessly.` |
| 6 | 2 | eightball.svg | `Eightball` | `Manage code, track changes, and collaborate across development teams.` |
| 7 | 2 | hexahedron.svg | `Hexahedron` | `Structure, manage, and scale your data with flexible databases.` |
| 8 | 2 | tripe.svg | `Tripe` | `Handle payments, subscriptions, and revenue operations effortlessly.` |
| 9 | 2 | goodwell.svg | `Goodwell` | `Manage communication and track customer conversations in one place.` |
| 10 | 2 | webhooks-api.svg | `Webhooks / API` | `Send and receive real-time data between systems without limitations.` |

These SVGs carry their own fills — render with `<img>`, **not** a CSS mask (unlike the
`LogoCloud` marks, which are single-colour and must be masked).

**Header**
- h2: `Connect with the daily tools you already use`
- p: `Connect your existing stack, sync data with tools, and build workflows without switching platforms.`

## Marquee implementation
- Duplicate each row's 5 cards **twice** and translate the track from `0` to `-50%`
  in a CSS `@keyframes` loop for a seamless wrap.
- Duration ~**40s** linear infinite, both rows leftward.
- Offset row 2 by a negative `animation-delay` (~half a card) so the rows are not in lockstep,
  matching the different transforms observed on the live site.
- **Pause on hover** and disable entirely under `prefers-reduced-motion` (static row).
- Exact speed was not measurable (the page's rAF was frozen) — flagged in BEHAVIORS.md.

## Responsive Behavior
- **>=768px:** two marquee rows as specified.
- **<768px:** keep both marquee rows (they work well on mobile); card width 220px,
  header padding 24px, h2 → 28px / 33.6px / -0.56px. Section height auto.
