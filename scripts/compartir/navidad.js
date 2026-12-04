// Genera public/compartir-navidad.jpg: vista previa navideña al compartir nevux.ar (1200x630), sacada de la portada
// real (pueblo nevado, trineo, Papá Noel, logo con gorro). La cuenta regresiva se oculta porque en una foto quedaría vieja.
// Uso: node scripts/compartir/navidad.js [url]   (por defecto https://nevux.ar)
const path = require("path");
const { chromium } = require("playwright");
const url = process.argv[2] || "https://nevux.ar";
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await p.goto(url, { waitUntil: "networkidle" });
  await p.addStyleTag({ content: `
    canvas{display:none!important}
    .nvx-xmas section .rounded-2xl.border-amber-200\\/25{display:none!important}
    .nvx-xmas h1{font-size:84px!important}
    header nav{display:none!important}
    .nvx-xmas section h1 ~ *{display:none!important}
    .nvx-xmas section h1{margin-bottom:0!important}
  ` });
  // Etiqueta y precio de Navidad en lugar de la cuenta regresiva
  await p.evaluate(() => {
    const h = document.querySelector("h1"); if (!h) return;
    const t = document.createElement("div");
    t.innerHTML = '<span style="display:inline-flex;gap:8px;align-items:center;background:#d62839;color:#fff;font:800 15px/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;padding:9px 14px;border-radius:999px;box-shadow:0 10px 30px -8px rgba(214,40,57,.8)">🎄 Precio Navidad en tiendas</span>';
    t.style.marginBottom = "18px"; h.parentNode.insertBefore(t, h);
    const q = document.createElement("p");
    q.innerHTML = 'Rediseño de tiendas <b style="color:#fff">Tiendanube</b> y <b style="color:#fff">sitios web</b> a medida.';
    q.style.cssText = "margin-top:20px;font:500 26px/1.35 Inter,sans-serif;color:#d4d4d8;max-width:520px;text-shadow:0 2px 14px #050816";
    h.after(q);
  });
  // Momento en que el trineo cruza el cielo
  await p.waitForTimeout(8500);
  await p.screenshot({ path: path.join(__dirname, "..", "..", "public", "compartir-navidad.jpg"), type: "jpeg", quality: 88 });
  await b.close();
})();
