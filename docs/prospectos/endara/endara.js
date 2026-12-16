/* Endara Cueros · diseño propio Nevux
   Idea: el taller del cuero. El pespunte de la costura, el sello gofrado, los agujeros del cinturón como regla de talles.
   Todo el contenido sale de su tienda (descripciones, guía de talles, política) y de su Instagram. Nada inventado. */
(function () {
  var C = window.NEVUX_CFG || window.NEVUX || {}, E = C.endara; if (!E || window.__edOk) return; window.__edOk = 1;
  var ES = '#21130c', CU = '#4a2417', CU2 = '#6b3622', SU = '#a8784b', OR = '#c9a46a', CR = '#f5efe6', PA = '#ebe1d2', TX = '#20150f', GR = '#7a6a5d';
  var TF = "'Bodoni Moda',Didot,Georgia,serif", BF = "'Manrope',system-ui,sans-serif";
  var WA = C.whatsapp || '', M = E.media || 'https://nevux.ar/media/endara/';
  var P = location.pathname, esHome = P === '/' || P === '', esProd = /\/productos\/[^/]+/.test(P);
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var wa = function (t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); };
  var limpio = function (s) { return String(s || '').replace(/\s+/g, ' ').trim(); };
  var nombre = function (n) { n = limpio(n); return n.charAt(0).toUpperCase() + n.slice(1); };
  var precio = function (p) { return String(p || '').replace(/,00$/, ''); };
  var cuota = function (p) { var n = parseFloat(String(p || '').replace(/[^\d,]/g, '').replace(',', '.')); return n > 0 ? '$' + (Math.round(n / 3 * 100) / 100).toLocaleString('es-AR', { minimumFractionDigits: 2 }).replace(/,00$/, '') : ''; };
  if (!document.getElementById('ed-fuentes')) { var lk = document.createElement('link'); lk.id = 'ed-fuentes'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;0,6..96,600;1,6..96,400;1,6..96,500&family=Manrope:wght@400;500;600;700&display=swap'; document.head.appendChild(lk); }
  function css(id, s) { if (document.getElementById(id)) return; var e = document.createElement('style'); e.id = id; e.textContent = s; document.head.appendChild(e); }

  /* Guía de talles real de la tienda: cinturón (cm) ↔ talle de pantalón */
  var TALLES = [[70, 34], [75, 36], [80, 38], [85, 40], [90, 42], [95, 44], [100, 46], [105, 48], [110, 50], [115, 52], [120, 54], [125, 56], [130, 58]];

  var IC = {
    fl: '<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 .9c.3.2.5.2.6.4.1.1.1.7-.1 1.3z" fill="currentColor"/></svg>',
    mano: '<svg viewBox="0 0 24 24"><path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11m0-1V4a1.5 1.5 0 0 1 3 0v6m0-.5V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6.5 7S5 18.5 4 16l-1.6-3.6a1.4 1.4 0 0 1 2.4-1.4L8 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    hoja: '<svg viewBox="0 0 24 24"><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15M5 19l7-7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ar: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3 9h18M3 15h18" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/></svg>',
    camion: '<svg viewBox="0 0 24 24"><path d="M2 6h11v10H2zM13 10h4l3 3v3h-7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="6" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="17" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    escudo: '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cambio: '<svg viewBox="0 0 24 24"><path d="M4 9h13l-3-3M20 15H7l3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    tarjeta: '<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M2.5 10h19" stroke="currentColor" stroke-width="1.5"/></svg>',
    gota: '<svg viewBox="0 0 24 24"><path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 4l16 16" stroke="currentColor" stroke-width="1.5"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor"/></svg>'
  };
  /* Sello gofrado en el cuero, con las iniciales */
  var SELLO = function (cl) { return '<span class="ed-se ' + (cl || '') + '"><i>ED</i></span>'; };
  /* Hebilla dibujada */
  var HEBILLA = '<svg class="ed-hb" viewBox="0 0 60 44" aria-hidden="true"><rect x="3" y="3" width="40" height="38" rx="6" fill="none" stroke="currentColor" stroke-width="4"/><path d="M23 22h34" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>';

  css('ed-css',
    '.ed{font-family:' + BF + ';color:' + TX + ';background:' + CR + ';overflow:hidden}.ed *{box-sizing:border-box}.ed a{text-decoration:none}' +
    '.ed h2,.ed h3{font-family:' + TF + ';font-weight:400;letter-spacing:-.01em;margin:0;color:inherit}.ed h2{font-size:clamp(38px,10.5vw,74px);line-height:.98}.ed h2 em,.ed h3 em{font-style:italic;color:' + SU + '}' +
    '.ed-k{display:inline-flex;align-items:center;gap:10px;font:600 10.5px/1 ' + BF + ';letter-spacing:.32em;text-transform:uppercase;color:' + SU + ';margin-bottom:18px}.ed-k:before{content:"";width:26px;border-top:1px dashed currentColor}' +
    '.ed-s{position:relative;padding:76px 22px}.ed-s.os{background:' + ES + ';color:' + CR + '}.ed-s.pa{background:' + PA + '}.ed-p{font:400 15.5px/1.7 ' + BF + ';color:' + GR + ';margin:18px 0 0;max-width:520px}.os .ed-p{color:rgba(245,239,230,.66)}' +
    /* pespunte: doble costura punteada */
    '.ed-pes{position:absolute;left:12px;right:12px;height:0;border-top:1.5px dashed ' + SU + ';opacity:.55}.ed-pes.t{top:12px}.ed-pes.b{bottom:12px}.os .ed-pes{border-color:' + OR + ';opacity:.4}' +
    '.ed-se{display:inline-grid;place-items:center;width:74px;height:74px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#7b4630,' + CU + ' 60%,#2e150c);box-shadow:inset 0 2px 3px rgba(255,255,255,.15),inset 0 -3px 6px rgba(0,0,0,.5),0 6px 18px -8px rgba(0,0,0,.6)}.ed-se i{display:grid;place-items:center;width:58px;height:58px;border-radius:50%;border:1px dashed rgba(201,164,106,.55);font:500 22px/1 ' + TF + ';font-style:normal;letter-spacing:-.04em;color:#2a120a;text-shadow:0 1px 0 rgba(255,255,255,.18),0 -1px 0 rgba(0,0,0,.45)}' +
    '.ed-bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:54px;padding:0 28px;font:600 11.5px/1 ' + BF + ';letter-spacing:.24em;text-transform:uppercase;border:1px solid currentColor;transition:all .35s}.ed-bt svg{width:16px;height:16px;transition:transform .35s}.ed-bt:hover svg{transform:translateX(4px)}.ed-bt.ll{background:' + CU + ';border-color:' + CU + ';color:' + CR + '}.ed-bt.ll:hover{background:' + ES + '}.ed-bt.cl{background:' + CR + ';border-color:' + CR + ';color:' + ES + '}' +
    /* reveal */
    '.ed-rv{opacity:0;transform:translateY(26px);transition:opacity 1s cubic-bezier(.2,.8,.2,1),transform 1s cubic-bezier(.2,.8,.2,1)}.ed-rv.on{opacity:1;transform:none}' +
    /* hero */
    '.ed-he{position:relative;height:100svh;min-height:600px;background:' + ES + ';color:' + CR + ';overflow:hidden}.ed-he video,.ed-he img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.06);animation:edZoom 14s ease-out forwards}@keyframes edZoom{to{transform:scale(1)}}' +
    '.ed-he:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(33,19,12,.35) 0%,rgba(33,19,12,0) 30%,rgba(33,19,12,.25) 55%,rgba(33,19,12,.92) 100%)}' +
    '.ed-hc{position:absolute;z-index:2;left:22px;right:22px;bottom:92px}.ed-hc .ed-k{color:' + OR + '}.ed-hc h1{font:400 clamp(46px,13vw,96px)/.95 ' + TF + ';letter-spacing:-.02em;margin:0}.ed-hc h1 em{font-style:italic;color:' + OR + '}.ed-hc p{font:400 15px/1.6 ' + BF + ';color:rgba(245,239,230,.78);margin:18px 0 26px;max-width:420px}.ed-hb2{display:grid;gap:10px}' +
    '.ed-mq{position:absolute;z-index:2;left:0;right:0;bottom:0;border-top:1px solid rgba(201,164,106,.3);background:rgba(33,19,12,.55);backdrop-filter:blur(6px);overflow:hidden;white-space:nowrap}.ed-mq div{display:inline-block;padding:15px 0;animation:edMq 38s linear infinite;font:500 10.5px/1 ' + BF + ';letter-spacing:.3em;text-transform:uppercase;color:' + OR + '}.ed-mq span{margin:0 18px}@keyframes edMq{to{transform:translateX(-50%)}}' +
    /* manifiesto */
    '.ed-ma{text-align:center;padding:84px 26px}.ed-ma .ed-se{margin-bottom:26px}.ed-ma blockquote{margin:0 auto;max-width:640px;font:400 clamp(25px,6.8vw,44px)/1.25 ' + TF + ';color:' + ES + '}.ed-ma blockquote em{color:' + SU + '}.ed-ma small{display:block;margin-top:22px;font:600 10.5px/1 ' + BF + ';letter-spacing:.3em;text-transform:uppercase;color:' + GR + '}' +
    '.ed-da{display:grid;grid-template-columns:repeat(3,1fr);margin:42px auto 0;max-width:640px;border-top:1px dashed rgba(168,120,75,.5);border-bottom:1px dashed rgba(168,120,75,.5)}.ed-da div{padding:20px 6px;text-align:center}.ed-da div+div{border-left:1px dashed rgba(168,120,75,.5)}.ed-da svg{width:26px;height:26px;color:' + CU2 + '}.ed-da b{display:block;margin-top:9px;font:500 17px/1.15 ' + TF + ';color:' + ES + '}.ed-da span{display:block;margin-top:4px;font:500 10.5px/1.3 ' + BF + ';color:' + GR + '}' +
    /* colección */
    '.ed-tabs{display:flex;gap:8px;margin:28px 0 24px;overflow-x:auto;scrollbar-width:none}.ed-tabs button{flex:none;padding:12px 20px;border:1px solid rgba(74,36,23,.25);background:transparent;font:600 10.5px/1 ' + BF + ';letter-spacing:.22em;text-transform:uppercase;color:' + CU + ';border-radius:40px;transition:all .3s}.ed-tabs button.on{background:' + CU + ';border-color:' + CU + ';color:' + CR + '}' +
    '.ed-gr{display:grid;grid-template-columns:1fr 1fr;gap:26px 12px}.ed-pr{display:block;color:' + TX + ';animation:edIn .7s both}@keyframes edIn{from{opacity:0;transform:translateY(14px)}}.ed-pr .im{position:relative;aspect-ratio:4/5;overflow:hidden;background:#e9e3da}.ed-pr .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.2s cubic-bezier(.2,.8,.2,1),opacity .6s}.ed-pr .im img.b{opacity:0}.ed-pr:hover .im img.b{opacity:1}.ed-pr:hover .im img{transform:scale(1.05)}' +
    '.ed-pr .im:after{content:"";position:absolute;inset:7px;border:1px dashed rgba(255,255,255,.55);pointer-events:none}.ed-pr .tg{position:absolute;z-index:2;left:12px;top:12px;padding:6px 10px;background:' + CR + ';font:600 9px/1 ' + BF + ';letter-spacing:.2em;text-transform:uppercase;color:' + CU + '}' +
    '.ed-pr .tx{padding:14px 2px 0}.ed-pr small{font:600 9.5px/1 ' + BF + ';letter-spacing:.24em;text-transform:uppercase;color:' + SU + '}.ed-pr h4{margin:7px 0 8px;font:400 20px/1.15 ' + TF + ';color:' + ES + '}.ed-pr .pz{font:600 15px/1 ' + BF + ';color:' + ES + '}.ed-pr .cu{display:block;margin-top:6px;font:400 11.5px/1.35 ' + BF + ';color:' + GR + '}.ed-pr .cu b{color:' + CU2 + ';font-weight:600}' +
    /* lisos / bordados */
    '.ed-ln{display:grid;gap:12px}.ed-li{position:relative;display:block;height:118vw;max-height:620px;overflow:hidden;color:' + CR + '}.ed-li img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.6s cubic-bezier(.2,.8,.2,1)}.ed-li:hover img{transform:scale(1.05)}.ed-li:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(33,19,12,0) 45%,rgba(33,19,12,.85))}' +
    '.ed-li .c{position:absolute;z-index:2;left:22px;right:22px;bottom:24px}.ed-li small{font:600 10px/1 ' + BF + ';letter-spacing:.3em;text-transform:uppercase;color:' + OR + '}.ed-li h3{font:400 44px/1 ' + TF + ';margin:8px 0 10px}.ed-li p{margin:0 0 16px;font:400 13.5px/1.5 ' + BF + ';color:rgba(245,239,230,.75)}.ed-li span{display:inline-flex;align-items:center;gap:8px;font:600 10.5px/1 ' + BF + ';letter-spacing:.22em;text-transform:uppercase;padding-bottom:6px;border-bottom:1px solid ' + OR + '}.ed-li span svg{width:14px;height:14px}' +
    /* taller */
    '.ed-ta{display:grid;gap:14px;margin-top:34px}.ed-vi{position:relative;aspect-ratio:9/14;overflow:hidden;background:#000}.ed-vi video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.ed-vi:after{content:"";position:absolute;inset:8px;border:1px dashed rgba(201,164,106,.5);pointer-events:none}.ed-vi .lb{position:absolute;z-index:2;left:16px;bottom:16px;font:400 italic 22px/1 ' + TF + ';color:' + CR + ';text-shadow:0 2px 12px rgba(0,0,0,.6)}' +
    '.ed-ve{display:grid;gap:0;margin-top:30px;border-top:1px dashed rgba(201,164,106,.35)}.ed-ve>div{display:grid;grid-template-columns:44px 1fr;gap:14px;padding:18px 0;border-bottom:1px dashed rgba(201,164,106,.35)}.ed-ve i{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;border:1px solid rgba(201,164,106,.5);color:' + OR + '}.ed-ve i svg{width:21px;height:21px}.ed-ve b{display:block;font:400 21px/1.15 ' + TF + ';color:' + CR + '}.ed-ve span{display:block;margin-top:4px;font:400 13.5px/1.55 ' + BF + ';color:rgba(245,239,230,.62)}' +
    /* regla de talles */
    '.ed-rg{margin-top:30px;padding:26px 18px 22px;background:#fff;box-shadow:0 30px 60px -40px rgba(33,19,12,.6)}.ed-rg label{display:block;font:600 10px/1 ' + BF + ';letter-spacing:.26em;text-transform:uppercase;color:' + GR + ';margin-bottom:12px}' +
    '.ed-ch{display:flex;flex-wrap:wrap;gap:6px}.ed-ch button{width:calc((100% - 36px)/7);height:42px;border:1px solid rgba(74,36,23,.2);background:' + CR + ';font:600 14px/1 ' + BF + ';color:' + CU + ';border-radius:2px;transition:all .25s}.ed-ch button.on{background:' + CU + ';border-color:' + CU + ';color:' + CR + '}' +
    '.ed-cin{position:relative;height:78px;margin:28px -4px 10px;display:flex;align-items:center}.ed-cin .tira{position:relative;flex:1;height:44px;border-radius:0 22px 22px 0;background:linear-gradient(180deg,#7a4128,#4a2417 55%,#3a1b10);box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 10px 20px -12px rgba(0,0,0,.6)}.ed-cin .tira:before{content:"";position:absolute;left:6px;right:14px;top:6px;bottom:6px;border:1px dashed rgba(201,164,106,.6);border-radius:0 16px 16px 0}' +
    '.ed-cin .hb{flex:none;width:52px;color:#c9a46a;margin-right:-8px;z-index:2}.ed-cin .hb svg{width:52px;height:40px}.ed-cin .ag{position:absolute;top:50%;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;border-radius:50%;background:' + ES + ';box-shadow:inset 0 1px 2px #000,0 1px 0 rgba(255,255,255,.2);transition:all .4s}.ed-cin .ag.on{background:' + OR + ';box-shadow:0 0 0 4px rgba(201,164,106,.35)}' +
    '.ed-res{display:grid;grid-template-columns:1fr auto;align-items:end;gap:12px;padding-top:18px;border-top:1px dashed rgba(168,120,75,.45)}.ed-res small{display:block;font:600 10px/1 ' + BF + ';letter-spacing:.24em;text-transform:uppercase;color:' + GR + '}.ed-res b{display:block;margin-top:8px;font:400 46px/1 ' + TF + ';color:' + ES + '}.ed-res b em{font-size:20px;font-style:italic;color:' + SU + '}.ed-res p{margin:6px 0 0;font:400 12.5px/1.45 ' + BF + ';color:' + GR + '}.ed-res a{font:600 10px/1.3 ' + BF + ';letter-spacing:.18em;text-transform:uppercase;color:' + CU2 + ';text-align:right;max-width:120px}' +
    /* lookbook */
    '.ed-lb{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;margin:30px -22px 0;padding:0 22px;scrollbar-width:none}.ed-lb::-webkit-scrollbar{display:none}.ed-lb figure{flex:none;width:72vw;max-width:340px;margin:0;scroll-snap-align:center}.ed-lb .f{position:relative;aspect-ratio:3/4;overflow:hidden}.ed-lb img{width:100%;height:100%;object-fit:cover}.ed-lb figcaption{display:flex;justify-content:space-between;padding:10px 2px 0;font:400 italic 17px/1.2 ' + TF + ';color:' + ES + '}.ed-lb figcaption span{font:600 10px/1.6 ' + BF + ';font-style:normal;letter-spacing:.2em;color:' + SU + '}' +
    /* familia */
    '.ed-fa{display:grid;gap:24px;margin-top:30px}.ed-fa .ed-vi{aspect-ratio:4/5}.ed-fa blockquote{margin:0;padding:0 0 0 18px;border-left:2px solid ' + OR + ';font:400 italic 22px/1.4 ' + TF + ';color:' + CR + '}.ed-fa small{display:block;margin-top:12px;font:600 10px/1 ' + BF + ';letter-spacing:.26em;text-transform:uppercase;color:' + OR + '}' +
    /* garantías */
    '.ed-ga{display:grid;grid-template-columns:1fr 1fr;gap:1px;margin-top:30px;background:rgba(168,120,75,.35);border:1px solid rgba(168,120,75,.35)}.ed-ga div{padding:22px 14px;background:' + CR + '}.ed-ga svg{width:24px;height:24px;color:' + CU2 + '}.ed-ga b{display:block;margin:12px 0 5px;font:400 19px/1.15 ' + TF + ';color:' + ES + '}.ed-ga span{display:block;font:400 12.5px/1.5 ' + BF + ';color:' + GR + '}' +
    /* preguntas */
    '.ed-fq{margin-top:26px;border-top:1px dashed rgba(168,120,75,.5)}.ed-fq details{border-bottom:1px dashed rgba(168,120,75,.5)}.ed-fq summary{list-style:none;display:flex;justify-content:space-between;align-items:center;gap:14px;padding:20px 0;font:400 20px/1.25 ' + TF + ';color:' + ES + ';cursor:pointer}.ed-fq summary::-webkit-details-marker{display:none}.ed-fq summary:after{content:"+";font:300 26px/1 ' + BF + ';color:' + SU + ';transition:transform .3s}.ed-fq details[open] summary:after{transform:rotate(45deg)}.ed-fq p{margin:0 0 20px;font:400 14.5px/1.65 ' + BF + ';color:' + GR + '}' +
    /* cierre */
    '.ed-ci{position:relative;padding:96px 24px;text-align:center;color:' + CR + ';background:' + ES + ' center/cover}.ed-ci:before{content:"";position:absolute;inset:0;background:rgba(33,19,12,.78)}.ed-ci>*{position:relative}.ed-ci h2{margin:22px 0 14px}.ed-ci p{margin:0 auto 30px;max-width:420px;font:400 15px/1.6 ' + BF + ';color:rgba(245,239,230,.72)}.ed-ci .ed-hb2{max-width:360px;margin:0 auto}' +
    '@media (min-width:768px){.ed-s{padding:110px 8vw}.ed-hc{left:8vw;bottom:110px;max-width:760px}.ed-hb2{grid-template-columns:auto auto;justify-content:start}.ed-gr{grid-template-columns:repeat(4,1fr);gap:30px 22px}.ed-ln{grid-template-columns:1fr 1fr}.ed-li{height:640px}.ed-ta{grid-template-columns:1fr 1fr}.ed-dos{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}.ed-fa{grid-template-columns:1fr 1fr;align-items:center}.ed-ga{grid-template-columns:repeat(4,1fr)}.ed-ch button{width:calc((100% - 72px)/13)}.ed-rg{max-width:640px}.ed-lb figure{width:300px}.ed-ci .ed-hb2{grid-template-columns:auto auto;justify-content:center;max-width:none}}' +
    /* cabecera y tema */
    'body{background:' + CR + '!important}header.js-head-main,.head-main{background:' + ES + '!important;border-bottom:1px dashed rgba(201,164,106,.45)!important}.js-adbar,.section-adbar,[data-store="adbar"]{background:' + CU + '!important;color:' + OR + '!important}.js-adbar *,.section-adbar *{color:' + OR + '!important;letter-spacing:.24em!important;font-family:' + BF + '!important;font-size:10px!important;text-transform:uppercase}' +
    'footer,.js-footer{background:' + ES + '!important;color:rgba(245,239,230,.7)!important}footer *{border-color:rgba(201,164,106,.25)!important}footer a,footer .footer-menu-link,footer h4,footer .h4{color:' + CR + '!important}footer svg{fill:' + OR + '!important;color:' + OR + '!important}');

  /* ---------- Productos de la página ---------- */
  function productos() {
    var vistos = {}, out = [];
    $$('.js-item-product').forEach(function (it) {
      var id = it.getAttribute('data-product-id'); if (!id || vistos[id]) return;
      var a = it.querySelector('a[href*="/productos/"]'), v = [];
      try { v = JSON.parse(it.querySelector('[data-variants]').getAttribute('data-variants')); } catch (e) {}
      if (!a || !v.length) return; vistos[id] = 1;
      var v0 = v.filter(function (x) { return x.available; })[0] || v[0];
      var nom = limpio((it.querySelector('.js-item-name, .item-name') || {}).textContent || (it.querySelector('img') || {}).alt);
      var imgs = $$('img', it).map(function (i) { return i.getAttribute('data-srcset') || i.getAttribute('srcset') || i.getAttribute('data-src') || i.src; }).filter(Boolean).map(function (s) { var m = String(s).match(/\/\/[^ ,]+?-(?:480|640|1024)-[0-9]+\.(?:webp|jpg|png)/); return m ? 'https:' + m[0].replace(/-(480|640)-0\./, '-1024-1024.') : ''; }).filter(Boolean);
      out.push({ id: id, u: a.href, n: nom, img: imgs[0] || ('https:' + String(v0.image_url || '').replace(/^https?:/, '')), img2: imgs.filter(function (x) { return x !== imgs[0]; })[0] || '', p: v0.price_short });
    });
    return out;
  }
  var linea = function (n) { return /bordad/i.test(n) ? 'Bordado' : 'Liso'; };
  function tarjeta(x, k) {
    return '<a class="ed-pr" style="animation-delay:' + ((k || 0) * .07) + 's" href="' + esc(x.u) + '"><div class="im"><img src="' + esc(x.img) + '" alt="' + esc(x.n) + '" loading="lazy">' + (x.img2 ? '<img class="b" src="' + esc(x.img2) + '" alt="" loading="lazy">' : '') + '<span class="tg">' + linea(x.n) + '</span></div>' +
      '<div class="tx"><small>Endara · Hecho a mano</small><h4>' + esc(nombre(x.n)) + '</h4><span class="pz">' + esc(precio(x.p)) + '</span>' + (cuota(x.p) ? '<span class="cu">3 cuotas sin interés de <b>' + cuota(x.p) + '</b></span>' : '') + '</div></a>';
  }

  /* ---------- Regla de talles: el cinturón con sus agujeros ---------- */
  function regla(ficha) {
    var ag = TALLES.map(function (t, i) { return '<span class="ag" style="left:' + (8 + i * (84 / (TALLES.length - 1))) + '%"></span>'; }).join('');
    return '<div class="ed-rg ed-rv"><label>¿Qué talle de pantalón usás?</label><div class="ed-ch">' + TALLES.map(function (t, i) { return '<button type="button" data-i="' + i + '"' + (t[1] === 42 ? ' class="on"' : '') + '>' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div class="ed-cin"><span class="hb">' + HEBILLA + '</span><div class="tira">' + ag + '</div></div>' +
      '<div class="ed-res"><div><small>Tu cinturón Endara</small><b data-cm>90 <em>cm</em></b><p>Medido desde la hebilla hasta el agujero del medio.</p></div>' + (ficha ? '<a href="#" data-elegir>Elegir este talle ' + '</a>' : '<a href="' + wa('Hola! Quiero consultar por mi talle de cinturón.') + '" target="_blank" rel="noopener">¿Dudas? Escribinos</a>') + '</div></div>';
  }
  function activarRegla(w, alElegir) {
    var r = $('.ed-rg', w); if (!r) return;
    var pintar = function (i) { $$('.ed-ch button', r).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-i') === i); }); $$('.ag', r).forEach(function (a, k) { a.classList.toggle('on', k === i); }); $('[data-cm]', r).innerHTML = TALLES[i][0] + ' <em>cm</em>'; r.setAttribute('data-i', i); };
    $('.ed-ch', r).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) pintar(+b.getAttribute('data-i')); });
    var el = $('[data-elegir]', r); if (el && alElegir) el.addEventListener('click', function (e) { e.preventDefault(); alElegir(TALLES[+r.getAttribute('data-i')][0]); });
    pintar(4);
  }

  /* ---------- Animaciones y videos ---------- */
  function animar(w) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }); }, { threshold: .15 });
    $$('.ed-rv', w).forEach(function (e) { io.observe(e); });
    var vo = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target; if (e.isIntersecting) { if (!v.src) v.src = v.getAttribute('data-src'); var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } else v.pause(); }); }, { threshold: .35 });
    $$('video[data-src]', w).forEach(function (v) { vo.observe(v); });
  }
  var video = function (id, lb) { return '<div class="ed-vi ed-rv"><video data-src="' + M + id + '.mp4" poster="' + M + id + '.jpg" muted loop playsinline preload="none"></video>' + (lb ? '<span class="lb">' + esc(lb) + '</span>' : '') + '</div>'; };

  /* ---------- Inicio ---------- */
  function inicio() {
    if (!esHome || $('.ed')) return;
    var ancla = $('[data-store="home-slider"]') || $('[data-store="home-products-featured"]'); if (!ancla) return;
    var PR = productos(); if (PR.length < 2) return;
    var LIS = E.lisos || '/cintos/cintos-lisos/', BOR = E.bordados || '/cintos/cintos-bordados/';
    var h = '';
    h += '<section class="ed-he"><video src="' + M + 'hero.mp4" poster="' + M + 'hero.jpg" muted loop playsinline autoplay></video>' +
      '<div class="ed-hc"><span class="ed-k">Endara · Cueros</span><h1>Diseñados para durar <em>toda la vida.</em></h1><p>Cinturones de cuero genuino curtido vegetal, hechos a mano en Argentina por una familia del oficio.</p>' +
      '<div class="ed-hb2"><a class="ed-bt cl" href="#ed-col">Ver la colección ' + IC.fl + '</a><a class="ed-bt" href="#ed-taller" style="color:' + CR + '">Conocé el taller</a></div></div>' +
      '<div class="ed-mq"><div>' + [0, 1].map(function () { return ['Hecho a mano en Argentina', 'Cuero genuino curtido vegetal', 'Envíos a todo el país', '3 cuotas sin interés', 'Garantía de 30 días'].map(function (t) { return '<span>' + t + '</span><span>·</span>'; }).join(''); }).join('') + '</div></div></section>';
    h += '<section class="ed-ma ed-s"><div class="ed-rv">' + SELLO() + '<blockquote>Cada pieza no es simplemente un accesorio: está pensada y confeccionada con <em>materiales locales</em>, y representa el legado cultural de Argentina.</blockquote><small>Endara Cueros · Quiénes somos</small></div>' +
      '<div class="ed-da ed-rv"><div>' + IC.hoja + '<b>Curtido vegetal</b><span>Cuero genuino</span></div><div>' + IC.mano + '<b>Hecho a mano</b><span>En nuestro taller</span></div><div>' + IC.ar + '<b>Argentina</b><span>Envíos a todo el país</span></div></div></section>';
    h += '<section class="ed-s pa" id="ed-col"><span class="ed-pes t"></span><div class="ed-rv"><span class="ed-k">La colección</span><h2>Nuestros <em>favoritos.</em></h2><p class="ed-p">Lisos para todos los días y bordados con la esencia del campo argentino. Del 70 al 130 cm.</p></div>' +
      '<div class="ed-tabs"><button type="button" class="on" data-f="">Todos</button><button type="button" data-f="liso">Lisos</button><button type="button" data-f="bordad">Bordados</button></div><div class="ed-gr"></div><span class="ed-pes b"></span></section>';
    h += '<section class="ed-ln">' +
      '<a class="ed-li ed-rv" href="' + esc(LIS) + '"><img src="' + M + 'liso-detalle.jpg" alt="Cintos lisos" loading="lazy"><div class="c"><small>Línea</small><h3>Cintos <em style="font-style:italic">lisos</em></h3><p>Líneas simples y hebilla plateada o bronce. El clásico que suma a todos tus looks.</p><span>Ver lisos ' + IC.fl + '</span></div></a>' +
      '<a class="ed-li ed-rv" href="' + esc(BOR) + '"><img src="' + M + 'bordado-detalle.jpg" alt="Cintos bordados" loading="lazy"><div class="c"><small>Línea</small><h3>Cintos <em style="font-style:italic">bordados</em></h3><p>Tradición y elegancia: la esencia del estilo campestre en un mismo diseño.</p><span>Ver bordados ' + IC.fl + '</span></div></a></section>';
    h += '<section class="ed-s os" id="ed-taller"><span class="ed-pes t"></span><div class="ed-dos"><div class="ed-rv"><span class="ed-k" style="color:' + OR + '">El taller</span><h2>El arte de crear <em>con las manos.</em></h2><p class="ed-p">Hay cosas que las máquinas nunca van a poder reemplazar: el tiempo, la dedicación y el amor que hay detrás de cada pieza.</p>' +
      '<div class="ed-ve"><div><i>' + IC.hoja + '</i><div><b>Cuero curtido vegetal</b><span>Material natural, elegido por su belleza y su durabilidad.</span></div></div><div><i>' + IC.mano + '</i><div><b>Confección a mano</b><span>Cada cinturón se hace en nuestro taller, pieza por pieza.</span></div></div><div><i>' + HEBILLA.replace('class="ed-hb"', 'style="width:22px;height:18px"') + '</i><div><b>Hebilla y agujeros a tu medida</b><span>Ancho de 3,5 cm, con agujeros para ajustarlo como te quede mejor.</span></div></div></div></div>' +
      '<div class="ed-ta">' + video('taller', 'Detrás de escena') + video('manos', 'Pieza por pieza') + '</div></div><span class="ed-pes b"></span></section>';
    h += '<section class="ed-s"><div class="ed-dos"><div class="ed-rv"><span class="ed-k">Guía de talles</span><h2>Encontrá tu talle <em>en segundos.</em></h2><p class="ed-p">Elegí tu talle de pantalón y te mostramos qué largo de cinturón te corresponde, según la guía de Endara. Sirve para hombre y mujer (tiro bajo).</p></div>' + regla(false) + '</div></section>';
    h += '<section class="ed-s pa"><span class="ed-pes t"></span><div class="ed-rv"><span class="ed-k">Cómo se lleva</span><h2>Un detalle que <em>transforma un look.</em></h2></div><div class="ed-lb">' +
      [['blazer', 'Con blazer', 'Negro liso'], ['campo', 'En el campo', 'Clásico'], ['hombre', 'Todos los días', 'Chocolate'], ['mujer-bordado', 'Con jean', 'Bordado'], ['camisa', 'Camisa y negro', 'Liso'], ['mano-negro', 'El detalle', 'Hebilla plateada']].map(function (f) { return '<figure><div class="f"><img src="' + M + f[0] + '.jpg" alt="" loading="lazy"></div><figcaption>' + f[1] + '<span>' + f[2] + '</span></figcaption></figure>'; }).join('') + '</div><span class="ed-pes b"></span></section>';
    h += '<section class="ed-s os"><span class="ed-pes t"></span><div class="ed-fa">' + video('equipo') + '<div class="ed-rv"><span class="ed-k" style="color:' + OR + '">Somos Endara</span><h2 style="margin-bottom:22px">Una familia <em>del cuero.</em></h2><blockquote>Este emprendimiento fue pensado para reafirmar que nunca es tarde para comenzar, y que por sobre todo prevalezca la fe y la esperanza.</blockquote><small>Endara Cueros</small>' +
      '<p class="ed-p">Detrás de Endara hay mucho más que una marca: hay personas, historias, esfuerzo y un equipo que trabaja todos los días.</p></div></div><span class="ed-pes b"></span></section>';
    h += '<section class="ed-s"><div class="ed-rv"><span class="ed-k">Comprá tranquilo</span><h2>Hecho para <em>durar.</em></h2></div><div class="ed-ga ed-rv">' +
      '<div>' + IC.escudo + '<b>Garantía de 30 días</b><span>Por defectos de fabricación: lo reparamos o te lo cambiamos.</span></div>' +
      '<div>' + IC.cambio + '<b>Cambio de talle</b><span>Tenés 15 días desde que lo recibís, sin uso y con su packaging.</span></div>' +
      '<div>' + IC.camion + '<b>Envíos a todo el país</b><span>Despachamos entre 48 y 72 h, por Andreani.</span></div>' +
      '<div>' + IC.tarjeta + '<b>3 cuotas sin interés</b><span>Pagás con tarjeta, Mercado Pago o transferencia.</span></div></div></section>';
    h += '<section class="ed-s pa"><span class="ed-pes t"></span><div class="ed-rv"><span class="ed-k">Preguntas</span><h2>Antes de <em>elegir.</em></h2></div><div class="ed-fq">' +
      [['¿Cómo sé mi talle?', 'Medimos el cinturón desde el inicio del cuero en la hebilla hasta el agujero del medio. Por ejemplo, quien usa talle 42 de pantalón lleva un cinturón de 90 cm. Usá la guía de arriba o escribinos y te ayudamos.'],
       ['¿De qué cuero son?', 'De cuero genuino curtido vegetal, confeccionados a mano en Argentina.'],
       ['¿Cómo lo cuido?', 'Mantenelo limpio y cuidado, y evitá que se moje. Así te acompaña durante años.'],
       ['¿Puedo cambiar el talle?', 'Sí, tenés 15 días corridos desde que lo recibís. Tiene que estar sin uso y con su packaging y etiquetas. El cambio queda sujeto a stock.'],
       ['¿Cuánto tarda el envío?', 'Despachamos los pedidos entre 48 y 72 horas, por Andreani. El costo se calcula al poner tu código postal.']].map(function (q, i) { return '<details' + (i ? '' : ' open') + '><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>'; }).join('') + '</div></section>';
    h += '<section class="ed-ci" style="background-image:url(' + M + 'liso-wide.jpg)"><div class="ed-rv">' + SELLO() + '<h2>Un clásico que <em style="color:' + OR + '">no pasa de moda.</em></h2><p>Encontrá el tuyo y llevalo para toda la vida.</p><div class="ed-hb2"><a class="ed-bt cl" href="#ed-col">Elegir mi cinturón ' + IC.fl + '</a>' + (WA ? '<a class="ed-bt" style="color:' + CR + '" href="' + wa('Hola Endara! Quería hacerles una consulta.') + '" target="_blank" rel="noopener">' + IC.wa + 'WhatsApp</a>' : '') + '</div></div></section>';

    var w = document.createElement('div'); w.className = 'ed'; w.innerHTML = h;
    ancla.parentNode.insertBefore(w, ancla);
    var gr = $('.ed-gr', w), pintar = function (f) { gr.innerHTML = PR.filter(function (x) { return !f || new RegExp(f, 'i').test(x.n) || (f === 'liso' && !/bordad/i.test(x.n)); }).map(tarjeta).join(''); };
    pintar(''); $('.ed-tabs', w).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; $$('button', this).forEach(function (x) { x.classList.toggle('on', x === b); }); pintar(b.getAttribute('data-f')); });
    $$('a[href^="#ed-"]', w).forEach(function (a) { a.addEventListener('click', function (e) { var t = $(a.getAttribute('href')); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); } }); });
    activarRegla(w); animar(w);
  }

  /* ---------- Ficha ---------- */
  css('ed-fi-css',
    '.ed-fet{display:inline-flex;align-items:center;gap:10px;margin:0 0 10px;font:600 10px/1 ' + BF + ';letter-spacing:.28em;text-transform:uppercase;color:' + SU + '}.ed-fet:before{content:"";width:22px;border-top:1px dashed currentColor}' +
    'body.template-product .js-product-name,body.template-product h1[data-store^="product-name"]{font-family:' + TF + '!important;font-weight:400!important;font-size:38px!important;line-height:1.02!important;color:' + ES + '!important;text-transform:none}body.template-product .js-product-name:first-letter{text-transform:uppercase}' +
    '[data-store^="product-price"] .js-price-display,#price_display{font:600 26px/1 ' + BF + '!important;color:' + ES + '!important}' +
    '.js-product-form .btn-variant{min-width:46px!important;height:46px!important;border-radius:50%!important;border:1px solid rgba(74,36,23,.25)!important;background:#fff!important;color:' + CU + '!important;font:600 13px/1 ' + BF + '!important;display:inline-grid!important;place-items:center;padding:0!important;margin:0 4px 8px 0!important}.js-product-form .btn-variant.selected{background:' + CU + '!important;color:' + CR + '!important;border-color:' + CU + '!important;box-shadow:0 0 0 3px rgba(168,120,75,.35)}' +
    '.js-product-form .form-label{font:600 10px/1 ' + BF + '!important;letter-spacing:.24em!important;text-transform:uppercase!important;color:' + GR + '!important}' +
    '.js-addtocart{background:' + CU + '!important;border-color:' + CU + '!important;color:' + CR + '!important;font:600 12px/1 ' + BF + '!important;letter-spacing:.24em!important;text-transform:uppercase!important;min-height:56px!important;border-radius:0!important}' +
    '.ed-fi{margin:26px 0 0;font-family:' + BF + ';color:' + TX + '}.ed-fi *{box-sizing:border-box}.ed-fi>section{position:relative;margin:0 0 14px;padding:26px 20px;background:#fff}.ed-fi>section:before{content:"";position:absolute;inset:7px;border:1px dashed rgba(168,120,75,.35);pointer-events:none}.ed-fi h3{font:400 28px/1.05 ' + TF + ';margin:0 0 18px;color:' + ES + '}.ed-fi h3 em{font-style:italic;color:' + SU + '}.ed-fi .ed-k{margin-bottom:12px}' +
    '.ed-fic{display:grid;grid-template-columns:1fr 1fr;border-top:1px dashed rgba(168,120,75,.45)}.ed-fic div{padding:14px 4px 14px 0;border-bottom:1px dashed rgba(168,120,75,.45)}.ed-fic small{display:block;font:600 9.5px/1 ' + BF + ';letter-spacing:.22em;text-transform:uppercase;color:' + GR + '}.ed-fic b{display:block;margin-top:7px;font:400 18px/1.2 ' + TF + ';color:' + ES + '}' +
    '.ed-fi .ed-rg{margin:0;padding:0;box-shadow:none}.ed-fi .ed-ch button{height:40px}' +
    '.ed-fga{display:grid;gap:0}.ed-fga>div{display:grid;grid-template-columns:40px 1fr;gap:12px;align-items:center;padding:13px 0;border-bottom:1px dashed rgba(168,120,75,.4)}.ed-fga>div:last-child{border:0}.ed-fga i{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:' + CR + ';color:' + CU2 + '}.ed-fga i svg{width:20px;height:20px}.ed-fga b{display:block;font:600 13.5px/1.3 ' + BF + ';color:' + ES + '}.ed-fga span{display:block;font:400 12.5px/1.4 ' + BF + ';color:' + GR + '}' +
    '.ed-fi .ed-ta{margin:0;grid-template-columns:1fr 1fr;gap:8px}.ed-fi .ed-vi{aspect-ratio:9/15}.ed-fi .ed-vi .lb{font-size:16px;left:12px;bottom:12px}' +
    '.ed-fcu{display:grid;gap:10px}.ed-fcu div{display:flex;gap:12px;align-items:flex-start;font:400 13.5px/1.55 ' + BF + ';color:' + GR + '}.ed-fcu svg{flex:none;width:22px;height:22px;color:' + CU2 + '}' +
    '.ed-fi .ed-lb{margin:0 -20px;padding:0 20px}.ed-fi .ed-lb figure{width:58vw;max-width:240px}' +
    '.ed-fwa{display:flex;align-items:center;justify-content:center;gap:10px;min-height:52px;border:1px solid ' + CU + ';color:' + CU + '!important;font:600 11px/1 ' + BF + ';letter-spacing:.22em;text-transform:uppercase;text-decoration:none!important}.ed-fwa svg{width:18px;height:18px}' +
    '.ed-sb{position:fixed;z-index:60;left:0;right:0;bottom:0;display:flex;align-items:center;gap:12px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:' + ES + ';color:' + CR + ';border-top:1px dashed rgba(201,164,106,.5);transform:translateY(110%);transition:transform .45s cubic-bezier(.2,.8,.2,1)}.ed-sb.on{transform:none}.ed-sb img{width:44px;height:44px;object-fit:cover}.ed-sb div{flex:1;min-width:0}.ed-sb small{display:block;font:400 italic 14px/1.2 ' + TF + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:rgba(245,239,230,.75)}.ed-sb b{display:block;font:600 16px/1.2 ' + BF + '}.ed-sb button{flex:none;height:46px;padding:0 20px;border:0;background:' + OR + ';color:' + ES + ';font:700 11px/1 ' + BF + ';letter-spacing:.2em;text-transform:uppercase}' +
    '#product-description,.js-product-description{display:none!important}[data-store="related-products"] h2,[data-store="related-products"] .h2,[data-store="related-products"] h3{font-family:' + TF + '!important;font-weight:400!important;font-size:32px!important;color:' + ES + '!important}' +
    '.nvx-urg{display:none!important}' + (function(){var K='body #modal-cart.nvx-cart-hogar ';return K.trim()+'{background:#21130c!important;font-family:'+BF+'!important}'+K+'.modal-header,'+K+'.modal-body{background:#21130c!important}'+K+'.modal-title,'+K+'.modal-header h2,'+K+'.modal-header .h2{font:400 22px/1 '+TF+'!important;text-transform:none!important;letter-spacing:.02em!important;color:#f5efe6!important}'+K+'.js-ajax-cart-list .cart-item,'+K+'.cart-item{background:#f5efe6!important;border-radius:2px!important;border:1px dashed rgba(168,120,75,.55)!important;outline:6px solid #f5efe6;outline-offset:-7px;color:#21130c!important}'+K+'.cart-item>.col-2{flex:none!important;max-width:none!important;width:92px!important;padding:0!important}'+K+'.cart-item>.col-2 img{width:92px!important;height:92px!important;object-fit:cover;border-radius:2px}'+K+'.cart-item>.col-10{flex:1!important;max-width:none!important;padding:0!important}'+K+'.cart-item-name a{font:500 17px/1.15 '+TF+'!important;text-transform:none!important;color:#21130c!important;letter-spacing:0!important;text-decoration:none!important}'+K+'.cart-item-name small{display:block;margin-top:4px;font:600 10.5px/1.3 '+BF+'!important;letter-spacing:.16em;text-transform:uppercase;color:#a8784b!important}'+K+'.cart-item-subtotal .js-cart-item-subtotal,'+K+'.cart-item-subtotal *{font:500 18px/1 '+TF+'!important;color:#4a2417!important;letter-spacing:0!important}'+K+'.js-cart-quantity-input{font:600 15px '+BF+'!important}'+K+'*:not(svg):not(use){font-family:inherit}'+K+'.cart-total-label,'+K+'small,'+K+'.nvx-hg-tr>small,'+K+'.nvx-hg-pg>small{font-family:'+BF+'!important}'+K+'.js-cart-total{font:400 34px/1 '+TF+'!important;letter-spacing:0!important;color:#f5efe6!important}'+'body .nvx-hg-pg .tp b,body .nvx-hg-pg .tp strong{font-family:'+TF+'!important;text-transform:none!important;letter-spacing:0!important;font-weight:500!important}'+'body .nvx-hg-pg a{border-radius:2px!important}body .nvx-hg-pg .on{background:#f5efe6!important}body .nvx-hg-pg .tr{background:#4a2417!important}body .nvx-hg-pg .tr i{background:#c9a46a!important;color:#21130c!important}'+'body .nvx-hg-pg .tp span,body .nvx-hg-pg .bt,body .nvx-hg-tr .rr b,body .nvx-hg-tr .rr span{font-family:'+BF+'!important}body .nvx-hg-tr .rr>div{background:#f5efe6!important;border-radius:2px!important}body .nvx-hg-tr .rr i{background:#4a2417!important;border-radius:50%!important}body .nvx-hg-tr .dots i.on{background:#c9a46a!important}'+K+'.nvx-cg-eg,'+K+'.nvx-cg-d{background:#f5efe6!important;border-radius:2px!important;font-family:'+BF+'!important}'+K+'.nvx-cg-sg .rw>*{background:#f5efe6!important;border-radius:2px!important;box-shadow:none!important}'+K+'.nvx-cg-sg .rw img{border-radius:2px!important}'+K+'.nvx-cg-sg .rw b,'+K+'.nvx-cg-sg .rw a>span{font-family:'+TF+'!important;font-weight:500!important}'+K+'.nvx-cg-sg button{border-radius:2px!important;background:#4a2417!important;font-family:'+BF+'!important;letter-spacing:.14em}'+K+'[class*=sug] b,'+K+'[class*=sug] strong{font-family:'+TF+'!important}'})() + '.footer-legal,.js-footer-legal{background:#21130c!important;color:rgba(245,239,230,.72)!important;border-top:1px dashed rgba(201,164,106,.35)}.footer-legal a,.js-footer-legal a{color:#c9a46a!important;text-decoration:underline;text-underline-offset:3px}.footer-legal *{color:inherit}.footer-legal a *{color:#c9a46a!important}.nvx-bar,.nvx-trust{display:none!important}body.ed-sbon .js-btn-fixed-bottom,body.ed-sbon .btn-whatsapp{bottom:88px!important;transition:bottom .4s}@media(min-width:768px){.ed-sb{display:none}}');
  function ficha() {
    if (!esProd || $('.ed-fi')) return;
    var form = $('.js-product-form'); if (!form) return;
    var tit = $('.js-product-name, h1'); var nom = limpio(tit ? tit.textContent : '');
    if (tit && !$('.ed-fet')) { var e = document.createElement('div'); e.className = 'ed-fet'; e.textContent = 'Endara · ' + linea(nom); tit.parentNode.insertBefore(e, tit); }
    /* Datos reales de la descripción de la tienda */
    var de = $('.product-description'), lis = de ? $$('li', de).map(function (l) { return limpio(l.textContent); }) : [];
    var busca = function (re) { var l = lis.filter(function (x) { return re.test(x); })[0]; return l || ''; };
    var mat = busca(/cuero/i), col = (busca(/color/i).split(':')[1] || '').replace(/\.$/, '').trim(), heb = busca(/hebilla/i).replace(/\.$/, ''), anc = (busca(/ancho/i).split(':')[1] || '').replace(/\.$/, '').trim();
    var datos = [['Material', mat ? 'Cuero curtido vegetal' : ''], ['Color', col ? nombre(col) : ''], ['Hebilla', heb ? nombre(heb.replace(/^hebilla\s*/i, '')) : ''], ['Ancho', anc], ['Largo', 'De 70 a 130 cm'], ['Hecho', 'A mano, en Argentina']].filter(function (d) { return d[1]; });
    var pz = $('.js-price-display, #price_display'), pr = pz ? limpio(pz.textContent) : '';
    var h = '';
    h += '<section><span class="ed-k">Tu talle</span><h3>Encontrá tu talle <em>acá.</em></h3>' + regla(true) + '</section>';
    h += '<section><span class="ed-k">Ficha de la pieza</span><h3>La pieza, <em>en detalle.</em></h3><div class="ed-fic">' + datos.map(function (d) { return '<div><small>' + d[0] + '</small><b>' + esc(d[1]) + '</b></div>'; }).join('') + '</div></section>';
    h += '<section><span class="ed-k">Comprá tranquilo</span><div class="ed-fga">' +
      '<div><i>' + IC.camion + '</i><div><b>Despacho en 48 a 72 h</b><span>Envíos a todo el país por Andreani</span></div></div>' +
      '<div><i>' + IC.tarjeta + '</i><div><b>3 cuotas sin interés' + (cuota(pr) ? ' de ' + cuota(pr) : '') + '</b><span>Con tarjeta de crédito</span></div></div>' +
      '<div><i>' + IC.cambio + '</i><div><b>Cambio de talle en 15 días</b><span>Sin uso, con su packaging y etiquetas</span></div></div>' +
      '<div><i>' + IC.escudo + '</i><div><b>Garantía de 30 días</b><span>Por defectos de fabricación</span></div></div></div></section>';
    h += '<section style="background:' + ES + ';color:' + CR + '"><span class="ed-k" style="color:' + OR + '">El taller</span><h3 style="color:' + CR + '">Hecho a mano, <em style="color:' + OR + '">pieza por pieza.</em></h3><div class="ed-ta">' + video('manos', 'El arte de crear') + video('taller', 'Detrás de escena') + '</div></section>';
    h += '<section><span class="ed-k">Cómo se lleva</span><h3>Un detalle que <em>hace la diferencia.</em></h3><div class="ed-lb">' + [['camisa', 'Camisa y negro'], ['hombre', 'Todos los días'], ['blazer', 'Con blazer'], ['mujer-bordado', 'Con jean']].map(function (f) { return '<figure><div class="f"><img src="' + M + f[0] + '.jpg" alt="" loading="lazy"></div><figcaption>' + f[1] + '</figcaption></figure>'; }).join('') + '</div></section>';
    h += '<section><span class="ed-k">Cuidado</span><h3>Para que te dure <em>toda la vida.</em></h3><div class="ed-fcu"><div>' + IC.hoja + 'Mantené tu cinturón limpio y cuidado: los materiales naturales de alta calidad están hechos para durar.</div><div>' + IC.gota + 'Evitá que se moje.</div></div></section>';
    if (WA) h += '<a class="ed-fwa" href="' + wa('Hola Endara! Quería consultar por el ' + nom + '.') + '" target="_blank" rel="noopener">' + IC.wa + 'Consultar por WhatsApp</a>';
    var f = document.createElement('div'); f.className = 'ed-fi'; f.innerHTML = h;
    var cont = form.closest('[data-store^="product-info"]') || form.parentNode; cont.appendChild(f);
    activarRegla(f, function (cm) { var b = $('.js-insta-variant[data-option="' + cm + '"]'); if (b) { b.click(); form.scrollIntoView({ behavior: 'smooth', block: 'center' }); } });
    animar(f); $$('.ed-rv', f).forEach(function (x) { x.classList.add('on'); });
    /* Barra fija abajo */
    var img = $('[data-store^="product-image"] img'), sb = document.createElement('div'); sb.className = 'ed-sb';
    sb.innerHTML = (img ? '<img src="' + esc(img.currentSrc || img.src) + '" alt="">' : '') + '<div><small>' + esc(nombre(nom)) + '</small><b>' + esc(precio(pr)) + '</b></div><button type="button">Comprar</button>';
    document.body.appendChild(sb);
    $('button', sb).addEventListener('click', function () { var b = $('.js-addtocart:not(.js-addtocart-placeholder)'); if (b) { b.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(function () { b.click(); }, 500); } });
    var bt = $('.js-addtocart'); if (bt) new IntersectionObserver(function (es) { var v = !es[0].isIntersecting && es[0].boundingClientRect.top < 0; sb.classList.toggle('on', v); document.body.classList.toggle('ed-sbon', v); }).observe(bt);
  }

  // Logo que gira en 3D como una pieza de metal (con canto y brillo), con el monograma real de la marca
  function logo() {
    css('ed-lg-css',
      '.ed-lg{display:inline-block;perspective:600px;line-height:0;vertical-align:middle}' +
      '.ed-lg-in{position:relative;display:block;width:62px;height:50px;transform-style:preserve-3d;animation:ed-gira 7s cubic-bezier(.65,0,.35,1) infinite}' +
      '.ed-lg-in img{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important;object-fit:contain;backface-visibility:hidden;-webkit-backface-visibility:hidden;margin:0!important;padding:0!important;background:none!important}' +
      '.ed-lg-in .c{backface-visibility:visible;-webkit-backface-visibility:visible}' +
      '.ed-lg-in .f{transform:translateZ(3px);filter:drop-shadow(0 1px 0 rgba(0,0,0,.35))}.ed-lg-in .b{transform:rotateY(180deg) translateZ(3px)}' +
      '.ed-lg-sh{position:absolute;inset:0;transform:translateZ(3.2px);-webkit-mask:url(' + M + 'logo-ed.png) center/contain no-repeat;mask:url(' + M + 'logo-ed.png) center/contain no-repeat;background:linear-gradient(105deg,transparent 35%,rgba(255,250,235,.95) 50%,transparent 65%);background-size:300% 100%;background-position:120% 0;animation:ed-bri 7s ease-in-out infinite;pointer-events:none}' +
      '@keyframes ed-gira{0%,48%{transform:rotateY(0)}78%,100%{transform:rotateY(360deg)}}' +
      '@keyframes ed-bri{0%,12%{background-position:120% 0}34%,100%{background-position:-20% 0}}' +
      '@media(prefers-reduced-motion:reduce){.ed-lg-in,.ed-lg-sh{animation:none}}' +
      '.logo-img-container .ed-lg+img,.logo-img-container img.logo-img{display:none!important}');
    $$('.logo-img-container a, .js-logo-container a').forEach(function (a) {
      if (a.querySelector('.ed-lg') || !a.querySelector('img')) return;
      var capas = '';
      for (var i = -2.4; i <= 2.4; i += 0.6) capas += '<img class="c" alt="" src="' + M + 'logo-ed-canto.png" style="transform:translateZ(' + i.toFixed(1) + 'px)">';
      var sp = document.createElement('span'); sp.className = 'ed-lg'; sp.setAttribute('aria-hidden', 'true');
      sp.innerHTML = '<span class="ed-lg-in">' + capas + '<img class="b" alt="" src="' + M + 'logo-ed.png"><img class="f" alt="Endara Cueros" src="' + M + 'logo-ed.png"><i class="ed-lg-sh"></i></span>';
      a.insertBefore(sp, a.firstChild);
    });
  }

  var n = 0, iv = setInterval(function () {
    try { logo(); inicio(); ficha(); } catch (e) { console.log('ed', e); }
    if (++n > 30) clearInterval(iv);
  }, 400);
})();
