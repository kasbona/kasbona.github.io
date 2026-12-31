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
  "meta": {
    "demo": false,
    "network": "CPAGRIP",
    "currency": "USD",
    "siteOrigin": "https://kasbona.github.io",
    "subIdParam": "s1",
    "subIdMaxLength": 24,
    "feedUpdated": "2026-12-31"
  },
  "categories": [
    {
      "id": "all",
      "ar": "الكل",
      "en": "All"
    },
    {
      "id": "email-zip",
      "ar": "تسجيل إيميل",
      "en": "Email / zip submit"
    },
    {
      "id": "mobile-install",
      "ar": "تثبيت تطبيق",
      "en": "Mobile install"
    },
    {
      "id": "pin-submit",
      "ar": "إدخال رقم سري",
      "en": "PIN submit"
    }
  ],
  "offers": [
    {
      "id": "offer-76148",
      "name": "كل عام وأنتم بخير!",
      "category": "email-zip",
      "payout": 0.23,
      "currency": "USD",
      "countries": [
        "SA"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=76148",
      "epc": 0.043,
      "cr": 15.4,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "اضغط للحصول على هديتك بمناسبة العام الجديد!"
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "اضغط للحصول على هديتك بمناسبة العام الجديد!"
        }
      }
    },
    {
      "id": "offer-74974",
      "name": "احصل على مكافأة عند تسجيل هدفين!",
      "category": "email-zip",
      "payout": 0.17,
      "currency": "USD",
      "countries": [
        "SA"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=74974",
      "epc": 0.035,
      "cr": 17.6,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "أدخل بياناتك الآن لتحظى بفرصة الفوز."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "أدخل بياناتك الآن لتحظى بفرصة الفوز."
        }
      }
    },
    {
      "id": "offer-75751",
      "name": "ابدأ لعب الباكارات الآن!",
      "category": "email-zip",
      "payout": 0.17,
      "currency": "USD",
      "countries": [
        "SA"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=75751",
      "epc": 0.011,
      "cr": 5.6,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "أدخل بياناتك الآن للبدء."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "أدخل بياناتك الآن للبدء."
        }
      }
    },
    {
      "id": "fitness-ai-75817",
      "name": "Fitness AI مرحبًا بك في",
      "category": "email-zip",
      "payout": 2.18,
      "currency": "USD",
      "countries": [
        "SA"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=75817",
      "epc": 0.0,
      "cr": 0.0,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "أسهل طريقة للحفاظ على لياقتك هنا!"
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "أسهل طريقة للحفاظ على لياقتك هنا!"
        }
      }
    },
    {
      "id": "offer-76085",
      "name": "بث فيديو بلا حدود لعملاء موبايلي",
      "category": "pin-submit",
      "payout": 1.26,
      "currency": "USD",
      "countries": [
        "SA"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=76085",
      "epc": 0.0,
      "cr": 0.0,
      "icon": "🔢",
      "badge": null,
      "copy": {
        "en": {
          "cat": "PIN submit",
          "desc": "اشترك الآن برقم جوالك من موبايلي واستمتع بمشاهدة أحدث الفيديوهات مباشرة."
        },
        "ar": {
          "cat": "إدخال رقم سري",
          "desc": "اشترك الآن برقم جوالك من موبايلي واستمتع بمشاهدة أحدث الفيديوهات مباشرة."
        }
      }
    },
    {
      "id": "offer-74975",
      "name": "سجّل هدفين واحصل على عرض!",
      "category": "email-zip",
      "payout": 0.17,
      "currency": "USD",
      "countries": [
        "AE"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=74975",
      "epc": 0.031,
      "cr": 15.4,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "أدخل بياناتك الآن للبدء."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "أدخل بياناتك الآن للبدء."
        }
      }
    },
    {
      "id": "offer-74307",
      "name": "احصل على مكافآت من برنامج مكافآت العملات!",
      "category": "email-zip",
      "payout": 0.21,
      "currency": "USD",
      "countries": [
        "AE"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=74307",
      "epc": 0.017,
      "cr": 6.7,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "أدخل بياناتك الآن للبدء."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "أدخل بياناتك الآن للبدء."
        }
      }
    },
    {
      "id": "offer-74324",
      "name": "سجّل الآن في برنامج مكافآت العملات!",
      "category": "email-zip",
      "payout": 0.21,
      "currency": "USD",
      "countries": [
        "KW"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=74324",
      "epc": 0.0,
      "cr": 0.0,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "أدخل بياناتك الآن لتحصل على مكافآت."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "أدخل بياناتك الآن لتحصل على مكافآت."
        }
      }
    },
    {
      "id": "offer-74139",
      "name": "شارك الآن لتحصل على مكافآت!",
      "category": "email-zip",
      "payout": 0.17,
      "currency": "USD",
      "countries": [
        "QA"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=74139",
      "epc": 0.0,
      "cr": 0.0,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "أدخل معلوماتك الآن للبدء."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "أدخل معلوماتك الآن للبدء."
        }
      }
    },
    {
      "id": "offer-74137",
      "name": "احصل على مكافآت مع صندوق الكنز!",
      "category": "email-zip",
      "payout": 0.17,
      "currency": "USD",
      "countries": [
        "QA"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=74137",
      "epc": 0.0,
      "cr": 0.0,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "أدخل معلوماتك الآن للبدء."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "أدخل معلوماتك الآن للبدء."
        }
      }
    },
    {
      "id": "offer-74305",
      "name": "سجّل الآن في برنامج مكافآت العملات!",
      "category": "email-zip",
      "payout": 0.21,
      "currency": "USD",
      "countries": [
        "BH"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=74305",
      "epc": 0.0,
      "cr": 0.0,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "أدخل بياناتك الآن لتحصل على مكافآت."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "أدخل بياناتك الآن لتحصل على مكافآت."
        }
      }
    },
    {
      "id": "offer-75957",
      "name": "العب أفضل الألعاب!",
      "category": "email-zip",
      "payout": 1.62,
      "currency": "USD",
      "countries": [
        "OM"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=75957",
      "epc": 0.0,
      "cr": 0.0,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "احصل على وصول غير محدود إلى أفضل الألعاب!"
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "احصل على وصول غير محدود إلى أفضل الألعاب!"
        }
      }
    },
    {
      "id": "monopoly-go-75939",
      "name": "Monopoly Go!",
      "category": "email-zip",
      "payout": 3.85,
      "currency": "USD",
      "countries": [
        "US"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=75939",
      "epc": 0.0,
      "cr": 0.0,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "Install and reach board 2 on Monopoly Go!"
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "Install and reach board 2 on Monopoly Go!"
        }
      }
    },
    {
      "id": "get-100-to-spend-at-jersey-m-75134",
      "name": "Get $100 to Spend at Jersey Mikes!",
      "category": "email-zip",
      "payout": 2.73,
      "currency": "USD",
      "countries": [
        "US"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=75134",
      "epc": 0.032,
      "cr": 1.0,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "Enter your information now to get started."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "Enter your information now to get started."
        }
      }
    },
    {
      "id": "get-100-to-spend-on-nike-75218",
      "name": "Get $100 to Spend on Nike!",
      "category": "email-zip",
      "payout": 2.99,
      "currency": "USD",
      "countries": [
        "US"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=75218",
      "epc": 0.0,
      "cr": 0.0,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "Enter your information now for a chance to win."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "Enter your information now for a chance to win."
        }
      }
    },
    {
      "id": "get-rewarded-after-you-spin-73393",
      "name": "Get Rewarded After You Spin the Wheel!",
      "category": "email-zip",
      "payout": 0.47,
      "currency": "USD",
      "countries": [
        "GB"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=73393",
      "epc": 0.041,
      "cr": 7.6,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "Enter your information now get started."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "Enter your information now get started."
        }
      }
    },
    {
      "id": "win-a-750-asda-voucher-76105",
      "name": "Win a £750 Asda Voucher!",
      "category": "email-zip",
      "payout": 1.71,
      "currency": "USD",
      "countries": [
        "GB"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=76105",
      "epc": 0.033,
      "cr": 1.7,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "Complete the quick quiz and enter the prize draw for your chance to win a £750 Asda voucher."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "Complete the quick quiz and enter the prize draw for your chance to win a £750 Asda voucher."
        }
      }
    },
    {
      "id": "get-access-to-your-bonus-now-72069",
      "name": "Get access to your Bonus Now!",
      "category": "email-zip",
      "payout": 0.49,
      "currency": "USD",
      "countries": [
        "CA"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=72069",
      "epc": 0.178,
      "cr": 30.8,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "Enter your information now for a chance to win."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "Enter your information now for a chance to win."
        }
      }
    },
    {
      "id": "install-and-access-the-lates-39689",
      "name": "Install and Access the Latest Opera GX!",
      "category": "email-zip",
      "payout": 2.39,
      "currency": "USD",
      "countries": [
        "CA"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=39689",
      "epc": 0.07,
      "cr": 2.5,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "Download now to get started."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "Download now to get started."
        }
      }
    },
    {
      "id": "see-whats-in-your-treasure-b-71848",
      "name": "See whats in your Treasure Box!",
      "category": "email-zip",
      "payout": 0.47,
      "currency": "USD",
      "countries": [
        "AU"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=71848",
      "epc": 0.155,
      "cr": 28.1,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "Enter your information now for a chance to win."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "Enter your information now for a chance to win."
        }
      }
    },
    {
      "id": "sign-up-for-freecash-76197",
      "name": "Sign Up for Freecash!",
      "category": "email-zip",
      "payout": 17.11,
      "currency": "USD",
      "countries": [
        "AU"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=76197",
      "epc": 0.0,
      "cr": 0.0,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "SignUp in Freecash play games and make your first purchase of 1$!"
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "SignUp in Freecash play games and make your first purchase of 1$!"
        }
      }
    },
    {
      "id": "gewinnspiel-chance-ps5-gta-v-76088",
      "name": "Gewinnspiel Chance PS5 GTA VI",
      "category": "email-zip",
      "payout": 3.16,
      "currency": "USD",
      "countries": [
        "DE"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=76088",
      "epc": 0.218,
      "cr": 5.9,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "Nimm am Gewinnspiel teil und sichere dir deine Chance auf eine PS5 GTA VI."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "Nimm am Gewinnspiel teil und sichere dir deine Chance auf eine PS5 GTA VI."
        }
      }
    },
    {
      "id": "protegez-vous-en-ligne-avec-76071",
      "name": "Protégez-vous en ligne avec Avast One",
      "category": "mobile-install",
      "payout": 1.19,
      "currency": "USD",
      "countries": [
        "FR"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=76071",
      "epc": 0.11,
      "cr": 7.9,
      "icon": "📱",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Mobile install",
          "desc": "Protégez vos appareils et votre vie privée en ligne avec Avast One : une protection antivirus complète."
        },
        "ar": {
          "cat": "تثبيت تطبيق",
          "desc": "Protégez vos appareils et votre vie privée en ligne avec Avast One : une protection antivirus complète."
        }
      }
    },
    {
      "id": "obten-proteccion-con-avast-o-76065",
      "name": "Obtén protección con Avast One",
      "category": "mobile-install",
      "payout": 0.68,
      "currency": "USD",
      "countries": [
        "ES"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=76065",
      "epc": 0.071,
      "cr": 8.9,
      "icon": "📱",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Mobile install",
          "desc": "¡Instala el antivirus Avast y mantente totalmente protegido en línea!"
        },
        "ar": {
          "cat": "تثبيت تطبيق",
          "desc": "¡Instala el antivirus Avast y mantente totalmente protegido en línea!"
        }
      }
    }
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
