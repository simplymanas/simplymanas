// My collection: shelf, summaries, read and saved marks, filters, search, share links.
const SIZES = [{ w: 380, h: 820 }, { w: 720, h: 1000 }, { w: 1366, h: 900 }];

module.exports = async ({ browser, base, check, data }) => {
  const N = data.POSTS.length;
  const mcp = data.POSTS.filter((p) => p.section === "mcp").length;
  const mcpName = data.SECTIONS.find((s) => s.id === "mcp").name;
  const URL_ = base + "collection.html";

  for (const s of SIZES) {
    const tag = `[${s.w}px]`;
    const ctx = await browser.newContext({ viewport: { width: s.w, height: s.h }, permissions: ["clipboard-read", "clipboard-write"] });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error" && !/quotable|kurokeita|ERR_|status of [45]/.test(m.text())) errors.push(m.text()); });
    await page.goto(URL_);
    await page.waitForTimeout(800);

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
    check(overflow, `${tag} no sideways page scroll`);
    const counts = await page.evaluate(() => ({ spines: document.querySelectorAll(".spine").length, posts: document.querySelectorAll(".post").length, secs: document.querySelectorAll(".sec").length }));
    check(counts.spines === N && counts.posts === N && counts.secs === data.SECTIONS.length, `${tag} renders ${N} spines, ${N} posts, ${data.SECTIONS.length} sections (${JSON.stringify(counts)})`);
    const tabCounts = await page.evaluate(() => [...document.querySelectorAll(".tab")].map((t) => [t.dataset.sec, +t.querySelector(".count").innerText.match(/\d+/)[0]]));
    const wantTabs = [["all", N]].concat(data.SECTIONS.map((s) => [s.id, data.POSTS.filter((p) => p.section === s.id).length]));
    check(JSON.stringify(tabCounts) === JSON.stringify(wantTabs), `${tag} each topic tab shows its count (${tabCounts.map((t) => t.join(" ")).join(", ")})`);

    const small = await page.evaluate(() => {
      const out = [];
      document.querySelectorAll("button, select, input, .btn, .link, .bar-nav a, .mono, .menu-btn, .tab, .foot-icons a, .more, .tag").forEach((n) => {
        const r = n.getBoundingClientRect();
        if (!r.width || !r.height || n.closest("dialog") || n.closest("[hidden]")) return;
        if (r.height < 44 || r.width < 24) out.push((n.id || n.className || n.tagName) + " " + Math.round(r.width) + "x" + Math.round(r.height));
      });
      return out;
    });
    check(small.length === 0, `${tag} touch targets >= 44px tall ${small.length ? JSON.stringify(small.slice(0, 8)) : ""}`);

    // Spine opens summary; arrows and buttons step through
    await page.locator(".spine").first().scrollIntoViewIfNeeded();
    await page.locator(".spine").first().click();
    check(await page.locator("#summary").evaluate((d) => d.open), `${tag} spine click opens the summary`);
    const t1 = await page.locator("#sum-title").textContent();
    const dlg = await page.evaluate(() => { const r = document.getElementById("summary").getBoundingClientRect(); return { l: r.left, r: r.right }; });
    check(dlg.l >= 0 && dlg.r <= s.w, `${tag} summary fits the screen`);
    await page.keyboard.press("ArrowRight");
    const t2 = await page.locator("#sum-title").textContent();
    check(t1 !== t2, `${tag} ArrowRight steps to the next article`);
    await page.keyboard.press("ArrowLeft");
    check((await page.locator("#sum-title").textContent()) === t1, `${tag} ArrowLeft steps back`);
    await page.click("#sum-next");
    check((await page.locator("#sum-title").textContent()) === t2, `${tag} Next button works`);
    await page.click("#sum-prev");
    check((await page.locator("#sum-title").textContent()) === t1, `${tag} Previous button works`);
    await page.click("#sum-read");
    check((await page.locator("#counter").textContent()).startsWith(`1 of ${N}`), `${tag} Mark as read updates the counter`);
    check(await page.locator(".spine").first().evaluate((n) => n.classList.contains("is-read")), `${tag} spine shows read tick`);
    check(await page.locator("#toast").isVisible(), `${tag} toast appears with Undo`);
    await page.click("#sum-copy");
    await page.waitForTimeout(150);
    check((await page.locator("#toast-text").textContent()).includes("copied"), `${tag} Copy shows confirmation`);
    check(/^https:\/\//.test(await page.locator("#sum-open").getAttribute("href")), `${tag} Read original links to the source`);
    await page.keyboard.press("Escape");
    check(!(await page.locator("#summary").evaluate((d) => d.open)), `${tag} Esc closes the summary`);

    check((await page.locator(".sec .progress i").first().evaluate((n) => n.style.width)) !== "0%", `${tag} section progress line moved`);
    check((await page.locator(".post.is-read").count()) === 1, `${tag} headline marked read in the list`);

    const firstUnread = page.locator(".post:not(.is-read) .post-actions .link:last-child").first();
    await firstUnread.scrollIntoViewIfNeeded();
    await firstUnread.click();
    check((await page.locator("#counter").textContent()).startsWith(`2 of ${N}`), `${tag} Mark as read on a card`);
    await page.click("#toast-undo");
    check((await page.locator("#counter").textContent()).startsWith(`1 of ${N}`), `${tag} Undo restores the count`);

    // Save and status filter
    await page.locator(".post .save").nth(2).click();
    await page.selectOption("#status", "saved");
    check((await page.locator(".post").count()) === 1, `${tag} Saved filter shows the saved post`);
    await page.selectOption("#status", "read");
    check((await page.locator(".post").count()) === 1, `${tag} Read filter shows 1 post`);
    await page.selectOption("#status", "unread");
    check((await page.locator(".post").count()) === N - 1, `${tag} Unread filter shows ${N - 1} posts`);
    await page.selectOption("#status", "all");

    await page.selectOption("#role", "lead");
    const leadN = await page.locator(".post").count();
    check(leadN > 0 && leadN <= N, `${tag} role filter works (${leadN})`);
    await page.selectOption("#role", "all");

    // Section tab, and Pick one respects it
    await page.locator('.tab[data-sec="mcp"]').click();
    check((await page.locator(".sec").count()) === 1 && (await page.locator(".post").count()) === mcp, `${tag} MCP tab shows one section of ${mcp}`);
    check((await page.locator(".spine.is-dim").count()) === N - mcp, `${tag} shelf dims spines outside the filter`);
    await page.click("#pick");
    check(await page.locator("#summary").evaluate((d) => d.open), `${tag} Pick one opens a summary`);
    check((await page.locator("#sum-meta").textContent()).includes(mcpName), `${tag} Pick one chose from the current filter`);
    await page.click("#sum-close");
    await page.locator('.tab[data-sec="all"]').click();

    // Search
    await page.locator("body").click({ position: { x: 5, y: 300 } });
    await page.keyboard.press("/");
    check(await page.evaluate(() => document.activeElement.id === "q"), `${tag} / focuses search`);
    await page.keyboard.type("zzqx");
    await page.waitForTimeout(250);
    check(await page.locator("#empty").isVisible(), `${tag} friendly message when nothing matches`);
    await page.click("#clear-filters");
    check((await page.locator(".post").count()) === N, `${tag} Clear restores the list`);
    await page.fill("#q", "mcp");
    await page.waitForTimeout(250);
    check((await page.locator(".post").count()) >= mcp, `${tag} search 'mcp' finds the MCP pieces`);
    await page.fill("#q", "");
    await page.waitForTimeout(250);

    // Shareable summary links
    await page.locator(".spine").nth(2).click();
    await page.waitForTimeout(300);
    const shareId = new URL(page.url()).searchParams.get("a");
    check(!!shareId, `${tag} opening a summary puts ?a= in the address (${shareId})`);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(200);
    check(!new URL(page.url()).searchParams.get("a"), `${tag} closing it removes ?a=`);
    const sp = await ctx.newPage();
    await sp.goto(URL_ + "?a=" + shareId);
    await sp.waitForTimeout(600);
    check(await sp.evaluate(() => document.getElementById("summary").open), `${tag} ?a= link opens that summary`);
    await sp.click("#sum-link");
    await sp.waitForTimeout(300);
    check((await sp.locator("#toast-text").textContent()).includes("Link copied"), `${tag} Copy link confirms`);
    await sp.close();
    check((await page.locator("#hero-sub").textContent()).includes(`of the ${N} pieces have a short summary`), `${tag} intro states how many have summaries`);

    // Marks survive a reload; clear and undo
    await page.reload();
    await page.waitForTimeout(400);
    check((await page.locator("#counter").textContent()).startsWith(`1 of ${N}`), `${tag} read marks survive reload`);
    check((await page.locator('.post .save[aria-pressed="true"]').count()) === 1, `${tag} saved marks survive reload`);
    await page.locator("#clear-marks").scrollIntoViewIfNeeded();
    await page.click("#clear-marks");
    check((await page.locator("#counter").textContent()).startsWith(`0 of ${N}`), `${tag} Clear my marks resets to 0`);
    await page.click("#toast-undo");
    check((await page.locator("#counter").textContent()).startsWith(`1 of ${N}`), `${tag} Undo clear restores marks`);

    // Keyboard
    await page.evaluate(() => document.querySelector(".spine").focus());
    await page.keyboard.press("Enter");
    check(await page.locator("#summary").evaluate((d) => d.open), `${tag} Enter on a focused spine opens the summary`);
    await page.keyboard.press("Escape");
    check(await page.evaluate(() => document.activeElement.classList.contains("spine")), `${tag} focus returns to the spine after close`);

    check(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), `${tag} still no sideways scroll`);
    check(errors.length === 0, `${tag} no console errors ${errors.length ? JSON.stringify(errors) : ""}`);
    await ctx.close();
  }

  // The old writing.html redirects with its query
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(base + "writing.html?s=mcp");
  await page.waitForTimeout(600);
  check(page.url().includes("collection.html?s=mcp"), "writing.html?s=mcp redirects to " + page.url().split("/").pop());
  check((await page.locator('.tab[aria-pressed="true"]').textContent()).includes("MCP"), "MCP tab selected after redirect");
  await ctx.close();
};
