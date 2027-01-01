/* Shared by every page: top bar, right-side menu, footer icons, quote, photo slider. */
(function () {
  "use strict";

  var MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === "class") n.className = v;
        else if (k === "text") n.textContent = v;
        else if (k.indexOf("on") === 0) n.addEventListener(k.slice(2), v);
        else n.setAttribute(k, v === true ? "" : v);
      });
    }
    (children || []).forEach(function (c) {
      if (c === null || c === undefined) return;
      n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }

  function svgPath(d, size, opts) {
    var ns = "http://www.w3.org/2000/svg";
    var s = document.createElementNS(ns, "svg");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("width", size || 20);
    s.setAttribute("height", size || 20);
    s.setAttribute("aria-hidden", "true");
    s.setAttribute("focusable", "false");
    var p = document.createElementNS(ns, "path");
    p.setAttribute("d", d);
    if (opts && opts.stroke) { p.setAttribute("fill", "none"); p.setAttribute("stroke", "currentColor"); p.setAttribute("stroke-width", opts.stroke); p.setAttribute("stroke-linecap", "round"); }
    else p.setAttribute("fill", "currentColor");
    s.appendChild(p);
    return s;
  }
  function icon(id, size) {
    var d = window.ICONS && window.ICONS[id];
    return d ? svgPath(d, size) : null;
  }
  function longDate(iso) {
    var p = iso.split("-");
    return MONTHS_LONG[parseInt(p[1], 10) - 1] + " " + parseInt(p[2], 10) + ", " + p[0];
  }
  function copyText(text, done) {
    function fallback() {
      var ta = el("textarea", { style: "position:fixed;opacity:0;top:0;left:0", "aria-hidden": "true" });
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      ta.remove();
      done(ok);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else fallback();
  }

  var page = document.body.getAttribute("data-page") || "";
  var NAV = window.NAV || [], EXTRA = window.NAV_EXTRA || [];
  function hrefFor(id) {
    var all = NAV.concat(EXTRA);
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i].href;
    return "index.html";
  }

  /* ---------- Top bar ---------- */
  var drawer;
  function buildBar() {
    var bar = document.getElementById("bar");
    if (!bar) return;
    var links = NAV.filter(function (n) { return n.top; }).map(function (n) {
      return el("a", { href: n.href, "aria-current": n.id === page ? "page" : null, text: n.name });
    });
    var btn = el("button", {
      type: "button", class: "menu-btn", id: "menu-btn",
      "aria-haspopup": "dialog", "aria-controls": "drawer", "aria-expanded": "false",
      onclick: openDrawer
    }, [el("span", { class: "mb-wide", text: "More" }), el("span", { class: "mb-narrow", text: "Menu" }), svgPath("M4 7h16M4 12h16M4 17h16", 22, { stroke: 1.8 })]);
    bar.appendChild(el("a", { class: "mono", href: "index.html", "aria-label": "MD: Manas Dash, home", text: "MD" }));
    bar.appendChild(el("nav", { class: "bar-nav", "aria-label": "Site" }, links));
    bar.appendChild(btn);
  }

  /* ---------- Count badge: a number in a small box, e.g. the number of articles ---------- */
  // Screen readers hear "26 pieces"; everyone else sees the boxed number.
  function countBox(n, noun) {
    return el("span", { class: "count" }, [el("span", { class: "vh", text: " (" }), String(n), el("span", { class: "vh", text: " " + noun + ")" })]);
  }
  function postCount() { return (window.POSTS || []).length; }

  /* ---------- Right-side menu (pages + Elsewhere) ---------- */
  function buildDrawer() {
    var pages = EXTRA.concat(NAV);
    var navList = el("ul", { class: "drawer-nav" }, pages.map(function (n) {
      return el("li", null, [el("a", { href: n.href, "aria-current": n.id === page ? "page" : null }, [
        el("span", { class: "dn-name" }, [n.name, n.count === "posts" && postCount() ? countBox(postCount(), "pieces") : null]),
        n.blurb ? el("span", { class: "dn-blurb", text: n.blurb }) : null
      ])]);
    }));
    var profiles = el("ul", { class: "drawer-profiles" }, (window.PROFILES || []).map(function (p) {
      var ic = icon(p.id, 18) || el("span", { class: "pr-glyph", "aria-hidden": "true", text: p.name.charAt(0) });
      return el("li", null, [el("a", { href: p.url, target: "_blank", rel: "noopener me" }, [
        el("span", { class: "dp-icon" }, [ic]),
        el("span", { class: "dp-text" }, [el("span", { class: "dp-name", text: p.name }), el("span", { class: "dp-handle", text: p.stat || p.handle })])
      ])]);
    }));
    drawer = el("dialog", { class: "drawer", id: "drawer", "aria-labelledby": "drawer-title" }, [
      el("div", { class: "drawer-inner" }, [
        el("div", { class: "drawer-top" }, [
          el("img", { class: "drawer-avatar", src: "assets/img/avatar-256.jpg", alt: "", width: "52", height: "52" }),
          el("p", { class: "drawer-name" }, [el("span", { class: "script", id: "drawer-title", text: "Manas Dash" }), el("span", { class: "drawer-role", text: "Engineering leader · Bengaluru" })]),
          el("button", { type: "button", class: "icon-btn drawer-close", "aria-label": "Close menu", onclick: closeDrawer }, [svgPath("M5 5l14 14M19 5L5 19", 22, { stroke: 1.8 })])
        ]),
        el("nav", { "aria-label": "All pages" }, [navList]),
        el("h2", { class: "drawer-h", text: "Elsewhere" }),
        profiles,
        el("p", { class: "drawer-mail" }, [el("a", { href: "mailto:" + window.SITE.email }, [icon("mail", 18), window.SITE.email])])
      ])
    ]);
    document.body.appendChild(drawer);
    drawer.addEventListener("click", function (e) {
      if (e.target === drawer) { closeDrawer(); return; }
      var a = e.target.closest && e.target.closest("a");
      // A link to a section on this same page: close the menu so the section shows.
      if (a && a.hash && a.pathname === window.location.pathname) closeDrawer();
    });
    drawer.addEventListener("close", function () {
      var b = document.getElementById("menu-btn");
      if (b) { b.setAttribute("aria-expanded", "false"); b.focus(); }
      document.documentElement.classList.remove("drawer-open");
    });
  }
  function openDrawer() {
    if (!drawer) return;
    if (typeof drawer.showModal === "function") drawer.showModal(); else drawer.setAttribute("open", "");
    document.documentElement.classList.add("drawer-open");
    var b = document.getElementById("menu-btn");
    if (b) b.setAttribute("aria-expanded", "true");
    var cur = drawer.querySelector('[aria-current="page"]') || drawer.querySelector(".drawer-nav a");
    if (cur) cur.focus();
  }
  function closeDrawer() {
    if (!drawer) return;
    if (typeof drawer.close === "function") drawer.close(); else { drawer.removeAttribute("open"); drawer.dispatchEvent(new Event("close")); }
  }

  /* ---------- Footer icons ---------- */
  var FOOT = ["mail", "github", "linkedin", "x", "youtube", "instagram", "facebook", "medium", "devto", "maps"];
  function buildFooter() {
    var ul = document.getElementById("foot-icons");
    if (!ul) return;
    var byId = {};
    (window.PROFILES || []).forEach(function (p) { byId[p.id] = p; });
    FOOT.forEach(function (id) {
      var href, label;
      if (id === "mail") { href = "mailto:" + window.SITE.email; label = "Email " + window.SITE.email; }
      else if (byId[id]) { href = byId[id].url; label = byId[id].name; }
      else return;
      var a = el("a", { href: href, "aria-label": label, title: label }, [icon(id, 20)]);
      if (id !== "mail") { a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener me"); }
      ul.appendChild(el("li", null, [a]));
    });
  }

  /* ---------- A new quote on every visit ---------- */
  function fetchJSON(url, ms) {
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    var t = setTimeout(function () { if (ctrl) ctrl.abort(); }, ms);
    return fetch(url, { signal: ctrl ? ctrl.signal : undefined, cache: "no-store" })
      .then(function (r) { clearTimeout(t); if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  // Quotable (free, no key, open CORS), asked only for topics that suit this site.
  var QUOTE_URL = "https://api.quotable.kurokeita.dev/api/quotes/random?maxLength=180&tags=" +
    encodeURIComponent("Wisdom|Technology|Science|Knowledge|Education|Success|Inspirational|Motivational|Creativity|Imagination|Perseverance|Work|Change|Leadership|Future");
  var QUOTE_SKIP = /^(religion|politics|war|faith|spirituality|conservative|social justice|love|sadness|pain)$/i;
  function localQuote() {
    var list = window.QUOTES || [];
    return list[Math.floor(Math.random() * list.length)];
  }
  function getQuote(tries) {
    if (!window.fetch || tries <= 0) return Promise.resolve(localQuote());
    return fetchJSON(QUOTE_URL, 4000).then(function (j) {
      var q = j && j.quote;
      if (!q || !q.content || !q.author) throw new Error("empty");
      var nfc = function (v) { v = String(v || "").trim(); return v.normalize ? v.normalize("NFC") : v; };
      var text = nfc(q.content), author = nfc(q.author.name), tags = (q.tags || []).map(function (t) { return t.name; });
      var broken = /â€|Ã|�|[\u0300-\u036f\u00a8]/;
      // Skip off-topic tags, garbled text and anything too long for the banner.
      if (tags.some(function (t) { return QUOTE_SKIP.test(t); }) || broken.test(text) || broken.test(author) || text.length > 180) throw new Error("skip");
      return { text: text, author: author };
    }).catch(function () { return getQuote(tries - 1); });
  }
  function loadQuote() {
    var slots = document.querySelectorAll(".quote-slot");
    if (!slots.length) return;
    getQuote(3).then(function (q) {
      if (!q) return;
      Array.prototype.forEach.call(slots, function (slot) {
        slot.textContent = "";
        slot.appendChild(el("p", { class: "q-text", text: "“" + q.text.trim() + "”" }));
        slot.appendChild(el("p", { class: "q-author", text: "— " + (q.author || "Unknown") }));
        slot.classList.add("is-in");
      });
    });
  }

  /* ---------- Photo slider ---------- */
  function slider(host, photos) {
    if (!host || !photos || !photos.length) return;
    var idx = 0, timer = null, paused = reduceMotion, hold = false;
    var track = el("div", { class: "slides", tabindex: "0", "aria-label": "Photos. Use the left and right arrow keys to move." });
    photos.forEach(function (ph, i) {
      track.appendChild(el("div", { class: "slide", role: "group", "aria-roledescription": "slide", "aria-label": (i + 1) + " of " + photos.length + ": " + ph.title }, [el("figure", null, [
        el("img", { src: ph.src, alt: ph.title + ", a photo by Manas Dash", loading: i < 2 ? "eager" : "lazy", decoding: "async" }),
        el("figcaption", null, [
          el("span", { class: "s-title", text: ph.title }),
          el("a", { href: ph.url, target: "_blank", rel: "noopener", text: "View on 500px", "aria-label": "View on 500px: " + ph.title })
        ])
      ])]));
    });
    var dots = el("div", { class: "dots", role: "group", "aria-label": "Choose a photo" }, photos.map(function (ph, i) {
      return el("button", { type: "button", class: "dot-btn", "aria-label": "Photo " + (i + 1) + ": " + ph.title, onclick: function () { go(i); restart(); } });
    }));
    var pauseBtn = el("button", { type: "button", class: "link s-pause", "aria-pressed": "false", onclick: function () { paused = !paused; syncPause(); restart(); } });
    var ui = el("div", { class: "slider-ui" }, [
      el("button", { type: "button", class: "s-arrow", "aria-label": "Previous photo", onclick: function () { go(idx - 1); restart(); } }, [svgPath("M15 5l-7 7 7 7", 22, { stroke: 1.8 })]),
      dots,
      el("button", { type: "button", class: "s-arrow", "aria-label": "Next photo", onclick: function () { go(idx + 1); restart(); } }, [svgPath("M9 5l7 7-7 7", 22, { stroke: 1.8 })]),
      pauseBtn
    ]);
    var root = el("div", { class: "slider", role: "region", "aria-roledescription": "carousel", "aria-label": "Photos by Manas Dash" }, [track, ui]);
    host.appendChild(root);

    function go(i) {
      idx = (i + photos.length) % photos.length;
      track.scrollTo({ left: idx * track.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
      sync();
    }
    function sync() {
      Array.prototype.forEach.call(dots.children, function (d, i) { d.setAttribute("aria-current", i === idx ? "true" : "false"); });
    }
    function syncPause() {
      pauseBtn.textContent = paused ? "Play" : "Pause";
      pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
      pauseBtn.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
    }
    function restart() {
      if (timer) clearInterval(timer);
      timer = null;
      if (!paused && !hold && !document.hidden) timer = setInterval(function () { go(idx + 1); }, 5500);
    }
    var st;
    track.addEventListener("scroll", function () {
      clearTimeout(st);
      st = setTimeout(function () {
        var i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
        if (i !== idx) { idx = i; sync(); }
      }, 80);
    });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); restart(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); restart(); }
    });
    root.addEventListener("mouseenter", function () { hold = true; restart(); });
    root.addEventListener("mouseleave", function () { hold = false; restart(); });
    root.addEventListener("focusin", function () { hold = true; restart(); });
    root.addEventListener("focusout", function () { hold = false; restart(); });
    document.addEventListener("visibilitychange", restart);
    window.addEventListener("resize", function () { track.scrollTo({ left: idx * track.clientWidth, behavior: "auto" }); });
    sync(); syncPause(); restart();
  }

  /* ---------- Boot ---------- */
  /* ---------- Build-time stats (assets/js/stats.js, written by tools/prerender.js) ---------- */
  var STATS = window.STATS || {};
  function starsFor(p) {
    var n = STATS.stars && STATS.stars[p.repo];
    return typeof n === "number" ? n : p.stars;
  }
  function statsDate() { return longDate(STATS.updated || (window.SITE && window.SITE.updated) || "2026-12-24"); }

  /* ---------- Featured project card (home and Open source) ---------- */
  function more(href, text, ext) {
    return el("a", { class: "more", href: href, target: ext ? "_blank" : null, rel: ext ? "noopener" : null }, [text + " ", el("span", { "aria-hidden": "true", text: "→" })]);
  }
  // Pull requests, rounded down to the ten below so the claim stays true between weekly refreshes.
  function prsFor(p) {
    var n = STATS.prs && STATS.prs[p.repo];
    if (typeof n !== "number") n = p.prs || 0;
    return n % 10 === 0 ? String(n) : Math.floor(n / 10) * 10 + "+";
  }
  function point(t, p) {
    if (typeof t === "string") return el("li", { text: t });
    return el("li", null, [el("b", { text: t.b + ": " }), t.t.replace("{prs}", prsFor(p))]);
  }
  // compact: the home page shows one button and two links; the Open source page shows them all.
  function featureCard(p, headingTag, compact) {
    var gh = "https://github.com/simplymanas/" + p.repo;
    var version = STATS.npm && STATS.npm[p.npm];
    var meta = ["MIT licence"];
    if (version) meta.push("Latest: v" + version);
    return el("article", { class: "feature" }, [
      el("a", { class: "feature-shot", href: p.site || gh, target: "_blank", rel: "noopener", "aria-label": p.name + " website" }, [
        el("img", { src: p.img, srcset: p.imgLarge ? p.img + " 900w, " + p.imgLarge + " 1440w" : null, sizes: "(max-width: 860px) 92vw, 50vw", alt: p.imgAlt, width: "900", height: "538", loading: "lazy", decoding: "async" })
      ]),
      el("div", { class: "feature-body" }, [
        el("p", { class: "feature-kicker", text: "Featured project" }),
        el(headingTag || "h2", { class: "feature-name" }, [el("a", { href: gh, target: "_blank", rel: "noopener" }, [p.name])]),
        el("p", { class: "feature-tag", text: p.tagline }),
        el("ul", { class: "feature-points" }, (p.points || []).map(function (t) { return point(t, p); })),
        p.extra ? el("p", { class: "proj-cmd" }, [el("code", { text: p.extra })]) : null,
        compact ? el("p", { class: "feature-links is-compact" }, [
          el("a", { class: "btn", href: p.site || gh, target: "_blank", rel: "noopener" }, [p.site ? "Docs and demo" : "GitHub"]),
          p.site ? more(gh, "GitHub", true) : null,
          p.npm ? more("https://www.npmjs.com/package/" + p.npm, "npm", true) : null
        ]) : el("p", { class: "feature-links" }, [
          p.site ? more(p.site, "Website and docs", true) : null,
          more(gh, "GitHub", true),
          p.npm ? more("https://www.npmjs.com/package/" + p.npm, "npm", true) : null,
          p.scorecard ? more(p.scorecard, "Monthly scorecard", true) : null,
          p.video ? more(p.video, "Watch the demo", true) : null,
          p.caseStudy ? more(p.caseStudy, "Read the case study") : null
        ]),
        el("p", { class: "feature-meta", text: meta.join(" · ") })
      ])
    ]);
  }

  // Parts marked data-pre hold a build-time snapshot (tools/prerender.js) for crawlers
  // and slow connections. Clear them so the scripts render live content in their place.
  Array.prototype.forEach.call(document.querySelectorAll("[data-pre]"), function (n) { n.textContent = ""; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-count="posts"]'), function (n) { if (postCount()) n.appendChild(countBox(postCount(), "pieces")); });
  Array.prototype.forEach.call(document.querySelectorAll(".year"), function (n) { n.textContent = new Date().getFullYear(); });
  /* ---------- Analytics: GoatCounter, no cookies. Off until SITE.goatcounter is set. ---------- */
  function analytics() {
    var code = window.SITE.goatcounter;
    // Only on the live site, so local runs, tests and the pre-render job are never counted.
    if (!code || location.hostname !== new URL(window.SITE.url).hostname) return;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.setAttribute("data-goatcounter", "https://" + code + ".goatcounter.com/count");
    document.head.appendChild(s);
    // Count email links (named by their subject) and links to other sites as events.
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a || !window.goatcounter || !window.goatcounter.count) return;
      var href = a.getAttribute("href"), name;
      if (href.indexOf("mailto:") === 0) {
        var m = /[?&]subject=([^&]*)/.exec(href);
        name = "email: " + (m ? decodeURIComponent(m[1]) : "no subject");
      } else if (/^https?:/.test(href) && a.hostname !== location.hostname) {
        name = "out: " + a.hostname;
      } else return;
      window.goatcounter.count({ path: name, title: (a.textContent || "").trim().slice(0, 80), event: true });
    });
  }

  buildBar();
  buildDrawer();
  buildFooter();
  loadQuote();
  analytics();
  Array.prototype.forEach.call(document.querySelectorAll("[data-open-menu]"), function (b) { b.addEventListener("click", openDrawer); });
  Array.prototype.forEach.call(document.querySelectorAll("[data-slider]"), function (h) { slider(h, h.getAttribute("data-slider") === "home" ? window.PHOTOS.filter(function (x) { return x.home; }) : window.PHOTOS); });

  window.Site = { el: el, icon: icon, svgPath: svgPath, longDate: longDate, copyText: copyText, hrefFor: hrefFor, openDrawer: openDrawer,
    more: more, countBox: countBox, featureCard: featureCard, starsFor: starsFor, statsDate: statsDate };
})();
