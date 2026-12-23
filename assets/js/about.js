/* About page: story, projects, stack, profiles and contact. */
(function () {
  "use strict";
  var el = window.Site.el, icon = window.Site.icon;
  var ABOUT = window.ABOUT, SITE = window.SITE;
  var $ = function (id) { return document.getElementById(id); };

  var ARROW = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" stroke="currentColor" stroke-width="1.8" fill="none"/></svg>';
  function svg(markup) { var t = document.createElement("template"); t.innerHTML = markup.trim(); return t.content.firstChild; }

  ABOUT.intro.forEach(function (p) { $("about-text").appendChild(el("p", { text: p })); });
  $("about-text").appendChild(el("blockquote", { text: "“" + ABOUT.quote + "”" }));
  ABOUT.facts.forEach(function (f) { $("facts").appendChild(el("div", null, [el("dt", { text: f.label }), el("dd", { text: f.value })])); });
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
      el("h3", { text: g.group }),
      el("ul", null, g.items.map(function (i) { return el("li", { text: i }); }))
    ]));
  });

  window.PROFILES.forEach(function (p) {
    var ic = icon(p.id, 22) || el("span", { class: "pr-glyph", "aria-hidden": "true", text: p.name.charAt(0) });
    $("profiles").appendChild(el("li", null, [
      el("a", { href: p.url, target: "_blank", rel: "noopener me" }, [
        el("span", { class: "pr-icon" }, [ic]),
        el("span", { class: "pr-name", text: p.name }),
        el("span", { class: "pr-arrow" }, [svg(ARROW)]),
        el("span", { class: "pr-sub", text: p.handle + " · " + p.what }),
        p.stat ? el("span", { class: "pr-stat", text: p.stat }) : null
      ])
    ]));
  });

  $("mail").textContent = SITE.email;
  $("mail").href = "mailto:" + SITE.email;
  $("book").href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent("1:1 session");

  var timer;
  function toast(text) {
    $("toast-text").textContent = text;
    $("toast").hidden = false;
    clearTimeout(timer);
    timer = setTimeout(function () { $("toast").hidden = true; }, 3500);
  }
  $("copy-mail").addEventListener("click", function () {
    window.Site.copyText(SITE.email, function (ok) {
      toast(ok ? "Email address copied" : "Couldn’t copy. Select the address and copy it by hand.");
    });
  });
})();
