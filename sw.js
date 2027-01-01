/* Keeps the whole app on the phone, so that it opens in a shop without internet. FILES is filled in when the web version is made: a new version has other checksums, so it is fetched as a whole or not at all. */
const FILES = {
 "ai.js": "9ff9e309e2fd32aa",
 "bone.png": "516923c3b034c406",
 "cook-art.js": "008137fb0ed8dfb6",
 "cook-dishes.js": "8fefa4dbcbbffa33",
 "cook-lab.js": "1cb358e650b61af0",
 "cook.js": "f3f1a78838d4aa6a",
 "default-list.js": "9a09b608d214737f",
 "dish-add.js": "38f46693a4165ce6",
 "dishes.js": "e35c85bef683a4bc",
 "dog.png": "dbfe3904b43ff7eb",
 "effects.js": "cf32093457e507d5",
 "fonts/OFL.txt": "36e04c783bae19c7",
 "fonts/atkinson-hyperlegible-latin-400-normal.woff2": "47874c3b91047e45",
 "fonts/atkinson-hyperlegible-latin-700-normal.woff2": "beefa9e2827a001e",
 "fonts/fredoka-latin-500-normal.woff2": "d9ca0de0aaddc3bf",
 "fonts/fredoka-latin-600-normal.woff2": "d2e6ffd4b134f7ea",
 "fonts/silkscreen-latin-400-normal.woff2": "b87af7de23630e29",
 "gear.js": "3ee045a563eb55f7",
 "i18n-cook.js": "ef85235c9cc89687",
 "i18n-guide.js": "bb2c396776d18f5a",
 "i18n.js": "9f76df97244487e0",
 "icons/kiwimango-180.png": "6f5fb6e84243ed81",
 "icons/summer-180.png": "99e3b94a8bee8886",
 "icons/usagi-180.png": "4359a096f262a827",
 "icons/usagi-192.png": "e7afa4ebded07661",
 "icons/usagi-512.png": "e53954317ce4de96",
 "icons/usagi-mask-512.png": "d473b3db8a667127",
 "index.html": "57c7b3913ed9df78",
 "journey.js": "66e4d344997d479b",
 "kit.js": "db446677503109f2",
 "kiwimango.png": "ea3a62cada6f1c5d",
 "local.js": "f8c0998dc315bb90",
 "manifest.webmanifest": "1f14e1ff6dac514c",
 "pet-kiwimango.js": "f19602f840e09aa8",
 "pet-summer.js": "9dbb9ea1c8d4888b",
 "pets.js": "c47f68d6e087cd30",
 "pixels.js": "fb37b23acecd1c73",
 "products.js": "1bcf89b7324e6c46",
 "shows.js": "25bf082224ea1839",
 "smoothie-lab.js": "d9ed4f3aa5e85651",
 "smoothies.js": "4d69400b30dc26a4",
 "stores.js": "1f08f3af7198605f",
 "summer.png": "b1d1789a09df9fe1",
 "web.js": "039f2c6d4f5c0a4b",
 "welcome.js": "ec4820cf158dc53e"
}, CACHE = "laspesa-dff06d6cbb6e";
const sum = async b => [...new Uint8Array(await crypto.subtle.digest("SHA-256", b))].map(x => x.toString(16).padStart(2, "0")).join("").slice(0, 16);
self.addEventListener("install", e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await Promise.all(Object.entries(FILES).map(async ([f, want]) => {
    const r = await fetch(f + "?v=" + want, { cache: "reload" }), b = await r.clone().arrayBuffer();
    if (!r.ok || await sum(b) !== want) throw new Error("not complete yet: " + f);   // half of a new version: try again at the next visit
    await c.put(f, new Response(b, { headers: { "content-type": r.headers.get("content-type") || "" } }));
  }));
})()));
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("laspesa-") && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("message", e => { if (e.data === "go") self.skipWaiting(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const home = new URL("./", location).pathname, f = u.pathname === home ? "index.html" : u.pathname.slice(home.length);
  if (u.pathname.startsWith(home) && f in FILES) e.respondWith(caches.open(CACHE).then(c => c.match(f)).then(r => r || fetch(e.request)));
});
