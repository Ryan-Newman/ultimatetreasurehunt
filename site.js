/* Ultimate Treasure Hunt — Midnight Vigil. Menu and scroll story. */
(function () {
  var header = document.querySelector(".site-header");
  var btn = document.querySelector(".menu-btn");
  if (header && btn) {
    btn.addEventListener("click", function () {
      var open = header.classList.toggle("menu-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("menu-open")) {
        header.classList.remove("menu-open");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });
  }

  var steps = Array.prototype.slice.call(document.querySelectorAll(".story-step"));
  var screens = Array.prototype.slice.call(document.querySelectorAll(".story-phone img"));
  if (!steps.length || !screens.length) return;

  function setActive(i) {
    steps.forEach(function (s, n) { s.classList.toggle("is-active", n === i); });
    screens.forEach(function (img) {
      img.classList.toggle("is-active", Number(img.getAttribute("data-screen")) === i);
    });
  }

  var ticking = false;
  function update() {
    ticking = false;
    var mid = window.innerHeight / 2;
    var best = 0;
    var bestDist = Infinity;
    steps.forEach(function (s, n) {
      var r = s.getBoundingClientRect();
      var c = r.top + r.height / 2;
      var d = Math.abs(c - mid);
      if (d < bestDist) { bestDist = d; best = n; }
    });
    setActive(best);
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }
  var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  function bind() {
    if (mq.matches) return;
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }
  bind();
})();
