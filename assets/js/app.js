/* Rendering and interactions for simplymanas.in. Content lives in data.js. */
(function () {
  "use strict";

  var SITE = window.SITE, SECTIONS = window.SECTIONS, POSTS = window.POSTS,
      ROLES = window.ROLES, NEWS = window.NEWS, ABOUT = window.ABOUT, PROFILES = window.PROFILES;

  var $ = function (id) { return document.getElementById(id); };
  var sectionById = {};
  SECTIONS.forEach(function (s) { sectionById[s.id] = s; });
  var roleName = {};
  ROLES.forEach(function (r) { roleName[r.id] = r.name; });

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Storage (read + saved marks) ---------- */
  var KEY = "simplymanas-marks-v1";
  var marks = { read: {}, saved: {} };
  try {
    var raw = window.localStorage.getItem(KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        marks.read = parsed.read || {};
        marks.saved = parsed.saved || {};
      }
    }
  } catch (e) { /* private mode or blocked storage: marks last for this visit */ }

  function persist() {
    try { window.localStorage.setItem(KEY, JSON.stringify(marks)); } catch (e) { /* ignore */ }
  }

  /* ---------- Helpers ---------- */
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
  function svg(markup) {
    var t = document.createElement("template");
    t.innerHTML = markup.trim();
    return t.content.firstChild;
  }
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmtDate(iso) {
    var p = iso.split("-");
    return parseInt(p[2], 10) + " " + MONTHS[parseInt(p[1], 10) - 1] + " " + p[0];
  }
  function year(iso) { return iso.slice(0, 4); }
  function hash(str) {
    var h = 0;
    for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
    return Math.abs(h);
  }
  var TICK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var BOOKMARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h11v17l-5.5-4-5.5 4z" stroke="#111" stroke-width="1.6" fill="none" stroke-linejoin="round"/></svg>';
  var ARROW = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" stroke="currentColor" stroke-width="1.8" fill="none"/></svg>';

  /* ---------- State ---------- */
  var state = { section: "all", role: "all", status: "all", query: "" };

  // Order posts as they appear on the page: by section order, then in the order
  // they are listed in data.js (the first post of each section is its lead).
  var ordered = [];
  SECTIONS.forEach(function (s) {
    POSTS.filter(function (p) { return p.section === s.id; })
      .forEach(function (p) { ordered.push(p); });
  });

  function matches(p) {
    if (state.section !== "all" && p.section !== state.section) return false;
    if (state.role !== "all" && p.roles.indexOf(state.role) === -1) return false;
    if (state.status === "read" && !marks.read[p.id]) return false;
    if (state.status === "unread" && marks.read[p.id]) return false;
    if (state.status === "saved" && !marks.saved[p.id]) return false;
    if (state.query) {
      var hay = [p.title, p.why, p.source, sectionById[p.section].name, p.gist || "", (p.takeaways || []).join(" ")].join(" ").toLowerCase();
      var words = state.query.toLowerCase().split(/\s+/).filter(Boolean);
      for (var i = 0; i < words.length; i++) if (hay.indexOf(words[i]) === -1) return false;
    }
    return true;
  }
  function visiblePosts() { return ordered.filter(matches); }

  /* ---------- Static text ---------- */
  $("hero-sub").textContent = SITE.tagline;
  $("year").textContent = new Date().getFullYear();
  $("mail").textContent = SITE.email;
  $("mail").href = "mailto:" + SITE.email;
  $("book").href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent("1:1 session");

  /* ---------- Bookshelf ---------- */
  var spineEls = {};
  function buildShelf() {
    var shelf = $("shelf");
    ordered.forEach(function (p, i) {
      var s = sectionById[p.section];
      var h = 168 + (hash(p.id) % 72); // 168–239px, stable per post
      var b = el("button", {
        type: "button",
        class: "spine spine-" + s.color,
        style: "height:" + h + "px",
        "data-id": p.id,
        onclick: function () { openSummary(p.id); }
      }, [
        el("span", { class: "spine-label", text: p.short }),
        el("span", { class: "spine-ring", "aria-hidden": "true" }, [svg(TICK)])
      ]);
      spineEls[p.id] = b;
      shelf.appendChild(b);
    });
    var legend = $("shelf-legend");
    SECTIONS.forEach(function (s) {
      legend.appendChild(el("span", null, [el("i", { class: "dot dot-" + s.color, "aria-hidden": "true" }), s.name]));
    });
  }
  function updateShelf() {
    var vis = {};
    visiblePosts().forEach(function (p) { vis[p.id] = true; });
    ordered.forEach(function (p) {
      var b = spineEls[p.id];
      var read = !!marks.read[p.id];
      b.classList.toggle("is-read", read);
      b.classList.toggle("is-dim", !vis[p.id]);
      b.setAttribute("aria-label", p.title + ", " + p.source + " " + year(p.date) + (read ? ", read" : ", unread") + ". Open summary.");
    });
  }

  /* ---------- Filters ---------- */
  function buildFilters() {
    var tabs = $("tabs");
    [{ id: "all", name: "All" }].concat(SECTIONS).forEach(function (s) {
      tabs.appendChild(el("button", {
        type: "button", class: "tab", "data-sec": s.id, "aria-pressed": s.id === state.section ? "true" : "false",
        text: s.name,
        onclick: function () { state.section = s.id; render(); }
      }));
    });
    var role = $("role");
    role.appendChild(el("option", { value: "all", text: "For everyone" }));
    ROLES.forEach(function (r) { role.appendChild(el("option", { value: r.id, text: "For " + r.name.toLowerCase() })); });
    role.addEventListener("change", function () { state.role = role.value; render(); });
    $("status").addEventListener("change", function () { state.status = $("status").value; render(); });

    var q = $("q"), t;
    q.addEventListener("input", function () {
      clearTimeout(t);
      t = setTimeout(function () { state.query = q.value.trim(); render(); }, 120);
    });
    q.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { q.value = ""; state.query = ""; render(); }
      if (e.key === "Enter") { e.preventDefault(); var w = $("writing"); w.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" }); }
    });
    $("clear-filters").addEventListener("click", clearFilters);
  }
  function clearFilters() {
    state.section = "all"; state.role = "all"; state.status = "all"; state.query = "";
    $("q").value = ""; $("role").value = "all"; $("status").value = "all";
    render();
  }

  /* ---------- Posts ---------- */
  function postNode(p, isLead) {
    var read = !!marks.read[p.id], saved = !!marks.saved[p.id];
    var title = el("h4", { class: "post-title" }, [
      el("a", { href: p.url, target: "_blank", rel: "noopener" }, [p.title]),
      read ? el("span", { class: "tick", title: "Read" }, [svg(TICK.replace('aria-hidden="true"', 'aria-hidden="true" width="18" height="18"'))]) : null,
      read ? el("span", { class: "vh", text: " (read)" }) : null
    ]);
    return el("article", { class: "post" + (isLead ? " is-lead" : "") + (read ? " is-read" : ""), "data-id": p.id }, [
      el("div", { class: "post-meta" }, [
        el("span", { text: p.source + " · " + year(p.date) }),
        el("button", {
          type: "button", class: "icon-btn save", "aria-pressed": saved ? "true" : "false",
          "aria-label": (saved ? "Saved: " : "Save: ") + p.title,
          onclick: function () { toggleSaved(p.id); }
        }, [svg(BOOKMARK)])
      ]),
      title,
      el("p", { class: "post-why", text: p.why }),
      el("div", { class: "post-actions" }, [
        el("button", { type: "button", class: "link", onclick: function () { openSummary(p.id); }, "aria-label": "Summarise: " + p.title, text: "Summarise" }),
        el("button", {
          type: "button", class: "link" + (read ? " is-done" : ""), "aria-pressed": read ? "true" : "false",
          "aria-label": (read ? "Read. Mark as unread: " : "Mark as read: ") + p.title,
          onclick: function () { toggleRead(p.id); },
          text: read ? "Read ✓" : "Mark as read"
        })
      ])
    ]);
  }

  function renderPosts() {
    var host = $("sections");
    host.textContent = "";
    var vis = visiblePosts();
    SECTIONS.forEach(function (s) {
      var inSec = vis.filter(function (p) { return p.section === s.id; });
      if (!inSec.length) return;
      var all = ordered.filter(function (p) { return p.section === s.id; });
      var readN = all.filter(function (p) { return marks.read[p.id]; }).length;
      var pct = all.length ? Math.round((readN / all.length) * 100) : 0;
      var grid = el("div", { class: "grid" });
      inSec.forEach(function (p, i) { grid.appendChild(postNode(p, i === 0)); });
      host.appendChild(el("section", { class: "sec", "aria-labelledby": "sec-" + s.id }, [
        el("div", { class: "sec-top" }, [
          el("span", { class: "dot dot-" + s.color, "aria-hidden": "true" }),
          el("span", { text: s.blurb }),
          el("span", { class: "sec-count", text: readN + " of " + all.length + " read" })
        ]),
        el("h3", { class: "sec-title", id: "sec-" + s.id, text: s.name }),
        el("div", { class: "progress progress-" + s.color, role: "progressbar", "aria-label": s.name + " progress", "aria-valuemin": "0", "aria-valuemax": String(all.length), "aria-valuenow": String(readN) }, [
          el("i", { style: "width:" + pct + "%" })
        ]),
        grid
      ]));
    });

    var empty = $("empty");
    empty.hidden = vis.length > 0;
    if (!vis.length) {
      var bits = [];
      if (state.query) bits.push("“" + state.query + "”");
      if (state.status !== "all") bits.push(state.status === "saved" ? "saved articles" : state.status + " articles");
      if (state.section !== "all") bits.push("in " + sectionById[state.section].name);
      if (state.role !== "all") bits.push("for " + roleName[state.role].toLowerCase());
      $("empty-text").textContent = "No articles match " + (bits.join(", ") || "these filters") + ". Try another word, or clear the filters.";
    }
  }

  function renderCounter() {
    var n = POSTS.filter(function (p) { return marks.read[p.id]; }).length;
    var c = $("counter");
    c.textContent = "";
    c.appendChild(el("b", { text: String(n) }));
    c.appendChild(document.createTextNode(" of " + POSTS.length + " read"));
  }

  function renderTabs() {
    Array.prototype.forEach.call(document.querySelectorAll(".tab"), function (t) {
      t.setAttribute("aria-pressed", t.getAttribute("data-sec") === state.section ? "true" : "false");
    });
  }

  function render() {
    renderTabs();
    renderPosts();
    renderCounter();
    updateShelf();
    if (dialog.open) fillSummary();
  }

  /* ---------- Marks ---------- */
  var lastUndo = null;
  function toggleRead(id, opts) {
    var p = byId(id);
    var was = !!marks.read[id];
    if (was) delete marks.read[id]; else marks.read[id] = Date.now();
    persist();
    var restoreFocus = captureFocus();
    render();
    restoreFocus();
    if (!(opts && opts.silent)) {
      lastUndo = function () { if (was) marks.read[id] = Date.now(); else delete marks.read[id]; persist(); var rf = captureFocus(); render(); rf(); };
      toast((was ? "Marked as unread: " : "Marked as read: ") + shortTitle(p.title), true);
    }
  }
  function toggleSaved(id) {
    var p = byId(id);
    var was = !!marks.saved[id];
    if (was) delete marks.saved[id]; else marks.saved[id] = Date.now();
    persist();
    var restoreFocus = captureFocus();
    render();
    restoreFocus();
    lastUndo = function () { if (was) marks.saved[id] = Date.now(); else delete marks.saved[id]; persist(); var rf = captureFocus(); render(); rf(); };
    toast((was ? "Removed from saved: " : "Saved: ") + shortTitle(p.title), true);
  }
  function shortTitle(t) { return t.length > 48 ? t.slice(0, 46) + "…" : t; }
  function byId(id) { for (var i = 0; i < POSTS.length; i++) if (POSTS[i].id === id) return POSTS[i]; return null; }

  // Re-rendering replaces the post nodes; keep keyboard focus on the same control.
  function captureFocus() {
    var a = document.activeElement;
    if (!a || !a.closest) return function () {};
    var post = a.closest(".post");
    if (!post) return function () {};
    var id = post.getAttribute("data-id");
    var cls = a.classList.contains("save") ? ".save" : (a.textContent.indexOf("Read") === 0 || a.textContent.indexOf("Mark") === 0) ? ".post-actions .link:last-child" : null;
    return function () {
      if (!cls) return;
      var n = document.querySelector('.post[data-id="' + id + '"] ' + cls);
      if (n) n.focus({ preventScroll: true });
    };
  }

  /* ---------- Toast ---------- */
  var toastTimer;
  function toast(text, undoable) {
    var t = $("toast");
    $("toast-text").textContent = text;
    $("toast-undo").hidden = !undoable;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; lastUndo = null; }, 5000);
  }
  $("toast-undo").addEventListener("click", function () {
    if (lastUndo) { var f = lastUndo; lastUndo = null; f(); }
    $("toast").hidden = true;
  });

  /* ---------- Summary dialog ---------- */
  var dialog = $("summary");
  var current = null;   // post id shown
  var openerEl = null;  // element to return focus to

  function openSummary(id) {
    current = id;
    openerEl = document.activeElement;
    fillSummary();
    if (!dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    }
    $("sum-close").focus();
  }
  function closeSummary() {
    if (typeof dialog.close === "function") dialog.close(); else dialog.removeAttribute("open");
  }
  dialog.addEventListener("close", function () {
    if (openerEl && document.body.contains(openerEl)) openerEl.focus();
    else if (current && spineEls[current]) spineEls[current].focus();
  });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) closeSummary(); });

  function navList() {
    var v = visiblePosts();
    if (current && !v.some(function (p) { return p.id === current; })) v = ordered;
    return v;
  }
  function fillSummary() {
    var p = byId(current);
    if (!p) return;
    var s = sectionById[p.section];
    var meta = $("sum-meta");
    meta.textContent = "";
    meta.appendChild(el("span", { class: "dot dot-" + s.color, "aria-hidden": "true" }));
    meta.appendChild(document.createTextNode(p.source + " · " + fmtDate(p.date) + " · " + s.name));
    $("sum-roles").textContent = "For " + p.roles.map(function (r) { return roleName[r].toLowerCase(); }).join(", ");
    $("sum-title").textContent = p.title;
    $("sum-why").textContent = p.why;
    var gist = $("sum-gist");
    if (p.gist) { gist.textContent = p.gist; gist.classList.remove("is-none"); }
    else { gist.textContent = "No summary yet for this one. The line above is the article’s own subtitle; read it on " + p.source + " for the full piece."; gist.classList.add("is-none"); }
    var take = $("sum-take");
    take.textContent = "";
    (p.takeaways || []).forEach(function (t) { take.appendChild(el("li", { text: t })); });
    $("sum-take-wrap").hidden = !(p.takeaways && p.takeaways.length);
    $("sum-ask").textContent = p.ask || "";
    $("sum-ask-wrap").hidden = !p.ask;
    $("sum-open").href = p.url;
    $("sum-open").textContent = p.source === "YouTube" ? "Watch on YouTube" : "Read original";
    var read = !!marks.read[p.id];
    var rb = $("sum-read");
    rb.textContent = read ? "Read ✓ (mark as unread)" : "Mark as read";
    rb.classList.toggle("is-done", read);
    rb.setAttribute("aria-pressed", read ? "true" : "false");
    var list = navList(), i = list.findIndex(function (x) { return x.id === p.id; });
    $("sum-prev").disabled = list.length < 2;
    $("sum-next").disabled = list.length < 2;
    $("sum-prev").setAttribute("aria-label", "Previous article" + (list.length > 1 ? ": " + list[(i - 1 + list.length) % list.length].title : ""));
    $("sum-next").setAttribute("aria-label", "Next article" + (list.length > 1 ? ": " + list[(i + 1) % list.length].title : ""));
  }
  function step(dir) {
    var list = navList();
    if (list.length < 2) return;
    var i = list.findIndex(function (x) { return x.id === current; });
    current = list[(i + dir + list.length) % list.length].id;
    fillSummary();
    dialog.querySelector(".sum-inner").scrollTop = 0;
    dialog.scrollTop = 0;
  }
  $("sum-close").addEventListener("click", closeSummary);
  $("sum-prev").addEventListener("click", function () { step(-1); });
  $("sum-next").addEventListener("click", function () { step(1); });
  $("sum-read").addEventListener("click", function () { toggleRead(current); fillSummary(); });
  $("sum-copy").addEventListener("click", function () {
    var p = byId(current);
    var text = p.title + "\n" + p.url + "\n\n" + (p.gist || p.why) +
      ((p.takeaways && p.takeaways.length) ? "\n\n" + p.takeaways.map(function (t, i) { return (i + 1) + ". " + t; }).join("\n") : "") +
      (p.ask ? "\n\nAsk your team: " + p.ask : "") + "\n\nvia " + SITE.domain;
    copyText(text, "Summary copied");
  });
  dialog.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  });

  function copyText(text, okMsg) {
    function fallback() {
      var ta = el("textarea", { style: "position:fixed;opacity:0;top:0;left:0", "aria-hidden": "true" });
      ta.value = text;
      (dialog.open ? dialog : document.body).appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      ta.remove();
      toast(ok ? okMsg : "Couldn’t copy. Select the text and copy it by hand.", false);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { toast(okMsg, false); }, fallback);
    } else fallback();
  }

  /* ---------- Pick one for me ---------- */
  $("pick").addEventListener("click", function () {
    var pool = visiblePosts().filter(function (p) { return !marks.read[p.id]; });
    if (!pool.length) {
      toast(visiblePosts().length ? "You’ve read everything here. Nice." : "Nothing matches the current filters.", false);
      return;
    }
    openSummary(pool[Math.floor(Math.random() * pool.length)].id);
  });

  /* ---------- Keyboard: / focuses search ---------- */
  document.addEventListener("keydown", function (e) {
    if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
    var a = document.activeElement, tag = a && a.tagName ? a.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select" || (a && a.isContentEditable) || dialog.open) return;
    e.preventDefault();
    $("q").focus();
  });

  /* ---------- News ---------- */
  var newsTopic = "All", tickerIdx = 0, paused = reduceMotion, tickerTimer = null;
  var breaking = NEWS.filter(function (n) { return n.breaking; });
  if (!breaking.length) breaking = NEWS.slice(0, 4);

  function renderTicker() {
    var n = breaking[tickerIdx];
    $("ticker-meta").textContent = n.source + " · " + fmtDate(n.date) + " · " + n.topic;
    var h = $("ticker-headline");
    h.textContent = n.headline;
    h.href = n.url;
    $("ticker-gist").textContent = n.gist;
    $("ticker-count").textContent = (tickerIdx + 1) + " / " + breaking.length;
  }
  function tick(dir) { tickerIdx = (tickerIdx + dir + breaking.length) % breaking.length; renderTicker(); }
  function startTimer() {
    stopTimer();
    if (!paused) tickerTimer = setInterval(function () { tick(1); }, 7000);
  }
  function stopTimer() { if (tickerTimer) clearInterval(tickerTimer); tickerTimer = null; }
  function setPaused(v) {
    paused = v;
    var b = $("news-pause");
    b.textContent = paused ? "Play" : "Pause";
    b.setAttribute("aria-pressed", paused ? "true" : "false");
    b.setAttribute("aria-label", paused ? "Play rotating stories" : "Pause rotating stories");
    startTimer();
  }
  $("news-prev").addEventListener("click", function () { tick(-1); startTimer(); });
  $("news-next").addEventListener("click", function () { tick(1); startTimer(); });
  $("news-pause").addEventListener("click", function () { setPaused(!paused); });
  // Hovering or focusing the ticker holds it still, so it never moves while being read.
  var tickerBox = $("ticker");
  tickerBox.addEventListener("mouseenter", stopTimer);
  tickerBox.addEventListener("mouseleave", startTimer);
  tickerBox.addEventListener("focusin", stopTimer);
  tickerBox.addEventListener("focusout", startTimer);
  document.addEventListener("visibilitychange", function () { if (document.hidden) stopTimer(); else startTimer(); });

  function renderNewsList() {
    var ul = $("news-list");
    ul.textContent = "";
    NEWS.filter(function (n) { return newsTopic === "All" || n.topic === newsTopic; })
      .sort(function (a, b) { return b.date.localeCompare(a.date); })
      .forEach(function (n) {
        ul.appendChild(el("li", null, [
          el("a", { href: n.url, target: "_blank", rel: "noopener", title: n.gist }, [n.headline]),
          el("span", { class: "src", text: n.source + " · " + fmtDate(n.date) + " · " + n.topic })
        ]));
      });
    Array.prototype.forEach.call(document.querySelectorAll(".topic"), function (t) {
      t.setAttribute("aria-pressed", t.getAttribute("data-topic") === newsTopic ? "true" : "false");
    });
  }
  function buildNews() {
    $("news-collected").textContent = "Collected " + fmtDate(SITE.newsCollected);
    var topics = ["All"];
    NEWS.forEach(function (n) { if (topics.indexOf(n.topic) === -1) topics.push(n.topic); });
    var box = $("topics");
    topics.forEach(function (t) {
      box.appendChild(el("button", {
        type: "button", class: "topic", "data-topic": t, "aria-pressed": t === newsTopic ? "true" : "false", text: t,
        onclick: function () { newsTopic = t; renderNewsList(); }
      }));
    });
    renderTicker();
    renderNewsList();
    setPaused(paused);
  }

  /* ---------- About, profiles ---------- */
  function buildAbout() {
    var txt = $("about-text");
    ABOUT.intro.forEach(function (p) { txt.appendChild(el("p", { text: p })); });
    txt.appendChild(el("blockquote", { text: "“" + ABOUT.quote + "”" }));
    var facts = $("facts");
    ABOUT.facts.forEach(function (f) { facts.appendChild(el("div", null, [el("dt", { text: f.label }), el("dd", { text: f.value })])); });
    ABOUT.now.forEach(function (n) { $("now").appendChild(el("li", { text: n })); });
    ABOUT.guidance.forEach(function (n) { $("guidance").appendChild(el("li", { text: n })); });
    ABOUT.consulting.forEach(function (n) { $("consulting").appendChild(el("li", { text: n })); });
    ABOUT.projects.forEach(function (p) {
      $("projects").appendChild(el("li", null, [
        el("p", { class: "p-name" }, [el("a", { href: p.url, target: "_blank", rel: "noopener" }, [p.name])]),
        el("p", { text: p.text }),
        el("span", { class: "p-links" }, [
          el("a", { class: "link", href: p.url, target: "_blank", rel: "noopener", "aria-label": p.name + " on GitHub", text: "GitHub" }),
          p.site ? el("a", { class: "link", href: p.site, target: "_blank", rel: "noopener", "aria-label": p.name + " website", text: "Website" }) : null
        ])
      ]));
    });
    ABOUT.stack.forEach(function (g) {
      $("stack").appendChild(el("div", null, [
        el("h4", { text: g.group }),
        el("ul", null, g.items.map(function (i) { return el("li", { text: i }); }))
      ]));
    });
  }
  var GROUP_COLOR = { work: "black", writing: "red", social: "yellow", photos: "green" };
  function buildProfiles() {
    var ul = $("profiles");
    PROFILES.forEach(function (p) {
      ul.appendChild(el("li", null, [
        el("a", { href: p.url, target: "_blank", rel: "noopener me" }, [
          el("span", { class: "dot dot-" + (GROUP_COLOR[p.group] || "black"), "aria-hidden": "true" }),
          el("span", { class: "pr-name", text: p.name }),
          el("span", { class: "pr-arrow" }, [svg(ARROW)]),
          el("span", { class: "pr-sub", text: p.handle + " · " + p.what }),
          p.stat ? el("span", { class: "pr-stat", text: p.stat }) : null
        ])
      ]));
    });
  }
  $("copy-mail").addEventListener("click", function () { copyText(SITE.email, "Email address copied"); });

  /* ---------- Clear marks ---------- */
  $("clear-marks").addEventListener("click", function () {
    var n = Object.keys(marks.read).length + Object.keys(marks.saved).length;
    if (!n) { toast("Nothing to clear yet.", false); return; }
    var backup = { read: marks.read, saved: marks.saved };
    marks = { read: {}, saved: {} };
    persist();
    render();
    lastUndo = function () { marks = backup; persist(); render(); };
    toast("Cleared your read and saved marks.", true);
  });

  /* ---------- Boot ---------- */
  buildShelf();
  buildFilters();
  buildAbout();
  buildProfiles();
  buildNews();
  render();
})();
