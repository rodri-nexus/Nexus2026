/* QUIRON · diseño propio Nevux
   Idea: el centauro (hombre y caballo en uno), los pelajes que dan nombre a sus camperas y el fuego del fogón.
   Todo el texto sale de su tienda ("Quiénes somos", descripciones y política de cambios). Nada inventado. */
(function () {
  var C = window.NEVUX_CFG || window.NEVUX || {}, Q = C.quiron; if (!Q || window.__qrOk) return; window.__qrOk = 1;
  var BO = '#5b1424', BO2 = '#3a0c17', CR = '#efe8dc', CR2 = '#e2d6c2', CU = '#8b705e', OR = '#c39a5c', TX = '#241a16', GR = '#6d5f55';
  var TF = "'Cinzel',Georgia,serif", BF = "'Karla',system-ui,sans-serif";
  var WA = C.whatsapp || '';
  var P = location.pathname, esHome = P === '/' || P === '', esProd = /\/productos\/[^/]+/.test(P);
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var M = function (n) { return (Q.media || 'https://nevux.ar/media/quiron/') + n; };
  var wa = function (t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.getElementById('qr-fuentes')) { var lk = document.createElement('link'); lk.id = 'qr-fuentes'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Karla:ital,wght@0,400;0,500;0,700;1,400&display=swap'; document.head.appendChild(lk); }
  function css(id, s) { if (document.getElementById(id)) return; var e = document.createElement('style'); e.id = id; e.textContent = s; document.head.appendChild(e); }

  var IC = {
    fl: '<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 .9c.3.2.5.2.6.4.1.1.1.7-.1 1.3z" fill="currentColor"/></svg>',
    ar: '<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M2.5 9.7h19M2.5 14.3h19" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg>',
    cu: '<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M2.5 10h19M6 15h4" stroke="currentColor" stroke-width="1.6"/></svg>',
    ca: '<svg viewBox="0 0 24 24"><path d="M2 6h11v10H2zM13 10h4l3 3v3h-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="6" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    cb: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M18 3v4h-4M6 21v-4h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ga: '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.5 12l2.4 2.4 4.6-4.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor"/></svg>',
    ma: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 6l8.5 7 8.5-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'
  };
  // Herradura: el sello de cada sección
  var HERR = '<svg class="qr-hr" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 54V30a18 18 0 0 1 36 0v24h-9V30a9 9 0 0 0-18 0v24z" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/>' +
    '<g fill="currentColor"><circle cx="18.6" cy="47" r="1.6"/><circle cx="18.6" cy="38" r="1.6"/><circle cx="20.6" cy="29" r="1.6"/><circle cx="45.4" cy="47" r="1.6"/><circle cx="45.4" cy="38" r="1.6"/><circle cx="43.4" cy="29" r="1.6"/></g></svg>';
  var ETQ = function (t) { return '<div class="qr-eb qr-rv">' + HERR + '<span>' + esc(t) + '</span></div>'; };

  css('qr-css',
    'body{background:' + CR + '!important}.qr,.qr *{box-sizing:border-box}.qr{position:relative;font-family:' + BF + ';color:' + TX + '}.qr a{text-decoration:none!important}.qr svg{display:block}' +
    '.qr h1,.qr h2,.qr h3{font-family:' + TF + '!important;font-weight:600!important;letter-spacing:.02em!important;margin:0;text-transform:none!important}' +
    '.qr-eb{display:inline-flex;align-items:center;gap:10px;font:700 12px/1.2 ' + BF + ';letter-spacing:.28em;text-transform:uppercase;color:' + BO + '}.qr-s.bo .qr-eb,.qr-s.os .qr-eb,.qr-dk .qr-eb{color:' + OR + '}.qr-s.bo .qr-eb .qr-hr{color:' + CR + '}.qr-eb .qr-hr{width:20px;height:20px;color:' + OR + '}' +
    '.qr-s{position:relative;padding:64px 22px}.qr-s.bo{background:' + BO + ';color:' + CR + '}.qr-s.os{background:#1a1210;color:' + CR + '}.qr-s.c2{background:' + CR2 + '}' +
    '.qr-s h2{margin:16px 0 12px;font-size:clamp(30px,8.6vw,54px)!important;line-height:1.04!important;color:inherit}.qr-s h2 em{font-style:normal;color:' + BO + '}.qr-s.bo h2 em,.qr-s.os h2 em{color:' + OR + '}' +
    '.qr-s .ld{margin:0 0 26px;max-width:560px;font:400 16px/1.65 ' + BF + ';color:' + GR + '}.qr-s.bo .ld,.qr-s.os .ld{color:rgba(239,232,220,.78)}' +
    '.qr-in{max-width:1180px;margin:0 auto}' +
    '.qr-rv{opacity:0;transform:translateY(24px);transition:opacity .9s ease,transform .9s cubic-bezier(.2,.8,.2,1)}.qr-rv.on{opacity:1;transform:none}' +
    // Marca a fuego: el título se "quema" al aparecer
    '.qr-fu{position:relative}.qr-fu.on{animation:qrFu 1.6s ease both}@keyframes qrFu{0%{text-shadow:0 0 0 rgba(255,140,40,0);filter:brightness(1)}25%{text-shadow:0 0 18px rgba(255,150,60,.9),0 0 3px #ffb36b;filter:brightness(1.35)}100%{text-shadow:0 0 0 rgba(255,140,40,0);filter:none}}' +
    '.qr-bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 26px;border-radius:2px;font:700 12px/1 ' + BF + ';letter-spacing:.22em;text-transform:uppercase;transition:transform .2s,background .25s,color .25s}' +
    '.qr-bt svg{width:18px;height:18px}.qr-bt:active{transform:scale(.98)}' +
    '.qr-b1{background:' + CR + ';color:' + BO2 + '!important}.qr-b2{border:1px solid rgba(239,232,220,.75);color:' + CR + '!important}.qr-b3{background:' + BO + ';color:' + CR + '!important}.qr-b3:hover{background:' + BO2 + '}.qr-b4{border:1px solid ' + BO + ';color:' + BO + '!important}.qr-bw{background:#1f7a46;color:#fff!important}' +
    // Cinta superior
    '.qr-ci{background:' + BO2 + ';color:' + CR + ';overflow:hidden;white-space:nowrap;font:700 10.5px/1 ' + BF + ';letter-spacing:.24em;text-transform:uppercase;padding:11px 0}' +
    '.qr-ci .tr{display:inline-flex;gap:34px;animation:qrMq 34s linear infinite;padding-left:34px}.qr-ci i{color:' + OR + ';font-style:normal}@keyframes qrMq{to{transform:translateX(-50%)}}' +
    // Encabezado de la tienda
    'header.js-head-main{background:' + CR + '!important;border-bottom:1px solid rgba(91,20,36,.14)!important}header.js-head-main svg,header.js-head-main a{color:' + BO + '!important;fill:' + BO + '!important}' +
    '.tabnav{background:' + CR + '!important;border-top:1px solid rgba(91,20,36,.14)!important}.tabnav svg{fill:' + BO + '!important;color:' + BO + '!important}'
  );

  var revelar = function (root) {
    var els = $$('.qr-rv, .qr-fu', root || document);
    if (!('IntersectionObserver' in window) || reduce) { els.forEach(function (e) { e.classList.add('on'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  };

  // Productos de la tienda, leídos de su propio catálogo
  var catalogo = null;
  var leer = function () {
    if (catalogo) return catalogo;
    var pag = function (u) { return fetch(u, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) { return $$('.js-item-product', new DOMParser().parseFromString(t, 'text/html')); }).catch(function () { return []; }); };
    catalogo = Promise.all([pag('/productos/'), pag('/productos/page/2/')]).then(function (ls) {
      var vistos = {};
      return ls[0].concat(ls[1]).map(function (c) {
        var a = $('a[href*="/productos/"]', c), nm = $('.js-item-name', c), pr = $('.js-price-display', c), im = $('img[data-srcset], img[srcset]', c);
        var ss = im ? (im.getAttribute('data-srcset') || im.getAttribute('srcset') || '') : '';
        var big = ss.split(',').map(function (x) { return x.trim().split(' ')[0]; }).filter(function (u) { return /-(640|1024)-/.test(u); }).pop() || '';
        var vs = []; try { vs = JSON.parse((c.hasAttribute('data-variants') ? c : $('[data-variants]', c) || c).getAttribute('data-variants') || '[]'); } catch (e) {}
        var col = []; vs.forEach(function (v) { [v.option0, v.option1].forEach(function (o) { if (o && !/^(x{0,3}[sml]|x{1,3}l|\d+)$/i.test(o) && col.indexOf(o) < 0) col.push(o); }); });
        return { url: a ? a.getAttribute('href').replace(/\?.*$/, '') : '#', ruta: a ? new URL(a.getAttribute('href'), location.href).pathname : '', nombre: nm ? nm.textContent.trim() : '', precio: pr ? pr.textContent.trim() : '', foto: big.replace(/^\/\//, 'https://'), colores: col };
      }).filter(function (p) { if (!p.nombre || vistos[p.ruta]) return false; vistos[p.ruta] = 1; return true; });
    });
    return catalogo;
  };
  // Foto y precio leídos de la ficha (para productos que no aparecen en el listado)
  var ficheros = {};
  var unProducto = function (ruta) {
    if (!ficheros[ruta]) ficheros[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var d = new DOMParser().parseFromString(t, 'text/html'), og = ($('meta[property="og:image"]', d) || {}).content || '', pr = $('#single-product .js-price-display', d);
      return { ruta: ruta, foto: og.replace(/^http:/, 'https:').replace(/-640-0\./, '-1024-1024.'), precio: pr ? pr.textContent.trim() : '', nombre: (($('#single-product h1', d) || {}).textContent || '').trim() };
    }).catch(function () { return null; });
    return ficheros[ruta];
  };
  var tarjeta = function (p, i) {
    return '<a class="qr-pc qr-rv" style="transition-delay:' + ((i % 3) * 90) + 'ms" href="' + esc(p.url) + '"><div class="f">' + (p.foto ? '<img src="' + esc(p.foto) + '" alt="' + esc(p.nombre) + '" loading="lazy">' : '<span class="sf">' + HERR + '</span>') + '</div>' +
      '<div class="nm">' + esc(p.nombre) + '</div>' + (p.colores.length ? '<div class="co">' + esc(p.colores.join(' · ')) + '</div>' : '') +
      '<div class="pr">' + esc(p.precio) + '</div><div class="cu">3 cuotas sin interés</div></a>';
  };
  css('qr-pc',
    '.qr-g{display:grid;grid-template-columns:1fr 1fr;gap:14px 10px}@media(min-width:900px){.qr-g{grid-template-columns:repeat(4,1fr);gap:22px}}' +
    '.qr-pc{display:block;color:' + TX + '!important}.qr-pc .f{position:relative;aspect-ratio:4/5;overflow:hidden;background:' + CR2 + ';border:1px solid rgba(91,20,36,.12)}' +
    '.qr-pc img{width:100%;height:100%;object-fit:cover;transition:transform 1.4s cubic-bezier(.2,.8,.2,1)}.qr-pc:hover img{transform:scale(1.05)}' +
    '.qr-pc .sf{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:' + CU + '}.qr-pc .sf svg{width:46px;height:46px;opacity:.5}' +
    '.qr-pc .nm{margin:12px 2px 4px;font:600 13.5px/1.3 ' + TF + ';letter-spacing:.04em}.qr-pc .co{margin:0 2px 6px;font:500 11px/1.3 ' + BF + ';letter-spacing:.08em;color:' + GR + ';text-transform:uppercase}' +
    '.qr-pc .pr{margin:0 2px;font:700 16px/1 ' + BF + ';color:' + BO + '}.qr-pc .cu{margin:6px 2px 0;font:400 12px/1 ' + BF + ';color:' + GR + '}'
  );

  /* ================= INICIO ================= */
  function inicio() {
    var cont = $('.js-home-sections-container'); if (!cont || $('.qr-home')) return;
    cont.style.display = 'none';
    var S = Q.slides || [];
    var h = '';
    // Portada: fotos de su tienda, fuego del fogón y el escudo
    h += '<section class="qr-he">' + S.map(function (u, i) { return '<img class="sl' + (i ? '' : ' on') + '" src="' + esc(u) + '" alt=""' + (i ? ' loading="lazy"' : '') + '>'; }).join('') +
      '<canvas class="qr-fg"></canvas><div class="vel"></div><div class="tx">' +
      '<div class="qr-eb qr-ch" style="color:' + OR + '">' + HERR + '<span>Est. 2026 · Hecho en Argentina</span></div>' +
      '<h1><span>Vestir</span><span>el legado</span></h1><p>El idioma del caballo. Ropa con propósito, para el campo y para la ciudad.</p>' +
      '<div class="bts"><a class="qr-bt qr-b1" href="' + esc(Q.hombre.url) + '">Hombre</a><a class="qr-bt qr-b2" href="' + esc(Q.mujer.url) + '">Mujer</a></div></div>' +
      '<div class="pg">' + S.map(function (u, i) { return '<i' + (i ? '' : ' class="on"') + '></i>'; }).join('') + '</div></section>';
    // Valores
    var vv = (Q.valores || []).map(function (v) { return '<span>' + esc(v) + '</span><i>✦</i>'; }).join('');
    h += '<div class="qr-va"><div class="tr">' + vv + vv + vv + vv + '</div></div>';
    // Pelajes
    h += '<section class="qr-s qr-pe"><div class="qr-in">' + ETQ('Las camperas') + '<h2 class="qr-rv qr-fu">Cada campera lleva<br>el nombre de <em>un pelaje</em></h2>' +
      '<p class="ld qr-rv">En el campo, al caballo se lo conoce por su pelaje. Las camperas QUIRON llevan esos nombres.</p><div class="ls">' +
      (Q.pelajes || []).map(function (x, i) {
        return '<a class="it qr-rv" data-p="' + esc(x.producto) + '" href="' + esc(x.producto) + '" style="transition-delay:' + (i * 120) + 'ms"><div class="f"><span class="ld2"></span></div>' +
          '<div class="bx"><div class="sw" style="background:' + x.tono + '"></div><div class="tt"><small>Pelaje</small><h3>' + esc(x.nombre) + '</h3></div></div>' +
          '<p>' + esc(x.linea) + '</p><div class="pf"><b class="pr">&nbsp;</b><span class="ver">Ver campera ' + IC.fl + '</span></div></a>';
      }).join('') + '</div></div></section>';
    // Manifiesto
    // Rituales de campo: su video de Instagram
    h += '<section class="qr-s os qr-dk qr-ri"><div class="qr-in"><div class="vd qr-rv"><video src="' + M('rituales.mp4') + '" poster="' + M('rituales.jpg') + '" muted loop playsinline autoplay preload="metadata"></video><span class="tg">' + IC.ig + ' Del Instagram de QUIRON</span></div>' +
      '<div class="tx">' + ETQ('Rituales de campo') + '<h2 class="qr-rv qr-fu">Cada jornada comienza mucho antes de <em>salir a caballo</em></h2>' +
      '<p class="ld qr-rv">En el ensillado, el oficio y la tradición se encuentran.</p>' +
      '<a class="qr-bt qr-b1 qr-rv" href="' + esc(Q.igReel || Q.instagram) + '" target="_blank" rel="noopener">' + IC.ig + ' Ver en Instagram</a></div></div></section>';
    h += '<section class="qr-s os qr-mf"><div class="qr-in">' + ETQ('Por qué QUIRON') + '<blockquote class="qr-rv"><span class="q">“</span>La ropa con propósito dura.</blockquote>' +
      '<p class="ld qr-rv">Cada corte, cada costura, cada detalle en una prenda QUIRON deriva de la funcionalidad original de la vestimenta de campo, estilizada para quien también habita la ciudad. No es moda efímera.</p>' +
      '<div class="pal">' + ['Días largos', 'el crepitar del fuego', 'el sabor del mate', 'el relincho del caballo'].map(function (t, i) { return '<span class="qr-rv" style="transition-delay:' + (i * 160) + 'ms">' + esc(t) + '</span>'; }).join('') + '</div></div></section>';
    // Destacados
    h += '<section class="qr-s qr-de"><div class="qr-in"><div class="hd">' + ETQ('La colección') + '<a class="qr-ln" href="/productos/">Ver todo ' + IC.fl + '</a></div><h2 class="qr-rv qr-fu">Remeras, chombas <em>y boinas</em></h2>' +
      '<p class="ld qr-rv">Con el logo QUIRON bordado en el pecho.</p><div class="qr-g"></div></div></section>';
    // Hombre / Mujer
    // Regalos (de su posteo de Navidad)
    h += '<section class="qr-rg"><div class="f qr-rv"><img src="' + M('regala.jpg') + '" alt="Campera QUIRON" loading="lazy"></div><div class="t qr-rv">' + ETQ('Esta Navidad') + '<h2 class="qr-fu">Regalá algo que <em>realmente se use</em></h2>' +
      '<p>Remeras, chombas, boinas y camperas con la identidad de QUIRON.</p><div class="bts"><a class="qr-bt qr-b3" href="/productos/">Ver regalos ' + IC.fl + '</a></div></div></section>';
    h += '<section class="qr-hm"><a class="c qr-rv" data-p="' + esc(Q.hombre.producto) + '" href="' + esc(Q.hombre.url) + '"><div class="f"></div><div class="t"><small>Colección</small><h3>Hombre</h3><span>Camperas · Boinas · Remeras · Chombas ' + IC.fl + '</span></div></a>' +
      '<a class="c qr-rv" data-p="' + esc(Q.mujer.producto) + '" href="' + esc(Q.mujer.url) + '" style="transition-delay:120ms"><div class="f"></div><div class="t"><small>Colección</small><h3>Mujer</h3><span>Camperas · Boinas · Remeras ' + IC.fl + '</span></div></a></section>';
    // El centauro
    h += '<section class="qr-s bo qr-ce"><div class="qr-in"><svg class="cz" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" stroke-width=".6" stroke-dasharray="2 5"/></svg>' +
      ETQ('El nombre') + '<h2 class="qr-rv qr-fu">Quirón, <em>el centauro</em></h2>' +
      '<p class="ld qr-rv">QUIRON tiene su origen en la mitología griega: el nombre de un centauro, la representación misma de la unión entre el hombre y el caballo.</p>' +
      '<p class="ld qr-rv">Diferentes culturas, un mismo idioma. Un estilo de vida que se comparte y se transmite de generación en generación.</p>' +
      '<a class="qr-bt qr-b1 qr-rv" href="/quienes-somos/">Nuestra historia ' + IC.fl + '</a></div></section>';
    // Compra tranquila
    // Costumbres: galería de su Instagram
    var GAL = [['mate.jpg', 'Mate'], ['legado.jpg', 'Vestir el legado'], ['costumbres.jpg', 'Riendas'], ['chomba.jpg', 'Chombas QUIRON'], ['boina-navidad.jpg', 'Boinas QUIRON']];
    h += '<section class="qr-s qr-ig"><div class="qr-in">' + ETQ('@quiron_ok') + '<h2 class="qr-rv qr-fu">Hay costumbres que <em>nunca pasan de moda</em></h2>' +
      '<p class="ld qr-rv">Compartir un mate. Madrugar. Respetar la tierra. Valorar la palabra.</p><div class="gl">' +
      GAL.map(function (g, i) { return '<a class="qr-rv" style="transition-delay:' + ((i % 3) * 90) + 'ms" href="' + esc(Q.instagram) + '" target="_blank" rel="noopener"><img src="' + M(g[0]) + '" alt="' + esc(g[1]) + '" loading="lazy"><i>' + IC.ig + '</i></a>'; }).join('') +
      '</div><a class="qr-bt qr-b4 qr-rv qr-sg" href="' + esc(Q.instagram) + '" target="_blank" rel="noopener">' + IC.ig + ' Seguinos en Instagram</a></div></section>';
    var BEN = [[IC.ar, 'Fabricada en Argentina', 'Diseño y confección nacional'], [IC.cu, '3 cuotas sin interés', 'Con tarjeta de crédito'], [IC.ca, 'Envíos a todo el país', 'Te lo llevamos hasta donde estés'], [IC.cb, 'Cambios en 30 días', 'Sin uso y con etiquetas']];
    h += '<section class="qr-s c2 qr-be"><div class="qr-in"><div class="g">' + BEN.map(function (b, i) { return '<div class="c qr-rv" style="transition-delay:' + (i * 90) + 'ms"><span class="ic">' + b[0] + '</span><b>' + b[1] + '</b><small>' + b[2] + '</small></div>'; }).join('') + '</div>' +
      '<div class="wa qr-rv"><div><h3>¿Dudas con tu talle?</h3><p>Escribinos y te asesoramos antes de comprar.</p></div><a class="qr-bt qr-bw" href="' + wa('Hola QUIRON! Tengo una consulta') + '" target="_blank" rel="noopener">' + IC.wa + ' WhatsApp</a></div></div></section>';

    var w = document.createElement('div'); w.className = 'qr qr-home'; w.innerHTML = h;
    cont.parentNode.insertBefore(w, cont);

    css('qr-home-css',
      // Portada
      '.qr-he{position:relative;height:calc(100svh - 230px);min-height:540px;max-height:860px;overflow:hidden;background:#140c0a;color:' + CR + '}' +
      '.qr-he .sl{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.08);transition:opacity 1.6s ease,transform 7s linear}.qr-he .sl.on{opacity:1;transform:scale(1)}' +
      '.qr-he .vel{position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,10,8,.35) 0%,rgba(20,10,8,.15) 35%,rgba(43,9,17,.92) 100%)}.qr-fg{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none}' +
      '@media(min-width:768px){.qr-he{height:calc(100vh - 150px)}.qr-he .tx{padding-bottom:72px!important}}.qr-he .tx{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:0 24px 48px;max-width:1180px;margin:0 auto}' +
      
      '.qr-he h1{margin:14px 0 14px;font-size:clamp(46px,14vw,104px)!important;line-height:.92!important;color:' + CR + '!important}.qr-he h1 span{display:block;animation:qrIn 1.2s cubic-bezier(.2,.8,.2,1) both}.qr-he h1 span+span{animation-delay:.18s;color:' + OR + '}' +
      '.qr-he .qr-ch{background:rgba(20,10,8,.62);padding:9px 12px;color:#e2c48f!important;animation:qrIn 1.2s .1s both}.qr-he .qr-ch .qr-hr{color:#e2c48f}.qr-he h1,.qr-he p{text-shadow:0 2px 18px rgba(0,0,0,.45)}' +
      '.qr-he p{margin:0 0 26px;max-width:420px;font:400 16px/1.55 ' + BF + ';color:rgba(239,232,220,.85);animation:qrIn 1.2s .35s both}.qr-he .bts{display:flex;gap:10px;flex-wrap:wrap;animation:qrIn 1.2s .5s both}.qr-he .bts a{flex:1;min-width:140px;max-width:220px}' +
      '@keyframes qrIn{from{opacity:0;transform:translateY(26px)}}' +
      '.qr-he .pg{position:absolute;z-index:2;right:22px;top:22px;display:flex;flex-direction:column;gap:6px}.qr-he .pg i{width:3px;height:22px;background:rgba(239,232,220,.35)}.qr-he .pg i.on{background:' + OR + '}' +
      // Valores
      '.qr-va{background:' + BO + ';color:' + CR + ';overflow:hidden;white-space:nowrap;padding:18px 0;border-top:1px solid rgba(195,154,92,.35);border-bottom:1px solid rgba(195,154,92,.35)}' +
      '.qr-va .tr{display:inline-flex;align-items:center;gap:26px;animation:qrMq 40s linear infinite}.qr-va span{font:600 19px/1 ' + TF + ';letter-spacing:.12em}.qr-va i{font-style:normal;color:' + OR + ';font-size:12px}' +
      // Pelajes
      '.qr-pe .ls{display:grid;gap:18px}@media(min-width:900px){.qr-pe .ls{grid-template-columns:repeat(3,1fr);gap:24px}}' +
      '.qr-pe .it{display:block;background:#fff;color:' + TX + '!important;border:1px solid rgba(91,20,36,.14);padding:10px 10px 18px;transition:box-shadow .4s,transform .4s}.qr-pe .it:hover{box-shadow:0 24px 40px -24px rgba(58,12,23,.5);transform:translateY(-3px)}' +
      '.qr-pe .f{position:relative;aspect-ratio:4/5;overflow:hidden;background:' + CR2 + '}.qr-pe .f img{width:100%;height:100%;object-fit:cover}' +
      '.qr-pe .ld2,.qr-hm .f:empty{display:block;position:absolute;inset:0;background:linear-gradient(100deg,' + CR2 + ' 30%,#efe6d6 50%,' + CR2 + ' 70%) 0 0/200% 100%;animation:qrSk 1.4s linear infinite}@keyframes qrSk{to{background-position:-200% 0}}' +
      '.qr-pe .bx{display:flex;align-items:flex-end;gap:14px;margin:-34px 8px 0;position:relative;z-index:2}' +
      '.qr-pe .sw{flex:none;width:66px;height:66px;border-radius:50%;border:4px solid #fff;box-shadow:0 8px 18px -6px rgba(0,0,0,.45)}' +
      '.qr-pe .tt{padding-top:44px;min-width:0}.qr-pe .tt small{margin-bottom:5px;color:' + BO + '!important;font-size:10.5px!important}.qr-pe small{display:block;font:700 10px/1 ' + BF + ';letter-spacing:.3em;text-transform:uppercase;color:' + CU + '}.qr-pe h3{font-size:28px!important;line-height:1.1!important;color:' + BO + '}' +
      '.qr-pe .it p{margin:12px 8px 14px;font:italic 400 15px/1.55 ' + BF + ';color:' + GR + '}' +
      '.qr-pe .pf{display:flex;align-items:center;justify-content:space-between;margin:0 8px;padding-top:14px;border-top:1px solid rgba(91,20,36,.12)}.qr-pe .pr{font:700 18px/1 ' + BF + ';color:' + BO + '}' +
      '.qr-pe .ver{display:inline-flex;align-items:center;gap:8px;font:700 11px/1 ' + BF + ';letter-spacing:.2em;text-transform:uppercase;color:' + TX + '}.qr-pe .ver svg{width:16px;height:16px}' +
      // Manifiesto
      '.qr-mf{overflow:hidden}.qr-mf blockquote{margin:22px 0 18px;font:600 clamp(34px,10vw,70px)/1.04 ' + TF + ';color:' + CR + ';position:relative}.qr-mf blockquote{padding-top:40px}.qr-mf .q{position:absolute;left:-4px;top:-6px;font-size:110px;color:' + OR + ';opacity:.35;line-height:1}' +
      '.qr-mf .pal{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}.qr-mf .pal span{padding:11px 16px;border:1px solid rgba(195,154,92,.45);font:italic 400 15px/1 ' + BF + ';color:' + CR + '}' +
      // Destacados
      '.qr-de .hd{display:flex;align-items:center;justify-content:space-between}.qr-ln{display:inline-flex;align-items:center;gap:8px;font:700 11px/1 ' + BF + ';letter-spacing:.2em;text-transform:uppercase;color:' + BO + '!important;border-bottom:1px solid ' + BO + ';padding-bottom:5px}.qr-ln svg{width:15px;height:15px}' +
      // Hombre / Mujer
      '.qr-hm{display:grid;grid-template-columns:1fr;gap:4px;background:' + CR + '}@media(min-width:700px){.qr-hm{grid-template-columns:1fr 1fr}}' +
      '.qr-hm .c{position:relative;display:block;height:min(78vh,640px);overflow:hidden;color:' + CR + '!important}.qr-hm .f{position:absolute;inset:0}.qr-hm .f img{width:100%;height:100%;object-fit:cover;transition:transform 1.6s cubic-bezier(.2,.8,.2,1)}.qr-hm .c:hover img{transform:scale(1.05)}' +
      '.qr-hm .c:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(43,9,17,.88))}.qr-hm .t{position:absolute;left:24px;right:24px;bottom:28px;z-index:2}' +
      '.qr-hm small{display:inline-block;font:700 12px/1 ' + BF + ';letter-spacing:.28em;text-transform:uppercase;color:#e2c48f;background:rgba(20,10,8,.55);padding:7px 10px}.qr-hm h3{margin:8px 0 10px;font-size:clamp(40px,12vw,64px)!important;line-height:1!important;color:' + CR + '!important}' +
      '.qr-hm span{display:inline-flex;align-items:center;gap:8px;font:500 13px/1.3 ' + BF + ';letter-spacing:.06em}.qr-hm span svg{width:16px;height:16px}' +
      // Centauro
      '.qr-ce{overflow:hidden}.qr-ce .cz{position:absolute;right:-90px;top:-60px;width:340px;height:340px;color:rgba(195,154,92,.35);animation:qrGi 60s linear infinite}@keyframes qrGi{to{transform:rotate(360deg)}}' +
      '.qr-ce .qr-bt{margin-top:8px}.qr-ce .qr-in{position:relative}' +
      // Rituales
      '.qr-ri .qr-in{display:grid;gap:30px;align-items:center}@media(min-width:900px){.qr-ri .qr-in{grid-template-columns:420px 1fr;gap:70px}}' +
      '.qr-ri .vd{position:relative;aspect-ratio:9/16;max-height:78vh;margin:0 auto;width:100%;max-width:420px;overflow:hidden;border:1px solid rgba(195,154,92,.45);box-shadow:0 30px 60px -30px rgba(0,0,0,.8)}.qr-ri video{width:100%;height:100%;object-fit:cover;display:block}' +
      '.qr-ri .tg{position:absolute;left:12px;top:12px;display:inline-flex;align-items:center;gap:7px;padding:8px 11px;background:rgba(20,10,8,.72);color:' + CR + ';font:700 10.5px/1 ' + BF + ';letter-spacing:.14em;text-transform:uppercase}.qr-ri .tg svg{width:14px;height:14px}' +
      '.qr-ri .qr-bt svg{width:18px;height:18px}' +
      '.qr-rg{display:grid;background:' + CR2 + '}@media(min-width:900px){.qr-rg{grid-template-columns:1fr 1fr;align-items:center}}.qr-rg .f{aspect-ratio:4/5;overflow:hidden;max-height:760px}.qr-rg .f img{width:100%;height:100%;object-fit:cover}' +
      '.qr-rg .t{padding:44px 22px 54px}@media(min-width:900px){.qr-rg .t{padding:60px}}.qr-rg h2{margin:16px 0 12px;font-size:clamp(30px,8.6vw,50px)!important;line-height:1.05!important;color:' + TX + '}.qr-rg h2 em{font-style:normal;color:' + BO + '}' +
      '.qr-rg p{margin:0 0 24px;font:400 16px/1.6 ' + BF + ';color:' + GR + '}' +
      '.qr-ig .gl{display:grid;grid-template-columns:1fr 1fr;gap:6px}@media(min-width:900px){.qr-ig .gl{grid-template-columns:repeat(3,1fr);gap:10px}}' +
      '.qr-ig .gl a{position:relative;display:block;aspect-ratio:1;overflow:hidden;background:' + CR2 + '}.qr-ig .gl a:first-child{grid-row:span 2;aspect-ratio:auto}.qr-ig .gl img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s}.qr-ig .gl a:hover img{transform:scale(1.06)}' +
      '.qr-ig .gl i{position:absolute;right:8px;bottom:8px;width:30px;height:30px;border-radius:50%;background:rgba(58,12,23,.8);color:' + CR + ';display:flex;align-items:center;justify-content:center}.qr-ig .gl i svg{width:15px;height:15px}' +
      '.qr-sg{margin-top:22px;width:100%}.qr-sg svg{width:18px;height:18px}@media(min-width:900px){.qr-sg{width:auto}}' +
      // Compra tranquila
      '.qr-be .g{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(min-width:900px){.qr-be .g{grid-template-columns:repeat(4,1fr)}}' +
      '.qr-be .c{background:' + CR + ';border:1px solid rgba(91,20,36,.14);padding:20px 16px}.qr-be .ic{display:flex;width:42px;height:42px;border-radius:50%;background:' + BO + ';color:' + CR + ';align-items:center;justify-content:center;margin-bottom:14px}.qr-be .ic svg{width:21px;height:21px}' +
      '.qr-be b{display:block;font:600 14.5px/1.25 ' + TF + ';color:' + TX + '}.qr-be small{display:block;margin-top:6px;font:400 13px/1.4 ' + BF + ';color:' + GR + '}' +
      '.qr-be .wa{margin-top:14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;background:' + BO2 + ';color:' + CR + ';padding:24px 20px}.qr-be .wa h3{font-size:22px!important;color:' + CR + '}.qr-be .wa p{margin:6px 0 0;font:400 14.5px/1.5 ' + BF + ';color:rgba(239,232,220,.75)}'
    );

    // Carrusel de portada
    var sl = $$('.qr-he .sl', w), pg = $$('.qr-he .pg i', w), k = 0;
    if (sl.length > 1) setInterval(function () { sl[k].classList.remove('on'); pg[k].classList.remove('on'); k = (k + 1) % sl.length; sl[k].classList.add('on'); pg[k].classList.add('on'); }, 5200);
    fogon($('.qr-fg', w));
    // Fotos y precios reales de su catálogo
    $$('[data-p]', w).forEach(function (el) {
      unProducto(el.getAttribute('data-p')).then(function (p) {
        if (!p) return;
        var f = $('.f', el); if (f && p.foto) f.innerHTML = '<img src="' + esc(p.foto) + '" alt="' + esc(p.nombre) + '">';
        var pr = $('.pr', el); if (pr && p.precio) pr.textContent = p.precio;
      });
    });
    leer().then(function (ps) {
      // primero uno de cada modelo (remera, chomba, cada boina) y después los otros colores
      var nombres = {}, uno = [], otros = [];
      ps.filter(function (p) { return !/campera/i.test(p.nombre) && p.foto; }).forEach(function (p) { (nombres[p.nombre] ? otros : uno).push(p); nombres[p.nombre] = 1; });
      var resto = uno.concat(otros).slice(0, 8);
      var g = $('.qr-de .qr-g', w); g.innerHTML = resto.map(tarjeta).join(''); revelar(g);
    });
    revelar(w);
  }

  // Chispas del fogón subiendo sobre la portada
  function fogon(cv) {
    if (!cv || reduce) return;
    var cx = cv.getContext('2d'), W, H, dpr = Math.min(2, devicePixelRatio || 1), Ps = [], vis = true;
    var med = function () { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    med(); addEventListener('resize', med);
    var nueva = function (y) { return { x: Math.random() * W, y: y == null ? H + Math.random() * 40 : y, r: .6 + Math.random() * 1.8, v: .35 + Math.random() * .9, o: Math.random() * 6.28, a: .4 + Math.random() * .6, h: 22 + Math.random() * 18 }; };
    for (var i = 0; i < 46; i++) Ps.push(nueva(Math.random() * H));
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }).observe(cv);
    (function loop(t) {
      requestAnimationFrame(loop); if (!vis) return;
      cx.clearRect(0, 0, W, H); cx.globalCompositeOperation = 'lighter';
      Ps.forEach(function (p, i) {
        p.y -= p.v; p.x += Math.sin(t / 900 + p.o) * .45;
        var vida = Math.max(0, Math.min(1, p.y / H)), al = p.a * vida * (.7 + .3 * Math.sin(t / 160 + p.o * 4));
        if (p.y < -10 || al <= .01) { Ps[i] = nueva(); return; }
        var g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, 'hsla(' + p.h + ',100%,70%,' + al + ')'); g.addColorStop(1, 'hsla(' + p.h + ',100%,50%,0)');
        cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, p.r * 4, 0, 6.283); cx.fill();
      });
      cx.globalCompositeOperation = 'source-over';
    })(0);
  }

  /* ================= FICHA DE PRODUCTO ================= */
  function ficha() {
    var info = $('[data-store^="product-info"]'); if (!info || $('.qr-fi')) return;
    var nombre = ($('h1', info) || {}).textContent || '';
    var desc = ($('[data-store="product-description"], .product-description') || {}).innerText || '';
    var cuotas = (($('.js-max-installments-container, .js-installments', info) || {}).innerText || '').trim();
    var pel = (Q.pelajes || []).filter(function (x) { return new RegExp(x.nombre.replace(/o$/, '[oa]'), 'i').test(nombre); })[0];
    var esCampera = /campera/i.test(nombre), argentina = /argentina/i.test(desc), garantia = /garant[ií]a/i.test(desc);
    // Materiales, si la descripción los trae
    var mats = []; desc.split('\n').forEach(function (l) { var m = l.match(/^\s*(Exterior|Interior|Hombros[^:]*|Cuello[^:]*|Material[^:]*|Tela[^:]*)\s*:\s*(.+)$/i); if (m) mats.push([m[1].trim(), m[2].trim()]); });
    var h = '';
    if (pel) h += '<div class="qr-fp qr-rv"><div class="sw" style="background:' + pel.tono + '"></div><div><small>El pelaje que le da nombre</small><h3>' + esc(pel.nombre) + '</h3><p>' + esc(pel.linea) + '</p></div></div>';
    h += '<div class="qr-fb qr-rv">' + [
      cuotas ? [IC.cu, esc(cuotas), 'Con tarjeta de crédito'] : null,
      [IC.ca, 'Envíos a todo el país', 'Calculá el costo con tu código postal'],
      [IC.cb, 'Cambios dentro de los 30 días', 'Sin uso, en perfecto estado y con etiquetas'],
      argentina ? [IC.ar, 'Fabricada en Argentina', garantia ? 'Garantía incluida' : ''] : null
    ].filter(Boolean).map(function (b) { return '<div class="r"><span class="ic">' + b[0] + '</span><div><b>' + b[1] + '</b>' + (b[2] ? '<small>' + b[2] + '</small>' : '') + '</div></div>'; }).join('') + '</div>';
    if (mats.length) h += '<div class="qr-fm qr-rv"><div class="qr-eb">' + HERR + '<span>Materiales</span></div><dl>' + mats.map(function (m) { return '<div><dt>' + esc(m[0]) + '</dt><dd>' + esc(m[1]) + '</dd></div>'; }).join('') + '</dl></div>';
    h += '<div class="qr-fc qr-rv"><video src="' + M('rituales.mp4') + '" muted loop playsinline autoplay preload="metadata"></video><div class="qr-eb" style="color:' + OR + '">' + HERR + '<span>Del campo a la ciudad</span></div><h3>La ropa con propósito dura</h3>' +
      '<p>Cada detalle de una prenda QUIRON deriva de la funcionalidad original de la vestimenta de campo, estilizada para quien también habita la ciudad.</p></div>';
    var FAQ = [
      ['¿Puedo cambiarla?', 'Sí. Tenés 30 días corridos desde que la recibís. Tiene que estar sin uso, en perfecto estado y con sus etiquetas. Los envíos por cambio de talle o color corren por tu cuenta.'],
      ['¿Hacen envíos?', 'Sí, a todo el país. Ingresá tu código postal más arriba y ves el costo y las opciones.'],
      ['¿Qué talle elijo?', 'Si tenés dudas, escribinos por WhatsApp antes de comprar y te ayudamos a elegir.']
    ];
    if (esCampera) FAQ.splice(2, 0, ['¿Para qué clima es?', (desc.match(/(Ideal para[^.\n]*\.|La compañera perfecta para[^.\n]*\.|Entretiempo[^.\n]*\.)/i) || ['Consultanos por WhatsApp y te contamos.'])[0]]);
    h += '<div class="qr-fq qr-rv"><div class="qr-eb">' + HERR + '<span>Preguntas</span></div>' + FAQ.map(function (f, i) { return '<details' + (i ? '' : ' open') + '><summary>' + esc(f[0]) + '<i></i></summary><p>' + esc(f[1]) + '</p></details>'; }).join('') + '</div>';
    h += '<a class="qr-bt qr-bw qr-fw qr-rv" href="' + wa('Hola QUIRON! Tengo una consulta sobre ' + nombre.trim()) + '" target="_blank" rel="noopener">' + IC.wa + ' Consultar por WhatsApp</a>';
    var w = document.createElement('div'); w.className = 'qr qr-fi'; w.innerHTML = h;
    var form = $('form[data-store^="product-form"], .js-product-form', info);
    var desE = $('[data-store="product-description"], .product-description', info);
    (desE ? desE.parentNode : info).insertBefore(w, desE || null);

    css('qr-fi-css',
      '.template-product #single-product{background:' + CR + '}.template-product [data-store^="product-info"] h1{font-family:' + TF + '!important;font-weight:600!important;font-size:30px!important;line-height:1.12!important;color:' + TX + '!important;letter-spacing:.02em!important}' +
      '.template-product .js-price-display{font-family:' + BF + '!important;font-weight:700!important;color:' + BO + '!important;font-size:26px!important}' +
      '.template-product .js-addtocart,.template-product input[type=submit].btn-primary{background:' + BO + '!important;border-color:' + BO + '!important;color:' + CR + '!important;font:700 13px/1 ' + BF + '!important;letter-spacing:.22em!important;text-transform:uppercase!important;min-height:54px!important;border-radius:2px!important}' +
      '.template-product .btn-variant{border-radius:2px!important;border-color:rgba(91,20,36,.3)!important;font-family:' + BF + '!important}.template-product .btn-variant.selected,.template-product .btn-variant-active{background:' + BO + '!important;border-color:' + BO + '!important;color:' + CR + '!important}' +
      '.template-product .btn-variant.selected *,.template-product .btn-variant-active *{color:' + CR + '!important}' +
      '.template-product [data-store="product-description"],.template-product .product-description{font:400 15px/1.65 ' + BF + '!important;color:' + GR + '!important}' +
      '.qr-fi{margin:22px 0 10px;display:flex;flex-direction:column;gap:14px}' +
      '.qr-fp{display:flex;gap:16px;align-items:center;background:#fff;border:1px solid rgba(91,20,36,.14);padding:18px}.qr-fp .sw{flex:none;width:64px;height:64px;border-radius:50%;box-shadow:0 0 0 4px #fff,0 0 0 5px rgba(91,20,36,.2)}' +
      '.qr-fp small{font:700 10.5px/1.2 ' + BF + ';letter-spacing:.22em;text-transform:uppercase;color:' + BO + '}.qr-fp h3{margin:6px 0 4px;font-size:24px!important;color:' + BO + '}.qr-fp p{margin:0;font:italic 400 14.5px/1.5 ' + BF + ';color:' + GR + '}' +
      '.qr-fb{background:#fff;border:1px solid rgba(91,20,36,.14);padding:4px 16px}.qr-fb .r{display:flex;gap:14px;align-items:center;padding:14px 0}.qr-fb .r+.r{border-top:1px solid rgba(91,20,36,.1)}' +
      '.qr-fb .ic{flex:none;display:flex;width:38px;height:38px;border-radius:50%;background:' + CR + ';color:' + BO + ';align-items:center;justify-content:center}.qr-fb .ic svg{width:19px;height:19px}' +
      '.qr-fb b{display:block;font:700 14px/1.3 ' + BF + ';color:' + TX + '}.qr-fb small{display:block;margin-top:3px;font:400 12.5px/1.35 ' + BF + ';color:' + GR + '}' +
      '.qr-fm{background:' + CR2 + ';padding:18px}.qr-fm dl{margin:14px 0 0}.qr-fm dl div{display:flex;justify-content:space-between;gap:14px;padding:11px 0;border-top:1px dashed rgba(91,20,36,.25)}.qr-fm dt{font:700 12px/1.3 ' + BF + ';letter-spacing:.12em;text-transform:uppercase;color:' + BO + '}.qr-fm dd{margin:0;text-align:right;font:400 14px/1.4 ' + BF + ';color:' + TX + '}' +
      '.qr-fc{position:relative;overflow:hidden;background:' + BO2 + ';color:' + CR + ';padding:170px 20px 24px;isolation:isolate}.qr-fc video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}.qr-fc:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(26,8,12,.15) 0%,rgba(43,9,17,.88) 55%,rgba(43,9,17,.96) 100%)}.qr-fc h3{margin:12px 0 8px;font-size:24px!important;color:' + CR + '!important}.qr-fc p{margin:0;font:400 14.5px/1.6 ' + BF + ';color:rgba(239,232,220,.8)}' +
      '.qr-fq{background:#fff;border:1px solid rgba(91,20,36,.14);padding:18px 18px 6px}.qr-fq details{border-top:1px solid rgba(91,20,36,.12)}.qr-fq details:first-of-type{margin-top:12px}' +
      '.qr-fq summary{list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:15px 0;cursor:pointer;font:600 15px/1.3 ' + TF + ';color:' + TX + '}.qr-fq summary::-webkit-details-marker{display:none}' +
      '.qr-fq summary i{flex:none;width:12px;height:12px;position:relative}.qr-fq summary i:before,.qr-fq summary i:after{content:"";position:absolute;left:0;top:5px;width:12px;height:2px;background:' + BO + ';transition:transform .3s}.qr-fq summary i:after{transform:rotate(90deg)}.qr-fq details[open] summary i:after{transform:none}' +
      '.qr-fq p{margin:0 0 15px;font:400 14.5px/1.6 ' + BF + ';color:' + GR + '}.qr-fw{width:100%}' +
      '.template-product .breadcrumbs,.template-product .breadcrumbs a,.template-product .breadcrumb,.template-product .crumb,.template-product .breadcrumbs *{color:' + GR + '!important}.template-product .form-label,.template-product label,.template-product .js-accordion-toggle,.template-product .js-accordion-toggle *{color:' + TX + '!important}.template-product .js-max-installments-container,.template-product .js-max-installments-container *{color:' + GR + '!important}' +
      '#related-products{background:' + CR2 + '!important}#related-products h2{font-family:' + TF + '!important;color:' + BO + '!important;letter-spacing:.06em!important}'
    );
    // el video arranca después del título del reel, para que no se cruce con el texto
    var fv = $('.qr-fc video', w); if (fv) { var sal = function () { if (fv.currentTime < 7) fv.currentTime = 7; }; fv.addEventListener('loadedmetadata', sal); fv.addEventListener('timeupdate', sal); }
    revelar(w);
  }

  /* ================= PIE ================= */
  function pie() {
    var f = $('footer.js-footer'); if (!f || $('.qr-pie')) return;
    var h = '<div class="qr qr-pie"><div class="qr-in"><div class="tp"><span class="em">' + HERR + '</span><p>El idioma del caballo.<br>Hecho en Argentina desde 2026.</p></div>' +
      '<div class="ct"><a href="' + wa('Hola QUIRON!') + '" target="_blank" rel="noopener">' + IC.wa + ' +54 9 11 7252-1262</a>' + (Q.email ? '<a href="mailto:' + esc(Q.email) + '">' + IC.ma + ' ' + esc(Q.email) + '</a>' : '') +
      (Q.instagram ? '<a href="' + esc(Q.instagram) + '" target="_blank" rel="noopener">' + IC.ig + ' @quiron_ok</a>' : '') + '</div>' +
      '<div class="wm" aria-hidden="true">QUIRON</div><div class="lm">Vestir el legado</div></div></div>';
    f.insertAdjacentHTML('afterbegin', h);
    // La palabra QUIRON ocupa justo el ancho, en celu y en compu
    var wm = $('.qr-pie .wm'), ajustar = function () { if (!wm || !wm.parentNode.clientWidth) return; wm.style.fontSize = '100px'; wm.style.fontSize = Math.min(320, 100 * wm.parentNode.clientWidth / wm.scrollWidth) + 'px'; };
    ajustar(); addEventListener('resize', ajustar); if (document.fonts) { document.fonts.ready.then(ajustar); document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', ajustar); }
    var nA = 0, iA = setInterval(function () { ajustar(); if (++nA > 20) clearInterval(iA); }, 500);
    css('qr-pie-css',
      'footer.js-footer,footer.js-footer .footer-legal{background:' + BO2 + '!important}footer.js-footer .footer-legal{border-top:1px solid rgba(239,232,220,.14)}footer.js-footer{color:' + CR + '!important;padding-top:0!important}footer.js-footer *{color:' + CR + '!important;border-color:rgba(239,232,220,.18)!important}footer.js-footer svg{fill:' + CR + '!important}' +
      'footer.js-footer .footer-payments-shipping-logos img{background:#fff;border-radius:3px}footer.js-footer input{background:transparent!important}' +
      '.qr-pie{padding:56px 22px 10px;border-bottom:1px solid rgba(195,154,92,.3);margin-bottom:34px;overflow:hidden}.qr-pie .tp{display:flex;align-items:center;gap:16px}.qr-pie .em{flex:none;display:flex;width:60px;height:60px;border-radius:50%;border:1px solid ' + OR + ';align-items:center;justify-content:center}.qr-pie .em svg{width:30px;height:30px;color:' + OR + '!important}' +
      '.qr-pie .tp p{margin:0;font:400 14.5px/1.5 ' + BF + '}.qr-pie .ct{display:flex;flex-direction:column;gap:12px;margin:26px 0}.qr-pie .ct a{display:inline-flex;align-items:center;gap:10px;font:500 14.5px/1 ' + BF + '}.qr-pie .ct svg{width:19px;height:19px;color:' + OR + '!important}' +
      '.qr-pie .wm{font:700 100px/.82 ' + TF + ';letter-spacing:.02em;color:#7d2539!important;-webkit-text-stroke:1px rgba(195,154,92,.85);margin:10px 0 0;white-space:nowrap;display:inline-block}.qr-pie .lm{display:block}' +
      '.qr-pie .lm{margin:14px 0 16px;font:700 11px/1 ' + BF + ';letter-spacing:.42em;text-transform:uppercase;color:' + OR + '!important}'
    );
  }

  /* ================= CARRITO ================= */
  function carrito() {
    var m = $('#modal-cart'); if (!m) return;
    css('qr-cart-css',
      '#modal-cart{background:' + CR + '!important}#modal-cart .modal-header{background:' + BO + '!important;color:' + CR + '!important;font:600 19px/1 ' + TF + '!important;letter-spacing:.06em!important;padding:20px!important;border:0!important}' +
      '#modal-cart .modal-header svg{fill:' + CR + '!important;color:' + CR + '!important}' +
      '#modal-cart .cart-item{background:#fff;border:1px solid rgba(91,20,36,.14);padding:12px 8px!important;margin:12px 0 0!important}#modal-cart .cart-item img{border:1px solid rgba(91,20,36,.12)}' +
      '#modal-cart .cart-item-name{font:600 14.5px/1.3 ' + TF + '!important;color:' + TX + '!important}#modal-cart .cart-item-subtotal,#modal-cart .js-cart-item-subtotal{color:' + BO + '!important;font-family:' + BF + '!important}' +
      '#modal-cart .form-quantity,#modal-cart .cart-item-quantity .form-control-container{border-color:rgba(91,20,36,.3)!important}#modal-cart .cart-item-delete svg{fill:' + BO + '!important}' +
      '#modal-cart .cart-subtotal,#modal-cart .cart-total{font-family:' + BF + '!important;color:' + TX + '!important}#modal-cart .cart-total{font-family:' + TF + '!important;font-weight:600!important;padding-top:12px;border-top:1px dashed rgba(91,20,36,.3)}#modal-cart .cart-total-price{color:' + BO + '!important}' +
      '#modal-cart .js-ajax-cart-submit .btn-primary,#modal-cart input.btn-primary,#modal-cart .btn-primary{background:' + BO + '!important;border-color:' + BO + '!important;color:' + CR + '!important;min-height:54px;border-radius:2px!important;font:700 13px/1 ' + BF + '!important;letter-spacing:.22em!important;text-transform:uppercase!important}' +
      '#modal-cart .btn-primary:hover{background:' + BO2 + '!important}#modal-cart a.btn-link,#modal-cart .js-modal-close.btn-link{color:' + BO + '!important;text-decoration:underline!important}' +
      '#modal-cart .opacity-40,#modal-cart .opacity-50{opacity:1!important;color:' + GR + '!important}#modal-cart .js-toggle-shipping,#modal-cart .js-toggle-shipping *{color:' + TX + '!important}#modal-cart .js-toggle-shipping svg{fill:' + BO + '!important}#modal-cart .cart-subtotal *,#modal-cart .cart-shipping-costs-label{color:' + TX + '!important}' +
      '#modal-cart .js-toggle-shipping{background:#fff;border:1px solid rgba(91,20,36,.14);padding:4px 12px}' +
      '.qr-cb{margin:18px 0 8px;display:flex;flex-direction:column;gap:8px}.qr-cb .r{display:flex;gap:12px;align-items:center;background:#fff;border:1px solid rgba(91,20,36,.12);padding:11px 12px}' +
      '.qr-cb .ic{flex:none;display:flex;width:34px;height:34px;border-radius:50%;background:' + BO + ';color:' + CR + ';align-items:center;justify-content:center}.qr-cb .ic svg{width:17px;height:17px}' +
      '.qr-cb b{display:block;font:700 13.5px/1.3 ' + BF + ';color:' + TX + '}.qr-cb small{display:block;font:400 12px/1.35 ' + BF + ';color:' + GR + '}' +
      '.qr-cb .wa{display:flex;align-items:center;justify-content:center;gap:10px;min-height:48px;background:#1f7a46;color:#fff!important;font:700 12px/1 ' + BF + ';letter-spacing:.18em;text-transform:uppercase;text-decoration:none!important}.qr-cb .wa svg{width:18px;height:18px}' +
      '.qr-cb .fr{display:flex;align-items:center;gap:10px;justify-content:center;margin-top:6px;font:700 10.5px/1 ' + BF + ';letter-spacing:.3em;text-transform:uppercase;color:' + CU + '}.qr-cb .fr svg{width:18px;height:18px;color:' + OR + '}' +
      // Ventana de promo que abre la tienda al agregar
      '#js-cross-selling-modal{background:' + CR + '!important}#js-cross-selling-modal,#js-cross-selling-modal *{color:' + TX + '}#js-cross-selling-modal .price-compare{color:' + GR + '!important}#js-cross-selling-modal .js-price-display{color:' + BO + '!important}#js-cross-selling-modal .label,#js-cross-selling-modal [class*=label]{color:' + BO + '!important;font-weight:700!important}#js-cross-selling-modal .modal-header{font:600 17px/1 ' + TF + '!important;color:' + BO + '!important;letter-spacing:.06em!important}#js-cross-selling-modal .btn-primary,#js-cross-selling-modal .js-addtocart{background:' + BO + '!important;color:' + CR + '!important;border-color:' + BO + '!important;min-height:50px;border-radius:2px!important;letter-spacing:.2em!important}' +
      '.notification-cart,.notification-cart *{color:' + TX + '}.notification-cart{background:' + CR + '!important;border:1px solid rgba(91,20,36,.2)!important}.notification-cart .btn-primary{background:' + BO + '!important;color:' + CR + '!important;border-color:' + BO + '!important}'
    );
    var pon = function () {
      var body = $('.modal-body', m); if (!body || $('.qr-cb', m)) return;
      var d = document.createElement('div'); d.className = 'qr qr-cb js-visible-on-cart-filled';
      d.innerHTML = [[IC.cu, '3 cuotas sin interés', 'Con tarjeta de crédito'], [IC.cb, 'Cambios dentro de los 30 días', 'Sin uso y con etiquetas'], [IC.ca, 'Envíos a todo el país', 'Calculá el costo con tu código postal']]
        .map(function (b) { return '<div class="r"><span class="ic">' + b[0] + '</span><div><b>' + b[1] + '</b><small>' + b[2] + '</small></div></div>'; }).join('') +
        '<a class="wa" href="' + wa('Hola QUIRON! Tengo una consulta sobre mi compra') + '" target="_blank" rel="noopener">' + IC.wa + ' ¿Dudas? Escribinos</a><div class="fr">' + HERR + '<span>Vestir el legado</span></div>';
      body.appendChild(d);
    };
    pon(); new MutationObserver(pon).observe(m, { childList: true, subtree: true });
  }

  function cinta() {
    var hd = $('header.js-head-main'); if (!hd || $('.qr-ci')) return;
    var it = (Q.cinta || []).map(function (t) { return '<span>' + esc(t) + '</span><i>✦</i>'; }).join('');
    hd.insertAdjacentHTML('beforebegin', '<div class="qr-ci"><div class="tr">' + it + it + it + '</div></div>');
  }

  function iniciar() {
    cinta(); pie(); carrito();
    if (esHome) inicio();
    if (esProd) ficha();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
