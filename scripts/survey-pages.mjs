// Fetches every page in saaly.framer.ai's sitemap and writes a compact outline
// (headings, section boundaries, body copy, images) to docs/research/pages/.
// Keeps the raw HTML out of the agent's context — read the outlines instead.
//
// Usage: node scripts/survey-pages.mjs

import { mkdir, writeFile } from "node:fs/promises";

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const OUT = new URL("../docs/research/pages/", import.meta.url);

const PAGES = [
  "pricing",
  "about",
  "book-demo",
  "changelog",
  "waitlist",
  "career",
  "blog",
  "product/ai-assistant",
  "product/intelligent-automation",
  "product/real-time-insights",
  "product/team-collaboration",
  "legal/privacy-policy",
  "legal/terms-of-service",
  "legal/cookies-policy",
];

const strip = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();

async function survey(path) {
  const url = `https://saaly.framer.ai/${path}`;
  const res = await fetch(url, { headers: { "user-agent": UA, accept: "text/html" } });
  if (!res.ok) return { path, error: `${res.status} ${res.statusText}` };
  const html = await res.text();

  // Framer renders real markup server-side, so headings and copy are all present.
  const body = html.slice(html.indexOf("<main"), html.lastIndexOf("</main>") + 7) || html;

  // Framer server-renders a separate copy of the content per responsive variant
  // (the `ssr-variant hidden-*` wrappers), so the same string appears 2-3 times.
  // Keep first occurrence only — that preserves document order while removing
  // the breakpoint duplicates.
  const dedupe = (list) => {
    const seen = new Set();
    return list.filter((x) => {
      const key = x.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  };

  const rawHeadings = [...body.matchAll(/<(h[1-6])[^>]*>([\s\S]*?)<\/\1>/g)]
    .map((m) => `${m[1].toUpperCase()}  ${strip(m[2].replace(/<[^>]*>/g, ""))}`)
    .filter((h) => h.length > 4);

  const rawParagraphs = [...body.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)]
    .map((m) => strip(m[1].replace(/<[^>]*>/g, "")))
    .filter((t) => t.length > 2);

  const headings = dedupe(rawHeadings);
  const paragraphs = dedupe(rawParagraphs);
  const dupNote =
    rawParagraphs.length > paragraphs.length
      ? `Removed ${rawParagraphs.length - paragraphs.length} duplicate paragraphs and ` +
        `${rawHeadings.length - headings.length} duplicate headings (Framer responsive variants).`
      : "No duplicates found.";

  const images = [...new Set([...body.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1]))]
    .filter((s) => !s.startsWith("data:"))
    .map((s) => s.split("?")[0]);

  const title = strip((html.match(/<title[^>]*>([\s\S]*?)<\/title>/) || [])[1] || "");
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";

  const sectionCount = (body.match(/<section/g) || []).length;

  const lines = [
    `# ${path}`,
    ``,
    `URL:      ${url}`,
    `Title:    ${title}`,
    `Meta:     ${strip(desc)}`,
    `Sections: ${sectionCount}`,
    `Images:   ${images.length}`,
    ``,
    `NOTE: ${dupNote}`,
    `Everything below is already de-duplicated and in document order.`,
    ``,
    `## Headings (${headings.length})`,
    ...headings.map((h) => `  ${h}`),
    ``,
    `## Body copy (${paragraphs.length})`,
    ...paragraphs.map((p) => `  - ${p}`),
    ``,
    `## Images`,
    ...images.map((i) => `  ${i}`),
    ``,
  ];

  await writeFile(new URL(`${path.replace(/\//g, "__")}.md`, OUT), lines.join("\n"), "utf8");
  return { path, sections: sectionCount, headings: headings.length, paras: paragraphs.length, images: images.length };
}

await mkdir(OUT, { recursive: true });

const results = [];
for (let i = 0; i < PAGES.length; i += 4) {
  results.push(...(await Promise.all(PAGES.slice(i, i + 4).map(survey))));
}

console.table(results);
console.log(`\nOutlines written to docs/research/pages/`);
