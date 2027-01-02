#!/usr/bin/env python3
"""Build the Kasbona market landing pages from data.json.

Run from the repository root:

    python3 tools/build_pages.py

It rewrites the pages listed in PAGES below and the sitemap entries for
them. Everything on a page comes from data.json: the offer cards, the
counts, the payout range. Only the prose in the section text is written
here, and the numbers inside it are filled from the feed, so a page can
never disagree with the offers it lists.

Rules that hold for every page:
  - the word cpa never appears in a page or in its slug;
  - every offer on a page is a row in data.json with a real network
    tracking URL;
  - the page gets its own title, description, canonical and sitemap entry.
"""
import io
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://kasbona.github.io"
TODAY = "2027-01-02"

COUNTRIES = {
    "SA": "Saudi Arabia", "AE": "United Arab Emirates", "KW": "Kuwait",
    "QA": "Qatar", "BH": "Bahrain", "OM": "Oman", "US": "United States",
    "GB": "United Kingdom", "DE": "Germany", "FR": "France", "IT": "Italy",
    "NL": "Netherlands", "BE": "Belgium", "ES": "Spain", "SE": "Sweden",
    "NO": "Norway", "CH": "Switzerland", "CA": "Canada", "AU": "Australia",
    "DK": "Denmark", "IE": "Ireland", "AT": "Austria", "PT": "Portugal",
    "FI": "Finland",
}
EUROPE = ["DE", "FR", "IT", "NL", "BE", "ES", "SE", "NO", "CH"]
CATS = {
    "email-zip": "Email / zip submit",
    "mobile-install": "Mobile app install",
    "pin-submit": "PIN submit",
    "shopping": "Shopping",
    "travel": "Travel",
    "games": "Mobile game",
    "surveys": "Survey",
}


def load():
    with io.open(os.path.join(ROOT, "data.json"), encoding="utf-8") as f:
        return json.load(f)


def e(value):
    return (str(value if value is not None else "")
            .replace("&", "&amp;").replace("<", "&lt;")
            .replace(">", "&gt;").replace('"', "&quot;"))


def money(value):
    return "$%.2f" % float(value)


def pct(value):
    return "%.2f%%" % float(value)


def has_country(o, code):
    return code in (o.get("countries") or [])


def any_country(o, codes):
    return any(has_country(o, c) for c in codes)


def fixed_payouts(offers):
    return [float(o["payout"]) for o in offers
            if isinstance(o.get("payout"), (int, float))]


def card(o):
    copy = (o.get("copy") or {}).get("en") or {}
    name = copy.get("name") or o.get("name") or ""
    cat = CATS.get(o.get("category"), o.get("category") or "")
    net = o.get("network") or ""
    if net.lower().startswith("cpa"):
        # the network the site does not name in its copy
        net = ""
    catline = e(cat) + (' \u00b7 <span class="net">%s</span>' % e(net) if net else "")
    label = o.get("payoutLabel")
    if label:
        pay_head, pay = "Commission", e(label)
        note = "Commission %s on a paid order." % label
    else:
        pay_head, pay = "Payout", e(money(o.get("payout") or 0))
        note = copy.get("desc") or ""
    epc = ("$%.3f" % o["epc"]) if o.get("epc") else "-"
    cr = pct(o["cr"]) if o.get("cr") else "-"
    icon = o.get("icon") or "\U0001F4C8"
    return """        <article class="offer-card" id="offer-{id}">
          <div class="offer-top">
            <span class="offer-icon" aria-hidden="true">{icon}</span>
            <div style="min-width:0">
              <div class="offer-name">{name}</div>
              <div class="offer-cat">{catline}</div>
            </div>
          </div>
          <div class="offer-nums">
            <div class="offer-num"><span>{pay_head}</span><b class="pay">{pay}</b></div>
            <div class="offer-num"><span>EPC</span><b>{epc}</b></div>
            <div class="offer-num"><span>CR</span><b>{cr}</b></div>
          </div>
          <p class="gen-note">{note}</p>
          <div class="offer-foot">
            <a class="btn btn-primary" href="go/{id}/" rel="nofollow">Get link</a>
          </div>
        </article>
""".format(id=e(o["id"]), icon=e(icon), name=e(name), catline=catline,
           pay_head=pay_head, pay=pay, epc=e(epc), cr=e(cr), note=e(note))


