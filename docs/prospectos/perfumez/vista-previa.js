// Vista previa del estilo perfumería para Perfumez con el motor real (public/nevux.js): sus 8 perfumes, cada uno con su ficha (fotos y video que mandó), y el carrito.
// Sin precios: en su tienda salen de Tiendanube. Las notas de cada ficha son las públicas de Fragrantica (de muestra); en su tienda se lee su propia descripción.
// La página imita una tienda de Tiendanube (galería, botón de compra y carrito lateral #modal-cart) porque su dominio nuevo todavía no está.
// Uso: node vista-previa.js <carpeta-salida>/   (los videos se pasan a webm en la carpeta de salida: el Chromium de Playwright no reproduce mp4/H.264)
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const fs = require('fs');
const R = '/home/user/Nexus2026/', D = process.argv[2] || __dirname + '/';
const cfg = fs.readFileSync(R + 'docs/prospectos/perfumez/perfumeria.json', 'utf8'), eng = fs.readFileSync(R + 'public/nevux.js', 'utf8');
const M = 'https://nevux.ar/clientes/perfumez/';
// [nombre, foto de catálogo, carpeta, fotos propias, descripción (notas públicas de Fragrantica)]
const P = [
  ['Armaf Odyssey Mandarin Sky', 'p-odyssey-mandarin-sky', 'mandarin-sky', [2, 3, 4], 'Odyssey Mandarin Sky es un perfume de Armaf para hombre, con salida de mandarina y naranja.<br>• Notas de salida: mandarina, naranja, azafrán y salvia<br>• Notas de corazón: caramelo, haba tonka y cempasúchil<br>• Notas de fondo: ambroxan, cedro y vetiver<br>• Género: hombre<br>• Presentación: 100 ml<br>• Lanzamiento: 2023'],
  ['Lattafa Khamrah Qahwa', 'p-khamrah-qahwa', 'khamrah-qahwa', [1, 2, 3], 'Khamrah Qahwa es la versión con café del Khamrah: especiado, dulce y cálido, de la familia oriental.<br>• Acordes: vainilla, especiado cálido, canela, dulce<br>• Notas de salida: canela, cardamomo y jengibre<br>• Notas de corazón: praliné, frutas confitadas y flores blancas<br>• Notas de fondo: vainilla, café, haba tonka, benjuí y almizcle<br>• Presentación: 100 ml, eau de parfum<br>• Lanzamiento: 2023'],
  ['Armaf Club de Nuit Untold', 'p-club-de-nuit-untold', 'untold', [1, 2, 3, 4], 'Club de Nuit Untold es un perfume de Armaf para hombre y mujer, con salida de azafrán y jazmín.<br>• Notas de salida: azafrán y jazmín<br>• Notas de corazón: amberwood y ámbar gris<br>• Notas de fondo: resina de abeto y cedro<br>• Género: unisex<br>• Presentación: 100 ml<br>• Lanzamiento: 2022'],
  ['Afnan 9PM Rebel', 'p-9pm-rebel', '9pm-rebel', [1, 2, 3, 4], '9PM Rebel es un perfume de Afnan para hombre y mujer, de la familia aromática frutal.<br>• Familia: aromática, frutal<br>• Notas de salida: piña, manzana Granny Smith y mandarina<br>• Notas de corazón: musgo de roble, cedro y vainilla<br>• Notas de fondo: madera seca, ámbar gris, caramelo y almizcle<br>• Género: unisex<br>• Perfumista: Gaël Montero<br>• Presentación: 100 ml<br>• Lanzamiento: 2024'],
  ['Lattafa Badee Al Oud Sublime', 'p-badee-al-oud-sublime', 'badee-sublime', [1, 2, 3, 4], "Bade'e Al Oud Sublime es un perfume de Lattafa para hombre y mujer, de la familia amaderada aromática.<br>• Familia: amaderada, aromática<br>• Notas de salida: manzana, lichi y rosa<br>• Notas de corazón: ciruela y jazmín<br>• Notas de fondo: musgo, vainilla y pachulí<br>• Género: unisex<br>• Presentación: 100 ml<br>• Lanzamiento: 2023"],
  ['Armaf Odyssey Pink Pop', 'p-odyssey-pink-pop', 'pink-pop', [1, 2], 'Odyssey Pink Pop es un perfume de Armaf para mujer, de la familia floral frutal.<br>• Familia: floral, frutal<br>• Notas de salida: durazno, frutilla, mandarina, manzana, ananá y frambuesa<br>• Notas de corazón: azahar, magnolia, jazmín, rosa, coco y ámbar<br>• Notas de fondo: almizcle, sándalo, ámbar y vainilla<br>• Género: mujer<br>• Presentación: 100 ml'],
  ['Armaf Odyssey Spectra', 'p-odyssey-spectra', 'spectra', [1, 2, 3, 4], 'Odyssey Spectra es un perfume de Armaf para hombre y mujer, de la familia oriental especiada.<br>• Acordes: vainilla, lavanda, especiado cálido, canela, ámbar<br>• Notas de salida: canela, manzana y bergamota<br>• Notas de corazón: lavanda, azahar y lirio de los valles<br>• Notas de fondo: vainilla, ámbar, tabaco, haba tonka y pachulí<br>• Género: unisex<br>• Presentación: 100 ml<br>• Lanzamiento: 2024'],
  ['Armaf Club de Nuit Urban Elixir', 'p-club-de-nuit-urban-elixir', 'urban-elixir', [1, 2, 3], 'Club de Nuit Urban Elixir es un perfume de Armaf para hombre, con salida de bergamota y pimienta rosa.<br>• Notas de salida: bergamota, pimienta rosa, azahar y jazmín<br>• Notas de corazón: lavanda, elemí, geranio, vetiver, azafrán y cempasúchil<br>• Notas de fondo: ambroxan, ámbar, cedro, pachulí y ládano<br>• Género: hombre<br>• Presentación: 100 ml<br>• Lanzamiento: 2022'],
];
const slug = p => p[1].slice(2);
const card = p => `<div class="js-item-product"><div class="item"><a href="/productos/${slug(p)}/" title="${p[0]}"><img src="${M}${p[1]}.jpg"></a><div class="js-item-name">${p[0]}</div></div></div>`;
const ficha = p => `<div id="single-product" class="js-product-detail" style="padding:18px 18px 40px"><div data-store="product-image-1"><div class="js-swiper-product">${[M + p[1] + '.jpg'].concat(p[3].map(n => M + p[2] + '/foto-' + n + '.jpg')).map(u => `<img src="${u}" style="width:100%;display:block">`).join('')}</div></div>
<div data-store="product-info-1"><h1 class="js-product-name" data-store="product-name-1">${p[0]} 100ml</h1>
<form data-store="product-form-1" style="display:flex;margin-top:14px"><div data-store="product-buy-button" style="flex:1"><input type="button" class="js-addtocart js-prod-submit-form btn btn-primary" value="Agregar al carrito" style="width:100%;border:0"></div></form>
<div data-store="product-description-1"><div class="user-content"><p>${p[4]}</p></div></div></div></div>`;
// Carrito lateral como el de Tiendanube (#modal-cart). Sin precios: en su tienda el subtotal sale de sus precios.
const carrito = `<div id="modal-cart" class="js-modal modal" style="position:fixed;top:0;right:0;bottom:0;width:88%;max-width:420px;z-index:20000;display:flex;flex-direction:column;transform:translateX(105%);transition:transform .45s cubic-bezier(.2,.7,.2,1)">
<div class="modal-header" style="padding:20px 18px 16px;display:flex;justify-content:space-between;align-items:center"><h3 class="h4" style="margin:0;font-size:26px">Carrito de compras</h3><a href="#" class="js-cerrar" style="font-size:22px;text-decoration:none">✕</a></div>
<div class="js-ajax-cart-list" style="flex:1;overflow:auto;padding:16px"></div>
<div class="modal-footer" style="padding:16px 16px 22px"><div style="display:flex;gap:8px;margin-bottom:12px"><input class="form-control" placeholder="Tu código postal" style="flex:1;height:44px;border:1px solid;border-radius:10px;padding:0 12px;font-size:15px"><button class="btn btn-secondary" style="height:44px;border-radius:10px;padding:0 14px;font-weight:600">Calcular envío</button></div>
<input type="button" class="js-ajax-cart-submit btn btn-primary" value="Iniciar compra" style="width:100%"><a href="#" class="js-cerrar" style="display:block;text-align:center;margin-top:14px;font-weight:600;text-decoration:none">Ver más productos</a></div></div>
<div class="js-ov" style="position:fixed;inset:0;z-index:19999;background:rgba(0,0,0,.6);opacity:0;pointer-events:none;transition:opacity .4s"></div>
<script>(function(){var C=JSON.parse(sessionStorage.c||'[]'),m=document.getElementById('modal-cart'),ov=document.querySelector('.js-ov');
function pintar(){sessionStorage.c=JSON.stringify(C);var n=C.reduce(function(a,x){return a+x.q},0);document.querySelectorAll('.js-cart-widget-amount').forEach(function(e){e.textContent=n});
document.querySelector('.js-ajax-cart-list').innerHTML=C.map(function(x,i){return '<div class="js-cart-item cart-item" style="display:flex;gap:12px;align-items:center"><img src="'+x.f+'" style="width:78px;height:78px;object-fit:cover;flex:none"><div style="flex:1;min-width:0"><div class="js-cart-item-name">'+x.n+'</div><small style="display:block;margin-top:3px;font-size:13px">100 ml</small><div class="form-quantity" style="display:flex;align-items:center;margin-top:9px;width:max-content;border:1px solid rgba(197,160,75,.45);border-radius:10px;overflow:hidden"><button class="js-cart-quantity-btn" data-i="'+i+'" data-d="-1" style="width:36px;height:34px;border:0;font-size:18px">−</button><span class="js-cart-quantity-input" style="width:34px;text-align:center;font-weight:700">'+x.q+'</span><button class="js-cart-quantity-btn" data-i="'+i+'" data-d="1" style="width:36px;height:34px;border:0;font-size:18px">+</button></div></div></div>'}).join('')||'<p>Tu carrito está vacío.</p>'}
window.abrirCarro=function(){m.style.transform='none';ov.style.opacity=1;ov.style.pointerEvents='auto'};
function cerrar(e){e&&e.preventDefault();m.style.transform='translateX(105%)';ov.style.opacity=0;ov.style.pointerEvents='none'}
document.addEventListener('click',function(e){var t=e.target;
 if(t.closest('.js-cerrar')||t===ov)return cerrar(e);
 if(t.closest('[data-toggle="#modal-cart"]')){e.preventDefault();return abrirCarro()}
 var q=t.closest('.js-cart-quantity-btn');if(q){var x=C[+q.dataset.i];x.q=Math.max(1,x.q+ +q.dataset.d);pintar();return}
 if(t.classList.contains('js-addtocart')){var nm=document.querySelector('.js-product-name').textContent.replace(/\\s*100ml/,''),f=document.querySelector('[data-store="product-image-1"] img').src,x=C.filter(function(c){return c.n===nm})[0];
  t.value='Agregando…';setTimeout(function(){if(x)x.q++;else C.push({n:nm,f:f,q:1});pintar();t.value='Agregar al carrito';abrirCarro()},650)}});
pintar()})()</script>`;
const pag = (cuerpo) => `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Perfumez</title><style>body{margin:0;font-family:system-ui}</style></head><body class="template-home">
<header data-store="head"><span class="js-cart-widget-amount">0</span><a href="#" class="js-modal-open" data-toggle="#modal-cart">carrito</a></header>${cuerpo}<footer data-store="footer" style="padding:30px;text-align:center">Perfumez</footer>${carrito}</body></html>`;
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true });
  await ctx.route(/perfumez\.vista\//, r => {
    const u = new URL(r.request().url()), s = u.pathname.replace(/^\/productos\/|\/$/g, ''), pr = P.find(p => slug(p) === s);
    r.fulfill({ contentType: 'text/html', body: pr ? pag(ficha(pr)) : u.pathname === '/productos/' ? pag(P.map(card).join('')) : pag('<section data-store="home-slider"></section>') });
  });
  // Medios desde public/; los videos, en webm (este Chromium no tiene H.264)
  const WB = D + 'webm/'; fs.mkdirSync(WB, { recursive: true });
  for (const p of P) { const w = WB + p[2] + '.webm'; if (!fs.existsSync(w)) execSync(`ffmpeg -y -loglevel error -i "${R}public/clientes/perfumez/${p[2]}/video.mp4" -an -c:v libvpx-vp9 -deadline realtime -cpu-used 8 -b:v 900k "${w}"`); }
  await ctx.route(/nevux\.ar\/(clientes|media)\//, r => {
    const pa = new URL(r.request().url()).pathname, v = pa.match(/perfumez\/([^/]+)\/video\.mp4$/);
    if (v) return r.fulfill({ body: fs.readFileSync(WB + v[1] + '.webm'), contentType: 'video/webm' });
    const f = R + 'public' + pa; r.fulfill({ body: fs.readFileSync(f), contentType: f.endsWith('.webp') ? 'image/webp' : f.endsWith('.png') ? 'image/png' : 'image/jpeg' });
  });
  await ctx.route('https://nevux.ar/nevux-test.js', r => r.fulfill({ body: eng, contentType: 'application/javascript' }));
  await ctx.addInitScript(c => { window.NEVUX_CFG = JSON.parse(c); window.LS = { template: location.pathname === '/' ? 'home' : location.pathname.length > 11 ? 'product' : 'category' }; document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('script'); s.src = 'https://nevux.ar/nevux-test.js'; document.head.appendChild(s); }); }, cfg);
  const p = await ctx.newPage(); const W = ms => p.waitForTimeout(ms); p.on('pageerror', e => console.log('ERR', e.message));
  const suave = (y, ms = 1400) => p.evaluate(([y, ms]) => new Promise(r => { const y0 = scrollY, t = performance.now(); const f = n => { const q = Math.min(1, (n - t) / ms); scrollTo(0, y0 + (y - y0) * (q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2)); q < 1 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); }), [y, ms]);
  // Toque directo en el centro del elemento (sin la espera de estabilidad de Playwright, que con las animaciones infinitas demora segundos)
  const tap = async sel => { await p.evaluate(s => { const e = document.querySelector(s), r = e.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) e.scrollIntoView({ block: 'center' }); }, sel); const b = await p.locator(sel).first().boundingBox(); await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); };
  const hasta = async (sel, off = 90, ms = 1600) => { const y = await p.evaluate(([s, o]) => document.querySelector(s).getBoundingClientRect().top + scrollY - o, [sel, off]); await suave(y, ms); };
  const fr = D + 'frames/'; fs.rmSync(fr, { recursive: true, force: true }); fs.mkdirSync(fr, { recursive: true });
  const lista = []; let n = 0;
  const cdp = await ctx.newCDPSession(p);
  cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => { const f = fr + String(n++).padStart(5, '0') + '.jpg'; fs.writeFileSync(f, Buffer.from(data, 'base64')); lista.push([f, metadata.timestamp]); cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {}); });
  await p.goto('about:blank'); await p.setContent('<body style="background:#171717;margin:0"></body>');
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 86, maxWidth: 780, maxHeight: 1688 });
  await W(400);
  // 1) Portada, destacado y catálogo
  await p.goto('https://perfumez.vista/', { waitUntil: 'domcontentloaded' });
  await W(8000);
  await tap('.px-cta'); await W(2000);
  await W(6500);
  await tap('.px-ar.n'); await W(2200);
  await hasta('.px-cat', 110, 1800); await W(1500);
  await tap('.px-tabs a[data-m="Afnan"]'); await W(2000);
  await tap('.px-tabs a[data-m=""]'); await W(1400);
  await suave(await p.evaluate(() => scrollY + 520), 1800); await W(1000);
  // 2) Ficha del 9PM Rebel: galería con sus fotos y su video, descripción por bloques, barra de compra y carrito
  await tap('.px-c[href*="9pm-rebel"]'); await W(3000);
  await tap('.px-gal .ar.n'); await W(5500);                     // video
  for (let i = 0; i < 3; i++) { await tap('.px-gal .ar.n'); await W(1700); }
  await tap('.px-gal .th button[data-i="0"]'); await W(1200);
  const fin = await p.evaluate(() => document.querySelector('.px-rel') ? document.querySelector('.px-rel').getBoundingClientRect().top + scrollY - 200 : document.body.scrollHeight - innerHeight);
  for (let y = await p.evaluate(() => scrollY); y < fin; ) { y = Math.min(fin, y + 520); await suave(y, 1500); await W(1400); }
  await W(800);
  await tap('.px-sb2.on button'); await W(3200);                 // la barra de abajo agrega y se abre el carrito
  await tap('#modal-cart .js-cart-quantity-btn[data-d="1"]'); await W(1800);
  await tap('#modal-cart a.js-cerrar[style*="block"]'); await W(1500);
  // 3) Desde "Te puede interesar" al Badee Al Oud Sublime y al carrito con los dos
  await hasta('.px-rel', 120, 1400); await W(1200);
  await p.evaluate(() => { const r = document.querySelector('.px-rel .rw'), c = r.querySelector('[href*="badee"]'); r.scrollTo({ left: c.offsetLeft - 18, behavior: 'smooth' }); }); await W(1600);
  await tap('.px-rel .px-c[href*="badee"]'); await W(2800);
  await tap('.px-gal .ar.n'); await W(4500);
  await tap('.px-gal .ar.n'); await W(1600);
  await suave(260, 1200); await W(900);
  await tap('[data-store="product-buy-button"] .js-addtocart'); await W(4200);
  await tap('#modal-cart a.js-cerrar[style*="block"]'); await W(1200);
  // 4) Las otras fichas, rápido: su foto, su video y sus notas
  for (const s of ['khamrah-qahwa', 'odyssey-spectra', 'club-de-nuit-untold', 'odyssey-mandarin-sky', 'odyssey-pink-pop', 'club-de-nuit-urban-elixir']) {
    await p.goto('https://perfumez.vista/productos/' + s + '/', { waitUntil: 'domcontentloaded' }); await W(1600);
    await tap('.px-gal .ar.n'); await W(2600);
    await hasta('.px-fd .bk', 140, 1300); await W(1500);
  }
  await suave(0, 1200); await W(600);
  await tap('.px-top .px-cart'); await W(3500);                  // el carrito con todo lo elegido
  await cdp.send('Page.stopScreencast'); await ctx.close(); await b.close();
  fs.writeFileSync(D + 'frames.txt', lista.map((x, i) => "file '" + x[0] + "'\nduration " + Math.max(0.004, Math.min(1.5, (lista[i + 1] ? lista[i + 1][1] : x[1] + 0.04) - x[1])).toFixed(4)).join('\n') + "\nfile '" + lista[lista.length - 1][0] + "'");
  execSync(`ffmpeg -y -loglevel error -f concat -safe 0 -i "${D}frames.txt" -an -vf "fps=30,scale=540:1168:flags=lanczos" -c:v libx264 -crf 24 -preset slow -pix_fmt yuv420p -movflags +faststart "${D}vista-previa.mp4"`);
  console.log('ok', n, 'saltos hacia atrás:', lista.filter((x, i) => i && x[1] < lista[i - 1][1]).length);
})();
