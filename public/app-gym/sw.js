// Service worker de la app de Power Gym.
// Guarda la app en el celular (páginas, código e íconos) para que abra sin internet.
// Los datos de los socios no pasan por acá: los maneja la app (copia en el celular y cambios que se envían al volver la conexión).
const CACHE = "pg-app-v3";
const SIN_RED =
  '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Power Gym</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#07050c;color:#fff;font-family:system-ui;text-align:center;padding:24px"><div><img src="/app-gym/app-192.png" width="96" height="96" style="border-radius:22px"><h1 style="font-size:20px;margin:18px 0 6px">Sin conexión</h1><p style="color:#a7a3b5;margin:0 0 20px">Abrí la app una vez con internet para poder usarla sin conexión.</p><button onclick="location.reload()" style="background:#a6f01e;border:0;border-radius:12px;padding:12px 22px;font-weight:700;font-size:15px">Reintentar</button></div>';

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["/app-gym/app-192.png"]).catch(() => {})));
});
self.addEventListener("activate", (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  )
);

const guardar = (req, res) => {
  if (res && res.ok && res.type === "basic") {
    const copia = res.clone();
    caches.open(CACHE).then((c) => c.put(req, copia)).catch(() => {});
  }
  return res;
};

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || url.pathname.startsWith("/api/")) return;

  // Código con nombre único (no cambia nunca): primero el celular, si no está, internet
  if (url.pathname.startsWith("/_next/static/")) {
    e.respondWith(caches.match(req).then((r) => r || fetch(req).then((res) => guardar(req, res))));
    return;
  }
  // Páginas y archivos de la app: primero internet (siempre lo último), sin conexión la copia guardada
  if (req.mode === "navigate" || url.pathname.startsWith("/app-gym/") || url.searchParams.has("_rsc")) {
    // Con señal débil el pedido puede quedar colgado: si en 3 s no llega nada, se abre la copia guardada
    const red = fetch(req).then((res) => guardar(req, res));
    const lento = new Promise((ok, mal) => setTimeout(() => caches.match(req, { ignoreSearch: req.mode === "navigate" }).then((r) => (r ? ok(r) : red.then(ok, mal))), 3000));
    e.respondWith(
      Promise.race([red, lento])
        .catch(() =>
          caches.match(req, { ignoreSearch: req.mode === "navigate" }).then(
            (r) => r || (req.mode === "navigate" ? new Response(SIN_RED, { headers: { "Content-Type": "text/html; charset=utf-8" } }) : Response.error())
          )
        )
    );
  }
});