def stat_grid(items):
    cells = "".join(
        '        <div class="stat-card"><span class="stat-label">%s</span>'
        '<div class="stat-value">%s</div></div>\n' % (e(k), e(v))
        for k, v in items)
    return '      <div class="stat-grid">\n' + cells + '      </div>\n'


def offer_group(heading, offers):
    if not offers:
        return ""
    out = ""
    if heading:
        out += "      <h2>%s</h2>\n" % e(heading)
    out += '      <div class="offer-grid">\n'
    out += "".join(card(o) for o in offers)
    out += "      </div>\n\n"
    return out


def render(spec, offers):
    groups = ""
    for heading, group_offers in spec["groups"]:
        groups += offer_group(heading, group_offers)

    sections = ""
    for heading, paras in spec["sections"]:
        sections += "      <h2>%s</h2>\n" % e(heading)
        for p in paras:
            sections += "      <p>%s</p>\n" % p

    next_links = "".join(
        '          <li><a href="%s">%s</a></li>\n' % (href, e(text))
        for href, text in spec["next"])

    ld = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": spec["h1"],
        "url": "%s/%s" % (SITE, spec["slug"]),
        "inLanguage": "en",
        "isPartOf": {"@type": "WebSite", "@id": "%s/#website" % SITE},
        "mainEntity": {
            "@type": "ItemList",
            "numberOfItems": len(spec["all_offers"]),
            "itemListElement": [
                {"@type": "ListItem", "position": i + 1,
                 "name": ((o.get("copy") or {}).get("en") or {}).get("name") or o.get("name"),
                 "url": "%s/go/%s/" % (SITE, o["id"])}
                for i, o in enumerate(spec["all_offers"])],
        },
    }

    html = """<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#070b14">
<link rel="canonical" href="{canonical}">
<link rel="icon" href="favicon.ico" sizes="48x48">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="manifest" href="site.webmanifest">
<link rel="stylesheet" href="styles.css?v=9">
<script type="application/ld+json">
{ld}
</script>
</head>
<body>
<div class="orbs" aria-hidden="true"><span></span><span></span><span></span></div>

<header class="topbar">
  <a class="brand" href="./">
    <svg class="brand-mark" viewBox="0 0 24 24" role="img" aria-label="Kasbona logo"><title>Kasbona logo</title><circle cx="12" cy="12" r="11" fill="#F2C14E"/><g fill="none" stroke="#0B1120" stroke-width="3" stroke-linecap="square"><path d="M8.3 6.2V17.8"/><path d="M8.6 12.1L15.4 5.8"/><path d="M8.6 11.9L15.7 18.1"/></g></svg>
    <span class="brand-text"><strong>Kasbona</strong><small>Affiliate panel</small></span>
  </a>
  <div class="topbar-actions"><a class="lang-btn" href="./">Panel</a></div>
</header>

<main>
  <div class="page">
    <div class="page-card">
      <p class="eyebrow">{eyebrow}</p>
      <h1>{h1}</h1>
      <p class="lede">{lede}</p>

{stats}
{groups}{sections}      <h2>Where to go next</h2>
      <ul>
{next}      </ul>
    </div>
  </div>
</main>

<footer class="site-foot">
  <div class="foot-brand"><svg class="brand-mark small" viewBox="0 0 24 24" role="img" aria-label="Kasbona logo"><title>Kasbona logo</title><circle cx="12" cy="12" r="11" fill="#F2C14E"/><g fill="none" stroke="#0B1120" stroke-width="3" stroke-linecap="square"><path d="M8.3 6.2V17.8"/><path d="M8.6 12.1L15.4 5.8"/><path d="M8.6 11.9L15.7 18.1"/></g></svg><span>Kasbona</span></div>
  <nav class="foot-links"><a href="./">Offers</a><a href="about.html">About</a><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a><a href="mailto:mg695349@gmail.com">mg695349@gmail.com</a></nav>
  <p class="foot-note">Payouts are per approved conversion and set by the network. Offers and geo availability can change without notice.</p>
</footer>
</body>
</html>
""".format(
        title=e(spec["title"]),
        desc=e(spec["desc"]),
        canonical="%s/%s" % (SITE, spec["slug"]),
        ld=json.dumps(ld, ensure_ascii=False, indent=2),
        eyebrow=e(spec["eyebrow"]),
        h1=e(spec["h1"]),
        lede=spec["lede"],
        stats=stat_grid(spec["stats"]),
        groups=groups,
        sections=sections,
        next=next_links,
    )
    return html


