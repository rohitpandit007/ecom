const CACHE_NAME = 'swiftshop-v1';
const ASSETS = [
    '/',
    '/index.html',
    '/cart.html',
    '/css/global.css',
    '/js/main.js',
    '/js/store.js',
    '/js/api.js',
    '/js/components.js',
    '/assets/icons/sprite.svg'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('fetch', (event) => {
    // Network first, then cache
    event.respondWith(
        fetch(event.request)
            .then((response) => {
                const clonedResponse = response.clone();
                caches.open(CACHE_NAME).then((cache) => {
                    cache.put(event.request, clonedResponse);
                });
                return response;
            })
            .catch(() => {
                return caches.match(event.request);
            })
    );
});
