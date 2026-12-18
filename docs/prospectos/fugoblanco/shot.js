// Capturas de la vista previa: carga fugo.js sobre la tienda real
const { chromium } = require('playwright'); const fs = require('fs'); const D = __dirname + '/';
const cfg = fs.readFileSync(D + 'config.json', 'utf8'); const js = fs.readFileSync(D + 'fugo.js', 'utf8');
const OUT = process.env.OUT || '/tmp/'; const URL0 = process.env.URL || 'https://fugoblanco.mitiendanube.com/';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext(process.env.DESK ? { viewport: { width: 1440, height: 900 } } : { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36' });
  await ctx.route(/nevux\.ar\/media\/fugoblanco\//, r => { const n = new URL(r.request().url()).pathname.split('/').pop(); try { r.fulfill({ body: fs.readFileSync(D + 'media/' + n), contentType: n.endsWith('.mp4') ? 'video/mp4' : 'image/jpeg' }); } catch (e) { r.abort(); } });
  await ctx.route(/nevux\.ar\/firma\.js/, r => r.fulfill({ body: fs.readFileSync(D + '../../../public/firma.js', 'utf8'), contentType: 'application/javascript' }));
  await ctx.route('https://nevux.ar/nevux-test.js', r => r.fulfill({ body: js, contentType: 'application/javascript' }));
  await ctx.addInitScript(c => { window.NEVUX_CFG = JSON.parse(c); document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('script'); s.src = 'https://nevux.ar/nevux-test.js'; document.head.appendChild(s); const x = document.createElement('style'); x.textContent = '.js-notification-cookie-banner,[class*=cookie]{display:none!important}'; document.head.appendChild(x); }); }, cfg);
  const p = await ctx.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto(URL0, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {}); await p.waitForTimeout(3500);
  const H = await p.evaluate(() => document.body.scrollHeight); console.log('alto', H);
  let i = 0; for (let y = 0; y < H && i < 16; y += 800, i++) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(1300); await p.screenshot({ path: OUT + 'v' + i + '.jpg', quality: 60 }); }
  if (process.env.HIST) { await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(800); await p.click('.fg-hi .it[data-h="1"]'); await p.waitForTimeout(1500); await p.screenshot({ path: OUT + 'st1.jpg', quality: 60 }); await p.click('.fg-st .nv.b'); await p.waitForTimeout(2500); await p.screenshot({ path: OUT + 'st2.jpg', quality: 60 }); }
  console.log('n', i); await b.close();
})();
