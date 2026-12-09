// "Karov" (קרוב) — get a buzz when a friend who opted in is nearby.
// One Cloudflare Worker serves the page and the API; a single Durable Object
// ("Hub") keeps users and friend links in SQLite and the latest position of
// each user in memory only (no location history is ever stored).
import APP_HTML from "./app.html";

const RADIUS_M = 200;          // "nearby" distance
const FRESH_MS = 3 * 60 * 1000; // a position older than this is ignored
const MAX_ACCURACY_M = 300;    // ignore very rough GPS fixes for matching
const MIN_UPDATE_MS = 4000;    // basic rate limit per user

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) {
      const hub = env.HUB.get(env.HUB.idFromName("main"));
      return hub.fetch(request);
    }
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(APP_HTML, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-cache",
          "permissions-policy": "geolocation=(self)",
          "referrer-policy": "no-referrer",
        },
      });
    }
    return new Response("Not found", { status: 404 });
  },
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

function randomToken(bytes, alphabet = "abcdefghijkmnpqrstuvwxyz23456789") {
  const buf = crypto.getRandomValues(new Uint8Array(bytes));
  let s = "";
  for (const b of buf) s += alphabet[b % alphabet.length];
  return s;
}

function distanceM(a, b) {
  const R = 6371000, toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat), dLon = toRad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function cleanName(v) {
  if (typeof v !== "string") return "";
  return v.replace(/[\u0000-\u001f\u007f<>]/g, "").trim().slice(0, 40);
}

export class Hub {
  constructor(state) {
    this.sql = state.storage.sql;
    this.positions = new Map(); // pub -> {lat, lon, acc, t}  (memory only)
    this.sql.exec(`CREATE TABLE IF NOT EXISTS users (
      secret TEXT PRIMARY KEY, pub TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
      invite TEXT UNIQUE NOT NULL, created INTEGER NOT NULL)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS links (
      a TEXT NOT NULL, b TEXT NOT NULL, PRIMARY KEY (a, b))`);
  }

  userBySecret(request) {
    const auth = request.headers.get("authorization") || "";
    const secret = auth.startsWith("Bearer ") ? auth.slice(7) : "";
    if (!secret) return null;
    return this.sql.exec("SELECT pub, name, invite FROM users WHERE secret = ?", secret).toArray()[0] || null;
  }

  friendsOf(pub) {
    return this.sql.exec(
      `SELECT u.pub AS pub, u.name AS name FROM links l JOIN users u ON u.pub = l.b WHERE l.a = ? ORDER BY u.name`,
      pub).toArray();
  }

  async fetch(request) {
    if (request.method !== "POST") return json({ error: "method" }, 405);
    const path = new URL(request.url).pathname;
    let body = {};
    try { body = await request.json(); } catch { /* empty body is fine */ }

    if (path === "/api/join") {
      const name = cleanName(body.name);
      if (!name) return json({ error: "name" }, 400);
      const secret = randomToken(32), pub = randomToken(12), invite = randomToken(8);
      this.sql.exec("INSERT INTO users (secret, pub, name, invite, created) VALUES (?, ?, ?, ?, ?)",
        secret, pub, name, invite, Date.now());
      return json({ secret, pub, name, invite });
    }

    if (path === "/api/invite-info") {
      const row = this.sql.exec("SELECT name FROM users WHERE invite = ?", String(body.invite || "")).toArray()[0];
      return row ? json({ name: row.name }) : json({ error: "invite" }, 404);
    }

    const me = this.userBySecret(request);
    if (!me) return json({ error: "auth" }, 401);

    if (path === "/api/me") {
      return json({ pub: me.pub, name: me.name, invite: me.invite, friends: this.friendsOf(me.pub) });
    }

    if (path === "/api/accept") {
      const other = this.sql.exec("SELECT pub, name FROM users WHERE invite = ?", String(body.invite || "")).toArray()[0];
      if (!other) return json({ error: "invite" }, 404);
      if (other.pub === me.pub) return json({ error: "self" }, 400);
      this.sql.exec("INSERT OR IGNORE INTO links (a, b) VALUES (?, ?)", me.pub, other.pub);
      this.sql.exec("INSERT OR IGNORE INTO links (a, b) VALUES (?, ?)", other.pub, me.pub);
      return json({ ok: true, friend: other.name, friends: this.friendsOf(me.pub) });
    }

    if (path === "/api/remove") {
      const other = String(body.pub || "");
      this.sql.exec("DELETE FROM links WHERE (a = ? AND b = ?) OR (a = ? AND b = ?)", me.pub, other, other, me.pub);
      return json({ ok: true, friends: this.friendsOf(me.pub) });
    }

    if (path === "/api/pause") {
      this.positions.delete(me.pub);
      return json({ ok: true });
    }

    if (path === "/api/delete") {
      this.positions.delete(me.pub);
      this.sql.exec("DELETE FROM links WHERE a = ? OR b = ?", me.pub, me.pub);
      this.sql.exec("DELETE FROM users WHERE pub = ?", me.pub);
      return json({ ok: true });
    }

    if (path === "/api/loc") {
      const lat = Number(body.lat), lon = Number(body.lon), acc = Number(body.acc);
      if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
        return json({ error: "loc" }, 400);
      }
      const now = Date.now();
      const prev = this.positions.get(me.pub);
      if (!prev || now - prev.t >= MIN_UPDATE_MS) {
        this.positions.set(me.pub, { lat, lon, acc: Number.isFinite(acc) ? acc : 9999, t: now });
      }
      const mine = this.positions.get(me.pub);
      const near = [];
      for (const f of this.friendsOf(me.pub)) {
        const p = this.positions.get(f.pub);
        if (!p) continue;
        if (now - p.t > FRESH_MS) { this.positions.delete(f.pub); continue; }
        if (mine.acc > MAX_ACCURACY_M || p.acc > MAX_ACCURACY_M) continue;
        const d = distanceM(mine, p);
        if (d <= RADIUS_M) near.push({ pub: f.pub, name: f.name, dist: Math.max(50, Math.round(d / 50) * 50) });
      }
      return json({ near, radius: RADIUS_M });
    }

    return json({ error: "not found" }, 404);
  }
}
