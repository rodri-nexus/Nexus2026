// Vista previa del estilo perfumería para Perfumez con el motor real (public/nevux.js) y sus 8 perfumes con foto.
// Sin precios: en su tienda salen de Tiendanube. Ficha de ejemplo: Khamrah Qahwa con sus notas públicas (Fragrantica); en su tienda se lee su propia descripción. Página armada como una home de Tiendanube (sin su dominio nuevo todavía).
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const fs = require('fs');
const R = '/home/user/Nexus2026/', D = process.argv[2] || __dirname + '/';
const cfg = fs.readFileSync(R + 'docs/prospectos/perfumez/perfumeria.json', 'utf8'), eng = fs.readFileSync(R + 'public/nevux.js', 'utf8');
const P = [['Armaf Odyssey Mandarin Sky', 'p-odyssey-mandarin-sky'], ['Lattafa Khamrah Qahwa', 'p-khamrah-qahwa'], ['Armaf Club de Nuit Untold', 'p-club-de-nuit-untold'], ['Afnan 9PM Rebel', 'p-9pm-rebel'],
  ['Lattafa Badee Al Oud Sublime', 'p-badee-al-oud-sublime'], ['Armaf Odyssey Pink Pop', 'p-odyssey-pink-pop'], ['Armaf Odyssey Spectra', 'p-odyssey-spectra'], ['Armaf Club de Nuit Urban Elixir', 'p-club-de-nuit-urban-elixir']];
