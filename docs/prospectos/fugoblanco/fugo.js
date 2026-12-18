/* FUGOBLANCO · diseño propio Nevux (vista previa)
   Idea: el humo blanco y rojo de sus banners, el logo cromado y la "Primera edición" de remeras FUGO.
   Textos sacados de su tienda, sus banners y su Instagram (@fugoblanco_). Nada inventado. */
(function () {
  var C = window.NEVUX_CFG || window.NEVUX || {}, Q = C.fugo; if (!Q || window.__fgOk) return; window.__fgOk = 1;
  var NE = '#0a0a0b', N2 = '#141416', N3 = '#1d1d20', RO = '#e3141c', RO2 = '#a10d13', BL = '#f5f5f6', GR = '#a3a3ab';
  var TF = "'Archivo',Impact,sans-serif", BF = "'Inter',system-ui,sans-serif";
  var WA = C.whatsapp || '';
  var P = location.pathname, esHome = P === '/' || P === '', esProd = /\/productos\/[^/]+/.test(P);
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var M = function (n) { return (Q.media || 'https://nevux.ar/media/fugoblanco/') + n; };
  var wa = function (t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.getElementById('fg-fuentes')) { var lk = document.createElement('link'); lk.id = 'fg-fuentes'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,700;0,800;1,800;1,900&family=Inter:wght@400;500;600;700&display=swap'; document.head.appendChild(lk); }
  function css(id, s) { if (document.getElementById(id)) return; var e = document.createElement('style'); e.id = id; e.textContent = s; document.head.appendChild(e); }

  var IC = {
    fl: '<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 .9c.3.2.5.2.6.4.1.1.1.7-.1 1.3z" fill="currentColor"/></svg>',
    ca: '<svg viewBox="0 0 24 24"><path d="M2 6h11v10H2zM13 10h4l3 3v3h-7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="6" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    lo: '<svg viewBox="0 0 24 24"><path d="M3 10l1.5-5h15L21 10M4 10v10h16V10M3 10h18M9 20v-6h6v6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    pi: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    re: '<svg viewBox="0 0 24 24"><path d="M8 3l-5 3 2 4 2-1v12h10V9l2 1 2-4-5-3c-.5 1.7-2 3-4 3S8.5 4.7 8 3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    al: '<svg viewBox="0 0 24 24"><path d="M12 4a3 3 0 0 1 3 3 3 3 0 0 1 3 3 3 3 0 0 1-1 5.5A3 3 0 0 1 14 19h-4a3 3 0 0 1-3-3.5A3 3 0 0 1 6 10a3 3 0 0 1 3-3 3 3 0 0 1 3-3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    re2: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor"/></svg>',
    tk: '<svg viewBox="0 0 24 24"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.2 4.4 5 4.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    ma: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3.5 6l8.5 7 8.5-7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>'
  };
  // La llama de su logo
  var LLAMA = '<svg class="fg-ll" viewBox="0 0 48 60" aria-hidden="true"><path d="M24 2c2 9 12 14 12 28 0 4-1 7-3 10 1-6-2-11-6-14 1 5-1 9-4 11-4 3-6 7-5 12-5-3-8-9-8-15C10 22 20 15 24 2z" fill="currentColor"/><path d="M27 33c4 3 5 9 2 14-2 3-6 5-10 5 3-2 4-5 3-8-1-3 0-6 2-8 1 2 2 3 3 4 1-2 1-4 0-7z" fill="currentColor" opacity=".55"/></svg>';
  var ETQ = function (t) { return '<div class="fg-eb fg-rv">' + LLAMA + '<span>' + esc(t) + '</span></div>'; };

  css('fg-css',
    'body{background:' + NE + '!important}.fg,.fg *{box-sizing:border-box}.fg{position:relative;font-family:' + BF + ';color:' + BL + '}.fg a{text-decoration:none!important}.fg svg{display:block}' +
    '.fg h1,.fg h2,.fg h3{font-family:' + TF + '!important;font-style:italic;font-weight:900!important;letter-spacing:-.01em!important;margin:0;text-transform:uppercase!important;color:' + BL + '}' +
    '.fg-eb{display:inline-flex;align-items:center;gap:9px;font:700 11.5px/1.2 ' + BF + ';letter-spacing:.26em;text-transform:uppercase;color:#ff4a50}.fg-eb .fg-ll{width:14px;height:18px;color:' + RO + '}' +
    '.fg-s{position:relative;padding:64px 20px}.fg-s.n2{background:' + N2 + '}.fg-in{max-width:1180px;margin:0 auto;position:relative}' +
    '.fg-s h2{margin:14px 0 12px;font-size:clamp(34px,10vw,64px)!important;line-height:.95!important}.fg-s h2 em{font-style:italic;color:' + RO + '}' +
    '.fg-s .ld{margin:0 0 26px;max-width:560px;font:400 15.5px/1.65 ' + BF + ';color:#c9c9cf}' +
    '.fg-rv{opacity:0;transform:translateY(26px);transition:opacity .9s ease,transform .9s cubic-bezier(.2,.8,.2,1)}.fg-rv.on{opacity:1;transform:none}' +
    // Cromado como su logo
    '.fg-cr{background:linear-gradient(100deg,#8d8d93 0%,#fff 22%,#b9b9bf 38%,#fff 52%,#77777d 70%,#e9e9ee 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent;animation:fgCr 6s ease-in-out infinite}@keyframes fgCr{0%,100%{background-position:0 0}50%{background-position:100% 0}}' +
    '.fg-bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 24px;font:800 13px/1 ' + TF + ';font-style:italic;letter-spacing:.08em;text-transform:uppercase;transition:transform .2s,background .25s,box-shadow .3s;clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%)}' +
    '.fg-bt svg{width:18px;height:18px}.fg-bt:active{transform:scale(.98)}' +
    '.fg-b1{background:' + RO + ';color:#fff!important}.fg-b1:hover{background:' + RO2 + '}.fg-b2{background:' + BL + ';color:' + NE + '!important}.fg-bw{background:#1f9d55;color:#fff!important}' +
    // Cinta superior
    '.fg-ci{background:' + RO + ';color:#fff;overflow:hidden;white-space:nowrap;font:800 11px/1 ' + TF + ';font-style:italic;letter-spacing:.14em;text-transform:uppercase;padding:10px 0}' +
    '.fg-ci .tr{display:inline-flex;align-items:center;gap:26px;animation:fgMq 30s linear infinite;padding-left:26px}.fg-ci .fg-ll{width:10px;height:13px;color:#fff}@keyframes fgMq{to{transform:translateX(-50%)}}' +
    'header.js-head-main{background:' + NE + '!important;border-bottom:1px solid rgba(255,255,255,.08)!important}'
  );

  var revelar = function (root) {
    var els = $$('.fg-rv', root || document);
    if (!('IntersectionObserver' in window) || reduce) { els.forEach(function (e) { e.classList.add('on'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  };

  // Productos reales de su catálogo
  var catalogo = null;
  var leer = function () {
    if (catalogo) return catalogo;
    catalogo = fetch('/productos/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var vistos = {};
      return $$('.js-item-product', new DOMParser().parseFromString(t, 'text/html')).map(function (c) {
        var a = $('a[href*="/productos/"]', c), nm = $('.js-item-name', c), pr = $('.js-price-display', c), im = $('img[data-srcset], img[srcset]', c);
        var ss = im ? (im.getAttribute('data-srcset') || im.getAttribute('srcset') || '') : '';
        var big = ss.split(',').map(function (x) { return x.trim().split(' ')[0]; }).filter(function (u) { return /-(640|1024)-/.test(u); }).pop() || '';
        return { url: a ? a.getAttribute('href').replace(/\?.*$/, '') : '#', ruta: a ? new URL(a.getAttribute('href'), location.href).pathname : '', nombre: nm ? nm.textContent.trim() : '', precio: pr ? pr.textContent.trim().replace(/,00$/, '') : '', foto: big.replace(/^\/\//, 'https://') };
      }).filter(function (p) { if (!p.nombre || vistos[p.ruta]) return false; vistos[p.ruta] = 1; return true; });
    }).catch(function () { return []; });
    return catalogo;
  };
  var tarjeta = function (p, i) {
    return '<a class="fg-pc fg-rv" style="transition-delay:' + ((i % 3) * 90) + 'ms" href="' + esc(p.url) + '"><div class="f">' + (p.foto ? '<img src="' + esc(p.foto) + '" alt="' + esc(p.nombre) + '" loading="lazy">' : '') + '<span class="tg">' + LLAMA + 'Original FUGO</span></div>' +
      '<div class="nm">' + esc(p.nombre) + '</div><div class="ft"><span class="pr">' + esc(p.precio) + '</span><span class="go">' + IC.fl + '</span></div><span class="cp">Comprar</span></a>';
  };
  css('fg-pc',
    '.fg-g{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media(min-width:900px){.fg-g{grid-template-columns:repeat(3,1fr);gap:22px}}' +
    '.fg-pc{display:block;color:' + BL + '!important;background:' + N3 + ';border:1px solid rgba(255,255,255,.08);padding:8px 8px 12px;transition:transform .35s,border-color .35s,box-shadow .35s}.fg-pc:hover{transform:translateY(-4px);border-color:' + RO + ';box-shadow:0 20px 40px -20px rgba(227,20,28,.55)}' +
    '.fg-pc .f{position:relative;aspect-ratio:1;overflow:hidden;background:#0f0f11}.fg-pc img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s cubic-bezier(.2,.8,.2,1)}.fg-pc:hover img{transform:scale(1.06)}' +
    '.fg-pc .tg{position:absolute;left:8px;top:8px;display:inline-flex;align-items:center;gap:5px;padding:5px 8px;background:' + RO + ';color:#fff;font:800 9.5px/1 ' + TF + ';font-style:italic;letter-spacing:.08em;text-transform:uppercase}.fg-pc .tg .fg-ll{width:8px;height:10px}' +
    '.fg-pc .nm{margin:12px 4px 8px;font:900 15px/1.15 ' + TF + ';font-style:italic;text-transform:uppercase}.fg-pc .ft{display:flex;align-items:center;justify-content:space-between;margin:0 4px}.fg-pc .pr{font:700 16px/1 ' + BF + '}' +
    '.fg-pc .cp{display:flex;align-items:center;justify-content:center;margin:12px 0 0;min-height:42px;background:' + RO + ';color:#fff;font:900 12.5px/1 ' + TF + ';font-style:italic;letter-spacing:.08em;text-transform:uppercase;transition:background .25s}.fg-pc:hover .cp{background:#fff;color:' + NE + '}' +
    '.fg-pc .go{display:flex;width:30px;height:30px;align-items:center;justify-content:center;background:' + BL + ';color:' + NE + '}.fg-pc .go svg{width:15px;height:15px}'
  );

  // Humo blanco y rojo, como en sus banners
  function humo(cv, cant) {
    if (!cv || reduce) return;
    var cx = cv.getContext('2d'), W, H, dpr = Math.min(2, devicePixelRatio || 1), Ps = [], vis = true;
    var med = function () { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    med(); addEventListener('resize', med);
    var nueva = function (i) { var rojo = i % 3 === 0; return { x: Math.random() * W, y: Math.random() * H, r: 70 + Math.random() * 120, vx: (Math.random() - .5) * .35, vy: -.15 - Math.random() * .3, o: Math.random() * 6.28, c: rojo ? '227,20,28' : '255,255,255', a: rojo ? .16 : .07 }; };
    for (var i = 0; i < (cant || 14); i++) Ps.push(nueva(i));
    var ch = []; for (var j = 0; j < 30; j++) ch.push({ x: Math.random(), y: Math.random(), v: .2 + Math.random() * .6, r: .6 + Math.random() * 1.6, o: Math.random() * 6.28 });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }).observe(cv);
    (function loop(t) {
      requestAnimationFrame(loop); if (!vis) return;
      cx.clearRect(0, 0, W, H); cx.globalCompositeOperation = 'lighter';
      Ps.forEach(function (p) {
        p.x += p.vx + Math.sin(t / 2400 + p.o) * .25; p.y += p.vy;
        if (p.y < -p.r) { p.y = H + p.r; p.x = Math.random() * W; } if (p.x < -p.r) p.x = W + p.r; if (p.x > W + p.r) p.x = -p.r;
        var g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, 'rgba(' + p.c + ',' + p.a + ')'); g.addColorStop(1, 'rgba(' + p.c + ',0)');
        cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
      });
      ch.forEach(function (c) {
        c.y -= c.v / H * 1.4; if (c.y < -.02) { c.y = 1.02; c.x = Math.random(); }
        var x = c.x * W + Math.sin(t / 700 + c.o) * 6, y = c.y * H, al = .5 + .5 * Math.sin(t / 180 + c.o * 3);
        cx.fillStyle = 'rgba(255,' + (90 + (c.o * 20 | 0)) + ',60,' + (al * .8) + ')'; cx.beginPath(); cx.arc(x, y, c.r, 0, 6.283); cx.fill();
      });
      cx.globalCompositeOperation = 'source-over';
    })(0);
  }

  // Foto y precio leídos de la ficha
  var fichas = {};
  var unProducto = function (ruta) {
    if (!fichas[ruta]) fichas[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var d = new DOMParser().parseFromString(t, 'text/html'), og = ($('meta[property="og:image"]', d) || {}).content || '', pr = $('[data-store^="product-price"] .js-price-display, #single-product .js-price-display, .js-price-display', d);
      return { foto: og.replace(/^http:/, 'https:').replace(/-640-0\./, '-1024-1024.'), precio: pr ? pr.textContent.trim().replace(/,00$/, '') : '' };
    }).catch(function () { return null; });
    return fichas[ruta];
  };

  // Visor de historias destacadas
  function historia(n) {
    var H = Q.historias, k = n, t0, raf, d = document.createElement('div'); d.className = 'fg fg-st';
    css('fg-st-css', '.fg-st{position:fixed;inset:0;z-index:100000;background:#000;display:flex;align-items:center;justify-content:center;animation:fgSt .3s ease}@keyframes fgSt{from{opacity:0;transform:scale(.96)}}' +
      '.fg-st .bx{position:relative;width:min(100vw,460px);height:min(100svh,820px);background:#000;overflow:hidden}.fg-st .bx>video,.fg-st .bx>img{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover}' +
      '.fg-st .pg{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:4px;z-index:3}.fg-st .pg i{flex:1;height:3px;background:rgba(255,255,255,.3);overflow:hidden}.fg-st .pg i b{display:block;height:100%;width:0;background:#fff}' +
      '.fg-st .hd{position:absolute;left:12px;right:12px;top:22px;display:flex;align-items:center;gap:10px;z-index:3;font:700 13px/1 ' + BF + ';color:#fff}.fg-st .hd .av{display:flex;width:34px;height:34px;border-radius:50%;background:#000;border:2px solid ' + RO + ';align-items:center;justify-content:center}.fg-st .hd .av .fg-ll{width:13px;height:16px;color:' + RO + '}' +
      '.fg-st .x{margin-left:auto;background:none;border:0;color:#fff;font:400 30px/1 ' + BF + ';cursor:pointer}' +
      '.fg-st .tx{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:80px 20px 28px;background:linear-gradient(transparent,rgba(0,0,0,.9))}.fg-st .tx h3{font-size:34px!important;line-height:1!important}.fg-st .tx p{margin:10px 0 16px;font:400 15px/1.5 ' + BF + ';color:#e4e4e8;white-space:pre-line}' +
      '.fg-st .tx.ce{top:0;display:flex;flex-direction:column;justify-content:center;background:radial-gradient(90% 60% at 50% 40%,#2a0507,#000 75%)}.fg-st .nv{position:absolute;top:0;bottom:0;width:35%;z-index:1;background:none;border:0}.fg-st .nv.a{left:0}.fg-st .nv.b{right:0}');
    var pinta = function () {
      var x = H[k]; cancelAnimationFrame(raf);
      d.innerHTML = '<div class="bx">' + (x.video ? '<video src="' + M(x.video) + '" autoplay muted playsinline></video>' : '') + '<canvas class="fg-hu" style="position:absolute;inset:0;width:100%;height:100%"></canvas>' +
        '<div class="pg">' + H.map(function (_, i) { return '<i><b style="width:' + (i < k ? 100 : 0) + '%"></b></i>'; }).join('') + '</div>' +
        '<div class="hd"><span class="av">' + LLAMA + '</span>fugoblanco_ · ' + esc(x.titulo) + '<button class="x" aria-label="Cerrar">×</button></div>' +
        '<button class="nv a" aria-label="Anterior"></button><button class="nv b" aria-label="Siguiente"></button>' +
        '<div class="tx' + (x.video ? '' : ' ce') + '"><h3>' + esc(x.titulo) + '</h3><p>' + esc(x.texto) + '</p>' + (x.boton ? '<a class="fg-bt fg-b1" href="' + esc(x.url) + '"' + (/^http/.test(x.url) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(x.boton) + ' ' + IC.fl + '</a>' : '') + '</div></div>';
      humo($('.fg-hu', d), 8);
      $('.x', d).onclick = cerrar; $('.nv.a', d).onclick = function () { if (k > 0) { k--; pinta(); } }; $('.nv.b', d).onclick = sig;
      var dur = (x.video ? 9000 : 6500), bar = $$('.pg b', d)[k]; t0 = performance.now();
      (function av(t) { var q = Math.min(1, (t - t0) / dur); bar.style.width = (q * 100) + '%'; if (q >= 1) return sig(); raf = requestAnimationFrame(av); })(t0);
    };
    var sig = function () { if (k < H.length - 1) { k++; pinta(); } else cerrar(); };
    var cerrar = function () { cancelAnimationFrame(raf); d.remove(); document.documentElement.style.overflow = ''; };
    document.body.appendChild(d); document.documentElement.style.overflow = 'hidden'; pinta();
  }

  // Humo que sigue al dedo o al mouse
  function estela() {
    if (reduce || $('.fg-es')) return;
    var cv = document.createElement('canvas'); cv.className = 'fg-es'; cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9990';
    document.body.appendChild(cv);
    var cx = cv.getContext('2d'), W, H, dpr = Math.min(2, devicePixelRatio || 1), Ps = [], vivo = false;
    var med = function () { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }; med(); addEventListener('resize', med);
    var suma = function (x, y) { for (var i = 0; i < 2; i++) Ps.push({ x: x + (Math.random() - .5) * 10, y: y + (Math.random() - .5) * 10, r: 10 + Math.random() * 14, vx: (Math.random() - .5) * .6, vy: -.4 - Math.random() * .6, v: 1, c: Math.random() < .35 ? '227,20,28' : '255,255,255' }); if (Ps.length > 90) Ps.splice(0, Ps.length - 90); if (!vivo) { vivo = true; requestAnimationFrame(loop); } };
    addEventListener('pointermove', function (e) { suma(e.clientX, e.clientY); }, { passive: true });
    addEventListener('touchmove', function (e) { var t = e.touches[0]; if (t) suma(t.clientX, t.clientY); }, { passive: true });
    function loop() {
      cx.clearRect(0, 0, W, H);
      Ps.forEach(function (p) { p.x += p.vx; p.y += p.vy; p.r += .6; p.v -= .018; });
      Ps = Ps.filter(function (p) { return p.v > 0; });
      Ps.forEach(function (p) { var g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r); g.addColorStop(0, 'rgba(' + p.c + ',' + (p.v * .16) + ')'); g.addColorStop(1, 'rgba(' + p.c + ',0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill(); });
      if (Ps.length) requestAnimationFrame(loop); else { vivo = false; cx.clearRect(0, 0, W, H); }
    }
  }

  /* ================= INICIO ================= */
  function inicio() {
    var cont = $('.js-home-sections-container'); if (!cont || $('.fg-home')) return;
    cont.style.display = 'none';
    var h = '';
    // Portada: el video de la zapatilla FUGO + humo
    h += '<section class="fg-he"><video src="' + M('portada.mp4') + '" poster="' + M('portada.jpg') + '" muted loop playsinline autoplay preload="auto"></video><canvas class="fg-hu"></canvas><div class="vel"></div>' +
      '<div class="tx"><div class="fg-eb" style="color:#fff">' + LLAMA + '<span>Indumentaria propia · Crespo, Entre Ríos</span></div>' +
      '<h1><span class="fg-cr">Fugo</span><span>Blanco</span></h1><p>Una marca de indumentaria urbana. Diseñamos prendas y calzado para quienes buscan destacar con su estilo.</p>' +
      '<div class="bts"><a class="fg-bt fg-b1" href="/productos/">Ver la colección ' + IC.fl + '</a><a class="fg-bt fg-b2" href="' + esc(Q.zapa.url) + '">Zapatillas FUGO</a></div></div></section>';
    // Historias destacadas (como en su Instagram)
    h += '<section class="fg-hi"><div class="hd">' + LLAMA + '<span>Historias destacadas</span><small>Tocá para ver</small></div><div class="rw">' + Q.historias.map(function (x, i) {
      return '<button class="it" data-h="' + i + '"><span class="ar"><span class="cv">' + (x.foto ? '<img src="' + M(x.foto) + '" alt="">' : LLAMA) + '</span></span><b>' + esc(x.titulo) + '</b></button>';
    }).join('') + '</div></section>';
    // Palabras de su marca
    var pl = ['Diseño propio', 'Primera edición', '100% algodón', 'Envíos a toda la Argentina', 'Identidad de marca'].map(function (t) { return '<span>' + esc(t) + '</span>' + LLAMA; }).join('');
    h += '<div class="fg-pa"><div class="tr">' + pl + pl + pl + '</div></div>';
    // Primera edición: IGNITION y STATUE con sus fotos de campaña
    h += '<section class="fg-s fg-pe"><canvas class="fg-hu"></canvas><div class="fg-in">' + ETQ('Remeras FUGO · Primera edición') + '<h2 class="fg-rv">Dos diseños.<br><em>Un solo fuego.</em></h2>' +
      '<p class="ld fg-rv">Los primeros diseños de remeras FUGO. 100% algodón, corte regular y la identidad original de la marca.</p><div class="ls">' +
      Q.remeras.map(function (r, i) {
        return '<a class="it fg-rv" data-p="' + esc(r.url) + '" href="' + esc(r.url) + '" style="transition-delay:' + (i * 120) + 'ms"><div class="f">' + r.fotos.map(function (f, k) { return '<img class="' + (k ? '' : 'on') + '" src="' + M(f) + '" alt="Remera ' + esc(r.nombre) + '" loading="lazy">'; }).join('') +
          '<span class="n">0' + (i + 1) + '</span></div><div class="bx"><div><small>Remera</small><h3>' + esc(r.nombre) + '</h3><p>' + esc(r.linea) + '</p></div><div class="pf"><b class="pr">&nbsp;</b><span class="ver">Ver remera ' + IC.fl + '</span></div></div></a>';
      }).join('') + '</div></div></section>';
    // Zapatillas OREO
    h += '<section class="fg-s n2 fg-za"><div class="fg-in"><div class="f fg-rv" data-p="' + esc(Q.zapa.url) + '"><span class="luz"></span><div class="im"></div></div><div class="t">' + ETQ('Zapatillas FUGO') + '<h2 class="fg-rv">No es una<br><em>zapatilla más</em></h2>' +
      '<p class="ld fg-rv">Las FugoBlanco OREO llevan un patrón de fuego en los laterales y el sello FugoBlanco.</p><ul class="fg-rv">' +
      ['Tela gamuzada premium', 'Suela de caucho, goma y plástico', 'Talles del 35 al 45'].map(function (x) { return '<li>' + LLAMA + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<div class="pz fg-rv"><b class="pr">&nbsp;</b><a class="fg-bt fg-b1" href="' + esc(Q.zapa.url) + '">Comprar ' + IC.fl + '</a></div></div></div></section>';
    // Toda la colección
    h += '<div class="fg-hz"><canvas class="fg-hu"></canvas></div>';
    h += '<section class="fg-s fg-co"><div class="fg-gt" aria-hidden="true"><div class="tr">FUGO BLANCO · FUGO BLANCO · FUGO BLANCO · </div><div class="tr r">INDUMENTARIA PROPIA · INDUMENTARIA PROPIA · </div></div><div class="fg-in"><div class="hd">' + ETQ('La colección') + '<a class="fg-ln" href="/productos/">Ver todo ' + IC.fl + '</a></div><h2 class="fg-rv">Original <em>de FUGO</em></h2>' +
      '<div class="fg-ct fg-rv">' + Q.categorias.map(function (c) { return '<a href="' + esc(c[1]) + '">' + esc(c[0]) + '</a>'; }).join('') + '</div><div class="fg-g"></div></div></section>';
    // Reels de su Instagram
    var RL = [['llegaron', 'Llegaron bastantes'], ['remeras', 'La mejor calidad al mejor precio'], ['unboxing', 'Unboxing'], ['baggy', 'Pantalones baggy']];
    h += '<section class="fg-s n2 fg-rl"><div class="fg-in">' + ETQ('@fugoblanco_') + '<h2 class="fg-rv">Así se vive <em>en FUGO</em></h2><p class="ld fg-rv">Lo nuevo que entra al local, contado en sus videos.</p><div class="rw">' +
      RL.map(function (r, i) { return '<a class="v fg-rv" style="transition-delay:' + (i * 90) + 'ms" href="' + esc(Q.instagram) + '" target="_blank" rel="noopener"><video src="' + M(r[0] + '.mp4') + '" poster="' + M(r[0] + '.jpg') + '" muted loop playsinline preload="none"></video><span class="c">' + IC.ig + esc(r[1]) + '</span></a>'; }).join('') +
      '</div><a class="fg-bt fg-b2 fg-rv fg-sg" href="' + esc(Q.instagram) + '" target="_blank" rel="noopener">' + IC.ig + ' Seguinos en Instagram</a></div></section>';
    // Tienda física y online (de su banner)
    h += '<section class="fg-s fg-ti"><div class="fg-in"><div class="g">' +
      '<div class="c fg-rv"><video src="' + M('local.mp4') + '" poster="' + M('local.jpg') + '" muted loop playsinline preload="none"></video><div class="tx"><span class="ic">' + IC.lo + '</span><h3>Tienda física</h3><p>Encontrá una amplia variedad de indumentaria para todos los estilos: remeras, bermudas, gorras, calzado, perfumes y más.</p>' +
      '<div class="dt"><span>' + IC.pi + esc(Q.direccion) + '</span><span>' + IC.re2 + 'Lunes a sábado ' + esc(Q.horario) + '</span><small>Domingos o fuera de horario: atendemos con turno previo.</small></div></div></div>' +
      '<div class="c on fg-rv" style="transition-delay:120ms"><div class="tx"><span class="ic">' + LLAMA + '</span><h3>Tienda online</h3><p>Descubrí la ropa original de FUGO, nuestra marca propia.</p>' +
      '<div class="ch">' + [[IC.re, 'Diseños exclusivos'], [IC.al, 'Calidad premium'], [LLAMA, 'Identidad de marca'], [IC.ca, 'Envíos a toda la Argentina']].map(function (b) { return '<span>' + b[0] + b[1] + '</span>'; }).join('') + '</div>' +
      '<a class="fg-bt fg-b1" href="/productos/">Comprar online ' + IC.fl + '</a></div></div></div>' +
      '<div class="mp fg-rv"><iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=' + encodeURIComponent(Q.direccion + ', Crespo, Entre Ríos') + '&output=embed"></iframe><div class="cd"><span class="ic">' + IC.pi + '</span><div><small>El local</small><b>' + esc(Q.direccion) + '</b><span>Crespo, Entre Ríos</span></div><a class="fg-bt fg-b1" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(Q.direccion + ', Crespo, Entre Ríos') + '" target="_blank" rel="noopener">Cómo llegar</a></div></div>' +
      '<div class="wa fg-rv"><div><h3>¿Dudas con tu talle?</h3><p>Escribinos por privado y te ayudamos a elegir.</p></div><a class="fg-bt fg-bw" href="' + wa('Hola FUGO! Tengo una consulta') + '" target="_blank" rel="noopener">' + IC.wa + ' WhatsApp</a></div></div></section>';

    var w = document.createElement('div'); w.className = 'fg fg-home'; w.innerHTML = h;
    cont.parentNode.insertBefore(w, cont);

    css('fg-home-css',
      '.fg-he{position:relative;height:calc(100svh - 150px);min-height:560px;max-height:900px;overflow:hidden;background:#000}' +
      '.fg video{max-width:none!important}.fg-he video{position:absolute;inset:0;width:100%!important;height:100%!important;object-fit:cover;opacity:.75}.fg-hu{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none}' +
      '.fg-he .vel{position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(0,0,0,.2) 0%,rgba(0,0,0,0) 35%,rgba(10,10,11,.94) 88%)}' +
      '.fg-he .tx{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:0 20px 42px;max-width:1180px;margin:0 auto}' +
      '.fg-he .fg-eb{background:rgba(0,0,0,.55);padding:8px 11px;border-left:3px solid ' + RO + ';animation:fgIn 1s both}' +
      '.fg-he h1{margin:14px 0 12px;font-size:clamp(58px,18.5vw,150px)!important;line-height:.84!important;padding-right:.08em}.fg-he h1 span{display:block;animation:fgIn 1.1s cubic-bezier(.2,.8,.2,1) both}.fg-he h1 span+span{animation-delay:.15s;color:' + RO + ';-webkit-text-stroke:0}' +
      '.fg-he p{margin:0 0 24px;max-width:430px;font:400 15.5px/1.55 ' + BF + ';color:#d8d8dd;animation:fgIn 1.1s .3s both}.fg-he .bts{display:flex;gap:10px;flex-wrap:wrap;animation:fgIn 1.1s .45s both}.fg-he .bts a{flex:1;min-width:150px;max-width:240px}' +
      '@keyframes fgIn{from{opacity:0;transform:translateY(24px)}}' +
      '.fg-pa{background:' + BL + ';color:' + NE + ';overflow:hidden;white-space:nowrap;padding:16px 0;transform:rotate(-1.5deg) scale(1.03);margin:6px 0 0;position:relative;z-index:4}' +
      '.fg-pa .tr{display:inline-flex;align-items:center;gap:22px;animation:fgMq 36s linear infinite}.fg-pa span{font:900 22px/1 ' + TF + ';font-style:italic;text-transform:uppercase}.fg-pa .fg-ll{width:15px;height:19px;color:' + RO + '}' +
      '.fg-pe{overflow:hidden;background:radial-gradient(120% 70% at 50% 0%,#1b0507 0%,' + NE + ' 60%)}.fg-pe .fg-in{z-index:2}' +
      '.fg-pe .ls{display:grid;gap:20px}@media(min-width:900px){.fg-pe .ls{grid-template-columns:1fr 1fr;gap:26px}}' +
      '.fg-pe .it{display:block;color:' + BL + '!important;background:' + N2 + ';border:1px solid rgba(255,255,255,.08);transition:border-color .35s,transform .35s}.fg-pe .it:hover{border-color:' + RO + ';transform:translateY(-4px)}' +
      '.fg-pe .f{position:relative;aspect-ratio:4/5;overflow:hidden;background:#000}.fg-pe .f img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.06);transition:opacity 1.2s,transform 6s linear}.fg-pe .f img.on{opacity:1;transform:scale(1)}' +
      '.fg-pe .n{position:absolute;right:14px;top:8px;font:900 64px/1 ' + TF + ';font-style:italic;color:transparent;-webkit-text-stroke:1.5px rgba(255,255,255,.75)}' +
      '.fg-pe .bx{padding:18px 18px 20px}.fg-pe small{display:block;font:700 11px/1 ' + BF + ';letter-spacing:.26em;text-transform:uppercase;color:#ff4a50}.fg-pe h3{margin:6px 0 8px;font-size:40px!important;line-height:1!important}' +
      '.fg-pe p{margin:0 0 16px;font:400 14.5px/1.55 ' + BF + ';color:#c9c9cf}.fg-pe .pf{display:flex;align-items:center;justify-content:space-between;padding-top:14px;border-top:1px solid rgba(255,255,255,.1)}.fg-pe .pr{font:700 20px/1 ' + BF + '}' +
      '.fg-pe .ver,.fg-ln{display:inline-flex;align-items:center;gap:8px;font:800 12px/1 ' + TF + ';font-style:italic;letter-spacing:.08em;text-transform:uppercase;color:' + BL + '!important}.fg-pe .ver svg,.fg-ln svg{width:16px;height:16px;color:' + RO + '}.fg-ln{border-bottom:2px solid ' + RO + ';padding-bottom:5px}' +
      '.fg-za .fg-in{display:grid;gap:26px;align-items:center}@media(min-width:900px){.fg-za .fg-in{grid-template-columns:1fr 1fr;gap:60px}}' +
      '.fg-za .f{position:relative;aspect-ratio:1;overflow:hidden;background:radial-gradient(60% 55% at 50% 45%,#2a2a2e 0%,#0c0c0d 75%);border:1px solid rgba(255,255,255,.08)}.fg-za .luz{position:absolute;left:50%;top:-30%;width:70%;height:120%;margin-left:-35%;background:radial-gradient(50% 50% at 50% 50%,rgba(255,255,255,.14),transparent 70%);z-index:1;pointer-events:none}' +
      '.fg-za .im{position:absolute;inset:0}.fg-za .im img{width:100%;height:100%;object-fit:cover;animation:fgFl 6s ease-in-out infinite}@keyframes fgFl{50%{transform:translateY(-8px) rotate(-1deg)}}' +
      '.fg-za ul{list-style:none;margin:0 0 24px;padding:0;display:grid;gap:10px}.fg-za li{display:flex;align-items:center;gap:12px;font:600 15px/1.3 ' + BF + ';color:' + BL + ';padding:12px 14px;background:' + N3 + ';border-left:3px solid ' + RO + '}.fg-za li .fg-ll{width:13px;height:16px;color:' + RO + ';flex:none}' +
      '.fg-za .pz{display:flex;align-items:center;gap:18px;flex-wrap:wrap}.fg-za .pr{font:900 34px/1 ' + TF + ';font-style:italic}' +
      '.fg-co .hd{display:flex;align-items:center;justify-content:space-between;gap:12px}' +
      '.fg-rl .rw{display:grid;grid-auto-flow:column;grid-auto-columns:62%;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -20px;padding:0 20px}.fg-rl .rw::-webkit-scrollbar{display:none}@media(min-width:900px){.fg-rl .rw{grid-auto-columns:1fr;margin:0;padding:0}}' +
      '.fg-rl .v{position:relative;display:block;aspect-ratio:9/16;overflow:hidden;scroll-snap-align:start;background:#000;border:1px solid rgba(255,255,255,.1)}.fg-rl video{width:100%;height:100%;object-fit:cover;display:block}' +
      '.fg-rl .c{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:8px;padding:30px 12px 12px;background:linear-gradient(transparent,rgba(0,0,0,.85));font:700 12.5px/1.25 ' + BF + ';color:#fff}.fg-rl .c svg{width:16px;height:16px;flex:none}' +
      '.fg-sg{margin-top:22px;width:100%}@media(min-width:900px){.fg-sg{width:auto}}' +
      '.fg-ti .g{display:grid;gap:14px}@media(min-width:900px){.fg-ti .g{grid-template-columns:1fr 1fr}}' +
      '.fg-ti .c{position:relative;overflow:hidden;min-height:420px;display:flex;align-items:flex-end;background:' + N3 + ';border:1px solid rgba(255,255,255,.1);isolation:isolate}.fg-ti .c video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}.fg-ti .c:not(.on):before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(0,0,0,.1) 15%,rgba(10,10,11,.95) 62%)}' +
      '.fg-ti .c.on{background:linear-gradient(150deg,' + RO + ' 0%,' + RO2 + ' 55%,#3b0306 100%);min-height:auto;border-color:transparent}' +
      '.fg-ti .tx{padding:22px 20px}.fg-ti .ic{display:flex;width:46px;height:46px;align-items:center;justify-content:center;background:' + RO + ';color:#fff;margin-bottom:14px}.fg-ti .c.on .ic{background:#fff;color:' + RO + '}.fg-ti .ic svg{width:22px;height:22px}.fg-ti .ic .fg-ll{width:18px;height:22px}' +
      '.fg-ti h3{font-size:34px!important;line-height:1!important}.fg-ti p{margin:10px 0 16px;font:400 15px/1.55 ' + BF + ';color:#e4e4e8}' +
      '.fg-ti .dt{display:grid;gap:9px}.fg-ti .dt span{display:flex;align-items:center;gap:10px;font:600 14px/1.3 ' + BF + '}.fg-ti .dt svg{width:18px;height:18px;color:#ff4a50;flex:none}.fg-ti .dt small{font:400 12.5px/1.4 ' + BF + ';color:' + GR + '}' +
      '.fg-ti .ch{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 20px}.fg-ti .ch span{display:flex;align-items:center;gap:8px;padding:11px 10px;background:rgba(0,0,0,.28);font:700 12.5px/1.25 ' + BF + '}.fg-ti .ch svg{width:17px;height:17px;flex:none}.fg-ti .ch .fg-ll{width:13px;height:16px}' +
      '.fg-ti .c.on .fg-bt{background:#fff;color:' + NE + '!important}' +
      // Historias
      '.fg-hi{background:radial-gradient(90% 80% at 50% 0%,#1d0507,' + NE + ' 70%);padding:26px 16px 40px;position:relative;z-index:3;border-bottom:1px solid rgba(255,255,255,.06)}' +
      '.fg-hi .hd{display:flex;align-items:center;gap:9px;max-width:760px;margin:0 auto 20px;font:900 14px/1 ' + TF + ';font-style:italic;letter-spacing:.06em;text-transform:uppercase;color:#fff}.fg-hi .hd .fg-ll{width:13px;height:16px;color:' + RO + '}.fg-hi .hd small{margin-left:auto;font:600 11px/1 ' + BF + ';font-style:normal;letter-spacing:.14em;color:' + GR + '}' +
      '.fg-hi .rw{display:grid;grid-template-columns:repeat(3,1fr);gap:22px 10px;max-width:760px;margin:0 auto}@media(min-width:900px){.fg-hi .rw{grid-template-columns:repeat(6,1fr)}}' +
      '.fg-hi .it,.fg-hi .it:hover,.fg-hi .it:focus,.fg-hi .it:active{background:none!important;box-shadow:none!important;outline:none!important;border:0!important}.fg-st button,.fg-st button:hover,.fg-st button:focus{background:none!important;box-shadow:none!important;outline:none!important}' +
      '.fg-hi .it{min-width:0;display:flex;flex-direction:column;align-items:center;gap:9px;background:none;border:0;padding:0;cursor:pointer;color:' + BL + '}.fg-hi .ar{display:block;width:84px;height:84px;border-radius:50%;padding:3px;box-shadow:0 10px 26px -10px rgba(227,20,28,.7);transition:transform .3s;background:conic-gradient(from 0deg,' + RO + ',#fff,' + RO2 + ',#fff,' + RO + ');animation:fgAr 4s linear infinite}@keyframes fgAr{to{filter:hue-rotate(0deg)}}' +
      '.fg-hi .cv{display:flex;width:100%;height:100%;border-radius:50%;overflow:hidden;align-items:center;justify-content:center;background:#000;border:3px solid ' + NE + '}.fg-hi .cv img{width:100%;height:100%;object-fit:cover}.fg-hi .cv .fg-ll{width:24px;height:30px;color:' + RO + '}' +
      '.fg-hi b,.fg-hi .it:hover b,.fg-hi .it:focus b{font:700 12.5px/1.15 ' + BF + '!important;text-align:center;white-space:nowrap;color:#fff!important;opacity:1!important;visibility:visible!important}.fg-hi .it:hover .ar{transform:translateY(-3px)}.fg-hi .it:active .ar{transform:scale(.94)}' +
      // Franja de humo
      '.fg-hz{position:relative;height:110px;margin:-55px 0;z-index:4;pointer-events:none}.fg-hz .fg-hu{position:absolute;inset:0}' +
      // Texto gigante de fondo
      '.fg-co{overflow:hidden}.fg-gt{position:absolute;inset:40px 0 auto;pointer-events:none;opacity:.06;white-space:nowrap;font:900 150px/1 ' + TF + ';font-style:italic;color:#fff}.fg-gt .tr{display:inline-block;animation:fgMq 40s linear infinite}.fg-gt .tr.r{display:block;animation-direction:reverse;color:' + RO + ';opacity:.9;margin-top:520px}' +
      '.fg-ct{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 0 20px}.fg-ct::-webkit-scrollbar{display:none}.fg-ct a{flex:none;padding:11px 16px;border:1px solid rgba(255,255,255,.3);color:#fff!important;font:900 12px/1 ' + TF + ';font-style:italic;letter-spacing:.08em;text-transform:uppercase;transition:background .25s,border-color .25s}.fg-ct a:first-child{background:' + RO + ';border-color:' + RO + '}.fg-ct a:hover{background:#fff;color:' + NE + '!important}' +
      // Mapa con tarjeta
      '.fg-ti .mp{position:relative;margin-top:14px;height:340px;border:1px solid rgba(255,255,255,.1);overflow:hidden}.fg-ti .mp iframe{width:100%;height:100%;border:0;filter:grayscale(1) invert(.92) contrast(.9)}' +
      '.fg-ti .mp .cd{position:absolute;left:12px;right:12px;bottom:12px;display:flex;flex-wrap:wrap;align-items:center;gap:12px;background:rgba(10,10,11,.94);border-left:3px solid ' + RO + ';padding:14px}.fg-ti .mp .cd>div{flex:1;min-width:160px}.fg-ti .mp .ic{margin:0;width:40px;height:40px}' +
      '.fg-ti .mp small{display:block;font:700 10px/1 ' + BF + ';letter-spacing:.24em;text-transform:uppercase;color:#ff4a50}.fg-ti .mp b{display:block;margin:5px 0 2px;font:900 18px/1.1 ' + TF + ';font-style:italic;text-transform:uppercase}.fg-ti .mp .cd span{font:400 13px/1.3 ' + BF + ';color:' + GR + '}.fg-ti .mp .fg-bt{min-height:44px}' +
      '.fg-ti .wa{margin-top:14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;background:' + N2 + ';border:1px solid rgba(255,255,255,.1);padding:22px 20px}.fg-ti .wa h3{font-size:24px!important}.fg-ti .wa p{margin:6px 0 0;font:400 14.5px/1.5 ' + BF + ';color:' + GR + '}'
    );

    $$('.fg-hu', w).forEach(function (c, i) { humo(c, c.parentNode.classList.contains('fg-hz') ? 8 : (i ? 10 : 14)); });
    $$('.fg-hi .it', w).forEach(function (b) { b.addEventListener('click', function () { historia(+b.getAttribute('data-h')); }); });
    // Fotos de campaña que van cambiando
    $$('.fg-pe .f', w).forEach(function (f, i) { var im = $$('img', f), k = 0; if (im.length > 1) setTimeout(function () { setInterval(function () { im[k].classList.remove('on'); k = (k + 1) % im.length; im[k].classList.add('on'); }, 3600); }, i * 1800); });
    // Precios y foto reales
    $$('[data-p]', w).forEach(function (el) {
      unProducto(el.getAttribute('data-p')).then(function (p) {
        if (!p) return;
        var im = $('.im', el); if (im && p.foto) im.innerHTML = '<img src="' + esc(p.foto) + '" alt="Zapatillas FugoBlanco OREO">';
        var pr = $('.pr', el) || $('.fg-za .pr', w); if (pr && p.precio) pr.textContent = p.precio;
      });
    });
    leer().then(function (ps) { var g = $('.fg-co .fg-g', w); g.innerHTML = ps.filter(function (p) { return p.foto; }).slice(0, 9).map(tarjeta).join(''); revelar(g); });
    // Los videos arrancan cuando se ven
    if ('IntersectionObserver' in window) { var vo = new IntersectionObserver(function (es) { es.forEach(function (x) { var v = x.target; if (x.isIntersecting) { v.preload = 'auto'; var pp = v.play(); pp && pp.catch(function () {}); } else v.pause(); }); }, { threshold: .25 }); $$('.fg-rl video, .fg-ti video', w).forEach(function (v) { vo.observe(v); }); }
    revelar(w);
  }

  /* ================= FICHA DE PRODUCTO ================= */
  function ficha() {
    var info = $('[data-store^="product-info"]'); if (!info || $('.fg-fi')) return;
    var nombre = (($('h1', info) || {}).textContent || '').trim();
    var desc = ($('[data-store^="product-description"]') || {}).innerText || '';
    var esRemera = /remera/i.test(nombre), esZapa = /zapatilla/i.test(nombre);
    var algodon = /100% algod[oó]n/i.test(desc), regular = /corte regular/i.test(desc), mide = (desc.match(/El modelo de las im[aá]genes mide[^.\n]*\./i) || [])[0];
    var rem = Q.remeras.filter(function (r) { return new RegExp(r.nombre, 'i').test(nombre); })[0];
    var h = '<div class="fg-fs fg-rv">' + LLAMA + '<span>' + (esRemera ? 'Primera edición · Original de la marca' : esZapa ? 'Diseño propio FugoBlanco' : 'Original FUGO') + '</span></div>';
    var ch = [];
    if (algodon) ch.push([IC.al, '100% algodón', 'Suave al tacto, cómoda todo el día']);
    if (regular) ch.push([IC.re, 'Corte regular', mide || 'Calce cómodo y versátil']);
    if (esZapa) { ch.push([LLAMA, 'Tela gamuzada premium', 'Con patrón de fuego en los laterales']); ch.push([IC.re2, 'Suela resistente', 'Caucho, goma y plástico']); }
    ch.push([IC.ca, 'Envíos a toda la Argentina', 'Calculá el costo con tu código postal']);
    ch.push([IC.lo, 'Local en Crespo, Entre Ríos', esc(Q.direccion) + ' · Lunes a sábado ' + esc(Q.horario)]);
    h += '<div class="fg-fb fg-rv">' + ch.map(function (b) { return '<div class="r"><span class="ic">' + b[0] + '</span><div><b>' + b[1] + '</b><small>' + b[2] + '</small></div></div>'; }).join('') + '</div>';
    if (rem) h += '<div class="fg-fc fg-rv"><div class="tt"><small>La campaña</small><h3>' + esc(rem.nombre) + '</h3></div><div class="rw">' + rem.fotos.map(function (f) { return '<img src="' + M(f) + '" alt="Remera ' + esc(rem.nombre) + '" loading="lazy">'; }).join('') + '</div><p>' + esc(rem.linea) + '</p></div>';
    else if (esZapa) h += '<div class="fg-fv fg-rv"><video src="' + M('portada.mp4') + '" muted loop playsinline autoplay preload="metadata"></video><div><small>Zapatillas FUGO</small><h3>No es una zapatilla más</h3></div></div>';
    var FAQ = [
      ['¿Qué talle elijo?', esZapa ? 'Hay talles del 35 al 45. Si dudás, escribinos por privado y te ayudamos.' : (mide ? mide + ' Si dudás, escribinos y te ayudamos.' : 'Mirá la guía de talles o escribinos y te ayudamos.')],
      ['¿Hacen envíos?', 'Sí, a toda la Argentina. Ingresá tu código postal más arriba y ves el costo.'],
      ['¿Puedo verla en el local?', 'Sí. Estamos en ' + Q.direccion + ', Crespo. Lunes a sábado ' + Q.horario + '. Domingos o fuera de horario, con turno previo.']
    ];
    h += '<div class="fg-fq fg-rv"><div class="fg-eb">' + LLAMA + '<span>Preguntas</span></div>' + FAQ.map(function (f, i) { return '<details' + (i ? '' : ' open') + '><summary>' + esc(f[0]) + '<i></i></summary><p>' + esc(f[1]) + '</p></details>'; }).join('') + '</div>';
    h += '<div class="fg-fw fg-rv"><a class="fg-bt fg-bw" href="' + wa('Hola FUGO! Tengo una consulta sobre ' + nombre) + '" target="_blank" rel="noopener">' + IC.wa + ' Consultar por WhatsApp</a><a class="fg-bt fg-b2" href="/guia-de-talles/">Guía de talles</a></div>';
    var w = document.createElement('div'); w.className = 'fg fg-fi'; w.innerHTML = h;
    var pre = (($('[data-store^="product-price"] .js-price-display, .js-price-display', info) || {}).textContent || '').trim().replace(/,00$/, ''), fot = ($('meta[property="og:image"]') || {}).content || '';
    var bar = document.createElement('div'); bar.className = 'fg fg-bf'; bar.innerHTML = (fot ? '<img src="' + esc(fot.replace(/^http:/, 'https:')) + '" alt="">' : '') + '<div><b>' + esc(nombre) + '</b><span>' + esc(pre) + '</span></div><button class="fg-bt fg-b1">Comprar</button>';
    document.body.appendChild(bar);
    $('button', bar).onclick = function () { var b = $('.js-addtocart', info); if (b) { b.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(function () { b.classList.add('fg-pul'); setTimeout(function () { b.classList.remove('fg-pul'); }, 1600); }, 600); } };
    var bt = $('.js-addtocart', info); if (bt && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { bar.classList.toggle('on', !es[0].isIntersecting && es[0].boundingClientRect.top < 0); }).observe(bt);
    var form = $('form[data-store^="product-form"], .js-product-form', info);
    if (form && form.parentNode) form.parentNode.insertBefore(w, form.nextSibling); else info.appendChild(w);

    css('fg-fi-css',
      '.template-product,.template-product #single-product,.template-product .section-single-product{background:' + NE + '!important;color:' + BL + '}' +
      '.template-product [data-store^="product-info"] h1{font-family:' + TF + '!important;font-style:italic!important;font-weight:900!important;font-size:clamp(26px,7.6vw,40px)!important;line-height:1.02!important;text-transform:uppercase!important;color:' + BL + '!important;padding-right:.12em;overflow-wrap:anywhere}' +
      '.template-product [data-store^="product-info"] .js-price-display{font-family:' + TF + '!important;font-style:italic;font-weight:900!important;color:' + BL + '!important;font-size:30px!important}' +
      '.template-product [data-store^="product-info"] *{border-color:rgba(255,255,255,.14)}.template-product [data-store^="product-info"] label,.template-product .form-label,.template-product [data-store^="product-info"] .font-small,.template-product [data-store^="product-info"] a{color:#d6d6db!important}' +
      '.template-product .js-addtocart{background:' + RO + '!important;border-color:' + RO + '!important;color:#fff!important;font:900 15px/1 ' + TF + '!important;font-style:italic!important;letter-spacing:.06em!important;text-transform:uppercase!important;min-height:56px!important;border-radius:0!important}.template-product .js-addtocart:hover{background:' + RO2 + '!important}' +
      '.template-product .btn-variant{background:' + N3 + '!important;color:' + BL + '!important;border-radius:0!important;border:1px solid rgba(255,255,255,.18)!important}.template-product .btn-variant *{color:' + BL + '!important}.template-product .btn-variant.selected{background:#fff!important;border-color:#fff!important}.template-product .btn-variant.selected *{color:' + NE + '!important}' +
      '.template-product .form-quantity,.template-product .form-quantity input{background:' + N3 + '!important;color:' + BL + '!important}.template-product .form-quantity svg{fill:' + BL + '!important}' +
      '.template-product [data-store^="product-description"],.template-product [data-store^="product-description"] *{color:#cfcfd4!important;font-family:' + BF + '!important}' +
      '.template-product .breadcrumbs,.template-product .breadcrumbs *{color:' + GR + '!important}.template-product svg.icon-inline,.template-product .js-accordion-toggle svg{fill:' + BL + '!important}.template-product .js-accordion-toggle,.template-product .js-accordion-toggle *{color:' + BL + '!important}' +
      '.template-product .js-product-slide img,.template-product .js-swiper-product img{background:#111}' +
      '.fg-bf{position:fixed;left:0;right:0;bottom:0;z-index:9000;display:flex;align-items:center;gap:12px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(10,10,11,.96);border-top:2px solid ' + RO + ';transform:translateY(110%);transition:transform .4s cubic-bezier(.2,.8,.2,1)}.fg-bf.on{transform:none}@media(min-width:900px){.fg-bf{display:none}}' +
      '.fg-bf img{width:46px;height:46px;object-fit:cover;flex:none}.fg-bf div{flex:1;min-width:0}.fg-bf b{display:block;font:900 13px/1.1 ' + TF + ';font-style:italic;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fg-bf span{font:700 14px/1.4 ' + BF + '}.fg-bf .fg-bt{min-height:46px;padding:0 20px}' +
      '.fg-pul{animation:fgPu .8s ease 2}@keyframes fgPu{50%{box-shadow:0 0 0 10px rgba(227,20,28,.35),0 0 30px rgba(227,20,28,.6)}}' +
      '.template-product .fg-fi .fg-bt.fg-b2{color:#0a0a0b!important}.template-product .fg-fi .fg-bt.fg-bw,.template-product .fg-fi .fg-bt.fg-b1{color:#fff!important}' +
      '.fg-fi{margin:20px 0 6px;display:flex;flex-direction:column;gap:12px}' +
      '.fg-fs{display:flex;align-items:center;gap:10px;padding:12px 14px;background:linear-gradient(90deg,' + RO + ',' + RO2 + ');font:900 13px/1.2 ' + TF + ';font-style:italic;letter-spacing:.04em;text-transform:uppercase;color:#fff}.fg-fs .fg-ll{width:14px;height:18px;color:#fff;flex:none}' +
      '.fg-fb{background:' + N2 + ';border:1px solid rgba(255,255,255,.1);padding:2px 14px}.fg-fb .r{display:flex;gap:13px;align-items:center;padding:13px 0}.fg-fb .r+.r{border-top:1px solid rgba(255,255,255,.08)}' +
      '.fg-fb .ic{flex:none;display:flex;width:38px;height:38px;align-items:center;justify-content:center;background:' + N3 + ';color:#ff4a50;border:1px solid rgba(227,20,28,.45)}.fg-fb .ic svg{width:19px;height:19px}.fg-fb .ic .fg-ll{width:14px;height:18px}' +
      '.fg-fb b{display:block;font:700 14px/1.3 ' + BF + ';color:' + BL + '}.fg-fb small{display:block;margin-top:3px;font:400 12.5px/1.4 ' + BF + ';color:' + GR + '}' +
      '.fg-fc{background:' + N2 + ';border:1px solid rgba(255,255,255,.1);padding:16px}.fg-fc small,.fg-fv small{display:block;font:700 10.5px/1 ' + BF + ';letter-spacing:.26em;text-transform:uppercase;color:#ff4a50}.fg-fc h3,.fg-fv h3{margin:6px 0 12px;font-size:28px!important;line-height:1!important}' +
      '.fg-fc .rw{display:grid;grid-auto-flow:column;grid-auto-columns:70%;gap:8px;overflow-x:auto;scrollbar-width:none}.fg-fc .rw::-webkit-scrollbar{display:none}.fg-fc img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block}.fg-fc p{margin:12px 0 0;font:400 14px/1.55 ' + BF + ';color:#c9c9cf}' +
      '.fg-fv{position:relative;overflow:hidden;min-height:340px;display:flex;align-items:flex-end;padding:18px;isolation:isolate;border:1px solid rgba(255,255,255,.1)}.fg-fv video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}.fg-fv:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(transparent 40%,rgba(0,0,0,.9))}' +
      '.fg-fq{background:' + N2 + ';border:1px solid rgba(255,255,255,.1);padding:16px 16px 4px}.fg-fq details{border-top:1px solid rgba(255,255,255,.08)}.fg-fq details:first-of-type{margin-top:12px}' +
      '.fg-fq summary{list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:15px 0;cursor:pointer;font:800 15px/1.3 ' + TF + ';font-style:italic;text-transform:uppercase;color:' + BL + '}.fg-fq summary::-webkit-details-marker{display:none}' +
      '.fg-fq summary i{flex:none;width:12px;height:12px;position:relative}.fg-fq summary i:before,.fg-fq summary i:after{content:"";position:absolute;left:0;top:5px;width:12px;height:2px;background:' + RO + ';transition:transform .3s}.fg-fq summary i:after{transform:rotate(90deg)}.fg-fq details[open] summary i:after{transform:none}' +
      '.fg-fq p{margin:0 0 15px;font:400 14.5px/1.6 ' + BF + ';color:#c9c9cf}.fg-fw{display:grid;gap:8px}.fg-fw .fg-bt{width:100%}' +
      '#related-products,.template-product .section-products-related{background:' + N2 + '!important}#related-products *,.template-product .section-products-related *{color:' + BL + '}#related-products h2,#related-products h3,.template-product .section-products-related h2{font-family:' + TF + '!important;font-style:italic;font-weight:900!important;text-transform:uppercase}'
    );
    revelar(w);
  }

  /* ================= PIE ================= */
  function pie() {
    var f = $('footer[data-store="footer"]'); if (!f || $('.fg-pie')) return;
    var h = '<div class="fg fg-pie"><canvas class="fg-hu"></canvas><div class="fg-in"><div class="tp"><span class="em">' + LLAMA + '</span><p>Somos FUGO, una marca de indumentaria urbana.<br>Crespo, Entre Ríos · Envíos a toda la Argentina.</p></div>' +
      '<div class="ct"><a href="' + wa('Hola FUGO!') + '" target="_blank" rel="noopener">' + IC.wa + ' ' + esc(Q.telefono) + '</a><a href="mailto:' + esc(Q.email) + '">' + IC.ma + ' ' + esc(Q.email) + '</a><a href="' + esc(Q.instagram) + '" target="_blank" rel="noopener">' + IC.ig + ' @fugoblanco_</a></div>' +
      '</div></div>';
    f.insertAdjacentHTML('afterbegin', h);
    f.insertAdjacentHTML('beforeend', '<div class="fg fg-fin"><canvas class="fg-hu"></canvas><span class="br"></span><div class="in"><div class="ll">' + LLAMA + '</div><div class="wm"><span class="fg-cr">FUGO</span><span class="b">BLANCO</span></div>' +
      '<div class="lm"><i></i><span>Indumentaria propia · Crespo, Entre Ríos</span><i></i></div></div></div>');
    if (!$('script[src*="nevux.ar/firma.js"]')) { window.NEVUX_FIRMA = { texto: 'Creado y desarrollado por', tema: 'oscuro', ref: 'fugoblanco' }; var fs = document.createElement('script'); fs.src = 'https://nevux.ar/firma.js'; fs.defer = true; document.head.appendChild(fs); }
    var wm = $('.fg-fin .wm'), ajustar = function () { if (!wm || !wm.clientWidth) return; $$('span', wm).forEach(function (sp) { sp.style.fontSize = '100px'; sp.style.fontSize = Math.min(220, 90 * wm.clientWidth / sp.scrollWidth) + 'px'; }); };
    ajustar(); addEventListener('resize', ajustar); if (document.fonts) document.fonts.ready.then(ajustar);
    var nA = 0, iA = setInterval(function () { ajustar(); if (++nA > 20) clearInterval(iA); }, 500);
    css('fg-pie-css',
      'footer[data-store="footer"]{background:#050505!important;color:' + BL + '!important;padding-top:0!important}footer[data-store="footer"] *{color:#d6d6db;border-color:rgba(255,255,255,.1)!important}footer[data-store="footer"] h3,footer[data-store="footer"] h4{color:#fff!important;font-family:' + TF + '!important;font-style:italic;text-transform:uppercase}' +
      'footer[data-store="footer"] *:not(img){background-color:transparent!important}footer[data-store="footer"] .footer-legal,footer[data-store="footer"]>div:last-child{background:#050505!important}footer[data-store="footer"] a,footer[data-store="footer"] p,footer[data-store="footer"] span,footer[data-store="footer"] div{color:#d6d6db}' +
      'footer[data-store="footer"] .social-icon-rounded{background:#fff!important}footer[data-store="footer"] .social-icon-rounded svg{fill:#0a0a0b!important;color:#0a0a0b!important}footer[data-store="footer"] .social-icon-rounded:hover{background:#e3141c!important}' +
      'footer[data-store="footer"] .footer-payments-shipping-logos img,footer[data-store="footer"] [class*=payment] img{background:#fff;border-radius:3px}' +
      '.fg-pie{position:relative;overflow:hidden;padding:56px 20px 10px;margin-bottom:30px;border-bottom:1px solid rgba(227,20,28,.4);background:radial-gradient(100% 60% at 50% 100%,#2a0507,#050505 70%)}.fg-pie .fg-in{z-index:2}' +
      '.fg-pie .tp{display:flex;align-items:center;gap:16px}.fg-pie .em{flex:none;display:flex;width:58px;height:58px;align-items:center;justify-content:center;background:' + RO + ';color:#fff}.fg-pie .em .fg-ll{width:24px;height:30px;color:#fff}' +
      '.fg-pie .tp p{margin:0;font:400 14px/1.5 ' + BF + ';color:#d6d6db}.fg-pie .ct{display:flex;flex-direction:column;gap:12px;margin:26px 0}.fg-pie .ct a{display:inline-flex;align-items:center;gap:10px;font:600 14.5px/1 ' + BF + ';color:#fff!important}.fg-pie .ct svg{width:19px;height:19px;color:#ff4a50}' +
      '.fg-fin{position:relative;overflow:hidden;padding:70px 16px 46px;text-align:center;background:radial-gradient(80% 70% at 50% 100%,#3a0609 0%,#120203 45%,#050505 75%);border-top:1px solid rgba(227,20,28,.35)}.fg-fin .fg-hu{position:absolute;inset:0;width:100%;height:100%}.fg-fin .in{position:relative;z-index:2}' +
      '.fg-fin .br{position:absolute;left:50%;bottom:-40%;width:120%;height:90%;margin-left:-60%;background:radial-gradient(50% 50% at 50% 50%,rgba(227,20,28,.45),transparent 70%);filter:blur(20px);animation:fgBr 4s ease-in-out infinite;z-index:1}@keyframes fgBr{50%{opacity:.55;transform:scale(1.08)}}' +
      '.fg-fin .ll{display:flex;justify-content:center;margin-bottom:14px}.fg-fin .ll .fg-ll{width:34px;height:42px;color:#fff;filter:drop-shadow(0 0 14px rgba(227,20,28,.9));animation:fgLl 2.4s ease-in-out infinite}@keyframes fgLl{50%{transform:translateY(-4px) scale(1.06)}}' +
      '.fg-fin .wm{font:900 100px/.86 ' + TF + ';font-style:italic;letter-spacing:-.02em;white-space:nowrap;display:block;width:100%;max-width:1100px;margin:0 auto;text-transform:uppercase}.fg-fin .wm span{display:inline-block;line-height:.9;padding:0 .08em 0 .02em}.fg-fin .wm span+span{display:table;margin:0 auto}.fg-fin .wm .b{color:' + RO + ';text-shadow:0 0 30px rgba(227,20,28,.55)}' +
      '.fg-fin .lm{display:flex;align-items:center;justify-content:center;gap:12px;margin:18px 0 0;font:800 10.5px/1.3 ' + TF + ';font-style:italic;letter-spacing:.3em;text-transform:uppercase;color:#fff}.fg-fin .lm i{flex:1;max-width:60px;height:1px;background:linear-gradient(90deg,transparent,' + RO + ')}.fg-fin .lm i:last-child{transform:scaleX(-1)}'
    );
    humo($('.fg-pie .fg-hu'), 9); humo($('.fg-fin .fg-hu'), 12);
  }

  /* ================= CARRITO ================= */
  function carrito() {
    var m = $('#modal-cart'); if (!m) return;
    css('fg-cart-css',
      '#modal-cart,#modal-cart .modal-content,#modal-cart .modal-body{background:' + NE + '!important;color:' + BL + '!important}#modal-cart .modal-header{background:linear-gradient(90deg,' + RO + ',' + RO2 + ')!important;color:#fff!important;font:900 20px/1 ' + TF + '!important;font-style:italic!important;text-transform:uppercase!important;padding:20px!important;border:0!important}' +
      '#modal-cart .modal-header *{color:#fff!important}#modal-cart .modal-header svg{fill:#fff!important}' +
      '#modal-cart .cart-item{background:' + N2 + ';border:1px solid rgba(255,255,255,.1);padding:12px 8px!important;margin:12px 0 0!important}#modal-cart .cart-item *{color:' + BL + '}#modal-cart .cart-item img{background:#111}' +
      '#modal-cart .js-cart-item>[class*=col]:has(img),#modal-cart .cart-item>[class*=col]:has(img){flex:0 0 78px!important;max-width:78px!important;width:78px!important;padding:0 10px 0 0!important}#modal-cart .js-cart-item img{width:68px!important;height:68px!important;max-width:none!important;object-fit:cover;display:block;border:1px solid rgba(255,255,255,.15)}' +
      '#modal-cart .cart-item-name,#modal-cart .cart-item-name a{font:900 14.5px/1.2 ' + TF + '!important;font-style:italic!important;text-transform:uppercase;color:#fff!important}#modal-cart .cart-item small{color:' + GR + '!important}' +
      '#modal-cart .form-quantity,#modal-cart .form-quantity input{background:' + N3 + '!important;color:#fff!important;border-color:rgba(255,255,255,.18)!important}#modal-cart svg{fill:currentColor}' +
      '#modal-cart .cart-subtotal,#modal-cart .cart-subtotal *,#modal-cart .cart-total,#modal-cart .cart-total *,#modal-cart .js-toggle-shipping,#modal-cart .js-toggle-shipping *,#modal-cart .font-small,#modal-cart .opacity-50,#modal-cart .opacity-40{color:' + BL + '!important;opacity:1!important}' +
      '#modal-cart .cart-total{font-family:' + TF + '!important;font-style:italic;font-weight:900!important;padding-top:12px;border-top:1px dashed rgba(255,255,255,.2)}#modal-cart .js-cart-total{font-size:26px!important}' +
      '#modal-cart .btn-primary,#modal-cart input.btn-primary{background:' + RO + '!important;border-color:' + RO + '!important;color:#fff!important;min-height:56px;border-radius:0!important;font:900 15px/1 ' + TF + '!important;font-style:italic!important;letter-spacing:.06em!important;text-transform:uppercase!important}' +
      '#modal-cart a.btn-link,#modal-cart .js-modal-close.btn-link{color:#fff!important;text-decoration:underline!important}#modal-cart .js-toggle-shipping{background:' + N2 + ';border:1px solid rgba(255,255,255,.1);padding:4px 12px}#modal-cart input.form-control{background:' + N3 + '!important;color:#fff!important}' +
      '.fg-cb{margin:16px 0 8px;display:flex;flex-direction:column;gap:8px}.fg-cb .r{display:flex;gap:12px;align-items:center;background:' + N2 + ';border:1px solid rgba(255,255,255,.1);border-left:3px solid ' + RO + ';padding:11px 12px}' +
      '.fg-cb .ic{flex:none;display:flex;width:32px;height:32px;align-items:center;justify-content:center;color:#ff4a50}.fg-cb .ic svg{width:19px;height:19px}.fg-cb .ic .fg-ll{width:14px;height:18px}' +
      '.fg-cb b{display:block;font:700 13.5px/1.3 ' + BF + ';color:#fff}.fg-cb small{display:block;font:400 12px/1.35 ' + BF + ';color:' + GR + '}' +
      '.fg-cb .wa{display:flex;align-items:center;justify-content:center;gap:10px;min-height:48px;background:#1f9d55;color:#fff!important;font:900 13px/1 ' + TF + ';font-style:italic;letter-spacing:.06em;text-transform:uppercase;text-decoration:none!important}.fg-cb .wa svg{width:18px;height:18px}' +
      '.fg-cb .fr{display:flex;align-items:center;gap:9px;justify-content:center;margin-top:8px;font:900 12px/1 ' + TF + ';font-style:italic;letter-spacing:.2em;text-transform:uppercase;color:#fff}.fg-cb .fr .fg-ll{width:12px;height:15px;color:' + RO + '}' +
      '.notification-cart,.js-alert-added-to-cart{background:' + N2 + '!important;border:1px solid ' + RO + '!important}.notification-cart *,.js-alert-added-to-cart *{color:#fff!important}.notification-cart .btn-primary,.js-alert-added-to-cart .btn-primary{background:' + RO + '!important;border-color:' + RO + '!important}'
    );
    var pon = function () {
      var body = $('.modal-body', m); if (!body || $('.fg-cb', m)) return;
      var d = document.createElement('div'); d.className = 'fg fg-cb js-visible-on-cart-filled';
      d.innerHTML = [[IC.ca, 'Envíos a toda la Argentina', 'Calculá el costo con tu código postal'], [IC.lo, 'Local en Crespo, Entre Ríos', Q.direccion + ' · Lunes a sábado ' + Q.horario], [LLAMA, 'Original de FUGO', 'Diseños propios de la marca']]
        .map(function (b) { return '<div class="r"><span class="ic">' + b[0] + '</span><div><b>' + b[1] + '</b><small>' + esc(b[2]) + '</small></div></div>'; }).join('') +
        '<a class="wa" href="' + wa('Hola FUGO! Tengo una consulta sobre mi compra') + '" target="_blank" rel="noopener">' + IC.wa + ' ¿Dudas? Escribinos</a><div class="fr">' + LLAMA + '<span>FugoBlanco</span>' + LLAMA + '</div>';
      body.appendChild(d);
    };
    pon(); new MutationObserver(function () { if (!$('.fg-cb', m)) pon(); }).observe(m, { childList: true, subtree: true });
  }

  function cinta() {
    var hd = $('header.js-head-main'); if (!hd || $('.fg-ci')) return;
    var it = (Q.cinta || []).map(function (t) { return '<span>' + esc(t) + '</span>' + LLAMA; }).join('');
    hd.insertAdjacentHTML('afterbegin', '<div class="fg-ci"><div class="tr">' + it + it + it + it + '</div></div>');
  }

  function iniciar() {
    cinta(); pie(); carrito(); estela();
    if (esHome) inicio();
    if (esProd) ficha();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
