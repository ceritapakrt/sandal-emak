// Simpan semua berkas supaya bisa dimainkan tanpa internet. Jaringan selalu didahulukan, jadi versi lama tidak tersangkut.
const CACHE = 'sandal-emak-v1.0.1';
const FILES = ['./', './index.html', './manifest.webmanifest', './css/style.css', './fonts/lilita.woff2', './fonts/baloo-500.woff2', './fonts/baloo-700.woff2', './fonts/baloo-800.woff2',
  './js/main.js', './js/data.js', './js/core.js', './js/art.js', './js/latar.js', './js/render.js', './js/beranda.js', './js/audio.js', './js/suara-peta.js', './js/ui.js', './js/simpan.js', './js/analytics.js', './js/kartu.js', './js/traktir.js',
  './audio/efek.mp3', './audio/m-beranda.mp3', './audio/m-main.mp3', './audio/m-main2.mp3', './audio/m-bos.mp3', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((q) => q.startsWith('sandal-emak-') && q !== CACHE).map((q) => caches.delete(q)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // 'no-cache' = selalu bertanya ke server dulu, supaya berkas lama dan baru tidak tercampur setelah rilis
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => { if (r.ok && r.status === 200) { const s = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, s)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
