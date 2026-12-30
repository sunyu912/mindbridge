# Article data schema

Each data file is plain JS (no modules, works over file://) and pushes article objects:

```js
window.MB_ARTICLES = window.MB_ARTICLES || [];
window.MB_ARTICLES.push({
  id: "p01",                 // unique; p = parent series, k = knowledge, n = news
  series: "parents",         // "parents" | "knowledge" | "news"
  num: "01",
  img: "assets/p01.jpg",     // or null
  imgAlt: { zh: "…", en: "…" },
  date: "2026-09",           // publish/version date (ISO-ish)
  tag:     { zh: "家长支持", en: "Parent support" },     // category label
  title:   { zh: "…", en: "…" },
  summary: { zh: "…", en: "…" },                         // the 摘要 / standfirst
  keywords:{ zh: ["…"], en: ["…"] },                     // optional
  body: {
    zh: [ /* blocks */ ],
    en: [ /* blocks, same structure as zh */ ]
  },
  sources: [ { label: "APF What is the Function", url: "https://…" } ],  // url optional (null if unsure)
  note: { zh: "…", en: "…" }   // closing disclaimer line, optional
});
```

## Body blocks
- `{ h: "Section heading" }`
- `{ p: "Paragraph" }`
- `{ ul: ["item", "item"] }` – bullet list
- `{ ol: ["item", "item"] }` – numbered list / steps
- `{ quote: "A single key sentence worth pulling out" }` – pull quote (use 1 per article max, for the strongest closing idea)
- `{ callout: "Safety / when to seek professional help" }` – highlighted note
- `{ stat: [ { value: "1 / 127", label: "…", sub: "…" }, … ], note: "…" }` – big-number comparison

Chinese body text must be the source text **verbatim** (only fix obvious line-joining). Do not add facts.
English is a faithful, natural, warm translation for an international audience of parents/educators — not word-for-word, but no added or removed facts. Use "autistic people / autistic children" (identity-first) and "autism" for 孤独症/自闭症.
Do NOT include the "资料来源" heading or source lines inside body — put them in `sources`.

## Map places (`data/map-places.js`)

`window.MB_PLACES` is a list of places shown on `map.html`:

```js
{ id: "fuzhou-xingdian-xinyuan",        // unique, used in map.html#id
  cat: "shop" | "work" | "edu",         // pin colour and filter
  name: { zh, en }, city: { zh, en }, prov: { zh, en },
  addr: "street address (Chinese)", lat: 26.08, lng: 119.28,   // WGS84, approximate
  opened: "2025-04",                    // optional
  desc: { zh, en },                     // one or two factual sentences
  link: "official page to visit or enquire",   // optional
  phone: "public shop or office number",       // optional, never a private number
  src: { url, name },                   // REQUIRED: the public source this entry was checked against
  status: "confirmed" | "unconfirmed",  // "unconfirmed" shows a "to re-check" label
  geo: "address" | "landmark" | "street" | "district" | "city",   // how exact the pin is; shown on the place page
  more: {                               // optional, shown on place.html
    sells: { zh, en }, hours: { zh, en }, online: { zh, en }, onlineUrl: "…",
    runBy: { zh, en }, staff: { zh, en },   // staff: aggregate only, never an individual
    src: { url, name } } }              // source for the detail fields
```

`window.MB_CHANNELS` lists volunteer programmes and platform links (`kind`, `name`, `scope`, `desc`, `link`).
Update `window.MB_MAP_CHECKED` (YYYY-MM) whenever the list is re-verified.
Do not add anyone's personal name, photo or story to this file.

## Videos (`data/media.js`)

`MB_MEDIA[placeId] = { accounts: [{p, name, url?}], videos: [{url, title, outlet, date}] }`. Accounts must be the place's or its operator's own and named by a public source; an account without `url` (视频号, 公众号) gets a copy-name button. Videos must play without login. No personal accounts of staff or families.

## `data/voices.js` — 同行清单 (list.html)

`window.MB_VOICES`: `{ n, id?, tab: see|join|support, g: self|family|org|art|youth|pro|biz, zh, en, place? }`. `id` is the account ID people copy and search in the app; leave it out when the ID is a private contact. `place` links to a map place id.
`img` names the card picture, `assets/voices/<img>.jpg`.
