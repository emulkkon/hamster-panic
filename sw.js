const CACHE = 'hamster-panic-shell-v1';
const HOME = new URL('./index.html', self.registration.scope).href;
const ASSETS = ['./manifest.json', './icon-192.png', './icon-512.png'];
self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE);
        await cache.addAll([new Request(HOME, {cache: 'reload'}), ...ASSETS]);
        await self.skipWaiting();
    })());
});
self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        for (const key of await caches.keys()) {
            if (key.startsWith('hamster-panic-shell-') && key !== CACHE) await caches.delete(key);
        }
        await self.clients.claim();
    })());
});
self.addEventListener('fetch', event => {
    const request = event.request;
    const url = new URL(request.url);
    const scope = new URL(self.registration.scope);
    if (request.method !== 'GET' || url.origin !== scope.origin) return;
    if (request.mode === 'navigate' && (url.pathname === scope.pathname || url.pathname === new URL(HOME).pathname)) {
        event.respondWith((async () => {
            try {
                const response = await fetch(request, {cache: 'no-cache'});
                if (!response.ok) throw new Error('HTTP ' + response.status);
                const cache = await caches.open(CACHE);
                await cache.put(HOME, response.clone()).catch(() => {});
                return response;
            } catch (error) {
                return (await caches.match(HOME, {cacheName: CACHE})) || Response.error();
            }
        })());
    } else if (ASSETS.some(asset => new URL(asset, scope).href === url.href)) {
        event.respondWith(fetch(request).catch(async () => (await caches.match(request, {cacheName: CACHE})) || Response.error()));
    }
});
