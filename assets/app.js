/* شاشتي / Shashati — small, dependency-free progressive enhancement. */
(function () {
  "use strict";

  /* 1. Lazy YouTube trailer: nothing loads from YouTube until the visitor asks. */
  document.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-yt]");
    if (!btn) return;
    var id = btn.getAttribute("data-yt");
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    var box = btn.closest(".trailer");
    if (!box) return;
    var frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&modestbranding=1";
    frame.title = btn.getAttribute("data-yt-title") || "YouTube trailer";
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    frame.allowFullscreen = true;
    frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    box.innerHTML = "";
    box.appendChild(frame);
  });

  /* 2. Search + genre filter on the list pages. */
  var grid = document.getElementById("catalogue");
  if (!grid) return;

  var input = document.getElementById("q");
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var cards = Array.prototype.slice.call(grid.querySelectorAll(".card"));
  var empty = document.getElementById("empty");
  var counter = document.getElementById("result-count");
  var activeGenre = "*";

  function apply() {
    var q = (input && input.value ? input.value : "").trim().toLowerCase();
    var shown = 0;
    cards.forEach(function (card) {
      var hay = (card.getAttribute("data-search") || "").toLowerCase();
      var genres = (card.getAttribute("data-genres") || "").split("|");
      var okText = !q || hay.indexOf(q) !== -1;
      var okGenre = activeGenre === "*" || genres.indexOf(activeGenre) !== -1;
      var show = okText && okGenre;
      card.hidden = !show;
      if (show) shown++;
    });
    if (empty) empty.hidden = shown !== 0;
    if (counter) counter.textContent = String(shown);
  }

  if (input) {
    input.addEventListener("input", apply);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { input.value = ""; apply(); }
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      buttons.forEach(function (o) { o.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", "true");
      activeGenre = b.getAttribute("data-genre") || "*";
      apply();
    });
  });

  apply();
})();
