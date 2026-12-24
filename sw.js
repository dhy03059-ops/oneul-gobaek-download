// 오늘의 고백 — 오프라인용 서비스 워커
// 앱 파일을 기기에 저장해 두고, 인터넷이 없어도 열리게 합니다.
// 새 버전을 올릴 때는 VER를 바꿉니다(node tools/pwa.mjs가 자동으로 바꿈).
const VER = "f79c83980f";
const APP = "hcm-app-" + VER, FONT = "hcm-font";
const CORE = ["./", "index.html", "manifest.webmanifest", "data/confessions.js", "data/plan.js", "data/vermigli.js", "data/bible-krv.js", "data/topics.js", "data/tags.js", "data/seasons.js", "data/churchyear.js", "data/sync-config.js", "data/sync.js", "data/fb/firebase-app.js", "data/fb/firebase-auth.js", "data/fb/firebase-firestore-lite.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(CORE.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("hcm-app-") && k !== APP).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url);
  // 글꼴(Google Fonts): 한 번 받으면 기기에 두고 씀
  if (u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(FONT).then(async c => { const hit = await c.match(r); if (hit) return hit;
      try { const res = await fetch(r); if (res.ok || res.type === "opaque") c.put(r, res.clone()); return res; } catch (x) { return hit || Response.error(); } }));
    return;
  }
  if (u.origin !== location.origin) return;
  // 앱 파일: 저장해 둔 것을 바로 보여 주고, 뒤에서 새 것을 받아 다음에 씀
  e.respondWith(caches.open(APP).then(async c => {
    const key = r.mode === "navigate" ? "index.html" : r;
    const hit = await c.match(key, { ignoreSearch: r.mode === "navigate" });
    const net = fetch(r).then(res => { if (res.ok) c.put(key, res.clone()); return res; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    return (await net) || (r.mode === "navigate" ? c.match("index.html") : Response.error());
  }));
});

// 매일 알림을 누르면 열린 앱 창으로 가거나 새로 엶
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => { for (const c of cs) { if ("focus" in c) return c.focus(); } return self.clients.openWindow("./"); }));
});
