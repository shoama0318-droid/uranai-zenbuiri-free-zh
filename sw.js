/* 占卜全集 ― 珑珑的占卜屋（free） service worker
   缓存应用本体一套，离线也能打开。不进行外部通信。更新时请提升缓存名版本。 */
"use strict";
const CACHE = "uranai-zenbuiri-zh-free-v1.1.0";
const ASSETS = ["./", "index.html", "manifest.webmanifest",
  "icon-192.png", "icon-512.png", "icon-maskable-512.png",
  "apple-touch-icon.png", "favicon-32.png"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => Promise.allSettled(ASSETS.map(a => cache.add(a))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys
      .filter(k => k.startsWith("uranai-zenbuiri-zh-") && k !== CACHE)
      .map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  event.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => {
    const network = fetch(req).then(res => {
      if (res && res.ok && new URL(req.url).origin === self.location.origin) {
        const copy = res.clone();
        caches.open(CACHE).then(cache => cache.put(req, copy));
      }
      return res;
    }).catch(() => hit || (req.mode === "navigate" ? caches.match("index.html") : undefined));
    return hit || network;
  }));
});
