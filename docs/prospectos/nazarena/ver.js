const { chromium } = require('playwright'); const fs = require('fs'); const D = __dirname + '/';
const cfg = fs.readFileSync(D + 'config.json', 'utf8'); const extra = fs.existsSync(D + 'nav.js') ? fs.readFileSync(D + 'nav.js', 'utf8') : '';
const js = fs.readFileSync(D + 'motor.js', 'utf8') + '\n;' + extra;
const pag = process.argv[2] || 'https://nazarenaaccesoriosmayorista.com/', pref = process.argv[3] || 'h';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await ctx.route(/nevux\.ar\/media\/nazarena\//, r => { const n = new URL(r.request().url()).pathname.split('/').pop(); r.fulfill({ body: fs.readFileSync(D + 'media/' + n), contentType: n.endsWith('.mp4') ? 'video/mp4' : 'image/jpeg' }); });
  await ctx.route('https://nevux.ar/nevux-test.js', r => r.fulfill({ body: js, contentType: 'application/javascript' }));
  await ctx.addInitScript(c => { window.NEVUX_CFG = JSON.parse(c); document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('script'); s.src = 'https://nevux.ar/nevux-test.js'; document.head.appendChild(s); }); }, cfg);
  const p = await ctx.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto(pag, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {}); await p.waitForTimeout(4000);
  await p.evaluate(() => [...document.querySelectorAll('a,button')].filter(x => /^\s*entendido\s*$/i.test(x.textContent)).forEach(x => x.click()));
  const H = await p.evaluate(() => document.body.scrollHeight); for (let y = 0; y < H; y += 500) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(150); }
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(1500);
  const n = Math.min(6, Math.ceil(H / 844)); for (let i = 0; i < n; i++) { await p.evaluate(y => scrollTo(0, y), i * Math.floor(H / n)); await p.waitForTimeout(1200); await p.screenshot({ path: D + pref + i + '.png' }); }
  console.log('alto', H, 'capturas', n); await b.close();
})();
