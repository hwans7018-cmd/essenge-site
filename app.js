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

    if (persist !== false) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    }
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
