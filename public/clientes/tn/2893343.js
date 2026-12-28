/* Nevux · Anto Racca Bags (antoraccabags.com.ar · Tiendanube, plantilla Rio)
   Estilo "Estudio": hueso, negro, cuero chocolate y camel, con costuras y el bajo relieve de las iniciales.
   Reels y fotos de @antoraccabags; productos, precios y reseñas de la propia tienda. */
(function () {
  if (window.__nvxAntoRacca) return;
  window.__nvxAntoRacca = 1;

  var M = 'https://nevux.ar/clientes/antoracca/';
  var WA = '543412816719';
  var IG = 'https://www.instagram.com/antoraccabags/';
  var DIR = 'Corrientes 653, piso 6 · Rosario';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    fl: '<svg viewBox="0 0 24 24" class="ic"><path d="M4 12h15M14 7l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    x: '<svg viewBox="0 0 24 24" class="ic"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.6"/></svg>',
    play: '<svg viewBox="0 0 24 24" class="ic"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
    wa: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
    tarjeta: '<svg viewBox="0 0 24 24" class="ic"><rect x="2.5" y="5" width="19" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M2.5 9.5h19M6 15h4" stroke="currentColor" stroke-width="1.3"/></svg>',
    banco: '<svg viewBox="0 0 24 24" class="ic"><path d="M3 9l9-5 9 5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
    mundo: '<svg viewBox="0 0 24 24" class="ic"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M3.5 12h17M12 3.5c2.6 2.4 2.6 14.6 0 17M12 3.5c-2.6 2.4-2.6 14.6 0 17" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>',
    aguja: '<svg viewBox="0 0 24 24" class="ic"><path d="M4 20L18.5 5.5a2 2 0 0 1 2.8 0v0a2 2 0 0 1 0 2.8L6.8 22.8M15 9c-4-3-9-2-10 2" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
    pin: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 21s7-6.3 7-12a7 7 0 1 0-14 0c0 5.7 7 12 7 12z" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="12" cy="9" r="2.4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>',
    caja: '<svg viewBox="0 0 24 24" class="ic"><path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',
    estrella: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8L3.6 9.6l5.8-.8z" fill="currentColor"/></svg>',
    bolsa: '<svg viewBox="0 0 24 24" class="ic"><path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@300;400;500;600;700&display=swap');\
:root{--a-hueso:#f2eee8;--a-papel:#faf8f4;--a-arena:#e6dfd4;--a-negro:#121110;--a-cuero:#4b2e22;--a-camel:#a8774f;--a-bordo:#6e1f2c;--a-gris:#8c857c;--a-linea:rgba(18,17,16,.12);--a-s:'Instrument Serif',Georgia,serif;--a-f:'Manrope',system-ui,sans-serif}\
html body{background:var(--a-hueso)!important;color:var(--a-negro);font-family:var(--a-f)!important}\
.ar,.ar *{box-sizing:border-box}.ar{font-family:var(--a-f);color:var(--a-negro);-webkit-font-smoothing:antialiased}\
.ar .ic{width:18px;height:18px;flex:none;display:inline-block;vertical-align:middle}\
.ar h2,.ar h3,.ar h4,.ar h5{font:400 clamp(42px,12.5vw,76px)/.92 var(--a-s)!important;letter-spacing:-.02em;margin:0;text-transform:none!important}\
.ar h2 em,.ar h3 em{font-style:italic;color:var(--a-camel)}\
.ar .eb{display:inline-flex;align-items:center;gap:10px;font:600 10px/1 var(--a-f);letter-spacing:.24em;text-transform:uppercase;color:var(--a-cuero);margin:0 0 16px}\
.ar .eb i{font-style:normal;color:var(--a-camel)}\
.ar .sec{padding:64px 20px}\
.ar .hd{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:26px}\
.ar .hd a{font:600 10px/1 var(--a-f);letter-spacing:.2em;text-transform:uppercase;color:inherit;text-decoration:none;padding:9px 0;border-bottom:1px dashed currentColor;white-space:nowrap}\
.ar .rv{opacity:0;transform:translateY(22px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}.ar .rv.in{opacity:1;transform:none}\
.ar video,.ar img{display:block;max-width:100%}\
.ar .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 24px;border-radius:999px;background:var(--a-negro);color:var(--a-hueso);font:600 11px/1 var(--a-f);letter-spacing:.16em;text-transform:uppercase;text-decoration:none;border:1px solid var(--a-negro);transition:.3s;cursor:pointer}\
.ar .bt.cl{background:transparent;color:inherit;border-color:currentColor}\
.ar .bt.hu{background:var(--a-hueso);color:var(--a-negro);border-color:var(--a-hueso)}\
.ar .bt .ic{width:16px;height:16px}\
.ar .cos{position:relative}.ar .cos:before{content:'';position:absolute;inset:8px;border:1px dashed rgba(242,238,232,.55);border-radius:inherit;pointer-events:none;z-index:3}\
.ar .cos.os:before{border-color:rgba(18,17,16,.22)}\
/* intro: sello AR en bajo relieve */\
.ar-intro{position:fixed;inset:0;z-index:100000;background:radial-gradient(120% 90% at 50% 40%,#5a3828,#2a1912 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;transition:opacity .9s,visibility .9s}\
.ar-intro.fuera{opacity:0;visibility:hidden}\
.ar-intro .sello{position:relative;width:150px;height:150px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px dashed rgba(232,207,180,.45)}\
.ar-intro .sello b{font:400 76px/1 var(--a-s);color:#3d2419;letter-spacing:-.04em;text-shadow:1px 1px 1px rgba(255,220,190,.28),-1px -1px 1px rgba(0,0,0,.55);transform:scale(1.25);opacity:0;animation:arSello .7s cubic-bezier(.3,1.6,.5,1) .35s forwards}\
.ar-intro img{width:220px;opacity:0;animation:arFade .8s ease 1.15s forwards}\
@keyframes arSello{to{opacity:1;transform:scale(1)}}@keyframes arFade{to{opacity:1}}\
/* portada */\
.ar-hero{position:relative;height:calc(100svh - 150px);min-height:600px;overflow:hidden;background:var(--a-negro);color:var(--a-hueso);border-radius:0 0 28px 28px}\
.ar-hero video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.ar-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,12,9,.35),rgba(18,12,9,0) 30%,rgba(18,12,9,.2) 55%,rgba(18,12,9,.9))}\
.ar-hero .tx{position:absolute;left:24px;right:24px;bottom:38px;z-index:4}\
.ar-hero .tg{display:inline-flex;align-items:center;gap:8px;font:600 10px/1 var(--a-f);letter-spacing:.24em;text-transform:uppercase;padding:9px 14px;border:1px dashed rgba(242,238,232,.6);border-radius:999px;margin-bottom:20px}\
.ar-hero h1{font:400 clamp(66px,20vw,130px)/.84 var(--a-s)!important;margin:0 0 16px!important;color:var(--a-hueso)!important;letter-spacing:-.03em!important;text-transform:none!important}\
.ar-hero h1 em{font-style:italic;color:#e3c3a0}\
.ar-hero p{font:300 15px/1.55 var(--a-f);margin:0 0 24px;max-width:300px;color:#eadfd3}\
.ar-hero .bts{display:flex;gap:8px}.ar-hero .bt{flex:1;padding:0 12px}\
.ar-cinta{overflow:hidden;white-space:nowrap;padding:16px 0;border-bottom:1px dashed var(--a-linea)}\
.ar-cinta div{display:inline-flex;animation:arCinta 34s linear infinite}\
.ar-cinta span{display:inline-flex;align-items:center;gap:18px;padding:0 9px;font:400 22px/1 var(--a-s)}\
.ar-cinta span:after{content:'✳';font-size:12px;color:var(--a-camel)}\
.ar-cinta em{font-style:italic;color:var(--a-cuero)}\
@keyframes arCinta{to{transform:translateX(-50%)}}\
/* destacadas */\
.ar-dest{display:flex;gap:16px;overflow-x:auto;padding:24px 20px 4px;scrollbar-width:none}.ar-dest::-webkit-scrollbar{display:none}\
.ar-dest button{flex:none;background:none;border:0;padding:0;display:flex;flex-direction:column;align-items:center;gap:9px;cursor:pointer;color:var(--a-negro)}\
.ar-dest .ar2{width:76px;height:76px;border-radius:50%;padding:3px;border:1.5px dashed var(--a-camel)}\
.ar-dest .ar2 i{display:block;width:100%;height:100%;border-radius:50%;overflow:hidden;background:var(--a-arena)}\
.ar-dest .ar2 img{width:100%;height:100%;object-fit:cover}\
.ar-dest small{font:600 10.5px/1 var(--a-f);letter-spacing:.02em}\
.ar-sv{position:fixed;inset:0;z-index:100001;background:#000;display:none;color:#fff}.ar-sv.on{display:block}\
.ar-sv .md{position:absolute;inset:0}.ar-sv .md img,.ar-sv .md video{width:100%;height:100%;object-fit:cover}\
.ar-sv .md:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.5),transparent 22%,transparent 50%,rgba(0,0,0,.88));pointer-events:none}\
.ar-sv .bars{position:absolute;top:10px;left:10px;right:10px;display:flex;gap:4px;z-index:3}.ar-sv .bars i{flex:1;height:2px;background:rgba(255,255,255,.3);overflow:hidden;border-radius:2px}.ar-sv .bars b{display:block;height:100%;background:#fff;width:0}\
.ar-sv .top{position:absolute;top:24px;left:14px;right:8px;display:flex;align-items:center;gap:10px;z-index:3;font:600 13px/1 var(--a-f)}\
.ar-sv .top .av{width:32px;height:32px;border-radius:50%;background:var(--a-hueso);display:flex;align-items:center;justify-content:center;font:400 17px/1 var(--a-s);color:var(--a-negro)}\
.ar-sv .top button{margin-left:auto;background:none;border:0;color:#fff;padding:8px}\
.ar-sv .tap{position:absolute;top:80px;bottom:170px;width:40%;z-index:2}.ar-sv .tap.l{left:0}.ar-sv .tap.r{right:0}\
.ar-sv .pie{position:absolute;left:22px;right:22px;bottom:34px;z-index:3}\
.ar-sv .pie h4{font:400 48px/.95 var(--a-s);margin:0 0 10px}.ar-sv .pie p{font:300 14px/1.55 var(--a-f);margin:0 0 20px;opacity:.92}\
.ar-sv .pie .bt{background:var(--a-hueso);color:var(--a-negro);border-color:var(--a-hueso);width:100%}\
/* colecciones */\
.ar-col{display:grid;grid-template-columns:1fr 1fr;gap:10px}\
.ar-col a{position:relative;display:block;aspect-ratio:3/4;overflow:hidden;background:var(--a-arena);border-radius:18px;text-decoration:none;color:var(--a-hueso)}\
.ar-col a:nth-child(1),.ar-col a:nth-child(4){aspect-ratio:3/4.4}\
.ar-col img{width:100%;height:100%;object-fit:cover}\
.ar-col a:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 50%,rgba(18,12,9,.75))}\
.ar-col span{position:absolute;left:16px;right:16px;bottom:14px;z-index:4}\
.ar-col b{display:block;font:400 30px/.95 var(--a-s)}.ar-col small{font:600 9px/1 var(--a-f);letter-spacing:.2em;text-transform:uppercase;opacity:.85}\
/* tarjetas */\
.ar-rail{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -20px;padding:0 20px 8px}.ar-rail::-webkit-scrollbar{display:none}\
.ar-pc{flex:none;width:64vw;max-width:280px;scroll-snap-align:start;text-decoration:none;color:var(--a-negro);display:block}\
.ar-pc .ft{position:relative;display:block;aspect-ratio:4/5;background:var(--a-papel);overflow:hidden;border-radius:18px}\
.ar-pc .ft img{width:100%;height:100%;object-fit:cover}\
.ar-pc .ag{position:absolute;left:10px;top:10px;font:600 9px/1 var(--a-f);letter-spacing:.16em;text-transform:uppercase;background:var(--a-hueso);padding:7px 10px;border-radius:99px}\
.ar-pc .ag.no{background:var(--a-negro);color:var(--a-hueso)}\
.ar-pc .nm{display:block;font:400 24px/1 var(--a-s);margin:13px 2px 7px}\
.ar-pc .pr{display:flex;gap:8px;align-items:baseline;font:600 14px/1 var(--a-f);margin:0 2px}\
.ar-pc .tr{display:block;font:500 11.5px/1.3 var(--a-f);color:var(--a-cuero);margin:6px 2px 0}\
.ar-sk{flex:none;width:64vw;max-width:280px;aspect-ratio:4/5;border-radius:18px;background:linear-gradient(90deg,var(--a-arena),#efe8de,var(--a-arena));background-size:200% 100%;animation:arSk 1.2s infinite}\
@keyframes arSk{to{background-position:-200% 0}}\
/* iniciales */\
.ar-ini{background:var(--a-negro);color:var(--a-hueso);border-radius:28px;margin:0 10px}\
.ar-ini>div:first-child{display:block!important}.ar-ini .eb{color:#e3c3a0}.ar-ini h2{color:var(--a-hueso)}.ar-ini h2 em{color:#e3c3a0}\
.ar-ini p{font:300 15px/1.6 var(--a-f);color:#d9cfc4;margin:18px 0 26px}\
.ar-ini .cuero{position:relative;height:230px;border-radius:22px;overflow:hidden;display:flex;align-items:center;justify-content:center;background:radial-gradient(120% 120% at 30% 20%,#6a4331,#3a2219 60%,#2b1912);box-shadow:inset 0 0 40px rgba(0,0,0,.45)}\
.ar-ini .cuero:before{content:'';position:absolute;inset:12px;border:1.5px dashed rgba(227,195,160,.45);border-radius:14px}\
.ar-ini .cuero:after{content:'';position:absolute;inset:0;opacity:.35;background-image:radial-gradient(rgba(0,0,0,.35) 1px,transparent 1.4px),radial-gradient(rgba(255,220,190,.12) 1px,transparent 1.4px);background-size:5px 5px,7px 7px;background-position:0 0,2px 3px;mix-blend-mode:overlay}\
.ar-ini .cuero b{position:relative;z-index:2;font:400 104px/1 var(--a-s);letter-spacing:.04em;color:#3e2419;text-shadow:1px 1px 1px rgba(255,214,180,.3),-1px -1px 1.5px rgba(0,0,0,.6);transition:transform .25s}\
.ar-ini .cuero b.pum{transform:scale(.94)}\
.ar-ini .in{display:flex;gap:8px;margin:14px 0 0}\
.ar-ini input{flex:1;min-width:0;height:52px;border-radius:999px;border:1px dashed rgba(242,238,232,.5);background:transparent;color:var(--a-hueso);font:500 15px/1 var(--a-f);letter-spacing:.3em;text-transform:uppercase;padding:0 20px;outline:0}\
.ar-ini input::placeholder{letter-spacing:.08em;text-transform:none;color:#9b9188}\
.ar-ini .vv{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:22px}\
.ar-ini .vv figure{margin:0;border-radius:18px;overflow:hidden;aspect-ratio:9/14;background:#000}\
.ar-ini .vv video,.ar-ini .vv img{width:100%;height:100%;object-fit:cover}\
.ar-ini .bt{width:100%;margin-top:22px}\
/* por dentro */\
.ar-den .vd{position:relative;aspect-ratio:4/5;border-radius:24px;overflow:hidden;background:#000}\
.ar-den .vd video{width:100%;height:100%;object-fit:cover}\
.ar-den ol{list-style:none;margin:20px 0 0;padding:0;counter-reset:n}\
.ar-den li{counter-increment:n;display:flex;gap:16px;align-items:baseline;padding:16px 0;border-top:1px dashed var(--a-linea);font:300 14px/1.5 var(--a-f);color:#4a443d}\
.ar-den li:before{content:'0' counter(n);font:400 30px/1 var(--a-s);color:var(--a-camel);min-width:38px}\
.ar-den li b{display:block;font:400 24px/1.05 var(--a-s);color:var(--a-negro);margin-bottom:4px}\
/* pañuelos */\
.ar-pan{background:var(--a-cuero);color:var(--a-hueso);border-radius:28px;margin:0 10px;overflow:hidden}\
.ar-pan .eb{color:#e3c3a0}.ar-pan h2{color:var(--a-hueso)}.ar-pan h2 em{color:#e3c3a0}\
.ar-pan p{font:300 15px/1.6 var(--a-f);color:#e8dbcf;margin:18px 0 24px}\
.ar-pan .vd{margin:0 -20px 28px;height:420px;position:relative;overflow:hidden}\
.ar-pan .vd video{width:100%;height:100%;object-fit:cover}\
.ar-pan .ar-pc{color:var(--a-hueso)}.ar-pan .ar-pc .tr{color:#e3c3a0}\
/* reels */\
.ar-rl{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -20px;padding:0 20px}.ar-rl::-webkit-scrollbar{display:none}\
.ar-rl figure{flex:none;width:58vw;max-width:260px;margin:0;scroll-snap-align:start;position:relative;overflow:hidden;aspect-ratio:9/16;background:#000;border-radius:20px}\
.ar-rl video{width:100%;height:100%;object-fit:cover}\
.ar-rl figcaption{position:absolute;left:0;right:0;bottom:0;padding:60px 16px 16px;background:linear-gradient(transparent,rgba(10,8,6,.85));font:400 23px/1 var(--a-s);color:var(--a-hueso);z-index:4}\
.ar-rl figcaption small{display:flex;align-items:center;gap:6px;font:600 9px/1 var(--a-f);letter-spacing:.2em;text-transform:uppercase;color:#e3c3a0;margin-bottom:8px}\
.ar-rl figcaption small .ic{width:10px;height:10px}\
/* reseñas */\
.ar-res{background:var(--a-papel);border-top:1px dashed var(--a-linea);border-bottom:1px dashed var(--a-linea)}\
.ar-res .st{display:flex;gap:2px;color:var(--a-camel);margin-bottom:14px}.ar-res .st .ic{width:15px;height:15px}\
.ar-res .tr{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -20px;padding:0 20px}.ar-res .tr::-webkit-scrollbar{display:none}\
.ar-res .cd{flex:none;width:78vw;max-width:320px;scroll-snap-align:start;background:var(--a-hueso);border-radius:20px;padding:22px 20px;display:flex;flex-direction:column;justify-content:space-between;min-height:220px}\
.ar-res .cd q{font:400 22px/1.2 var(--a-s);quotes:'“' '”'}\
.ar-res .cd span{display:flex;align-items:center;gap:10px;margin-top:20px;font:600 12px/1 var(--a-f)}\
.ar-res .cd span i{width:32px;height:32px;border-radius:50%;background:var(--a-cuero);color:var(--a-hueso);display:flex;align-items:center;justify-content:center;font:400 16px/1 var(--a-s);font-style:normal}\
.ar-res .cd span small{display:block;font:500 10px/1.2 var(--a-f);color:var(--a-gris);margin-top:3px}\
/* beneficios */\
.ar-ben{display:grid;grid-template-columns:1fr 1fr;gap:10px}\
.ar-ben div{padding:20px 16px;border-radius:20px;background:var(--a-papel);border:1px dashed var(--a-linea)}\
.ar-ben .ic{width:26px;height:26px;color:var(--a-cuero);margin-bottom:16px}\
.ar-ben b{display:block;font:400 25px/1 var(--a-s);margin-bottom:6px}.ar-ben span{font:400 12.5px/1.45 var(--a-f);color:#5f574f}\
/* estudio */\
.ar-est .ph{position:relative;border-radius:24px;overflow:hidden;aspect-ratio:4/5}\
.ar-est .ph img{width:100%;height:100%;object-fit:cover}\
.ar-est .ph .bd{position:absolute;left:14px;right:14px;bottom:14px;z-index:4;background:var(--a-hueso);border-radius:18px;padding:18px}\
.ar-est .ph .bd b{display:block;font:400 30px/1 var(--a-s);margin-bottom:6px}.ar-est .ph .bd span{font:400 13px/1.45 var(--a-f);color:#5f574f}\
.ar-est .bts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.ar-est .bts .bt{padding:0 10px}\
.ar-est .may{display:flex;align-items:center;gap:14px;margin-top:12px;padding:18px;border-radius:20px;border:1px dashed var(--a-linea);text-decoration:none;color:var(--a-negro)}\
.ar-est .may .ic{width:26px;height:26px;color:var(--a-camel)}.ar-est .may b{display:block;font:400 24px/1 var(--a-s)}.ar-est .may span{flex:1;font:400 12.5px/1.4 var(--a-f);color:#5f574f}\
/* ig */\
.ar-ig .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;border-radius:20px;overflow:hidden}\
.ar-ig .g3 a{aspect-ratio:4/5;overflow:hidden;display:block;background:var(--a-arena)}.ar-ig .g3 img{width:100%;height:100%;object-fit:cover}\
.ar-ig .us{display:flex;align-items:center;gap:12px;margin-bottom:20px}\
.ar-ig .us i{width:54px;height:54px;border-radius:50%;background:var(--a-negro);color:var(--a-hueso);display:flex;align-items:center;justify-content:center;font:400 24px/1 var(--a-s);flex:none;font-style:normal;box-shadow:0 0 0 3px var(--a-hueso),0 0 0 4.5px var(--a-camel)}\
.ar-ig .us b{display:block;font:400 24px/1 var(--a-s)}.ar-ig .us span{font:400 12px/1.3 var(--a-f);color:var(--a-gris)}\
.ar-ig .us .bt{margin-left:auto;height:40px;padding:0 16px;font-size:10px}\
/* cierre */\
.ar-fin{position:relative;height:84svh;min-height:540px;overflow:hidden;background:#000;color:var(--a-hueso);display:flex;align-items:flex-end;border-radius:28px 28px 0 0;margin-top:20px}\
.ar-fin video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.9}\
.ar-fin:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 35%,rgba(12,9,7,.9))}\
.ar-fin .tx{position:relative;z-index:4;padding:0 24px 46px;width:100%}\
.ar-fin h2{color:var(--a-hueso);font-size:clamp(72px,22vw,140px)!important;margin-bottom:12px}.ar-fin h2 em{color:#e3c3a0}\
.ar-fin p{font:300 14.5px/1.55 var(--a-f);color:#e2d8ce;margin:0 0 22px;max-width:300px}\
.ar-fin img{width:200px;margin-bottom:26px}\
/* categoría */\
.ar-cat{position:relative;overflow:hidden;background:var(--a-negro);color:var(--a-hueso);height:300px;width:calc(100vw - 20px);margin:6px 0 14px calc(50% - 50vw + 10px);border-radius:24px}\
.ar-cat>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.85}\
.ar-cat:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 30%,rgba(12,9,7,.82))}\
.ar-cat .tx{position:absolute;left:24px;right:24px;bottom:24px;z-index:4}\
.ar-cat small{display:block;font:600 10px/1 var(--a-f);letter-spacing:.24em;text-transform:uppercase;color:#e3c3a0;margin-bottom:10px}\
.ar-cat h2{font-size:clamp(52px,15vw,90px)!important;color:var(--a-hueso)}\
html body h1.ar-h1{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\
/* ficha */\
.ar-px{padding:56px 20px 24px;background:var(--a-negro);color:var(--a-hueso);margin-top:34px;border-radius:28px 28px 0 0}\
.ar-px .eb{color:#e3c3a0}.ar-px h2{font-size:clamp(46px,13vw,70px)!important;margin-bottom:24px;color:var(--a-hueso)}.ar-px h2 em{color:#e3c3a0}\
.ar-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:10px}\
.ar-px .vv figure{margin:0;overflow:hidden;aspect-ratio:9/16;background:#000;border-radius:18px}\
.ar-px .vv video{width:100%;height:100%;object-fit:cover}\
.ar-px .ff{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:10px}\
.ar-px .ff img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:14px}\
.ar-px .po{margin:34px 0 0}\
.ar-px .po>div{display:flex;gap:16px;align-items:flex-start;padding:17px 0;border-top:1px dashed rgba(242,238,232,.22)}\
.ar-px .po .ic{width:24px;height:24px;color:#e3c3a0;margin-top:2px}\
.ar-px .po b{display:block;font:400 24px/1.05 var(--a-s);margin-bottom:4px}.ar-px .po span{font:300 13.5px/1.5 var(--a-f);color:#c9bfb4}\
.ar-px .ban{position:relative;margin:30px -10px 0;height:500px;overflow:hidden;display:flex;align-items:flex-end;border-radius:24px}\
.ar-px .ban video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.ar-px .ban:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 40%,rgba(12,9,7,.88))}\
.ar-px .ban>div{position:relative;z-index:4;padding:0 22px 26px;width:100%}\
.ar-px .ban h3{font-size:56px!important;margin-bottom:18px;color:var(--a-hueso)}.ar-px .ban h3 em{color:#e3c3a0}\
.ar-px .ban .bt{width:100%}\
.ar-wab{display:flex!important;align-items:center;justify-content:center;gap:10px;height:50px;border-radius:999px;border:1px dashed var(--a-negro);color:var(--a-negro)!important;text-decoration:none!important;font:600 11px/1 var(--a-f);letter-spacing:.16em;text-transform:uppercase;margin:12px 0 6px}\
.ar-pp{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0 18px}\
.ar-pp div{background:var(--a-papel);border:1px dashed var(--a-linea);border-radius:16px;padding:13px 12px;font:400 12px/1.35 var(--a-f);color:#5f574f;display:flex;gap:10px;align-items:flex-start}\
.ar-pp .ic{color:var(--a-camel);width:20px;height:20px}\
.ar-pp b{display:block;font:400 19px/1 var(--a-s);color:var(--a-negro);margin-bottom:3px}\
/* carrito */\
.ar-tip{margin:16px 0 0;padding:16px;background:var(--a-cuero);color:var(--a-hueso);border-radius:18px;display:flex;gap:14px}\
.ar-tip i{width:34px;height:34px;flex:none;border-radius:50%;background:var(--a-hueso);color:var(--a-cuero);display:flex;align-items:center;justify-content:center;font:400 17px/1 var(--a-s);font-style:normal}\
.ar-tip small{display:block;font:600 9px/1 var(--a-f);letter-spacing:.2em;text-transform:uppercase;color:#e3c3a0;margin-bottom:7px}\
.ar-tip p{margin:0;font:400 13.5px/1.5 var(--a-f)}\
.ar-cx{width:100%;min-width:0}\
.ar-cx .tt{display:flex;justify-content:space-between;align-items:baseline;margin:18px 0 12px;font:400 26px/1 var(--a-s)}\
.ar-cx .tt small{font:600 9px/1 var(--a-f);letter-spacing:.2em;text-transform:uppercase;color:var(--a-gris)}\
.ar-cx .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\
.ar-cx .gr a{display:block;text-decoration:none;color:var(--a-negro)}\
.ar-cx .gr img{width:100%;aspect-ratio:4/5;object-fit:cover;background:var(--a-papel);border-radius:14px}\
.ar-cx .gr b{display:block;font:400 16px/1.05 var(--a-s);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:8px 2px 4px}\
.ar-cx .gr i{display:block;font:600 11.5px/1 var(--a-f);font-style:normal;margin:0 2px}\
.ar-cb{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:14px 0 18px}\
.ar-cb span{display:flex;flex-direction:column;align-items:center;gap:7px;text-align:center;font:600 9.5px/1.25 var(--a-f);letter-spacing:.06em;text-transform:uppercase;padding:12px 6px;border-radius:14px;background:var(--a-papel);border:1px dashed var(--a-linea)}\
.ar-cb .ic{width:20px;height:20px;color:var(--a-camel)}\
.ar-toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,30px);opacity:0;z-index:100002;background:var(--a-negro);color:var(--a-hueso);padding:13px 20px;border-radius:999px;font:600 10.5px/1 var(--a-f);letter-spacing:.16em;text-transform:uppercase;transition:.35s;pointer-events:none;display:flex;gap:10px;align-items:center}.ar-toast.on{opacity:1;transform:translate(-50%,0)}\
.ar-toast i{font:400 15px/1 var(--a-s);font-style:normal;color:#e3c3a0}\
/* ===== tienda completa: Rio con la estética Anto Racca ===== */\
html body .section-adbar{background:var(--a-negro)!important}\
html body .section-adbar *{color:var(--a-hueso)!important;font:600 10px/1.2 var(--a-f)!important;letter-spacing:.2em!important}\
html body .js-head-main,html body .head-main,html body header{background:var(--a-hueso)!important}\
html body #logo img{mix-blend-mode:multiply}\
html body .utilities-link,html body .cart-summary a{color:var(--a-negro)!important}\
html body .js-product-name,html body .page-header h1{font:400 40px/1 var(--a-s)!important;letter-spacing:-.01em!important;text-transform:none!important;color:var(--a-negro)!important}\
html body .btn-primary,html body .js-addtocart,html body .js-ajax-cart-submit input,html body .btn-add-to-cart{background:var(--a-negro)!important;border-color:var(--a-negro)!important;color:var(--a-hueso)!important;border-radius:999px!important;font-family:var(--a-f)!important;font-weight:600!important;letter-spacing:.16em!important;text-transform:uppercase!important;font-size:11.5px!important;min-height:52px}\
html body .btn-secondary{border-radius:999px!important}\
html body .item-name,html body .js-item-name{font:400 21px/1.05 var(--a-s)!important;text-transform:none!important;color:var(--a-negro)!important;letter-spacing:0!important}\
html body .item-price{font:600 14px/1 var(--a-f)!important;color:var(--a-negro)!important}\
html body .item-image,html body .js-item-image{border-radius:16px;overflow:hidden}\
html body [id^=nube-sdk-slot-after_product_detail_price] *{background-color:transparent!important}\
html body [id^=nube-sdk-slot-after_product_detail_price] .nube-text,html body .js-item-product .nube-text{color:var(--a-cuero)!important}\
html body #price_display{font:400 38px/1 var(--a-s)!important;color:var(--a-negro)!important}\
html body select,html body .form-select,html body .form-control,html body .js-quantity input{border-radius:14px!important;border-color:var(--a-linea)!important;background:var(--a-papel)!important;font-family:var(--a-f)!important}\
html body .btn-variant{border-radius:999px!important}\
html body .breadcrumbs,html body .breadcrumbs a{font:500 11px/1.5 var(--a-f)!important;letter-spacing:.12em;text-transform:uppercase;color:var(--a-gris)!important}\
html body #modal-cart,html body #modal-cart .modal-content,html body #modal-cart .modal-body,html body #modal-cart .modal-header,html body #modal-cart .modal-footer{background:var(--a-hueso)!important}\
html body [data-store=footer],html body footer{background:var(--a-negro)!important;color:var(--a-hueso)!important}\
html body [data-store=footer] *:not(img):not(svg):not(path):not(.nvx-fm *){color:var(--a-hueso)!important;border-color:#33302c!important}\
html body footer>div,html body footer .footer-legal,html body [data-store=footer] [class*=legal],html body [data-store=footer] [class*=copyright]{background:var(--a-negro)!important}\
html body #logo img.ar-logo{width:min(200px,50vw)!important;height:auto!important;max-height:none!important;mix-blend-mode:normal}\
html body [data-store=footer] input,html body [data-store=footer] select{background:transparent!important}\
html body .js-notification-cookie-banner{background:var(--a-negro)!important}\
html body .js-notification-cookie-banner *{color:var(--a-hueso)!important}\
html body a.btn-whatsapp{background:var(--a-negro)!important;border-radius:50%!important;box-shadow:0 0 0 1px var(--a-camel),0 10px 24px -8px rgba(0,0,0,.5)!important}\
html body a.btn-whatsapp svg,html body a.btn-whatsapp path{fill:var(--a-hueso)!important}\
html body.template-home .js-home-sections-container>section{display:none!important}\
";
  var st = document.createElement('style'); st.id = 'ar-css'; st.textContent = css; document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function vid(n, extra) { return '<video data-auto muted playsinline loop preload="metadata" poster="' + M + n + '.jpg" ' + (extra || '') + '><source src="' + M + n + '.mp4" type="video/mp4"></video>'; }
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
        return { url: a ? a.getAttribute('href').split('?')[0] : '#', nombre: nm, img: src, precio: v.price_number || 0, antes: v.compare_at_price_number || 0,
          precioTxt: (v.price_short || '').replace(/,00$/, ''), antesTxt: (v.compare_at_price_short || '').replace(/,00$/, ''), hay: hay };
      }).filter(function (p) { if (!p.img || !p.nombre || vistos[p.url]) return false; vistos[p.url] = 1; return true; });
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function pTxt(p) { return p.precioTxt || plata(p.precio); }
  function transf(p) { return p.precio ? plata(p.precio * 0.85) + ' por transferencia' : ''; }
  function tarjeta(p, i) {
    var ag = !p.hay ? '<span class="ag no">Sin stock</span>' : (i < 2 ? '<span class="ag">Más elegida</span>' : '');
    return '<a class="ar-pc" href="' + p.url + '"><span class="ft">' + ag + '<img loading="lazy" src="' + p.img + '" alt=""></span>' +
      '<span class="nm">' + p.nombre + '</span><span class="pr">' + pTxt(p) + (p.antes > p.precio && p.precio ? ' <s style="opacity:.45;font-weight:500">' + p.antesTxt + '</s>' : '') + '</span>' +
      (p.hay ? '<span class="tr">' + transf(p) + '</span>' : '') + '</a>';
  }
  function llenarRail(rail, ruta, n) {
    rail.innerHTML = '<span class="ar-sk"></span><span class="ar-sk"></span>';
    traer(ruta).then(function (ps) {
      ps = ps.filter(function (p) { return p.hay; }).concat(ps.filter(function (p) { return !p.hay; })).slice(0, n || 10);
      if (!ps.length) { var s = rail.closest('section'); if (s) s.style.display = 'none'; return; }
      rail.innerHTML = ps.map(tarjeta).join('');
    });
  }

  // ---------- destacadas ----------
  var HIST = [
    { t: 'Iterum', img: 'v03.jpg', url: '/productos/iterum-bag-7qq4o/', bt: 'Ver Iterum Bag', s: [
      { v: 'v03', p: 'Una cartera que lleva tus iniciales en bajo relieve, 100% tuya. Iterum Bag, creada por nuestros 5 años.' },
      { v: 'v04', p: 'Así llega tu bag personalizada.' }] },
    { t: 'Facultad', img: 'f02.jpg', url: '/capsula-facultad/', bt: 'Ver Cápsula Facultad', s: [
      { i: 'f02.jpg', p: 'Cápsula Facultad: bolsos amplios, con divisiones y porta-notebook.' },
      { i: 'f11.jpg', p: 'Cierres externos, nueva tela y el charm AR.' }] },
    { t: 'Argentina', img: 'v09.jpg', url: '/capsula-argentina/', bt: 'Ver Cápsula Argentina', s: [
      { v: 'v09', p: 'El bolso más cool y 🇦🇷 que viste.' },
      { v: 'v10', p: 'Nuevos colores del bolso Argentina.' }] },
    { t: 'Estudio', img: 'f06.jpg', url: wa('Hola Anto Racca! Quería consultar por el estudio.'), bt: 'Escribinos', s: [
      { i: 'f06.jpg', p: 'Hecho acá: ' + DIR + '.' },
      { i: 'f09.jpg', p: 'Envíos a todo el país y al mundo.' }] }
  ];
  var sv, svI = 0, svJ = 0, svT;
  function abrir(i) {
    if (!sv) {
      sv = h('<div class="ar ar-sv"><div class="md"></div><div class="bars"></div><div class="top"><span class="av">AR</span><span>antoraccabags <span style="opacity:.65"></span></span><button aria-label="Cerrar">' + ICO.x + '</button></div><span class="tap l"></span><span class="tap r"></span><div class="pie"></div></div>');
      body.appendChild(sv);
      $('.top button', sv).onclick = cerrar;
      $('.tap.l', sv).onclick = function () { paso(-1); };
      $('.tap.r', sv).onclick = function () { paso(1); };
    }
    svI = i; svJ = 0; sv.classList.add('on'); document.documentElement.style.overflow = 'hidden'; mostrar();
  }
  function cerrar() { clearTimeout(svT); sv.classList.remove('on'); $('.md', sv).innerHTML = ''; document.documentElement.style.overflow = ''; }
  function paso(d) {
    svJ += d; if (svJ < 0) svJ = 0;
    if (svJ >= HIST[svI].s.length) { if (svI < HIST.length - 1) { svI++; svJ = 0; } else return cerrar(); }
    mostrar();
  }
  function mostrar() {
    clearTimeout(svT);
    var g = HIST[svI], s = g.s[svJ], ext = /^https?:/.test(g.url) ? ' target="_blank" rel="noopener"' : '';
    $('.top span span', sv).textContent = '· ' + g.t;
    $('.bars', sv).innerHTML = g.s.map(function (_, k) { return '<i><b style="width:' + (k < svJ ? '100%' : '0') + '"></b></i>'; }).join('');
    $('.md', sv).innerHTML = s.v ? '<video autoplay muted playsinline poster="' + M + s.v + '.jpg"><source src="' + M + s.v + '.mp4" type="video/mp4"></video>' : '<img src="' + M + s.i + '" alt="">';
    $('.pie', sv).innerHTML = '<h4>' + g.t + '</h4><p>' + s.p + '</p><a class="bt" href="' + g.url + '"' + ext + '>' + g.bt + '</a>';
    var bar = $$('.bars i b', sv)[svJ], dur = s.v ? 6500 : 5000;
    bar.style.transition = 'width ' + dur + 'ms linear';
    requestAnimationFrame(function () { requestAnimationFrame(function () { bar.style.width = '100%'; }); });
    svT = setTimeout(function () { paso(1); }, dur);
  }

  // ---------- reseñas reales (app de reseñas de la tienda) ----------
  function reseñas(cont) {
    var intentos = 0;
    (function buscar() {
      var slot = $('[id^="nube-sdk-slot-before_section_products_new"]');
      var ps = slot ? $$('p', slot).map(function (p) { return p.textContent.trim(); }).filter(Boolean) : [];
      var res = [], vistos = {};
      for (var i = 0; i < ps.length - 1; i++) {
        if (/^["“]/.test(ps[i + 1]) && !/^["“]/.test(ps[i]) && ps[i].length < 40) {
          var q = ps[i + 1].replace(/^["“]|["”]$/g, '');
          if (!vistos[q]) { vistos[q] = 1; res.push([ps[i], q]); }
          i++;
        }
      }
      if (!res.length) { if (++intentos < 20) return setTimeout(buscar, 500); var s = cont.closest('section'); if (s) s.style.display = 'none'; return; }
      cont.innerHTML = res.map(function (r) {
        return '<div class="cd"><div><div class="st">' + ICO.estrella + ICO.estrella + ICO.estrella + ICO.estrella + ICO.estrella + '</div><q>' + r[1] + '</q></div><span><i>' + r[0].charAt(0) + '</i><span>' + r[0] + '<small>Reseña verificada</small></span></span></div>';
      }).join('');
    })();
  }

  // ---------- portada ----------
  var COLS = [['Carteras', '/carteras1/', 'Colección'], ['Bolsos', '/bolsos1/', 'Para todo el día'], ['Cápsula Facultad', '/capsula-facultad/', 'Edición 2026'], ['Cápsula Argentina', '/capsula-argentina/', 'Celeste y blanco'], ['Pañuelos', '/panuelos/', 'Para tu manija'], ['Billeteras', '/billeteras-1g3v0/', 'Los básicos']];
  var REELS = [['v02', 'Gótica Bag'], ['v04', 'Mi primera bag personalizada'], ['v08', 'Bolsillo con cierre'], ['v05', 'Colores de primavera'], ['v09', 'El bolso Argentina'], ['v10', 'Nuevos colores']];
  var CINTA = ['6 cuotas <em>sin interés</em>', '15% off <em>por transferencia</em>', 'Envíos <em>a todo el mundo</em>', 'Hecho <em>en Rosario</em>'];

  function portada() {
    var cont = $('.js-home-sections-container');
    if (!cont || $('.ar-home')) return;
    var ci = CINTA.concat(CINTA, CINTA, CINTA).map(function (t) { return '<span>' + t + '</span>'; }).join('');
    var nodo = h('<div class="ar ar-home">' +
      '<section class="ar-hero">' + vid('v01', 'autoplay') +
        '<div class="tx"><span class="tg">' + ICO.aguja + ' Estudio en Rosario</span>' +
        '<h1>Hecho<br><em>acá.</em></h1>' +
        '<p>Carteras y bolsos diseñados en nuestro estudio, pensados con cada detalle.</p>' +
        '<div class="bts"><a class="bt hu" href="/carteras1/">Carteras</a><a class="bt cl" href="/bolsos1/">Bolsos</a></div></div>' +
      '</section>' +
      '<div class="ar-cinta"><div>' + ci + '</div></div>' +
      '<div class="ar-dest">' + HIST.map(function (g, i) { return '<button data-h="' + i + '"><span class="ar2"><i><img src="' + M + g.img + '" alt=""></i></span><small>' + g.t + '</small></button>'; }).join('') + '</div>' +
      '<section class="sec" style="padding-top:44px"><div class="rv"><div class="eb"><i>01</i> Colecciones</div><h2>Elegí la <em>tuya</em></h2></div><div style="height:26px"></div>' +
        '<div class="ar-col rv">' + COLS.map(function (c) { return '<a href="' + c[1] + '" data-r="' + c[1] + '" class="cos"><img alt="" loading="lazy"><span><b>' + c[0] + '</b><small>' + c[2] + '</small></span></a>'; }).join('') + '</div></section>' +
      '<section class="sec" style="padding-top:8px"><div class="hd rv"><div><div class="eb"><i>02</i> Tienda online</div><h2>Las más <em>elegidas</em></h2></div><a href="/productos/">Ver todo</a></div><div class="ar-rail rv" data-rail="/productos/"></div></section>' +
      '<section class="sec ar-ini"><div class="rv"><div class="eb"><i>03</i> Iterum Bag</div><h2>Tus iniciales,<br><em>en bajo relieve.</em></h2>' +
        '<p>Una cartera que lleva tus iniciales en bajo relieve, 100% tuya. La creamos para celebrar nuestros 5 años.</p></div>' +
        '<div class="cuero rv"><b>AR</b></div>' +
        '<div class="in rv"><input maxlength="3" placeholder="Probá tus iniciales" aria-label="Tus iniciales"></div>' +
        '<div class="vv rv"><figure>' + vid('v03') + '</figure><figure><img src="' + M + 'f01.jpg" alt="" loading="lazy"></figure></div>' +
        '<a class="bt hu rv" href="/productos/iterum-bag-7qq4o/">Quiero la mía</a></section>' +
      '<section class="sec ar-den"><div class="rv"><div class="eb"><i>04</i> Daily Bag</div><h2>Por <em>dentro.</em></h2></div><div style="height:26px"></div>' +
        '<div class="vd cos rv">' + vid('v07') + '</div>' +
        '<ol class="rv"><li><span><b>Bolsillos</b>Para tener todo a mano y ordenado.</span></li><li><span><b>Porta-notebook</b>Para la ofi o la facu, sin otro bolso.</span></li><li><span><b>Porta-llave</b>El detalle que se volvió infaltable.</span></li></ol>' +
        '<a class="bt" href="/bolsos1/" style="width:100%;margin-top:12px">Ver bolsos</a></section>' +
      '<section class="sec ar-pan"><div class="vd">' + vid('v06') + '</div><div class="rv"><div class="eb"><i>05</i> Pañuelos</div><h2>La manija<br><em>sujeta pañuelos.</em></h2>' +
        '<p>Diseñamos la manija sujeta pañuelos para sumarle una forma más de uso a tu pañuelo.</p></div>' +
        '<div class="ar-rail rv" data-rail="/panuelos/" data-n="8"></div></section>' +
      '<section class="sec"><div class="hd rv"><div><div class="eb"><i>06</i> @antoraccabags</div><h2>En <em>movimiento</em></h2></div><a href="' + IG + '" target="_blank" rel="noopener">Instagram</a></div>' +
        '<div class="ar-rl">' + REELS.map(function (r) { return '<figure>' + vid(r[0]) + '<figcaption><small>' + ICO.play + 'Reel</small>' + r[1] + '</figcaption></figure>'; }).join('') + '</div></section>' +
      '<section class="sec ar-res"><div class="rv"><div class="eb"><i>07</i> Reseñas verificadas</div><h2>Lo que dicen <em>ellas</em></h2></div><div style="height:26px"></div><div class="tr"></div></section>' +
      '<section class="sec"><div class="ar-ben rv">' +
        '<div>' + ICO.tarjeta + '<b>6 cuotas sin interés</b><span>Pagá en cuotas con tu tarjeta.</span></div>' +
        '<div>' + ICO.banco + '<b>15% off</b><span>Pagando por transferencia.</span></div>' +
        '<div>' + ICO.mundo + '<b>Envíos al mundo</b><span>A todo el país y al exterior.</span></div>' +
        '<div>' + ICO.aguja + '<b>Hecho en Rosario</b><span>Diseñado en nuestro estudio.</span></div>' +
      '</div></section>' +
      '<section class="sec ar-est" style="padding-top:0"><div class="rv"><div class="eb"><i>08</i> El estudio</div><h2>Vení a <em>conocernos.</em></h2></div><div style="height:26px"></div>' +
        '<div class="ph cos rv"><img src="' + M + 'f06.jpg" alt="" loading="lazy"><div class="bd"><b>Corrientes 653, piso 6</b><span>Rosario, Santa Fe. Escribinos antes de venir y coordinamos.</span></div></div>' +
        '<div class="bts rv"><a class="bt" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Corrientes 653, Rosario, Santa Fe') + '" target="_blank" rel="noopener">' + ICO.pin + ' Cómo llegar</a><a class="bt cl" href="' + wa('Hola Anto Racca! Quería hacer una consulta.') + '" target="_blank" rel="noopener">' + ICO.wa + ' WhatsApp</a></div>' +
        '<a class="may rv" href="/mayoristas/">' + ICO.caja + '<span><b>Mayoristas</b>¿Tenés un local? Conocé las condiciones para revender.</span>' + ICO.fl + '</a></section>' +
      '<section class="sec ar-ig" style="padding-top:10px"><div class="us rv"><i>AR</i><div><b>@antoraccabags</b><span>Carteras · Hecho acá</span></div><a class="bt" href="' + IG + '" target="_blank" rel="noopener">Seguir</a></div>' +
        '<div class="g3 rv">' + ['f09', 'f04', 'f07', 'f03', 'f05', 'f08'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener"><img loading="lazy" src="' + M + f + '.jpg" alt=""></a>'; }).join('') + '</div></section>' +
      '<section class="ar-fin">' + vid('v02') + '<div class="tx rv"><img src="' + M + 'logo-hueso.png" alt="Anto Racca"><h2>Hecho<br><em>acá.</em></h2><p>Encontrá todas nuestras carteras en la web y en el estudio.</p><a class="bt hu" href="/productos/" style="width:100%">Ver todo</a></div></section>' +
    '</div>');
    cont.insertBefore(nodo, cont.firstChild);
    $$('.ar-dest button', nodo).forEach(function (b) { b.onclick = function () { abrir(+b.getAttribute('data-h')); }; });
    $$('.ar-col a', nodo).forEach(function (a) { traer(a.getAttribute('data-r')).then(function (ps) { var p = ps.filter(function (x) { return x.hay; })[0] || ps[0]; if (p) $('img', a).src = p.img; else a.style.display = 'none'; }); });
    $$('[data-rail]', nodo).forEach(function (r) { llenarRail(r, r.getAttribute('data-rail'), +r.getAttribute('data-n') || 10); });
    var inp = $('.ar-ini input', nodo), letras = $('.ar-ini .cuero b', nodo);
    inp.oninput = function () { var v = inp.value.replace(/[^a-zA-ZñÑ]/g, '').toUpperCase().slice(0, 3); inp.value = v; letras.textContent = v || 'AR'; letras.classList.add('pum'); setTimeout(function () { letras.classList.remove('pum'); }, 160); };
    reseñas($('.ar-res .tr', nodo));
    revelar(nodo); videosVisibles(nodo);
  }

  // ---------- categorías ----------
  var BAN = [[/facultad/, 'f02.jpg'], [/argentina/, 'v10.jpg'], [/panuelo/, 'v06.jpg'], [/bolso/, 'f04.jpg'], [/billetera/, 'f08.jpg'], [/cartera/, 'f09.jpg'], [/corpo/, 'f05.jpg']];
  function categoria() {
    if ($('.ar-cat')) return;
    var h1 = $('.page-header h1') || $('h1'); if (!h1) return;
    var p = location.pathname.toLowerCase(), b = ['', 'f03.jpg'];
    for (var i = 0; i < BAN.length; i++) if (BAN[i][0].test(p)) { b = BAN[i]; break; }
    var nom = h1.textContent.trim().toLowerCase().replace(/(^|\s)\S/g, function (c) { return c.toUpperCase(); });
    var ban = h('<section class="ar ar-cat"><img src="' + M + b[1] + '" alt=""><div class="tx"><small>Anto Racca Bags · Hecho acá</small><h2>' + nom + '</h2></div></section>');
    var ref = h1;
    while (ref.parentElement && ref.parentElement !== body && !ref.parentElement.querySelector('.js-item-product')) ref = ref.parentElement;
    ref.parentNode.insertBefore(ban, ref);
    h1.classList.add('ar-h1');
  }

  // ---------- ficha ----------
  var MAT = [
    [/iterum/i, ['v03', 'v04'], ['f01', 'f07', 'f03'], 'Iterum Bag'],
    [/facultad|kit|esencial|tesis/i, ['v07', 'v08'], ['f02', 'f11', 'f07'], 'Para la facu'],
    [/argentina/i, ['v09', 'v10'], ['f09', 'f05', 'f04'], 'Bien nuestra'],
    [/pañuelo|panuelo/i, ['v06', 'v05'], ['f04', 'f05', 'f06'], 'Con tu pañuelo'],
    [/g[oó]tica/i, ['v02', 'v08'], ['f03', 'f07', 'f08'], 'Gótica Bag'],
    [/bolso/i, ['v07', 'v09'], ['f02', 'f04', 'f11'], 'El bolso'],
    [/./, ['v02', 'v05'], ['f09', 'f03', 'f05'], 'Así se lleva']
  ];
  function ficha() {
    var nm = $('.js-product-name') || $('h1');
    if (!nm || $('.ar-px')) return;
    var nombre = nm.textContent.trim(), k = hashTxt(nombre), m;
    for (var i = 0; i < MAT.length; i++) if (MAT[i][0].test(nombre)) { m = MAT[i]; break; }
    var add = $('.js-addtocart');
    if (add && !$('.ar-wab')) {
      var pie = add.closest('form') || add.parentNode;
      pie.insertAdjacentElement('afterend', h('<div class="ar"><a class="ar-wab" href="' + wa('Hola Anto Racca! Quería consultar por: ' + nombre) + '" target="_blank" rel="noopener">' + ICO.wa + ' Consultar por WhatsApp</a></div>'));
    }
    var vs = rotar(m[1], k), fs = rotar(m[2], k);
    var resto = ['v01', 'v02', 'v03', 'v04', 'v05', 'v06', 'v07', 'v08', 'v09', 'v10'].filter(function (v) { return vs.indexOf(v) < 0; });
    var vb = resto[k % resto.length];
    var bloque = h('<section class="ar ar-px">' +
      '<div class="eb rv">Así se lleva</div><h2 class="rv">' + m[3] + ',<br><em>hecho acá.</em></h2>' +
      '<div class="vv rv">' + vs.map(function (v) { return '<figure>' + vid(v) + '</figure>'; }).join('') + '</div>' +
      '<div class="ff rv">' + fs.map(function (f) { return '<img loading="lazy" src="' + M + f + '.jpg" alt="">'; }).join('') + '</div>' +
      '<div class="po rv">' +
        '<div>' + ICO.aguja + '<div><b>Hecho en Rosario</b><span>Diseñado en nuestro estudio.</span></div></div>' +
        '<div>' + ICO.tarjeta + '<div><b>6 cuotas sin interés</b><span>O 15% off pagando por transferencia.</span></div></div>' +
        '<div>' + ICO.mundo + '<div><b>Envíos a todo el mundo</b><span>Te la mandamos a donde estés.</span></div></div>' +
        '<div>' + ICO.wa + '<div><b>¿Dudas?</b><span>Escribinos por WhatsApp y te ayudamos a elegir.</span></div></div>' +
      '</div>' +
      '<div class="ban">' + vid(vb) + '<div><h3>Hecho<br><em>acá.</em></h3><a class="bt hu" href="/productos/">Seguir comprando</a></div></div>' +
    '</section>');
    var ref = $('[data-store="related-products"]');
    var sec = ref && (ref.closest('section') || ref);
    if (sec && sec.parentNode) sec.parentNode.insertBefore(bloque, sec); else { var f = $('[data-store=footer]') || $('footer'); f.parentNode.insertBefore(bloque, f); }
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  var TIPS = [
    [/pañuelo|panuelo/i, 'Atá tu pañuelo en la manija sujeta pañuelos: le cambia el look a tu cartera en un segundo.', '/carteras1/'],
    [/facultad|kit|esencial|bolso/i, 'Sumale un pañuelo a tu bolso: lo atás a la manija y le das tu toque.', '/panuelos/'],
    [/billetera/i, 'Tu billetera combina con cualquiera de nuestras carteras.', '/carteras1/'],
    [/./, 'Sumale un pañuelo a tu cartera: lo atás a la manija y le cambiás el look cuando quieras.', '/panuelos/']
  ];
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent, 10) || 0 : 0; }
  function tip() {
    var modal = $('#modal-cart'); if (!modal) return;
    var lista = $('.js-ajax-cart-list', modal), viejo = $('.ar-tip', modal);
    if (!lista || !cantidad()) { quitar(viejo); quitar($('.ar-cx', modal)); return; }
    var txt = lista.textContent, t;
    for (var i = 0; i < TIPS.length; i++) if (TIPS[i][0].test(txt)) { t = TIPS[i]; break; }
    if (viejo && viejo.getAttribute('data-t') === t[1]) return;
    quitar(viejo); quitar($('.ar-cx', modal));
    var el = h('<div class="ar ar-tip"><i>AR</i><div><small>Tip del estudio</small><p>' + t[1] + '</p></div></div>');
    el.setAttribute('data-t', t[1]);
    lista.insertAdjacentElement('afterend', el);
    var cx = h('<div class="ar ar-cx"><div class="tt">Sumale algo <small>Sugerido</small></div><div class="gr"></div></div>');
    el.insertAdjacentElement('afterend', cx);
    traer(t[2]).then(function (ps) {
      var txtU = txt.toUpperCase();
      ps = ps.filter(function (p) { return p.hay && txtU.indexOf(p.nombre.toUpperCase()) < 0; }).slice(0, 3);
      if (!ps.length) return quitar(cx);
      $('.gr', cx).innerHTML = ps.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + p.nombre + '</b><i>' + pTxt(p) + '</i></a>'; }).join('');
    });
    if (!$('.ar-cb', modal)) {
      var tot = $('.cart-totals-container', modal) || $('[data-store="cart-subtotal"]', modal) || $('.js-ajax-cart-submit', modal);
      if (tot) tot.parentNode.insertBefore(h('<div class="ar ar-cb"><span>' + ICO.tarjeta + '6 cuotas sin interés</span><span>' + ICO.banco + '15% off transferencia</span><span>' + ICO.mundo + 'Envíos al mundo</span></div>'), tot);
    }
  }
  function carrito() {
    if ($('.ar-toast')) return;
    var toast = h('<div class="ar ar-toast"><i>AR</i>Agregado al carrito</div>');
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
    if (T !== 'home' || sessionStorage.getItem('arIntro')) return;
    sessionStorage.setItem('arIntro', '1');
    var el = h('<div class="ar ar-intro"><div class="sello"><b>AR</b></div><img src="' + M + 'logo-hueso.png" alt="Anto Racca"></div>');
    body.appendChild(el);
    setTimeout(function () { el.classList.add('fuera'); setTimeout(function () { quitar(el); }, 900); }, 2600);
  }
  function firma() {
    if (window.__nvxFirma || $('script[src*="nevux.ar/firma.js"]')) return;
    var sc = document.createElement('script'); sc.src = 'https://nevux.ar/firma.js'; sc.defer = true; document.head.appendChild(sc);
  }
  function waTema() {
    var b = $('a.btn-whatsapp');
    if (b && T === 'product') { var n = $('.js-product-name'); if (n) b.href = wa('Hola Anto Racca! Quería consultar por: ' + n.textContent.trim()); }
  }

  function logo() {
    var im = $('#logo img');
    if (im && !im.classList.contains('ar-logo')) { im.removeAttribute('srcset'); im.removeAttribute('data-srcset'); im.src = M + 'logo-negro.png'; im.classList.add('ar-logo'); }
  }

  function iniciar() {
    intro(); logo();
    if (T === 'home') portada();
    if (T === 'category' || T === 'search') categoria();
    if (T === 'product') ficha();
    carrito(); waTema(); firma();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
