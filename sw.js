/* Rota COFEN — service worker gerado por tools/build_sw.py. Versão f06943501d */
var CACHE = "rota-cofen-f06943501d";
var ARQUIVOS = [
 "index.html",
 "styles.css",
 "app.js",
 "manifest.json",
 "data/b1.js",
 "data/b2.js",
 "data/b3.js",
 "data/c1.js",
 "data/c2.js",
 "data/c3.js",
 "data/e1.js",
 "data/e2.js",
 "data/e3.js",
 "data/e4.js",
 "data/e5.js",
 "data/e6.js",
 "data/e7.js",
 "data/e8.js",
 "data/leis-index.js",
 "data/leis/cc.json",
 "data/leis/cf88.json",
 "data/leis/clt.json",
 "data/leis/cpc.json",
 "data/leis/d11129.json",
 "data/leis/d1171.json",
 "data/leis/d12002.json",
 "data/leis/d20910.json",
 "data/leis/d7724.json",
 "data/leis/d94406.json",
 "data/leis/d9830.json",
 "data/leis/dl200.json",
 "data/leis/dl779.json",
 "data/leis/index.json",
 "data/leis/l10259.json",
 "data/leis/l10741.json",
 "data/leis/l11419.json",
 "data/leis/l11788.json",
 "data/leis/l12016.json",
 "data/leis/l12506.json",
 "data/leis/l12514.json",
 "data/leis/l12527.json",
 "data/leis/l12813.json",
 "data/leis/l12846.json",
 "data/leis/l13140.json",
 "data/leis/l13146.json",
 "data/leis/l13300.json",
 "data/leis/l13303.json",
 "data/leis/l13460.json",
 "data/leis/l13467.json",
 "data/leis/l13709.json",
 "data/leis/l13874.json",
 "data/leis/l14133.json",
 "data/leis/l14230.json",
 "data/leis/l4090.json",
 "data/leis/l4717.json",
 "data/leis/l4749.json",
 "data/leis/l5584.json",
 "data/leis/l5905.json",
 "data/leis/l6019.json",
 "data/leis/l605.json",
 "data/leis/l6830.json",
 "data/leis/l6839.json",
 "data/leis/l7347.json",
 "data/leis/l7498.json",
 "data/leis/l8036.json",
 "data/leis/l8080.json",
 "data/leis/l8112.json",
 "data/leis/l8142.json",
 "data/leis/l8429.json",
 "data/leis/l8443.json",
 "data/leis/l8906.json",
 "data/leis/l9289.json",
 "data/leis/l9307.json",
 "data/leis/l9507.json",
 "data/leis/l9784.json",
 "data/leis/l9868.json",
 "data/leis/l9873.json",
 "data/leis/l9882.json",
 "data/leis/lcp95.json",
 "data/leis/lindb.json",
 "data/leis/rc507.json",
 "data/leis/rc564.json",
 "data/leis/rc706.json",
 "data/leis/rc726.json",
 "data/leis/rc751.json",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon-maskable-512.png"
];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    // pré-cache tolerante: um arquivo ausente não impede a instalação
    return Promise.all(ARQUIVOS.map(function (a) { return c.add(a).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (r) {
    if (r) return r;
    return fetch(e.request).then(function (resp) {
      if (resp && resp.ok) { var cp = resp.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); }
      return resp;
    }).catch(function () { return e.request.mode === "navigate" ? caches.match("index.html") : undefined; });
  }));
});
