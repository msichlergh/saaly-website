# Saaly design system — the contract every page builder works from

All values were read off saaly.framer.ai with `getComputedStyle`. They are already
wired up in `src/app/globals.css`; use the utility classes, not raw hex.

## Colour tokens (Tailwind v4, in `globals.css`)

| Utility | Hex | Used for |
| --- | --- | --- |
| `text-ink` / `bg-ink` | `#020224` | headings, primary text |
| `text-muted-ink` | `#515154` | body copy, inactive labels |
| `text-ink-60` | `#00001499` | muted text on light fills |
| `text-grey-500` / `text-grey-400` | `#737375` / `#9c9c9c` | placeholders, tertiary |
| `bg-brand` | `#3c6cf0` | the only accent — badges (`Hiring`, `-20%`) |
| `bg-near-black` | `#000014` | dark buttons |
| `border-line` | `#e6e6eb` | hairline borders |
| `bg-surface` | `#fafafa` | media panels, active tab fill |
| `bg-surface-2` | `#f7f7f7` | secondary button fill, toggle track |

Page background is `#fff` everywhere. There is no dark section anywhere on this site.

## Type scale

| Role | Font | Size / line-height / tracking | Colour |
| --- | --- | --- | --- |
| Page h1 (hero) | Geist 500 | 48 / 57.6 / **-1.92px** | `#020224` |
| Section h2 | Geist 500 | 36 / 43.2 / **-0.72px** | `#020224` |
| Card / item title | Geist 500 | 18 / 21.6 / normal | `#020224` |
| Big stat | Geist 500 | 40 / 48 / **-1.6px** | `#020224` |
| Section lead | Inter 400 | 16 / 25.6 / normal | `#515154` |
| Body / card copy | Inter 400 | 14 / 19.6 / normal | `#515154` |
| UI label, nav, buttons | Inter 500 | 14 / 19.6 | varies |
| Eyebrow, small badge | Inter 500 | 12 / 18 | varies |

Tracking scales with size at **-0.02em**: 28px → -0.56px, 32px → -0.64px.
`font-heading` = Geist, `font-sans` = Inter (the body default).

## Section shell — use this exact pattern

Every section on the site is built the same way:

```tsx
<section className="bg-white">
  <div className="px-6 md:px-12 xl:px-24">
    <div className="mx-auto flex w-full max-w-[1233px] flex-col gap-[60px] pt-20">
      <header className="flex flex-col items-center gap-4 text-center px-0 md:px-6 xl:px-10">
        <h2 className="...">…</h2>
        <p  className="...">…</p>
      </header>
      {/* section body */}
    </div>
  </div>
</section>
```

- Content column caps at **1233px**; the 96px desktop gutter comes from `xl:px-24`.
- Section top padding is **80px** (`pt-20`); header-to-body gap is **60px**.
- Header h2→p gap is **16px**.
- Inner columns inset a further **40px** (`xl:px-10`).
- Most section headers are **centred**. The exceptions are the sticky steps
  section and the FAQ, which are left-aligned. Check the page you're building.

## Buttons

- **Primary:** `h-9 rounded-[6px] bg-near-black px-4 text-white`, Inter 14/500.
  Hover `hover:bg-near-black/90 transition-colors duration-150`.
- **Secondary:** same box, `bg-white border border-line text-ink`.
- **Tertiary / chip:** `bg-surface-2 text-ink`, hover to `bg-line`.
- Standard height is **36px**, radius **6px**, padding **8px 16px**.

## Reveal animation

Below-the-fold blocks fade up on enter: `opacity 0→1`, `translateY(10px)→0`.
Wrap a section in `<Reveal>` from `@/components/Reveal` (a client wrapper around
`useRevealOnScroll`). **Do not** wrap anything that uses `position: sticky` —
the transform creates a containing block and breaks pinning.

## Shared components — reuse, don't rebuild

| Import | Purpose |
| --- | --- |
| `@/components/SiteHeader` | fixed 68px header, already handles mobile menu |
| `@/components/SiteFooter` | full footer |
| `@/components/Logo` → `SaalyMark` | the 4-diamond logo mark |
| `@/components/icons` | 27 icons extracted from the live sprite |
| `@/components/Reveal` | scroll fade-up wrapper |
| `@/lib/utils` → `cn()` | class merge |
| `@/types/saaly` | shared content types |

Icon signature: `({ filled, ...props }: SVGProps<SVGSVGElement> & { filled?: boolean })`,
colour inherited via `currentColor`.

## Routes

Defined in `src/lib/routes.ts`. Never hardcode a path string.

- `Start for free` → `/waitlist`
- `Book a demo` → `/book-demo`
- `Explore product` → the matching `/product/*` page

## Page layout

Every page renders inside the root layout, which already mounts `SmoothScroll`
(Lenis). A page file therefore renders only `<SiteHeader />`, `<main className="flex-1 pt-[68px]">…</main>`,
`<SiteFooter />` — the `pt-[68px]` clears the fixed header.

## Rules

- TypeScript strict, no `any`. Named exports. 2-space indent.
- Tailwind utilities only; no inline styles except CSS custom properties.
- `next/image` for raster images. Plain `<img>` for the brand SVGs in
  `public/images/logos/` (they carry their own fills; `next/image` rejects SVG here).
- Every image on this site is `object-fit: contain`. Never `cover`.
- Server components by default. Add `"use client"` only for real interactivity.
- Content must be **verbatim** from the page outline in `docs/research/pages/`.
  Do not paraphrase, and preserve typographic quotes and apostrophes.
