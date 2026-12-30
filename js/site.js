/* MindBridge — shared site behaviour
   - bilingual switching (zh / en) via html[data-lang]
   - header, footer, accessibility panel injected on every page
   - reveal-on-scroll, article card helpers                         */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.remove("no-js");

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- i18n helpers ---------- */
  function lang() { return doc.dataset.lang === "en" ? "en" : "zh"; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  // Render a {zh, en} pair as two spans; CSS hides the inactive one.
  function bi(o, tag) {
    tag = tag || "span";
    if (o == null) return "";
    if (typeof o === "string") return esc(o);
    return "<" + tag + ' lang="zh-CN">' + esc(o.zh) + "</" + tag + "><" + tag + ' lang="en">' + esc(o.en) + "</" + tag + ">";
  }
  function t(o) { return o == null ? "" : typeof o === "string" ? o : o[lang()] || o.zh; }

  function setLang(l) {
    doc.dataset.lang = l;
    doc.lang = l === "en" ? "en" : "zh-CN";
    store.set("mb-lang", l);
    document.querySelectorAll("[data-lang-btn]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.langBtn === l)); });
    document.querySelectorAll("[data-alt-zh]").forEach(function (el) { el.alt = el.getAttribute("data-alt-" + l) || el.alt; });
    document.querySelectorAll("[data-ph-zh]").forEach(function (el) { el.placeholder = el.getAttribute("data-ph-" + l) || ""; });
    var tt = document.querySelector("meta[name='mb-title-" + l + "']");
    if (tt) document.title = tt.content;
    document.dispatchEvent(new CustomEvent("mb:lang", { detail: l }));
  }

  /* ---------- icons ---------- */
  var P = {
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
    hands: '<path d="M7 11V6a2 2 0 1 1 4 0v4"/><path d="M11 10V4a2 2 0 1 1 4 0v6"/><path d="M15 10V6a2 2 0 1 1 4 0v8a7 7 0 0 1-7 7h-1a7 7 0 0 1-6-3.4L3 14a2 2 0 0 1 3.4-2L8 14"/>',
    heart: '<path d="M12 20s-7-4.4-9.2-8.7C1.3 8.2 3 4.5 6.5 4.5c2 0 3.4 1.1 4.2 2.4h2.6c.8-1.3 2.2-2.4 4.2-2.4 3.5 0 5.2 3.7 3.7 6.8C19 15.6 12 20 12 20z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
    alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4.5M12 17.5v.01"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    a11y: '<circle cx="12" cy="4.5" r="1.8"/><path d="M4 8.5c2.6.8 5.3 1.2 8 1.2s5.4-.4 8-1.2M12 9.7V14m0 0-3 7m3-7 3 7"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M15.5 14.2c2.9.3 5.5 2.6 5.5 5.8"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    school: '<path d="M2 9 12 4l10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
    store: '<path d="M4 9h16l-1.5-5h-13z"/><path d="M5 9v11h14V9M9 20v-6h6v6"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    speaker: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    print: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>',
    text: '<path d="M4 7V5h10v2M9 5v14M7 19h4"/><path d="M14 12v-1.5h7V12M17.5 10.5V19M16 19h3"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19c3-4 6-6 10-8"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    ear: '<path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0"/><path d="M10 9a2 2 0 0 1 4 0"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>'
  };
  function icon(name, cls) {
    return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || "") + "</svg>";
  }

  var LOGO = '<img class="brand-mark" src="assets/logo-mark.png" alt="" width="48" height="48">';
  var TAGLINE = '<small class="tagline"><span style="color:#2f6fd6">Every</span> <span style="color:#3f9a4a">Mind</span> <span style="color:#f08a1c">Shines</span></small>';

  var NAV = [
    { href: "knowledge.html", zh: "自闭症知识", en: "Understanding Autism" },
    { href: "map.html", zh: "星光地图", en: "Map" },
    { href: "list.html", zh: "同行清单", en: "The List" },
    { zh: "教育与就业", en: "Learn & Work", sub: [
      { href: "education.html", zh: "教育支持", en: "Education" },
      { href: "employment.html", zh: "就业与生活", en: "Work & Life" }] },
    { zh: "一起参与", en: "Take Part", sub: [
      { href: "volunteer.html", zh: "志愿者中心", en: "Volunteer" },
      { href: "shop.html", zh: "社群商店", en: "Shop" }] },
    { zh: "关于", en: "About", sub: [
      { href: "about.html", zh: "关于项目", en: "About the project" },
      { href: "partners.html", zh: "社群伙伴", en: "Partners" }] }
  ];

  function currentPage() {
    var p = location.pathname.split("/").pop() || "index.html";
    if (p === "article.html") {
      var id = new URLSearchParams(location.search).get("id") || "";
      if (id[0] === "k" || id[0] === "n") return "knowledge.html";
      if (id[0] === "p") return "education.html";
    }
    if (p === "place.html" || p === "suggest.html" || p === "print-map.html") return "map.html";
    if (p === "impact.html") return "about.html";
    return p;
  }

  function header() {
    var cur = currentPage();
    var link = function (n) { return '<a href="' + n.href + '"' + (n.href === cur ? ' aria-current="page"' : "") + ">" + bi(n) + "</a>"; };
    var links = NAV.map(function (n) {
      if (!n.sub) return link(n);
      var on = n.sub.some(function (c) { return c.href === cur; });
      return '<div class="nav-g' + (on ? " on" : "") + '"><button type="button" aria-haspopup="true" aria-expanded="false">' + bi(n) + '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="nav-sub">' + n.sub.map(link).join("") + "</div></div>";
    }).join("");
    return (
      '<a class="skip" href="#main">' + bi({ zh: "跳到主要内容", en: "Skip to content" }) + "</a>" +
      '<div class="wrap header-in">' +
      '<a class="brand" href="index.html" aria-label="MindBridge">' + LOGO +
      '<span class="brand-name">MindBridge' + TAGLINE + "</span></a>" +
      '<nav class="nav" id="nav" aria-label="Main">' + links + "</nav>" +
      '<div class="header-tools">' +
      '<div class="lang-switch" role="group" aria-label="Language / 语言">' +
      '<button type="button" data-lang-btn="zh" aria-pressed="false">中</button>' +
      '<button type="button" data-lang-btn="en" aria-pressed="false">EN</button></div>' +
      '<button class="icon-btn" type="button" id="a11yBtn" aria-expanded="false" aria-controls="a11yPanel">' + icon("a11y") +
      '<span class="sr-only">' + bi({ zh: "阅读与无障碍设置", en: "Reading & accessibility settings" }) + "</span></button>" +
      '<button class="icon-btn menu-btn" type="button" id="menuBtn" aria-expanded="false" aria-controls="nav">' + icon("menu") +
      '<span class="sr-only">' + bi({ zh: "菜单", en: "Menu" }) + "</span></button>" +
      "</div></div>" +
      '<div class="a11y-panel" id="a11yPanel" role="dialog" aria-label="Accessibility">' +
      "<h3>" + bi({ zh: "按你的方式阅读", en: "Read your way" }) + "</h3>" +
      '<div class="a11y-row"><span>' + bi({ zh: "文字大小", en: "Text size" }) + '</span><div class="seg" role="group">' +
      '<button type="button" data-size="m">A</button><button type="button" data-size="l">A+</button><button type="button" data-size="xl">A++</button></div></div>' +
      '<div class="a11y-row"><span>' + bi({ zh: "平静模式", en: "Calm mode" }) + '<br><small class="muted">' +
      bi({ zh: "减少颜色与动画", en: "Softer colour, no motion" }) + '</small></span><button class="toggle" type="button" role="switch" id="calmToggle" aria-checked="false"><span class="sr-only">Calm</span></button></div>' +
      '<div class="a11y-row"><span>' + bi({ zh: "深色界面", en: "Dark theme" }) + '</span><div class="seg" role="group">' +
      '<button type="button" data-theme-btn="auto">' + bi({ zh: "自动", en: "Auto" }) + '</button><button type="button" data-theme-btn="light">' +
      bi({ zh: "浅", en: "Light" }) + '</button><button type="button" data-theme-btn="dark">' + bi({ zh: "深", en: "Dark" }) + "</button></div></div>" +
      "</div>"
    );
  }

  function footer() {
    var col = function (title, items) {
      return "<div><h4>" + bi(title) + "</h4><ul>" + items.map(function (i) { return '<li><a href="' + i[0] + '">' + bi(i[1]) + "</a></li>"; }).join("") + "</ul></div>";
    };
    return (
      '<div class="wrap"><div class="footer-grid">' +
      '<div><a class="brand" href="index.html">' + LOGO + '<span class="brand-name">MindBridge' + TAGLINE + "</span></a>" +
      '<p style="margin-top:18px;max-width:30em">' +
      bi({ zh: "一个由美国高中生发起的自闭症社群项目：可信科普、具体的志愿任务、资源导航，以及来源透明的创作者作品。", en: "An autism community project started by a U.S. high-school student: trustworthy information, concrete volunteer tasks, resource navigation and transparently sourced creator work." }) +
      "</p></div>" +
      col({ zh: "了解", en: "Learn" }, [["knowledge.html", { zh: "自闭症知识", en: "Understanding autism" }], ["education.html", { zh: "家长支持与教育", en: "Parents & education" }], ["employment.html", { zh: "就业与生活技能", en: "Work & life skills" }]]) +
      col({ zh: "参与", en: "Take part" }, [["map.html", { zh: "星光地图", en: "Starlight Map" }], ["suggest.html", { zh: "推荐一个地点", en: "Suggest a place" }], ["print-map.html", { zh: "打印手绘地图", en: "Printable map" }], ["volunteer.html", { zh: "成为志愿者", en: "Volunteer" }], ["shop.html", { zh: "社群商店", en: "Community shop" }], ["partners.html", { zh: "合作伙伴", en: "Partners" }]]) +
      col({ zh: "项目", en: "Project" }, [["about.html", { zh: "关于项目", en: "About" }], ["impact.html", { zh: "影响与进展", en: "Impact & progress" }], ["about.html#faq", { zh: "常见问题", en: "FAQ" }], ["about.html#safety", { zh: "隐私与安全", en: "Privacy & safety" }], ["about.html#sources", { zh: "资料来源与更新", en: "Sources & updates" }]]) +
      "</div>" +
      '<div class="crisis">' + icon("phone") + "<div>" +
      bi({ zh: "本站不提供危机干预。如果你或他人面临立即危险，请拨打 911。在美国，如出现自杀或严重情绪危机，可拨打或短信联系 988 Suicide and Crisis Lifeline。其他国家或地区请联系当地紧急服务或危机热线。", en: "This site does not provide crisis support. If you or someone else is in immediate danger, call 911. In the U.S., call or text 988 (Suicide and Crisis Lifeline) for suicidal thoughts or a severe emotional crisis. Elsewhere, contact local emergency services or a crisis line." }, "p") +
      "</div></div>" +
      '<div class="footer-legal"><span>© 2026 MindBridge · ' +
      bi({ zh: "本站内容仅用于一般科普和资源导航，不构成医疗诊断、治疗或专业意见。", en: "General education and resource navigation only — not medical diagnosis, treatment or professional advice." }) +
      "</span><span>" + bi({ zh: "引用公共资料不代表来源机构认可本项目。", en: "Citing public sources does not imply their endorsement." }) + "</span></div></div>"
    );
  }

  /* ---------- article helpers ---------- */
  function articles(series) {
    var all = window.MB_ARTICLES || [];
    return series ? all.filter(function (a) { return a.series === series; }) : all;
  }
  function find(id) { return articles().filter(function (a) { return a.id === id; })[0]; }
  function readMinutes(a) {
    var zh = JSON.stringify(a.body.zh).length, en = JSON.stringify(a.body.en).split(/\s+/).length;
    return { zh: Math.max(2, Math.round(zh / 330)), en: Math.max(2, Math.round(en / 220)) };
  }
  function minsLabel(a) { var m = readMinutes(a); return { zh: "约 " + m.zh + " 分钟阅读", en: m.en + " min read" }; }

  function card(a) {
    var thumb = a.img
      ? '<img src="' + a.img + '" alt="" loading="lazy">'
      : "";
    return (
      '<a class="a-card reveal" href="article.html?id=' + a.id + '">' +
      '<div class="thumb' + (a.img ? "" : " typo") + '">' + thumb + (a.img ? "" : "<span>" + a.num + "</span>") +
      (a.img ? '<span class="num">' + a.num + "</span>" : "") + "</div>" +
      '<div class="a-body"><span class="chip ' + (a.series === "parents" ? "terra" : a.series === "news" ? "sage" : "") + '">' + bi(a.tag) + "</span>" +
      "<h3>" + bi(a.title) + "</h3><p>" + bi(a.summary) + "</p>" +
      '<div class="meta">' + icon("clock") + bi(minsLabel(a)) + "</div></div></a>"
    );
  }
  function row(a) {
    return '<a class="index-row" href="article.html?id=' + a.id + '"><span class="n">' + a.num + "</span><div><h3>" + bi(a.title) + "</h3><p>" + bi(a.tag) + " · " + bi(minsLabel(a)) + '</p></div><span class="go">' + icon("arrow") + "</span></a>";
  }
  function feature(a) {
    return '<a class="feature reveal" href="article.html?id=' + a.id + '"><div class="thumb"><img src="' + a.img + '" alt="" loading="lazy"></div><div class="a-body">' +
      '<span class="chip ' + (a.series === "parents" ? "terra" : "") + '">' + bi(a.tag) + "</span><h3>" + bi(a.title) + "</h3><p>" + bi(a.dek || a.summary) + '</p><span class="link-arrow">' +
      bi({ zh: "阅读全文", en: "Read the article" }) + "</span></div></a>";
  }

  /* ---------- social platforms ---------- */
  var PLATFORMS = [
    { k: "xhs", zh: "小红书", en: "Xiaohongshu", url: function (q) { return "https://www.xiaohongshu.com/search_result?keyword=" + encodeURIComponent(q); } },
    { k: "dy", zh: "抖音", en: "Douyin", url: function (q) { return "https://www.douyin.com/search/" + encodeURIComponent(q); } },
    { k: "ks", zh: "快手", en: "Kuaishou", url: function (q) { return "https://www.kuaishou.com/search/video?searchKey=" + encodeURIComponent(q); } }
  ];
  var TAGS = ["自闭症志愿者", "星星的孩子", "关爱自闭症儿童", "公益咖啡店", "心智障碍就业", "义工联盟"];
  // three brand-coloured pills that search one keyword on each platform
  function social(q) {
    return '<span class="soc">' + PLATFORMS.map(function (p) {
      return '<a data-p="' + p.k + '" href="' + esc(p.url(q)) + '" target="_blank" rel="noopener">' + bi(p) + "</a>";
    }).join("") + "</span>";
  }

  /* ---------- places' own video accounts + public video reports (data/media.js) ---------- */
  var MEDIA_P = {
    channels: { zh: "视频号", en: "WeChat Channels", c: "#fa9d3b", app: { zh: "微信", en: "WeChat" } }, gzh: { zh: "公众号", en: "WeChat account", c: "#07c160", app: { zh: "微信", en: "WeChat" } },
    douyin: { zh: "抖音", en: "Douyin", c: "#161823" }, xhs: { zh: "小红书", en: "Xiaohongshu", c: "#ff2442" }, bilibili: { zh: "哔哩哔哩", en: "Bilibili", c: "#00a1d6" }, kuaishou: { zh: "快手", en: "Kuaishou", c: "#ff4906" },
    youtube: { zh: "YouTube", en: "YouTube", c: "#e62117" }, instagram: { zh: "Instagram", en: "Instagram", c: "#c13584" }, facebook: { zh: "Facebook", en: "Facebook", c: "#1877f2" }
  };
  var PLAY = '<svg class="play" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M10 7.6v8.8l6.6-4.4z" fill="#fff"/></svg>';
  function mediaOf(id) { var m = (window.MB_MEDIA || {})[id]; return m && ((m.accounts || []).length || (m.videos || []).length) ? m : null; }
  function acct(a) {
    var P = MEDIA_P[a.p] || { zh: a.p, en: a.p, c: "#555" }, inner = '<i style="background:' + P.c + '">' + bi(P) + "</i><b>" + esc(a.name) + "</b>";
    if (a.url) return '<a class="acct" href="' + esc(a.url) + '" target="_blank" rel="noopener">' + inner + "</a>";
    // 视频号 / 公众号 have no web address: copy the name, then search inside the app
    return '<button type="button" class="acct" data-copy="' + esc(a.name) + '" data-app-zh="' + esc((P.app || P).zh) + '" data-app-en="' + esc((P.app || P).en) + '">' + inner + '<em>' + bi({ zh: "复制", en: "Copy" }) + "</em></button>";
  }
  /* One video card. Plays in a lightbox when the outlet allows it (mp4 / YouTube / Bilibili); otherwise opens the original page. */
  function vcard(v, p, onWall) {
    var m = mediaOf(p.id) || {}, kind = v.mp4 ? "mp4" : v.yt ? "yt" : v.bv ? "bv" : v.dy ? (v.wide ? "dyw" : "dy") : "", src = v.mp4 || v.yt || v.bv || v.dy || "";
    var pic = v.poster || (v.yt ? "https://i.ytimg.com/vi/" + v.yt + "/hqdefault.jpg" : "");
    var inner = pic ? '<img loading="lazy" alt="" src="' + esc(pic) + '" onerror="this.remove()">' : v.mp4 ? '<video muted playsinline preload="metadata" tabindex="-1" src="' + esc(v.mp4) + '#t=5"></video>' : "";
    return '<a class="vc" href="' + esc(v.url) + '" target="_blank" rel="noopener"' + (kind ? ' data-play="' + kind + '" data-src="' + esc(src) + '"' : "") + ' data-title="' + esc(v.title) + '" data-outlet="' + esc(v.outlet) + '" data-place="' + (onWall ? esc(p.id) : "") + '">' +
      '<span class="vc-cover" style="background-image:url(assets/cover-' + (m.cover || "cafe") + '.jpg)">' + inner + PLAY + (kind ? "" : '<em>' + esc(v.outlet) + " ↗</em>") + "</span>" +
      '<span class="vc-b"><b>' + (onWall ? bi(p.name) : esc(v.title)) + "</b><small>" + (onWall ? bi(p.city) + " · " : "") + esc(v.outlet) + (v.date ? " · " + esc(v.date) : "") + "</small></span></a>";
  }
  function media(id) {
    var m = mediaOf(id); if (!m) return "";
    var p = (window.MB_PLACES || []).filter(function (x) { return x.id === id; })[0];
    return '<div class="media" id="watch"><h2>' + PLAY + bi({ zh: "看视频", en: "Watch" }) + "</h2>" +
      ((m.videos || []).length && p ? '<div class="vids">' + m.videos.map(function (v) { return vcard(v, p, false); }).join("") + "</div>" : "") +
      ((m.accounts || []).length ? '<div class="accts">' + m.accounts.map(acct).join("") + "</div>" : "") + "</div>";
  }
  function videoWall(places) {
    var seen = {}, play = [], out = [], acc = [];
    places.forEach(function (p) {
      var m = mediaOf(p.id); if (!m) return;
      (m.videos || []).forEach(function (v) { if (seen[v.url]) return; seen[v.url] = 1; (v.mp4 || v.yt || v.bv || v.dy ? play : out).push(vcard(v, p, true)); });
      if (!(m.videos || []).length) acc.push('<a class="vc" href="place.html?id=' + encodeURIComponent(p.id) + '#watch"><span class="vc-cover" style="background-image:url(assets/cover-' + (m.cover || "cafe") + '.jpg)"><em>' +
        m.accounts.map(function (a) { return bi(MEDIA_P[a.p] || {}); }).join(" · ") + '</em></span><span class="vc-b"><b>' + bi(p.name) + "</b><small>" + bi(p.city) + "</small></span></a>");
    });
    return play.concat(out, acc).join("");
  }
  // compact cards for a map popup
  function mediaCards(id) {
    var m = mediaOf(id), p = (window.MB_PLACES || []).filter(function (x) { return x.id === id; })[0];
    return m && p && (m.videos || []).length ? '<div class="vids pop-vids n' + Math.min(m.videos.length, 2) + '">' + m.videos.slice(0, 2).map(function (v) { return vcard(v, p, false); }).join("") + "</div>" : "";
  }
  /* lightbox player */
  var box;
  function closeBox() { if (!box) return; box.querySelector(".lb-media").innerHTML = ""; box.close ? box.close() : box.removeAttribute("open"); }
  function openBox(a) {
    if (!box) {
      box = document.createElement("dialog"); box.className = "lb";
      box.innerHTML = '<button type="button" class="lb-x" aria-label="Close">×</button><div class="lb-media"></div><div class="lb-foot"><b></b><span class="lb-links"></span></div>';
      document.body.appendChild(box);
      box.addEventListener("click", function (e) { if (e.target === box || e.target.closest(".lb-x")) closeBox(); });
      box.addEventListener("close", function () { if (!box.open) box.querySelector(".lb-media").innerHTML = ""; });   // Esc key; skip if already reopened
    }
    var k = a.dataset.play, src = a.dataset.src, mEl = box.querySelector(".lb-media"), orig = '<a href="' + esc(a.href) + '" target="_blank" rel="noopener">' + esc(a.dataset.outlet) + " ↗</a>";
    if (k === "mp4") {
      mEl.innerHTML = '<video controls autoplay playsinline src="' + esc(src) + '"></video>';
      mEl.firstChild.addEventListener("error", function () { mEl.innerHTML = '<p class="lb-err">' + bi({ zh: "这里播放不了，请打开原视频：", en: "Can't play here — open the original: " }) + orig + "</p>"; });
    } else mEl.innerHTML = '<iframe allow="autoplay; fullscreen; encrypted-media" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="' + (k === "yt" ? "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(src) + "?autoplay=1&rel=0" : k.indexOf("dy") === 0 ? "https://open.douyin.com/player/video?vid=" + encodeURIComponent(src) + "&autoplay=1" : "https://player.bilibili.com/player.html?bvid=" + encodeURIComponent(src) + "&autoplay=1") + '"></iframe>';
    box.classList.toggle("tall", k === "dy");
    box.querySelector(".lb-foot b").textContent = a.dataset.title;
    box.querySelector(".lb-links").innerHTML = (a.dataset.place ? '<a class="go" href="place.html?id=' + encodeURIComponent(a.dataset.place) + '">' + bi({ zh: "去这家店 →", en: "Visit this shop →" }) + "</a>" : "") + orig;
    box.showModal ? box.showModal() : box.setAttribute("open", "");
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-play]"); if (!a || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); openBox(a);
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-copy]"); if (!b) return;
    var done = function () {
      var em = b.querySelector("em"), old = em.innerHTML;
      em.innerHTML = bi({ zh: "已复制，去" + b.dataset.appZh + "搜索", en: "Copied — search in " + b.dataset.appEn }); b.classList.add("ok");
      setTimeout(function () { em.innerHTML = old; b.classList.remove("ok"); }, 3200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(b.dataset.copy).then(done, done); else done();
  });

  /* ---------- star map ---------- */
  function constellation(places) {
    var W = 640, H = 470, x = function (lng) { return (lng - 84) / (131 - 84) * W; }, y = function (lat) { return (49 - lat) / (49 - 19) * H; };
    var col = { shop: "#ffb35c", work: "#7fb2ff", edu: "#8fdc9a" }, seen = {}, dots = "", glow = "";
    places.forEach(function (p, i) {
      if (!isFinite(p.lat)) return;
      var key = p.city.zh, n = seen[key] = (seen[key] || 0) + 1, a = n * 2.4, r = n === 1 ? 0 : 6 + n * 2;  // fan out places sharing a city
      var cx = (x(p.lng) + Math.cos(a) * r).toFixed(1), cy = (y(p.lat) + Math.sin(a) * r).toFixed(1);
      glow += '<circle cx="' + cx + '" cy="' + cy + '" r="12" fill="' + col[p.cat] + '" opacity=".14"/>';
      dots += '<circle class="tw" style="animation-delay:' + (i % 7) * .4 + 's" cx="' + cx + '" cy="' + cy + '" r="3.6" fill="' + col[p.cat] + '"/>';
    });
    var sky = ""; for (var i = 0; i < 70; i++) sky += '<circle cx="' + ((i * 97) % W) + '" cy="' + ((i * 61 + (i % 5) * 37) % H) + '" r=".8" fill="#fff" opacity="' + (.12 + (i % 4) * .07) + '"/>';
    return '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + places.length + ' places"><rect width="' + W + '" height="' + H + '" rx="24" fill="#14254a"/>' + sky + glow + dots + "</svg>";
  }

  /* A crayon-style map of China with every place on it, in the logo's colours (needs data/china-outline.js). */
  function chinaMap(places) {
    var C = window.MB_CHINA; if (!C) return constellation(places);
    var X = function (lng) { return (lng - C.lon0) * C.k * C.s; }, Y = function (lat) { return (C.lat1 - lat) * C.s; };
    var RAINBOW = ["#1f5fbf", "#2a9fc9", "#3fa652", "#f2c12e", "#f08a1c", "#e2512b"];   // west → east, as in the logo's arc
    var per = {}, seen = {}, dots = "", shapes = "", labels = "";
    places.forEach(function (p) { per[p.prov.zh] = (per[p.prov.zh] || 0) + 1; });
    C.regions.forEach(function (r, i) {
      var t = Math.max(0, Math.min(.999, (r.x - 150) / 720 + ((i % 3) - 1) * .07)), n = per[r.zh] || 0;
      shapes += '<path d="' + r.d + '" fill="' + RAINBOW[Math.floor(t * RAINBOW.length)] + '" fill-opacity="' + (n >= 4 ? 1 : n ? .8 : .5) + '"/>';
    });
    places.forEach(function (p) {
      if (!isFinite(p.lat)) return;
      var key = p.city.zh, n = seen[key] = (seen[key] || 0) + 1, a = n * 2.4, r = n === 1 ? 0 : 5 + n * 1.7;   // fan out places sharing a city
      dots += '<circle cx="' + (X(p.lng) + Math.cos(a) * r).toFixed(1) + '" cy="' + (Y(p.lat) + Math.sin(a) * r).toFixed(1) + '" r="5.6" fill="#fffdf9" stroke="#16306a" stroke-width="2.4"/>';
    });
    var off = { "北京": [-62, -24], "上海": [34, -6], "福建": [50, 14], "广东": [-46, 64], "香港": [56, 46], "江苏": [48, -20], "浙江": [54, 8], "四川": [-60, 0], "湖南": [-56, 12], "山东": [44, -26], "湖北": [-56, -8] };
    C.regions.forEach(function (r) {
      var n = per[r.zh] || 0; if (n < 3) return;
      var o = off[r.zh] || [0, -26];
      labels += '<text x="' + (r.x + o[0]).toFixed(0) + '" y="' + (r.y + o[1]).toFixed(0) + '" text-anchor="middle">' + (lang() === "en" ? r.en : r.zh) + " " + n + "</text>";
    });
    return '<svg viewBox="0 0 1000 ' + C.h + '" role="img" aria-label="' + places.length + ' places"><defs><filter id="cray" x="-3%" y="-3%" width="106%" height="106%">' +
      '<feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="4" result="n1"/><feDisplacementMap in="SourceGraphic" in2="n1" scale="12" result="rough"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency=".55 .07" numOctaves="2" seed="9" result="n2"/><feColorMatrix in="n2" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.6 0 0 0 -.35" result="grain"/>' +
      '<feComposite in="rough" in2="grain" operator="in"/></filter></defs>' +
      '<g filter="url(#cray)" stroke="#fbf6ea" stroke-width="3.5" stroke-linejoin="round" transform="rotate(-8 500 360)"><g transform="rotate(8 500 360)">' + shapes + "</g></g>" + dots + '<g class="cn-lab">' + labels + "</g></svg>";
  }

  /* ---------- reveal ---------- */
  function reveal() {
    var els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- init ---------- */
  function init() {
    var h = document.getElementById("site-header");
    if (h) { h.className = "site-header"; h.innerHTML = header(); }
    var f = document.getElementById("site-footer");
    if (f) { f.className = "site-footer"; f.innerHTML = footer(); }

    // fill [data-icon] placeholders
    document.querySelectorAll("[data-icon]").forEach(function (el) { el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon)); });

    document.querySelectorAll("[data-lang-btn]").forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.langBtn); }); });
    setLang(lang());

    var a11yBtn = document.getElementById("a11yBtn"), panel = document.getElementById("a11yPanel");
    if (a11yBtn) {
      a11yBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = panel.classList.toggle("open");
        a11yBtn.setAttribute("aria-expanded", String(open));
      });
      document.addEventListener("click", function (e) { if (!panel.contains(e.target)) { panel.classList.remove("open"); a11yBtn.setAttribute("aria-expanded", "false"); } });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") { panel.classList.remove("open"); a11yBtn.setAttribute("aria-expanded", "false"); } });
    }
    function syncSize() { document.querySelectorAll("[data-size]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.size === (doc.dataset.size || "m"))); }); }
    document.querySelectorAll("[data-size]").forEach(function (b) {
      b.addEventListener("click", function () { doc.dataset.size = b.dataset.size; store.set("mb-size", b.dataset.size); syncSize(); });
    });
    syncSize();
    var calm = document.getElementById("calmToggle");
    if (calm) {
      calm.setAttribute("aria-checked", String(doc.dataset.calm === "on"));
      calm.addEventListener("click", function () {
        var on = doc.dataset.calm !== "on";
        doc.dataset.calm = on ? "on" : "off"; store.set("mb-calm", doc.dataset.calm);
        calm.setAttribute("aria-checked", String(on));
        if (on) document.querySelectorAll(".reveal").forEach(function (e) { e.classList.add("in"); });
      });
    }
    function syncTheme() { var th = doc.dataset.theme || "auto"; document.querySelectorAll("[data-theme-btn]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.themeBtn === th)); }); }
    document.querySelectorAll("[data-theme-btn]").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.dataset.themeBtn;
        if (v === "auto") delete doc.dataset.theme; else doc.dataset.theme = v;
        store.set("mb-theme", v); syncTheme();
      });
    });
    syncTheme();

    var menuBtn = document.getElementById("menuBtn"), nav = document.getElementById("nav");
    nav.addEventListener("click", function (e) {
      var b = e.target.closest(".nav-g > button"); if (!b) return;
      var g = b.parentNode, open = !g.classList.contains("open");
      nav.querySelectorAll(".nav-g.open").forEach(function (x) { x.classList.remove("open"); x.firstChild.setAttribute("aria-expanded", "false"); });
      g.classList.toggle("open", open); b.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", function (e) { if (!e.target.closest(".nav-g")) nav.querySelectorAll(".nav-g.open").forEach(function (x) { x.classList.remove("open"); x.firstChild.setAttribute("aria-expanded", "false"); }); });
    if (menuBtn) menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.innerHTML = icon(open ? "close" : "menu") + '<span class="sr-only">Menu</span>';
    });

    var hdr = document.getElementById("site-header");
    var onScroll = function () { if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

    // auto-render article lists: <div data-articles="parents" data-view="card|row" data-limit="3" data-skip="1">
    document.querySelectorAll("[data-articles]").forEach(function (el) {
      var list = articles(el.dataset.articles);
      if (el.dataset.ids) { var ids = el.dataset.ids.split(","); list = ids.map(find).filter(Boolean); }
      if (el.dataset.skip) list = list.slice(+el.dataset.skip);
      if (el.dataset.limit) list = list.slice(0, +el.dataset.limit);
      var fn = el.dataset.view === "row" ? row : el.dataset.view === "feature" ? feature : card;
      el.innerHTML = list.map(fn).join("");
    });

    // map teasers: <div data-map-strip="shop|work|edu"> and <div data-map-teaser>
    var places = window.MB_PLACES || [];
    var nCat = function (c) { return places.filter(function (p) { return p.cat === c; }).length; };
    var STRIP = {
      shop: { zh: "想去线下支持？星光地图收录了全国支持自闭症青年就业的公益门店。", en: "Want to support in person? The Starlight Map lists shops across China that employ autistic young adults.", cta: { zh: "在地图上找门店", en: "Find shops on the map" } },
      work: { zh: "星光地图收录了雇用自闭症员工的企业，以及提供职业训练和支持性就业的机构。", en: "The Starlight Map lists employers that hire autistic staff, plus vocational training and supported-employment organisations.", cta: { zh: "在地图上找就业机会", en: "Find employment on the map" } },
      edu: { zh: "星光地图收录了各地公办与非营利的教育、早期干预和家长互助机构。", en: "The Starlight Map lists public and non-profit schools, early-intervention centres and parent organisations.", cta: { zh: "在地图上找教育支持", en: "Find education support on the map" } }
    };
    document.querySelectorAll("[data-map-strip]").forEach(function (el) {
      var k = el.dataset.mapStrip, s = STRIP[k]; if (!s) return;
      el.className = "note-box reveal";
      el.innerHTML = icon("map") + '<div style="display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;justify-content:space-between;flex:1"><p style="margin:0;flex:1 1 320px">' + bi(s) +
        '</p><a class="btn btn-terra" href="map.html?cat=' + k + '#explore">' + bi(s.cta) + "</a></div>";
    });
    document.querySelectorAll("[data-map-teaser]").forEach(function (el) {
      var rows = [["shop", "store", { zh: "公益门店", en: "Shops" }, "#d9731a"], ["work", "briefcase", { zh: "包容就业", en: "Employment" }, "#2f6fd6"], ["edu", "school", { zh: "教育支持", en: "Education" }, "#3f8f4a"]];
      el.innerHTML = rows.map(function (r) {
        return '<a href="map.html?cat=' + r[0] + '#explore" style="--cc:' + r[3] + '"><b>' + (places.length ? nCat(r[0]) : "") + "</b><span>" + bi(r[2]) + "</span></a>";
      }).join("");
    });

    // drawn China map with every place: <div data-china-map></div>; big counts: <div data-map-nums></div>
    function drawChina() { document.querySelectorAll("[data-china-map]").forEach(function (el) { el.innerHTML = chinaMap(places); }); }
    drawChina(); document.addEventListener("mb:lang", drawChina);
    document.querySelectorAll("[data-map-nums]").forEach(function (el) {
      el.innerHTML = [["shop", { zh: "公益门店", en: "shops" }], ["work", { zh: "包容就业", en: "employers" }], ["edu", { zh: "教育支持", en: "education" }]].map(function (r) {
        return '<div data-cat="' + r[0] + '"><b>' + nCat(r[0]) + "</b><span>" + bi(r[1]) + "</span></div>";
      }).join("");
    });
    // star map: every place as a dot, <div data-constellation></div>
    document.querySelectorAll("[data-constellation]").forEach(function (el) { el.innerHTML = constellation(places); });
    // shops with videos: <div data-video-wall></div>
    document.querySelectorAll("[data-video-wall]").forEach(function (el) {
      var h = videoWall(window.MB_PLACES || []); if (h) el.innerHTML = h; else { var sec = el.closest("section"); if (sec) sec.hidden = true; }
    });
    // social platforms: <div data-social-tiles></div>
    document.querySelectorAll("[data-social-tiles]").forEach(function (el) {
      el.className = "soc-tiles";
      el.innerHTML = PLATFORMS.map(function (p) {
        return '<div class="soc-tile reveal" data-p="' + p.k + '"><div class="soc-top"><span class="soc-logo">' + p.zh.charAt(0) + "</span><b>" + bi(p) + '</b></div><div class="soc-tags">' +
          TAGS.map(function (t) { return '<a href="' + esc(p.url(t)) + '" target="_blank" rel="noopener">#' + t + "</a>"; }).join("") + "</div></div>";
      }).join("");
    });

    reveal();
    if (doc.dataset.calm === "on") document.querySelectorAll(".reveal").forEach(function (e) { e.classList.add("in"); });
  }

  window.MB = { media: media, mediaCards: mediaCards, mediaOf: mediaOf, social: social, bi: bi, t: t, esc: esc, lang: lang, setLang: setLang, icon: icon, articles: articles, find: find, card: card, row: row, feature: feature, minsLabel: minsLabel, reveal: reveal, store: store };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

/* Folded sections: <section data-fold> shows only its heading until opened (long policy text on About). */
(function () {
  function fold() {
    document.querySelectorAll("section[data-fold]").forEach(function (sec) {
      var wrap = sec.querySelector(".wrap"), h2 = wrap && wrap.querySelector("h2");
      if (!h2 || wrap.querySelector(":scope > details.fold")) return;
      var d = document.createElement("details"), sum = document.createElement("summary");
      d.className = "fold"; sum.appendChild(h2);
      var head = wrap.querySelector(".section-head");
      Array.prototype.slice.call(wrap.childNodes).forEach(function (n) { if (n !== head) d.appendChild(n); });
      if (head) head.remove();
      d.insertBefore(sum, d.firstChild); wrap.appendChild(d);
      if (sec.id && (location.hash === "#" + sec.id || sec.querySelector(location.hash || "#__none"))) d.open = true;
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fold); else fold();
  window.addEventListener("hashchange", function () {
    var t = location.hash && document.querySelector(location.hash), s = t && t.closest("section[data-fold]"), d = s && s.querySelector("details.fold");
    if (d) { d.open = true; t.scrollIntoView(); }
  });
})();
