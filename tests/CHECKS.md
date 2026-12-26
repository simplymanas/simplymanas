# What the tests check

`npm test` runs every `tests/*.test.js` file in headless Chromium and reports each check as it goes. This page lists every check, numbered, file by file.

```
npm test                  run all test files
npm test -- collection    run only files whose name contains "collection"
VERBOSE=1 npm test        also print the checks that pass
```

**How the runner works ([run.js](run.js)).** It serves the repository on a free local port, the way GitHub Pages does: the site also answers under `/simplymanas/`, and a missing page returns `404.html` with status 404. Expected counts are read from `assets/js/data.js`, `posts-auto.js` and `stats.js`, so adding a post, project or photo doesn't break a test. GitHub runs the suite on every pull request (`.github/workflows/checks.yml`). The run fails if any check fails or a test file crashes.

**Totals (26 December 2026).** Many checks repeat across pages and screen sizes, so the number of check *runs* is higher than the number of checks listed.

| File | Checks listed | Check runs |
|---|---:|---:|
| [analytics.test.js](analytics.test.js) | 9 | 9 |
| [collection.test.js](collection.test.js) | 46 | 134 |
| [lost.test.js](lost.test.js) | 11 | 11 |
| [nojs.test.js](nojs.test.js) | 10 groups | 66 |
| [pages.test.js](pages.test.js) | 63 | 383 |
| **Total** | | **603** |

Screen sizes used: **380 px** (phone), **720 px** (tablet) and **1366 px** (laptop).

---

## 1. analytics.test.js: GoatCounter

GoatCounter counts visits only on the live site, and only when a code is set in `SITE.goatcounter`. The test serves the local copy under the live address and swaps in a stand-in for GoatCounter's `count.js`, so nothing is ever sent.

| # | Check | Runs |
|---:|---|---:|
| 1 | `SITE.goatcounter` is defined in `data.js` | 1 |
| 2 | With a code set, the page loads a script that points at `https://<code>.goatcounter.com/count` | 1 |
| 3 | `count.js` is requested exactly once | 1 |
| 4 | The visit is counted with the path `/simplymanas/index.html` | 1 |
| 5 | Clicking **Ask for a free class** is counted as the event `email: Free class request` | 1 |
| 6 | Clicking the LinkedIn link is counted as `out: www.linkedin.com` | 1 |
| 7 | Links within the site are not counted (exactly two events after three clicks) | 1 |
| 8 | With an empty code, no analytics script is added or requested | 1 |
| 9 | With a code set but on a local address (tests, pre-render, your laptop), nothing is requested | 1 |

---

## 2. collection.test.js: My collection

Checks 10–53 run at every screen size (3 runs each). Checks 54–55 run once.

**Layout**

| # | Check |
|---:|---|
| 10 | No sideways page scroll |
| 11 | Renders one spine and one post per article, and one section per entry in `SECTIONS` |
| 12 | Every button, select, input, tab, link button and footer icon is at least 44 px tall and 24 px wide |

**The summary dialog**

| # | Check |
|---:|---|
| 13 | Clicking a spine on the shelf opens its summary |
| 14 | The summary fits within the screen |
| 15 | **→** steps to the next article |
| 16 | **←** steps back |
| 17 | The **Next** button steps forward |
| 18 | The **Previous** button steps back |
| 19 | **Mark as read** changes the counter to "1 of N" |
| 20 | The spine shows a read tick |
| 21 | A toast appears, with **Undo** |
| 22 | **Copy** shows a "copied" confirmation |
| 23 | **Read original** links to an `https://` source |
| 24 | **Esc** closes the summary |

**Read and saved marks**

| # | Check |
|---:|---|
| 25 | The section's progress line has moved off 0% |
| 26 | The article is marked read in the list too |
| 27 | **Mark as read** on a card changes the counter to "2 of N" |
| 28 | **Undo** puts the counter back to "1 of N" |

**Filters**

| # | Check |
|---:|---|
| 29 | After saving one post, the **Saved** filter shows exactly that post |
| 30 | The **Read** filter shows 1 post |
| 31 | The **Unread** filter shows N − 1 posts |
| 32 | The **role** filter (Tech lead) shows between 1 and N posts |
| 33 | The **MCP** tab shows one section, holding every MCP article |
| 34 | The shelf dims spines outside the filter |
| 35 | **Pick one** opens a summary |
| 36 | **Pick one** chooses from the current filter (the article is in the MCP section) |

**Search**