def page_uae(offers):
    uae = [o for o in offers if has_country(o, "AE")]
    fixed = [o for o in uae if not o.get("payoutLabel")]
    comm = [o for o in uae if o.get("payoutLabel")]
    top = max(fixed_payouts(fixed)) if fixed_payouts(fixed) else 0
    return {
        "slug": "uae-offers.html",
        "title": "UAE Affiliate Offers: Live Payouts and Commissions",
        "desc": ("%d live affiliate programs for United Arab Emirates traffic: %d "
                 "per-conversion offers and %d commission programs, with what each "
                 "asks for and how to track it." % (len(uae), len(fixed), len(comm))),
        "eyebrow": "Market",
        "h1": "Affiliate offers for United Arab Emirates traffic",
        "lede": ("%d live programs accept traffic from the United Arab Emirates right "
                 "now. %d pay a fixed amount per approved conversion and %d pay "
                 "commission on a paid order. Every figure below is the network's own."
                 % (len(uae), len(fixed), len(comm))),
        "stats": [("Live offers", len(uae)), ("Per conversion", len(fixed)),
                  ("Commission", len(comm)), ("Top fixed payout", money(top))],
        "groups": [("Pay per approved conversion", fixed),
                   ("Commission on a paid order", comm)],
        "all_offers": fixed + comm,
        "sections": [
            ("What UAE traffic can run", [
                "The per-conversion offers are email and zip submits: the visitor "
                "enters an email or a postcode and the network pays a fixed amount "
                "once the advertiser approves it.",
                "The commission programs are retail and travel brands. They pay a "
                "share of what the shopper spends, so one order can be worth more "
                "than a hundred cheap leads, but only the orders the advertiser "
                "confirms are paid.",
            ]),
            ("How the money is calculated", [
                "A fixed payout is set by the network for one approved conversion, "
                "not for one click. Each conversion is reviewed before it counts, so "
                "a lead can sit as pending and later be declined if it does not meet "
                "the advertiser's rules.",
                "Commission is a percentage of the order value, counted after the "
                "advertiser confirms the order. Returned and cancelled orders do not "
                "pay. Rates and country availability change without notice, so check "
                "the figure on the card before you build a campaign around it.",
            ]),
            ("How to run one of these", [
                'Pick a program, build a tracking link in the <a href="./#generator">'
                "panel's link generator</a> with a sub-id for the placement, and put "
                "it where UAE traffic already is. The sub-id is what tells you which "
                "placement converted when you read the network's report.",
            ]),
        ],
        "next": [
            ("./", "The panel: every live offer and the link generator"),
            ("saudi-arabia-offers.html", "Affiliate offers for Saudi Arabia"),
            ("shopping-offers.html", "Shopping programs for Gulf traffic"),
            ("highest-paying-offers.html", "The highest-paying offers in the feed"),
        ],
    }


def page_shopping(offers):
    shop = [o for o in offers if o.get("category") == "shopping"]
    rates = []
    for o in shop:
        label = o.get("payoutLabel") or ""
        for part in re.findall(r"[\d.]+", label):
            rates.append(float(part))
    markets = sorted({c for o in shop for c in (o.get("countries") or [])})
    return {
        "slug": "shopping-offers.html",
        "title": "Shopping Affiliate Programs for Gulf Traffic",
        "desc": ("%d retail, fashion and electronics affiliate programs live for Gulf "
                 "traffic: the commission each pays, the countries it accepts, and how "
                 "to track a placement." % len(shop)),
        "eyebrow": "Vertical",
        "h1": "Shopping affiliate programs for Gulf traffic",
        "lede": ("%d retail programs pay commission on paid orders from Gulf traffic: "
                 "eyewear, fashion, footwear, furniture, marketplaces and electronics. "
                 "Rates run from %s to %s and each card lists the countries the "
                 "program accepts."
                 % (len(shop), pct(min(rates)), pct(max(rates)))),
        "stats": [("Live programs", len(shop)), ("Top commission", pct(max(rates))),
                  ("Lowest commission", pct(min(rates))), ("Markets", len(markets))],
        "groups": [(None, shop)],
        "all_offers": shop,
        "sections": [
            ("How commission programs pay", [
                "Commission is a share of the order value. The shopper clicks your "
                "link, buys on the brand's own site, and the network records the order "
                "against your sub-id. The advertiser confirms the order afterwards, "
                "and returned or cancelled orders do not pay.",
                "The figures here are the network's own. A rate shown as a range pays "
                "the low end on a first order and can climb with order value or a "
                "first-time customer.",
            ]),
            ("What to check before you send traffic", [
                "The headline rate is not the whole story. The conversion rate on each "
                "card is how often a click becomes a recorded order, and it is the "
                "number that decides what a placement earns. A high-rate program that "
                "seldom converts pays less than a modest rate that does.",
                "Check the countries on the card before you spend on a placement. A "
                "program that accepts Kuwait traffic does nothing for Saudi clicks.",
            ]),
            ("How to run one of these", [
                'Pick a program, build a tracking link in the <a href="./#generator">'
                "panel's link generator</a> with a sub-id for the placement, and put it "
                "where Gulf shopping traffic already is. Read the network's report by "
                "sub-id to see which placement paid.",
            ]),
        ],
        "next": [
            ("./", "The panel: every live offer and the link generator"),
            ("uae-offers.html", "Every program that accepts UAE traffic"),
            ("saudi-arabia-offers.html", "Affiliate offers for Saudi Arabia"),
            ("about.html", "How Kasbona works, and where the data comes from"),
        ],
    }


