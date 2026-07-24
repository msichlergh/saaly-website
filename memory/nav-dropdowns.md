# Working note — site navigation (SiteHeader / SiteFooter)

## Task
Two header dropdowns (`Product`, `Resources`) + wire every dead `href="#"` to a real route.

## Sources of truth
- `docs/research/DESIGN_SYSTEM.md` — tokens, buttons, type scale.
- `docs/research/components/site-header.spec.md` — 68px fixed header, nav item box
  (8px 12px / radius 6 / Inter 14/500 / `#515154`), 10px chevron, 1024px breakpoint.
- `src/lib/routes.ts` — `routes`, `cta`, `productMenu`, `resourcesMenu`. Never hardcode a path.

## Constraints
- No `useEffect` (project rule). Route-change close = render-phase state adjustment
  keyed off `usePathname()`. Outside-click = ref-callback subscription with React 19
  ref cleanup, mounted only while a panel is open.
- No hardcoded colours: the panel shadow uses `color-mix(... var(--color-ink) 8% ...)`
  rather than `rgba(2,2,36,.08)`.
- `cn(cond && "class")`, never ternary class assignment.
- No dev server / browser MCP — verification is `tsc --noEmit` + `eslint src/` only.

## Panel styling (not measurable on the live site — event loop frozen during extraction)
`bg-white`, `border border-line`, `rounded-[8px]`, soft ink shadow, `p-2`, `min-w-[320px]`.
Item: `rounded-[6px] p-3`, hover `bg-surface`, label Inter 14/500 ink, description Inter 12/400 muted.

## Status
- [x] Header dropdowns (click + hover-intent + full keyboard/ARIA menu pattern)
- [x] Mobile sheet: Product/Resources as accordion groups, Pricing/About plain links
- [x] Route wiring across header, footer, hero, features, mid-page CTA, pricing
- [ ] Open question: footer social hrefs are still `#` (no real URLs in research docs)
