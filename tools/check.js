#!/usr/bin/env node
/*
  Site checks, run in CI on every pull request (.github/workflows/checks.yml).
  No dependencies: plain Node reading the HTML files.

  For every page it checks:
    - a title and a meta description, each unique across the site;
      descriptions 100–160 characters, og:description 100–200 (link previews)
    - a canonical URL on the site's base URL, matching og:url
    - an absolute og:image that exists in the repo, and a twitter:card
    - exactly one <h1>
    - every internal link, image and script points to a file that exists
    - every pre-rendered part (data-pre) holds a snapshot
  And that sitemap.xml lists only real pages, and feed.xml is an RSS feed.

  Run it with:  node tools/check.js
*/
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const BASE = "https://simplymanas.github.io/simplymanas/";
const REDIRECTS = ["writing.html", "consulting.html"];
const NOINDEX = ["404.html"]; // links checked, SEO rules skipped
const errors = [];
const fail = (file, msg) => errors.push(`${file}: ${msg}`);

const pages = fs.readdirSync(ROOT).filter((f) => f.endsWith(".html")).sort();
const titles = {}, descriptions = {};

const attr = (html, re) => { const m = html.match(re); return m ? m[1].trim() : ""; };
const exists = (rel) => fs.existsSync(path.join(ROOT, decodeURIComponent(rel)));

for (const file of pages) {
  const html = fs.readFileSync(path.join(ROOT, file), "utf8");

  // Internal links, images and scripts
  const refs = [...html.matchAll(/\s(?:href|src)="([^"]*)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (!ref || /^(https?:|mailto:|tel:|data:|#|javascript:)/i.test(ref)) continue;
    const target = ref.split(/[?#]/)[0].replace(/^\/simplymanas\//, "") || "index.html";
    if (target && !exists(target)) fail(file, `broken internal link: ${ref}`);
  }

  if (REDIRECTS.includes(file)) continue;
  if (!html.includes('<p class="foot-views">Views are my own')) fail(file, "missing the \"Views are my own\" footer note");
  if (NOINDEX.includes(file)) {
    if (!/<meta name="robots" content="noindex">/.test(html)) fail(file, "must be noindex");
    continue;
  }

  const title = attr(html, /<title>([^<]*)<\/title>/);
  const desc = attr(html, /<meta name="description" content="([^"]*)"/);
  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
  const ogUrl = attr(html, /<meta property="og:url" content="([^"]*)"/);
  const ogImage = attr(html, /<meta property="og:image" content="([^"]*)"/);
  const ogDesc = attr(html, /<meta property="og:description" content="([^"]*)"/);
  const expected = BASE + (file === "index.html" ? "" : file);

  if (!title) fail(file, "missing <title>");
  else if (titles[title]) fail(file, `title "${title}" also used by ${titles[title]}`);
  else titles[title] = file;

  if (!desc) fail(file, "missing meta description");
  else if (desc.length < 100 || desc.length > 160) fail(file, `description is ${desc.length} characters; keep it 100–160 (LinkedIn wants 100+, Google shows about 160)`);
  else if (descriptions[desc]) fail(file, `description also used by ${descriptions[desc]}`);
  else descriptions[desc] = file;

  if (canonical !== expected) fail(file, `canonical is "${canonical}", expected "${expected}"`);
  if (ogUrl !== canonical) fail(file, `og:url "${ogUrl}" differs from canonical`);
  if (!ogImage.startsWith(BASE)) fail(file, `og:image must be an absolute URL on ${BASE}`);
  else if (!exists(ogImage.slice(BASE.length))) fail(file, `og:image file not found: ${ogImage}`);
  if (!/<meta name="twitter:card" content="[^"]+"/.test(html)) fail(file, "missing twitter:card");
  if (!ogDesc) fail(file, "missing og:description");
  else if (ogDesc.length < 100 || ogDesc.length > 200) fail(file, `og:description is ${ogDesc.length} characters; keep it 100–200 for LinkedIn and other link previews`);

  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(file, `expected one <h1>, found ${h1s}`);

  for (const m of html.matchAll(/<!--pre:([\w-]+)-->([\s\S]*?)<!--\/pre:\1-->/g)) {
    if (!m[2].trim()) fail(file, `pre-rendered part #${m[1]} is empty: run npm run prerender`);
  }
}

// Sitemap
const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
for (const m of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const rel = m[1].startsWith(BASE) ? m[1].slice(BASE.length) || "index.html" : null;
  if (!rel) fail("sitemap.xml", `URL outside the site: ${m[1]}`);
  else if (!exists(rel)) fail("sitemap.xml", `page not found: ${m[1]}`);
}

// RSS feed
const feed = fs.existsSync(path.join(ROOT, "feed.xml")) ? fs.readFileSync(path.join(ROOT, "feed.xml"), "utf8") : "";
if (!/<rss version="2.0"/.test(feed) || !/<item>/.test(feed)) fail("feed.xml", "missing or empty RSS feed: run npm run prerender");

if (errors.length) {
  console.error(errors.map((e) => "✗ " + e).join("\n"));
  console.error(`\n${errors.length} problem(s)`);
  process.exit(1);
}
console.log(`✓ ${pages.length} pages, sitemap and feed look right`);
