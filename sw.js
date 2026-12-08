// 工具庫：離線快取。改了 index.html 或圖示後，把 VERSION 加一，手機才會換新版。
const VERSION = 'v2';
// 快取名稱要專屬：github.io 同一帳號的網站共用快取空間，只能清自己的
const PREFIX = 'toollib-shell-';
const SHELL = PREFIX + VERSION;
const SHELL_FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
const TIMEOUT = 3000; // 網路超過這麼久沒回應，就先開快取版
const fromCache = key => caches.open(SHELL).then(c => c.match(key));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k.startsWith(PREFIX) && k !== SHELL).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // GitHub API 等外部請求不經過快取

  // 頁面本身：先抓網路拿最新版，沒網路或太慢才用快取（分享進來的 ?url=… 也走這裡）
  if (req.mode === 'navigate' || url.pathname.endsWith('.html')) {
    const net = fetch(req);
    // 就算已經先開了快取版，也讓下載做完，下次開就是新版
    e.waitUntil(net.then(res => {
      if (!res.ok) return;
      const copy = res.clone();
      return caches.open(SHELL).then(c => c.put('./index.html', copy));
    }).catch(() => {}));
    e.respondWith(fromCache('./index.html').then(hit => {
      if (!hit) return net; // 沒有快取可用，只能等網路
      const slow = new Promise(done => setTimeout(done, TIMEOUT, hit));
      return Promise.race([net.catch(() => hit), slow]);
    }));
    return;
  }

  // 其他檔案：快取優先
  e.respondWith(fromCache(req).then(hit => hit || fetch(req)));
});
