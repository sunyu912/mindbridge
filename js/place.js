/* MindBridge — one place from the Starlight Map: place.html?id=<place-id> */
(function () {
  "use strict";
  var MB = window.MB, bi = MB.bi, esc = MB.esc, icon = MB.icon, CATS = MB.CATS;
  var PLACES = window.MB_PLACES || [], cfg = window.MB_CONFIG || {};
  var id = new URLSearchParams(location.search).get("id");
  var p = PLACES.filter(function (x) { return x.id === id; })[0];
  var root = document.getElementById("place");

  if (!p) {
    root.innerHTML = '<section class="section"><div class="wrap" style="max-width:40em"><h1 style="font-size:2rem">' +
      bi({ zh: "没有找到这个地点", en: "We couldn't find that place" }) + '</h1><p class="lede mt-2">' +
      bi({ zh: "它可能已被更名或移出地图。", en: "It may have been renamed or removed from the map." }) +
      '</p><p class="mt-2"><a class="btn btn-terra" href="map.html">' + bi({ zh: "回到星光地图", en: "Back to the Starlight Map" }) + "</a></p></div></section>";
    return;
  }

  var c = CATS[p.cat], m = p.more || {}, kw = encodeURIComponent(p.name.zh);
  var ext = function (href, label, cls) { return '<a href="' + esc(href) + '" target="_blank" rel="noopener"' + (cls ? ' class="' + cls + '"' : "") + ">" + label + "</a>"; };
  var has = function (o) { return o && (o.zh || o.en); };
  var fact = function (label, html) { return html ? "<div><dt>" + bi(label) + "</dt><dd>" + html + "</dd></div>" : ""; };

  document.title = p.name[MB.lang()] + " · MindBridge";
  var tz = document.querySelector('meta[name="mb-title-zh"]'), te = document.querySelector('meta[name="mb-title-en"]');
  if (tz) tz.content = p.name.zh + " · 星光地图 · MindBridge";
  if (te) te.content = p.name.en + " · Starlight Map · MindBridge";
  document.addEventListener("mb:lang", function () { document.title = p.name[MB.lang()] + " · MindBridge"; });

  var mainLabel = p.cat === "shop" ? { zh: "官方页面", en: "Official page" } : p.cat === "work" ? { zh: "官方咨询入口", en: "Official contact" } : { zh: "机构官网", en: "Official site" };
  var acts = (m.onlineUrl ? ext(m.onlineUrl, icon("store") + bi({ zh: "线上购买", en: "Buy online" }), "main") : "") +
    (p.link ? ext(p.link, icon("link") + bi(mainLabel), m.onlineUrl ? "" : "main") : "") +
    MB.navLinks(p, { zh: "导航到这里", en: "Get directions" });

  var facts =
    fact({ zh: "地址", en: "Address" }, bi(p.city) + (p.addr ? " · " + esc(p.addr) : "")) +
    fact({ zh: "可以买到", en: "What you can buy" }, has(m.sells) ? bi(m.sells) : "") +
    fact({ zh: "营业时间", en: "Opening hours" }, has(m.hours) ? bi(m.hours) + "<small>" + bi({ zh: "出发前请再确认", en: "Please confirm before you go" }) + "</small>" : "") +
    fact({ zh: "不到店也能支持", en: "Support without visiting" }, has(m.online) ? bi(m.online) : "") +
    fact({ zh: "运营方", en: "Run by" }, has(m.runBy) ? bi(m.runBy) : "") +
    fact({ zh: "谁在这里工作", en: "Who works here" }, has(m.staff) ? bi(m.staff) : "") +
    fact({ zh: "开业时间", en: "Opened" }, p.opened ? esc(p.opened) : "") +
    fact({ zh: "电话", en: "Phone" }, p.phone ? ext("tel:" + p.phone.replace(/[^\d+]/g, ""), esc(p.phone)) : "");

  var srcs = [p.src].concat(m.src && m.src.url && m.src.url !== p.src.url ? [m.src] : []).filter(function (s) { return s && s.url; });
  var near = PLACES.filter(function (x) { return x.id !== p.id && x.city.zh === p.city.zh; });
  if (near.length < 3) near = near.concat(PLACES.filter(function (x) { return x.id !== p.id && x.city.zh !== p.city.zh && x.prov.zh === p.prov.zh; }));
  near = near.slice(0, 6);
  var url = (cfg.siteUrl || location.origin) + "/place.html?id=" + encodeURIComponent(p.id);

  root.innerHTML =
    '<section class="pl-hero" data-cat="' + p.cat + '"><div class="wrap">' +
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="map.html">' + bi({ zh: "星光地图", en: "Starlight Map" }) + '</a><span aria-hidden="true">/</span><a href="map.html?cat=' + p.cat + '#explore">' + bi(c) + '</a><span aria-hidden="true">/</span><span>' + bi(p.city) + "</span></nav>" +
      '<p class="pl-kind mt-2">' + icon(c.icon) + bi(c) + (p.status === "unconfirmed" ? ' <span class="wait-tag">' + bi({ zh: "待复核", en: "To re-check" }) + "</span>" : "") + "</p>" +
      "<h1>" + bi(p.name) + "</h1>" +
      '<p class="lede" style="max-width:44em">' + bi(p.desc) + "</p>" +
    "</div></section>" +
    '<section class="section-tight" style="padding-top:0" data-cat="' + p.cat + '"><div class="wrap pl-grid">' +
      '<div><div class="card"><dl class="facts">' + facts + '</dl><div class="pl-acts">' + acts + '</div><div class="pl-soc"><span>' + bi({ zh: "看看大家怎么说", en: "See what people post" }) + "</span>" + MB.social(p.name.zh) + "</div></div>" +
        MB.media(p.id) +
        (p.status === "unconfirmed" ? '<div class="note-box terra mt-2">' + icon("alert") + "<div><p>" + bi({ zh: "未找到近期公开信息，出发前请先确认。", en: "No recent public information found — confirm before you go." }) + "</p></div></div>" : "") +
        '<div class="note-box mt-2">' + icon("info") + '<div><p class="pl-src" style="margin:0"><b>' + bi({ zh: "信息来源", en: "Where this comes from" }) + "</b><br>" +
          srcs.map(function (s) { return ext(s.url, esc(s.name || s.url)); }).join("<br>") +
          "<br>" + bi({ zh: "核验于 ", en: "Last checked " }) + esc(window.MB_MAP_CHECKED || "") + " · " +
          '<a href="suggest.html?place=' + encodeURIComponent(p.id) + '">' + bi({ zh: "信息有误？告诉我们", en: "Something wrong? Tell us" }) + "</a></p></div></div>" +
      "</div>" +
      '<aside><div id="pmap" role="application" aria-label="Map / 地图"></div>' +
        '<p class="pl-note">' + bi(MB.geoLabel(p)) + bi({ zh: "，请以导航搜索结果为准。", en: "; rely on the directions search for the exact spot." }) + "</p>" +
        '<div class="card mt-2"><div class="qr-box"><div class="qr" id="qr" aria-hidden="true"></div><div><h3 style="font-size:1.05rem;margin:0 0 6px">' + bi({ zh: "分享这个地点", en: "Share this place" }) + '</h3><p style="margin:0;font-size:.9rem">' +
          bi({ zh: "扫码在手机上打开", en: "Scan to open on a phone" }) + "</p></div></div></div>" +
      "</aside>" +
    "</div></section>" +
    (near.length ? '<section class="section bg-2"><div class="wrap"><div class="section-head"><span class="eyebrow">' + bi({ zh: "附近还有", en: "Also nearby" }) + "</span><h2>" +
      bi({ zh: "附近的其他地点", en: "More places nearby" }) + '</h2></div><div class="near">' +
      near.map(function (x) { return '<a href="place.html?id=' + encodeURIComponent(x.id) + '" data-cat="' + x.cat + '"><i></i><span><strong>' + bi(x.name) + "</strong><em>" + bi(x.city) + " · " + bi(CATS[x.cat]) + "</em></span></a>"; }).join("") +
      '</div><p class="mt-3"><a class="btn btn-ghost" href="map.html#' + encodeURIComponent(p.id) + '">' + bi({ zh: "在地图上查看", en: "See it on the map" }) + "</a></p></div></section>" : "");

  if (window.qrcode) { var q = qrcode(0, "M"); q.addData(url); q.make(); document.getElementById("qr").innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); }

  if (window.L && isFinite(p.lat) && isFinite(p.lng)) {
    var zoom = p.geo === "city" ? 12 : p.geo === "district" ? 13 : 15;
    var map = L.map("pmap", { scrollWheelZoom: false, zoomControl: true }).setView([p.lat, p.lng], zoom);
    MB.basemap(map);
    L.marker([p.lat, p.lng], { icon: MB.pin(p.cat), title: p.name.zh, keyboard: false }).addTo(map);
    if (p.geo === "city") L.circle([p.lat, p.lng], { radius: 2500, color: "#2f6fd6", weight: 1, fillOpacity: .06 }).addTo(map);
    window.addEventListener("load", function () { map.invalidateSize(); });
  }
  MB.reveal();
})();
