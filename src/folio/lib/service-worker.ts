// The service worker's source. vite.config.ts writes it to /resume-builder/sw.js at build time
// with the build id baked in, so every deploy ships a "changed" worker: the browser installs it
// next to the running one, and components/update-notice.tsx offers the refresh. Its scope is
// /resume-builder/, so it never caches or intercepts the rest of the portfolio.
export function serviceWorkerSource(version: string) {
  return `
const VERSION = ${JSON.stringify(version)};
const CACHE = "folio-" + VERSION;

// Pages that open offline. Each is stored with the scripts, styles and fonts its
// HTML references, all from this same deploy so they always fit together.
// GitHub Pages serves each page as folder/index.html, so the trailing-slash URL is the one
// that answers 200 instead of a redirect.
const PAGES = ["/resume-builder/", "/resume-builder/editor/", "/resume-builder/templates/"];
const EXTRAS = [
  "/resume-builder/manifest.webmanifest",
  "/resume-builder/favicon.ico",
  "/resume-builder/icons/icon-192.png",
  "/resume-builder/icons/icon-512.png",
];
// Vite writes every script, stylesheet and font to /assets/ under a content-hashed name.
const ASSET_URL = /\\/assets\\/[^"'\\s\\\\)]+/g;
const FONT_FACE = /@font-face\\s*{[^}]*}/g;
const FONT_URL = /url\\(["']?([^"')]+\\.woff2)/g;
// U+0000-00FF, which minifiers may write as U+??.
const BASIC_LATIN = /unicode-range:\\s*U\\+(?:\\?\\?|0+-0*FF)(?![\\dA-F])/i;

self.addEventListener("install", (event) => {
  event.waitUntil(precache());
});

async function precache() {
  const cache = await caches.open(CACHE);
  const assets = new Set(EXTRAS);
  await Promise.all(
    PAGES.map(async (page) => {
      const response = await fetch(page, { cache: "reload" });
      if (!response.ok) throw new Error("Could not precache " + page);
      for (const [url] of (await response.clone().text()).matchAll(ASSET_URL)) assets.add(url);
      await cache.put(page, response);
    }),
  );
  // Fonts are only named in the stylesheets. Keep the basic Latin files so the
  // preview and PDF keep their typefaces offline; other scripts are cached on first use.
  await Promise.all(
    [...assets].filter((url) => url.endsWith(".css")).map(async (url) => {
      const css = await fetch(url).then((response) => response.text(), () => "");
      for (const [face] of css.matchAll(FONT_FACE)) {
        if (/unicode-range/i.test(face) && !BASIC_LATIN.test(face)) continue;
        for (const [, src] of face.matchAll(FONT_URL)) {
          assets.add(new URL(src, self.location.origin + url).pathname);
        }
      }
    }),
  );
  // One missing asset should not block the update; it is fetched on demand instead.
  await Promise.all([...assets].map((url) => cache.add(url).catch(() => {})));
}

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names.filter((name) => name.startsWith("folio-") && name !== CACHE).map((name) => caches.delete(name)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
  if (event.data?.type === "GET_VERSION") event.ports[0]?.postMessage(VERSION);
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(pageFromNetwork(request, url.pathname));
  } else if (url.pathname.startsWith("/assets/") || EXTRAS.includes(url.pathname)) {
    event.respondWith(fromCache(request));
  }
  // Everything else goes straight to the network.
});

// Online, pages always come from the server. Offline, the copy from install.
async function pageFromNetwork(request, pathname) {
  try {
    return await fetch(request);
  } catch (error) {
    const cached = await caches.match(pathname.replace(/([^/])$/, "$1/"), { cacheName: CACHE });
    if (cached) return cached;
    throw error;
  }
}

// Build assets have content-hashed names, so a cached copy never goes stale.
async function fromCache(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}
`;
}
