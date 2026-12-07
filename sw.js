// Service worker do cartão-resposta: funciona offline e se atualiza sozinho quando há internet.
const CACHE = "gabarito-20261207141031"; // carimbado pelo .githooks/pre-commit
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./favicon-32.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // versao.json sempre da rede: é por ele que a página descobre que saiu versão nova.
  if (url.origin === location.origin && url.pathname.endsWith("/versao.json")) return;
  // Página: rede primeiro (pega a versão nova), cache se estiver sem internet.
  if (req.mode === "navigate") {
    e.respondWith(fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put("./", c)); return r; })
      .catch(() => caches.match("./").then(r => r || caches.match("./index.html"))));
    return;
  }
  // Ícones, manifesto e fontes do Google: cache primeiro, atualizando por trás.
  if (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(CACHE).then(async k => {
      const hit = await k.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === "opaque") k.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
  }
});
