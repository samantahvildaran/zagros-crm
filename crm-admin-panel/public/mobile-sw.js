/* Mobile-only PWA service worker.
   Intentionally does not cache authenticated API responses. */

const VERSION = "crm-mobile-ios-v2";
const SHELL_CACHE = `${VERSION}-shell`;
const SHELL_ASSETS = [
  "/mobile-manifest-v2.json",
  "/mobile-pwa/icon-192.png",
  "/mobile-pwa/icon-512.png",
  "/mobile-pwa/icon-maskable-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL_ASSETS))
      .catch(() => undefined)
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("crm-mobile-") && key !== SHELL_CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Never cache or synthesize authenticated API responses.
  if (url.origin !== self.location.origin || url.pathname.startsWith("/mobile/api/")) {
    return;
  }

  // Keep the worker mobile-only.
  if (!url.pathname.startsWith("/mobile") && !url.pathname.startsWith("/mobile-pwa/")) {
    return;
  }

  if (request.mode === "navigate") {
    // Authenticated HTML is always network-first and is never persisted in the cache.
    event.respondWith(fetch(request).catch(() => Response.error()));
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;

      return fetch(request).then((response) => {
        if (!response || !response.ok) return response;

        const copy = response.clone();
        caches.open(SHELL_CACHE).then((cache) => cache.put(request, copy));
        return response;
      });
    }),
  );
});