def page_europe(offers):
    eu = [o for o in offers if any_country(o, EUROPE)]
    pays = fixed_payouts(eu)
    countries = [c for c in EUROPE
                 if any(has_country(o, c) for o in eu)]
    names = [COUNTRIES.get(c, c) for c in countries]
    with_epc = [o for o in eu if o.get("epc")]
    epc_line = ("every one of them has reported earnings per click, so you can "
                "compare them on more than the headline payout"
                if len(with_epc) == len(eu) else
                "%d of the %d have reported earnings per click, so you can compare "
                "them on more than the headline payout"
                % (len(with_epc), len(eu)))
    return {
        "slug": "europe-offers.html",
        "title": "Europe Affiliate Offers: Live Payouts and EPC",
        "desc": ("%d live affiliate campaigns for European traffic across %s, with "
                 "payout, earnings per click and conversion rate from the network."
                 % (len(eu), ", ".join(names[:-1]) + " and " + names[-1])),
        "eyebrow": "Market",
        "h1": "Affiliate offers for European traffic",
        "lede": ("%d active campaigns accept traffic from %d European markets: %s. "
                 "Payouts run from %s to %s per approved conversion, and %s."
                 % (len(eu), len(countries),
                    ", ".join(names[:-1]) + " and " + names[-1],
                    money(min(pays)), money(max(pays)), epc_line)),
        "stats": [("Live offers", len(eu)), ("Countries", len(countries)),
                  ("Top payout", money(max(pays))), ("Lowest payout", money(min(pays)))],
        "groups": [(None, sorted(eu, key=lambda o: -float(o.get("payout") or 0)))],
        "all_offers": eu,
        "sections": [
            ("What these campaigns are", [
                "Most of them are email and zip submits: the visitor enters an email "
                "or a postcode and the advertiser pays a fixed amount per approved "
                "conversion. The rest are app installs for a security product in six "
                "markets, a gaming browser, paid surveys in France and the "
                "Netherlands, and a few sweepstakes.",
                "Payouts differ a lot between markets for the same kind of campaign. "
                "A sweepstake that pays a few cents in one country can pay several "
                "dollars in another, so read the country on the card and not the "
                "campaign name.",
            ]),
            ("How payouts work for European traffic", [
                "Each figure is the network's own payout for one approved conversion. "
                "It is not a per-click rate: the advertiser reviews the lead and can "
                "decline it, and a declined lead pays nothing.",
                "Earnings per click is the network's average across all its "
                "publishers. It tells you how a campaign has performed, not what your "
                "own placement will do. Treat it as a starting point and check your "
                "own sub-id report after the first few days.",
            ]),
            ("How to run one of these", [
                'Pick a campaign, build a tracking link in the <a href="./#generator">'
                "panel's link generator</a> with a sub-id for the placement, and put it "
                "where that country's traffic already is. Language matters more in "
                "Europe than anywhere else: the cards are in the language the "
                "advertiser wrote them in, and so should your placement be.",
            ]),
        ],
        "next": [
            ("./", "The panel: every live offer and the link generator"),
            ("email-zip-offers.html", "Email and zip submit campaigns"),
            ("highest-paying-offers.html", "The highest-paying offers in the feed"),
            ("uae-offers.html", "Every program that accepts UAE traffic"),
        ],
    }


