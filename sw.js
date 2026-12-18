// Halves service worker: keeps the app's own files on the device so it plays offline.
// VERSION is stamped from the app version by build.ts, so every release replaces the cached copies (26.8.0 and 26.8.1 forgot
// the hand bump and phones kept the 26.6.0 tester checklist, 83 cases instead of 93; Adam, 9 Dec 2026).
const VERSION = "halves-26.10.1";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "icon-maskable-512.png", "uat.json"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network first for the page itself (so updates arrive when online), cache first for everything else.
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate" || new URL(req.url).pathname.endsWith("/uat.json")) {   // the page and the tester checklist: network first
    e.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req.mode === "navigate" ? "index.html" : req, copy)); return res; })
        .catch(() => caches.match(req.mode === "navigate" ? "index.html" : req))
    );
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
