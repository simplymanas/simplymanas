// Every page at three screen sizes: layout, menu, slider, touch targets, page content.
const PAGES = ["index", "work", "blog", "collection", "opensource", "giving-back", "storytelling", "about"];
const SIZES = [{ w: 380, h: 820 }, { w: 720, h: 1000 }, { w: 1366, h: 900 }];
const FOOTER_ICONS = 10; // FOOT in site.js

// Requests to outside services can fail in CI; the scripts fall back, so ignore those errors.
// A count box holds the number plus hidden " (… pieces)" text for screen readers; take the number.
const num = (t) => +((String(t).match(/\d+/) || [NaN])[0]);

const NETWORK_NOISE = /api\.github\.com|quotable|kurokeita|ytimg|ERR_|status of 4|status of 5/;

module.exports = async ({ browser, base, check, data }) => {
  const posts = data.POSTS.length;
  const allPhotos = data.PHOTOS.length, homePhotos = data.PHOTOS.filter((p) => p.home).length;
  const navCount = data.NAV_EXTRA.length + data.NAV.length;
  const profiles = data.PROFILES.length;

  for (const s of SIZES) {
    const ctx = await browser.newContext({ viewport: { width: s.w, height: s.h }, permissions: ["clipboard-read", "clipboard-write"] });
    for (const name of PAGES) {
      const page = await ctx.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => { if (m.type() === "error" && !NETWORK_NOISE.test(m.text())) errors.push(m.text()); });
      await page.goto(base + name + ".html");
      await page.waitForTimeout(1200);
      const tag = `[${name} ${s.w}px]`;

      const ov = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      check(ov <= 0, `${tag} no sideways scroll (${ov})`);
      const h1 = await page.evaluate(() => { const r = document.querySelector(".banner h1").getBoundingClientRect(); return { l: r.left, r: r.right }; });
      check(h1.l >= 0 && h1.r <= s.w, `${tag} banner title fits (${Math.round(h1.l)}–${Math.round(h1.r)})`);

      // Bar: links on wide screens, Menu button always
      const navVisible = await page.locator(".bar-nav").isVisible();
      check(s.w >= 1366 ? navVisible : !navVisible, `${tag} top links ${navVisible ? "shown" : "hidden"}`);
      check(await page.locator("#menu-btn").isVisible(), `${tag} Menu button visible`);
      if (navVisible && name !== "index") {
        const cur = await page.locator('.bar-nav a[aria-current="page"]').count();
        const want = data.NAV.some((n) => n.top && n.href === name + ".html") ? 1 : 0;
        check(cur === want, `${tag} current page marked in top links (${cur})`);
      }

      // Touch targets
      const small = await page.evaluate(() => {
        const bad = [];
        document.querySelectorAll("button, select, input, .btn, .link, .bar-nav a, .mono, .menu-btn, .foot-icons a, .more, .tag, .hero-link, .s-arrow, .dot-btn, .offer-nav a").forEach((n) => {
          const r = n.getBoundingClientRect();
          if (!r.width || !r.height || n.closest("dialog:not([open])")) return;
          const inline = n.matches(".more, .tag, .link") && n.closest("p, li") && getComputedStyle(n).display === "inline";
          if (r.height < 24 || (!inline && r.height < 44 && !n.matches(".tag, .more"))) bad.push((n.className || n.tagName) + ":" + Math.round(r.height));
        });
        return bad.slice(0, 6);
      });
      check(small.length === 0, `${tag} touch targets ${small.join(", ")}`);

      check((await page.locator("#foot-icons a").count()) === FOOTER_ICONS, `${tag} ${FOOTER_ICONS} footer icons`);

      // Quote (falls back to the local list if the API fails)
      if (await page.locator(".quote-slot").count()) {
        await page.waitForSelector(".quote-slot.is-in .q-text", { timeout: 12000 }).catch(() => {});
        const q = await page.locator(".quote-slot .q-text").first().textContent().catch(() => "");
        const a = await page.locator(".quote-slot .q-author").first().textContent().catch(() => "");
        check(q.length > 5 && a.length > 2, `${tag} quote shown: ${q.slice(0, 50)}… ${a}`);
      }

      // Menu (on two pages per size)
      if (name === "work" || name === "index") {
        await page.click("#menu-btn");
        await page.waitForTimeout(400);
        const d = await page.evaluate(() => {
          const d = document.getElementById("drawer"), r = d.getBoundingClientRect();
          return { open: d.open, right: Math.round(r.right), left: Math.round(r.left), vw: innerWidth,
            nav: d.querySelectorAll(".drawer-nav a").length, prof: d.querySelectorAll(".drawer-profiles a").length,
            icons: d.querySelectorAll(".dp-icon svg, .dp-icon .pr-glyph").length,
            focus: document.activeElement.closest("#drawer") !== null,
            exp: document.getElementById("menu-btn").getAttribute("aria-expanded"),
            cur: (d.querySelector('[aria-current="page"] .dn-name') || {}).textContent };
        });
        check(d.open && d.right === d.vw && d.left >= 0, `${tag} menu opens on the right (${d.left}–${d.right} of ${d.vw})`);
        check(d.nav === navCount && d.prof === profiles && d.icons === profiles, `${tag} menu has ${navCount} pages and ${profiles} profiles (${d.nav}, ${d.prof}, icons ${d.icons})`);
        check(d.focus && d.exp === "true", `${tag} focus moves into menu, aria-expanded true`);
        check(name === "work" ? d.cur === "Work" : d.cur === "Home", `${tag} current page marked in menu (${d.cur})`);
        const menuCounts = (await page.locator(".drawer-nav .dn-name .count").allInnerTexts()).map(num);
        check(menuCounts.length === 2 && menuCounts.every((n) => n === posts), `${tag} menu shows ${posts} beside Writing and My collection (${menuCounts.join(", ")})`);
        await page.keyboard.press("Escape");
        await page.waitForTimeout(300);
        const after = await page.evaluate(() => ({ open: document.getElementById("drawer").open, f: document.activeElement.id, lock: document.documentElement.classList.contains("drawer-open") }));
        check(!after.open && after.f === "menu-btn" && !after.lock, `${tag} Esc closes menu, focus back on Menu`);
        await page.click("#menu-btn");
        await page.waitForTimeout(350);
        await page.mouse.click(5, s.h / 2);
        await page.waitForTimeout(300);
        check(!(await page.evaluate(() => document.getElementById("drawer").open)), `${tag} clicking outside closes menu`);
      }

      // Slider
      if (await page.locator("[data-slider]").count()) {
        const photos = name === "index" ? homePhotos : allPhotos;
        const n = await page.locator(".slide").count();
        check(n === photos, `${tag} slider has ${n} of ${photos} photos`);
        await page.locator(".slider").scrollIntoViewIfNeeded();
        const curIdx = () => page.evaluate(() => [...document.querySelectorAll(".dot-btn")].findIndex((d) => d.getAttribute("aria-current") === "true"));
        const i0 = await curIdx();
        await page.click('.s-arrow[aria-label="Next photo"]');
        await page.waitForTimeout(800);
        const i1 = await curIdx();
        check(i1 === (i0 + 1) % photos, `${tag} Next photo moves ${i0}→${i1}`);
        const visible = await page.evaluate(() => { const t = document.querySelector(".slides"); return Math.round(t.scrollLeft / t.clientWidth); });
        check(visible === i1, `${tag} track scrolled to photo ${visible}`);
        await page.click(".dot-btn >> nth=4");
        await page.waitForTimeout(800);
        check((await curIdx()) === 4, `${tag} dot jumps to photo 5`);
        const imgs = await page.evaluate(() => [...document.querySelectorAll(".slide img")].slice(0, 2).every((i) => i.complete && i.naturalWidth > 0));
        check(imgs, `${tag} first photos load`);
        await page.click(".s-pause");
        check((await page.locator(".s-pause").textContent()) === "Play", `${tag} Pause toggles to Play`);
      }

      if (name === "index") {
        const hero = await page.locator(".hero-actions a").allTextContents();
        check(hero.join("|") === "My work|Writing|Contact", `${tag} hero actions: ${hero.join(", ")}`);
        check((await page.locator(".hero-line").textContent()).includes("Bringing AI into production"), `${tag} positioning headline`);
        const featured = data.PROJECTS.find((p) => p.featured);
        check((await page.locator("#featured .feature-name").textContent()) === featured.name, `${tag} featured project`);
        const meta = await page.locator("#featured .feature-meta").textContent();
        check(/^MIT licence · Latest: v\d+\.\d+\.\d+$/.test(meta), `${tag} project meta without stars or dates: ${meta}`);
        const flinks = await page.locator("#featured .feature-links a").allTextContents();
        check(flinks.length === 3 && (await page.locator("#featured .feature-links .btn").count()) === 1, `${tag} featured: one button, two links (${flinks.length})`);
        const ftext = await page.locator("#featured .feature").textContent();
        check(!/\{prs\}|20\d\d\)|as of/.test(ftext), `${tag} featured card has no placeholders or day stamps`);
        check((await page.locator("#selected .pick").count()) === data.SITE.flagship.length, `${tag} selected pieces`);
        check(num(await page.locator(".all-link .count").innerText()) === posts, `${tag} All writing link shows the count of ${posts}`);
        check((await page.locator("#beyond-cards .beyond-card").count()) === 2, `${tag} 2 beyond-work cards`);
        check((await page.locator("#selected .tag").first().getAttribute("href")).startsWith("collection.html?s="), `${tag} tags link to My collection`);
        check(await page.evaluate(() => { const i = document.querySelector(".hello-photo"); return i.complete && i.naturalWidth > 0; }), `${tag} avatar loads`);
        const order = await page.evaluate(() => [".hello", ".featured", ".selected", ".cta", ".beyond", "#contact"].map((q) => document.querySelector(q).getBoundingClientRect().top + scrollY));
        check(order.every((v, i) => i === 0 || v > order[i - 1]), `${tag} sections in the planned order`);
        await page.click(".hero-actions a[href='#contact']");
        await page.waitForTimeout(1500);
        check(await page.evaluate(() => { const r = document.getElementById("contact").getBoundingClientRect(); const atEnd = Math.abs(scrollY - (document.documentElement.scrollHeight - innerHeight)) < 2; return r.top > -10 && (r.top < 200 || (atEnd && r.top < innerHeight - 150)); }), `${tag} hero Contact jumps to Get in touch`);
        await page.click("#contact [data-open-menu]");
        await page.waitForTimeout(400);
        check(await page.evaluate(() => document.getElementById("drawer").open), `${tag} All my profiles opens the menu`);
        await page.keyboard.press("Escape");
        await page.waitForTimeout(300);
      }
      if (name === "work") {
        check((await page.locator("#stack h3").count()) === data.ABOUT.stack.length && (await page.locator("#facts div").count()) === data.ABOUT.facts.length, `${tag} stack and facts`);
        check((await page.locator("#case-mcp .case-list li").count()) === 8, `${tag} case study sections`);
      }
      if (name === "blog") {
        const e = await page.locator("#blog-list .entry").count(), y = await page.locator(".year-head .year").allTextContents();
        check(e === posts, `${tag} ${e} of ${posts} entries`);
        check(y.length >= 2 && y[0] > y[1], `${tag} grouped by year ${y.join(", ")}`);
        check(await page.locator(".reco a[href*='tech-lead-shelf']").count() === 2, `${tag} recommends The tech lead's shelf`);
        const total = await page.locator("#blog-count .count").innerText();
        check(num(total) === posts, `${tag} count box shows ${num(total)} of ${posts} pieces`);
        const perYear = (await page.locator(".year-head .count").allInnerTexts()).map(num);
        check(perYear.length === y.length && perYear.reduce((a, b) => a + b, 0) === posts, `${tag} year counts add up to ${posts} (${perYear.join("+")})`);
      }
      if (name === "opensource") {
        check((await page.locator(".proj").count()) === data.PROJECTS.length, `${tag} ${data.PROJECTS.length} projects`);
        check((await page.locator(".proj.is-featured .feature-name").textContent()) === data.PROJECTS.find((p) => p.featured).name, `${tag} featured project first`);
        const st = await page.locator('.proj:has(a[href$="/mind-maps"]) .stars .n').textContent();
        check(+st === data.STATS.stars["mind-maps"], `${tag} mind-maps stars ${st} from stats.js`);
        check(/Star counts from GitHub on \w+ \d+, \d{4}/.test(await page.locator("#stars-note").textContent()), `${tag} star counts dated`);
      }
      if (name === "giving-back") {
        const names = await page.locator(".help-name").allTextContents();
        check(data.GIVING.help.every((h) => names.includes(h.name)), `${tag} help cards: ${names.join(" / ")}`);
        const m = await page.locator("#teachers .help-cta a").getAttribute("href");
        check(m === "mailto:" + data.SITE.email + "?subject=" + encodeURIComponent("Free class: Teachers in government schools"), `${tag} per-card mail link`);
        const txt = (await page.locator("main").innerText()).toLowerCase();
        check(!/consult|training|book a session|speaking|fee\b/.test(txt.replace(/no fees/g, "")), `${tag} no paid offers on the page`);
        // The 100 MB video is not requested until someone presses play.
        const vid = [];
        page.on("request", (r) => { if (r.url().endsWith(".mp4")) vid.push(r.url()); });
        await page.route("**/*.mp4", (r) => r.fulfill({ status: 200, contentType: "video/mp4", body: "" }));
        check(vid.length === 0 && (await page.locator("video").count()) === 0, `${tag} video not loaded before play`);
        await page.click("a.vid-card");
        await page.waitForTimeout(300);
        check((await page.locator("video.vid-player").count()) === 1 && vid.length >= 1, `${tag} pressing play swaps in the video (${vid.length} request)`);
      }
      if (name === "storytelling") {
        const eps = data.STORIES.techTales.episodes.length, vids = data.STORIES.videos.length;
        check((await page.locator(".episode").count()) === eps, `${tag} ${eps} Tech Tales episodes`);
        check((await page.locator(".ep-cover img").count()) === eps, `${tag} episode covers`);
        check((await page.locator("#videos li").count()) === vids, `${tag} ${vids} videos`);
        await page.locator("#bb-episodes img").scrollIntoViewIfNeeded();
        await page.waitForTimeout(500);
        check(await page.evaluate(() => { const i = document.querySelector("#bb-episodes img"); return i.complete && i.naturalWidth > 0; }), `${tag} Back to Basics image loads`);
        check((await page.locator("#mm-list li").count()) >= 2, `${tag} mind maps list`);
      }
      if (name === "about") {
        check((await page.locator("#about-text p").count()) >= 1 && (await page.locator("#beyond li").count()) === data.ABOUT.beyond.length, `${tag} story and beyond`);
        await page.click("#copy-mail");
        await page.waitForTimeout(300);
        check((await page.locator("#toast-text").textContent()).includes("copied"), `${tag} copy email`);
        await page.click("#open-elsewhere");
        await page.waitForTimeout(400);
        check(await page.evaluate(() => document.getElementById("drawer").open), `${tag} All my profiles opens the menu`);
        await page.keyboard.press("Escape");
      }

      check(errors.length === 0, `${tag} no console errors ${errors.length ? JSON.stringify(errors) : ""}`);
      await page.close();
    }
    await ctx.close();
  }

  // Contact from the menu
  {
    const ctx = await browser.newContext({ viewport: { width: 380, height: 820 } });
    const page = await ctx.newPage();
    await page.goto(base + "blog.html");
    await page.click("#menu-btn");
    await page.click('.drawer-nav a[href="about.html#contact"]');
    await page.waitForLoadState("load");
    await page.waitForTimeout(1500);
    check(page.url().endsWith("about.html#contact"), "Contact in the menu opens about.html#contact");
    check(await page.evaluate(() => { const r = document.getElementById("contact").getBoundingClientRect(); return r.top < 200 && r.top > -10; }), "contact section in view");
    await page.click("#menu-btn");
    await page.click('.drawer-nav a[href="about.html#contact"]');
    await page.waitForTimeout(400);
    check(!(await page.evaluate(() => document.getElementById("drawer").open)), "same-page Contact link closes the menu");
    await ctx.close();
  }

  // Reduced motion: slider does not autoplay, menu has no animation
  {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 }, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto(base + "index.html");
    await page.waitForTimeout(6500);
    check((await page.locator(".s-pause").textContent()) === "Play", "reduced motion: slider starts paused");
    check(await page.evaluate(() => document.querySelector(".slides").scrollLeft === 0), "reduced motion: slider did not move by itself");
    await page.click("#menu-btn");
    check(await page.evaluate(() => getComputedStyle(document.getElementById("drawer")).animationName === "none"), "reduced motion: menu slide-in off");
    await ctx.close();
  }

  // Autoplay with normal motion
  {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(base + "index.html");
    await page.mouse.move(5, 5);
    await page.waitForTimeout(6500);
    check(await page.evaluate(() => document.querySelector('.dot-btn[aria-current="true"]') !== document.querySelector(".dot-btn")), "slider advanced by itself after 5.5s");
    await ctx.close();
  }
};
