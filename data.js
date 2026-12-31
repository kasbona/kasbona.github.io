/* ------------------------------------------------------------------
   Kasbona data module
   ------------------------------------------------------------------
   Everything the panel shows comes from this one file, so a real feed
   can replace it later without touching the layout.

   To connect a real CPA network feed later, replace KASBONA_DATA with
   an object of the same shape (offers / stats / chart / activity), or
   fetch it and assign it before app.js runs.

   IMPORTANT: the offers, payouts and statistics below are SAMPLE DATA
   for the preview build. They are not real earnings, and the offer
   names are placeholders, not live partner campaigns.
------------------------------------------------------------------ */
window.KASBONA_DATA = {
  demo: true,

  stats: [
    { id: "balance",     value: 48.20, prefix: "$", decimals: 2, delta: "+12.4%" },
    { id: "conversions", value: 1284,  decimals: 0, delta: "+6.1%" },
    { id: "clicks",      value: 3940,  decimals: 0, delta: "+18.7%" },
    { id: "cr",          value: 12.4,  suffix: "%", decimals: 1, delta: "-0.8%", down: true }
  ],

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
      id: "dragon-legend", icon: "🐉", cat: "games", badge: "hot",
      payout: 1.20, epc: 0.084, cr: 9.2,
      ar: { name: "Dragon Legend", cat: "لعبة موبايل", desc: "تسجيل لاعب جديد" },
      en: { name: "Dragon Legend", cat: "Mobile game", desc: "New player sign-up" }
    },
    {
      id: "pocketpay-trial", icon: "💳", cat: "finance", badge: "new",
      payout: 3.40, epc: 0.152, cr: 6.8,
      ar: { name: "PocketPay Trial", cat: "محفظة إلكترونية", desc: "تفعيل حساب جديد" },
      en: { name: "PocketPay Trial", cat: "E-wallet", desc: "New account activation" }
    },
    {
      id: "photo-ai", icon: "🪄", cat: "apps", badge: null,
      payout: 0.85, epc: 0.061, cr: 11.4,
      ar: { name: "Photo AI Studio", cat: "تطبيق صور", desc: "تحميل وفتح التطبيق" },
      en: { name: "Photo AI Studio", cat: "Photo app", desc: "Install and open" }
    },
    {
      id: "fit-tracker", icon: "🏃", cat: "apps", badge: null,
      payout: 1.05, epc: 0.073, cr: 8.9,
      ar: { name: "Fit Tracker Pro", cat: "صحة ورياضة", desc: "تسجيل في التطبيق" },
      en: { name: "Fit Tracker Pro", cat: "Health & fitness", desc: "In-app sign-up" }
    },
    {
      id: "spin-cash", icon: "🎰", cat: "games", badge: "hot",
      payout: 2.10, epc: 0.118, cr: 7.3,
      ar: { name: "Spin & Cash", cat: "لعبة كازينو", desc: "إيداع أول" },
      en: { name: "Spin & Cash", cat: "Casino game", desc: "First deposit" }
    },
    {
      id: "styledrop", icon: "🛍️", cat: "shopping", badge: null,
      payout: 4.20, epc: 0.196, cr: 4.6,
      ar: { name: "StyleDrop Fashion", cat: "تسوق أونلاين", desc: "أول أوردر" },
      en: { name: "StyleDrop Fashion", cat: "Online shopping", desc: "First order" }
    },
    {
      id: "socialboost", icon: "📈", cat: "social", badge: null,
      payout: 0.95, epc: 0.058, cr: 13.1,
      ar: { name: "SocialBoost Pro", cat: "سوشيال ميديا", desc: "تسجيل في الأداة" },
      en: { name: "SocialBoost Pro", cat: "Social media", desc: "Tool sign-up" }
    },
    {
      id: "loan-match", icon: "🏦", cat: "finance", badge: null,
      payout: 5.60, epc: 0.214, cr: 3.4,
      ar: { name: "Loan Match", cat: "خدمات مالية", desc: "استمارة مؤهلة" },
      en: { name: "Loan Match", cat: "Financial services", desc: "Qualified form" }
    },
    {
      id: "quiz-arena", icon: "🧠", cat: "games", badge: "new",
      payout: 0.75, epc: 0.049, cr: 14.8,
      ar: { name: "Quiz Arena", cat: "لعبة أسئلة", desc: "إكمال أول كويز" },
      en: { name: "Quiz Arena", cat: "Quiz game", desc: "Complete first quiz" }
    },
    {
      id: "vpn-shield", icon: "🛡️", cat: "apps", badge: null,
      payout: 1.80, epc: 0.092, cr: 6.2,
      ar: { name: "VPN Shield", cat: "أدوات", desc: "تجربة مجانية" },
      en: { name: "VPN Shield", cat: "Utilities", desc: "Free trial" }
    }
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
    { time: "11:42", offer: "PocketPay Trial",   country: "AE", status: "ok",   payout: 3.40 },
    { time: "11:18", offer: "Dragon Legend",     country: "SA", status: "ok",   payout: 1.20 },
    { time: "10:55", offer: "Spin & Cash",       country: "KW", status: "pend", payout: 2.10 },
    { time: "10:31", offer: "Photo AI Studio",   country: "QA", status: "ok",   payout: 0.85 },
    { time: "09:58", offer: "StyleDrop Fashion", country: "GB", status: "ok",   payout: 4.20 },
    { time: "09:20", offer: "Fit Tracker Pro",   country: "US", status: "ok",   payout: 1.05 },
    { time: "08:47", offer: "Loan Match",        country: "DE", status: "no",   payout: 0 }
  ]
};
