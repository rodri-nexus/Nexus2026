const { chromium } = require('playwright'); const fs = require('fs'); const D = __dirname + '/';
const cfg = fs.readFileSync(D + 'config-intro.json', 'utf8'), js = fs.readFileSync(D + 'nevux-intro.js', 'utf8');
(async () => {
  const b = await chromium.launch();
  for (const [nom, vp, mob] of [['m', { width: 390, height: 844 }, true], ['d', { width: 1440, height: 900 }, false]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: mob, hasTouch: mob });
    await ctx.route(/nevux\.ar\/clientes\/saffrah\//, r => { const n = new URL(r.request().url()).pathname.split('/').pop(); const f = D + (fs.existsSync(D + 'media/' + n) ? 'media/' : 'fondos/') + n; r.fulfill({ body: fs.readFileSync(f) }); });
    await ctx.route('https://nevux.ar/nevux-intro.js', r => r.fulfill({ body: js, contentType: 'application/javascript' }));
    await ctx.addInitScript(c => { window.NEVUX_CFG = JSON.parse(c); document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('script'); s.src = 'https://nevux.ar/nevux-intro.js'; document.head.appendChild(s); }); }, cfg);
    const p = await ctx.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
    await p.goto('https://saffrah.mitiendanube.com/', { waitUntil: 'networkidle' }).catch(() => {}); await p.waitForTimeout(3000);
    await p.screenshot({ path: D + nom + '1.png' });
    await p.evaluate(()=>document.querySelector('.sf-it[data-i="1"]').click()); await p.evaluate(()=>scrollTo(0,0)); await p.waitForTimeout(2200); await p.screenshot({ path: D + nom + '2.png' });
    await p.evaluate(()=>{document.querySelector('.sf-it[data-i="3"]').click();scrollTo(0,0)}); await p.waitForTimeout(2200); await p.screenshot({ path: D + nom + '3.png' });
    await ctx.close();
  }
  await b.close();
})();
