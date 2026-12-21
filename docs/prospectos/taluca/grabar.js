// Video de la vista previa: home, historias, producto y carrito (celu)
const { chromium } = require('playwright'); const fs = require('fs'); const D = __dirname + '/';
const cfg = fs.readFileSync(D + 'config.json', 'utf8'); const js = fs.readFileSync(D + 'taluca.js', 'utf8'); const V = process.env.VID || '/tmp/claude-0/talucavid/';
(async () => {
  const b = await chromium.launch(); fs.rmSync(V, { recursive: true, force: true });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36', recordVideo: { dir: V, size: { width: 390, height: 844 } } });
  await ctx.route(/nevux\.ar\/media\/taluca\//, r => { const n = new URL(r.request().url()).pathname.split('/').pop(); try { r.fulfill({ body: fs.readFileSync(D + 'media/' + n), contentType: n.endsWith('.mp4') ? 'video/mp4' : n.endsWith('.webp') ? 'image/webp' : (n.endsWith('.png')?'image/png':'image/jpeg') }); } catch (e) { r.abort(); } });
  await ctx.route(/nevux\.ar\/firma\.js/, r => r.fulfill({ body: fs.readFileSync('/home/user/wtnzpc/public/firma.js', 'utf8'), contentType: 'application/javascript' }));
  await ctx.route('https://nevux.ar/nevux-test.js', r => r.fulfill({ body: js, contentType: 'application/javascript' }));
  await ctx.addInitScript(c => { window.NEVUX_CFG = JSON.parse(c); document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('script'); s.src = 'https://nevux.ar/nevux-test.js'; document.head.appendChild(s); const x = document.createElement('style'); x.textContent = '.js-notification-cookie-banner,[class*=cookie]{display:none!important}'; document.head.appendChild(x); }); }, cfg);
  const p = await ctx.newPage(); const W = ms => p.waitForTimeout(ms);
  const suave = (y, ms) => p.evaluate(([y, ms]) => new Promise(r => { const y0 = scrollY, t = performance.now(); const f = n => { const q = Math.min(1, (n - t) / ms); scrollTo(0, y0 + (y - y0) * (q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2)); q < 1 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); }), [y, ms]);
  const baja = async (paso, pausa) => { let y = await p.evaluate(() => scrollY); for (let k = 0; k < 300; k++) { const fin = await p.evaluate(() => document.body.scrollHeight - innerHeight); if (y >= fin) break; y = Math.min(fin, y + paso); await suave(y, 1100); await W(pausa); } };
  const t0 = Date.now(); const marcas = [];
  await p.goto('https://www.taluca.com.ar/', { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {}); await W(2000);
  await p.evaluate(() => window.tlLogo && window.tlLogo());
  marcas.push((Date.now() - t0) / 1000);
  await W(5500);
  // historias
  await suave(520, 1200); await W(1500);
  await p.evaluate(() => document.querySelector('.tl-hi .it[data-h="0"]').click()); await W(5000); await p.evaluate(() => document.querySelector('.tl-vs .zn.b').click()); await W(4500); await p.evaluate(() => document.querySelector('.tl-vs .hd button').click()); await W(900);
  await suave(1400, 1400); await W(1200); await suave(2300, 1400); await W(1500);
  for (const y of [2900, 3500, 4100, 4700]) { await suave(y, 1200); await W(1100); }
  await p.evaluate(() => { const b = document.querySelector('.tl-pe .tb button[data-t="m"]'); b && b.scrollIntoView({ behavior: 'smooth', block: 'center' }); }); await W(1800);
  await p.evaluate(() => document.querySelector('.tl-pe .tb button[data-t="m"]').click()); await W(2000);
  await baja(380, 1100);
  await W(2000);
  // Producto
  await p.goto('https://www.taluca.com.ar/productos/lattafa-yara-rosa/', { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {}); await W(3000);
  await baja(380, 1000); await W(1200); await suave(0, 2200); await W(1200);
  await p.evaluate(() => document.querySelector('#product_form').scrollIntoView({ behavior: 'smooth', block: 'center' })); await W(1500);
  await p.click('.js-addtocart:not(.js-addtocart-placeholder)').catch(() => {}); await W(3500);
  // Carrito
  const abierto = await p.evaluate(() => { const m = document.querySelector('#modal-cart'); return m && getComputedStyle(m).display !== 'none' && m.classList.contains('modal-show'); });
  if (!abierto) { await p.click('[data-toggle="#modal-cart"]').catch(() => {}); await W(2500); }
  await W(1500);
  await p.evaluate(() => { const x = document.querySelector('.tl-cb .sx'); if (x) x.scrollIntoView({ behavior: 'smooth', block: 'center' }); }); await W(2200);
  await p.evaluate(() => { const r = document.querySelector('.tl-cb .rl'); if (r) r.scrollTo({ left: 280, behavior: 'smooth' }); }); await W(1600);
  await p.evaluate(() => { const r = document.querySelector('.tl-cb .rl'); if (r) r.scrollTo({ left: 0, behavior: 'smooth' }); }); await W(1200);
  await p.click('.tl-cb .xi button').catch(() => {}); await W(4500);
  await p.evaluate(() => { const x = document.querySelector('#modal-cart .js-ajax-cart-list'); if (x) x.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); await W(3000);
  await p.evaluate(() => { const x = document.querySelector('.tl-cb .pg'); if (x) x.scrollIntoView({ behavior: 'smooth', block: 'center' }); }); await W(2500);
  await p.evaluate(() => { const x = document.querySelector('.tl-cb .wa'); if (x) x.scrollIntoView({ behavior: 'smooth', block: 'center' }); }); await W(2000);
  await W(2500); marcas.push((Date.now() - t0) / 1000);
  fs.writeFileSync(V + 'marcas.json', JSON.stringify(marcas)); await ctx.close(); await b.close();
})();
