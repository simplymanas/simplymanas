// Without JavaScript, the pre-rendered HTML still carries the content (what crawlers see).
module.exports = async ({ browser, base, check, data }) => {
  const posts = data.POSTS.length;
  const expect = {
    index: { ".bar-nav a": data.NAV.filter((n) => n.top).length, "#featured .feature": 1, "#selected .pick": data.SITE.flagship.length, "#beyond-cards .beyond-card": 2, ".slide": data.PHOTOS.filter((p) => p.home).length, "#featured .feature-links a": 3, ".all-link .count": 1, ".cta .btn": 2, ".hero-actions a": 3 },
    work: { "#case-mcp .case-list li": 7, "#stack h3": data.ABOUT.stack.length, "#facts div": data.ABOUT.facts.length },
    blog: { "#blog-list .entry": posts, ".year-head": 2, ".reco a": 2, "#blog-count .count": 1, ".year-head .count": 2 },
    collection: { ".post": posts, ".sec": data.SECTIONS.length, ".spine": posts, ".tab .count": data.SECTIONS.length + 1 },
    opensource: { ".proj": data.PROJECTS.length, "#stars-note": 1, ".feature-meta": 1 },
    "giving-back": { ".help-card": data.GIVING.help.length, "#rules li": data.GIVING.rules.length, ".soon-card .soon-hints li": data.GIVING.soon.hints.length, "a.vid-card[href$='.mp4']": 1, ".class-links a": 2, ".class-stats li": 3, ".give-kn [lang='kn']": 1 },
    storytelling: { ".episode": data.STORIES.techTales.episodes.length, "#videos li": data.STORIES.videos.length, ".slide": data.PHOTOS.length, "#unsplash-grid a": data.UNSPLASH.photos.length, "#unsplash-grid img[loading=lazy][width][height]": data.UNSPLASH.photos.length },
    about: { "#about-text p": 1, "#beyond li": data.ABOUT.beyond.length }
  };
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1366, height: 900 } });
  for (const [name, sels] of Object.entries(expect)) {
    const page = await ctx.newPage();
    await page.goto(base + name + ".html");
    const common = name === "index" ? { "#bar a": 7, "#foot-icons a": 10, "#contact a": 3 } : { "#bar a": 7, "#foot-icons a": 10, ".foot-cta a": 2 };
    for (const [sel, n] of Object.entries({ ...common, ...sels })) {
      const c = await page.locator(sel).count();
      check(c >= n, `[${name}] ${sel}: ${c} (want at least ${n})`);
    }
    const words = (await page.locator("main").innerText()).split(/\s+/).length;
    check(words > 150, `[${name}] ${words} words of content without JavaScript`);
    await page.close();
  }
  await ctx.close();
};
