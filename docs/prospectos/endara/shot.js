const { chromium } = require('playwright'); const fs = require('fs'); const D = __dirname + '/';
const cfg = fs.readFileSync(D + 'config.json', 'utf8'); const js = fs.readFileSync(D + 'motor.js', 'utf8') + '\n;' + fs.readFileSync(D + 'endara.js', 'utf8');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36' });
  await ctx.route(/nevux\.ar\/media\/endara\//, r => { const n = new URL(r.request().url()).pathname.split('/').pop(); try { r.fulfill({ body: fs.readFileSync(D + 'media/' + n), contentType: n.endsWith('.mp4') ? 'video/mp4' : n.endsWith('.png') ? 'image/png' : 'image/jpeg' }); } catch (e) { r.abort(); } });
  await ctx.route('https://nevux.ar/nevux-test.js', r => r.fulfill({ body: js, contentType: 'application/javascript' }));
  await ctx.addInitScript(c => { window.NEVUX_CFG = JSON.parse(c); document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('script'); s.src = 'https://nevux.ar/nevux-test.js'; document.head.appendChild(s); }); }, cfg);
  const p = await ctx.newPage(); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => { if (/^ed /.test(m.text())) console.log(m.text()); });
  for (const [u, n] of [['https://endaracueros.com/', 'h'], ['https://endaracueros.com/productos/cinturon-clasico-marron/', 'f']]) {
    await p.goto(u, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {}); await p.waitForTimeout(4000);
    await p.evaluate(() => [...document.querySelectorAll('a,button')].filter(x => /^\s*entendido\s*$/i.test(x.textContent)).forEach(x => x.click()));
    const H = await p.evaluate(() => document.body.scrollHeight); for (let y = 0; y < H; y += 400) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(150); }
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(1500);
    await p.screenshot({ path: D + n + '-full.png', fullPage: true });
    if (n === 'f') { await p.evaluate(() => scrollTo(0, 1500)); await p.waitForTimeout(1500); await p.screenshot({ path: D + 'f-vp.png' }); console.log(await p.evaluate(() => [...document.querySelectorAll('body *')].filter(e => getComputedStyle(e).position === 'fixed' && e.offsetHeight > 30 && e.getBoundingClientRect().bottom > 700).map(e => e.tagName + '.' + e.className).join(' | '))); }
  }
  await b.close();
})();
