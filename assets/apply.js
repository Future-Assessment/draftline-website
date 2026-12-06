// The application form writes an e-mail: it opens the visitor's own mail program with a message to
// Draftline, filled in from the form. Nothing is sent to or stored by this site. Without scripts the
// form falls back to its mailto action.
(function () {
  var form = document.getElementById("apply-form");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.reportValidity && !form.reportValidity()) return;
    // Count that the form was used (the event name only, never what was written in it).
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: "apply-form-" + (document.documentElement.lang || ""), title: "Application form", event: true });
    }
    var lines = [];
    var fields = form.querySelectorAll("[data-label]");
    for (var i = 0; i < fields.length; i++) {
      var f = fields[i];
      var value = "";
      if (f.tagName === "FIELDSET") {
        var checked = f.querySelector("input:checked");
        value = checked ? checked.value : "";
      } else {
        value = f.value.trim();
      }
      var label = f.getAttribute("data-label");
      if (value) lines.push(label + (/[?:]$/.test(label) ? "" : ":") + "\n" + value + "\n");
    }
    var href = "mailto:" + form.getAttribute("data-to") +
      "?subject=" + encodeURIComponent(form.getAttribute("data-subject")) +
      "&body=" + encodeURIComponent(lines.join("\n"));
    var link = document.createElement("a");
    link.href = href;
    link.click();
    var done = document.getElementById("apply-done");
    if (done) done.hidden = false;
  });
})();
