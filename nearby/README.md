# קרוב (Karov) — buzz when a friend is nearby

Prototype: friends open a link, join, and connect via an invite link. While the
page is open on both phones, each sends its GPS position every ~20 s; the
server tells both of them when they are within ~200 m, and both get a full-screen
alert + sound (+ vibration on Android).

- Live: https://karov.lipsky-wa-inbox.workers.dev/
- `worker.js` — Cloudflare Worker + one Durable Object (`Hub`): users and
  friend links in SQLite; latest positions in memory only (no history).
- `app.html` — the whole client (Hebrew, RTL, no build step).
- `deploy.sh` — deploys via the Cloudflare REST API.

Limits of this stage: works only while the page is open (browsers stop GPS in
the background); no vibration on iPhone browsers. Next stage = a real app
(Android APK + iPhone TestFlight) with background location.

Local test: `npx wrangler dev` with a wrangler.toml declaring the `HUB`
Durable Object (sqlite class `Hub`) and a Text rule for `*.html`.
