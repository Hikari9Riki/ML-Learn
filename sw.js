const prefix = 'mlq-' + self.registration.scope + '::'
const name = prefix + '4f3b5c2e8cac9eaf'
const assets = ["./bot.svg","./icon1024.png","./icon180.png","./icon192.png","./icon512.png","./index.html","./manifest.webmanifest","./quest.png","./THIRD-PARTY.txt","./assets/index-CwYxlvKb.js","./assets/index-tbBHzZOY.css","./assets/inter-latin-wght-normal-B-_oQOMI.woff2","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2"]
const home = new URL('./index.html', self.registration.scope).href
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(name)
      .then((cache) =>
        cache.addAll(assets.map((path) => new Request(new URL(path, home), { cache: 'reload' }))),
      ),
  )
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys()
      await Promise.all(
        names.filter((n) => n.startsWith(prefix) && n !== name).map((n) => caches.delete(n)),
      )
      await self.clients.claim()
    })(),
  )
})
self.addEventListener('message', (event) => {
  if (event.data === 'activate') event.waitUntil(self.skipWaiting())
})
self.addEventListener('fetch', (event) => {
  const r = event.request
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return
  event.respondWith(
    (async () => {
      const cache = await caches.open(name)
      const response = await cache.match(r.mode === 'navigate' ? home : r)
      return response || fetch(r)
    })(),
  )
})