| # | Check |
|---:|---|
| 37 | Pressing **/** focuses the search box |
| 38 | A search with no matches shows a friendly message |
| 39 | **Clear** brings back the full list |
| 40 | Searching "mcp" finds at least all the MCP articles |

**Shareable links**

| # | Check |
|---:|---|
| 41 | Opening a summary adds `?a=<id>` to the address |
| 42 | Closing it removes `?a=` |
| 43 | Visiting a `?a=` link opens that summary |
| 44 | **Copy link** confirms with "Link copied" |
| 45 | The intro states how many of the N pieces have a short summary |

**Saved between visits**

| # | Check |
|---:|---|
| 46 | Read marks survive a reload |
| 47 | Saved marks survive a reload |
| 48 | **Clear my marks** resets the counter to 0 |
| 49 | **Undo** restores the cleared marks |

**Keyboard and final checks**

| # | Check |
|---:|---|
| 50 | **Enter** on a focused spine opens its summary |
| 51 | After closing, focus returns to that spine |
| 52 | Still no sideways scroll after all of the above |
| 53 | No console errors (failed calls to outside APIs are ignored) |

**The old address (once)**

| # | Check |
|---:|---|
| 54 | `writing.html?s=mcp` redirects to `collection.html?s=mcp`, keeping the query |
| 55 | After the redirect, the MCP tab is selected |

---

## 3. lost.test.js: the 404 page

Opens `/simplymanas/no/such/page.html`, a missing page nested two folders deep, at 1366 px.

| # | Check |
|---:|---|
| 56 | The server answers with status 404 |
| 57 | The page title is "Page not found · Manas Dash" |
| 58 | The banner photo loads (`banners/lost-1600.webp`), which shows the styles work even from a nested path |
| 59 | The heading uses the site's script font (Great Vibes) |
| 60 | The top bar has all its links |
| 61 | The footer has at least 10 profile icons |
| 62 | The page body has exactly 5 links, and each points into `/simplymanas/` |
| 63 | The page is marked `noindex` |
| 64 | No script errors |
| 65 | Every file the page asks for loads (no other 4xx or 5xx responses) |
| 66 | The **Menu** button opens the side menu |

---

## 4. nojs.test.js: content without JavaScript

Loads every page at 1366 px with JavaScript turned off. This is what search engines and very slow connections see: the pre-rendered HTML written by `tools/prerender.js`. Each count is a minimum ("at least").

| # | Page | Checks | Runs |
|---:|---|---|---:|
| 67 | Every page | Top bar has 7 links · footer has 10 icons · home: Get in touch has 3 links; other pages: footer call-to-action has 2 links | 24 |
| 68 | Every page | `main` holds more than 150 words | 8 |
| 69 | index | Top-bar page links · 1 featured project · the flagship writing picks · 2 beyond-work cards · the 5 home photos · 3 featured-project links · 2 call-to-action buttons · 3 hero links | 8 |
| 70 | work | 7 case-study sections · one heading per stack group · one row per fact | 3 |
| 71 | blog | One entry per post · 2 year headings · 2 recommendation links | 3 |
| 72 | collection | One post and one spine per article · one section per entry in `SECTIONS` | 3 |
| 73 | opensource | One card per project · the star-count note · the featured project's meta line | 3 |
| 74 | giving-back | One card per help offer · one item per rule · the mentorship hints · a video link ending `.mp4` · 2 links to BVLPS · 3 classroom numbers · the Kannada line (`lang="kn"`) | 7 |
| 75 | storytelling | One item per Tech Tales episode · one per video · all photos in the slider · all Unsplash photos, each image lazy-loaded with a width and height | 5 |
| 76 | about | At least one story paragraph · one item per beyond-work entry | 2 |

Total: 24 + 8 + 34 = 66 runs.

---

## 5. pages.test.js: every page at three sizes

Visits all 8 pages (index, work, blog, collection, opensource, giving-back, storytelling, about) at all three sizes, waits 1.2 seconds, then runs the checks below.

**On every page, at every size (24 runs each)**

| # | Check |
|---:|---|
| 77 | No sideways scroll |
| 78 | The banner title fits within the screen |
| 79 | The top links are shown at 1366 px and hidden at the smaller sizes |
| 80 | The **Menu** button is visible |
| 81 | Touch targets: buttons, links styled as buttons, bar links, footer icons and slider controls are at least 44 px tall. Inline text links must be at least 24 px. |
| 82 | Exactly 10 footer icons |
| 83 | A quote shows in the footer, with an author. If the quote API fails, the local list is used. |
| 84 | No console errors (failed calls to GitHub, the quote APIs and YouTube thumbnails are ignored) |

**At 1366 px, on every page except home (7 runs)**

| # | Check |
|---:|---|
| 85 | The current page is marked in the top links (`aria-current="page"`) when it has a top link |

**Side menu: home and work, at every size (6 runs each)**

| # | Check |
|---:|---|
| 86 | The menu opens against the right edge of the screen |
| 87 | It lists every page and every profile, and each profile has an icon |
| 88 | Focus moves into the menu, and the Menu button has `aria-expanded="true"` |
| 89 | The current page (Home or Work) is marked in the menu |
| 90 | **Esc** closes it, puts focus back on the Menu button and unlocks page scrolling |
| 91 | Clicking outside the menu closes it |

**Photo slider: home and storytelling, at every size (6 runs each)**

| # | Check |
|---:|---|
| 92 | The slider has the right number of photos: the 5 marked `home` on the home page, all of them on Storytelling |
| 93 | **Next photo** moves to the next photo |
| 94 | The track actually scrolls to that photo |
| 95 | Clicking the fifth dot jumps to photo 5 |
| 96 | The first two photos have loaded |
| 97 | **Pause** turns into **Play** |

**Home page (3 runs each)**

| # | Check |
|---:|---|
| 98 | The hero links read My work, Writing, Contact, in that order |
| 99 | The headline says "Bringing AI into production" |
| 100 | The featured project is the one marked `featured` in `PROJECTS` |
| 101 | Its meta line reads exactly "MIT licence · Latest: vX.Y.Z", with no star count or date |
| 102 | It has one button and two links |
| 103 | The card has no leftover `{prs}` placeholder, no "(… 2026)" day stamp and no "as of" |
| 104 | Selected writing shows every flagship piece |
| 105 | There are 2 beyond-work cards |
| 106 | The writing tags link to My collection (`collection.html?s=…`) |
| 107 | The portrait loads |
| 108 | Sections appear in the planned order: intro, featured project, writing, free classes, beyond work, contact |
| 109 | The hero's **Contact** link scrolls to Get in touch |
| 110 | **All my profiles** opens the side menu |

**Other pages (3 runs each, one per size)**

| # | Page | Check |
|---:|---|---|
| 111 | work | One heading per stack group and one row per fact |
| 112 | work | The MCP case study has 8 sections |
| 113 | blog | One entry per post |
| 114 | blog | Grouped by year, newest year first |
| 115 | blog | Two links recommend The tech lead's shelf |
| 116 | opensource | One card per project |
| 117 | opensource | The featured project comes first |
| 118 | opensource | The mind-maps star count matches `stats.js` |
| 119 | opensource | The star-count note carries a date ("Star counts from GitHub on Month D, YYYY") |
| 120 | giving-back | Every help card from `GIVING.help` is shown |
| 121 | giving-back | The Teachers card's email link has the subject "Free class: Teachers in government schools" |
| 122 | giving-back | No paid offers on the page: no "consult", "training", "book a session", "speaking" or "fee" (except "no fees") |
| 123 | giving-back | The 100 MB class video is not requested before anyone presses play |
| 124 | giving-back | Pressing play swaps in the video player and requests the video |
| 125 | storytelling | One item per Tech Tales episode |
| 126 | storytelling | Each episode has a cover image |
| 127 | storytelling | One item per video |
| 128 | storytelling | The Back to Basics image loads |
| 129 | storytelling | The mind-maps list has at least 2 items |
| 130 | about | At least one story paragraph, and one item per beyond-work entry |
| 131 | about | **Copy email** shows a "copied" toast |
| 132 | about | **All my profiles** opens the side menu |

**Contact from the menu (once, at 380 px)**

| # | Check |
|---:|---|
| 133 | **Contact** in the menu on the blog page opens `about.html#contact` |
| 134 | The contact section is in view |
| 135 | Tapping **Contact** again while already on that page closes the menu |

**Reduced motion (once, at 1366 px, with "reduce motion" turned on)**

| # | Check |
|---:|---|
| 136 | The slider starts paused (the button reads **Play**) |
| 137 | The slider hasn't moved by itself after 6.5 seconds |
| 138 | The menu opens without the slide-in animation |

**Normal motion (once, at 1366 px)**

| # | Check |
|---:|---|
| 139 | The slider has moved to another photo by itself after 6.5 seconds |

---

## Not part of `npm test`

`node tools/check.js` runs separately in CI (the `check` job). It doesn't open a browser. Instead it reads the HTML files and checks things like:
- each page's title and description lengths;
- links between pages;
- the sitemap and feed;
- the redirect and noindex pages;
- the "Views are my own" footer line.
