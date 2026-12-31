/* ------------------------------------------------------------------
   Kasbona data module  ·  the one file a real feed replaces
   ------------------------------------------------------------------
   The offers below use the shape a CPA network export actually has:
   id, name, category, payout, currency, countries, trackingUrl.
   Everything else on the cards is presentation layered on top.

   GOING LIVE WITH A REAL FEED = replace the `offers` array in this
   file, set meta.demo to false, and keep the link helpers at the
   bottom. Nothing else needs a rebuild: the panel renders whatever is
   in here, the link generator builds the network tracking URL with the
   sub-id, and go.html redirects to it.

   trackingUrl
     The network's click URL for one offer, for example
       https://track.example-network.com/click.php?lp=1&s1={sub_id}
     {sub_id} is replaced with the publisher's sub-id. If the URL has no
     placeholder, the sub-id is appended as the query parameter named in
     meta.subIdParam. Leave it as "" while an offer has no real network
     URL: generated links then stay on this domain, which is what the
     preview build does.

     Only the sub-id placeholder is filled here. Any other macro the
     network uses ({click_id}, {country}, ...) has to be resolved in the
     URL the feed hands over.

   IMPORTANT: while meta.demo is true, every offer, payout and figure in
   this file is sample data for the preview build. They are not real
   earnings, and the offer names are placeholders, not live campaigns.
------------------------------------------------------------------ */
window.KASBONA_DATA = {
  meta: {
    demo: true,
    network: "CPAGRIP",
    currency: "USD",
    siteOrigin: "https://kasbona.github.io",
    subIdParam: "s1",
    subIdMaxLength: 24,
    feedUpdated: "2026-12-31"
  },

  categories: [
    { id: "all",      ar: "الكل",        en: "All" },
    { id: "games",    ar: "ألعاب",       en: "Games" },
    { id: "apps",     ar: "تطبيقات",     en: "Apps" },
    { id: "finance",  ar: "مالية",       en: "Finance" },
    { id: "social",   ar: "سوشيال",      en: "Social" },
    { id: "shopping", ar: "تسوق",        en: "Shopping" }
  ],

  offers: [
    {
      id: "dragon-legend",
      name: "Dragon Legend",
      category: "games",
      payout: 1.20,
      currency: "USD",
      countries: ["SA", "AE", "KW", "QA", "OM"],
      trackingUrl: "",
      epc: 0.084,
      cr: 9.2,
      icon: "🐉",
      badge: "hot",
      copy: {
        en: { cat: "Mobile game", desc: "New player sign-up" },
        ar: { name: "Dragon Legend", cat: "لعبة موبايل", desc: "تسجيل لاعب جديد" }
      }
    },
    {
      id: "pocketpay-trial",
      name: "PocketPay Trial",
      category: "finance",
      payout: 3.40,
      currency: "USD",
      countries: ["SA", "AE", "QA", "US", "GB"],
      trackingUrl: "",
      epc: 0.152,
      cr: 6.8,
      icon: "💳",
      badge: "new",
      copy: {
        en: { cat: "E-wallet", desc: "New account activation" },
        ar: { name: "PocketPay Trial", cat: "محفظة إلكترونية", desc: "تفعيل حساب جديد" }
      }
    },
    {
      id: "photo-ai",
      name: "Photo AI Studio",
      category: "apps",
      payout: 0.85,
      currency: "USD",
      countries: ["SA", "AE", "KW", "BH", "US", "GB", "DE"],
      trackingUrl: "",
      epc: 0.061,
      cr: 11.4,
      icon: "🪄",
      badge: null,
      copy: {
        en: { cat: "Photo app", desc: "Install and open" },
        ar: { name: "Photo AI Studio", cat: "تطبيق صور", desc: "تحميل وفتح التطبيق" }
      }
    },
    {
      id: "fit-tracker",
      name: "Fit Tracker Pro",
      category: "apps",
      payout: 1.05,
      currency: "USD",
      countries: ["AE", "KW", "QA", "US", "DE"],
      trackingUrl: "",
      epc: 0.073,
      cr: 8.9,
      icon: "🏃",
      badge: null,
      copy: {
        en: { cat: "Health & fitness", desc: "In-app sign-up" },
        ar: { name: "Fit Tracker Pro", cat: "صحة ورياضة", desc: "تسجيل في التطبيق" }
      }
    },
    {
      id: "spin-cash",
      name: "Spin & Cash",
      category: "games",
      payout: 2.10,
      currency: "USD",
      countries: ["SA", "KW", "QA", "OM", "BH"],
      trackingUrl: "",
      epc: 0.118,
      cr: 7.3,
      icon: "🎰",
      badge: "hot",
      copy: {
        en: { cat: "Casino game", desc: "First deposit" },
        ar: { name: "Spin & Cash", cat: "لعبة كازينو", desc: "إيداع أول" }
      }
    },
    {
      id: "styledrop",
      name: "StyleDrop Fashion",
      category: "shopping",
      payout: 4.20,
      currency: "USD",
      countries: ["SA", "AE", "GB", "US", "DE"],
      trackingUrl: "",
      epc: 0.196,
      cr: 4.6,
      icon: "🛍️",
      badge: null,
      copy: {
        en: { cat: "Online shopping", desc: "First order" },
        ar: { name: "StyleDrop Fashion", cat: "تسوق أونلاين", desc: "أول أوردر" }
      }
    },
    {
      id: "socialboost",
      name: "SocialBoost Pro",
      category: "social",
      payout: 0.95,
      currency: "USD",
      countries: ["SA", "AE", "KW", "QA", "US", "GB"],
      trackingUrl: "",
      epc: 0.058,
      cr: 13.1,
      icon: "📈",
      badge: null,
      copy: {
        en: { cat: "Social media", desc: "Tool sign-up" },
        ar: { name: "SocialBoost Pro", cat: "سوشيال ميديا", desc: "تسجيل في الأداة" }
      }
    },
    {
      id: "loan-match",
      name: "Loan Match",
      category: "finance",
      payout: 5.60,
      currency: "USD",
      countries: ["US", "GB", "DE"],
      trackingUrl: "",
      epc: 0.214,
      cr: 3.4,
      icon: "🏦",
      badge: null,
      copy: {
        en: { cat: "Financial services", desc: "Qualified form" },
        ar: { name: "Loan Match", cat: "خدمات مالية", desc: "استمارة مؤهلة" }
      }
    },
    {
      id: "quiz-arena",
      name: "Quiz Arena",
      category: "games",
      payout: 0.75,
      currency: "USD",
      countries: ["SA", "AE", "KW", "QA", "BH", "OM"],
      trackingUrl: "",
      epc: 0.049,
      cr: 14.8,
      icon: "🧠",
      badge: "new",
      copy: {
        en: { cat: "Quiz game", desc: "Complete first quiz" },
        ar: { name: "Quiz Arena", cat: "لعبة أسئلة", desc: "إكمال أول كويز" }
      }
    },
    {
      id: "vpn-shield",
      name: "VPN Shield",
      category: "apps",
      payout: 1.80,
      currency: "USD",
      countries: ["SA", "AE", "US", "GB", "DE"],
      trackingUrl: "",
      epc: 0.092,
      cr: 6.2,
      icon: "🛡️",
      badge: null,
      copy: {
        en: { cat: "Utilities", desc: "Free trial" },
        ar: { name: "VPN Shield", cat: "أدوات", desc: "تجربة مجانية" }
      }
    }
  ],

  stats: [
    { id: "balance",     value: 48.20, prefix: "$", decimals: 2, delta: "+12.4%" },
    { id: "conversions", value: 1284,  decimals: 0, delta: "+6.1%" },
    { id: "clicks",      value: 3940,  decimals: 0, delta: "+18.7%" },
    { id: "cr",          value: 12.4,  suffix: "%", decimals: 1, delta: "-0.8%", down: true }
  ],

  chart: [
    { ar: "السبت",    en: "Sat", clicks: 402 },
    { ar: "الأحد",    en: "Sun", clicks: 486 },
    { ar: "الاتنين",  en: "Mon", clicks: 451 },
    { ar: "التلات",   en: "Tue", clicks: 592 },
    { ar: "الأربع",   en: "Wed", clicks: 548 },
    { ar: "الخميس",   en: "Thu", clicks: 663 },
    { ar: "الجمعة",   en: "Fri", clicks: 701 }
  ],

  activity: [
    { time: "11:42", offer: "PocketPay Trial",   country: "AE", status: "ok",   payout: 3.40, currency: "USD" },
    { time: "11:18", offer: "Dragon Legend",     country: "SA", status: "ok",   payout: 1.20, currency: "USD" },
    { time: "10:55", offer: "Spin & Cash",       country: "KW", status: "pend", payout: 2.10, currency: "USD" },
    { time: "10:31", offer: "Photo AI Studio",   country: "QA", status: "ok",   payout: 0.85, currency: "USD" },
    { time: "09:58", offer: "StyleDrop Fashion", country: "GB", status: "ok",   payout: 4.20, currency: "USD" },
    { time: "09:20", offer: "Fit Tracker Pro",   country: "US", status: "ok",   payout: 1.05, currency: "USD" },
    { time: "08:47", offer: "Loan Match",        country: "DE", status: "no",   payout: 0,    currency: "USD" }
  ]
};

