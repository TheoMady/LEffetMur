/* prestation.js — page de détail d'une prestation.
   Lit ?u=<id> dans l'URL, retrouve l'univers (data.js) et compose la page :
   hero, cartes de bénéfices, « idéal pour », et les autres prestations. */

(function () {
  "use strict";

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function pointsList(list) {
    if (!list || !list.length) return "";
    return '<ul class="upanel__points">' +
      list.map(function (li) { return "<li>" + esc(li) + "</li>"; }).join("") +
      "</ul>";
  }

  function render(u, d) {
    var others = UNIVERS.filter(function (x) { return x.id !== u.id; });
    var mailto = "mailto:leffetmur@gmail.com?subject=" +
      encodeURIComponent("Demande — " + u.t);

    var hero =
      '<section class="phero"><div class="wrap">' +
        '<a class="pback" href="index.html#selecteur">← Toutes les prestations</a>' +
        '<div class="phero__grid">' +
          '<div class="phero__copy">' +
            "<h1>" + esc(u.t) + "</h1>" +
            '<p class="phero__tag">' + esc(d.tagline) + "</p>" +
            d.intro.map(function (p) { return '<p class="phero__intro">' + esc(p) + "</p>"; }).join("") +
            '<div class="phero__cta">' +
              '<a class="btn btn--primary" href="tel:0685270783">✆ 06 85 27 07 83</a>' +
              '<a class="btn btn--ghost" href="' + esc(mailto) + '">Discutons-en</a>' +
            "</div>" +
          "</div>" +
          '<div class="phero__media"><div class="phero__frame">' +
            '<img src="' + esc(u.img) + '" alt="Photo : ' + esc(u.t.toLowerCase()) + '" />' +
          "</div></div>" +
        "</div>" +
      "</div></section>";

    var features =
      '<section class="section-sep"><div class="wrap"><div class="pfeatures">' +
        d.sections.map(function (s) {
          return '<div class="pcard"><h3>' + esc(s.h) + "</h3>" +
            (s.p ? "<p>" + esc(s.p) + "</p>" : "") +
            pointsList(s.list) +
            "</div>";
        }).join("") +
      "</div></div></section>";

    var ideal =
      '<section class="section-sep pideal"><div class="wrap">' +
        "<h2>" + esc(d.ideal.h) + "</h2>" +
        '<div class="pideal__tags">' +
          d.ideal.list.map(function (t) { return '<span class="ptag">' + esc(t) + "</span>"; }).join("") +
        "</div>" +
        '<p class="pclosing">' + esc(d.closing) + "</p>" +
      "</div></section>";

    var gallery = "";
    if (d.gallery && d.gallery.length) {
      gallery =
        '<section class="section-sep pgallery"><div class="wrap">' +
          '<div class="pgallery__grid">' +
            d.gallery.map(function (src, i) {
              return '<button type="button" class="pgallery__item" data-gindex="' + i +
                '" aria-label="Agrandir la photo ' + (i + 1) + '">' +
                  '<img src="' + esc(src) + '" alt="' + esc(u.t) + ' — photo ' + (i + 1) + '" loading="lazy" />' +
                  '<span class="pgallery__zoom" aria-hidden="true"></span>' +
                "</button>";
            }).join("") +
          "</div>" +
        "</div></section>";
    }

    var other =
      '<section class="section-sep"><div class="wrap">' +
        '<h2 class="pother__h">Autres prestations</h2>' +
        '<div class="pother">' +
          others.map(function (x) {
            return '<a class="pother__card" href="prestation.html?u=' + esc(x.id) + '" style="--u:' + esc(x.neon) + '">' +
              '<div class="pother__media"><img src="' + esc(x.img) + '" alt="" /></div>' +
              '<div class="pother__body">' +
                '<span class="pother__tag">' + esc(x.tag) + "</span>" +
                "<h3>" + esc(x.t) + "</h3>" +
                '<span class="pother__go">En savoir plus →</span>' +
              "</div>" +
            "</a>";
          }).join("") +
        "</div>" +
      "</div></section>";

    return hero + features + gallery + ideal + other;
  }

  /* Galerie : ouvre les photos en plein écran (lightbox avec navigation). */
  function wireGallery() {
    var items = Array.prototype.slice.call(document.querySelectorAll(".pgallery__item"));
    if (!items.length) return;
    var srcs = items.map(function (b) {
      var img = b.querySelector("img");
      return img ? img.getAttribute("src") : "";
    });

    /* overlay créé une seule fois, ajouté au body (hors #prestation-content) */
    var box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Galerie photo");
    box.innerHTML =
      '<button type="button" class="lightbox__close" aria-label="Fermer">✕</button>' +
      '<button type="button" class="lightbox__nav lightbox__nav--prev" aria-label="Photo précédente">‹</button>' +
      '<img class="lightbox__img" alt="" />' +
      '<button type="button" class="lightbox__nav lightbox__nav--next" aria-label="Photo suivante">›</button>' +
      '<div class="lightbox__count" aria-hidden="true"></div>';
    document.body.appendChild(box);

    var imgEl = box.querySelector(".lightbox__img");
    var countEl = box.querySelector(".lightbox__count");
    var index = 0;

    function update() {
      imgEl.setAttribute("src", srcs[index]);
      countEl.textContent = (index + 1) + " / " + srcs.length;
    }
    function open(i) {
      index = i;
      update();
      box.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }
    function close() {
      box.classList.remove("is-open");
      document.body.style.overflow = "";
    }
    function go(step) {
      index = (index + step + srcs.length) % srcs.length;
      update();
    }

    items.forEach(function (b, i) {
      b.addEventListener("click", function () { open(i); });
    });
    box.querySelector(".lightbox__close").addEventListener("click", close);
    box.querySelector(".lightbox__nav--prev").addEventListener("click", function () { go(-1); });
    box.querySelector(".lightbox__nav--next").addEventListener("click", function () { go(1); });
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) {
      if (!box.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    });
  }

  function init() {
    var params = new URLSearchParams(window.location.search);
    var id = params.get("u");
    if (!id || !PRESTATIONS[id]) id = UNIVERS[0].id;

    var u = UNIVERS.filter(function (x) { return x.id === id; })[0];
    var d = PRESTATIONS[id];
    var color = u.neon;

    /* couleurs + titre de la page selon l'univers */
    document.body.style.setProperty("--accent", color);
    document.body.style.setProperty("--u", color);
    document.body.style.setProperty("--u-soft", window.hexToRgba(color, 0.22));
    document.title = u.t + " — L'Effet Mur";

    var mount = document.getElementById("prestation-content");
    if (mount) mount.innerHTML = render(u, d);
    wireGallery();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
