// Light or dark. The site starts light; the button in the header switches to dark and back. The choice is
// remembered in this browser's localStorage (not a cookie) and sent nowhere. Loaded in <head>, so a dark
// choice applies before the page is drawn and doesn't flash.
(function () {
  var KEY = "draftline-site-theme";
  var root = document.documentElement;
  try { if (localStorage.getItem(KEY) === "dark") root.setAttribute("data-theme", "dark"); } catch (e) {}

  function label(button) {
    var dark = root.getAttribute("data-theme") === "dark";
    var text = button.getAttribute(dark ? "data-to-light" : "data-to-dark");
    button.setAttribute("aria-label", text);
    button.setAttribute("title", text);
    button.setAttribute("aria-pressed", dark ? "true" : "false");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector(".theme-toggle");
    if (!button) return;
    button.hidden = false;
    label(button);
    button.addEventListener("click", function () {
      var dark = root.getAttribute("data-theme") !== "dark";
      if (dark) root.setAttribute("data-theme", "dark"); else root.removeAttribute("data-theme");
      try { if (dark) localStorage.setItem(KEY, "dark"); else localStorage.removeItem(KEY); } catch (e) {}
      label(button);
    });
  });
})();
