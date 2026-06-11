/* home.js — interactivité de la landing Direction B :
   - cycle de la couleur d'accent (« la touche du mur »)
   - sélecteur d'univers → mur LED qui s'allume + crossfade photo + panneau
   - accordéon FAQ
   Les couleurs sont relues depuis le DOM (data-color des onglets). */

(function () {
  "use strict";

  var COLS = 18, ROWS = 12;
  var ACCENT_DEFAULT = "#ff7a3d";
  var ACCENT_SPEED = 3000;
  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function init() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".utab"));
    var panes = Array.prototype.slice.call(document.querySelectorAll(".upanel__pane"));
    var photos = Array.prototype.slice.call(document.querySelectorAll(".wall__screen img"));
    var matrix = document.getElementById("wallMatrix");
    if (!tabs.length || !matrix) { initFaq(); return; }

    var colors = tabs.map(function (t) { return t.getAttribute("data-color"); });
    var active = 0;

    /* --- matrice LED : ROWS×COLS cellules, delai diagonal via data-d --- */
    var frag = document.createDocumentFragment();
    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; c < COLS; c++) {
        var cell = document.createElement("i");
        cell.className = "cell";
        cell.setAttribute("data-d", String(r + c));
        frag.appendChild(cell);
      }
    }
    matrix.appendChild(frag);
    var cells = Array.prototype.slice.call(matrix.querySelectorAll(".cell"));

    /* --- vague lumineuse diagonale dans la couleur de l'univers --- */
    var waveTimers = [];
    function wave(color) {
      waveTimers.forEach(clearTimeout);
      waveTimers = [];
      if (reduceMotion) return;
      var glow = "inset 0 0 0 .5px " + color + ", 0 0 14px " + color;
      cells.forEach(function (el) {
        var d = (+el.getAttribute("data-d")) * 14;
        waveTimers.push(setTimeout(function () {
          el.style.background = color; el.style.boxShadow = glow;
        }, d));
        waveTimers.push(setTimeout(function () {
          el.style.background = ""; el.style.boxShadow = "";
        }, d + 320));
      });
    }

    /* --- bascule d'univers --- */
    function setActive(i) {
      if (i === active) return;
      active = i;
      var color = colors[i];
      tabs.forEach(function (t, j) { t.setAttribute("aria-selected", j === i ? "true" : "false"); });
      panes.forEach(function (p, j) { p.classList.toggle("is-active", j === i); });
      photos.forEach(function (ph, j) { ph.setAttribute("data-active", j === i ? "1" : "0"); });
      document.body.style.setProperty("--u", color);
      document.body.style.setProperty("--u-soft", window.hexToRgba(color, 0.22));
      wave(color);
    }

    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { setActive(i); });
      t.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive(i); }
      });
    });

    /* couleur de départ + première vague */
    document.body.style.setProperty("--u", colors[0]);
    document.body.style.setProperty("--u-soft", window.hexToRgba(colors[0], 0.22));
    wave(colors[0]);

    /* --- cycle de la couleur d'accent --- */
    if (reduceMotion) {
      document.body.style.setProperty("--accent", ACCENT_DEFAULT);
    } else {
      var k = 0;
      var tick = function () {
        document.body.style.setProperty("--accent", colors[k % colors.length]);
        k++;
      };
      tick();
      setInterval(tick, ACCENT_SPEED);
    }

    initFaq();
  }

  /* --- accordéon FAQ : un seul ouvert à la fois --- */
  function initFaq() {
    var items = Array.prototype.slice.call(document.querySelectorAll(".faq__item"));
    if (!items.length) return;

    function open(item) {
      var a = item.querySelector(".faq__a");
      item.setAttribute("data-open", "1");
      item.querySelector(".faq__q").setAttribute("aria-expanded", "true");
      a.style.maxHeight = a.scrollHeight + "px";
    }
    function close(item) {
      item.setAttribute("data-open", "0");
      item.querySelector(".faq__q").setAttribute("aria-expanded", "false");
      item.querySelector(".faq__a").style.maxHeight = "0px";
    }

    items.forEach(function (item) {
      item.querySelector(".faq__q").addEventListener("click", function () {
        var isOpen = item.getAttribute("data-open") === "1";
        items.forEach(close);
        if (!isOpen) open(item);
      });
    });

    var current = items.filter(function (it) { return it.getAttribute("data-open") === "1"; })[0];
    items.forEach(function (it) { if (it !== current) close(it); });
    if (current) open(current);

    /* recalcule la hauteur de l'élément ouvert quand la mise en page bouge
       (polices chargées, redimensionnement, reflow du texte) */
    function remeasure() {
      var openItem = items.filter(function (it) { return it.getAttribute("data-open") === "1"; })[0];
      if (openItem) {
        var a = openItem.querySelector(".faq__a");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);
    window.addEventListener("resize", remeasure);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
