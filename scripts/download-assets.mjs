// Downloads every binary asset used by https://saaly.framer.ai into public/.
// Names are derived from where each asset appears on the page, not from Framer's hashes.
// Usage: node scripts/download-assets.mjs

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const CDN = "https://framerusercontent.com/images";

const ASSETS = [
  // S1 — hero, one dashboard mockup per tab
  ["hero/ai-assistant.png", `${CDN}/tzU3sOFY0ksmM7nhAkkpl2njl4.png?scale-down-to=2048&width=5760&height=4000`],
  ["hero/workflows.png", `${CDN}/IAYtm4VnXEZC5Bx8HKtRn1EEUcA.png?scale-down-to=2048&width=5760&height=4000`],
  ["hero/analytics.png", `${CDN}/dG1vZLAGc5FG0VMGYZ1erq3EwSE.png?scale-down-to=2048&width=5760&height=4000`],
  ["hero/collaboration.png", `${CDN}/oDr86yCXx94BIc1xEQfmzNuMUbs.png?scale-down-to=2048&width=5760&height=4000`],

  // S3 — problem → transformation
  ["problem/document.png", `${CDN}/FHCZOgD3yBnlNcC1Dk5vMttvw.png?width=792&height=289`],

  // S4 — feature showcase, one screenshot per feature
  ["features/ai-assistant.png", `${CDN}/iihVvynwcswh9uAyMe0qKjS8mY.png?width=2016&height=1600`],
  ["features/intelligent-automation.png", `${CDN}/yW2kbBKz6CuiFgDZNoIHpAMZLgk.png?width=2016&height=1600`],
  ["features/real-time-insights.png", `${CDN}/39aQHhMkOyiZUg2RkCA0QMK8c.png?width=2016&height=1600`],
  ["features/team-collaboration.png", `${CDN}/6YpwGBIrHKPuaOdF6cXREx3tOY.png?width=2016&height=1600`],

  // S5 — mid-page CTA
  ["cta/laptop-dashboard.png", `${CDN}/ey9KwVCXAZPzqzN2Im6h41E9dDE.png?scale-down-to=2048&width=5674&height=2749`],

  // S6 — one platform, built for every team
  ["teams/process-diagram.png", `${CDN}/zR5nXPji5Sf7k4JySh34tOH5N0.png?scale-down-to=2048&width=2216&height=2548`],

  // S7 — powerful capabilities (2 wide cards + 4 standard)
  ["capabilities/context-aware-ai.png", `${CDN}/a0ydrvzk3mtgNAvnWpz4NeAXMFY.png?scale-down-to=4096&width=4320&height=1600`],
  ["capabilities/visual-workflow-builder.png", `${CDN}/yQcGfCfBRGj4qDTXLyOYeFbXo.png?width=2016&height=1600`],
  ["capabilities/real-time-collaboration.png", `${CDN}/eI6rHQYbiGDnHJ61Sk7bOeH2vs.png?width=2016&height=1600`],
  ["capabilities/deep-integrations.png", `${CDN}/89577hPnCd3voOcoKmfSnBzDraM.png?width=2016&height=1600`],
  ["capabilities/enterprise-security.png", `${CDN}/QjIJ9ZYS1SA97omWJ7KU9CJEzT0.png?width=2016&height=1600`],
  ["capabilities/advanced-analytics.png", `${CDN}/Kv5g8aupR5KU09yYcS2yMtcvuM.png?scale-down-to=4096&width=4320&height=1600`],

  // S9 — get started in 3 steps
  ["steps/connect-tools.png", `${CDN}/XtMXGUUH6XbIRsv2PwuGrcnF5Pg.png?scale-down-to=2048&width=2216&height=3200`],
  ["steps/build-workflows.png", `${CDN}/KYWPChFQMM0I4p0YYstV642zA9s.png?scale-down-to=2048&width=2216&height=3200`],
  ["steps/monitor-scale.png", `${CDN}/pafjeWhCcaQATucQTswp7OJQVuw.png?scale-down-to=2048&width=2216&height=3200`],

  // S11 — the 96x96 dot pattern tiled behind the testimonial carousel
  ["testimonial-pattern.svg", `${CDN}/XdnyEPUek5tlPomvnKo1f12EGU.svg`],
];

const SEO = [
  ["favicon-32.png", `${CDN}/jVyPsd3GQZQv5hCRUqEVUElw.png`],
  ["favicon-256.png", `${CDN}/ZyrBTOLZU3c4QPfNGArJ6wj3Qg.png`],
  ["apple-touch-icon.png", `${CDN}/rJOHHGkINHbzUhjHFN2hsWhWG7M.png`],
  ["og-image.png", `${CDN}/l8X76ObtGGlBZBpdDYWTnsOWY.png`],
];

async function download(dest, url) {
  const res = await fetch(url, {
    headers: {
      // Framer's CDN 403s requests without a browser-shaped UA.
      "user-agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
      referer: "https://saaly.framer.ai/",
    },
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} — ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, buf);
  return buf.length;
}

async function run(list, baseDir) {
  const results = [];
  // 4 at a time — enough to be quick without tripping the CDN's rate limiting.
  for (let i = 0; i < list.length; i += 4) {
    const batch = list.slice(i, i + 4).map(async ([name, url]) => {
      const dest = join(ROOT, baseDir, name);
      try {
        const bytes = await download(dest, url);
        console.log(`  ok   ${baseDir}/${name}  (${(bytes / 1024).toFixed(0)} KB)`);
        return true;
      } catch (err) {
        console.error(`  FAIL ${baseDir}/${name}  ${err.message}`);
        return false;
      }
    });
    results.push(...(await Promise.all(batch)));
  }
  return results;
}

console.log("Downloading images…");
const a = await run(ASSETS, "public/images");
console.log("Downloading favicons & OG image…");
const b = await run(SEO, "public/seo");

const all = [...a, ...b];
const failed = all.filter((ok) => !ok).length;
console.log(`\n${all.length - failed}/${all.length} downloaded${failed ? `, ${failed} failed` : ""}`);
process.exit(failed ? 1 : 0);
