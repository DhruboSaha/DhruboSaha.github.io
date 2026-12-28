/* Open every navigable link in a new tab, as requested by the site owner. */
(function () {
  "use strict";
  function prepare(anchor) {
    var href = anchor.getAttribute("href");
    if (!href || /^javascript:/i.test(href)) return false;
    anchor.setAttribute("target", "_blank");
    var rel = (anchor.getAttribute("rel") || "").split(/\s+/).filter(Boolean);
    ["noopener", "noreferrer"].forEach(function (value) {
      if (rel.indexOf(value) === -1) rel.push(value);
    });
    anchor.setAttribute("rel", rel.join(" "));
    return true;
  }
  document.querySelectorAll("a[href]").forEach(prepare);
  document.addEventListener("click", function (event) {
    var anchor = event.target.closest && event.target.closest("a[href]");
    if (anchor && prepare(anchor)) {
      // Keep native new-tab navigation; bypass the template's same-tab scroll/lightbox handlers.
      event.stopImmediatePropagation();
    }
  }, true);
}());