/* ------------------------------------------------------------------
   Link helpers  ·  keep these when you swap the feed
   ------------------------------------------------------------------
   Both the panel (app.js) and go.html load this file, so the rule for
   turning an offer plus a sub-id into a URL lives in exactly one place.
   They read window.KASBONA_DATA at call time, so offers coming from
   data.json are used without any extra wiring.
------------------------------------------------------------------ */
window.KasbonaLink = (function () {
  "use strict";

  function data() { return window.KASBONA_DATA || {}; }
  function meta() { return data().meta || {}; }

  /* A sub-id goes into someone else's URL, so keep it to a safe,
     predictable alphabet: letters, digits, dash and underscore. */
  function sanitizeSub(value) {
    var max = meta().subIdMaxLength || 24;
    var s = String(value == null ? "" : value).replace(/[^A-Za-z0-9_-]+/g, "");
    s = s.replace(/^[-_]+/, "").replace(/[-_]+$/, "");
    return s.slice(0, max);
  }

  function offerById(id) {
    var list = data().offers || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function isLive(offer) {
    return !!(offer && typeof offer.trackingUrl === "string" && /^https?:\/\//i.test(offer.trackingUrl.trim()));
  }

  /* Drop a query parameter whose value is still a {placeholder}, so an
     empty sub-id does not leave "?s1=" hanging on the network URL. */
  function dropPlaceholderParam(url) {
    return url.replace(/[?&][A-Za-z0-9_.-]+=\{[^}]*\}/, "");
  }

  function build(offer, sub) {
    if (!offer) return "";
    var s = sanitizeSub(sub);
    var param = meta().subIdParam || "s1";

    if (!isLive(offer)) {
      return (meta().siteOrigin || "") + "/go.html?o=" + encodeURIComponent(offer.id) +
        (s ? "&s=" + encodeURIComponent(s) : "");
    }

    var url = offer.trackingUrl.trim();
    var token = /\{(?:sub_?id|subid|sub)\}/i;

    if (token.test(url)) {
      url = s ? url.replace(token, encodeURIComponent(s)) : dropPlaceholderParam(url);
    } else if (s) {
      url += (url.indexOf("?") === -1 ? "?" : "&") + param + "=" + encodeURIComponent(s);
    }
    return url;
  }

  return { sanitizeSub: sanitizeSub, offerById: offerById, isLive: isLive, build: build };
})();

/* ------------------------------------------------------------------
   Feed loader
   ------------------------------------------------------------------
   data.json is the live copy of the offers: the admin page writes it
   and the panel reads it. The object above is the fallback, used when
   that request fails, so the site still renders with no network, and
   before the first save from the admin page.
------------------------------------------------------------------ */
window.KasbonaFeed = (function () {
  "use strict";

  var SOURCE = "data.json";

  function valid(json) {
    return !!(json && typeof json === "object" && Object.prototype.toString.call(json.offers) === "[object Array]");
  }

  function load(timeoutMs) {
    var base = window.KASBONA_DATA || {};
    if (typeof window.fetch !== "function") return Promise.resolve(base);

    var controller = typeof window.AbortController === "function" ? new window.AbortController() : null;
    var timer = setTimeout(function () { if (controller) controller.abort(); }, timeoutMs || 2500);

    return window.fetch(SOURCE + "?t=" + Date.now(), {
      cache: "no-store",
      signal: controller ? controller.signal : undefined
    }).then(function (res) {
      clearTimeout(timer);
      return res.ok ? res.json() : null;
    }).then(function (json) {
      if (!valid(json)) return base;
      var merged = {};
      Object.keys(base).forEach(function (k) { merged[k] = base[k]; });
      Object.keys(json).forEach(function (k) { merged[k] = json[k]; });
      if (!merged.meta) merged.meta = base.meta || {};
      window.KASBONA_DATA = merged;
      return merged;
    }).catch(function () {
      clearTimeout(timer);
      return base;
    });
  }

  return { load: load, source: SOURCE };
})();
