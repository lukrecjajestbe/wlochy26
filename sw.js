const CACHE = "wlochy26";
const FILES = ["./", "style.css", "app.js", "icon.svg", "mapa-27.jpg", "fonts/josefin-latin.woff2", "fonts/josefin-latin-ext.woff2"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

async function answer(request) {
  const cache = await caches.open(CACHE);
  try {
    const fresh = await fetch(request, { signal: AbortSignal.timeout(4000) });
    if (fresh.ok) await cache.put(request, fresh.clone());
    return fresh;
  } catch {
    return (await cache.match(request, { ignoreSearch: true })) ?? Response.error();
  }
}

self.addEventListener("fetch", (e) => {
  const sameOrigin = new URL(e.request.url).origin === location.origin;
  if (e.request.method === "GET" && sameOrigin) e.respondWith(answer(e.request));
});
