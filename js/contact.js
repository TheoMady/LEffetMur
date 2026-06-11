/* contact.js — carte des zones d'intervention (Leaflet + tuiles sombres CARTO).
   Les départements desservis (86 · 37 · 36 · 79) sont surlignés à partir de
   leurs contours réels (GeoJSON France). */

(function () {
  "use strict";

  function init() {
    /* accent fixe sur la page contact (pas de cycle) */
    document.body.style.setProperty("--accent", "#ff7a3d");

    var el = document.getElementById("zmap");
    if (!el || !window.L) return;

    var colors = { "86": "#ff5c5c", "37": "#4da3ff", "36": "#3ec98a", "79": "#ffce3a" };
    var wanted = Object.keys(colors);

    var map = L.map(el, {
      scrollWheelZoom: false, zoomControl: true, attributionControl: true
    }).setView([46.55, 0.6], 7);

    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      subdomains: "abcd", maxZoom: 19,
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, © <a href="https://carto.com/attributions">CARTO</a>'
    }).addTo(map);

    /* Repère Poitiers (base) */
    var poi = L.divIcon({ className: "poi-icon", html: '<span class="poi-dot"></span>', iconSize: [16, 16] });
    L.marker([46.5802, 0.3404], { icon: poi }).addTo(map)
      .bindTooltip("Poitiers", { permanent: true, direction: "right", offset: [10, 0], className: "poi-tip" });

    /* Contours réels des départements desservis */
    fetch("https://cdn.jsdelivr.net/gh/gregoiredavid/france-geojson@master/departements-version-simplifiee.geojson")
      .then(function (r) { return r.json(); })
      .then(function (geo) {
        var feats = geo.features.filter(function (f) { return wanted.indexOf(f.properties.code) >= 0; });
        var layer = L.geoJSON(feats, {
          style: function (f) {
            return {
              color: colors[f.properties.code], weight: 2.5, opacity: 0.95,
              fillColor: colors[f.properties.code], fillOpacity: 0.3
            };
          },
          onEachFeature: function (f, l) {
            l.bindTooltip(f.properties.nom + " (" + f.properties.code + ")", { sticky: true });
            l.on("mouseover", function () { l.setStyle({ fillOpacity: 0.5, weight: 3 }); });
            l.on("mouseout", function () { l.setStyle({ fillOpacity: 0.3, weight: 2.5 }); });
          }
        }).addTo(map);
        try { map.fitBounds(layer.getBounds(), { padding: [34, 34] }); } catch (e) {}
      })
      .catch(function () {});
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
