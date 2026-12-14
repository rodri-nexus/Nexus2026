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

/* ===================== NAVIDAD NAZARENA =====================
   Lo navideño va en los colores de la Navidad (rojo, verde y blanco) para que resalte sobre la marca.
   Solo entre navidad.desde y navidad.hasta. Nada inventado: precios y fotos salen de la propia tienda. */
(function () {
  var C = window.NEVUX_CFG || window.NEVUX || {}, NZ = C.nazarena || {}, NV = NZ.navidad || {};
  var t = Date.now(); if (!NV.desde || t < new Date(NV.desde).getTime() || t > new Date(NV.hasta || '2099-01-01').getTime()) return;
  var RJ = '#d0182f', RJ2 = '#8f0f1f', VD = '#1d6b3c', VD2 = '#0e3b21', BL = '#ffffff', TF = "'Domine',Georgia,serif", BF = "'Roboto',system-ui,sans-serif";
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var P = location.pathname, esHome = P === '/' || P === '', esProd = /\/productos\//.test(P);
  var rel = function (e) { if (getComputedStyle(e).position === 'static') e.style.position = 'relative'; };
  var uid = 0;
  if (!document.getElementById('nv-fuente')) { var lk = document.createElement('link'); lk.id = 'nv-fuente'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap'; document.head.appendChild(lk); }

  /* ---- Piezas SVG ---- */
  function acebo(w) { // dos hojas de acebo y tres bayas
    return '<svg class="nv-acebo" width="' + (w || 26) + '" viewBox="0 0 40 26" aria-hidden="true">' +
      '<path d="M20 15C16 9 10 6 2 8c2 2 1 4 0 5 3 0 4 2 3 4 3-1 5 0 6 2 1-2 3-3 5-2-1-2 0-3 4-2z" fill="' + VD + '"/>' +
      '<path d="M20 15c4-6 10-9 18-7-2 2-1 4 0 5-3 0-4 2-3 4-3-1-5 0-6 2-1-2-3-3-5-2 1-2 0-3-4-2z" fill="#2a8a50"/>' +
      '<path d="M20 15C15 11 9 9 4 9M20 15c5-4 11-6 16-6" stroke="' + VD2 + '" stroke-width=".8" fill="none"/>' +
      '<circle cx="17" cy="15" r="3.4" fill="' + RJ + '"/><circle cx="23" cy="15" r="3.4" fill="' + RJ + '"/><circle cx="20" cy="19.5" r="3.4" fill="' + RJ2 + '"/>' +
      '<circle cx="16" cy="14" r="1" fill="#fff" opacity=".7"/><circle cx="22" cy="14" r="1" fill="#fff" opacity=".7"/></svg>';
  }
  function bola(c, raya) { // esfera navideña con brillo
    var id = 'nvg' + (++uid), c2 = c === BL ? '#d9e2e8' : c === RJ ? RJ2 : VD2;
    return '<svg viewBox="0 0 40 50" aria-hidden="true"><defs><radialGradient id="' + id + '" cx="35%" cy="32%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".18" stop-color="' + c + '"/><stop offset="1" stop-color="' + c2 + '"/></radialGradient></defs>' +
      '<rect x="15" y="4" width="10" height="7" rx="1.5" fill="#cfd6dc"/><rect x="15" y="8" width="10" height="1.4" fill="#9aa5ae"/><path d="M20 4c-3-4 3-4 0 0" stroke="#9aa5ae" fill="none"/>' +
      '<circle cx="20" cy="29" r="18" fill="url(#' + id + ')"/>' +
      (raya ? '<path d="M3.5 26c10 5 23 5 33 0v5c-10 5-23 5-33 0z" fill="' + (c === BL ? RJ : BL) + '" opacity=".92"/>' : '') +
      '<ellipse cx="13" cy="21" rx="4" ry="2.4" fill="#fff" opacity=".55" transform="rotate(-35 13 21)"/></svg>';
  }
  var GORRO = '<svg viewBox="0 0 64 52" aria-hidden="true"><path d="M8 40C10 22 22 6 40 6c10 0 16 8 17 17-3-5-8-7-12-5 4 6 6 13 6 22z" fill="' + RJ + '"/>' +
    '<path d="M40 6c10 0 16 8 17 17-3-5-8-7-12-5C42 12 38 9 40 6z" fill="' + RJ2 + '" opacity=".55"/>' +
    '<rect x="3" y="36" width="52" height="13" rx="6.5" fill="#fff"/><rect x="3" y="44" width="52" height="5" rx="2.5" fill="#e3e9ee"/>' +
    '<circle cx="56" cy="25" r="7" fill="#fff"/><circle cx="58" cy="27" r="3" fill="#e3e9ee"/></svg>';
  var REGALO = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="9" width="18" height="12" rx="1.5" fill="' + RJ + '"/><rect x="2" y="7" width="20" height="4" rx="1" fill="#e8283f"/><rect x="10.5" y="7" width="3" height="14" fill="#fff"/><path d="M12 7c-2-4-7-4-6-1 1 2 6 1 6 1zm0 0c2-4 7-4 6-1-1 2-6 1-6 1z" fill="none" stroke="#fff" stroke-width="1.6"/></svg>';
  var MOÑO = '<svg viewBox="0 0 60 46" aria-hidden="true"><path d="M30 20C20 4 4 2 5 14c1 9 15 8 25 6z" fill="' + RJ + '"/><path d="M30 20C40 4 56 2 55 14c-1 9-15 8-25 6z" fill="' + RJ + '"/>' +
    '<path d="M30 20c-8-9-17-11-19-6M30 20c8-9 17-11 19-6" stroke="' + RJ2 + '" stroke-width="1.5" fill="none"/>' +
    '<path d="M27 22l-9 22 6-3 4 5 2-24zM33 22l9 22-6-3-4 5-2-24z" fill="' + RJ2 + '"/><circle cx="30" cy="20" r="5.5" fill="#e8283f"/><circle cx="28.5" cy="18.5" r="1.6" fill="#fff" opacity=".5"/></svg>';
  var ARBOL = '<svg viewBox="0 0 40 48" aria-hidden="true"><path d="M20 2l7 10h-4l8 10h-5l9 12H5l9-12H9l8-10h-4z" fill="' + VD + '"/><rect x="17" y="34" width="6" height="8" fill="#7a4a24"/><path d="M20 0l1.4 3h3l-2.4 2 1 3-3-1.8L17 8l1-3-2.4-2h3z" fill="#f2c94c"/>' +
    '<circle cx="15" cy="18" r="1.8" fill="' + RJ + '"/><circle cx="25" cy="26" r="1.8" fill="#fff"/><circle cx="13" cy="30" r="1.8" fill="' + RJ + '"/><circle cx="27" cy="31" r="1.8" fill="' + RJ + '"/><circle cx="22" cy="15" r="1.5" fill="#fff"/></svg>';

  function luces(w, alto) { // cable con lamparitas rojas, verdes y blancas
    var n = Math.max(6, Math.round(w / 34)), h = '', cab = 'M0 4';
    for (var i = 0; i < n; i++) { var x0 = (i / n) * w, x1 = ((i + 1) / n) * w; cab += ' Q' + ((x0 + x1) / 2).toFixed(1) + ' ' + (alto - 8) + ' ' + x1.toFixed(1) + ' 4'; }
    var bs = ''; var cols = ['r', 'v', 'b'];
    for (var j = 0; j < n; j++) { var x = ((j + .5) / n) * w, y = (4 + (alto - 8)) / 2 + 2; bs += '<i class="nv-l nv-' + cols[j % 3] + '" style="left:' + x.toFixed(1) + 'px;top:' + y.toFixed(1) + 'px;animation-delay:' + ((j % 3) * .55).toFixed(2) + 's"></i>'; }
    return '<svg width="' + w + '" height="' + alto + '"><path d="' + cab + '" stroke="#24331f" stroke-width="1.4" fill="none"/></svg>' + bs;
  }
  function guirnalda(w) { // guirnalda de pino con ondas, bayas, lucecitas y bolas colgando
    var H = 64, nSw = Math.max(2, Math.round(w / 190)), sw = w / nSw, lineas = '', extra = '', colg = '';
    var verdes = ['#0e3b21', '#1d6b3c', '#2a8a50', '#155230', '#246b3f'];
    for (var s = 0; s < nSw; s++) {
      var x0 = s * sw, x1 = x0 + sw, cy = 40;
      for (var k = 0; k <= 1; k += 0.006) {
        var x = (1 - k) * (1 - k) * x0 + 2 * (1 - k) * k * (x0 + sw / 2) + k * k * x1, y = (1 - k) * (1 - k) * 6 + 2 * (1 - k) * k * cy + k * k * 6;
        for (var q = 0; q < 3; q++) { var a = Math.random() * Math.PI * 2, L = 6 + Math.random() * 8; lineas += '<line x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + (x + Math.cos(a) * L).toFixed(1) + '" y2="' + (y + Math.sin(a) * L * .75).toFixed(1) + '" stroke="' + verdes[(Math.random() * 5) | 0] + '"/>'; }
        if (Math.random() < .05) extra += '<circle class="nv-gl" cx="' + (x + (Math.random() * 10 - 5)).toFixed(1) + '" cy="' + (y + (Math.random() * 8 - 4)).toFixed(1) + '" r="1.7" fill="#fffbe6" style="animation-delay:' + (Math.random() * 2).toFixed(2) + 's"/>';
        if (Math.random() < .035) { var bx = x + (Math.random() * 8 - 4), by = y + (Math.random() * 6 - 3); extra += '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="2.6" fill="' + RJ + '"/><circle cx="' + (bx + 3.6).toFixed(1) + '" cy="' + (by + 1.5).toFixed(1) + '" r="2.4" fill="' + RJ2 + '"/>'; }
      }
      var cols = [RJ, BL, VD], c = cols[s % 3], largo = 18 + (s % 2) * 16;
      colg += '<div class="nv-cb" style="left:' + ((x0 + sw / 2) / w * 100).toFixed(2) + '%;--l:' + largo + 'px;animation-delay:-' + (s * .7).toFixed(1) + 's"><span></span>' + bola(c, s % 2 === 0) + '</div>';
      if (s > 0) colg += '<div class="nv-gm" style="left:' + (x0 / w * 100).toFixed(2) + '%">' + MOÑO + '</div>';
    }
    return '<svg class="nv-pino" width="' + w + '" height="' + H + '" viewBox="0 0 ' + w + ' ' + H + '"><g stroke-width="2" stroke-linecap="round">' + lineas + '</g>' + extra + '</svg>' + colg;
  }

  /* ---- Estilos ---- */
  var st = document.createElement('style'); st.id = 'nv-css'; st.textContent =
    '.nz-hilo{display:none!important}' +
    // Lamparitas
    '.nv-luces{position:absolute;left:0;right:0;top:100%;height:26px;pointer-events:none;z-index:40;overflow:visible}.nv-luces svg{position:absolute;left:0;top:0}' +
    '.nv-l{position:absolute;width:8px;height:12px;margin:-1px 0 0 -4px;border-radius:50% 50% 45% 45%/60% 60% 40% 40%;animation:nvBr 1.8s ease-in-out infinite}' +
    '.nv-l:before{content:"";position:absolute;left:2px;top:-3px;width:4px;height:4px;border-radius:1px;background:#3b4a35}' +
    '.nv-r{background:#ff3347;box-shadow:0 0 8px 2px rgba(255,40,60,.75)}.nv-v{background:#2ee27a;box-shadow:0 0 8px 2px rgba(40,220,110,.7)}.nv-b{background:#fffbe9;box-shadow:0 0 9px 3px rgba(255,250,220,.85)}' +
    '@keyframes nvBr{0%,100%{opacity:1;filter:brightness(1.1)}50%{opacity:.45;filter:brightness(.7);box-shadow:none}}' +
    // Guirnalda de la portada
    '.nv-guir{position:absolute;left:0;right:0;top:0;height:64px;pointer-events:none;z-index:6}.nv-pino{position:absolute;left:0;top:-6px;filter:drop-shadow(0 4px 4px rgba(0,0,0,.35))}' +
    '.nv-gl{animation:nvBr 1.6s ease-in-out infinite}' +
    '.nv-cb{position:absolute;top:30px;width:34px;margin-left:-17px;transform-origin:50% 0;animation:nvSw 3.6s ease-in-out infinite}.nv-cb span{display:block;width:1px;height:var(--l);margin:0 auto;background:rgba(255,255,255,.55)}.nv-cb svg{display:block;width:34px;height:42px;margin-top:-3px;filter:drop-shadow(0 6px 8px rgba(0,0,0,.35))}' +
    '@keyframes nvSw{0%,100%{transform:rotate(5deg)}50%{transform:rotate(-5deg)}}' +
    '.nv-gm{position:absolute;top:-4px;width:46px;margin-left:-23px}.nv-gm svg{width:46px;height:36px;display:block;filter:drop-shadow(0 3px 3px rgba(0,0,0,.3))}' +
    // Gorro en el logo y en WhatsApp
    '.nv-gorro{position:absolute;z-index:3;pointer-events:none;width:34px;height:28px;left:-12px;top:-13px;transform:rotate(-24deg)}.nv-gorro svg{width:100%;height:100%;display:block;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}' +
    '.btn-whatsapp .nv-gorro{width:36px;height:30px;left:-6px;top:-16px}' +
    // Acebo en etiquetas y títulos
    '.nv-acebo{display:inline-block;vertical-align:middle;height:auto;margin:-4px 8px 0 0}.nv-tit{display:block;margin:0 0 6px}.nvh-dark .nv-tit,.nvh-cierre .nv-tit{margin-bottom:8px}' +
    // Nieve acumulada arriba de las secciones oscuras y de las categorías
    '.nv-borde{position:absolute;left:0;right:0;top:-1px;height:16px;pointer-events:none;z-index:4}.nv-borde svg{width:100%;height:100%;display:block}' +
    // Moño en las tarjetas de producto
    '.nv-mn{position:absolute;z-index:4;right:6px;top:4px;width:40px;height:31px;pointer-events:none;filter:drop-shadow(0 3px 3px rgba(0,0,0,.28));transform-origin:50% 40%;animation:nvMn 5s ease-in-out infinite}.nv-mn svg{width:100%;height:100%;display:block}' +
    '@keyframes nvMn{0%,86%,100%{transform:none}90%{transform:rotate(-8deg) scale(1.06)}95%{transform:rotate(6deg)}}' +
    // Nieve en los botones principales
    '.nv-cap{position:relative!important;overflow:visible!important}.nv-cap:before{content:"";position:absolute;left:6px;right:6px;top:-7px;height:14px;pointer-events:none;z-index:2;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 200 14%27 preserveAspectRatio=%27none%27%3E%3Cpath d=%27M0 9C3 3 10 2 16 5s9-4 18-3 10 6 18 5 9-6 19-5 11 5 19 4 10-6 20-5 9 5 18 5 10-6 19-5 11 5 18 4 10-5 17-3 8 4 18 3V14H0z%27 fill=%27white%27/%3E%3C/svg%3E") 0 0/100% 100% no-repeat;filter:drop-shadow(0 1px 1px rgba(0,30,50,.25))}' +
    // Regalos por precio
    '.nv-rp{position:relative;padding:54px 0 44px;background:#fff;overflow:hidden}' +
    '.nv-rp:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(208,24,47,.05) 0 14px,transparent 14px 28px);pointer-events:none}' +
    '.nv-rp .nv-in{position:relative;padding:0 18px;text-align:center}.nv-rp .nv-eb{display:inline-flex;align-items:center;gap:8px;font:700 11px/1 ' + BF + ';letter-spacing:.22em;text-transform:uppercase;color:' + RJ + '}.nv-rp .nv-eb svg{width:22px;height:26px}' +
    '.nv-rp h2{margin:10px 0 6px;font:700 clamp(28px,8vw,44px)/1.08 ' + TF + ';color:#14231a}.nv-rp h2 em{font:400 1.25em/1 "Great Vibes",cursive;color:' + RJ + '}' +
    '.nv-rp p{margin:0 auto 18px;max-width:440px;font:400 14.5px/1.5 ' + BF + ';color:#3d4a42}' +
    '.nv-tabs{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:0 0 18px}.nv-tabs button{border:1.5px solid ' + VD + ';background:#fff;color:' + VD + ';border-radius:999px;padding:10px 15px;font:700 13px/1 ' + BF + ';cursor:pointer}.nv-tabs button.on{background:' + VD + ';color:#fff;box-shadow:0 8px 18px -8px rgba(29,107,60,.8)}' +
    '.nv-fila{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:12px 18px 8px;scrollbar-width:none}.nv-fila::-webkit-scrollbar{display:none}' +
    '.nv-it{flex:0 0 44%;max-width:210px;scroll-snap-align:start;text-decoration:none!important;color:#14231a!important;text-align:left;animation:nvIn .5s ease both}@keyframes nvIn{from{opacity:0;transform:translateY(10px)}}' +
    '.nv-it .im{position:relative;aspect-ratio:1;border-radius:16px;overflow:hidden;background:#f3f5f4;box-shadow:0 12px 26px -16px rgba(0,0,0,.45)}.nv-it img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.nv-tag{position:absolute;left:8px;bottom:8px;display:flex;align-items:center;gap:5px;padding:6px 10px 6px 14px;background:' + RJ + ';color:#fff;font:800 13px/1 ' + BF + ';clip-path:polygon(8px 0,100% 0,100% 100%,8px 100%,0 50%);border-radius:0 6px 6px 0}' +
    '.nv-tag:before{content:"";width:4px;height:4px;border-radius:50%;background:#fff;margin-right:2px}' +
    '.nv-it b{display:block;margin:9px 2px 0;font:500 13px/1.3 ' + BF + ';display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
    '.nv-rp .nv-bt{display:inline-flex;margin-top:18px;padding:15px 24px;border-radius:999px;background:' + RJ + ';color:#fff!important;font:700 14px/1 ' + BF + ';text-decoration:none!important;box-shadow:0 12px 24px -10px rgba(208,24,47,.8)}' +
    // Escena "Felices Fiestas" del pie
    '.nz-pf{background:linear-gradient(180deg,#071a10 0%,' + VD2 + ' 55%,#145a33 100%)!important;padding:44px 18px 120px!important;overflow:hidden;border:0!important}' +
    '.nz-pf b{font:400 54px/1 "Great Vibes",cursive!important;color:#fff!important;text-shadow:0 4px 18px rgba(0,0,0,.4)}.nz-pf span{color:rgba(255,255,255,.85)!important;position:relative;z-index:2}.nz-pf .nz-ln{display:none!important}' +
    '.nv-esc{position:absolute;left:0;right:0;bottom:0;height:120px;pointer-events:none}.nv-esc svg{width:100%;height:100%;display:block}' +
    '.nv-est{position:absolute;inset:0 0 120px;pointer-events:none}.nv-est i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;animation:nvBr 2.4s ease-in-out infinite}' +
    '.nz-pf .nv-arb{display:block;width:44px;height:52px;margin:0 auto 8px}' +
    '.nz-pf .nv-cinta{display:inline-flex!important;margin-top:16px!important;width:auto;align-items:center;gap:8px;margin-top:16px;padding:9px 16px;border-radius:999px;background:' + RJ + ';color:#fff;font:700 12px/1 ' + BF + ';letter-spacing:.12em;text-transform:uppercase;position:relative;z-index:2}.nz-pf .nv-cinta svg{width:16px;height:16px;flex:none;display:block}' +
    // Ficha
    '.nv-sello{position:absolute;z-index:6;left:10px;top:10px;display:flex;align-items:center;gap:7px;padding:8px 13px 8px 9px;border-radius:999px;background:' + RJ + ';color:#fff;font:800 11px/1 ' + BF + ';letter-spacing:.1em;text-transform:uppercase;box-shadow:0 8px 18px -8px rgba(143,15,31,.9)}.nv-sello svg{width:18px;height:18px}' +
    '.nz-ff{background:linear-gradient(120deg,' + VD2 + ',' + VD + ')!important;border:1px solid rgba(255,255,255,.12);position:relative;overflow:hidden}.nz-ff>svg{display:none}.nz-ff b{color:#fff!important;background:' + RJ + ';padding:3px 8px;border-radius:6px;font-family:' + BF + '!important;font-size:12px;letter-spacing:.04em}.nz-ff .nv-acebo{flex:none;margin:0}' +
    '.nz-eb .nv-acebo{margin:-3px 6px 0 0}' +
    // Carrito
    '.nv-cart{position:relative;margin:16px 0 14px;padding:14px 14px 14px 12px;border-radius:14px;background:linear-gradient(120deg,' + VD2 + ',' + VD + ');color:#fff;display:flex;gap:10px;align-items:center;font:400 13px/1.35 ' + BF + ';overflow:visible}' +
    '.nv-cart b{font-weight:700;color:#fff}.nv-cart .nv-acebo{flex:none;margin:0}.nv-cart .nv-luces{top:-10px;height:22px}' +
    '.nvx-la{border-color:rgba(29,107,60,.35)!important;position:relative}.nvx-la .h{background:linear-gradient(120deg,' + VD2 + ',' + VD + ')!important;color:#fff!important}' +
    '.nvx-la .cal .hoy{outline-color:' + VD + '!important}.nvx-la .cal .ok{background:' + VD + '!important;color:#fff!important}.nvx-la .cal .ok small{color:rgba(255,255,255,.8)!important}' +
    '.nvx-la .cal .lg{background:#dff0e5!important;color:' + VD2 + '!important}.nvx-la .cal .lg small{color:' + VD + '!important}.nvx-la .cal .fx{background:' + RJ + '!important;color:#fff!important}.nvx-la .cal .fx small{color:rgba(255,255,255,.85)!important}' +
    '.nvx-la .ref span:nth-child(1) i{background:' + VD + '!important}.nvx-la .ref span:nth-child(2) i{background:#dff0e5!important}.nvx-la .ref span:nth-child(3) i{background:' + RJ + '!important}' +
    '.nvx-la .cd{background:#fff1f2!important;border-color:rgba(208,24,47,.35)!important}.nvx-la .cd span{color:' + RJ2 + '!important}.nvx-la .cd b{color:' + RJ + '!important}' +
    '.nv-cv{position:fixed;inset:0;z-index:9990;pointer-events:none}' +
    '@media (prefers-reduced-motion:reduce){.nv-l,.nv-gl,.nv-cb,.nv-mn,.nv-est i{animation:none}.nv-cv{display:none}}';
  document.head.appendChild(st);

  var BORDE = '<svg viewBox="0 0 400 16" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h400v6c-8 0-10 5-18 5s-9-6-19-6-12 8-22 8-10-6-19-6-11 4-20 4-10-6-20-6-12 9-23 9-10-7-19-7-11 5-21 5-9-5-18-5-12 8-22 8-11-7-20-7-10 4-19 4-11-6-21-6-12 8-22 8-9-5-18-5-11 6-21 6-10-6-19-6-12 7-22 7-9-4-18-4-10 5-20 5-9-5-18-5V0z" fill="#fff"/><path d="M58 10v4M141 11v3M236 13v3M311 12v4" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>';
  var pinoS = function (x, y, h, c) { var w = h * .62, t = ''; for (var k = 0; k < 3; k++) { var ty = y - h + k * h * .28, bw = w * (.5 + k * .25), by = ty + h * .42; t += '<path d="M' + x + ' ' + ty.toFixed(1) + 'L' + (x + bw / 2).toFixed(1) + ' ' + by.toFixed(1) + 'H' + (x - bw / 2).toFixed(1) + 'z" fill="' + c + '"/><path d="M' + (x - bw * .2).toFixed(1) + ' ' + (ty + h * .17).toFixed(1) + 'L' + x + ' ' + ty.toFixed(1) + 'L' + (x + bw * .2).toFixed(1) + ' ' + (ty + h * .17).toFixed(1) + 'Q' + x + ' ' + (ty + h * .1).toFixed(1) + ' ' + (x - bw * .2).toFixed(1) + ' ' + (ty + h * .17).toFixed(1) + 'z" fill="#fff" opacity=".9"/>'; } return t; };
  var ESCENA = '<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + pinoS(30, 92, 54, '#0a2e19') + pinoS(66, 96, 38, '#114227') + pinoS(322, 88, 60, '#0a2e19') + pinoS(360, 94, 42, '#114227') + pinoS(290, 98, 30, '#155230') + pinoS(104, 100, 26, '#155230') +
    '<path d="M0 86c60-24 120-22 190-6s140 10 210-12v52H0z" fill="#e6eef3"/><path d="M0 100c80-18 160-12 230 0s120 6 170-6v26H0z" fill="#fff"/></svg>';

  /* ---- Piezas que se colocan ---- */
  function cabecera() {
    var hd = $('header.nvx-hd') || $('header.js-head-main'); if (!hd || hd.querySelector('.nv-luces')) return;
    if (getComputedStyle(hd).position === 'static') hd.style.position = 'relative';
    var d = document.createElement('div'); d.className = 'nv-luces'; d.innerHTML = luces(hd.offsetWidth || innerWidth, 26); hd.appendChild(d);
  }
  function gorros() {
    var logo = $$('header img').filter(function (i) { var r = i.getBoundingClientRect(); return r.width >= 36 && r.height >= 30 && r.top >= 0 && r.top < 160 && r.left >= 0 && r.right <= innerWidth && getComputedStyle(i).visibility !== 'hidden' && /logo/i.test((i.currentSrc || i.src) + ' ' + i.className); }).sort(function (a, b) { var ca = Math.abs(a.getBoundingClientRect().left + a.offsetWidth / 2 - innerWidth / 2), cb = Math.abs(b.getBoundingClientRect().left + b.offsetWidth / 2 - innerWidth / 2); return ca - cb; })[0];
    if (logo) { var g = logo.parentElement.querySelector('.nv-gorro'); if (!g) { rel(logo.parentElement); g = document.createElement('span'); g.className = 'nv-gorro'; g.innerHTML = GORRO; logo.parentElement.appendChild(g); } var lr = logo.getBoundingClientRect(), pr = logo.parentElement.getBoundingClientRect(); g.style.left = (lr.left - pr.left - 12) + 'px'; g.style.top = (lr.top - pr.top - 13) + 'px'; }
    var wa = $$('.btn-whatsapp, .nvx-wa, a[href*="wa.me"]').filter(function (e) { for (var x = e; x && x !== document.body; x = x.parentElement) if (getComputedStyle(x).position === 'fixed') return e.offsetWidth > 30; return false; })[0]; if (wa && !wa.querySelector('.nv-gorro')) { wa.style.overflow = 'visible'; var g2 = document.createElement('span'); g2.className = 'nv-gorro'; g2.innerHTML = GORRO; wa.appendChild(g2); }
  }
  function portada() {
    var hero = $('.nvp, .nvh-hero'); if (!hero || hero.querySelector('.nv-guir')) return; rel(hero);
    var g = document.createElement('div'); g.className = 'nv-guir'; var fr = hero.querySelector('.nvp-fr'); if (fr) fr.style.setProperty('padding-top', ((parseFloat(getComputedStyle(fr).paddingTop) || 0) + 16) + 'px', 'important'); if (fr) g.style.top = (fr.offsetHeight + 2) + 'px'; var inn = hero.querySelector('.nvp-in'); if (inn) inn.style.setProperty('padding-top', ((parseFloat(getComputedStyle(inn).paddingTop) || 0) + 70) + 'px', 'important'); g.innerHTML = guirnalda(hero.offsetWidth || innerWidth); hero.appendChild(g);
    var cont = hero.querySelector('h1'); if (cont) { var pc = cont.parentElement; var pt = parseFloat(getComputedStyle(pc).paddingTop) || 0;  }
  }
  function titulos() {
    $$('.nvh-eb, .nvh-vit .p, .nz-eb').forEach(function (e) { if (e.querySelector('.nv-acebo') || !e.textContent.trim()) return; e.insertAdjacentHTML('afterbegin', acebo(e.classList.contains('nz-eb') ? 20 : 24)); });
    $$('.nvh-sec h2, .nz-b h3').forEach(function (h) { var p = h.previousElementSibling; if (p && (p.querySelector && p.querySelector('.nv-acebo') || p.classList.contains('nv-tit'))) return; if (h.closest('.nz-es') || h.closest('.nv-rp')) return; var s = document.createElement('span'); s.className = 'nv-tit'; s.style.textAlign = getComputedStyle(h).textAlign; s.innerHTML = acebo(30); h.parentNode.insertBefore(s, h); });
  }
  function bordes() {
    $$('.nvh-dark, .nvh-cat-s .nvh-cats-t > a, .nz-es, .nz-os').forEach(function (s, i) {
      if (s.querySelector(':scope > .nv-borde')) return; if (s.classList.contains('nvh-dark') && s.previousElementSibling && s.previousElementSibling.classList.contains('nvh-dark')) return;
      rel(s); var b = document.createElement('div'); b.className = 'nv-borde'; b.innerHTML = BORDE; if (s.tagName === 'A') { b.style.height = '12px'; b.style.zIndex = 3; s.style.overflow = 'visible'; } s.insertBefore(b, s.firstChild);
    });
  }
  function moños() {
    $$('.nvh-gw-c > a.f, .nvh-vw, .js-item-product .js-item-image-padding, .js-product-item-image-container').forEach(function (a) {
      var box = a.classList.contains('nvh-vw') ? (a.querySelector('img') || {}).parentElement : a; if (!box || box.querySelector('.nv-mn') || box.closest('.nz-fondo') || box.offsetWidth < 90) return;
      rel(box); var m = document.createElement('span'); m.className = 'nv-mn'; m.innerHTML = MOÑO; m.style.animationDelay = (Math.random() * 4).toFixed(1) + 's'; box.appendChild(m);
    });
  }
  function nieveBotones() {
    $$('.js-addtocart:not(.js-addtocart-placeholder), .nz-bt, .nvp a.bt, .nvp .nvh-bt, .js-fulfillment-info ~ * .btn-primary, #ajax-cart-submit-div .btn, .js-ajax-cart-submit, .nvh-cierre a').forEach(function (b) { if (b.offsetWidth > 60) b.classList.add('nv-cap'); });
  }
  function regalosPorPrecio() {
    if (!esHome || $('.nv-rp')) return; var ancla = $('.nvh-vit'); if (!ancla) return;
    var vistos = {}, items = [];
    $$('.nvh-gw-c, .nvh-vw').forEach(function (c) {
      var a = c.tagName === 'A' ? c : c.querySelector('a[href*="/productos/"]'), im = c.querySelector('img'); if (!a || !im || vistos[a.href]) return;
      var m = (c.innerText || '').match(/\$\s?([\d.]+)/); if (!m) return; var pr = +m[1].replace(/\./g, ''); if (!pr) return;
      var nom = ($$('*', c).filter(function (e) { var t = (e.textContent || '').trim(); return !e.children.length && t.length > 10 && !/\$|precio|tarjeta|pago|ver m/i.test(t); })[0] || {}).textContent || im.alt || '';
      var src = im.currentSrc || im.src; if (!src || /data:/.test(src)) return; vistos[a.href] = 1; items.push({ u: a.href, i: src, p: pr, n: nom.trim() });
    });
    if (items.length < 6) return;
    items.sort(function (a, b) { return a.p - b.p; });
    var r1 = Math.ceil(items[Math.floor(items.length / 3)].p / 1000) * 1000, r2 = Math.ceil(items[Math.floor(items.length * 2 / 3)].p / 1000) * 1000;
    if (r2 <= r1) r2 = r1 + 2000;
    var plata = function (n) { return '$' + n.toLocaleString('es-AR'); };
    var grupos = [['Hasta ' + plata(r1), function (p) { return p <= r1; }], [plata(r1) + ' a ' + plata(r2), function (p) { return p > r1 && p <= r2; }], ['Más de ' + plata(r2), function (p) { return p > r2; }]];
    var s = document.createElement('section'); s.className = 'nv-rp';
    s.innerHTML = '<div class="nv-in"><div class="nv-eb">' + ARBOL + 'Guía de regalos</div><h2>Regalitos para tu vitrina <em>de Fiestas</em></h2><p>Lo que tus clientas van a buscar para regalar, ordenado por precio para que armes tu pedido a medida.</p>' +
      '<div class="nv-tabs">' + grupos.map(function (g, i) { return '<button type="button" data-g="' + i + '"' + (i ? '' : ' class="on"') + '>' + esc(g[0]) + '</button>'; }).join('') + '</div></div><div class="nv-fila"></div>' +
      '<div class="nv-in"><a class="nv-bt nv-cap" href="' + esc((NV.estuche || {}).url || '/bijouterie-y-accesorios/lo-mas-vendido/') + '">Ver todo para regalar →</a></div>';
    var fila = s.querySelector('.nv-fila');
    var pintar = function (i) { fila.innerHTML = items.filter(function (x) { return grupos[i][1](x.p); }).slice(0, 10).map(function (x, k) { return '<a class="nv-it" style="animation-delay:' + (k * .06) + 's" href="' + esc(x.u) + '"><div class="im"><img src="' + esc(x.i) + '" alt="" loading="lazy"><span class="nv-tag">' + plata(x.p) + '</span><span class="nv-mn">' + MOÑO + '</span></div><b>' + esc(x.n) + '</b></a>'; }).join(''); fila.scrollLeft = 0; };
    s.querySelector('.nv-tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; $$('button', this).forEach(function (x) { x.classList.toggle('on', x === b); }); pintar(+b.getAttribute('data-g')); });
    pintar(0); ancla.parentNode.insertBefore(s, ancla.nextSibling);
  }
  function pie() {
    var p = $('.nz-pf'); if (!p || p.querySelector('.nv-esc')) return;
    var est = ''; for (var i = 0; i < 26; i++) est += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 90).toFixed(1) + '%;animation-delay:' + (Math.random() * 2.4).toFixed(2) + 's;opacity:' + (.4 + Math.random() * .6).toFixed(2) + '"></i>';
    p.insertAdjacentHTML('afterbegin', '<div class="nv-est">' + est + '</div><div class="nv-luces" style="top:0">' + luces(p.offsetWidth || innerWidth, 24) + '</div>');
    var b = p.querySelector('b'); if (b) b.insertAdjacentHTML('beforebegin', '<span class="nv-arb">' + ARBOL + '</span>');
    p.insertAdjacentHTML('beforeend', '<div><span class="nv-cinta">' + REGALO + 'Nazarena · Navidad 2026</span></div><div class="nv-esc">' + ESCENA + '</div>');
  }
  function ficha() {
    if (!esProd) return;
    var gal = $('.js-swiper-product, [data-store^="product-image"]');
    if (gal && !$('.nv-sello')) { var gp = gal.parentElement; rel(gp); gp.insertAdjacentHTML('beforeend', '<div class="nv-sello">' + REGALO + 'Ideal para regalar</div>'); }
    var ff = $('.nz-ff'); if (ff && !ff.querySelector('.nv-acebo')) ff.insertAdjacentHTML('afterbegin', acebo(34));
  }
  function carrito() {
    var cont = $('.js-ajax-cart-list') || $('#modal-cart .modal-body') || $('.js-modal-cart .modal-body'); if (!cont) return;
    var cuerpo = cont.closest('.modal-body') || cont.parentElement; if (!cuerpo) return; if (cuerpo.querySelector('.nv-cart')) { if (!cuerpo.querySelector('.nv-mn')) { var d0 = cuerpo.querySelector('.nv-cart'); d0.parentNode.removeChild(d0); } else return; }
    var dd = Math.floor(Math.max(0, new Date(NV.fecha || '2026-12-24T00:00:00-03:00').getTime() - Date.now()) / 864e5);
    var d = document.createElement('div'); d.className = 'nv-cart';
    d.innerHTML = '<div class="nv-luces">' + luces((cuerpo.offsetWidth || 340) - 24, 22) + '</div>' + acebo(34) + '<div><b>Tu pedido de Fiestas.</b> ' + (dd > 1 ? 'Faltan ' + dd + ' días para Nochebuena: sumá lo que vas a vender para regalar.' : 'Felices Fiestas de parte de Nazarena.') + '</div>';
    var lista = cuerpo.querySelector('.js-ajax-cart-list'); if (lista && lista.nextSibling) cuerpo.insertBefore(d, lista.nextSibling); else cuerpo.insertBefore(d, cuerpo.firstChild);
    var mh = $('.modal-cart .modal-header'); if (mh && !mh.querySelector('.nv-luces')) { rel(mh); mh.style.overflow = 'visible'; var lz = document.createElement('div'); lz.className = 'nv-luces'; lz.style.top = 'calc(100% - 6px)'; lz.innerHTML = luces(mh.offsetWidth || 390, 24); mh.appendChild(lz);
      var tt = [].slice.call(mh.querySelectorAll('*')).filter(function (e) { return !e.children.length && /carrito/i.test(e.textContent); })[0]; if (tt) tt.insertAdjacentHTML('afterbegin', acebo(28)); }
    $$('.modal-cart .js-cart-item img, .modal-cart .nvx-cg img').forEach(function (im) { var bx = im.parentElement; if (!bx || bx.querySelector('.nv-mn')) return; rel(bx); var m = document.createElement('span'); m.className = 'nv-mn'; m.innerHTML = MOÑO; m.style.width = '30px'; m.style.height = '23px'; bx.appendChild(m); });
    $$('.modal-cart .btn-primary, .modal-cart [type=submit]').forEach(function (b) { if (b.offsetWidth > 120) b.classList.add('nv-cap'); });
  }
  function nieve() {
    if ($('.nv-cv') || (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches)) return;
    var cv = document.createElement('canvas'); cv.className = 'nv-cv'; document.body.appendChild(cv);
    var x = cv.getContext('2d'), W, H, dpr = Math.min(2, devicePixelRatio || 1), cs = [];
    var med = function () { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
    med(); addEventListener('resize', med);
    var n = W < 700 ? 46 : 90;
    for (var i = 0; i < n; i++) cs.push({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2.6, v: .25 + Math.random() * .7, f: Math.random() * 6.28, cr: Math.random() < .22 });
    (function loop() {
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < cs.length; i++) {
        var c = cs[i]; c.y += c.v; c.f += .012; c.x += Math.sin(c.f) * .35; if (c.y > H + 6) { c.y = -6; c.x = Math.random() * W; }
        x.shadowColor = 'rgba(20,50,70,.35)'; x.shadowBlur = 2; x.fillStyle = 'rgba(255,255,255,.95)'; x.strokeStyle = 'rgba(255,255,255,.95)';
        if (c.cr && c.r > 2) { x.lineWidth = 1; x.beginPath(); for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3 + c.f * .3; x.moveTo(c.x, c.y); x.lineTo(c.x + Math.cos(a) * c.r * 2.2, c.y + Math.sin(a) * c.r * 2.2); } x.stroke(); }
        else { x.beginPath(); x.arc(c.x, c.y, c.r, 0, 6.283); x.fill(); }
      }
      requestAnimationFrame(loop);
    })();
  }
  var n = 0, iv = setInterval(function () {
    try { cabecera(); gorros(); portada(); regalosPorPrecio(); titulos(); bordes(); moños(); nieveBotones(); pie(); ficha(); carrito(); nieve(); } catch (e) { console.log('nv', e); }
    if (++n > 30) { clearInterval(iv); setInterval(function () { try { carrito(); moños(); gorros(); } catch (e) {} }, 1200); }
  }, 500);
})();
