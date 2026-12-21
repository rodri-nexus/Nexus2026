/* PASSI · diseño propio Nevux (vista previa)
   Idea: "luz de verano". Hueso, arena y chocolate, sombras de hojas que se mueven, arcos como el espejo de sus reels.
   Textos de su tienda y de sus posteos de Instagram (@passi_oficial). Precios, cuotas y stock leídos de la tienda. Nada inventado. */
(function () {
  var C = window.NEVUX_CFG || {}, Q = C.passi; if (!Q || window.__psOk) return; window.__psOk = 1;
  var HU = '#f6f1ea', AR = '#ebe1d4', AR2 = '#dccdb9', CH = '#3d2619', NE = '#15110f', SU = '#a86c3f', SA = '#7d8a6a', TX = '#4a3a2f';
  var TF = "'Cormorant Garamond',Georgia,serif", BF = "'Jost',system-ui,sans-serif";
  var WA = C.whatsapp || '', P = location.pathname, esHome = P === '/' || P === '', esProd = /\/productos\/[^/]+/.test(P);
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var M = function (n) { return (Q.media || 'https://nevux.ar/media/passi/') + n; };
  var wa = function (t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); };
  var $n = function (n) { return '$' + Math.round(n).toLocaleString('es-AR'); };
  var $d = function (n) { var r = Math.round(n * 100) / 100; return '$' + r.toLocaleString('es-AR', { minimumFractionDigits: r % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
  if (!document.getElementById('ps-f')) { var lk = document.createElement('link'); lk.id = 'ps-f'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap'; document.head.appendChild(lk); }
  function css(id, s) { if (document.getElementById(id)) return; var e = document.createElement('style'); e.id = id; e.textContent = s; document.head.appendChild(e); }
  var IC = {
    fl: '<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.2.5.1.6 0l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.4z"/></svg>',
    ho: '<svg viewBox="0 0 24 24"><path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15zM5 19l8-8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    fa: '<svg viewBox="0 0 24 24"><path d="M3 21V10l6 4V10l6 4V5h6v16z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    ca: '<svg viewBox="0 0 24 24"><path d="M2 6h11v10H2zM13 10h4l3 3v3h-7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="6" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="17" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    tj: '<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M2.5 9.5h19M6 15h4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    cb: '<svg viewBox="0 0 24 24"><path d="M4 9h13a4 4 0 0 1 0 8H8M4 9l4-4M4 9l4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ma: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3 7l9 6 9-6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/></svg>',
    fb: '<svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    lo: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    pl: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    bo: '<svg viewBox="0 0 24 24"><path d="M6 8h12l-1 12H7zM9 8a3 3 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    re: '<svg viewBox="0 0 24 24"><path d="M12 3c-2 3-6 4-6 9a6 6 0 0 0 12 0c0-5-4-6-6-9z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 9v9" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>'
  };
  // Sombra de hojas: manchas suaves que se mecen, como la luz que entra por una ventana en verano
  var HOJA = '<div class="ps-hoja" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>';
  var ARCO = '<svg class="ps-ar" viewBox="0 0 120 24" aria-hidden="true"><path d="M2 22 Q60 -14 118 22" fill="none" stroke="currentColor" stroke-width="1"/></svg>';

  /* ======== DATOS ======== */
  // productos: [id, nombre, color, url, img, precio, precioLista, stock, categoria]
  var PR = (Q.productos || []).map(function (a) { return { id: a[0], n: a[1], col: a[2], u: a[3], img: a[4], p: a[5], c: a[6], st: a[7], cat: a[8] }; });
  var porUrl = function (u) { for (var i = 0; i < PR.length; i++) if (PR[i].u === u) return PR[i]; };
  function datos(el) {
    var n = el && (el.matches && el.matches('[data-variants]') ? el : el.querySelector('[data-variants]') || el.closest('[data-variants]')); if (!n) return null;
    try { var v = JSON.parse(n.getAttribute('data-variants')); } catch (e) { return null; }
    if (!v || !v.length) return null; var a = v.filter(function (x) { return x.available; }), x = a[0] || v[0], st = 0, cu = 0;
    v.forEach(function (y) { if (y.available) st += (y.stock == null ? 99 : y.stock); });
    try { var ins = typeof x.installments_data === 'string' ? JSON.parse(x.installments_data) : x.installments_data; Object.keys(ins || {}).forEach(function (k) { Object.keys(ins[k]).forEach(function (q) { if (ins[k][q].without_interests && +q > cu) cu = +q; }); }); } catch (e) {}
    return { p: x.price_number, c: x.compare_at_price_number, st: st, cu: cu, ok: a.length > 0 };
  }
  function caja(d, grande, u) {
    if (!d || !d.p) return '';
    var h = '<div class="ps-cj' + (grande ? ' g' : '') + '">';
    if (d.c && d.c > d.p) h += '<div class="li"><span>Precio de lista</span><s>' + $n(d.c) + '</s></div>';
    h += '<div class="pr">' + $n(d.p) + '</div>';
    if (d.c && d.c > d.p) h += '<div class="ah">Ahorrás ' + $n(d.c - d.p) + '</div>';
    if (d.cu > 1) h += '<div class="cu">' + IC.tj + '<span><b>' + d.cu + ' cuotas sin interés</b> de ' + $d(d.p / d.cu) + '</span></div>';
    if (d.ok === false || d.st === 0) h += '<div class="qd no">Sin stock por ahora</div>';
    else if (d.st && d.st <= 3) h += '<div class="qd">' + (d.st === 1 ? 'Queda 1 unidad' : 'Quedan ' + d.st + ' unidades') + '</div>';
    if (!grande) h += '<a class="vm" href="' + esc(u || '#') + '">Ver más' + IC.fl + '</a>';
    return h + '</div>';
  }
  function tarjeta(p) {
    var off = p.c > p.p ? Math.round((1 - p.p / p.c) * 100) : 0;
    return '<article class="ps-tj ps-mi"><a class="im" href="' + esc(p.u) + '"><img loading="lazy" src="' + esc(p.img) + '" alt="' + esc(p.n + ' ' + p.col) + '">' + (off ? '<span class="of"><b>' + off + '%</b>OFF</span>' : '') + '</a>' +
      '<div class="tx"><a href="' + esc(p.u) + '" class="nm">' + esc(p.n) + '</a>' + (p.col ? '<span class="co">' + esc(p.col) + '</span>' : '') + caja({ p: p.p, c: p.c, st: p.st, cu: 6, ok: p.st > 0 }, false, p.u) + '</div></article>';
  }

  css('ps-base',
    'html,body{overflow-x:clip}body{background:' + HU + '!important}' +
    '.ps,.ps *{box-sizing:border-box}.ps{font-family:' + BF + ';color:' + TX + ';-webkit-font-smoothing:antialiased}.ps a{text-decoration:none!important}.ps h2,.ps h3{font-family:' + TF + '!important;font-weight:500!important;color:' + NE + ';letter-spacing:-.01em;margin:0}' +
    '.ps .ey{display:inline-flex;align-items:center;gap:10px;font:500 10.5px/1 ' + BF + ';letter-spacing:.32em;text-transform:uppercase;color:' + SU + '}.ps .ey:before{content:"";width:26px;height:1px;background:currentColor}' +
    '.ps .tt{text-align:center;padding:0 18px;margin:0 0 22px}.ps .tt h2{font-size:clamp(32px,8.6vw,52px);line-height:1;margin:12px 0 0}.ps .tt h2 em{font-style:italic;color:' + SU + '}.ps .tt p{margin:10px auto 0;max-width:460px;font:300 15px/1.5 ' + BF + ';color:' + TX + '}' +
    '.ps .ps-ar{display:block;width:120px;height:24px;margin:0 auto -6px;color:' + SU + ';opacity:.6}' +
    '.ps .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 26px;border-radius:99px;background:' + CH + ';color:' + HU + '!important;font:500 12px/1 ' + BF + ';letter-spacing:.2em;text-transform:uppercase;transition:background .3s,transform .3s}.ps .bt:hover{background:' + SU + ';transform:translateY(-2px)}.ps .bt svg{width:18px;height:18px}.ps .bt.cl{background:transparent;border:1px solid currentColor;color:' + CH + '!important}' +
    '.ps-hoja{position:absolute;inset:-10%;pointer-events:none;z-index:1;mix-blend-mode:multiply;opacity:.22;filter:blur(10px)}.ps-hoja i{position:absolute;border-radius:50% 50% 50% 0;background:#3a3122;animation:ps-me 9s ease-in-out infinite alternate}' +
    '.ps-hoja i:nth-child(1){width:34%;height:16%;left:-6%;top:6%;transform:rotate(-30deg)}.ps-hoja i:nth-child(2){width:22%;height:10%;left:18%;top:2%;transform:rotate(-55deg);animation-delay:-3s}.ps-hoja i:nth-child(3){width:28%;height:12%;left:-4%;top:30%;transform:rotate(-12deg);animation-delay:-5s}.ps-hoja i:nth-child(4){width:18%;height:8%;left:26%;top:18%;transform:rotate(-70deg);animation-delay:-1s}.ps-hoja i:nth-child(5){width:24%;height:9%;right:-4%;top:-2%;transform:rotate(30deg);animation-delay:-6s}' +
    '@keyframes ps-me{0%{translate:0 0;rotate:0deg}100%{translate:3% 2.5%;rotate:6deg}}' +
    '.ps-rv{opacity:0;transform:translateY(26px);transition:opacity .9s ease,transform .9s cubic-bezier(.2,.7,.2,1)}.ps-rv.on{opacity:1;transform:none}' +
    /* cabecera */
    '.js-head-main{background:' + HU + '!important;border-bottom:1px solid ' + AR2 + '!important}.js-head-main,.js-head-main *:not(.ps-adv):not(.ps-adv *){color:' + NE + '!important}.js-head-main .ps-adv,.js-head-main .ps-adv *{color:' + HU + '!important}.js-head-main svg{fill:' + NE + '!important}.js-head-main .js-cart-widget-amount,.js-head-main .badge{background:' + SU + '!important;color:#fff!important}' +
    '.ps-adv{background:' + CH + ';color:' + HU + ';overflow:hidden;white-space:nowrap;font:400 11px/1 ' + BF + ';letter-spacing:.24em;text-transform:uppercase;padding:11px 0}.ps-adv div{display:inline-block;animation:ps-mq 34s linear infinite}.ps-adv span{margin:0 22px}.ps-adv span:before{content:"✦";margin-right:22px;color:#d7b48b}@keyframes ps-mq{to{transform:translateX(-50%)}}' +
    /* tarjetas propias y de la tienda */
    '.ps-mi{position:relative;display:flex;flex-direction:column;background:#fff;border-radius:22px 22px 14px 14px;overflow:hidden;box-shadow:0 1px 0 ' + AR2 + ',0 14px 30px -22px rgba(61,38,25,.45);height:100%}' +
    '.ps-mi .im{position:relative;display:block;margin:7px 7px 0;border-radius:120px 120px 10px 10px;overflow:hidden;background:' + AR + ';aspect-ratio:4/5}.ps-mi .im img{width:100%;height:100%;object-fit:cover;transition:transform 1.1s cubic-bezier(.2,.7,.2,1)}.ps-mi:hover .im img{transform:scale(1.06)}' +
    '.ps-mi .of,[data-store="product-item-offer-label"]{position:absolute;left:50%;top:12px;translate:-50% 0;z-index:3;display:inline-flex!important;align-items:baseline;gap:5px;background:linear-gradient(180deg,#4a2e1e,' + CH + ')!important;color:' + HU + '!important;border-radius:40px 40px 10px 10px!important;padding:9px 13px 7px!important;border:0!important;box-shadow:inset 0 0 0 1px rgba(226,176,124,.55),inset 0 0 0 3px ' + CH + ',inset 0 0 0 4px rgba(226,176,124,.35),0 8px 18px -8px rgba(21,17,15,.7);font:400 9.5px/1 ' + BF + '!important;letter-spacing:.22em;text-transform:uppercase}' +
    '.ps-mi .of b,[data-store="product-item-offer-label"] .label-offer-percentage{font:500 italic 22px/.8 ' + TF + '!important;letter-spacing:0;color:#e9bd88!important}[data-store="product-item-offer-label"] *{color:' + HU + '!important;font-family:' + BF + '}[data-store="product-item-offer-label"] .label-offer-percentage *{font:inherit!important;color:inherit!important}' +
    '#single-product [data-store="product-item-offer-label"]{left:18px;top:18px;translate:none;margin:0!important}' +
    '.ps-mi .tx{flex:1;display:flex;flex-direction:column;padding:12px 11px 12px;text-align:center}.ps-mi .nm{font:500 19px/1.05 ' + TF + '!important;color:' + NE + '!important}.ps-mi .co{display:block;margin:4px 0 0;font:400 10.5px/1 ' + BF + ';letter-spacing:.18em;text-transform:uppercase;color:' + SU + '}' +
    '.ps-cj{margin:10px 0 0;flex:1;display:flex;flex-direction:column;align-items:stretch;gap:5px;font-family:' + BF + '}.ps-cj .li{display:flex;justify-content:center;gap:6px;font:400 11px/1.2 ' + BF + ';color:#8c7b6d}.ps-cj .li s{color:#8c7b6d}' +
    '.ps-cj .pr{font:600 21px/1 ' + BF + ';color:' + NE + ';letter-spacing:-.01em}.ps-cj .ah{align-self:center;background:#eef0e6;color:#4f5c3c;border-radius:99px;padding:4px 10px;font:500 11px/1 ' + BF + '}' +
    '.ps-cj .cu{display:flex;align-items:center;justify-content:center;gap:6px;background:' + HU + ';border:1px solid ' + AR + ';border-radius:10px;padding:7px 6px;font:400 11px/1.25 ' + BF + ';color:' + TX + ';text-align:left}.ps-cj .cu svg{flex:none;width:16px;height:16px;color:' + SU + '}.ps-cj .cu b{font-weight:600;color:' + CH + '}' +
    '.ps-cj .qd{align-self:center;font:500 11px/1 ' + BF + ';color:#a4442c;display:flex;align-items:center;gap:6px}.ps-cj .qd:before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor;animation:ps-lt 1.4s infinite}.ps-cj .qd.no{color:#8c7b6d}.ps-cj .qd.no:before{animation:none}@keyframes ps-lt{50%{opacity:.25}}' +
    '.ps-cj .vm{margin-top:auto;display:flex;align-items:center;justify-content:center;gap:8px;height:40px;border-radius:99px;border:1px solid ' + CH + ';color:' + CH + '!important;font:500 11px/1 ' + BF + ';letter-spacing:.2em;text-transform:uppercase;transition:all .3s}.ps-cj .vm svg{width:15px;height:15px;transition:transform .3s}.ps-cj .vm:hover{background:' + CH + ';color:' + HU + '!important}.ps-cj .vm:hover svg{transform:translateX(4px)}' +
    '.ps-cj.g{margin:0;gap:8px;align-items:flex-start;text-align:left}.ps-cj.g .li{justify-content:flex-start;font-size:12.5px}.ps-cj.g .pr{font-size:34px}.ps-cj.g .ah{align-self:flex-start;font-size:12px;padding:6px 12px}.ps-cj.g .cu{justify-content:flex-start;align-self:stretch;padding:11px 12px;font-size:13px;background:#fff}.ps-cj.g .cu svg{width:20px;height:20px}.ps-cj.g .qd{align-self:flex-start;font-size:12.5px}' +
    /* tarjetas de la tienda en listados */
    '.js-item-product.ps-it .item{background:#fff;border-radius:22px 22px 14px 14px;overflow:hidden;box-shadow:0 1px 0 ' + AR2 + ',0 14px 30px -22px rgba(61,38,25,.45);height:100%;display:flex;flex-direction:column}.js-item-product.ps-it{margin-bottom:14px!important;padding:0 5px!important}' +
    '.js-item-product.ps-it .item-image{margin:7px 7px 0;border-radius:120px 120px 10px 10px;overflow:hidden;background:' + AR + '}.js-item-product.ps-it .item-description{flex:1;display:flex;flex-direction:column;padding:12px 11px!important}.js-item-product.ps-it .item-description>a{display:flex;flex-direction:column;flex:1}' +
    '.js-item-product.ps-it .js-item-name{font:500 19px/1.05 ' + TF + '!important;color:' + NE + '!important;opacity:1!important;text-transform:capitalize;margin:0!important}.js-item-product.ps-it .item-price-container,.js-item-product.ps-it .item-actions{display:none!important}' +
    '.js-item-product .labels{position:absolute!important;left:0;right:0;top:12px;display:flex!important;justify-content:center;z-index:3}.js-item-product .labels [data-store="product-item-offer-label"]{position:static!important;translate:none!important;margin:0!important}.js-item-product .js-stock-label:empty,.js-item-product .js-shipping-label{display:none!important}' +
    '.ps-row{display:flex!important;flex-wrap:wrap}.ps-row>.js-item-product{display:flex}'
  );

  /* ======== LOGO: amanecer ======== */
  // Distinto a los otros: no gira ni se escribe. Sale como el sol, de abajo hacia arriba con un halo cálido, y después le pasa la sombra de una hoja.
  function logo() {
    var img = $('.js-head-main .logo-img'); if (!img || img.closest('.ps-lg')) return;
    // El archivo del logo es cuadrado con mucho aire: lo recortamos a la palabra para que se vea grande
    var w = document.createElement('span'); w.className = 'ps-lgw'; img.parentNode.insertBefore(w, img);
    w.innerHTML = '<i class="sl"></i><span class="ps-lg"><span class="ps-lgi"></span></span><span class="tg">Calzado femenino de cuero · Directo de fábrica</span>';
    var inn = $('.ps-lgi', w); inn.appendChild(img); inn.insertAdjacentHTML('beforeend', '<i class="hj"></i>');
    var row = $('.js-head-logo-row'); if (row && !$('.ps-hoja', row)) row.insertAdjacentHTML('afterbegin', HOJA);
    var src = img.currentSrc || img.src;
    css('ps-lg-css',
      '.js-head-logo-row{position:relative;overflow:hidden;background:radial-gradient(70% 120% at 50% 100%,' + AR + ',' + HU + ' 70%)}.js-head-logo-row .ps-hoja{opacity:.13;inset:-40% -10%}.js-head-logo-row>.row{position:relative;z-index:2}' +
      '.ps-lgw{--w:200px;position:relative;display:inline-flex;flex-direction:column;align-items:center;padding:6px 0 4px;line-height:1}.ps-lg{position:relative;display:block;width:var(--w);height:calc(var(--w)*.5);overflow:hidden;transition:width .4s,height .4s}' +
      '.ps-lgi{position:absolute;left:calc(var(--w)*-.34375);top:calc(var(--w)*-.6016);width:calc(var(--w)*1.689);height:calc(var(--w)*1.689);transition:all .4s}.ps-lgi img{display:block;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;opacity:0}' +
      '.ps-lgi .hj{position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 40%,rgba(226,176,124,.95) 47%,rgba(255,244,228,1) 50%,rgba(226,176,124,.95) 53%,transparent 60%);background-size:300% 100%;background-position:100% 0;-webkit-mask:url(' + src + ') center/100% 100% no-repeat;mask:url(' + src + ') center/100% 100% no-repeat}' +
      '.ps-lgw .sl{position:absolute;left:50%;top:50%;width:150px;height:150px;margin:-75px 0 0 -75px;border-radius:50%;background:radial-gradient(circle,rgba(226,170,110,.6),rgba(226,170,110,0) 65%);opacity:0;pointer-events:none}' +
      '.ps-lgw .tg{margin:6px 0 2px;font:400 9.5px/1 ' + BF + ';letter-spacing:.26em;text-transform:uppercase;color:' + SU + '!important;white-space:nowrap;opacity:0;transition:opacity .6s .9s}' +
      '.ps-lgw.go .tg{opacity:1}.ps-lgw.go .ps-lgi img{opacity:1;animation:ps-sol 9s cubic-bezier(.3,.6,.2,1) infinite}.ps-lgw.go .sl{animation:ps-ha 9s ease-in-out infinite}.ps-lgw.go .hj{animation:ps-lz 9s ease-in-out infinite}' +
      '.logo-inside-nav .ps-lgw{--w:92px;padding:0}.logo-inside-nav .ps-lgw .tg,.logo-inside-nav .ps-lgw .sl{display:none}' +
      '@keyframes ps-sol{0%{clip-path:inset(100% 0 0 0);transform:translateY(12%);filter:blur(4px)}3%{clip-path:inset(100% 0 0 0);transform:translateY(12%);filter:blur(4px)}24%{clip-path:inset(0 0 0 0);transform:none;filter:none}90%{clip-path:inset(0 0 0 0);opacity:1}97%,100%{clip-path:inset(0 0 0 0);opacity:0}}' +
      '@keyframes ps-ha{0%,3%{opacity:0;transform:translateY(40%) scale(.5)}22%{opacity:1;transform:none}45%{opacity:.4}90%{opacity:.4}97%,100%{opacity:0}}' +
      '@keyframes ps-lz{0%,30%{background-position:100% 0}50%,100%{background-position:0 0}}' +
      '@media (prefers-reduced-motion:reduce){.ps-lgw *{animation:none!important;opacity:1!important}}'
    );
    var go = function () { w.classList.remove('go'); void w.offsetWidth; w.classList.add('go'); };
    window.psLogo = go;
    if (document.readyState === 'complete') setTimeout(go, 300); else addEventListener('load', function () { setTimeout(go, 300); });
  }

  /* ======== PORTADA ======== */
  function reveal() {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('.ps-rv:not(.on)').forEach(function (e) { io.observe(e); });
  }
  function inicio() {
    var cont = $('.js-home-sections-container') || $('[data-store="home-banner"]'); if (!cont || $('.ps-home')) return;
    var cat = function (k) { return PR.filter(function (p) { return p.cat === k && p.st > 0; }); };
    var san = cat('sandalias-1dus7'), bot = cat('botas'), car = PR.filter(function (p) { return p.cat === 'carteras'; }), zap = cat('zapatos-18ucc');
    var vis = san.slice(0, 8);
    // ¿Qué color va con vos? Modelos con más de un color
    var mod = {}; PR.forEach(function (p) { if (!p.col || p.st <= 0) return; (mod[p.n] = mod[p.n] || []).push(p); });
    var mods = Object.keys(mod).filter(function (k) { return mod[k].length > 1; });
    var hist = (Q.destacadas || []).map(function (h, i) { return '<button class="it" data-i="' + i + '"><span class="ar"><img src="' + M(h.v + '.jpg') + '" alt=""></span><b>' + esc(h.t) + '</b></button>'; }).join('');
    var cats = (Q.cats || []).map(function (c, i) { var p = porUrl(c[2]); return '<a class="ct ps-rv" style="transition-delay:' + (i * .08) + 's" href="' + esc(c[1]) + '"><span class="ar"><img loading="lazy" src="' + esc(p ? p.img : '') + '" alt="' + esc(c[0]) + '"></span><b>' + esc(c[0]) + '</b><small>' + c[3] + ' productos</small></a>'; }).join('');
    var h = '<div class="ps ps-home">' +
      '<section class="ps-he"><div class="bg"><img src="' + M('verano27.webp') + '" alt="Passi Primavera Verano 2027"></div>' + HOJA +
      '<div class="tx"><span class="ey">Primavera Verano 2027</span><h1>Creadas<br><em>para durar.</em></h1><p>Calzado femenino de cuero, directo de fábrica.</p>' +
      '<div class="cta"><a class="bt" href="/sandalias-1dus7/">Ver sandalias' + IC.fl + '</a><a class="bt cl" href="/carteras/">Carteras</a></div></div>' +
      '<div class="ch"><span>' + IC.re + 'Cuero 100% vacuno</span><span>' + IC.fa + 'Fabricación propia</span><span>' + IC.tj + '6 cuotas sin interés</span><span>' + IC.ca + 'Envíos a todo el país</span></div></section>' +
      '<section class="ps-hi"><div class="rl">' + hist + '</div></section>' +
      '<section class="ps-cats">' + ARCO + '<div class="tt"><span class="ey">Colección</span><h2>Elegí tu <em>estilo</em></h2></div><div class="gr">' + cats + '</div></section>' +
      '<section class="ps-col ps-rv"><div class="tt"><span class="ey">Un modelo, varios colores</span><h2>¿Qué color <em>va con vos?</em></h2></div>' +
      '<div class="mc">' + mods.map(function (k, i) { return '<button' + (i ? '' : ' class="on"') + ' data-m="' + esc(k) + '">' + esc(k.replace(/^(Sandalia|Zueco|Stiletto) /, '')) + '</button>'; }).join('') + '</div><div class="vw"></div></section>' +
      '<section class="ps-nv">' + ARCO + '<div class="tt"><span class="ey">Lo nuevo</span><h2>Sandalias <em>de temporada</em></h2><p>Cuero genuino, forradas en cuero y pensadas para usar todo el día.</p></div><div class="gr">' + vis.map(tarjeta).join('') + '</div><div class="mas"><a class="bt" href="/sandalias-1dus7/">Ver las ' + (Q.cats[0] ? Q.cats[0][3] : '') + ' sandalias y zuecos' + IC.fl + '</a></div></section>' +
      '<section class="ps-fb"><div class="vd"><video src="' + M('cuero.mp4') + '" poster="' + M('cuero.jpg') + '" muted loop playsinline autoplay></video></div>' + HOJA +
      '<div class="tx"><span class="ey">Directo de fábrica</span><h2>Lo que se destaca <em>en Passi</em></h2><p>Seleccionamos cuidadosamente nuestros materiales.</p><ol>' + (Q.pilares || []).map(function (t, i) { return '<li class="ps-rv" style="transition-delay:' + (i * .1) + 's"><span>0' + (i + 1) + '</span>' + esc(t) + '</li>'; }).join('') + '</ol></div></section>' +
      (zap.length ? '<section class="ps-nv ps-zp">' + ARCO + '<div class="tt"><span class="ey">Stiletto Mónaco</span><h2>Un stiletto, <em>mil formas de brillar</em></h2></div><div class="sc">' + zap.map(tarjeta).join('') + '</div></section>' : '') +
      '<section class="ps-nv ps-bt">' + ARCO + '<div class="tt"><span class="ey">Para cuando refresca</span><h2>Botas, texanas <em>y borcegos</em></h2></div><div class="sc">' + bot.map(tarjeta).join('') + '</div><div class="mas"><a class="bt cl" href="/botas/">Ver todas' + IC.fl + '</a></div></section>' +
      '<section class="ps-cr"><div class="tt"><span class="ey">Cuero 100% vacuno</span><h2>Tres carteras, <em>tres estilos</em></h2><p>Infinitas formas de combinarlas.</p></div><div class="sc">' + car.map(tarjeta).join('') + '</div></section>' +
      '<section class="ps-rl">' + ARCO + '<div class="tt"><span class="ey">@passi_oficial</span><h2>Mirá cómo <em>quedan puestas</em></h2></div><div class="sc">' + (Q.reels || []).map(function (r) { return '<a class="rv" href="' + esc(Q.instagram) + '" target="_blank" rel="noopener"><video src="' + M(r[0] + '.mp4') + '" poster="' + M(r[0] + '.jpg') + '" muted loop playsinline preload="none"></video><span>' + esc(r[1]) + '</span></a>'; }).join('') + '</div></section>' +
      '<section class="ps-in"><div class="gr">' +
      '<div class="c">' + IC.tj + '<b>6 cuotas sin interés</b><span>Con Pago Nube. También 2 y 3 cuotas.</span></div>' +
      '<div class="c">' + IC.ca + '<b>Envíos a todo el país</b><span>Calculá el costo con tu código postal en cada producto.</span></div>' +
      '<div class="c">' + IC.cb + '<b>Cambio de talle</b><span>Dentro de los 30 días corridos, sin uso y con su embalaje original.</span></div>' +
      '<a class="c" href="' + wa('¡Hola Passi! Tengo una consulta.') + '" target="_blank" rel="noopener">' + IC.wa + '<b>¿Dudas? Escribinos</b><span>Te respondemos por WhatsApp.</span></a></div></section>' +
      '</div>';
    cont.insertAdjacentHTML('beforebegin', h); cont.style.display = 'none';
    var hb = $('[data-store="home-banner"]'); if (hb && hb !== cont && !hb.closest('.ps')) hb.style.display = 'none';
    css('ps-home-css',
      '.ps-home{background:' + HU + ';padding:0 0 10px}.ps-home section{position:relative}' +
      '.ps-he{position:relative;display:flex;flex-direction:column;overflow:hidden;background:' + HU + '}.ps-he .bg{position:relative;height:60vh;min-height:420px;overflow:hidden;margin:0 0 -70px;border-radius:0 0 50% 50% / 0 0 14% 14%}.ps-he .bg img{width:100%;height:100%;object-fit:cover;object-position:41% 60%;animation:ps-zo 18s ease-in-out infinite alternate;transform-origin:45% 80%}@keyframes ps-zo{to{transform:scale(1.08)}}' +
      '.ps-he .bg:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(246,241,234,0) 62%,rgba(246,241,234,.9) 90%)}' +
      '.ps-he .tx{position:relative;z-index:2;padding:0 22px 18px;text-align:left}.ps-he h1{margin:12px 0 10px;font:500 clamp(54px,15vw,104px)/.88 ' + TF + ';color:' + NE + ';letter-spacing:-.02em}.ps-he h1 em{font-style:italic;color:' + SU + '}.ps-he p{margin:0 0 18px;font:300 16px/1.45 ' + BF + ';color:' + TX + '}' +
      '.ps-he .cta{display:flex;gap:10px;flex-wrap:wrap}.ps-he .tx>*{animation:ps-up 1.1s cubic-bezier(.2,.7,.2,1) both}.ps-he .tx>*:nth-child(2){animation-delay:.15s}.ps-he .tx>*:nth-child(3){animation-delay:.3s}.ps-he .tx>*:nth-child(4){animation-delay:.45s}@keyframes ps-up{from{opacity:0;transform:translateY(30px)}}' +
      '.ps-he .ch{position:relative;z-index:2;display:grid;grid-template-columns:1fr 1fr;gap:1px;margin:8px 0 0;background:' + AR2 + ';border-top:1px solid ' + AR2 + '}.ps-he .ch span{display:flex;align-items:center;gap:8px;background:' + HU + ';padding:13px 12px;font:400 11.5px/1.2 ' + BF + ';color:' + CH + '}.ps-he .ch svg{flex:none;width:19px;height:19px;color:' + SU + '}' +
      '.ps-hi{padding:22px 0 10px}.ps-hi .rl{display:flex;gap:14px;overflow-x:auto;padding:0 18px 6px;scrollbar-width:none}.ps-hi .rl::-webkit-scrollbar{display:none}.ps-hi .it{flex:none;border:0;background:none;padding:0;display:flex;flex-direction:column;align-items:center;gap:8px;cursor:pointer}' +
      '.ps-hi .ar{display:block;width:74px;height:94px;border-radius:40px 40px 8px 8px;padding:3px;background:conic-gradient(from 200deg,' + SU + ',#e2b07c,' + CH + ',' + SU + ');animation:ps-gi 6s linear infinite}.ps-hi .ar img{width:100%;height:100%;object-fit:cover;border-radius:37px 37px 6px 6px;border:2.5px solid ' + HU + '}.ps-hi b{font:500 12px/1 ' + BF + ';color:' + CH + ';letter-spacing:.04em}@property --a{syntax:"<angle>";inherits:false;initial-value:0deg}' +
      '.ps-cats{padding:40px 0 30px}.ps-cats .gr{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:0 16px;max-width:1100px;margin:0 auto}.ps-cats .ct{display:flex;flex-direction:column;align-items:center;text-align:center}.ps-cats .ar{display:block;width:100%;aspect-ratio:3/4;border-radius:999px 999px 14px 14px;overflow:hidden;background:' + AR + ';box-shadow:inset 0 0 0 1px ' + AR2 + '}.ps-cats .ar img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s}.ps-cats .ct:hover img{transform:scale(1.07)}' +
      '.ps-cats b{margin:12px 0 4px;font:500 22px/1 ' + TF + ';color:' + NE + '}.ps-cats small{font:400 10.5px/1 ' + BF + ';letter-spacing:.2em;text-transform:uppercase;color:' + SU + '}' +
      '.ps-col{margin:10px 12px 0;padding:40px 0 26px;background:' + AR + ';border-radius:200px 200px 24px 24px}.ps-col .mc{display:flex;gap:8px;overflow-x:auto;padding:0 16px 16px;scrollbar-width:none}.ps-col .mc::-webkit-scrollbar{display:none}.ps-col .mc button{flex:none;height:38px;padding:0 16px;border-radius:99px;border:1px solid ' + AR2 + ';background:' + HU + ';font:400 13px/1 ' + BF + ';color:' + CH + ';cursor:pointer;transition:all .3s}.ps-col .mc button.on{background:' + CH + ';color:' + HU + ';border-color:' + CH + '}' +
      '.ps-col .vw{padding:0 16px}.ps-col .ft{position:relative;aspect-ratio:1;border-radius:20px;overflow:hidden;background:#fff}.ps-col .ft img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.04);transition:opacity .6s,transform .9s}.ps-col .ft img.on{opacity:1;transform:none}' +
      '.ps-col .sw{display:flex;gap:10px;justify-content:center;margin:16px 0 12px;flex-wrap:wrap}.ps-col .sw button{display:flex;flex-direction:column;align-items:center;gap:6px;border:0;background:none;cursor:pointer;font:400 11.5px/1 ' + BF + ';color:' + TX + '}.ps-col .sw i{width:54px;height:54px;border-radius:50%;overflow:hidden;border:2px solid transparent;outline:1px solid ' + AR2 + ';transition:all .3s}.ps-col .sw i img{width:100%;height:100%;object-fit:cover}.ps-col .sw button.on i{border-color:' + HU + ';outline:2px solid ' + CH + '}.ps-col .sw button.on{color:' + NE + ';font-weight:500}' +
      '.ps-col .in{display:flex;align-items:center;justify-content:space-between;gap:12px;background:' + HU + ';border-radius:16px;padding:12px 14px}.ps-col .in b{display:block;font:500 21px/1.05 ' + TF + ';color:' + NE + '}.ps-col .in small{font:400 12px/1.3 ' + BF + ';color:' + TX + '}.ps-col .in strong{display:block;font:600 18px/1 ' + BF + ';color:' + NE + ';margin:4px 0 0}.ps-col .in .bt{min-height:44px;padding:0 18px;flex:none}' +
      '.ps-nv{padding:46px 0 20px}.ps-nv .gr{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 12px;max-width:1100px;margin:0 auto}.ps-nv .mas,.ps-bt .mas{text-align:center;margin:22px 0 0}' +
      '.ps-home .sc{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 16px 14px;scrollbar-width:none}.ps-home .sc::-webkit-scrollbar{display:none}.ps-home .sc>.ps-tj{flex:0 0 62%;max-width:250px;scroll-snap-align:start}' +
      '.ps-fb{margin:40px 0 0;background:' + CH + ';color:' + HU + ';overflow:hidden;padding:0 0 40px}.ps-fb .vd{position:relative;margin:0 0 -60px;height:62vh;max-height:560px;border-radius:0 0 999px 999px;overflow:hidden}.ps-fb .vd video{width:100%;height:100%;object-fit:cover}.ps-fb .vd:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 50%,rgba(61,38,25,.8))}' +
      '.ps-fb .ps-hoja{mix-blend-mode:soft-light;opacity:.35}.ps-fb .tx{position:relative;z-index:2;padding:0 22px}.ps-fb .ey{color:#e2b07c}.ps-fb h2{color:' + HU + '!important;font-size:clamp(38px,10vw,60px)!important;line-height:.95!important;margin:12px 0 10px!important}.ps-fb h2 em{color:#e2b07c;font-style:italic}.ps-fb p{margin:0 0 20px;font:300 15px/1.5 ' + BF + ';color:#e8d9c8}' +
      '.ps-fb ol{list-style:none;margin:0;padding:0;border-top:1px solid rgba(246,241,234,.18)}.ps-fb li{display:flex;align-items:baseline;gap:16px;padding:15px 0;border-bottom:1px solid rgba(246,241,234,.18);font:500 22px/1.15 ' + TF + ';color:' + HU + '}.ps-fb li span{font:400 11px/1 ' + BF + ';letter-spacing:.2em;color:#e2b07c}' +
      '.ps-cr{margin:40px 12px 0;padding:40px 0 22px;background:' + AR + ';border-radius:24px}' +
      '.ps-rl{padding:46px 0 20px}.ps-rl .sc{gap:10px}.ps-rl .rv{flex:0 0 46%;max-width:220px;scroll-snap-align:start;position:relative;aspect-ratio:9/16;border-radius:120px 120px 14px 14px;overflow:hidden;background:' + AR + '}.ps-rl video{width:100%;height:100%;object-fit:cover}.ps-rl .rv span{position:absolute;left:0;right:0;bottom:0;padding:30px 12px 12px;background:linear-gradient(transparent,rgba(21,17,15,.75));font:500 17px/1.1 ' + TF + ';color:' + HU + ';text-align:center}' +
      '.ps-in{padding:30px 12px 30px}.ps-in .gr{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:1100px;margin:0 auto}.ps-in .c{display:flex;flex-direction:column;gap:6px;background:#fff;border-radius:18px;padding:16px 14px;box-shadow:0 1px 0 ' + AR2 + '}.ps-in .c svg{width:24px;height:24px;color:' + SU + '}.ps-in b{font:500 19px/1.05 ' + TF + ';color:' + NE + '}.ps-in span{font:400 12px/1.4 ' + BF + ';color:' + TX + '}' +
      '@media (min-width:768px){.ps-he{min-height:88vh}.ps-he .tx{padding:0 6vw 30px;max-width:700px}.ps-he .ch{grid-template-columns:repeat(4,1fr)}.ps-cats .gr,.ps-in .gr{grid-template-columns:repeat(4,1fr)}.ps-nv .gr{grid-template-columns:repeat(4,1fr)}.ps-home .sc>.ps-tj{flex-basis:24%}.ps-col{max-width:760px;margin:10px auto 0}}' +
      /* visor de historias */
      '.ps-vs{position:fixed;inset:0;z-index:100000;background:' + NE + ';display:flex;flex-direction:column;animation:ps-fd .3s}@keyframes ps-fd{from{opacity:0}}.ps-vs video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.ps-vs:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.5),transparent 20%,transparent 55%,rgba(0,0,0,.8))}' +
      '.ps-vs .br{position:relative;z-index:3;display:flex;gap:4px;padding:12px 10px 0}.ps-vs .br i{flex:1;height:2.5px;border-radius:2px;background:rgba(255,255,255,.3);overflow:hidden}.ps-vs .br i b{display:block;height:100%;width:0;background:#fff}' +
      '.ps-vs .hd{position:relative;z-index:3;display:flex;align-items:center;gap:10px;padding:12px 14px;color:#fff;font:500 14px/1 ' + BF + '}.ps-vs .hd img{width:32px;height:32px;border-radius:50%;background:' + HU + ';object-fit:contain;padding:3px}.ps-vs .hd button{margin-left:auto;border:0;background:none;color:#fff;width:34px;height:34px}.ps-vs .hd svg{width:24px;height:24px}' +
      '.ps-vs .zn{position:absolute;top:70px;bottom:90px;z-index:4;width:40%}.ps-vs .pi{pointer-events:none;background:linear-gradient(180deg,transparent,rgba(21,17,15,.75) 30%);padding-top:60px!important}.ps-vs .pi h3,.ps-vs .pi p{text-shadow:0 1px 8px rgba(0,0,0,.5)}.ps-vs .pi .bt{pointer-events:auto;position:relative;z-index:5}.ps-vs .zn.a{left:0}.ps-vs .zn.b{right:0}.ps-vs .pi{position:relative;z-index:3;margin-top:auto;padding:0 18px 30px;color:#fff}.ps-vs .pi h3{color:#fff!important;font:500 34px/1 ' + TF + '!important;margin:0 0 8px}.ps-vs .pi p{margin:0 0 16px;font:300 15px/1.45 ' + BF + ';color:#f2e8dc}.ps-vs .pi .bt{background:' + HU + ';color:' + NE + '!important;width:100%}'
    );
    // Color: visor interactivo
    var vw = $('.ps-col .vw');
    function pintar(k, j) {
      var l = mod[k]; j = j || 0; var p = l[j];
      vw.innerHTML = '<div class="ft">' + l.map(function (x, i) { return '<img src="' + esc(x.img) + '" alt="' + esc(x.n + ' ' + x.col) + '"' + (i === j ? ' class="on"' : '') + '>'; }).join('') + '</div>' +
        '<div class="sw">' + l.map(function (x, i) { return '<button data-j="' + i + '"' + (i === j ? ' class="on"' : '') + '><i><img src="' + esc(x.img) + '" alt=""></i>' + esc(x.col) + '</button>'; }).join('') + '</div>' +
        '<div class="in"><div><b>' + esc(p.n) + '</b><small>' + esc(p.col) + '</small><strong>' + $n(p.p) + '</strong></div><a class="bt" href="' + esc(p.u) + '">Ver' + IC.fl + '</a></div>';
      $$('.sw button', vw).forEach(function (b) { b.onclick = function () { var i = +b.dataset.j; $$('.ft img', vw).forEach(function (im, x) { im.classList.toggle('on', x === i); }); $$('.sw button', vw).forEach(function (bb, x) { bb.classList.toggle('on', x === i); }); var q = l[i]; $('.in', vw).innerHTML = '<div><b>' + esc(q.n) + '</b><small>' + esc(q.col) + '</small><strong>' + $n(q.p) + '</strong></div><a class="bt" href="' + esc(q.u) + '">Ver' + IC.fl + '</a>'; }; });
    }
    if (mods.length) pintar(mods[0]);
    $$('.ps-col .mc button').forEach(function (b) { b.onclick = function () { $$('.ps-col .mc button').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); pintar(b.dataset.m); }; });
    // Historias
    $$('.ps-hi .it').forEach(function (b) { b.onclick = function () { historia(+b.dataset.i); }; });
    // Reels: se reproducen al verse
    var vio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.play().catch(function () {}); } else e.target.pause(); }); }, { threshold: .4 });
    $$('.ps-rl video,.ps-fb video').forEach(function (v) { vio.observe(v); });
    $$('.ps-home .ps-tj').forEach(function (t) { t.classList.add('ps-rv'); });
    reveal();
  }
  function historia(i) {
    var L = Q.destacadas || []; if (!L[i]) return; var old = $('.ps-vs'); if (old) old.remove();
    var h = L[i], v = document.createElement('div'); v.className = 'ps-vs';
    var bt = h.b[1] === 'wa' ? wa('¡Hola Passi! Vi sus historias y quería consultar.') : h.b[1];
    v.innerHTML = '<video src="' + M(h.v + '.mp4') + '" poster="' + M(h.v + '.jpg') + '" autoplay muted playsinline></video><div class="br">' + L.map(function (x, j) { return '<i><b style="width:' + (j < i ? 100 : 0) + '%"></b></i>'; }).join('') + '</div>' +
      '<div class="hd"><img src="' + esc(Q.logo) + '" alt="">passi_oficial · ' + esc(h.t) + '<button aria-label="Cerrar">' + IC.x + '</button></div><div class="zn a"></div><div class="zn b"></div>' +
      '<div class="pi"><h3>' + esc(h.t) + '</h3><p>' + esc(h.x) + '</p><a class="bt" href="' + esc(bt) + '"' + (h.b[1] === 'wa' ? ' target="_blank" rel="noopener"' : '') + '>' + esc(h.b[0]) + IC.fl + '</a></div>';
    document.body.appendChild(v); document.documentElement.style.overflow = 'hidden';
    var vid = $('video', v), bar = $$('.br b', v)[i], cerrar = function () { v.remove(); document.documentElement.style.overflow = ''; };
    vid.ontimeupdate = function () { if (vid.duration) bar.style.width = Math.min(100, vid.currentTime / Math.min(vid.duration, 9) * 100) + '%'; if (vid.currentTime >= 9) sig(); };
    var sig = function () { vid.ontimeupdate = null; if (i + 1 < L.length) historia(i + 1); else cerrar(); };
    vid.onended = sig; $('.hd button', v).onclick = cerrar; $('.zn.b', v).onclick = sig; $('.zn.a', v).onclick = function () { vid.ontimeupdate = null; historia(Math.max(0, i - 1)); };
  }

  /* ======== TARJETAS EN LISTADOS ======== */
  function tarjetas() {
    $$('.js-item-product:not(.ps-it)').forEach(function (el) {
      if (el.closest('.ps')) return; el.classList.add('ps-it');
      var d = datos(el), desc = $('.item-description', el), a = $('a.item-link', el) || $('a', el); if (!desc || !d) return;
      var nm = $('.js-item-name', el); if (nm) nm.textContent = nm.textContent.toLowerCase().replace(/\s*\((.*)\)\s*$/, function (m, c) { el.dataset.col = c; return ''; });
      if (el.dataset.col && nm) nm.insertAdjacentHTML('afterend', '<span class="ps-co">' + esc(el.dataset.col) + '</span>');
      desc.insertAdjacentHTML('beforeend', caja(d, false, a ? a.getAttribute('href') : '#'));
      var r = el.parentElement; if (r && !r.classList.contains('ps-row') && !r.classList.contains('swiper-wrapper')) r.classList.add('ps-row');
    });
    css('ps-it-css', '.ps-co{display:block;margin:4px 0 0;font:400 10.5px/1 ' + BF + ';letter-spacing:.18em;text-transform:uppercase;color:' + SU + ';text-align:center}.js-item-product.ps-it .js-item-name{text-align:center}.js-item-product.ps-it .js-item-name:first-letter{text-transform:uppercase}');
  }
  function listado() {
    if (esHome || esProd) return; var t = $('[data-store="page-title"], .page-header'); if (!t || t.classList.contains('ps-lh')) return; t.classList.add('ps-lh');
    css('ps-li-css',
      '.ps-lh{position:relative;background:' + AR + ';border-radius:0 0 200px 200px / 0 0 60px 60px;padding:26px 16px 30px!important;margin:0 0 18px!important;text-align:center!important;overflow:hidden}.ps-lh h1{font:500 clamp(40px,11vw,70px)/1 ' + TF + '!important;color:' + NE + '!important;margin:6px 0 0!important;text-transform:none}.ps-lh .breadcrumbs,.ps-lh .breadcrumbs *{font:400 10.5px/1 ' + BF + '!important;letter-spacing:.2em;text-transform:uppercase;color:' + SU + '!important}' +
      '.js-category-controls,.category-controls{background:' + HU + '!important}.js-category-controls .btn,.category-controls .btn,.category-controls select{border-radius:99px!important;border:1px solid ' + AR2 + '!important;background:#fff!important;color:' + CH + '!important;font:400 13px/1 ' + BF + '!important}'
    );
    var h1 = $('h1', t); if (h1) h1.textContent = h1.textContent.trim().toLowerCase().replace(/^./, function (c) { return c.toUpperCase(); });
  }

  /* ======== FICHA ======== */
  function ficha() {
    var sp = $('#single-product'), info = $('[data-store^="product-info"]'); if (!sp || !info || sp.classList.contains('ps-fi')) return; sp.classList.add('ps-fi');
    var d = datos(sp), nm = $('.js-product-name', info), full = nm ? nm.textContent.trim() : '', m = full.match(/^(.*?)\s*\((.*)\)\s*$/);
    var base = (m ? m[1] : full).toLowerCase().replace(/(^|\s)\S/g, function (c) { return c.toUpperCase(); }), col = m ? m[2] : '';
    if (nm) nm.innerHTML = esc(base) + (col ? '<span>' + esc(col) + '</span>' : '');
    var yo = porUrl(P.replace(/\/?$/, '/')) || {}, cat = yo.cat || (/(bota|texana|borcego)/i.test(base) ? 'botas' : /cartera|bolso|bag|baguette/i.test(base) ? 'carteras' : /stiletto/i.test(base) ? 'zapatos-18ucc' : 'sandalias-1dus7');
    var esCart = cat === 'carteras';
    // Precio
    var pc = $('.js-price-container', info), pay = $('.js-product-payments-container', info);
    if (pc) { pc.classList.add('ps-oc'); pc.insertAdjacentHTML('afterend', caja(d, true)); }
    if (pay) pay.classList.add('ps-pay');
    // Otros colores
    var otros = PR.filter(function (p) { return p.n === base && p.u !== yo.u && p.st > 0; });
    if (otros.length && pay) pay.insertAdjacentHTML('afterend', '<div class="ps ps-oc2"><span class="ey">Otros colores</span><div class="l">' + otros.map(function (p) { return '<a href="' + esc(p.u) + '"><i><img src="' + esc(p.img) + '" alt=""></i>' + esc(p.col) + '</a>'; }).join('') + '<span class="ac"><i><img src="' + esc(yo.img || '') + '" alt=""></i>' + esc(col) + '</span></div></div>');
    // Talle
    var vg = $('.js-product-variants', info);
    if (vg && !esCart) vg.insertAdjacentHTML('afterend', '<a class="ps-tl" href="' + wa('¡Hola Passi! Tengo una duda con el talle de ' + base + (col ? ' (' + col + ')' : '') + '.') + '" target="_blank" rel="noopener">' + IC.wa + '¿Dudas con el talle? <u>Consultanos</u></a>');
    // Beneficios
    var form = $('#product_form', info);
    var ben = [[IC.re, esCart ? 'Cuero 100% vacuno' : 'Cuero genuino'], [IC.fa, 'Fabricación propia'], [IC.tj, '6 cuotas sin interés'], [IC.ca, 'Envíos a todo el país']];
    if (!esCart) ben.push([IC.cb, 'Cambio de talle en 30 días']);
    if (form) form.insertAdjacentHTML('afterend', '<div class="ps ps-bn">' + ben.map(function (b) { return '<span>' + b[0] + b[1] + '</span>'; }).join('') + '</div>');
    // Descripción
    var ds = $('[data-store^="product-description"]', sp), uc = ds && $('.user-content', ds);
    if (uc && uc.textContent.trim()) { uc.classList.add('ps-dc'); uc.insertAdjacentHTML('afterbegin', '<span class="ey ps-e">Sobre este modelo</span><h3 class="ps-h">' + esc(base) + '</h3>'); }
    // Video, preguntas, WhatsApp
    var rv = cat === 'zapatos-18ucc' ? ['stiletto', 'Un stiletto, mil formas de brillar'] : esCart ? ['carteras', 'Olivia, Julieta y City'] : cat === 'botas' ? ['cuero', 'Directo de fábrica'] : /capri/i.test(base) ? ['capri', 'Sandalia Capri'] : ['sandalias', 'Fabricación propia'];
    var faq = [
      ['¿Cómo son los cambios?', 'Podés solicitar el cambio de talle dentro de los 30 días corridos desde que recibís tu pedido. El producto tiene que estar sin uso, en perfectas condiciones y con su embalaje original. Lo pedís por WhatsApp. El envío del cambio corre por cuenta de la clienta, salvo que sea una falla de fabricación.'],
      ['¿Hacen envíos?', 'Sí, a todo el país. Podés calcular el costo y el tiempo de entrega con tu código postal acá arriba.'],
      ['¿Cómo puedo pagar?', 'Con tarjeta de crédito en 6 cuotas sin interés con Pago Nube (también en 2 y 3). También con débito, transferencia, Mercado Pago y SiPago.'],
      ['¿De qué material es?', esCart ? 'Cuero 100% vacuno. Seleccionamos cuidadosamente nuestros materiales y fabricamos cada pieza.' : 'Cuero genuino. Seleccionamos cuidadosamente nuestros materiales y fabricamos cada par.'],
      [esCart ? '¿Tienen más colores?' : '¿Qué talle elijo?', esCart ? 'Escribinos por WhatsApp y te contamos qué colores tenemos disponibles.' : 'Trabajamos del 35 al 40. Si tenés dudas con tu talle, escribinos por WhatsApp antes de comprar y te asesoramos.']
    ];
    var ext = '<div class="ps ps-fx">' +
      '<section class="vid"><div class="v"><video src="' + M(rv[0] + '.mp4') + '" poster="' + M(rv[0] + '.jpg') + '" muted loop playsinline autoplay></video></div><div class="t"><span class="ey">@passi_oficial</span><h3>' + esc(rv[1]) + '</h3><p>Así se ve en nuestro Instagram.</p></div></section>' +
      '<section class="fq"><span class="ey">Preguntas frecuentes</span><h3>Todo lo que <em>querés saber</em></h3>' + faq.map(function (f, i) { return '<details' + (i ? '' : ' open') + '><summary>' + esc(f[0]) + '<i></i></summary><p>' + esc(f[1]) + '</p></details>'; }).join('') +
      '<a class="bt wa" href="' + wa('¡Hola Passi! Quería consultar por ' + base + (col ? ' (' + col + ')' : '') + '.') + '" target="_blank" rel="noopener">' + IC.wa + 'Consultar por WhatsApp</a></section>';
    var rel = PR.filter(function (p) { return p.cat === cat && p.n !== base && p.st > 0; }).slice(0, 8);
    if (rel.length < 4) rel = rel.concat(PR.filter(function (p) { return p.cat !== cat && p.st > 0; }).slice(0, 6 - rel.length));
    ext += '<section class="rl"><span class="ey">Completá tu look</span><h3>También <em>te puede gustar</em></h3><div class="sc">' + rel.map(tarjeta).join('') + '</div></section></div>';
    var cont = $('.container', sp); (cont || sp).insertAdjacentHTML('afterend', ext);
    var nat = $('#related-products, [data-store="related-products"], .js-related-products, section[data-store*="related"]'); if (nat) nat.style.display = 'none';
    // Barra fija
    var add = $('.js-addtocart:not(.js-addtocart-placeholder)', info);
    document.body.insertAdjacentHTML('beforeend', '<div class="ps ps-sb"><div><b>' + esc(base) + (col ? ' · ' + esc(col) : '') + '</b><span>' + (d ? $n(d.p) + (d.cu > 1 ? ' · ' + d.cu + ' cuotas sin interés' : '') : '') + '</span></div><button class="bt">Comprar</button></div>');
    var sb = $('.ps-sb'); $('button', sb).onclick = function () { (form || sp).scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    if (add) new IntersectionObserver(function (e) { sb.classList.toggle('on', !e[0].isIntersecting && e[0].boundingClientRect.top < 0); }).observe(add);
    var fv = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) e.target.play().catch(function () {}); else e.target.pause(); }); }); $$('.ps-fx video').forEach(function (v) { fv.observe(v); });
    css('ps-fi-css',
      '.ps-fi{background:linear-gradient(180deg,' + AR + ' 0,' + AR + ' 430px,' + HU + ' 430px)!important;padding-top:6px}.ps-fi>.container{padding-top:6px!important}' +
      '.ps-fi [data-store^="product-image"] img{border-radius:160px 160px 16px 16px}.ps-fi .swiper-pagination-bullet-active{background:' + CH + '!important}' +
      '.ps-fi [data-store^="product-info"]{background:#fff;border-radius:24px;padding:20px 18px 6px!important;margin:14px 8px 0;box-shadow:0 1px 0 ' + AR2 + ',0 20px 40px -30px rgba(61,38,25,.5);text-align:left!important}' +
      '.ps-fi .page-header{text-align:left!important}.ps-fi .breadcrumbs,.ps-fi .breadcrumbs *{font:400 10px/1.4 ' + BF + '!important;letter-spacing:.18em;text-transform:uppercase;color:' + SU + '!important;opacity:1!important}' +
      '.ps-fi .js-product-name{font:500 40px/.98 ' + TF + '!important;color:' + NE + '!important;margin:8px 0 14px!important;text-align:left!important}.ps-fi .js-product-name span{display:block;margin:8px 0 0;font:400 11px/1 ' + BF + ';letter-spacing:.24em;text-transform:uppercase;color:' + SU + '}' +
      '.ps-oc{display:none!important}.ps-fi .price-container{text-align:left!important}.ps-fi .ps-cj.g{padding:16px;border-radius:18px;background:' + HU + ';margin:0 0 12px}.ps-pay{margin:0 0 6px!important}.ps-pay .js-max-installments-container,.ps-pay .js-product-discount-container{display:none!important}.ps-pay #btn-installments{display:inline-flex;font:500 12px/1 ' + BF + '!important;letter-spacing:.14em;text-transform:uppercase;color:' + SU + '!important;text-decoration:underline!important;text-underline-offset:4px}' +
      '.ps-oc2{margin:14px 0 4px}.ps-oc2 .l{display:flex;gap:12px;margin:10px 0 0;flex-wrap:wrap}.ps-oc2 a,.ps-oc2 .ac{display:flex;flex-direction:column;align-items:center;gap:6px;font:400 11px/1.1 ' + BF + ';color:' + TX + '!important;max-width:64px;text-align:center}.ps-oc2 i{width:56px;height:56px;border-radius:50%;overflow:hidden;outline:1px solid ' + AR2 + ';border:2px solid #fff}.ps-oc2 i img{width:100%;height:100%;object-fit:cover}.ps-oc2 .ac{order:-1;color:' + NE + '!important;font-weight:500}.ps-oc2 .ac i{outline:2px solid ' + CH + '}' +
      '.ps-fi .js-product-variants-group{text-align:left!important}.ps-fi .js-product-variants .form-label{font:500 11px/1 ' + BF + '!important;letter-spacing:.2em;text-transform:uppercase;color:' + CH + '!important;margin:16px 0 10px!important}' +
      '.ps-fi .btn-variant{width:46px;height:46px;border-radius:50%!important;border:1px solid ' + AR2 + '!important;background:#fff!important;color:' + CH + '!important;font:500 14px/1 ' + BF + '!important;margin:0 6px 8px 0!important;padding:0!important;display:inline-flex!important;align-items:center;justify-content:center;transition:all .25s}.ps-fi .btn-variant.selected{background:' + CH + '!important;color:' + HU + '!important;border-color:' + CH + '!important;transform:translateY(-2px);box-shadow:0 8px 16px -8px rgba(61,38,25,.6)}.ps-fi .btn-variant.btn-variant-no-stock{opacity:.35;text-decoration:line-through}' +
      '.ps-fi.ps-cart .btn-variant{width:auto;height:40px;border-radius:99px!important;padding:0 16px!important}' +
      '.ps-tl{display:inline-flex;align-items:center;gap:8px;margin:2px 0 14px;font:400 13px/1 ' + BF + ';color:' + TX + '!important}.ps-tl svg{width:18px;height:18px;color:#25a366}.ps-tl u{color:' + CH + ';text-underline-offset:3px}' +
      '.ps-fi .js-last-product{text-align:left!important;color:#a4442c!important;font:500 12.5px/1 ' + BF + '!important}' +
      '.ps-fi .js-addtocart,.ps-fi .btn-add-to-cart{background:' + CH + '!important;border-color:' + CH + '!important;color:' + HU + '!important;border-radius:99px!important;min-height:54px;font:500 13px/1 ' + BF + '!important;letter-spacing:.2em!important;text-transform:uppercase}.ps-fi .form-quantity{border:1px solid ' + AR2 + '!important;border-radius:99px!important;min-height:54px;background:#fff}' +
      '.ps-fi #product-shipping-container{background:' + HU + ';border-radius:16px;padding:14px!important;border:1px solid ' + AR + '}.ps-fi #product-shipping-container *{font-family:' + BF + '!important}.ps-fi #product-shipping-container .btn{border-radius:99px!important;background:' + CH + '!important;color:' + HU + '!important;border:0!important}.ps-fi #product-shipping-container input{border-radius:99px!important}' +
      '.ps-bn{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 18px}.ps-bn span{display:flex;align-items:center;gap:8px;background:' + HU + ';border-radius:12px;padding:11px 10px;font:400 12px/1.2 ' + BF + ';color:' + CH + '}.ps-bn svg{flex:none;width:19px;height:19px;color:' + SU + '}' +
      '.ps-fi [data-store^="product-description"]{text-align:left!important;margin:0!important;padding:0!important}.ps-dc{background:' + AR + ';border-radius:18px;padding:18px 16px!important;margin:0 0 18px!important;font:300 15px/1.6 ' + BF + '!important;color:' + TX + '!important}.ps-dc p{margin:8px 0 0}.ps-dc strong{font-weight:500;color:' + NE + '}.ps-dc .ps-e{display:inline-flex;align-items:center;gap:10px;font:500 10.5px/1 ' + BF + ';letter-spacing:.3em;text-transform:uppercase;color:' + SU + '}.ps-dc .ps-e:before{content:"";width:22px;height:1px;background:currentColor}.ps-dc .ps-h{font:500 28px/1 ' + TF + '!important;color:' + NE + '!important;margin:8px 0 2px!important}' +
      '.ps-fi .social-share-button{display:none!important}' +
      '.ps-fx{padding:14px 12px 30px;background:' + HU + '}.ps-fx h3{font:500 34px/1 ' + TF + '!important;margin:10px 0 16px!important}.ps-fx h3 em{font-style:italic;color:' + SU + '}' +
      '.ps-fx .vid{position:relative;display:grid;grid-template-columns:44% 1fr;gap:16px;align-items:center;background:' + CH + ';border-radius:24px;padding:12px;color:' + HU + ';overflow:hidden}.ps-fx .vid .v{aspect-ratio:9/16;border-radius:120px 120px 12px 12px;overflow:hidden}.ps-fx .vid video{width:100%;height:100%;object-fit:cover}.ps-fx .vid .ey{color:#e2b07c}.ps-fx .vid h3{color:' + HU + '!important;font-size:28px!important}.ps-fx .vid p{font:300 13px/1.4 ' + BF + ';color:#e8d9c8;margin:0}' +
      '.ps-fx .fq{margin:30px 0 0}.ps-fx details{background:#fff;border-radius:16px;margin:0 0 8px;box-shadow:0 1px 0 ' + AR2 + '}.ps-fx summary{list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:17px 16px;font:500 15px/1.25 ' + BF + ';color:' + NE + ';cursor:pointer}.ps-fx summary::-webkit-details-marker{display:none}' +
      '.ps-fx summary i{flex:none;position:relative;width:26px;height:26px;border-radius:50%;background:' + AR + '}.ps-fx summary i:before,.ps-fx summary i:after{content:"";position:absolute;left:8px;right:8px;top:12.5px;height:1.2px;background:' + CH + ';transition:transform .3s}.ps-fx summary i:after{transform:rotate(90deg)}.ps-fx details[open] summary i:after{transform:none}.ps-fx details p{margin:0;padding:0 16px 18px;font:300 14px/1.6 ' + BF + ';color:' + TX + '}' +
      '.ps-fx .wa{width:100%;margin:10px 0 0;background:#25a366}.ps-fx .wa:hover{background:#1d8a55}' +
      '.ps-fx .rl{margin:34px -12px 0}.ps-fx .rl>.ey,.ps-fx .rl>h3{margin-left:16px!important}.ps-fx .rl>.ey{margin-left:16px}.ps-fx .sc{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 16px 14px;scrollbar-width:none}.ps-fx .sc::-webkit-scrollbar{display:none}.ps-fx .sc>.ps-tj{flex:0 0 62%;max-width:250px;scroll-snap-align:start}' +
      '.ps-sb{position:fixed;left:10px;right:10px;bottom:10px;z-index:9990;display:flex;align-items:center;gap:12px;background:rgba(21,17,15,.94);backdrop-filter:blur(8px);border-radius:99px;padding:8px 8px 8px 20px;color:' + HU + ';transform:translateY(140%);transition:transform .45s cubic-bezier(.2,.7,.2,1)}.ps-sb.on{transform:none}.ps-sb div{flex:1;min-width:0}.ps-sb b{display:block;font:500 17px/1.1 ' + TF + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ps-sb span{font:300 11.5px/1.2 ' + BF + ';color:#e2cdb4}.ps-sb .bt{min-height:46px;padding:0 22px;background:' + SU + ';border:0;cursor:pointer}' +
      '@media (min-width:768px){.ps-fi [data-store^="product-info"]{margin:0}.ps-fx{max-width:1100px;margin:0 auto}.ps-fx .vid{grid-template-columns:260px 1fr}}'
    );
    if (esCart) sp.classList.add('ps-cart');
  }

  /* ======== PIE ======== */
  function pieInfo() {
    var f = $('footer[data-store="footer"]'); if (!f || $('.ps-ft', f)) return;
    var cats = (Q.cats || []).map(function (c) { return '<a href="' + esc(c[1]) + '">' + esc(c[0]) + '</a>'; }).join('');
    var nat = $$('.footer-menu-item a', f).map(function (a) { return '<a href="' + esc(a.getAttribute('href')) + '">' + esc(a.textContent.trim()) + '</a>'; }).join('');
    var h = '<div class="ps ps-ft">' + HOJA + '<div class="in">' +
      '<div class="bx nl"><span class="ey">Newsletter</span><h3>Enterate primero <em>de lo nuevo</em></h3><p>Dejanos tu email y te avisamos de lanzamientos y novedades.</p><div class="fm"></div></div>' +
      '<div class="bx"><span class="ey">Navegá</span><div class="ch">' + cats + nat + '</div></div>' +
      '<div class="bx"><span class="ey">Contacto</span><ul class="ct">' +
      '<li><a href="' + wa('¡Hola Passi!') + '" target="_blank" rel="noopener">' + IC.wa + '<span><b>WhatsApp</b>+54 9 11 7903-0224</span></a></li>' +
      '<li><a href="mailto:' + esc(Q.email) + '">' + IC.ma + '<span><b>Email</b>' + esc(Q.email) + '</span></a></li>' +
      '<li><a href="' + esc(Q.instagram) + '" target="_blank" rel="noopener">' + IC.ig + '<span><b>Instagram</b>@passi_oficial</span></a></li>' +
      '<li><a href="https://www.facebook.com/passi.argentina" target="_blank" rel="noopener">' + IC.fb + '<span><b>Facebook</b>passi.argentina</span></a></li>' +
      '<li><span class="na">' + IC.lo + '<span><b>Fábrica</b>' + esc(Q.zona) + ' · Envíos a todo el país</span></span></li></ul></div>' +
      '<div class="bx"><span class="ey">Medios de pago</span><div class="pg"><span><b>6</b>cuotas sin interés<small>Pago Nube</small></span><span>' + IC.tj + 'Crédito y débito</span><span>' + IC.cb + 'Transferencia</span><span>' + IC.bo + 'Mercado Pago</span><span>' + IC.tj + 'SiPago</span></div></div>' +
      '</div></div>';
    var cont = $('.container', f); if (cont) cont.insertAdjacentHTML('beforebegin', h); else f.insertAdjacentHTML('afterbegin', h);
    var nf = $('.js-newsletter', f); if (nf) $('.ps-ft .fm').appendChild(nf);
    if (cont) $$(':scope>div', cont).forEach(function (d) { if (!$('.powered-by-logo', d) && !d.classList.contains('claim-link') && !d.classList.contains('font-smallest') && !d.classList.contains('my-2')) d.style.display = 'none'; });
    css('ps-ft-css',
      '.ps-ft *,.ps-fin *{white-space:normal!important}.ps-ft{position:relative;overflow:hidden;padding:44px 14px 10px;background:' + AR + '!important}.ps-ft .ps-hoja{opacity:.14}.ps-ft .in{position:relative;z-index:2;max-width:1100px;margin:0 auto;display:grid;gap:12px}' +
      '.ps-ft .bx{background:' + HU + '!important;border-radius:22px;padding:20px 18px;text-align:left;min-width:0}.ps-ft h3{font:500 30px/1 ' + TF + '!important;color:' + NE + '!important;margin:10px 0 6px!important}.ps-ft h3 em{font-style:italic;color:' + SU + '}.ps-ft p{margin:0 0 14px;font:300 14px/1.5 ' + BF + ';color:' + TX + '}' +
      '.ps-ft .nl{background:' + CH + '!important}.ps-ft .nl h3{color:' + HU + '!important}.ps-ft .nl h3 em{color:#e2b07c}.ps-ft .nl p{color:#e8d9c8}.ps-ft .nl .ey{color:#e2b07c}' +
      '.ps-ft .fm form{display:flex;flex-direction:column;gap:8px;margin:0}.ps-ft .fm .form-group{margin:0!important}.ps-ft .fm input[type=email],.ps-ft .fm input[type=text]{width:100%;height:50px;border-radius:99px!important;border:1px solid rgba(246,241,234,.3)!important;background:rgba(246,241,234,.08)!important;color:' + HU + '!important;padding:0 20px!important;font:400 14px/1 ' + BF + '!important}.ps-ft .fm input::placeholder{color:#cdb9a3}' +
      '.ps-ft .fm .btn,.ps-ft .fm input[type=submit],.ps-ft .fm button{width:100%!important;height:50px;border-radius:99px!important;background:' + HU + '!important;color:' + CH + '!important;border:0!important;font:500 12px/1 ' + BF + '!important;letter-spacing:.2em;text-transform:uppercase;position:static!important}.ps-ft .fm svg,.ps-ft .fm .newsletter-btn svg{display:none}.ps-ft .fm .winnie-pooh{display:none!important}.ps-ft .fm *{color:#e8d9c8}' +
      '.ps-ft .ch{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0}.ps-ft .ch a{display:inline-flex;align-items:center;min-height:38px;padding:0 15px;border-radius:99px;border:1px solid ' + AR2 + ';background:#fff;font:400 13px/1 ' + BF + ';color:' + CH + '!important}' +
      '.ps-ft .ct{list-style:none;margin:10px 0 0;padding:0}.ps-ft .ct li{border-bottom:1px solid ' + AR + '}.ps-ft .ct li:last-child{border:0}.ps-ft .ct a,.ps-ft .ct .na{display:flex;align-items:center;gap:12px;padding:12px 0;color:' + TX + '!important;font:300 13.5px/1.3 ' + BF + ';min-width:0}.ps-ft .ct svg{flex:none;width:36px;height:36px;padding:8px;border-radius:50%;background:' + AR + ';color:' + SU + '}.ps-ft .ct b{display:block;font:500 11px/1 ' + BF + ';letter-spacing:.18em;text-transform:uppercase;color:' + NE + ';margin:0 0 4px}.ps-ft .ct span span{min-width:0;overflow-wrap:anywhere}' +
      '.ps-ft .pg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0 0}.ps-ft .pg span{display:flex;align-items:center;gap:8px;background:#fff;border-radius:12px;padding:11px;font:400 12.5px/1.2 ' + BF + ';color:' + CH + '}.ps-ft .pg svg{flex:none;width:18px;height:18px;color:' + SU + '}.ps-ft .pg span:first-child{grid-column:1/-1;background:' + CH + ';color:' + HU + ';gap:10px}.ps-ft .pg span:first-child b{font:500 42px/1 ' + TF + ';color:#e2b07c}.ps-ft .pg small{margin-left:auto;font:400 10px/1 ' + BF + ';letter-spacing:.18em;text-transform:uppercase;color:#e2cdb4}' +
      '@media (min-width:768px){.ps-ft .in{grid-template-columns:repeat(2,1fr)}}'
    );
  }
  function pie() {
    var f = $('footer[data-store="footer"]'); if (!f || $('.ps-fin', f)) return;
    f.insertAdjacentHTML('beforeend', '<div class="ps ps-fin">' + HOJA + '<div class="in"><span class="ey">Calzado femenino de cuero</span><div class="mo">Passi</div><p>Creadas <em>para durar.</em></p>' +
      '<div class="lk"><a href="' + esc(Q.instagram) + '" target="_blank" rel="noopener">' + IC.ig + '@passi_oficial</a><a href="' + wa('¡Hola Passi!') + '" target="_blank" rel="noopener">' + IC.wa + 'WhatsApp</a><span>' + IC.fa + 'Directo de fábrica</span></div></div></div>');
    css('ps-pie-css',
      'footer[data-store="footer"]{background:' + CH + '!important;color:' + HU + '!important;padding-bottom:0!important}footer[data-store="footer"]>.container{padding:18px 16px 10px}footer[data-store="footer"]>.container *{color:#e2cdb4!important;fill:#e2cdb4}footer[data-store="footer"] .powered-by-logo svg,footer[data-store="footer"] .powered-by-logo img{filter:brightness(0) invert(.85)}' +
      '.ps-fin{position:relative;overflow:hidden;padding:60px 16px 40px;text-align:center;background:radial-gradient(90% 60% at 50% 0%,#5a3a26,' + CH + ' 70%)}.ps-fin .ps-hoja{mix-blend-mode:soft-light;opacity:.4}.ps-fin .in{position:relative;z-index:2}.ps-fin .ey{color:#e2b07c;justify-content:center}.ps-fin .ey:after{content:"";width:26px;height:1px;background:currentColor}' +
      '.ps-fin .mo{margin:14px 0 0;font:500 italic clamp(120px,38vw,280px)/.8 ' + TF + ';letter-spacing:-.04em;background:linear-gradient(180deg,#f6e4cc,#d8a874 60%,' + SU + ');-webkit-background-clip:text;background-clip:text;color:transparent;padding:0 .08em .1em}' +
      '.ps-fin p{margin:10px 0 22px;font:400 clamp(22px,6vw,34px)/1.1 ' + TF + ';color:' + HU + '}.ps-fin p em{color:#e2b07c}.ps-fin .lk{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 18px}.ps-fin .lk a,.ps-fin .lk span{display:inline-flex;align-items:center;gap:8px;font:400 13px/1 ' + BF + ';color:' + HU + '!important}.ps-fin .lk svg{width:17px;height:17px;color:#e2b07c}'
    );
    if (!$('script[src*="nevux.ar/firma.js"]')) { window.NEVUX_FIRMA = { texto: 'Creado y desarrollado por', tema: 'oscuro', ref: 'passi' }; var fs = document.createElement('script'); fs.src = 'https://nevux.ar/firma.js'; fs.defer = true; document.head.appendChild(fs); }
  }

  /* ======== CARRITO ======== */
  function carrito() {
    var m = $('#modal-cart'); if (!m || $('.ps-cb', m)) return;
    css('ps-cart-css',
      '#modal-cart,#modal-cart .modal-body{background:' + HU + '!important;color:' + TX + '!important}#modal-cart .modal-header{background:' + CH + '!important}#modal-cart .modal-header,#modal-cart .modal-header *{color:' + HU + '!important;fill:' + HU + '!important;font:500 24px/1 ' + TF + '!important}' +
      '#modal-cart .cart-item{background:#fff;border-radius:18px;padding:12px 10px!important;margin:12px 0 0!important;box-shadow:0 1px 0 ' + AR2 + ';border:0!important}#modal-cart .cart-item img{border-radius:60px 60px 8px 8px}#modal-cart .cart-item-name,#modal-cart .cart-item-name a{font:500 18px/1.1 ' + TF + '!important;color:' + NE + '!important;text-transform:capitalize}' +
      '#modal-cart .form-quantity{border-radius:99px!important;border:1px solid ' + AR2 + '!important}#modal-cart .cart-item-subtotal,#modal-cart .js-cart-item-subtotal{font:600 15px/1 ' + BF + '!important;color:' + NE + '!important}' +
      '#modal-cart .cart-totals-container{background:#fff;border-radius:18px;padding:14px!important;margin:12px 0 0}#modal-cart .js-cart-total{color:' + SU + '!important;font:600 24px/1 ' + BF + '!important}' +
      '#modal-cart .btn-primary,#modal-cart input.btn-primary{background:' + CH + '!important;border-color:' + CH + '!important;color:' + HU + '!important;min-height:56px;border-radius:99px!important;font:500 13px/1 ' + BF + '!important;letter-spacing:.2em!important;text-transform:uppercase}' +
      '#modal-cart .js-empty-ajax-cart .alert{background:transparent!important;border:0!important;padding:0!important;margin:0!important;font-size:0!important}' +
      '.ps-vac{display:none;text-align:center;padding:30px 10px 10px}.ps-vac .ar{width:120px;height:150px;margin:0 auto 16px;border-radius:60px 60px 12px 12px;background:' + AR + ';display:grid;place-items:center;color:' + SU + '}.ps-vac .ar svg{width:44px;height:44px}.ps-vac b{display:block;font:500 30px/1 ' + TF + ';color:' + NE + '}.ps-vac p{margin:8px 0 16px;font:300 14px/1.5 ' + BF + '}.ps-vac .bt{width:100%}' +
      '.ps-cb{margin:16px 0 10px;display:flex;flex-direction:column;gap:8px}.ps-cb .sx{padding:16px 0 4px;border-top:1px solid ' + AR2 + '}.ps-cb .hd{display:flex;justify-content:space-between;align-items:baseline;margin:0 0 10px}.ps-cb .hd b{font:500 24px/1 ' + TF + ';color:' + NE + '}.ps-cb .hd small{font:400 10px/1 ' + BF + ';letter-spacing:.2em;text-transform:uppercase;color:' + SU + '}' +
      '.ps-cb .rl{display:flex;gap:10px;overflow-x:auto;padding:0 0 8px;scrollbar-width:none}.ps-cb .rl::-webkit-scrollbar{display:none}.ps-cb .xi{flex:0 0 132px;background:#fff;border-radius:18px;padding:6px 6px 8px;text-align:center;box-shadow:0 1px 0 ' + AR2 + '}' +
      '.ps-cb .xi img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:60px 60px 10px 10px;background:' + AR + '}.ps-cb .xi b{display:block;margin:8px 2px 2px;font:500 16px/1.05 ' + TF + ';color:' + NE + '}.ps-cb .xi small{display:block;font:400 10px/1 ' + BF + ';letter-spacing:.14em;text-transform:uppercase;color:' + SU + '}.ps-cb .xi span{display:block;margin:5px 0 8px;font:600 13px/1 ' + BF + ';color:' + NE + '}' +
      '.ps-cb .xi button{width:100%;height:34px;border:0;border-radius:99px;background:' + CH + ';color:' + HU + ';font:500 11px/1 ' + BF + ';letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:background .3s}.ps-cb .xi button.ok{background:' + SA + '}' +
      '.ps-cb .pg{display:flex;align-items:center;gap:12px;background:' + CH + ';color:' + HU + ';border-radius:16px;padding:12px 14px}.ps-cb .pg b{font:500 40px/1 ' + TF + ';color:#e2b07c}.ps-cb .pg span{font:300 13px/1.35 ' + BF + '}.ps-cb .pg strong{display:block;font-weight:500;color:' + HU + '}' +
      '.ps-cb .r{display:flex;gap:12px;align-items:center;background:#fff;border-radius:14px;padding:11px 12px;font:300 13px/1.35 ' + BF + ';color:' + TX + '}.ps-cb .r svg{flex:none;width:34px;height:34px;padding:8px;border-radius:50%;background:' + AR + ';color:' + SU + '}.ps-cb .r b{display:block;font-weight:500;color:' + NE + '}' +
      '.ps-cb .wa{display:flex;align-items:center;justify-content:center;gap:10px;height:48px;border-radius:99px;border:1px solid #25a366;color:#1d8a55!important;font:500 12px/1 ' + BF + ';letter-spacing:.14em;text-transform:uppercase}.ps-cb .wa svg{width:18px;height:18px}'
    );
    var ex = (Q.extras || []).map(function (x) { return '<div class="xi"><img loading="lazy" src="' + esc(x[4]) + '" alt=""><b>' + esc(x[2]) + '</b><small>' + esc(x[1]) + '</small><span>' + esc(x[3]) + '</span><button data-id="' + esc(x[0]) + '" data-v="' + esc(x[1]) + '">+ Sumar</button></div>'; }).join('');
    var cb = '<div class="ps ps-cb">' +
      '<div class="sx"><div class="hd"><b>Completá tu look</b><small>Cuero 100% vacuno</small></div><div class="rl">' + ex + '</div></div>' +
      '<div class="pg"><b>6</b><span><strong>cuotas sin interés</strong>con tarjeta de crédito, con Pago Nube</span></div>' +
      '<div class="r">' + IC.ca + '<span><b>Envíos a todo el país</b>El costo se calcula con tu código postal al finalizar.</span></div>' +
      '<div class="r">' + IC.cb + '<span><b>Cambio de talle en 30 días</b>Sin uso y con su embalaje original. Lo pedís por WhatsApp.</span></div>' +
      '<div class="r">' + IC.fa + '<span><b>Directo de fábrica</b>Fabricación propia, cuero genuino.</span></div>' +
      '<a class="wa" href="' + wa('¡Hola Passi! Tengo una consulta sobre mi compra.') + '" target="_blank" rel="noopener">' + IC.wa + 'Consultanos por WhatsApp</a></div>';
    var row = $('.cart-row', m); if (row) row.insertAdjacentHTML('afterend', cb); else $('.modal-body', m).insertAdjacentHTML('beforeend', cb);
    var em = $('.js-empty-ajax-cart', m); if (em) em.insertAdjacentHTML('afterend', '<div class="ps ps-vac"><div class="ar">' + IC.bo + '</div><b>Tu carrito está vacío</b><p>Mirá las sandalias de la nueva temporada.</p><a class="bt" href="/sandalias-1dus7/">Ver sandalias' + IC.fl + '</a></div>');
    var vac = function () { var e = $('.js-empty-ajax-cart', m), v = $('.ps-vac', m); if (e && v) v.style.display = getComputedStyle(e).display !== 'none' ? 'block' : 'none'; };
    vac(); new MutationObserver(vac).observe(m, { attributes: true, subtree: true, attributeFilter: ['style', 'class'] });
    var refrescar = function () {
      return fetch(location.href, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
        var nm = new DOMParser().parseFromString(t, 'text/html'); var ok = 0;
        ['.js-ajax-cart-list', '.js-cart-subtotal', '.js-cart-total', '.js-cart-promotions', '.cart-totals-container'].forEach(function (s) { var a = $(s, m), b = $(s, nm); if (a && b) { a.innerHTML = b.innerHTML; ok++; } });
        $$('.js-cart-widget-amount').forEach(function (a) { var b = $('.js-cart-widget-amount', nm); if (b) a.innerHTML = b.innerHTML; });
        var ne = $('.js-empty-ajax-cart', nm), oe = $('.js-empty-ajax-cart', m); if (ne && oe) oe.setAttribute('style', ne.getAttribute('style') || '');
        $$('.js-visible-on-cart-filled', m).forEach(function (x) { x.style.display = ''; });
        if (!ok) throw 0; vac();
      });
    };
    $$('.ps-cb .xi button', m).forEach(function (bt) {
      bt.onclick = function (e) {
        e.preventDefault(); if (bt.disabled) return; bt.disabled = true; var tx = bt.innerHTML; bt.innerHTML = 'Sumando…';
        var fd = new FormData(); fd.append('add_to_cart', bt.dataset.id); fd.append('quantity', '1'); if (bt.dataset.v) fd.append('variation[0]', bt.dataset.v);
        fetch('/comprar/', { method: 'POST', body: fd, credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest' } }).then(function (r) { return r.json(); }).then(function (j) {
          if (!j || !j.success) throw 0; return refrescar().then(function () { bt.innerHTML = '✓ Sumado'; bt.classList.add('ok'); setTimeout(function () { bt.innerHTML = tx; bt.classList.remove('ok'); bt.disabled = false; }, 2200); }, function () { sessionStorage.setItem('psCarro', '1'); location.reload(); });
        }).catch(function () { bt.innerHTML = 'Sin stock'; setTimeout(function () { bt.innerHTML = tx; bt.disabled = false; }, 2000); });
      };
    });
    if (sessionStorage.getItem('psCarro')) { sessionStorage.removeItem('psCarro'); setTimeout(function () { var t = $('[data-toggle="#modal-cart"]'); if (t) t.click(); }, 900); }
  }

  function aviso() {
    var hd = $('.js-head-main'); if (!hd || $('.ps-adv')) return;
    var t = ['Calzado femenino de cuero', 'Directo de fábrica', '6 cuotas sin interés', 'Envíos a todo el país', 'Cambio de talle en 30 días', 'Primavera Verano 2027'];
    var s = t.map(function (x) { return '<span>' + x + '</span>'; }).join(''); hd.insertAdjacentHTML('afterbegin', '<div class="ps ps-adv"><div>' + s + s + '</div></div>');
  }
  function go() {
    try { aviso(); logo(); tarjetas(); listado(); if (esHome) inicio(); if (esProd) ficha(); pieInfo(); pie(); carrito(); } catch (e) { console.error('PASSI', e); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  var tmo; new MutationObserver(function () { clearTimeout(tmo); tmo = setTimeout(tarjetas, 250); }).observe(document.documentElement, { childList: true, subtree: true });
})();
