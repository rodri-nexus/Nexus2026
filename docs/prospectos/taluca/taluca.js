/* TALUCA PERFUMERY · diseño propio Nevux (vista previa)
   Idea: la noche y el oro de su marca. Negro, dorado cromado y una bruma dorada que se mueve como un perfume en el aire.
   Textos de su tienda y de sus reels (@talucaperfumery). Precios, cuotas, descuento por transferencia y stock leídos de la tienda. Nada inventado. */
(function () {
  var C = window.NEVUX_CFG || {}, Q = C.taluca; if (!Q || window.__tlOk) return; window.__tlOk = 1;
  var NE = '#070707', N2 = '#101010', N3 = '#171614', OR = '#c9a24a', OR2 = '#e6c46f', OR3 = '#8a6a26', BL = '#f6f2ea', GR = '#a8a29a';
  var TF = "'Oswald',Impact,sans-serif", BF = "'Inter',system-ui,sans-serif", SF = "'Cormorant Garamond',Georgia,serif";
  var WA = C.whatsapp || '', P = location.pathname, esHome = P === '/' || P === '', esProd = /\/productos\/[^/]+/.test(P);
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var M = function (n) { return (Q.media || 'https://nevux.ar/media/taluca/') + n; };
  var wa = function (t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); };
  var $n = function (n) { return '$' + Math.round(n).toLocaleString('es-AR'); };
  var $d = function (n) { var r = Math.round(n * 100) / 100; return '$' + r.toLocaleString('es-AR', { minimumFractionDigits: r % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
  var num = function (s) { return s ? +String(s).replace(/[^\d,]/g, '').replace(',', '.') : 0; };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.getElementById('tl-f')) { var lk = document.createElement('link'); lk.id = 'tl-f'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Cormorant+Garamond:ital,wght@1,500&display=swap'; document.head.appendChild(lk); }
  function css(id, s) { if (document.getElementById(id)) return; var e = document.createElement('style'); e.id = id; e.textContent = s; document.head.appendChild(e); }
  var IC = {
    fl: '<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.2.5.1.6 0l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.4z"/></svg>',
    ca: '<svg viewBox="0 0 24 24"><path d="M2 6h11v10H2zM13 10h4l3 3v3h-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="6" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    tj: '<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M2.5 9.5h19M6 15h4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    tr: '<svg viewBox="0 0 24 24"><path d="M4 9h13l-3-3M20 15H7l3 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ok: '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    pi: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    lo: '<svg viewBox="0 0 24 24"><path d="M3 10l1.5-5h15L21 10M4 10v10h16V10M3 10h18M9 20v-6h6v6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    ma: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 6l8.5 7 8.5-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    fr: '<svg viewBox="0 0 24 24"><path d="M9 3h6v3H9zM10 6v2M14 6v2M7 8h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 14h6" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'
  };
  // Destello: la chispa dorada que separa sus textos
  var CH = '<svg class="tl-ch" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1c.6 5.6 4.4 9.4 11 11-6.6 1.6-10.4 5.4-11 11-.6-5.6-4.4-9.4-11-11 6.6-1.6 10.4-5.4 11-11z" fill="currentColor"/></svg>';
  var ETQ = function (t) { return '<div class="tl-eb tl-rv">' + CH + '<span>' + esc(t) + '</span></div>'; };

  /* ======== DATOS ======== */
  // [id, nombre, url, img, precio, precioTransferencia, stock, familia, genero, destacado]
  var PR = (Q.productos || []).map(function (a) { return { id: a[0], n: a[1], u: a[2], img: a[3], p: a[4], t: a[5], st: a[6], f: a[7], g: a[8] }; });
  var porUrl = function (u) { for (var i = 0; i < PR.length; i++) if (PR[i].u === u) return PR[i]; };
  var FAM = { nicho: 'Nicho', disenador: 'Diseñador', arabe: 'Árabe' };
  function datos(el) {
    var n = el && (el.matches && el.matches('[data-variants]') ? el : el.querySelector('[data-variants]') || el.closest('[data-variants]')); if (!n) return null;
    try { var v = JSON.parse(n.getAttribute('data-variants')); } catch (e) { return null; }
    if (!v || !v.length) return null; var a = v.filter(function (x) { return x.available; }), x = a[0] || v[0], st = 0, cu = 0;
    v.forEach(function (y) { if (y.available) st += (y.stock == null ? 99 : y.stock); });
    try { var ins = typeof x.installments_data === 'string' ? JSON.parse(x.installments_data) : x.installments_data; Object.keys(ins || {}).forEach(function (k) { Object.keys(ins[k]).forEach(function (q) { if (ins[k][q].without_interests && +q > cu) cu = +q; }); }); } catch (e) {}
    return { p: x.price_number, c: x.compare_at_price_number, t: num(x.price_with_payment_discount_short), st: st, cu: cu, ok: a.length > 0 };
  }
  var pct = function (d) { return d.t && d.p > d.t ? Math.round((1 - d.t / d.p) * 100) : 0; };
  function caja(d, grande, u) {
    if (!d || !d.p) return '';
    var h = '<div class="tl-cj' + (grande ? ' g' : '') + '">';
    if (d.c && d.c > d.p) h += '<div class="li"><s>' + $n(d.c) + '</s></div>';
    h += '<div class="pr">' + $n(d.p) + '</div>';
    if (d.t && d.t < d.p) h += '<div class="tf"><b>' + $n(d.t) + '</b><span>con transferencia · ' + pct(d) + '% OFF</span></div>';
    if (d.cu > 1) h += '<div class="cu">' + IC.tj + '<span><b>' + d.cu + ' cuotas sin interés</b> de ' + $d(d.p / d.cu) + '</span></div>';
    if (d.ok === false || d.st === 0) h += '<div class="qd no">Sin stock por ahora</div>';
    else if (d.st && d.st <= 3) h += '<div class="qd">' + (d.st === 1 ? 'Queda 1 unidad' : 'Quedan ' + d.st + ' unidades') + '</div>';
    if (!grande) h += '<a class="vm" href="' + esc(u || '#') + '">Ver más' + IC.fl + '</a>';
    return h + '</div>';
  }
  var sello = function (d) { var x = pct(d); return x ? '<span class="tl-of"><b>' + x + '%</b><i>OFF</i><small>transferencia</small></span>' : ''; };
  function tarjeta(p, i) {
    var d = { p: p.p, t: p.t, st: p.st, cu: 6, ok: p.st > 0 };
    return '<article class="tl-tj tl-mi tl-rv" style="transition-delay:' + (((i || 0) % 2) * 90) + 'ms"><a class="im" href="' + esc(p.u) + '"><img loading="lazy" src="' + esc(p.img) + '" alt="' + esc(p.n) + '">' + sello(d) + (p.f ? '<span class="fm">' + FAM[p.f] + '</span>' : '') + '</a>' +
      '<div class="tx"><a href="' + esc(p.u) + '" class="nm">' + esc(p.n) + '</a>' + caja(d, false, p.u) + '</div></article>';
  }

  css('tl-base',
    'html,body{overflow-x:clip}body{background:' + NE + '!important;color:' + BL + '}' +
    '.tl,.tl *{box-sizing:border-box}.tl{position:relative;font-family:' + BF + ';color:' + BL + ';-webkit-font-smoothing:antialiased}.tl a{text-decoration:none!important}.tl svg{display:block}' +
    '.tl h1,.tl h2,.tl h3{font-family:' + TF + '!important;font-weight:600!important;letter-spacing:.01em!important;margin:0;text-transform:uppercase!important;color:' + BL + '}' +
    '.tl-eb{display:inline-flex;align-items:center;gap:9px;font:600 11px/1.2 ' + BF + ';letter-spacing:.28em;text-transform:uppercase;color:' + OR2 + '}.tl-eb .tl-ch{width:13px;height:13px;color:' + OR + '}' +
    '.tl-s{position:relative;padding:60px 18px}.tl-s.n2{background:' + N2 + '}.tl-in{max-width:1180px;margin:0 auto;position:relative}' +
    '.tl-s h2{margin:14px 0 12px;font-size:clamp(36px,10.5vw,68px)!important;line-height:.98!important}.tl-s h2 em{font:500 italic 1.02em/1 ' + SF + ';text-transform:none;letter-spacing:0;color:' + OR2 + '}' +
    '.tl-s .ld{margin:0 0 26px;max-width:560px;font:300 15.5px/1.65 ' + BF + ';color:#cfc8bd}' +
    '.tl-rv{opacity:0;transform:translateY(24px);transition:opacity .9s ease,transform .9s cubic-bezier(.2,.8,.2,1)}.tl-rv.on{opacity:1;transform:none}' +
    // Oro cromado como su logo
    '.tl-cr{background:linear-gradient(100deg,#7a5a1e 0%,#f6e3a6 20%,#c9a24a 38%,#fff3c9 52%,#9c7a2e 70%,#e9cc7c 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent;animation:tlCr 7s ease-in-out infinite}@keyframes tlCr{0%,100%{background-position:0 0}50%{background-position:100% 0}}' +
    '.tl-bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 24px;font:600 13.5px/1 ' + TF + ';letter-spacing:.14em;text-transform:uppercase;transition:transform .2s,background .3s,color .3s;clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%)}.tl-bt svg{width:18px;height:18px}.tl-bt:active{transform:scale(.98)}' +
    '.tl-b1{background:linear-gradient(100deg,#a8812f,#e8c872 45%,#b48c38);color:' + NE + '!important}.tl-b1:hover{filter:brightness(1.1)}.tl-b2{background:' + BL + ';color:' + NE + '!important}.tl-b3{background:transparent;color:' + OR2 + '!important;box-shadow:inset 0 0 0 1px ' + OR + '}.tl-bw{background:#1f9d55;color:#fff!important}' +
    // Cinta superior
    '.tl-ci{background:linear-gradient(90deg,#8a6a26,#e2c06c,#8a6a26);color:' + NE + ';overflow:hidden;white-space:nowrap;font:600 11px/1 ' + TF + ';letter-spacing:.2em;text-transform:uppercase;padding:9px 0}.tl-ci .tr{display:inline-flex;align-items:center;gap:22px;animation:tlMq 34s linear infinite;padding-left:22px}.tl-ci .tl-ch{width:10px;height:10px}@keyframes tlMq{to{transform:translateX(-50%)}}' +
    '.js-head-main{background:' + NE + '!important;border-bottom:1px solid rgba(201,162,74,.25)!important}.js-head-main,.js-head-main *:not(.tl-ci):not(.tl-ci *){color:' + BL + '!important}.js-head-main svg{fill:' + BL + '!important}.js-head-main .tl-ci svg{fill:currentColor!important}.js-head-main .js-cart-widget-amount,.js-head-main .badge{background:' + OR + '!important;color:' + NE + '!important}' +
    '.js-notification-cookie-banner,[data-store="newsletter-form-popup"],.js-newsletter-popup,.modal-home-promotional{display:none!important}' +
    // Tarjetas
    '.tl-mi{position:relative;display:flex;flex-direction:column;background:' + N3 + ';border:1px solid rgba(201,162,74,.16);height:100%;transition:transform .35s,border-color .35s,box-shadow .35s}.tl-mi:hover{transform:translateY(-4px);border-color:' + OR + ';box-shadow:0 22px 40px -22px rgba(201,162,74,.45)}' +
    '.tl-mi .im{position:relative;display:block;aspect-ratio:1;overflow:hidden;background:#fff}.tl-mi .im img{width:100%;height:100%;object-fit:contain;transition:transform 1.2s cubic-bezier(.2,.8,.2,1)}.tl-mi:hover .im img{transform:scale(1.06)}' +
    '.tl-mi .fm{position:absolute;right:0;bottom:0;background:' + NE + ';color:' + OR2 + ';padding:6px 9px;font:600 9.5px/1 ' + BF + ';letter-spacing:.2em;text-transform:uppercase}' +
    '.tl-of{position:absolute;left:8px;top:8px;z-index:3;display:grid;grid-template-columns:auto auto;align-items:end;column-gap:4px;padding:7px 9px 6px;background:' + NE + ';box-shadow:inset 0 0 0 1px ' + OR + ',0 8px 18px -8px rgba(0,0,0,.7);clip-path:polygon(0 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%)}.tl-of b{font:600 22px/.85 ' + TF + ';background:linear-gradient(180deg,#f6e3a6,#c9a24a);-webkit-background-clip:text;background-clip:text;color:transparent}.tl-of i{font:600 10px/1 ' + TF + ';font-style:normal;letter-spacing:.12em;color:' + OR2 + '}.tl-of small{grid-column:1/-1;margin-top:3px;font:500 8px/1 ' + BF + ';letter-spacing:.18em;text-transform:uppercase;color:' + GR + '}' +
    '.tl-mi .tx{flex:1;display:flex;flex-direction:column;padding:12px 10px 12px}.tl-mi .nm{font:500 15.5px/1.15 ' + TF + '!important;letter-spacing:.02em;text-transform:uppercase;color:' + BL + '!important;min-height:2.3em}' +
    '.tl-cj{margin:8px 0 0;flex:1;display:flex;flex-direction:column;gap:6px;font-family:' + BF + '}.tl-cj .li s{font:400 11.5px/1 ' + BF + ';color:' + GR + '}.tl-cj .pr{font:600 20px/1 ' + BF + ';color:' + BL + ';letter-spacing:-.01em}' +
    '.tl-cj .tf{display:flex;flex-direction:column;gap:3px;padding:8px 9px;background:linear-gradient(100deg,rgba(201,162,74,.18),rgba(201,162,74,.06));border-left:2px solid ' + OR + '}.tl-cj .tf b{font:700 16px/1 ' + BF + ';color:' + OR2 + '}.tl-cj .tf span{font:500 10.5px/1.2 ' + BF + ';color:#e9dcc0}' +
    '.tl-cj .cu{display:flex;align-items:center;gap:7px;font:400 11px/1.3 ' + BF + ';color:#d8d2c8}.tl-cj .cu svg{flex:none;width:16px;height:16px;color:' + OR + '}.tl-cj .cu b{font-weight:600;color:' + BL + '}' +
    '.tl-cj .qd{display:flex;align-items:center;gap:6px;font:600 11px/1 ' + BF + ';color:#ffb36b}.tl-cj .qd:before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor;animation:tlLt 1.4s infinite}.tl-cj .qd.no{color:' + GR + '}.tl-cj .qd.no:before{animation:none}@keyframes tlLt{50%{opacity:.25}}' +
    '.tl-cj .vm{margin-top:auto;display:flex;align-items:center;justify-content:center;gap:8px;min-height:40px;background:transparent;box-shadow:inset 0 0 0 1px ' + OR + ';color:' + OR2 + '!important;font:600 12px/1 ' + TF + ';letter-spacing:.16em;text-transform:uppercase;clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%);transition:all .3s}.tl-cj .vm svg{width:15px;height:15px}.tl-cj .vm:hover{background:' + OR + ';color:' + NE + '!important}' +
    '.tl-cj.g{gap:9px}.tl-cj.g .pr{font-size:34px}.tl-cj.g .tf{padding:12px 14px}.tl-cj.g .tf b{font-size:24px}.tl-cj.g .tf span{font-size:12.5px}.tl-cj.g .cu{font-size:13.5px;padding:11px 12px;background:' + N3 + '}.tl-cj.g .cu svg{width:20px;height:20px}.tl-cj.g .qd{font-size:12.5px}' +
    '.tl-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(min-width:900px){.tl-g{grid-template-columns:repeat(4,1fr);gap:18px}}' +
    // Tarjetas de la tienda en listados
    '.js-item-product.tl-it .item{background:' + N3 + ';border:1px solid rgba(201,162,74,.16);height:100%;display:flex;flex-direction:column}.js-item-product.tl-it{margin-bottom:10px!important;padding:0 5px!important}.js-item-product.tl-it .item-image{background:#fff}' +
    '.js-item-product.tl-it .item-description{flex:1;display:flex;flex-direction:column;padding:12px 10px!important;text-align:left!important}.js-item-product.tl-it .item-description>a{display:flex;flex-direction:column;flex:1}' +
    '.js-item-product.tl-it .js-item-name{font:500 15.5px/1.15 ' + TF + '!important;letter-spacing:.02em;text-transform:uppercase;color:' + BL + '!important;opacity:1!important;margin:0!important;text-align:left!important}.js-item-product.tl-it .item-price-container,.js-item-product.tl-it .item-actions{display:none!important}' +
    '.js-item-product [data-store="product-item-offer-label"],.js-item-product .js-stock-label:empty,.js-item-product .js-shipping-label{display:none!important}.js-item-product .labels{position:absolute;left:8px;top:8px;z-index:3}.js-item-product .tl-of{position:absolute}' +
    '.js-item-product .js-stock-label:not(:empty){background:' + NE + '!important;color:' + GR + '!important;border:1px solid ' + GR + '!important;border-radius:0!important;font:600 10px/1 ' + BF + '!important;letter-spacing:.14em;text-transform:uppercase}' +
    '.tl-row{display:flex!important;flex-wrap:wrap}.tl-row>.js-item-product{display:flex}'
  );
  var revelar = function () {
    var els = $$('.tl-rv:not(.on)'); if (!('IntersectionObserver' in window) || reduce) { els.forEach(function (e) { e.classList.add('on'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (e) { io.observe(e); });
  };

  // Bruma dorada: partículas suaves que suben, como un perfume en el aire
  function bruma(cv, cant) {
    if (!cv || reduce) return;
    var cx = cv.getContext('2d'), W, H, dpr = Math.min(2, devicePixelRatio || 1), Ps = [], vis = true;
    var med = function () { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    med(); addEventListener('resize', med);
    for (var i = 0; i < (cant || 12); i++) { var o = i % 3 === 0; Ps.push({ x: Math.random() * W, y: Math.random() * H, r: 80 + Math.random() * 120, vx: (Math.random() - .5) * .3, vy: -.12 - Math.random() * .25, o: Math.random() * 6.28, c: o ? '226,186,100' : '255,246,226', a: o ? .14 : .05 }); }
    var ch = []; for (var j = 0; j < 40; j++) ch.push({ x: Math.random(), y: Math.random(), v: .15 + Math.random() * .5, r: .5 + Math.random() * 1.4, o: Math.random() * 6.28 });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }).observe(cv);
    (function loop(t) {
      requestAnimationFrame(loop); if (!vis) return;
      cx.clearRect(0, 0, W, H); cx.globalCompositeOperation = 'lighter';
      Ps.forEach(function (p) {
        p.x += p.vx + Math.sin(t / 2600 + p.o) * .25; p.y += p.vy;
        if (p.y < -p.r) { p.y = H + p.r; p.x = Math.random() * W; } if (p.x < -p.r) p.x = W + p.r; if (p.x > W + p.r) p.x = -p.r;
        var g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r); g.addColorStop(0, 'rgba(' + p.c + ',' + p.a + ')'); g.addColorStop(1, 'rgba(' + p.c + ',0)');
        cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
      });
      ch.forEach(function (c) {
        c.y -= c.v / H * 1.2; if (c.y < -.02) { c.y = 1.02; c.x = Math.random(); }
        var x = c.x * W + Math.sin(t / 900 + c.o) * 8, y = c.y * H, al = .5 + .5 * Math.sin(t / 260 + c.o * 3);
        cx.fillStyle = 'rgba(240,' + (200 + (c.o * 8 | 0)) + ',120,' + (al * .7) + ')'; cx.beginPath(); cx.arc(x, y, c.r, 0, 6.283); cx.fill();
      });
      cx.globalCompositeOperation = 'source-over';
    })(0);
  }

  /* ======== LOGO: el rocío del perfume ======== */
  // Distinto a los otros: no gira, no se escribe ni sale como el sol. Una nube de gotas doradas lo rocía y el logo aparece desde la bruma, enfocándose.
  function logo() {
    var img = $('.js-head-main .logo-img'); if (!img || img.closest('.tl-lg')) return;
    var w = document.createElement('span'); w.className = 'tl-lg'; img.parentNode.insertBefore(w, img); w.appendChild(img);
    var g = ''; for (var i = 0; i < 16; i++) g += '<i style="--y:' + (Math.round((Math.random() * 2 - 1) * 34)) + 'px;--d:' + (i * .045).toFixed(2) + 's;--s:' + (2 + Math.random() * 3).toFixed(1) + 'px;--x:' + (60 + Math.random() * 40 | 0) + '%"></i>';
    w.insertAdjacentHTML('beforeend', '<span class="go">' + g + '</span><span class="br"></span><span class="sh"></span>');
    var src = img.currentSrc || img.src;
    css('tl-lg-css',
      '.tl-lg{position:relative;display:inline-block;line-height:0;isolation:isolate}.tl-lg img{position:relative;z-index:1}' +
      '.tl-lg .go{position:absolute;left:0;top:50%;width:100%;height:0;z-index:2;pointer-events:none}.tl-lg .go i{position:absolute;left:4%;top:0;width:var(--s);height:var(--s);border-radius:50%;background:radial-gradient(circle,#fff3c9,#c9a24a 60%,transparent);opacity:0;box-shadow:0 0 6px rgba(230,196,111,.9)}' +
      '.tl-lg .br{position:absolute;left:-10%;top:-20%;width:120%;height:140%;z-index:0;background:radial-gradient(60% 50% at 30% 50%,rgba(201,162,74,.35),transparent 70%);opacity:0;filter:blur(6px)}' +
      '.tl-lg .sh{position:absolute;inset:0;z-index:3;pointer-events:none;background:linear-gradient(105deg,transparent 40%,rgba(255,243,201,.95) 49%,transparent 58%);background-size:300% 100%;background-position:100% 0;-webkit-mask:url(' + src + ') center/100% 100% no-repeat luminance;mask:url(' + src + ') center/100% 100% no-repeat luminance;mix-blend-mode:screen}' +
      '.tl-lg.on img{animation:tlFo 3s cubic-bezier(.3,.6,.2,1) both}.tl-lg.on .go i{animation:tlGo 3s cubic-bezier(.2,.7,.3,1) both;animation-delay:var(--d)}.tl-lg.on .br{animation:tlBr 3s ease-out both}.tl-lg.on .sh{animation:tlSh 6s 1.6s ease-in-out infinite}' +
      '@keyframes tlFo{0%,15%{opacity:0;filter:blur(12px) brightness(1.8);transform:scale(1.08)}85%,100%{opacity:1;filter:none;transform:none}}' +
      '@keyframes tlGo{0%{opacity:0;transform:translate(0,0) scale(.5)}5%{opacity:1}60%{opacity:.9;transform:translate(calc(var(--x) * 3.2),var(--y)) scale(1)}95%,100%{opacity:0;transform:translate(calc(var(--x) * 3.8),calc(var(--y) * 1.3)) scale(.3)}}' +
      '@keyframes tlBr{0%,5%{opacity:0;transform:scaleX(.3);transform-origin:0 50%}55%{opacity:1;transform:none}100%{opacity:0}}' +
      '@keyframes tlSh{0%{background-position:100% 0}35%,100%{background-position:0 0}}' +
      '@media (prefers-reduced-motion:reduce){.tl-lg *{animation:none!important}}'
    );
    var go = function () { w.classList.remove('on'); void w.offsetWidth; w.classList.add('on'); };
    window.tlLogo = go;
    if (document.readyState === 'complete') setTimeout(go, 300); else addEventListener('load', function () { setTimeout(go, 300); });
  }

  function cinta() {
    var hd = $('.js-head-main'); if (!hd || $('.tl-ci')) return;
    var t = ['Perfumes 100% originales', 'Diseñador · Nicho · Árabes', '6 cuotas sin interés', 'Descuento con transferencia', 'Envíos a todo el país', 'Local en San Juan'];
    var s = t.map(function (x) { return '<span>' + x + '</span>' + CH; }).join(''); hd.insertAdjacentHTML('afterbegin', '<div class="tl tl-ci"><div class="tr">' + s + s + '</div></div>');
    var ad = $('.js-adbar, [data-store="adbar"], .section-adbar'); if (ad && !ad.closest('.tl')) ad.style.display = 'none';
  }

  /* ======== PORTADA ======== */
  function inicio() {
    var cont = $('.js-home-sections-container'); if (!cont || $('.tl-home')) return;
    var dis = PR.filter(function (p) { return p.st > 0; });
    var best = (Q.best || []).map(porUrl).filter(function (p) { return p && p.st > 0; });
    var ella = dis.filter(function (p) { return p.g === 'f'; }).slice(0, 8), el = dis.filter(function (p) { return p.g === 'm'; }).slice(0, 8);
    var h = '';
    h += '<section class="tl-he"><div class="bg"><img src="' + M('hero-arabes.webp') + '" alt="Perfumes en Taluca"></div><canvas class="tl-bm"></canvas><div class="vel"></div>' +
      '<div class="tx"><div class="tl-eb">' + CH + '<span>Perfumería · San Juan</span></div>' +
      '<h1><span class="tl-cr">Perfumería</span><span class="tl-cr">original</span><em>atención personalizada</em></h1><p>Seleccionamos perfumes 100% originales de diseñador, nicho y perfumería árabe. Comprá online con envíos a todo el país.</p>' +
      '<div class="bts"><a class="tl-bt tl-b1" href="/productos/">Ver perfumes ' + IC.fl + '</a><a class="tl-bt tl-b2" href="/arabe/">Árabes</a></div></div></section>';
    h += '<section class="tl-hi"><div class="hd">' + CH + '<span>Historias destacadas</span><small>Tocá para ver</small></div><div class="rw">' + (Q.historias || []).map(function (x, i) {
      return '<button class="it" data-h="' + i + '"><span class="ar"><span class="cv"><img src="' + M(x.v + '.jpg') + '" alt=""></span></span><b>' + esc(x.t) + '</b></button>'; }).join('') + '</div></section>';
    var pl = ['Diseñador', 'Nicho', 'Perfumería árabe', '100% originales', 'Envíos a todo el país'].map(function (t) { return '<span>' + esc(t) + '</span>' + CH; }).join('');
    h += '<div class="tl-pa"><div class="tr">' + pl + pl + pl + '</div></div>';
    h += '<section class="tl-s tl-mu"><canvas class="tl-bm"></canvas><div class="tl-in">' + ETQ('Elegí tu mundo') + '<h2 class="tl-rv">Tres formas<br>de <em>perfumarte</em></h2><div class="ls">' +
      (Q.mundos || []).map(function (m, i) { return '<a class="mw tl-rv" style="transition-delay:' + (i * 110) + 'ms" href="' + esc(m[1]) + '"><img loading="lazy" src="' + M(m[2]) + '" alt="' + esc(m[0]) + '"><div class="ov"><span class="n">0' + (i + 1) + '</span><h3>' + esc(m[0]) + '</h3><p>' + esc(m[3]) + '</p><span class="ve">Ver ' + esc(m[0].toLowerCase()) + IC.fl + '</span></div></a>'; }).join('') + '</div></div></section>';
    h += '<section class="tl-s n2 tl-be"><div class="tl-in"><div class="hd">' + ETQ('Más vendidos') + '<a class="tl-ln" href="/productos/">Ver todo ' + IC.fl + '</a></div><h2 class="tl-rv">Los que <em>más eligen</em></h2><div class="tl-g">' + best.slice(0, 8).map(tarjeta).join('') + '</div></div></section>';
    h += '<section class="tl-s tl-pe"><div class="tl-in">' + ETQ('Para regalar o regalarte') + '<h2 class="tl-rv">¿Para <em>quién es?</em></h2><div class="tb tl-rv"><button class="on" data-t="f">Para ella</button><button data-t="m">Para él</button></div>' +
      '<div class="pn on" data-t="f"><div class="sc">' + ella.map(tarjeta).join('') + '</div><a class="tl-bt tl-b3" href="/femeninos/">Ver todos los femeninos ' + IC.fl + '</a></div>' +
      '<div class="pn" data-t="m"><div class="sc">' + el.map(tarjeta).join('') + '</div><a class="tl-bt tl-b3" href="/masculinos/">Ver todos los masculinos ' + IC.fl + '</a></div></div></section>';
    var mk = (Q.marcas || []), m1 = mk.filter(function (x, i) { return i % 2 === 0; }), m2 = mk.filter(function (x, i) { return i % 2; });
    var fila = function (l) { var s = l.map(function (x) { return '<a href="' + esc(x[1]) + '"><img loading="lazy" src="' + esc(x[2]) + '" alt="' + esc(x[0]) + '"></a>'; }).join(''); return s + s; };
    h += '<section class="tl-s n2 tl-mk"><div class="tl-in">' + ETQ('Nuestras marcas') + '<h2 class="tl-rv">Las marcas <em>que traemos</em></h2></div><div class="fl">' + fila(m1) + '</div><div class="fl r">' + fila(m2) + '</div></section>';
    h += '<section class="tl-s tl-lo"><div class="tl-in"><div class="g"><div class="v tl-rv"><video src="' + M('local.mp4') + '" poster="' + M('local.jpg') + '" muted loop playsinline preload="none"></video></div><div class="t">' + ETQ('El local') + '<h2 class="tl-rv">No es solo una <em>perfumería</em></h2>' +
      '<p class="ld tl-rv">En Taluca creamos un espacio pensado para que puedas conocer, probar y descubrir perfumes únicos.</p>' +
      '<div class="dt tl-rv"><span>' + IC.pi + esc(Q.direccion) + '</span><span>' + IC.fr + 'Vení a probar tu próxima fragancia</span></div>' +
      '<div class="bts tl-rv"><a class="tl-bt tl-b1" href="' + esc(Q.maps) + '" target="_blank" rel="noopener">Cómo llegar ' + IC.fl + '</a><a class="tl-bt tl-bw" href="' + wa('¡Hola Taluca! Quería hacerles una consulta.') + '" target="_blank" rel="noopener">' + IC.wa + 'WhatsApp</a></div></div></div></div></section>';
    h += '<section class="tl-s n2 tl-rl"><div class="tl-in">' + ETQ('@talucaperfumery') + '<h2 class="tl-rv">Así se vive <em>Taluca</em></h2><div class="rw">' + (Q.reels || []).map(function (r, i) {
      return '<a class="v tl-rv" style="transition-delay:' + (i * 90) + 'ms" href="' + esc(Q.instagram) + '" target="_blank" rel="noopener"><video src="' + M(r[0] + '.mp4') + '" poster="' + M(r[0] + '.jpg') + '" muted loop playsinline preload="none"></video><span class="c">' + IC.ig + esc(r[1]) + '</span></a>'; }).join('') + '</div></div></section>';
    h += '<section class="tl-s tl-bn"><div class="tl-in"><div class="g">' + [[IC.ok, 'Perfumes 100% originales', 'Diseñador, nicho y perfumería árabe.'], [IC.tr, 'Descuento con transferencia', 'Pagando por transferencia, el precio baja en el momento.'], [IC.tj, '6 cuotas sin interés', 'Con tarjeta de crédito, con Pago Nube.'], [IC.ca, 'Envíos a todo el país', 'Recibí tu perfume estés donde estés.']].map(function (b, i) { return '<div class="c tl-rv" style="transition-delay:' + (i * 80) + 'ms">' + b[0] + '<b>' + b[1] + '</b><span>' + b[2] + '</span></div>'; }).join('') + '</div></div></section>';
    var w = document.createElement('div'); w.className = 'tl tl-home'; w.innerHTML = h; cont.parentNode.insertBefore(w, cont); cont.style.display = 'none';
    css('tl-home-css',
      '.tl-bm{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none}' +
      '.tl-he{position:relative;height:calc(100svh - 200px);min-height:560px;max-height:900px;overflow:hidden;background:#000}.tl-he .bg{position:absolute;inset:0}.tl-he .bg img{width:100%;height:100%;object-fit:cover;object-position:50% 30%;opacity:.8;animation:tlZo 20s ease-in-out infinite alternate}@keyframes tlZo{to{transform:scale(1.1)}}' +
      '.tl-he .vel{position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(7,7,7,.55) 0%,rgba(7,7,7,0) 25%,rgba(7,7,7,.3) 45%,rgba(7,7,7,.96) 82%)}' +
      '.tl-he .tx{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:0 20px 26px;max-width:1180px;margin:0 auto}.tl-he .tl-eb{background:rgba(0,0,0,.6);padding:8px 11px;border-left:2px solid ' + OR + ';animation:tlIn 1s both}' +
      '.tl-he h1{margin:12px 0 12px;font-size:clamp(50px,14.5vw,130px)!important;line-height:.9!important}.tl-he h1 span{display:block;animation:tlIn 1.1s cubic-bezier(.2,.8,.2,1) both}.tl-he h1 span+span{animation-delay:.12s}.tl-he h1 em{display:block;margin-top:6px;font:500 italic clamp(26px,7.6vw,52px)/1 ' + SF + ';text-transform:none;letter-spacing:0;color:' + BL + ';animation:tlIn 1.1s .24s both}' +
      '.tl-he p{margin:0 0 22px;max-width:440px;font:300 15px/1.55 ' + BF + ';color:#dcd5ca;animation:tlIn 1.1s .34s both}.tl-he .bts{display:flex;gap:10px;flex-wrap:wrap;animation:tlIn 1.1s .46s both}.tl-he .bts a{flex:1;min-width:150px;max-width:240px}@keyframes tlIn{from{opacity:0;transform:translateY(24px)}}' +
      '.tl-hi{background:radial-gradient(90% 80% at 50% 0%,#1c160b,' + NE + ' 70%);padding:24px 14px 34px;position:relative;z-index:3}.tl-hi .hd{display:flex;align-items:center;gap:9px;margin:0 4px 18px;font:600 13px/1 ' + TF + ';letter-spacing:.14em;text-transform:uppercase;color:#fff}.tl-hi .hd .tl-ch{width:12px;height:12px;color:' + OR + '}.tl-hi .hd small{margin-left:auto;font:500 10.5px/1 ' + BF + ';letter-spacing:.14em;color:' + GR + '}' +
      '.tl-hi .rw{display:flex;gap:14px;overflow-x:auto;scrollbar-width:none;padding:0 4px}.tl-hi .rw::-webkit-scrollbar{display:none}.tl-hi .it{flex:none;display:flex;flex-direction:column;align-items:center;gap:9px;background:none;border:0;padding:0;cursor:pointer}' +
      '.tl-hi .ar{display:block;width:76px;height:76px;border-radius:50%;padding:2.5px;background:conic-gradient(from 0deg,#7a5a1e,#f6e3a6,#c9a24a,#fff3c9,#8a6a26,#e9cc7c,#7a5a1e);animation:tlGi 5s linear infinite}.tl-hi .cv{display:block;width:100%;height:100%;border-radius:50%;overflow:hidden;border:3px solid ' + NE + ';background:' + N3 + '}.tl-hi .cv img{width:100%;height:100%;object-fit:cover;animation:tlGi 5s linear infinite reverse}@keyframes tlGi{to{transform:rotate(360deg)}}' +
      '.tl-hi b{font:500 11.5px/1 ' + TF + ';letter-spacing:.1em;text-transform:uppercase;color:' + BL + '}' +
      '.tl-pa{background:linear-gradient(90deg,#8a6a26,#f0d58c,#b48c38);color:' + NE + ';overflow:hidden;white-space:nowrap;padding:14px 0;transform:rotate(-1.5deg) scale(1.03);margin:4px 0 0;position:relative;z-index:4}.tl-pa .tr{display:inline-flex;align-items:center;gap:20px;animation:tlMq 38s linear infinite}.tl-pa span{font:600 21px/1 ' + TF + ';letter-spacing:.06em;text-transform:uppercase}.tl-pa .tl-ch{width:13px;height:13px}' +
      '.tl-mu{overflow:hidden;background:radial-gradient(120% 60% at 50% 0%,#1d170c,' + NE + ' 60%)}.tl-mu .tl-in{z-index:2}.tl-mu .ls{display:grid;gap:12px}@media(min-width:900px){.tl-mu .ls{grid-template-columns:repeat(3,1fr)}}' +
      '.tl-mu .mw{position:relative;display:block;aspect-ratio:4/5;overflow:hidden;border:1px solid rgba(201,162,74,.25);background:#000}.tl-mu .mw img{width:100%;height:100%;object-fit:cover;transition:transform 1.4s cubic-bezier(.2,.8,.2,1)}.tl-mu .mw:hover img{transform:scale(1.07)}' +
      '.tl-mu .ov{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:18px;background:linear-gradient(180deg,rgba(0,0,0,0) 30%,rgba(7,7,7,.92) 78%)}.tl-mu .n{position:absolute;right:14px;top:10px;font:600 54px/1 ' + TF + ';color:transparent;-webkit-text-stroke:1px rgba(230,196,111,.8)}' +
      '.tl-mu h3{font-size:40px!important;line-height:1!important;background:linear-gradient(100deg,#f6e3a6,#c9a24a 50%,#fff3c9);-webkit-background-clip:text;background-clip:text;color:transparent!important}.tl-mu p{margin:8px 0 14px;font:300 13px/1.5 ' + BF + ';color:#d8d0c3}.tl-mu .ve{display:inline-flex;align-items:center;gap:8px;font:600 12px/1 ' + TF + ';letter-spacing:.16em;text-transform:uppercase;color:' + OR2 + '}.tl-mu .ve svg{width:16px;height:16px}' +
      '.tl-be .hd{display:flex;align-items:center;justify-content:space-between;gap:12px}.tl-ln{display:inline-flex;align-items:center;gap:8px;font:600 12px/1 ' + TF + ';letter-spacing:.14em;text-transform:uppercase;color:' + BL + '!important;border-bottom:1px solid ' + OR + ';padding-bottom:5px}.tl-ln svg{width:15px;height:15px;color:' + OR + '}' +
      '.tl-pe .tb{display:flex;gap:0;margin:0 0 18px;border:1px solid rgba(201,162,74,.4)}.tl-pe .tb button{flex:1;height:48px;border:0;background:transparent;color:' + BL + ';font:600 14px/1 ' + TF + ';letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:all .3s}.tl-pe .tb button.on{background:linear-gradient(100deg,#a8812f,#e8c872 45%,#b48c38);color:' + NE + '}' +
      '.tl-pe .pn{display:none}.tl-pe .pn.on{display:block;animation:tlIn .6s both}.tl-pe .pn .tl-bt{width:100%;margin-top:14px}' +
      '.tl-home .sc{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -18px;padding:0 18px 10px;scrollbar-width:none}.tl-home .sc::-webkit-scrollbar{display:none}.tl-home .sc>.tl-tj{flex:0 0 60%;max-width:250px;scroll-snap-align:start}' +
      '.tl-mk{overflow:hidden;padding-bottom:50px}.tl-mk .fl{display:flex;gap:10px;width:max-content;animation:tlMq 60s linear infinite;margin:0 0 10px}.tl-mk .fl.r{animation-direction:reverse;animation-duration:70s}.tl-mk .fl a{flex:none;width:118px;height:76px;display:block;overflow:hidden;background:#fff;border:1px solid rgba(201,162,74,.3);padding:6px}.tl-mk .fl img{display:block;width:100%!important;height:100%!important;object-fit:contain}' +
      '.tl-lo .g{display:grid;gap:22px}@media(min-width:900px){.tl-lo .g{grid-template-columns:1fr 1fr;align-items:center;gap:50px}}.tl-lo .v{aspect-ratio:4/5;overflow:hidden;border:1px solid rgba(201,162,74,.35);position:relative}.tl-lo .v:after{content:"";position:absolute;inset:8px;border:1px solid rgba(230,196,111,.35);pointer-events:none}.tl-lo video{width:100%;height:100%;object-fit:cover}' +
      '.tl-lo .dt{display:grid;gap:10px;margin:0 0 22px}.tl-lo .dt span{display:flex;align-items:center;gap:10px;font:500 14px/1.3 ' + BF + '}.tl-lo .dt svg{width:20px;height:20px;color:' + OR + ';flex:none}.tl-lo .bts{display:flex;gap:10px;flex-wrap:wrap}.tl-lo .bts a{flex:1;min-width:150px}' +
      '.tl-rl .rw{display:grid;grid-auto-flow:column;grid-auto-columns:60%;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -18px;padding:0 18px}.tl-rl .rw::-webkit-scrollbar{display:none}@media(min-width:900px){.tl-rl .rw{grid-auto-columns:1fr;margin:0;padding:0}}' +
      '.tl-rl .v{position:relative;display:block;aspect-ratio:9/16;overflow:hidden;scroll-snap-align:start;background:#000;border:1px solid rgba(201,162,74,.25)}.tl-rl video{width:100%;height:100%;object-fit:cover}.tl-rl .c{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:8px;padding:30px 12px 12px;background:linear-gradient(transparent,rgba(0,0,0,.85));font:600 12.5px/1.25 ' + BF + ';color:#fff}.tl-rl .c svg{width:16px;height:16px;flex:none;color:' + OR2 + '}' +
      '.tl-bn .g{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(min-width:900px){.tl-bn .g{grid-template-columns:repeat(4,1fr)}}.tl-bn .c{display:flex;flex-direction:column;gap:7px;padding:16px 14px;background:' + N3 + ';border:1px solid rgba(201,162,74,.18)}.tl-bn svg{width:26px;height:26px;color:' + OR + '}.tl-bn b{font:600 15px/1.15 ' + TF + ';letter-spacing:.04em;text-transform:uppercase;color:' + BL + '}.tl-bn span{font:300 12.5px/1.45 ' + BF + ';color:#cfc8bd}' +
      // visor de historias
      '.tl-vs{position:fixed;inset:0;z-index:100000;background:#000;display:flex;flex-direction:column;animation:tlFd .3s}@keyframes tlFd{from{opacity:0}}.tl-vs video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}' +
      '.tl-vs .br{position:relative;z-index:3;display:flex;gap:4px;padding:12px 10px 0}.tl-vs .br i{flex:1;height:2.5px;background:rgba(255,255,255,.3);overflow:hidden}.tl-vs .br i b{display:block;height:100%;width:0;background:' + OR2 + '}' +
      '.tl-vs .hd{position:relative;z-index:3;display:flex;align-items:center;gap:10px;padding:12px 14px;color:#fff;font:600 13px/1 ' + BF + ';text-shadow:0 1px 6px rgba(0,0,0,.6)}.tl-vs .hd i{width:30px;height:30px;border-radius:50%;background:' + NE + ' url(' + M('logo-tp.png') + ') center/80% no-repeat;border:1px solid ' + OR + '}.tl-vs .hd button{margin-left:auto;border:0;background:none;color:#fff;width:34px;height:34px}.tl-vs .hd svg{width:24px;height:24px}' +
      '.tl-vs .zn{position:absolute;top:70px;bottom:120px;z-index:4;width:40%}.tl-vs .zn.a{left:0}.tl-vs .zn.b{right:0}' +
      '.tl-vs .pi{position:relative;z-index:3;margin-top:auto;padding:70px 18px 28px;background:linear-gradient(180deg,transparent,rgba(0,0,0,.85) 35%);pointer-events:none}.tl-vs .pi h3{color:#fff!important;font:600 32px/1 ' + TF + '!important;text-transform:uppercase;margin:0 0 8px}.tl-vs .pi p{margin:0 0 16px;font:300 15px/1.45 ' + BF + ';color:#eee}.tl-vs .pi .tl-bt{width:100%;pointer-events:auto;position:relative;z-index:5}'
    );
    $$('.tl-bm', w).forEach(function (c) { bruma(c, 12); });
    $$('.tl-hi .it', w).forEach(function (b) { b.onclick = function () { historia(+b.dataset.h); }; });
    $$('.tl-pe .tb button', w).forEach(function (b) { b.onclick = function () { $$('.tl-pe .tb button,.tl-pe .pn', w).forEach(function (x) { x.classList.toggle('on', x.dataset.t === b.dataset.t); }); revelar(); }; });
    var vio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) e.target.play().catch(function () {}); else e.target.pause(); }); }, { threshold: .35 });
    $$('.tl-rl video,.tl-lo video', w).forEach(function (v) { vio.observe(v); });
    revelar();
  }
  function historia(i) {
    var L = Q.historias || []; if (!L[i]) return; var old = $('.tl-vs'); if (old) old.remove();
    var h = L[i], v = document.createElement('div'); v.className = 'tl tl-vs';
    var u = h.b[1] === 'wa' ? wa('¡Hola Taluca! Vi sus historias y quería consultar.') : h.b[1] === 'maps' ? Q.maps : h.b[1], ext = /^http/.test(u);
    v.innerHTML = '<video src="' + M(h.v + '.mp4') + '" poster="' + M(h.v + '.jpg') + '" autoplay muted playsinline></video><div class="br">' + L.map(function (x, j) { return '<i><b style="width:' + (j < i ? 100 : 0) + '%"></b></i>'; }).join('') + '</div>' +
      '<div class="hd"><i></i>talucaperfumery · ' + esc(h.t) + '<button aria-label="Cerrar">' + IC.x + '</button></div><div class="zn a"></div><div class="zn b"></div>' +
      '<div class="pi"><h3>' + esc(h.t) + '</h3><p>' + esc(h.x) + '</p><a class="tl-bt tl-b1" href="' + esc(u) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(h.b[0]) + IC.fl + '</a></div>';
    document.body.appendChild(v); document.documentElement.style.overflow = 'hidden';
    var vid = $('video', v), bar = $$('.br b', v)[i], cerrar = function () { v.remove(); document.documentElement.style.overflow = ''; };
    var sig = function () { vid.ontimeupdate = null; if (i + 1 < L.length) historia(i + 1); else cerrar(); };
    vid.ontimeupdate = function () { if (vid.duration) bar.style.width = Math.min(100, vid.currentTime / Math.min(vid.duration, 9) * 100) + '%'; if (vid.currentTime >= 9) sig(); };
    vid.onended = sig; $('.hd button', v).onclick = cerrar; $('.zn.b', v).onclick = sig; $('.zn.a', v).onclick = function () { vid.ontimeupdate = null; historia(Math.max(0, i - 1)); };
  }

  /* ======== LISTADOS ======== */
  function tarjetas() {
    $$('.js-item-product:not(.tl-it)').forEach(function (el) {
      if (el.closest('.tl')) return; el.classList.add('tl-it');
      var d = datos(el), desc = $('.item-description', el), a = $('a.item-link', el) || $('a', el), im = $('.item-image', el) || $('.js-item-image-padding', el); if (!desc || !d) return;
      desc.insertAdjacentHTML('beforeend', caja(d, false, a ? a.getAttribute('href') : '#'));
      var lb = $('.js-item-image-padding', el) || im; if (lb && pct(d)) lb.insertAdjacentHTML('beforeend', sello(d));
      var r = el.parentElement; if (r && !r.classList.contains('tl-row') && !r.classList.contains('swiper-wrapper')) r.classList.add('tl-row');
    });
  }
  function listado() {
    if (esHome || esProd) return; var t = $('[data-store="page-title"], .page-header'); if (!t || t.classList.contains('tl-lh')) return; t.classList.add('tl-lh');
    t.insertAdjacentHTML('afterbegin', '<canvas class="tl-bm"></canvas>'); bruma($('.tl-bm', t), 6);
    css('tl-li-css',
      '.tl-lh{position:relative;overflow:hidden;background:radial-gradient(100% 120% at 50% 0%,#241b0c,' + NE + ' 70%)!important;padding:30px 16px 30px!important;margin:0 0 16px!important;text-align:center!important;border-bottom:1px solid rgba(201,162,74,.3)}.tl-lh>*{position:relative;z-index:2}.tl-lh .tl-bm{position:absolute;inset:0;width:100%;height:100%;z-index:1}' +
      '.tl-lh h1{font:600 clamp(42px,12vw,76px)/1 ' + TF + '!important;text-transform:uppercase;margin:8px 0 0!important;background:linear-gradient(100deg,#7a5a1e,#f6e3a6 25%,#c9a24a 45%,#fff3c9 60%,#9c7a2e);-webkit-background-clip:text;background-clip:text;color:transparent!important}' +
      '.tl-lh .breadcrumbs,.tl-lh .breadcrumbs *{font:500 10.5px/1 ' + BF + '!important;letter-spacing:.22em;text-transform:uppercase;color:' + OR2 + '!important;opacity:1!important}' +
      '.js-category-controls,.category-controls,.js-category-controls *{background:' + NE + '!important;color:' + BL + '!important}.category-controls .btn,.js-category-controls .btn{box-shadow:inset 0 0 0 1px ' + OR + '!important;border:0!important;border-radius:0!important}' +
      '.js-product-table, .js-product-table *:not(.tl-it *){color:' + BL + '}.pagination a,.pagination span{color:' + BL + '!important}'
    );
  }

  /* ======== FICHA ======== */
  function ficha() {
    var sp = $('#single-product'), info = $('[data-store^="product-info"]'); if (!sp || !info || sp.classList.contains('tl-fi')) return; sp.classList.add('tl-fi');
    var d = datos(sp), nm = $('.js-product-name', info), nombre = nm ? nm.textContent.trim() : '', yo = porUrl(P.replace(/\/?$/, '/')) || {};
    var ml = (nombre.match(/(\d+)\s*ml/i) || [])[1];
    if (nm) nm.insertAdjacentHTML('beforebegin', '<div class="tl tl-tg">' + (yo.f ? '<span>' + FAM[yo.f] + '</span>' : '') + (yo.g ? '<span>' + (yo.g === 'f' ? 'Femenino' : 'Masculino') + '</span>' : '') + (ml ? '<span>' + ml + ' ml</span>' : '') + '<span>' + IC.ok + '100% original</span></div>');
    var pc = $('.js-price-container', info), pay = $('.js-product-payments-container', info);
    if (pc) { pc.classList.add('tl-oc'); pc.insertAdjacentHTML('afterend', caja(d, true)); }
    if (pay) pay.classList.add('tl-pay');
    var img = $('[data-store^="product-image"]', sp); if (img && d && pct(d)) { var fr = $('.js-swiper-product, .swiper-container, .product-slider', img) || img; fr.style.position = 'relative'; fr.insertAdjacentHTML('beforeend', sello(d).replace('tl-of', 'tl-of tl-ofg')); }
    var form = $('#product_form', info);
    if (form) form.insertAdjacentHTML('afterend', '<div class="tl tl-bf">' + [[IC.ok, '100% original'], [IC.tr, (d && pct(d) ? pct(d) + '% OFF ' : '') + 'con transferencia'], [IC.tj, '6 cuotas sin interés'], [IC.ca, 'Envíos a todo el país'], [IC.lo, 'Probalo en el local'], [IC.wa, 'Te asesoramos por WhatsApp']].map(function (b) { return '<span>' + b[0] + b[1] + '</span>'; }).join('') + '</div>');
    var ds = $('[data-store^="product-description"]', sp), uc = ds && $('.user-content', ds);
    if (uc && uc.textContent.trim()) { uc.classList.add('tl-dc'); uc.insertAdjacentHTML('afterbegin', '<div class="tl-eb">' + CH + '<span>Sobre esta fragancia</span></div>'); }
    var rv = yo.g === 'f' ? ['femeninos', 'Perfumes para ella'] : yo.g === 'm' ? ['masculinos', 'Perfumes para él'] : ['local', 'No es solo una perfumería'];
    var faq = [
      ['¿Los perfumes son originales?', 'Sí. En Taluca seleccionamos perfumes 100% originales de diseñador, nicho y perfumería árabe.'],
      ['¿Puedo probarlo antes de comprar?', 'Sí, en el local de ' + Q.direccion + ' podés conocer y probar las fragancias. Si estás lejos, escribinos y te asesoramos.'],
      ['¿Cómo puedo pagar?', 'Con tarjeta de crédito en 6 cuotas sin interés con Pago Nube. Pagando por transferencia tenés el precio con descuento que ves arriba.'],
      ['¿Hacen envíos?', 'Sí, a todo el país. Podés calcular el costo con tu código postal acá arriba.'],
      ['No sé cuál elegir, ¿me ayudan?', 'Claro. Contanos qué perfumes te gustan o para quién es, y te recomendamos opciones por WhatsApp.']
    ];
    var rel = PR.filter(function (p) { return p.u !== yo.u && p.st > 0 && (yo.f ? p.f === yo.f : true) && (yo.g ? p.g === yo.g || !p.g : true); }).slice(0, 8);
    var ext = '<div class="tl tl-fx"><section class="vd"><div class="v"><video src="' + M(rv[0] + '.mp4') + '" poster="' + M(rv[0] + '.jpg') + '" muted loop playsinline autoplay></video></div><div class="t"><div class="tl-eb">' + CH + '<span>@talucaperfumery</span></div><h3>' + esc(rv[1]) + '</h3><p>Así lo mostramos en nuestro Instagram.</p></div></section>' +
      '<section class="fq"><div class="tl-eb">' + CH + '<span>Preguntas frecuentes</span></div><h3>Comprá <em>tranquilo</em></h3>' + faq.map(function (f, i) { return '<details' + (i ? '' : ' open') + '><summary>' + esc(f[0]) + '<i></i></summary><p>' + esc(f[1]) + '</p></details>'; }).join('') +
      '<a class="tl-bt tl-bw" href="' + wa('¡Hola Taluca! Quería consultar por ' + nombre + '.') + '" target="_blank" rel="noopener">' + IC.wa + 'Consultar por WhatsApp</a></section>' +
      (rel.length ? '<section class="rl"><div class="tl-eb">' + CH + '<span>' + (yo.f ? 'Más ' + FAM[yo.f].toLowerCase() : 'Te puede gustar') + '</span></div><h3>También <em>te puede gustar</em></h3><div class="sc">' + rel.map(tarjeta).join('') + '</div></section>' : '') + '</div>';
    var cont = $('.container', sp); (cont || sp).insertAdjacentHTML('afterend', ext);
    var add = $('.js-addtocart:not(.js-addtocart-placeholder)', info);
    document.body.insertAdjacentHTML('beforeend', '<div class="tl tl-sb"><div><b>' + esc(nombre) + '</b><span>' + (d ? $n(d.p) + (d.t && d.t < d.p ? ' · ' + $n(d.t) + ' transf.' : '') : '') + '</span></div><button class="tl-bt tl-b1">Comprar</button></div>');
    var sb = $('.tl-sb'); $('button', sb).onclick = function () { (form || sp).scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    if (add) new IntersectionObserver(function (e) { sb.classList.toggle('on', !e[0].isIntersecting && e[0].boundingClientRect.top < 0); }).observe(add);
    var fv = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) e.target.play().catch(function () {}); else e.target.pause(); }); }); $$('.tl-fx video').forEach(function (v) { fv.observe(v); });
    css('tl-fi-css',
      '.tl-fi{background:radial-gradient(120% 50% at 50% 0%,#1e180c,' + NE + ' 60%)!important;color:' + BL + '}.tl-fi [data-store^="product-image"]{background:#fff;border:1px solid rgba(201,162,74,.3)}.tl-fi .swiper-pagination-bullet-active{background:' + OR + '!important}.tl-fi .tl-ofg{left:12px;top:12px;transform:scale(1.25);transform-origin:0 0}' +
      '.tl-fi [data-store^="product-info"]{background:' + N2 + ';border:1px solid rgba(201,162,74,.22);padding:20px 16px 6px!important;margin:14px 6px 0;text-align:left!important}.tl-fi .page-header,.tl-fi .price-container{text-align:left!important}' +
      '.tl-fi .breadcrumbs,.tl-fi .breadcrumbs *{font:500 10px/1.4 ' + BF + '!important;letter-spacing:.18em;text-transform:uppercase;color:' + OR2 + '!important;opacity:1!important}' +
      '.tl-tg{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 10px}.tl-tg span{display:inline-flex;align-items:center;gap:5px;padding:6px 9px;box-shadow:inset 0 0 0 1px rgba(201,162,74,.5);font:600 9.5px/1 ' + BF + ';letter-spacing:.16em;text-transform:uppercase;color:' + OR2 + '}.tl-tg svg{width:12px;height:12px}' +
      '.tl-fi .js-product-name{font:600 34px/1.02 ' + TF + '!important;text-transform:uppercase;color:' + BL + '!important;margin:0 0 16px!important;text-align:left!important}' +
      '.tl-oc{display:none!important}.tl-fi .tl-cj.g{margin:0 0 12px}.tl-pay .js-max-installments-container,.tl-pay .js-product-discount-container{display:none!important}.tl-pay{margin:0 0 4px!important}.tl-pay #btn-installments{font:600 12px/1 ' + TF + '!important;letter-spacing:.14em;text-transform:uppercase;color:' + OR2 + '!important;text-decoration:underline!important;text-underline-offset:4px}' +
      '.tl-fi .js-addtocart,.tl-fi .btn-add-to-cart{background:linear-gradient(100deg,#a8812f,#e8c872 45%,#b48c38)!important;border:0!important;color:' + NE + '!important;border-radius:0!important;min-height:54px;font:600 14px/1 ' + TF + '!important;letter-spacing:.18em!important;text-transform:uppercase;clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%)}' +
      '.tl-fi .form-quantity{background:' + N3 + '!important;border:1px solid rgba(201,162,74,.4)!important;border-radius:0!important;min-height:54px}.tl-fi .form-quantity *,.tl-fi .form-quantity input{color:' + BL + '!important;background:transparent!important}.tl-fi .js-last-product{color:#ffb36b!important;text-align:left!important}' +
      '.tl-fi #product-shipping-container{background:' + N3 + ';border:1px solid rgba(201,162,74,.22);padding:14px!important}.tl-fi #product-shipping-container *{color:' + BL + '!important;font-family:' + BF + '!important}.tl-fi #product-shipping-container input{background:' + NE + '!important;border:1px solid rgba(201,162,74,.4)!important;border-radius:0!important}.tl-fi #product-shipping-container .btn{background:' + OR + '!important;color:' + NE + '!important;border:0!important;border-radius:0!important}' +
      '.tl-bf{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 18px}.tl-bf span{display:flex;align-items:center;gap:8px;padding:11px 10px;background:' + N3 + ';border-left:2px solid ' + OR + ';font:500 12px/1.25 ' + BF + ';color:' + BL + '}.tl-bf svg{flex:none;width:18px;height:18px;color:' + OR + '}' +
      '.tl-fi [data-store^="product-description"]{text-align:left!important;margin:0!important;padding:0!important}.tl-dc{background:' + N3 + ';border:1px solid rgba(201,162,74,.22);padding:18px 16px!important;margin:0 0 18px!important;font:300 15px/1.65 ' + BF + '!important;color:#ddd6ca!important}.tl-dc *{color:#ddd6ca!important}.tl-dc strong,.tl-dc b{color:' + BL + '!important;font-weight:600}.tl-dc .tl-eb{margin:0 0 8px}.tl-dc .tl-eb span{color:' + OR2 + '!important}' +
      '.tl-fi .social-share-button,body.template-product #related-products{display:none!important}' +
      '.tl-fx{padding:18px 12px 30px;background:' + NE + '}.tl-fx h3{font:600 32px/1 ' + TF + '!important;margin:10px 0 16px!important}.tl-fx h3 em{font:500 italic 1.05em/1 ' + SF + ';text-transform:none;color:' + OR2 + '}' +
      '.tl-fx .vd{display:grid;grid-template-columns:44% 1fr;gap:16px;align-items:center;background:linear-gradient(140deg,#1f180b,' + N2 + ');border:1px solid rgba(201,162,74,.3);padding:12px}.tl-fx .vd .v{aspect-ratio:9/16;overflow:hidden}.tl-fx .vd video{width:100%;height:100%;object-fit:cover}.tl-fx .vd h3{font-size:26px!important}.tl-fx .vd p{margin:0;font:300 13px/1.45 ' + BF + ';color:#cfc8bd}' +
      '.tl-fx .fq{margin:30px 0 0}.tl-fx details{background:' + N2 + ';border:1px solid rgba(201,162,74,.18);margin:0 0 8px}.tl-fx summary{list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px 14px;font:500 14.5px/1.3 ' + BF + ';color:' + BL + ';cursor:pointer}.tl-fx summary::-webkit-details-marker{display:none}' +
      '.tl-fx summary i{flex:none;position:relative;width:24px;height:24px;box-shadow:inset 0 0 0 1px ' + OR + '}.tl-fx summary i:before,.tl-fx summary i:after{content:"";position:absolute;left:7px;right:7px;top:11.5px;height:1.2px;background:' + OR2 + ';transition:transform .3s}.tl-fx summary i:after{transform:rotate(90deg)}.tl-fx details[open] summary i:after{transform:none}.tl-fx details p{margin:0;padding:0 14px 16px;font:300 14px/1.6 ' + BF + ';color:#cfc8bd}' +
      '.tl-fx .tl-bw{width:100%;margin-top:10px}.tl-fx .rl{margin:34px -12px 0}.tl-fx .rl>.tl-eb,.tl-fx .rl>h3{margin-left:16px!important}.tl-fx .sc{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 16px 12px;scrollbar-width:none}.tl-fx .sc::-webkit-scrollbar{display:none}.tl-fx .sc>.tl-tj{flex:0 0 60%;max-width:250px;scroll-snap-align:start}' +
      '.tl-sb{position:fixed;left:8px;right:8px;bottom:8px;z-index:9990;display:flex;align-items:center;gap:12px;background:rgba(7,7,7,.95);backdrop-filter:blur(8px);border:1px solid rgba(201,162,74,.45);padding:8px 8px 8px 16px;transform:translateY(140%);transition:transform .45s cubic-bezier(.2,.8,.2,1)}.tl-sb.on{transform:none}.tl-sb div{flex:1;min-width:0}.tl-sb b{display:block;font:500 14px/1.15 ' + TF + ';text-transform:uppercase;color:' + BL + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tl-sb span{font:400 11.5px/1.3 ' + BF + ';color:' + OR2 + '}.tl-sb .tl-bt{min-height:46px;padding:0 20px;border:0;cursor:pointer}' +
      '@media(min-width:768px){.tl-fi [data-store^="product-info"]{margin:0}.tl-fx{max-width:1100px;margin:0 auto}.tl-fx .vd{grid-template-columns:260px 1fr}}'
    );
    revelar();
  }

  /* ======== PIE ======== */
  function pieInfo() {
    var f = $('footer[data-store="footer"]'); if (!f || $('.tl-ft', f)) return;
    var nav = [['Diseñador', '/disenador/'], ['Nicho', '/marcas/'], ['Árabes', '/arabe/'], ['Femeninos', '/femeninos/'], ['Masculinos', '/masculinos/'], ['Todos los perfumes', '/productos/']].concat($$('.footer-menu-item a', f).map(function (a) { return [a.textContent.trim(), a.getAttribute('href')]; })).filter(function (x, i, A) { return x[0] && A.findIndex(function (y) { return y[0] === x[0]; }) === i; });
    var h = '<div class="tl tl-ft"><canvas class="tl-bm"></canvas><div class="in">' +
      '<div class="bx nl"><div class="tl-eb">' + CH + '<span>Newsletter</span></div><h3>Registrate y recibí <em>nuestras ofertas</em></h3><div class="fm"></div></div>' +
      '<div class="bx"><div class="tl-eb">' + CH + '<span>Navegá</span></div><div class="ch">' + nav.map(function (x) { return '<a href="' + esc(x[1]) + '">' + esc(x[0]) + '</a>'; }).join('') + '</div></div>' +
      '<div class="bx"><div class="tl-eb">' + CH + '<span>Contacto</span></div><ul class="ct">' +
      '<li><a href="' + wa('¡Hola Taluca!') + '" target="_blank" rel="noopener">' + IC.wa + '<span><b>WhatsApp</b>+54 9 264 579-4703</span></a></li>' +
      '<li><a href="mailto:' + esc(Q.email) + '">' + IC.ma + '<span><b>Email</b>' + esc(Q.email) + '</span></a></li>' +
      '<li><a href="' + esc(Q.instagram) + '" target="_blank" rel="noopener">' + IC.ig + '<span><b>Instagram</b>@talucaperfumery</span></a></li>' +
      '<li><a href="' + esc(Q.maps) + '" target="_blank" rel="noopener">' + IC.pi + '<span><b>El local</b>' + esc(Q.direccion) + '</span></a></li></ul></div>' +
      '<div class="bx"><div class="tl-eb">' + CH + '<span>Medios de pago</span></div><div class="pg"><span class="ds"><b>6</b>cuotas sin interés<small>Pago Nube</small></span><span>' + IC.tr + 'Transferencia con descuento</span><span>' + IC.tj + 'Crédito y débito</span></div><div class="lg"></div></div>' +
      '</div></div>';
    var cont = $('.container', f); if (cont) cont.insertAdjacentHTML('beforebegin', h); else f.insertAdjacentHTML('afterbegin', h);
    bruma($('.tl-ft .tl-bm'), 6);
    var nf = $('.js-newsletter', f) || $('[data-store="newsletter-form"]', f); if (nf) $('.tl-ft .fm').appendChild(nf.closest('.js-newsletter') || nf);
    var pl = $('.footer-payship-logos, .js-footer-payment-logos, [class*="payment-logos"], [class*="payship"]', f); if (pl) $('.tl-ft .lg').appendChild(pl);
    if (cont) $$(':scope>div', cont).forEach(function (d) { if (!$('.powered-by-logo', d) && !d.classList.contains('claim-link') && !/copyright/i.test(d.textContent) && !d.classList.contains('my-2')) d.style.display = 'none'; });
    var hn = $('section[data-store="home-newsletter"], .js-home-newsletter'); if (hn) hn.style.display = 'none';
    css('tl-ft-css',
      '.tl-ft *,.tl-fin *{white-space:normal!important}.tl-ft{position:relative;overflow:hidden;padding:44px 12px 14px;background:' + N2 + '!important;border-top:1px solid rgba(201,162,74,.3)}.tl-ft .tl-bm{position:absolute;inset:0;width:100%;height:100%}.tl-ft .in{position:relative;z-index:2;max-width:1100px;margin:0 auto;display:grid;gap:12px}' +
      '.tl-ft .bx{background:' + NE + '!important;border:1px solid rgba(201,162,74,.22);padding:20px 16px;text-align:left;min-width:0}.tl-ft h3{font:600 28px/1.02 ' + TF + '!important;text-transform:uppercase;color:' + BL + '!important;margin:10px 0 14px!important}.tl-ft h3 em{font:500 italic 1.05em/1 ' + SF + ';text-transform:none;color:' + OR2 + '}' +
      '.tl-ft .nl{background:linear-gradient(140deg,#2a200d,' + NE + ' 70%)!important;border-color:' + OR + '}.tl-ft .fm form{display:flex;flex-direction:column;gap:8px;margin:0}.tl-ft .fm .form-group{margin:0!important}.tl-ft .fm input[type=email],.tl-ft .fm input[type=text]{width:100%;height:50px;border-radius:0!important;border:1px solid rgba(201,162,74,.5)!important;background:rgba(0,0,0,.5)!important;color:' + BL + '!important;padding:0 16px!important;font:400 14px/1 ' + BF + '!important}' +
      '.tl-ft .fm .btn,.tl-ft .fm input[type=submit],.tl-ft .fm button{width:100%!important;height:50px;border-radius:0!important;background:linear-gradient(100deg,#a8812f,#e8c872 45%,#b48c38)!important;color:' + NE + '!important;border:0!important;font:600 13px/1 ' + TF + '!important;letter-spacing:.18em;text-transform:uppercase;position:static!important}.tl-ft .fm svg{display:none}.tl-ft .fm .winnie-pooh{display:none!important}.tl-ft .fm *{color:#cfc8bd}' +
      '.tl-ft .ch{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0}.tl-ft .ch a{display:inline-flex;align-items:center;min-height:38px;padding:0 14px;box-shadow:inset 0 0 0 1px rgba(201,162,74,.45);font:500 12.5px/1 ' + BF + ';color:' + BL + '!important}' +
      '.tl-ft .ct{list-style:none;margin:10px 0 0;padding:0}.tl-ft .ct li{border-bottom:1px solid rgba(201,162,74,.15)}.tl-ft .ct li:last-child{border:0}.tl-ft .ct a{display:flex;align-items:center;gap:12px;padding:12px 0;color:#cfc8bd!important;font:300 13.5px/1.3 ' + BF + ';min-width:0}.tl-ft .ct svg{flex:none;width:36px;height:36px;padding:8px;box-shadow:inset 0 0 0 1px ' + OR + ';color:' + OR2 + '}.tl-ft .ct b{display:block;font:600 11px/1 ' + TF + ';letter-spacing:.18em;text-transform:uppercase;color:' + BL + ';margin:0 0 4px}.tl-ft .ct span span{min-width:0;overflow-wrap:anywhere}' +
      '.tl-ft .pg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0 0}.tl-ft .pg span{display:flex;align-items:center;gap:8px;background:' + N3 + ';padding:11px;font:500 12px/1.25 ' + BF + ';color:' + BL + '}.tl-ft .pg svg{flex:none;width:18px;height:18px;color:' + OR + '}.tl-ft .pg .ds{grid-column:1/-1;background:linear-gradient(100deg,#2a200d,' + N3 + ');gap:10px;box-shadow:inset 0 0 0 1px rgba(201,162,74,.4)}.tl-ft .pg .ds b{font:600 40px/1 ' + TF + ';color:' + OR2 + '}.tl-ft .pg small{margin-left:auto;font:500 10px/1 ' + BF + ';letter-spacing:.18em;text-transform:uppercase;color:' + GR + '}' +
      '.tl-ft .lg{margin:12px 0 0}.tl-ft .lg *{max-width:100%}.tl-ft .lg img{background:#fff;border-radius:3px;padding:2px;height:24px;width:auto;margin:3px}' +
      '@media (min-width:768px){.tl-ft .in{grid-template-columns:repeat(2,1fr)}}'
    );
  }
  function pie() {
    var f = $('footer[data-store="footer"]'); if (!f || $('.tl-fin', f)) return;
    f.insertAdjacentHTML('beforeend', '<div class="tl tl-fin"><canvas class="tl-bm"></canvas><div class="in"><div class="tl-eb">' + CH + '<span>Perfumería · San Juan</span>' + CH + '</div><div class="mo tl-cr">Taluca</div><div class="pf">Perfumery</div><p>Perfumería original, <em>atención personalizada.</em></p>' +
      '<div class="lk"><a href="' + esc(Q.instagram) + '" target="_blank" rel="noopener">' + IC.ig + '@talucaperfumery</a><a href="' + wa('¡Hola Taluca!') + '" target="_blank" rel="noopener">' + IC.wa + 'WhatsApp</a><a href="' + esc(Q.maps) + '" target="_blank" rel="noopener">' + IC.pi + 'Av. Libertador 712</a></div></div></div>');
    bruma($('.tl-fin .tl-bm'), 8);
    css('tl-pie-css',
      'footer[data-store="footer"]{background:' + NE + '!important;color:' + BL + '!important;padding-bottom:0!important}footer[data-store="footer"]>.container{padding:18px 16px 10px}footer[data-store="footer"]>.container *{color:' + GR + '!important;fill:' + GR + '}footer[data-store="footer"] .powered-by-logo svg,footer[data-store="footer"] .powered-by-logo img{filter:brightness(0) invert(.7)}' +
      '.tl-fin{position:relative;overflow:hidden;padding:64px 14px 44px;text-align:center;background:radial-gradient(90% 60% at 50% 0%,#2a200d,' + NE + ' 70%);border-top:1px solid rgba(201,162,74,.3)}.tl-fin .tl-bm{position:absolute;inset:0;width:100%;height:100%}.tl-fin .in{position:relative;z-index:2}.tl-fin .tl-eb{justify-content:center}' +
      '.tl-fin .mo{margin:16px 0 0;font:600 clamp(96px,29vw,240px)/.85 ' + TF + ';text-transform:uppercase;letter-spacing:.02em;padding:0 .04em}.tl-fin .pf{margin:6px 0 0;font:500 clamp(14px,4vw,22px)/1 ' + BF + ';letter-spacing:.7em;padding-left:.7em;text-transform:uppercase;color:' + OR2 + '}' +
      '.tl-fin p{margin:20px 0 22px;font:500 italic clamp(22px,6vw,34px)/1.15 ' + SF + ';color:' + BL + '}.tl-fin p em{color:' + OR2 + '}.tl-fin .lk{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 18px}.tl-fin .lk a{display:inline-flex;align-items:center;gap:8px;font:500 13px/1 ' + BF + ';color:' + BL + '!important}.tl-fin .lk svg{width:17px;height:17px;color:' + OR2 + '}'
    );
    if (!$('script[src*="nevux.ar/firma.js"]')) { window.NEVUX_FIRMA = { texto: 'Creado y desarrollado por', tema: 'oscuro', ref: 'taluca' }; var fs = document.createElement('script'); fs.src = 'https://nevux.ar/firma.js'; fs.defer = true; document.head.appendChild(fs); }
  }

  /* ======== CARRITO ======== */
  function carrito() {
    var m = $('#modal-cart'); if (!m || $('.tl-cb', m)) return;
    css('tl-cart-css',
      '#modal-cart,#modal-cart .modal-body,#modal-cart .modal-content{background:' + NE + '!important;color:' + BL + '!important}#modal-cart .modal-header{background:linear-gradient(100deg,#2a200d,' + NE + ')!important;border-bottom:1px solid ' + OR + '!important}#modal-cart .modal-header,#modal-cart .modal-header *{color:' + BL + '!important;fill:' + OR2 + '!important;font:600 20px/1 ' + TF + '!important;letter-spacing:.12em;text-transform:uppercase}' +
      '#modal-cart .cart-item{background:' + N3 + ';border:1px solid rgba(201,162,74,.22)!important;padding:12px 10px!important;margin:12px 0 0!important}#modal-cart .cart-item img{background:#fff}#modal-cart .cart-item *{color:' + BL + '!important}#modal-cart .cart-item-name,#modal-cart .cart-item-name a{font:500 15px/1.15 ' + TF + '!important;text-transform:uppercase}' +
      '#modal-cart .form-quantity{border:1px solid rgba(201,162,74,.4)!important;border-radius:0!important;background:transparent!important}#modal-cart .form-quantity input{background:transparent!important}#modal-cart .cart-totals-container,#modal-cart .cart-row *{color:' + BL + '!important}#modal-cart .cart-totals-container{background:' + N2 + ';border:1px solid rgba(201,162,74,.22);padding:14px!important;margin:12px 0 0}#modal-cart .js-cart-total{color:' + OR2 + '!important;font:700 24px/1 ' + BF + '!important}' +
      '#modal-cart .btn-primary,#modal-cart input.btn-primary{background:linear-gradient(100deg,#a8812f,#e8c872 45%,#b48c38)!important;border:0!important;color:' + NE + '!important;min-height:56px;border-radius:0!important;font:600 14px/1 ' + TF + '!important;letter-spacing:.18em!important;text-transform:uppercase}#modal-cart a{color:' + OR2 + '}' +
      '#modal-cart .js-empty-ajax-cart .alert{background:transparent!important;border:0!important;padding:0!important;margin:0!important;font-size:0!important}' +
      '.tl-vac{display:none;text-align:center;padding:30px 10px 10px}.tl-vac .ic{width:84px;height:84px;margin:0 auto 16px;display:grid;place-items:center;box-shadow:inset 0 0 0 1px ' + OR + ';color:' + OR2 + '}.tl-vac .ic svg{width:40px;height:40px}.tl-vac b{display:block;font:600 26px/1 ' + TF + ';text-transform:uppercase;color:' + BL + '}.tl-vac p{margin:8px 0 16px;font:300 14px/1.5 ' + BF + ';color:#cfc8bd}.tl-vac .tl-bt{width:100%}' +
      '.tl-cb{margin:16px 0 10px;display:flex;flex-direction:column;gap:8px}.tl-cb .sx{padding:16px 0 4px;border-top:1px solid rgba(201,162,74,.3)}.tl-cb .hd{display:flex;justify-content:space-between;align-items:baseline;margin:0 0 10px}.tl-cb .hd b{font:600 20px/1 ' + TF + ';text-transform:uppercase;color:' + BL + '}.tl-cb .hd small{font:500 10px/1 ' + BF + ';letter-spacing:.18em;text-transform:uppercase;color:' + OR2 + '}' +
      '.tl-cb .rl{display:flex;gap:10px;overflow-x:auto;padding:0 0 8px;scrollbar-width:none}.tl-cb .rl::-webkit-scrollbar{display:none}.tl-cb .xi{flex:0 0 134px;background:' + N3 + ';border:1px solid rgba(201,162,74,.22);padding:6px 6px 8px}.tl-cb .xi img{display:block;width:100%;aspect-ratio:1;object-fit:contain;background:#fff}' +
      '.tl-cb .xi b{display:block;margin:8px 2px 4px;font:500 12.5px/1.15 ' + TF + ';text-transform:uppercase;color:' + BL + ';min-height:2.3em}.tl-cb .xi span{display:block;margin:0 2px;font:600 13px/1 ' + BF + ';color:' + BL + '}.tl-cb .xi small{display:block;margin:4px 2px 8px;font:500 10.5px/1.2 ' + BF + ';color:' + OR2 + '}' +
      '.tl-cb .xi button{width:100%;height:34px;border:0;background:linear-gradient(100deg,#a8812f,#e8c872 45%,#b48c38);color:' + NE + ';font:600 11.5px/1 ' + TF + ';letter-spacing:.14em;text-transform:uppercase;cursor:pointer}.tl-cb .xi button.ok{background:#1f9d55;color:#fff}' +
      '.tl-cb .pg{display:flex;align-items:center;gap:12px;background:linear-gradient(100deg,#2a200d,' + N3 + ');box-shadow:inset 0 0 0 1px rgba(201,162,74,.45);padding:12px 14px}.tl-cb .pg b{font:600 40px/1 ' + TF + ';color:' + OR2 + '}.tl-cb .pg span{font:300 13px/1.35 ' + BF + ';color:#ddd6ca}.tl-cb .pg strong{display:block;font-weight:600;color:' + BL + '}' +
      '.tl-cb .r{display:flex;gap:12px;align-items:center;background:' + N3 + ';border-left:2px solid ' + OR + ';padding:11px 12px;font:300 13px/1.35 ' + BF + ';color:#cfc8bd}.tl-cb .r svg{flex:none;width:22px;height:22px;color:' + OR + '}.tl-cb .r b{display:block;font-weight:600;color:' + BL + '}' +
      '.tl-cb .wa{display:flex;align-items:center;justify-content:center;gap:10px;height:48px;box-shadow:inset 0 0 0 1px #25a366;color:#3ccf7d!important;font:600 12.5px/1 ' + TF + ';letter-spacing:.14em;text-transform:uppercase}.tl-cb .wa svg{width:18px;height:18px}'
    );
    var ex = PR.filter(function (p) { return p.st > 1 && p.f === 'arabe' && p.p < 120000; }).slice(0, 6);
    var cb = '<div class="tl tl-cb"><div class="sx"><div class="hd"><b>Sumale otro perfume</b><small>Árabes más elegidos</small></div><div class="rl">' + ex.map(function (x) { return '<div class="xi"><img loading="lazy" src="' + esc(x.img) + '" alt=""><b>' + esc(x.n) + '</b><span>' + $n(x.p) + '</span><small>' + $n(x.t) + ' con transferencia</small><button data-id="' + esc(x.id) + '">+ Sumar</button></div>'; }).join('') + '</div></div>' +
      '<div class="pg"><b>6</b><span><strong>cuotas sin interés</strong>con tarjeta de crédito, con Pago Nube</span></div>' +
      '<div class="r">' + IC.tr + '<span><b>Descuento pagando por transferencia</b>Elegí transferencia al finalizar la compra.</span></div>' +
      '<div class="r">' + IC.ca + '<span><b>Envíos a todo el país</b>El costo se calcula con tu código postal.</span></div>' +
      '<div class="r">' + IC.ok + '<span><b>Perfumes 100% originales</b>Diseñador, nicho y perfumería árabe.</span></div>' +
      '<a class="wa" href="' + wa('¡Hola Taluca! Tengo una consulta sobre mi compra.') + '" target="_blank" rel="noopener">' + IC.wa + 'Consultanos por WhatsApp</a></div>';
    var row = $('.cart-row', m); if (row) row.insertAdjacentHTML('afterend', cb); else $('.modal-body', m).insertAdjacentHTML('beforeend', cb);
    var em = $('.js-empty-ajax-cart', m); if (em) em.insertAdjacentHTML('afterend', '<div class="tl tl-vac"><div class="ic">' + IC.fr + '</div><b>Tu carrito está vacío</b><p>Descubrí tu próxima fragancia.</p><a class="tl-bt tl-b1" href="/productos/">Ver perfumes' + IC.fl + '</a></div>');
    var vac = function () { var e = $('.js-empty-ajax-cart', m), v = $('.tl-vac', m); if (e && v) v.style.display = getComputedStyle(e).display !== 'none' ? 'block' : 'none'; };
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
    $$('.tl-cb .xi button', m).forEach(function (bt) {
      bt.onclick = function (e) {
        e.preventDefault(); if (bt.disabled) return; bt.disabled = true; var tx = bt.innerHTML; bt.innerHTML = 'Sumando…';
        var fd = new FormData(); fd.append('add_to_cart', bt.dataset.id); fd.append('quantity', '1');
        fetch('/comprar/', { method: 'POST', body: fd, credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest' } }).then(function (r) { return r.json(); }).then(function (j) {
          if (!j || !j.success) throw 0; return refrescar().then(function () { bt.innerHTML = '✓ Sumado'; bt.classList.add('ok'); setTimeout(function () { bt.innerHTML = tx; bt.classList.remove('ok'); bt.disabled = false; }, 2200); }, function () { sessionStorage.setItem('tlCarro', '1'); location.reload(); });
        }).catch(function () { bt.innerHTML = 'Sin stock'; setTimeout(function () { bt.innerHTML = tx; bt.disabled = false; }, 2000); });
      };
    });
    if (sessionStorage.getItem('tlCarro')) { sessionStorage.removeItem('tlCarro'); setTimeout(function () { var t = $('[data-toggle="#modal-cart"]'); if (t) t.click(); }, 900); }
  }

  function go() {
    try { cinta(); logo(); tarjetas(); listado(); if (esHome) inicio(); if (esProd) ficha(); pieInfo(); pie(); carrito(); } catch (e) { console.error('TALUCA', e); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  var tmo; new MutationObserver(function () { clearTimeout(tmo); tmo = setTimeout(tarjetas, 250); }).observe(document.documentElement, { childList: true, subtree: true });
})();
