
/* Blue Label's · ficha de producto completa ("el legajo de la prenda") + newsletter con la estética de la tienda.
   Todo sale de la tienda: descripción, fotos, talles, precios, política de cambios y servicio de alquiler. */
(function () {
  var C = window.NEVUX_CFG || window.NEVUX || {}, B = C.bluelabels; if (!B || window.__blFi2) return; window.__blFi2 = 1;
  var N = '#1f2266', N2 = '#14163f', N3 = '#0e0f2e', IV = '#f6f2ec', IV2 = '#ebe3d6', TX = '#191a33', GR = '#6b6a7a', HI = '#8fb0ff', RJ = '#b3141f';
  var TF = "'Cormorant Garamond',Georgia,serif", BF = "'Jost',system-ui,sans-serif";
  var WA = C.whatsapp || '', M = B.media || 'https://nevux.ar/media/blue-labels/';
  var P = location.pathname, esProd = /\/productos\/[^/]+/.test(P);
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var wa = function (t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); };
  var limpio = function (s) { return String(s || '').replace(/\s+/g, ' ').trim(); };
  var plata = function (n) { return '$' + Math.round(n).toLocaleString('es-AR'); };
  var ICW = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.4z"/></svg>';
  var ICF = '<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4L19 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function css(id, s) { if (document.getElementById(id)) return; var e = document.createElement('style'); e.id = id; e.textContent = s; document.head.appendChild(e); }
  var lbl = function (a, b) { return '<span class="bx-et"><b>' + esc(a) + '</b>' + (b ? '<em>' + esc(b) + '</em>' : '') + '</span>'; };

  /* ---------- Newsletter: "Cartas de la sastrería" ---------- */
  css('bx-nl',
    '.newsletter-footer{position:relative;background:' + N3 + '!important;color:#fff!important;overflow:hidden}' +
    '.newsletter-footer:before,.newsletter-footer:after{content:"";position:absolute;left:18px;right:18px;height:0;border-top:1px dashed rgba(143,176,255,.45)}.newsletter-footer:before{top:14px}.newsletter-footer:after{bottom:14px}' +
    '.newsletter-footer .newsletter{position:relative;padding-top:44px!important;padding-bottom:40px!important}' +
    '.newsletter-footer .h2,.newsletter-footer .h1-md{font:500 40px/1 ' + TF + '!important;color:#fff!important;letter-spacing:0!important}' +
    '.newsletter-footer .font-small{font:400 14.5px/1.55 ' + BF + '!important;color:rgba(255,255,255,.72)!important}' +
    '.bx-nl-et{display:flex;justify-content:center;margin:0 0 14px}' +
    '.newsletter-footer input.form-control{height:52px!important;background:transparent!important;border:0!important;border-bottom:1px solid rgba(255,255,255,.55)!important;border-radius:0!important;color:#fff!important;font:400 16px/1 ' + BF + '!important;text-align:center;padding:0 8px!important}' +
    '.newsletter-footer input.form-control::placeholder{color:rgba(255,255,255,.55)!important}' +
    '.newsletter-footer .btn,.newsletter-footer button,.newsletter-footer input[type=submit]{display:inline-flex!important;align-items:center;justify-content:center;width:100%;min-height:50px;margin-top:14px;background:' + IV + '!important;color:' + N2 + '!important;border:0!important;border-radius:2px!important;font:600 12px/1 ' + BF + '!important;letter-spacing:.2em!important;text-transform:uppercase!important;text-decoration:none!important}' +
    '.newsletter-footer a{color:inherit}' +
    '.bx-et{position:relative;display:inline-flex;align-items:baseline;gap:8px;padding:7px 14px 6px;background:' + N + ';color:#fff;font:600 10px/1 ' + BF + ';letter-spacing:.22em;text-transform:uppercase;box-shadow:inset 0 0 0 3px ' + N + ',inset 0 0 0 4px rgba(255,255,255,.45)}' +
    '.bx-et em{font-style:normal;font-weight:400;color:' + HI + ';letter-spacing:.16em;font-size:9px}' +
    '.newsletter-footer .bx-et{background:transparent;box-shadow:inset 0 0 0 1px rgba(143,176,255,.6)}');
  function newsletter() {
    var nl = $('.newsletter-footer'); if (!nl || $('.bx-nl-et', nl)) return;
    var t = $('.h2, .h1-md', nl); if (!t) return;
    var e = document.createElement('div'); e.className = 'bx-nl-et'; e.innerHTML = lbl("Blue Label's", 'Novedades'); t.parentNode.insertBefore(e, t);
    t.textContent = 'Cartas de la sastrería';
    var s = $('.font-small', nl); if (s) s.textContent = 'Ingresos nuevos, promociones y temporada de eventos, directo a tu mail.';
  }

  if (!esProd) { var nn = 0, iv0 = setInterval(function () { newsletter(); if (++nn > 20) clearInterval(iv0); }, 600); return; }

  /* ---------- Ficha ---------- */
  css('bx-fi',
    // limpieza del bloque de precio: queda la etiqueta de precio de Nevux, sin repetidos
    '.js-payment-discount-price-product-container,.js-payment-method-discount,.js-max-installments-container,.js-max-installments,[data-store^="product-price"] .js-installments-no-interest{display:none!important}' +
    '.bx-oc{display:none!important}' +
    '.js-product-name{font:500 34px/1.02 ' + TF + '!important;color:' + N2 + '!important;letter-spacing:0!important}' +
    '.bx{font:400 15px/1.6 ' + BF + ';color:' + TX + '}.bx *{box-sizing:border-box}' +
    '.bx-s{position:relative;margin:0 -15px;padding:52px 22px 48px}.bx-s.iv{background:' + IV + '}.bx-s.bl{background:#fff}.bx-s.os{background:' + N2 + ';color:#fff}' +
    '.bx-s h2{margin:14px 0 8px;font:500 38px/1 ' + TF + ';color:' + N2 + ';letter-spacing:0}.bx-s.os h2{color:#fff}.bx-s h2 em{font-style:italic;color:' + N + '}.bx-s.os h2 em{color:' + HI + '}' +
    '.bx-s .ld{margin:0 0 22px;color:' + GR + '}.bx-s.os .ld{color:rgba(255,255,255,.72)}' +
    // ficha técnica
    '.bx-ft{position:relative;margin-top:6px;padding:24px 20px 16px;background:#fff;box-shadow:0 22px 40px -28px rgba(20,22,63,.5)}' +
    '.bx-ft:before{content:"";position:absolute;inset:7px;border:1px dashed rgba(31,34,102,.3);pointer-events:none}' +
    '.bx-ft .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-bottom:14px;margin-bottom:6px;border-bottom:2px solid ' + N2 + '}' +
    '.bx-ft .hd b{font:600 13px/1.2 ' + BF + ';letter-spacing:.22em;text-transform:uppercase;color:' + N2 + '}.bx-ft .hd span{font:italic 500 16px/1 ' + TF + ';color:' + GR + '}' +
    '.bx-ft dl{margin:0}.bx-ft dl div{display:flex;align-items:baseline;gap:8px;padding:11px 0;border-bottom:1px solid ' + IV2 + '}.bx-ft dl div:last-child{border-bottom:0}' +
    '.bx-ft dt{flex:none;font:600 10.5px/1.2 ' + BF + ';letter-spacing:.18em;text-transform:uppercase;color:' + GR + '}' +
    '.bx-ft dt:after{content:"";display:inline-block}.bx-ft i.ld2{flex:1;border-bottom:1px dotted rgba(31,34,102,.35);transform:translateY(-4px)}' +
    '.bx-ft dd{margin:0;text-align:right;font:500 19px/1.2 ' + TF + ';color:' + N2 + '}' +
    // historia (descripción editorial)
    '.bx-h{margin:0 -15px}.bx-h .in{padding:52px 22px 10px;background:#fff}' +
    '.bx-h .lead{margin:16px 0 26px;font:italic 500 25px/1.3 ' + TF + ';color:' + N2 + '}' +
    '.bx-h .lead:first-letter{float:left;margin:4px 10px 0 0;font:600 68px/.8 ' + TF + ';font-style:normal;color:' + N + '}' +
    '.bx-h .cap{display:grid;grid-template-columns:44px 1fr;gap:14px;padding:18px 0;border-top:1px solid ' + IV2 + '}' +
    '.bx-h .cap i{font:600 30px/1 ' + TF + ';font-style:normal;color:' + N + ';text-align:center}.bx-h .cap p{margin:0;color:#3e3d52}' +
    '.bx-h .cap strong{color:' + N2 + '}' +
    '.bx-h .fo{position:relative;margin:8px 0 22px;background:' + IV + '}.bx-h .fo img{display:block;width:100%;height:auto}' +
    '.bx-h .fo figcaption{position:absolute;left:12px;bottom:12px}' +
    '.bx-h .fo2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 22px}.bx-h .fo2 img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover;background:' + IV + '}' +
    // dos caminos
    '.bx-cm{display:grid;gap:14px}.bx-ca{position:relative;padding:22px 18px 18px;background:#fff;border:1px solid ' + IV2 + '}' +
    '.bx-ca h3{margin:10px 0 14px;font:500 28px/1 ' + TF + ';color:' + N2 + '}.bx-ca ol{list-style:none;margin:0 0 16px;padding:0;counter-reset:p}' +
    '.bx-ca li{position:relative;padding:0 0 14px 40px;counter-increment:p}.bx-ca li:before{content:counter(p);position:absolute;left:0;top:-2px;width:28px;height:28px;border-radius:50%;border:1px solid ' + N + ';font:600 15px/26px ' + TF + ';text-align:center;color:' + N + '}' +
    '.bx-ca li:after{content:"";position:absolute;left:14px;top:30px;bottom:2px;border-left:1px dashed rgba(31,34,102,.35)}.bx-ca li:last-child:after{display:none}' +
    '.bx-ca li b{display:block;font:600 14px/1.3 ' + BF + ';color:' + N2 + '}.bx-ca li span{font-size:13.5px;line-height:1.5;color:' + GR + '}' +
    '.bx-ca.al{background:' + N2 + ';border-color:' + N2 + '}.bx-ca.al h3{color:#fff}.bx-ca.al li:before{border-color:' + HI + ';color:' + HI + '}.bx-ca.al li:after{border-color:rgba(143,176,255,.4)}.bx-ca.al li b{color:#fff}.bx-ca.al li span{color:rgba(255,255,255,.7)}' +
    '.bx-bt{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:50px;padding:0 14px;border-radius:2px;font:600 12px/1 ' + BF + ';letter-spacing:.16em;text-transform:uppercase;text-decoration:none!important;transition:transform .2s}.bx-bt:active{transform:scale(.98)}.bx-bt svg{width:18px;height:18px;flex:none}' +
    '.bx-b1{background:' + N + ';color:#fff!important}.bx-b2{background:#1f8f4e;color:#fff!important}.bx-b3{background:' + IV + ';color:' + N2 + '!important}.bx-b4{border:1px solid rgba(255,255,255,.5);color:#fff!important}' +
    // comparativa
    '.bx-tb{width:100%;border-collapse:collapse;background:#fff;font-size:13px}.bx-tb th,.bx-tb td{padding:12px 8px;border-bottom:1px solid ' + IV2 + ';vertical-align:top;text-align:left}' +
    '.bx-tb th{font:600 10px/1.2 ' + BF + ';letter-spacing:.18em;text-transform:uppercase}.bx-tb th.c{background:' + N + ';color:#fff}.bx-tb th.a{background:' + N2 + ';color:#fff}.bx-tb td:first-child{width:26%;font:600 10px/1.3 ' + BF + ';letter-spacing:.14em;text-transform:uppercase;color:' + GR + '}' +
    '.bx-tb td{color:' + TX + ';line-height:1.45}' +
    // completá el look
    '.bx-lk{display:grid;grid-auto-flow:column;grid-auto-columns:46%;gap:12px;overflow-x:auto;margin:0 -22px;padding:6px 22px 14px;scroll-snap-type:x mandatory;scrollbar-width:none}.bx-lk::-webkit-scrollbar{display:none}' +
    '.bx-it{position:relative;scroll-snap-align:start;display:block;padding:14px 10px 12px;background:#fff;color:' + TX + '!important;text-decoration:none!important;border:1px solid ' + IV2 + '}' +
    '.bx-it:before{content:"";position:absolute;left:50%;top:-6px;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:' + IV + ';box-shadow:inset 0 0 0 1px rgba(31,34,102,.35)}' +
    '.bx-it small{display:block;font:600 9.5px/1 ' + BF + ';letter-spacing:.2em;text-transform:uppercase;color:' + RJ + '}.bx-it .im{aspect-ratio:3/4;margin:8px 0 10px;background:#fff}.bx-it img{width:100%;height:100%;object-fit:contain}' +
    '.bx-it b{display:block;font:500 17px/1.15 ' + TF + ';color:' + N2 + ';display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:39px}.bx-it span{display:block;margin-top:6px;font:600 14px/1 ' + BF + ';color:' + N2 + '}' +
    '.bx-tab{display:flex;gap:6px;margin:0 0 14px;overflow-x:auto;scrollbar-width:none}.bx-tab button{flex:none;min-height:38px;padding:0 16px;border:1px solid rgba(31,34,102,.25);background:transparent;color:' + N2 + ';font:600 10.5px/1 ' + BF + ';letter-spacing:.18em;text-transform:uppercase;border-radius:2px}.bx-tab button.on{background:' + N + ';border-color:' + N + ';color:#fff}' +
    // preguntas
    '.bx-fq details{border-bottom:1px solid ' + IV2 + '}.bx-fq summary{position:relative;list-style:none;padding:17px 34px 17px 0;font:500 20px/1.2 ' + TF + ';color:' + N2 + ';cursor:pointer}.bx-fq summary::-webkit-details-marker{display:none}' +
    '.bx-fq summary:after{content:"+";position:absolute;right:2px;top:14px;width:24px;height:24px;border:1px solid rgba(31,34,102,.35);border-radius:50%;font:400 18px/22px ' + BF + ';text-align:center;color:' + N + ';transition:transform .25s}.bx-fq details[open] summary:after{transform:rotate(45deg)}' +
    '.bx-fq p{margin:0 0 18px;color:#4b4a5e;font-size:14.5px}' +
    // garantía
    '.bx-ga{position:relative;padding:26px 20px 22px;background:' + IV + ';text-align:center}.bx-ga:before{content:"";position:absolute;inset:8px;border:1px solid rgba(31,34,102,.25);pointer-events:none}' +
    '.bx-ga .se{width:66px;height:66px;margin:0 auto 10px}.bx-ga h3{margin:0 0 6px;font:500 30px/1 ' + TF + ';color:' + N2 + '}.bx-ga ul{list-style:none;margin:16px 0 0;padding:0;text-align:left}' +
    '.bx-ga li{display:flex;gap:10px;padding:10px 0;border-top:1px solid ' + IV2 + ';font-size:14px;color:#3e3d52}.bx-ga li svg{flex:none;width:18px;height:18px;margin-top:2px;color:#1f8f4e}' +
    // cierre
    '.bx-fin{text-align:center;overflow:hidden}.bx-fin:before{content:"";position:absolute;left:18px;right:18px;top:14px;border-top:1px dashed rgba(143,176,255,.45)}' +
    '.bx-fin .pr{margin:6px 0 20px;font:500 44px/1 ' + TF + '}.bx-fin .pr small{display:block;margin-top:8px;font:400 13px/1.4 ' + BF + ';color:rgba(255,255,255,.7)}.bx-fin .bb{display:grid;gap:10px}' +
    // productos relacionados de la tienda, a tono
    '#related-products .h3,#related-products h3,#related-products .products-section-title h2{font:500 34px/1 ' + TF + '!important;color:' + N2 + '!important;text-transform:none!important}' +
    '#related-products .btn-primary,#related-products .js-addtocart{background:' + N + '!important;border-color:' + N + '!important;border-radius:2px!important;font:600 11px/1 ' + BF + '!important;letter-spacing:.16em!important;text-transform:uppercase!important}' +
    '@media(min-width:900px){.bx-s,.bx-h{margin:0}.bx-cm{grid-template-columns:1fr 1fr}.bx-lk{grid-auto-columns:23%}}');

  var SELLO = '<svg viewBox="0 0 66 66"><circle cx="33" cy="33" r="31" fill="' + N + '"/><circle cx="33" cy="33" r="26" fill="none" stroke="#fff" stroke-opacity=".5" stroke-dasharray="2 3"/><text x="33" y="40" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-size="22" font-weight="600" fill="#fff">BL</text></svg>';

  function variantes() { try { return (window.LS && LS.variants) || []; } catch (e) { return []; } }
  function prenda(n) {
    if (/smoking/i.test(n)) return 'Smoking';
    if (/tres piezas|3 piezas/i.test(n)) return 'Traje tres piezas: saco, pantalón y chaleco';
    if (/^ambo/i.test(n)) return 'Ambo: saco y pantalón';
    if (/^traje/i.test(n)) return 'Traje';
    if (/blazer|saco/i.test(n)) return 'Blazer';
    if (/chaleco/i.test(n)) return 'Chaleco';
    if (/pantal/i.test(n)) return 'Pantalón';
    if (/camisa/i.test(n)) return 'Camisa';
    if (/zapato|mocas|oxford|derby/i.test(n)) return 'Zapatos';
    return '';
  }
  function fotos() {
    var u = [];
    $$('.js-product-slide img, [data-store^="product-image"] img').forEach(function (i) {
      var s = i.getAttribute('data-srcset') || i.getAttribute('srcset') || i.src || ''; var m = s.match(/\/\/dcdn[^\s,]+?-(\d+)-(\d+)\.webp/);
      if (!m) return; var base = 'https:' + m[0].replace(/-(\d+)-(\d+)\.webp$/, '-1024-1024.webp'); if (u.indexOf(base) < 0) u.push(base);
    });
    return u;
  }
  function seccionesPrevias() { // limpio el bloque de precio duplicado del tema
    $$('#single-product *').forEach(function (e) {
      if (e.children.length > 1 || e.closest('.nvx-pbox,.bl-fi,.bx,[class*="nvx-"]')) return;
      var t = limpio(e.textContent);
      if (/^\d+% de descuento$/i.test(t) || /^3 cuotas sin interés de \$/i.test(t)) { var b = e.closest('div[class]'); if (b && !b.querySelector('#price_display')) b.classList.add('bx-oc'); }
      if (/^con Transferencia Bancaria$/i.test(t) || /^\$[\d.,]+\s*con Transferencia Bancaria$/i.test(limpio((e.parentElement || {}).textContent))) { var p = e.parentElement; if (p && !p.querySelector('#price_display')) p.classList.add('bx-oc'); }
    });
  }

  function armar() {
    if ($('.bx')) return true;
    var desc = $('[data-store^="product-description"]'); var uc = desc && $('.user-content', desc); if (!desc || !uc) return false;
    var tit = $('.js-product-name, h1'), nom = limpio(tit ? tit.textContent : ''); if (!nom) return false;
    var V = variantes(), v0 = V.filter(function (x) { return x.available; })[0] || V[0] || {};
    var pn = v0.price_number || 0, cmp = v0.compare_at_price_number || 0;
    var trs = parseFloat(String(v0.price_with_payment_discount_short || '').replace(/[^\d,]/g, '').replace(',', '.')) || 0;
    var tl = []; V.forEach(function (x) { [x.option0, x.option1, x.option2].forEach(function (o) { if (o && /^\d{1,2}$/.test(o) && x.available && tl.indexOf(+o) < 0) tl.push(+o); }); }); tl.sort(function (a, b) { return a - b; });
    var color = ''; V.some(function (x) { return [x.option0, x.option1, x.option2].some(function (o) { if (o && !/^\d{1,2}$/.test(o)) { color = o; return true; } }); });
    var tela = []; var sup = nom.match(/s\s*'?\s*(1[0-9]0)|super\s*(1[0-9]0)/i); if (sup) tela.push("Super " + (sup[1] || sup[2]) + "'s");
    if (/merino/i.test(nom)) tela.push('lana merino'); else if (/lana/i.test(nom)) tela.push('lana'); if (/lino/i.test(nom)) tela.push('lino'); if (/t[eé]cnico/i.test(nom)) tela.push('tela técnica');
    var calce = /slim/i.test(nom) ? 'Slim fit' : (/cruzado/i.test(nom) ? 'Saco cruzado' : (/regular|cl[aá]sico/i.test(nom) ? 'Clásico' : ''));
    var F = fotos();

    // 1) Ficha técnica (después del bloque de compra)
    var ft = [['Prenda', prenda(nom)], ['Tela', tela.join(' · ').replace(/^./, function (c) { return c.toUpperCase(); })], ['Calce', calce], ['Color', color], ['Talles', tl.length ? (tl.length > 2 ? 'del ' + tl[0] + ' al ' + tl[tl.length - 1] : tl.join(' y ')) + ' en stock' : ''], ['Pago', '3 cuotas sin interés' + (trs && trs < pn ? ' o ' + plata(trs) + ' con transferencia' : '')]].filter(function (r) { return r[1]; });
    var hFt = '<section class="bx-s iv">' + lbl('Ficha técnica') + '<h2>La prenda, <em>en detalle.</em></h2><div class="bx-ft"><div class="hd"><b>Blue Label\'s</b><span>Sastrería &amp; Etiqueta</span></div><dl>' +
      ft.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><i class="ld2"></i><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl></div></section>';

    // 2) La historia: la descripción de la tienda, en formato editorial con las fotos del producto
    var ps = $$('p', uc).map(function (p) { return p.innerHTML.replace(/&nbsp;/g, ' ').trim(); }).filter(function (x) { return limpio(x.replace(/<[^>]+>/g, '')).length > 20; });
    var hH = '';
    if (ps.length) {
      var rom = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'], fi = 1;
      hH = '<div class="bx-h"><div class="in">' + lbl('La pieza', nom.split(' ').slice(0, 3).join(' ')) + '<p class="lead">' + esc(limpio(ps[0].replace(/<[^>]+>/g, ''))) + '</p>';
      ps.slice(1).forEach(function (p, i) {
        hH += '<div class="cap"><i>' + rom[i] + '</i><p>' + p.replace(/<(?!\/?strong\b)[^>]+>/g, '') + '</p></div>';
        if (i === 0 && F[fi]) { hH += '<figure class="fo"><img src="' + esc(F[fi]) + '" alt="' + esc(nom) + '" loading="lazy"><figcaption>' + lbl('Detalle') + '</figcaption></figure>'; fi++; }
        if (i === 2 && F[fi + 1]) { hH += '<div class="fo2"><img src="' + esc(F[fi]) + '" alt="" loading="lazy"><img src="' + esc(F[fi + 1]) + '" alt="" loading="lazy"></div>'; fi += 2; }
      });
      hH += '</div></div>';
    }

    // 3) Dos caminos, con las condiciones reales de la tienda
    var hCm = '<section class="bx-s bl">' + lbl('Cómo es', 'comprar o alquilar') + '<h2>Dos caminos, <em>el mismo traje.</em></h2><p class="ld">Elegí cómo lo querés. Las condiciones son las de nuestra política y nuestro servicio de alquiler.</p><div class="bx-cm">' +
      '<div class="bx-ca">' + lbl('Comprarlo') + '<h3>Para que sea tuyo</h3><ol>' +
      '<li><b>Elegís tu talle y pagás</b><span>Hasta 3 cuotas sin interés' + (trs && trs < pn ? ', o ' + plata(trs) + ' con transferencia' : '') + '.</span></li>' +
      '<li><b>Te lo enviamos</b><span>A todo el país. El costo lo ves en el carrito con tu código postal.</span></li>' +
      '<li><b>Si no es tu talle, lo cambiamos</b><span>Tenés 3 días corridos desde que lo recibís, sin uso, en su empaque y con etiquetas.</span></li></ol>' +
      '<a class="bx-bt bx-b1" href="#" data-bx="comprar">Comprar este modelo ' + ICF + '</a></div>' +
      '<div class="bx-ca al">' + lbl('Alquilarlo') + '<h3>Para tu gran noche</h3><ol>' +
      '<li><b>Reservás con seña</b><span>Reservando con anticipación (seña por transferencia) tenés 10% de descuento sobre el alquiler.</span></li>' +
      '<li><b>Te lo probás en el local</b><span>Es imprescindible probarlo. Ahí mismo te hacemos los ajustes necesarios.</span></li>' +
      '<li><b>Lo retirás la semana del evento</b><span>Desde el martes. El alquiler es por fin de semana y se deja una garantía que se devuelve al entregar las prendas.</span></li></ol>' +
      '<a class="bx-bt bx-b2" href="' + wa('Hola! Quiero consultar si el ' + nom + ' está para alquilar') + '" target="_blank" rel="noopener">' + ICW + 'Consultar alquiler</a></div></div>' +
      '<table class="bx-tb" style="margin-top:22px"><thead><tr><th></th><th class="c">Comprar</th><th class="a">Alquilar</th></tr></thead><tbody>' +
      '<tr><td>Dónde</td><td>Online o en el local</td><td>Solo en el local</td></tr>' +
      '<tr><td>Envío</td><td>A todo el país</td><td>Se retira en el local</td></tr>' +
      '<tr><td>Pago</td><td>3 cuotas sin interés o transferencia</td><td>Seña por transferencia, 10% off reservando</td></tr>' +
      '<tr><td>Ajustes</td><td>Consultanos por WhatsApp</td><td>Se hacen en el local</td></tr>' +
      '<tr><td>Ideal para</td><td>Usarlo siempre</td><td>Casamientos, 15, egresados</td></tr></tbody></table></section>';

    // 4) Completá el look: productos reales de otras categorías de la tienda
    var hLk = '<section class="bx-s iv" id="bx-look">' + lbl('Completá el look') + '<h2>Lo que va <em>con este traje.</em></h2><div class="bx-tab"></div><div class="bx-lk"><p class="ld" style="margin:0">Cargando…</p></div></section>';

    // 5) Preguntas de esta prenda
    var FQ = [['¿Qué talle me conviene?', 'Escribinos por WhatsApp con tu altura y tu peso y te asesoramos. También podés venir a cualquiera de los tres locales a probártelo.'],
      ['¿Puedo cambiarlo si no me queda?', 'Sí. Tenés 3 días corridos desde que lo recibís para escribirnos. Tiene que estar sin uso, en su empaque original y con sus etiquetas.'],
      ['¿Puedo cancelar la compra?', 'Si todavía no se despachó, podés cancelarla dentro de las 24 horas y te reintegramos el total por el mismo medio de pago.'],
      ['¿Este modelo se puede alquilar?', 'Consultanos por WhatsApp. El alquiler es en el local, por fin de semana, y lo retirás desde el martes de la semana del evento.'],
      ['¿Cuánto cuesta el envío?', 'Enviamos a todo el país. Ingresá tu código postal en el carrito y vas a ver el costo y las opciones.'],
      ['¿Cómo puedo pagar?', 'Hasta 3 cuotas sin interés' + (trs && trs < pn ? ', o con transferencia a ' + plata(trs) : '') + '.']];
    var hFq = '<section class="bx-s bl">' + lbl('Preguntas') + '<h2>Antes de <em>decidir.</em></h2><div class="bx-fq">' + FQ.map(function (q, i) { return '<details' + (i ? '' : ' open') + '><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>'; }).join('') + '</div>' +
      '<div class="bx-ga" style="margin-top:28px"><div class="se">' + SELLO + '</div><h3>Comprá tranquilo</h3><p style="margin:0;color:' + GR + '">Lo que dice nuestra política, sin letra chica.</p><ul>' +
      '<li>' + ICK + '<span>Cancelación dentro de las 24 h, con reintegro total, si no se despachó.</span></li>' +
      '<li>' + ICK + '<span>Cambio de talle o modelo dentro de los 3 días de recibirlo.</span></li>' +
      '<li>' + ICK + '<span>Atención directa por WhatsApp, antes y después de comprar.</span></li>' +
      '<li>' + ICK + '<span>Tres locales para probártelo: CABA, Lomas de Zamora y Olivos.</span></li></ul></div></section>';

    // 6) Cierre
    var hFin = '<section class="bx-s os bx-fin">' + lbl("Blue Label's", 'Sastrería') + '<h2>Vestite a la medida <em>de tu momento.</em></h2>' +
      (pn ? '<div class="pr">' + plata(pn) + '<small>' + (cmp > pn ? 'Antes ' + plata(cmp) + ' · ' : '') + '3 cuotas sin interés de ' + plata(pn / 3) + (trs && trs < pn ? '<br>' + plata(trs) + ' con transferencia' : '') + '</small></div>' : '') +
      '<div class="bb"><a class="bx-bt bx-b3" href="#" data-bx="comprar">Comprar ahora ' + ICF + '</a><a class="bx-bt bx-b4" href="' + wa('Hola! Quiero consultar por el ' + nom) + '" target="_blank" rel="noopener">' + ICW + 'Hablar con la sastrería</a></div></section>';

    // Inserción
    var form = $('.js-product-form, form[data-store^="product-form"]'), fiAnt = $('.bl-fi');
    var w1 = document.createElement('div'); w1.className = 'bx'; w1.innerHTML = hFt;
    var ref = fiAnt || form; if (ref) ref.parentNode.insertBefore(w1, ref.nextSibling);
    var w2 = document.createElement('div'); w2.className = 'bx bx-d'; w2.innerHTML = hH + hCm + hLk + hFq + hFin;
    desc.parentNode.insertBefore(w2, desc); desc.style.display = 'none';
    $$('[data-bx="comprar"]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); var b = $('.js-addtocart:not(.js-addtocart-placeholder)'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'center' }); }); });
    look(nom);
    return true;
  }

  function look(nom) {
    var sec = $('#bx-look'); if (!sec) return;
    var cats = [['Camisas', '/camisas/'], ['Zapatos', '/zapatos1/'], ['Chalecos', '/chalecos/'], ['Pantalones', '/pantalones/']];
    if (/zapato|mocas/i.test(nom)) cats = [['Ambos', '/trajes/'], ['Camisas', '/camisas/']];
    var datos = {};
    var traer = function (c) {
      return fetch(c[1], { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
        var d = new DOMParser().parseFromString(t, 'text/html'), out = [];
        $$('.js-item-product', d).forEach(function (it) {
          if (out.length >= 6) return; var a = it.querySelector('a[href*="/productos/"]'); var n = limpio((it.querySelector('.js-item-name, .item-name') || {}).textContent || (a && a.getAttribute('title')) || '');
          var v = []; try { v = JSON.parse((it.querySelector('[data-variants]') || it).getAttribute('data-variants') || '[]'); } catch (e) {}
          var v0 = v.filter(function (x) { return x.available; })[0]; if (!a || !n || !v0) return;
          var img = String(v0.image_url || (it.querySelector('img') || {}).getAttribute && (it.querySelector('img').getAttribute('data-srcset') || '').split(' ')[0] || '');
          if (!img) return; img = 'https:' + img.replace(/^https?:/, '').replace(/-\d+-\d+\.webp/, '-480-0.webp');
          out.push({ u: a.href, n: n, p: String(v0.price_short || '').replace(/,00$/, ''), i: img });
        });
        if (out.length >= 2) datos[c[0]] = out;
      }).catch(function () {});
    };
    Promise.all(cats.map(traer)).then(function () {
      var ks = cats.map(function (c) { return c[0]; }).filter(function (k) { return datos[k]; });
      if (!ks.length) { sec.style.display = 'none'; return; }
      var tab = $('.bx-tab', sec), lk = $('.bx-lk', sec);
      var pintar = function (k) { lk.innerHTML = datos[k].map(function (x) { return '<a class="bx-it" href="' + esc(x.u) + '"><small>' + esc(k) + '</small><div class="im"><img src="' + esc(x.i) + '" alt="" loading="lazy"></div><b>' + esc(x.n.charAt(0).toUpperCase() + x.n.slice(1).toLowerCase()) + '</b><span>' + esc(x.p) + '</span></a>'; }).join(''); lk.scrollLeft = 0; };
      tab.innerHTML = ks.map(function (k, i) { return '<button type="button"' + (i ? '' : ' class="on"') + '>' + esc(k) + '</button>'; }).join('');
      tab.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; $$('button', tab).forEach(function (x) { x.classList.toggle('on', x === b); }); pintar(b.textContent); });
      pintar(ks[0]);
    });
  }

  var n = 0, iv = setInterval(function () { newsletter(); seccionesPrevias(); if (armar() && ++n > 6) clearInterval(iv); if (n === 0 && ++iv.k > 40) clearInterval(iv); }, 700); iv.k = 0;
})();
