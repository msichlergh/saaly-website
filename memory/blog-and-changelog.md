# Task: /blog and /changelog list pages

## Sources
- `docs/research/pages/blog.md`, `docs/research/pages/changelog.md` (regenerated,
  de-duplicated mid-task by the coordinator — Framer server-renders one copy of the
  content per responsive breakpoint, so the first extraction was ~3.5x inflated).
- `docs/research/DESIGN_SYSTEM.md` — tokens, type scale, section shell, buttons.
- `docs/research/pages/IMAGE_MANIFEST.json` — local image paths.
- `src/lib/routes.ts` — routes + CTAs, never hardcode a path.

## Content model (unchanged by the regeneration)
Both extractions agree once breakpoint duplicates are collapsed:

- **changelog**: 3 entries — 4.1 / Security, 4.0 / Features, 3.2 / Improvements,
  all dated "Apr 25, 2026", one image each, "Learn more" on 4.1 and 4.0 only.
- **blog**: 5 posts — 1 featured (H2, "The future of AI in SaaS…", Arin Vale) plus
  4 in the grid (H3 + H4 author). 10 images = 5 covers + 5 author portraits,
  alternating cover/avatar in DOM order.

The de-dup pass is global first-occurrence-wins, so it also stripped legitimately
repeated per-entry strings (each changelog entry's date and category, each blog
card's category). The **pre-regeneration** outline is authoritative for those;
the regenerated one is authoritative for counts. Both were read.

## Open discrepancy
The coordinator asked me to cross-check against "the 7 post URLs in the sitemap
listed in your brief". No such list exists — the brief carried a single example
URL, and `scripts/survey-pages.mjs` never fetched individual posts, so no post
slugs are on disk. Built the 5 posts the extraction actually contains.

## Decisions
- Post slugs derived from the title: lowercase, every run of non-alphanumerics to
  one hyphen. Verified against the brief's example URL.
- Filter chips are presentational (the clone renders the full collection).
- "Load more" is rendered `disabled` — nothing left to page in.
- `export const metadata`, not `generateMetadata` — the values are static and the
  Next 16 docs reserve `generateMetadata` for dynamic metadata.

## Status
Done: content layer, components, both pages, tsc + eslint clean.
