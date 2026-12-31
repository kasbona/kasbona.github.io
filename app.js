/* Kasbona panel · rendering, language toggle, motion. Plain JS, no dependencies. */
(function () {
  "use strict";

  var DATA = window.KASBONA_DATA || { offers: [], stats: [], chart: [], activity: [], categories: [] };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var I18N = {
    en: {
      lang: "en",
      title: "Kasbona | CPA Offers, Smart Links & Affiliate Stats",
      desc: "Kasbona is an affiliate panel for publishers in the Gulf, the US and Europe: curated CPA offers, smart links with sub-ids, and clear click, conversion and payout stats.",
      brand: "Kasbona",
      brandSub: "Affiliate panel",
      demoPill: "Preview build",
      heroEyebrow: "Affiliate panel",
      heroTitle: "High-paying offers, smart links, and stats that make sense",
      heroLede: "Kasbona puts curated CPA offers, one-click smart links and a clean stats dashboard in one fast panel built for mobile. Pick an offer, tag your traffic, and see exactly what converts.",
      ctaOffers: "Browse offers",
      ctaLink: "Build a link",
      todayLabel: "Today's activity",
      demoTag: "Sample data",
      miniClicks: "Clicks",
      miniConversions: "Conversions",
      miniEarn: "Payout",
      statsTitle: "Performance",
      stat_balance: "Balance",
      stat_conversions: "Conversions",
      stat_clicks: "Clicks",
      stat_cr: "Conversion rate",
      offersTitle: "Featured offers",
      offersSub: "Sample listings while partner accounts are being verified. Filter by vertical to find what fits your traffic.",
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
      chartTitle: "Clicks, last 7 days",
      ringTitle: "Conversion rate",
      actTitle: "Recent conversions",
      thTime: "Time",
      thOffer: "Offer",
      thCountry: "Geo",
      thStatus: "Status",
      thPayout: "Payout",
      st_ok: "Approved",
      st_pend: "Pending",
      st_no: "Declined",
      makeLink: "Get link",
      openOffer: "Details",
      footBrand: "Kasbona",
      footAbout: "About",
      footPrivacy: "Privacy",
      footTerms: "Terms",
      footOffers: "Offers",
      footNote: "Preview build. Offer listings and figures on this page are placeholders, not real earnings.",
      payoutLbl: "Payout",
      epcLbl: "EPC",
      crLbl: "CR"
    },
    ar: {
      lang: "ar",
      title: "كسبونة | عروض CPA وروابط ذكية وإحصائيات",
      desc: "كسبونة لوحة تسويق بالعمولة: عروض CPA مختارة، روابط ذكية بأسماء فرعية، وإحصائيات نقرات وتحويلات وعمولات.",
      brand: "كسبونة",
      brandSub: "لوحة العمولة",
      demoPill: "نسخة تجريبية",
      heroEyebrow: "لوحة الناشرين",
      heroTitle: "عروض عالية، روابط ذكية، وأرقام واضحة",
      heroLede: "كسبونة تجمع عروض CPA مختارة ومولّد روابط ذكي ولوحة إحصائيات نظيفة في صفحة واحدة سريعة تعمل على الموبايل. اختر العرض، ضع اسمًا فرعيًا لحركتك، وشاهد ما يتحول.",
      ctaOffers: "تصفح العروض",
      ctaLink: "أنشئ رابطًا",
      todayLabel: "نشاط اليوم",
      demoTag: "بيانات تجريبية",
      miniClicks: "نقرات",
      miniConversions: "تحويلات",
      miniEarn: "العمولة",
      statsTitle: "الأداء",
      stat_balance: "الرصيد",
      stat_conversions: "التحويلات",
      stat_clicks: "النقرات",
      stat_cr: "نسبة التحويل",
      offersTitle: "عروض مختارة",
      offersSub: "عروض تجريبية حتى يتم تفعيل حسابات الشبكة. اختر المجال المناسب لحركتك.",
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
      chartTitle: "النقرات، آخر 7 أيام",
      ringTitle: "نسبة التحويل",
      actTitle: "أحدث التحويلات",
      thTime: "الوقت",
      thOffer: "العرض",
      thCountry: "الدولة",
      thStatus: "الحالة",
      thPayout: "العمولة",
      st_ok: "مقبول",
      st_pend: "معلق",
      st_no: "مرفوض",
      makeLink: "احصل على الرابط",
      openOffer: "التفاصيل",
      footBrand: "كسبونة",
      footAbout: "عن الموقع",
      footPrivacy: "الخصوصية",
      footTerms: "الشروط",
      footOffers: "العروض",
      footNote: "نسخة تجريبية. العروض والأرقام في هذه الصفحة نماذج وليست أرباحًا حقيقية.",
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
  function renderStats() {
    var grid = document.getElementById("statGrid");
    if (!grid) return;
    grid.innerHTML = "";
    DATA.stats.forEach(function (s, i) {
      var card = document.createElement("div");
      card.className = "stat-card";
      var label = t("stat_" + s.id);
      var prefix = s.prefix || "";
      var suffix = s.suffix || "";
      card.innerHTML =
        '<span class="stat-label">' + label + "</span>" +
        '<div class="stat-value" data-count="' + s.value + '" data-decimals="' + (s.decimals || 0) + '"' +
        ' data-prefix="' + prefix + '" data-suffix="' + suffix + '">' +
        prefix + fmt(0, s.decimals) + suffix + "</div>" +
        '<div class="stat-delta' + (s.down ? " down" : "") + '">' +
        '<span aria-hidden="true">' + (s.down ? "▼" : "▲") + '</span>' +
        '<span dir="ltr">' + s.delta + "</span></div>";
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
            '<div class="offer-name">' + offerName(o) + "</div>" +
            '<div class="offer-cat">' + offerCat(o) + "</div>" +
          "</div>" + badge +
        "</div>" +
        '<div class="offer-nums">' +
          '<div class="offer-num"><span>' + t("payoutLbl") + '</span><b class="pay">' + money(o.payout, 2, o.currency) + "</b></div>" +
          '<div class="offer-num"><span>' + t("epcLbl") + "</span><b>" + money(o.epc, 3, o.currency) + "</b></div>" +
          '<div class="offer-num"><span>' + t("crLbl") + "</span><b>" + fmt(o.cr, 1) + "%</b></div>" +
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
      opt.textContent = offerName(o) + " · " + money(o.payout, 2, o.currency);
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

  /* ---------- chart ---------- */
  function renderBars() {
    var wrap = document.getElementById("bars");
    if (!wrap) return;
    var max = Math.max.apply(null, DATA.chart.map(function (d) { return d.clicks; }));
    wrap.innerHTML = "";
    DATA.chart.forEach(function (d) {
      var col = document.createElement("div");
      col.className = "bar-col";
      var h = Math.round((d.clicks / max) * 100);
      col.innerHTML =
        '<span class="bar-val">' + fmt(d.clicks, 0) + "</span>" +
        '<div class="bar" style="height:' + h + '%"></div>' +
        '<span class="bar-lbl">' + pick(d) + "</span>";
      wrap.appendChild(col);
    });
  }

  function renderRing() {
    var crStat = DATA.stats.filter(function (s) { return s.id === "cr"; })[0];
    var pct = crStat ? crStat.value : 0;
    var ring = document.getElementById("ringFg");
    var val = document.getElementById("ringVal");
    if (val) val.textContent = fmt(pct, 1) + "%";
    if (!ring) return;
    var circ = 2 * Math.PI * 50;
    ring.style.strokeDasharray = circ;
    var target = circ * (1 - pct / 100);
    if (reduceMotion) { ring.style.strokeDashoffset = target; return; }
    ring.style.strokeDashoffset = circ;
    setTimeout(function () { ring.style.strokeDashoffset = target; }, 220);
  }

  function renderTopOffers() {
    var ul = document.getElementById("topOffers");
    if (!ul) return;
    var top = DATA.offers.filter(function (o) { return o.epc; })
      .sort(function (a, b) { return (b.epc || 0) - (a.epc || 0); }).slice(0, 3);
    var max = top.length ? top[0].epc : 1;
    ul.innerHTML = "";
    top.forEach(function (o) {
      var li = document.createElement("li");
      li.innerHTML =
        '<div class="top-line"><span>' + offerName(o) + "</span><b>" + money(o.epc, 3, o.currency) + "</b></div>" +
        '<div class="top-track"><div class="top-fill" data-w="' + Math.round((o.epc / max) * 100) + '"></div></div>';
      ul.appendChild(li);
    });
    setTimeout(function () {
      ul.querySelectorAll(".top-fill").forEach(function (f) {
        f.style.width = f.getAttribute("data-w") + "%";
      });
    }, reduceMotion ? 0 : 300);
  }

  /* ---------- activity ---------- */
  function renderActivity() {
    var body = document.getElementById("actBody");
    if (!body) return;
    body.innerHTML = "";
    DATA.activity.forEach(function (r) {
      var tr = document.createElement("tr");
      tr.innerHTML =
        "<td>" + r.time + "</td>" +
        "<td>" + r.offer + "</td>" +
        "<td>" + r.country + "</td>" +
        '<td><span class="st ' + r.status + '">' + t("st_" + r.status) + "</span></td>" +
        '<td class="pay-cell' + (r.payout ? "" : " zero") + '">' + (r.payout ? money(r.payout, 2, r.currency) : "-") + "</td>";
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
    renderStats();
    renderChips();
    renderOffers();
    fillOfferSelect();
    renderBars();
    renderRing();
    renderTopOffers();
    renderActivity();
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
