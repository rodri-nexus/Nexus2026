const { chromium } = require('playwright'); const fs = require('fs');
const D = __dirname + '/'; const cfg = fs.readFileSync(D + 'config-calle.json', 'utf8'), eng = fs.readFileSync(D + 'nevux-motor.js', 'utf8');
const calle = fs.readFileSync(D + 'nevux-calle.js', 'utf8'); const urls = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  await ctx.route(/nevux\.ar\/c\/.*\.js/, r => r.fulfill({ body: '', contentType: 'application/javascript' }));
  await ctx.route(/nevux\.ar\/media\/moda-mia\//, r => { const f = D + 'media/moda-mia/' + new URL(r.request().url()).pathname.split('/').pop(); const wf = D + 'webm/' + f.split('/').pop().replace('.mp4', '.webm'); if (f.endsWith('.mp4') && fs.existsSync(wf)) return r.fulfill({ body: fs.readFileSync(wf), contentType: 'video/webm' }); r.fulfill({ body: fs.readFileSync(f), contentType: f.endsWith('.mp4') ? 'video/mp4' : f.endsWith('.png') ? 'image/png' : 'image/jpeg' }); });
  await ctx.route('https://nevux.ar/nevux-test.js', r => r.fulfill({ body: eng + '\n;' + calle + '\n;' + fs.readFileSync(D + 'nevux-calle-nav.js', 'utf8'), contentType: 'application/javascript' }));
  await ctx.addInitScript(c => { window.NEVUX_CFG = JSON.parse(c); document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('script'); s.src = 'https://nevux.ar/nevux-test.js'; document.head.appendChild(s); }); }, cfg);
  const p = await ctx.newPage(); p.on('pageerror', e => console.log('ERR', e.message.slice(0, 200)));
  let i = 0;
  for (const u of urls) {
    await p.goto(u, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {}); await p.waitForTimeout(3000);
    await p.evaluate(() => { [...document.querySelectorAll('a,button')].filter(x => /^\s*(entendido|✕|x)\s*$/i.test(x.textContent)).forEach(x => x.click()); });
    const H = await p.evaluate(() => document.body.scrollHeight); for (let y = 0; y < H; y += 400) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(120); }
    await p.waitForTimeout(2000); await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(800);
    await p.screenshot({ path: D + 'cap' + i + '.png', fullPage: true }); console.log(u, H); i++;
  }
  await b.close();
})();
