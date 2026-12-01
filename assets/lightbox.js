// Screenshots open larger over a dimmed page. Click or Enter/Space on a screenshot opens it; Esc, a click
// outside the image, a click on the image or the close button closes it, and focus goes back to the
// screenshot. Uses <dialog>, so the page behind can't be reached while it is open. No libraries.
(function () {
  var da = (document.documentElement.lang || "").indexOf("da") === 0;
  var T = da ? { open: "Vis større: ", close: "Luk" } : { open: "Show larger: ", close: "Close" };

  document.addEventListener("DOMContentLoaded", function () {
    var shots = document.querySelectorAll("main .shot img, main figure img");
    if (!shots.length || typeof HTMLDialogElement !== "function") return;

    var dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.innerHTML =
      '<button class="lightbox-close" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<div class="lightbox-inner"><img alt=""><p class="lightbox-caption"></p></div>';
    document.body.appendChild(dialog);
    var big = dialog.querySelector("img");
    var caption = dialog.querySelector(".lightbox-caption");
    var closeButton = dialog.querySelector(".lightbox-close");
    closeButton.setAttribute("aria-label", T.close);
    closeButton.setAttribute("title", T.close);
    var opener = null;

    function open(img) {
      opener = img;
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      var fig = img.closest("figure");
      var cap = fig && fig.querySelector("figcaption");
      caption.textContent = cap ? cap.textContent.replace(/^\s*\d+\s*/, "").trim() : "";
      caption.hidden = !caption.textContent;
      dialog.setAttribute("aria-label", img.alt);
      document.body.classList.add("lightbox-open");
      dialog.showModal();
      closeButton.focus();
    }
    function close() { if (dialog.open) dialog.close(); }

    dialog.addEventListener("close", function () {
      document.body.classList.remove("lightbox-open");
      big.removeAttribute("src");
      if (opener) opener.focus();
    });
    // A click on the dimmed area (the dialog itself, outside the image) or on the image closes it.
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog || e.target === big || e.target.classList.contains("lightbox-inner")) close();
    });
    closeButton.addEventListener("click", close);

    Array.prototype.forEach.call(shots, function (img) {
      img.classList.add("zoomable");
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", T.open + img.alt);
      img.addEventListener("click", function () { open(img); });
      img.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(img); }
      });
    });
  });
})();
