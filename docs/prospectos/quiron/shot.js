// Capturas de la vista previa: carga quiron.js sobre la tienda real (celu y compu)
const { chromium } = require('playwright'); const fs = require('fs'); const D = __dirname + '/';
const cfg = fs.readFileSync(D + 'config.json', 'utf8'); const js = fs.readFileSync(D + 'quiron.js', 'utf8');
const OUT = process.env.OUT || D;
(async () => {
  const b = await chromium.launch();
  const modos = [
    ['m', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36' }],
    ['d', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }]
  ].filter(m => !process.env.SOLO || process.env.SOLO === m[0]);
  for (const [k, op] of modos) {
    const ctx = await b.newContext(op);
    await ctx.route(/nevux\.ar\/media\/quiron\//, r => { const n = new URL(r.request().url()).pathname.split('/').pop(); try { r.fulfill({ body: fs.readFileSync(D + 'media/' + n), contentType: n.endsWith('.mp4') ? 'video/mp4' : 'image/jpeg' }); } catch (e) { r.abort(); } });
    await ctx.route('https://nevux.ar/nevux-test.js', r => r.fulfill({ body: js, contentType: 'application/javascript' }));
    await ctx.addInitScript(c => { window.NEVUX_CFG = JSON.parse(c); document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('script'); s.src = 'https://nevux.ar/nevux-test.js'; document.head.appendChild(s); }); }, cfg);
    const p = await ctx.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
    for (const [u, n] of [['https://quironoficial.com/', 'h'], ['https://quironoficial.com/productos/campera-bayo/', 'f']]) {
      await p.goto(u, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {}); await p.waitForTimeout(3000);
      const H = await p.evaluate(() => document.body.scrollHeight); for (let y = 0; y < H; y += 400) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(150); }
      await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(2000);
      await p.screenshot({ path: OUT + k + '-' + n + '-full.png', fullPage: true });
    }
    await ctx.close();
  }
  await b.close();
})();
