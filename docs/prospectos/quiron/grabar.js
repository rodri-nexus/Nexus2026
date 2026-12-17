// Video de la vista previa en celu: inicio completo y ficha de la Campera Bayo
const { chromium } = require('playwright'); const fs = require('fs'); const D = __dirname + '/';
const cfg = fs.readFileSync(D + 'config.json', 'utf8'); const js = fs.readFileSync(D + 'quiron.js', 'utf8');
const V = process.env.OUT || D;
(async () => {
  const b = await chromium.launch(); fs.rmSync(V + 'vid', { recursive: true, force: true });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36', recordVideo: { dir: V + 'vid', size: { width: 390, height: 844 } } });
  await ctx.route(/nevux\.ar\/media\/quiron\//, r => { const n = new URL(r.request().url()).pathname.split('/').pop(); try { r.fulfill({ body: fs.readFileSync(D + 'media/' + n), contentType: n.endsWith('.mp4') ? 'video/mp4' : 'image/jpeg' }); } catch (e) { r.abort(); } });
    await ctx.route('https://nevux.ar/nevux-test.js', r => r.fulfill({ body: js, contentType: 'application/javascript' }));
  await ctx.addInitScript(c => { window.NEVUX_CFG = JSON.parse(c); document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('script'); s.src = 'https://nevux.ar/nevux-test.js'; document.head.appendChild(s); }); }, cfg);
  // sin el aviso de cookies tapando
  await ctx.addInitScript(() => { const s = document.createElement('style'); s.textContent = '.js-notification-cookie-banner,.notification-cookie,[data-component="cookie-banner"]{display:none!important}'; document.documentElement.appendChild(s); });
  const p = await ctx.newPage(); const W = ms => p.waitForTimeout(ms);
  const suave = (y, ms) => p.evaluate(([y, ms]) => new Promise(r => { const y0 = scrollY, t = performance.now(); const f = n => { const q = Math.min(1, (n - t) / ms); scrollTo(0, y0 + (y - y0) * (q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2)); q < 1 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); }), [y, ms]);
  const t0 = Date.now(); const marcas = [];
  const cargar = async u => { await p.goto(u, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {}); await W(3000); await p.evaluate(() => document.querySelectorAll('.js-acknowledge-cookies').forEach(x => x.click())); const H = await p.evaluate(() => document.body.scrollHeight); for (let y = 0; y < H; y += 500) { await p.evaluate(y => scrollTo(0, y), y); await W(120); } await p.evaluate(() => scrollTo(0, 0)); await W(1500); };
  const recorrer = async paso => { const fin = await p.evaluate(() => document.body.scrollHeight - innerHeight); let y = 0; while (y < fin) { y = Math.min(fin, y + paso); await suave(y, 1200); await W(900); } };
  await cargar('https://quironoficial.com/'); marcas.push((Date.now() - t0) / 1000);
  await W(5500); await recorrer(520); await W(1500); marcas.push((Date.now() - t0) / 1000);
  await cargar('https://quironoficial.com/productos/campera-zaino/'); marcas.push((Date.now() - t0) / 1000);
  await W(2500); await recorrer(560); await W(1200);
  // agregar al carrito y abrir el carrito
  await suave(0, 1500); await W(600);
  const bt = await p.$('.js-addtocart:not(.js-addtocart-placeholder)'); await bt.scrollIntoViewIfNeeded(); await W(1000); await bt.click(); await W(3500);
  await p.screenshot({ path: V + 'g1.png' });
  await p.evaluate(() => { const c = document.querySelector('#js-cross-selling-modal.modal-show .js-modal-close'); c && c.click(); }); await W(1200);
  await p.evaluate(() => { const a = [...document.querySelectorAll('.js-open-cart, [data-toggle="#modal-cart"]')].find(x => x.offsetParent); a && a.click(); }); await W(3500);
  await p.screenshot({ path: V + 'g2.png' });
  await p.evaluate(() => new Promise(r => { const m = document.querySelector('#modal-cart .modal-body'); if (!m) return r(); const t = performance.now(); const f = n => { const q = Math.min(1, (n - t) / 4000); m.scrollTop = 900 * q; q < 1 ? requestAnimationFrame(f) : r(); }; setTimeout(() => requestAnimationFrame(f), 1500); }));
  await W(2500); await p.screenshot({ path: V + 'g3.png' }); marcas.push((Date.now() - t0) / 1000);
  fs.writeFileSync(V + 'marcas.json', JSON.stringify(marcas)); await ctx.close(); await b.close();
})();
