/* Nevux · estilo "calle" (vista previa). Inicio y ficha con la estructura y el movimiento pedidos por el cliente
   como referencia, escrito desde cero. Lee window.NEVUX_CFG.calle. Productos y precios salen de la propia tienda. */
(function () {
  var CFG = window.NEVUX_CFG || {}, C = CFG.calle;
  if (!C || window.__nvxCalle) return; window.__nvxCalle = 1;
  var LS = window.LS || {}, TPL = LS.template || (document.body.className.match(/template-(\w+)/) || [])[1];
  var AC = C.acento || '#c8a27c', ACS = C.acentoSuave || '#ecdcc9', NG = '#0d0d0d';
  var TR = CFG.transferencia || 0, CU = C.cuotas || 6, EG = CFG.envioGratisDesde || 0;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var $m = function (n) { return '$' + Math.round(n).toLocaleString('es-AR'); };
  var css = function (id, t) { if (document.getElementById(id)) return; var s = document.createElement('style'); s.id = id; s.textContent = t; document.head.appendChild(s); };
  var EASE = 'cubic-bezier(.2,.7,.2,1)';
  var IC = {
    flecha: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    camion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    tarjeta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/></svg>',
    flechas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h14l-3-3M20 16H6l3 3"/></svg>',
    cambio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5"/></svg>',
    escudo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
    regla: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/></svg>',
    ig: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>'
  };

  // Fuentes: títulos en Archivo negra itálica, texto en Inter
  if (!document.getElementById('cl-fuentes')) {
    var lk = document.createElement('link'); lk.id = 'cl-fuentes'; lk.rel = 'stylesheet';
    lk.href = 'https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,600;0,800;1,800;1,900&family=Inter:wght@400;500;600;700&display=swap';
    document.head.appendChild(lk);
  }
  var TIT = 'Archivo,Inter,system-ui,sans-serif', TXT = 'Inter,system-ui,sans-serif';

  // Aparecer al bajar (una vez). Los hijos con --i entran escalonados.
  var io = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('cl-on'); io.unobserve(e.target); if (e.target._cl) e.target._cl(); } });
  }, { threshold: .15, rootMargin: '0px 0px -8% 0px' }) : null;
  var revelar = function (root) {
    [].forEach.call(root.querySelectorAll('.cl-rv:not(.cl-ob)'), function (el) { el.classList.add('cl-ob'); if (io) io.observe(el); else { el.classList.add('cl-on'); if (el._cl) el._cl(); } });
  };

  css('cl-base',
    'body.cl{--cl-a:' + AC + ';--cl-as:' + ACS + ';--cl-n:' + NG + '}' +
    '.cl-w{font-family:' + TXT + ';color:#111;background:#fff;overflow-x:clip}.cl-w *{box-sizing:border-box}.cl-w a{text-decoration:none!important}' +
    '.cl-t{font-family:' + TIT + ';font-style:italic;font-weight:900;text-transform:uppercase;letter-spacing:-.025em;line-height:.92;margin:0}' +
    '.cl-eb{font:600 10px/1.2 ' + TXT + ';letter-spacing:.22em;text-transform:uppercase;color:#777;margin:0 0 6px}' +
    '.cl-rv{opacity:0;transform:translateY(26px);transition:opacity .7s ' + EASE + ',transform .9s ' + EASE + ';transition-delay:calc(var(--i,0)*90ms)}' +
    '.cl-rv.cl-on{opacity:1;transform:none}' +
    // Marquesina
    '.cl-mq{background:#000;color:#fff;height:30px;overflow:hidden;display:flex;align-items:center;white-space:nowrap;position:relative;z-index:5}' +
    '.cl-mq>div{display:flex;flex:none;animation:clMq 26s linear infinite}.cl-mq span{font:700 10.5px/1 ' + TXT + ';letter-spacing:.12em;text-transform:uppercase;padding:0 18px}' +
    '.cl-mq span i{display:inline-block;width:5px;height:5px;border-radius:50%;background:var(--cl-a);margin-left:36px;vertical-align:middle}' +
    '@keyframes clMq{to{transform:translateX(-50%)}}' +
    // Botones
    '.cl-bt{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:999px;padding:13px 20px;font:700 10.5px/1 ' + TXT + ';letter-spacing:.16em;text-transform:uppercase;transition:transform .3s ' + EASE + ',background .3s}' +
    '.cl-bt:active{transform:scale(.96)}.cl-bt.b{background:#fff;color:#111!important}.cl-bt.o{border:1.5px solid rgba(255,255,255,.75);color:#fff!important}.cl-bt.n{background:#111;color:#fff!important}' +
    '.cl-ln{font:700 10.5px/1 ' + TXT + ';letter-spacing:.16em;text-transform:uppercase;color:#111!important;border-bottom:2px solid currentColor;padding-bottom:5px;white-space:nowrap}'
  );
  document.body.classList.add('cl');

  // Marquesina arriba de la cabecera, en todas las páginas
  var hdr = document.querySelector('[data-store="head"]');
  if (C.marquesina && C.marquesina.length && hdr && !document.querySelector('.cl-mq')) {
    var one = C.marquesina.map(function (t) { return '<span>' + esc(t) + '<i></i></span>'; }).join('');
    hdr.insertAdjacentHTML('afterbegin', '<div class="cl-mq"><div>' + one + one + one + one + '</div></div>');
  }
  var altoHdr = function () { return hdr ? hdr.getBoundingClientRect().height : 0; };

  // ---------- Productos reales desde una página de categoría ----------
  var num = function (s) { return parseFloat(String(s || '').replace(/[^\d,]/g, '').replace(',', '.')) || 0; };
  var leer = function (url, cant) {
    return fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var d = new DOMParser().parseFromString(t, 'text/html');
      return [].slice.call(d.querySelectorAll('.js-item-product')).map(function (c) {
        var a = c.querySelector('a[href*="/productos/"]'), nm = c.querySelector('.js-item-name');
        var vs = [], dvE = c.hasAttribute('data-variants') ? c : c.querySelector('[data-variants]'); try { vs = JSON.parse(dvE ? dvE.getAttribute('data-variants') : '[]'); } catch (e) {}
        var v0 = vs[0] || {}, im = c.querySelector('img'), ss = im && (im.getAttribute('data-srcset') || im.getAttribute('srcset') || '');
        var foto = v0.image_url || (im ? (ss ? ss.split(',').pop().trim().split(' ')[0] : im.getAttribute('data-src') || im.getAttribute('src')) : '');
        var fotos = []; [].forEach.call(c.querySelectorAll('img'), function (i) { var s2 = i.getAttribute('data-srcset') || i.getAttribute('srcset'); var u = s2 ? s2.split(',').pop().trim().split(' ')[0] : i.getAttribute('data-src'); if (u && fotos.indexOf(u) < 0) fotos.push(u); });
        var precio = v0.price_number || num((c.querySelector('.js-price-display') || {}).textContent);
        var ops = [[], [], []];
        vs.forEach(function (v) { [0, 1, 2].forEach(function (j) { var x = v['option' + j]; if (x && ops[j].indexOf(x) < 0) ops[j].push(x); }); });
        var esT = function (L) { return L.length && L.every(function (x) { return /^(talle|[uú]nico|t\.?\s?u|[xs]?[sml]|x{0,3}l|\d{1,2}(\s*al\s*\d+)?)\b/i.test(String(x).trim()); }); };
        var jt = esT(ops[0]) ? 0 : esT(ops[1]) ? 1 : esT(ops[2]) ? 2 : -1, jc = [0, 1, 2].filter(function (j) { return j !== jt && ops[j].length; })[0];
        var talles = jt < 0 ? [] : ops[jt], colores = jc == null ? [] : ops[jc].filter(function (x) { return !/^[uú]nico$/i.test(x); });
        var dispo = {}; vs.forEach(function (v) { if (v.available && jt >= 0) dispo[v['option' + jt]] = 1; });
        return {
          url: a ? a.getAttribute('href') : '#', nombre: nm ? nm.textContent.trim() : '', precio: precio, antes: v0.compare_at_price_number || 0,
          foto: String(foto || '').replace(/^\/\//, 'https://'), fotos: fotos.map(function (u) { return u.replace(/^\/\//, 'https://'); }),
          talles: talles, dispo: dispo, colores: colores
        };
      }).filter(function (p) { return p.nombre && p.precio; }).slice(0, cant || 8);
    });
  };
  var trf = function (p) { return Math.floor(p * (1 - TR / 100)); };
  var tarjeta = function (p, i) {
    var off = p.antes > p.precio ? Math.round((1 - p.precio / p.antes) * 100) : 0;
    return '<a class="cl-pc cl-rv" style="--i:' + (i % 2) + '" href="' + esc(p.url) + '"><div class="f"><img src="' + esc(p.foto) + '" alt="' + esc(p.nombre) + '" loading="lazy">' +
      (off ? '<span class="bg">' + off + '% OFF</span>' : '') + '</div><div class="nm">' + esc(p.nombre) + '</div>' +
      (TR ? '<div class="pr">' + $m(trf(p.precio)) + '</div><div class="ct">Con transferencia</div><div class="tj">' + $m(p.precio) + ' con tarjeta</div>' : '<div class="pr">' + $m(p.precio) + '</div>') +
      '<div class="cu">' + IC.tarjeta + '<span>' + CU + ' cuotas sin interés<br>de ' + $m(p.precio / CU) + '</span></div>' +
      '<span class="cl-bt n vp">Ver producto ' + IC.flecha + '</span></a>';
  };
  css('cl-pc',
    '.cl-pc{display:flex;flex-direction:column;background:#fff;border:1px solid #ececec;border-radius:16px;padding:6px 6px 10px;color:#111!important}' +
    '.cl-pc .f{position:relative;aspect-ratio:3/4;border-radius:12px;overflow:hidden;background:#f1efec}.cl-pc img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.2s ' + EASE + '}' +
    '.cl-pc:hover img{transform:scale(1.05)}' +
    '.cl-pc .bg{position:absolute;left:8px;top:8px;background:#111;color:#fff;border-radius:999px;padding:5px 9px;font:700 9.5px/1 ' + TXT + ';letter-spacing:.06em}' +
    '.cl-pc .nm{margin:11px 6px 6px;font:700 11px/1.3 ' + TXT + ';letter-spacing:.08em;text-transform:uppercase;min-height:29px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
    '.cl-pc .pr{margin:0 6px;font:italic 900 21px/1 ' + TIT + ';letter-spacing:-.02em}' +
    '.cl-pc .ct{margin:4px 6px 0;font:700 9px/1.2 ' + TXT + ';letter-spacing:.14em;text-transform:uppercase}' +
    '.cl-pc .tj{margin:4px 6px 0;font:400 11px/1.2 ' + TXT + ';color:#888}' +
    '.cl-pc .cu{display:flex;gap:7px;align-items:center;margin:10px 6px 12px;background:var(--cl-as);border-radius:8px;padding:8px 9px;font:600 10px/1.25 ' + TXT + '}' +
    '.cl-pc .cu svg{width:15px;height:15px;flex:none}' +
    '.cl-pc .vp{margin:auto 6px 0;padding:12px 10px;font-size:9.5px}' +
    '.cl-hs{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 12px 6px;scrollbar-width:none}.cl-hs::-webkit-scrollbar{display:none}.cl-hs .cl-pc{flex:0 0 46%;scroll-snap-align:start}'
  );

  // ---------- Evento navideño (config.calle.navidad, solo entre desde y hasta) ----------
  var NV = C.navidad, ahora = Date.now();
  if (NV && (NV.desde && ahora < Date.parse(NV.desde) || NV.hasta && ahora > Date.parse(NV.hasta))) NV = null;
  var FIN = NV && NV.fin ? Date.parse(NV.fin) : 0;
  var resta = function () { var d = Math.max(0, FIN - Date.now()), s = Math.floor(d / 1000); return { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 }; };
  var dos = function (n) { return (n < 10 ? '0' : '') + n; };
  // Nieve fina: copos blancos y algunos destellos dorados, sobre un canvas que no tapa los clics
  var nieve = function (cont, cant) {
    if (reduce || !cont) return;
    var cv = document.createElement('canvas'); cv.className = 'cl-nieve'; cont.appendChild(cv);
    var cx = cv.getContext('2d'), W, Hh, dpr = Math.min(2, devicePixelRatio || 1), P = [], vis = true;
    var med = function () { W = cont.clientWidth; Hh = cont.clientHeight; cv.width = W * dpr; cv.height = Hh * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    med(); addEventListener('resize', med);
    for (var i = 0; i < cant; i++) P.push({ x: Math.random() * W, y: Math.random() * Hh, r: .6 + Math.random() * 2, v: .25 + Math.random() * .7, o: Math.random() * 6.28, a: .35 + Math.random() * .6, oro: Math.random() < .22 });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }).observe(cont);
    (function loop(t) {
      requestAnimationFrame(loop); if (!vis) return;
      cx.clearRect(0, 0, W, Hh);
      P.forEach(function (p) {
        p.y += p.v; p.x += Math.sin(t / 1400 + p.o) * .35; if (p.y > Hh + 4) { p.y = -4; p.x = Math.random() * W; }
        var tw = p.oro ? .55 + .45 * Math.sin(t / 380 + p.o * 3) : 1;
        cx.globalAlpha = p.a * tw; cx.fillStyle = p.oro ? '#f3dcb4' : '#fff';
        cx.beginPath(); cx.arc(p.x, p.y, p.oro ? p.r * .8 : p.r, 0, 6.283); cx.fill();
        if (p.oro && tw > .9) { cx.globalAlpha = .35 * tw; cx.fillRect(p.x - p.r * 2.2, p.y - .4, p.r * 4.4, .8); cx.fillRect(p.x - .4, p.y - p.r * 2.2, .8, p.r * 4.4); }
      });
    })(0);
  };
  if (NV) {
    css('cl-nv-base',
      '.cl-nieve{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}' +
      // Guirnalda de luces finas debajo de la marquesina
      '.cl-gl{position:relative;height:16px;background:#000;overflow:hidden;display:flex;justify-content:space-around;align-items:flex-start;z-index:5}' +
      '.cl-gl:before{content:"";position:absolute;left:-2%;right:-2%;top:-9px;height:14px;border-bottom:1px solid rgba(255,255,255,.28);border-radius:0 0 50% 50%/0 0 100% 100%}' +
      '.cl-gl i{position:relative;top:4px;width:5px;height:8px;border-radius:50% 50% 45% 45%;background:var(--c);box-shadow:0 0 6px 1px var(--c);animation:clLuz 1.8s ease-in-out infinite;animation-delay:var(--d)}' +
      '.cl-gl i:before{content:"";position:absolute;top:-2px;left:1px;width:3px;height:3px;background:#555;border-radius:1px}' +
      '@keyframes clLuz{50%{opacity:.25;box-shadow:none}}' +
      // Sello en la ficha
      '.cl-sello{display:inline-flex;align-items:center;gap:8px;background:#111;color:#fff;border-radius:999px;padding:7px 12px 7px 9px;font:600 11px/1 ' + TXT + ';margin:0 0 12px}' +
      '.cl-sello b{font-weight:800;color:var(--cl-a)}.cl-sello svg{width:14px;height:14px;color:var(--cl-a);animation:clGiro 6s linear infinite}@keyframes clGiro{to{transform:rotate(360deg)}}'
    );
    var mq = document.querySelector('.cl-mq');
    if (mq && !document.querySelector('.cl-gl')) {
      var cols = ['#f3dcb4', AC, '#fff6e6', '#e7b86a'], gl = '';
      for (var gi = 0; gi < 22; gi++) gl += '<i style="--c:' + cols[gi % 4] + ';--d:' + (gi % 5 * .35) + 's"></i>';
      mq.insertAdjacentHTML('afterend', '<div class="cl-gl">' + gl + '</div>');
    }
  }
  var ESTRELLA = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/><circle cx="19" cy="4" r="1.3"/><circle cx="5" cy="19" r="1"/></svg>';

  if (TPL === 'home') home();
  if (TPL === 'product') ficha();

  // ======================= INICIO =======================
  function home() {
    var H = C.home || {};
    css('cl-home',
      '[data-store^="home-"]{display:none!important}' +
      // Portada
      '.cl-hero{position:relative;height:calc(100svh - var(--cl-hh,120px));min-height:520px;overflow:hidden;background:#000;color:#fff;display:flex;flex-direction:column;justify-content:flex-end;padding:0 16px 30px}' +
      '.cl-hero video,.cl-hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.12);transition:transform 2.6s cubic-bezier(.2,.8,.2,1)}' +
      '.cl-hero.cl-in video{transform:scale(1)}' +
      '.cl-hero>img.hf{opacity:0;transform:scale(1.14);transition:opacity 1.2s ease,transform 6s linear}.cl-hero>img.hf.on{opacity:1;transform:scale(1)}' +
      '.cl-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 35%,rgba(0,0,0,.35) 60%,rgba(0,0,0,.82))}' +
      '.cl-hero>div{position:relative;z-index:2}' +
      '.cl-hero .cl-eb{color:rgba(255,255,255,.85);opacity:0;transform:translateY(10px);transition:all .8s ' + EASE + ' .2s}' +
      '.cl-hero h1{font-size:clamp(44px,12.6vw,110px);color:#fff}.cl-hero h1 .l{display:block;overflow:hidden;padding:.02em .06em .04em 0;margin-bottom:-.06em}' +
      '.cl-hero h1 .l>span{display:block;transform:translateY(110%) skewY(6deg);transition:transform 1.1s cubic-bezier(.16,1,.3,1)}' +
      '.cl-hero h1 .l:nth-child(2)>span{transition-delay:.12s}.cl-hero h1 .l:nth-child(3)>span{transition-delay:.24s}' +
      '.cl-hero p{margin:14px 0 20px;max-width:330px;font:400 13px/1.5 ' + TXT + ';color:rgba(255,255,255,.88);opacity:0;transform:translateY(12px);transition:all .8s ' + EASE + ' .55s}' +
      '.cl-hero .bts{display:flex;gap:10px;opacity:0;transform:translateY(14px);transition:all .8s ' + EASE + ' .7s}' +
      '.cl-hero.cl-in .cl-eb,.cl-hero.cl-in p,.cl-hero.cl-in .bts{opacity:1;transform:none}.cl-hero.cl-in h1 .l>span{transform:none}' +
      // Beneficios
      '.cl-ben{background:#000;padding:16px 12px}.cl-ben .g{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
      '.cl-ben .c{background:#fff;border-radius:16px;padding:16px 13px 15px;min-height:118px;transform-origin:50% 80%}' +
      '.cl-ben .c.cl-rv{transform:translateY(20px) scale(.94)}.cl-ben .c.cl-rv.cl-on{transform:none}' +
      '.cl-ben .ic{width:34px;height:34px;border-radius:50%;background:var(--cl-as);color:#111;display:flex;align-items:center;justify-content:center;margin-bottom:14px}.cl-ben .ic svg{width:17px;height:17px}' +
      '.cl-ben b{display:block;font:800 11.5px/1.2 ' + TXT + ';letter-spacing:.04em;text-transform:uppercase}.cl-ben small{display:block;margin-top:5px;font:400 10.5px/1.35 ' + TXT + ';color:#777}' +
      // Encontrá lo tuyo (tarjeta fija mientras bajás)
      '.cl-enc{position:relative;padding:0 12px}.cl-enc .st{position:sticky;top:calc(var(--cl-hh,120px) + 10px);height:calc(100svh - var(--cl-hh,120px) - 20px);max-height:720px;border-radius:18px;overflow:hidden;background:#0b0b0b;color:#fff}' +
      '.cl-enc .bgs img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.1);transition:opacity .8s ease,transform 1.6s cubic-bezier(.2,.8,.2,1)}' +
      '.cl-enc .bgs img.on{opacity:1;transform:scale(1)}' +
      '.cl-enc .st:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.45),rgba(0,0,0,0) 26%,rgba(0,0,0,0) 46%,rgba(0,0,0,.78));pointer-events:none}' +
      '.cl-enc .top{position:absolute;left:16px;right:14px;top:16px;z-index:2;display:flex;justify-content:space-between}' +
      '.cl-enc .top .cl-eb{color:#fff;margin:0}.cl-enc .ix{display:flex;flex-direction:column;gap:9px;border-left:1px solid rgba(255,255,255,.25);padding-left:10px}' +
      '.cl-enc .ix span{font:700 9.5px/1 ' + TXT + ';color:rgba(255,255,255,.35);transition:color .4s,transform .4s ' + EASE + '}.cl-enc .ix span.on{color:#fff;transform:translateX(-3px)}' +
      '.cl-enc .bot{position:absolute;left:16px;right:16px;bottom:18px;z-index:2}' +
      '.cl-enc .ls a{display:block;border-top:1px solid rgba(255,255,255,.22);padding:7px 0 5px;font:italic 900 clamp(22px,6.6vw,34px)/1 ' + TIT + ';letter-spacing:-.02em;text-transform:uppercase;color:rgba(255,255,255,.32)!important;transition:color .45s,transform .5s ' + EASE + '}' +
      '.cl-enc .ls a.on{color:#fff!important;transform:translateX(6px)}.cl-enc .ls a:last-child{border-bottom:1px solid rgba(255,255,255,.22)}' +
      '.cl-enc .cl-bt{margin-top:16px;min-width:140px}.cl-enc .cl-bt span{display:inline-block;transition:transform .35s ' + EASE + ',opacity .35s}.cl-enc .cl-bt.sw span{transform:translateY(-120%);opacity:0}' +
      // Encabezado de sección
      '.cl-sec{padding:46px 12px 10px}.cl-hd{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin:0 2px 18px}' +
      '.cl-hd h2{font-size:clamp(28px,8.4vw,46px)}' +
      '.cl-g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
      // Elegí tu look
      '.cl-look{padding:48px 0 12px}.cl-look .cl-hd{padding:0 14px}' +
      '.cl-look .stg{position:relative;height:118vw;max-height:560px;overflow:hidden}' +
      '.cl-look .sl{position:absolute;top:0;left:50%;width:64%;height:100%;margin-left:-32%;transition:transform .8s cubic-bezier(.65,0,.35,1),filter .8s,opacity .8s}' +
      '.cl-look .sl img{width:100%;height:100%;object-fit:cover;border-radius:16px;display:block}' +
      '.cl-look .nav{display:flex;align-items:center;justify-content:center;gap:16px;margin:16px 0 18px}' +
      '.cl-look .nav button{width:36px;height:36px;border-radius:50%;border:1.5px solid #111;background:#fff;color:#111;font:700 15px/1 ' + TXT + ';display:flex;align-items:center;justify-content:center;padding:0}' +
      '.cl-look .nav b{font:700 11px/1 ' + TXT + ';letter-spacing:.14em;min-width:56px;text-align:center}' +
      '.cl-look .cd{margin:0 12px;background:#f4f2ef;border-radius:18px;padding:18px 14px 16px}' +
      '.cl-look .cd h3{font-size:24px}.cl-look .cd .sub{font:400 12px/1.3 ' + TXT + ';color:#777;margin:5px 0 14px}' +
      '.cl-look .it{display:flex;gap:12px;background:#fff;border-radius:14px;padding:10px;animation:clIt .6s ' + EASE + '}' +
      '@keyframes clIt{from{opacity:0;transform:translateY(10px)}}' +
      '.cl-look .it img{width:64px;height:84px;object-fit:cover;border-radius:8px;flex:none}' +
      '.cl-look .it small{font:700 8.5px/1 ' + TXT + ';letter-spacing:.16em;text-transform:uppercase;color:' + shade(AC) + '}' +
      '.cl-look .it .n{font:700 12px/1.25 ' + TXT + ';text-transform:uppercase;margin:4px 0 3px}.cl-look .it .c{font:400 11px/1.2 ' + TXT + ';color:#777}' +
      '.cl-look .it .p{margin:6px 0 8px;font:400 11px/1 ' + TXT + '}.cl-look .it .p b{font:italic 900 17px/1 ' + TIT + ';margin-right:4px}' +
      '.cl-look .tl{display:flex;flex-wrap:wrap;gap:5px}.cl-look .tl span{min-width:30px;height:30px;padding:0 7px;border-radius:999px;border:1px solid #ddd;display:flex;align-items:center;justify-content:center;font:600 10.5px/1 ' + TXT + '}' +
      '.cl-look .tl span.on{background:#111;color:#fff;border-color:#111}.cl-look .tl span.x{opacity:.35;text-decoration:line-through}' +
      '.cl-look .tot{border-top:1px solid #e2ded8;margin-top:16px;padding-top:12px}.cl-look .tot b{display:block;font:italic 900 30px/1 ' + TIT + ';margin:4px 0}.cl-look .tot span{font:400 11px/1.3 ' + TXT + ';color:#777}' +
      '.cl-look .cd .cl-bt{width:100%;margin-top:14px;padding:15px}' +
      // Combo / pack
      '.cl-pk{padding:40px 12px 6px}.cl-pk .md{position:relative;border-radius:18px 18px 0 0;overflow:hidden;aspect-ratio:1/1;background:#eee}.cl-pk .md video,.cl-pk .md img{width:100%;height:100%;object-fit:cover;display:block}' +
      '.cl-pk .tag{position:absolute;left:14px;right:14px;bottom:14px;text-align:center}' +
      '.cl-pk .tag b{display:inline-block;background:#111;color:#fff;font:italic 900 clamp(34px,11vw,60px)/1 ' + TIT + ';letter-spacing:-.03em;text-transform:uppercase;padding:8px 14px 10px;transform:rotate(-2deg)}' +
      '.cl-pk .tag b em{font-style:inherit;color:var(--cl-a)}' +
      '.cl-pk .bx{background:#111;color:#fff;border-radius:0 0 18px 18px;padding:20px 16px 20px}.cl-pk .bx .cl-eb{color:rgba(255,255,255,.6)}' +
      '.cl-pk .bx h3{font-size:clamp(28px,8.6vw,44px);color:#fff}.cl-pk .bx p{margin:10px 0 16px;font:400 13px/1.55 ' + TXT + ';color:rgba(255,255,255,.75)}' +
      // Carrusel horizontal de productos
      // Opiniones
      '.cl-op{background:#0b0b0b;color:#fff;padding:48px 0 44px;margin-top:40px}.cl-op .cl-hd{padding:0 14px}.cl-op .cl-eb{color:rgba(255,255,255,.55)}.cl-op h2{color:#fff}' +
      '.cl-op .tr{display:flex;gap:10px;width:max-content;animation:clMq 60s linear infinite;padding-left:12px}' +
      '.cl-op .c{width:250px;background:#1a1a1a;border:1px solid #262626;border-radius:16px;padding:16px;flex:none}' +
      '.cl-op .c .q{display:flex;gap:10px;align-items:center;margin-bottom:12px}.cl-op .c .av{width:34px;height:34px;border-radius:50%;background:var(--cl-a);color:#111;display:flex;align-items:center;justify-content:center;font:800 13px/1 ' + TXT + ';overflow:hidden;flex:none}' +
      '.cl-op .c .av img{width:100%;height:100%;object-fit:cover}.cl-op .c b{display:block;font:700 13px/1.2 ' + TXT + '}.cl-op .c small{font:400 10.5px/1.2 ' + TXT + ';color:#8a8a8a}' +
      '.cl-op .c p{margin:0;font:400 12.5px/1.5 ' + TXT + ';color:#d7d7d7}' +
      // En movimiento
      '.cl-mv{background:#0b0b0b;color:#fff;padding:6px 0 46px}.cl-mv .hd{display:flex;align-items:center;gap:12px;padding:0 14px}.cl-mv .hd img{height:40px;width:auto}' +
      '.cl-mv h2{font-size:clamp(28px,8.6vw,46px);color:#fff;text-transform:none}.cl-mv .cl-ln{color:#fff!important;display:inline-block;margin:14px 14px 18px}' +
      '.cl-mv .tr{display:flex;gap:10px;width:max-content;animation:clMq 40s linear infinite;padding-left:12px}' +
      '.cl-mv video{width:150px;height:266px;object-fit:cover;border-radius:16px;background:#222;flex:none;display:block}' +
      // Marca gigante
      '.cl-wm{padding:34px 8px 30px;text-align:center;background:#fff}.cl-wm b{display:block;font:italic 900 19.5vw/.8 ' + TIT + ';letter-spacing:-.05em;color:#111;text-transform:uppercase;white-space:nowrap}' +
      '.cl-wm b span{display:inline-block;transform:translateY(40%);opacity:0;transition:transform 1s cubic-bezier(.16,1,.3,1),opacity .8s}.cl-wm.cl-on b span{transform:none;opacity:1}'
    );
    var h = '';
    var P = H.portada || {};
    h += '<section class="cl-hero">' + (P.video ? '<video src="' + esc(P.video) + '" poster="' + esc(P.poster || '') + '" autoplay muted loop playsinline></video>' :
      (P.fotos || [P.foto]).map(function (u, i) { return '<img class="hf' + (i ? '' : ' on') + '" src="' + esc(u) + '" alt=""' + (i ? ' loading="lazy"' : '') + '>'; }).join('')) +
      '<div><div class="cl-eb">' + esc(P.etiqueta || '') + '</div><h1 class="cl-t">' + (P.titulo || []).map(function (l) { return '<span class="l"><span>' + esc(l) + '</span></span>'; }).join('') + '</h1>' +
      (P.texto ? '<p>' + esc(P.texto) + '</p>' : '') + '<div class="bts">' + (P.botones || []).map(function (b, i) { return '<a class="cl-bt ' + (i ? 'o' : 'b') + '" href="' + esc(b.url) + '">' + esc(b.texto) + '</a>'; }).join('') + '</div></div></section>';
    if (H.beneficios) h += '<section class="cl-ben"><div class="g">' + H.beneficios.map(function (b, i) {
      return '<div class="c cl-rv" style="--i:' + i + '"><span class="ic">' + (IC[b.icono] || IC.escudo) + '</span><b>' + esc(b.titulo) + '</b><small>' + esc(b.texto) + '</small></div>';
    }).join('') + '</div></section>';
    if (NV && NV.seccion) {
      var SN = NV.seccion, moño = '<svg class="mo" viewBox="0 0 120 70"><path d="M60 38C44 14 14 8 10 22s22 20 50 16zM60 38c16-24 46-30 50-16S88 42 60 38z" style="fill:#7a1f1f"/><path d="M60 38c-8 10-16 22-26 30l10-2 4 6c4-12 8-22 12-34zm0 0c8 10 16 22 26 30l-10-2-4 6c-4-12-8-22-12-34z" style="fill:#5e1616"/><circle cx="60" cy="37" r="8" style="fill:#8e2626"/></svg>';
      h += '<section class="cl-nv"><div class="cj"><div class="in"><div class="cl-eb">' + esc(SN.etiqueta || '') + '</div><h2 class="cl-t">' + (SN.titulo || []).map(esc).join('<br>') + '</h2>' +
        (SN.texto ? '<p>' + esc(SN.texto) + '</p>' : '') + (FIN ? '<div class="cl-eb" style="margin:18px 0 8px">' + esc(SN.cuentaTexto || 'Termina en') + '</div><div class="cd"><div><b data-k="d">00</b><small>días</small></div><div><b data-k="h">00</b><small>horas</small></div><div><b data-k="m">00</b><small>min</small></div><div><b data-k="s">00</b><small>seg</small></div></div>' : '') +
        '<a class="cl-bt b" href="' + esc(SN.url || '/navidad/') + '">' + esc(SN.boton || 'Ver Navidad') + ' ' + IC.flecha + '</a></div>' +
        '<div class="pa l"></div><div class="pa r"></div><div class="ci"></div>' + moño + '</div></section>';
    }
    var EN = H.encontra;
    if (EN && EN.items) {
      h += '<section class="cl-enc" style="height:' + (100 + EN.items.length * 55) + 'svh"><div class="st"><div class="bgs">' + EN.items.map(function (c, i) { return '<img' + (i ? '' : ' class="on"') + ' src="' + esc(c.foto) + '" alt="">'; }).join('') + '</div>' +
        '<div class="top"><div class="cl-eb">' + esc(EN.titulo || 'Encontrá lo tuyo') + '</div><div class="ix">' + EN.items.map(function (c, i) { return '<span' + (i ? '' : ' class="on"') + '>' + (i + 1) + '</span>'; }).join('') + '</div></div>' +
        '<div class="bot"><div class="ls">' + EN.items.map(function (c, i) { return '<a href="' + esc(c.url) + '"' + (i ? '' : ' class="on"') + '>' + esc(c.nombre) + '</a>'; }).join('') + '</div>' +
        '<a class="cl-bt b vb" href="' + esc(EN.items[0].url) + '"><span>Ver ' + esc(EN.items[0].nombre.toLowerCase()) + '</span></a></div></div></section>';
    }
    var DS = H.destacados;
    if (DS) h += '<section class="cl-sec cl-dst"><div class="cl-hd"><div><div class="cl-eb cl-rv">' + esc(DS.etiqueta || '') + '</div><h2 class="cl-t cl-rv">' + esc(DS.titulo) + '</h2></div><a class="cl-ln cl-rv" href="' + esc(DS.url) + '">Ver todos</a></div><div class="cl-g2"></div></section>';
    var LK = H.look;
    if (LK) h += '<section class="cl-look"><div class="cl-hd"><div><div class="cl-eb cl-rv">' + esc(LK.etiqueta || '') + '</div><h2 class="cl-t cl-rv">' + esc(LK.titulo) + '</h2></div><span class="cl-ln cn cl-rv">01 / 01</span></div>' +
      '<div class="stg"></div><div class="nav"><button class="pv" aria-label="Anterior">‹</button><b class="cn">01 / 01</b><button class="nx" aria-label="Siguiente">›</button></div><div class="cd cl-rv"></div></section>';
    var PK = H.pack;
    if (PK) h += '<section class="cl-pk"><div class="md cl-rv">' + (PK.video ? '<video data-src="' + esc(PK.video) + '" poster="' + esc(PK.poster || '') + '" muted loop playsinline></video>' : '<img src="' + esc(PK.foto) + '" alt="">') +
      '<div class="tag"><b>' + PK.cartel + '</b></div></div><div class="bx cl-rv"><div class="cl-eb">' + esc(PK.etiqueta || '') + '</div><h3 class="cl-t">' + esc(PK.titulo) + '</h3><p>' + esc(PK.texto) + '</p><a class="cl-bt b" href="' + esc(PK.url) + '">' + esc(PK.boton) + ' ' + IC.flecha + '</a></div></section>';
    var S2 = H.segunda;
    if (S2) h += '<section class="cl-sec cl-s2" style="padding-left:0;padding-right:0"><div class="cl-hd" style="padding:0 12px"><div><div class="cl-eb cl-rv">' + esc(S2.etiqueta || '') + '</div><h2 class="cl-t cl-rv">' + esc(S2.titulo) + '</h2></div><a class="cl-ln cl-rv" href="' + esc(S2.url) + '">Ver todo</a></div><div class="cl-hs"></div></section>';
    var OP = H.opiniones;
    if (OP && OP.items) {
      var cards = OP.items.map(function (r) {
        return '<div class="c"><div class="q"><span class="av">' + (r.foto ? '<img src="' + esc(r.foto) + '" alt="">' : esc((r.nombre || '?').charAt(0))) + '</span><div><b>' + esc(r.nombre) + '</b>' + (r.detalle ? '<small>' + esc(r.detalle) + '</small>' : '') + '</div></div><p>“' + esc(r.texto) + '”</p></div>';
      }).join('');
      h += '<section class="cl-op"><div class="cl-hd"><div><div class="cl-eb cl-rv">' + esc(OP.etiqueta || '') + '</div><h2 class="cl-t cl-rv">' + esc(OP.titulo) + '</h2></div></div><div class="tr">' + cards + cards + '</div></section>';
    }
    var MV = H.movimiento;
    if (MV && MV.videos) {
      var vids = MV.videos.map(function (v) { return '<video data-src="' + esc(v.video) + '" poster="' + esc(v.poster) + '" muted loop playsinline></video>'; }).join('');
      h += '<section class="cl-mv"><div class="hd cl-rv">' + (MV.logo ? '<img src="' + esc(MV.logo) + '" alt="">' : '') + '<h2 class="cl-t">' + esc(MV.titulo || 'en movimiento') + '</h2></div>' +
        '<a class="cl-ln" target="_blank" rel="noopener" href="' + esc(MV.instagram) + '">Ver en Instagram</a><div class="tr">' + vids + vids + '</div></section>';
    }
    if (H.marca) h += '<section class="cl-wm cl-rv"><b>' + esc(H.marca).split('').map(function (ch, i) { return '<span style="transition-delay:' + (i * 45) + 'ms">' + (ch === ' ' ? '&nbsp;' : ch) + '</span>'; }).join('') + '</b></section>';

    if (NV) css('cl-nv-home',
      '.cl-nv{padding:14px 12px 4px;background:#000}.cl-nv .cj{position:relative;border-radius:20px;overflow:hidden;perspective:1200px;opacity:1;transform:none}' +
      '.cl-nv .in{position:relative;background:radial-gradient(120% 80% at 50% 0%,#2a1d12,#0b0b0b 70%);color:#fff;padding:30px 18px 26px;text-align:center;min-height:380px}' +
      '.cl-nv .in>*:not(canvas){position:relative;z-index:4}.cl-nv .cl-eb{color:var(--cl-a)}.cl-nv h2{font-size:clamp(34px,10.5vw,58px);color:#fff}' +
      '.cl-nv p{margin:12px auto 0;max-width:300px;font:400 13px/1.5 ' + TXT + ';color:rgba(255,255,255,.75)}' +
      '.cl-nv .cd{display:flex;justify-content:center;gap:8px;margin-bottom:20px}.cl-nv .cd div{width:62px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:10px 0 8px}' +
      '.cl-nv .cd b{display:block;font:italic 900 26px/1 ' + TIT + ';font-variant-numeric:tabular-nums}.cl-nv .cd b.tk{animation:clTk .45s ' + EASE + '}@keyframes clTk{from{transform:translateY(-35%);opacity:.2}}' +
      '.cl-nv .cd small{display:block;margin-top:5px;font:600 8.5px/1 ' + TXT + ';letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.55)}' +
      // Papel de regalo que se abre: dos mitades, cinta y moño
      '.cl-nv .pa{position:absolute;top:0;bottom:0;width:50.5%;z-index:6;background:var(--cl-a) repeating-linear-gradient(45deg,rgba(255,255,255,.08) 0 10px,transparent 10px 22px);transition:transform 1.6s cubic-bezier(.7,0,.2,1) .75s}' +
      '.cl-nv .pa.l{left:0;transform-origin:0 50%;box-shadow:inset -9px 0 0 #8e2626}.cl-nv .pa.r{right:0;transform-origin:100% 50%;box-shadow:inset 9px 0 0 #8e2626}' +
      '.cl-nv .ci{position:absolute;left:0;right:0;top:46%;height:18px;margin-top:-9px;background:#8e2626;z-index:7;transition:transform .7s cubic-bezier(.7,0,.2,1) .35s,opacity .4s .9s}' +
      '.cl-nv .mo{position:absolute;left:50%;top:46%;width:120px;margin:-46px 0 0 -60px;z-index:8;transition:transform .7s cubic-bezier(.5,0,.75,0),opacity .5s .2s}' +
      '.cl-nv .cj.cl-on .mo{transform:translateY(-60px) rotate(-25deg) scale(.4);opacity:0}.cl-nv .cj.cl-on .ci{transform:scaleX(0);opacity:0}' +
      '.cl-nv .cj.cl-on .pa.l{transform:rotateY(-100deg)}.cl-nv .cj.cl-on .pa.r{transform:rotateY(100deg)}' +
      '.cl-nv .cj.cl-on .in>*:not(canvas){animation:clUp .9s ' + EASE + ' both}.cl-nv .cj.cl-on .in>*:nth-child(2){animation-delay:1.15s}.cl-nv .cj.cl-on .in>*:nth-child(n+3){animation-delay:1.3s}.cl-nv .cj.cl-on .in>*:first-child{animation-delay:1s}' +
      '@keyframes clUp{from{opacity:0;transform:translateY(18px)}}'
    );
    var w = document.createElement('div'); w.className = 'cl-w'; w.innerHTML = h;
    if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(w, hdr.nextSibling); else document.body.insertBefore(w, document.body.firstChild);
    var ajusta = function () { w.style.setProperty('--cl-hh', altoHdr() + 'px'); };
    ajusta(); addEventListener('resize', ajusta);
    var hero = w.querySelector('.cl-hero');
    if (NV) {
      nieve(hero, 70);
      var nv = w.querySelector('.cl-nv');
      if (nv) {
        nieve(nv.querySelector('.in'), 45);
        var cj = nv.querySelector('.cj');
        if ('IntersectionObserver' in window && !reduce) { var oc = new IntersectionObserver(function (es) { if (es[0].intersectionRatio >= .8) { setTimeout(function () { cj.classList.add('cl-on'); }, 450); oc.disconnect(); } }, { threshold: [.8], rootMargin: '-22% 0px -22% 0px' }); oc.observe(cj); } else cj.classList.add('cl-on');
        var cdb = nv.querySelectorAll('.cd b'), prev = {};
        var pintaCd = function () { var r = resta(); [].forEach.call(cdb, function (b) { var k = b.getAttribute('data-k'), v = dos(r[k]); if (prev[k] !== v) { b.textContent = v; b.classList.remove('tk'); void b.offsetWidth; b.classList.add('tk'); prev[k] = v; } }); };
        if (cdb.length) { pintaCd(); setInterval(pintaCd, 1000); }
      }
    }
    requestAnimationFrame(function () { setTimeout(function () { hero.classList.add('cl-in'); }, 120); });
    var hfs = hero.querySelectorAll('img.hf'), hk = 0;
    if (hfs.length > 1 && !reduce) setInterval(function () { hfs[hk].classList.remove('on'); hk = (hk + 1) % hfs.length; hfs[hk].classList.add('on'); }, 3600);

    // Videos que arrancan cuando asoman
    [].forEach.call(w.querySelectorAll('video[data-src]'), function (v) {
      var on = function () { if (!v.src) v.src = v.getAttribute('data-src'); var p = v.play(); if (p && p.catch) p.catch(function () {}); };
      if (io) { var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { on(); o.disconnect(); } }, { rootMargin: '200px' }); o.observe(v); } else on();
    });

    // Encontrá lo tuyo: la categoría activa depende de cuánto bajaste dentro de la sección
    var enc = w.querySelector('.cl-enc');
    if (enc) {
      var imgs = enc.querySelectorAll('.bgs img'), nums = enc.querySelectorAll('.ix span'), ls = enc.querySelectorAll('.ls a'), vb = enc.querySelector('.vb'), act = 0;
      var pinta = function (k) {
        if (k === act) return; act = k;
        [imgs, nums, ls].forEach(function (L) { [].forEach.call(L, function (el, i) { el.classList.toggle('on', i === k); }); });
        vb.classList.add('sw');
        setTimeout(function () { vb.querySelector('span').textContent = 'Ver ' + EN.items[k].nombre.toLowerCase(); vb.setAttribute('href', EN.items[k].url); vb.classList.remove('sw'); }, 300);
      };
      var tick = function () {
        var r = enc.getBoundingClientRect(), tot = r.height - innerHeight + altoHdr();
        var pr = Math.min(.999, Math.max(0, (altoHdr() + 10 - r.top) / Math.max(1, tot)));
        pinta(Math.floor(pr * EN.items.length));
      };
      addEventListener('scroll', tick, { passive: true }); tick();
    }

    revelar(w);

    if (DS) leer(DS.url, DS.cantidad || 6).then(function (ps) {
      var g = w.querySelector('.cl-dst .cl-g2'); g.innerHTML = ps.map(tarjeta).join(''); revelar(g);
    });
    if (S2) leer(S2.url, S2.cantidad || 8).then(function (ps) {
      var g = w.querySelector('.cl-s2 .cl-hs'); g.innerHTML = ps.map(tarjeta).join(''); [].forEach.call(g.children, function (c) { c.style.setProperty('--i', 0); }); revelar(g);
    });
    if (LK) leer(LK.url, LK.cantidad || 8).then(function (ps) { look(w.querySelector('.cl-look'), ps, LK); });
  }

  // Carrusel "Elegí tu look": la foto del centro nítida, las de los costados chicas y desenfocadas
  function look(sec, ps, LK) {
    if (!ps.length) { sec.remove(); return; }
    var stg = sec.querySelector('.stg'), cd = sec.querySelector('.cd'), n = ps.length, k = 0, t;
    stg.innerHTML = ps.map(function (p) { return '<div class="sl"><img src="' + esc(p.foto) + '" alt="' + esc(p.nombre) + '"></div>'; }).join('');
    var sls = stg.children, dd = function (x) { return (x < 9 ? '0' : '') + x; };
    var pinta = function () {
      [].forEach.call(sls, function (s, i) {
        var d = ((i - k) % n + n) % n; if (d > n / 2) d -= n;
        var ad = Math.abs(d);
        s.style.transform = 'translateX(' + (d * 78) + '%) scale(' + (ad ? .82 : 1) + ')';
        s.style.filter = ad ? 'blur(5px)' : 'none'; s.style.opacity = ad > 1 ? 0 : ad ? .55 : 1; s.style.zIndex = 10 - ad;
      });
      [].forEach.call(sec.querySelectorAll('.cn'), function (c) { c.textContent = dd(k + 1) + ' / ' + dd(n); });
      var p = ps[k], sel = p.talles.filter(function (x) { return p.dispo[x]; })[Math.min(1, p.talles.length - 1)] || p.talles[0];
      cd.innerHTML = '<h3 class="cl-t">' + esc(LK.cardTitulo || 'En este look') + '</h3><div class="sub">' + esc(p.colores.length ? p.colores.length + (p.colores.length > 1 ? ' colores: ' : ' color: ') + p.colores.join(', ') : '') + '</div>' +
        '<div class="it"><img src="' + esc(p.fotos[1] || p.foto) + '" alt=""><div><small>Lo tiene puesto</small><div class="n">' + esc(p.nombre) + '</div>' +
        '<div class="p"><b>' + $m(TR ? trf(p.precio) : p.precio) + '</b>' + (TR ? 'con transferencia' : '') + '</div><div class="tl">' +
        p.talles.map(function (x) { return '<span class="' + (x === sel ? 'on' : '') + (p.dispo[x] ? '' : ' x') + '">' + esc(x.replace(/^TALLE\s+/i, '')) + '</span>'; }).join('') + '</div></div></div>' +
        '<div class="tot"><div class="cl-eb" style="margin:0">Precio</div><b>' + $m(TR ? trf(p.precio) : p.precio) + '</b><span>con transferencia · o ' + CU + ' cuotas sin interés de ' + $m(p.precio / CU) + '</span></div>' +
        '<a class="cl-bt n" href="' + esc(p.url) + '">Ver este look ' + IC.flecha + '</a>';
    };
    var ir = function (d) { k = (k + d + n) % n; pinta(); auto(); };
    var auto = function () { clearInterval(t); if (!reduce) t = setInterval(function () { k = (k + 1) % n; pinta(); }, 3800); };
    sec.querySelector('.pv').onclick = function () { ir(-1); }; sec.querySelector('.nx').onclick = function () { ir(1); };
    var x0 = null; stg.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    stg.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) ir(dx < 0 ? 1 : -1); x0 = null; });
    pinta(); auto(); revelar(sec);
  }

  // ======================= FICHA =======================
  function ficha() {
    var info = document.querySelector('[data-store^="product-info-"]'), pc = document.querySelector('.js-price-container');
    if (!info || !pc) return;
    css('cl-ficha',
      'body.cl.template-product{background:#fff}' +
      'body.cl .js-product-name{font:800 22px/1.15 ' + TXT + '!important;letter-spacing:-.01em;text-transform:uppercase;margin:4px 0 0!important}' +
      'body.cl .breadcrumbs{font:600 10px/1.2 ' + TXT + ';letter-spacing:.16em;text-transform:uppercase}' +
      'body.cl [data-store^="product-image"] img{border-radius:16px}' +
      'body.cl .js-price-container,body.cl .nvx-best,body.cl .nvx-pay,body.cl .nvx-urg,body.cl .nvx-ship,body.cl .nvx-trust,body.cl [data-store="related-products"]{display:none!important}' +
      'body.cl [data-store^="product-image"] .js-swiper-product{border-radius:16px;overflow:hidden;margin:6px 12px 0!important;width:auto!important}' +
      '.cl-sim{padding:34px 0 20px;font-family:' + TXT + '}.cl-sim h2{font:800 20px/1.1 ' + TXT + ';margin:0 12px 16px;letter-spacing:-.01em}' +
      '.cl-pf{margin:8px 0 18px;font-family:' + TXT + '}' +
      '.cl-pf .rt{display:inline-flex;align-items:center;gap:6px;border:1px solid #e6e6e6;border-radius:999px;padding:6px 11px;font:500 11.5px/1 ' + TXT + ';margin-bottom:12px}.cl-pf .rt i{color:' + shade(AC) + ';font-style:normal;letter-spacing:1px}' +
      '.cl-pf .big{display:flex;align-items:baseline;gap:10px}.cl-pf .big b{font:italic 900 38px/1 ' + TIT + ';letter-spacing:-.03em}.cl-pf .big s{font:400 14px/1 ' + TXT + ';color:#999}' +
      '.cl-pf .off{display:inline-block;background:#111;color:#fff;border-radius:999px;padding:4px 8px;font:700 10px/1 ' + TXT + ';letter-spacing:.06em;margin-left:2px;vertical-align:middle}' +
      '.cl-pf .trb{margin-top:12px;background:#111;color:#fff;border-radius:14px;padding:12px 14px}' +
      '.cl-pf .trb .r1{display:flex;justify-content:space-between;align-items:center;font:500 12px/1 ' + TXT + '}.cl-pf .trb .r1 em{font-style:normal;background:var(--cl-a);color:#111;border-radius:6px;padding:4px 7px;font:800 10px/1 ' + TXT + '}' +
      '.cl-pf .trb .r2{display:flex;justify-content:space-between;align-items:baseline;margin-top:8px}.cl-pf .trb .r2 b{font:italic 900 28px/1 ' + TIT + '}.cl-pf .trb .r2 small{font:400 11.5px/1 ' + TXT + ';color:rgba(255,255,255,.7)}' +
      '.cl-pf .cub{margin-top:8px;background:#f2f0ed;border-radius:12px;padding:12px 14px;display:flex;justify-content:space-between;align-items:center;font:500 12.5px/1 ' + TXT + '}.cl-pf .cub b{font:italic 900 20px/1 ' + TIT + '}' +
      '.cl-pf .box{margin-top:14px;border:1.5px solid #111;border-radius:14px;overflow:hidden}' +
      '.cl-pf .box .f{display:flex;gap:12px;align-items:flex-start;padding:13px 14px}.cl-pf .box .f+.f{border-top:1px solid #e6e6e6}' +
      '.cl-pf .box .ic{width:34px;height:34px;flex:none;border-radius:8px;background:#111;color:#fff;display:flex;align-items:center;justify-content:center}.cl-pf .box .ic svg{width:17px;height:17px}' +
      '.cl-pf .box b{display:block;font:700 13px/1.25 ' + TXT + '}.cl-pf .box small{display:block;margin-top:3px;font:400 11.5px/1.4 ' + TXT + ';color:#777}' +
      '.cl-pf .bar{height:5px;border-radius:9px;background:#ece8e3;margin-top:9px;position:relative}.cl-pf .bar i{position:absolute;left:0;top:0;bottom:0;border-radius:9px;background:var(--cl-a);width:0;transition:width 1.4s ' + EASE + '}' +
      '.cl-pf .bar i:after{content:"";position:absolute;right:-5px;top:-3.5px;width:12px;height:12px;border-radius:50%;background:#111;border:2px solid #fff;box-shadow:0 0 0 1px #111}' +
      // Talles como pestañas, botón negro
      'body.cl .js-product-variants .form-label{font:700 10.5px/1 ' + TXT + '!important;letter-spacing:.16em;text-transform:uppercase}' +
      'body.cl .js-insta-variant.btn-variant:not(.btn-variant-color){border:0!important;border-bottom:2px solid transparent!important;border-radius:0!important;background:transparent!important;min-width:40px;padding:8px 6px!important;margin:0 2px 4px 0!important;font:600 13px/1 ' + TXT + '!important;color:#999!important;transition:color .3s,border-color .3s}' +
      'body.cl .js-insta-variant.btn-variant.selected:not(.btn-variant-color){color:#111!important;border-bottom-color:#111!important}' +
      'body.cl .js-addtocart,body.cl .js-prod-submit-form{background:#111!important;border-color:#111!important;color:#fff!important;border-radius:0!important;font:700 12px/1 ' + TXT + '!important;letter-spacing:.14em!important;text-transform:uppercase!important;min-height:52px}' +
      '.cl-tc{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:18px 0 6px;font-family:' + TXT + '}' +
      '.cl-tc div{border:1px solid #e3e3e3;border-radius:14px;padding:14px 6px;text-align:center}.cl-tc svg{width:20px;height:20px}' +
      '.cl-tc b{display:block;font:700 12px/1.2 ' + TXT + ';margin-top:6px}.cl-tc small{display:block;font:400 10px/1.35 ' + TXT + ';color:#888;margin-top:4px}'
    );
    var vs = []; try { vs = JSON.parse((document.querySelector('[data-variants]') || {}).getAttribute('data-variants') || '[]'); } catch (e) {}
    var pEl = document.querySelector('#price_display'), cEl = document.querySelector('#compare_price_display');
    var precio = num(pEl && pEl.textContent) || (vs[0] || {}).price_number || 0, antes = cEl && cEl.offsetParent !== null || (cEl && cEl.style.display !== 'none') ? num(cEl.textContent) : 0;
    if (!precio) return;
    var off = antes > precio ? Math.round((1 - precio / antes) * 100) : 0, tp = trf(precio), falta = EG ? Math.max(0, EG - tp) : 0;
    var F = C.ficha || {};
    var rr = FIN ? resta() : null;
    var h = '<div class="cl-pf">' + (NV && NV.sello ? '<div class="cl-sello">' + ESTRELLA + esc(NV.sello) + (rr && (rr.d || rr.h) ? ' · <b>faltan ' + (rr.d ? rr.d + 'd ' : '') + dos(rr.h) + 'h para Nochebuena</b>' : '') + '</div>' : '') + (F.opiniones ? '<div class="rt"><i>★★★★★</i>' + esc(F.opiniones) + '</div>' : '') +
      '<div class="big"><b class="pp">' + $m(precio) + '</b>' + (off ? '<s>' + $m(antes) + '</s><span class="off">' + off + '% OFF</span>' : '') + '</div>' +
      (TR ? '<div class="trb"><div class="r1"><span>Pagando con transferencia</span><em>' + TR + '% OFF</em></div><div class="r2"><b class="pt">' + $m(tp) + '</b><small class="ah">Ahorrás ' + $m(precio - tp) + '</small></div></div>' : '') +
      '<div class="cub"><span>' + CU + ' cuotas sin interés de</span><b class="pc">' + $m(precio / CU) + '</b></div>' +
      '<div class="box">' + (EG ? '<div class="f"><span class="ic">' + IC.camion + '</span><div style="flex:1"><b>' + (falta ? 'Envío gratis sumando otra prenda' : '¡Tenés envío gratis!') + '</b><small>' + (falta ? 'Te faltan <strong>' + $m(falta) + '</strong> para el envío gratis a todo el país' : 'Tu compra supera ' + $m(EG)) + '</small><div class="bar"><i data-w="' + Math.min(100, Math.round(tp / EG * 100)) + '"></i></div></div></div>' : '') +
      (F.cajas || []).map(function (b) { return '<div class="f"><span class="ic">' + (IC[b.icono] || IC.escudo) + '</span><div><b>' + esc(b.titulo) + '</b><small>' + esc(b.texto) + '</small></div></div>'; }).join('') + '</div></div>';
    pc.insertAdjacentHTML('afterend', h);
    var bar = document.querySelector('.cl-pf .bar i');
    if (bar) setTimeout(function () { bar.style.width = bar.getAttribute('data-w') + '%'; }, 600);
    // Si cambia la variante y cambia el precio, se actualiza todo
    if (pEl && 'MutationObserver' in window) new MutationObserver(function () {
      var np = num(pEl.textContent); if (!np || np === precio) return; precio = np; tp = trf(np);
      var q = function (s) { return document.querySelector('.cl-pf ' + s); };
      q('.pp').textContent = $m(np); if (q('.pt')) { q('.pt').textContent = $m(tp); q('.ah').textContent = 'Ahorrás ' + $m(np - tp); } q('.pc').textContent = $m(np / CU);
    }).observe(pEl, { childList: true, characterData: true, subtree: true });
    // Productos similares de la misma categoría, con la tarjeta del inicio
    var cr = document.querySelectorAll('.breadcrumbs a.crumb'), cu = cr.length > 1 ? cr[cr.length - 1].getAttribute('href') : '/productos/';
    var rel = document.querySelector('[data-store="related-products"]');
    leer(cu, 10).then(function (ps) {
      ps = ps.filter(function (p) { return location.pathname.indexOf(p.url.replace(/^https?:\/\/[^/]+/, '')) !== 0; }).slice(0, 8);
      if (!ps.length) return;
      var sc = document.createElement('section'); sc.className = 'cl-sim cl-w'; sc.innerHTML = '<h2>Productos similares</h2><div class="cl-hs">' + ps.map(tarjeta).join('') + '</div>';
      var ref = rel || document.querySelector('[data-store="product-detail"]');
      if (ref) ref.parentNode.insertBefore(sc, rel ? rel : ref.nextSibling); revelar(sc);
    });
    var form = document.querySelector('.js-product-form');
    if (form && F.tarjetas) form.insertAdjacentHTML('afterend', '<div class="cl-tc">' + F.tarjetas.map(function (b) { return '<div>' + (IC[b.icono] || IC.escudo) + '<b>' + esc(b.titulo) + '</b><small>' + esc(b.texto) + '</small></div>'; }).join('') + '</div>');
  }

  function shade(hex) {
    var n = parseInt(hex.slice(1), 16), f = .62;
    return 'rgb(' + Math.round((n >> 16) * f) + ',' + Math.round(((n >> 8) & 255) * f) + ',' + Math.round((n & 255) * f) + ')';
  }
})();
