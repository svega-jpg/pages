const CACHE_NAME = 'powersync-v1';
const assets = [
    './',
    './index.html',
    './style.css',
    './script.js',
    './plano_vivienda.jpg'
];

// Instalar el Service Worker
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(assets);
        })
    );
});

// Estrategia de carga: Primero Cache, luego Red
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request);
        })
    );
});