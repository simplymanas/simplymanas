#!/usr/bin/env node
/*
  Pre-render: copy the parts of each page that the scripts build (menus, lists,
  articles, projects…) into the HTML itself, so search engines, AI crawlers and
  slow connections see the full content before any JavaScript runs.

  Each part is an element with `data-pre` and an id, holding a pair of markers:
    <ul id="explore" data-pre><!--pre:explore-->…<!--/pre:explore--></ul>
  This script opens each page in headless Chromium, lets the scripts render,
  and writes the result between the markers. In the browser, site.js empties
  these parts and renders them live, so a stale snapshot never shows to people.

  It also writes three generated files:
    assets/js/posts-auto.js  new posts from the dev.to and Medium feeds that are not
                        in POSTS yet (see SITE.autoImport in data.js); pages load it
                        after data.js and it appends them to POSTS
    assets/js/stats.js  GitHub stars, pull-request counts and the npm version, fetched once per build
                        (keeps the last known values if a request fails)
    feed.xml            an RSS feed of everything in POSTS

  Run it after editing assets/js/data.js:
    npm install
    npx playwright install chromium
    npm run prerender
  A GitHub Action (.github/workflows/prerender.yml) also runs it on master.
*/
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const PAGES = ["index", "work", "blog", "collection", "opensource", "giving-back", "storytelling", "about"];

const AUTO_FILE = path.join(ROOT, "assets/js/posts-auto.js");

// data.js, plus the imported posts unless withAuto is false.
function loadData(withAuto = true) {
  const w = {};
  const ctx = vm.createContext({ window: w });
  vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/js/data.js"), "utf8"), ctx);
  if (withAuto && fs.existsSync(AUTO_FILE)) vm.runInContext(fs.readFileSync(AUTO_FILE, "utf8"), ctx);
  return w;
}

async function fetchOk(url, accept) {
  const headers = { "User-Agent": "simplymanas-site-prerender", Accept: accept };
  if (process.env.GITHUB_TOKEN && url.startsWith("https://api.github.com/")) headers.Authorization = "Bearer " + process.env.GITHUB_TOKEN;
  const r = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(url + " answered " + r.status);
  return r;
}
const getJSON = async (url) => (await fetchOk(url, "application/json")).json();
const getText = async (url) => (await fetchOk(url, "application/rss+xml, application/xml, text/xml")).text();

/* ---------- Imported posts ---------- */

const normUrl = (u) => String(u).split("?")[0].split("#")[0].replace(/\/+$/, "").toLowerCase();
const normTitle = (t) => String(t).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, " ").trim();
const decode = (t) => String(t)
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/<[^>]+>/g, " ")
  .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  .replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "’").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/\s+/g, " ").trim();

// First sentence or two, at most about 200 characters.
function blurb(text) {
  const t = decode(text);
  if (t.length <= 200) return t;
  const cut = t.slice(0, 200), end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
  return end > 60 ? cut.slice(0, end + 1) : cut.replace(/\s+\S*$/, "") + "…";
}

// Pick a section from the post's tags: MCP first, then AI, then system design, else craft.
function sectionFor(tags) {
  const t = tags.map((x) => String(x).toLowerCase()).join(" ");
  if (/\bmcps?\b|mcp-|model-context/.test(t)) return "mcp";
  if (/\bai\b|ai-|\bllms?\b|genai|machine-learning|artificial-intelligence|agent/.test(t)) return "ai";
  if (/system-?design|architecture|distributed|database|scalab|microservice|kafka|cach/.test(t)) return "design";
  return "craft";
}

function shortFor(title) {
  const out = [];
  for (const w of title.replace(/[:?!.,]+/g, "").split(/\s+/)) {
    if (out.length && (out.join(" ") + " " + w).length > 16) break;
    out.push(w);
  }
  return out.join(" ");
}

function slug(t) { return normTitle(t).replace(/ /g, "-").slice(0, 48).replace(/-+$/, ""); }

async function fromDevto(user) {
  const list = await getJSON("https://dev.to/api/articles?username=" + encodeURIComponent(user) + "&per_page=100");
  return list.map((a) => ({ source: "dev.to", title: a.title, url: a.url, date: a.published_at.slice(0, 10), tags: a.tag_list || [], text: a.description || "" }));
}

