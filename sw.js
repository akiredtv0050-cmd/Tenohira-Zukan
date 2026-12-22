// てのひらどうぶつ図鑑 Service Worker（一度開けば、オフラインでも遊べるようにする）
const NAME = 'tenohira-zukan-', CACHE = NAME + 'v2.0.0';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
// 消すのは、このゲームの古いキャッシュだけ（同じアカウントの別のゲームには触らない）
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(NAME) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url), keep = res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req.mode === 'navigate' ? './index.html' : req, copy)); } return res; };
  // ページ本体は、いつもサーバーに新しい版がないか確かめる（更新をすぐ反映）、アイコンや文字はキャッシュ優先
  if (req.mode === 'navigate') { e.respondWith(fetch(req, { cache: 'no-cache' }).then(keep).catch(() => caches.open(CACHE).then(c => c.match('./index.html')))); return; }
  if (url.origin !== location.origin && !/^fonts\.(googleapis|gstatic)\.com$/.test(url.host)) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(req)).then(hit => hit || fetch(req).then(keep)));
});