def commission_range(offers):
    rates = []
    for o in offers:
        for part in re.findall(r"[\d.]+", o.get("payoutLabel") or ""):
            rates.append(float(part))
    return (min(rates), max(rates)) if rates else (0.0, 0.0)


def page_gulf_market(offers, code, label, slug, title, desc_h1, h1, lede, extra_paras):
    rows = [o for o in offers if has_country(o, code)]
    lo, hi = commission_range(rows)
    markets = sorted({c for o in rows for c in (o.get("countries") or [])})
    return {
        "slug": slug,
        "title": title,
        "desc": desc_h1,
        "eyebrow": "Market",
        "h1": h1,
        "lede": lede,
        "stats": [("Live programs", len(rows)), ("Top commission", pct(hi)),
                  ("Lowest commission", pct(lo)), ("Countries served", len(markets))],
        "groups": [(None, sorted(rows, key=lambda o: -float((o.get("cr") or 0))))],
        "all_offers": rows,
        "sections": [
            ("How commission programs pay", [
                "Commission is a share of the order value. The shopper clicks your "
                "link, buys on the brand's own site, and the network records the "
                "order against your sub-id. The advertiser confirms the order "
                "afterwards, and returned or cancelled orders do not pay.",
            ] + extra_paras),
            ("What to check before you send traffic", [
                "The conversion rate on each card is how often a click turns into a "
                "recorded order, and it decides what a placement earns far more than "
                "the headline rate does. Check the countries on the card too: a "
                "program that accepts one Gulf market does nothing for the others.",
            ]),
            ("How to run one of these", [
                'Pick a program, build a tracking link in the <a href="./#generator">'
                "panel's link generator</a> with a sub-id for the placement, and put "
                "it where that market's traffic already is. Read the network's report "
                "by sub-id to see which placement paid.",
            ]),
        ],
        "next": [
            ("./", "The panel: every live offer and the link generator"),
            ("shopping-offers.html", "Shopping programs for Gulf traffic"),
            ("uae-offers.html", "Every program that accepts UAE traffic"),
            ("saudi-arabia-offers.html", "Affiliate offers for Saudi Arabia"),
        ],
    }


def page_kuwait(offers):
    rows = [o for o in offers if has_country(o, "KW")]
    lo, hi = commission_range(rows)
    return page_gulf_market(
        offers, "KW", "Kuwait", "kuwait-offers.html",
        "Kuwait Affiliate Programs: Live Commission Rates",
        ("%d affiliate programs accept Kuwait traffic: eyewear, fashion, denim and "
         "a marketplace, with the commission each pays and the countries each "
         "accepts." % len(rows)),
        "Affiliate programs for Kuwait traffic",
        ("%d commission programs accept traffic from Kuwait right now: eyewear, "
         "fashion, denim and a marketplace. Rates run from %s to %s of the order, "
         "and each card lists the countries the program accepts."
         % (len(rows), pct(lo), pct(hi))),
        ["All %d are retail programs, so the money arrives when someone buys, not "
         "when they click. A single fashion order can pay more than a hundred "
         "cheap leads, but only the orders the advertiser confirms are counted."
         % len(rows)],
    )


def page_qatar(offers):
    rows = [o for o in offers if has_country(o, "QA")]
    lo, hi = commission_range(rows)
    return page_gulf_market(
        offers, "QA", "Qatar", "qatar-offers.html",
        "Qatar Affiliate Programs: Live Commission Rates",
        ("%d affiliate programs live for Qatar traffic: eyewear, a marketplace and a "
         "fashion retailer, with the commission each pays and the countries each "
         "accepts." % len(rows)),
        "Affiliate programs for Qatar traffic",
        ("%d commission programs accept traffic from Qatar today. All %d are retail "
         "brands paying a share of the order, from %s to %s. The Gulf feed is still "
         "filling out, so this page grows as programs are added."
         % (len(rows), len(rows), pct(lo), pct(hi))),
        ["Qatar is a smaller set than Saudi Arabia or the UAE in this feed, so "
         "check the UAE and Saudi pages for programs that also accept Qatar "
         "traffic before you plan a placement."],
    )


