/* MindBridge — Starlight Map
   Data: window.MB_PLACES, window.MB_CHANNELS, window.MB_MAP_CHECKED (data/map-places.js)
   Deep links: map.html?cat=shop|work|edu  ·  map.html#<place-id>            */
(function () {
  "use strict";
  var MB = window.MB, bi = MB.bi, esc = MB.esc, icon = MB.icon;
  var PLACES = (window.MB_PLACES || []).filter(function (p) { return isFinite(p.lat) && isFinite(p.lng); });
  var CHANNELS = window.MB_CHANNELS || [];
  var $ = function (id) { return document.getElementById(id); };

  var CATS = MB.CATS;
  var state = { cat: "all", region: "", q: "", sel: null, video: false };
  var hasVideo = function (p) { var m = MB.mediaOf(p.id); return !!(m && (m.videos || []).length); };
  var qs = new URLSearchParams(location.search);
  if (CATS[qs.get("cat")]) state.cat = qs.get("cat");

  function count(fn) { return PLACES.filter(fn).length; }
  function uniq(fn) { var s = {}; PLACES.forEach(function (p) { s[fn(p)] = 1; }); return Object.keys(s).length; }

  /* ---------- tallies ---------- */
  function set(id, v) { var el = $(id); if (el) el.textContent = v; }
  set("nPlaces", PLACES.length);
  set("nCities", uniq(function (p) { return p.city.zh; }));
  set("nProv", uniq(function (p) { return p.prov.zh; }));
  var nFj = count(function (p) { return p.prov.zh === "福建"; }), nShop = count(function (p) { return p.cat === "shop"; });
  set("nFj", nFj); set("nFjEn", nFj); set("nShop", nShop); set("nShopEn", nShop);
  document.querySelectorAll("[data-checked]").forEach(function (el) { el.textContent = window.MB_MAP_CHECKED || ""; });

  /* ---------- toolbar ---------- */
  function drawCats() {
    var all = '<button type="button" class="cat-btn" data-cat="all" aria-pressed="' + (state.cat === "all") + '">' + bi({ zh: "全部", en: "All" }) + " <small>" + PLACES.length + "</small></button>";
    $("cats").innerHTML = all + Object.keys(CATS).map(function (k) {
      return '<button type="button" class="cat-btn" data-cat="' + k + '" aria-pressed="' + (state.cat === k) + '">' + icon(CATS[k].icon) + bi(CATS[k]) +
        " <small>" + count(function (p) { return p.cat === k; }) + "</small></button>";
    }).join("") + '<button type="button" class="cat-btn vid-btn" data-video aria-pressed="' + state.video + '">▶ ' + bi({ zh: "有视频", en: "With video" }) + " <small>" + count(hasVideo) + "</small></button>";
  }
  function drawRegions() {
    var seen = {}, list = [];
    PLACES.forEach(function (p) { if (!seen[p.prov.zh]) { seen[p.prov.zh] = { zh: p.prov.zh, en: p.prov.en, n: 0 }; list.push(seen[p.prov.zh]); } seen[p.prov.zh].n++; });
    list.sort(function (a, b) { return b.n - a.n || a.en.localeCompare(b.en); });
    var L = MB.lang();
    $("region").innerHTML = '<option value="">' + (L === "en" ? "All regions" : "全部地区") + "</option>" + list.map(function (r) {
      return '<option value="' + esc(r.zh) + '"' + (state.region === r.zh ? " selected" : "") + ">" + esc(r[L]) + " (" + r.n + ")</option>";
    }).join("");
  }

  /* ---------- filtering ---------- */
  function visible() {
    var q = state.q.trim().toLowerCase();
    return PLACES.filter(function (p) {
      if (state.cat !== "all" && p.cat !== state.cat) return false;
      if (state.region && p.prov.zh !== state.region) return false;
      if (state.video && !hasVideo(p)) return false;
      if (!q) return true;
      return [p.name.zh, p.name.en, p.city.zh, p.city.en, p.prov.zh, p.prov.en, p.desc.zh, p.desc.en, p.addr].join(" ").toLowerCase().indexOf(q) > -1;
    });
  }

  /* ---------- popup ---------- */
  function ext(href, label, cls) {
    return '<a href="' + esc(href) + '" target="_blank" rel="noopener"' + (cls ? ' class="' + cls + '"' : "") + ">" + label + "</a>";
  }
  function popup(p) {
    var c = CATS[p.cat], kw = encodeURIComponent(p.name.zh);
    var main = p.link ? ext(p.link, icon("link") + bi(p.cat === "shop" ? { zh: "了解与购买", en: "Visit & buy" } : p.cat === "work" ? { zh: "官方咨询入口", en: "Official contact" } : { zh: "机构官网", en: "Official site" }), "main") : "";
    var nav = MB.navLinks(p);
    var more = '<a class="more" href="place.html?id=' + encodeURIComponent(p.id) + '">' + bi(p.cat === "shop" ? { zh: "详情：能买到什么 →", en: "Details: what to buy →" } : { zh: "查看详情 →", en: "Full details →" }) + "</a>";
    return '<div class="pop" data-cat="' + p.cat + '">' + MB.mediaCards(p.id) +
      '<span class="k">' + icon(c.icon) + bi(c) + "</span>" +
      (p.status === "unconfirmed" ? '<span class="wait-tag" style="margin-left:8px">' + bi({ zh: "待复核", en: "To re-check" }) + "</span>" : "") +
      "<h3>" + bi(p.name) + "</h3>" +
      '<p class="where">' + bi(p.city) + (p.addr ? " · " + esc(p.addr) : "") + (p.opened ? " · " + bi({ zh: p.opened + " 开业", en: "opened " + p.opened }) : "") + "</p>" +
      "<p>" + bi(p.desc) + "</p>" +
      (p.phone ? '<p class="where">' + icon("phone", "ph") + " " + ext("tel:" + p.phone.replace(/[^\d+]/g, ""), esc(p.phone)) + "</p>" : "") +
      '<div class="acts">' + main + nav + "</div>" + (!hasVideo(p) && MB.mediaOf(p.id) ? '<a class="pop-vid" href="place.html?id=' + encodeURIComponent(p.id) + '#watch">▶ ' + bi({ zh: "看视频", en: "Watch videos" }) + "</a>" : "") + MB.social(p.name.zh) + more +
      '<p class="src">' + bi({ zh: "来源：", en: "Source: " }) + (p.src && p.src.url ? ext(p.src.url, esc(p.src.name || p.src.url)) : "") + "</p></div>";
  }

  /* ---------- map ---------- */
  var calm = function () { return document.documentElement.dataset.calm === "on" || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); };
  var map = L.map("map", { scrollWheelZoom: false, minZoom: 3, maxZoom: 18, worldCopyJump: true }).setView([32.5, 112], 4);
  MB.basemap(map); // 天地图 when a key is configured, else OpenStreetMap; pins and the list work either way
  // wheel zoom only after the visitor clicks into the map, so the page still scrolls past it
  map.on("click focus", function () { map.scrollWheelZoom.enable(); });
  map.on("mouseout blur", function () { map.scrollWheelZoom.disable(); });

  map.on("popupopen popupclose", function (e) { map.getContainer().classList.toggle("pop-open", e.type === "popupopen"); });

  var cluster = L.markerClusterGroup({
    showCoverageOnHover: false, removeOutsideVisibleBounds: false, maxClusterRadius: 44, spiderfyOnMaxZoom: true, animate: !calm(),
    iconCreateFunction: function (c) { return L.divIcon({ html: '<div class="cluster">' + c.getChildCount() + "</div>", className: "", iconSize: [42, 42] }); }
  }).addTo(map);
  var markers = {};
  PLACES.forEach(function (p) {
    var m = L.marker([p.lat, p.lng], {
      title: p.name.zh, alt: p.name.zh + " " + p.name.en, keyboard: true,
      icon: MB.pin(p.cat, hasVideo(p))
    });
    // the card must fit inside the map (phones): otherwise auto-pan pushes the pin out of view and the card closes
    m.bindPopup(function () {
      var s = map.getSize(), o = m.getPopup().options;
      o.maxWidth = Math.max(220, Math.min(340, s.x - 56));
      o.maxHeight = Math.max(200, s.y - 96);
      return popup(p);
    }, { maxWidth: 340, autoPanPadding: [12, 12] });
    m.on("popupopen", function () { mark(p.id, false); });
    markers[p.id] = m;
  });

  function mark(id, scrollList) {
    state.sel = id;
    document.querySelectorAll(".place").forEach(function (b) {
      var on = b.dataset.id === id;
      b.setAttribute("aria-current", String(on));
      if (on && scrollList !== false) b.scrollIntoView({ block: "nearest" });
    });
    if (history.replaceState) history.replaceState(null, "", location.pathname + location.search + "#" + id);
  }
  function open(id) {
    var m = markers[id]; if (!m || !cluster.hasLayer(m)) return;
    var show = function () { cluster.zoomToShowLayer(m, function () { m.openPopup(); }); };
    if (map.getZoom() < 11) { map.once("moveend", show); map.setView(m.getLatLng(), 12, { animate: !calm() }); } else show();
    mark(id);
  }

  /* ---------- list + render ---------- */
  function render(fit) {
    var list = visible();
    cluster.clearLayers();
    cluster.addLayers(list.map(function (p) { return markers[p.id]; }));
    $("list").innerHTML =
      '<div class="map-count">' + bi({ zh: "显示 " + list.length + " / " + PLACES.length + " 个地点", en: "Showing " + list.length + " of " + PLACES.length + " places" }) + "</div>" +
      (list.length ? list.map(function (p) {
        return '<button type="button" class="place" data-id="' + p.id + '" data-cat="' + p.cat + '" aria-current="' + (state.sel === p.id) + '"><i></i><span><strong>' + bi(p.name) +
          "</strong><em>" + bi(p.city) + " · " + bi(CATS[p.cat]) + (hasVideo(p) ? ' <b class="pv">▶ ' + bi({ zh: "视频", en: "video" }) + "</b>" : "") + "</em></span></button>";
      }).join("") : '<p class="map-empty">' + bi({ zh: "没有符合条件的地点。换个关键词，或查看全部地区。", en: "Nothing matches. Try another word, or show all regions." }) + "</p>");
    if (fit !== false && list.length) {
      var b = L.latLngBounds(list.map(function (p) { return [p.lat, p.lng]; }));
      map.fitBounds(b.pad(0.15), { maxZoom: 13, animate: false });
    }
  }

  /* ---------- events ---------- */
  $("cats").addEventListener("click", function (e) {
    var v = e.target.closest("[data-video]"); if (v) { state.video = !state.video; drawCats(); map.closePopup(); render(); return; }
    var b = e.target.closest("[data-cat]"); if (!b) return;
    state.cat = b.dataset.cat; drawCats(); map.closePopup(); render();
  });
  $("region").addEventListener("change", function () { state.region = this.value; map.closePopup(); render(); });
  $("q").addEventListener("input", function () { state.q = this.value; render(); });
  $("list").addEventListener("click", function (e) { var b = e.target.closest(".place"); if (!b) return;
    var id = b.dataset.id; open(id);
    // phones: the list sits under the map, so bring the map (and its card) back into view
    var r = $("map").getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight) $("map").scrollIntoView({ block: "center", behavior: "instant" });
  });
  document.querySelectorAll("[data-go]").forEach(function (a) {
    a.addEventListener("click", function () { state.cat = a.dataset.go; state.region = ""; drawCats(); drawRegions(); render(); });
  });
  document.addEventListener("mb:lang", drawRegions);

  /* ---------- volunteer channels ---------- */
  var KIND = {
    programme: { zh: "公益项目", en: "Programme" }, platform: { zh: "志愿服务平台", en: "Volunteer platform" },
    "org-volunteer": { zh: "机构志愿者", en: "Volunteer with an organisation" }, "platform-search": { zh: "社交平台搜索", en: "Search on social media" },
    event: { zh: "年度活动", en: "Annual event" }
  };
  if ($("chan")) $("chan").innerHTML = CHANNELS.filter(function (c) { return c.kind !== "platform-search"; }).map(function (c) {
    return '<a class="reveal" href="' + esc(c.link) + '" target="_blank" rel="noopener"><small>' + bi(KIND[c.kind] || KIND.programme) + " · " + bi(c.scope) + (c.cnOnly ? " · " + bi({ zh: "需中国大陆网络", en: "opens in mainland China only" }) : "") + "</small><strong>" +
      bi(c.name) + ' ↗</strong><span class="d">' + bi(c.desc) + "</span></a>";
  }).join("");

  drawCats(); drawRegions(); render();
  MB.reveal();
  window.addEventListener("load", function () {
    map.invalidateSize();
    var id = decodeURIComponent(location.hash.slice(1));
    if (markers[id]) { $("explore").scrollIntoView(); open(id); }
  });
})();
