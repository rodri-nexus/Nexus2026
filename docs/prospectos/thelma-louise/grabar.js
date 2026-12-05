// Vista previa de Thelma & Louise: inicio entero, ficha de la Cama Loma y carrito. Screencast 2x → vista-previa.mp4
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const fs = require('fs');
const D = __dirname + '/', R = '/home/user/Nexus2026/';
const cfg = fs.readFileSync(R + 'docs/prospectos/thelma-louise/config.json', 'utf8'), eng = fs.readFileSync(R + 'public/nevux.js', 'utf8');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true });
  await ctx.route(/nevux\.ar\/c\/.*\.js/, r => r.fulfill({ body: '', contentType: 'application/javascript' }));
  await ctx.route(/nevux\.ar\/media\//, r => { const f = R + 'public' + new URL(r.request().url()).pathname; r.fulfill({ body: fs.readFileSync(f), contentType: f.endsWith('.mp4') ? 'video/mp4' : f.endsWith('.png') ? 'image/png' : 'image/jpeg' }); });
  await ctx.route('https://nevux.ar/nevux-test.js', r => r.fulfill({ body: eng, contentType: 'application/javascript' }));
  await ctx.addInitScript(c => { window.NEVUX_CFG = JSON.parse(c); document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('script'); s.src = 'https://nevux.ar/nevux-test.js'; document.head.appendChild(s); }); }, cfg);
  const p = await ctx.newPage(); const W = ms => p.waitForTimeout(ms);
  const suave = (y, ms = 1400) => p.evaluate(([y, ms]) => new Promise(r => { const y0 = scrollY, t = performance.now(); const f = n => { const q = Math.min(1, (n - t) / ms); scrollTo(0, y0 + (y - y0) * (q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2)); q < 1 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); }), [y, ms]);
  const cargar = async u => { await p.goto(u, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {}); await W(3000); await p.evaluate(() => { [...document.querySelectorAll('a,button')].filter(x => /^\s*entendido\s*$/i.test(x.textContent)).forEach(x => x.click()); }); const H = await p.evaluate(() => document.body.scrollHeight); for (let y = 0; y < H; y += 450) { await p.evaluate(y => scrollTo(0, y), y); await W(110); } await W(2500); await p.evaluate(() => scrollTo(0, 0)); await W(1200); };
  const recorrer = async (paso, pausa) => { const fin = await p.evaluate(() => document.body.scrollHeight - innerHeight); let y = await p.evaluate(() => scrollY); while (y < fin - 5) { y = Math.min(fin, y + paso); await suave(y, 1250); await W(pausa); } };
  const fr = D + 'frames/'; fs.rmSync(fr, { recursive: true, force: true }); fs.mkdirSync(fr);
  const lista = []; let n = 0, cdp;
  const empezar = async () => { cdp = await ctx.newCDPSession(p); cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => { const f = fr + String(n++).padStart(5, '0') + '.jpg'; fs.writeFileSync(f, Buffer.from(data, 'base64')); lista.push([f, metadata.timestamp]); cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {}); }); await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 86, maxWidth: 780, maxHeight: 1688 }); };
  // 1) Inicio
  await cargar('https://thelmaylouisedog.com.ar/');
  await empezar(); await W(3500);
  const tope = await p.evaluate(() => { const e = document.querySelector('.fk-rs'); return e ? e.getBoundingClientRect().top + scrollY - 40 : 0; });
  const recorrerHasta = async (fin, paso, pausa) => { let y = await p.evaluate(() => scrollY); while (y < fin - 5) { y = Math.min(fin, y + paso); await suave(y, 1250); await W(pausa); } };
  if (tope) { // Reseñas: se frena y pasa las tarjetas de a una
    await recorrerHasta(tope, 640, 1250); await W(1500);
    const k = await p.evaluate(() => document.querySelectorAll('.fk-rc').length);
    for (let i = 1; i < k; i++) { await p.evaluate(i => new Promise(r => { const rr = document.querySelector('.fk-rsr'), c = rr.children[i], x0 = rr.scrollLeft, x1 = c.offsetLeft - 18, t = performance.now(); rr.style.scrollSnapType = 'none'; const f = n => { const q = Math.min(1, (n - t) / 900); rr.scrollLeft = x0 + (x1 - x0) * (q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2); q < 1 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); }), i); await W(1900); }
  }
  await recorrer(640, 1250); await W(1200);
  await cdp.send('Page.stopScreencast');
  // 2) Ficha
  await cargar('https://thelmaylouisedog.com.ar/productos/cama-loma-boucle-liso-vx6x2/');
  await empezar(); await W(3000);
  for (let i = 0; i < 2; i++) { await p.evaluate(() => { const n = document.querySelector('.js-swiper-product-next, .swiper-button-next'); if (n) n.click(); }); await W(1300); }
  await recorrer(600, 1200); await W(1000);
  // 3) Carrito
  await suave(0, 1500); await W(700);
  await p.evaluate(() => {
    const m = document.querySelector('#modal-cart'); const im = document.querySelector('.js-product-slide img, [data-store^="product-image"] img, .swiper-slide img');
    const ss = im && (im.getAttribute('data-srcset') || im.getAttribute('srcset') || ''); const foto = ((ss ? ss.split(',').pop().trim().split(' ')[0] : im && im.src) || '').replace(/^\/\//, 'https://');
    const money = n => '$' + Math.round(n).toLocaleString('es-AR'), tot = 118000;
    const l = m.querySelector('.js-ajax-cart-list'); if (l) l.innerHTML = '<div class="js-cart-item cart-item d-flex"><div class="cart-item-image-container"><a href="#"><img src="' + foto + '" alt="" style="width:72px;height:72px;object-fit:cover;border-radius:8px"></a></div><div class="cart-item-info-container"><div class="cart-item-name-container"><a class="cart-item-name" href="#">Cama Loma - Boucle Liso (S, Boucle terracota)</a></div><input class="js-cart-quantity-input" value="1" type="hidden"><div class="cart-item-subtotal"><span class="js-cart-item-subtotal">' + money(tot) + '</span></div></div></div>';
    m.querySelectorAll('.js-cart-subtotal, .js-ajax-cart-total, .js-cart-total').forEach(x => x.textContent = money(tot) + ',00');
    m.querySelectorAll('.js-visible-on-cart-filled').forEach(x => x.style.display = ''); m.querySelectorAll('.js-empty-ajax-cart').forEach(x => x.style.display = 'none');
    const bt = document.querySelector('.js-modal-open[data-toggle="#modal-cart"]:not(.btn-big)') || document.querySelector('[data-toggle="#modal-cart"]'); if (bt) bt.click();
  });
  await W(3500);
  await p.evaluate(() => new Promise(r => { const m = document.querySelector('#modal-cart .js-ajax-cart-panel') || document.querySelector('#modal-cart .modal-body'); if (!m) return r(); const t0 = performance.now(), H = m.scrollHeight; const f = n => { const q = Math.min(1, (n - t0) / 3500); m.scrollTop = H * q; q < 1 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); }));
  await W(2500);
  await cdp.send('Page.stopScreencast'); await ctx.close(); await b.close();
  // Las pausas entre tramos (recargas) quedan cortas
  fs.writeFileSync(D + 'frames.txt', lista.map((x, i) => "file '" + x[0] + "'\nduration " + Math.min(1.5, (lista[i + 1] ? lista[i + 1][1] : x[1] + 0.04) - x[1]).toFixed(4)).join('\n') + "\nfile '" + lista[lista.length - 1][0] + "'");
  execSync(`ffmpeg -y -loglevel error -f concat -safe 0 -i "${D}frames.txt" -an -vf "fps=30,scale=540:1168:flags=lanczos" -c:v libx264 -crf 26 -preset slow -maxrate 1300k -bufsize 2600k -pix_fmt yuv420p -movflags +faststart "${D}vista-previa.mp4"`);
  console.log('ok', n);
})();
