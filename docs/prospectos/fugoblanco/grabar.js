// Video de la vista previa: home, historias, producto y carrito (celu)
const { chromium } = require('playwright'); const fs = require('fs'); const D = __dirname + '/';
const cfg = fs.readFileSync(D + 'config.json', 'utf8'); const js = fs.readFileSync(D + 'fugo.js', 'utf8'); const V = process.env.VID || '/tmp/fgvid/';
(async () => {
  const b = await chromium.launch(); fs.rmSync(V, { recursive: true, force: true });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36', recordVideo: { dir: V, size: { width: 390, height: 844 } } });
  await ctx.route(/nevux\.ar\/media\/fugoblanco\//, r => { const n = r.request().url().split('/').pop(); try { r.fulfill({ body: fs.readFileSync(D + 'media/' + n), contentType: n.endsWith('.mp4') ? 'video/mp4' : 'image/jpeg' }); } catch (e) { r.abort(); } });
  await ctx.route(/nevux\.ar\/firma\.js/, r => r.fulfill({ body: fs.readFileSync(D + '../../../public/firma.js', 'utf8'), contentType: 'application/javascript' }));
  await ctx.route('https://nevux.ar/nevux-test.js', r => r.fulfill({ body: js, contentType: 'application/javascript' }));
  await ctx.addInitScript(c => { window.NEVUX_CFG = JSON.parse(c); document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('script'); s.src = 'https://nevux.ar/nevux-test.js'; document.head.appendChild(s); const x = document.createElement('style'); x.textContent = '.js-notification-cookie-banner,[class*=cookie]{display:none!important}'; document.head.appendChild(x); }); }, cfg);
  const p = await ctx.newPage(); const W = ms => p.waitForTimeout(ms);
  const suave = (y, ms) => p.evaluate(([y, ms]) => new Promise(r => { const y0 = scrollY, t = performance.now(); const f = n => { const q = Math.min(1, (n - t) / ms); scrollTo(0, y0 + (y - y0) * (q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2)); q < 1 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); }), [y, ms]);
  const baja = async (paso, pausa) => { let y = await p.evaluate(() => scrollY); for (let k = 0; k < 300; k++) { const fin = await p.evaluate(() => document.body.scrollHeight - innerHeight); if (y >= fin) break; y = Math.min(fin, y + paso); await suave(y, 1100); await W(pausa); } };
  const t0 = Date.now(); const marcas = [];
  await p.goto('https://fugoblanco.mitiendanube.com/', { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {}); await W(2000);
  marcas.push((Date.now() - t0) / 1000);
  await W(4000);
  // humo con el dedo sobre la portada
  for (let i = 0; i < 40; i++) { await p.mouse.move(60 + i * 7, 520 - Math.sin(i / 5) * 90); await W(25); }
  await W(800);
  // historias: Información y El local
  await suave(560, 1200); await W(1800);
  await p.click('.fg-hi .it[data-h="1"]'); await W(4200); await p.click('.fg-st .x'); await W(900); await p.click('.fg-hi .it[data-h="3"]'); await W(5500); await p.click('.fg-st .x'); await W(800);
  await baja(380, 1100);
  await W(2000);
  // Producto
  await p.goto('https://fugoblanco.mitiendanube.com/productos/remera-ignition-xkrzw/', { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {}); await W(3000);
  await baja(380, 1000); await W(1200); await suave(0, 2200); await W(1200);
  const talle = await p.$('[data-store^="product-form"] .btn-variant:not(.btn-variant-no-stock)'); if (talle) { await talle.click().catch(() => {}); await W(800); }
  await p.click('.js-addtocart:not(.js-addtocart-placeholder)').catch(() => {}); await W(3500);
  // Carrito
  const abierto = await p.evaluate(() => { const m = document.querySelector('#modal-cart'); return m && getComputedStyle(m).display !== 'none' && m.classList.contains('modal-show'); });
  if (!abierto) { await p.click('.js-modal-open[data-toggle="#modal-cart"], [data-component="cart-button"], .js-toggle-cart').catch(() => {}); await W(2500); }
  await p.mouse.move(200, 500); for (let k = 0; k < 6; k++) { await p.mouse.wheel(0, 260); await W(1200); }
  await W(2500); marcas.push((Date.now() - t0) / 1000);
  fs.writeFileSync(V + 'marcas.json', JSON.stringify(marcas)); await ctx.close(); await b.close();
})();
