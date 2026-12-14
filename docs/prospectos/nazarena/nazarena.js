/* Nevux · Nazarena Accesorios — capa propia de la tienda (lee NEVUX_CFG.nazarena)
   1) Identidad: cabecera celeste con tinta oscura, títulos Domine, contraste cuidado.
   2) Ficha mayorista: material, cuidados, cuánto podés ganar, cómo comprar por mayor, fallas y clientas.
   3) Edición Fiestas (solo entre navidad.desde y navidad.hasta): estética de joyería, con destellos,
      reflejo de luz sobre las fotos, estuche con lo más vendido y cuenta regresiva a Nochebuena. */
(function () {
  var N = (window.NEVUX_CFG || {}).nazarena; if (!N || window.__nzOk) return; window.__nzOk = 1;
  var TINTA = N.tinta || '#1a1030', CIRUELA = N.ciruela || '#24123d', FUCSIA = N.acento || '#ff00e5', CELESTE = N.cabecera || '#00c1ff',
    AGUA = N.fondo || '#eef9fa', ORO = '#e2c27a', ORO2 = '#b8923f';
  var TF = '"' + (N.titulos || 'Domine') + '",Georgia,serif', BF = '"' + (N.texto || 'Roboto') + '",Arial,sans-serif';
  var nav = N.navidad, ahora = Date.now();
  var esNav = !!nav && (!nav.desde || ahora >= new Date(nav.desde).getTime()) && (!nav.hasta || ahora <= new Date(nav.hasta).getTime());
  var esProd = /\/productos\/[^/]+/.test(location.pathname), esHome = /^\/?$/.test(location.pathname);
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var plata = function (n) { return '$' + Math.round(n).toLocaleString('es-AR'); };
  function css(id, s) { if (document.getElementById(id)) return; var e = document.createElement('style'); e.id = id; e.textContent = s; document.head.appendChild(e); }
  var f = document.createElement('link'); f.rel = 'stylesheet';
  f.href = 'https://fonts.googleapis.com/css2?family=Domine:wght@400;500;700&family=Roboto:wght@400;500;700&display=swap'; document.head.appendChild(f);

  /* ---------- 1) Identidad ---------- */
  css('nz-base',
    'header.nvx-hd,header.nvx-hd .head-main{background:' + CELESTE + '!important}' +
    'header.nvx-hd a,header.nvx-hd .nav-list-link,header.nvx-hd svg,header.nvx-hd .nvx-hd-n{color:' + TINTA + '!important;fill:' + TINTA + '!important}' +
    'body,.nvh-p,.nvh-faq-s details div{font-family:' + BF + '}' +
    '.nvh summary{font-family:' + BF + '!important;text-transform:none!important;font-weight:600!important;letter-spacing:0!important;font-size:16px!important}' +
    '.nvp h1,.nvh-hero h1{font-size:clamp(42px,12vw,64px)!important;line-height:1.02!important}.nvp .nz-ed{color:' + ORO + '}.nvp .nz-ed:before,.nvp .nz-ed:after{background:linear-gradient(90deg,transparent,' + ORO + ')}' +
    '.nvh-cats-t b{font-family:' + TF + '!important;text-transform:none!important;font-size:20px!important;letter-spacing:0!important}.nvh-cats-t small,.nvh-cats-t span{color:rgba(255,255,255,.88)!important}' +
    '.nvh-cats-t{display:grid!important;grid-template-columns:1fr 1fr!important;gap:12px!important}.nvh-cats-t>a{width:auto!important;aspect-ratio:4/5}' +
    // Detalles del collar: la línea y los puntos en el color de acento, sobre fondo claro
    '.nvh-pw-s{background:#fff!important}.nvh-pw-i b{font-family:' + TF + '!important;text-transform:none!important;font-size:18px!important}');
  function letra() {
    $$('h1,h2').forEach(function (h) { h.style.setProperty('font-family', TF, 'important'); h.style.setProperty('text-transform', 'none', 'important'); h.style.setProperty('letter-spacing', '-.01em', 'important'); h.style.setProperty('font-weight', '700', 'important'); });
  }

  // Detalles de la pieza: pines numerados sobre la foto y leyenda debajo (sin líneas que crucen la foto)
  function detalles() {
    var box = $('.nvh-pw'); if (!box || box.getAttribute('data-nz')) return;
    var items = $$('.nvh-pw-i', box).filter(function (x) { return x.querySelector('b'); }); if (!items.length) return;
    box.setAttribute('data-nz', '1');
    var leg = document.createElement('ol'); leg.className = 'nz-leg';
    items.sort(function (a, b) { return +a.getAttribute('data-i') - +b.getAttribute('data-i'); }).forEach(function (it, k) {
      var i = it.getAttribute('data-i'), pin = box.querySelector('.nvh-pw-p[data-i="' + i + '"]'); if (pin) pin.setAttribute('data-n', k + 1);
      var li = document.createElement('li'); li.setAttribute('data-n', k + 1); li.innerHTML = '<b>' + esc(it.querySelector('b').textContent) + '</b><span>' + esc((it.querySelector('p') || {}).textContent || '') + '</span>'; leg.appendChild(li);
    });
    $$('.nvh-pw-r', box).forEach(function (r) { r.style.display = 'none'; });
    box.appendChild(leg); box.classList.add('nz-pw');
  }
  css('nz-pw',
    '.nz-pw>svg{display:none!important}.nz-pw .nvh-pw-f{margin:18px 0 0;border-radius:20px;overflow:hidden;box-shadow:0 20px 40px -26px rgba(26,16,48,.6)}' +
    '.nz-pw .nvh-pw-p{width:30px;height:30px;margin:-15px 0 0 -15px;background:' + CIRUELA + ';border:2px solid #fff;display:grid;place-items:center}' +
    '.nz-pw .nvh-pw-p:after{content:attr(data-n);position:static;width:auto;height:auto;margin:0;background:none;color:#fff;font:700 13px/1 ' + TF + '}' +
    '.nz-leg{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:10px}' +
    '.nz-leg li{display:grid;grid-template-columns:30px 1fr;column-gap:12px;align-items:start;padding:12px 14px;border-radius:14px;background:' + AGUA + '}' +
    '.nz-leg li:before{content:attr(data-n);grid-row:span 2;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:' + CIRUELA + ';color:#fff;font:700 13px/1 ' + TF + '}' +
    '.nz-leg b{font:700 17px/1.2 ' + TF + ';color:' + TINTA + '}.nz-leg span{font:400 13.5px/1.4 ' + BF + ';color:#5b5270}' +
    '@media (min-width:768px){.nz-leg{grid-template-columns:repeat(3,1fr)}}');

  /* ---------- 2) Ficha mayorista ---------- */
  var IC = {
    capa: '<svg viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
    gota: '<svg viewBox="0 0 24 24"><path d="M12 3s6 7 6 11a6 6 0 01-12 0c0-4 6-11 6-11z"/><path d="M4 4l16 16"/></svg>',
    brillo: '<svg viewBox="0 0 24 24"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>',
    bolsa: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>',
    meta: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
    camion: '<svg viewBox="0 0 24 24"><path d="M2 6h12v10H2z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
    camara: '<svg viewBox="0 0 24 24"><path d="M4 7h4l2-2h4l2 2h4v12H4z"/><circle cx="12" cy="13" r="4"/></svg>',
    cambio: '<svg viewBox="0 0 24 24"><path d="M4 9h13l-3-3M20 15H7l3 3"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>'
  };
  function precio() {
    var e = $('.js-price-display, [data-store^="product-price"] .js-price-display, #price_display');
    var t = e ? e.textContent : ''; var n = parseFloat(t.replace(/[^\d,]/g, '').replace(',', '.'));
    return isFinite(n) && n > 0 ? n : 0;
  }
  function ficha() {
    if (!esProd || $('.nz-fi')) return;
    var desc = $('[data-store^="product-description"] .user-content, [data-store^="product-description"], .js-product-description');
    if (!desc) return;
    var texto = desc.textContent || '', titulo = ($('h1') || {}).textContent || '';
    var mm = texto.match(/Material\s*:\s*([^\n\r]+?)(?:\s{2,}|¿|$)/i); var material = mm ? mm[1].trim() : '';
    var fuente = (material + ' ' + titulo).toLowerCase();
    var tipo = /blanco|plata|plateado/.test(fuente) ? 'blanco' : /dorado|oro/.test(fuente) ? 'dorado' : /acero/.test(fuente) ? 'acero' : '';
    var M = N.ficha || {};
    var matTxt = tipo === 'dorado' ? 'Acero quirúrgico bañado en una capa de oro.' : tipo === 'blanco' ? 'Acero quirúrgico bañado en plata.' : 'Acero quirúrgico.';
    var p = precio(), fotos = (M.clientas || []);
    var h = '<div class="nz-fi">';
    // Material + cuidados
    h += '<section class="nz-b nz-cl"><div class="nz-eb">El material</div><h3>' + esc(material || (tipo === 'blanco' ? 'Acero blanco' : tipo === 'dorado' ? 'Acero dorado' : 'Acero quirúrgico')) + '</h3><p class="nz-l">' + esc(matTxt) + '</p>' +
      '<div class="nz-g3">' +
      '<div class="nz-c"><i>' + IC.brillo + '</i><b>No se oxida</b><span>Pero necesita cuidados para que no pierda el baño.</span></div>' +
      '<div class="nz-c"><i>' + IC.gota + '</i><b>Lejos del agua</b><span>No lo expongas a químicos, agua, jabón ni perfumes.</span></div>' +
      '<div class="nz-c"><i>' + IC.capa + '</i><b>Dorado y blanco</b><span>Dorado: baño de oro. Blanco: baño de plata.</span></div>' +
      '</div></section>';
    // Cuánto podés ganar (sugerencia de precios de la tienda: margen de 100% a 300%)
    if (p) h += '<section class="nz-b nz-os"><div class="nz-eb">Sugerencia de precios</div><h3>Cuánto podés <em>ganar</em> revendiéndolo</h3>' +
      '<div class="nz-gan"><div><small>Lo comprás a</small><b>' + plata(p) + '</b></div><span class="nz-fl">→</span><div><small>Lo podés vender entre</small><b>' + plata(p * 2) + ' <em>y</em> ' + plata(p * 4) + '</b></div></div>' +
      '<div class="nz-bar"><i style="width:100%"></i><span>100%</span><span>300%</span></div>' +
      '<ul><li>Con un margen de 100% a 300%, según tu objetivo de ventas, tu público y la rotación de tus productos.</li><li>Cuanto más exclusivo es el producto, mayor ganancia podés hacer.</li></ul></section>';
    // Cómo comprar por mayor
    h += '<section class="nz-b nz-cl"><div class="nz-eb">Comprar por mayor</div><h3>Así de simple es armar tu pedido</h3><ol class="nz-pasos">' +
      '<li><i>' + IC.bolsa + '</i><div><b>Elegí y combiná</b><span>Mezclá collares, aros, pulseras y anillos como quieras.</span></div></li>' +
      '<li><i>' + IC.meta + '</i><div><b>Llegá a la compra mínima</b><span>' + esc(M.minimo || '$20.000') + ' en total, combinando productos.</span></div></li>' +
      '<li><i>' + IC.camion + '</i><div><b>Lo recibís en todo el país</b><span>' + esc(M.envio || 'Envío gratis a sucursal desde $80.000 y a domicilio desde $110.000.') + '</span></div></li></ol></section>';
    // Si llega con falla
    h += '<section class="nz-b nz-fa"><div class="nz-fa-i">' + IC.cambio + '</div><div><div class="nz-eb">Si algo llega con falla</div><h3>Te lo cambiamos</h3>' +
      '<p>Dentro de los 10 días de hecho el pedido podés reclamar lo que vino fallado de fábrica. Solo te pedimos una foto para hacer el cambio.</p></div></section>';
    // Lo que dicen las clientas (capturas reales que publica la tienda)
    if (fotos.length) h += '<section class="nz-b nz-cl"><div class="nz-eb">Clientas reales</div><h3>Lo que dicen de nosotras</h3><div class="nz-sw">' +
      fotos.map(function (u) { return '<img src="' + esc(u) + '" alt="Mensaje de una clienta" loading="lazy">'; }).join('') + '</div>' +
      (M.instagram ? '<a class="nz-ig" href="' + esc(M.instagram) + '" target="_blank" rel="noopener">' + IC.ig + 'Conocenos en Instagram</a>' : '') + '</section>';
    h += '</div>';
    var caja = document.createElement('div'); caja.innerHTML = h; var nodo = caja.firstChild;
    // La descripción original (texto en imagen y capturas sueltas) queda reemplazada por la versión diseñada
    desc.style.display = 'none';
    var tras = $('.nz-ff') || $('.js-product-form, form[data-store^="product-form"]');
    if (tras && tras.parentNode) tras.parentNode.insertBefore(nodo, tras.nextSibling); else desc.parentNode.insertBefore(nodo, desc.nextSibling);
    var obs = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('nz-on'); obs.unobserve(e.target); } }); }, { threshold: .2 });
    $$('.nz-b', nodo).forEach(function (b) { obs.observe(b); });
  }
  css('nz-ficha',
    '.nz-fi{margin:18px 0 8px;display:grid;gap:14px;text-align:left;font-family:' + BF + '}' +
    '.nz-b{border-radius:20px;padding:22px 18px;opacity:0;transform:translateY(16px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.8,.2,1)}.nz-b.nz-on{opacity:1;transform:none}' +
    '.nz-cl{background:#fff;color:' + TINTA + ';border:1px solid rgba(26,16,48,.08);box-shadow:0 14px 30px -22px rgba(26,16,48,.35)}' +
    '.nz-os{background:radial-gradient(120% 90% at 100% 0%,#3a1a5c 0%,' + CIRUELA + ' 60%);color:#fff}' +
    '.nz-eb{display:flex;align-items:center;gap:10px;margin:0 0 8px;font:700 11px/1 ' + BF + ';letter-spacing:.22em;text-transform:uppercase;color:' + FUCSIA + '}.nz-eb:before{content:"";width:22px;height:1.5px;background:currentColor}' +
    '.nz-os .nz-eb{color:' + CELESTE + '}' +
    '.nz-b h3{margin:0 0 8px;font:700 24px/1.15 ' + TF + ';letter-spacing:-.01em;color:inherit}.nz-b h3 em{font-style:italic;color:' + FUCSIA + '}.nz-os h3 em{color:' + ORO + '}' +
    '.nz-l{margin:0 0 14px;color:#5b5270;font-size:15px}' +
    '.nz-g3{display:grid;gap:10px}.nz-c{display:grid;grid-template-columns:40px 1fr;column-gap:12px;align-items:center;padding:12px;border-radius:14px;background:' + AGUA + '}' +
    '.nz-c i,.nz-pasos i{grid-row:span 2;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:#fff;color:' + FUCSIA + ';box-shadow:0 4px 12px -6px rgba(255,0,229,.5)}' +
    '.nz-fi svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}' +
    '.nz-c b,.nz-pasos b{font-size:15px;color:' + TINTA + '}.nz-c span,.nz-pasos span{font-size:13.5px;color:#5b5270;line-height:1.4}' +
    '.nz-gan{display:grid;grid-template-columns:1fr auto 1.5fr;align-items:center;gap:8px;margin:14px 0 12px}.nz-gan small{display:block;font-size:11.5px;letter-spacing:.06em;color:rgba(255,255,255,.7);margin-bottom:4px}' +
    '.nz-gan b{font:700 22px/1.1 ' + TF + ';color:#fff}.nz-gan b em{font:italic 400 15px ' + TF + ';color:rgba(255,255,255,.7)}.nz-gan>div:last-child b{color:' + ORO + '}.nz-fl{color:' + CELESTE + ';font-size:20px}' +
    '.nz-bar{position:relative;height:6px;border-radius:9px;background:rgba(255,255,255,.12);margin:4px 0 22px}.nz-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:9px;background:linear-gradient(90deg,' + CELESTE + ',' + FUCSIA + ',' + ORO + ');transform-origin:left;transform:scaleX(0);transition:transform 1.4s .3s cubic-bezier(.2,.8,.2,1)}.nz-on .nz-bar i{transform:scaleX(1)}' +
    '.nz-bar span{position:absolute;top:11px;font-size:11px;color:rgba(255,255,255,.65)}.nz-bar span:first-of-type{left:0}.nz-bar span:last-of-type{right:0}' +
    '.nz-os ul{margin:0;padding:0 0 0 18px;color:rgba(255,255,255,.85);font-size:14px;line-height:1.5}.nz-os li{margin:0 0 6px}.nz-os li::marker{color:' + FUCSIA + '}' +
    '.nz-pasos{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:12px;counter-reset:p}.nz-pasos li{display:grid;grid-template-columns:40px 1fr;gap:12px;align-items:center}' +
    '.nz-pasos div{display:flex;flex-direction:column;gap:2px}' +
    '.nz-fa{display:grid;grid-template-columns:52px 1fr;gap:14px;align-items:start;background:' + FUCSIA + ';color:#fff}.nz-fa .nz-eb{color:#fff}.nz-fa p{margin:0;font-size:14.5px;line-height:1.45;color:rgba(255,255,255,.92)}' +
    '.nz-fa-i{display:grid;place-items:center;width:52px;height:52px;border-radius:16px;background:rgba(255,255,255,.18)}.nz-fa-i svg{width:26px;height:26px;fill:none;stroke:#fff;stroke-width:1.8}' +
    '.nz-sw{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;margin:8px -18px 0;padding:4px 18px 10px;scrollbar-width:none}.nz-sw::-webkit-scrollbar{display:none}' +
    '.nz-sw img{flex:none;width:72%;max-width:300px;border-radius:14px;scroll-snap-align:start;box-shadow:0 10px 24px -14px rgba(26,16,48,.5);background:' + AGUA + '}' +
    '.nz-ig{display:inline-flex;align-items:center;gap:8px;margin-top:10px;padding:11px 16px;border-radius:999px;background:' + TINTA + ';color:#fff!important;font:600 13.5px ' + BF + ';text-decoration:none!important}.nz-ig svg{stroke:#fff}' +
    '@media (min-width:768px){.nz-g3{grid-template-columns:repeat(3,1fr)}.nz-c{grid-template-columns:1fr}.nz-c i{grid-row:auto;margin-bottom:6px}}' +
    '@media (prefers-reduced-motion:reduce){.nz-b{opacity:1;transform:none;transition:none}.nz-bar i{transform:none}}');

  /* ---------- 3) Edición Fiestas ---------- */
  var ESTRELLA = function (c) { return '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0c.6 5.2 4.2 8.8 10 10-5.8 1.2-9.4 4.8-10 10-.6-5.2-4.2-8.8-10-10C5.8 8.8 9.4 5.2 10 0z" fill="' + c + '"/></svg>'; };
  if (esNav) css('nz-fiestas',
    // Hilo bajo la cabecera: línea fina celeste → fucsia → oro con un destello que la recorre
    '.nz-hilo{position:relative;height:3px;background:linear-gradient(90deg,' + CELESTE + ',' + FUCSIA + ' 50%,' + ORO + ');overflow:hidden;z-index:30}' +
    '.nz-hilo:after{content:"";position:absolute;top:0;bottom:0;width:90px;left:-90px;background:linear-gradient(90deg,transparent,#fff,transparent);animation:nzHilo 4.5s ease-in-out infinite}' +
    '@keyframes nzHilo{0%{left:-90px}60%,100%{left:100%}}' +
    // Sello de la portada
    '.nz-ed{display:flex;align-items:center;gap:10px;margin:0 0 14px;color:' + ORO2 + ';font:italic 500 15px/1 ' + TF + '}.nz-ed:before,.nz-ed:after{content:"";height:1px;width:26px;background:linear-gradient(90deg,transparent,' + ORO2 + ')}.nz-ed:after{transform:scaleX(-1)}' +
    '.nz-ed svg{width:12px;height:12px}' +
    '.nz-dst{position:absolute;inset:0;pointer-events:none;z-index:2;overflow:hidden}.nz-dst i{position:absolute;width:var(--s);height:var(--s);opacity:0;animation:nzTw var(--d) ease-in-out infinite;animation-delay:var(--r)}.nz-dst svg{width:100%;height:100%;display:block}' +
    '@keyframes nzTw{0%,100%{opacity:0;transform:scale(.3) rotate(0)}45%{opacity:1;transform:scale(1) rotate(45deg)}70%{opacity:.2}}' +
    // Reflejo de luz sobre las fotos de producto, como en una vidriera de joyería
    '.nz-rf{position:relative;overflow:hidden}.nz-rf:after{content:"";position:absolute;inset:-20%;pointer-events:none;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.55) 50%,transparent 60%);transform:translateX(-120%);animation:nzRf 7s ease-in-out infinite;animation-delay:var(--r,0s)}' +
    '@keyframes nzRf{0%,72%{transform:translateX(-120%)}86%,100%{transform:translateX(120%)}}' +
    // Estuche de fiestas
    '.nz-es{position:relative;overflow:hidden;padding:46px 18px 40px;background:radial-gradient(90% 60% at 50% 0%,#40205f 0%,' + CIRUELA + ' 55%,#150a26 100%);color:#fff;text-align:center}' +
    '.nz-es:before{content:"";position:absolute;inset:12px;border:1px solid rgba(226,194,122,.35);border-radius:24px;pointer-events:none}' +
    '.nz-es .nz-ed{justify-content:center;color:' + ORO + '}.nz-es .nz-ed:before,.nz-es .nz-ed:after{background:linear-gradient(90deg,transparent,' + ORO + ')}' +
    '.nz-es h2{margin:0 auto 10px;max-width:520px;font:700 clamp(30px,8.4vw,48px)/1.06 ' + TF + ';color:#fff}.nz-es h2 em{color:' + ORO + ';font-style:italic}' +
    '.nz-es p{margin:0 auto 22px;max-width:460px;color:rgba(255,255,255,.78);font:400 15px/1.5 ' + BF + '}' +
    '.nz-caja{position:relative;width:min(320px,86%);margin:0 auto 26px;perspective:900px}' +
    '.nz-tapa{position:relative;z-index:3;height:46px;border-radius:14px 14px 6px 6px;background:linear-gradient(180deg,#ff3df0,' + FUCSIA + ' 60%,#c400ae);box-shadow:0 10px 22px -10px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.35);transform-origin:50% 100%;transition:transform 1.3s cubic-bezier(.5,0,.2,1)}' +
    '.nz-tapa:before{content:"";position:absolute;left:50%;top:0;bottom:0;width:16px;margin-left:-8px;background:linear-gradient(90deg,' + ORO2 + ',' + ORO + ',' + ORO2 + ')}' +
    '.nz-mo{position:absolute;left:50%;top:-24px;width:70px;height:34px;margin-left:-35px}.nz-mo svg{width:100%;height:100%}' +
    '.nz-es.nz-on .nz-tapa{transform:translateY(-30px) rotate(-7deg)}' +
    '.nz-fondo{position:relative;z-index:2;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:12px;border-radius:6px 6px 16px 16px;background:linear-gradient(180deg,#3b1d58,#2a1442);box-shadow:inset 0 2px 14px rgba(0,0,0,.5),0 24px 40px -20px rgba(0,0,0,.7);border:1px solid rgba(226,194,122,.35)}' +
    '.nz-fondo a{display:block;aspect-ratio:1;border-radius:10px;overflow:hidden;background:#fff;opacity:0;transform:translateY(14px) scale(.9);transition:opacity .6s ease,transform .8s cubic-bezier(.2,.8,.2,1)}' +
    '.nz-es.nz-on .nz-fondo a{opacity:1;transform:none}.nz-es.nz-on .nz-fondo a:nth-child(1){transition-delay:.7s}.nz-es.nz-on .nz-fondo a:nth-child(2){transition-delay:.85s}.nz-es.nz-on .nz-fondo a:nth-child(3){transition-delay:1s}' +
    '.nz-fondo img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.nz-cr{display:flex;justify-content:center;gap:8px;margin:0 0 8px}.nz-cr span{min-width:66px;padding:10px 4px 8px;border-radius:12px;border:1px solid rgba(226,194,122,.4);background:rgba(255,255,255,.05)}' +
    '.nz-cr b{display:block;font:700 26px/1 ' + TF + ';color:#fff;font-variant-numeric:tabular-nums}.nz-cr small{font:500 10px/1 ' + BF + ';letter-spacing:.16em;text-transform:uppercase;color:' + ORO + '}' +
    '.nz-crt{margin:0 0 20px;font:500 11px/1 ' + BF + ';letter-spacing:.22em;text-transform:uppercase;color:rgba(255,255,255,.6)}' +
    '.nz-bt{display:inline-flex;align-items:center;gap:10px;padding:16px 26px;border-radius:999px;background:' + FUCSIA + ';color:#fff!important;font:700 14px/1 ' + BF + ';letter-spacing:.04em;text-decoration:none!important;box-shadow:0 12px 28px -10px rgba(255,0,229,.7)}' +
    '.nz-dat{margin:16px 0 0;font:400 12.5px/1.5 ' + BF + ';color:rgba(255,255,255,.62)}' +
    // Pie
    '.nz-pf{position:relative;padding:34px 18px 26px;text-align:center;background:' + CIRUELA + ';color:#fff;border-bottom:1px solid rgba(226,194,122,.25)}' +
    '.nz-pf b{display:block;font:italic 700 30px/1.1 ' + TF + ';color:#fff}.nz-pf span{display:block;margin-top:8px;font:400 13.5px/1.5 ' + BF + ';color:rgba(255,255,255,.72)}' +
    '.nz-pf .nz-ln{display:flex;align-items:center;justify-content:center;gap:12px;margin:0 0 12px}.nz-pf .nz-ln:before,.nz-pf .nz-ln:after{content:"";width:60px;height:1px;background:linear-gradient(90deg,transparent,' + ORO + ')}.nz-pf .nz-ln:after{transform:scaleX(-1)}.nz-pf .nz-ln svg{width:16px;height:16px}' +
    // Ficha: franja de la edición
    '.nz-ff{display:flex;align-items:center;gap:12px;margin:14px 0;padding:12px 14px;border-radius:14px;background:' + CIRUELA + ';color:#fff;font:400 13.5px/1.35 ' + BF + '}.nz-ff svg{flex:none;width:18px;height:18px}.nz-ff b{color:' + ORO + ';font-family:' + TF + '}' +
    '@media (prefers-reduced-motion:reduce){.nz-hilo:after,.nz-dst i,.nz-rf:after{animation:none}.nz-tapa{transition:none}}');

  function destellos(box, n) {
    if (!box || box.querySelector('.nz-dst')) return;
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    var d = document.createElement('div'); d.className = 'nz-dst'; var h = '';
    for (var i = 0; i < n; i++) {
      var s = 8 + Math.round(Math.random() * 12), c = i % 3 ? ORO : '#ffffff';
      h += '<i style="left:' + (4 + Math.random() * 92).toFixed(1) + '%;top:' + (4 + Math.random() * 86).toFixed(1) + '%;--s:' + s + 'px;--d:' + (3 + Math.random() * 3).toFixed(1) + 's;--r:' + (Math.random() * 5).toFixed(1) + 's">' + ESTRELLA(c) + '</i>';
    }
    d.innerHTML = h; box.appendChild(d);
  }
  function cuenta(el) {
    var fin = new Date(nav.fecha || '2026-12-24T00:00:00-03:00').getTime();
    var b = el.querySelectorAll('b');
    (function tic() { var r = Math.max(0, fin - Date.now()); var d = Math.floor(r / 864e5), hh = Math.floor(r / 36e5) % 24, mi = Math.floor(r / 6e4) % 60;
      if (b[0]) { b[0].textContent = d; b[1].textContent = ('0' + hh).slice(-2); b[2].textContent = ('0' + mi).slice(-2); } setTimeout(tic, 15000); })();
  }
  var MONO = '<svg viewBox="0 0 70 34" aria-hidden="true"><path d="M35 26C26 10 8 4 8 16c0 8 16 10 27 10zm0 0C44 10 62 4 62 16c0 8-16 10-27 10z" fill="none" stroke="' + ORO + '" stroke-width="3"/><circle cx="35" cy="26" r="5" fill="' + ORO + '"/></svg>';
  function estuche() {
    if ($('.nz-es') || !esHome) return;
    var ancla = $('.nvh-cat-s') || $('.nvh-sec:nth-of-type(3)');
    if (!ancla) return;
    var E = nav.estuche || {};
    var fotos = [], vistas = {};
    $$('.nvh-vit a[href*="/productos/"], .nvh-sec a[href*="/productos/"]').forEach(function (a) {
      var im = a.querySelector('img'); if (!im || fotos.length >= 3 || vistas[a.href]) return;
      var src = im.currentSrc || im.src; if (!src || /placeholder|data:/.test(src)) return; vistas[a.href] = 1; fotos.push([a.href, src]);
    });
    if (fotos.length < 3) return;
    var s = document.createElement('section'); s.className = 'nz-es';
    s.innerHTML = '<div class="nz-ed">' + ESTRELLA(ORO) + esc(E.etiqueta || 'Edición Fiestas') + ESTRELLA(ORO) + '</div>' +
      '<h2>' + esc(E.titulo || 'Las fiestas se venden') + ' <em>' + esc(E.destacado || 'con brillo.') + '</em></h2>' +
      '<p>' + esc(E.texto || 'Tus clientas ya están buscando qué regalar. Sumá a tu pedido lo más vendido de la temporada y llegá a Nochebuena con tu vidriera lista.') + '</p>' +
      '<div class="nz-caja"><div class="nz-tapa"><div class="nz-mo">' + MONO + '</div></div><div class="nz-fondo">' +
      fotos.map(function (x) { return '<a href="' + esc(x[0]) + '"><img src="' + esc(x[1]) + '" alt="" loading="lazy"></a>'; }).join('') + '</div></div>' +
      '<div class="nz-cr"><span><b>0</b><small>días</small></span><span><b>00</b><small>horas</small></span><span><b>00</b><small>min</small></span></div>' +
      '<div class="nz-crt">' + esc(nav.cuentaTexto || 'Faltan para Nochebuena') + '</div>' +
      '<a class="nz-bt" href="' + esc(E.url || '/bijouterie-y-accesorios/lo-mas-vendido/') + '">' + esc(E.boton || 'Armar mi pedido de fiestas') + ' →</a>' +
      (E.datos ? '<div class="nz-dat">' + esc(E.datos) + '</div>' : '');
    ancla.parentNode.insertBefore(s, ancla);
    destellos(s, 14); cuenta(s.querySelector('.nz-cr'));
    var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { setTimeout(function () { s.classList.add('nz-on'); }, 350); o.disconnect(); } }, { threshold: .45 }); o.observe(s.querySelector('.nz-caja'));
  }
  function fiestas() {
    var hd = $('header.nvx-hd, header[data-store="head"], header.js-head-main');
    if (hd && !$('.nz-hilo')) { var l = document.createElement('div'); l.className = 'nz-hilo'; hd.parentNode.insertBefore(l, hd.nextSibling); }
    var hero = $('.nvp, .nvh-hero');
    if (hero) { destellos(hero, 16); var h1 = hero.querySelector('h1'); if (h1 && !hero.querySelector('.nz-ed')) { var e = document.createElement('div'); e.className = 'nz-ed'; e.innerHTML = ESTRELLA(ORO) + esc(nav.sello || 'Edición Fiestas 2026'); var pr = h1.parentNode.firstElementChild; h1.parentNode.insertBefore(e, pr || h1); } }
    $$('a[href*="/productos/"] img, .js-product-slide img').forEach(function (im, i) { var k = im.parentElement; if (!k || k.classList.contains('nz-rf') || k.offsetWidth < 90) return; k.classList.add('nz-rf'); k.style.setProperty('--r', (i % 6) * 1.1 + 's'); });
    estuche();
    var ft = $('footer.nvx-ft, footer.js-footer');
    if (ft && !ft.querySelector('.nz-pf')) { var p = document.createElement('div'); p.className = 'nz-pf'; p.innerHTML = '<div class="nz-ln">' + ESTRELLA(ORO) + '</div><b>' + esc(nav.frase || 'Felices Fiestas') + '</b><span>' + esc(nav.firma || 'Gracias por emprender con nosotras este año.') + '</span>'; ft.insertBefore(p, ft.firstChild); }
    if (esProd && !$('.nz-ff')) {
      var form = $('.js-product-form, form[data-store^="product-form"]');
      if (form) { var dd = Math.floor(Math.max(0, new Date(nav.fecha || '2026-12-24T00:00:00-03:00').getTime() - Date.now()) / 864e5);
        var ff = document.createElement('div'); ff.className = 'nz-ff'; ff.innerHTML = ESTRELLA(ORO) + '<div><b>Edición Fiestas.</b> ' + (dd > 1 ? 'Faltan ' + dd + ' días para Nochebuena: armá tu pedido para regalar.' : dd === 1 ? 'Falta 1 día para Nochebuena.' : 'Felices Fiestas de parte de Nazarena.') + '</div>';
        form.parentNode.insertBefore(ff, form.nextSibling); }
    }
  }
  var n = 0, iv = setInterval(function () { letra(); detalles(); if (esNav) fiestas(); ficha(); if (++n > 24) clearInterval(iv); }, 500);
})();
