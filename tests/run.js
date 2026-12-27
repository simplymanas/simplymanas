#!/usr/bin/env node
/*
  Browser tests for the site.

    npm install
    npx playwright install chromium
    npm test                 run every tests/*.test.js
    npm test -- collection   run only files whose name contains "collection"
    VERBOSE=1 npm test       also list the checks that pass

  Every check is listed and explained in tests/CHECKS.md.

  Serves the repo on a free local port and runs each test file in headless
  Chromium. Expected counts come from assets/js/data.js (plus the imported posts),
  so adding a post or a project does not break the tests.
  GitHub runs this on every pull request (.github/workflows/checks.yml).
*/
const http = require("http");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json", ".xml": "application/xml", ".svg": "image/svg+xml", ".png": "image/png",
  ".jpg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8"
};

function serve() {
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    // Like GitHub Pages: the site also lives under /simplymanas/, and a missing page gets 404.html.
    if (p === "/simplymanas" || p.startsWith("/simplymanas/")) p = p.slice("/simplymanas".length) || "/";
    if (p.endsWith("/")) p += "index.html";
    const file = path.join(ROOT, p);
    if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      return fs.createReadStream(path.join(ROOT, "404.html")).pipe(res);
    }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server)));
}

function loadData() {
  const w = {};
  const ctx = vm.createContext({ window: w });
  for (const f of ["assets/js/data.js", "assets/js/posts-auto.js", "assets/js/stats.js"]) {
    const file = path.join(ROOT, f);
    if (fs.existsSync(file)) vm.runInContext(fs.readFileSync(file, "utf8"), ctx);
  }
  return w;
}

(async () => {
  const only = process.argv.slice(2);
  const files = fs.readdirSync(__dirname)
    .filter((f) => f.endsWith(".test.js") && (!only.length || only.some((o) => f.includes(o))))
    .sort();
  const server = await serve();
  const base = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch();
  let failures = 0, checks = 0;
  const check = (ok, msg) => {
    checks++;
    if (!ok) { failures++; console.log("  FAIL " + msg); }
    else if (process.env.VERBOSE) console.log("  ok   " + msg);
  };

  for (const f of files) {
    console.log("\n# " + f);
    const before = failures, start = checks;
    try {
      await require(path.join(__dirname, f))({ browser, base, check, data: loadData() });
    } catch (e) {
      failures++;
      console.log("  FAIL crashed: " + (e.stack || e.message));
    }
    console.log(`  ${checks - start} checks, ${failures - before} failure(s)`);
  }

  await browser.close();
  server.close();
  console.log(`\n${checks} checks, ${failures} failure(s)`);
  process.exit(failures ? 1 : 0);
})();
