/* MindBridge — tip collector for the Starlight Map.
   POST /tips          JSON from suggest.html → one row in Postgres
   GET  /health        wakes the service (free instances sleep when idle)
   GET  /tips?key=…    the stored tips as a simple page; key = ADMIN_KEY env var
   Env: DATABASE_URL (required), ADMIN_KEY (required to read), ALLOW_ORIGINS (comma list). */
"use strict";
const http = require("http");
const { Pool } = require("pg");

const PORT = process.env.PORT || 10000;
const ORIGINS = (process.env.ALLOW_ORIGINS || "https://mindbridge-75av.onrender.com").split(",").map((s) => s.trim());
const LOCAL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: /render\.com/.test(process.env.DATABASE_URL || "") ? { rejectUnauthorized: false } : false, max: 3 });

const ready = pool.query(`CREATE TABLE IF NOT EXISTS tips (
  id SERIAL PRIMARY KEY, created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  kind TEXT NOT NULL, category TEXT NOT NULL, name TEXT NOT NULL, city TEXT NOT NULL,
  address TEXT, link TEXT NOT NULL, note TEXT, contact TEXT, place_id TEXT, page_language TEXT,
  status TEXT NOT NULL DEFAULT 'new')`).catch((e) => console.error("db init failed:", e.message));

// at most 5 tips per address per hour, kept in memory
const hits = new Map();
function limited(ip) {
  const now = Date.now(), list = (hits.get(ip) || []).filter((t) => now - t < 3600e3);
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 5;
}
const KINDS = ["new", "fix", "closed"], CATS = ["shop", "work", "edu"];
const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function send(res, code, body, headers) {
  const json = typeof body !== "string";
  res.writeHead(code, Object.assign({ "Content-Type": json ? "application/json; charset=utf-8" : "text/html; charset=utf-8", "X-Content-Type-Options": "nosniff", "Cache-Control": "no-store" }, headers));
  res.end(json ? JSON.stringify(body) : body);
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x"), origin = req.headers.origin || "";
  const cors = ORIGINS.includes(origin) || LOCAL.test(origin) ? { "Access-Control-Allow-Origin": origin, Vary: "Origin", "Access-Control-Allow-Headers": "Content-Type, Accept", "Access-Control-Allow-Methods": "POST, GET, OPTIONS" } : {};
  try {
    if (req.method === "OPTIONS") return send(res, 204, "", cors);
    if (url.pathname === "/health") return send(res, 200, { ok: true }, cors);

    if (url.pathname === "/tips" && req.method === "POST") {
      const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();
      if (limited(ip)) return send(res, 429, { error: "too many" }, cors);
      let raw = "";
      for await (const chunk of req) { raw += chunk; if (raw.length > 8000) return send(res, 413, { error: "too large" }, cors); }
      let d; try { d = JSON.parse(raw); } catch (e) { return send(res, 400, { error: "bad json" }, cors); }
      const t = { kind: str(d.kind, 10), category: str(d.category, 10), name: str(d.name, 80), city: str(d.city, 40), address: str(d.address, 120),
        link: str(d.link, 400), note: str(d.note, 800), contact: str(d.contact, 120), place_id: str(d.place_id, 80), page_language: str(d.page_language, 5) };
      if (!KINDS.includes(t.kind) || !CATS.includes(t.category) || !t.name || !t.city || !/^https?:\/\/\S+\.\S+/i.test(t.link)) return send(res, 422, { error: "invalid" }, cors);
      await ready;
      await pool.query("INSERT INTO tips (kind, category, name, city, address, link, note, contact, place_id, page_language) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)",
        [t.kind, t.category, t.name, t.city, t.address, t.link, t.note, t.contact, t.place_id, t.page_language]);
      return send(res, 201, { ok: true }, cors);
    }

    if (url.pathname === "/tips" && req.method === "GET") {
      const key = process.env.ADMIN_KEY;
      if (!key || url.searchParams.get("key") !== key) return send(res, 403, { error: "forbidden" });
      await ready;
      const r = await pool.query("SELECT * FROM tips ORDER BY id DESC LIMIT 500");
      const rows = r.rows.map((x) => `<tr><td>${x.id}</td><td>${esc(x.created_at.toISOString().slice(0, 16).replace("T", " "))}</td><td>${esc(x.kind)}</td><td>${esc(x.category)}</td><td><b>${esc(x.name)}</b><br>${esc(x.city)} ${esc(x.address)}</td><td><a href="${esc(x.link)}" rel="noopener noreferrer" target="_blank">${esc(x.link)}</a></td><td>${esc(x.note)}</td><td>${esc(x.contact)}</td><td>${esc(x.place_id)}</td></tr>`).join("");
      return send(res, 200, `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Starlight Map tips</title><style>body{font:14px/1.5 system-ui,sans-serif;margin:24px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ddd;padding:6px 8px;vertical-align:top;text-align:left}th{background:#f4f1ea}td{max-width:320px;word-break:break-word}</style><h1>Starlight Map tips (${r.rows.length})</h1><table><tr><th>#</th><th>UTC</th><th>Type</th><th>Cat</th><th>Place</th><th>Source link</th><th>Note</th><th>Contact</th><th>Map id</th></tr>${rows}</table>`);
    }
    send(res, 404, { error: "not found" }, cors);
  } catch (e) {
    console.error(e.message);
    send(res, 500, { error: "server" }, cors);
  }
}).listen(PORT, () => console.log("tips service on " + PORT));