async function fromMedium(name) {
  const xml = await getText("https://medium.com/feed/" + encodeURIComponent(name));
  return (xml.match(/<item>[\s\S]*?<\/item>/g) || []).map((it) => {
    const get = (tag) => { const m = it.match(new RegExp("<" + tag + "[^>]*>([\\s\\S]*?)<\\/" + tag + ">")); return m ? m[1] : ""; };
    const body = get("content:encoded");
    const sub = body.match(/<h4[^>]*>([\s\S]*?)<\/h4>/) || body.match(/<p[^>]*>([\s\S]*?)<\/p>/);
    return {
      source: "Medium", title: decode(get("title")), url: decode(get("link")).split("?")[0],
      date: new Date(decode(get("pubDate"))).toISOString().slice(0, 10),
      tags: (it.match(/<category>([\s\S]*?)<\/category>/g) || []).map(decode),
      text: sub ? sub[1] : ""
    };
  });
}

async function writeAutoPosts(data) {
  const cfg = data.SITE.autoImport;
  if (!cfg) return;
  let prev = [];
  try { const w = { POSTS: [] }; vm.runInNewContext(fs.readFileSync(AUTO_FILE, "utf8"), { window: w }); prev = w.AUTO_POSTS || []; } catch (e) { /* first run */ }

  const fresh = [];
  for (const [label, fn, user] of [["dev.to", fromDevto, cfg.devto], ["Medium", fromMedium, cfg.medium]]) {
    if (!user) continue;
    try { fresh.push(...await fn(user)); }
    catch (e) { console.warn("posts-auto: " + label + " feed failed, keeping earlier imports: " + e.message); }
  }

  // Curated posts win; then posts imported earlier (feeds only list recent posts); then new ones.
  const urls = new Set(data.POSTS.map((p) => normUrl(p.url)));
  const titles = new Set(data.POSTS.map((p) => normTitle(p.title)));
  const ignore = new Set((cfg.ignore || []).map(normUrl));
  const out = [];
  const take = (p) => {
    const u = normUrl(p.url), t = normTitle(p.title);
    if (urls.has(u) || titles.has(t) || ignore.has(u)) return;
    urls.add(u); titles.add(t); out.push(p);
  };
  prev.forEach(take);
  fresh.filter((f) => f.date >= cfg.since).sort((a, b) => a.date.localeCompare(b.date)).forEach((f) => take({
    id: "auto-" + slug(f.title),
    section: sectionFor(f.tags),
    source: f.source,
    date: f.date,
    short: shortFor(f.title),
    title: f.title,
    url: f.url,
    roles: ["engineer", "senior", "architect", "lead"],
    why: blurb(f.text) || f.title,
    gist: null,
    takeaways: [],
    ask: null,
    imported: true
  }));
  out.sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));

  const src = `/*
  Generated by tools/prerender.js from the dev.to and Medium feeds. Do not edit by hand.
  These are new posts that are not in POSTS (assets/js/data.js) yet. To give one a
  section, summary and takeaways, copy it into POSTS; it then drops out of this file.
  To hide one, add its URL to SITE.autoImport.ignore.
*/
window.AUTO_POSTS = ${JSON.stringify(out, null, 2)};
(function () {
  var seen = {};
  window.POSTS.forEach(function (p) { seen[p.url] = true; });
  window.AUTO_POSTS.forEach(function (p) { if (!seen[p.url]) window.POSTS.push(p); });
})();
`;
  const before = fs.existsSync(AUTO_FILE) ? fs.readFileSync(AUTO_FILE, "utf8") : "";
  if (src !== before) fs.writeFileSync(AUTO_FILE, src);
  const added = out.filter((p) => !prev.some((q) => q.url === p.url)).map((p) => p.title);
  console.log(`posts-auto.js: ${out.length} imported post(s)` + (added.length ? `, new: ${added.join(" | ")}` : ""));
}

