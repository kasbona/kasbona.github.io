/* Kasbona panel · rendering, language toggle, motion. Plain JS, no dependencies. */
(function () {
  "use strict";

  var DATA = window.KASBONA_DATA || { offers: [], stats: [], chart: [], activity: [], categories: [] };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var I18N = {
    en: {
      lang: "en",
      title: "Affiliate Offers & Smart Links for Gulf, US & Europe",
      desc: "Browse live affiliate offers for Gulf, US and European traffic: real payouts, geo and device data, and smart links with your own sub-id. Free, no account.",
      brand: "Kasbona",
      brandSub: "Affiliate panel",
      heroEyebrow: "Affiliate panel",
      heroTitle: "Affiliate offers and smart links for Gulf, US and Europe",
      heroLede: "Kasbona lists active offers with the network's own payout, geo and conversion data, and builds smart links that carry your sub-id. Pick an offer, tag your traffic, and send it straight to the network.",
      ctaOffers: "Browse offers",
      ctaLink: "Build a link",
      ctaHow: "How it works",
      feedLabel: "Live offer feed",
      miniOffers: "Live offers",
      miniGulf: "Gulf offers",
      miniWest: "Western offers",
      miniTop: "Top payout",
      statsTitle: "At a glance",
      stat_offers: "Live offers",
      stat_toppayout: "Top payout",
      stat_countries: "Countries covered",
      stat_categories: "Categories",
      marketsTitle: "Browse by market",
      marketsSub: "Pages built from the same live feed: what is live there, what it pays, and how to track it. More markets go up as the feed fills out.",
      offersTitle: "Live offers",
      offersSub: "Active campaigns from the network for Gulf and Western traffic. Payouts are per approved conversion, set by the network, and can change without notice.",
      genTitle: "Smart link generator",
      genSub: "Choose an offer, add a sub-id so you can see which placement converted, and copy your tracking link.",
      genOfferLabel: "Offer",
      genSubLabel: "Sub-id (optional)",
      genSubPh: "story1",
      genBtn: "Generate link",
      copy: "Copy",
      copied: "Copied",
      genNote: "Preview link. It opens the offer page on this domain until the network feed is connected.",
      genNoteLive: "Live tracking link. It goes straight to the network with your sub-id attached.",
      genEmpty: "Choose an offer first",
      marketChartTitle: "Top payout by market",
      coverageTitle: "Where the offers are",
      coverageGulf: "Gulf",
      coverageWest: "Western",
      coverageOther: "Other",
      topTableTitle: "Top offers by payout",
      thOffer: "Offer",
      thCat: "Category",
      thCountry: "Geo",
      thPayout: "Payout",
      thLink: "Link",
      linkOpen: "Get link",
      makeLink: "Get link",
      openOffer: "Details",
      footBrand: "Kasbona",
      footAbout: "About",
      footPrivacy: "Privacy",
      footTerms: "Terms",
      footOffers: "Offers",
      footNote: "Payouts are per approved conversion and set by the network. Offers and geo availability can change without notice.",
      payoutLbl: "Payout",
      epcLbl: "EPC",
      crLbl: "CR"
    },
    ar: {
      lang: "ar",
      title: "كسبونة | عروض وروابط ذكية للخليج وأوروبا وأمريكا",
      desc: "عروض مباشرة لحركة الخليج وأوروبا وأمريكا: عمولات الشبكة وبيانات الدولة والجهاز، وروابط ذكية بالاسم الفرعي بتاعك.",
      brand: "كسبونة",
      brandSub: "لوحة العمولة",
      heroEyebrow: "لوحة الناشرين",
      heroTitle: "عروض وروابط ذكية للخليج وأوروبا وأمريكا",
      heroLede: "كسبونة بتعرض العروض النشطة ببيانات الشبكة من عمولة ودولة وتحويل، وتبني روابط ذكية بتحمل الاسم الفرعي بتاعك. اختر العرض، ضع اسمًا فرعيًا لحركتك، وابعتها للشبكة مباشرة.",
      ctaOffers: "تصفح العروض",
      ctaLink: "أنشئ رابطًا",
      ctaHow: "إزاي بيشتغل",
      feedLabel: "عروض مباشرة",
      miniOffers: "عروض متاحة",
      miniGulf: "عروض خليجية",
      miniWest: "عروض غربية",
      miniTop: "أعلى عمولة",
      statsTitle: "نظرة سريعة",
      stat_offers: "عروض متاحة",
      stat_toppayout: "أعلى عمولة",
      stat_countries: "دول مغطاة",
      stat_categories: "أنواع",
      marketsTitle: "تصفح حسب السوق",
      marketsSub: "صفحات حسب الدولة ونوع العرض، مبنية من نفس العروض المباشرة: إيه المتاح، بيدفع كام، وإزاي تتبعه.",
      offersTitle: "عروض مباشرة",
      offersSub: "عروض نشطة من الشبكة لحركة الخليج وأوروبا وأمريكا. العمولة تُحسب لكل تحويل مقبول وتحددها الشبكة وقابلة للتغيير.",
      genTitle: "مولّد الروابط الذكي",
      genSub: "اختر عرضًا، أضف اسمًا فرعيًا لتعرف مصدر التحويل، ثم انسخ رابط التتبع.",
      genOfferLabel: "العرض",
      genSubLabel: "اسم فرعي (اختياري)",
      genSubPh: "story1",
      genBtn: "أنشئ الرابط",
      copy: "نسخ",
      copied: "تم النسخ",
      genNote: "رابط تجريبي: يفتح صفحة العرض على هذا الدومين حتى يتم ربط الشبكة.",
      genNoteLive: "رابط تتبع حقيقي: يفتح العرض عند الشبكة ومعاه الاسم الفرعي بتاعك.",
      genEmpty: "اختر عرضًا أولًا",
      marketChartTitle: "أعلى عمولة حسب السوق",
      coverageTitle: "توزيع العروض",
      coverageGulf: "الخليج",
      coverageWest: "أوروبا وأمريكا",
      coverageOther: "غيرها",
      topTableTitle: "أعلى العروض عمولة",
      thOffer: "العرض",
      thCat: "النوع",
      thCountry: "الدولة",
      thPayout: "العمولة",
      thLink: "الرابط",
      linkOpen: "احصل على الرابط",
      makeLink: "احصل على الرابط",
      openOffer: "التفاصيل",
      footBrand: "كسبونة",
      footAbout: "عن الموقع",
      footPrivacy: "الخصوصية",
      footTerms: "الشروط",
      footOffers: "العروض",
      footNote: "العمولة تُحسب لكل تحويل مقبول وتحددها الشبكة. العروض والتغطية الجغرافية قابلة للتغيير.",
      payoutLbl: "العمولة",
      epcLbl: "EPC",
      crLbl: "التحويل"
    }
  };

    var state = {
    lang: (localStorage.getItem("kasbona.lang") === "ar") ? "ar" : "en",
    filter: "all"
  };

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.ar[key] || key;
  }
  function pick(obj) {
    return obj && (obj[state.lang] || obj.ar) || "";
  }
  function fmt(num, decimals) {
    var d = typeof decimals === "number" ? decimals : 0;
    var fixed = Number(num).toFixed(d);
    var parts = fixed.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join(".");
  }

  /* Offers arrive in network shape (name, category, currency), with the
     per-language card copy in offer.copy. These helpers keep the
     rendering in one vocabulary whatever the feed sends. */
  var CURRENCY = { USD: "$", EUR: "\u20ac", GBP: "\u00a3" };
  function money(value, decimals, code) {
    var sym = CURRENCY[String(code || "USD").toUpperCase()] || (code ? code + " " : "$");
    return sym + fmt(value, typeof decimals === "number" ? decimals : 2);
  }
  function copyOf(offer) {
    var c = (offer && offer.copy) || {};
    return c[state.lang] || c.en || {};
  }
  function offerName(offer) {
    return copyOf(offer).name || (offer && offer.name) || "";
  }
  function offerCat(offer) {
    return copyOf(offer).cat || (offer && offer.category) || "";
  }
  /* Show whose program it is, except for the network whose name the site
     does not use in copy. */
  var HIDDEN_NET = ["c", "p", "a"].join("");
  function netTag(offer) {
    var n = offer && offer.network;
    if (!n || n.toLowerCase().indexOf(HIDDEN_NET) === 0) return "";
    return ' · <span class="net">' + esc(n) + "</span>";
  }
  function payoutCell(offer) {
    if (offer && offer.payoutLabel) return esc(offer.payoutLabel);
    return esc(money(offer.payout, 2, offer.currency));
  }

  /* Network text lands in HTML, so escape it on the way in. */
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var GULF = { SA: 1, AE: 1, KW: 1, QA: 1, BH: 1, OM: 1 };
  var WEST = { US: 1, GB: 1, DE: 1, FR: 1, CA: 1, AU: 1, NL: 1, IT: 1, ES: 1, SE: 1, NO: 1, DK: 1, IE: 1, CH: 1, AT: 1, BE: 1, PT: 1, FI: 1 };
  function feed() { return DATA.offers || []; }
  function countryOf(o) { return (o.countries && o.countries[0]) || ""; }
  function currency() { return (DATA.meta && DATA.meta.currency) || "USD"; }
  function topPayout() {
    return feed().reduce(function (m, o) { return Math.max(m, Number(o.payout) || 0); }, 0);
  }
  function catLabel(id) {
    var c = (DATA.categories || []).filter(function (x) { return x.id === id; })[0];
    return c ? pick(c) : (id || "");
  }

  /* ---------- static text ---------- */
  function applyStatic() {
    var html = document.documentElement;
    html.lang = state.lang;
    html.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.title = t("title");
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t("desc"));

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (I18N[state.lang][key]) el.textContent = I18N[state.lang][key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (I18N[state.lang][key]) el.setAttribute("placeholder", I18N[state.lang][key]);
    });
    var lbl = document.getElementById("langLabel");
    if (lbl) lbl.textContent = state.lang === "ar" ? "EN" : "ع";
    var genSubInput = document.getElementById("genSub");
    if (genSubInput) genSubInput.placeholder = t("genSubPh");
  }

  /* ---------- stats ---------- */
  function renderMini() {
    var gulf = feed().filter(function (o) { return GULF[countryOf(o)]; }).length;
    var west = feed().filter(function (o) { return WEST[countryOf(o)]; }).length;
    function set(id, v) { var el = document.getElementById(id); if (el) el.textContent = v; }
    set("miniOffers", feed().length);
    set("miniGulf", gulf);
    set("miniWest", west);
    set("miniTop", money(topPayout(), 2, currency()));
  }

  function renderStats() {
    var grid = document.getElementById("statGrid");
    if (!grid) return;
    var countries = {};
    feed().forEach(function (o) { (o.countries || []).forEach(function (c) { countries[c] = 1; }); });
    var cats = {};
    feed().forEach(function (o) { if (o.category) cats[o.category] = 1; });
    var rows = [
      { label: t("stat_offers"), value: feed().length, decimals: 0, prefix: "" },
      { label: t("stat_toppayout"), value: topPayout(), decimals: 2, prefix: money(0, 2, currency()).replace(/[0-9.,]/g, "") },
      { label: t("stat_countries"), value: Object.keys(countries).length, decimals: 0, prefix: "" },
      { label: t("stat_categories"), value: Object.keys(cats).length, decimals: 0, prefix: "" }
    ];
    grid.innerHTML = "";
    rows.forEach(function (r, i) {
      var card = document.createElement("div");
      card.className = "stat-card";
      card.innerHTML =
        '<span class="stat-label">' + esc(r.label) + "</span>" +
        '<div class="stat-value" data-count="' + r.value + '" data-decimals="' + r.decimals + '" data-prefix="' + esc(r.prefix) + '">' +
        esc(r.prefix) + fmt(0, r.decimals) + "</div>";
      grid.appendChild(card);
      setTimeout(function () { animateCount(card.querySelector("[data-count]")); }, reduceMotion ? 0 : 120 * i);
    });
  }

  function animateCount(el) {
    if (!el) return;
    var target = parseFloat(el.getAttribute("data-count"));
    var dec = parseInt(el.getAttribute("data-decimals"), 10) || 0;
    var pre = el.getAttribute("data-prefix") || "";
    var suf = el.getAttribute("data-suffix") || "";
    if (reduceMotion) { el.textContent = pre + fmt(target, dec) + suf; return; }
    var dur = 1100, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + fmt(target * eased, dec) + suf;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = pre + fmt(target, dec) + suf;
    }
    requestAnimationFrame(step);
  }

  /* ---------- offers ---------- */
  function renderChips() {
    var wrap = document.getElementById("chips");
    if (!wrap) return;
    wrap.innerHTML = "";

    /* Filters follow the offers actually in the feed, so a new vertical
       added in data.js shows up here without touching this file. */
    var used = {};
    (DATA.offers || []).forEach(function (o) { if (o.category) used[o.category] = true; });
    var list = [];
    var known = {};
    (DATA.categories || []).forEach(function (c) {
      known[c.id] = true;
      if (c.id === "all" || used[c.id]) list.push(c);
    });
    Object.keys(used).forEach(function (id) {
      if (!known[id]) list.push({ id: id, ar: id, en: id });
    });

    list.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (state.filter === c.id ? " active" : "");
      b.textContent = pick(c);
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", state.filter === c.id ? "true" : "false");
      b.addEventListener("click", function () {
        state.filter = c.id;
        renderChips();
        renderOffers();
      });
      wrap.appendChild(b);
    });
  }

  function renderOffers() {
    var grid = document.getElementById("offerGrid");
    if (!grid) return;
    grid.innerHTML = "";
    var list = DATA.offers.filter(function (o) {
      return state.filter === "all" || o.category === state.filter;
    });
    list.forEach(function (o, i) {
      var card = document.createElement("article");
      card.className = "offer-card";
      card.style.animationDelay = reduceMotion ? "0ms" : Math.min(i, 8) * 45 + "ms";
      var badge = o.badge ? '<span class="badge ' + o.badge + '">' + (o.badge === "hot" ? (state.lang === "ar" ? "مطلوب" : "HOT") : (state.lang === "ar" ? "جديد" : "NEW")) + "</span>" : "";
      card.innerHTML =
        '<div class="offer-top">' +
          '<span class="offer-icon" aria-hidden="true">' + o.icon + "</span>" +
          '<div style="min-width:0">' +
            '<div class="offer-name">' + esc(offerName(o)) + "</div>" +
            '<div class="offer-cat">' + esc(offerCat(o)) + netTag(o) + "</div>" +
          "</div>" + badge +
        "</div>" +
        '<div class="offer-nums">' +
          '<div class="offer-num"><span>' + t("payoutLbl") + '</span><b class="pay">' + payoutCell(o) + "</b></div>" +
          '<div class="offer-num"><span>' + t("epcLbl") + "</span><b>" + (o.epc ? esc(money(o.epc, 3, o.currency)) : "-") + "</b></div>" +
          '<div class="offer-num"><span>' + t("crLbl") + "</span><b>" + (o.cr ? esc(fmt(o.cr, 2)) + "%" : "-") + "</b></div>" +
        "</div>" +
        '<div class="offer-foot">' +
          '<button class="btn btn-primary" type="button" data-make="' + o.id + '">' + t("makeLink") + "</button>" +
          '<button class="offer-link" type="button" data-open="' + o.id + '">' + t("openOffer") + "</button>" +
        "</div>";
      grid.appendChild(card);
    });

    grid.querySelectorAll("[data-make]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-make");
        var sel = document.getElementById("genOffer");
        if (sel) sel.value = id;
        document.getElementById("generator").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        setTimeout(function () { buildLink(id); }, reduceMotion ? 0 : 420);
      });
    });
    grid.querySelectorAll("[data-open]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-open");
        window.location.href = "go.html?o=" + encodeURIComponent(id);
      });
    });
  }

  /* ---------- generator ---------- */
  function fillOfferSelect() {
    var sel = document.getElementById("genOffer");
    if (!sel) return;
    sel.innerHTML = "";
    DATA.offers.forEach(function (o) {
      var opt = document.createElement("option");
      opt.value = o.id;
      opt.textContent = offerName(o) + " · " + (o.payoutLabel || money(o.payout, 2, o.currency));
      sel.appendChild(opt);
    });
  }

  /* One rule for the URL: KasbonaLink in data.js builds the network
     tracking URL when the offer has one, and the local preview link
     when it does not. */
  function buildLink(offerId) {
    var sel = document.getElementById("genOffer");
    var id = offerId || (sel && sel.value);
    if (!id) return;
    var link = window.KasbonaLink;
    var offer = link ? link.offerById(id) : null;
    if (!offer) return;
    var subEl = document.getElementById("genSub");
    var url = link.build(offer, subEl ? subEl.value : "");
    var out = document.getElementById("genOut");
    var input = document.getElementById("genLink");
    var note = document.getElementById("genNote");
    if (note) note.textContent = t(link.isLive(offer) ? "genNoteLive" : "genNote");
    if (input) input.value = url;
    if (out) out.hidden = false;
  }

  function setupGenerator() {
    var form = document.getElementById("genForm");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        buildLink();
      });
    }
    /* Keep the sub-id to characters a network will accept, as it is typed. */
    var subInput = document.getElementById("genSub");
    if (subInput) {
      subInput.addEventListener("input", function () {
        var clean = subInput.value.replace(/[^A-Za-z0-9_-]+/g, "");
        if (clean !== subInput.value) subInput.value = clean;
      });
    }

    var copy = document.getElementById("copyBtn");
    if (copy) {
      copy.addEventListener("click", function () {
        var input = document.getElementById("genLink");
        if (!input || !input.value) return;
        var done = function () { showToast(t("copied")); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(input.value).then(done, function () { legacyCopy(input); done(); });
        } else {
          legacyCopy(input); done();
        }
      });
    }
  }

  function legacyCopy(input) {
    input.removeAttribute("readonly");
    input.select();
    input.setSelectionRange(0, input.value.length);
    try { document.execCommand("copy"); } catch (e) { /* ignore */ }
    input.setAttribute("readonly", "readonly");
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 1800);
  }

  /* ---------- top payout by market ---------- */
  function renderBars() {
    var wrap = document.getElementById("bars");
    if (!wrap) return;
    var by = {};
    feed().forEach(function (o) {
      var c = countryOf(o) || "??";
      by[c] = Math.max(by[c] || 0, Number(o.payout) || 0);
    });
    var list = Object.keys(by).map(function (c) { return { cc: c, pay: by[c] }; })
      .sort(function (a, b) { return b.pay - a.pay; }).slice(0, 8);
    var max = list.length ? list[0].pay : 1;
    wrap.innerHTML = "";
    list.forEach(function (d) {
      var col = document.createElement("div");
      col.className = "bar-col";
      var h = Math.max(8, Math.round((d.pay / max) * 100));
      col.innerHTML =
        '<span class="bar-val">' + esc(money(d.pay, 2, currency())) + "</span>" +
        '<div class="bar" style="height:' + h + '%"></div>' +
        '<span class="bar-lbl">' + esc(d.cc) + "</span>";
      wrap.appendChild(col);
    });
  }

  /* ---------- where the offers are ---------- */
  function renderCoverage() {
    var ul = document.getElementById("coverageList");
    if (!ul) return;
    var gulf = 0, west = 0, other = 0;
    feed().forEach(function (o) {
      var c = countryOf(o);
      if (GULF[c]) gulf++; else if (WEST[c]) west++; else other++;
    });
    var rows = [
      { label: t("coverageGulf"), n: gulf },
      { label: t("coverageWest"), n: west },
      { label: t("coverageOther"), n: other }
    ];
    var max = Math.max(gulf, west, other, 1);
    ul.innerHTML = "";
    rows.forEach(function (r) {
      var li = document.createElement("li");
      li.innerHTML =
        '<div class="top-line"><span>' + esc(r.label) + "</span><b>" + r.n + "</b></div>" +
        '<div class="top-track"><div class="top-fill" data-w="' + Math.round((r.n / max) * 100) + '"></div></div>';
      ul.appendChild(li);
    });
    setTimeout(function () {
      ul.querySelectorAll(".top-fill").forEach(function (f) { f.style.width = f.getAttribute("data-w") + "%"; });
    }, reduceMotion ? 0 : 300);
  }

  /* ---------- top offers by payout ---------- */
  function renderTopTable() {
    var body = document.getElementById("topBody");
    if (!body) return;
    var top = feed().slice().sort(function (a, b) {
      return (Number(b.payout) || 0) - (Number(a.payout) || 0);
    }).slice(0, 10);
    body.innerHTML = "";
    top.forEach(function (o) {
      var tr = document.createElement("tr");
      tr.innerHTML =
        "<td>" + esc(offerName(o)) + "</td>" +
        "<td>" + esc(catLabel(o.category)) + "</td>" +
        "<td>" + esc(countryOf(o)) + "</td>" +
        '<td class="pay-cell">' + esc(money(o.payout, 2, o.currency)) + "</td>" +
        '<td><a class="offer-link" href="go/' + encodeURIComponent(o.id) + '/">' + esc(t("linkOpen")) + "</a></td>";
      body.appendChild(tr);
    });
  }

  /* ---------- reveal on scroll ---------- */
  function setupReveal() {
    var items = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });

    var bars = document.getElementById("bars");
    if (bars) {
      var io2 = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { bars.classList.add("in"); io2.unobserve(bars); }
        });
      }, { threshold: 0.3 });
      io2.observe(bars);
    }
  }

  /* ---------- boot ---------- */
  function renderAll() {
    applyStatic();
    renderMini();
    renderStats();
    renderChips();
    renderOffers();
    fillOfferSelect();
    renderBars();
    renderCoverage();
    renderTopTable();
  }

  document.addEventListener("DOMContentLoaded", function () {
    function boot() {
      /* data.json wins when it is reachable: the admin page writes that
         file. data.js stays as the fallback for an offline or missing
         file, so the panel never renders empty. */
      if (window.KASBONA_DATA) DATA = window.KASBONA_DATA;
      renderAll();
      setupGenerator();
      setupReveal();
    }
    if (window.KasbonaFeed) window.KasbonaFeed.load(2500).then(boot, boot);
    else boot();

    var toggle = document.getElementById("langToggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        state.lang = state.lang === "ar" ? "en" : "ar";
        localStorage.setItem("kasbona.lang", state.lang);
        var out = document.getElementById("genOut");
        var hadLink = out && !out.hidden;
        renderAll();
        if (hadLink) buildLink();
      });
    }
  });
})();
