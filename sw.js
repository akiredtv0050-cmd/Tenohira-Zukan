// てのひらどうぶつ図鑑 Service Worker（一度開けば、オフラインでも遊べるようにする）
const NAME = 'tenohira-zukan-', CACHE = NAME + 'v3.6.2';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))).then(() => c.add('./bgm/list.js').catch(() => {}))).then(() => self.skipWaiting()));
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
  if (req.mode === 'navigate' && !/\/(index\.html)?$/.test(url.pathname)) return;   // 画像の確認ページなど、ゲーム本体ではないページは残さない
  if (req.mode === 'navigate') { e.respondWith(fetch(req, { cache: 'no-cache' }).then(keep).catch(() => caches.open(CACHE).then(c => c.match('./index.html')))); return; }
  // 音声ファイル、曲のリスト、差し替え用の画像は、入れかえがすぐ分かるように、先にサーバーを見る。オフラインなら前に聞いたものを使う
  if (url.origin === location.origin && /\/(bgm|env|image)\//.test(url.pathname)) { if (req.headers.has('range')) return; e.respondWith(fetch(req, { cache: 'no-cache' }).then(keep).catch(() => caches.open(CACHE).then(c => c.match(req)).then(hit => hit || Response.error()))); return; }
  if (url.origin !== location.origin && !/^fonts\.(googleapis|gstatic)\.com$/.test(url.host)) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(req)).then(hit => hit || fetch(req).then(keep)));
});
