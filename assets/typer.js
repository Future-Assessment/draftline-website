// The front page headline writes itself: a few questions, typed one character at a time. Parts marked
// "paste" appear all at once, highlighted the way Draftline marks pasted text; parts marked "ai" stream in
// quickly, highlighted the way it marks text from the group's AI. The phrases are in the h1's data-phrases.
// Screen readers get the first phrase as plain text; with reduced motion the headline just stays still.
(function () {
  var h1 = document.querySelector("[data-phrases]");
  if (!h1) return;
  var phrases;
  try { phrases = JSON.parse(h1.getAttribute("data-phrases")); } catch (e) { return; }
  if (!phrases || !phrases.length) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var plain = h1.textContent;
  h1.textContent = "";
  var sr = el("span", "sr-only", plain);
  var out = el("span", "typed");
  out.setAttribute("aria-hidden", "true");
  var caret = el("span", "caret");
  caret.setAttribute("aria-hidden", "true");
  h1.appendChild(sr);
  h1.appendChild(out);
  h1.appendChild(caret);

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  // Reserve the height of the tallest phrase, so the page below doesn't jump while it types.
  function reserve() {
    var probe = el("span", "typed");
    probe.style.cssText = "position:absolute;visibility:hidden;left:0;right:0;";
    h1.style.minHeight = "";
    var max = 0;
    h1.style.position = "relative";
    h1.appendChild(probe);
    phrases.forEach(function (p) {
      probe.textContent = p.map(function (s) { return s[0]; }).join("") + "​";
      max = Math.max(max, probe.offsetHeight);
    });
    h1.removeChild(probe);
    h1.style.minHeight = max + "px";
  }
  reserve();
  window.addEventListener("resize", reserve);

  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var typing = function () { return 115 + Math.random() * 120; };

  async function write(phrase) {
    for (var i = 0; i < phrase.length; i++) {
      var text = phrase[i][0], kind = phrase[i][1];
      if (kind === "paste") {
        await wait(450);
        out.appendChild(el("span", "mark-paste", text));
        await wait(550);
      } else if (kind === "ai") {
        var span = el("span", "mark-ai");
        out.appendChild(span);
        for (var j = 0; j < text.length; j++) { span.textContent += text[j]; await wait(60); }
      } else {
        var node = document.createTextNode("");
        out.appendChild(node);
        for (var k = 0; k < text.length; k++) { node.textContent += text[k]; await wait(typing()); }
      }
    }
  }

  async function erase() {
    while (out.lastChild) {
      var last = out.lastChild;
      var t = last.textContent;
      if (last.nodeType === 1 && last.className === "mark-paste") { out.removeChild(last); await wait(140); continue; }
      if (t.length <= 1) out.removeChild(last); else last.textContent = t.slice(0, -1);
      await wait(45);
    }
  }

  // The first phrase is already there when the page opens; the writing starts after a pause.
  function show(phrase) {
    phrase.forEach(function (s) {
      out.appendChild(s[1] === "paste" ? el("span", "mark-paste", s[0]) : s[1] === "ai" ? el("span", "mark-ai", s[0]) : document.createTextNode(s[0]));
    });
  }

  async function run() {
    var i = 0;
    show(phrases[0]);
    for (;;) {
      if (i > 0 || out.childNodes.length === 0) {
        caret.classList.add("busy");
        await write(phrases[i]);
        caret.classList.remove("busy");
      }
      await wait(i === 0 ? 4000 : 3000);
      caret.classList.add("busy");
      await erase();
      caret.classList.remove("busy");
      await wait(700);
      i = (i + 1) % phrases.length;
    }
  }
  run();
})();
