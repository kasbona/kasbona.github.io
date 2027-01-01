# Kasbona

Affiliate panel: offers, a smart link generator, and performance stats. English first, Arabic available with the language toggle. Mobile first.

Live: https://kasbona.github.io/

## Current version

Live, with real offers from two networks: CPAGRIP and Admitad. Every row in
`data.json` carries the network's own tracking URL, payout (or commission
rate) and geo, taken from the network's export. Nothing on the site is
sample data.

Pages:

- `index.html`: the panel, every live offer, the link generator
- three market pages, `saudi-arabia-offers.html`, `uae-offers.html`,
  `europe-offers.html`
- two by campaign type and vertical, `email-zip-offers.html` and
  `shopping-offers.html`, plus `highest-paying-offers.html`
- `go/<slug>/`: one short tracking link per offer

Contact: mg695349@gmail.com

## Running it

Static site, no build step. Open `index.html` or serve the folder as is.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The panel: stats, offers, link generator, charts, activity |
| `about.html` | What Kasbona is, how offers and payouts work |
| `go.html` | Redirect endpoint for a generated link |
| `data.json` | Live offers file, written by the offers editor |
| `styles.css` | Layout, RTL and LTR, motion |
| `app.js` | Language toggle, offer rendering, counters, charts |
| `data.js` | All data: offers, stats, chart, activity, plus the link helpers |
| `404.html`, `privacy.html`, `terms.html` | Error, privacy and terms pages |
| `sitemap.xml`, `robots.txt` | Indexing |
| `tools/build_pages.py` | Builds the market pages and the sitemap from `data.json` |
| `<market>-offers.html` | Landing pages: Saudi Arabia, UAE, Europe, shopping, email / zip, highest paying |

## Landing pages

The market pages are generated, not hand-written, so the cards on them can
never disagree with the feed. From the repository root:

```
python3 tools/build_pages.py
```

It rewrites `uae-offers.html`, `shopping-offers.html` and
`europe-offers.html` and the sitemap entries for them. Each page carries its
own title, description, canonical and `ItemList` structured data, and lists
only offers that are already in `data.json` with a real tracking URL.

To add a market page, add a `page_<name>()` function to the script, list it
in `main()`, add its sitemap entry there and a chip in the homepage's
"Browse by market" block. Two rules hold for every page: the word the site
does not use never appears in the copy or in a slug, and no page carries an
offer without a live network URL.

## Editing the offers

The offers editor is not part of this site. It runs as a separate private property, unlinked from these pages, and commits `data.json` here through the GitHub contents API.

## Where the offers live

`data.json` is the live copy: the offers editor writes it and the panel reads it (`KasbonaFeed.load` in `data.js`). `data.js` keeps the same object as the fallback, so the site still renders if the request fails. A real feed can also be dropped in by replacing `offers` in `data.json` (and in `data.js`, to keep the fallback honest) and setting `meta.demo` to `false`. Nothing in `app.js`, `go.html` or the HTML needs to change.

Each offer carries the fields a network export gives you:

```js
{
  id: "offer-slug",            // stable id, used in URLs and lookups
  name: "Offer Name",          // network offer name
  category: "games",           // vertical; unknown verticals get a filter chip automatically
  payout: 1.20,                // per approved conversion
  currency: "USD",             // USD / EUR / GBP get a symbol, anything else shows the code
  countries: ["SA", "AE"],     // geo the offer accepts
  trackingUrl: "https://track.example-network.com/click.php?lp=1&s1={sub_id}",
  epc: 0.084,                  // optional, drives the top-offer bars
  cr: 9.2,                     // optional
  icon: "🎮",                  // optional emoji on the card
  badge: "hot",                // optional: "hot" | "new" | null
  copy: {
    en: { cat: "Mobile game", desc: "New player sign-up" },
    ar: { name: "…", cat: "…", desc: "…" }
  }
}
```

How links behave:

- `trackingUrl` set: the generator returns the network URL with the sub-id substituted for `{sub_id}` (or appended as `meta.subIdParam` if the URL has no placeholder), and `go.html` redirects straight to it.
- `trackingUrl` empty: links stay on this domain as `go.html?o=<id>&s=<sub>`, which is the current preview behaviour.
- Sub-ids are sanitised to `A-Z a-z 0-9 _ -`, max 24 characters, in the input, in the generator and in `go.html`.

Only the sub-id placeholder is filled. Any other macro the network uses (`{click_id}`, `{country}`, …) has to be resolved in the URL the feed hands over.

Stats, chart and activity are display-only sample numbers; wire them to the network's report API when one is available.

## Hosting

GitHub Pages, `main` branch, repository root.

## Do not remove: Admitad verification tag

`index.html` carries this line in `<head>`, for Admitad's ad-space verification on the account:

```
<meta name="mitgo-verification" content="d6830ccb-5d72-4823-bab0-f6d2e8bb20fc" />
```

It must stay permanently. Any rebuild of the homepage has to keep it, character for character.