async function writeStats(data) {
  const file = path.join(ROOT, "assets/js/stats.js");
  let prev = {};
  try { const w = {}; vm.runInNewContext(fs.readFileSync(file, "utf8"), { window: w }); prev = w.STATS || {}; } catch (e) { /* first run */ }
  const stars = {}, npm = {}, prs = {};
  for (const p of data.PROJECTS) {
    try { stars[p.repo] = (await getJSON("https://api.github.com/repos/simplymanas/" + p.repo)).stargazers_count; }
    catch (e) { stars[p.repo] = (prev.stars && prev.stars[p.repo]) ?? p.stars; console.warn("stars:", e.message); }
    if (p.prs) {
      try { prs[p.repo] = (await getJSON("https://api.github.com/search/issues?per_page=1&q=" + encodeURIComponent("repo:simplymanas/" + p.repo + " is:pr"))).total_count; }
      catch (e) { prs[p.repo] = (prev.prs && prev.prs[p.repo]) ?? p.prs; console.warn("prs:", e.message); }
    }
    if (p.npm) {
      try { npm[p.npm] = (await getJSON("https://registry.npmjs.org/" + p.npm + "/latest")).version; }
      catch (e) { if (prev.npm && prev.npm[p.npm]) npm[p.npm] = prev.npm[p.npm]; console.warn("npm:", e.message); }
    }
  }
  const same = JSON.stringify({ stars, npm, prs }) === JSON.stringify({ stars: prev.stars, npm: prev.npm, prs: prev.prs });
  const updated = same && prev.updated ? prev.updated : new Date().toISOString().slice(0, 10);
  const out = "/* Generated by tools/prerender.js. Do not edit by hand. */\nwindow.STATS = " +
    JSON.stringify({ updated, stars, npm, prs }, null, 2) + ";\n";
  fs.writeFileSync(file, out);
  console.log("stats.js: " + (same ? "unchanged" : "updated") + " (" + updated + ")");
}

function writeFeed(data) {
  const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const base = data.SITE.url;
  const sec = {};
  data.SECTIONS.forEach((s) => { sec[s.id] = s.name; });
  const posts = data.POSTS.map((p, i) => ({ p, i })).sort((a, b) => b.p.date.localeCompare(a.p.date) || a.i - b.i).map((x) => x.p);
  const items = posts.map((p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${esc(p.url)}</link>
      <guid isPermaLink="false">simplymanas-${esc(p.id)}</guid>
      <pubDate>${new Date(p.date + "T00:00:00Z").toUTCString()}</pubDate>
      <category>${esc(sec[p.section] || p.section)}</category>
      <description>${esc((p.gist || p.why) + " (" + p.source + ")")}</description>
    </item>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Manas Dash: writing</title>
    <link>${esc(base)}blog.html</link>
    <atom:link href="${esc(base)}feed.xml" rel="self" type="application/rss+xml"/>
    <description>${esc(data.SITE.tagline)}</description>
    <language>en</language>
    <lastBuildDate>${new Date(posts[0].date + "T00:00:00Z").toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  fs.writeFileSync(path.join(ROOT, "feed.xml"), xml);
  console.log("feed.xml: " + posts.length + " items");
}

(async () => {
  await writeAutoPosts(loadData(false));
  const data = loadData();
  await writeStats(data);
  writeFeed(data);
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  let changed = 0;

  for (const name of PAGES) {
    const file = path.join(ROOT, name + ".html");
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    // networkidle lets live GitHub star counts arrive; carry on if a request hangs.
    await page.goto(pathToFileURL(file).href, { waitUntil: "networkidle", timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(300);
    if (errors.length) throw new Error(`${name}.html: script error: ${errors.join("; ")}`);

    const parts = await page.evaluate(() =>
      Array.prototype.map.call(document.querySelectorAll("[data-pre][id]"), (n) => [n.id, n.innerHTML.trim()])
    );
    let src = fs.readFileSync(file, "utf8");
    const before = src;
    for (const [id, html] of parts) {
      if (!html) throw new Error(`${name}.html: #${id} rendered empty`);
      const re = new RegExp(`(<!--pre:${id}-->)[\\s\\S]*?(<!--/pre:${id}-->)`);
      if (!re.test(src)) throw new Error(`${name}.html: no <!--pre:${id}--> markers in the file`);
      src = src.replace(re, (_, open, close) => open + html + close);
    }
    if (src !== before) { fs.writeFileSync(file, src); changed++; }
    console.log(`${name}.html: ${parts.length} parts${src !== before ? ", updated" : ", unchanged"}`);
    await page.close();
  }

  await browser.close();
  console.log(`${changed} file(s) updated`);
})().catch((e) => { console.error(e.message); process.exit(1); });
