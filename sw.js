const CACHE_NAME = 'qubic-wallet-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // ปล่อยผ่าน Network ตามปกติเพื่อให้ราคาและ RPC Mainnet อัปเดตสดเสมอ
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
});
