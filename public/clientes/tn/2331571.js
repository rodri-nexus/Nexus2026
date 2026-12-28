/* Nevux · Dupan Original (dupan.com.ar · Tiendanube, plantilla Brasilia)
   Estilo "Taller": lino, carbón, tabaco y suela; pespunte de talabartería, etiquetas colgantes y tipografía de sello.
   Reels de @dupancases; productos, precios, colores y reseñas de la propia tienda. */
(function () {
  if (window.__nvxDupan) return;
  window.__nvxDupan = 1;

  var M = 'https://nevux.ar/clientes/dupan/';
  var WA = '5491173747240';
  var IG = 'https://www.instagram.com/dupancases/';
  var EVEREST = '/productos/billetera-con-solapa-modelo-everest/';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    fl: '<svg viewBox="0 0 24 24" class="ic"><path d="M4 12h15M14 7l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    x: '<svg viewBox="0 0 24 24" class="ic"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.6"/></svg>',
    play: '<svg viewBox="0 0 24 24" class="ic"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
    wa: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
    tarjeta: '<svg viewBox="0 0 24 24" class="ic"><rect x="2.5" y="5" width="19" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 9.5h19M6 15h4" stroke="currentColor" stroke-width="1.4"/></svg>',
    banco: '<svg viewBox="0 0 24 24" class="ic"><path d="M3 9l9-5 9 5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    camion: '<svg viewBox="0 0 24 24" class="ic"><path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><circle cx="6.5" cy="17" r="1.8" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="17" cy="17" r="1.8" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    escudo: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 3l8 3v5.5c0 4.6-3.3 8.4-8 9.5-4.7-1.1-8-4.9-8-9.5V6z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M8.5 12l2.4 2.4 4.6-4.8" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    mano: '<svg viewBox="0 0 24 24" class="ic"><path d="M7 12V6.5a1.5 1.5 0 0 1 3 0V11m0-1V4.5a1.5 1.5 0 0 1 3 0V11m0-5.5a1.5 1.5 0 0 1 3 0V12m0-3.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.2a6 6 0 0 1-4.6-2.2L4 15.6a1.5 1.5 0 0 1 2.3-1.9L7 14.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    caja: '<svg viewBox="0 0 24 24" class="ic"><path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
    estrella: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8L3.6 9.6l5.8-.8z" fill="currentColor"/></svg>',
    regalo: '<svg viewBox="0 0 24 24" class="ic"><path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-1-3-5-3.5-5-1s5 1 5 1zm0 0c1-3 5-3.5 5-1s-5 1-5 1z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@500;700;800;900&family=Archivo:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');\
:root{--d-lino:#ece3d4;--d-crudo:#f6f0e6;--d-carbon:#16120f;--d-tabaco:#2b1d15;--d-suela:#c2692a;--d-miel:#e0a468;--d-gris:#857a6e;--d-linea:rgba(22,18,15,.14);--d-t:'Big Shoulders Display',Impact,sans-serif;--d-f:'Archivo',system-ui,sans-serif;--d-m:'IBM Plex Mono',ui-monospace,monospace}\
html body{background:var(--d-lino)!important;color:var(--d-carbon)}\
.du,.du *{box-sizing:border-box}.du{font-family:var(--d-f);color:var(--d-carbon);-webkit-font-smoothing:antialiased}\
.du .ic{width:18px;height:18px;flex:none;display:inline-block;vertical-align:middle}\
.du h2,.du h3,.du h4{font:800 clamp(46px,14vw,84px)/.86 var(--d-t)!important;letter-spacing:-.005em;margin:0;text-transform:uppercase!important}\
.du h2 em,.du h3 em{font-style:normal;color:var(--d-suela)}\
.du .nr{display:flex;align-items:center;gap:10px;font:500 11px/1 var(--d-m);letter-spacing:.08em;text-transform:uppercase;color:var(--d-gris);margin:0 0 16px}\
.du .nr b{font-weight:600;color:var(--d-suela)}\
.du .nr:after{content:'';flex:1;height:0;border-top:1px dashed currentColor;opacity:.5}\
.du .sec{padding:60px 18px}\
.du .rv{opacity:0;transform:translateY(20px);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1)}.du .rv.in{opacity:1;transform:none}\
.du video,.du img{display:block;max-width:100%}\
.du .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:54px;padding:0 22px;border-radius:6px;background:var(--d-suela);color:#fff;font:700 18px/1 var(--d-t);letter-spacing:.08em;text-transform:uppercase;text-decoration:none;border:1.5px solid var(--d-suela);cursor:pointer;transition:.25s}\
.du .bt.cb{background:var(--d-carbon);border-color:var(--d-carbon);color:var(--d-crudo)}\
.du .bt.ln{background:transparent;color:inherit;border-color:currentColor}\
.du .bt.cr{background:var(--d-crudo);color:var(--d-carbon);border-color:var(--d-crudo)}\
.du .bt .ic{width:18px;height:18px}\
.du .pes{position:relative}.du .pes:before{content:'';position:absolute;inset:7px;border-radius:inherit;pointer-events:none;z-index:3;border:1.5px dashed rgba(236,227,212,.5)}\
.du .pes.os:before{border-color:rgba(22,18,15,.25)}\
.du .cuero{background-color:#2b1d15;background-image:radial-gradient(rgba(0,0,0,.28) 1px,transparent 1.5px),radial-gradient(rgba(255,214,170,.07) 1px,transparent 1.5px),radial-gradient(120% 90% at 30% 10%,#4a3022,#2b1d15 60%,#1c120c);background-size:5px 5px,7px 7px,100% 100%;background-position:0 0,2px 3px,0 0}\
/* intro: sello en caliente */\
.du-intro{position:fixed;inset:0;z-index:100000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;transition:opacity .8s,visibility .8s}\
.du-intro.fuera{opacity:0;visibility:hidden}\
.du-intro .pl{position:relative;padding:34px 30px;border:1.5px dashed rgba(224,164,104,.45);border-radius:10px}\
.du-intro img{width:220px;opacity:0;transform:scale(1.18);filter:drop-shadow(1px 1px 0 rgba(0,0,0,.6)) drop-shadow(-1px -1px 0 rgba(255,220,180,.15));animation:duSello .55s cubic-bezier(.3,1.5,.5,1) .4s forwards}\
.du-intro small{font:500 11px/1 var(--d-m);letter-spacing:.22em;color:var(--d-miel);opacity:0;animation:duFade .6s ease 1.1s forwards}\
@keyframes duSello{to{opacity:1;transform:scale(1)}}@keyframes duFade{to{opacity:1}}\
/* portada */\
.du-hero{position:relative;height:calc(100svh - 120px);min-height:620px;overflow:hidden;background:var(--d-carbon);color:var(--d-crudo)}\
.du-hero video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.du-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(16,11,8,.55),rgba(16,11,8,0) 28%,rgba(16,11,8,.1) 50%,rgba(16,11,8,.92))}\
.du-hero .sup{position:absolute;top:18px;left:18px;right:18px;z-index:4;display:flex;justify-content:space-between;font:500 10.5px/1.4 var(--d-m);letter-spacing:.12em;text-transform:uppercase;color:#eadcc8}\
.du-hero .tx{position:absolute;left:18px;right:18px;bottom:30px;z-index:4}\
.du-hero h1{font:900 clamp(76px,23vw,150px)/.8 var(--d-t)!important;margin:0 0 18px!important;color:var(--d-crudo)!important;text-transform:uppercase!important;letter-spacing:-.01em!important}\
.du-hero h1 em{font-style:normal;color:var(--d-miel)}\
.du-hero p{font:400 15px/1.5 var(--d-f);margin:0 0 22px;max-width:320px;color:#e8dccd}\
.du-hero .bts{display:grid;grid-template-columns:1fr 1fr;gap:8px}\
.du-et{position:absolute;right:16px;top:64px;z-index:5;width:118px;padding:26px 12px 14px;background:var(--d-crudo);color:var(--d-carbon);border-radius:8px 8px 8px 8px;text-align:center;transform:rotate(6deg);box-shadow:0 14px 30px -12px rgba(0,0,0,.6);transform-origin:50% 0;animation:duBal 4s ease-in-out infinite}\
.du-et:before{content:'';position:absolute;top:9px;left:50%;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:var(--d-carbon);box-shadow:inset 0 0 0 2px #6b5240}\
.du-et:after{content:'';position:absolute;inset:4px;border:1px dashed rgba(22,18,15,.3);border-radius:6px;pointer-events:none}\
.du-et b{display:block;font:900 40px/.9 var(--d-t)}.du-et span{display:block;font:500 9px/1.35 var(--d-m);letter-spacing:.06em;text-transform:uppercase;margin-top:6px}\
@keyframes duBal{50%{transform:rotate(2deg)}}\
.du-cinta{background:var(--d-carbon);color:var(--d-crudo);overflow:hidden;white-space:nowrap;padding:15px 0}\
.du-cinta div{display:inline-flex;animation:duCinta 30s linear infinite}\
.du-cinta span{display:inline-flex;align-items:center;gap:16px;padding:0 8px;font:700 21px/1 var(--d-t);letter-spacing:.06em;text-transform:uppercase}\
.du-cinta span:after{content:'';width:22px;border-top:2px dashed var(--d-suela)}\
.du-cinta em{font-style:normal;color:var(--d-miel)}\
@keyframes duCinta{to{transform:translateX(-50%)}}\
/* índice de secciones */\
.du-idx a{display:grid;grid-template-columns:30px 64px 1fr 22px;align-items:center;gap:14px;padding:12px 0;border-top:1px dashed var(--d-linea);text-decoration:none;color:var(--d-carbon)}\
.du-idx a:last-child{border-bottom:1px dashed var(--d-linea)}\
.du-idx i{font:500 11px/1 var(--d-m);font-style:normal;color:var(--d-gris)}\
.du-idx img{width:64px;height:64px;object-fit:cover;border-radius:8px;background:var(--d-crudo)}\
.du-idx b{display:block;font:800 30px/.9 var(--d-t);text-transform:uppercase}\
.du-idx small{display:block;font:400 12px/1.3 var(--d-f);color:var(--d-gris);margin-top:4px}\
.du-idx .ic{color:var(--d-suela);width:20px;height:20px}\
/* tarjetas con etiqueta */\
.du-rail{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -18px;padding:0 18px 8px}.du-rail::-webkit-scrollbar{display:none}\
.du-pc{flex:none;width:66vw;max-width:290px;scroll-snap-align:start;text-decoration:none;color:var(--d-carbon);display:block}\
.du-pc .ft{position:relative;display:block;aspect-ratio:1/1.08;background:var(--d-crudo);overflow:hidden;border-radius:10px}\
.du-pc .ft img{width:100%;height:100%;object-fit:cover}\
.du-pc .tg{position:absolute;right:10px;top:12px;padding:16px 9px 8px;background:var(--d-crudo);border-radius:5px;font:800 19px/1 var(--d-t);transform:rotate(4deg);box-shadow:0 6px 14px -6px rgba(0,0,0,.45)}\
.du-pc .tg:before{content:'';position:absolute;top:5px;left:50%;width:6px;height:6px;margin-left:-3px;border-radius:50%;background:var(--d-carbon)}\
.du-pc .no{position:absolute;left:10px;top:12px;font:500 10px/1 var(--d-m);text-transform:uppercase;letter-spacing:.08em;background:var(--d-carbon);color:var(--d-crudo);padding:7px 9px;border-radius:4px}\
.du-pc .nm{display:block;font:700 23px/.95 var(--d-t);text-transform:uppercase;margin:13px 2px 8px}\
.du-pc .tr{display:block;font:500 11px/1.3 var(--d-m);color:var(--d-suela);margin:0 2px}\
.du-pc .an{font:500 11px/1 var(--d-m);color:var(--d-gris);text-decoration:line-through;margin-left:6px}\
.du-sk{flex:none;width:66vw;max-width:290px;aspect-ratio:1/1.08;border-radius:10px;background:linear-gradient(90deg,#e2d7c5,#efe7da,#e2d7c5);background-size:200% 100%;animation:duSk 1.2s infinite}\
@keyframes duSk{to{background-position:-200% 0}}\
/* probador de colores */\
.du-col{background:var(--d-crudo)}\
.du-col .es{position:relative;aspect-ratio:1/1;border-radius:12px;overflow:hidden;background:#fff}\
.du-col .es img{width:100%;height:100%;object-fit:cover;transition:opacity .35s}\
.du-col .es img.fd{opacity:.15}\
.du-col .es .lb{position:absolute;left:12px;bottom:12px;z-index:4;background:var(--d-carbon);color:var(--d-crudo);padding:9px 12px;border-radius:5px;font:500 11px/1 var(--d-m);letter-spacing:.1em;text-transform:uppercase}\
.du-col .es .lb b{color:var(--d-miel);font-weight:600}\
.du-col .sw{display:grid;grid-template-columns:repeat(6,1fr);gap:9px;margin:16px 0 6px}\
.du-col .sw button{position:relative;aspect-ratio:1/1;border-radius:50%;border:0;padding:0;background-size:420%;background-position:50% 52%;box-shadow:0 0 0 1px var(--d-linea);cursor:pointer;transition:transform .2s}\
.du-col .sw button.on{box-shadow:0 0 0 2px var(--d-crudo),0 0 0 3.5px var(--d-suela);transform:scale(1.06)}\
.du-col .sw button.ag:after{content:'';position:absolute;left:12%;right:12%;top:50%;border-top:1.5px solid rgba(22,18,15,.7);transform:rotate(-40deg)}\
.du-col .dt{display:flex;justify-content:space-between;align-items:baseline;margin:16px 0 14px;font:800 34px/1 var(--d-t);text-transform:uppercase}\
.du-col .dt small{font:500 11px/1.3 var(--d-m);color:var(--d-suela);text-transform:none;text-align:right}\
.du-col p{font:400 14.5px/1.55 var(--d-f);color:#4d443b;margin:14px 0 22px}\
.du-col .bt{width:100%}\
/* cuero flor */\
.du-flor{color:var(--d-crudo);border-radius:0}\
.du-flor .nr{color:#bfae98}.du-flor h2{color:var(--d-crudo)}.du-flor h2 em{color:var(--d-miel)}\
.du-flor p.ld{font:300 16px/1.55 var(--d-f);color:#e4d6c4;margin:18px 0 26px}\
.du-flor .md{display:grid;grid-template-columns:1.15fr .85fr;gap:10px}\
.du-flor .md figure{margin:0;border-radius:10px;overflow:hidden;background:#000;aspect-ratio:9/16}\
.du-flor .md figure:last-child{aspect-ratio:auto}\
.du-flor .md video,.du-flor .md img{width:100%;height:100%;object-fit:cover}\
.du-flor ol{list-style:none;margin:26px 0 0;padding:0;counter-reset:n}\
.du-flor li{counter-increment:n;display:grid;grid-template-columns:44px 1fr;gap:10px;padding:16px 0;border-top:1px dashed rgba(236,227,212,.22);font:300 14px/1.5 var(--d-f);color:#d4c4b0}\
.du-flor li:before{content:'0' counter(n);font:500 12px/1.9 var(--d-m);color:var(--d-miel)}\
.du-flor li b{display:block;font:700 26px/1 var(--d-t);text-transform:uppercase;color:var(--d-crudo);margin-bottom:5px}\
/* matera */\
.du-mat .vd{position:relative;aspect-ratio:4/5;border-radius:12px;overflow:hidden;background:#000}\
.du-mat .vd video{width:100%;height:100%;object-fit:cover}\
.du-mat .vd .q{position:absolute;left:14px;right:14px;bottom:14px;z-index:4;background:var(--d-crudo);border-radius:8px;padding:16px;font:700 27px/.95 var(--d-t);text-transform:uppercase}\
.du-mat .vd .q small{display:block;font:400 13px/1.45 var(--d-f);text-transform:none;color:#4d443b;margin-top:8px}\
/* consultas */\
.du-faq .tb{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:12px}\
.du-faq .tb button{height:46px;border-radius:6px;border:1.5px solid var(--d-carbon);background:transparent;font:700 17px/1 var(--d-t);letter-spacing:.06em;text-transform:uppercase;color:var(--d-carbon);cursor:pointer}\
.du-faq .tb button.on{background:var(--d-carbon);color:var(--d-crudo)}\
.du-faq .pn{display:grid;grid-template-columns:.95fr 1.05fr;gap:12px;align-items:stretch}\
.du-faq .pn figure{margin:0;border-radius:10px;overflow:hidden;background:#000;aspect-ratio:9/16}\
.du-faq .pn video{width:100%;height:100%;object-fit:cover}\
.du-faq .rs{background:var(--d-crudo);border-radius:10px;padding:18px 16px;display:flex;flex-direction:column}\
.du-faq .rs .ic{width:30px;height:30px;color:var(--d-suela);margin-bottom:14px}\
.du-faq .rs b{font:800 30px/.92 var(--d-t);text-transform:uppercase;margin-bottom:12px}\
.du-faq .rs p{font:400 13.5px/1.55 var(--d-f);color:#4d443b;margin:0}\
.du-faq .rs small{margin-top:auto;padding-top:14px;font:500 10px/1.4 var(--d-m);letter-spacing:.06em;text-transform:uppercase;color:var(--d-gris)}\
/* empresas */\
.du-emp{background:var(--d-carbon);color:var(--d-crudo)}\
.du-emp .nr{color:#a99985}.du-emp h2{color:var(--d-crudo)}.du-emp h2 em{color:var(--d-miel)}\
.du-emp p.ld{font:300 15.5px/1.55 var(--d-f);color:#dcccb8;margin:18px 0 24px}\
.du-emp .vv{display:grid;grid-template-columns:1fr 1fr;gap:10px}\
.du-emp .vv figure{position:relative;margin:0;border-radius:10px;overflow:hidden;aspect-ratio:9/16;background:#000}\
.du-emp .vv video{width:100%;height:100%;object-fit:cover}\
.du-emp .lg{margin:26px 0 8px}\
.du-emp .lg small{display:block;font:500 10.5px/1 var(--d-m);letter-spacing:.14em;text-transform:uppercase;color:#a99985;margin-bottom:14px}\
.du-emp .lg div{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}\
.du-emp .lg span{height:64px;border-radius:8px;background:var(--d-crudo);display:flex;align-items:center;justify-content:center;padding:10px}\
.du-emp .lg img{max-height:42px;max-width:100%;object-fit:contain}\
.du-emp .bts{display:grid;gap:8px;margin-top:20px}\
.du-emp .may{display:flex;align-items:center;gap:14px;margin-top:10px;padding:16px;border-radius:8px;border:1.5px dashed rgba(236,227,212,.3);color:var(--d-crudo);text-decoration:none}\
.du-emp .may .ic{width:26px;height:26px;color:var(--d-miel)}\
.du-emp .may b{display:block;font:700 24px/1 var(--d-t);text-transform:uppercase}.du-emp .may span{flex:1;font:400 12.5px/1.4 var(--d-f);color:#cbbba6}\
/* reseñas */\
.du-res .tr{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -18px;padding:0 18px}.du-res .tr::-webkit-scrollbar{display:none}\
.du-res .cd{flex:none;width:80vw;max-width:330px;scroll-snap-align:start;background:var(--d-crudo);border-radius:10px;padding:20px 18px;display:flex;flex-direction:column;min-height:250px}\
.du-res .st{display:flex;gap:2px;color:var(--d-suela);margin-bottom:12px}.du-res .st .ic{width:15px;height:15px}\
.du-res .cd b{font:800 26px/.95 var(--d-t);text-transform:uppercase;margin-bottom:10px}\
.du-res .cd p{font:400 13.5px/1.55 var(--d-f);color:#4d443b;margin:0;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden}\
.du-res .cd .pi{margin-top:auto;padding-top:16px;display:flex;justify-content:space-between;gap:10px;font:500 10.5px/1.35 var(--d-m);letter-spacing:.04em;text-transform:uppercase;color:var(--d-gris);border-top:1px dashed var(--d-linea)}\
.du-res .cd .pi i{font-style:normal;color:var(--d-carbon);font-weight:600}\
/* beneficios */\
.du-ben{display:grid;grid-template-columns:1fr 1fr;gap:8px}\
.du-ben div{padding:18px 14px;border-radius:10px;background:var(--d-crudo)}\
.du-ben .ic{width:28px;height:28px;color:var(--d-suela);margin-bottom:14px}\
.du-ben b{display:block;font:800 25px/.95 var(--d-t);text-transform:uppercase;margin-bottom:6px}.du-ben span{font:400 12.5px/1.45 var(--d-f);color:#5f554b}\
/* ig */\
.du-ig .us{display:flex;align-items:center;gap:12px;margin-bottom:18px}\
.du-ig .us i{width:56px;height:56px;border-radius:50%;flex:none;background:var(--d-carbon) url(" + "'https://nevux.ar/clientes/dupan/logo-hueso.png'" + ") 38% 50%/300% auto no-repeat;box-shadow:0 0 0 3px var(--d-lino),0 0 0 4.5px var(--d-suela)}\
.du-ig .us b{display:block;font:800 26px/1 var(--d-t);text-transform:uppercase}.du-ig .us span{font:500 11px/1.3 var(--d-m);color:var(--d-gris)}\
.du-ig .us .bt{margin-left:auto;height:42px;padding:0 16px;font-size:16px}\
.du-ig .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;border-radius:10px;overflow:hidden}\
.du-ig .g3 a{aspect-ratio:4/5;overflow:hidden;display:block;background:var(--d-crudo)}.du-ig .g3 img{width:100%;height:100%;object-fit:cover}\
/* cierre */\
.du-fin{position:relative;height:84svh;min-height:560px;overflow:hidden;background:#000;color:var(--d-crudo);display:flex;align-items:flex-end;margin-top:10px}\
.du-fin video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.du-fin:after{content:'';position:absolute;inset:0;background:linear-gradient(rgba(12,8,6,.35),transparent 30%,rgba(12,8,6,.35) 55%,rgba(12,8,6,.95))}\
.du-fin .tx{position:relative;z-index:4;padding:0 18px 40px;width:100%}\
.du-fin img{width:170px;margin-bottom:22px}\
.du-fin h2{font-size:clamp(78px,24vw,150px)!important;color:var(--d-crudo);margin-bottom:14px}.du-fin h2 em{color:var(--d-miel)}\
.du-fin p{font:300 15px/1.55 var(--d-f);color:#e2d4c2;margin:0 0 22px;max-width:320px}\
.du-fin .bt{width:100%}\
/* categoría */\
.du-cat{position:relative;overflow:hidden;background:var(--d-carbon);color:var(--d-crudo);height:290px;width:100vw;margin:0 0 18px calc(50% - 50vw)}\
.du-cat>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.88}\
.du-cat:after{content:'';position:absolute;inset:0;background:linear-gradient(rgba(12,8,6,.1),rgba(12,8,6,.85))}\
.du-cat .tx{position:absolute;left:18px;right:18px;bottom:22px;z-index:4}\
.du-cat small{display:block;font:500 10.5px/1 var(--d-m);letter-spacing:.16em;text-transform:uppercase;color:var(--d-miel);margin-bottom:10px}\
.du-cat h2{font-size:clamp(56px,17vw,96px)!important;color:var(--d-crudo)}\
html body h1.du-h1{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\
/* ficha */\
.du-wab{display:flex!important;align-items:center;justify-content:center;gap:10px;height:50px;border-radius:6px;border:1.5px dashed var(--d-carbon);color:var(--d-carbon)!important;text-decoration:none!important;font:700 17px/1 var(--d-t);letter-spacing:.08em;text-transform:uppercase;margin:12px 0 4px}\
.du-gar{position:relative;margin:14px 0 6px;padding:18px 16px 16px 74px;border-radius:10px;color:var(--d-crudo);overflow:hidden}\
.du-gar:before{content:'';position:absolute;inset:6px;border:1.5px dashed rgba(224,164,104,.4);border-radius:7px;pointer-events:none}\
.du-gar .ic{position:absolute;left:18px;top:18px;width:40px;height:40px;color:var(--d-miel)}\
.du-gar b{display:block;font:800 25px/1 var(--d-t);text-transform:uppercase;margin-bottom:5px}\
.du-gar span{font:400 13px/1.45 var(--d-f);color:#dccbb6}\
.du-px{padding:56px 18px 26px;background:var(--d-carbon);color:var(--d-crudo);margin-top:34px}\
.du-px .nr{color:#a99985}.du-px h2{color:var(--d-crudo);margin-bottom:24px}.du-px h2 em{color:var(--d-miel)}\
.du-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:10px}\
.du-px .vv figure{margin:0;overflow:hidden;aspect-ratio:9/16;background:#000;border-radius:10px}\
.du-px .vv video{width:100%;height:100%;object-fit:cover}\
.du-px .ff{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:10px}\
.du-px .ff img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:8px}\
.du-px .po{margin:30px 0 0}\
.du-px .po>div{display:flex;gap:16px;align-items:flex-start;padding:16px 0;border-top:1px dashed rgba(236,227,212,.2)}\
.du-px .po .ic{width:26px;height:26px;color:var(--d-miel);margin-top:2px}\
.du-px .po b{display:block;font:700 25px/1 var(--d-t);text-transform:uppercase;margin-bottom:5px}.du-px .po span{font:300 13.5px/1.5 var(--d-f);color:#cdbda8}\
.du-px .ban{position:relative;margin:28px -18px -26px;height:480px;overflow:hidden;display:flex;align-items:flex-end}\
.du-px .ban video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.du-px .ban:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 40%,rgba(12,8,6,.92))}\
.du-px .ban>div{position:relative;z-index:4;padding:0 18px 28px;width:100%}\
.du-px .ban h3{font-size:64px!important;margin-bottom:18px;color:var(--d-crudo)}.du-px .ban h3 em{color:var(--d-miel)}\
.du-px .ban .bt{width:100%}\
/* carrito */\
.du-tip{margin:16px 0 0;padding:16px;border-radius:10px;color:var(--d-crudo);display:flex;gap:14px;position:relative}\
.du-tip:before{content:'';position:absolute;inset:5px;border:1.5px dashed rgba(224,164,104,.35);border-radius:7px;pointer-events:none}\
.du-tip .ic{width:30px;height:30px;color:var(--d-miel);margin-top:2px}\
.du-tip small{display:block;font:500 10px/1 var(--d-m);letter-spacing:.14em;text-transform:uppercase;color:var(--d-miel);margin-bottom:7px}\
.du-tip p{margin:0;font:400 13.5px/1.5 var(--d-f)}\
.du-cx{width:100%;min-width:0}\
.du-cx .tt{display:flex;justify-content:space-between;align-items:baseline;margin:18px 0 12px;font:800 28px/1 var(--d-t);text-transform:uppercase}\
.du-cx .tt small{font:500 10px/1 var(--d-m);letter-spacing:.12em;color:var(--d-gris)}\
.du-cx .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\
.du-cx .gr a{display:block;text-decoration:none;color:var(--d-carbon)}\
.du-cx .gr img{width:100%;aspect-ratio:1/1;object-fit:cover;background:var(--d-crudo);border-radius:8px}\
.du-cx .gr b{display:block;font:700 16px/1 var(--d-t);text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:8px 2px 4px}\
.du-cx .gr i{display:block;font:500 11px/1 var(--d-m);font-style:normal;margin:0 2px}\
.du-cb{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:14px 0 18px}\
.du-cb span{display:flex;flex-direction:column;align-items:center;gap:7px;text-align:center;font:500 9.5px/1.3 var(--d-m);letter-spacing:.04em;text-transform:uppercase;padding:12px 6px;border-radius:8px;background:var(--d-crudo);border:1px dashed var(--d-linea)}\
.du-cb .ic{width:22px;height:22px;color:var(--d-suela)}\
.du-toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,30px);opacity:0;z-index:100002;background:var(--d-carbon);color:var(--d-crudo);padding:14px 20px;border-radius:6px;font:700 16px/1 var(--d-t);letter-spacing:.08em;text-transform:uppercase;transition:.35s;pointer-events:none;display:flex;gap:10px;align-items:center}.du-toast.on{opacity:1;transform:translate(-50%,0)}\
.du-toast .ic{color:var(--d-miel)}\
/* ===== tienda completa: Brasilia con la estética del taller ===== */\
html body .js-adbar{background:var(--d-carbon)!important}\
html body .js-head-main,html body .head-main,html body header,html body .head-container{background:var(--d-lino)!important}\
html body .search-input,html body .js-search-input{background:var(--d-crudo)!important;border-color:var(--d-linea)!important;border-radius:6px 0 0 6px!important;font-family:var(--d-f)!important}\
html body .search-input-submit,html body .js-search-form button{background:var(--d-carbon)!important;color:var(--d-crudo)!important;border-radius:0 6px 6px 0!important}\
html body .search-input-submit svg,html body .js-search-form button svg{fill:var(--d-crudo)!important}\
html body .js-product-name,html body .page-header h1,html body h1.h2,html body .section-title{font:800 44px/.92 var(--d-t)!important;text-transform:uppercase!important;letter-spacing:0!important;color:var(--d-carbon)!important}\
html body .btn-primary,html body .js-addtocart,html body .js-ajax-cart-submit input,html body .btn-add-to-cart,html body #related-products-notification .btn,html body .js-fixed-product-add-to-cart{background:var(--d-suela)!important;border-color:var(--d-suela)!important;color:#fff!important;border-radius:6px!important;font-family:var(--d-t)!important;font-weight:700!important;letter-spacing:.08em!important;text-transform:uppercase!important;font-size:19px!important;min-height:52px}\
html body .btn-secondary{border-radius:6px!important}\
html body .item-name,html body .js-item-name{font:700 21px/1 var(--d-t)!important;text-transform:uppercase!important;color:var(--d-carbon)!important;letter-spacing:0!important}\
html body .item-price,html body .js-price-display{font-family:var(--d-f)!important;font-weight:700!important;color:var(--d-carbon)!important}\
html body .item-image,html body .js-item-image{border-radius:10px;overflow:hidden}\
html body [class*=installment] span,html body .text-accent,html body .js-installment-price,html body [class*=price-with-discount],html body .payment-discount-price-container *{color:var(--d-suela)!important}\
html body #price_display{font:800 46px/1 var(--d-t)!important;color:var(--d-carbon)!important}\
html body select,html body .form-select,html body .form-control,html body .js-quantity input{border-radius:6px!important;border-color:var(--d-linea)!important;background-color:var(--d-crudo)!important;font-family:var(--d-f)!important}\
html body .btn-variant{border-radius:6px!important;font-family:var(--d-m)!important;font-size:11px!important;text-transform:uppercase}\
html body .btn-variant.selected{border-color:var(--d-carbon)!important;box-shadow:0 0 0 1px var(--d-carbon)!important}\
html body .breadcrumbs,html body .breadcrumbs a{font:500 10.5px/1.5 var(--d-m)!important;letter-spacing:.08em;text-transform:uppercase;color:var(--d-gris)!important}\
html body #modal-cart,html body #modal-cart .modal-content,html body #modal-cart .modal-body,html body #modal-cart .modal-header,html body #modal-cart .modal-footer,html body #related-products-notification,html body #related-products-notification .modal-header,html body #related-products-notification .modal-body{background:var(--d-lino)!important}\
html body #related-products-notification .modal-header{font:800 24px/1 var(--d-t)!important;text-transform:uppercase}\
html body #related-products-notification .products-section-title,html body #modal-cart .modal-header{font-family:var(--d-t)!important;font-weight:800!important;text-transform:uppercase!important;letter-spacing:.02em}\
html body [data-store=footer],html body footer{background:var(--d-carbon)!important;color:var(--d-crudo)!important}\
html body [data-store=footer] *:not(img):not(svg):not(path):not(.nvx-fm *){color:var(--d-crudo)!important;border-color:#3a322b!important}\
html body footer>div,html body footer [class*=legal],html body footer [class*=copyright],html body [data-store=footer] [class*=legal]{background:var(--d-carbon)!important}\
html body [data-store=footer] input,html body [data-store=footer] select{background:transparent!important}\
html body .js-notification-cookie-banner,html body .js-notification-cookie-private{background:var(--d-carbon)!important;border-radius:8px}\
html body .js-notification-cookie-banner *,html body .js-notification-cookie-private *{color:var(--d-crudo)!important}\
html body a.btn-whatsapp{background:var(--d-carbon)!important;border-radius:50%!important;box-shadow:0 0 0 1.5px var(--d-suela),0 10px 24px -8px rgba(0,0,0,.5)!important}\
html body a.btn-whatsapp svg,html body a.btn-whatsapp path{fill:var(--d-crudo)!important}\
html body #modal-cart .du-tip,html body .du-gar{background-color:#2b1d15!important}\
html body #wigy-action-bar{background:var(--d-carbon)!important}\
html body #wigy-action-bar .wigy-boton{background:var(--d-suela)!important;border-color:var(--d-suela)!important;border-radius:6px!important}\
html body #wigy-action-bar .wigy-boton-texto{font:700 20px/1 var(--d-t)!important;letter-spacing:.08em!important;text-transform:uppercase!important;color:#fff!important}\
html body.template-home .js-home-sections-container>*:not(.du-home){display:none!important}\
";
  var st = document.createElement('style'); st.id = 'du-css'; st.textContent = css; document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function vid(n, extra) { return '<video data-auto muted playsinline loop preload="metadata" poster="' + M + n + '.jpg" ' + (extra || '') + '><source src="' + M + n + '.mp4" type="video/mp4"></video>'; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function revelar(root) {
    var els = $$('.rv', root);
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }
  function videosVisibles(root) {
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { var v = e.target; if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }, { threshold: .25 });
    $$('video[data-auto]', root).forEach(function (v) { io.observe(v); });
  }
  function hashTxt(t) { var x = 0; for (var i = 0; i < t.length; i++) x = (x * 31 + t.charCodeAt(i)) >>> 0; return x; }
  function rotar(a, k) { k = k % a.length; return a.slice(k).concat(a.slice(0, k)); }
  function imgGrande(u) { return u ? u.replace(/^\/\//, 'https://').replace(/-\d+-\d+\.(webp|jpg|jpeg|png)$/, '-640-0.$1') : ''; }

  // ---------- productos en vivo ----------
  var cache = {};
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), vistos = {};
      return $$('.js-item-product', doc).map(function (it) {
        var a = $('a[href*="/productos/"]', it), img = $('img', it), v = {};
        try { var vv = JSON.parse(it.getAttribute('data-variants') || '[]'); v = vv.filter(function (x) { return x.available; })[0] || vv[0] || {}; } catch (e) {}
        var ss = img ? (img.getAttribute('data-srcset') || img.getAttribute('srcset') || img.getAttribute('data-src') || img.getAttribute('src') || '') : '';
        var m = ss.match(/(\/\/[^\s,]+?\.(?:webp|jpg|jpeg|png))/);
        var src = m ? 'https:' + m[1].replace(/-\d+-0\.(webp|jpg|jpeg|png)$/, '-640-0.$1') : '';
        var pd = $('.js-price-display', it) || $('.item-price', it);
        var pdTxt = pd ? pd.textContent.trim().replace(/,00$/, '') : '';
        var pdNum = pdTxt ? parseFloat(pdTxt.replace(/[^\d,]/g, '').replace(',', '.')) || 0 : 0;
        if (!v.price_number && pdNum) { v.price_number = pdNum; v.price_short = pdTxt; }
        var nm = (a && (a.getAttribute('title') || a.getAttribute('aria-label'))) || (($('.js-item-name, .item-name', it) || {}).textContent || '').trim();
        var hay = v.available !== false && !/sin stock/i.test(it.textContent);
        return { url: a ? a.getAttribute('href').split('?')[0] : '#', nombre: nm.trim(), img: src, precio: v.price_number || 0, antes: v.compare_at_price_number || 0,
          precioTxt: (v.price_short || '').replace(/,00$/, ''), antesTxt: (v.compare_at_price_short || '').replace(/,00$/, ''), hay: hay };
      }).filter(function (p) { if (!p.img || !p.nombre || vistos[p.url]) return false; vistos[p.url] = 1; return true; });
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function pTxt(p) { return p.precioTxt || plata(p.precio); }
  function transf(p) { return p.precio ? plata(p.precio * 0.85) + ' con transferencia' : ''; }
  function tarjeta(p) {
    return '<a class="du-pc" href="' + p.url + '"><span class="ft">' + (!p.hay ? '<span class="no">Sin stock</span>' : '') + '<span class="tg">' + pTxt(p) + '</span><img loading="lazy" src="' + p.img + '" alt=""></span>' +
      '<span class="nm">' + esc(p.nombre) + '</span>' +
      (p.hay ? '<span class="tr">' + transf(p) + (p.antes > p.precio && p.precio ? '<span class="an">' + p.antesTxt + '</span>' : '') + '</span>' : '') + '</a>';
  }
  function llenarRail(rail, ruta, n) {
    rail.innerHTML = '<span class="du-sk"></span><span class="du-sk"></span>';
    traer(ruta).then(function (ps) {
      ps = ps.filter(function (p) { return p.hay; }).concat(ps.filter(function (p) { return !p.hay; })).slice(0, n || 10);
      if (!ps.length) { var s = rail.closest('section'); if (s) s.style.display = 'none'; return; }
      rail.innerHTML = ps.map(tarjeta).join('');
    });
  }

  // ---------- probador de colores (variantes reales de la Everest) ----------
  function probador(sec) {
    fetch(EVEREST, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html');
      var el = $('[data-variants]', doc), vs = [];
      try { vs = JSON.parse(el.getAttribute('data-variants')); } catch (e) {}
      vs = vs.filter(function (v) { return v.image_url && v.option0; });
      if (!vs.length) { sec.style.display = 'none'; return; }
      var es = $('.es img', sec), lb = $('.es .lb', sec), sw = $('.sw', sec), dt = $('.dt', sec), bt = $('.bt', sec);
      sw.innerHTML = vs.map(function (v, i) {
        return '<button data-i="' + i + '" class="' + (v.available ? '' : 'ag') + '" aria-label="' + esc(v.option0) + '" style="background-image:url(' + imgGrande(v.image_url) + ')"></button>';
      }).join('');
      vs.forEach(function (v) { var im = new Image(); im.src = imgGrande(v.image_url); });
      function elegir(i) {
        var v = vs[i];
        $$('button', sw).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-i') === i); });
        es.classList.add('fd');
        setTimeout(function () { es.src = imgGrande(v.image_url); es.classList.remove('fd'); }, 180);
        lb.innerHTML = 'Everest · <b>' + esc(v.option0) + '</b>';
        dt.innerHTML = esc(v.option0) + '<small>' + (v.available ? (v.price_short || '').replace(/,00$/, '') + '<br>' + plata((v.price_number || 0) * 0.85) + ' con transferencia' : 'Sin stock por ahora') + '</small>';
        bt.href = EVEREST + '?variant=' + v.id;
        bt.innerHTML = v.available ? 'Quiero la ' + esc(v.option0) + ' ' + ICO.fl : 'Consultar por este color ' + ICO.fl;
      }
      $$('button', sw).forEach(function (b) { b.onclick = function () { elegir(+b.getAttribute('data-i')); }; });
      elegir(0);
    }).catch(function () { sec.style.display = 'none'; });
  }

  // ---------- reseñas reales (app de reseñas de la tienda) ----------
  function reseñas(cont) {
    var intentos = 0;
    (function buscar() {
      var items = $$('.reviewsapp-highlights-grid-item'), res = [], vistos = {};
      items.forEach(function (it) {
        var g = function (s) { var e = $(s, it); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
        var r = { n: g('.reviewsapp-highlights-author-name'), t: g('.reviewsapp-highlights-title'), x: g('.reviewsapp-highlights-text'), p: g('.reviewsapp-highlights-product') };
        if (r.n && r.x && !vistos[r.x]) { vistos[r.x] = 1; res.push(r); }
      });
      if (!res.length) { if (++intentos < 24) return setTimeout(buscar, 500); var s = cont.closest('section'); if (s) s.style.display = 'none'; return; }
      cont.innerHTML = res.map(function (r) {
        return '<div class="cd"><div class="st">' + ICO.estrella + ICO.estrella + ICO.estrella + ICO.estrella + ICO.estrella + '</div><b>' + esc(r.t || '¡Excelente!') + '</b><p>' + esc(r.x) + '</p>' +
          '<div class="pi"><i>' + esc(r.n) + '</i><span>' + esc(r.p) + '</span></div></div>';
      }).join('');
    })();
  }
  function marcas(cont) {
    var ims = $$('[data-store="home-brands"] img').map(function (i) {
      var s = i.getAttribute('data-srcset') || i.getAttribute('srcset') || i.getAttribute('data-src') || i.getAttribute('src') || '';
      var m = s.match(/(\/\/[^\s,]+?\.(?:webp|jpg|jpeg|png))/); return m ? 'https:' + m[1] : '';
    }).filter(Boolean);
    if (!ims.length) { quitar(cont); return; }
    $('div', cont).innerHTML = ims.slice(0, 6).map(function (u) { return '<span><img src="' + u + '" alt="" loading="lazy"></span>'; }).join('');
  }

  // ---------- portada ----------
  var SECC = [
    ['Maletines', '/maletines/', 'Para la oficina y el viaje'],
    ['Billeteras', '/billeteras-portatarjetas/', 'Billeteras y portatarjetas'],
    ['Materos', '/bolsos-materos-y-yerberas/', 'Bolsos materos y yerberas'],
    ['Neceseres', '/neceseres-y-bolsos/', 'Neceseres y bolsos'],
    ['Anteojos', '/estuches-de-anteojos/', 'Estuches de cuero'],
    ['Heavy Duty', '/heavy-duty/', 'Para el uso más exigente'],
    ['Accesorios', '/accesorios/', 'Los detalles de todos los días'],
    ['Cuidados', '/cuidados/', 'Para que tu cuero dure']
  ];
  var FAQ = [
    { t: 'Garantía', v: 'v06', ic: 'escudo', b: 'Garantía de por vida', p: 'Cada Dupan está hecho íntegramente por manos artesanas, atentas a cada detalle. Por eso te damos garantía real, de por vida y sin costo alguno.' },
    { t: 'Empaque', v: 'v07', ic: 'regalo', b: 'Listo para regalar', p: 'Para vos o para alguien más: todos los accesorios salen con su packaging, preparados para regalar.' },
    { t: 'Cuero', v: 'v08', ic: 'mano', b: 'Cuero de verdad', p: 'Trabajamos cuero vacuno flor, el más resistente y el que más tiempo dura. Cuando comprás Dupan, comprás calidad.' }
  ];
  var CINTA = ['3 cuotas <em>sin interés</em>', '15% off <em>con transferencia</em>', 'Garantía <em>de por vida</em>', 'Envíos <em>a todo el país</em>', 'Hecho a mano <em>en Argentina</em>'];

  function portada() {
    var cont = $('.js-home-sections-container');
    if (!cont || $('.du-home')) return;
    var ci = CINTA.concat(CINTA, CINTA).map(function (t) { return '<span>' + t + '</span>'; }).join('');
    var nodo = h('<div class="du du-home">' +
      '<section class="du-hero">' + vid('v01', 'autoplay') +
        '<div class="sup"><span>Dupan Original</span><span>Cuero vacuno</span></div>' +
        '<div class="du-et"><b>+10</b><span>años haciendo cuero a mano</span></div>' +
        '<div class="tx"><h1>Cuero<br><em>de verdad.</em></h1>' +
        '<p>Accesorios de cuero prácticos, cómodos y elegantes. Diseños propios, fabricados a mano en Argentina.</p>' +
        '<div class="bts"><a class="bt" href="/productos/">Ver todo</a><a class="bt ln" href="/top-ventas/">Top ventas</a></div></div>' +
      '</section>' +
      '<div class="du-cinta"><div>' + ci + '</div></div>' +
      '<section class="sec" style="padding-top:46px"><div class="rv"><div class="nr"><b>N.º 01</b> El taller</div><h2>Elegí qué<br><em>llevar.</em></h2></div><div style="height:24px"></div>' +
        '<div class="du-idx rv">' + SECC.map(function (c, i) { return '<a href="' + c[1] + '" data-r="' + c[1] + '"><i>' + (i < 9 ? '0' : '') + (i + 1) + '</i><img alt="" loading="lazy"><span><b>' + c[0] + '</b><small>' + c[2] + '</small></span>' + ICO.fl + '</a>'; }).join('') + '</div></section>' +
      '<section class="sec" style="padding-top:6px"><div class="rv"><div class="nr"><b>N.º 02</b> Top ventas</div><h2>Los que<br><em>más salen.</em></h2></div><div style="height:24px"></div><div class="du-rail rv" data-rail="/top-ventas/"></div></section>' +
      '<section class="sec du-col"><div class="rv"><div class="nr"><b>N.º 03</b> Billetera Everest</div><h2>Elegí tu<br><em>color.</em></h2></div><div style="height:22px"></div>' +
        '<div class="es pes os rv"><img alt="Billetera Everest"><span class="lb"></span></div>' +
        '<div class="sw rv"></div><div class="dt rv"></div>' +
        '<p class="rv">Compacta y delgada: lleva hasta 10 tarjetas y 15 billetes doblados a la mitad, con cierre de solapa.</p>' +
        '<a class="bt cb rv" href="' + EVEREST + '">Ver la Everest</a></section>' +
      '<section class="sec du-flor cuero"><div class="rv"><div class="nr"><b>N.º 04</b> El material</div><h2>Se nota<br><em>cuando es</em><br>de verdad.</h2>' +
        '<p class="ld">El cuero vacuno flor es el más resistente y el que más tiempo dura. Con el uso no se gasta: toma carácter.</p></div>' +
        '<div class="md rv"><figure>' + vid('v09') + '</figure><figure><img src="' + M + 'f07.jpg" alt="" loading="lazy"></figure></div>' +
        '<ol class="rv"><li><span><b>Cuero vacuno flor</b>La capa más noble del cuero, elegida por su resistencia y su tacto.</span></li><li><span><b>Hecho a mano</b>Diseños propios, fabricados a mano en Argentina desde hace más de 10 años.</span></li><li><span><b>Garantía de por vida</b>Garantía real, sin costo alguno.</span></li></ol></section>' +
      '<section class="sec du-mat"><div class="rv"><div class="nr"><b>N.º 05</b> Bolso matero</div><h2>Para el<br><em>mate.</em></h2></div><div style="height:22px"></div>' +
        '<div class="vd pes rv">' + vid('v03') + '<div class="q">La matera que no sabías que necesitabas.<small>Hecha completamente a mano en cuero de verdad. 100% argentina.</small></div></div>' +
        '<div style="height:24px"></div><div class="du-rail rv" data-rail="/bolsos-materos-y-yerberas/" data-n="8"></div></section>' +
      '<section class="sec du-faq" style="padding-top:10px"><div class="rv"><div class="nr"><b>N.º 06</b> Preguntas frecuentes</div><h2>Lo que más<br><em>nos preguntan.</em></h2></div><div style="height:22px"></div>' +
        '<div class="tb rv">' + FAQ.map(function (f, i) { return '<button data-i="' + i + '"' + (i ? '' : ' class="on"') + '>' + f.t + '</button>'; }).join('') + '</div>' +
        '<div class="pn rv"><figure>' + vid(FAQ[0].v) + '</figure><div class="rs"></div></div></section>' +
      '<section class="sec du-emp"><div class="rv"><div class="nr"><b>N.º 07</b> Regalos empresariales</div><h2>Regalá algo<br><em>que dure.</em></h2>' +
        '<p class="ld">Universal Studios confió en nosotros para sus regalos empresariales. Algo que no termine olvidado en un cajón: 100% cuero, diseños propios.</p></div>' +
        '<div class="vv rv"><figure>' + vid('v05') + '</figure><figure>' + vid('v04') + '</figure></div>' +
        '<div class="lg rv"><small>Ellos valoran la calidad</small><div></div></div>' +
        '<div class="bts rv"><a class="bt" href="/regalos-empresariales-dupan/">Regalos para tu empresa</a><a class="bt ln" href="' + wa('Hola Dupan! Quería consultar por regalos empresariales.') + '" target="_blank" rel="noopener">' + ICO.wa + ' Pedí tu presupuesto</a></div>' +
        '<a class="may rv" href="/venta-mayorista/">' + ICO.caja + '<span><b>Venta mayorista</b>¿Tenés un local? Conocé las condiciones para revender Dupan.</span>' + ICO.fl + '</a></section>' +
      '<section class="sec du-res"><div class="rv"><div class="nr"><b>N.º 08</b> Reseñas de clientes</div><h2>Lo dicen<br><em>ellos.</em></h2></div><div style="height:24px"></div><div class="tr"></div></section>' +
      '<section class="sec" style="padding-top:0"><div class="du-ben rv">' +
        '<div>' + ICO.escudo + '<b>Garantía de por vida</b><span>Garantía real, sin costo alguno.</span></div>' +
        '<div>' + ICO.tarjeta + '<b>3 cuotas sin interés</b><span>En compras desde $75.000.</span></div>' +
        '<div>' + ICO.banco + '<b>15% off</b><span>Pagando con transferencia.</span></div>' +
        '<div>' + ICO.camion + '<b>Envíos al país</b><span>A domicilio o a sucursal, a cualquier rincón.</span></div>' +
      '</div></section>' +
      '<section class="sec du-ig" style="padding-top:6px"><div class="us rv"><i></i><div><b>@dupancases</b><span>90,9 mil seguidores</span></div><a class="bt cb" href="' + IG + '" target="_blank" rel="noopener">Seguir</a></div>' +
        '<div class="g3 rv">' + ['f02', 'f08', 'f10', 'f03', 'f09', 'f04'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener"><img loading="lazy" src="' + M + f + '.jpg" alt=""></a>'; }).join('') + '</div></section>' +
      '<section class="du-fin">' + vid('v02') + '<div class="tx rv"><img src="' + M + 'logo-hueso.png" alt="Dupan"><h2>Hecho<br><em>para durar.</em></h2><p>Accesorios de cuero hechos a mano en Argentina, con garantía de por vida.</p><a class="bt" href="/productos/">Ver toda la tienda</a></div></section>' +
    '</div>');
    cont.insertBefore(nodo, cont.firstChild);
    $$('.du-idx a', nodo).forEach(function (a) { traer(a.getAttribute('data-r')).then(function (ps) { var p = ps.filter(function (x) { return x.hay; })[0] || ps[0]; if (p) $('img', a).src = p.img; else a.style.display = 'none'; }); });
    $$('[data-rail]', nodo).forEach(function (r) { llenarRail(r, r.getAttribute('data-rail'), +r.getAttribute('data-n') || 10); });
    probador($('.du-col', nodo));
    var faq = $('.du-faq', nodo);
    function pregunta(i) {
      var f = FAQ[i];
      $$('.tb button', faq).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-i') === i); });
      $('.rs', faq).innerHTML = ICO[f.ic] + '<b>' + f.b + '</b><p>' + f.p + '</p><small>De la serie de @dupancases</small>';
      var v = $('.pn video', faq);
      if (v.getAttribute('data-v') !== f.v) { v.setAttribute('data-v', f.v); v.poster = M + f.v + '.jpg'; v.src = M + f.v + '.mp4'; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    }
    $$('.tb button', faq).forEach(function (b) { b.onclick = function () { pregunta(+b.getAttribute('data-i')); }; });
    pregunta(0);
    reseñas($('.du-res .tr', nodo));
    marcas($('.du-emp .lg', nodo));
    revelar(nodo); videosVisibles(nodo);
  }

  // ---------- categorías ----------
  var BAN = [[/maletin/, 'f04.jpg'], [/billetera|portatarjeta/, 'f08.jpg'], [/mater|yerber/, 'v03.jpg'], [/neceser|bolso/, 'f10.jpg'], [/cuidado/, 'f07.jpg'], [/regalo/, 'v05.jpg'], [/heavy/, 'f01.jpg'], [/top/, 'f03.jpg']];
  function categoria() {
    if ($('.du-cat')) return;
    var h1 = $('.page-header h1') || $('h1'); if (!h1) return;
    var p = location.pathname.toLowerCase(), b = ['', 'f02.jpg'];
    for (var i = 0; i < BAN.length; i++) if (BAN[i][0].test(p)) { b = BAN[i]; break; }
    var nom = h1.textContent.trim();
    var ban = h('<section class="du du-cat"><img src="' + M + b[1] + '" alt=""><div class="tx"><small>Dupan · Cuero vacuno hecho a mano</small><h2>' + esc(nom) + '</h2></div></section>');
    var ref = h1;
    while (ref.parentElement && ref.parentElement !== body && !ref.parentElement.querySelector('.js-item-product')) ref = ref.parentElement;
    ref.parentNode.insertBefore(ban, ref);
    h1.classList.add('du-h1');
  }

  // ---------- ficha ----------
  var MAT = [
    [/billetera|portatarjeta|everest|arizona/i, ['v02', 'v09'], ['f08', 'f09', 'f06'], 'Para el bolsillo'],
    [/mater|yerber|iber/i, ['v03', 'v10'], ['f02', 'f03', 'f01'], 'Para el mate'],
    [/malet|morral|atenas|tirreno/i, ['v05', 'v04'], ['f01', 'f02', 'f04'], 'Para trabajar'],
    [/neceser|milan|bolso/i, ['v10', 'v07'], ['f10', 'f03', 'f04'], 'Para viajar'],
    [/b[aá]lsamo|cuidado/i, ['v08', 'v09'], ['f07', 'f08', 'f02'], 'Para cuidarlo'],
    [/./, ['v09', 'v10'], ['f02', 'f08', 'f04'], 'Hecho a mano']
  ];
  function ficha() {
    var nm = $('.js-product-name') || $('h1');
    if (!nm || $('.du-px')) return;
    var nombre = nm.textContent.trim(), k = hashTxt(nombre), m;
    for (var i = 0; i < MAT.length; i++) if (MAT[i][0].test(nombre)) { m = MAT[i]; break; }
    var add = $('.js-addtocart');
    if (add && !$('.du-wab')) {
      var pie = add.closest('form') || add.parentNode;
      pie.insertAdjacentElement('afterend', h('<div class="du"><a class="du-wab" href="' + wa('Hola Dupan! Quería consultar por: ' + nombre) + '" target="_blank" rel="noopener">' + ICO.wa + ' Consultar por WhatsApp</a>' +
        '<div class="du-gar cuero">' + ICO.escudo + '<b>Garantía de por vida</b><span>Hecho a mano en Argentina con cuero vacuno. Garantía real, sin costo alguno.</span></div></div>'));
    }
    var vs = rotar(m[1], k), fs = rotar(m[2], k);
    var resto = ['v01', 'v02', 'v03', 'v04', 'v05', 'v09', 'v10'].filter(function (v) { return vs.indexOf(v) < 0; });
    var vb = resto[k % resto.length];
    var bloque = h('<section class="du du-px">' +
      '<div class="nr rv"><b>Dupan</b> Así se usa</div><h2 class="rv">' + m[3] + ',<br><em>hecho a mano.</em></h2>' +
      '<div class="vv rv">' + vs.map(function (v) { return '<figure>' + vid(v) + '</figure>'; }).join('') + '</div>' +
      '<div class="ff rv">' + fs.map(function (f) { return '<img loading="lazy" src="' + M + f + '.jpg" alt="">'; }).join('') + '</div>' +
      '<div class="po rv">' +
        '<div>' + ICO.mano + '<div><b>Hecho a mano</b><span>Diseños propios, fabricados en Argentina con cuero vacuno.</span></div></div>' +
        '<div>' + ICO.escudo + '<div><b>Garantía de por vida</b><span>Garantía real, sin costo alguno.</span></div></div>' +
        '<div>' + ICO.tarjeta + '<div><b>3 cuotas sin interés</b><span>Desde $75.000, o 15% off pagando con transferencia.</span></div></div>' +
        '<div>' + ICO.regalo + '<div><b>Listo para regalar</b><span>Sale con su packaging.</span></div></div>' +
        '<div>' + ICO.camion + '<div><b>Envíos a todo el país</b><span>A domicilio o a sucursal.</span></div></div>' +
      '</div>' +
      '<div class="ban">' + vid(vb) + '<div><h3>Hecho<br><em>para durar.</em></h3><a class="bt" href="/productos/">Seguir comprando</a></div></div>' +
    '</section>');
    var ref = $('[data-store="related-products"]');
    var sec = ref && (ref.closest('section') || ref);
    if (sec && sec.parentNode) sec.parentNode.insertBefore(bloque, sec); else { var f = $('[data-store=footer]') || $('footer'); f.parentNode.insertBefore(bloque, f); }
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  var TIPS = [
    [/b[aá]lsamo|cuidado/i, 'Pasá el bálsamo con un paño suave y dejalo absorber: tu cuero va a durar todavía más.', '/billeteras-portatarjetas/', 'Sumale algo'],
    [/malet|morral|mater|neceser|bolso/i, 'Completá el set con una billetera o un portatarjetas del mismo cuero.', '/billeteras-portatarjetas/', 'Completá el set'],
    [/./, 'Para que tu cuero dure todavía más, sumale algo de nuestra línea de cuidados.', '/cuidados/', 'Para cuidarlo']
  ];
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent, 10) || 0 : 0; }
  function tip() {
    var modal = $('#modal-cart'); if (!modal) return;
    var lista = $('.js-ajax-cart-list', modal), viejo = $('.du-tip', modal);
    if (!lista || !cantidad()) { quitar(viejo); quitar($('.du-cx', modal)); return; }
    var txt = lista.textContent, t;
    for (var i = 0; i < TIPS.length; i++) if (TIPS[i][0].test(txt)) { t = TIPS[i]; break; }
    if (viejo && viejo.getAttribute('data-t') === t[1]) return;
    quitar(viejo); quitar($('.du-cx', modal));
    var el = h('<div class="du du-tip cuero">' + ICO.mano + '<div><small>Consejo del taller</small><p>' + t[1] + '</p></div></div>');
    el.setAttribute('data-t', t[1]);
    lista.insertAdjacentElement('afterend', el);
    var cx = h('<div class="du du-cx"><div class="tt">' + t[3] + ' <small>Sugerido</small></div><div class="gr"></div></div>');
    el.insertAdjacentElement('afterend', cx);
    Promise.all([traer(t[2]), traer('/top-ventas/')]).then(function (rr) {
      var txtU = txt.toUpperCase(), ps = rr[0].concat(rr[1]), vistos = {};
      ps = ps.filter(function (p) { if (vistos[p.url]) return false; vistos[p.url] = 1; return true; });
      ps = ps.filter(function (p) { return p.hay && txtU.indexOf(p.nombre.toUpperCase()) < 0; }).slice(0, 3);
      if (!ps.length) return quitar(cx);
      $('.gr', cx).innerHTML = ps.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(p.nombre) + '</b><i>' + pTxt(p) + '</i></a>'; }).join('');
    });
    if (!$('.du-cb', modal)) {
      var tot = $('.cart-totals-container', modal) || $('[data-store="cart-subtotal"]', modal) || $('.js-ajax-cart-submit', modal);
      if (tot) tot.parentNode.insertBefore(h('<div class="du du-cb"><span>' + ICO.escudo + 'Garantía de por vida</span><span>' + ICO.banco + '15% off transferencia</span><span>' + ICO.regalo + 'Listo para regalar</span></div>'), tot);
    }
  }
  function carrito() {
    if ($('.du-toast')) return;
    var toast = h('<div class="du du-toast">' + ICO.mano + 'Agregado al carrito</div>');
    body.appendChild(toast);
    var w = $('.js-cart-widget-amount');
    if (w && 'MutationObserver' in window) {
      var antes = cantidad();
      new MutationObserver(function () {
        var n = cantidad();
        if (n > antes) { toast.classList.add('on'); setTimeout(function () { toast.classList.remove('on'); }, 1800); }
        antes = n; setTimeout(tip, 600);
      }).observe(w, { childList: true, characterData: true, subtree: true });
    }
    tip();
    setInterval(function () { var m = $('#modal-cart'); if (m && m.offsetParent !== null) tip(); }, 1500);
  }

  // ---------- comunes ----------
  function intro() {
    if (T !== 'home' || sessionStorage.getItem('duIntro')) return;
    sessionStorage.setItem('duIntro', '1');
    var el = h('<div class="du du-intro cuero"><div class="pl"><img src="' + M + 'logo-hueso.png" alt="Dupan"></div><small>Hecho a mano en Argentina</small></div>');
    body.appendChild(el);
    setTimeout(function () { el.classList.add('fuera'); setTimeout(function () { quitar(el); }, 800); }, 2500);
  }
  function firma() {
    if (window.__nvxFirma || $('script[src*="nevux.ar/firma.js"]')) return;
    var sc = document.createElement('script'); sc.src = 'https://nevux.ar/firma.js'; sc.defer = true; document.head.appendChild(sc);
  }
  function waTema() {
    var b = $('a.btn-whatsapp');
    if (b && T === 'product') { var n = $('.js-product-name'); if (n) b.href = wa('Hola Dupan! Quería consultar por: ' + n.textContent.trim()); }
  }

  function iniciar() {
    intro();
    if (T === 'home') portada();
    if (T === 'category' || T === 'search') categoria();
    if (T === 'product') ficha();
    carrito(); waTema(); firma();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
