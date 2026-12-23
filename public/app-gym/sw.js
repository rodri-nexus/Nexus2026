// Service worker de la app de Power Gym: permite instalarla y muestra un aviso si no hay conexión.
// No guarda datos de socios: todo se pide siempre al servidor.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(
    fetch(e.request).catch(
      () =>
        new Response(
          '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Power Gym</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#07050c;color:#fff;font-family:system-ui;text-align:center;padding:24px"><div><img src="/app-gym/app-192.png" width="96" height="96" style="border-radius:22px"><h1 style="font-size:20px;margin:18px 0 6px">Sin conexión</h1><p style="color:#a7a3b5;margin:0 0 20px">Revisá el wifi o los datos y volvé a intentar.</p><button onclick="location.reload()" style="background:#a6f01e;border:0;border-radius:12px;padding:12px 22px;font-weight:700;font-size:15px">Reintentar</button></div>',
          { headers: { "Content-Type": "text/html; charset=utf-8" } }
        )
    )
  );
});
