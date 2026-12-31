/*
 * Korea Pointing Cards — app.js
 * Vanilla JS, no dependencies, no network calls.
 * Features: language switch (EN / 日本語 / 繁體中文), category filter, search,
 * My Pack (localStorage favourites), Show Staff full-screen mode, print sheet,
 * copy link, offline service worker registration.
 */
(function () {
  "use strict";

  var DATA = window.PTC_DATA;
  if (!DATA) {
    return;
  }

  var LANGS = ["en", "ja", "zh"];
  var KEYS = {
    favs: "kpc.favs.v1",
    lang: "kpc.lang.v1"
  };

  var memoryStore = {};

  var state = {
    lang: "en",
    cat: "all",
    q: "",
    packOnly: false,
    favs: [],
    visible: [],
    modalIndex: -1,
    modalCardId: null,
    lastFocus: null,
    toastTimer: null
  };

  /* ---------------- tiny helpers ---------------- */

  function $(id) {
    return document.getElementById(id);
  }

  function on(el, type, handler) {
    if (el) {
      el.addEventListener(type, handler);
    }
  }

  function storeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return Object.prototype.hasOwnProperty.call(memoryStore, key) ? memoryStore[key] : null;
    }
  }

  function storeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      memoryStore[key] = value;
    }
  }

  function t(key) {
    var dict = DATA.ui[state.lang] || DATA.ui.en;
    if (Object.prototype.hasOwnProperty.call(dict, key)) {
      return dict[key];
    }
    return DATA.ui.en[key];
  }

  function fmt(str, vars) {
    var out = String(str);
    Object.keys(vars).forEach(function (k) {
      out = out.split("{" + k + "}").join(String(vars[k]));
    });
    return out;
  }

  function isValidLang(lang) {
    return LANGS.indexOf(lang) !== -1;
  }

  function categoryById(id) {
    for (var i = 0; i < DATA.categories.length; i++) {
      if (DATA.categories[i].id === id) {
        return DATA.categories[i];
      }
    }
    return null;
  }

  function cardById(id) {
    for (var i = 0; i < DATA.cards.length; i++) {
      if (DATA.cards[i].id === id) {
        return DATA.cards[i];
      }
    }
    return null;
  }

  function catLabel(cat) {
    if (!cat) {
      return "";
    }
    return cat[state.lang] || cat.en || cat.ko;
  }

  function isFav(id) {
    return state.favs.indexOf(id) !== -1;
  }

  function normalize(text) {
    return String(text || "").toLowerCase().replace(/\s+/g, " ").trim();
  }

  function matchesQuery(card, tokens) {
    if (!tokens.length) {
      return true;
    }
    var cat = categoryById(card.cat);
    var hay = normalize([
      card.ko, card.en, card.ja, card.zh, card.romaja,
      cat ? cat.ko : "", cat ? cat.en : "", cat ? cat.ja : "", cat ? cat.zh : ""
    ].join(" "));
    for (var i = 0; i < tokens.length; i++) {
      if (hay.indexOf(tokens[i]) === -1) {
        return false;
      }
    }
    return true;
  }

  /* ---------------- state → view ---------------- */

  function computeVisible() {
    var tokens = normalize(state.q).split(" ").filter(function (x) { return x.length > 0; });
    state.visible = DATA.cards.filter(function (card) {
      if (state.cat !== "all" && card.cat !== state.cat) {
        return false;
      }
      if (state.packOnly && !isFav(card.id)) {
        return false;
      }
      return matchesQuery(card, tokens);
    });
    return state.visible;
  }

  function applyStaticStrings() {
    var dict = DATA.ui[state.lang] || DATA.ui.en;
    document.documentElement.lang = dict.htmlLang || "en";
    document.title = dict.docTitle || DATA.meta.name;

    var textMap = {
      heroTitle: dict.heroTitle,
      heroSub: fmt(dict.heroSub, { n: DATA.cards.length }),
      offlineTitle: dict.offlineTitle,
      offlineStep1: (dict.offlineSteps || [])[0] || "",
      offlineStep2: (dict.offlineSteps || [])[1] || "",
      offlineStep3: (dict.offlineSteps || [])[2] || "",
      allergyTitle: dict.allergyTitle,
      allergyText: dict.allergyText,
      printBtnLabel: dict.print,
      copyBtnLabel: dict.copyLink,
      footerText: dict.footer,
      staffBadge: dict.staffBadge
    };

    Object.keys(textMap).forEach(function (id) {
      var el = $(id);
      if (el) {
        el.textContent = textMap[id];
      }
    });

    var search = $("search");
    if (search) {
      search.setAttribute("placeholder", dict.searchPlaceholder);
      search.setAttribute("aria-label", dict.searchLabel);
    }

    var uiNodes = document.querySelectorAll("[data-ui]");
    for (var u = 0; u < uiNodes.length; u++) {
      var uiKey = uiNodes[u].getAttribute("data-ui");
      if (typeof dict[uiKey] === "string") {
        uiNodes[u].textContent = dict[uiKey];
      }
    }

    var clearBtn = $("searchClear");
    if (clearBtn) {
      clearBtn.setAttribute("aria-label", dict.clearSearch);
      clearBtn.setAttribute("title", dict.clearSearch);
    }

    var langGroup = $("langSwitch");
    if (langGroup) {
      langGroup.setAttribute("aria-label", dict.langLabel);
    }

    var langBtns = document.querySelectorAll("[data-lang]");
    for (var i = 0; i < langBtns.length; i++) {
      var b = langBtns[i];
      var active = b.getAttribute("data-lang") === state.lang;
      b.setAttribute("aria-pressed", active ? "true" : "false");
      b.classList.toggle("is-active", active);
    }

    var closeBtn = $("staffClose");
    if (closeBtn) {
      var closeLabel = $("staffCloseLabel");
      if (closeLabel) {
        closeLabel.textContent = dict.close;
      }
      closeBtn.setAttribute("aria-label", dict.close);
    }

    var prevBtn = $("staffPrev");
    var nextBtn = $("staffNext");
    if (prevBtn) {
      prevBtn.setAttribute("aria-label", dict.prev);
      prevBtn.setAttribute("title", dict.prev);
    }
    if (nextBtn) {
      nextBtn.setAttribute("aria-label", dict.next);
      nextBtn.setAttribute("title", dict.next);
    }
    updatePackButton();
    updateAllergyBanner();
  }

  function updatePackButton() {
    var btn = $("packToggle");
    var count = $("packCount");
    if (count) {
      count.textContent = String(state.favs.length);
    }
    if (btn) {
      btn.setAttribute("aria-pressed", state.packOnly ? "true" : "false");
      btn.classList.toggle("is-active", state.packOnly);
      btn.setAttribute("aria-label", fmt(t("myPackAria"), { n: state.favs.length }));
      var packLabel = $("packToggleLabel");
      if (packLabel) {
        packLabel.textContent = t("myPack");
      }
    }
  }

  function updateAllergyBanner() {
    var banner = $("allergyBanner");
    if (!banner) {
      return;
    }
    var show = state.cat === "allergy" ||
      (state.packOnly && state.visible.some(function (c) { return c.flag === "allergy"; }));
    banner.hidden = !show;
  }

  function renderChips() {
    var wrap = $("catChips");
    if (!wrap) {
      return;
    }
    while (wrap.firstChild) {
      wrap.removeChild(wrap.firstChild);
    }
    var items = [{ id: "all", icon: "★", label: t("allCats") }];
    DATA.categories.forEach(function (cat) {
      items.push({ id: cat.id, icon: cat.icon, label: catLabel(cat) });
    });
    items.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (state.cat === item.id ? " is-active" : "");
      btn.setAttribute("data-cat", item.id);
      btn.setAttribute("aria-pressed", state.cat === item.id ? "true" : "false");
      var icon = document.createElement("span");
      icon.className = "chip-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = item.icon;
      var label = document.createElement("span");
      label.textContent = item.label;
      btn.appendChild(icon);
      btn.appendChild(label);
      wrap.appendChild(btn);
    });
  }

  function renderGrid() {
    var grid = $("grid");
    var empty = $("emptyState");
    var countEl = $("resultCount");
    var list = computeVisible();

    while (grid.firstChild) {
      grid.removeChild(grid.firstChild);
    }

    var frag = document.createDocumentFragment();
    list.forEach(function (card) {
      var article = document.createElement("article");
      article.className = "card" + (card.flag === "allergy" ? " card-allergy" : "");
      article.setAttribute("data-id", card.id);
      article.setAttribute("data-cat", card.cat);

      var main = document.createElement("button");
      main.type = "button";
      main.className = "card-main";
      main.setAttribute("data-action", "open");
      main.setAttribute("aria-label", fmt(t("showStaffAria"), { ko: card.ko }));

      var ko = document.createElement("span");
      ko.className = "card-ko";
      ko.setAttribute("lang", "ko");
      ko.textContent = card.ko;

      var tr = document.createElement("span");
      tr.className = "card-tr";
      tr.setAttribute("lang", (DATA.ui[state.lang] || {}).htmlLang || state.lang);
      tr.textContent = card[state.lang] || card.en;

      var ro = document.createElement("span");
      ro.className = "card-romaja";
      ro.textContent = card.romaja;

      main.appendChild(ko);
      main.appendChild(tr);
      main.appendChild(ro);

      var fav = document.createElement("button");
      fav.type = "button";
      fav.className = "fav-btn";
      fav.setAttribute("data-action", "fav");
      fav.setAttribute("aria-pressed", isFav(card.id) ? "true" : "false");
      fav.setAttribute("aria-label", isFav(card.id) ? t("removeFav") : t("addFav"));
      fav.textContent = isFav(card.id) ? "★" : "☆";

      article.appendChild(main);
      article.appendChild(fav);
      frag.appendChild(article);
    });
    grid.appendChild(frag);

    if (countEl) {
      countEl.textContent = fmt(t("resultCount"), { n: list.length });
    }

    if (empty) {
      if (list.length === 0) {
        empty.hidden = false;
        var msg = (state.packOnly && state.favs.length === 0 && !state.q) ? t("emptyPack") : t("emptySearch");
        empty.textContent = msg;
      } else {
        empty.hidden = true;
        empty.textContent = "";
      }
    }
    updateAllergyBanner();
  }

  function renderAll() {
    applyStaticStrings();
    renderChips();
    renderGrid();
    updatePackButton();
  }

  /* ---------------- URL sync (deep links) ---------------- */

  function syncUrl() {
    try {
      if (!window.history || !window.history.replaceState) {
        return;
      }
      var params = [];
      if (state.lang !== "en") {
        params.push("lang=" + encodeURIComponent(state.lang));
      }
      if (state.cat !== "all") {
        params.push("cat=" + encodeURIComponent(state.cat));
      }
      if (state.q) {
        params.push("q=" + encodeURIComponent(state.q));
      }
      if (state.packOnly) {
        params.push("fav=1");
      }
      var qs = params.length ? "?" + params.join("&") : "";
      window.history.replaceState(null, "", window.location.pathname + qs + window.location.hash);
    } catch (e) {
      /* file:// or sandboxed iframes can refuse replaceState — ignore */
    }
  }

  function readUrlState() {
    var search = "";
    try {
      search = window.location.search || "";
    } catch (e) {
      search = "";
    }
    var params = new URLSearchParams(search);
    var lang = params.get("lang");
    if (lang && isValidLang(lang)) {
      state.lang = lang;
    }
    var cat = params.get("cat");
    if (cat && (cat === "all" || categoryById(cat))) {
      state.cat = cat;
    }
    var q = params.get("q");
    if (q) {
      state.q = q;
    }
    if (params.get("fav") === "1") {
      state.packOnly = true;
    }
  }

  /* ---------------- favourites / My Pack ---------------- */

  function loadFavs() {
    var raw = storeGet(KEYS.favs);
    if (!raw) {
      return [];
    }
    try {
      var arr = JSON.parse(raw);
      if (!Array.isArray(arr)) {
        return [];
      }
      var seen = {};
      return arr.filter(function (id) {
        if (typeof id !== "string" || seen[id] || !cardById(id)) {
          return false;
        }
        seen[id] = true;
        return true;
      });
    } catch (e) {
      return [];
    }
  }

  function saveFavs() {
    storeSet(KEYS.favs, JSON.stringify(state.favs));
  }

  function toggleFav(id) {
    var i = state.favs.indexOf(id);
    if (i === -1) {
      state.favs.push(id);
    } else {
      state.favs.splice(i, 1);
    }
    saveFavs();
    updatePackButton();
    renderGrid();
  }

  /* ---------------- Show Staff modal ---------------- */

  function modalList() {
    return state.visible.length ? state.visible : DATA.cards;
  }

  function openModal(id) {
    var card = cardById(id);
    if (!card) {
      return;
    }
    state.lastFocus = document.activeElement;
    state.modalCardId = id;
    var list = modalList();
    var idx = -1;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) {
        idx = i;
        break;
      }
    }
    state.modalIndex = idx;
    fillModal(card, list);
    var modal = $("staffModal");
    modal.hidden = false;
    document.body.classList.add("modal-open");
    var closeBtn = $("staffClose");
    if (closeBtn && closeBtn.focus) {
      closeBtn.focus();
    }
  }

  function fillModal(card, list) {
    var ko = $("staffKo");
    var tr = $("staffTr");
    var ro = $("staffRomaja");
    var note = $("staffNote");
    var pos = $("staffPos");
    var prev = $("staffPrev");
    var next = $("staffNext");

    ko.textContent = card.ko;
    tr.textContent = card[state.lang] || card.en;
    tr.setAttribute("lang", (DATA.ui[state.lang] || {}).htmlLang || state.lang);
    ro.textContent = card.romaja;

    if (card.flag === "allergy") {
      note.textContent = DATA.allergyNoteKo;
      note.hidden = false;
    } else {
      note.textContent = "";
      note.hidden = true;
    }

    var showNav = list.length > 1 && state.modalIndex !== -1;
    if (prev) {
      prev.hidden = !showNav;
      prev.disabled = !showNav;
    }
    if (next) {
      next.hidden = !showNav;
      next.disabled = !showNav;
    }
    if (pos) {
      if (showNav) {
        pos.hidden = false;
        pos.textContent = (state.modalIndex + 1) + " / " + list.length;
      } else {
        pos.hidden = true;
        pos.textContent = "";
      }
    }
  }

  function stepModal(delta) {
    var list = modalList();
    if (!list.length || state.modalIndex === -1) {
      return;
    }
    var n = list.length;
    state.modalIndex = (state.modalIndex + delta + n) % n;
    state.modalCardId = list[state.modalIndex].id;
    fillModal(list[state.modalIndex], list);
  }

  function closeModal() {
    var modal = $("staffModal");
    if (!modal || modal.hidden) {
      return;
    }
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    state.modalIndex = -1;
    state.modalCardId = null;
    if (state.lastFocus && state.lastFocus.focus) {
      try {
        state.lastFocus.focus();
      } catch (e) { /* element may be gone after re-render */ }
    }
    state.lastFocus = null;
  }

  function onKeydown(ev) {
    var modal = $("staffModal");
    if (!modal || modal.hidden) {
      return;
    }
    if (ev.key === "Escape" || ev.key === "Esc") {
      ev.preventDefault();
      closeModal();
    } else if (ev.key === "ArrowLeft") {
      ev.preventDefault();
      stepModal(-1);
    } else if (ev.key === "ArrowRight") {
      ev.preventDefault();
      stepModal(1);
    } else if (ev.key === "Tab") {
      var focusable = [];
      ["staffClose", "staffPrev", "staffNext"].forEach(function (id) {
        var el = $(id);
        if (el && !el.hidden && !el.disabled) {
          focusable.push(el);
        }
      });
      if (!focusable.length) {
        return;
      }
      var active = document.activeElement;
      var idx = focusable.indexOf(active);
      ev.preventDefault();
      var nextIdx;
      if (idx === -1) {
        nextIdx = ev.shiftKey ? focusable.length - 1 : 0;
      } else {
        nextIdx = (idx + (ev.shiftKey ? -1 : 1) + focusable.length) % focusable.length;
      }
      focusable[nextIdx].focus();
    }
  }

  /* ---------------- print / PDF sheet ---------------- */

  function buildPrintSheet(list) {
    var sheet = $("printSheet");
    if (!sheet) {
      return;
    }
    while (sheet.firstChild) {
      sheet.removeChild(sheet.firstChild);
    }

    var dict = DATA.ui[state.lang] || DATA.ui.en;
    var title = document.createElement("h1");
    title.className = "print-title";
    title.textContent = (state.packOnly && state.favs.length)
      ? dict.printSheetTitle
      : dict.printSheetTitleAll;
    sheet.appendChild(title);

    var sub = document.createElement("p");
    sub.className = "print-sub";
    var subParts = [];
    if (!state.packOnly && state.cat !== "all") {
      var c = categoryById(state.cat);
      if (c) {
        subParts.push(catLabel(c));
      }
    }
    subParts.push(dict.printSheetNote);
    sub.textContent = subParts.join(" · ");
    sheet.appendChild(sub);

    var grid = document.createElement("div");
    grid.className = "print-grid";
    list.forEach(function (card) {
      var item = document.createElement("div");
      item.className = "print-card" + (card.flag === "allergy" ? " print-card-allergy" : "");

      var ko = document.createElement("p");
      ko.className = "print-ko";
      ko.setAttribute("lang", "ko");
      ko.textContent = card.ko;

      var tr = document.createElement("p");
      tr.className = "print-tr";
      tr.textContent = card[state.lang] || card.en;

      var ro = document.createElement("p");
      ro.className = "print-romaja";
      ro.textContent = card.romaja;

      item.appendChild(ko);
      item.appendChild(tr);
      item.appendChild(ro);

      if (card.flag === "allergy") {
        var note = document.createElement("p");
        note.className = "print-note";
        note.setAttribute("lang", "ko");
        note.textContent = DATA.allergyNoteKo;
        item.appendChild(note);
      }
      grid.appendChild(item);
    });
    sheet.appendChild(grid);

    var foot = document.createElement("p");
    foot.className = "print-foot";
    foot.textContent = dict.printFooter + " · " + DATA.meta.updated;
    sheet.appendChild(foot);
  }

  function printCards() {
    var list = state.visible.length ? state.visible : computeVisible();
    if (!list.length) {
      showToast(t("printNothing"));
      return;
    }
    buildPrintSheet(list);
    if (typeof window.print === "function") {
      window.print();
    }
  }

  /* ---------------- toast + copy link ---------------- */

  function showToast(message) {
    var toast = $("toast");
    if (!toast) {
      return;
    }
    toast.textContent = message;
    toast.classList.add("is-show");
    if (state.toastTimer) {
      clearTimeout(state.toastTimer);
    }
    state.toastTimer = setTimeout(function () {
      toast.classList.remove("is-show");
    }, 2200);
  }

  function baseUrl() {
    try {
      if (window.location.origin && window.location.origin !== "null") {
        return window.location.origin + window.location.pathname;
      }
    } catch (e) { /* ignore */ }
    return String(window.location.href || "").split("?")[0].split("#")[0];
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    showToast(ok ? t("copied") : t("copyFailed"));
  }

  function copyLink() {
    var url = baseUrl();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        showToast(t("copied"));
      }, function () {
        fallbackCopy(url);
      });
    } else {
      fallbackCopy(url);
    }
  }

  /* ---------------- language ---------------- */

  function setLang(lang) {
    if (!isValidLang(lang) || lang === state.lang) {
      return;
    }
    state.lang = lang;
    storeSet(KEYS.lang, lang);
    applyStaticStrings();
    renderChips();
    renderGrid();
    if (!$("staffModal").hidden) {
      var card = state.modalCardId ? cardById(state.modalCardId) : null;
      if (card) {
        fillModal(card, modalList());
      }
    }
    syncUrl();
  }

  /* ---------------- wiring ---------------- */

  function wire() {
    var search = $("search");
    if (search) {
      search.value = state.q;
      on(search, "input", function () {
        state.q = search.value.trim();
        var clearBtn = $("searchClear");
        if (clearBtn) {
          clearBtn.hidden = state.q.length === 0;
        }
        renderGrid();
        syncUrl();
      });
    }

    var clearBtn = $("searchClear");
    if (clearBtn) {
      clearBtn.hidden = state.q.length === 0;
      on(clearBtn, "click", function () {
        state.q = "";
        if (search) {
          search.value = "";
          search.focus();
        }
        clearBtn.hidden = true;
        renderGrid();
        syncUrl();
      });
    }

    var langGroup = $("langSwitch");
    if (langGroup) {
      on(langGroup, "click", function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest("[data-lang]") : null;
        if (btn) {
          setLang(btn.getAttribute("data-lang"));
        }
      });
    }

    var chips = $("catChips");
    if (chips) {
      on(chips, "click", function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest("[data-cat]") : null;
        if (!btn) {
          return;
        }
        state.cat = btn.getAttribute("data-cat") || "all";
        renderChips();
        renderGrid();
        syncUrl();
      });
    }

    var packToggle = $("packToggle");
    if (packToggle) {
      on(packToggle, "click", function () {
        state.packOnly = !state.packOnly;
        updatePackButton();
        renderGrid();
        syncUrl();
      });
    }

    var grid = $("grid");
    if (grid) {
      on(grid, "click", function (ev) {
        var target = ev.target && ev.target.closest ? ev.target.closest("[data-action]") : null;
        if (!target) {
          return;
        }
        var article = target.closest(".card");
        if (!article) {
          return;
        }
        var id = article.getAttribute("data-id");
        if (target.getAttribute("data-action") === "fav") {
          toggleFav(id);
        } else {
          openModal(id);
        }
      });
    }

    var modal = $("staffModal");
    if (modal) {
      on(modal, "click", function (ev) {
        if (ev.target === modal) {
          closeModal();
        }
      });
    }
    on($("staffClose"), "click", closeModal);
    on($("staffPrev"), "click", function () { stepModal(-1); });
    on($("staffNext"), "click", function () { stepModal(1); });

    document.addEventListener("keydown", onKeydown);

    on($("printBtn"), "click", printCards);
    on($("printBtnTop"), "click", printCards);
    on($("copyBtn"), "click", copyLink);

    window.addEventListener("beforeprint", function () {
      var list = state.visible.length ? state.visible : computeVisible();
      if (list.length) {
        buildPrintSheet(list);
      }
    });

    if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
      window.addEventListener("load", function () {
        try {
          navigator.serviceWorker.register("sw.js").catch(function () { /* offline cache is optional */ });
        } catch (e) { /* ignore */ }
      });
    }
  }

  var initialized = false;

  function init() {
    if (initialized) {
      return;
    }
    initialized = true;

    /* 1. defaults: saved language or browser language (en is the default) */
    var savedLang = storeGet(KEYS.lang);
    if (savedLang && isValidLang(savedLang)) {
      state.lang = savedLang;
    } else {
      var nav = (navigator.language || "en").toLowerCase();
      if (nav.indexOf("ja") === 0) {
        state.lang = "ja";
      } else if (nav.indexOf("zh") === 0) {
        state.lang = "zh";
      }
    }
    state.favs = loadFavs();
    /* 2. URL parameters override stored choices */
    readUrlState();
    if (!isValidLang(state.lang)) {
      state.lang = "en";
    }
    /* 3. render + wire */
    renderAll();
    wire();
    updatePackButton();
    syncUrl();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
