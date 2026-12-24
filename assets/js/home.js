/* Home page: the latest writing, newest first. */
(function () {
  "use strict";
  var el = window.Site.el, longDate = window.Site.longDate;
  var LATEST = 6;

  var sectionById = {};
  window.SECTIONS.forEach(function (s) { sectionById[s.id] = s; });

  // Newest first; posts with the same date keep their order from data.js.
  var posts = window.POSTS.map(function (p, i) { return { p: p, i: i }; })
    .sort(function (a, b) { return b.p.date.localeCompare(a.p.date) || a.i - b.i; })
    .map(function (x) { return x.p; });

  var host = document.getElementById("entries");
  posts.slice(0, LATEST).forEach(function (p) {
    var s = sectionById[p.section];
    var verb = p.source === "YouTube" ? "Watch" : "Read";
    host.appendChild(el("article", { class: "entry" }, [
      el("p", { class: "entry-date" }, [el("time", { datetime: p.date, text: longDate(p.date) })]),
      el("div", { class: "entry-body" }, [
        el("h3", { class: "entry-title" }, [el("a", { href: p.url, target: "_blank", rel: "noopener" }, [p.title])]),
        el("p", { class: "entry-tags" }, [
          el("a", { class: "tag", href: "collection.html?s=" + s.id, text: s.name }),
          el("span", { class: "entry-src", text: "on " + p.source })
        ]),
        el("p", { class: "entry-why", text: p.why }),
        el("a", { class: "more", href: p.url, target: "_blank", rel: "noopener", "aria-label": verb + " “" + p.title + "” on " + p.source }, [
          verb + " more ", el("span", { "aria-hidden": "true", text: "→" })
        ])
      ])
    ]));
  });

  // Explore: one line per section of the site.
  var ex = document.getElementById("explore");
  if (ex) (window.NAV || []).forEach(function (n, i) {
    ex.appendChild(el("li", null, [
      el("a", { class: "explore-item", href: n.href }, [
        el("span", { class: "ex-no", "aria-hidden": "true", text: "0" + (i + 1) }),
        el("span", { class: "ex-name", text: n.name }),
        el("span", { class: "ex-blurb", text: n.blurb }),
        el("span", { class: "ex-arrow", "aria-hidden": "true", text: "→" })
      ])
    ]));
  });

  var all = document.getElementById("all-link");
  all.firstChild.nodeValue = "All " + window.POSTS.length + " pieces ";
})();
