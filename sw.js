const CACHE_NAME = 'wa-clone-v1';
// Daftarkan semua file lokal Anda di sini agar bisa dibuka offline
const assets = [
  './',
  './index.html',
  './manifest.json',
  './icon.png' // Pastikan nama file ikon sesuai dengan yang ada di folder
];

// Tahap Install: Menyimpan file ke dalam Cache browser
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('PWA: Menyimpan aset ke cache');
      return cache.addAll(assets);
    })
  );
});

// Tahap Fetch: Mengambil data dari cache jika sedang offline
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      // Kembalikan file dari cache, atau ambil dari internet jika tidak ada di cache
      return response || fetch(event.request);
    })
  );
});
