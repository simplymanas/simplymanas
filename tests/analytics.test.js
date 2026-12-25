// GoatCounter: off without a code and off the live host; on the live host it counts
// visits, email links (by subject) and links to other sites.
const LIVE = "https://simplymanas.github.io/simplymanas/";

// A stand-in for gc.zgo.at/count.js that records what would be sent.
const STUB = `window.__gc = []; window.goatcounter = { count: function (o) { window.__gc.push(o); } };
window.goatcounter.count({ path: location.pathname });`;

async function livePage(browser, base, code) {
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const scriptRequests = [];
  // Serve the live address from the local copy, with the given GoatCounter code.
  await ctx.route(LIVE + "**", async (route) => {
    const rel = route.request().url().slice(LIVE.length) || "index.html";
    const response = await route.fetch({ url: base + rel });
    if (/^assets\/js\/data\.js/.test(rel)) {
      const body = (await response.text()).replace(/goatcounter: "[^"]*"/, `goatcounter: "${code}"`);
      return route.fulfill({ response, body });
    }
    return route.fulfill({ response });
  });
  await ctx.route("https://gc.zgo.at/**", (route) => { scriptRequests.push(route.request().url()); route.fulfill({ contentType: "text/javascript", body: STUB }); });
  // Keep clicks on the page: no mail client, no new tabs.
  await ctx.addInitScript(() => window.addEventListener("click", (e) => e.preventDefault()));
  const page = await ctx.newPage();
  return { ctx, page, scriptRequests };
}

module.exports = async ({ browser, base, check, data }) => {
  check(data.SITE.goatcounter !== undefined, "SITE.goatcounter is defined in data.js");

  // On: visit and events are counted
  {
    const { ctx, page, scriptRequests } = await livePage(browser, base, "testsite");
    await page.goto(LIVE + "index.html");
    await page.waitForFunction(() => window.__gc && window.__gc.length > 0, null, { timeout: 5000 }).catch(() => {});
    const src = await page.evaluate(() => (document.querySelector("script[data-goatcounter]") || {}).getAttribute && document.querySelector("script[data-goatcounter]").getAttribute("data-goatcounter"));
    check(src === "https://testsite.goatcounter.com/count", `script points at the site's GoatCounter (${src})`);
    check(scriptRequests.length === 1, "count.js loaded once");
    check(await page.evaluate(() => window.__gc.some((e) => e.path === "/simplymanas/index.html")), "visit counted");

    await page.click(".cta a.btn >> text=Ask for a free class");
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await page.click("#contact a[href*='linkedin.com']");
    await page.click(".hero-actions a[href='work.html']").catch(() => {});
    const events = await page.evaluate(() => window.__gc.filter((e) => e.event).map((e) => e.path));
    check(events.includes("email: Free class request"), `Ask for a free class counted (${events.join(", ")})`);
    check(events.includes("out: www.linkedin.com"), "LinkedIn link counted");
    check(events.length === 2, "links within the site are not counted as events");
    await ctx.close();
  }

  // Off: no code set
  {
    const { ctx, page, scriptRequests } = await livePage(browser, base, "");
    await page.goto(LIVE + "index.html");
    await page.waitForTimeout(800);
    check(scriptRequests.length === 0 && (await page.locator("script[data-goatcounter]").count()) === 0, "no analytics when SITE.goatcounter is empty");
    await ctx.close();
  }

  // Off: code set, but not on the live host (local runs, tests, pre-render)
  {
    const ctx = await browser.newContext();
    const requests = [];
    await ctx.route("https://gc.zgo.at/**", (route) => { requests.push(route.request().url()); route.abort(); });
    await ctx.route(base + "assets/js/data.js*", async (route) => {
      const response = await route.fetch();
      route.fulfill({ response, body: (await response.text()).replace(/goatcounter: "[^"]*"/, 'goatcounter: "testsite"') });
    });
    const page = await ctx.newPage();
    await page.goto(base + "index.html");
    await page.waitForTimeout(800);
    check(requests.length === 0, "no analytics off the live host");
    await ctx.close();
  }
};
