# Kasbona

Affiliate panel: offers, a smart link generator, and performance stats. English first, Arabic available with the language toggle. Mobile first.

Live: https://kasbona.github.io/

## Current version

Preview build. Every offer, payout and figure in `data.js` is sample data, not real earnings, and the offer names are placeholders rather than live partner campaigns.

## Running it

Static site, no build step. Open `index.html` or serve the folder as is.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The panel: stats, offers, link generator, charts, activity |
| `about.html` | What Kasbona is, how offers and payouts work |
| `go.html` | Landing page for a generated link |
| `styles.css` | Layout, RTL and LTR, motion |
| `app.js` | Language toggle, offer rendering, counters, charts |
| `data.js` | All data: offers, stats, chart, activity |
| `404.html`, `privacy.html`, `terms.html` | Error, privacy and terms pages |
| `sitemap.xml`, `robots.txt` | Indexing |

## Connecting a real feed

Only `data.js` needs to change. Keep the same shape (`offers`, `stats`, `chart`, `activity`). When a real CPA network account is live, point `buildLink()` in `app.js` at the network tracking URL and append the sub-id there.

## Hosting

GitHub Pages, `main` branch, repository root.