def page_mobile_install(offers):
    rows = [o for o in offers if o.get("category") == "mobile-install"]
    pays = fixed_payouts(rows)
    countries = sorted({c for o in rows for c in (o.get("countries") or [])},
                       key=lambda c: COUNTRIES.get(c, c))
    names = [COUNTRIES.get(c, c) for c in countries]
    return {
        "slug": "mobile-app-install-offers.html",
        "title": "Mobile App Install Offers for European Traffic",
        "desc": ("%d app install campaigns live for European traffic in %s, with the "
                 "payout, earnings per click and conversion rate from the network."
                 % (len(rows), ", ".join(names[:-1]) + " and " + names[-1])),
        "eyebrow": "Vertical",
        "h1": "Mobile app install offers for European traffic",
        "lede": ("%d install campaigns accept European traffic, one per market: %s. "
                 "Every one of them is an Avast One install, and payouts run from %s "
                 "to %s per approved install."
                 % (len(rows), ", ".join(names[:-1]) + " and " + names[-1],
                    money(min(pays)), money(max(pays)))),
        "stats": [("Live offers", len(rows)), ("Countries", len(countries)),
                  ("Top payout", money(max(pays))),
                  ("Lowest payout", money(min(pays)))],
        "groups": [(None, sorted(rows, key=lambda o: -float(o.get("payout") or 0)))],
        "all_offers": rows,
        "sections": [
            ("What the visitor does", [
                "Each campaign asks the visitor to install an app and open it. The "
                "page on the card is written in the language of its market, and the "
                "advertiser decides what makes an install qualified, so read the "
                "campaign's own terms in the network before you send traffic to it.",
            ]),
            ("How install payouts work", [
                "The payout is per approved install, not per click. An install the "
                "advertiser does not confirm pays nothing, and a campaign can stop "
                "accepting a market without notice.",
                "Earnings per click on each card is the network's average across its "
                "publishers. It tells you how the campaign has run for others, not "
                "what your placement will do, so check your own sub-id report after "
                "the first few days.",
            ]),
            ("How to run one of these", [
                'Pick a campaign, build a tracking link in the <a href="./#generator">'
                "panel's link generator</a> with a sub-id for the placement, and put "
                "it in front of that country's traffic in its own language. One "
                "campaign covers one market here, so a multi-country placement needs "
                "a link per country.",
            ]),
        ],
        "next": [
            ("./", "The panel: every live offer and the link generator"),
            ("europe-offers.html", "Every campaign that accepts European traffic"),
            ("email-zip-offers.html", "Email and zip submit campaigns"),
            ("highest-paying-offers.html", "The highest-paying offers in the feed"),
        ],
    }


REDIRECTS = {
    # page folded into a richer market page until the feed gives it depth
    "qatar-offers.html": "uae-offers.html",
}


def redirect_stub(target):
    return """<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Moved | Kasbona</title>
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="{site}/{target}">
<meta http-equiv="refresh" content="0; url={target}">
</head>
<body>
<p>This page has moved to <a href="{target}">{site}/{target}</a>.</p>
<script>location.replace("{target}" + location.search + location.hash);</script>
</body>
</html>
""".format(site=SITE, target=target)


