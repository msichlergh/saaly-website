// Saaly renders the "Trusted by" logo strip and the integrations grid as SVGs
// embedded in data: URIs (the logo-cloud ones as CSS mask-image on a coloured
// div, the integration ones as <img src="data:...">). This pulls every distinct
// embedded SVG out of the server-rendered HTML and writes it to
// public/images/logos/ so the clone uses the real marks.
//
// Usage: node scripts/extract-logos.mjs

import { mkdir, writeFile } from "node:fs/promises";

const PAGE = "https://saaly.framer.ai";
const OUT = new URL("../public/images/logos/", import.meta.url);

const res = await fetch(PAGE, {
  headers: {
    "user-agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
    accept: "text/html",
  },
});
if (!res.ok) throw new Error(`Failed to fetch page: ${res.status}`);
let html = await res.text();

// The HTML escapes quotes inside the data URI in a few different ways.
const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\\"/g, '"');

// Grab every data:image/svg+xml payload, however it is quoted.
const found = new Map(); // svg source -> {count}
const re = /data:image\/svg\+xml,(<svg[\s\S]*?<\/svg>)/g;
let m;
while ((m = re.exec(html)) !== null) {
  let svg = decode(m[1]);
  try {
    svg = decodeURIComponent(svg);
  } catch {
    /* already decoded */
  }
  if (!svg.includes("</svg>")) continue;
  found.set(svg, (found.get(svg) || 0) + 1);
}

await mkdir(OUT, { recursive: true });

const entries = [...found.keys()];

// The logo-cloud marks are the only wide ones — their viewBox width matches the
// rendered width of each slot in the "Trusted by" strip, in DOM order.
const CLOUD_WIDTHS = [98, 130, 111, 128, 131, 93, 96, 83];

// The integrations grid is 10 square 24x24 marks. They are identified by
// payload size, which is stable and unique per mark (verified against the live
// DOM: each <img> data URI is exactly 19 bytes longer than the raw SVG).
const INTEGRATIONS = {
  2127: "odeaolabs",
  1810: "lightbox",
  5886: "ollio",
  293: "acmecorp",
  879: "command",
  427: "eightball",
  971: "hexahedron",
  611: "tripe",
  1364: "goodwell",
  4257: "webhooks-api",
};

const report = [];
let unnamed = 0;

for (const svg of entries) {
  const viewBox = (svg.match(/viewBox="([^"]+)"/) || [])[1] || "unknown";
  const width = Number(viewBox.split(" ")[2]);

  let name;
  const cloudIndex = CLOUD_WIDTHS.indexOf(width);
  if (width !== 24 && cloudIndex !== -1) {
    name = `cloud-${cloudIndex + 1}`;
  } else if (INTEGRATIONS[svg.length]) {
    name = INTEGRATIONS[svg.length];
  } else {
    // Framer also inlines a few UI glyphs we take from icons.tsx instead.
    unnamed++;
    continue;
  }

  await writeFile(new URL(`${name}.svg`, OUT), svg, "utf8");
  report.push({ name, viewBox, bytes: svg.length });
}

console.log(`Wrote ${report.length} logos to public/images/logos/ (skipped ${unnamed} unused glyphs)`);
console.table(report);
