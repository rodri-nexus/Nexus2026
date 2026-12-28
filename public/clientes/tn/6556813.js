/* Nevux · Tannery (tannery.com.ar · Tiendanube, plantilla Rio)
   Estilo "Riviera": lino, arena y café espresso, con un toque de agua de pileta.
   Todo el material sale del Instagram de la marca (@tanneryargentina) y los productos y precios de la propia tienda. */
(function () {
  if (window.__nvxTannery) return;
  window.__nvxTannery = 1;

  var M = 'https://nevux.ar/clientes/tannery/';
  var WA = '5493415837545';
  var IG = 'https://www.instagram.com/tanneryargentina/';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    fl: '<svg viewBox="0 0 24 24" class="ic"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    x: '<svg viewBox="0 0 24 24" class="ic"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    play: '<svg viewBox="0 0 24 24" class="ic"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
    ig: '<svg viewBox="0 0 24 24" class="ic"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/></svg>',
    wa: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 21s7-6.3 7-12a7 7 0 1 0-14 0c0 5.7 7 12 7 12z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="9" r="2.4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    camion: '<svg viewBox="0 0 24 24" class="ic"><path d="M2 6h11v9H2zM13 9h4l3 3v3h-7z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="6" cy="17" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="16.5" cy="17" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    tarjeta: '<svg viewBox="0 0 24 24" class="ic"><rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M2.5 9.5h19M6 15h4" stroke="currentColor" stroke-width="1.5"/></svg>',
    banco: '<svg viewBox="0 0 24 24" class="ic"><path d="M3 9l9-5 9 5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    cambio: '<svg viewBox="0 0 24 24" class="ic"><path d="M4 9a8 8 0 0 1 14-3l2 2M20 15a8 8 0 0 1-14 3l-2-2M20 4v4h-4M4 20v-4h4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    hoja: '<svg viewBox="0 0 24 24" class="ic"><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15M5 19l7-7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'
  };

  // ---------- estilos ----------
  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@300;400;500;600;700&display=swap');\
:root{--t-arena:#f1ece3;--t-lino:#e5dccd;--t-crudo:#faf7f1;--t-cafe:#241c16;--t-cafe2:#3a2e25;--t-oliva:#626241;--t-mar:#3b7d95;--t-linea:rgba(36,28,22,.14);--t-s:'Instrument Serif',Georgia,serif;--t-f:'Manrope',system-ui,sans-serif}\
html body{background:var(--t-arena)!important;color:var(--t-cafe);font-family:var(--t-f)!important}\
body *:not(svg):not(path){font-family:inherit}\
.tn,.tn *{box-sizing:border-box}.tn{font-family:var(--t-f);color:var(--t-cafe);-webkit-font-smoothing:antialiased}\
.tn .ic{width:18px;height:18px;flex:none;display:inline-block;vertical-align:middle}\
.tn h2,.tn h3{font-family:var(--t-s);font-weight:400;letter-spacing:-.01em;margin:0;line-height:1}\
.tn em{font-style:italic}\
.tn .eb{display:flex;align-items:center;gap:10px;font:600 10.5px/1 var(--t-f);letter-spacing:.26em;text-transform:uppercase;color:var(--t-oliva);margin:0 0 14px}\
.tn .eb:before{content:'';width:22px;height:1px;background:currentColor}\
.tn .sec{padding:64px 20px}\
.tn .hd{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:26px}\
.tn .hd h2{font-size:clamp(38px,11vw,64px)}\
.tn .hd a{font:600 11px/1 var(--t-f);letter-spacing:.18em;text-transform:uppercase;color:var(--t-cafe);text-decoration:none;border-bottom:1px solid currentColor;padding-bottom:5px;white-space:nowrap}\
.tn .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 26px;border-radius:999px;font:600 11.5px/1 var(--t-f);letter-spacing:.2em;text-transform:uppercase;text-decoration:none;transition:transform .25s,background .25s,color .25s}\
.tn .btn:active{transform:scale(.97)}\
.tn .btn.os{background:var(--t-cafe);color:var(--t-crudo)}\
.tn .btn.cl{background:var(--t-crudo);color:var(--t-cafe)}\
.tn .btn.li{border:1px solid rgba(250,247,241,.7);color:var(--t-crudo)}\
.tn .rv{opacity:0;transform:translateY(26px);transition:opacity 1s cubic-bezier(.2,.7,.2,1),transform 1s cubic-bezier(.2,.7,.2,1)}.tn .rv.in{opacity:1;transform:none}\
.tn video,.tn img{display:block;max-width:100%}\
/* intro */\
.tn-intro{position:fixed;inset:0;z-index:100000;background:var(--t-cafe);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;transition:opacity .9s ease,visibility .9s}\
.tn-intro.fuera{opacity:0;visibility:hidden}\
.tn-intro .lg{position:relative;width:220px;height:88px;background:url(" + M + "logo.png) center/contain no-repeat;filter:invert(1);clip-path:inset(0 100% 0 0);animation:tnLg 1.3s cubic-bezier(.7,0,.2,1) .2s forwards}\
.tn-intro .sol{position:absolute;inset:0;background:radial-gradient(60% 50% at 50% 50%,rgba(240,205,150,.22),transparent 70%);animation:tnSol 2.6s ease-in-out}\
.tn-intro small{font:500 10.5px/1 'Manrope',sans-serif;letter-spacing:.42em;text-transform:uppercase;color:#d8c8ae;opacity:0;animation:tnUp .9s ease 1.2s forwards}\
@keyframes tnLg{to{clip-path:inset(0 0 0 0)}}@keyframes tnUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}@keyframes tnSol{0%{opacity:0;transform:scale(.6)}60%{opacity:1}100%{opacity:.6;transform:scale(1.1)}}\
/* portada */\
.tn-hero{position:relative;height:calc(100svh - 64px);min-height:560px;overflow:hidden;background:var(--t-cafe);color:var(--t-crudo)}\
.tn-hero video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.06);animation:tnZoom 14s ease-out forwards}\
@keyframes tnZoom{to{transform:scale(1)}}\
.tn-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,15,11,.35) 0,rgba(20,15,11,0) 30%,rgba(20,15,11,.15) 55%,rgba(20,15,11,.78) 100%)}\
.tn-hero .tx{position:absolute;left:20px;right:20px;bottom:34px;z-index:2}\
.tn-hero .tg{display:inline-flex;gap:10px;align-items:center;font:600 10.5px/1 var(--t-f);letter-spacing:.3em;text-transform:uppercase;color:#eadcc4;margin-bottom:16px}\
.tn-hero .tg i{width:7px;height:7px;border-radius:50%;background:#e8c48a;box-shadow:0 0 0 4px rgba(232,196,138,.25);animation:tnPul 2s infinite}\
@keyframes tnPul{50%{box-shadow:0 0 0 8px rgba(232,196,138,0)}}\
.tn-hero h1{font:400 clamp(58px,17vw,120px)/.86 var(--t-s)!important;letter-spacing:-.02em;margin:0 0 16px;color:var(--t-crudo)!important}\
.tn-hero h1 em{color:#ecd3a9}\
.tn-hero h1 span{display:block;overflow:hidden}.tn-hero h1 span b{display:block;font-weight:400;transform:translateY(105%);animation:tnSube 1.1s cubic-bezier(.2,.8,.2,1) forwards}\
.tn-hero h1 span:nth-child(2) b{animation-delay:.15s}\
@keyframes tnSube{to{transform:none}}\
.tn-hero p{font:400 15px/1.55 var(--t-f);max-width:340px;margin:0 0 24px;color:#efe6d8}\
.tn-hero .bts{display:flex;gap:10px;flex-wrap:wrap}\
.tn-hero .lt{position:absolute;top:22px;right:20px;z-index:2;writing-mode:vertical-rl;font:500 10px/1 var(--t-f);letter-spacing:.4em;text-transform:uppercase;color:rgba(250,247,241,.75)}\
/* cinta */\
.tn-cinta{background:var(--t-cafe);color:#e9dcc6;overflow:hidden;white-space:nowrap;border-top:1px solid rgba(255,255,255,.08)}\
.tn-cinta div{display:inline-flex;animation:tnCinta 38s linear infinite}\
.tn-cinta span{display:inline-flex;align-items:center;gap:14px;padding:15px 22px;font:500 11px/1 var(--t-f);letter-spacing:.2em;text-transform:uppercase}\
.tn-cinta span:after{content:'';width:5px;height:5px;border-radius:50%;background:var(--t-mar);margin-left:22px}\
@keyframes tnCinta{to{transform:translateX(-50%)}}\
/* destacadas */\
.tn-dest{display:flex;gap:16px;overflow-x:auto;padding:26px 20px 8px;scrollbar-width:none}.tn-dest::-webkit-scrollbar{display:none}\
.tn-dest button{flex:none;background:none;border:0;padding:0;display:flex;flex-direction:column;align-items:center;gap:9px;cursor:pointer;color:var(--t-cafe)}\
.tn-dest .ar{width:76px;height:76px;border-radius:50%;padding:3px;background:conic-gradient(from 200deg,var(--t-mar),#d9b98a,var(--t-oliva),var(--t-mar))}\
.tn-dest .ar i{display:block;width:100%;height:100%;border-radius:50%;border:3px solid var(--t-arena);background:center/cover no-repeat var(--t-cafe)}\
.tn-dest .ar i.lg{background:var(--t-crudo) url(" + M + "logo.png) center/118% auto no-repeat}\
.tn-dest small{font:600 11px/1 var(--t-f);letter-spacing:.06em}\
/* visor de historias */\
.tn-sv{position:fixed;inset:0;z-index:100001;background:#000;display:none;color:#fff}.tn-sv.on{display:block}\
.tn-sv .md{position:absolute;inset:0}.tn-sv .md img{width:100%;height:100%;object-fit:cover;animation:tnKb 6s ease-out forwards}\
@keyframes tnKb{from{transform:scale(1.08)}to{transform:scale(1)}}\
.tn-sv .md:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.5),transparent 22%,transparent 60%,rgba(0,0,0,.75))}\
.tn-sv .bars{position:absolute;top:10px;left:10px;right:10px;display:flex;gap:4px;z-index:3}.tn-sv .bars i{flex:1;height:2.5px;background:rgba(255,255,255,.35);border-radius:2px;overflow:hidden}.tn-sv .bars b{display:block;height:100%;background:#fff;width:0}\
.tn-sv .top{position:absolute;top:24px;left:14px;right:8px;display:flex;align-items:center;gap:10px;z-index:3;font:600 13px/1 var(--t-f)}\
.tn-sv .top .av{width:34px;height:34px;border-radius:50%;background:#fff url(" + M + "logo.png) center/130% auto no-repeat}\
.tn-sv .top small{opacity:.75;font-weight:500}.tn-sv .top button{margin-left:auto;background:none;border:0;color:#fff;padding:8px}\
.tn-sv .tap{position:absolute;top:80px;bottom:150px;width:40%;z-index:2}.tn-sv .tap.l{left:0}.tn-sv .tap.r{right:0}\
.tn-sv .pie{position:absolute;left:18px;right:18px;bottom:30px;z-index:3}\
.tn-sv .pie h4{font:400 44px/1 var(--t-s);margin:0 0 6px}.tn-sv .pie p{font:400 14px/1.5 var(--t-f);margin:0 0 16px;opacity:.9}\
.tn-sv .card{position:absolute;inset:0;background:var(--t-cafe);display:flex;flex-direction:column;justify-content:center;padding:90px 24px 150px}\
.tn-sv .card h5{font:400 50px/1 var(--t-s);margin:0 0 22px;color:#ecd3a9}\
.tn-sv .card li{list-style:none;border-top:1px solid rgba(255,255,255,.14);padding:13px 0;display:flex;gap:12px}.tn-sv .card ul{margin:0;padding:0}\
.tn-sv .card li b{display:block;font:600 14px/1.3 var(--t-f)}.tn-sv .card li span{font:400 12.5px/1.4 var(--t-f);opacity:.7}\
.tn-sv .card .ic{color:#ecd3a9;margin-top:2px}\
/* comprar por prenda */\
.tn-pr{display:flex;gap:12px;overflow-x:auto;padding:0 20px 4px;scroll-snap-type:x mandatory;scrollbar-width:none}.tn-pr::-webkit-scrollbar{display:none}\
.tn-pr a{flex:none;width:44vw;max-width:220px;scroll-snap-align:start;text-decoration:none;color:var(--t-cafe)}\
.tn-pr .im{display:block;aspect-ratio:3/4;border-radius:200px 200px 14px 14px;overflow:hidden;background:var(--t-lino)}\
.tn-pr img{width:100%;height:100%;object-fit:cover;transition:transform .8s}\
.tn-pr a:hover img{transform:scale(1.05)}\
.tn-pr b{display:flex;justify-content:space-between;align-items:center;font:400 26px/1 var(--t-s);margin-top:12px}\
.tn-pr small{display:block;font:500 10.5px/1 var(--t-f);letter-spacing:.18em;text-transform:uppercase;color:var(--t-oliva);margin-top:6px}\
/* lino */\
.tn-lino{background:var(--t-lino);position:relative}\
.tn-lino .fot{position:relative;margin:0 0 30px}\
.tn-lino .fot img.a{width:86%;aspect-ratio:4/5;object-fit:cover;border-radius:4px}\
.tn-lino .fot img.b{position:absolute;right:0;bottom:-24px;width:42%;aspect-ratio:3/4;object-fit:cover;border:6px solid var(--t-lino);border-radius:4px;box-shadow:0 20px 40px -18px rgba(36,28,22,.5)}\
.tn-lino .fot .sello{position:absolute;left:14px;top:14px;width:88px;height:88px;border-radius:50%;background:var(--t-crudo);display:flex;align-items:center;justify-content:center;text-align:center;font:400 17px/1 var(--t-s);color:var(--t-cafe);animation:tnGira 18s linear infinite}\
.tn-lino .fot .sello svg{position:absolute;inset:0;width:100%;height:100%}\
@keyframes tnGira{to{transform:rotate(360deg)}}\
.tn-lino h2{font-size:clamp(46px,13vw,76px);margin:34px 0 14px}\
.tn-lino p.lead{font:400 15.5px/1.6 var(--t-f);margin:0 0 22px;color:var(--t-cafe2);max-width:440px}\
.tn-lino ul.pt{margin:0 0 28px;padding:0;list-style:none;display:grid;grid-template-columns:1fr 1fr 1fr;border-top:1px solid var(--t-linea)}\
.tn-lino ul.pt li{padding:14px 8px 0 0;font:500 12px/1.4 var(--t-f);color:var(--t-cafe2)}\
.tn-lino ul.pt b{display:block;font:400 28px/1 var(--t-s);color:var(--t-cafe);margin-bottom:4px}\
/* tarjetas de producto */\
.tn-rail{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -20px;padding:0 20px}.tn-rail::-webkit-scrollbar{display:none}\
.tn-pc{flex:none;width:58vw;max-width:260px;scroll-snap-align:start;text-decoration:none;color:var(--t-cafe);display:block}\
.tn-pc .ft{position:relative;display:block;aspect-ratio:4/5;background:var(--t-crudo);border-radius:6px;overflow:hidden}\
.tn-pc .ft img{width:100%;height:100%;object-fit:cover;transition:transform .8s}\
.tn-pc .of{position:absolute;left:10px;top:10px;background:var(--t-cafe);color:var(--t-crudo);font:600 10px/1 var(--t-f);letter-spacing:.14em;padding:7px 9px;border-radius:999px}\
.tn-pc .nm{display:block;font:500 13.5px/1.35 var(--t-f);margin:12px 0 6px;min-height:36px}\
.tn-pc .pr{display:flex;gap:8px;align-items:baseline;font:700 15px/1 var(--t-f)}.tn-pc .pr s{font-weight:400;font-size:12.5px;opacity:.5}\
.tn-pc .cu{display:block;font:500 11.5px/1.3 var(--t-f);color:var(--t-oliva);margin-top:6px}\
.tn-sk{flex:none;width:58vw;max-width:260px;aspect-ratio:4/5;border-radius:6px;background:linear-gradient(90deg,rgba(36,28,22,.06),rgba(36,28,22,.12),rgba(36,28,22,.06));background-size:200% 100%;animation:tnSk 1.2s infinite}\
@keyframes tnSk{to{background-position:-200% 0}}\
/* reels */\
.tn-reels{background:var(--t-cafe);color:var(--t-crudo)}\
.tn-reels .eb{color:#cdb58f}.tn-reels .hd a{color:var(--t-crudo)}\
.tn-rl{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -20px;padding:0 20px}.tn-rl::-webkit-scrollbar{display:none}\
.tn-rl figure{flex:none;width:62vw;max-width:280px;margin:0;scroll-snap-align:start;position:relative;border-radius:10px;overflow:hidden;aspect-ratio:9/16;background:#000}\
.tn-rl video{width:100%;height:100%;object-fit:cover}\
.tn-rl figcaption{position:absolute;left:0;right:0;bottom:0;padding:50px 14px 14px;background:linear-gradient(transparent,rgba(0,0,0,.75));font:400 22px/1.05 var(--t-s)}\
.tn-rl figcaption small{display:flex;align-items:center;gap:6px;font:600 10px/1 var(--t-f);letter-spacing:.14em;text-transform:uppercase;opacity:.85;margin-bottom:8px}\
.tn-rl figcaption small .ic{width:12px;height:12px}\
/* armá el look */\
.tn-look .tabs{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -20px 18px;padding:0 20px}.tn-look .tabs::-webkit-scrollbar{display:none}\
.tn-look .tabs button{flex:none;height:40px;padding:0 18px;border-radius:999px;border:1px solid var(--t-linea);background:transparent;color:var(--t-cafe);font:600 11px/1 var(--t-f);letter-spacing:.16em;text-transform:uppercase;cursor:pointer;transition:.25s}\
.tn-look .tabs button.on{background:var(--t-cafe);color:var(--t-crudo);border-color:var(--t-cafe)}\
.tn-look .pn{display:none}.tn-look .pn.on{display:block;animation:tnFade .6s ease}\
@keyframes tnFade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\
.tn-look .ph{position:relative;border-radius:8px;overflow:hidden;aspect-ratio:4/5}\
.tn-look .ph img{width:100%;height:100%;object-fit:cover}\
.tn-look .ph span{position:absolute;left:16px;bottom:16px;right:16px;color:var(--t-crudo);font:400 34px/1 var(--t-s);text-shadow:0 2px 16px rgba(0,0,0,.4)}\
.tn-look .ls{margin-top:-46px;position:relative;z-index:2;background:var(--t-crudo);border-radius:10px;margin-left:14px;margin-right:14px;box-shadow:0 24px 50px -28px rgba(36,28,22,.5)}\
.tn-look .ls a{display:flex;gap:12px;align-items:center;padding:12px;border-top:1px solid var(--t-linea);text-decoration:none;color:var(--t-cafe)}.tn-look .ls a:first-child{border-top:0}\
.tn-look .ls img{width:58px;height:72px;object-fit:cover;border-radius:4px;background:var(--t-lino)}\
.tn-look .ls span{flex:1;min-width:0}.tn-look .ls b{display:block;font:500 13px/1.3 var(--t-f);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\
.tn-look .ls span span{font:700 14px/1 var(--t-f);display:block;margin-top:6px}.tn-look .ls s{font-weight:400;opacity:.5;margin-left:6px;font-size:12px}\
/* beneficios */\
.tn-ben{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--t-linea)}\
.tn-ben div{padding:24px 14px 24px 0;border-bottom:1px solid var(--t-linea)}\
.tn-ben div:nth-child(odd){border-right:1px solid var(--t-linea)}.tn-ben div:nth-child(even){padding-left:16px}\
.tn-ben .ic{width:26px;height:26px;color:var(--t-mar);margin-bottom:12px}\
.tn-ben b{display:block;font:400 24px/1.05 var(--t-s);margin-bottom:6px}.tn-ben span{font:400 12.5px/1.45 var(--t-f);color:var(--t-cafe2)}\
/* locales */\
.tn-loc{background:var(--t-crudo)}\
.tn-loc .ci{font:600 10.5px/1 var(--t-f);letter-spacing:.26em;text-transform:uppercase;color:var(--t-oliva);margin:26px 0 4px}\
.tn-loc a.lc{display:flex;gap:14px;align-items:center;padding:16px 0;border-bottom:1px solid var(--t-linea);text-decoration:none;color:var(--t-cafe)}\
.tn-loc a.lc .ic{color:var(--t-mar)}\
.tn-loc a.lc b{display:block;font:400 23px/1.05 var(--t-s)}.tn-loc a.lc span{font:400 12.5px/1.4 var(--t-f);color:var(--t-cafe2)}\
.tn-loc a.lc em{margin-left:auto;font:600 10px/1 var(--t-f);font-style:normal;letter-spacing:.16em;text-transform:uppercase;white-space:nowrap}\
/* grilla ig */\
.tn-ig .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;margin:0 -20px}\
.tn-ig .g3 a{position:relative;aspect-ratio:1;overflow:hidden;display:block}\
.tn-ig .g3 img{width:100%;height:100%;object-fit:cover;transition:transform .8s}\
.tn-ig .g3 a:hover img{transform:scale(1.08)}\
.tn-ig .us{display:flex;align-items:center;gap:12px;margin-bottom:22px}\
.tn-ig .us i{width:52px;height:52px;border-radius:50%;background:var(--t-crudo) url(" + M + "logo.png) center/118% auto no-repeat;border:1px solid var(--t-linea);flex:none}\
.tn-ig .us b{display:block;font:600 15px/1.2 var(--t-f)}.tn-ig .us span{font:400 12.5px/1.3 var(--t-f);color:var(--t-cafe2)}\
.tn-ig .us a{margin-left:auto}\
/* cierre */\
.tn-fin{position:relative;height:92svh;min-height:520px;overflow:hidden;color:var(--t-crudo);display:flex;align-items:flex-end}\
.tn-fin video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.tn-fin:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,15,11,.1),rgba(20,15,11,.7))}\
.tn-fin .tx{position:relative;z-index:2;padding:0 20px 44px}\
.tn-fin h2{font-size:clamp(54px,16vw,110px);line-height:.88;margin:0 0 22px;color:var(--t-crudo)}\
.tn-fin h2 em{color:#ecd3a9}\
/* banner de categoría */\
.tn-cat{position:relative;height:320px;width:100vw;margin:0 0 18px calc(50% - 50vw);overflow:hidden;color:var(--t-crudo);display:flex;align-items:flex-end}\
.tn-cat img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:tnZoom 10s ease-out forwards;transform:scale(1.08)}\
.tn-cat:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,15,11,.05),rgba(20,15,11,.7))}\
.tn-cat div{position:relative;z-index:2;padding:0 20px 24px}\
.tn-cat small{display:block;font:600 10.5px/1 var(--t-f);letter-spacing:.3em;text-transform:uppercase;color:#eadcc4;margin-bottom:10px}\
.tn-cat h2{font:400 clamp(52px,15vw,90px)/.9 var(--t-s);margin:0}\
html body h1.tn-h1{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\
/* ficha */\
.tn-px{padding:56px 20px 10px;background:var(--t-lino);margin:30px 0 0}\
.tn-px h2{font-size:clamp(40px,12vw,64px);margin-bottom:22px}\
.tn-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:10px}\
.tn-px .vv figure{margin:0;position:relative;border-radius:8px;overflow:hidden;aspect-ratio:9/16;background:#000}\
.tn-px .vv video{width:100%;height:100%;object-fit:cover}\
.tn-px .vv figcaption{position:absolute;left:10px;bottom:10px;display:flex;gap:6px;align-items:center;font:600 9.5px/1 var(--t-f);letter-spacing:.14em;text-transform:uppercase;color:#fff}\
.tn-px .vv figcaption .ic{width:12px;height:12px}\
.tn-px .ff{display:grid;grid-template-columns:2fr 1fr;grid-template-rows:1fr 1fr;gap:10px;margin-top:10px;height:420px}\
.tn-px .ff img{width:100%;height:100%;object-fit:cover;border-radius:8px}.tn-px .ff img:first-child{grid-row:1/3}\
.tn-px .po{margin:40px 0 0;padding:0;list-style:none;border-top:1px solid var(--t-linea)}\
.tn-px .po li{display:flex;gap:16px;padding:18px 0;border-bottom:1px solid var(--t-linea)}\
.tn-px .po i{font:400 30px/1 var(--t-s);font-style:italic;color:var(--t-mar);min-width:34px}\
.tn-px .po b{display:block;font:600 14px/1.3 var(--t-f);margin-bottom:4px}.tn-px .po span{font:400 13px/1.5 var(--t-f);color:var(--t-cafe2)}\
.tn-px .ban{position:relative;margin:40px -20px 0;height:520px;overflow:hidden;color:var(--t-crudo);display:flex;align-items:flex-end}\
.tn-px .ban video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.tn-px .ban:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 40%,rgba(20,15,11,.75))}\
.tn-px .ban div{position:relative;z-index:2;padding:0 20px 30px}\
.tn-px .ban h3{font-size:48px;line-height:.95;margin-bottom:18px}\
.tn-wab{display:flex!important;align-items:center;justify-content:center;gap:10px;height:50px;border:1px solid var(--t-cafe);border-radius:999px;color:var(--t-cafe)!important;text-decoration:none!important;font:600 11px/1 var(--t-f);letter-spacing:.18em;text-transform:uppercase;margin:0 0 18px}\
/* carrito */\
.tn-tip{margin:14px 0;padding:16px;border-radius:10px;background:var(--t-lino);display:flex;gap:12px;align-items:flex-start}\
.tn-tip .ic{color:var(--t-oliva);width:22px;height:22px;margin-top:2px}\
.tn-tip small{display:block;font:600 9.5px/1 var(--t-f);letter-spacing:.22em;text-transform:uppercase;color:var(--t-oliva);margin-bottom:6px}\
.tn-tip p{margin:0;font:400 13px/1.5 var(--t-f);color:var(--t-cafe)}\
.tn-toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,30px);opacity:0;z-index:100002;background:var(--t-cafe);color:var(--t-crudo);padding:14px 22px;border-radius:999px;font:600 12px/1 var(--t-f);letter-spacing:.1em;transition:.4s;pointer-events:none}.tn-toast.on{opacity:1;transform:translate(-50%,0)}\
/* ===== tienda completa: tema Rio con la estética Tannery ===== */\
html body .js-head-main,html body .head-main{background:rgba(241,236,227,.94)!important;backdrop-filter:blur(10px);border-bottom:1px solid var(--t-linea)!important;box-shadow:none!important}\
html body .js-head-main svg,html body .js-head-main .icon-inline{color:var(--t-cafe)!important;fill:var(--t-cafe)}\
html body .section-adbar,html body .js-adbar,html body [class*=adbar]{background:var(--t-cafe)!important;color:#e9dcc6!important}\
html body [class*=adbar] *{color:#e9dcc6!important;font-family:var(--t-f)!important;letter-spacing:.16em!important}\
html body h1:not(.tn *),html body .h1:not(.tn *),html body .js-product-name{font-family:var(--t-s)!important;font-weight:400!important;letter-spacing:-.01em!important;text-transform:none!important}\
html body.template-product h1,html body .js-product-name{font-size:38px!important;line-height:1!important}\
html body h2:not(.tn *):not(.tn-cat *){font-family:var(--t-s)!important;font-weight:400!important;letter-spacing:-.01em!important}\
html body .btn-primary,html body .js-addtocart,html body .js-ajax-cart-submit,html body input[type=submit].btn{background:var(--t-cafe)!important;border-color:var(--t-cafe)!important;color:var(--t-crudo)!important;border-radius:999px!important;letter-spacing:.2em!important;font-family:var(--t-f)!important;font-weight:600!important}\
html body .btn-secondary,html body .btn-default{border-radius:999px!important;border-color:var(--t-cafe)!important;color:var(--t-cafe)!important;background:transparent!important}\
html body .item-product .btn,html body .js-item-product .btn,html body .js-item-product [class*=btn]{background:var(--t-cafe)!important;color:var(--t-crudo)!important;border-color:var(--t-cafe)!important;border-radius:999px!important}\
html body .js-item-product .item-name,html body .item-name{font:500 13.5px/1.35 var(--t-f)!important;color:var(--t-cafe)!important}\
html body .js-item-product .item-price,html body .item-price{font:700 15px/1 var(--t-f)!important;color:var(--t-cafe)!important}\
html body .js-item-product .item-image,html body .item-image{border-radius:6px;overflow:hidden;background:var(--t-crudo)}\
html body .label,html body .js-offer-label,html body [class*=label-offer],html body .item-label{background:var(--t-cafe)!important;color:var(--t-crudo)!important;border-radius:999px!important;font-family:var(--t-f)!important;letter-spacing:.1em}\
html body .js-variation-option.selected,html body .btn-variant.selected,html body .btn-variant-content.selected{background:var(--t-cafe)!important;color:var(--t-crudo)!important;border-color:var(--t-cafe)!important}\
html body .btn-variant,html body .btn-variant-content{border-radius:8px!important;border-color:var(--t-linea)!important}\
html body .modal,html body .modal-content,html body #modal-cart .modal-body,html body #modal-cart{background:var(--t-arena)!important}\
html body #modal-cart .modal-header{font-family:var(--t-s)!important}\
html body .js-ship-free-rest,html body .js-ship-free-rest *{color:var(--t-cafe)!important}\
html body .js-bar-progress-active,html body .bar-progress-active{background:var(--t-mar)!important}\
html body .js-bar-progress,html body .bar-progress{background:rgba(36,28,22,.1)!important}\
html body .js-cart-total,html body .js-ajax-cart-total{color:var(--t-cafe)!important}\
html body .breadcrumbs,html body .breadcrumbs a{font:500 10.5px/1.5 var(--t-f)!important;letter-spacing:.14em;text-transform:uppercase;color:var(--t-oliva)!important}\
html body footer.js-footer,html body .js-footer{background:var(--t-cafe)!important;color:#e9dcc6!important}\
html body .js-footer *:not(img):not(svg):not(path):not(.nvx-fm *){color:#e9dcc6!important;border-color:rgba(233,220,198,.18)!important}\
html body .js-footer input{background:transparent!important}\
html body .js-footer-legal,html body .footer-legal{background:var(--t-cafe)!important}\
html body .js-footer .footer-payship img,html body .js-footer [class*=payment] img{filter:grayscale(1) brightness(1.6);opacity:.7}\
html body .js-footer svg{fill:#e9dcc6}\
html body .js-notification-cookie-banner{background:var(--t-cafe)!important;color:#e9dcc6!important}\
html body .js-notification-cookie-banner *{color:#e9dcc6!important;border-color:rgba(233,220,198,.4)!important}\
html body a.btn-whatsapp{background:var(--t-cafe)!important;box-shadow:0 12px 30px -10px rgba(36,28,22,.6)!important}\
html body a.btn-whatsapp svg,html body a.btn-whatsapp path{fill:var(--t-crudo)!important;color:var(--t-crudo)!important}\
html body.template-home .js-home-sections-container>section{display:none!important}\
";
  var st = document.createElement('style');
  st.id = 'tn-css'; st.textContent = css;
  document.head.appendChild(st);

  // ---------- utilidades ----------
  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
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

  // ---------- productos en vivo (de la propia tienda) ----------
  var cache = {};
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html');
      return $$('.js-item-product', doc).map(function (it) {
        var a = $('a[href*="/productos/"]', it), img = $('img', it), v = {};
        try { var vv = JSON.parse(it.getAttribute('data-variants') || '[]'); v = vv.filter(function (x) { return x.available; })[0] || vv[0] || {}; } catch (e) {}
        var ss = img ? (img.getAttribute('data-srcset') || img.getAttribute('srcset') || img.getAttribute('data-src') || img.getAttribute('src') || '') : '';
        var m = ss.match(/(\/\/[^\s,]+?\.(?:webp|jpg|jpeg|png))/);
        var src = m ? 'https:' + m[1].replace(/-\d+-0\.(webp|jpg|jpeg|png)$/, '-640-0.$1') : '';
        var nm = (a && (a.getAttribute('title') || a.getAttribute('aria-label'))) || (($('.js-item-name, .item-name', it) || {}).textContent || '').trim();
        return {
          url: a ? a.getAttribute('href').split('?')[0] : '#',
          nombre: nm,
          img: src,
          precio: v.price_number || 0,
          antes: v.compare_at_price_number || 0,
          precioTxt: (v.price_short || '').replace(/,00$/, ''),
          antesTxt: (v.compare_at_price_short || '').replace(/,00$/, ''),
          hay: v.available !== false
        };
      }).filter(function (p) { return p.img && p.nombre; });
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function off(p) { return p.antes > p.precio && p.precio ? Math.round((1 - p.precio / p.antes) * 100) : 0; }
  function tarjeta(p) {
    var o = off(p);
    return '<a class="tn-pc" href="' + p.url + '"><span class="ft"><img loading="lazy" decoding="async" src="' + p.img + '" alt="">' +
      (o ? '<span class="of">' + o + '% OFF</span>' : '') + '</span><span class="nm">' + p.nombre + '</span>' +
      '<span class="pr"><b>' + p.precioTxt + '</b>' + (o ? '<s>' + p.antesTxt + '</s>' : '') + '</span>' +
      (p.precio ? '<span class="cu">3 cuotas sin interés de ' + plata(p.precio / 3) + '</span>' : '') + '</a>';
  }
  function llenarRail(rail, ruta, filtro) {
    rail.innerHTML = '<span class="tn-sk"></span><span class="tn-sk"></span>';
    traer(ruta).then(function (ps) {
      ps = ps.filter(function (p) { return p.hay; });
      if (filtro) { var f = ps.filter(function (p) { return filtro.test(p.nombre); }); if (f.length >= 4) ps = f.concat(ps.filter(function (p) { return f.indexOf(p) < 0; })); }
      rail.innerHTML = ps.slice(0, 12).map(tarjeta).join('');
    });
  }
  function mini(cont, ruta, n) {
    traer(ruta).then(function (ps) {
      cont.innerHTML = ps.filter(function (p) { return p.hay; }).slice(0, n).map(function (p) {
        return '<a href="' + p.url + '"><img src="' + p.img + '" alt=""><span><b>' + p.nombre + '</b><span>' + p.precioTxt + (off(p) ? '<s>' + p.antesTxt + '</s>' : '') + '</span></span>' + ICO.fl + '</a>';
      }).join('');
    });
  }

  // ---------- destacadas (como en su Instagram: SS27 y Locales, más looks de la temporada) ----------
  var LOCALES = [
    ['Rosario', [
      ['Alto Rosario Shopping', 'Local 008 · Junín 501'],
      ['Portal Rosario Shopping', 'Local 2128 · Nansen 323'],
      ['Paseo del Siglo', 'Córdoba 1646'],
      ['Paso del Bosque', 'Av. Sorrento 7000'],
      ['Outlet Sur Huapi-Tannery', 'San Martín 5371']]],
    ['Córdoba', [
      ['Córdoba Shopping', 'Local 104 · José de Goyechea 2851'],
      ['Patio Olmos Shopping', 'Local 231-232 · Vélez Sarsfield 361'],
      ['Tienda Karmya', 'Dinosaurio Mall · Rodríguez del Busto 4086']]]
  ];
  function mapa(n, d, c) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Tannery ' + n + ' ' + d + ' ' + c); }
  var HIST = [
    { t: 'SS27', ico: M + 'f01.jpg', url: '/2027/', bt: 'Ver Summer 27', s: [{ i: 'f01.jpg', p: 'Enjoy the summer.' }, { i: 'f05.jpg', p: 'Colección SS27, en locales y online.' }, { i: 'f07.jpg', p: 'Polos para todo el verano.' }, { i: 'f10.jpg', p: 'La clave de un buen outfit está en los detalles.' }] },
    { t: 'Lino', ico: M + 'f03.jpg', url: '/2027/camisas7/', bt: 'Ver camisas', s: [{ i: 'f03.jpg', p: 'Lino premium: fresco y liviano.' }, { i: 'f16.jpg', p: 'La tela del verano.' }, { i: 'f02.jpg', p: 'Tu outfit total lino.' }] },
    { t: 'Pileta', ico: M + 'f12.jpg', url: '/2027/shorts6/', bt: 'Ver shorts', s: [{ i: 'f12.jpg', p: 'Shorts de baño SS27.' }, { i: 'f14.jpg', p: 'Para la pileta y la playa.' }, { i: 'f04.jpg', p: 'Estampas para la temporada.' }] },
    { t: 'Locales', ico: '', lg: true, url: '/locales/', bt: 'Ver locales', s: LOCALES.map(function (c) { return { card: c }; }) }
  ];
  var sv, svI = 0, svJ = 0, svT;
  function abrir(i) {
    if (!sv) {
      sv = h('<div class="tn tn-sv"><div class="md"></div><div class="bars"></div><div class="top"><span class="av"></span><span>tanneryargentina <small></small></span><button aria-label="Cerrar">' + ICO.x + '</button></div><span class="tap l"></span><span class="tap r"></span><div class="pie"></div></div>');
      body.appendChild(sv);
      $('.top button', sv).onclick = cerrar;
      $('.tap.l', sv).onclick = function () { paso(-1); };
      $('.tap.r', sv).onclick = function () { paso(1); };
    }
    HIST[i].s.forEach(function (s) { if (s.i) { var im = new Image(); im.src = M + s.i; } });
    svI = i; svJ = 0; sv.classList.add('on'); document.documentElement.style.overflow = 'hidden'; mostrar();
  }
  function cerrar() { clearTimeout(svT); sv.classList.remove('on'); document.documentElement.style.overflow = ''; }
  function paso(d) {
    svJ += d; if (svJ < 0) svJ = 0;
    if (svJ >= HIST[svI].s.length) { if (svI < HIST.length - 1) { svI++; svJ = 0; } else return cerrar(); }
    mostrar();
  }
  function mostrar() {
    clearTimeout(svT);
    var g = HIST[svI], s = g.s[svJ];
    $('.top small', sv).textContent = '· ' + g.t;
    $('.bars', sv).innerHTML = g.s.map(function (_, k) { return '<i><b style="width:' + (k < svJ ? '100%' : '0') + '"></b></i>'; }).join('');
    if (s.card) {
      $('.md', sv).innerHTML = '<div class="card"><h5>' + s.card[0] + '</h5><ul>' + s.card[1].map(function (l) { return '<li>' + ICO.pin + '<div><b>' + l[0] + '</b><span>' + l[1] + '</span></div></li>'; }).join('') + '</ul></div>';
      $('.pie', sv).innerHTML = '<a class="btn cl" href="' + g.url + '">' + g.bt + ' ' + ICO.fl + '</a>';
    } else {
      $('.md', sv).innerHTML = '<img src="' + M + s.i + '" alt="">';
      $('.pie', sv).innerHTML = '<h4>' + g.t + '</h4><p>' + s.p + '</p><a class="btn cl" href="' + g.url + '">' + g.bt + ' ' + ICO.fl + '</a>';
    }
    var bar = $$('.bars i b', sv)[svJ];
    bar.style.transition = 'width 5500ms linear';
    requestAnimationFrame(function () { requestAnimationFrame(function () { bar.style.width = '100%'; }); });
    svT = setTimeout(function () { paso(1); }, 5500);
  }

  // ---------- portada ----------
  var PRENDAS = [
    ['Camisas', '/2027/camisas7/'], ['Bermudas', '/2027/bermudas6/'], ['Polos', '/2027/polos7/'], ['Remeras', '/2027/remeras6/'],
    ['Shorts de baño', '/2027/shorts6/'], ['Pantalones', '/2027/pantalones7/'], ['Jeans', '/2027/jeans7/'], ['Abrigos', '/2027/abrigos7/']
  ];
  var LOOKS = [
    ['Pileta', 'f12.jpg', 'Sol, agua y lino.', '/2027/shorts6/'],
    ['Ciudad', 'f05.jpg', 'Total navy, de día y de noche.', '/2027/pantalones7/'],
    ['Atardecer', 'f01.jpg', 'Camisa oscura y anteojos.', '/2027/camisas7/'],
    ['Club', 'f07.jpg', 'El polo del verano.', '/2027/polos7/']
  ];
  var REELS = [['v08', 'Lino premium'], ['v01', '¿Por qué el lino?'], ['v03', 'Bermuda de lino'], ['v04', 'Fresco y cómodo todo el día'], ['v06', '4 outfits para el verano'], ['v07', 'Abrigos de verano'], ['v02', 'Looks en el local'], ['v09', 'Get ready with me']];

  function portada() {
    var cont = $('.js-home-sections-container');
    if (!cont || $('.tn-home')) return;
    var cinta = ['Envío gratis desde $190.000', '3 cuotas sin interés', '6 cuotas desde $250.000', '10% OFF con transferencia', '30 días para cambiarlo gratis', 'Locales en Rosario y Córdoba'];
    var c2 = cinta.concat(cinta).map(function (t) { return '<span>' + t + '</span>'; }).join('');
    var nodo = h('<div class="tn tn-home">' +
      '<section class="tn-hero">' + vid('v08', 'autoplay') +
        '<span class="lt">Summer 27 · Tannery</span>' +
        '<div class="tx"><div class="tg"><i></i>SS27 · Nueva temporada</div>' +
        '<h1><span><b>Enjoy</b></span><span><b><em>the summer.</em></b></span></h1>' +
        '<p>Lino premium, polos y shorts de baño para la temporada. En locales y online.</p>' +
        '<div class="bts"><a class="btn cl" href="/2027/">Ver Summer 27 ' + ICO.fl + '</a><a class="btn li" href="/sale/">Sale</a></div></div>' +
      '</section>' +
      '<div class="tn-cinta"><div>' + c2 + '</div></div>' +
      '<div class="tn-dest">' + HIST.map(function (g, i) { return '<button data-h="' + i + '"><span class="ar"><i' + (g.lg ? ' class="lg"' : ' style="background-image:url(' + g.ico + ')"') + '></i></span><small>' + g.t + '</small></button>'; }).join('') + '</div>' +
      '<section class="sec" style="padding-top:44px"><div class="hd rv"><div><div class="eb">Summer 27</div><h2>Comprá por <em>prenda</em></h2></div></div>' +
        '<div class="tn-pr rv">' + PRENDAS.map(function (p) { return '<a href="' + p[1] + '" data-r="' + p[1] + '"><span class="im"><img alt="" loading="lazy"></span><b>' + p[0] + ' ' + ICO.fl + '</b><small>Ver todo</small></a>'; }).join('') + '</div></section>' +
      '<section class="sec tn-lino"><div class="fot rv"><img class="a" src="' + M + 'f03.jpg" alt="" loading="lazy"><img class="b" src="' + M + 'f16.jpg" alt="" loading="lazy">' +
        '<span class="sello"><svg viewBox="0 0 100 100"><defs><path id="tnc" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0"/></defs><text style="font:600 8.6px Manrope,sans-serif;letter-spacing:3.2px;fill:#3a2e25"><textPath href="#tnc">LINO PREMIUM · SS27 · TANNERY · </textPath></text></svg>Lino</span></div>' +
        '<div class="rv"><div class="eb">La tela del verano</div><h2>Lino <em>premium</em></h2>' +
        '<p class="lead">Prendas frescas y livianas para esta temporada: camisas, bermudas y pantalones de lino para el día y para la noche.</p>' +
        '<ul class="pt"><li><b>Fresco</b>respira con el calor</li><li><b>Liviano</b>cae natural</li><li><b>Versátil</b>de la pileta a la cena</li></ul></div>' +
        '<div class="tn-rail rv" data-rail="/2027/camisas7/"></div>' +
        '<div style="margin-top:26px" class="rv"><a class="btn os" href="/2027/camisas7/">Ver todas las camisas ' + ICO.fl + '</a></div></section>' +
      '<section class="sec tn-reels"><div class="hd rv"><div><div class="eb">@tanneryargentina</div><h2>En <em>movimiento</em></h2></div><a href="' + IG + '" target="_blank" rel="noopener">Instagram</a></div>' +
        '<div class="tn-rl">' + REELS.slice(1).map(function (r) { return '<figure>' + vid(r[0]) + '<figcaption><small>' + ICO.play + 'Reel</small>' + r[1] + '</figcaption></figure>'; }).join('') + '</div></section>' +
      '<section class="sec tn-look"><div class="hd rv"><div><div class="eb">Shop the look</div><h2>Armá tu <em>look</em></h2></div></div>' +
        '<div class="tabs rv">' + LOOKS.map(function (l, i) { return '<button data-t="' + i + '"' + (i ? '' : ' class="on"') + '>' + l[0] + '</button>'; }).join('') + '</div>' +
        LOOKS.map(function (l, i) { return '<div class="pn' + (i ? '' : ' on') + '" data-p="' + i + '"><div class="ph"><img src="' + M + l[1] + '" alt="" loading="lazy"><span>' + l[2] + '</span></div><div class="ls" data-m="' + l[3] + '"></div></div>'; }).join('') +
      '</section>' +
      '<section class="sec" style="padding-top:20px"><div class="tn-ben rv">' +
        '<div>' + ICO.camion + '<b>Envío gratis</b><span>En compras desde $190.000. Despacho en 24 a 48 hs hábiles.</span></div>' +
        '<div>' + ICO.tarjeta + '<b>3 cuotas sin interés</b><span>Y 6 cuotas sin interés desde $250.000.</span></div>' +
        '<div>' + ICO.banco + '<b>10% OFF</b><span>Pagando con transferencia.</span></div>' +
        '<div>' + ICO.cambio + '<b>30 días</b><span>Para cambiarlo gratis si no te queda.</span></div>' +
      '</div></section>' +
      '<section class="sec tn-loc"><div class="hd rv"><div><div class="eb">Visitanos</div><h2>Nuestros <em>locales</em></h2></div><a href="/locales/">Ver todos</a></div>' +
        LOCALES.map(function (c) { return '<div class="rv"><div class="ci">' + c[0] + '</div>' + c[1].map(function (l) { return '<a class="lc" href="' + mapa(l[0], l[1], c[0]) + '" target="_blank" rel="noopener">' + ICO.pin + '<div><b>' + l[0] + '</b><span>' + l[1] + '</span></div><em>Cómo llego</em></a>'; }).join('') + '</div>'; }).join('') +
      '</section>' +
      '<section class="sec tn-ig"><div class="us rv"><i></i><div><b>@tanneryargentina</b><span>Your style, your way.</span></div><a class="btn os" style="height:42px;padding:0 18px" href="' + IG + '" target="_blank" rel="noopener">' + ICO.ig + ' Seguir</a></div>' +
        '<div class="g3 rv">' + ['f02', 'f06', 'f08', 'f11', 'f09', 'f13', 'f15', 'f10', 'f04'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener"><img loading="lazy" src="' + M + f + '.jpg" alt=""></a>'; }).join('') + '</div></section>' +
      '<section class="tn-fin">' + vid('v05') + '<div class="tx rv"><div class="eb" style="color:#e8d5b5">Tannery</div><h2>Your style,<br><em>your way.</em></h2><a class="btn cl" href="/2027/">Ver la colección ' + ICO.fl + '</a></div></section>' +
    '</div>');
    cont.insertBefore(nodo, cont.firstChild);
    $$('.tn-dest button', nodo).forEach(function (b) { b.onclick = function () { abrir(+b.getAttribute('data-h')); }; });
    $$('.tn-pr a', nodo).forEach(function (a) { traer(a.getAttribute('data-r')).then(function (ps) { var p = ps.filter(function (x) { return x.hay; })[0] || ps[0]; if (p) $('img', a).src = p.img; }); });
    $$('[data-rail]', nodo).forEach(function (r) { llenarRail(r, r.getAttribute('data-rail'), /lino/i); });
    $$('.tn-look .tabs button', nodo).forEach(function (b) {
      b.onclick = function () {
        $$('.tn-look .tabs button', nodo).forEach(function (x) { x.classList.toggle('on', x === b); });
        $$('.tn-look .pn', nodo).forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-p') === b.getAttribute('data-t')); });
      };
    });
    $$('.tn-look .ls', nodo).forEach(function (c) { mini(c, c.getAttribute('data-m'), 3); });
    revelar(nodo); videosVisibles(nodo);
  }

  // ---------- categorías ----------
  var BAN = [
    [/camisa/, 'f06.jpg'], [/bermuda/, 'f10.jpg'], [/polo/, 'f07.jpg'], [/remera/, 'f16.jpg'], [/short/, 'f12.jpg'],
    [/pantalon/, 'f05.jpg'], [/jean/, 'f09.jpg'], [/abrigo|buzo|sweater/, 'f09.jpg'], [/sale/, 'f01.jpg'], [/accesorio|billetera|cinto|gorra|perfume|medias|boxer|bufanda|calzado/, 'f15.jpg'], [/2027/, 'f03.jpg']
  ];
  function categoria() {
    if ($('.tn-cat')) return;
    var p = location.pathname.toLowerCase(), img = 'f03.jpg';
    for (var i = 0; i < BAN.length; i++) if (BAN[i][0].test(p)) { img = BAN[i][1]; break; }
    var h1 = $('h1'); if (!h1) return;
    var t = h1.textContent.trim();
    var sup = /\/sale\//.test(p) ? 'Sale' : /\/accesorios\//.test(p) ? 'Accesorios' : 'Summer 27';
    var ban = h('<section class="tn tn-cat"><img src="' + M + img + '" alt=""><div><small>' + sup + '</small><h2>' + t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() + '</h2></div></section>');
    // sube desde el título hasta el bloque que todavía no contiene la grilla de productos
    var ref = h1;
    while (ref.parentElement && ref.parentElement !== body && !ref.parentElement.querySelector('.js-item-product')) ref = ref.parentElement;
    ref.parentNode.insertBefore(ban, ref);
    h1.classList.add('tn-h1');
  }

  // ---------- ficha de producto ----------
  var MAT = [
    [/lino/i, ['v01', 'v08', 'v03'], ['f03', 'f16', 'f02'], 'Lino'],
    [/short|baño|bano/i, ['v04', 'v06'], ['f12', 'f14', 'f13'], 'Pileta'],
    [/polo/i, ['v06', 'v02'], ['f07', 'f08', 'f05'], 'Polo'],
    [/camisa/i, ['v01', 'v02', 'v09'], ['f06', 'f01', 'f11'], 'Camisa'],
    [/bermuda/i, ['v03', 'v06'], ['f10', 'f09', 'f12'], 'Bermuda'],
    [/pantal|jean/i, ['v02', 'v09'], ['f05', 'f06', 'f01'], 'Pantalón'],
    [/abrigo|campera|buzo|sweater|saco/i, ['v07', 'v04'], ['f09', 'f05', 'f06'], 'Abrigo'],
    [/./, ['v02', 'v06', 'v04'], ['f01', 'f07', 'f10'], 'Look']
  ];
  function ficha() {
    var nm = $('.js-product-name') || $('h1');
    if (!nm || $('.tn-px')) return;
    var nombre = nm.textContent.trim(), k = hashTxt(nombre), m;
    for (var i = 0; i < MAT.length; i++) if (MAT[i][0].test(nombre)) { m = MAT[i]; break; }
    // botón de consulta por WhatsApp debajo de Agregar al carrito
    var add = $('.js-addtocart');
    if (add && !$('.tn-wab')) add.insertAdjacentElement('afterend', h('<a class="tn tn-wab" href="' + wa('Hola Tannery! Quiero consultar por: ' + nombre) + '" target="_blank" rel="noopener">' + ICO.wa + ' Consultá por WhatsApp</a>'));
    var vs = rotar(m[1], k), fs = rotar(m[2], k);
    var todos = ['v01', 'v02', 'v03', 'v04', 'v05', 'v06', 'v07', 'v08', 'v09'].filter(function (v) { return vs.indexOf(v) < 0; });
    var vb = todos[k % todos.length];
    var bloque = h('<section class="tn tn-px">' +
      '<div class="eb rv">Así se lleva</div><h2 class="rv">' + m[3] + ' <em>en movimiento</em></h2>' +
      '<div class="vv rv">' + vs.slice(0, 2).map(function (v) { return '<figure>' + vid(v) + '<figcaption>' + ICO.play + ' @tanneryargentina</figcaption></figure>'; }).join('') + '</div>' +
      '<div class="ff rv">' + fs.map(function (f) { return '<img loading="lazy" src="' + M + f + '.jpg" alt="">'; }).join('') + '</div>' +
      '<ul class="po rv">' +
        '<li><i>01</i><div><b>¿No te queda? 30 días para cambiarlo</b><span>Tenés 30 días para cambiarlo gratis.</span></div></li>' +
        '<li><i>02</i><div><b>Envío a todo el país</b><span>Despacho en 24 a 48 hs hábiles por Correo Argentino, Andreani u OCA. Gratis desde $190.000.</span></div></li>' +
        '<li><i>03</i><div><b>Pagá como quieras</b><span>3 cuotas sin interés, 6 desde $250.000 o 10% OFF con transferencia.</span></div></li>' +
        '<li><i>04</i><div><b>8 locales para verlo en persona</b><span>En Rosario y Córdoba.</span></div></li>' +
      '</ul>' +
      '<div class="ban">' + vid(vb) + '<div><h3>Enjoy <em>the summer.</em></h3><a class="btn cl" href="/2027/">Seguir comprando ' + ICO.fl + '</a></div></div>' +
    '</section>');
    var ref = $('[data-store="complementary-products"]') || $('[data-store^="product-related"]') || $('.js-footer');
    var sec = ref && (ref.closest('section') || ref);
    if (sec && sec.parentNode) sec.parentNode.insertBefore(bloque, sec); else body.appendChild(bloque);
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito: tip de estilo según lo que lleva ----------
  var TIPS = [
    [/lino/i, 'El lino se lleva mejor con tonos de la misma familia: arena, blanco y beige. Sumale una bermuda clara y listo para el verano.'],
    [/short|baño/i, 'Para ir de la pileta al almuerzo: short de baño con una camisa de lino abierta encima.'],
    [/polo/i, 'Polo con bermuda de gabardina y cinto de cuero: el look de club que funciona todo el día.'],
    [/camisa/i, 'Una camisa lisa combina con todo: probala con pantalón de lino o con jean y las mangas arremangadas.'],
    [/bermuda/i, 'Bermuda clara con remera blanca o polo navy: simple, fresco y siempre queda bien.'],
    [/pantal|jean/i, 'Pantalón con camisa por dentro y cinto en el mismo tono que el calzado: más prolijo sin esfuerzo.'],
    [/remera/i, 'Remera lisa debajo de una camisa abierta: el combo más fácil del verano.'],
    [/./, 'Combiná prendas en tonos neutros (arena, navy y blanco): todo queda con todo y armás más looks con menos.']
  ];
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent, 10) || 0 : 0; }
  function tip() {
    var modal = $('#modal-cart'); if (!modal) return;
    var lista = $('.js-ajax-cart-list', modal);
    var viejo = $('.tn-tip', modal);
    if (!lista || !cantidad()) { if (viejo) viejo.remove(); return; }
    var txt = lista.textContent, t;
    for (var i = 0; i < TIPS.length; i++) if (TIPS[i][0].test(txt)) { t = TIPS[i][1]; break; }
    if (viejo && viejo.getAttribute('data-t') === t) return;
    if (viejo) viejo.remove();
    var el = h('<div class="tn tn-tip">' + ICO.hoja + '<div><small>Tip de estilo</small><p>' + t + '</p></div></div>');
    el.setAttribute('data-t', t);
    lista.insertAdjacentElement('afterend', el);
  }
  function carrito() {
    if ($('.tn-toast')) return;
    var toast = h('<div class="tn tn-toast">Agregado a tu carrito ✓</div>');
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
    if (T !== 'home' || sessionStorage.getItem('tnIntro')) return;
    sessionStorage.setItem('tnIntro', '1');
    var el = h('<div class="tn-intro"><span class="sol"></span><span class="lg"></span><small>Summer 27</small></div>');
    body.appendChild(el);
    setTimeout(function () { el.classList.add('fuera'); setTimeout(function () { el.remove(); }, 1000); }, 2300);
  }
  function firma() {
    if (window.__nvxFirma || $('script[src*="nevux.ar/firma.js"]')) return;
    var sc = document.createElement('script'); sc.src = 'https://nevux.ar/firma.js'; sc.defer = true; document.head.appendChild(sc);
  }
  function waTema() {
    var b = $('a.btn-whatsapp');
    if (b && T === 'product') { var n = $('.js-product-name'); if (n) b.href = wa('Hola Tannery! Quiero consultar por: ' + n.textContent.trim()); }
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
