// A missing page, even a nested one, shows the site's own 404 page with working styles and links.
module.exports = async ({ browser, base, check, data }) => {
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const bad = [];
  page.on("response", (r) => { if (r.status() >= 400 && !r.url().includes("no/such")) bad.push(r.status() + " " + r.url()); });
  const res = await page.goto(base + "simplymanas/no/such/page.html");
  check(res.status() === 404, `missing page returns 404 (${res.status()})`);
  check((await page.title()) === "Page not found · Manas Dash", "404 page title");
  const s = await page.evaluate(() => ({
    bg: getComputedStyle(document.querySelector(".banner-lost")).backgroundImage,
    font: getComputedStyle(document.querySelector("h1")).fontFamily,
    bar: document.querySelectorAll("#bar .bar-nav a").length,
    foot: document.querySelectorAll("#foot-icons a").length,
    links: [...document.querySelectorAll("main a")].map((a) => a.pathname),
    robots: document.querySelector('meta[name="robots"]').content
  }));
  check(s.bg.includes("banners/lost-1600.webp"), "404 banner photo loads (" + s.bg.slice(0, 60) + ")");
  check(/Great Vibes/.test(s.font), "404 heading uses the site font");
  check(s.bar === data.NAV.filter((n) => n.top).length, `404 top bar has its links (${s.bar})`);
  check(s.foot >= 10, `404 footer icons (${s.foot})`);
  check(s.links.length === 5 && s.links.every((p) => /^\/simplymanas\/[\w.-]+$/.test(p)), "404 links point into /simplymanas/: " + s.links.join(" "));
  check(s.robots === "noindex", "404 page is noindex");
  check(!errors.length, "no script errors on 404: " + errors.join("; "));
  check(!bad.length, "every 404 page asset loads: " + bad.join(", "));
  await page.click("#menu-btn");
  check(await page.evaluate(() => document.getElementById("drawer").open), "menu opens on the 404 page");
  await ctx.close();
};