const card = p => `<div class="js-item-product"><div class="item"><a href="/productos/${p[1].slice(2)}/" title="${p[0]}"><img src="https://nevux.ar/clientes/perfumez/${p[1]}.jpg"></a><div class="js-item-name">${p[0]}</div></div></div>`;
const ficha = `<div id="single-product" class="js-product-detail" style="padding:18px 18px 40px"><div data-store="product-image-1"><div class="js-swiper-product"><img src="https://nevux.ar/clientes/perfumez/p-khamrah-qahwa.jpg" style="width:100%;display:block"></div></div>
<div data-store="product-info-1"><h1 class="js-product-name" data-store="product-name-1">Lattafa Khamrah Qahwa 100ml</h1>
<form data-store="product-form-1" style="display:flex;margin-top:14px"><div data-store="product-buy-button" style="flex:1"><input type="button" class="js-addtocart js-prod-submit-form btn btn-primary" value="Agregar al carrito" style="width:100%;border:0"></div></form>
<div data-store="product-description-1"><div class="user-content"><p>Khamrah Qahwa es la versión con café del Khamrah: especiado, dulce y cálido, de la familia oriental.<br>• Acordes: vainilla, especiado cálido, canela, dulce<br>• Notas de salida: canela, cardamomo y jengibre<br>• Notas de corazón: praliné, frutas confitadas y flores blancas<br>• Notas de fondo: vainilla, café, haba tonka, benjuí y almizcle<br>• Presentación: 100 ml, eau de parfum<br>• Lanzamiento: 2023</p></div></div></div></div>`;
const pag = (cuerpo) => `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Perfumez</title><style>body{margin:0;font-family:system-ui}</style></head><body class="template-home">
<header data-store="head"><span class="js-cart-widget-amount">0</span></header>${cuerpo}<footer data-store="footer" style="padding:30px;text-align:center">Perfumez</footer></body></html>`;
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true });
  await ctx.route(/perfumez\.vista\//, r => { const u = new URL(r.request().url()); r.fulfill({ contentType: 'text/html', body: u.pathname.startsWith('/productos/') && u.pathname.length > 11 ? pag(ficha) : u.pathname === '/productos/' ? pag(P.map(card).join('')) : pag('<section data-store="home-slider"></section>') }); });
  await ctx.route(/nevux\.ar\/(clientes|media)\//, r => { const f = R + 'public' + new URL(r.request().url()).pathname; r.fulfill({ body: fs.readFileSync(f), contentType: f.endsWith('.webp') ? 'image/webp' : f.endsWith('.png') ? 'image/png' : 'image/jpeg' }); });
  await ctx.route('https://nevux.ar/nevux-test.js', r => r.fulfill({ body: eng, contentType: 'application/javascript' }));
  await ctx.addInitScript(c => { window.NEVUX_CFG = JSON.parse(c); window.LS = { template: location.pathname === '/' ? 'home' : location.pathname.length > 11 ? 'product' : 'category' }; document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('script'); s.src = 'https://nevux.ar/nevux-test.js'; document.head.appendChild(s); }); }, cfg);
  const p = await ctx.newPage(); const W = ms => p.waitForTimeout(ms); p.on('pageerror', e => console.log('ERR', e.message));
  const suave = (y, ms = 1400) => p.evaluate(([y, ms]) => new Promise(r => { const y0 = scrollY, t = performance.now(); const f = n => { const q = Math.min(1, (n - t) / ms); scrollTo(0, y0 + (y - y0) * (q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2)); q < 1 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); }), [y, ms]);
  const fr = D + 'frames/'; fs.rmSync(fr, { recursive: true, force: true }); fs.mkdirSync(fr, { recursive: true });
  const lista = []; let n = 0;
  const cdp = await ctx.newCDPSession(p);
  cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => { const f = fr + String(n++).padStart(5, '0') + '.jpg'; fs.writeFileSync(f, Buffer.from(data, 'base64')); lista.push([f, metadata.timestamp]); cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {}); });
  await p.goto('about:blank'); await p.setContent('<body style="background:#171717;margin:0"></body>');
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 86, maxWidth: 780, maxHeight: 1688 });
  await W(400);
  await p.goto('https://perfumez.vista/', { waitUntil: 'domcontentloaded' });
  await W(8500);                                   // portada entera: carga, franjas, nombre, frase y botón
  await p.tap('.px-cta'); await W(2200);           // el botón baja a la cabecera
  await W(11500);                                  // destacado: pasa solo dos veces
  await p.tap('.px-ar.n'); await W(2400);          // flecha
  const cat = await p.evaluate(() => document.querySelector('.px-cat').getBoundingClientRect().top + scrollY - document.querySelector('.px-top').offsetHeight);
  await suave(cat, 1800); await W(1800);
  await p.tap('.px-tabs a[data-m="Lattafa"]'); await W(2600);
  await p.tap('.px-tabs a[data-m="Afnan"]'); await W(2200);
  await p.tap('.px-tabs a[data-m=""]'); await W(1600);
  await p.tap('.px-q input'); await p.keyboard.type('odyssey', { delay: 180 }); await W(2600);
  await p.fill('.px-q input', ''); await p.evaluate(() => { const i = document.querySelector('.px-q input'); i.dispatchEvent(new Event('input')); i.blur(); }); await W(1200);
  const fin = await p.evaluate(() => document.body.scrollHeight - innerHeight);
  await suave(fin, 4200); await W(1500);
  // Ficha del perfume: marco dorado, marca, confianza y la descripción armada por bloques
  await suave(fin - 900, 1500); await W(800);
  await p.tap('.px-c[href*="khamrah-qahwa"]'); await W(3500);
  const fin2 = await p.evaluate(() => document.body.scrollHeight - innerHeight);
  for (let y = 0; y < fin2; ) { y = Math.min(fin2, y + 560); await suave(y, 1500); await W(1500); }
  await W(1200); await suave(0, 2200); await W(900);
  await p.tap('.js-addtocart'); await p.evaluate(() => { document.querySelector('.js-cart-widget-amount').textContent = '1'; }); await W(3200); // contador que salta y barra dorada
  await cdp.send('Page.stopScreencast'); await ctx.close(); await b.close();
  fs.writeFileSync(D + 'frames.txt', lista.map((x, i) => "file '" + x[0] + "'\nduration " + Math.max(0.033, Math.min(1.5, (lista[i + 1] ? lista[i + 1][1] : x[1] + 0.04) - x[1])).toFixed(4)).join('\n') + "\nfile '" + lista[lista.length - 1][0] + "'");
  execSync(`ffmpeg -y -loglevel error -f concat -safe 0 -i "${D}frames.txt" -an -vf "fps=30,scale=540:1168:flags=lanczos" -c:v libx264 -crf 24 -preset slow -pix_fmt yuv420p -movflags +faststart "${D}vista-previa.mp4"`);
  console.log('ok', n, 'saltos hacia atrás:', lista.filter((x, i) => i && x[1] < lista[i - 1][1]).length);
})();
