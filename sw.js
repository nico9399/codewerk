// Offline-Cache. Bei Änderungen die Versionsnummer hochzählen.
const CACHE = "codewerk-v44";
const FILES = ["./", "index.html", "styles.css", "js/util.js", "data/mathe.js", "data/mathe2.js", "data/mathe3.js", "data/mathe4.js", "data/mathe5.js", "data/ki.js", "data/ki2.js", "data/wi.js", "data/wi2.js", "data/wi3.js", "data/wi4.js", "data/vwl.js", "data/bwl.js", "data/cs.js", "data/cs2.js", "data/cs3.js", "data/ti.js", "data/am.js", "data/sec.js", "data/db.js", "data/db2.js", "data/glossar.js", "data/formeln.js", "data/englisch.js", "data/klausurtraining.js", "data/studium.js", "data/modmap.js", "data/klausuren.js", "data/extra.js", "data/extra2.js", "js/app.js", "vendor/sql-wasm.js", "vendor/sql-wasm.wasm", "manifest.json", "fonts/bricolage.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Netz zuerst (Updates kommen sofort an), offline aus dem Cache
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request, { cache: "no-cache" }).then((r) => {
      if (r.ok && new URL(e.request.url).origin === self.location.origin) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
