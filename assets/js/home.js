/* Home page: featured project, selected writing, beyond-work cards. Content lives in data.js. */
(function () {
  "use strict";
  var S = window.Site, el = S.el, more = S.more;
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function monthYear(iso) { var p = iso.split("-"); return MONTHS[parseInt(p[1], 10) - 1] + " " + p[0]; }

  var sectionById = {}, postById = {};
  window.SECTIONS.forEach(function (s) { sectionById[s.id] = s; });
  window.POSTS.forEach(function (p) { postById[p.id] = p; });

  // Featured project
  var featured = window.PROJECTS.filter(function (p) { return p.featured; })[0];
  var fHost = document.getElementById("featured");
  if (fHost && featured) fHost.appendChild(S.featureCard(featured, "h2", true));

  // Selected writing: three flagship pieces
  var picks = document.getElementById("selected");
  (window.SITE.flagship || []).map(function (id) { return postById[id]; }).filter(Boolean).forEach(function (p) {
    var s = sectionById[p.section], verb = p.source === "YouTube" ? "Watch" : "Read";
    picks.appendChild(el("article", { class: "pick" }, [
      el("p", { class: "pick-meta" }, [
        el("a", { class: "tag", href: "collection.html?s=" + s.id, text: s.name }),
        el("span", { text: p.source + " · " + monthYear(p.date) })
      ]),
      el("h3", { class: "pick-title" }, [el("a", { href: p.url, target: "_blank", rel: "noopener" }, [p.title])]),
      el("p", { class: "pick-why", text: p.why }),
      el("a", { class: "more", href: p.url, target: "_blank", rel: "noopener", "aria-label": verb + " on " + p.source + ": " + p.title }, [
        verb + " on " + p.source + " ", el("span", { "aria-hidden": "true", text: "→" })
      ])
    ]));
  });

  // Beyond work: latest comic and the visual guide
  var ST = window.STORIES, cards = document.getElementById("beyond-cards");
  var tale = ST.techTales.episodes[0], basics = ST.backToBasics.episodes[0];
  function card(href, img, alt, kind, title, text) {
    return el("a", { class: "beyond-card", href: href }, [
      el("span", { class: "b-img" }, [el("img", { src: img, alt: alt, loading: "lazy", decoding: "async" })]),
      el("span", { class: "b-kind", text: kind }),
      el("span", { class: "b-title", text: title }),
      el("span", { class: "b-text", text: text })
    ]);
  }
  if (cards) {
    cards.appendChild(card("storytelling.html#tt-title", tale.thumb || tale.img, "Cover of Tech Tales episode " + tale.n + ", " + tale.title,
      "Tech Tales · Episode " + tale.n, tale.title, "Six-panel comics: a real production problem, and the reliability pattern that saves the day."));
    cards.appendChild(card("storytelling.html#bb-title", basics.thumb || basics.img, "Back to Basics episode " + basics.n + ": " + basics.title + ", a one-page visual guide",
      "Back to Basics · Episode " + basics.n, basics.title, "Fundamentals on one page, explained so simply a 10-year-old can follow."));
    cards.appendChild(el("p", { class: "beyond-more" }, [more("storytelling.html", "All stories, videos and photos")]));
  }
})();
