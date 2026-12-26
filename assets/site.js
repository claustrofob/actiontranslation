// Kinds of answers: tabs (ARIA tabs pattern, arrow keys move between them). Without JavaScript every
// panel shows, one after another.
(function () {
  document.documentElement.classList.add("js");
  document.querySelectorAll("[data-tabs]").forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    function panelOf(tab) { return document.getElementById(tab.getAttribute("aria-controls")); }

    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var panel = panelOf(t);
        panel.hidden = !on;
        panel.classList.toggle("is-shown", on);
      });
      if (focus) tab.focus();
      tab.scrollIntoView({ block: "nearest", inline: "nearest" });
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab, false); });
      tab.addEventListener("keydown", function (e) {
        var next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        if (document.dir === "rtl" && (e.key === "ArrowRight" || e.key === "ArrowLeft")) next = 2 * i - next;
        select(tabs[(next + tabs.length) % tabs.length], true);
      });
    });
    tabs.forEach(function (t) {
      var on = t.getAttribute("aria-selected") === "true";
      panelOf(t).hidden = !on;
    });
  });
})();

// A language picked in the menu is remembered: the English root then no longer follows the browser's language.
document.querySelectorAll("[data-lang]").forEach(function (link) {
  function remember() {
    try { localStorage.setItem("lang", link.getAttribute("data-lang")); } catch (e) {}
  }
  link.addEventListener("click", remember);
  link.addEventListener("auxclick", function (e) { if (e.button === 1) remember(); });  // middle click: a new tab
});

// The language menu closes on a tap or click anywhere outside it (pointerdown: iOS sends no click for a tap
// on plain text), and on Escape (focus back on its button).
document.addEventListener("pointerdown", function (e) {
  document.querySelectorAll("details.lang-menu[open]").forEach(function (menu) {
    if (!menu.contains(e.target)) menu.open = false;
  });
});
document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape") return;
  document.querySelectorAll("details.lang-menu[open]").forEach(function (menu) {
    menu.open = false;
    menu.querySelector("summary").focus();
  });
});
