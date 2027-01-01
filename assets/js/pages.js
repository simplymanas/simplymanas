/* Inner pages: Work, Blog, Open source, Giving back, Storytelling, About. Content comes from data.js. */
(function () {
  "use strict";
  var S = window.Site, el = S.el, icon = S.icon, svgPath = S.svgPath, longDate = S.longDate;
  var page = document.body.getAttribute("data-page");
  var $ = function (id) { return document.getElementById(id); };
  var ARROW = "M7 17L17 7M9 7h8v8";

  function list(items, cls) { return el("ul", { class: cls || "plain-list" }, items.map(function (t) { return el("li", { text: t }); })); }
  function more(href, text, ext) {
    return el("a", { class: "more", href: href, target: ext ? "_blank" : null, rel: ext ? "noopener" : null }, [text + " ", el("span", { "aria-hidden": "true", text: "→" })]);
  }
  function toast(text) {
    var t = $("toast");
    if (!t) return;
    $("toast-text").textContent = text;
    t.hidden = false;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { t.hidden = true; }, 3500);
  }

  /* ---------- Work ---------- */
  function work() {
    var A = window.ABOUT;
    $("work-intro").appendChild(el("p", { class: "lead", text: A.intro[0] }));
    $("work-intro").appendChild(el("p", { text: A.intro[1] }));
    $("work-intro").appendChild(el("p", { text: A.intro[2] }));
    A.facts.forEach(function (f) { $("facts").appendChild(el("div", null, [el("dt", { text: f.label }), el("dd", { text: f.value })])); });
    $("focus").appendChild(list(A.focus));
    $("now").appendChild(list(A.now));
    A.stack.forEach(function (g) {
      $("stack").appendChild(el("div", null, [el("h3", { text: g.group }), el("ul", null, g.items.map(function (i) { return el("li", { text: i }); }))]));
    });
    $("ask").appendChild(list(A.askMeAbout));
    $("collab").appendChild(list(A.collaborate));
  }

  /* ---------- Blog: everything, newest first, by year ---------- */
  function blog() {
    var secById = {};
    window.SECTIONS.forEach(function (s) { secById[s.id] = s; });
    var posts = window.POSTS.map(function (p, i) { return { p: p, i: i }; })
      .sort(function (a, b) { return b.p.date.localeCompare(a.p.date) || a.i - b.i; }).map(function (x) { return x.p; });
    var host = $("blog-list"), year = null;
    var perYear = {};
    posts.forEach(function (p) { var y = p.date.slice(0, 4); perYear[y] = (perYear[y] || 0) + 1; });
    var bc = $("blog-count");
    bc.appendChild(S.countBox(posts.length, "pieces"));
    bc.appendChild(document.createTextNode(" pieces since " + posts[posts.length - 1].date.slice(0, 4)));
    posts.forEach(function (p) {
      var y = p.date.slice(0, 4);
      if (y !== year) {
        year = y;
        host.appendChild(el("h2", { class: "year-head" }, [el("span", { class: "year", text: y }), S.countBox(perYear[y], perYear[y] === 1 ? "piece" : "pieces")]));
      }
      var s = secById[p.section], verb = p.source === "YouTube" ? "Watch" : "Read";
      host.appendChild(el("article", { class: "entry" }, [
        el("p", { class: "entry-date" }, [el("time", { datetime: p.date, text: longDate(p.date) })]),
        el("div", { class: "entry-body" }, [
          el("h3", { class: "entry-title" }, [el("a", { href: p.url, target: "_blank", rel: "noopener" }, [p.title])]),
          el("p", { class: "entry-tags" }, [el("a", { class: "tag", href: "collection.html?s=" + s.id, text: s.name }), el("span", { class: "entry-src", text: "on " + p.source })]),
          el("p", { class: "entry-why", text: p.why }),
          el("a", { class: "more", href: p.url, target: "_blank", rel: "noopener", "aria-label": verb + " more: " + p.title + ", on " + p.source }, [verb + " more ", el("span", { "aria-hidden": "true", text: "→" })])
        ])
      ]));
    });
  }

  /* ---------- Open source ---------- */
  function opensource() {
    var host = $("projects");
    window.PROJECTS.forEach(function (p) {
      if (p.featured) { host.appendChild(el("div", { class: "proj is-featured" }, [S.featureCard(p, "h2")])); return; }
      var gh = "https://github.com/simplymanas/" + p.repo;
      var star = el("span", { class: "stars", title: "GitHub stars on " + S.statsDate() }, [svgPath("M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z", 16), el("span", { class: "n", text: String(S.starsFor(p)) }), el("span", { class: "vh", text: " GitHub stars" })]);
      host.appendChild(el("article", { class: "proj" }, [
        el("div", { class: "proj-top" }, [
          el("h2", { class: "proj-name" }, [el("a", { href: gh, target: "_blank", rel: "noopener" }, [p.name])]),
          star
        ]),
        el("p", { class: "proj-text", text: p.text }),
        p.extra ? el("p", { class: "proj-cmd" }, [el("code", { text: p.extra })]) : null,
        el("p", { class: "proj-links" }, [
          more(gh, "GitHub", true),
          p.site ? more(p.site, "Website", true) : null
        ])
      ]));
    });
    $("stars-note").textContent = "Star counts from GitHub on " + S.statsDate() + ".";
  }

  /* ---------- Giving back ---------- */
  function giving() {
    var G = window.GIVING;
    G.help.forEach(function (h, n) {
      $("help-grid").appendChild(el("li", { class: "help-card", id: h.id }, [
        el("p", { class: "help-who" }, [el("span", { class: "dot dot-" + h.color, "aria-hidden": "true" }), h.who]),
        el("h3", { class: "help-name", text: h.name }),
        el("p", { class: "help-lead", text: h.lead }),
        list(h.items, "help-list"),
        el("p", { class: "help-cta" }, [el("a", { class: "link", href: "mailto:" + window.SITE.email + "?subject=" + encodeURIComponent("Free class: " + h.who) }, ["Ask for this class"])])
      ]));
    });
    if (G.soon) $("soon").appendChild(el("div", { class: "soon-card" }, [
      el("p", { class: "soon-badge" }, [el("span", { class: "soon-spark", "aria-hidden": "true", text: "✦" }), "Coming soon"]),
      el("h3", { class: "help-name", text: G.soon.name }),
      el("p", { class: "help-lead", text: G.soon.lead }),
      el("ul", { class: "soon-hints", "aria-label": "What it will cover" }, G.soon.hints.map(function (t) { return el("li", { text: t }); })),
      el("p", { class: "help-cta" }, [el("a", { class: "link", href: "mailto:" + window.SITE.email + "?subject=" + encodeURIComponent("Mentorship: tell me when it opens") }, ["Tell me when it opens"])])
    ]));
    G.rules.forEach(function (r, n) {
      $("rules").appendChild(el("li", null, [
        el("span", { class: "rule-n", "aria-hidden": "true", text: "0" + (n + 1) }),
        el("h3", { class: "rule-title", text: r.title }),
        el("p", { text: r.text })
      ]));
    });
  }
  // The class video is 100 MB: load it only when someone asks to play it.
  Array.prototype.forEach.call(document.querySelectorAll("a[data-video]"), function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var v = el("video", { class: "vid-player", src: a.href, controls: "", playsinline: "", preload: "auto", "aria-label": a.getAttribute("data-label") || "Video" });
      a.parentNode.replaceChild(v, a);
      var p = v.play && v.play();
      if (p && p.catch) p.catch(function () {});
      v.focus();
    });
  });

  /* ---------- Storytelling ---------- */
  function storytelling() {
    var ST = window.STORIES;
    $("tt-text").textContent = ST.techTales.text;
    $("tt-link").href = ST.techTales.url;
    var ig = (window.PROFILES.filter(function (x) { return x.id === "instagram"; })[0] || {}).url;
    ST.techTales.episodes.forEach(function (e) {
      $("tt-episodes").appendChild(el("article", { class: "episode" }, [
        e.img ? el("a", { class: "ep-cover", href: e.url, target: "_blank", rel: "noopener", tabindex: "-1", "aria-hidden": "true" }, [
          el("img", { src: e.thumb || e.img, alt: "", loading: "lazy", decoding: "async", width: "576", height: "720" })
        ]) : null,
        el("div", { class: "ep-body" }, [
          el("p", { class: "ep-no", text: "Episode " + e.n + (e.date ? " · " + longDate(e.date) : "") }),
          el("h3", { class: "ep-title" }, [el("a", { href: e.url, target: "_blank", rel: "noopener" }, [e.title])]),
          el("p", { class: "muted", text: e.text }),
          el("p", { class: "ep-links" }, [more(e.url, "Read the script", true), ig ? more(ig, "On Instagram", true) : null])
        ])
      ]));
    });
    $("bb-text").textContent = ST.backToBasics.text;
    $("bb-link").href = ST.backToBasics.url;
    ST.backToBasics.episodes.forEach(function (e) {
      $("bb-episodes").appendChild(el("article", { class: "bb-episode" }, [
        el("a", { class: "bb-img", href: e.img, target: "_blank", rel: "noopener", "aria-label": "Open Episode " + e.n + " full size" }, [
          el("img", { src: e.thumb || e.img, alt: "Back to Basics Episode " + e.n + ": " + e.title + ", an illustrated one-page guide", loading: "lazy", width: "640", height: "960" })
        ]),
        el("div", null, [
          el("p", { class: "ep-no", text: "Episode " + e.n }),
          el("h3", { class: "ep-title", text: e.title }),
          el("p", { class: "muted", text: e.text }),
          more(e.url, "See it on GitHub", true)
        ])
      ]));
    });
    ST.videos.forEach(function (v) {
      var url = "https://www.youtube.com/watch?v=" + v.id;
      $("videos").appendChild(el("li", null, [
        el("a", { class: "video", href: url, target: "_blank", rel: "noopener" }, [
          el("span", { class: "v-thumb" }, [
            el("img", { src: "https://i.ytimg.com/vi/" + v.id + "/hqdefault.jpg", alt: "", loading: "lazy", width: "480", height: "360" }),
            el("span", { class: "v-play", "aria-hidden": "true" }, [icon("youtube", 34)])
          ]),
          el("span", { class: "v-kind", text: v.kind + " · " + longDate(v.date) }),
          el("span", { class: "v-title", text: v.title })
        ])
      ]));
    });
    var byId = {};
    window.POSTS.forEach(function (p) { byId[p.id] = p; });
    ST.mindMaps.posts.forEach(function (id) {
      var p = byId[id];
      if (p) $("mm-list").appendChild(el("li", null, [el("a", { href: p.url, target: "_blank", rel: "noopener", text: p.title }), el("span", { class: "muted", text: " · dev.to, " + p.date.slice(0, 4) })]));
    });
    $("mm-list").appendChild(el("li", null, [el("a", { href: ST.mindMaps.url, target: "_blank", rel: "noopener", text: "All my mind maps on GitHub" }), el("span", { class: "muted", text: " · SOLID, software design and more" })]));
    var U = window.UNSPLASH;
    if (U && $("unsplash-grid")) U.photos.forEach(function (ph) {
      var base = "assets/img/unsplash/" + ph.id;
      $("unsplash-grid").appendChild(el("li", null, [el("a", { href: "https://unsplash.com/photos/" + ph.id, target: "_blank", rel: "noopener", "aria-label": "On Unsplash: " + ph.alt }, [
        el("img", { src: base + "-480.webp", srcset: base + "-480.webp 480w, " + base + "-960.webp 960w", sizes: "(max-width: 560px) 46vw, (max-width: 860px) 46vw, 30vw",
          alt: "", width: String(ph.w), height: String(ph.h), loading: "lazy", decoding: "async" })
      ])]));
    });
  }

  /* ---------- About ---------- */
  function about() {
    var A = window.ABOUT;
    A.intro.forEach(function (p) { $("about-text").appendChild(el("p", { text: p })); });
    $("about-text").appendChild(el("blockquote", { text: "“" + A.quote + "”" }));
    A.facts.forEach(function (f) { $("facts").appendChild(el("div", null, [el("dt", { text: f.label }), el("dd", { text: f.value })])); });
    $("beyond").appendChild(list(A.beyond));
    $("mail").textContent = window.SITE.email;
    $("mail").href = "mailto:" + window.SITE.email;
    $("copy-mail").addEventListener("click", function () {
      S.copyText(window.SITE.email, function (ok) { toast(ok ? "Email address copied" : "Couldn’t copy. Select the address and copy it by hand."); });
    });
    $("open-elsewhere").addEventListener("click", function () { S.openDrawer(); });
  }

  var run = { work: work, blog: blog, opensource: opensource, giving: giving, storytelling: storytelling, about: about }[page];
  if (run) run();
})();