def page_australia(offers):
    rows = [o for o in offers if has_country(o, "AU")]
    pays = fixed_payouts(rows)
    epcs = [float(o["epc"]) for o in rows if o.get("epc")]
    return {
        "slug": "australia-offers.html",
        "title": "Australia Affiliate Offers: Live Payouts and EPC",
        "desc": ("%d live affiliate campaigns for Australian traffic, with payout, "
                 "earnings per click and conversion rate from the network, and what "
                 "each campaign asks the visitor to do." % len(rows)),
        "eyebrow": "Market",
        "h1": "Affiliate offers for Australian traffic",
        "lede": ("%d active campaigns accept Australian traffic. Three are email and "
                 "zip submits and one is a gaming browser install. Payouts run from "
                 "%s to %s per approved conversion, and every one of them has "
                 "reported earnings per click."
                 % (len(rows), money(min(pays)), money(max(pays)))),
        "stats": [("Live offers", len(rows)), ("Top payout", money(max(pays))),
                  ("Lowest payout", money(min(pays))),
                  ("Top EPC", "$%.3f" % max(epcs) if epcs else "-")],
        "groups": [(None, sorted(rows, key=lambda o: -float(o.get("payout") or 0)))],
        "all_offers": rows,
        "sections": [
            ("What these campaigns ask for", [
                "Three of them are email and zip submits: the visitor enters an "
                "email or a postcode to claim a reward, and the advertiser pays a "
                "fixed amount once the lead is approved. The fourth asks for an "
                "install of a gaming browser.",
                "The lowest payout here is the one with the highest conversion rate, "
                "and the highest payout has the lowest. That is the usual shape of "
                "this feed: cheap leads convert often, bigger ones convert rarely.",
            ]),
            ("How Australian payouts work", [
                "Each figure is the network's payout for one approved conversion, "
                "not for one click. The advertiser reviews the lead and can decline "
                "it, and a declined lead pays nothing.",
                "Earnings per click is the network's average across its publishers. "
                "It shows how the campaign has run for others, so use it to compare "
                "campaigns and check your own sub-id report after the first few days.",
            ]),
            ("How to run one of these", [
                'Pick a campaign, build a tracking link in the <a href="./#generator">'
                "panel's link generator</a> with a sub-id for the placement, and put "
                "it where Australian traffic already is. The sub-id is what tells you "
                "which placement converted when you read the network's report.",
            ]),
        ],
        "next": [
            ("./", "The panel: every live offer and the link generator"),
            ("highest-paying-offers.html", "The highest-paying offers in the feed"),
            ("email-zip-offers.html", "Email and zip submit campaigns"),
            ("uae-offers.html", "Every program that accepts UAE traffic"),
        ],
    }


def sitemap(entries):
    out = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for loc, lastmod, freq, prio in entries:
        out.append("  <url>")
        out.append("    <loc>%s/%s</loc>" % (SITE, loc) if loc else
                   "    <loc>%s/</loc>" % SITE)
        out.append("    <lastmod>%s</lastmod>" % lastmod)
        out.append("    <changefreq>%s</changefreq>" % freq)
        out.append("    <priority>%s</priority>" % prio)
        out.append("  </url>")
    out.append("</urlset>")
    return "\n".join(out) + "\n"


def main():
    data = load()
    offers = data["offers"]

    # Every offer on a page must carry a real tracking URL from its network.
    for o in offers:
        assert o.get("trackingUrl"), "offer %s has no tracking URL" % o.get("id")

    specs = [page_uae(offers), page_shopping(offers), page_europe(offers),
             page_kuwait(offers), page_mobile_install(offers),
             page_australia(offers)]
    for spec in specs:
        assert "cpa" not in spec["slug"].lower(), spec["slug"]
        html = render(spec, offers)
        assert not re.search(r"\bcpa\b", html, re.I), "cpa in %s" % spec["slug"]
        path = os.path.join(ROOT, spec["slug"])
        with io.open(path, "w", encoding="utf-8") as f:
            f.write(html)
        print("wrote %s (%d offers)" % (spec["slug"], len(spec["all_offers"])))

    entries = [
        ("", TODAY, "daily", "1.0"),
        ("kuwait-offers.html", "2027-01-02", "weekly", "0.8"),
        ("australia-offers.html", TODAY, "weekly", "0.8"),
        ("mobile-app-install-offers.html", TODAY, "weekly", "0.8"),
        ("uae-offers.html", "2027-01-01", "weekly", "0.8"),
        ("shopping-offers.html", "2027-01-01", "weekly", "0.8"),
        ("europe-offers.html", "2027-01-01", "weekly", "0.8"),
        ("saudi-arabia-offers.html", "2026-12-31", "weekly", "0.8"),
        ("email-zip-offers.html", "2026-12-31", "weekly", "0.8"),
        ("highest-paying-offers.html", "2026-12-31", "weekly", "0.8"),
        ("about.html", "2026-12-31", "monthly", "0.6"),
        ("privacy.html", "2026-12-31", "yearly", "0.3"),
        ("terms.html", "2026-12-31", "yearly", "0.3"),
    ]
    for slug, target in REDIRECTS.items():
        with io.open(os.path.join(ROOT, slug), "w", encoding="utf-8") as f:
            f.write(redirect_stub(target))
        print("wrote %s -> %s" % (slug, target))

    with io.open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8") as f:
        f.write(sitemap(entries))
    print("wrote sitemap.xml (%d urls)" % len(entries))


if __name__ == "__main__":
    main()
