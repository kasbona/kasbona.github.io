# Kasbona

Affiliate panel: offers, a smart link generator, and performance stats. English first, Arabic available with the language toggle. Mobile first.

Live: https://kasbona.github.io/

## Current version

Preview build. Every offer, payout and figure in `data.js` is sample data, not real earnings, and the offer names are placeholders rather than live partner campaigns. The visible "Preview build" and "Sample data" labels stay until a real feed is in place.

Contact: mg695349@gmail.com

## Running it

Static site, no build step. Open `index.html` or serve the folder as is.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The panel: stats, offers, link generator, charts, activity |
| `about.html` | What Kasbona is, how offers and payouts work |
| `go.html` | Redirect endpoint for a generated link |
| `admin.html` | Private offers editor (token in the browser, commits data.json) |
| `data.json` | Live offers file, written by the admin page |
| `styles.css` | Layout, RTL and LTR, motion |
| `app.js` | Language toggle, offer rendering, counters, charts |
| `data.js` | All data: offers, stats, chart, activity, plus the link helpers |
| `404.html`, `privacy.html`, `terms.html` | Error, privacy and terms pages |
| `sitemap.xml`, `robots.txt` | Indexing |

## Admin page

`admin.html` is the private editor. It asks for a GitHub personal access token with **Contents: Read and write** on `kasbona/kasbona.github.io` only, keeps that token in the browser's localStorage, and commits `data.json` through the GitHub contents API. It is `noindex`, disallowed in `robots.txt`, and not linked from the public pages.

Safety notes: the page can only ever write `data.json` in this one repo (owner, repo, path and branch are constants in the page), the token is only ever sent to `api.github.com` (enforced by the page's Content-Security-Policy), it is never written into the repo or the page source, and a "forget token" button clears it.

## Where the offers live

`data.json` is the live copy: the admin page writes it and the panel reads it (`KasbonaFeed.load` in `data.js`). `data.js` keeps the same object as the fallback, so the site still renders if the request fails. A real feed can also be dropped in by replacing `offers` in `data.json` (and in `data.js`, to keep the fallback honest) and setting `meta.demo` to `false`. Nothing in `app.js`, `go.html` or the HTML needs to change.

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
