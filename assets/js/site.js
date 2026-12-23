/* Shared helpers for every page: footer icons, year, small utilities. */
(function () {
  "use strict";

  var MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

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

  function icon(id, size) {
    var d = window.ICONS && window.ICONS[id];
    if (!d) return null;
    var ns = "http://www.w3.org/2000/svg";
    var s = document.createElementNS(ns, "svg");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("width", size || 20);
    s.setAttribute("height", size || 20);
    s.setAttribute("aria-hidden", "true");
    s.setAttribute("focusable", "false");
    var p = document.createElementNS(ns, "path");
    p.setAttribute("d", d);
    p.setAttribute("fill", "currentColor");
    s.appendChild(p);
    return s;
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

  // Footer: the main profiles as icons, in this order.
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

  Array.prototype.forEach.call(document.querySelectorAll(".year"), function (n) { n.textContent = new Date().getFullYear(); });
  buildFooter();

  window.Site = { el: el, icon: icon, longDate: longDate, copyText: copyText };
})();
