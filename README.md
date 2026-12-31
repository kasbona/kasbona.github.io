# كسبونة · Kasbona

لوحة عروض للتسويق بالعمولة: عروض، مولّد لينكات، وإحصائيات. عربي وإنجليزي بزر تبديل، ومبنية للموبايل الأول.

Affiliate panel: offers, a link generator and stats. Arabic and English with a language toggle, mobile first.

## النسخة الحالية / Current version

نسخة تجريبية. كل العروض والأرقام في `data.js` أمثلة، مش أرباح حقيقية.

Demo build. Every offer and figure in `data.js` is sample data, not real earnings.

## التشغيل / Running it

الموقع ثابت بالكامل، مفيش build step. افتح `index.html` أو ارفع الملفات زي ما هي.

Static site, no build step. Open `index.html` or serve the folder as is.

## الملفات / Files

| ملف | وظيفته |
| --- | --- |
| `index.html` | اللوحة: الإحصائيات، العروض، مولّد اللينكات، الرسم البياني، النشاط |
| `go.html` | صفحة اللينك المولّد (تجريبية) |
| `styles.css` | التصميم، RTL و LTR، الحركة |
| `app.js` | التبديل بين العربي والإنجليزي، رسم العروض، العدادات |
| `data.js` | **كل البيانات** — العروض، الأرقام، النشاط |
| `404.html` | صفحة الخطأ |
| `privacy.html`, `terms.html` | الخصوصية والشروط |
| `sitemap.xml`, `robots.txt` | للفهرسة |

## ربط الشبكة لاحقًا / Connecting a real feed

عدّل `data.js` بس، وخلي نفس الشكل: `offers` و`stats` و`chart` و`activity`. لما يبقى فيه حساب شبكة حقيقي، بدّل اللينك اللي بيتبني في `buildLink()` داخل `app.js` بلينك التتبع بتاع الشبكة، وزوّد الكود الفرعي عليه.

Only `data.js` needs to change. When a real CPA network account exists, point `buildLink()` in `app.js` at the network's tracking URL and append the sub-id there.

## الاستضافة / Hosting

GitHub Pages من الفرع `main`، الجذر. الرابط: https://kasbona.github.io/

GitHub Pages, `main` branch, repository root.
