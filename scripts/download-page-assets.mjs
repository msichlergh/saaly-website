// Downloads the images used by the subpages (product, about, career, blog,
// changelog, waitlist, pricing) into public/images/<page>/.
//
// Reads the URLs straight from each live page rather than a hardcoded list, so
// re-running picks up anything that changed. Names files by their Framer id,
// which is stable, and writes a manifest the page builders can read.
//
// Usage: node scripts/download-page-assets.mjs

import { mkdir, writeFile } from "node:fs/promises";

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

const PAGES = [
  "pricing",
  "about",
  "changelog",
  "waitlist",
  "career",
  "blog",
  "product/ai-assistant",
  "product/intelligent-automation",
  "product/real-time-insights",
  "product/team-collaboration",
];

const ROOT = new URL("../", import.meta.url);

async function imagesOn(path) {
  const res = await fetch(`https://saaly.framer.ai/${path}`, {
    headers: { "user-agent": UA, accept: "text/html" },
  });
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  const html = await res.text();
  const main = html.slice(html.indexOf("<main"), html.lastIndexOf("</main>") + 7) || html;

  // Keep the query string — it selects the size Framer actually serves.
  return [...new Set([...main.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1]))]
    .filter((s) => s.startsWith("https://framerusercontent.com"))
    .map((s) => s.replace(/&amp;/g, "&"));
}

async function download(url, dest) {
  const res = await fetch(url, {
    headers: { "user-agent": UA, referer: "https://saaly.framer.ai/" },
  });
  if (!res.ok) throw new Error(`${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  return buf.length;
}

const manifest = {};
let ok = 0;
let failed = 0;

for (const path of PAGES) {
  const dir = `public/images/${path}`;
  await mkdir(new URL(dir, ROOT), { recursive: true });

  let urls;
  try {
    urls = await imagesOn(path);
  } catch (err) {
    console.error(`FAIL listing ${path}: ${err.message}`);
    failed++;
    continue;
  }

  manifest[path] = [];

  for (let i = 0; i < urls.length; i += 4) {
    await Promise.all(
      urls.slice(i, i + 4).map(async (url) => {
        // framerusercontent.com/images/<id>.<ext>?...  ->  <id>.<ext>
        const file = url.split("/").pop().split("?")[0];
        const dest = new URL(`${dir}/${file}`, ROOT);
        try {
          const bytes = await download(url, dest);
          manifest[path].push({ file: `/images/${path}/${file}`, bytes });
          ok++;
        } catch (err) {
          console.error(`  FAIL ${path}/${file}: ${err.message}`);
          failed++;
        }
      }),
    );
  }
  console.log(`${path.padEnd(34)} ${manifest[path].length} images`);
}

await writeFile(
  new URL("docs/research/pages/IMAGE_MANIFEST.json", ROOT),
  JSON.stringify(manifest, null, 2),
  "utf8",
);

console.log(`\n${ok} downloaded${failed ? `, ${failed} failed` : ""}`);
console.log("Manifest: docs/research/pages/IMAGE_MANIFEST.json");
