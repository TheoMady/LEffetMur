/* site.js — comportements partagés par toutes les pages :
   formulaire de contact (mailto) + recentrage sur l'ancre au chargement. */

(function () {
  "use strict";

  /* hex → rgba (pour --u-soft) */
  window.hexToRgba = function (hex, a) {
    var h = String(hex).replace("#", "");
    if (h.length === 3) h = h.replace(/./g, function (c) { return c + c; });
    var n = parseInt(h, 16);
    return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
  };

  /* Formulaire de contact : compose un e-mail et ouvre le client mail.
     Aucun back-end (compatible GitHub Pages). */
  function wireContactForm(form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var get = function (id) {
        var el = form.querySelector("#" + id);
        return el ? el.value : "";
      };
      var sujet = get("c-sujet") || "Demande via le site";
      var corps =
        "Nom : " + get("c-nom") + "\n" +
        "E-mail : " + get("c-email") + "\n\n" +
        get("c-message") + "\n";
      window.location.href =
        "mailto:leffetmur@gmail.com" +
        "?subject=" + encodeURIComponent(sujet) +
        "&body=" + encodeURIComponent(corps);
    });
  }

  /* Recentre sur l'ancre (#faq, #selecteur…) après chargement des polices
     et des images, qui peuvent décaler la mise en page. */
  function scrollToHash() {
    var hash = window.location.hash;
    if (!hash || hash.length < 2) return;
    var id = decodeURIComponent(hash.slice(1));
    var start = Date.now();
    (function attempt() {
      var el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
      if (Date.now() - start < 800) requestAnimationFrame(attempt);
    })();
  }

  /* Menu burger mobile : déroule/replie les liens de navigation. */
  function wireBurger() {
    var nav = document.querySelector(".nav");
    var btn = nav && nav.querySelector(".nav__burger");
    if (!nav || !btn) return;
    var setOpen = function (open) {
      nav.classList.toggle("nav--open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    };
    btn.addEventListener("click", function () {
      setOpen(!nav.classList.contains("nav--open"));
    });
    nav.querySelectorAll(".nav__links a").forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 680) setOpen(false);
    });
  }

  function init() {
    document.querySelectorAll(".contact__form").forEach(wireContactForm);
    wireBurger();
    scrollToHash();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
