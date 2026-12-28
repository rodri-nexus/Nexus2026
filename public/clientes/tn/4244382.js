/* Nevux · Donamari (donamaricc.mitiendanube.com · Tiendanube, plantilla Baires)
   Estilo "Sastrería": crema, tabaco, azul noche y dorado, con la flor de lis de la marca.
   Fotos y reels de @donamari_co; productos y precios de la propia tienda. */
(function () {
  if (window.__nvxDonamari) return;
  window.__nvxDonamari = 1;

  var M = 'https://nevux.ar/clientes/donamari/';
  var WA = '543516874601';
  var IG = 'https://www.instagram.com/donamari_co/';
  var DIR = 'Pío Ángulo 329, Bell Ville, Córdoba';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    fl: '<svg viewBox="0 0 24 24" class="ic"><path d="M4 12h15M14 7l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    x: '<svg viewBox="0 0 24 24" class="ic"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.6"/></svg>',
    play: '<svg viewBox="0 0 24 24" class="ic"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
    ig: '<svg viewBox="0 0 24 24" class="ic"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/></svg>',
    wa: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
    reloj: '<svg viewBox="0 0 24 24" class="ic"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
    pago: '<svg viewBox="0 0 24 24" class="ic"><rect x="2.5" y="5" width="19" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M2.5 9.5h19M6 15h4" stroke="currentColor" stroke-width="1.3"/></svg>',
    corona: '<svg viewBox="0 0 24 24" class="ic"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 10H5z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',
    caja: '<svg viewBox="0 0 24 24" class="ic"><path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',
    camion: '<svg viewBox="0 0 24 24" class="ic"><path d="M2 6h11v9H2zM13 9h4l3 3v3h-7z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><circle cx="6" cy="17" r="1.8" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="16.5" cy="17" r="1.8" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>',
    pin: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 21s7-6.3 7-12a7 7 0 1 0-14 0c0 5.7 7 12 7 12z" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="12" cy="9" r="2.4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>',
    cinta: '<svg viewBox="0 0 24 24" class="ic"><path d="M3 9h18v6H3zM7 9v3M11 9v4M15 9v3M19 9v4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Jost:wght@300;400;500;600&display=swap');\
:root{--d-crema:#f3ede3;--d-lino:#e8decf;--d-papel:#faf7f1;--d-tabaco:#6b4f36;--d-noche:#1c2230;--d-tinta:#1a1714;--d-oro:#b08d57;--d-gris:#857a6c;--d-linea:rgba(26,23,20,.13);--d-s:'Cormorant Garamond',Georgia,serif;--d-f:'Jost',system-ui,sans-serif}\
html body{background:var(--d-crema)!important;color:var(--d-tinta);font-family:var(--d-f)!important}\
.dm,.dm *{box-sizing:border-box}.dm{font-family:var(--d-f);color:var(--d-tinta);-webkit-font-smoothing:antialiased}\
.dm .ic{width:18px;height:18px;flex:none;display:inline-block;vertical-align:middle}\
.dm h2,.dm h3{font:500 clamp(38px,11vw,66px)/.98 var(--d-s);letter-spacing:-.01em;margin:0}\
.dm h2,.dm h3,.dm h4,.dm h5{text-transform:none!important}\
.dm h2 em,.dm h3 em{font-style:italic;color:var(--d-tabaco)}\
.dm .eb{display:flex;align-items:center;gap:12px;font:500 10.5px/1 var(--d-f);letter-spacing:.28em;text-transform:uppercase;color:var(--d-tabaco);margin:0 0 16px}\
.dm .eb:before{content:'';width:26px;height:1px;background:var(--d-oro)}\
.dm .sec{padding:64px 20px}\
.dm .hd{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:26px}\
.dm .hd a{font:500 10.5px/1 var(--d-f);letter-spacing:.2em;text-transform:uppercase;color:inherit;text-decoration:none;border-bottom:1px solid var(--d-oro);padding-bottom:5px;white-space:nowrap}\
.dm .rv{opacity:0;transform:translateY(24px);transition:opacity 1s cubic-bezier(.2,.7,.2,1),transform 1s cubic-bezier(.2,.7,.2,1)}.dm .rv.in{opacity:1;transform:none}\
.dm video,.dm img{display:block;max-width:100%}\
.dm .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 26px;background:var(--d-tinta);color:var(--d-crema);font:500 11px/1 var(--d-f);letter-spacing:.22em;text-transform:uppercase;text-decoration:none;border:1px solid var(--d-tinta);transition:.3s}\
.dm .bt.cl{background:transparent;color:inherit;border-color:currentColor}\
.dm .bt.or{background:var(--d-oro);border-color:var(--d-oro);color:var(--d-tinta)}\
.dm .bt .ic{width:16px;height:16px}\
.dm .orn{display:flex;align-items:center;justify-content:center;gap:14px;margin:0 auto 18px;color:var(--d-oro)}\
.dm .orn:before,.dm .orn:after{content:'';width:46px;height:1px;background:currentColor}\
.dm .orn img{width:22px;height:auto}\
/* intro */\
.dm-intro{position:fixed;inset:0;z-index:100000;background:var(--d-crema);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;transition:opacity .9s,visibility .9s}\
.dm-intro.fuera{opacity:0;visibility:hidden}\
.dm-intro .sello{position:relative;width:176px;height:176px}\
.dm-intro svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}\
.dm-intro circle{fill:none;stroke:var(--d-oro);stroke-width:1.2;stroke-dasharray:540;stroke-dashoffset:540;animation:dmTrazo 1.4s cubic-bezier(.6,.1,.2,1) .15s forwards}\
.dm-intro circle.b{stroke-width:.6;animation-delay:.45s;opacity:.7}\
.dm-intro img{position:absolute;left:50%;top:50%;width:108px;transform:translate(-50%,-50%) scale(.9);opacity:0;animation:dmLogo 1s ease .8s forwards}\
.dm-intro .t{font:500 10px/1 var(--d-f);letter-spacing:.42em;text-transform:uppercase;color:var(--d-tabaco);opacity:0;animation:dmLogo .8s ease 1.3s forwards}\
@keyframes dmTrazo{to{stroke-dashoffset:0}}@keyframes dmLogo{to{opacity:1;transform:translate(-50%,-50%) scale(1)}}\
.dm-intro .t{animation-name:dmFade}@keyframes dmFade{to{opacity:1}}\
/* portada */\
.dm-hero{position:relative;height:calc(100svh - 110px);min-height:600px;overflow:hidden;background:var(--d-tinta);color:var(--d-crema)}\
.dm-hero video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.dm-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,16,12,.45),rgba(20,16,12,0) 28%,rgba(20,16,12,.15) 50%,rgba(20,16,12,.88))}\
.dm-hero .mk{position:absolute;inset:14px;border:1px solid rgba(176,141,87,.55);z-index:2;pointer-events:none}\
.dm-hero .tp{position:absolute;top:30px;left:0;right:0;z-index:3;text-align:center;font:500 10px/1 var(--d-f);letter-spacing:.38em;text-transform:uppercase;color:rgba(243,237,227,.85)}\
.dm-hero .tx{position:absolute;left:30px;right:30px;bottom:44px;z-index:3;text-align:center}\
.dm-hero .tx img{width:30px;margin:0 auto 18px}\
.dm-hero h1{font:500 clamp(46px,13vw,96px)/.95 var(--d-s)!important;margin:0 0 16px!important;color:var(--d-crema)!important;letter-spacing:-.01em!important;text-transform:none!important}\
.dm-hero h1 em{font-style:italic;color:#d9bd8c}\
.dm-hero p{font:300 14.5px/1.6 var(--d-f);margin:0 auto 26px;max-width:320px;color:#e5dccd}\
.dm-hero .bts{display:flex;flex-direction:column;gap:10px;align-items:stretch;max-width:300px;margin:0 auto}\
.dm-hero .bt.cl{color:var(--d-crema)}\
/* marcas */\
.dm-marcas{background:var(--d-tinta);color:var(--d-crema);overflow:hidden;white-space:nowrap;padding:18px 0;border-top:1px solid #2c2620}\
.dm-marcas div{display:inline-flex;animation:dmCinta 30s linear infinite}\
.dm-marcas span{display:inline-flex;align-items:center;gap:26px;padding:0 13px;font:italic 500 25px/1 var(--d-s)}\
.dm-marcas span:after{content:'⚜';font-style:normal;font-size:15px;color:var(--d-oro)}\
@keyframes dmCinta{to{transform:translateX(-50%)}}\
/* destacadas */\
.dm-dest{display:flex;gap:18px;overflow-x:auto;padding:26px 20px 6px;scrollbar-width:none;justify-content:flex-start}.dm-dest::-webkit-scrollbar{display:none}\
.dm-dest button{flex:none;background:none;border:0;padding:0;display:flex;flex-direction:column;align-items:center;gap:9px;cursor:pointer;color:var(--d-tinta)}\
.dm-dest .ar{width:74px;height:74px;border-radius:50%;padding:2px;background:conic-gradient(var(--d-oro),#e3cfa6,var(--d-tabaco),var(--d-oro))}\
.dm-dest .ar i{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;border:3px solid var(--d-crema);background:var(--d-papel);color:var(--d-tabaco);overflow:hidden}\
.dm-dest .ar i .ic{width:26px;height:26px}\
.dm-dest .ar i img{width:100%;height:100%;object-fit:cover}\
.dm-dest small{font:500 11px/1 var(--d-f);letter-spacing:.04em}\
.dm-sv{position:fixed;inset:0;z-index:100001;background:#000;display:none;color:#fff}.dm-sv.on{display:block}\
.dm-sv .md{position:absolute;inset:0}.dm-sv .md img{width:100%;height:100%;object-fit:cover}\
.dm-sv .md:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.5),transparent 22%,transparent 55%,rgba(0,0,0,.85));pointer-events:none}\
.dm-sv .bars{position:absolute;top:10px;left:10px;right:10px;display:flex;gap:4px;z-index:3}.dm-sv .bars i{flex:1;height:2px;background:rgba(255,255,255,.3);overflow:hidden}.dm-sv .bars b{display:block;height:100%;background:#fff;width:0}\
.dm-sv .top{position:absolute;top:24px;left:14px;right:8px;display:flex;align-items:center;gap:10px;z-index:3;font:500 13px/1 var(--d-f)}\
.dm-sv .top .av{width:32px;height:32px;border-radius:50%;background:var(--d-crema) url(" + "'" + "https://nevux.ar/clientes/donamari/flor-oro.png" + "'" + ") center/58% no-repeat}\
.dm-sv .top button{margin-left:auto;background:none;border:0;color:#fff;padding:8px}\
.dm-sv .tap{position:absolute;top:80px;bottom:160px;width:40%;z-index:2}.dm-sv .tap.l{left:0}.dm-sv .tap.r{right:0}\
.dm-sv .pie{position:absolute;left:22px;right:22px;bottom:34px;z-index:3}\
.dm-sv .pie h4{font:500 42px/1 var(--d-s);margin:0 0 10px}.dm-sv .pie p{font:300 14px/1.55 var(--d-f);margin:0 0 20px;opacity:.92}\
.dm-sv .pie .bt{background:var(--d-crema);color:var(--d-tinta);border-color:var(--d-crema)}\
.dm-sv .card{position:absolute;inset:0;background:var(--d-noche);display:flex;flex-direction:column;justify-content:center;padding:90px 26px 160px}\
.dm-sv .card img.fl{width:34px;margin-bottom:20px}\
.dm-sv .card h5{font:500 46px/1 var(--d-s);margin:0 0 26px;color:var(--d-crema)}\
.dm-sv .card ul{margin:0;padding:0;list-style:none}.dm-sv .card li{border-top:1px solid rgba(176,141,87,.3);padding:16px 0;font:300 14.5px/1.5 var(--d-f);display:flex;gap:14px;color:#e5dccd}\
.dm-sv .card li .ic{color:var(--d-oro);margin-top:2px}.dm-sv .card li b{font-weight:500;color:var(--d-crema)}\
/* categorías */\
.dm-cats{display:grid;grid-template-columns:1fr 1fr;gap:12px}\
.dm-cats a{position:relative;display:block;aspect-ratio:3/4;overflow:hidden;background:var(--d-lino);text-decoration:none;color:var(--d-crema)}\
.dm-cats a:nth-child(1){grid-column:1/3;aspect-ratio:4/3.2}\
.dm-cats img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s}\
.dm-cats a:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 45%,rgba(20,16,12,.78))}\
.dm-cats a:before{content:'';position:absolute;inset:8px;border:1px solid rgba(243,237,227,.45);z-index:2}\
.dm-cats span{position:absolute;left:18px;right:18px;bottom:16px;z-index:3;display:flex;align-items:flex-end;justify-content:space-between}\
.dm-cats b{font:500 30px/1 var(--d-s)}.dm-cats small{font:500 9.5px/1 var(--d-f);letter-spacing:.24em;text-transform:uppercase;opacity:.85}\
/* tarjetas */\
.dm-rail{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -20px;padding:0 20px 8px}.dm-rail::-webkit-scrollbar{display:none}\
.dm-pc{flex:none;width:62vw;max-width:270px;scroll-snap-align:start;text-decoration:none;color:var(--d-tinta);display:block}\
.dm-pc .ft{position:relative;display:block;aspect-ratio:4/5;background:var(--d-lino);overflow:hidden}\
.dm-pc .ft img{width:100%;height:100%;object-fit:cover}\
.dm-pc .ft:after{content:'';position:absolute;inset:7px;border:1px solid rgba(255,255,255,.5);pointer-events:none}\
.dm-pc .nm{display:block;font:500 21px/1.1 var(--d-s);margin:14px 0 6px}\
.dm-pc .pr{display:flex;gap:8px;align-items:baseline;font:500 14px/1 var(--d-f);letter-spacing:.02em}.dm-pc .pr s{opacity:.45;font-size:12px}\
.dm-pc .cu{display:block;font:400 11px/1.3 var(--d-f);color:var(--d-gris);margin-top:7px;letter-spacing:.04em;text-transform:uppercase}\
.dm-sk{flex:none;width:62vw;max-width:270px;aspect-ratio:4/5;background:linear-gradient(90deg,var(--d-lino),#dccfbb,var(--d-lino));background-size:200% 100%;animation:dmSk 1.2s infinite}\
@keyframes dmSk{to{background-position:-200% 0}}\
/* talles */\
.dm-talles{background:var(--d-tabaco);color:var(--d-crema);text-align:center;position:relative;overflow:hidden}\
.dm-talles .eb{justify-content:center;color:#e3cfa6}.dm-talles .eb:after{content:'';width:26px;height:1px;background:var(--d-oro)}\
.dm-talles h2{color:var(--d-crema)}.dm-talles h2 em{color:#e3cfa6}\
.dm-talles p{font:300 15px/1.65 var(--d-f);max-width:330px;margin:18px auto 26px;color:#eadfcd}\
.dm-talles .tl{display:flex;justify-content:center;gap:6px;flex-wrap:wrap;margin:0 0 30px}\
.dm-talles .tl span{min-width:44px;height:44px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(227,207,166,.55);font:500 12px/1 var(--d-f);letter-spacing:.06em}\
.dm-talles .tl span:last-child{background:var(--d-crema);color:var(--d-tabaco);border-color:var(--d-crema)}\
.dm-talles .bg{position:absolute;right:-60px;top:-40px;width:260px;opacity:.07;pointer-events:none}\
.dm-talles .bt{background:var(--d-crema);color:var(--d-tinta);border-color:var(--d-crema)}\
/* editorial london */\
.dm-ed .gr{display:grid;grid-template-columns:1.25fr 1fr;gap:10px}\
.dm-ed .gr figure{margin:0;position:relative;overflow:hidden;background:var(--d-lino)}\
.dm-ed .gr figure:first-child{grid-row:1/3}\
.dm-ed .gr img{width:100%;height:100%;object-fit:cover}\
.dm-ed .gr figure:first-child img{aspect-ratio:3/4.6}\
.dm-ed .gr figure:not(:first-child) img{aspect-ratio:1/1.12}\
.dm-ed .tx{margin-top:26px}\
.dm-ed .tx p{font:300 15px/1.65 var(--d-f);margin:0 0 24px;color:#4b433a}\
.dm-ed .sello{position:absolute;right:12px;bottom:12px;width:76px;height:76px;border-radius:50%;background:var(--d-crema);display:flex;align-items:center;justify-content:center;animation:dmGiro 16s linear infinite}\
.dm-ed .sello svg{position:absolute;inset:0}.dm-ed .sello img{width:22px;animation:dmGiro 16s linear infinite reverse}\
@keyframes dmGiro{to{transform:rotate(360deg)}}\
/* reels */\
.dm-reels{background:var(--d-noche);color:var(--d-crema)}\
.dm-reels .eb{color:#d9bd8c}.dm-reels h2 em{color:#d9bd8c}\
.dm-rl{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -20px;padding:0 20px}.dm-rl::-webkit-scrollbar{display:none}\
.dm-rl figure{flex:none;width:60vw;max-width:270px;margin:0;scroll-snap-align:start;position:relative;overflow:hidden;aspect-ratio:9/16;background:#000}\
.dm-rl video{width:100%;height:100%;object-fit:cover}\
.dm-rl figure:before{content:'';position:absolute;inset:7px;border:1px solid rgba(217,189,140,.4);z-index:2;pointer-events:none}\
.dm-rl figcaption{position:absolute;left:0;right:0;bottom:0;padding:56px 16px 16px;background:linear-gradient(transparent,rgba(10,10,14,.85));font:500 21px/1.1 var(--d-s);z-index:3}\
.dm-rl figcaption small{display:flex;align-items:center;gap:6px;font:500 9.5px/1 var(--d-f);letter-spacing:.22em;text-transform:uppercase;color:#d9bd8c;margin-bottom:8px}\
.dm-rl figcaption small .ic{width:10px;height:10px}\
/* outfit */\
.dm-out .vd{position:relative;aspect-ratio:4/5;overflow:hidden;background:#000}\
.dm-out .vd video{width:100%;height:100%;object-fit:cover}\
.dm-out .vd .lb{position:absolute;left:14px;right:14px;bottom:14px;background:rgba(243,237,227,.95);padding:14px 16px;font:300 13.5px/1.5 var(--d-f)}\
.dm-out .vd .lb b{display:block;font:500 10px/1 var(--d-f);letter-spacing:.22em;text-transform:uppercase;color:var(--d-tabaco);margin-bottom:8px}\
.dm-out .ls{margin-top:12px;background:var(--d-papel);border:1px solid var(--d-linea)}\
.dm-out .ls a{display:flex;gap:14px;align-items:center;padding:11px 14px;border-top:1px solid var(--d-linea);text-decoration:none;color:var(--d-tinta)}.dm-out .ls a:first-child{border-top:0}\
.dm-out .ls img{width:56px;height:70px;object-fit:cover;background:var(--d-lino)}\
.dm-out .ls span{flex:1;min-width:0}.dm-out .ls b{display:block;font:500 19px/1.1 var(--d-s)}\
.dm-out .ls span span{font:500 13px/1 var(--d-f);display:block;margin-top:6px}\
.dm-out .ls .ic{color:var(--d-oro)}\
/* mayorista */\
.dm-may{position:relative;background:var(--d-tinta);color:var(--d-crema);overflow:hidden}\
.dm-may .ph{position:relative;margin:0 -20px 30px;height:320px;overflow:hidden}\
.dm-may .ph video{object-position:50% 18%;width:100%;height:100%;object-fit:cover;opacity:.85}\
.dm-may .ph:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 50%,var(--d-tinta))}\
.dm-may .eb{color:#d9bd8c}.dm-may h2{color:var(--d-crema)}.dm-may h2 em{color:#d9bd8c}\
.dm-may p{font:300 15px/1.65 var(--d-f);color:#d8cfbf;margin:18px 0 26px}\
.dm-may .dos{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 28px}\
.dm-may .dos div{border:1px solid rgba(176,141,87,.35);padding:18px 14px;text-align:center}\
.dm-may .dos b{display:block;font:500 28px/1 var(--d-s);color:#e3cfa6;margin-bottom:6px}\
.dm-may .dos span{font:400 10px/1.3 var(--d-f);letter-spacing:.18em;text-transform:uppercase;color:#bfb4a2}\
/* beneficios */\
.dm-ben{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--d-linea);border-left:1px solid var(--d-linea)}\
.dm-ben div{padding:22px 16px;border-right:1px solid var(--d-linea);border-bottom:1px solid var(--d-linea);background:var(--d-papel)}\
.dm-ben .ic{width:26px;height:26px;color:var(--d-oro);margin-bottom:14px}\
.dm-ben b{display:block;font:500 22px/1.05 var(--d-s);margin-bottom:6px}.dm-ben span{font:300 12.5px/1.5 var(--d-f);color:#5c5248}\
/* local */\
.dm-loc{background:var(--d-lino)}\
.dm-loc .box{background:var(--d-papel);border:1px solid var(--d-linea)}\
.dm-loc .box .ph{position:relative;aspect-ratio:16/11;overflow:hidden}\
.dm-loc .box .ph img{width:100%;height:100%;object-fit:cover;object-position:50% 30%}\
.dm-loc .box div.tx{padding:24px 20px}\
.dm-loc h3{font-size:36px;margin-bottom:10px}.dm-loc p{margin:0 0 6px;font:300 14.5px/1.6 var(--d-f);color:#4b433a}\
.dm-loc .bts{display:flex;flex-direction:column;gap:10px;margin-top:20px}\
/* ig */\
.dm-ig .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;margin:0 -20px}\
.dm-ig .g3 a{aspect-ratio:1/1;overflow:hidden;display:block;background:var(--d-lino)}.dm-ig .g3 img{width:100%;height:100%;object-fit:cover}\
.dm-ig .us{display:flex;align-items:center;gap:14px;margin-bottom:22px}\
.dm-ig .us i{width:56px;height:56px;border-radius:50%;background:var(--d-papel) url(" + "'" + "https://nevux.ar/clientes/donamari/flor-oro.png" + "'" + ") center/52% no-repeat;border:1px solid var(--d-oro);flex:none}\
.dm-ig .us b{display:block;font:500 22px/1.1 var(--d-s)}.dm-ig .us span{font:400 12px/1.3 var(--d-f);color:var(--d-gris)}\
.dm-ig .us .bt{margin-left:auto;height:42px;padding:0 16px;font-size:10px}\
/* cierre */\
.dm-fin{position:relative;height:86svh;min-height:540px;overflow:hidden;background:#000;color:var(--d-crema);display:flex;align-items:flex-end;justify-content:center;text-align:center}\
.dm-fin video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.85}\
.dm-fin:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 35%,rgba(15,12,9,.9))}\
.dm-fin .tx{position:relative;z-index:2;padding:0 26px 48px}\
.dm-fin img{width:150px;margin:0 auto 22px}\
.dm-fin h2{color:var(--d-crema);font-size:clamp(40px,11.5vw,80px);margin-bottom:26px}.dm-fin h2 em{color:#d9bd8c}\
.dm-fin .bt{background:var(--d-crema);color:var(--d-tinta);border-color:var(--d-crema)}\
/* categoría */\
.dm-cat{position:relative;overflow:hidden;background:var(--d-tinta);color:var(--d-crema);height:300px;width:100vw;margin:0 0 10px calc(50% - 50vw)}\
.dm-cat>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.8}\
.dm-cat:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 25%,rgba(15,12,9,.82))}\
.dm-cat:before{content:'';position:absolute;inset:12px;border:1px solid rgba(217,189,140,.5);z-index:2}\
.dm-cat .tx{position:absolute;left:28px;right:28px;bottom:28px;z-index:3;text-align:center}\
.dm-cat .tx img{width:24px;margin:0 auto 12px}\
.dm-cat small{display:block;font:500 10px/1 var(--d-f);letter-spacing:.3em;text-transform:uppercase;color:#d9bd8c;margin-bottom:10px}\
.dm-cat h2{font-size:clamp(46px,14vw,84px);color:var(--d-crema)}\
html body h1.dm-h1{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\
/* ficha */\
.dm-px{padding:60px 20px 20px;background:var(--d-noche);color:var(--d-crema);margin-top:34px}\
.dm-px .eb{color:#d9bd8c}.dm-px h2{font-size:clamp(38px,11vw,60px);margin-bottom:24px;color:var(--d-crema)}.dm-px h2 em{color:#d9bd8c}\
.dm-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:10px}\
.dm-px .vv figure{margin:0;overflow:hidden;aspect-ratio:9/16;background:#000;position:relative}\
.dm-px .vv figure:before{content:'';position:absolute;inset:6px;border:1px solid rgba(217,189,140,.4);z-index:2;pointer-events:none}\
.dm-px .vv video{width:100%;height:100%;object-fit:cover}\
.dm-px .ff{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:10px}\
.dm-px .ff img{width:100%;aspect-ratio:3/4;object-fit:cover}\
.dm-px .po{margin:36px 0 0;border-top:1px solid rgba(176,141,87,.3)}\
.dm-px .po>div{display:flex;gap:16px;align-items:flex-start;padding:18px 0;border-bottom:1px solid rgba(176,141,87,.3)}\
.dm-px .po .ic{width:24px;height:24px;color:var(--d-oro);margin-top:2px}\
.dm-px .po b{display:block;font:500 21px/1.15 var(--d-s);margin-bottom:4px}.dm-px .po span{font:300 13.5px/1.55 var(--d-f);color:#c9c0b0}\
.dm-px .ban{position:relative;margin:36px -20px 0;height:520px;overflow:hidden;display:flex;align-items:flex-end;justify-content:center;text-align:center}\
.dm-px .ban video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.dm-px .ban:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 35%,rgba(15,12,9,.88))}\
.dm-px .ban>div{position:relative;z-index:2;padding:0 24px 34px}\
.dm-px .ban h3{font-size:40px;margin-bottom:22px;color:var(--d-crema)}.dm-px .ban h3 em{color:#d9bd8c}\
.dm-px .ban .bt{background:var(--d-crema);color:var(--d-tinta);border-color:var(--d-crema)}\
.dm-wab{display:flex!important;align-items:center;justify-content:center;gap:10px;height:52px;border:1px solid var(--d-tinta);color:var(--d-tinta)!important;text-decoration:none!important;font:500 11px/1 var(--d-f);letter-spacing:.2em;text-transform:uppercase;margin:12px 0 6px;background:transparent}\
/* carrito */\
.dm-tip{margin:16px 0 0;padding:16px;background:var(--d-noche);color:var(--d-crema);display:flex;gap:14px}\
.dm-tip img{width:22px;height:auto;flex:none;margin-top:2px}\
.dm-tip small{display:block;font:500 9.5px/1 var(--d-f);letter-spacing:.22em;text-transform:uppercase;color:#d9bd8c;margin-bottom:7px}\
.dm-tip p{margin:0;font:300 13.5px/1.5 var(--d-f)}\
.dm-cx .tt{display:flex;justify-content:space-between;align-items:baseline;margin:18px 0 12px;font:500 22px/1 var(--d-s)}\
.dm-cx .tt small{font:500 9.5px/1 var(--d-f);letter-spacing:.2em;text-transform:uppercase;color:var(--d-gris)}\
.dm-cx{width:100%;min-width:0;max-width:100%}.dm-cx .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\
.dm-cx .gr a{display:block;text-decoration:none;color:var(--d-tinta);background:var(--d-papel);border:1px solid var(--d-linea)}\
.dm-cx .gr img{width:100%;aspect-ratio:4/5;object-fit:cover;background:var(--d-lino)}\
.dm-cx .gr span{display:block;padding:8px 9px 10px}\
.dm-cx .gr b{display:block;font:500 15px/1.1 var(--d-s);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\
.dm-cx .gr i{display:block;font:500 11.5px/1 var(--d-f);font-style:normal;margin-top:5px}\
.dm-cb{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0 18px}\
.dm-cb span{display:flex;flex-direction:column;align-items:center;gap:7px;text-align:center;font:500 9.5px/1.25 var(--d-f);letter-spacing:.08em;text-transform:uppercase;padding:12px 6px;background:var(--d-papel);border:1px solid var(--d-linea)}\
.dm-cb .ic{width:20px;height:20px;color:var(--d-oro)}\
.dm-toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,30px);opacity:0;z-index:100002;background:var(--d-tinta);color:var(--d-crema);padding:14px 20px;font:500 10.5px/1 var(--d-f);letter-spacing:.2em;text-transform:uppercase;transition:.35s;pointer-events:none;display:flex;gap:10px;align-items:center}.dm-toast.on{opacity:1;transform:translate(-50%,0)}\
.dm-toast img{width:16px}\
/* precio en ficha */\
PC{display:grid!important;grid-template-columns:1fr 1fr;gap:8px;background:var(--d-papel)!important;border:1px solid var(--d-linea);padding:20px 16px 16px!important;margin:16px 0 22px!important;text-align:left!important;position:relative}\
PC:before{content:'';position:absolute;inset:5px;border:1px solid rgba(176,141,87,.35);pointer-events:none}\
PC>*{grid-column:1/3;margin:0!important}\
PC .js-price-container{grid-row:1;padding-bottom:14px;border-bottom:1px solid var(--d-linea)}\
PC #price_display{font:600 36px/1 var(--d-s)!important;color:var(--d-tinta)!important}\
PC .dm-pp{grid-row:2;display:grid;grid-template-columns:1fr 1fr;gap:8px}\
PC .dm-pp div{background:var(--d-crema);border:1px solid var(--d-linea);padding:13px 12px;font:300 12.5px/1.4 var(--d-f);color:#5c5248;display:flex;gap:10px;align-items:flex-start}\
PC .dm-pp .ic{color:var(--d-oro);width:20px;height:20px}\
PC .dm-pp b{display:block;font:500 17px/1.1 var(--d-s);color:var(--d-tinta);margin-bottom:3px}\
PC .js-product-payments-container{grid-row:3}\
PC #btn-installments{display:flex!important;align-items:center;justify-content:center;height:44px;border:1px solid var(--d-tinta);font:500 10.5px/1 var(--d-f)!important;letter-spacing:.2em;text-transform:uppercase;color:var(--d-tinta)!important;text-decoration:none!important;margin:0!important}\
/* ===== tienda completa: Baires con la estética Donamari ===== */\
html body .section-adbar{background:var(--d-tinta)!important}\
html body .section-adbar *{color:var(--d-crema)!important;font:500 10px/1.2 var(--d-f)!important;letter-spacing:.22em!important}\
html body .head-logo-row,html body .js-head-main,html body .head-main{background:var(--d-crema)!important}\
html body .js-big-search-mobile{background:var(--d-crema)!important}\
html body #logo img{mix-blend-mode:multiply}\
html body .search-input{background:var(--d-papel)!important;border:1px solid var(--d-linea)!important;border-radius:0!important;font-family:var(--d-f)!important}\
html body .btn-utility,html body .cart-summary{color:var(--d-tinta)!important;font-family:var(--d-f)!important;letter-spacing:.14em}\
html body h1:not(.dm *),html body h2:not(.dm *),html body .h3-huge,html body .js-product-name{font-family:var(--d-s)!important;font-weight:500!important;letter-spacing:0!important;text-transform:none!important;color:var(--d-tinta)!important}\
html body.template-product .js-product-name{font-size:40px!important;line-height:1!important;height:auto!important}\
html body .btn-primary,html body .js-addtocart,html body .js-ajax-cart-submit input{background:var(--d-tinta)!important;border-color:var(--d-tinta)!important;color:var(--d-crema)!important;border-radius:0!important;font-family:var(--d-f)!important;font-weight:500!important;letter-spacing:.2em!important;text-transform:uppercase!important;font-size:11.5px!important;min-height:52px}\
html body .item-name{font:500 19px/1.15 var(--d-s)!important;text-transform:none!important;color:var(--d-tinta)!important;letter-spacing:0!important}\
html body .item-price{font:500 14px/1 var(--d-f)!important;color:var(--d-tinta)!important}\
html body .item-image{background:var(--d-lino)}\
html body .js-item-product .btn-link,html body .item-actions a{font:500 10px/1 var(--d-f)!important;letter-spacing:.2em!important;text-transform:uppercase!important;color:var(--d-tabaco)!important}\
html body select,html body .form-select,html body .form-control,html body .js-quantity input{border-radius:0!important;border-color:var(--d-linea)!important;background:var(--d-papel)!important;font-family:var(--d-f)!important}\
html body .btn-variant{border-radius:0!important}\
html body .breadcrumbs,html body .breadcrumbs a{font:400 11px/1.5 var(--d-f)!important;letter-spacing:.14em;text-transform:uppercase;color:var(--d-gris)!important}\
html body #modal-cart,html body #modal-cart .modal-content,html body #modal-cart .modal-body,html body .modal{background:var(--d-crema)!important}\
html body .js-bar-progress-active,html body [class*=bar-progress-active]{background:var(--d-oro)!important}\
html body [data-store=footer],html body footer{background:var(--d-tinta)!important;color:var(--d-crema)!important}\
html body [data-store=footer] *:not(img):not(svg):not(path):not(.nvx-fm *){color:var(--d-crema)!important;border-color:#3a322a!important}\
html body [data-store=footer] a,html body footer a{font-family:var(--d-s)!important;font-weight:500!important;letter-spacing:0!important}\
html body [data-store=footer] input{background:transparent!important}\
html body .js-notification-cookie-banner{background:var(--d-tinta)!important}\
html body .js-notification-cookie-banner *{color:var(--d-crema)!important}\
html body a.btn-whatsapp{background:var(--d-tinta)!important;border-radius:50%!important;box-shadow:0 0 0 1px var(--d-oro),0 10px 24px -8px rgba(0,0,0,.5)!important}\
html body a.btn-whatsapp svg,html body a.btn-whatsapp path{fill:var(--d-crema)!important}\
html body.template-home .js-home-sections-container>section{display:none!important}\
".replace(/PC/g, 'html body.template-product .price-container');
  var st = document.createElement('style'); st.id = 'dm-css'; st.textContent = css; document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function vid(n, extra) { return '<video data-auto muted playsinline loop preload="metadata" poster="' + M + n + '.jpg" ' + (extra || '') + '><source src="' + M + n + '.mp4" type="video/mp4"></video>'; }
  var FLOR = M + 'flor-oro.png';
  function orn() { return '<div class="orn"><img src="' + FLOR + '" alt=""></div>'; }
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
      var doc = new DOMParser().parseFromString(t, 'text/html');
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
        return { url: a ? a.getAttribute('href').split('?')[0] : '#', nombre: nm, img: src, precio: v.price_number || 0, antes: v.compare_at_price_number || 0,
          precioTxt: (v.price_short || '').replace(/,00$/, ''), antesTxt: (v.compare_at_price_short || '').replace(/,00$/, ''), hay: v.available !== false };
      }).filter(function (p) { return p.img && p.nombre; });
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function off(p) { return p.antes > p.precio && p.precio ? Math.round((1 - p.precio / p.antes) * 100) : 0; }
  function pTxt(p) { return p.precioTxt || plata(p.precio); }
  function tarjeta(p) {
    return '<a class="dm-pc" href="' + p.url + '"><span class="ft"><img loading="lazy" src="' + p.img + '" alt=""></span>' +
      '<span class="nm">' + p.nombre + '</span><span class="pr"><b>' + pTxt(p) + '</b>' + (off(p) ? '<s>' + p.antesTxt + '</s>' : '') + '</span>' +
      '<span class="cu">Cuotas sin interés</span></a>';
  }
  function llenarRail(rail, ruta) {
    rail.innerHTML = '<span class="dm-sk"></span><span class="dm-sk"></span>';
    traer(ruta).then(function (ps) { rail.innerHTML = ps.filter(function (p) { return p.hay; }).slice(0, 12).map(tarjeta).join(''); });
  }
  function mini(cont, ruta, n) {
    traer(ruta).then(function (ps) {
      cont.innerHTML = ps.filter(function (p) { return p.hay; }).slice(0, n).map(function (p) {
        return '<a href="' + p.url + '"><img src="' + p.img + '" alt=""><span><b>' + p.nombre + '</b><span>' + pTxt(p) + '</span></span>' + ICO.fl + '</a>';
      }).join('');
    });
  }

  // ---------- destacadas (las de su Instagram: Horarios y Métodos de pago, más London y Mayorista) ----------
  var HIST = [
    { t: 'Horarios', ico: ICO.reloj, url: wa('Hola Donamari! Quería consultar los horarios del local.'), bt: 'Consultar por WhatsApp', s: [{ card: ['Te esperamos en el local', [
      [ICO.pin, '<b>' + DIR + '</b>'],
      [ICO.reloj, 'Consultá los horarios de atención por WhatsApp y te respondemos.'],
      [ICO.camion, 'Si no podés venir, <b>hacemos envíos a todo el país</b>.']]] }] },
    { t: 'Métodos de pago', ico: ICO.pago, url: '/productos/', bt: 'Ver productos', s: [{ card: ['Pagá como prefieras', [
      [ICO.pago, '<b>Todos los medios de pago.</b>'],
      [ICO.corona, '<b>Cuotas sin interés.</b>'],
      [ICO.camion, '<b>Envíos a todo el país.</b>']]] }] },
    { t: 'London', img: 'f07.jpg', url: '/productos/', bt: 'Ver productos', s: [
      { i: 'f06.jpg', p: 'Toda la nueva colección de LONDON SS\'26/27 en Donamari.' },
      { i: 'f07.jpg', p: 'Colección de chombas Primavera/Verano 26/27: todos los talles, del S al 6XL.' },
      { i: 'f10.jpg', p: 'Nuevo ingreso de la colección SS\'26/27 de LONDON.' }] },
    { t: 'Mayorista', ico: ICO.caja, url: wa('Hola Donamari! Quiero información para comprar por mayor.'), bt: 'Consultar por mayor', s: [{ card: ['Venta por mayor y menor', [
      [ICO.caja, '<b>¿Tenés un local de indumentaria masculina?</b> También vendemos por mayor.'],
      [ICO.wa, 'Escribinos por WhatsApp y te pasamos toda la información.']]] }] }
  ];
  var sv, svI = 0, svJ = 0, svT;
  function abrir(i) {
    if (!sv) {
      sv = h('<div class="dm dm-sv"><div class="md"></div><div class="bars"></div><div class="top"><span class="av"></span><span>donamari_co <span style="opacity:.65"></span></span><button aria-label="Cerrar">' + ICO.x + '</button></div><span class="tap l"></span><span class="tap r"></span><div class="pie"></div></div>');
      body.appendChild(sv);
      $('.top button', sv).onclick = cerrar;
      $('.tap.l', sv).onclick = function () { paso(-1); };
      $('.tap.r', sv).onclick = function () { paso(1); };
    }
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
    var g = HIST[svI], s = g.s[svJ], ext = /^https?:/.test(g.url) ? ' target="_blank" rel="noopener"' : '';
    $('.top span span', sv).textContent = '· ' + g.t;
    $('.bars', sv).innerHTML = g.s.map(function (_, k) { return '<i><b style="width:' + (k < svJ ? '100%' : '0') + '"></b></i>'; }).join('');
    if (s.card) {
      $('.md', sv).innerHTML = '<div class="card"><img class="fl" src="' + FLOR + '" alt=""><h5>' + s.card[0] + '</h5><ul>' + s.card[1].map(function (l) { return '<li>' + l[0] + '<span>' + l[1] + '</span></li>'; }).join('') + '</ul></div>';
      $('.pie', sv).innerHTML = '<a class="bt" href="' + g.url + '"' + ext + '>' + g.bt + '</a>';
    } else {
      $('.md', sv).innerHTML = '<img src="' + M + s.i + '" alt="">';
      $('.pie', sv).innerHTML = '<h4>' + g.t + '</h4><p>' + s.p + '</p><a class="bt" href="' + g.url + '"' + ext + '>' + g.bt + '</a>';
    }
    var bar = $$('.bars i b', sv)[svJ], dur = s.card ? 7000 : 5000;
    bar.style.transition = 'width ' + dur + 'ms linear';
    requestAnimationFrame(function () { requestAnimationFrame(function () { bar.style.width = '100%'; }); });
    svT = setTimeout(function () { paso(1); }, dur);
  }

  // ---------- portada ----------
  var CATS = [['Remeras', '/remeras/', 'Algodón y pima', 'f01.jpg'], ['Buzos', '/buzos/', 'Friza y capucha', 'f09.jpg'], ['Sweaters', '/sweaters/', 'Para el frío', 'f11.jpg']];
  var REELS = [['v02', 'Nuevos ingresos London'], ['v06', 'Campera Bomber Stone'], ['v08', 'Camisas Vinson que no se planchan'], ['v07', 'Nuevos ingresos: bombers']];
  var MARCAS = ['London', 'Daniel Cassin', 'Stone', 'Vinson', 'Old Kent'];

  function portada() {
    var cont = $('.js-home-sections-container');
    if (!cont || $('.dm-home')) return;
    var mc = MARCAS.concat(MARCAS, MARCAS, MARCAS).map(function (t) { return '<span>' + t + '</span>'; }).join('');
    var nodo = h('<div class="dm dm-home">' +
      '<section class="dm-hero">' + vid('v05', 'autoplay') + '<span class="mk"></span>' +
        '<div class="tp">Indumentaria masculina · Bell Ville</div>' +
        '<div class="tx"><img src="' + M + 'flor-crema.png" alt="">' +
        '<h1>Una misma pasión<br>por <em>vestir bien.</em></h1>' +
        '<p>Todas las edades, todos los talles. Las mejores marcas en un solo lugar.</p>' +
        '<div class="bts"><a class="bt or" href="/productos/">Ver productos</a><a class="bt cl" href="' + wa('Hola Donamari! Quería hacer una consulta.') + '" target="_blank" rel="noopener">' + ICO.wa + ' Escribinos</a></div></div>' +
      '</section>' +
      '<div class="dm-marcas"><div>' + mc + '</div></div>' +
      '<div class="dm-dest">' + HIST.map(function (g, i) { return '<button data-h="' + i + '"><span class="ar"><i>' + (g.img ? '<img src="' + M + g.img + '" alt="">' : g.ico) + '</i></span><small>' + g.t + '</small></button>'; }).join('') + '</div>' +
      '<section class="sec" style="padding-top:44px"><div class="rv">' + orn() + '<h2 style="text-align:center">Elegí tu <em>prenda</em></h2></div><div style="height:28px"></div>' +
        '<div class="dm-cats rv">' + CATS.map(function (c) { return '<a href="' + c[1] + '" data-r="' + c[1] + '"><img alt="" loading="lazy" src="' + M + c[3] + '"><span><b>' + c[0] + '</b><small>' + c[2] + '</small></span></a>'; }).join('') + '</div></section>' +
      '<section class="sec" style="padding-top:10px"><div class="hd rv"><div><div class="eb">Tienda online</div><h2>Lo <em>nuevo</em></h2></div><a href="/productos/">Ver todo</a></div><div class="dm-rail rv" data-rail="/productos/"></div></section>' +
      '<section class="sec dm-talles"><img class="bg" src="' + M + 'flor-crema.png" alt=""><div class="rv"><div class="eb">Talles</div><h2>Todas las edades.<br><em>Todos los talles.</em></h2>' +
        '<p>Chombas de la colección Primavera/Verano 26/27 en todos los talles, del S al 6XL. Elegancia sin medida.</p>' +
        '<div class="tl"><span>S</span><span>M</span><span>L</span><span>XL</span><span>XXL</span><span>3XL</span><span>4XL</span><span>5XL</span><span>6XL</span></div>' +
        '<a class="bt" href="' + wa('Hola Donamari! Quería consultar por talles.') + '" target="_blank" rel="noopener">Consultar talles</a></div></section>' +
      '<section class="sec dm-ed"><div class="rv"><div class="eb">London · SS\'26/27</div><h2>La nueva<br><em>colección.</em></h2></div><div style="height:26px"></div>' +
        '<div class="gr rv"><figure><img src="' + M + 'f10.jpg" alt="" loading="lazy"><span class="sello"><svg viewBox="0 0 100 100"><defs><path id="dmc" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0"/></defs><text font-family="Jost" font-size="8.6" letter-spacing="2.6" fill="#6b4f36"><textPath href="#dmc">DONAMARI · LONDON · SS 26/27 ·</textPath></text></svg><img src="' + FLOR + '" alt=""></span></figure><figure><img src="' + M + 'f07.jpg" alt="" loading="lazy"></figure><figure><img src="' + M + 'f11.jpg" alt="" loading="lazy"></figure></div>' +
        '<div class="tx rv"><p>Toda la nueva colección de LONDON, Primavera/Verano 26/27, ya está en Donamari: chombas, camisas y remeras de algodón pima.</p><a class="bt" href="/productos/">Ver la colección</a></div></section>' +
      '<section class="sec dm-reels"><div class="hd rv"><div><div class="eb">@donamari_co</div><h2>En el <em>local</em></h2></div><a href="' + IG + '" target="_blank" rel="noopener">Instagram</a></div>' +
        '<div class="dm-rl">' + REELS.map(function (r) { return '<figure>' + vid(r[0]) + '<figcaption><small>' + ICO.play + 'Reel</small>' + r[1] + '</figcaption></figure>'; }).join('') + '</div></section>' +
      '<section class="sec dm-out"><div class="rv"><div class="eb">Outfit recomendado</div><h2>Un finde<br><em>relajado.</em></h2></div><div style="height:26px"></div>' +
        '<div class="vd rv">' + vid('v03') + '<div class="lb"><b>El look</b>Camisa y pantalón Old Kent, con buzo esmerilado encima.</div></div>' +
        '<div class="ls rv" data-m="/buzos/"></div></section>' +
      '<section class="sec dm-may"><div class="ph">' + vid('v01') + '</div><div class="rv"><div class="eb">Mayorista</div><h2>Por mayor<br><em>y por menor.</em></h2>' +
        '<p>¿Tenés un local de indumentaria masculina? En Donamari también vendemos por mayor. Escribinos y te pasamos toda la información.</p>' +
        '<div class="dos"><div><b>Mayor</b><span>Para tu local</span></div><div><b>Menor</b><span>Para vos</span></div></div>' +
        '<a class="bt or" href="' + wa('Hola Donamari! Quiero información para comprar por mayor.') + '" target="_blank" rel="noopener">' + ICO.wa + ' Consultar por mayor</a></div></section>' +
      '<section class="sec"><div class="rv">' + orn() + '<h2 style="text-align:center">Comprá <em>tranquilo</em></h2></div><div style="height:28px"></div><div class="dm-ben rv">' +
        '<div>' + ICO.camion + '<b>Envíos a todo el país</b><span>Te lo mandamos a donde estés.</span></div>' +
        '<div>' + ICO.corona + '<b>Cuotas sin interés</b><span>Para que elijas sin apuro.</span></div>' +
        '<div>' + ICO.pago + '<b>Todos los medios de pago</b><span>Tarjeta, débito, transferencia y más.</span></div>' +
        '<div>' + ICO.pin + '<b>Local en Bell Ville</b><span>Pío Ángulo 329. Vení a probarte.</span></div>' +
      '</div></section>' +
      '<section class="sec dm-loc"><div class="box rv"><div class="ph"><img src="' + M + 'f02.jpg" alt="" loading="lazy"></div><div class="tx"><div class="eb">El local</div><h3>Te esperamos en <em>Bell Ville.</em></h3><p>' + DIR + '.</p><p>Vení a conocernos o escribinos por WhatsApp.</p>' +
        '<div class="bts"><a class="bt" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Pío Ángulo 329, Bell Ville, Córdoba') + '" target="_blank" rel="noopener">' + ICO.pin + ' Cómo llegar</a><a class="bt cl" href="' + wa('Hola Donamari! Quería hacer una consulta.') + '" target="_blank" rel="noopener">' + ICO.wa + ' WhatsApp</a></div></div></div></section>' +
      '<section class="sec dm-ig"><div class="us rv"><i></i><div><b>@donamari_co</b><span>Indumentaria masculina</span></div><a class="bt" href="' + IG + '" target="_blank" rel="noopener">Seguir</a></div>' +
        '<div class="g3 rv">' + ['f01', 'f03', 'f04', 'f05', 'f10', 'f09', 'f06', 'f08', 'f12'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener"><img loading="lazy" src="' + M + f + '.jpg" alt=""></a>'; }).join('') + '</div></section>' +
      '<section class="dm-fin">' + vid('v04') + '<div class="tx rv"><img src="' + M + 'logo-crema.png" alt="Donamari"><h2>Elegir Donamari es<br><em>elegir distinto.</em></h2><a class="bt" href="/productos/">Ver productos</a></div></section>' +
    '</div>');
    cont.insertBefore(nodo, cont.firstChild);
    $$('.dm-dest button', nodo).forEach(function (b) { b.onclick = function () { abrir(+b.getAttribute('data-h')); }; });
    $$('.dm-cats a', nodo).forEach(function (a, i) { traer(a.getAttribute('data-r')).then(function (ps) { var p = ps.filter(function (x) { return x.hay; })[i === 0 ? 1 : 0] || ps[0]; if (p) $('img', a).src = p.img; }); });
    $$('[data-rail]', nodo).forEach(function (r) { llenarRail(r, r.getAttribute('data-rail')); });
    $$('.dm-out .ls', nodo).forEach(function (c) { mini(c, c.getAttribute('data-m'), 3); });
    revelar(nodo); videosVisibles(nodo);
  }

  // ---------- categorías ----------
  var BAN = [[/remera/, 'f02.jpg'], [/buzo/, 'f09.jpg'], [/sweater/, 'f11.jpg']];
  function categoria() {
    if ($('.dm-cat')) return;
    var h1 = $('h1'); if (!h1) return;
    var p = location.pathname.toLowerCase(), b = ['', 'f06.jpg'];
    for (var i = 0; i < BAN.length; i++) if (BAN[i][0].test(p)) { b = BAN[i]; break; }
    var ban = h('<section class="dm dm-cat"><img src="' + M + b[1] + '" alt=""><div class="tx"><img src="' + M + 'flor-crema.png" alt=""><small>Donamari</small><h2>' + h1.textContent.trim() + '</h2></div></section>');
    var ref = h1;
    while (ref.parentElement && ref.parentElement !== body && !ref.parentElement.querySelector('.js-item-product')) ref = ref.parentElement;
    ref.parentNode.insertBefore(ban, ref);
    h1.classList.add('dm-h1');
  }

  // ---------- ficha ----------
  var MAT = [
    [/remera|chomba|polo/i, ['v02', 'v05'], ['f01', 'f07', 'f13'], 'La remera'],
    [/buzo|canguro|capucha/i, ['v03', 'v07'], ['f09', 'f11', 'f02'], 'El buzo'],
    [/sweater|pullover/i, ['v03', 'v04'], ['f11', 'f10', 'f05'], 'El sweater'],
    [/camisa/i, ['v04', 'v08'], ['f08', 'f03', 'f12'], 'La camisa'],
    [/campera|bomber/i, ['v06', 'v07'], ['f11', 'f09', 'f04'], 'La campera'],
    [/./, ['v02', 'v04'], ['f03', 'f04', 'f05'], 'El look']
  ];
  function ficha() {
    var nm = $('.js-product-name') || $('h1');
    if (!nm || $('.dm-px')) return;
    var nombre = nm.textContent.trim(), k = hashTxt(nombre), m;
    for (var i = 0; i < MAT.length; i++) if (MAT[i][0].test(nombre)) { m = MAT[i]; break; }
    // precio: tarjeta con beneficios
    var pc = $('.price-container');
    if (pc && !$('.dm-pp', pc)) {
      pc.insertBefore(h('<div class="dm-pp"><div>' + ICO.corona + '<span><b>Cuotas sin interés</b>Con tarjeta</span></div><div>' + ICO.camion + '<span><b>Envíos</b>A todo el país</span></div></div>'), pc.children[1] || null);
    }
    var add = $('.js-addtocart');
    if (add && !$('.dm-wab')) {
      var pie = add.closest('form') || add.parentNode;
      pie.insertAdjacentElement('afterend', h('<div class="dm"><a class="dm-wab" href="' + wa('Hola Donamari! Quería consultar el talle de: ' + nombre) + '" target="_blank" rel="noopener">' + ICO.wa + ' Consultar talle</a></div>'));
    }
    var vs = rotar(m[1], k), fs = rotar(m[2], k);
    var resto = ['v01', 'v02', 'v03', 'v04', 'v05', 'v06', 'v07', 'v08'].filter(function (v) { return vs.indexOf(v) < 0; });
    var vb = resto[k % resto.length];
    var bloque = h('<section class="dm dm-px">' +
      '<div class="eb rv">Así se lleva</div><h2 class="rv">' + m[3] + ',<br><em>en Donamari.</em></h2>' +
      '<div class="vv rv">' + vs.map(function (v) { return '<figure>' + vid(v) + '</figure>'; }).join('') + '</div>' +
      '<div class="ff rv">' + fs.map(function (f) { return '<img loading="lazy" src="' + M + f + '.jpg" alt="">'; }).join('') + '</div>' +
      '<div class="po rv">' +
        '<div>' + ICO.camion + '<div><b>Envíos a todo el país</b><span>Te lo mandamos a donde estés.</span></div></div>' +
        '<div>' + ICO.corona + '<div><b>Cuotas sin interés</b><span>Y todos los medios de pago.</span></div></div>' +
        '<div>' + ICO.cinta + '<div><b>¿Dudas con el talle?</b><span>Escribinos por WhatsApp y te asesoramos.</span></div></div>' +
        '<div>' + ICO.pin + '<div><b>Local en Bell Ville</b><span>' + DIR + '.</span></div></div>' +
      '</div>' +
      '<div class="ban">' + vid(vb) + '<div><h3>Una misma pasión<br>por <em>vestir bien.</em></h3><a class="bt" href="/productos/">Seguir comprando</a></div></div>' +
    '</section>');
    var ref = $('[data-store="related-products"]');
    var sec = ref && (ref.closest('section') || ref);
    if (sec && sec.parentNode) sec.parentNode.insertBefore(bloque, sec); else { var f = $('[data-store=footer]') || $('footer'); f.parentNode.insertBefore(bloque, f); }
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  var TIPS = [
    [/remera|chomba/i, 'Remera con jean oscuro y zapatillas blancas: simple y prolijo para todos los días.', '/buzos/'],
    [/buzo|canguro|capucha/i, 'El buzo va perfecto sobre una camisa o una remera lisa: abrigo y estilo en una sola prenda.', '/remeras/'],
    [/sweater/i, 'Sweater sobre camisa, con el cuello afuera: el clásico elegante para el frío.', '/remeras/'],
    [/./, 'Combiná tu prenda con un básico de buena calidad y ya tenés el look armado.', '/remeras/']
  ];
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent, 10) || 0 : 0; }
  function tip() {
    var modal = $('#modal-cart'); if (!modal) return;
    var lista = $('.js-ajax-cart-list', modal), viejo = $('.dm-tip', modal);
    if (!lista || !cantidad()) { if (viejo) viejo.remove(); var c0 = $('.dm-cx', modal); if (c0) c0.remove(); return; }
    var txt = lista.textContent, t;
    for (var i = 0; i < TIPS.length; i++) if (TIPS[i][0].test(txt)) { t = TIPS[i]; break; }
    if (viejo && viejo.getAttribute('data-t') === t[1]) return;
    if (viejo) viejo.remove();
    var cx0 = $('.dm-cx', modal); if (cx0) cx0.remove();
    var el = h('<div class="dm dm-tip"><img src="' + FLOR + '" alt=""><div><small>Consejo Donamari</small><p>' + t[1] + '</p></div></div>');
    el.setAttribute('data-t', t[1]);
    lista.insertAdjacentElement('afterend', el);
    var cx = h('<div class="dm dm-cx"><div class="tt">Completá el look <small>Sugerido</small></div><div class="gr"></div></div>');
    el.insertAdjacentElement('afterend', cx);
    traer(t[2]).then(function (ps) {
      var txtU = txt.toUpperCase();
      ps = ps.filter(function (p) { return p.hay && txtU.indexOf(p.nombre.toUpperCase()) < 0; }).slice(0, 3);
      if (!ps.length) return cx.parentNode && cx.parentNode.removeChild(cx);
      $('.gr', cx).innerHTML = ps.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><span><b>' + p.nombre + '</b><i>' + pTxt(p) + '</i></span></a>'; }).join('');
    });
    if (!$('.dm-cb', modal)) {
      var tot = $('.cart-totals-container', modal) || $('[data-store="cart-subtotal"]', modal) || $('[data-store="cart-total"]', modal);
      if (tot) tot.parentNode.insertBefore(h('<div class="dm dm-cb"><span>' + ICO.corona + 'Cuotas sin interés</span><span>' + ICO.pago + 'Todos los medios de pago</span><span>' + ICO.camion + 'Envíos a todo el país</span></div>'), tot);
    }
  }
  function carrito() {
    if ($('.dm-toast')) return;
    var toast = h('<div class="dm dm-toast"><img src="' + M + 'flor-crema.png" alt="">Agregado al carrito</div>');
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
    if (T !== 'home' || sessionStorage.getItem('dmIntro')) return;
    sessionStorage.setItem('dmIntro', '1');
    var el = h('<div class="dm dm-intro"><div class="sello"><svg viewBox="0 0 180 180"><circle cx="90" cy="90" r="86"/><circle class="b" cx="90" cy="90" r="80"/></svg><img src="' + M + 'logo-tinta.png" alt="Donamari"></div><div class="t">Indumentaria masculina</div></div>');
    body.appendChild(el);
    setTimeout(function () { el.classList.add('fuera'); setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 900); }, 2700);
  }
  function firma() {
    if (window.__nvxFirma || $('script[src*="nevux.ar/firma.js"]')) return;
    var sc = document.createElement('script'); sc.src = 'https://nevux.ar/firma.js'; sc.defer = true; document.head.appendChild(sc);
  }
  function waTema() {
    var b = $('a.btn-whatsapp');
    if (b && T === 'product') { var n = $('.js-product-name'); if (n) b.href = wa('Hola Donamari! Quería consultar por: ' + n.textContent.trim()); }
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
