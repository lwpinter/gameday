const cacheName = "island-" + self.registration.scope + "-oct23-v2";
const files = [
  "./",
  "index.html",
  "assets/images/puzzle.svg","style.css","assets/images/island.svg",
  "config.js",
  "script.js","characters.js","animations.js","adventure-map.js","story-games.js","bonus.js","wrapped.js","studio.js",
  "activities.js",
  "questions.js",
  "minigames.js",
  "wheel.js",
  "achievements.js",
  "storage.js","memories.js",
  "finale.js",
  "manifest.json",
  "assets/images/postcard.svg",
  "assets/icons/192.png",
  "assets/icons/512.png",
  "assets/fonts/caveat.woff2",
  "assets/fonts/nunito.woff2",
  "assets/fonts/lilita-one.woff2",
  "invitation.html",
  "invitation.js",
  "qr.js",
];
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(cacheName)
      .then((c) => c.addAll(files))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      for (let k of await caches.keys())
        if (k.startsWith("island-" + self.registration.scope + "-") && k !== cacheName)
          await caches.delete(k);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      try {
        let response = await fetch(e.request, { cache: "no-cache" });
        if (response.status === 200) {
          await cache.put(e.request, response.clone()).catch(() => {});
        }
        return response;
      } catch {
        return (await cache.match(e.request, { ignoreSearch: true })) || Response.error();
      }
    })(),
  );
});
self.addEventListener("message", (event) => {
  if (!Array.isArray(event.data?.extras)) return;
  const urls = event.data.extras.filter((path) => {
    const url = new URL(path, self.registration.scope);
    return url.href.startsWith(self.registration.scope);
  });
  event.waitUntil(
    caches.open(cacheName).then((cache) => Promise.allSettled(urls.map((url) => cache.add(url)))),
  );
});
