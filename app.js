/* ESSENGE site — language switching, channel hub, small UI behaviour */
(function () {
  "use strict";

  window.I18N = window.I18N || {};

  var LANGUAGES = [
    { code: "en",   flag: "🇺🇸", native: "English",         label: "EN",    html: "en", flagImg: "assets/flags/us.png" },
    { code: "ko",   flag: "🇰🇷", native: "한국어",          label: "KR",    html: "ko", flagImg: "assets/flags/kr.png" },
    { code: "zhCN", flag: "🇨🇳", native: "简体中文",        label: "简体",  html: "zh-Hans", flagImg: "assets/flags/cn.png" },
    { code: "zhTW", flag: "🇹🇼", native: "繁體中文",        label: "繁體",  html: "zh-Hant", flagImg: "assets/flags/tw.png" },
    { code: "ja",   flag: "🇯🇵", native: "日本語",          label: "日本語", html: "ja", flagImg: "assets/flags/jp.png" },
    { code: "th",   flag: "🇹🇭", native: "ภาษาไทย",         label: "TH",    html: "th", flagImg: "assets/flags/th.png" },
    { code: "vi",   flag: "🇻🇳", native: "Tiếng Việt",      label: "VI",    html: "vi", flagImg: "assets/flags/vn.png" },
    { code: "ms",   flag: "🇲🇾", native: "Bahasa Melayu",   label: "MS",    html: "ms", flagImg: "assets/flags/my.png" },
    { code: "es",   flag: "🇲🇽", native: "Español",         label: "ES",    html: "es", flagImg: "assets/flags/mx.png" },
    { code: "pt",   flag: "🇧🇷", native: "Português",       label: "PT",    html: "pt", flagImg: "assets/flags/br.png" }
  ];

  /* Channel hub — add an entry here and it appears on the page.
     desc / role are i18n keys; url null = card shown without a link. */
  var CHANNELS = [
    { name: "ESSENGE TV",                     ico: "▶",  roleKey: "ctype.brand",    descKey: "ch1d",  url: "https://www.youtube.com/@essenge" },
    { name: "깊은밤 이야기 속으로",            ico: "▶",  roleKey: "ctype.story",    descKey: "ch2d",  url: "https://www.youtube.com/@DeepNightNarrates_77" },
    { name: "세종대왕 리얼 인사이트",          ico: "▶",  roleKey: "ctype.history",  descKey: "ch3d",  url: "https://www.youtube.com/channel/UCbyClanm6_6sacBmiX1NKmw" },
    { name: "Chora Orvyn",                    ico: "♪",  roleKey: "ctype.artist",   descKey: "ch4d",  url: "https://www.youtube.com/@ChoraOrvyn" },
    { name: "Amazon US",                      ico: "🛒", roleKey: "ctype.store",    descKey: "ch5d",  url: "https://www.amazon.com/dp/B0HVHVDQDZ" },
    { name: "Shopee",                         ico: "🛒", roleKey: "ctype.store",    descKey: "ch6d",  url: null },
    { name: "Postype",                        ico: "✎",  roleKey: "ctype.platform", descKey: "ch7d",  url: "https://www.postype.com/@essengeprofessional" },
    { name: "Kmong",                          ico: "✎",  roleKey: "ctype.platform", descKey: "ch8d",  url: "https://kmong.com/@에센지" },
    { name: "Soomgo",                         ico: "✎",  roleKey: "ctype.platform", descKey: "ch9d",  url: "https://soomgo.com/profile/users/12171736" },
    { name: "Naver Blog",                     ico: "✎",  roleKey: "ctype.blog",     descKey: "ch10d", url: "https://blog.naver.com/hwans77" }
  ];

  /* Gallery — detail pages, classic pages, brand & catalog visuals.
     thumb/full live under assets/gallery/{thumb,full}/<key>.webp */
  var GALLERY = {
    detail: [
      { id: "ko", label: "한국어", items: [
        { f: "detail-ko-1", lang: "KR", cap: "한 번 바르면 부드럽고 빛나는 머릿결" },
        { f: "detail-ko-2", lang: "KR", cap: "한 번에 매끈하게 빗어내지 마세요" },
        { f: "detail-ko-3", lang: "KR", cap: "한 번에 매끈하게, 노워시 헤어케어" }
      ] },
      { id: "en", label: "English", items: [
        { f: "detail-en-1", lang: "EN", cap: "Smooth & Radiant Hair in One Touch" },
        { f: "detail-en-2", lang: "EN", cap: "Instant Silky Smoothness — No Rinse" },
        { f: "detail-en-3", lang: "EN", cap: "Smooth in One Touch — Leave-in Care" }
      ] },
      { id: "zh", label: "中文", items: [
        { f: "detail-zh-1", lang: "ZH", cap: "一抹顺滑，无需冲洗" },
        { f: "detail-zh-2", lang: "ZH", cap: "蛋白丝滑顺发膜 — 使用前后" },
        { f: "detail-zh-3", lang: "ZH", cap: "一抹顺滑，焕亮秀发" }
      ] }
    ],
    classic: [
      { f: "classic-1", lang: "KR", cap: "Perfect Hair Styling — 제품 연출" },
      { f: "classic-2", lang: "KR", cap: "알로에 · 구기자 · 산수유 원물 연출" },
      { f: "classic-3", lang: "KR", cap: "4가지 천연 생약 추출물과 글리세린" },
      { f: "classic-4", lang: "KR", cap: "사용 전 · 사용 후" },
      { f: "classic-full", lang: "KR", cap: "에센지 프로테인 실크 마스크 상세페이지 — 원본 전체" }
    ],
    brand: [
      { f: "brand-1", capKey: "ing2n" },
      { f: "brand-2", capKey: "gal.capProduct" },
      { f: "brand-3", capKey: "ing3n" },
      { f: "brand-4", capKey: "gal.capProduct" },
      { f: "brand-5", capKey: "gal.capProduct" },
      { f: "print-1", lang: "KR", capKey: "gal.capCatalog" },
      { f: "print-2", lang: "KR", capKey: "gal.capCatalog" },
      { f: "print-3", lang: "KR", capKey: "gal.capPoster" },
      { f: "print-4", lang: "KR", capKey: "gal.capPoster" },
      { f: "print-5", lang: "KR", capKey: "gal.capCatalog" },
      { f: "print-6", lang: "KR", capKey: "gal.capBack" },
      { f: "print-en-1", lang: "EN", capKey: "gal.capEnCatalog" },
      { f: "print-en-2", lang: "EN", capKey: "gal.capEnCatalog" },
      { f: "print-en-3", lang: "EN", capKey: "gal.capEnCatalog" },
      { f: "print-en-4", lang: "EN", capKey: "gal.capEnCatalog" },
      { f: "print-en-5", lang: "EN", capKey: "gal.capEnCatalog" }
    ]
  };

  var TABS = [
    { id: "detail", key: "gal.tab1" },
    { id: "classic", key: "gal.tab2" },
    { id: "brand", key: "gal.tab3" }
  ];

  var galState = { tab: "detail", set: null, setAuto: true, items: [], dict: null, idx: 0 };

  var STORAGE_KEY = "essenge.lang";

  function t(dict, key) {
    if (dict && Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    return (window.I18N.en && window.I18N.en[key]) || "";
  }

  function guessLang() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    if (saved && window.I18N[saved]) return saved;
    var n = (navigator.language || "en").toLowerCase();
    if (n.indexOf("ko") === 0) return "ko";
    if (n.indexOf("ja") === 0) return "ja";
    if (n.indexOf("th") === 0) return "th";
    if (n.indexOf("vi") === 0) return "vi";
    if (n.indexOf("ms") === 0 || n.indexOf("id") === 0) return "ms";
    if (n.indexOf("es") === 0) return "es";
    if (n.indexOf("pt") === 0) return "pt";
    if (n.indexOf("zh") === 0) {
      return (n.indexOf("tw") > -1 || n.indexOf("hk") > -1 || n.indexOf("hant") > -1) ? "zhTW" : "zhCN";
    }
    return "en";
  }

  function buildLangBar() {
    var bar = document.getElementById("langbar");
    if (!bar) return;
    LANGUAGES.forEach(function (l) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "lang-btn";
      b.dataset.lang = l.code;
      b.setAttribute("aria-pressed", "false");
      b.innerHTML = '<span class="flag"><img src="' + l.flagImg + '" alt="" width="22" height="15" loading="lazy"></span>' +
                    '<span class="native">' + l.native + "</span>" +
                    '<span class="code">' + l.label + "</span>";
      b.addEventListener("click", function () { setLang(l.code); closeWelcome(true); });
      bar.appendChild(b);
    });
  }

  function buildChannels(lang) {
    var grid = document.getElementById("channelGrid");
    if (!grid) return;
    var dict = window.I18N[lang] || window.I18N.en;
    grid.innerHTML = "";
    CHANNELS.forEach(function (c) {
      var card = document.createElement(c.url ? "a" : "div");
      card.className = "ch-card" + (c.url ? "" : " is-static");
      if (c.url) {
        card.href = c.url;
        card.target = "_blank";
        card.rel = "noopener";
      }
      card.innerHTML =
        '<span class="ch-top"><span class="ch-ico" aria-hidden="true">' + c.ico + "</span>" +
        '<span class="ch-type">' + t(dict, c.roleKey) + "</span></span>" +
        '<span class="ch-name">' + c.name + "</span>" +
        '<span class="ch-desc">' + t(dict, c.descKey) + "</span>" +
        (c.url ? '<span class="ch-arrow">' + t(dict, "ch.open") + " →</span>" : "");
      grid.appendChild(card);
    });
  }

  function setLang(code, persist) {
    var lang = window.I18N[code] ? code : "en";
    var dict = window.I18N[lang];
    var meta = LANGUAGES.filter(function (l) { return l.code === lang; })[0] || LANGUAGES[0];

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var val = t(dict, el.getAttribute("data-i18n"));
      if (val) el.textContent = val;
    });

    var title = t(dict, "meta.title");
    if (title) document.title = title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t(dict, "meta.desc"));
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute("content", title);
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute("content", t(dict, "meta.desc"));

    document.documentElement.lang = meta.html;
    document.body.setAttribute("data-lang", lang);

    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
    });

    buildChannels(lang);
    buildGallery(lang);

    if (persist !== false) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    }
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function defaultSet(lang) {
    if (lang === "ko") return "ko";
    if (lang === "zhCN" || lang === "zhTW") return "zh";
    return "en";
  }

  function galleryItems() {
    if (galState.tab === "detail") {
      var set = GALLERY.detail.filter(function (s) { return s.id === galState.set; })[0] || GALLERY.detail[0];
      return set.items;
    }
    return GALLERY[galState.tab] || [];
  }

  function buildGallery(lang) {
    var tabsEl = document.getElementById("galTabs");
    var setsEl = document.getElementById("galSets");
    var grid = document.getElementById("galGrid");
    if (!tabsEl || !grid) return;
    var dict = window.I18N[lang] || window.I18N.en;
    galState.dict = dict;
    if (!galState.set || galState.setAuto) galState.set = defaultSet(lang);

    tabsEl.innerHTML = "";
    TABS.forEach(function (tb) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "gal-tab";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", galState.tab === tb.id ? "true" : "false");
      b.textContent = t(dict, tb.key);
      b.addEventListener("click", function () {
        galState.tab = tb.id;
        buildGallery(document.body.getAttribute("data-lang") || "en");
      });
      tabsEl.appendChild(b);
    });

    setsEl.innerHTML = "";
    if (galState.tab === "detail") {
      setsEl.hidden = false;
      GALLERY.detail.forEach(function (s) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "gal-set";
        b.textContent = s.label;
        b.setAttribute("aria-pressed", galState.set === s.id ? "true" : "false");
        b.addEventListener("click", function () {
          galState.set = s.id;
          galState.setAuto = false;
          buildGallery(document.body.getAttribute("data-lang") || "en");
        });
        setsEl.appendChild(b);
      });
    } else {
      setsEl.hidden = true;
    }

    var items = galleryItems();
    galState.items = items;
    grid.innerHTML = "";
    items.forEach(function (it, i) {
      var cap = it.capKey ? t(dict, it.capKey) : it.cap;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "gal-item";
      b.setAttribute("aria-label", t(dict, "gal.open") + ": " + cap);
      b.innerHTML =
        '<span class="gal-thumb"><img src="assets/gallery/thumb/' + it.f + '.webp" alt="' + esc(cap) + '" loading="lazy" width="560" height="746">' +
        (it.lang ? '<span class="gal-lang">' + it.lang + "</span>" : "") +
        '<span class="gal-view">' + t(dict, "gal.open") + "</span></span>" +
        '<span class="gal-cap">' + esc(cap) + "</span>";
      b.addEventListener("click", function () { openLightbox(i); });
      grid.appendChild(b);
    });
  }

  function lbEls() {
    return {
      box: document.getElementById("lightbox"),
      img: document.getElementById("lbImg"),
      cap: document.getElementById("lbCap"),
      count: document.getElementById("lbCount"),
      scroll: document.getElementById("lbScroll"),
      prev: document.getElementById("lbPrev"),
      next: document.getElementById("lbNext")
    };
  }

  function showLightbox() {
    var e = lbEls();
    var it = galState.items[galState.idx];
    if (!e.box || !it) return;
    var dict = galState.dict || window.I18N.en;
    var cap = it.capKey ? t(dict, it.capKey) : it.cap;
    e.img.src = "assets/gallery/full/" + it.f + ".webp";
    e.img.alt = cap;
    e.cap.textContent = cap;
    e.count.textContent = (galState.idx + 1) + " / " + galState.items.length;
    if (e.scroll) e.scroll.scrollTop = 0;
    var multi = galState.items.length > 1;
    if (e.prev) e.prev.hidden = !multi;
    if (e.next) e.next.hidden = !multi;
  }

  function openLightbox(i) {
    var e = lbEls();
    if (!e.box) return;
    galState.idx = i;
    showLightbox();
    e.box.hidden = false;
    document.body.classList.add("lb-open");
  }

  function closeLightbox() {
    var e = lbEls();
    if (!e.box) return;
    e.box.hidden = true;
    document.body.classList.remove("lb-open");
    if (e.img) e.img.src = "";
  }

  function stepLightbox(d) {
    if (!galState.items.length) return;
    galState.idx = (galState.idx + d + galState.items.length) % galState.items.length;
    showLightbox();
  }

  function initLightbox() {
    var e = lbEls();
    if (!e.box) return;
    e.box.querySelectorAll("[data-lb-close]").forEach(function (el) {
      el.addEventListener("click", closeLightbox);
    });
    if (e.prev) e.prev.addEventListener("click", function () { stepLightbox(-1); });
    if (e.next) e.next.addEventListener("click", function () { stepLightbox(1); });
    document.addEventListener("keydown", function (ev) {
      if (e.box.hidden) return;
      if (ev.key === "Escape") closeLightbox();
      else if (ev.key === "ArrowLeft") stepLightbox(-1);
      else if (ev.key === "ArrowRight") stepLightbox(1);
    });
  }

  function initBrand() {
    document.querySelectorAll(".brand, .footer-brand").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (window.history && history.replaceState) {
          history.replaceState(null, "", window.location.pathname + window.location.search);
        }
        closeWelcome(true);
      });
    });
  }

  function initNav() {
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  function hasSavedLang() {
    try { return !!localStorage.getItem(STORAGE_KEY); } catch (e) { return false; }
  }

  function buildWelcome() {
    var modal = document.getElementById("langModal");
    var grid = document.getElementById("langModalGrid");
    if (!modal || !grid) return;
    var forced = /[?&]welcome=1/.test(window.location.search);
    if (!forced && hasSavedLang()) return;
    if (grid.children.length) { modal.hidden = false; document.body.style.overflow = "hidden"; return; }

    LANGUAGES.forEach(function (l) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "lang-card";
      b.dataset.lang = l.code;
      b.innerHTML = '<span class="flag"><img src="' + l.flagImg + '" alt="" width="22" height="15" loading="lazy"></span>' +
                    '<span class="native">' + l.native + "</span>" +
                    '<span class="code">' + l.label + "</span>";
      b.addEventListener("click", function () {
        setLang(l.code);
        closeWelcome(true);
      });
      grid.appendChild(b);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var first = grid.querySelector(".lang-card");
    if (first) first.focus();

    modal.querySelectorAll("[data-close-modal]").forEach(function (el) {
      el.addEventListener("click", function () { closeWelcome(true); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) closeWelcome(true);
    });
  }

  function closeWelcome(persist) {
    var modal = document.getElementById("langModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (persist) {
      var current = document.body.getAttribute("data-lang") || "en";
      try { localStorage.setItem(STORAGE_KEY, current); } catch (e) {}
    }
  }

  function boot() {
    buildLangBar();
    initNav();
    initBrand();
    initLightbox();
    initReveal();
    var firstVisit = !hasSavedLang();
    setLang(guessLang(), !firstVisit);
    buildWelcome();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
