/* ------------------------------------------------------------------
   Kasbona data module  ·  the one file a real feed replaces
   ------------------------------------------------------------------
   The offers below use the shape a real network export actually has:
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
    },
    {
      "id": "shopping",
      "ar": "تسوق",
      "en": "Shopping"
    },
    {
      "id": "travel",
      "ar": "سفر",
      "en": "Travel"
    }
  ],
  "offers": [
    {
      "id": "offer-76148",
      "name": "كل عام وأنتم بخير!",
      "category": "email-zip",
      "payout": 0.23,
      "currency": "USD",
      "network": "CPAGRIP",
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
      "network": "CPAGRIP",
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
      "id": "offer-74975",
      "name": "سجّل هدفين واحصل على عرض!",
      "category": "email-zip",
      "payout": 0.17,
      "currency": "USD",
      "network": "CPAGRIP",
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
      "network": "CPAGRIP",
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
      "id": "offer-75751",
      "name": "ابدأ لعب الباكارات الآن!",
      "category": "email-zip",
      "payout": 0.17,
      "currency": "USD",
      "network": "CPAGRIP",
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
      "id": "i-migliori-titoli-su-audible-76014",
      "name": "I migliori titoli su Audible!",
      "category": "email-zip",
      "payout": 6.84,
      "currency": "USD",
      "network": "CPAGRIP",
      "countries": [
        "IT"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=76014",
      "epc": 0.271,
      "cr": 3.4,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "Offerta a tempo limitato! Abbonati direttamente ad Audible a soli 099 €!"
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "Offerta a tempo limitato! Abbonati direttamente ad Audible a soli 099 €!"
        }
      }
    },
    {
      "id": "gewinnspiel-chance-ps5-gta-v-76088",
      "name": "Gewinnspiel Chance PS5 GTA VI",
      "category": "email-zip",
      "payout": 3.16,
      "currency": "USD",
      "network": "CPAGRIP",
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
      "id": "get-access-to-your-bonus-now-72069",
      "name": "Get access to your Bonus Now!",
      "category": "email-zip",
      "payout": 0.49,
      "currency": "USD",
      "network": "CPAGRIP",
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
      "id": "volledige-online-bescherming-76075",
      "name": "Volledige online bescherming",
      "category": "mobile-install",
      "payout": 1.19,
      "currency": "USD",
      "network": "CPAGRIP",
      "countries": [
        "BE"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=76075",
      "epc": 0.163,
      "cr": 11.6,
      "icon": "📱",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Mobile install",
          "desc": "Installeer Avast-antivirus en blijf volledig beschermd online!"
        },
        "ar": {
          "cat": "تثبيت تطبيق",
          "desc": "Installeer Avast-antivirus en blijf volledig beschermd online!"
        }
      }
    },
    {
      "id": "see-whats-in-your-treasure-b-71848",
      "name": "See whats in your Treasure Box!",
      "category": "email-zip",
      "payout": 0.47,
      "currency": "USD",
      "network": "CPAGRIP",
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
      "id": "jetzt-ihre-mystery-box-anseh-70955",
      "name": "Jetzt Ihre Mystery Box ansehen!",
      "category": "email-zip",
      "payout": 0.25,
      "currency": "USD",
      "network": "CPAGRIP",
      "countries": [
        "CH"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=70955",
      "epc": 0.138,
      "cr": 45.8,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "Gib jetzt deine Daten ein und gewinne."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "Gib jetzt deine Daten ein und gewinne."
        }
      }
    },
    {
      "id": "alt-i-ett-beskyttelse-pa-net-76067",
      "name": "Alt-i-ett-beskyttelse på nett",
      "category": "mobile-install",
      "payout": 0.68,
      "currency": "USD",
      "network": "CPAGRIP",
      "countries": [
        "NO"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=76067",
      "epc": 0.114,
      "cr": 14.3,
      "icon": "📱",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Mobile install",
          "desc": "Installer Avast antivirus og hold deg fullstendig beskyttet på nettet!"
        },
        "ar": {
          "cat": "تثبيت تطبيق",
          "desc": "Installer Avast antivirus og hold deg fullstendig beskyttet på nettet!"
        }
      }
    },
    {
      "id": "protegez-vous-en-ligne-avec-76071",
      "name": "Protégez-vous en ligne avec Avast One",
      "category": "mobile-install",
      "payout": 1.19,
      "currency": "USD",
      "network": "CPAGRIP",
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
      "id": "happy-new-year-76172",
      "name": "Happy New Year!",
      "category": "email-zip",
      "payout": 0.43,
      "currency": "USD",
      "network": "CPAGRIP",
      "countries": [
        "AU"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=76172",
      "epc": 0.094,
      "cr": 18.8,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "Click to claim your New Year treasure!"
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "Click to claim your New Year treasure!"
        }
      }
    },
    {
      "id": "kaffa-skydd-med-avast-one-76064",
      "name": "kaffa skydd med Avast One",
      "category": "mobile-install",
      "payout": 1.19,
      "currency": "USD",
      "network": "CPAGRIP",
      "countries": [
        "SE"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=76064",
      "epc": 0.088,
      "cr": 6.3,
      "icon": "📱",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Mobile install",
          "desc": "Installera Avast antivirus och håll dig helt skyddad online!"
        },
        "ar": {
          "cat": "تثبيت تطبيق",
          "desc": "Installera Avast antivirus och håll dig helt skyddad online!"
        }
      }
    },
    {
      "id": "get-the-latest-gaming-browse-39688",
      "name": "Get the Latest Gaming Browser Now!",
      "category": "email-zip",
      "payout": 1.76,
      "currency": "USD",
      "network": "CPAGRIP",
      "countries": [
        "AU"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=39688",
      "epc": 0.075,
      "cr": 3.7,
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
      "id": "obten-proteccion-con-avast-o-76065",
      "name": "Obtén protección con Avast One",
      "category": "mobile-install",
      "payout": 0.68,
      "currency": "USD",
      "network": "CPAGRIP",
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
    },
    {
      "id": "install-and-access-the-lates-39689",
      "name": "Install and Access the Latest Opera GX!",
      "category": "email-zip",
      "payout": 2.39,
      "currency": "USD",
      "network": "CPAGRIP",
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
      "id": "jetzt-fur-coin-rewards-anmel-74337",
      "name": "Jetzt für Coin Rewards anmelden!",
      "category": "email-zip",
      "payout": 0.22,
      "currency": "USD",
      "network": "CPAGRIP",
      "countries": [
        "CH"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=74337",
      "epc": 0.06,
      "cr": 22.2,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "Geben Sie jetzt Ihre Daten ein und erhalten Sie Ihre Belohnung."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "Geben Sie jetzt Ihre Daten ein und erhalten Sie Ihre Belohnung."
        }
      }
    },
    {
      "id": "get-the-best-rewards-with-ta-73706",
      "name": "Get the Best Rewards With Tap Rewards!",
      "category": "email-zip",
      "payout": 0.43,
      "currency": "USD",
      "network": "CPAGRIP",
      "countries": [
        "AU"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=73706",
      "epc": 0.056,
      "cr": 11.1,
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
      "id": "procurez-vous-votre-boite-my-70907",
      "name": "Procurez-vous votre Boîte Mystère !",
      "category": "email-zip",
      "payout": 0.26,
      "currency": "USD",
      "network": "CPAGRIP",
      "countries": [
        "FR"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=70907",
      "epc": 0.053,
      "cr": 17.4,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "Saisissez vos informations maintenant pour avoir une chance de gagner."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "Saisissez vos informations maintenant pour avoir une chance de gagner."
        }
      }
    },
    {
      "id": "protezione-tutto-in-uno-onli-76070",
      "name": "Protezione tutto in uno online",
      "category": "mobile-install",
      "payout": 0.51,
      "currency": "USD",
      "network": "CPAGRIP",
      "countries": [
        "IT"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=76070",
      "epc": 0.047,
      "cr": 7.9,
      "icon": "📱",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Mobile install",
          "desc": "Installa l'antivirus Avast e rimani completamente protetto online!"
        },
        "ar": {
          "cat": "تثبيت تطبيق",
          "desc": "Installa l'antivirus Avast e rimani completamente protetto online!"
        }
      }
    },
    {
      "id": "repondez-a-des-sondages-sur-74870",
      "name": "Répondez à des sondages sur King Opinion !",
      "category": "pin-submit",
      "payout": 1.24,
      "currency": "USD",
      "network": "CPAGRIP",
      "countries": [
        "FR"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=74870",
      "epc": 0.046,
      "cr": 3.2,
      "icon": "🔢",
      "badge": null,
      "copy": {
        "en": {
          "cat": "PIN submit",
          "desc": "Saisissez vos informations dès maintenant pour être récompensé."
        },
        "ar": {
          "cat": "إدخال رقم سري",
          "desc": "Saisissez vos informations dès maintenant pour être récompensé."
        }
      }
    },
    {
      "id": "verifieer-uw-identiteit-om-a-75523",
      "name": "Verifieer uw identiteit om aan de slag te gaan!",
      "category": "pin-submit",
      "payout": 0.86,
      "currency": "USD",
      "network": "CPAGRIP",
      "countries": [
        "NL"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=75523",
      "epc": 0.045,
      "cr": 4.5,
      "icon": "🔢",
      "badge": null,
      "copy": {
        "en": {
          "cat": "PIN submit",
          "desc": "Vul nu uw gegevens in en maak kans om te winnen."
        },
        "ar": {
          "cat": "إدخال رقم سري",
          "desc": "Vul nu uw gegevens in en maak kans om te winnen."
        }
      }
    },
    {
      "id": "bekijk-nu-wat-er-in-je-schat-71970",
      "name": "Bekijk nu wat er in je schatkist zit!",
      "category": "email-zip",
      "payout": 0.21,
      "currency": "USD",
      "network": "CPAGRIP",
      "countries": [
        "NL"
      ],
      "trackingUrl": "https://www.cpagrip.com/show.php?l=0&u=2571846&id=71970",
      "epc": 0.043,
      "cr": 17.2,
      "icon": "✉️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Email / zip submit",
          "desc": "Voer nu je gegevens in om kans te maken om te winnen."
        },
        "ar": {
          "cat": "تسجيل إيميل",
          "desc": "Voer nu je gegevens in om kans te maken om te winnen."
        }
      }
    },
    {
      "id": "eyewa-admitad",
      "name": "Eyewa",
      "category": "shopping",
      "payout": null,
      "currency": "USD",
      "network": "Admitad",
      "subIdParam": "subid",
      "countries": [
        "AE",
        "SA",
        "KW",
        "QA",
        "OM"
      ],
      "trackingUrl": "https://dorinebeaumont.com/g/5brfq9vg0i134cf9e99db7da7466f8/?ulp=https%3A%2F%2Feyewa.com%2F",
      "payoutLabel": "3.50%-17.50%",
      "commission": "3.50% -17.50% per paid order",
      "cr": 0.95,
      "icon": "👓",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Shopping",
          "desc": "Commission 3.50% -17.50% per paid order on a paid order."
        },
        "ar": {
          "cat": "تسوق",
          "desc": "عمولة 3.50% -17.50% per paid order على الطلب المدفوع."
        }
      }
    },
    {
      "id": "dkny-admitad",
      "name": "DKNY",
      "category": "shopping",
      "payout": null,
      "currency": "USD",
      "network": "Admitad",
      "subIdParam": "subid",
      "countries": [
        "AE",
        "SA",
        "KW"
      ],
      "trackingUrl": "https://plrvq.com/g/o8vhdobxgs134cf9e99d414deb9469/?ulp=https%3A%2F%2Fdkny.com.kw%2F",
      "payoutLabel": "10.50%",
      "commission": "10.50%",
      "cr": 1.1,
      "icon": "👗",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Shopping",
          "desc": "Commission 10.50% on a paid order."
        },
        "ar": {
          "cat": "تسوق",
          "desc": "عمولة 10.50% على الطلب المدفوع."
        }
      }
    },
    {
      "id": "reebok-admitad",
      "name": "Reebok",
      "category": "shopping",
      "payout": null,
      "currency": "USD",
      "network": "Admitad",
      "subIdParam": "subid",
      "countries": [
        "AE",
        "SA"
      ],
      "trackingUrl": "https://ficca2021.com/g/c03arsuvru134cf9e99df3199c6ed1/?ulp=https%3A%2F%2Fwww.reebok.ae%2F",
      "payoutLabel": "3.50%-5.25%",
      "commission": "3.50% -5.25%",
      "cr": 0.8,
      "icon": "👟",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Shopping",
          "desc": "Commission 3.50% -5.25% on a paid order."
        },
        "ar": {
          "cat": "تسوق",
          "desc": "عمولة 3.50% -5.25% على الطلب المدفوع."
        }
      }
    },
    {
      "id": "diesel-admitad",
      "name": "Diesel",
      "category": "shopping",
      "payout": null,
      "currency": "USD",
      "network": "Admitad",
      "subIdParam": "subid",
      "countries": [
        "AE",
        "SA",
        "KW"
      ],
      "trackingUrl": "https://bywiola.com/g/idw1vvlz5l134cf9e99d8716e55fa2/?ulp=https%3A%2F%2Fae.diesel.com%2Fae_en",
      "payoutLabel": "4.20%",
      "commission": "4.20%",
      "cr": 0.0,
      "icon": "👖",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Shopping",
          "desc": "Commission 4.20% on a paid order."
        },
        "ar": {
          "cat": "تسوق",
          "desc": "عمولة 4.20% على الطلب المدفوع."
        }
      }
    },
    {
      "id": "nazih-admitad",
      "name": "Nazih",
      "category": "shopping",
      "payout": null,
      "currency": "USD",
      "network": "Admitad",
      "subIdParam": "subid",
      "countries": [
        "SA"
      ],
      "trackingUrl": "https://wpmsx.com/g/ymc795qmu0134cf9e99d6cde95af8d/?ulp=https%3A%2F%2Fnazih.sa%2F",
      "payoutLabel": "3.50%",
      "commission": "3.50%",
      "cr": 2.1,
      "icon": "🧴",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Shopping",
          "desc": "Commission 3.50% on a paid order."
        },
        "ar": {
          "cat": "تسوق",
          "desc": "عمولة 3.50% على الطلب المدفوع."
        }
      }
    },
    {
      "id": "sedarglobal-admitad",
      "name": "Sedarglobal",
      "category": "shopping",
      "payout": null,
      "currency": "USD",
      "network": "Admitad",
      "subIdParam": "subid",
      "countries": [
        "AE",
        "SA",
        "OM",
        "BH"
      ],
      "trackingUrl": "https://grfpr.com/g/271utp80e2134cf9e99d98c772a893/?ulp=https%3A%2F%2Fwww.sedarglobal.com%2F",
      "payoutLabel": "3.50%",
      "commission": "3.50%",
      "cr": 0.2,
      "icon": "🛋️",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Shopping",
          "desc": "Commission 3.50% on a paid order."
        },
        "ar": {
          "cat": "تسوق",
          "desc": "عمولة 3.50% على الطلب المدفوع."
        }
      }
    },
    {
      "id": "alibaba-admitad",
      "name": "Alibaba",
      "category": "shopping",
      "payout": null,
      "currency": "USD",
      "network": "Admitad",
      "subIdParam": "subid",
      "countries": [
        "AE",
        "SA",
        "KW",
        "QA",
        "BH",
        "OM"
      ],
      "trackingUrl": "https://rzekl.com/g/pm1aev55cl134cf9e99d219aa26f6f/?ulp=https%3A%2F%2Fwww.alibaba.com%2F",
      "payoutLabel": "2.10%-5.60%",
      "commission": "2.10% -5.60%",
      "cr": 0.2,
      "icon": "📦",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Shopping",
          "desc": "Commission 2.10% -5.60% on a paid order."
        },
        "ar": {
          "cat": "تسوق",
          "desc": "عمولة 2.10% -5.60% على الطلب المدفوع."
        }
      }
    },
    {
      "id": "chicme-admitad",
      "name": "ChicMe",
      "category": "shopping",
      "payout": null,
      "currency": "USD",
      "network": "Admitad",
      "subIdParam": "subid",
      "countries": [
        "AE",
        "SA",
        "KW",
        "QA",
        "BH",
        "OM"
      ],
      "trackingUrl": "https://rzekl.com/g/gf807z8tar134cf9e99d312b8f391a/?ulp=https%3A%2F%2Fwww.chicme.com%2F",
      "payoutLabel": "12%",
      "commission": "12%",
      "cr": 0.2,
      "icon": "👚",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Shopping",
          "desc": "Commission 12% on a paid order."
        },
        "ar": {
          "cat": "تسوق",
          "desc": "عمولة 12% على الطلب المدفوع."
        }
      }
    },
    {
      "id": "lg-saudi-admitad",
      "name": "LG Saudi",
      "category": "shopping",
      "payout": null,
      "currency": "USD",
      "network": "Admitad",
      "subIdParam": "subid",
      "countries": [
        "SA"
      ],
      "trackingUrl": "https://zejcl.com/g/efmcw9mw1i134cf9e99dc31d685009/?ulp=https%3A%2F%2Fwww.lg.com%2F",
      "payoutLabel": "2.10%",
      "commission": "2.10%",
      "cr": 0.1,
      "icon": "📺",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Shopping",
          "desc": "Commission 2.10% on a paid order."
        },
        "ar": {
          "cat": "تسوق",
          "desc": "عمولة 2.10% على الطلب المدفوع."
        }
      }
    },
    {
      "id": "palazzo-versace-dubai-admitad",
      "name": "Palazzo Versace Dubai",
      "category": "travel",
      "payout": null,
      "currency": "USD",
      "network": "Admitad",
      "subIdParam": "subid",
      "countries": [
        "AE"
      ],
      "trackingUrl": "https://xmknb.com/g/6z621dqopy134cf9e99d080b20079f/?ulp=https%3A%2F%2Fwww.palazzoversace.ae%2F",
      "payoutLabel": "9%",
      "commission": "9%",
      "cr": 0.0,
      "icon": "🏨",
      "badge": null,
      "copy": {
        "en": {
          "cat": "Travel",
          "desc": "Commission 9% on a paid order."
        },
        "ar": {
          "cat": "سفر",
          "desc": "عمولة 9% على الطلب المدفوع."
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

  /* The URL a visitor is finally sent to: the network's tracking URL with
     the sub-id filled in. */
  function target(offer, sub) {
    if (!offer) return "";
    var s = sanitizeSub(sub);
    var param = offer.subIdParam || meta().subIdParam || "s1";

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

  /* The short link we hand out: /go/<slug>/ on this domain, with the
     placement's sub-id as ?s=. That page does the redirect. */
  function build(offer, sub) {
    if (!offer) return "";
    var s = sanitizeSub(sub);
    var base = (meta().siteOrigin || "") + "/go/" + encodeURIComponent(offer.id) + "/";
    return s ? base + "?s=" + encodeURIComponent(s) : base;
  }

  return { sanitizeSub: sanitizeSub, offerById: offerById, isLive: isLive, build: build, target: target };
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
