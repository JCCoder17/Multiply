
// Name of the app's cache
const CACHE_NAME = "multiply-v1";

// Files the app needs to work offline
const FILES_TO_CACHE = [
    "/Multiply/",
    "/Multiply/index.html",
    "/Multiply/style.css",
    "/Multiply/script.js",
    "/Multiply/manifest.json",
    "/Multiply/icons/icon-192.png",
    "/Multiply/icons/icon-512.png"
];

// Install the service worker and cache app files
self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(FILES_TO_CACHE);
        })
    );

});

// Serve cached files when offline
self.addEventListener("fetch", event => {

    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request);
        })
    );

});
