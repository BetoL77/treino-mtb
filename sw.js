/* Service worker do Treino MTB (R11 #26)
   - Arquivos do app: rede primeiro, mas espera no máximo 1,5 s; se a rede demorar
     (ou não tiver internet), abre com a última cópia guardada e atualiza em segundo plano.
   - Bibliotecas e fontes: abrem direto do cache e atualizam em segundo plano.
   - Chamadas ao Supabase (dados e login) nunca passam pelo cache. */
const CACHE = "mtb-app-v5";
const CORE = ["./", "index.html", "manifest.json", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png"];

self.addEventListener("install", ev => {
  ev.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", ev => {
  ev.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", ev => {
  const req = ev.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname.endsWith("supabase.co")) return; // dados: direto na rede
  const app = url.origin === location.origin;
  const lib = /(^|\.)(jsdelivr\.net|googleapis\.com|gstatic\.com)$/.test(url.hostname); // supabase-js e fontes
  if (!app && !lib) return;
  const save = res => {
    if (res && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  };
  const fresh = fetch(req).then(save);
  const cached = caches.match(req, {ignoreSearch: app})
    .then(hit => hit || (req.mode === "navigate" ? caches.match("index.html") : undefined));
  if (lib) { // cache primeiro, atualiza por trás
    ev.respondWith(cached.then(hit => hit || fresh));
    ev.waitUntil(fresh.catch(() => {}));
    return;
  }
  // app: rede com limite de 1,5 s; depois disso usa a cópia guardada (a rede continua e atualiza o cache)
  ev.respondWith(new Promise(resolve => {
    let done = false;
    const use = r => { if (!done && r) { done = true; resolve(r); } };
    const timer = setTimeout(() => cached.then(use), 1500);
    fresh.then(r => { clearTimeout(timer); use(r); })
      .catch(() => { clearTimeout(timer); cached.then(hit => { if (hit) use(hit); else if (!done) { done = true; resolve(Response.error()); } }); });
    // sem cópia guardada: continua esperando a rede
  }));
  ev.waitUntil(fresh.catch(() => {}));
});
