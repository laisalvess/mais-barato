self.addEventListener("install", event =>  {
    event.waiUntil(
        caches.open("app-saudacao-cache").then(cache => {
            return cache.addAll([
                "index.html",
                "manifest.json",
                "icon-192.png",
                "icon-512.png"
            ]);
        })
    );
});

self.addEventListener("fetch", event => {
    event.respondWith(
        cacher.match(event.request).then(responde => response || fetch(event.request))
    );
});