#!/usr/bin/env python3
"""Keep the site's short links and the JS fallback in step with data.json.

Run from the repository root:

    python3 tools/build_links.py

It writes one /go/<id>/ page per offer in data.json, points the ones that
already exist at the current network URL, turns a link for a removed offer
into a redirect home instead of a 404, and rewrites the offers array inside
data.js so the fallback copy matches the live feed.

Every go page carries the offer's own network tracking URL as its fallback,
so a visitor still reaches the offer if the data file fails to load.
"""
import io
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://kasbona.github.io"
DATA_JS_VERSION = "12"

PAGE = """<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Offer | Kasbona</title>
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="{site}/go/{id}/">
<meta name="theme-color" content="#070b14">
</head>
<body style="font-family:system-ui,sans-serif;background:#070b14;color:#e8eefc;padding:24px">
<p>Taking you to the offer. If nothing happens, <a id="go" style="color:#8b7bff" href="{url}" rel="nofollow noopener">continue here</a>.</p>
<script src="../../data.js?v={v}"></script>
<script>
(function () {{
  var L = window.KasbonaLink;
  var offer = L ? L.offerById("{id}") : null;
  var s = new URLSearchParams(location.search).get("s") || "";
  var url = offer ? L.target(offer, s) : "{url}";
  var a = document.getElementById("go");
  if (a) a.href = url;
  try {{ window.location.replace(url); }} catch (e) {{ /* the link stays */ }}
}})();
</script>
</body>
</html>
"""

GONE = """<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Offer closed | Kasbona</title>
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="{site}/">
<meta http-equiv="refresh" content="0; url=../../">
</head>
<body style="font-family:system-ui,sans-serif;background:#070b14;color:#e8eefc;padding:24px">
<p>This offer is no longer in the feed. <a style="color:#8b7bff" href="../../">See the live offers</a>.</p>
<script>location.replace("../../");</script>
</body>
</html>
"""


def main():
    data = json.load(io.open(os.path.join(ROOT, "data.json"), encoding="utf-8"))
    offers = data["offers"]

    # 1. one short link per live offer
    for o in offers:
        assert o.get("trackingUrl"), "offer %s has no tracking URL" % o["id"]
        path = os.path.join(ROOT, "go", o["id"])
        os.makedirs(path, exist_ok=True)
        html = PAGE.format(site=SITE, id=o["id"], url=o["trackingUrl"].replace('"', "&quot;"),
                           v=DATA_JS_VERSION)
        with io.open(os.path.join(path, "index.html"), "w", encoding="utf-8") as f:
            f.write(html)

    # 2. a link for an offer that left the feed points home, never 404
    live = {o["id"] for o in offers}
    gone = []
    for name in sorted(os.listdir(os.path.join(ROOT, "go"))):
        if name in live:
            continue
        path = os.path.join(ROOT, "go", name, "index.html")
        if not os.path.exists(path):
            continue
        with io.open(path, "w", encoding="utf-8") as f:
            f.write(GONE.format(site=SITE))
        gone.append(name)

    # 3. the JS fallback copy carries the same offers as data.json
    p = os.path.join(ROOT, "data.js")
    s = io.open(p, encoding="utf-8").read()
    start = s.index('"offers": [')
    end = s.index("\n  ]\n};", start) + len("\n  ]")
    block = json.dumps(offers, ensure_ascii=False, indent=2)
    block = '"offers": ' + block.replace("\n", "\n  ")
    s = s[:start] + block + s[end:]
    with io.open(p, "w", encoding="utf-8") as f:
        f.write(s)

    print("go pages: %d live, %d turned into a closed notice" % (len(offers), len(gone)))
    print("data.js offers: %d" % len(offers))


if __name__ == "__main__":
    main()
