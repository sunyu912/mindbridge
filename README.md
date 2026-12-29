# MindBridge — bilingual autism community website

Static site (HTML + CSS + vanilla JS). No build step and no server-side code. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8765
```

## Structure

| Path | What it is |
|---|---|
| `index.html` | Home |
| `knowledge.html` | Understanding Autism hub (filterable) |
| `article.html?id=…` | Article reader (all 17 articles) |
| `education.html`, `employment.html` | Education & campus support, Work & life skills |
| `volunteer.html`, `shop.html`, `partners.html`, `about.html` | Volunteer Center, Community Shop, Partners, About + FAQ + Safety + Sources |
| `map.html` | Starlight Map: clickable map of inclusive shops, employers and education support (Leaflet + OpenStreetMap tiles, both vendored under `js/vendor/`) |
| `data/map-places.js` | Map places and volunteer channels. Every place carries a public source URL |
| `js/map.js` | Map page behaviour: filters, list, popups, deep links (`map.html?cat=shop`, `map.html#place-id`) |
| `place.html` + `js/place.js` | One page per map place (`place.html?id=<place-id>`): what to buy, how to support, mini map, QR code, source |
| `suggest.html` | Form for suggesting a place or correcting a listing. Sends only when `formEndpoint` or `formUrl` is set in `data/site-config.js` |
| `impact.html` + `data/impact.js` | Targets against progress. Counts come from the map data; logged figures (maps handed out, etc.) are entered in `data/impact.js` and show as "not yet counted" while `null` |
| `print-map.html` + `data/fujian-outline.js` | Printable A4 hand-drawn-style map of Fujian with a QR code per shop |
| `api/` | Tip collector for `suggest.html`: a small Node service plus Postgres on Render (Blueprint `api/render.yaml`, service `mindbridge-tips`). Read tips at `/tips?key=<ADMIN_KEY>`; the key is in the service's Environment tab on Render |
| `assets/fonts/` | 阿里巴巴普惠体 2.0, subset to the site's characters. After adding Chinese copy, re-run `python3 tools/subset_font.py` (needs fontTools, brotli and the fonts installed) |
| `data/site-config.js` | Site settings: public URL (for QR codes), 天地图 basemap key, form endpoint |
| `js/basemap.js` | Shared Leaflet basemap and pin helpers (天地图 when a key is set, else OpenStreetMap) |
| `data/articles-*.js` | All article content: Chinese verbatim from the client documents, plus English translations |
| `css/site.css` | Design system |
| `js/site.js` | Header and footer, 中/EN switch, accessibility panel, article cards |
| `js/reader.js` | Article reader, read-aloud, and the in-article tools |
| `source/` | The original Word documents and their extracted text |

## Bilingual

Each piece of text is written twice, as `<span lang="zh-CN">…</span><span lang="en">…</span>`, and `html[data-lang]` shows one language. The choice is remembered. Link to a fixed language with `?lang=en` or `?lang=zh`.

## Before launch: fill in or confirm

Search the HTML for `class="todo"`. Every placeholder is marked with it.

- Founder name, school, city and state; adult advisor; public email; contact for content corrections and safety issues
- Legal entity or fiscal sponsor; whether the project is a 501(c)(3)
- Revenue allocation per product, and the beneficiary
- Written permission from partners, and permission for any school name or logo
- Spot-check the source URLs in `data/*.js`. Some point to an organization's top-level page.
- Forms (volunteer application) are front-end only and need a real backend or form service
- Privacy policy for cookies, analytics and payment tools, and a COPPA review if children under 13 may submit information
