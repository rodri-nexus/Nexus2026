/* Blue Label's Sastrería · diseño propio Nevux
   Idea: la etiqueta bordada (su nombre), las costuras, la cinta métrica y el perchero.
   Todo el contenido sale de su tienda y de su Instagram. Nada inventado. */
(function () {
  var C = window.NEVUX_CFG || window.NEVUX || {}, B = C.bluelabels; if (!B || window.__blOk) return; window.__blOk = 1;
  var N = '#1f2266', N2 = '#14163f', N3 = '#0e0f2e', IV = '#f6f2ec', IV2 = '#ebe3d6', TX = '#191a33', GR = '#6b6a7a', HI = '#8fb0ff', RJ = '#b3141f', RJ2 = '#7a0d15';
  var TF = "'Cormorant Garamond',Georgia,serif", BF = "'Jost',system-ui,sans-serif";
  var WA = C.whatsapp || '', M = B.media || 'https://nevux.ar/media/blue-labels/';
  var P = location.pathname, esHome = P === '/' || P === '', esProd = /\/productos\/[^/]+/.test(P);
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var wa = function (t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); };
  var t0 = Date.now(), F = B.fiestas, esFiesta = !!F && t0 >= new Date(F.desde).getTime() && t0 <= new Date(F.hasta).getTime();
  if (!document.getElementById('bl-fuentes')) { var lk = document.createElement('link'); lk.id = 'bl-fuentes'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Jost:wght@400;500;600&display=swap'; document.head.appendChild(lk); }
  function css(id, s) { if (document.getElementById(id)) return; var e = document.createElement('style'); e.id = id; e.textContent = s; document.head.appendChild(e); }

  /* ---------- Piezas ---------- */
  var ETI = function (a, b, rojo) { return '<span class="bl-et' + (rojo ? ' rj' : '') + '"><b>' + esc(a) + '</b>' + (b ? '<em>' + esc(b) + '</em>' : '') + '</span>'; };
  var IC = {
    ok: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4L19 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 .9c.3.2.5.2.6.4.1.1.1.7-.1 1.3z" fill="currentColor"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="10" r="2.6" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/></svg>',
    fl: '<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    tij: '<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="3" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="6" cy="18" r="3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8.5 7.5L20 18M8.5 16.5L20 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    cinta: '<svg viewBox="0 0 24 24"><rect x="2" y="8" width="20" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4" stroke="currentColor" stroke-width="1.5"/></svg>',
    tienda: '<svg viewBox="0 0 24 24"><path d="M4 9l1.5-5h13L20 9M4 9h16v11H4zM9 20v-6h6v6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    camion: '<svg viewBox="0 0 24 24"><path d="M2 6h11v10H2zM13 10h4l3 3v3h-7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="6" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    tarjeta: '<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M2.5 10h19" stroke="currentColor" stroke-width="1.7"/></svg>'
  };
  var PERCHA = '<svg class="bl-pc" viewBox="0 0 120 60" aria-hidden="true"><path d="M60 22c0-5 3-6 5-8 3-3 2-9-3-10-4-1-7 2-7 5" fill="none" stroke="#9aa0ad" stroke-width="3" stroke-linecap="round"/><path d="M60 22L8 52c-4 2-3 6 2 6h100c5 0 6-4 2-6z" fill="none" stroke="#3b2a1c" stroke-width="5" stroke-linejoin="round"/></svg>';
  var SELLO = '<svg viewBox="0 0 80 80" aria-hidden="true"><defs><radialGradient id="blSe" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#e0434b"/><stop offset=".55" stop-color="' + RJ + '"/><stop offset="1" stop-color="' + RJ2 + '"/></radialGradient></defs>' +
    '<path d="M40 3c6 0 8 4 13 5s10-1 13 4 1 9 4 13 6 8 4 13 2 9-1 13-8 5-11 9-4 10-10 11-9-3-15-3-10 5-15 2-4-9-8-12-10-4-11-10 2-9 1-14-5-9-2-14 9-3 12-7 3-10 9-12 8 2 13 1z" fill="url(#blSe)"/>' +
    '<circle cx="40" cy="40" r="23" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="2"/><circle cx="40" cy="40" r="23" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="1" transform="translate(-1 -1)"/>' +
    '<text x="40" y="49" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-size="26" font-weight="700" fill="rgba(70,0,6,.55)">BL</text><text x="39" y="48" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-size="26" font-weight="700" fill="rgba(255,220,220,.55)">BL</text></svg>';

  /* ---------- Estilos ---------- */
  css('bl-css',
    'body{background:' + IV + '}.bl,.bl *{box-sizing:border-box}.bl{position:relative;font-family:' + BF + ';color:' + TX + ';overflow:hidden}' +
    '.bl h2,.bl-fi h3{font-family:' + TF + '!important;font-weight:600!important;letter-spacing:-.01em!important;text-transform:none!important}' +
    '.bl a{text-decoration:none!important}.bl svg{display:block}' +
    // Etiqueta bordada
    '.bl-et{position:relative;display:inline-flex;align-items:baseline;gap:8px;padding:8px 16px 7px;background:' + N + ';color:#fff;font:600 10.5px/1 ' + BF + ';letter-spacing:.24em;text-transform:uppercase;' +
    'background-image:repeating-linear-gradient(90deg,rgba(255,255,255,.05) 0 1px,transparent 1px 3px),repeating-linear-gradient(0deg,rgba(0,0,0,.12) 0 1px,transparent 1px 3px);box-shadow:0 6px 14px -8px rgba(0,0,0,.6)}' +
    '.bl-et:before{content:"";position:absolute;inset:3px;border:1px dashed rgba(255,255,255,.55);pointer-events:none}' +
    '.bl-et:after{content:"";position:absolute;right:-7px;top:0;bottom:0;width:7px;background:linear-gradient(135deg,' + N2 + ' 50%,transparent 50%) top/7px 50% no-repeat,linear-gradient(45deg,' + N2 + ' 50%,transparent 50%) bottom/7px 50% no-repeat}' +
    '.bl-et b{font-weight:600}.bl-et em{font-style:normal;font-weight:400;letter-spacing:.18em;opacity:.75;font-size:9px}.bl-et.rj{background-color:' + RJ + '}.bl-et.rj:after{background:linear-gradient(135deg,' + RJ2 + ' 50%,transparent 50%) top/7px 50% no-repeat,linear-gradient(45deg,' + RJ2 + ' 50%,transparent 50%) bottom/7px 50% no-repeat}' +
    // Costura que recorre la página
    '.bl-hilo{position:absolute;left:9px;top:0;width:2px;z-index:3;pointer-events:none}.bl-hilo i{display:block;width:2px;height:0;background:repeating-linear-gradient(180deg,' + HI + ' 0 8px,transparent 8px 14px);transition:height .25s linear}' +
    '.bl-hilo svg{position:absolute;left:-7px;width:16px;height:34px;margin-top:-6px;transform:rotate(180deg);transition:top .25s linear}' +
    // Botones
    '.bl-bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 24px;border-radius:2px;font:600 12.5px/1 ' + BF + ';letter-spacing:.16em;text-transform:uppercase;transition:transform .2s,background .2s}' +
    '.bl-bt svg{width:18px;height:18px}.bl-bt:active{transform:scale(.98)}' +
    '.bl-b1{background:#fff;color:' + N2 + '!important}.bl-b2{border:1px solid rgba(255,255,255,.7);color:#fff!important}.bl-b3{background:' + N + ';color:#fff!important}.bl-b4{border:1px solid ' + N + ';color:' + N + '!important}.bl-bw{background:#1f8f4e;color:#fff!important}' +
    // Encabezados de sección
    '.bl-s{position:relative;padding:62px 22px 58px 30px}.bl-s.os{background:' + N2 + ';color:#fff}.bl-s.cl{background:' + IV + '}.bl-s.bl2{background:#fff}' +
    '.bl-s h2{margin:16px 0 10px;font-size:clamp(36px,10.5vw,58px)!important;line-height:.98!important;color:inherit}.bl-s h2 em{font-style:italic;color:' + N + '}.bl-s.os h2 em{color:' + HI + '}' +
    '.bl-s>p,.bl-s .bl-lead{margin:0 0 26px;max-width:520px;font:400 15.5px/1.6 ' + BF + ';color:' + GR + '}.bl-s.os>p,.bl-s.os .bl-lead{color:rgba(255,255,255,.74)}' +
    '.bl-rev{opacity:0;transform:translateY(26px);transition:opacity .9s ease,transform .9s cubic-bezier(.2,.8,.2,1)}.bl-rev.on{opacity:1;transform:none}' +
    // Portada
    '.bl-hero{position:relative;height:min(90vh,780px);min-height:560px;background:' + N3 + ';color:#fff;overflow:hidden}' +
    '.bl-hero video,.bl-hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.06);animation:blZoom 14s ease-out forwards}@keyframes blZoom{to{transform:scale(1)}}' +
    '.bl-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,' + N3 + ' 4%,rgba(14,15,46,.72) 38%,rgba(14,15,46,.1) 70%,rgba(14,15,46,.35) 100%)}' +
    '.bl-hc{position:absolute;z-index:2;left:30px;right:22px;bottom:34px}' +
    '.bl-hero h1{margin:18px 0 12px;font:600 clamp(46px,13.5vw,84px)/.92 ' + TF + '!important;letter-spacing:-.02em;color:#fff;text-transform:none!important}.bl-hero h1 em{font-style:italic;color:' + HI + '}' +
    '.bl-hero p{margin:0 0 24px;max-width:430px;font:400 15.5px/1.55 ' + BF + ';color:rgba(255,255,255,.82)}.bl-hbt{display:grid;gap:10px}' +
    '.bl-hero .bl-l1{display:block;overflow:hidden}.bl-hero .bl-l1 span{display:block;transform:translateY(105%);animation:blSube 1s cubic-bezier(.2,.8,.2,1) forwards}.bl-hero .bl-l1:nth-child(2) span{animation-delay:.15s}@keyframes blSube{to{transform:none}}' +
    '.bl-dat{display:grid;grid-template-columns:repeat(3,1fr);background:' + IV2 + ';border-bottom:1px solid rgba(31,34,102,.12)}.bl-dat div{padding:18px 8px 16px;text-align:center;border-right:1px dashed rgba(31,34,102,.25)}.bl-dat div:last-child{border:0}' +
    '.bl-dat b{display:block;font:600 26px/1 ' + TF + ';color:' + N + '}.bl-dat span{display:block;margin-top:6px;font:500 10.5px/1.3 ' + BF + ';letter-spacing:.12em;text-transform:uppercase;color:' + GR + '}' +
    // Comprar o alquilar
    '.bl-dos{display:grid;gap:16px}.bl-op{position:relative;display:block;background:#fff;color:' + TX + '!important;box-shadow:0 24px 40px -30px rgba(20,22,63,.55)}' +
    '.bl-op .im{position:relative;aspect-ratio:16/11;overflow:hidden;background:' + IV2 + '}.bl-op .im img{width:100%;height:100%;object-fit:cover;object-position:50% 22%;transition:transform 1.2s}.bl-op:hover .im img{transform:scale(1.05)}' +
    '.bl-op .im .bl-et{position:absolute;left:14px;bottom:14px}' +
    '.bl-op .tx{padding:20px 20px 22px;border:1px solid rgba(31,34,102,.1);border-top:0}.bl-op h3{margin:0 0 12px;font:600 34px/1 ' + TF + ';color:' + N2 + '}' +
    '.bl-op ul{list-style:none;margin:0 0 18px;padding:0;display:grid;gap:9px}.bl-op li{display:flex;gap:10px;align-items:flex-start;font:400 14.5px/1.4 ' + BF + ';color:#3d3d52}.bl-op li svg{flex:none;width:18px;height:18px;margin-top:1px;color:' + N + '}' +
    '.bl-op .bl-bt{width:100%}' +
    // Perchero
    '.bl-per{position:relative;margin:8px -22px 0 -30px;padding:0 0 10px}.bl-riel{position:relative;height:9px;margin:0 0 -2px;background:linear-gradient(180deg,#e9ecf1,#9aa0ad 55%,#5d6370);box-shadow:0 3px 6px rgba(0,0,0,.25)}' +
    '.bl-pf{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 30px 18px;scrollbar-width:none}.bl-pf::-webkit-scrollbar{display:none}' +
    '.bl-pi{flex:0 0 46%;max-width:220px;scroll-snap-align:start;color:' + TX + '!important;transform-origin:50% 0;animation:blCol 3.2s ease-in-out infinite;animation-play-state:paused}.bl-per.on .bl-pi{animation-play-state:running}' +
    '.bl-pi:nth-child(2n){animation-delay:-1.1s}.bl-pi:nth-child(3n){animation-delay:-2s}@keyframes blCol{0%,100%{transform:rotate(1.2deg)}50%{transform:rotate(-1.2deg)}}' +
    '.bl-pc{width:62%;height:auto;margin:-6px auto -4px}' +
    '.bl-pi .im{aspect-ratio:3/4;overflow:hidden;background:#fff;border-radius:6px 6px 2px 2px;box-shadow:0 18px 26px -18px rgba(0,0,0,.5)}.bl-pi img{width:100%;height:100%;object-fit:cover;object-position:50% 18%}' +
    '.bl-pi b{display:flex;justify-content:space-between;align-items:center;margin-top:10px;font:600 22px/1 ' + TF + ';color:' + N2 + '}.bl-pi b svg{width:18px;height:18px;color:' + N + '}' +
    // Cinta métrica
    '.bl-cm{position:relative;margin:6px -22px 28px -30px;height:96px;overflow:hidden}' +
    '.bl-cm .tp{position:absolute;left:0;top:18px;height:62px;display:flex;background:linear-gradient(180deg,#fdf6dd,#f1e2a8);box-shadow:0 10px 22px -10px rgba(0,0,0,.6);transition:transform 3.2s cubic-bezier(.3,.1,.1,1)}' +
    '.bl-cm .tp span{position:relative;flex:none;width:58px;height:100%;border-right:1px solid rgba(20,22,63,.5);font:600 15px/1 ' + BF + ';color:' + N2 + ';padding:30px 0 0 6px}' +
    '.bl-cm .tp span:before{content:"";position:absolute;left:0;right:0;top:0;height:16px;background:repeating-linear-gradient(90deg,rgba(20,22,63,.6) 0 1px,transparent 1px 5.8px)}.bl-cm .tp span:after{content:"";position:absolute;left:28px;top:0;width:1px;height:24px;background:rgba(20,22,63,.6)}' +
    '.bl-cm .tp span.x{color:' + RJ + '}.bl-cm .mk{position:absolute;left:50%;top:6px;bottom:6px;width:2px;margin-left:-1px;background:' + RJ + ';z-index:2;box-shadow:0 0 0 3px rgba(179,20,31,.15)}.bl-cm .mk:before{content:"";position:absolute;left:-6px;top:-2px;border:7px solid transparent;border-top-color:' + RJ + '}' +
    '.bl-tbt{display:grid;gap:10px}' +
    // Productos (etiqueta colgante)
    '.bl-tabs{display:flex;gap:8px;overflow-x:auto;margin:0 -22px 18px 0;padding-right:22px;scrollbar-width:none}.bl-tabs button{flex:none;padding:11px 16px;border:1px solid rgba(31,34,102,.25);background:transparent;color:' + N + ';font:600 11.5px/1 ' + BF + ';letter-spacing:.14em;text-transform:uppercase;border-radius:2px;cursor:pointer}.bl-tabs button.on{background:' + N + ';color:#fff;border-color:' + N + '}' +
    '.bl-gr{display:grid;grid-template-columns:1fr 1fr;gap:18px 12px}' +
    '.bl-pr{position:relative;display:block;color:' + TX + '!important;animation:blIn .6s ease both}@keyframes blIn{from{opacity:0;transform:translateY(12px)}}' +
    '.bl-pr .im{position:relative;aspect-ratio:3/4;background:#fff;overflow:hidden;box-shadow:0 16px 28px -22px rgba(20,22,63,.6)}.bl-pr .im img{width:100%;height:100%;object-fit:contain;object-position:50% 100%;transition:transform .9s}.bl-pr:hover .im img{transform:scale(1.04)}' +
    '.bl-pr .tag{position:absolute;right:8px;top:8px;padding:6px 8px;background:' + N + ';color:#fff;font:600 11px/1 ' + BF + ';letter-spacing:.06em}' +
    '.bl-pr .hl{position:absolute;left:10px;top:10px;width:12px;height:12px;border-radius:50%;background:' + IV + ';box-shadow:inset 0 1px 2px rgba(0,0,0,.35)}.bl-pr .hl:after{content:"";position:absolute;left:5px;top:-34px;width:1.5px;height:40px;background:#b9ad96;transform:rotate(-16deg);transform-origin:bottom}' +
    '.bl-pr .tx{padding:12px 2px 0}.bl-pr small{display:block;font:600 9.5px/1 ' + BF + ';letter-spacing:.2em;text-transform:uppercase;color:' + N + ';opacity:.7}' +
    '.bl-pr h4{margin:6px 0 8px;font:600 19px/1.08 ' + TF + ';color:' + TX + ';display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:41px;text-transform:none}' +
    '.bl-pr .pz{font:600 16px/1 ' + BF + ';color:' + TX + '}.bl-pr s{margin-left:6px;font:400 12px ' + BF + ';color:#9a98a6}.bl-pr .tr{display:block;margin-top:5px;font:400 12px/1.3 ' + BF + ';color:' + GR + '}.bl-pr .tr b{color:' + N + ';font-weight:600}' +
    '.bl-mas{display:flex;justify-content:center;margin-top:28px}' +
    // Reels
    '.bl-rl{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -22px 0 -30px;padding:4px 30px 8px;scrollbar-width:none}.bl-rl::-webkit-scrollbar{display:none}' +
    '.bl-rv{position:relative;flex:0 0 64%;max-width:300px;aspect-ratio:9/16;scroll-snap-align:center;overflow:hidden;background:#000;border-radius:4px;transition:transform .5s,opacity .5s;opacity:.55;transform:scale(.94)}.bl-rv.vivo{opacity:1;transform:none}' +
    '.bl-rv video,.bl-rv img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.bl-rv:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(14,15,46,.85),transparent 45%)}' +
    '.bl-rv .cp{position:absolute;z-index:2;left:14px;right:14px;bottom:14px;display:flex;align-items:flex-end;justify-content:space-between;gap:10px}.bl-rv .cp b{font:600 22px/1.02 ' + TF + ';color:#fff}.bl-rv .cp a{flex:none;width:38px;height:38px;display:grid;place-items:center;border-radius:50%;background:rgba(255,255,255,.16);color:#fff!important;backdrop-filter:blur(6px)}.bl-rv .cp a svg{width:18px;height:18px}' +
    // Alquiler
    '.bl-pasos{list-style:none;margin:0 0 26px;padding:0;display:grid;gap:0}' +
    '.bl-pasos li{position:relative;display:grid;grid-template-columns:52px 1fr;gap:14px;padding:0 0 26px}.bl-pasos li:not(:last-child):before{content:"";position:absolute;left:25px;top:52px;bottom:0;border-left:2px dashed rgba(31,34,102,.3)}' +
    '.bl-pasos i{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:' + N + ';color:#fff;font:600 24px/1 ' + TF + ';font-style:normal;box-shadow:0 0 0 4px ' + IV + ',0 0 0 5px rgba(31,34,102,.25)}' +
    '.bl-pasos b{display:block;margin:6px 0 6px;font:600 25px/1.05 ' + TF + ';color:' + N2 + '}.bl-pasos span{font:400 14.5px/1.55 ' + BF + ';color:#4b4a5e}' +
    '.bl-cita{position:relative;margin:0 0 24px;padding:24px 22px 22px;background:#fff;border:1px dashed rgba(31,34,102,.35);outline:6px solid #fff}' +
    '.bl-cita:before{content:"\\201C";position:absolute;left:14px;top:-18px;font:700 74px/1 ' + TF + ';color:' + N + '}' +
    '.bl-cita p{margin:10px 0 12px;font:italic 500 21px/1.3 ' + TF + ';color:' + TX + '}.bl-cita b{font:600 11px/1 ' + BF + ';letter-spacing:.18em;text-transform:uppercase;color:' + N + '}' +
    '.bl-nota{display:flex;gap:10px;align-items:center;margin:0 0 22px;padding:12px 14px;background:' + IV2 + ';font:400 13px/1.4 ' + BF + ';color:#4b4a5e}.bl-nota svg{flex:none;width:20px;height:20px;color:' + N + '}' +
    // Sucursales
    '.bl-sc{display:grid;gap:14px}.bl-su{position:relative;padding:28px 20px 20px;background:' + N + ';border:1px solid rgba(255,255,255,.12)}' +
    '.bl-su .bl-et{position:absolute;left:20px;top:-12px;background-color:#fff;color:' + N2 + '}.bl-su .bl-et:before{border-color:rgba(31,34,102,.45)}.bl-su .bl-et:after{background:linear-gradient(135deg,#d9d6e8 50%,transparent 50%) top/7px 50% no-repeat,linear-gradient(45deg,#d9d6e8 50%,transparent 50%) bottom/7px 50% no-repeat}' +
    '.bl-su h3{margin:6px 0 6px;font:600 28px/1.05 ' + TF + ';color:#fff}.bl-su .ci{display:inline-flex;align-items:center;gap:6px;margin:0 0 16px;padding:6px 10px;font:600 10.5px/1 ' + BF + ';letter-spacing:.14em;text-transform:uppercase;border:1px solid rgba(143,176,255,.5);color:' + HI + '}' +
    '.bl-su .ci.lib{border-color:rgba(120,220,160,.5);color:#8fe0b3}.bl-su .bb{display:grid;grid-template-columns:1fr 1fr;gap:8px}.bl-su .bl-bt{min-height:46px;padding:0 10px;font-size:11px;letter-spacing:.12em}' +
    // Opiniones
    '.bl-opw{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -22px 0 -30px;padding:10px 30px 16px;scrollbar-width:none}.bl-opw::-webkit-scrollbar{display:none}' +
    '.bl-oc{flex:0 0 84%;max-width:380px;scroll-snap-align:start;position:relative;padding:30px 22px 22px;background:#fff;outline:1px dashed rgba(31,34,102,.3);outline-offset:-8px;box-shadow:0 18px 30px -24px rgba(20,22,63,.6)}' +
    '.bl-oc:before{content:"\\201C";position:absolute;right:18px;top:4px;font:700 70px/1 ' + TF + ';color:rgba(31,34,102,.15)}' +
    '.bl-oc p{margin:0 0 16px;font:italic 500 19px/1.38 ' + TF + ';color:' + TX + '}.bl-oc b{display:flex;align-items:center;gap:10px;font:600 11.5px/1 ' + BF + ';letter-spacing:.16em;text-transform:uppercase;color:' + N + '}' +
    '.bl-oc b i{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:' + N + ';color:#fff;font:600 16px/1 ' + TF + ';font-style:normal;letter-spacing:0}' +
    // Instagram
    '.bl-igg{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:0 -22px 24px -30px}.bl-igg a{position:relative;aspect-ratio:3/4;overflow:hidden;display:block}.bl-igg img{width:100%;height:100%;object-fit:cover;transition:transform .8s}.bl-igg a:hover img{transform:scale(1.06)}' +
    '.bl-ign{display:flex;align-items:baseline;gap:12px;margin:0 0 6px}.bl-ign b{font:600 64px/1 ' + TF + ';color:#fff}.bl-ign span{font:500 12px/1.3 ' + BF + ';letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.7)}' +
    // Preguntas
    '.bl-fq{border-top:1px solid rgba(31,34,102,.15)}.bl-fq details{border-bottom:1px solid rgba(31,34,102,.15)}.bl-fq summary{list-style:none;display:flex;justify-content:space-between;align-items:center;gap:14px;padding:20px 0;cursor:pointer;font:600 22px/1.15 ' + TF + ';color:' + N2 + '}' +
    '.bl-fq summary::-webkit-details-marker{display:none}.bl-fq summary:after{content:"+";flex:none;width:30px;height:30px;display:grid;place-items:center;border:1px dashed ' + N + ';border-radius:50%;font:400 18px/1 ' + BF + ';color:' + N + ';transition:transform .3s}.bl-fq details[open] summary:after{transform:rotate(45deg)}' +
    '.bl-fq p{margin:-6px 0 20px;font:400 14.5px/1.6 ' + BF + ';color:#4b4a5e}' +
    // Cabecera: costura
    '.bl-cos{position:absolute;left:0;right:0;bottom:4px;height:0;border-bottom:1.5px dashed rgba(255,255,255,.45);pointer-events:none}' +
    'footer.js-footer,footer{background:'+N2+'!important}footer.js-footer .footer-menu-link,footer.js-footer a,footer.js-footer h3,footer.js-footer p,footer.js-footer .h4{color:#fff!important}footer.js-footer input{background:transparent!important;border-color:rgba(255,255,255,.35)!important;color:#fff!important}' +
    '@media (min-width:768px){.bl-s{padding:90px 8vw 86px}.bl-dos{grid-template-columns:1fr 1fr}.bl-gr{grid-template-columns:repeat(4,1fr)}.bl-sc{grid-template-columns:repeat(3,1fr)}.bl-hc{left:8vw;bottom:70px}.bl-hbt{grid-template-columns:auto auto;justify-content:start}.bl-tbt{grid-template-columns:auto auto;justify-content:start}.bl-igg{grid-template-columns:repeat(6,1fr)}}' +
    '@media (prefers-reduced-motion:reduce){.bl-rev{opacity:1;transform:none;transition:none}.bl-pi{animation:none}.bl-hero video{animation:none}}');

  /* ---------- Datos de la tienda ---------- */
  function productos() {
    var vistos = {}, out = [];
    $$('.js-item-product').forEach(function (it) {
      var id = it.getAttribute('data-product-id'); if (!id || vistos[id]) return;
      var a = it.querySelector('a[href*="/productos/"]'), v = [];
      try { v = JSON.parse((it.querySelector('[data-variants]') || {}).getAttribute ? it.querySelector('[data-variants]').getAttribute('data-variants') : '[]'); } catch (e) {}
      if (!a || !v.length) return; vistos[id] = 1;
      var v0 = v.filter(function (x) { return x.available; })[0] || v[0];
      var nom = ((it.querySelector('.js-item-name, .item-name') || {}).textContent || (it.querySelector('img') || {}).alt || '').trim();
      var tl = []; v.forEach(function (x) { [x.option0, x.option1, x.option2].forEach(function (o) { if (o && /^\d{1,2}$/.test(o) && tl.indexOf(+o) < 0 && x.available) tl.push(+o); }); });
      out.push({ id: id, u: a.href, n: nom, img: 'https:' + String(v0.image_url || '').replace(/^https?:/, ''), p: v0.price_short, pn: v0.price_number, c: v0.has_promotional_price ? v0.compare_at_price_short : '', d: v0.has_promotional_price ? v0.discount_percentage_number : 0, t: v0.price_with_payment_discount_short, tl: tl.sort(function (a, b) { return a - b; }) });
    });
    return out;
  }
  function categorias() {
    return $$('[data-store="home-categories-featured"] .js-home-category').map(function (a) {
      var im = a.querySelector('img'); var src = im && (im.getAttribute('data-src') || im.src); return { u: a.href, n: ((a.querySelector('.home-category-name') || {}).textContent || '').trim(), i: src && !/placeholder/.test(src) ? 'https:' + src.replace(/^https?:/, '').replace(/\?.*$/, '') : '' };
    }).filter(function (c) { return c.n; });
  }
  var limpio = function (s) { return String(s || '').replace(/\s+/g, ' ').trim(); };
  var nombre = function (n) { n = limpio(n); return n.charAt(0).toUpperCase() + n.slice(1); };
  function cuota(p) { var n = parseFloat(String(p || '').replace(/[^\d,]/g, '').replace(',', '.')); return n > 0 ? '$' + Math.round(n / 3).toLocaleString('es-AR') : ''; }
  function tarjeta(x, k) {
    return '<a class="bl-pr" style="animation-delay:' + ((k || 0) * .05) + 's" href="' + esc(x.u) + '"><div class="im"><img src="' + esc(x.img.replace('-1024-1024', '-640-0')) + '" alt="' + esc(x.n) + '" loading="lazy"><span class="hl"></span>' + (x.d ? '<span class="tag">-' + x.d + '%</span>' : '') + '<span class="bl-sa"></span></div>' +
      '<div class="tx"><small>Blue Label\'s</small><h4>' + esc(nombre(x.n)) + '</h4><span class="pz">' + esc(String(x.p).replace(/,00$/, '')) + '</span>' + (x.c ? '<s>' + esc(String(x.c).replace(/,00$/, '')) + '</s>' : '') +
      (x.t && x.t !== x.p ? '<span class="tr"><b>' + esc(String(x.t).replace(/,00$/, '')) + '</b> con transferencia</span>' : '') + (cuota(x.p) ? '<span class="bl-cu">3 cuotas sin interés de <b>' + cuota(x.p) + '</b></span>' : '') + '</div></a>';
  }

  /* ---------- Inicio ---------- */
  function inicio() {
    if (!esHome || $('.bl')) return;
    var ancla = $('[data-store="home-slider"]') || $('[data-store="home-categories-featured"]'); if (!ancla) return;
    var PR = productos(), CA = categorias(); if (PR.length < 4) return;
    var S = B.sucursales || [], R = B.reels || [], O = B.opiniones || [];
    var trajes = PR.filter(function (x) { return /ambo|traje|smoking/i.test(x.n); }), alqImg = M + 'DfXKgfEIDub.jpg';
    var h = '';
    // Portada
    h += '<section class="bl-hero"><video src="' + M + B.hero + '.mp4" poster="' + M + B.hero + '.jpg" autoplay muted loop playsinline preload="auto"></video>' +
      '<div class="bl-hc">' + ETI("Blue Label's", 'Sastrería & Etiqueta') +
      '<h1><span class="bl-l1"><span>Vestite a la medida</span></span><span class="bl-l1"><span><em>de tu momento.</em></span></span></h1>' +
      '<p>Venta y alquiler de trajes, smokings y ambos. Talles hasta el 70 y tres locales para probártelo.</p>' +
      '<div class="bl-hbt"><a class="bl-bt bl-b1" href="/trajes/">Comprar trajes ' + IC.fl + '</a><a class="bl-bt bl-b2" href="#bl-alq">Alquilar para mi evento</a></div></div></section>';
    h += '<div class="bl-dat"><div><b>3</b><span>Locales</span></div><div><b>6 al 70</b><span>Talles</span></div><div><b>' + esc(B.seguidores || '70 mil') + '</b><span>Nos siguen</span></div></div>';
    // Comprar o alquilar
    var imC = (trajes[0] || PR[0]).img.replace('-1024-1024', '-640-0');
    h += '<section class="bl-s cl" id="bl-dos"><div class="bl-rev">' + ETI('Dos formas', 'de vestirte bien') + '<h2>¿Comprás o <em>alquilás?</em></h2><p class="bl-lead">Tenemos las dos opciones, con la misma atención de sastrería.</p></div>' +
      '<div class="bl-dos"><a class="bl-op bl-rev" href="/trajes/"><div class="im"><img src="' + esc(imC) + '" alt="" loading="lazy" style="object-fit:contain;background:#fff">' + ETI('Comprar') + '</div><div class="tx"><h3>Para que sea tuyo</h3><ul>' +
      '<li>' + IC.camion + 'Envío a todo el país</li><li>' + IC.tarjeta + 'Hasta 3 cuotas sin interés</li><li>' + IC.ok + 'Mejor precio pagando con transferencia</li></ul><span class="bl-bt bl-b3">Ver la tienda ' + IC.fl + '</span></div></a>' +
      '<a class="bl-op bl-rev" href="#bl-alq"><div class="im"><img src="' + esc(alqImg) + '" alt="" loading="lazy">' + ETI('Alquilar') + '</div><div class="tx"><h3>Para tu gran noche</h3><ul>' +
      '<li>' + IC.tienda + 'Te lo probás en el local</li><li>' + IC.tij + 'Los retoques se hacen en el local</li><li>' + IC.ok + 'Traje, camisa y zapatos</li></ul><span class="bl-bt bl-b4">Cómo funciona ' + IC.fl + '</span></div></a></div></section>';
    if (esFiesta) h += '<div id="bl-fe-ancla"></div>';
    // Perchero de categorías
    if (CA.length) h += '<section class="bl-s bl2"><div class="bl-rev">' + ETI('El perchero') + '<h2>Elegí por <em>prenda.</em></h2></div><div class="bl-per"><div class="bl-riel"></div><div class="bl-pf">' +
      CA.map(function (c) { return '<a class="bl-pi" href="' + esc(c.u) + '">' + PERCHA + '<div class="im">' + (c.i ? '<img src="' + esc(c.i) + '" alt="" loading="lazy">' : '') + '</div><b>' + esc(nombre(c.n.toLowerCase())) + IC.fl + '</b></a>'; }).join('') + '</div></div></section>';
    // Talles: cinta métrica
    var nums = ''; for (var n = 6; n <= 76; n += 2) nums += '<span' + (n === 70 ? ' class="x"' : '') + '>' + n + '</span>';
    h += '<section class="bl-s os"><div class="bl-rev">' + ETI('Talles', 'del 6 al 70', false) + '<h2>Todos los talles,<br><em>hasta el 70.</em></h2><p class="bl-lead">Talles especiales para adultos, jóvenes y niños. Si no sabés cuál es el tuyo, te asesoramos.</p></div>' +
      '<div class="bl-cm"><div class="mk"></div><div class="tp">' + nums + '</div></div>' +
      '<div class="bl-tbt"><a class="bl-bt bl-b1" href="/talles-especiales/">Ver talles especiales ' + IC.fl + '</a><a class="bl-bt bl-b2" href="' + wa('Hola! Quiero consultar por mi talle') + '" target="_blank" rel="noopener">' + IC.wa + 'Consultar mi talle</a></div></section>';
    // Ficha de medidas
    h += '<section class="bl-s cl" id="bl-med"><div class="bl-rev">' + ETI('Tu talle', 'en un minuto') + '<h2>Tu ficha de <em>medidas.</em></h2><p class="bl-lead">Completala como en el local y nos llega por WhatsApp. Te respondemos con el talle que te conviene.</p></div>' +
      '<form class="bl-fm bl-rev" onsubmit="return false"><div class="bl-fh"><b>Orden de sastrería</b><span>Blue Label\'s</span></div>' +
      '<div class="bl-fr"><label>Prenda</label><div class="bl-ch" data-k="prenda"><button type="button" class="on">Traje</button><button type="button">Saco</button><button type="button">Pantalón</button><button type="button">Camisa</button></div></div>' +
      '<div class="bl-fr"><label>Lo quiero para</label><div class="bl-ch" data-k="para"><button type="button" class="on">Comprar</button><button type="button">Alquilar</button></div></div>' +
      '<div class="bl-fr bl-f2"><div><label>Altura (cm)</label><input inputmode="numeric" maxlength="3" placeholder="178" data-k="altura"></div><div><label>Peso (kg)</label><input inputmode="numeric" maxlength="3" placeholder="80" data-k="peso"></div></div>' +
      '<div class="bl-fr"><label>Calce que te gusta</label><div class="bl-ch" data-k="calce"><button type="button" class="on">Slim fit</button><button type="button">Clásico</button><button type="button">No sé</button></div></div>' +
      '<a class="bl-bt bl-bw bl-fe" href="#" target="_blank" rel="noopener">' + IC.wa + 'Enviar mi ficha</a><p class="bl-fn">Si preferís, vení a cualquiera de los locales y te tomamos las medidas.</p></form></section>';
    // Productos
    var grupos = [['Trajes', /ambo|traje|smoking/i], ['Blazers', /blazer|saco/i], ['Zapatos', /zapato|mocas[ií]n|oxford/i], ['Todo', /./]].filter(function (g) { return PR.filter(function (x) { return g[1].test(x.n); }).length >= 2; });
    h += '<section class="bl-s cl" id="bl-vit"><div class="bl-rev">' + ETI('Colección') + '<h2>Los más <em>elegidos.</em></h2></div><div class="bl-tabs">' + grupos.map(function (g, i) { return '<button type="button" data-i="' + i + '"' + (i ? '' : ' class="on"') + '>' + g[0] + '</button>'; }).join('') + '</div><div class="bl-gr"></div>' +
      '<div class="bl-mas"><a class="bl-bt bl-b3" href="/trajes/">Ver toda la colección ' + IC.fl + '</a></div></section>';
    // Reels
    if (R.length) h += '<section class="bl-s os"><div class="bl-rev">' + ETI('En el local') + '<h2>Así se ven <em>puestos.</em></h2><p class="bl-lead">Videos de nuestro Instagram, grabados en el local.</p></div><div class="bl-rl">' +
      R.map(function (r) { return '<div class="bl-rv"><video data-src="' + M + r[0] + '.mp4" poster="' + M + r[0] + '.jpg" muted loop playsinline preload="none"></video><div class="cp"><b>' + esc(r[1]) + '</b><a href="https://www.instagram.com/p/' + esc(r[2]) + '/" target="_blank" rel="noopener" aria-label="Ver en Instagram">' + IC.ig + '</a></div></div>'; }).join('') + '</div></section>';
    // Alquiler
    var v = O.filter(function (o) { return /alquilar/i.test(o[1]); })[0] || O[0];
    h += '<section class="bl-s cl" id="bl-alq"><div class="bl-rev">' + ETI('Alquiler') + '<h2>Alquilar en <em>Blue Label\'s.</em></h2><p class="bl-lead">Para casamientos, fiestas, egresados o cualquier evento.</p></div>' +
      '<ol class="bl-pasos bl-rev"><li><i>1</i><div><b>Venís a probártelo</b><span>El alquiler es únicamente en el local. En CABA, sin cita previa; en Lomas de Zamora y Olivos, con cita.</span></div></li>' +
      '<li><i>2</i><div><b>Lo ajustamos a tu medida</b><span>Los retoques necesarios se hacen en el local.</span></div></li>' +
      '<li><i>3</i><div><b>Llegás impecable</b><span>Traje, camisa y zapatos, listos para tu evento.</span></div></li></ol>' +
      (v ? '<div class="bl-cita bl-rev"><p>' + esc(v[1]) + '</p><b>' + esc(v[0]) + ' · Cliente</b></div>' : '') +
      '<div class="bl-nota">' + IC.camion + '<span>El servicio de alquiler no incluye envíos: se retira en el local.</span></div>' +
      '<a class="bl-bt bl-bw" style="width:100%" href="' + wa('Hola! Quiero consultar por un alquiler') + '" target="_blank" rel="noopener">' + IC.wa + 'Consultar un alquiler</a></section>';
    // Por qué Blue Label's
    var PQ = [['3 locales', 'Para probártelo', 'CABA sin cita previa. Lomas de Zamora y Olivos con cita.'], ['6 al 70', 'Talles especiales', 'Para adultos, jóvenes y niños. Si dudás, te asesoramos.'],
      ['Alquiler', 'Con retoques', 'Te lo probás en el local y ahí mismo se hacen los arreglos.'], ['3 cuotas', 'Sin interés', 'Y mejor precio pagando con transferencia. Envíos a todo el país.']];
    h += '<section class="bl-s bl2 bl-pq"><div class="bl-rev">' + ETI('Por qué', "Blue Label's") + '<h2>Hecho para <em>que te quede.</em></h2></div><div class="bl-pqg">' +
      PQ.map(function (q, i) { return '<div class="bl-pqc bl-rev" style="transition-delay:' + (i * .08) + 's"><div class="lb"><b>' + esc(q[0]) + '</b><em>' + esc(q[1]) + '</em></div><p>' + esc(q[2]) + '</p></div>'; }).join('') + '</div></section>';
    // Sucursales
    if (S.length) h += '<section class="bl-s os"><div class="bl-rev">' + ETI('Locales') + '<h2>Vení a <em>probártelo.</em></h2><p class="bl-lead">Tres locales para atenderte en persona.</p></div><div class="bl-sc">' +
      S.map(function (s) { return '<div class="bl-su bl-rev">' + ETI(s.zona) + '<h3>' + esc(s.dir) + '</h3><span class="ci' + (s.cita ? '' : ' lib') + '">' + (s.cita ? 'Con cita previa' : 'Sin cita previa') + '</span><div class="bb">' +
        '<a class="bl-bt bl-b2" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.mapa) + '" target="_blank" rel="noopener">' + IC.pin + 'Cómo llegar</a>' +
        '<a class="bl-bt bl-b1" href="' + wa('Hola! Quiero ir al local de ' + s.zona + (s.cita ? ' y pedir una cita' : '')) + '" target="_blank" rel="noopener">' + IC.wa + (s.cita ? 'Pedir cita' : 'Escribinos') + '</a></div></div>'; }).join('') + '</div></section>';
    // Opiniones
    if (O.length) h += '<section class="bl-s cl"><div class="bl-rev">' + ETI('Opiniones') + '<h2>Lo que dicen <em>nuestros clientes.</em></h2></div><div class="bl-opw">' +
      O.map(function (o) { return '<div class="bl-oc"><p>' + esc(o[1]) + '</p><b><i>' + esc(o[0].charAt(0)) + '</i>' + esc(o[0]) + '</b></div>'; }).join('') + '</div></section>';
    // Instagram
    var posters = R.slice(0, 6).map(function (r) { return '<a href="https://www.instagram.com/p/' + esc(r[2]) + '/" target="_blank" rel="noopener"><img src="' + M + r[0] + '.jpg" alt="" loading="lazy"></a>'; }).join('');
    h += '<section class="bl-s os"><div class="bl-rev">' + ETI('Instagram', '@bluelabelssastreria') + '<div class="bl-ign" style="margin-top:20px"><b>' + esc(B.seguidores || '70 mil') + '</b><span>personas nos<br>siguen</span></div><p class="bl-lead">Ingresos nuevos, looks y el día a día del local.</p></div><div class="bl-igg">' + posters + '</div>' +
      '<a class="bl-bt bl-b1" style="width:100%" href="https://www.instagram.com/bluelabelssastreria/" target="_blank" rel="noopener">' + IC.ig + 'Seguinos en Instagram</a></section>';
    // Preguntas
    var FQ = [['¿Hacen envíos?', 'Sí, a todo el país. Los alquileres no incluyen envío: se retiran en el local.'], ['¿Cómo funciona el alquiler?', 'Es únicamente en el local: te probás la prenda y ahí mismo se hacen los retoques necesarios.'],
      ['¿Necesito turno para ir?', 'En Pueyrredón 787 (CABA) no hace falta. En Lomas de Zamora y en Olivos se atiende con cita previa.'], ['¿Qué talles tienen?', 'Todos los talles, con talles especiales para adultos, jóvenes y niños. Escribinos y te asesoramos.'],
      ['¿Cómo puedo pagar?', 'Hasta 3 cuotas sin interés, y un precio especial pagando con transferencia bancaria.']];
    h += '<section class="bl-s bl2"><div class="bl-rev">' + ETI('Preguntas') + '<h2>Antes de <em>venir.</em></h2></div><div class="bl-fq">' + FQ.map(function (q, i) { return '<details' + (i ? '' : ' open') + '><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>'; }).join('') + '</div></section>';

    var w = document.createElement('div'); w.className = 'bl'; w.innerHTML = '<div class="bl-hilo"><i></i><svg viewBox="0 0 16 34"><path d="M8 2v24" stroke="#c7ccd6" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="8" cy="6" rx="2" ry="3.4" fill="none" stroke="#7d8494" stroke-width="1.2"/><path d="M8 26l0 6" stroke="#c7ccd6" stroke-width="1.2"/></svg></div>' + h;
    ancla.parentNode.insertBefore(w, ancla);
    var fm = $('.bl-fm', w); if (fm) { var armar = function () { var v = {}; $$('.bl-ch', fm).forEach(function (c) { var o = $('.on', c); v[c.getAttribute('data-k')] = o ? o.textContent : ''; }); $$('input', fm).forEach(function (i) { v[i.getAttribute('data-k')] = i.value.replace(/\D/g, ''); });
      $('.bl-fe', fm).href = wa('Hola! Les dejo mi ficha de medidas:\n• Prenda: ' + v.prenda + '\n• Para: ' + v.para + '\n• Altura: ' + (v.altura ? v.altura + ' cm' : '-') + '\n• Peso: ' + (v.peso ? v.peso + ' kg' : '-') + '\n• Calce: ' + v.calce + '\n¿Qué talle me recomiendan?'); };
      $$('.bl-ch', fm).forEach(function (c) { c.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; $$('button', c).forEach(function (x) { x.classList.toggle('on', x === b); }); armar(); }); });
      $$('input', fm).forEach(function (i) { i.addEventListener('input', armar); }); armar(); }
    // Productos por pestaña
    var gr = $('.bl-gr', w), pintar = function (i) { var g = grupos[i]; gr.innerHTML = PR.filter(function (x) { return g[1].test(x.n); }).slice(0, 6).map(tarjeta).join(''); fiestasTarjetas(); };
    pintar(0); $('.bl-tabs', w).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; $$('button', this).forEach(function (x) { x.classList.toggle('on', x === b); }); pintar(+b.getAttribute('data-i')); });
    animar(w);
    if (esFiesta) fiestasInicio(w, PR);
  }

  function animar(w) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }); }, { threshold: .18 });
    $$('.bl-rev, .bl-per', w).forEach(function (e) { io.observe(e); });
    // Cinta métrica: recorre del 6 al 70
    var cm = $('.bl-cm', w); if (cm) { var tp = $('.tp', cm); var o2 = new IntersectionObserver(function (es) { if (!es[0].isIntersecting) return; o2.disconnect(); var x = $('.x', tp); var dx = cm.offsetWidth / 2 - (x.offsetLeft + 29); tp.style.transform = 'translateX(' + (cm.offsetWidth / 2 - 29 - 0) + 'px)'; setTimeout(function () { tp.style.transform = 'translateX(' + dx + 'px)'; }, 60); }, { threshold: .6 }); tp.style.transition = 'none'; tp.style.transform = 'translateX(' + (cm.offsetWidth / 2 - 29) + 'px)'; requestAnimationFrame(function () { tp.style.transition = ''; }); o2.observe(cm); }
    // Videos del Instagram: se reproduce el que está al centro
    var vo = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target.querySelector('video'); if (e.isIntersecting) { e.target.classList.add('vivo'); if (!v.src) v.src = v.getAttribute('data-src'); var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } else { e.target.classList.remove('vivo'); v.pause(); } }); }, { threshold: .7 });
    $$('.bl-rv', w).forEach(function (r) { vo.observe(r); });
    // Costura que se va cosiendo con el scroll
    var hilo = $('.bl-hilo', w), hi = $('i', hilo), ag = $('svg', hilo), hero = $('.bl-hero', w);
    var mover = function () { var r = w.getBoundingClientRect(), top = hero.offsetHeight + 60; hilo.style.top = top + 'px'; var max = w.offsetHeight - top - 40; var y = Math.max(0, Math.min(max, innerHeight * .62 - r.top - top)); hi.style.height = y + 'px'; ag.style.top = y + 'px'; };
    addEventListener('scroll', mover, { passive: true }); addEventListener('resize', mover); mover();
  }

  /* ---------- Cabecera ---------- */
  function cabecera() {
    var hd = $('header.js-head-main, header'); if (!hd || hd.querySelector('.bl-cos')) return;
    if (getComputedStyle(hd).position === 'static') hd.style.position = 'relative';
    var c = document.createElement('div'); c.className = 'bl-cos'; hd.appendChild(c);
  }

  /* ---------- Ficha ---------- */
  css('bl-fi-css',
    '.bl-fi{font-family:' + BF + ';color:' + TX + ';margin:22px 0 0}.bl-fi *{box-sizing:border-box}.bl-fi>section{position:relative;margin:0 0 16px;padding:22px 18px;background:#fff;border:1px solid rgba(31,34,102,.12)}' +
    '.bl-fi h3{margin:12px 0 8px;font-size:28px!important;line-height:1.05!important;color:' + N2 + '}.bl-fi h3 em{font-style:italic;color:' + N + '}.bl-fi p{margin:0 0 14px;font:400 14.5px/1.55 ' + BF + ';color:#4b4a5e}' +
    '.bl-ca{display:grid;grid-template-columns:1fr 1fr;gap:10px}.bl-ca>div{padding:14px 12px;border:1px dashed rgba(31,34,102,.35)}.bl-ca b{display:block;font:600 20px/1.1 ' + TF + ';color:' + N2 + ';margin-bottom:6px}.bl-ca span{display:block;font:400 12.5px/1.4 ' + BF + ';color:#4b4a5e;margin-bottom:12px}' +
    '.bl-ca a{display:flex;align-items:center;justify-content:center;gap:8px;min-height:42px;font:600 11px/1 ' + BF + ';letter-spacing:.12em;text-transform:uppercase;text-decoration:none!important}.bl-ca a svg{width:16px;height:16px}.bl-ca .c1{background:' + N + ';color:#fff!important}.bl-ca .c2{background:#1f8f4e;color:#fff!important}' +
    '.bl-te{display:grid;gap:10px}.bl-te>div{display:grid;grid-template-columns:40px 1fr;gap:12px;align-items:start;padding:12px;background:' + IV + '}.bl-te i{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:' + N + ';color:#fff;font:600 13px/1 ' + BF + ';font-style:normal}' +
    '.bl-te b{display:block;font:600 19px/1.1 ' + TF + ';color:' + N2 + ';margin:2px 0 4px}.bl-te span{font:400 13px/1.45 ' + BF + ';color:#4b4a5e}' +
    '.bl-ft{position:relative;margin:4px -18px 12px;padding:0 0 4px;overflow-x:auto;scrollbar-width:none}.bl-ft::-webkit-scrollbar{display:none}.bl-ft .tp{display:inline-flex;min-width:100%;padding:0 18px;background:linear-gradient(180deg,#fdf6dd,#f1e2a8)}' +
    '.bl-ft span{position:relative;flex:none;width:44px;height:58px;padding:26px 0 0;text-align:center;font:600 14px/1 ' + BF + ';color:rgba(20,22,63,.35);border-right:1px solid rgba(20,22,63,.35)}.bl-ft span:before{content:"";position:absolute;left:0;right:0;top:0;height:14px;background:repeating-linear-gradient(90deg,rgba(20,22,63,.5) 0 1px,transparent 1px 4.4px)}' +
    '.bl-ft span.si{color:' + N2 + '}.bl-ft span.si:after{content:"";position:absolute;left:50%;bottom:7px;width:6px;height:6px;margin-left:-3px;border-radius:50%;background:#1f8f4e}.bl-ft small{display:block}' +
    '.bl-ref{display:flex;gap:14px;font:400 12px/1 ' + BF + ';color:' + GR + '}.bl-ref i{display:inline-block;width:8px;height:8px;border-radius:50%;background:#1f8f4e;margin-right:6px}' +
    '.bl-lo{display:grid;gap:8px}.bl-lo a{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 14px;background:' + IV + ';color:' + TX + '!important;text-decoration:none!important}.bl-lo b{display:block;font:600 18px/1.1 ' + TF + ';color:' + N2 + '}.bl-lo small{font:500 10.5px/1 ' + BF + ';letter-spacing:.12em;text-transform:uppercase;color:' + GR + '}.bl-lo svg{flex:none;width:20px;height:20px;color:' + N + '}' +
    '.bl-fi .bl-cita{margin:0;outline:0}.bl-fi .bl-cita p{font-size:19px}' +
    '.bl-fi .bl-et{position:relative;display:inline-flex;align-items:baseline;gap:8px;padding:7px 14px 6px;background:' + N + ';color:#fff;font:600 10px/1 ' + BF + ';letter-spacing:.22em;text-transform:uppercase}' +
    '#modal-cart.nvx-cart-hogar .cart-item-name{font:500 19px/1.15 \'Cormorant Garamond\',serif!important;text-transform:none!important;letter-spacing:0!important}#modal-cart.nvx-cart-hogar .cart-item-subtotal .js-cart-item-subtotal{font:600 15px/1.1 Jost,sans-serif!important;letter-spacing:0!important;white-space:nowrap}#modal-cart.nvx-cart-hogar .js-cart-total{font:500 30px/1 \'Cormorant Garamond\',serif!important;letter-spacing:0!important}#modal-cart.nvx-cart-hogar .modal-title,#modal-cart.nvx-cart-hogar .modal-xs-header-text,#modal-cart.nvx-cart-hogar .modal-right-header h4{font:500 24px/1 \'Cormorant Garamond\',serif!important;text-transform:none!important;letter-spacing:0!important}.bl-cu{display:block;margin-top:4px;font:400 11.5px/1.3 ' + BF + ';color:' + N + '}.bl-cu b{font-weight:600}.bl-fm{position:relative;margin-top:6px;padding:22px 20px 20px;background:#fff;border:1px solid ' + IV2 + ';box-shadow:0 18px 40px -24px rgba(20,22,63,.35);background-image:repeating-linear-gradient(0deg,transparent 0 33px,rgba(31,34,102,.05) 33px 34px)}.bl-fm:before{content:"";position:absolute;inset:8px;border:1px dashed rgba(31,34,102,.28);pointer-events:none}.bl-fm:after{content:"";position:absolute;left:0;right:0;top:-6px;height:12px;background:radial-gradient(circle at 6px 6px,' + IV + ' 4px,transparent 4.5px) 0 0/16px 12px repeat-x}.bl-fh{display:flex;justify-content:space-between;align-items:baseline;padding-bottom:12px;margin-bottom:14px;border-bottom:1px solid ' + IV2 + '}.bl-fh b{font:600 22px/1 ' + TF + ';color:' + N2 + '}.bl-fh span{font:500 11px/1 ' + BF + ';letter-spacing:.18em;color:' + RJ + '}.bl-fr{margin-bottom:14px}.bl-fr label{display:block;margin-bottom:7px;font:600 10.5px/1 ' + BF + ';letter-spacing:.18em;text-transform:uppercase;color:' + GR + '}.bl-ch{display:flex;flex-wrap:wrap;gap:7px}.bl-ch button{flex:1 1 auto;min-height:40px;padding:0 12px;border:1px solid rgba(31,34,102,.25);background:#fff;color:' + N2 + ';font:500 13.5px/1 ' + BF + ';border-radius:2px;transition:all .2s}.bl-ch button.on{background:' + N + ';border-color:' + N + ';color:#fff}.bl-f2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.bl-f2 input{width:100%;height:44px;padding:0 12px;border:0;border-bottom:2px solid ' + N + ';background:' + IV + ';font:500 17px/1 ' + BF + ';color:' + N2 + ';border-radius:0}.bl-fe{width:100%;margin-top:6px}.bl-fn{margin:12px 0 0;font:400 12.5px/1.5 ' + BF + ';color:' + GR + ';text-align:center}.bl-pq{background:#fff;background-image:repeating-linear-gradient(45deg,rgba(31,34,102,.035) 0 2px,transparent 2px 7px)!important}.bl-pqg{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:8px}.bl-pqc{background:#fff;border:1px solid ' + IV2 + ';padding:0 0 14px;box-shadow:0 10px 24px -18px rgba(20,22,63,.4)}.bl-pqc .lb{position:relative;margin:-1px -1px 12px;padding:16px 12px 13px;background:' + N + ';color:#fff;text-align:center;background-image:repeating-linear-gradient(90deg,rgba(255,255,255,.06) 0 1px,transparent 1px 3px)}.bl-pqc .lb:before{content:"";position:absolute;inset:4px;border:1px dashed rgba(255,255,255,.45)}.bl-pqc .lb b{display:block;font:600 27px/1 ' + TF + '}.bl-pqc .lb em{display:block;margin-top:5px;font:500 9.5px/1 ' + BF + ';font-style:normal;letter-spacing:.2em;text-transform:uppercase;color:' + HI + '}.bl-pqc p{margin:0;padding:0 12px;font:400 12.5px/1.5 ' + BF + ';color:' + TX + '}@media(min-width:900px){.bl-pqg{grid-template-columns:repeat(4,1fr)}.bl-fm{max-width:560px}}.bl-fi>section:first-child{display:none!important}.nvx-urg{display:none!important}span.text-accent,.js-last-product.text-accent{color:#b3141f!important;font-weight:600}.bl-fet{display:inline-flex;margin:0 0 10px}.js-product-name,h1[data-store^="product-name"]{font-family:' + TF + '!important;font-weight:600!important;font-size:34px!important;line-height:1.02!important;color:' + N2 + '!important}');
  function variantes() { try { return (window.LS && LS.variants) || JSON.parse(($('#single-product [data-variants], [data-variants]') || {}).getAttribute('data-variants') || '[]'); } catch (e) { return []; } }
  function ficha() {
    if (!esProd || $('.bl-fi')) return;
    var form = $('.js-product-form, form[data-store^="product-form"]'); if (!form) return;
    var tit = $('.js-product-name, h1'); var nom = limpio(tit ? tit.textContent : '');
    if (tit && !$('.bl-fet')) { var e = document.createElement('div'); e.className = 'bl-fet'; e.innerHTML = '<span class="bl-et"><b>Blue Label\'s</b><em>Sastrería &amp; Etiqueta</em></span>'; tit.parentNode.insertBefore(e, tit); }
    var V = variantes(), tl = {}; V.forEach(function (x) { [x.option0, x.option1, x.option2].forEach(function (o) { if (o && /^\d{1,2}$/.test(o)) tl[+o] = tl[+o] || x.available; }); });
    var tls = Object.keys(tl).map(Number).sort(function (a, b) { return a - b; });
    // Tela y calce, según el nombre del producto
    var T = [];
    var sup = nom.match(/s\s*'?\s*(1[0-9]0)|super\s*(1[0-9]0)/i); if (sup) T.push(['S' + (sup[1] || sup[2]), 'Super ' + (sup[1] || sup[2]) + "'s", 'Indica qué tan fina es la fibra de lana: cuanto más alto el número, más fina y liviana es la tela.']);
    if (/merino/i.test(nom)) T.push(['ME', 'Lana merino', 'Una de las lanas más suaves y nobles para un traje.']);
    if (/lino/i.test(nom)) T.push(['LI', 'Lino', 'Tela fresca y liviana, ideal para el calor y los eventos de día.']);
    if (/slim/i.test(nom)) T.push(['SF', 'Slim fit', 'Corte entallado, más ajustado al cuerpo.']);
    if (/cruzado/i.test(nom)) T.push(['CR', 'Saco cruzado', 'Dos filas de botones: un clásico de la sastrería formal.']);
    if (/smoking/i.test(nom)) T.push(['SM', 'Smoking', 'El traje de etiqueta para las noches más especiales.']);
    if (/tres piezas|3 piezas/i.test(nom)) T.push(['3P', 'Tres piezas', 'Saco, pantalón y chaleco.']);
    var S = B.sucursales || [], O = B.opiniones || [], h = '';
    h += '<section><span class="bl-et"><b>Comprar o alquilar</b></span><h3>Este modelo, <em>como lo necesites.</em></h3><div class="bl-ca">' +
      '<div><b>Comprarlo</b><span>Online con envío a todo el país y hasta 3 cuotas sin interés.</span><a class="c1" href="#" data-bl="comprar">Comprar ahora</a></div>' +
      '<div><b>Alquilarlo</b><span>En el local, con los retoques necesarios hechos ahí mismo.</span><a class="c2" href="' + wa('Hola! Quiero consultar el alquiler del ' + nom) + '" target="_blank" rel="noopener">' + IC.wa + 'Consultar</a></div></div></section>';
    if (T.length) h += '<section><span class="bl-et"><b>La tela y el calce</b></span><h3>Lo que tenés que <em>saber.</em></h3><div class="bl-te">' + T.map(function (t) { return '<div><i>' + t[0] + '</i><div><b>' + esc(t[1]) + '</b><span>' + esc(t[2]) + '</span></div></div>'; }).join('') + '</div></section>';
    if (tls.length > 1) h += '<section><span class="bl-et"><b>Tu talle</b></span><h3>Talles <em>disponibles.</em></h3><div class="bl-ft"><div class="tp">' + tls.map(function (n) { return '<span' + (tl[n] ? ' class="si"' : '') + '>' + n + '</span>'; }).join('') + '</div></div>' +
      '<div class="bl-ref"><span><i></i>Disponible</span></div><p style="margin:14px 0 12px">¿No sabés tu talle? Escribinos y te asesoramos, o vení a probártelo.</p><div class="bl-ca" style="grid-template-columns:1fr"><a class="c2" href="' + wa('Hola! Quiero consultar mi talle para el ' + nom) + '" target="_blank" rel="noopener">' + IC.wa + 'Consultar mi talle</a></div></section>';
    if (S.length) h += '<section><span class="bl-et"><b>Probátelo</b></span><h3>Vení a <em>verlo puesto.</em></h3><div class="bl-lo">' + S.map(function (s) { return '<a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.mapa) + '" target="_blank" rel="noopener"><div><small>' + esc(s.zona) + ' · ' + (s.cita ? 'Con cita previa' : 'Sin cita previa') + '</small><b>' + esc(s.dir) + '</b></div>' + IC.pin + '</a>'; }).join('') + '</div></section>';
    if (O.length) { var o = O[1] || O[0]; h += '<section style="background:' + IV + '"><div class="bl-cita"><p>' + esc(o[1]) + '</p><b>' + esc(o[0]) + ' · Cliente</b></div></section>'; }
    var d = document.createElement('div'); d.className = 'bl-fi'; d.innerHTML = h;
    var ff = $('.bl-ffe'); var ref = ff || form; ref.parentNode.insertBefore(d, ref.nextSibling);
    var cb = $('[data-bl="comprar"]', d); if (cb) cb.addEventListener('click', function (e) { e.preventDefault(); var b = $('.js-addtocart:not(.js-addtocart-placeholder)'); if (b) { b.scrollIntoView({ behavior: 'smooth', block: 'center' }); } });
  }

  /* ---------- Fiestas: "Fiestas de etiqueta" ----------
     Cinta de raso roja con moño en la portada, etiqueta "Felices Fiestas" colgando, luces de fiesta (bokeh),
     invitaciones con sello de lacre para Nochebuena y Año Nuevo. */
  css('bl-fe-css',
    '.bl-cinta{position:absolute;z-index:3;top:0;bottom:0;right:6%;width:20px;background:linear-gradient(90deg,' + RJ2 + ',' + RJ + ' 35%,#e0434b 50%,' + RJ + ' 65%,' + RJ2 + ');box-shadow:0 0 18px rgba(0,0,0,.35);pointer-events:none;overflow:hidden}' +
    '.bl-cinta:after{content:"";position:absolute;left:0;right:0;height:140px;top:-140px;background:linear-gradient(180deg,transparent,rgba(255,255,255,.45),transparent);animation:blBri 5s ease-in-out infinite}@keyframes blBri{0%,60%{top:-140px}100%{top:110%}}' +
    '.bl-mo{position:absolute;z-index:4;top:86px;right:calc(6% - 42px);width:104px;height:80px;pointer-events:none;filter:drop-shadow(0 10px 12px rgba(0,0,0,.45))}.bl-mo svg{width:100%;height:100%}' +
    '.bl-col{position:absolute;z-index:4;top:132px;right:calc(6% - 6px);transform-origin:50% 0;animation:blCol2 3.4s ease-in-out infinite;pointer-events:none}@keyframes blCol2{0%,100%{transform:rotate(4deg)}50%{transform:rotate(-4deg)}}' +
    '.bl-col i{display:block;width:1.5px;height:44px;margin:0 auto;background:#e7d7b0}.bl-col .bl-et{display:flex;flex-direction:column;align-items:center;gap:5px;padding:12px 14px 11px;font-size:10px}.bl-col .bl-et:after{display:none}.bl-col .bl-et b{font:italic 600 19px/1 ' + TF + ';letter-spacing:0;text-transform:none}' +
    '.bl-fe{position:relative;overflow:hidden;background:radial-gradient(120% 70% at 50% 0%,#2a1030 0%,' + N3 + ' 60%)!important;color:#fff}' +
    '.bl-bk{position:absolute;inset:0;pointer-events:none;overflow:hidden}.bl-bk i{position:absolute;border-radius:50%;filter:blur(var(--b));opacity:.0;animation:blBk var(--d) ease-in-out infinite;animation-delay:var(--r)}@keyframes blBk{0%,100%{opacity:0;transform:translateY(0) scale(.8)}50%{opacity:var(--o);transform:translateY(-26px) scale(1)}}' +
    '.bl-fe>*{position:relative;z-index:1}.bl-fe h2 em{color:#ff6b74!important}' +
    '.bl-inv{display:grid;gap:18px}.bl-iv{position:relative;padding:30px 20px 20px;background:' + IV + ';color:' + TX + ';box-shadow:0 30px 50px -30px rgba(0,0,0,.9)}' +
    '.bl-iv:before{content:"";position:absolute;inset:8px;border:1px solid rgba(179,20,31,.35);pointer-events:none}.bl-iv .se{position:absolute;right:14px;top:-22px;width:66px;height:66px;filter:drop-shadow(0 6px 8px rgba(0,0,0,.4));transform:rotate(-8deg)}' +
    '.bl-iv small{display:block;font:600 10.5px/1 ' + BF + ';letter-spacing:.24em;text-transform:uppercase;color:' + RJ + '}.bl-iv h3{margin:8px 0 4px;font:600 34px/1 ' + TF + ';color:' + N2 + '}.bl-iv .fe{font:italic 500 17px/1.3 ' + TF + ';color:' + GR + '}' +
    '.bl-iv .cr{display:flex;gap:8px;margin:16px 0}.bl-iv .cr span{flex:1;padding:10px 4px 8px;text-align:center;border:1px dashed rgba(31,34,102,.35)}.bl-iv .cr b{display:block;font:600 28px/1 ' + TF + ';color:' + N2 + ';font-variant-numeric:tabular-nums}.bl-iv .cr em{font:500 9.5px/1 ' + BF + ';font-style:normal;letter-spacing:.16em;text-transform:uppercase;color:' + GR + '}' +
    '.bl-iv .ps{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 16px}.bl-iv .ps a{display:block;color:' + TX + '!important}.bl-iv .ps .im{aspect-ratio:3/4;background:#fff;overflow:hidden}.bl-iv .ps img{width:100%;height:100%;object-fit:contain;object-position:50% 100%}.bl-iv .ps b{display:block;margin-top:6px;font:500 11px/1.25 ' + BF + ';display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
    '.bl-iv .bb{display:grid;grid-template-columns:1fr 1fr;gap:8px}.bl-iv .bl-bt{min-height:46px;padding:0 8px;font-size:10.5px;letter-spacing:.12em}.bl-brj{background:' + RJ + ';color:#fff!important}' +
    '.bl-sa{position:absolute;z-index:2;left:-34px;bottom:18px;width:130px;height:16px;background:linear-gradient(180deg,#e0434b,' + RJ + ' 50%,' + RJ2 + ');transform:rotate(45deg);box-shadow:0 3px 6px rgba(0,0,0,.25);display:none}.bl-fx .bl-sa{display:block}.bl-sa:after{content:"";position:absolute;left:0;right:0;top:3px;border-top:1px dashed rgba(255,255,255,.55)}' +
    '.bl-pfe{position:relative;padding:40px 22px 34px;text-align:center;background:linear-gradient(180deg,' + RJ + ',' + RJ2 + ');color:#fff;overflow:hidden}.bl-pfe .se{width:76px;height:76px;margin:0 auto 10px}.bl-pfe b{display:block;font:italic 600 40px/1 ' + TF + '}.bl-pfe span{display:block;margin-top:8px;font:400 14px/1.5 ' + BF + ';opacity:.85}' +
    '.bl-pfe:before,.bl-pfe:after{content:"";position:absolute;left:0;right:0;border-top:1.5px dashed rgba(255,255,255,.5)}.bl-pfe:before{top:8px}.bl-pfe:after{bottom:8px}' +
    '.bl-ffe{display:flex;gap:12px;align-items:center;margin:16px 0;padding:14px;background:linear-gradient(120deg,' + RJ2 + ',' + RJ + ');color:#fff;font:400 13.5px/1.4 ' + BF + '}.bl-ffe .se{flex:none;width:46px;height:46px}.bl-ffe b{font:italic 600 18px/1 ' + TF + ';display:block;margin-bottom:3px}' +
    '.bl-cfe{display:flex;gap:12px;align-items:center;margin:14px 0;padding:12px 14px;background:linear-gradient(120deg,' + RJ2 + ',' + RJ + ');color:#fff;font:400 13px/1.35 ' + BF + '}.bl-cfe .se{flex:none;width:40px;height:40px}.bl-cfe b{display:block;font:italic 600 17px/1 ' + TF + ';margin-bottom:3px}' +
    '@media (min-width:768px){.bl-inv{grid-template-columns:1fr 1fr}}@media (prefers-reduced-motion:reduce){.bl-cinta:after,.bl-col,.bl-bk i{animation:none}}');
  var MOÑO = '<svg viewBox="0 0 104 80" aria-hidden="true"><defs><linearGradient id="blMo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0434b"/><stop offset=".55" stop-color="' + RJ + '"/><stop offset="1" stop-color="' + RJ2 + '"/></linearGradient></defs>' +
    '<path d="M52 34C38 10 8 4 6 22c-2 15 26 18 46 12z" fill="url(#blMo)"/><path d="M52 34C66 10 96 4 98 22c2 15-26 18-46 12z" fill="url(#blMo)"/>' +
    '<path d="M52 34C40 18 22 13 14 20M52 34c12-16 30-21 38-14" stroke="rgba(255,255,255,.35)" stroke-width="2" fill="none"/>' +
    '<rect x="43" y="25" width="18" height="18" rx="5" fill="' + RJ + '" stroke="' + RJ2 + '" stroke-width="1.5"/></svg>';
  function dias(f) { return Math.max(0, new Date(f).getTime() - Date.now()); }
  function cuenta(el, f) { var b = $$('b', el); (function t() { var r = dias(f); b[0].textContent = Math.floor(r / 864e5); b[1].textContent = ('0' + Math.floor(r / 36e5) % 24).slice(-2); b[2].textContent = ('0' + Math.floor(r / 6e4) % 60).slice(-2); setTimeout(t, 20000); })(); }
  function bokeh(n) { var h = ''; for (var i = 0; i < n; i++) { var s = 14 + Math.random() * 46, c = i % 3 === 0 ? 'rgba(255,90,100,.9)' : i % 3 === 1 ? 'rgba(255,236,200,.85)' : 'rgba(143,176,255,.8)'; h += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 100).toFixed(1) + '%;width:' + s.toFixed(0) + 'px;height:' + s.toFixed(0) + 'px;background:' + c + ';--b:' + (3 + Math.random() * 8).toFixed(1) + 'px;--o:' + (.25 + Math.random() * .5).toFixed(2) + ';--d:' + (5 + Math.random() * 6).toFixed(1) + 's;--r:-' + (Math.random() * 8).toFixed(1) + 's"></i>'; } return '<div class="bl-bk">' + h + '</div>'; }
  function fiestasTarjetas() { if (!esFiesta) return; $$('.bl-pr').forEach(function (p) { p.classList.add('bl-fx'); }); }
  function fiestasInicio(w, PR) {
    var hero = $('.bl-hero', w); if (hero && !$('.bl-cinta', hero)) hero.insertAdjacentHTML('beforeend', '<div class="bl-cinta"></div><div class="bl-mo">' + MOÑO + '</div><div class="bl-col"><i></i>' + ETI('Felices', '', true).replace('<b>Felices</b>', '<b>Felices Fiestas</b><em>Blue Label\'s</em>') + '</div>');
    var an = $('#bl-fe-ancla', w); if (!an) return;
    var nb = PR.filter(function (x) { return /smoking|navy|marino|bordeaux|cruzado|negro/i.test(x.n); }).slice(0, 3), an2 = PR.filter(function (x) { return /lino|beige|hueso|baby|vis[oó]n|habano/i.test(x.n); }).slice(0, 3);
    var inv = function (tt, fe, fecha, ps, msg) { return '<div class="bl-iv bl-rev"><span class="se">' + SELLO + '</span><small>Invitación</small><h3>' + tt + '</h3><div class="fe">' + fe + '</div>' +
      '<div class="cr"><span><b>0</b><em>días</em></span><span><b>00</b><em>horas</em></span><span><b>00</b><em>min</em></span></div>' +
      (ps.length ? '<div class="ps">' + ps.map(function (x) { return '<a href="' + esc(x.u) + '"><div class="im"><img src="' + esc(x.img.replace('-1024-1024', '-480-0')) + '" alt="" loading="lazy"></div><b>' + esc(nombre(x.n)) + '</b></a>'; }).join('') + '</div>' : '') +
      '<div class="bb"><a class="bl-bt bl-b3" href="' + esc(ps[0] ? ps[0].u : '/trajes/') + '">Comprar</a><a class="bl-bt bl-brj" href="' + wa(msg) + '" target="_blank" rel="noopener">' + IC.wa + 'Alquilar</a></div></div>'; };
    var s = document.createElement('section'); s.className = 'bl-s bl-fe';
    s.innerHTML = bokeh(22) + '<div class="bl-rev">' + ETI('Fiestas de etiqueta', '2026', true) + '<h2>Llegá impecable <em>a las Fiestas.</em></h2><p class="bl-lead">Nochebuena y Año Nuevo, con el traje que te merecés. Compralo online o alquilalo en el local.</p></div>' +
      '<div class="bl-inv">' + inv('Nochebuena', 'Una noche para vestirse de gala', F.nochebuena, nb, 'Hola! Quiero alquilar un traje para Nochebuena') + inv('Año Nuevo', 'Fresco y elegante para el verano', F.anio, an2, 'Hola! Quiero alquilar un traje para Año Nuevo') + '</div>';
    an.parentNode.replaceChild(s, an);
    var cs = $$('.bl-iv .cr', s); cuenta(cs[0], F.nochebuena); cuenta(cs[1], F.anio);
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }); }, { threshold: .15 }); $$('.bl-rev', s).forEach(function (e) { io.observe(e); });
    fiestasTarjetas();
  }
  function fiestasGeneral() {
    if (!esFiesta) return;
    var ft = $('footer'); if (ft && !$('.bl-pfe')) { var p = document.createElement('div'); p.className = 'bl-pfe'; p.innerHTML = '<div class="se">' + SELLO + '</div><b>Felices Fiestas</b><span>Gracias por elegirnos este año. Nos vemos en el local.</span>'; ft.parentNode.insertBefore(p, ft); }
    if (esProd && !$('.bl-ffe')) { var form = $('.js-product-form, form[data-store^="product-form"]'); if (form) { var d = Math.floor(dias(F.nochebuena) / 864e5); var x = document.createElement('div'); x.className = 'bl-ffe'; x.innerHTML = '<span class="se">' + SELLO + '</span><div><b>Fiestas de etiqueta</b>' + (d > 0 ? 'Faltan ' + d + ' días para Nochebuena. ¿Lo querés alquilar? Vení al local.' : 'Felices Fiestas de parte de Blue Label\'s.') + '</div>'; form.parentNode.insertBefore(x, form.nextSibling); } }
    var lista = $('.js-ajax-cart-list'); if (lista && !$('.bl-cfe')) { var c = document.createElement('div'); c.className = 'bl-cfe'; var d2 = Math.floor(dias(F.nochebuena) / 864e5); c.innerHTML = '<span class="se">' + SELLO + '</span><div><b>Tu look para las Fiestas</b>' + (d2 > 0 ? 'Faltan ' + d2 + ' días para Nochebuena.' : 'Felices Fiestas.') + '</div>'; lista.parentNode.insertBefore(c, lista.nextSibling); }
  }

  var n = 0, iv = setInterval(function () {
    try { cabecera(); inicio(); fiestasGeneral(); ficha(); } catch (e) { console.log('bl', e); }
    if (++n > 30) { clearInterval(iv); setInterval(function () { try { fiestasGeneral(); } catch (e) {} }, 1500); }
  }, 400);
})();
