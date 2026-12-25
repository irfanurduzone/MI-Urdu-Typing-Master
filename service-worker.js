// MI Urdu Zone — Minimal Service Worker
// صرف PWA install کے لیے (آف لائن نہیں)

self.addEventListener('install', (e) => {
    self.skipWaiting();
});

self.addEventListener('activate', (e) => {
    e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
    // کچھ نہیں — صرف network
});