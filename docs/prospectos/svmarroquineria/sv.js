/* SV MARROQUINERÍA · diseño propio Nevux (vista previa)
   Idea: el cuero, la costura y el taller. Crema, cuero y negro, con una costura que se va cosiendo sola.
   Textos de su tienda, su bio y sus posteos de Instagram (@svmarroquineria). Nada inventado. */
(function () {
  var C = window.NEVUX_CFG || {}, Q = C.sv; if (!Q || window.__svOk) return; window.__svOk = 1;
  var CR = '#f4ede4', CR2 = '#e9ddcd', NE = '#16110e', NE2 = '#221a15', CU = '#8a5734', CA = '#c08a56', RO = '#a01c2c', TX = '#3b2f27';
  var TF = "'DM Serif Display',Georgia,serif", BF = "'Manrope',system-ui,sans-serif";
  var WA = C.whatsapp || '', P = location.pathname, esHome = P === '/' || P === '', esProd = /\/productos\/[^/]+/.test(P);
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var M = function (n) { return (Q.media || 'https://nevux.ar/media/svmarroquineria/') + n; };
  var wa = function (t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.getElementById('sv-f')) { var lk = document.createElement('link'); lk.id = 'sv-f'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Manrope:wght@400;500;600;700;800&display=swap'; document.head.appendChild(lk); }
  function css(id, s) { if (document.getElementById(id)) return; var e = document.createElement('style'); e.id = id; e.textContent = s; document.head.appendChild(e); }
  var IC = {
    fl: '<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.2.5.1.6 0l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.4z"/></svg>',
    cu: '<svg viewBox="0 0 24 24"><path d="M6 3h12l2 5-2 13H6L4 8z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M7.5 7.5h9M8 11h8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 2"/></svg>',
    ag: '<svg viewBox="0 0 24 24"><path d="M5 19L17 7M15 5l4 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M3 21c2-1 3-3 2-5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 2"/></svg>',
    lo: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    ca: '<svg viewBox="0 0 24 24"><path d="M2 6h11v10H2zM13 10h4l3 3v3h-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="6" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    co: '<svg viewBox="0 0 24 24"><path d="M12 20s-8-4.6-8-10.2A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8C20 15.4 12 20 12 20z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor"/></svg>'
  };
  // Costura que se cose sola
  var COS = function (c) { return '<svg class="sv-cs' + (c ? ' ' + c : '') + '" viewBox="0 0 400 4" preserveAspectRatio="none"><line x1="0" y1="2" x2="400" y2="2"/></svg>'; };
  var ETQ = function (t, cl) { return '<div class="sv-eb' + (cl ? ' ' + cl : '') + '"><i></i><span>' + esc(t) + '</span></div>'; };

  css('sv-base',
    '.sv,.sv *{box-sizing:border-box}.sv{font-family:' + BF + ';color:' + TX + '}.sv a{text-decoration:none!important}' +
    '.sv-in{max-width:1200px;margin:0 auto;padding:0 20px;position:relative}' +
    '.sv-eb{display:inline-flex;align-items:center;gap:10px;font:700 11px/1.2 ' + BF + ';letter-spacing:.26em;text-transform:uppercase;color:' + CU + '}.sv-eb i{width:26px;height:0;border-top:2px dashed currentColor}' +
    '.sv-eb.cl{color:' + CA + '}' +
    '.sv-h2{margin:12px 0 10px;font:400 clamp(34px,8.6vw,60px)/1.02 ' + TF + ';color:' + NE + ';letter-spacing:-.01em}.sv-h2 em{font-style:italic;color:' + CU + '}' +
    '.sv-p{margin:0;font:500 15.5px/1.6 ' + BF + ';color:#6d5d50;max-width:560px}' +
    '.sv-cs{display:block;width:100%;height:4px;overflow:visible}.sv-cs line{stroke:' + CA + ';stroke-width:2;stroke-dasharray:9 7;vector-effect:non-scaling-stroke}' +
    '.sv-cs.mv line{animation:svCo 1.6s linear infinite}@keyframes svCo{to{stroke-dashoffset:-32}}' +
    '.sv-bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 26px;border-radius:99px;font:800 13px/1 ' + BF + ';letter-spacing:.14em;text-transform:uppercase;transition:transform .25s,background .25s,color .25s;cursor:pointer;border:0}' +
    '.sv-bt svg{width:18px;height:18px}.sv-bt:hover{transform:translateY(-2px)}' +
    '.sv-b1{background:' + NE + ';color:' + CR + '!important}.sv-b1:hover{background:' + CU + '}' +
    '.sv-b2{background:transparent;color:' + NE + '!important;box-shadow:inset 0 0 0 1.5px ' + NE + '}' +
    '.sv-b3{background:' + CR + ';color:' + NE + '!important}.sv-bw{background:#1f8f4e;color:#fff!important}' +
    '.sv-rv{opacity:0;transform:translateY(28px);transition:opacity .8s ease,transform 1s cubic-bezier(.2,.8,.2,1)}.sv-rv.on{opacity:1;transform:none}' +
    '.sv-pr{font:700 15px/1 ' + BF + ';color:' + NE + '}'
  );
  var revelar = function (root) {
    var els = $$('.sv-rv', root);
    if (!('IntersectionObserver' in window) || reduce) { els.forEach(function (e) { e.classList.add('on'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  };

  // Productos reales de su catálogo
  var cat = {};
  var leer = function (ruta) {
    if (!cat[ruta]) cat[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var vistos = {};
      return $$('.js-item-product', new DOMParser().parseFromString(t, 'text/html')).map(function (c) {
        var a = $('a[href*="/productos/"]', c), im = $('img', c), ss = (im && (im.getAttribute('data-srcset') || im.getAttribute('srcset'))) || '';
        var big = ss.split(',').map(function (x) { return x.trim().split(' ')[0]; }).filter(function (u) { return /-(640|1024)-/.test(u); }).pop() || (im && im.getAttribute('src')) || '';
        return { nombre: (($('.js-item-name', c) || {}).textContent || '').trim(), ruta: a ? new URL(a.href, location.href).pathname : '', precio: (($('.js-price-display', c) || {}).textContent || '').trim().replace(/,00$/, ''), foto: big.replace(/^\/\//, 'https://'), d: datos(c) };
      }).filter(function (p) { if (!p.nombre || !p.ruta || vistos[p.ruta]) return false; vistos[p.ruta] = 1; return true; });
    }).catch(function () { return []; });
    return cat[ruta];
  };
  var tarjeta = function (p, i) {
    var d = p.d;
    return '<a class="sv-pc sv-tj sv-rv" style="transition-delay:' + ((i % 4) * 90) + 'ms" href="' + esc(p.ruta) + '"><div class="f"><img src="' + esc(p.foto) + '" alt="' + esc(p.nombre) + '" loading="lazy">' + (d && d.off ? '<span class="js-offer-label of">' + d.off + '% OFF</span>' : '') + '</div><div class="ds"><b class="nm">' + esc(p.nombre) + '</b>' + (d ? caja(d) : '<span class="sv-pr">' + esc(p.precio) + '</span>') + '</div></a>';
  };

  /* ===== Visor de historias destacadas ===== */
  function historia(n) {
    var H = Q.destacadas, k = n, t0, raf, d = document.createElement('div'); d.className = 'sv sv-st';
    document.body.appendChild(d); document.documentElement.style.overflow = 'hidden';
    var pinta = function () {
      cancelAnimationFrame(raf); var x = H[k];
      d.innerHTML = '<div class="bx">' + (x.video ? '<video src="' + M(x.video) + '" poster="' + M(x.foto) + '" autoplay muted playsinline loop></video>' : '<img src="' + (/^https?:/.test(x.foto) ? esc(x.foto) : M(x.foto)) + '" alt="">') +
        '<div class="pg">' + H.map(function (_, i) { return '<i><b style="width:' + (i < k ? 100 : 0) + '%"></b></i>'; }).join('') + '</div>' +
        '<div class="hd"><span class="av">SV</span><b>' + esc(x.titulo) + '</b><button class="x" aria-label="Cerrar">×</button></div>' +
        '<div class="ft"><p>' + esc(x.texto).replace(/\n/g, '<br>') + '</p>' + (x.url ? '<a class="sv-bt sv-b3" href="' + esc(x.url) + '"' + (/^https?:/.test(x.url) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(x.boton || 'Ver') + IC.fl + '</a>' : '') + '</div>' +
        '<button class="nv a" aria-label="Anterior"></button><button class="nv b" aria-label="Siguiente"></button></div>';
      $('.x', d).onclick = cerrar; $('.nv.a', d).onclick = function () { if (k > 0) { k--; pinta(); } }; $('.nv.b', d).onclick = sig;
      var bar = $$('.pg b', d)[k], dur = 7000; t0 = performance.now();
      (function av(t) { var q = Math.min(1, (t - t0) / dur); bar.style.width = (q * 100) + '%'; if (q >= 1) return sig(); raf = requestAnimationFrame(av); })(t0);
    };
    var sig = function () { if (k < H.length - 1) { k++; pinta(); } else cerrar(); };
    var cerrar = function () { cancelAnimationFrame(raf); d.remove(); document.documentElement.style.overflow = ''; };
    d.addEventListener('click', function (e) { if (e.target === d) cerrar(); });
    pinta();
  }
  css('sv-st-css',
    '.sv-st{position:fixed;inset:0;z-index:100001;background:rgba(10,7,5,.92);display:flex;align-items:center;justify-content:center;animation:svFi .3s ease}@keyframes svFi{from{opacity:0}}' +
    '.sv-st .bx{position:relative;width:min(100vw,430px);height:min(100svh,860px);background:#000;overflow:hidden}@media(min-width:600px){.sv-st .bx{border-radius:18px}}' +
    '.sv-st video,.sv-st img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}' +
    '.sv-st .pg{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:4px;z-index:3}.sv-st .pg i{flex:1;height:3px;border-radius:3px;background:rgba(255,255,255,.35);overflow:hidden}.sv-st .pg b{display:block;height:100%;background:#fff}' +
    '.sv-st .hd{position:absolute;left:12px;right:12px;top:24px;display:flex;align-items:center;gap:10px;z-index:3;color:#fff;font:700 14px/1 ' + BF + '}.sv-st .av{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:' + CR + ';color:' + NE + ';font:400 15px/1 ' + TF + '}' +
    '.sv-st .x{margin-left:auto;background:none;border:0;color:#fff;font-size:34px;line-height:1;cursor:pointer;z-index:4}' +
    '.sv-st .ft{position:absolute;left:0;right:0;bottom:0;z-index:3;padding:90px 20px 26px;background:linear-gradient(0deg,rgba(0,0,0,.85),rgba(0,0,0,0));color:#fff}.sv-st .ft p{margin:0 0 16px;font:500 15.5px/1.5 ' + BF + ';color:#fff}' +
    '.sv-st .nv{position:absolute;top:80px;bottom:190px;width:35%;background:none;border:0;z-index:2;cursor:pointer}.sv-st .nv.a{left:0}.sv-st .nv.b{right:0}'
  );

  /* ================= HOME ================= */
  function inicio() {
    var cont = $('.js-home-sections-container'); if (!cont || $('.sv-home')) return;
    cont.style.display = 'none';
    var h = '';
    // Portada
    h += '<section class="sv-he"><div class="cu"></div><div class="sv-in g">' +
      '<div class="tx">' + ETQ('Marroquinería de autor · 100% cuero vacuno', 'cl') +
      '<h1>No naciste para encajar.<em>Naciste para ser vos.</em></h1>' + COS('mv') +
      '<p>Carteras, billeteras, cintos y accesorios con diseño propio, hechos en el taller de SV.</p>' +
      '<div class="bs"><a class="sv-bt sv-b3" href="/carteras/">Ver carteras' + IC.fl + '</a><a class="sv-bt sv-bo" href="' + wa('¡Hola SV! Quiero hacer una consulta') + '" target="_blank" rel="noopener">' + IC.wa + 'WhatsApp</a></div></div>' +
      '<div class="ph">' + Q.portada.map(function (u, i) { return '<figure class="c c' + i + '" data-p="' + esc(u) + '"><img alt="" src="' + esc((Q.portadaFotos || [])[i] || '') + '" fetchpriority="high"><figcaption><b>' + esc(((Q.portadaTxt || [])[i] || [])[0] || '') + '</b><span>' + esc(((Q.portadaTxt || [])[i] || [])[1] || '') + '</span></figcaption></figure>'; }).join('') + '</div>' +
      '</div><div class="sc"><span>Deslizá</span><i></i></div></section>';
    // Historias destacadas
    h += '<section class="sv-hi"><div class="sv-in"><div class="hd"><span>Historias destacadas</span><small>Tocá para ver</small></div><div class="rw">' + Q.destacadas.map(function (x, i) {
      return '<button class="it sv-rv" data-h="' + i + '" style="transition-delay:' + (i * 70) + 'ms"><span class="ri"><img src="' + (/^https?:/.test(x.foto) ? esc(x.foto) : M(x.foto)) + '" alt=""></span><b>' + esc(x.titulo) + '</b></button>';
    }).join('') + '</div></div></section>';
    // Cinta
    var cin = (Q.cinta || []).map(function (t) { return '<span>' + esc(t) + '</span><i>' + IC.ag + '</i>'; }).join('');
    h += '<div class="sv-ci"><div class="tr">' + cin + cin + cin + '</div></div>';
    // Las carteras
    h += '<section class="sv-ca"><div class="sv-in"><div class="tt sv-rv">' + ETQ('Colección SV') + '<h2 class="sv-h2">Cada cartera <em>tiene nombre</em></h2><p class="sv-p">Daily, Malena, Sol, Amelia, Petit, Roma… Cada diseño tiene su nombre y su historia.</p></div>' +
      '<div class="rl"></div><div class="ft"><a class="sv-bt sv-b1" href="/carteras/">Ver todas las carteras' + IC.fl + '</a></div></div></section>';
    // Manifiesto con el taller
    h += '<section class="sv-ma"><div class="sv-in g"><div class="vd sv-rv"><video src="' + M('taller.mp4') + '" poster="' + M('taller.jpg') + '" muted loop playsinline preload="none"></video><span>En el taller</span></div>' +
      '<div class="tx sv-rv">' + ETQ('La diseñadora', 'cl') + '<blockquote>“No diseño para seguir tendencias. Diseño para <em>mujeres que se animan a ser ellas mismas.</em>”</blockquote>' + COS('mv') +
      '<ul>' + [[IC.cu, '100% cuero vacuno', 'Así lo dice ella: “¿Barato porque es eco cuero? No, querida… ¡es 100% cuero vacuno!”'], [IC.ag, 'Diseño propio', 'Cada pieza nace en su taller, con su máquina y sus manos.'], [IC.co, 'Personalizados', 'Pedidos especiales: escribile y lo charlan.']].map(function (b) { return '<li><span class="ic">' + b[0] + '</span><div><b>' + b[1] + '</b><small>' + esc(b[2]) + '</small></div></li>'; }).join('') + '</ul></div></div></section>';
    // Categorías
    h += '<section class="sv-ct"><div class="sv-in"><div class="tt sv-rv">' + ETQ('Para cada momento') + '<h2 class="sv-h2">Elegí <em>lo tuyo</em></h2></div><div class="g">' +
      Q.categorias.map(function (c, i) { return '<a class="it sv-rv" style="transition-delay:' + ((i % 4) * 80) + 'ms" href="' + esc(c[1]) + '" data-c="' + esc(c[2] || '') + '"><img alt="" src="' + esc(c[3] || '') + '"><span><b>' + esc(c[0]) + '</b>' + IC.fl + '</span></a>'; }).join('') + '</div></div></section>';
    // Reels
    h += '<section class="sv-re"><div class="sv-in"><div class="tt sv-rv">' + ETQ('Desde el taller', 'cl') + '<h2 class="sv-h2" style="color:' + CR + '">Así se vive <em style="color:' + CA + '">SV</em></h2></div><div class="rw">' +
      Q.reels.map(function (r, i) { return '<a class="v sv-rv" style="transition-delay:' + (i * 90) + 'ms" href="' + esc(Q.instagram) + '" target="_blank" rel="noopener"><video src="' + M(r[0] + '.mp4') + '" poster="' + M(r[0] + '.jpg') + '" muted loop playsinline preload="none"></video><span>' + IC.ig + esc(r[1]) + '</span></a>'; }).join('') +
      '</div><div class="ft"><a class="sv-bt sv-b3" href="' + esc(Q.instagram) + '" target="_blank" rel="noopener">' + IC.ig + '@svmarroquineria</a></div></div></section>';
    // Toda la colección
    h += '<section class="sv-co"><div class="sv-in"><div class="tt sv-rv">' + ETQ('Toda la tienda') + '<h2 class="sv-h2">Lo nuevo <em>de SV</em></h2></div><div class="sv-g"></div><div class="ft"><a class="sv-bt sv-b2" href="/productos/">Ver todos los productos' + IC.fl + '</a></div></div></section>';
    // Showroom
    h += '<section class="sv-sh"><div class="sv-in g"><div class="tx sv-rv">' + ETQ('Showroom', 'cl') + '<h2 class="sv-h2" style="color:' + CR + '">Vení a conocerlas <em style="color:' + CA + '">en persona</em></h2>' +
      '<p class="sv-p" style="color:#cdbdac">“Los invito a pasar por el showroom, conocer los productos, elegir sus regalos y compartir un ratito entre charlas, risas y algo rico para tomar.”</p>' +
      '<div class="ad"><span class="ic">' + IC.lo + '</span><div><small>Dirección</small><b>' + esc(Q.direccion) + '</b><em>Escribime y coordinamos tu visita</em></div></div>' +
      '<a class="sv-bt sv-bw" href="' + wa('¡Hola SV! Quiero coordinar una visita al showroom') + '" target="_blank" rel="noopener">' + IC.wa + 'Coordinar visita</a></div>' +
      '<div class="vd sv-rv"><video src="' + M('showroom.mp4') + '" poster="' + M('showroom.jpg') + '" muted loop playsinline preload="none"></video></div></div></section>';

    var w = document.createElement('div'); w.className = 'sv sv-home'; w.innerHTML = h;
    cont.parentNode.insertBefore(w, cont);

    css('sv-home-css',
      '.js-head-main{background:' + NE + '!important}.js-head-main *{color:' + CR + '}.js-head-main svg{fill:' + CR + '!important}' +
      '.sv-he{position:relative;overflow:hidden;background:radial-gradient(90% 80% at 75% 40%,#3a2719 0%,' + NE + ' 62%);color:' + CR + ';padding:calc(var(--sv-h,70px) + 26px) 0 70px;min-height:100svh}' +
      '.sv-he .cu{position:absolute;inset:0;opacity:.22;background-image:radial-gradient(rgba(255,255,255,.08) 1px,transparent 1.4px);background-size:5px 5px;pointer-events:none}' +
      '.sv-he .g{display:grid;gap:30px;align-items:center}@media(min-width:900px){.sv-he .g{grid-template-columns:1.05fr 1fr;gap:50px}.sv-he{display:flex;align-items:center}}' +
      '.sv-he .tx{position:relative;z-index:2;order:2}@media(min-width:900px){.sv-he .tx{order:1}}' +
      '.sv-he h1{margin:16px 0 18px;font:400 clamp(44px,11.5vw,86px)/.98 ' + TF + ';color:' + CR + ';letter-spacing:-.015em}.sv-he h1 em{display:block;font-style:italic;color:' + CA + '}' +
      '.sv-he .sv-cs{max-width:340px;margin:0 0 20px}.sv-he p{margin:0 0 26px;font:500 16px/1.6 ' + BF + ';color:#d6c6b4;max-width:460px}' +
      '.sv-he .bs{display:flex;gap:10px;flex-wrap:wrap}.sv-bo{background:transparent;color:' + CR + '!important;box-shadow:inset 0 0 0 1.5px rgba(244,237,228,.55)}' +
      '.sv-he .ph{position:relative;height:min(62svh,520px);order:1}@media(max-width:899px){.sv-he .ph{height:56svh;max-height:470px;margin:0 -6px}}' +
      '.sv-he .c{position:absolute;margin:0;width:58%;aspect-ratio:3/4;background:' + CR + ';padding:10px 10px 46px;box-shadow:0 30px 60px rgba(0,0,0,.5);transition:transform 1.2s cubic-bezier(.2,.8,.2,1),opacity .8s,z-index 0s .6s;outline:1.5px dashed rgba(138,87,52,.55);outline-offset:-5px}' +
      '.sv-he .c img{width:100%;height:100%;object-fit:cover;display:block;background:' + CR2 + '}' +
      '.sv-he .c figcaption{position:absolute;left:14px;right:14px;bottom:10px;display:flex;justify-content:space-between;align-items:baseline;gap:8px}.sv-he .c figcaption b{font:400 21px/1 ' + TF + ';color:' + NE + '}.sv-he .c figcaption span{font:700 13px/1 ' + BF + ';color:' + CU + '}' +
      '.sv-he .c.p0{left:21%;top:4%;transform:rotate(-2deg);z-index:3}.sv-he .c.p1{left:0;top:13%;transform:rotate(-10deg) scale(.88);z-index:2;opacity:.95}.sv-he .c.p2{left:42%;top:15%;transform:rotate(9deg) scale(.88);z-index:1;opacity:.95}.sv-he .c.p3{left:21%;top:30%;transform:rotate(0) scale(.7);z-index:0;opacity:0}' +
      '.sv-he .sc{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:8px;font:700 10px/1 ' + BF + ';letter-spacing:.3em;text-transform:uppercase;color:#bba68f}.sv-he .sc i{width:1px;height:30px;background:linear-gradient(' + CA + ',transparent);animation:svSc 1.8s ease-in-out infinite}@keyframes svSc{0%{transform:scaleY(0);transform-origin:top}50%{transform:scaleY(1);transform-origin:top}51%{transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}' +
      '.sv-hi{background:' + CR + ';padding:30px 0 26px;border-bottom:1px solid ' + CR2 + '}.sv-hi .hd{display:flex;align-items:baseline;justify-content:space-between;margin:0 0 18px}.sv-hi .hd span{font:400 24px/1 ' + TF + ';color:' + NE + '}.sv-hi .hd small{font:700 10.5px/1 ' + BF + ';letter-spacing:.2em;text-transform:uppercase;color:' + CU + '}' +
      '.sv-hi .rw{display:flex;gap:14px;overflow-x:auto;scrollbar-width:none;margin:0 -20px;padding:4px 20px}.sv-hi .rw::-webkit-scrollbar{display:none}@media(min-width:900px){.sv-hi .rw{justify-content:center;gap:30px}}' +
      '.sv-hi .it{flex:none;display:flex;flex-direction:column;align-items:center;gap:9px;background:none;border:0;padding:0;cursor:pointer;width:82px}' +
      '.sv-hi .ri{display:block;width:78px;height:78px;border-radius:50%;padding:3px;background:conic-gradient(' + CA + ',' + RO + ',' + CU + ',' + CA + ');animation:svRi 6s linear infinite}@keyframes svRi{to{filter:hue-rotate(0deg)}}' +
      '.sv-hi .ri img{width:100%;height:100%;border-radius:50%;object-fit:cover;border:3px solid ' + CR + ';display:block;background:' + CR2 + '}.sv-hi .it b{font:600 12px/1.2 ' + BF + ';color:' + TX + ';text-align:center}.sv-hi .it:hover .ri{transform:scale(1.05)}.sv-hi .ri{transition:transform .3s}' +
      '.sv-ci{background:' + NE + ';overflow:hidden;padding:15px 0;border-top:1px dashed ' + CU + ';border-bottom:1px dashed ' + CU + '}.sv-ci .tr{display:flex;align-items:center;gap:22px;white-space:nowrap;width:max-content;animation:svCi 40s linear infinite}@keyframes svCi{to{transform:translateX(-33.333%)}}' +
      '.sv-ci span{font:400 italic 20px/1 ' + TF + ';color:' + CR + '}.sv-ci i{display:flex;color:' + CA + '}.sv-ci svg{width:18px;height:18px}' +
      '.sv-ca{background:' + CR + ';padding:74px 0 60px}.sv-ca .tt{margin:0 0 30px}' +
      '.sv-ca .rl{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -20px;padding:6px 20px 20px}.sv-ca .rl::-webkit-scrollbar{display:none}' +
      '.sv-ca .k{flex:none;width:72vw;max-width:330px;scroll-snap-align:start;position:relative}.sv-ca .k .f{position:relative;aspect-ratio:4/5;overflow:hidden;background:' + CR2 + ';border-radius:4px}' +
      '.sv-ca .k img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s cubic-bezier(.2,.8,.2,1)}.sv-ca .k:hover img{transform:scale(1.06)}' +
      '.sv-ca .k .n{position:absolute;left:0;right:0;bottom:0;padding:60px 16px 16px;background:linear-gradient(0deg,rgba(22,17,14,.85),rgba(22,17,14,0));display:flex;justify-content:space-between;align-items:flex-end;gap:10px}' +
      '.sv-ca .k .n b{font:400 30px/1 ' + TF + ';color:' + CR + '}.sv-ca .k .n span{font:700 14px/1 ' + BF + ';color:' + CA + ';white-space:nowrap}' +
      '.sv-ca .k .st{position:absolute;inset:8px;border:1.5px dashed rgba(244,237,228,.55);border-radius:2px;pointer-events:none}' +
      '.sv-ca .ft,.sv-co .ft,.sv-re .ft{display:flex;justify-content:center;margin-top:26px}' +
      '.sv-ma{background:' + NE + ';color:' + CR + ';padding:80px 0}.sv-ma .g{display:grid;gap:34px;align-items:center}@media(min-width:900px){.sv-ma .g{grid-template-columns:.8fr 1fr;gap:70px}}' +
      '.sv-ma .vd,.sv-sh .vd{position:relative;aspect-ratio:9/14;max-height:620px;border-radius:6px;overflow:hidden;outline:1.5px dashed rgba(192,138,86,.6);outline-offset:8px;margin:8px}.sv-ma video,.sv-sh video{width:100%;height:100%;object-fit:cover;display:block}' +
      '.sv-ma .vd span{position:absolute;left:14px;bottom:14px;padding:8px 14px;background:' + CR + ';color:' + NE + ';font:700 11px/1 ' + BF + ';letter-spacing:.2em;text-transform:uppercase;border-radius:99px}' +
      '.sv-ma blockquote{margin:16px 0 20px;font:400 clamp(30px,7.4vw,50px)/1.12 ' + TF + ';color:' + CR + '}.sv-ma blockquote em{color:' + CA + '}.sv-ma .sv-cs{max-width:300px;margin:0 0 26px}' +
      '.sv-ma ul{list-style:none;margin:0;padding:0;display:grid;gap:12px}.sv-ma li{display:flex;gap:14px;align-items:flex-start;padding:16px;background:' + NE2 + ';border:1px solid rgba(192,138,86,.22);border-radius:6px}' +
      '.sv-ma .ic{flex:none;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:rgba(192,138,86,.14);color:' + CA + '}.sv-ma .ic svg{width:21px;height:21px}' +
      '.sv-ma li b{display:block;font:700 15px/1.3 ' + BF + ';color:' + CR + ';margin-bottom:3px}.sv-ma li small{display:block;font:500 13.5px/1.5 ' + BF + ';color:#b9a794}' +
      '.sv-ct{background:' + CR2 + ';padding:74px 0}.sv-ct .tt{margin:0 0 26px}.sv-ct .g{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media(min-width:900px){.sv-ct .g{grid-template-columns:repeat(3,1fr);gap:18px}}' +
      '.sv-ct .it{position:relative;aspect-ratio:1;overflow:hidden;border-radius:6px;background:' + CR + ';display:block}.sv-ct .it img{width:100%;height:100%;object-fit:cover;transition:transform 1s cubic-bezier(.2,.8,.2,1)}.sv-ct .it:hover img{transform:scale(1.07)}' +
      '.sv-ct .it span{position:absolute;left:8px;right:8px;bottom:8px;display:flex;align-items:center;justify-content:space-between;padding:11px 12px;background:rgba(244,237,228,.94);border-radius:4px;color:' + NE + '}.sv-ct .it b{font:400 19px/1 ' + TF + '}.sv-ct .it svg{width:17px;height:17px;color:' + CU + '}' +
      '.sv-re{background:linear-gradient(180deg,' + NE + ',#2b1d14);padding:74px 0 64px}.sv-re .tt{margin:0 0 24px}.sv-re .rw{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;margin:0 -20px;padding:0 20px}.sv-re .rw::-webkit-scrollbar{display:none}' +
      '.sv-re .v{flex:none;position:relative;width:44vw;max-width:250px;aspect-ratio:9/16;border-radius:10px;overflow:hidden;background:#000}.sv-re video{width:100%;height:100%;object-fit:cover;display:block}' +
      '.sv-re .v span{position:absolute;left:8px;right:8px;bottom:8px;display:flex;align-items:center;gap:7px;padding:8px 10px;border-radius:8px;background:rgba(22,17,14,.7);backdrop-filter:blur(6px);color:' + CR + ';font:700 11.5px/1.2 ' + BF + '}.sv-re .v svg{width:15px;height:15px;flex:none}' +
      '.sv-co{background:' + CR + ';padding:74px 0 70px}.sv-co .tt{margin:0 0 24px}' +
      '.sv-g{display:grid;grid-template-columns:1fr 1fr;gap:20px 12px}@media(min-width:900px){.sv-g{grid-template-columns:repeat(4,1fr);gap:30px 20px}}' +
      '.sv-pc{display:block;color:' + NE + '!important}.sv-pc .f{position:relative;aspect-ratio:4/5;overflow:hidden;border-radius:10px 10px 0 0;background:' + CR2 + ';margin:0}.sv-pc .ds{padding:12px 12px 14px}.sv-pc .of{position:absolute;left:12px;top:12px;z-index:6;display:inline-block}.sv-pc img{width:100%;height:100%;object-fit:cover;transition:transform 1s cubic-bezier(.2,.8,.2,1)}.sv-pc:hover img{transform:scale(1.06)}' +
      '.sv-pc .v{position:absolute;right:8px;bottom:8px;display:flex;align-items:center;gap:5px;padding:7px 11px;border-radius:99px;background:' + NE + ';color:' + CR + ';font:700 11px/1 ' + BF + ';letter-spacing:.1em;text-transform:uppercase}.sv-pc .v svg{width:13px;height:13px}' +
      '.sv-pc b.nm{display:block;font:400 18px/1.12 ' + TF + ';margin:0 0 10px}' +
      '.sv-sh{background:' + NE + ';padding:80px 0;color:' + CR + '}.sv-sh .g{display:grid;gap:34px;align-items:center}@media(min-width:900px){.sv-sh .g{grid-template-columns:1fr .75fr;gap:70px}}' +
      '.sv-sh .ad{display:flex;gap:14px;align-items:flex-start;margin:24px 0;padding:18px;border:1.5px dashed rgba(192,138,86,.5);border-radius:8px}.sv-sh .ad .ic{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:' + CA + ';color:' + NE + '}.sv-sh .ad svg{width:22px;height:22px}' +
      '.sv-sh .ad small{display:block;font:700 10.5px/1 ' + BF + ';letter-spacing:.2em;text-transform:uppercase;color:' + CA + ';margin-bottom:6px}.sv-sh .ad b{display:block;font:400 26px/1.1 ' + TF + ';color:' + CR + '}.sv-sh .ad em{display:block;margin-top:6px;font:500 13.5px/1.4 ' + BF + ';font-style:normal;color:#b9a794}' +
      '.sv-sh .sv-bt{width:100%}@media(min-width:900px){.sv-sh .sv-bt{width:auto}}'
    );
    var hd = $('.js-head-main'); if (hd) w.style.setProperty('--sv-h', hd.offsetHeight + 'px');
    revelar(w);
    $$('.sv-hi .it', w).forEach(function (b) { b.addEventListener('click', function () { historia(+b.getAttribute('data-h')); }); });
    // Videos que se reproducen solos al aparecer
    if ('IntersectionObserver' in window) { var vio = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target; if (e.isIntersecting) { v.preload = 'auto'; var pp = v.play(); if (pp && pp.catch) pp.catch(function () {}); } else v.pause(); }); }, { threshold: .25 }); $$('video', w).forEach(function (v) { vio.observe(v); }); }
    // Catálogo real
    leer('/productos/').then(function (L) {
      var por = {}; L.forEach(function (p) { por[p.ruta] = p; });
      // Portada: carteras en polaroid que van rotando
      var cs = $$('.sv-he .c', w);
      cs.forEach(function (c) { var p = por[c.getAttribute('data-p')]; if (!p) return; var ci = $('img', c); if (!ci.getAttribute('src')) ci.src = p.foto; $('figcaption b', c).textContent = p.nombre.replace(/^Cartera\s+/i, ''); $('figcaption span', c).textContent = p.precio; });
      var orden = cs.map(function (_, i) { return i; }), pos = ['p0', 'p1', 'p2', 'p3'];
      var poner = function () { cs.forEach(function (c, i) { c.classList.remove('p0', 'p1', 'p2', 'p3'); c.classList.add(pos[orden.indexOf(i)] || 'p3'); }); };
      poner(); if (!reduce && cs.length > 1) setInterval(function () { orden.push(orden.shift()); poner(); }, 3800);
      // Carteras con nombre
      var CAR = Q.carteras.map(function (r) { return por[r]; }).filter(Boolean);
      $('.sv-ca .rl', w).innerHTML = CAR.map(function (p, i) { return '<a class="k sv-rv on" href="' + esc(p.ruta) + '"><div class="f"><img src="' + esc(p.foto) + '" alt="' + esc(p.nombre) + '" loading="lazy"><i class="st"></i><div class="n"><b>' + esc(p.nombre.replace(/^Cartera\s+/i, '').replace(/\.$/, '')) + '</b><span>' + esc(p.precio) + '</span></div></div></a>'; }).join('');
      // Categorías con foto de un producto real
      $$('.sv-ct .it', w).forEach(function (a) { var p = por[a.getAttribute('data-c')]; if (p) $('img', a).src = p.foto; });
      // Lo nuevo
      var g = $('.sv-co .sv-g', w); g.innerHTML = L.slice(0, 8).map(tarjeta).join(''); revelar(g);
    });
  }

  /* ================= FICHA ================= */
  function ficha() {
    var info = $('[data-store^="product-info"]'); if (!info || $('.sv-fi')) return;
    var nombre = (($('h1', info) || {}).textContent || '').trim();
    var h = '<div class="sv-fs">' + COS('mv') + '<span>Diseño propio · Hecho en el taller de SV</span></div>';
    h += '<div class="sv-fb">' + [[IC.cu, '100% cuero vacuno', 'Cuero legítimo, como todo lo de SV'], [IC.ag, 'Diseño propio', 'Pensado y hecho en su taller'], [IC.ca, 'Calculá el envío', 'Con tu código postal, más arriba'], [IC.lo, 'Showroom', Q.direccion + ' · con visita coordinada']]
      .map(function (b) { return '<div class="r"><span class="ic">' + b[0] + '</span><div><b>' + b[1] + '</b><small>' + esc(b[2]) + '</small></div></div>'; }).join('') + '</div>';
    h += '<div class="sv-fv"><video src="' + M('taller.mp4') + '" poster="' + M('taller.jpg') + '" muted loop playsinline autoplay preload="metadata"></video><div><small>Detrás de cada pieza</small><h3>Hecha en el taller,<em> no en serie</em></h3><p>“No diseño para seguir tendencias. Diseño para mujeres que se animan a ser ellas mismas.”</p></div></div>';
    var FAQ = [
      ['¿Es cuero de verdad?', 'Sí. Los productos de SV son de cuero vacuno, no eco cuero.'],
      ['¿Puedo verla en persona?', 'Sí, en el showroom de ' + Q.direccion + '. Escribí por WhatsApp y coordinan la visita.'],
      ['¿Hacen pedidos personalizados?', 'Escribile por WhatsApp contándole qué buscás y lo charlan.'],
      ['¿Cuánto sale el envío?', 'Ingresá tu código postal en la calculadora de envío y ves el costo y las opciones.']
    ];
    h += '<div class="sv-fq">' + ETQ('Preguntas') + FAQ.map(function (f, i) { return '<details' + (i ? '' : ' open') + '><summary>' + esc(f[0]) + '<i></i></summary><p>' + esc(f[1]) + '</p></details>'; }).join('') + '</div>';
    h += '<a class="sv-bt sv-bw sv-fw" href="' + wa('¡Hola SV! Tengo una consulta sobre ' + nombre) + '" target="_blank" rel="noopener">' + IC.wa + 'Consultar por WhatsApp</a>';
    var w = document.createElement('div'); w.className = 'sv sv-fi'; w.innerHTML = h;
    var form = $('form[data-store^="product-form"], .js-product-form', info);
    if (form && form.parentNode) form.parentNode.insertBefore(w, form.nextSibling); else info.appendChild(w);
    // Precio con el diseño de SV (datos reales de la tienda)
    var pc = $('.js-price-container', info), dd = datos($('#single-product') || info);
    if (pc && dd && dd.precio) { var tp = document.createElement('div'); tp.innerHTML = caja(dd, true); pc.parentNode.insertBefore(tp.firstChild, pc.nextSibling); pc.classList.add('sv-oc'); }
    // Descripción en su propia tarjeta
    var de = $('.product-description.user-content');
    if (de && de.textContent.trim()) { var dc = document.createElement('div'); dc.className = 'sv-dc'; dc.innerHTML = '<div class="h"><span class="ic">' + IC.ag + '</span><div><small>Sobre esta pieza</small><b>' + esc(nombre) + '</b></div></div>'; dc.appendChild(de); w.insertBefore(dc, w.children[1] || null); }
    // Barra fija de compra
    var pre = (($('.js-price-display', info) || {}).textContent || '').trim().replace(/,00$/, ''), fot = ($('meta[property="og:image"]') || {}).content || '';
    var bar = document.createElement('div'); bar.className = 'sv sv-bf'; bar.innerHTML = (fot ? '<img src="' + esc(fot.replace(/^http:/, 'https:')) + '" alt="">' : '') + '<div><b>' + esc(nombre) + '</b><span>' + esc(pre) + '</span></div><button class="sv-bt sv-b1">Comprar</button>';
    document.body.appendChild(bar);
    $('button', bar).onclick = function () { var b = $('.js-addtocart:not(.js-addtocart-placeholder)', info); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    var bt = $('.js-addtocart', info); if (bt && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { bar.classList.toggle('on', !es[0].isIntersecting && es[0].boundingClientRect.top < 0); }).observe(bt);
    css('sv-fi-css',
      '.template-product,.template-product #single-product{background:' + CR + '!important}.js-head-main{background:' + NE + '!important}.js-head-main *{color:' + CR + '}.js-head-main svg{fill:' + CR + '!important}' +
      '.template-product #single-product{padding-top:0!important}' +
      '.template-product [data-store^="product-info"] h1{font-family:' + TF + '!important;font-weight:400!important;font-size:clamp(34px,9vw,48px)!important;line-height:1.02!important;color:' + NE + '!important;letter-spacing:-.01em}' +
      '.template-product [data-store^="product-info"] .js-price-display{font:800 28px/1 ' + BF + '!important;color:' + CU + '!important}' +
      '.template-product .js-addtocart{background:' + NE + '!important;border-color:' + NE + '!important;color:' + CR + '!important;border-radius:99px!important;min-height:56px;font:800 14px/1 ' + BF + '!important;letter-spacing:.14em!important;text-transform:uppercase}' +
      '.template-product .js-addtocart:hover{background:' + CU + '!important}' +
      '.template-product [data-store^="product-description"],.template-product [data-store^="product-description"] *{font-family:' + BF + '!important;color:' + TX + '!important;font-size:15.5px!important;line-height:1.6!important}' +
      '.template-product .js-swiper-product img,.template-product .js-product-slide img{background:' + CR2 + '}' +
      '.sv-fi{margin:22px 0 10px}.sv-fs{display:flex;flex-direction:column;align-items:center;gap:10px;margin:0 0 16px}.sv-fs .sv-cs{flex:none;width:100%}.sv-fs span{font:700 10.5px/1.3 ' + BF + ';letter-spacing:.18em;text-transform:uppercase;color:' + CU + ';text-align:center}' +
      '.sv-fb{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 18px}.sv-fb .r{display:flex;gap:10px;align-items:flex-start;padding:12px;background:#fff;border:1px solid ' + CR2 + ';border-radius:8px}' +
      '.sv-fb .ic{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:' + CR + ';color:' + CU + '}.sv-fb .ic svg{width:18px;height:18px}.sv-fb b{display:block;font:700 13px/1.25 ' + BF + ';color:' + NE + '}.sv-fb small{display:block;margin-top:2px;font:500 11.5px/1.35 ' + BF + ';color:#7a6a5c}' +
      '.sv-fv{display:grid;grid-template-columns:110px 1fr;gap:16px;align-items:center;padding:14px;margin:0 0 18px;background:' + NE + ';border-radius:10px;color:' + CR + '}.sv-fv video{width:110px;aspect-ratio:9/14;object-fit:cover;border-radius:6px;display:block}' +
      '.sv-fv small{font:700 10px/1 ' + BF + ';letter-spacing:.2em;text-transform:uppercase;color:' + CA + '}.sv-fv h3{margin:8px 0;font:400 24px/1.05 ' + TF + ';color:' + CR + '}.sv-fv h3 em{color:' + CA + '}.sv-fv p{margin:0;font:500 13px/1.5 ' + BF + ';color:#cdbdac}' +
      '.sv-fq{margin:0 0 16px}.sv-fq .sv-eb{margin:0 0 8px}.sv-fq details{border-bottom:1px dashed ' + CA + '}.sv-fq summary{list-style:none;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:14px 0;cursor:pointer;font:700 14.5px/1.3 ' + BF + ';color:' + NE + '}.sv-fq summary::-webkit-details-marker{display:none}' +
      '.sv-fq summary i{flex:none;width:12px;height:12px;position:relative}.sv-fq summary i:before,.sv-fq summary i:after{content:"";position:absolute;left:0;top:5px;width:12px;height:2px;background:' + CU + ';transition:transform .3s}.sv-fq summary i:after{transform:rotate(90deg)}.sv-fq details[open] summary i:after{transform:none}' +
      '.sv-fq p{margin:0 0 14px;font:500 14px/1.55 ' + BF + ';color:#6d5d50}.sv-fw{width:100%}' +
      '.sv-bf{position:fixed;left:0;right:0;bottom:0;z-index:9999;display:flex;align-items:center;gap:12px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(244,237,228,.97);border-top:1.5px dashed ' + CA + ';transform:translateY(110%);transition:transform .4s cubic-bezier(.2,.8,.2,1)}.sv-bf.on{transform:none}' +
      '.sv-bf img{width:46px;height:46px;object-fit:cover;border-radius:6px}.sv-bf div{flex:1;min-width:0}.sv-bf b{display:block;font:400 17px/1.1 ' + TF + ';color:' + NE + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sv-bf span{font:700 13px/1 ' + BF + ';color:' + CU + '}.sv-bf .sv-bt{min-height:46px;padding:0 20px}' +
      '.sv-oc{display:none!important}.template-product .breadcrumbs,.template-product .breadcrumbs *{color:#8d7b6b!important;font-family:' + BF + '!important}' +
      '.sv-dc{position:relative;margin:0 0 18px;padding:18px 18px 20px;background:#fff;border:1px solid ' + CR2 + ';border-radius:12px;box-shadow:0 12px 26px -20px rgba(22,17,14,.4)}.sv-dc:after{content:"";position:absolute;inset:5px;border:1.2px dashed rgba(192,138,86,.55);border-radius:8px;pointer-events:none}' +
      '.sv-dc .h{display:flex;gap:12px;align-items:center;padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid ' + CR2 + '}.sv-dc .ic{flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:' + NE + ';color:' + CA + '}.sv-dc .ic svg{width:20px;height:20px}' +
      '.sv-dc small{display:block;font:700 10px/1 ' + BF + ';letter-spacing:.2em;text-transform:uppercase;color:' + CU + '}.sv-dc b{display:block;margin-top:5px;font:400 22px/1.1 ' + TF + ';color:' + NE + '}' +
      '.sv-dc .user-content,.sv-dc .user-content *{font:italic 400 19px/1.45 ' + TF + '!important;color:' + TX + '!important;margin:0!important}.sv-dc .user-content p+p{margin-top:8px!important}' +
      '.template-product [data-store^="product-info"] .js-accordion-container{background:#fff;border:1px solid ' + CR2 + ';border-radius:10px;padding:13px 14px!important;margin-bottom:10px!important}.template-product .js-accordion-container .subtitle{font:800 12px/1 ' + BF + '!important;letter-spacing:.14em;color:' + NE + '!important}' +
      '.template-product .js-swiper-product,.template-product .product-slider{border-radius:0 0 18px 18px;overflow:hidden}' +
      '#related-products,.template-product .section-products-related{background:' + CR2 + '!important}#related-products h2,#related-products h3{font-family:' + TF + '!important;font-weight:400!important;color:' + NE + '!important}'
    );
    var hd = $('.js-head-main'); if (hd) document.documentElement.style.setProperty('--sv-h', hd.offsetHeight + 'px');
  }

  /* ================= PIE CON LA MARCA ================= */
  function pie() {
    var f = $('footer[data-store="footer"]'); if (!f || $('.sv-fin', f)) return;
    f.insertAdjacentHTML('beforeend', '<div class="sv sv-fin"><div class="in">' + COS('mv') + '<div class="mo">SV</div><div class="wm">Marroquinería</div><p>No naciste para encajar. <em>Naciste para ser vos.</em></p>' +
      '<div class="lk"><a href="' + esc(Q.instagram) + '" target="_blank" rel="noopener">' + IC.ig + '@svmarroquineria</a><a href="' + wa('¡Hola SV!') + '" target="_blank" rel="noopener">' + IC.wa + 'WhatsApp</a><span>' + IC.lo + esc(Q.direccion) + '</span></div>' + COS('mv') + '</div></div>');
    css('sv-pie-css',
      'footer[data-store="footer"]{background:' + NE + '!important;color:' + CR + '!important}footer[data-store="footer"] *{color:#d8c9b8;border-color:rgba(244,237,228,.12)!important}footer[data-store="footer"] *:not(img):not(.sv-fin):not(.sv-fin *):not(.sv-ft *){background-color:transparent!important}' +
      'footer[data-store="footer"] h3,footer[data-store="footer"] h4,footer[data-store="footer"] .h5{color:' + CR + '!important;font-family:' + TF + '!important;font-weight:400!important;letter-spacing:0!important}footer[data-store="footer"] svg{fill:' + CR + '}' +
      'footer[data-store="footer"] input{background:' + NE2 + '!important;color:' + CR + '!important}footer[data-store="footer"] .btn,footer[data-store="footer"] button{background:' + CA + '!important;color:' + NE + '!important}' +
      '.sv-fin{padding:70px 16px 50px;text-align:center;background:radial-gradient(80% 70% at 50% 100%,#3b2618 0%,' + NE + ' 70%)!important;border-top:1px dashed rgba(192,138,86,.45)}.sv-fin .in{max-width:900px;margin:0 auto}.sv-fin .sv-cs{max-width:420px;margin:0 auto}' +
      '.sv-fin .mo{margin:26px 0 0;font:400 clamp(120px,40vw,260px)/.8 ' + TF + ';background:linear-gradient(180deg,#f1dcc0,' + CA + ' 55%,' + CU + ');-webkit-background-clip:text;background-clip:text;color:transparent!important;letter-spacing:-.04em}' +
      '.sv-fin .wm{margin:8px 0 14px;font:700 clamp(13px,3.6vw,18px)/1 ' + BF + ';letter-spacing:.55em;text-transform:uppercase;color:' + CR + '!important;padding-left:.55em}' +
      '.sv-fin p{margin:0 0 22px;font:400 italic clamp(20px,5.4vw,30px)/1.25 ' + TF + ';color:' + CR + '!important}.sv-fin p em{color:' + CA + '!important}' +
      '.sv-fin .lk{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 18px;margin:0 0 26px}.sv-fin .lk a,.sv-fin .lk span{display:inline-flex;align-items:center;gap:8px;font:600 13.5px/1 ' + BF + ';color:' + CR + '!important}.sv-fin .lk svg{width:17px;height:17px;color:' + CA + ';fill:none}.sv-fin .lk a:first-child svg circle:last-child{fill:' + CA + '}.sv-fin .lk a:nth-child(2) svg{fill:' + CA + '}'
    );
    if (!$('script[src*="nevux.ar/firma.js"]')) { window.NEVUX_FIRMA = { texto: 'Creado y desarrollado por', tema: 'oscuro', ref: 'svmarroquineria' }; var fs = document.createElement('script'); fs.src = 'https://nevux.ar/firma.js'; fs.defer = true; document.head.appendChild(fs); }
  }

  /* ================= CARRITO ================= */
  function carrito() {
    var m = $('#modal-cart'); if (!m) return;
    css('sv-cart-css',
      '#modal-cart,#modal-cart .modal-content,#modal-cart .modal-body{background:' + CR + '!important;color:' + TX + '!important}#modal-cart .modal-header{background:' + NE + '!important;border-bottom:1.5px dashed ' + CA + '!important}#modal-cart .modal-header,#modal-cart .modal-header *{color:' + CR + '!important;fill:' + CR + '!important;font-family:' + TF + '!important;font-weight:400!important;font-size:22px}' +
      '#modal-cart .cart-item{background:#fff;border:1px solid ' + CR2 + ';border-radius:8px;padding:12px 8px!important;margin:12px 0 0!important}#modal-cart .cart-item-name,#modal-cart .cart-item-name a{font:400 17px/1.15 ' + TF + '!important;color:' + NE + '!important}' +
      '#modal-cart .cart-total{font:800 18px/1 ' + BF + '!important;color:' + NE + '!important;padding-top:12px;border-top:1.5px dashed ' + CA + '}#modal-cart .js-cart-total{color:' + CU + '!important;font-size:24px!important}' +
      '#modal-cart .btn-primary,#modal-cart input.btn-primary{background:' + NE + '!important;border-color:' + NE + '!important;color:' + CR + '!important;min-height:56px;border-radius:99px!important;font:800 14px/1 ' + BF + '!important;letter-spacing:.14em!important;text-transform:uppercase}' +
      '.sv-cb{margin:16px 0 8px;display:flex;flex-direction:column;gap:8px}.sv-cb .r{display:flex;gap:12px;align-items:center;background:#fff;border:1px dashed ' + CA + ';border-radius:8px;padding:11px 12px}.sv-cb .ic{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:' + CR + ';color:' + CU + '}.sv-cb .ic svg{width:18px;height:18px}' +
      '.sv-cb .sx{margin:0 0 4px;padding:14px 0 6px;border-top:1.5px dashed ' + CA + '}.sv-cb .sx .hd{display:flex;justify-content:space-between;align-items:baseline;margin:0 0 10px}.sv-cb .sx .hd b{font:400 21px/1 ' + TF + '!important;color:' + NE + '}.sv-cb .sx .hd small{font:700 10px/1 ' + BF + ';letter-spacing:.2em;text-transform:uppercase;color:' + CU + '}' +
      '.sv-cb .rl{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 0 8px;scrollbar-width:none}.sv-cb .rl::-webkit-scrollbar{display:none}' +
      '.sv-cb .xi{flex:0 0 128px;scroll-snap-align:start;background:#fff;border:1px solid ' + CR2 + ';border-radius:10px;padding:7px;position:relative}.sv-cb .xi:after{content:"";position:absolute;inset:3px;border:1px dashed rgba(192,138,86,.5);border-radius:8px;pointer-events:none}' +
      '.sv-cb .xi img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:6px;background:' + CR2 + '}.sv-cb .xi b{display:block;margin:8px 2px 2px;font:400 15px/1.1 ' + TF + '!important;color:' + NE + '}.sv-cb .xi span{display:block;margin:0 2px 8px;font:800 13px/1 ' + BF + ';color:' + CU + '}' +
      '.sv-cb .xi button{position:relative;z-index:2;width:100%;height:34px;border:0;border-radius:99px;background:' + NE + ';color:' + CR + ';font:800 11px/1 ' + BF + ';letter-spacing:.1em;text-transform:uppercase;cursor:pointer;transition:background .3s}.sv-cb .xi button:hover{background:' + CU + '}.sv-cb .xi button.ok{background:#2f7a4a}' +
      '.sv-cb .r.pg{background:' + NE + ';border-color:' + NE + '}.sv-cb .r.pg .ic{background:rgba(192,138,86,.18);color:' + CA + '}.sv-cb .r.pg b{color:' + CR + '}.sv-cb .r.pg small{color:#cdbdac}' +
      '#modal-cart .js-empty-ajax-cart .alert{display:none!important}.sv-em{text-align:center;padding:26px 18px;margin:12px 0;background:#fff;border:1.2px dashed ' + CA + ';border-radius:12px}.sv-em .i{width:58px;height:58px;margin:0 auto 12px;border-radius:50%;display:grid;place-items:center;background:' + NE + ';color:' + CA + '}.sv-em .i svg{width:28px;height:28px}.sv-em b{display:block;font:400 24px/1.1 ' + TF + ';color:' + NE + '}.sv-em p{margin:6px 0 16px;font:500 13.5px/1.5 ' + BF + ';color:#7a6a5c}' +
      '.sv-cb b{display:block;font:700 13.5px/1.3 ' + BF + ';color:' + NE + '}.sv-cb small{display:block;font:500 12px/1.35 ' + BF + ';color:#7a6a5c}.sv-cb .sv-bt{width:100%;min-height:48px}'
    );
    // Sumar un detalle al carrito sin salir (agrega de verdad y refresca el carrito)
    var refrescar = function () {
      return fetch(location.href, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
        var dd = new DOMParser().parseFromString(t, 'text/html'), nm = $('#modal-cart', dd); if (!nm) throw 0;
        ['.js-ajax-cart-list', '.js-cart-subtotal', '.js-cart-total', '.js-cart-promotions'].forEach(function (s) { var a = $(s, m), b = $(s, nm); if (a && b) a.innerHTML = b.innerHTML; });
        var cnt = $('.js-cart-widget-amount', dd); $$('.js-cart-widget-amount').forEach(function (e) { if (cnt) e.innerHTML = cnt.innerHTML; });
        var lleno = $$('.js-cart-item', m).length > 0; m.classList.toggle('sv-vacio', !lleno);
        $$('.js-visible-on-cart-filled', m).forEach(function (e) { e.style.display = lleno ? '' : 'none'; }); var em = $('.js-empty-ajax-cart', m); if (em) em.style.display = lleno ? 'none' : '';
      });
    };
    var sumar = function (bt) {
      if (bt.disabled) return; bt.disabled = true; var tx = bt.innerHTML; bt.innerHTML = 'Sumando…';
      var fd = new FormData(); fd.append('add_to_cart', bt.getAttribute('data-id')); fd.append('quantity', '1');
      fetch('/comprar/', { method: 'POST', body: fd, credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest' } }).then(function (r) { return r.json(); }).then(function (j) {
        if (!j || !j.success) throw 0; return refrescar().then(function () { bt.innerHTML = '✓ Sumado'; bt.classList.add('ok'); setTimeout(function () { bt.innerHTML = tx; bt.classList.remove('ok'); bt.disabled = false; }, 2200); }, function () { sessionStorage.setItem('svCarro', '1'); location.reload(); });
      }).catch(function () { bt.innerHTML = 'Sin stock'; setTimeout(function () { bt.innerHTML = tx; bt.disabled = false; }, 2200); });
    };
    var pon = function () {
      var body = $('.modal-body', m); if (!body || $('.sv-cb', m)) return;
      var ex = (Q.extras || []).map(function (x) { return '<div class="xi"><a href="' + esc(x[1]) + '"><img src="' + esc(x[4]) + '" alt="' + esc(x[2]) + '" loading="lazy"></a><b>' + esc(x[2]) + '</b><span>' + esc(x[3]) + '</span><button type="button" data-id="' + esc(x[0]) + '">+ Sumar</button></div>'; }).join('');
      var d = document.createElement('div'); d.className = 'sv sv-cb';
      d.innerHTML =
        (ex ? '<div class="sx"><div class="hd"><b>Sumale un detalle</b><small>Deslizá</small></div><div class="rl">' + ex + '</div></div>' : '') +
        ((Q.pagos || []).length ? '<div class="r pg"><span class="ic">' + IC2.tj + '</span><div><b>Pagá como quieras</b><small>' + Q.pagos.map(esc).join(' · ') + '</small></div></div>' : '') +
        [[IC.cu, '100% cuero vacuno', 'Diseño propio, hecho en el taller de SV'], [IC.ca, 'Envíos', 'Calculá el costo con tu código postal, acá arriba'], [IC.lo, 'Showroom', Q.direccion + ' · con visita coordinada']].map(function (b) { return '<div class="r"><span class="ic">' + b[0] + '</span><div><b>' + b[1] + '</b><small>' + esc(b[2]) + '</small></div></div>'; }).join('') +
        '<a class="sv-bt sv-bw" href="' + wa('¡Hola SV! Tengo una consulta sobre mi compra') + '" target="_blank" rel="noopener">' + IC.wa + '¿Dudas? Escribime</a>';
      body.appendChild(d);
      $$('.sx button', d).forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); sumar(b); }); });
      var em = $('.js-empty-ajax-cart .alert', m); if (em && !$('.sv-em', m)) { em.insertAdjacentHTML('afterend', '<div class="sv-em"><div class="i">' + IC.cu + '</div><b>Tu carrito está vacío</b><p>Mirá las carteras del taller y elegí la tuya.</p><a class="sv-bt sv-b1" href="/carteras/">Ver carteras ' + IC.fl + '</a></div>'); }
    };
    if (sessionStorage.getItem('svCarro')) { sessionStorage.removeItem('svCarro'); setTimeout(function () { var t = $('.js-cart-tab') || $('[data-toggle="#modal-cart"]'); if (t) t.click(); }, 900); }
    pon(); new MutationObserver(function () { if (!$('.sv-cb', m)) pon(); }).observe(m, { childList: true, subtree: true });
  }

  /* ================= TARJETAS DE PRODUCTO (toda la tienda) ================= */
  var plata = function (n) { return '$' + Math.round(n).toLocaleString('es-AR'); };
  var IC2 = {
    tj: '<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M2.5 9.5h19" stroke="currentColor" stroke-width="1.6"/><path d="M6 15h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    et: '<svg viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="7.5" cy="8" r="1.4" fill="currentColor"/></svg>'
  };
  // Lee los datos reales que Tiendanube deja en cada producto (precio, precio anterior, cuotas, stock)
  var datos = function (el) {
    var c = el && (el.hasAttribute('data-variants') ? el : $('[data-variants]', el)); if (!c) return null;
    var vs; try { vs = JSON.parse(c.getAttribute('data-variants')); } catch (e) { return null; }
    var v = (vs || []).filter(function (x) { return x.available; })[0] || (vs || [])[0]; if (!v) return null;
    var d = { precio: v.price_number, antes: v.has_promotional_price ? v.compare_at_price_number : 0, off: v.discount_percentage_number || 0, stock: v.stock, hay: v.available, max: 0, sin: 0, prov: '' };
    try { var I = JSON.parse(v.installments_data || '{}'); Object.keys(I).forEach(function (pv) { Object.keys(I[pv]).forEach(function (n) { n = +n; if (n > d.max) { d.max = n; d.prov = pv; } if (n > 1 && I[pv][n].without_interests && n > d.sin) d.sin = n; }); }); } catch (e) {}
    if (!d.antes || d.antes <= d.precio) { d.antes = 0; d.off = 0; }
    return d;
  };
  var caja = function (d, grande) {
    if (!d || !d.precio) return '';
    var h = '<div class="sv-px' + (grande ? ' gr' : '') + '"><div class="pl"><small>' + (d.antes ? 'Precio de lista <s>' + plata(d.antes) + '</s>' : 'Precio') + '</small><b>' + plata(d.precio) + '</b>' + (d.antes ? '<em>' + IC2.et + 'Ahorrás ' + plata(d.antes - d.precio) + '</em>' : '') + '</div>';
    if (d.sin) h += '<div class="cu sn">' + IC2.tj + '<span><b>' + d.sin + ' cuotas sin interés</b> de ' + plata(d.precio / d.sin) + '</span></div>';
    else if (d.max > 1) h += '<div class="cu">' + IC2.tj + '<span>Hasta <b>' + d.max + ' cuotas</b>' + (d.prov ? ' con ' + esc(d.prov) : '') + '</span></div>';
    if (typeof d.stock === 'number' && d.stock > 0 && d.stock <= 5) h += '<div class="qd">' + (d.stock === 1 ? '¡Queda 1!' : 'Quedan ' + d.stock) + '</div>';
    return h + (grande ? '' : '<span class="vm">Ver más ' + IC.fl + '</span>') + '</div>';
  };
  var CSS_TJ = function () {
    css('sv-tj-css',
      'body{background:' + CR + '!important}.category-controls{background:' + CR + '!important}.category-controls h1{font-family:' + TF + '!important;font-weight:400!important;color:' + NE + '!important}' +
      '.js-head-main{background:' + NE + '!important}.js-head-main *{color:' + CR + '}.js-head-main svg{fill:' + CR + '!important}' +
      '.sv-pc,.js-item-product .sv-tj{display:flex!important;flex-direction:column;height:calc(100% - 14px)}.sv-pc .ds,.sv-tj .item-description{flex:1;display:flex;flex-direction:column}.sv-tj .item-link{flex:1;display:flex!important;flex-direction:column}.sv-tj .sv-px,.sv-pc .sv-px{flex:1}.sv-px .vm{margin-top:auto!important}.sv-px em{white-space:nowrap}' +
      '.sv-tj{background:#fff!important;border:1px solid ' + CR2 + ';border-radius:12px;overflow:hidden;position:relative;padding:0!important;margin-bottom:14px!important;box-shadow:0 10px 24px -18px rgba(22,17,14,.35);transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}' +
      '.js-product-table .item-product,.js-masonry-grid .item-product{padding:0 6px!important}' +
      '.sv-tj:hover{transform:translateY(-4px);box-shadow:0 18px 30px -18px rgba(22,17,14,.45)}' +
      '.sv-tj:after{content:"";position:absolute;inset:5px;border:1.2px dashed rgba(192,138,86,.55);border-radius:8px;pointer-events:none;z-index:5}' +
      '.sv-tj .item-image,.sv-tj .product-item-image-container{border-radius:10px 10px 0 0;overflow:hidden;background:' + CR2 + '}' +
      '.sv-tj .item-description{background:#fff!important;padding:12px 12px 14px!important;text-align:left!important}.sv-tj .item-name{font:400 18px/1.12 ' + TF + '!important;color:' + NE + '!important;margin:0 0 10px!important;text-transform:none!important;letter-spacing:0!important}' +
      '.sv-tj .item-price-container{display:none!important}' +
      '.js-offer-label,.label-accent.js-offer-label{background:' + RO + '!important;color:' + CR + '!important;border:0!important;border-radius:99px!important;padding:7px 12px!important;font:800 11px/1 ' + BF + '!important;letter-spacing:.12em!important;box-shadow:0 6px 14px -6px rgba(160,28,44,.7);outline:1px dashed rgba(244,237,228,.65);outline-offset:-4px}' +
      '.js-offer-label *{color:' + CR + '!important;font:inherit!important}' +
      '.sv-px{display:flex;flex-direction:column;gap:7px}.sv-px .pl{padding:10px 11px;border:1.2px dashed ' + CA + ';border-radius:8px;background:' + CR + '}' +
      '.sv-px small{display:block;font:700 9.5px/1.3 ' + BF + ';letter-spacing:.14em;text-transform:uppercase;color:#8d7b6b}.sv-px small s{display:block;margin-top:3px;font:600 12.5px/1 ' + BF + ';letter-spacing:0;color:#a5958a}' +
      '.sv-px .pl b{display:block;margin-top:5px;font:800 19px/1 ' + BF + ';color:' + CU + ';letter-spacing:-.01em}' +
      '.sv-px em{display:inline-flex;align-items:center;gap:5px;margin-top:8px;padding:5px 8px;border-radius:99px;background:rgba(160,28,44,.09);font:800 10.5px/1 ' + BF + ';font-style:normal;color:' + RO + '}.sv-px em svg{width:12px;height:12px}' +
      '.sv-px .cu{display:flex;gap:8px;align-items:center;padding:9px 10px;border-radius:8px;background:' + NE + ';color:#d9c8b6;font:500 11.5px/1.3 ' + BF + '}.sv-px .cu svg{flex:none;width:18px;height:18px;color:' + CA + '}.sv-px .cu b{color:' + CR + ';font-weight:800}' +
      '.sv-px .qd{align-self:flex-start;padding:5px 9px;border-radius:5px;background:' + RO + ';color:' + CR + ';font:800 10px/1 ' + BF + ';letter-spacing:.14em;text-transform:uppercase}' +
      '.sv-px .vm{display:flex;align-items:center;justify-content:center;gap:6px;min-height:42px;margin-top:3px;border-radius:99px;background:' + NE + ';color:' + CR + ';font:800 11.5px/1 ' + BF + ';letter-spacing:.16em;text-transform:uppercase;transition:background .3s}.sv-px .vm svg{width:15px;height:15px;transition:transform .3s}' +
      '.sv-tj:hover .vm,.sv-pc:hover .vm{background:' + CU + '}.sv-tj:hover .vm svg,.sv-pc:hover .vm svg{transform:translateX(4px)}' +
      '.sv-px.gr{margin:14px 0 18px}.sv-px.gr .pl{padding:14px 16px;background:#fff}.sv-px.gr .pl b{font-size:30px}.sv-px.gr small s{font-size:15px}.sv-px.gr em{font-size:12px;padding:7px 11px}.sv-px.gr .cu{padding:12px 14px;font-size:13.5px}.sv-px.gr .cu svg{width:22px;height:22px}' +
      '@media(min-width:768px){.sv-tj .item-name{font-size:21px!important}.sv-px .pl b{font-size:22px}}'
    );
  };
  function tarjetas() {
    CSS_TJ();
    var pasar = function () {
      $$('.js-item-product:not([data-sv])').forEach(function (it) {
        it.setAttribute('data-sv', '1'); var d = datos(it), ds = $('.item-description', it); if (!d || !ds) return;
        var box = it.querySelector('.js-product-container') || it; box.classList.add('sv-tj');
        var a = $('a.item-link', ds) || ds, t = document.createElement('div'); t.innerHTML = caja(d); if (t.firstChild) a.appendChild(t.firstChild);
      });
    };
    pasar(); var tm; new MutationObserver(function () { clearTimeout(tm); tm = setTimeout(pasar, 120); }).observe(document.body, { childList: true, subtree: true });
  }

  /* ================= LOGO SV: se escribe por partes ================= */
  // La S aparece en tres tramos (arriba, medio, abajo, siguiendo el trazo) y la V baja por el brazo izquierdo y sube por el derecho.
  // Después pasa un brillo color cuero y, cada tanto, se vuelve a escribir. Usa la imagen original del logo: no cambia la letra.
  function logo() {
    var im = $('#logo img, .js-head-main .logo-img'); if (!im || $('.sv-lg')) return;
    var src = im.currentSrc || im.src; if (!src) return; src = src.replace(/^\/\//, 'https://');
    var r = im.getBoundingClientRect(), w = r.width || 0, h = r.height || 0;
    var NS = 'http://www.w3.org/2000/svg', id = 'svl' + Math.random().toString(36).slice(2, 7);
    var s = '<svg class="sv-lg" viewBox="0 0 323 200" role="img" aria-label="' + esc(im.alt || 'SV') + '"' + (w ? ' style="width:' + w + 'px;height:' + h + 'px"' : '') + ' xmlns="' + NS + '"><defs>' +
      '<mask id="' + id + 's" maskUnits="userSpaceOnUse"><rect class="b1" x="0" y="0" width="142" height="72" fill="#fff"/><rect class="b2" x="0" y="66" width="142" height="70" fill="#fff"/><rect class="b3" x="0" y="130" width="142" height="70" fill="#fff"/></mask>' +
      '<mask id="' + id + 'v" maskUnits="userSpaceOnUse"><path class="vt" d="M168 -10 L238 205 L310 -10" pathLength="1" fill="none" stroke="#fff" stroke-width="92" stroke-linecap="butt" stroke-linejoin="miter"/></mask>' +
      '<mask id="' + id + 'l" maskUnits="userSpaceOnUse"><image href="' + esc(src) + '" width="323" height="200"/></mask>' +
      '<linearGradient id="' + id + 'g" x1="0" x2="1"><stop offset="0" stop-color="' + CA + '" stop-opacity="0"/><stop offset=".5" stop-color="#f3d3a6"/><stop offset="1" stop-color="' + CA + '" stop-opacity="0"/></linearGradient></defs>' +
      '<g class="lt"><image href="' + esc(src) + '" width="323" height="200" mask="url(#' + id + 's)"/><image href="' + esc(src) + '" width="323" height="200" mask="url(#' + id + 'v)"/></g>' +
      '<g mask="url(#' + id + 'l)"><rect class="br" x="-120" y="0" width="110" height="200" fill="url(#' + id + 'g)"/></g>' +
      '<line class="cs" x1="6" y1="197" x2="317" y2="197" stroke="' + CA + '" stroke-width="7" stroke-dasharray="16 11"/></svg>';
    var t = document.createElement('div'); t.innerHTML = s; var sv = t.firstChild;
    im.style.display = 'none'; im.parentNode.insertBefore(sv, im);
    css('sv-lg-css',
      '.sv-lg{display:inline-block;max-width:100%;height:auto;vertical-align:middle;overflow:visible}' +
      '.sv-lg .b1,.sv-lg .b2,.sv-lg .b3{transform-box:fill-box;transform:scaleX(0)}.sv-lg .b1,.sv-lg .b3{transform-origin:100% 50%}.sv-lg .b2{transform-origin:0 50%}' +
      '.sv-lg .vt{stroke-dasharray:1;stroke-dashoffset:1}.sv-lg .br{transform:translateX(0)}.sv-lg .cs{opacity:0}.sv-lg .lt{transition:opacity .5s}' +
      '.sv-lg.on .b1{animation:svB .5s cubic-bezier(.6,.05,.3,1) .1s forwards}.sv-lg.on .b2{animation:svB .5s cubic-bezier(.6,.05,.3,1) .55s forwards}.sv-lg.on .b3{animation:svB .5s cubic-bezier(.6,.05,.3,1) 1s forwards}' +
      '.sv-lg.on .vt{animation:svV 1.1s cubic-bezier(.55,.1,.35,1) 1.45s forwards}' +
      '.sv-lg.on .br{animation:svR 1.1s ease-in-out 2.8s forwards}.sv-lg.on .cs{animation:svC 3s linear 2.6s forwards}' +
      '.sv-lg.off .lt{opacity:0}' +
      '@keyframes svB{to{transform:scaleX(1)}}@keyframes svV{to{stroke-dashoffset:0}}@keyframes svR{to{transform:translateX(560px)}}@keyframes svC{0%{opacity:0;stroke-dashoffset:60}15%{opacity:.9}100%{opacity:.9;stroke-dashoffset:0}}' +
      '@media(prefers-reduced-motion:reduce){.sv-lg .b1,.sv-lg .b2,.sv-lg .b3{transform:none!important;animation:none!important}.sv-lg .vt{stroke-dashoffset:0!important;animation:none!important}}'
    );
    if (reduce) return;
    var ciclo = function () { sv.classList.remove('off'); sv.classList.remove('on'); void sv.getBoundingClientRect(); sv.classList.add('on'); };
    ciclo(); setInterval(function () { sv.classList.add('off'); setTimeout(ciclo, 600); }, 11000);
  }

  /* ================= PIE NATIVO REORDENADO (nada escondido) ================= */
  function pieInfo() {
    var f = $('footer[data-store="footer"], footer.js-footer'); if (!f || $('.sv-ft', f)) return;
    var fila = $('.container-fluid > .row', f); if (!fila) return;
    var links = $$('.footer-menu-link', fila).map(function (a) { return [a.textContent.trim(), a.getAttribute('href')]; });
    var cont = $$('.contact-info li', fila).map(function (li) { var a = $('a', li); return { t: li.textContent.trim(), h: a ? a.getAttribute('href') : '' }; });
    var nl = $('.js-newsletter form', fila);
    var icoDe = function (c) { return /wa\.me/.test(c.h) ? IC.wa : /^tel:/.test(c.h) ? '<svg viewBox="0 0 24 24"><path d="M6.6 3h3l1.5 4.5-2 1.3a11 11 0 0 0 6.1 6.1l1.3-2L21 14.4v3A2.6 2.6 0 0 1 18.4 20 15.4 15.4 0 0 1 4 5.6 2.6 2.6 0 0 1 6.6 3z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>' : /^mailto:/.test(c.h) ? '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 6.5 12 13l8.5-6.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>' : IC.lo; };
    var et = function (c) { return /wa\.me/.test(c.h) ? 'WhatsApp' : /^tel:/.test(c.h) ? 'Teléfono' : /^mailto:/.test(c.h) ? 'Email' : 'Showroom'; };
    var cats = (Q.categorias || []).map(function (c) { return [c[0], c[1]]; });
    var h = '<div class="sv sv-ft"><div class="in">' +
      '<div class="nw"><small>Novedades</small><h4>¡Suscribite a las novedades!</h4><p>Dejá tu email y enterate cuando lleguen carteras nuevas al taller.</p><div class="fm"></div></div>' +
      '<div class="cl"><div class="bx"><small>Navegá</small><div class="ch">' + links.concat(cats).map(function (l) { return '<a href="' + esc(l[1]) + '">' + esc(l[0]) + '</a>'; }).join('') + '</div></div>' +
      '<div class="bx"><small>Contactanos</small><ul>' + cont.map(function (c) { var href = c.h || (et(c) === 'Showroom' ? 'https://www.google.com/maps/search/' + encodeURIComponent(c.t) : ''); var tg = href ? 'a href="' + esc(href) + '"' + (/^http/.test(href) ? ' target="_blank" rel="noopener"' : '') : 'div'; return '<li><' + tg + ' class="it"><span class="ic">' + icoDe(c) + '</span><span><em>' + et(c) + '</em>' + esc(c.t) + '</span></' + tg.split(' ')[0] + '></li>'; }).join('') + '</ul></div></div>' +
      '</div></div>';
    fila.insertAdjacentHTML('beforebegin', h); fila.style.display = 'none';
    if (nl) $('.sv-ft .fm', f).appendChild(nl);
    css('sv-ft-css',
      '.sv-ft{padding:56px 0 30px}.sv-ft .in>*,.sv-ft .cl>*{min-width:0}.sv-ft svg.newsletter-btn,.sv-ft .winnie-pooh{display:none!important}.sv-ft .newsletter-form .form-group{min-width:0}.sv-ft .newsletter-form input[type=email]{min-width:0}.sv-ft .in{display:grid;gap:16px}@media(min-width:900px){.sv-ft .in{grid-template-columns:1fr 1.6fr;gap:24px}}' +
      '.sv-ft small{display:block;margin-bottom:10px;font:700 10.5px/1 ' + BF + ';letter-spacing:.22em;text-transform:uppercase;color:' + CA + '!important}' +
      '.sv-ft .nw{padding:22px 20px;border-radius:12px;background:linear-gradient(150deg,#2a1d15,' + NE + ')!important;border:1.2px dashed rgba(192,138,86,.55)!important}.sv-ft h4{margin:0 0 6px;font:400 26px/1.1 ' + TF + '!important;color:' + CR + '!important}.sv-ft .nw p{margin:0 0 16px;font:500 13.5px/1.5 ' + BF + ';color:#bfae9c!important}' +
      '.sv-ft .newsletter-form{display:flex;gap:8px}.sv-ft .newsletter-form .form-group{flex:1;margin:0}.sv-ft .newsletter-form input[type=email]{width:100%;height:50px;border-radius:99px!important;border:1px solid rgba(192,138,86,.6)!important;background:rgba(244,237,228,.06)!important;color:' + CR + '!important;padding:0 18px;font:500 14px ' + BF + '}' +
      '.sv-ft .newsletter-form input[type=email]::placeholder{color:#9d8b79}.sv-ft .newsletter-btn{position:static!important;height:50px;padding:0 20px!important;border-radius:99px!important;border:0!important;background:' + CA + '!important;color:' + NE + '!important;font:800 12px/1 ' + BF + '!important;letter-spacing:.14em;text-transform:uppercase;text-indent:0!important;width:auto!important}' +
      '.sv-ft .cl{display:grid;gap:16px}@media(min-width:600px){.sv-ft .cl{grid-template-columns:1fr 1fr}}.sv-ft .bx{padding:20px;border-radius:12px;border:1px solid rgba(244,237,228,.12)!important;background:rgba(244,237,228,.03)!important}' +
      '.sv-ft .ch{display:flex;flex-wrap:wrap;gap:8px}.sv-ft .ch a{padding:9px 14px;border-radius:99px;border:1px solid rgba(192,138,86,.5)!important;font:600 13px/1 ' + BF + ';color:' + CR + '!important;transition:background .3s}.sv-ft .ch a:hover{background:' + CA + '!important;color:' + NE + '!important}' +
      '.sv-ft ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}.sv-ft .it{display:flex;gap:12px;align-items:center;text-decoration:none}.sv-ft .ic{flex:none;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:rgba(192,138,86,.14)!important;color:' + CA + '!important}.sv-ft .ic svg{width:18px;height:18px;fill:none}.sv-ft .ic svg[viewBox] path[fill=currentColor]{fill:' + CA + '}' +
      '.sv-ft .it em{display:block;font:700 10px/1 ' + BF + ';font-style:normal;letter-spacing:.16em;text-transform:uppercase;color:#9d8b79!important;margin-bottom:4px}.sv-ft .it span:last-child{font:600 14px/1.3 ' + BF + ';color:' + CR + '!important;word-break:break-word}' +
      'footer .footer-legal{border-top:1px dashed rgba(192,138,86,.35)!important;padding-top:22px}footer .footer-legal,footer .footer-legal *{font:500 12px/1.6 ' + BF + '!important;color:#a8978a!important}footer .footer-legal a{color:' + CA + '!important;font-weight:700!important}'
    );
  }

  var go = function () { try { tarjetas(); logo(); pieInfo(); css('sv-ox', 'html,body{overflow-x:clip!important;max-width:100%}'); if (esHome) inicio(); if (esProd) ficha(); pie(); carrito(); } catch (e) { console.error('SV', e); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
