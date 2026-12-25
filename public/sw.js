// Cho LoveConan mở được khi mất mạng. Trang luôn lấy bản mới trên mạng trước, chỉ dùng bản lưu khi không tải được.
// Video và mọi thứ ngoài trang này không đi qua đây. Đổi cách lưu thì tăng số ở CACHE.
const CACHE = "loveconan-1";
const BASE = new URL(self.registration.scope).pathname;
const CORE = ["", "so-tham-tu", "tim-kiem", "nhan-vat", "ngoai-mang", "ho-so/ao-den", "ho-so/kaito-kid", "ho-so/tham-tu-nhi", "ho-so/hattori-heiji", "ho-so/shinichi-ran", "ho-so/haibara-ai"];
const MAX = 500;

const bare = (url) => { const u = new URL(url, self.location.origin); return u.origin + u.pathname; };

async function keep(url, res) {
  if (!res.ok || res.redirected) return;
  const c = await caches.open(CACHE);
  await c.put(bare(url), res);
}

async function precache() {
  const assets = new Set();
  await Promise.all(CORE.map(async (p) => {
    const res = await fetch(BASE + p, { cache: "no-cache" });
    if (!res.ok) return;
    const html = await res.clone().text();
    for (const [hit] of html.matchAll(/\/_next\/static\/[\w./~-]+\.(?:js|css|woff2|svg)/g)) assets.add(BASE + hit.slice(1));
    await keep(BASE + p, res);
  }));
  await Promise.all([...assets].map(async (u) => keep(u, await fetch(u))));
}

async function trim() {
  const c = await caches.open(CACHE), keys = await c.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - MAX)).map((k) => c.delete(k)));
}

self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(precache().catch(() => {})); });
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("loveconan-") && k !== CACHE) await caches.delete(k);
    await trim();
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (e) => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  const saved = async () => (await caches.open(CACHE)).match(bare(request.url));

  // Tệp có mã băm trong tên thì không bao giờ đổi: dùng bản lưu ngay
  if (url.pathname.startsWith(`${BASE}_next/static/`)) {
    e.respondWith((async () => {
      const hit = await saved();
      if (hit) return hit;
      const res = await fetch(request);
      e.waitUntil(keep(request.url, res.clone()));
      return res;
    })());
    return;
  }

  e.respondWith((async () => {
    try {
      const res = await fetch(request);
      e.waitUntil(keep(request.url, res.clone()));
      return res;
    } catch (err) {
      const hit = await saved();
      if (hit) return hit;
      const off = request.mode === "navigate" && (await (await caches.open(CACHE)).match(bare(`${BASE}ngoai-mang`)));
      if (off) return off;
      throw err;
    }
  })());
});
