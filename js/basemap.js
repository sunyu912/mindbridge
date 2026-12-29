/* MindBridge — shared Leaflet basemap + pin helpers (map.html, place.html).
   Uses 天地图 when MB_CONFIG.tiandituKey is set, otherwise OpenStreetMap standard tiles. */
(function () {
  "use strict";
  var MB = window.MB, cfg = window.MB_CONFIG || {};
  MB.CATS = {
    shop: { icon: "store", zh: "公益门店", en: "Shops" },
    work: { icon: "briefcase", zh: "包容就业", en: "Employment" },
    edu: { icon: "school", zh: "教育支持", en: "Education" }
  };
  MB.basemap = function (map) {
    var fails = 0, ok = 0, warned = false;
    function watch(layer) {
      layer.on("tileload", function () { ok++; });
      layer.on("tileerror", function () {
        fails++;
        if (warned || ok || fails < 4) return;
        warned = true;
        var n = L.control({ position: "topright" });
        n.onAdd = function () {
          var d = L.DomUtil.create("div", "map-offline");
          d.innerHTML = MB.bi({ zh: "底图暂时无法加载，地点和列表仍可使用。", en: "The background map could not load. Pins and the list still work." });
          return d;
        };
        n.addTo(map);
      });
      return layer;
    }
    if (cfg.tiandituKey) {
      var u = function (t) {
        return "https://t{s}.tianditu.gov.cn/" + t + "_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=" + t +
          "&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=" + encodeURIComponent(cfg.tiandituKey);
      };
      var o = { subdomains: "01234567", maxZoom: 18, attribution: '&copy; <a href="https://www.tianditu.gov.cn/" target="_blank" rel="noopener">天地图</a>' };
      watch(L.tileLayer(u("vec"), o)).addTo(map);
      L.tileLayer(u("cva"), o).addTo(map);
    } else {
      watch(L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
      })).addTo(map);
    }
    map.attributionControl.setPrefix(false);
  };
  MB.pin = function (cat, video) {
    return L.divIcon({ html: '<div class="pin ' + cat + (video ? " has-video" : "") + '">' + MB.icon(MB.CATS[cat].icon) + "</div>", className: "", iconSize: [34, 42], iconAnchor: [17, 40], popupAnchor: [0, -36] });
  };
  /* how exact a pin is, from place.geo */
  MB.geoLabel = function (p) {
    return p.geo === "address" || p.geo === "landmark" ? { zh: "位置精确到街区", en: "Pin is accurate to the block" }
      : p.geo === "street" ? { zh: "位置精确到街道", en: "Pin is accurate to the street" }
      : p.geo === "district" ? { zh: "位置精确到乡镇或社区", en: "Pin is accurate to the neighbourhood" }
      : { zh: "位置为所在城区的大致位置", en: "Pin shows the general district only" };
  };
  /* directions link pair (高德 for zh, Google Maps for en) */
  MB.navLinks = function (p, label) {
    var kw = encodeURIComponent(p.name.zh), a = function (h, t) { return '<a href="' + h + '" target="_blank" rel="noopener">' + MB.icon("map") + t + "</a>"; };
    return '<span lang="zh-CN">' + a("https://uri.amap.com/search?keyword=" + kw + "&city=" + encodeURIComponent(p.city.zh), (label && label.zh) || "导航") + "</span>" +
      '<span lang="en">' + a("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(p.name.zh + " " + p.city.zh), (label && label.en) || "Directions") + "</span>";
  };
})();
