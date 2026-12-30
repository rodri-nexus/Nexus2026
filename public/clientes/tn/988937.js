/* Nevux · diseño a medida para NEGROtm (negrotm.com · Tiendanube)
   Concepto: "Todo en negro" — historias destacadas dentro de la tienda, un día en negro hora por hora,
   laboratorio de materiales (goma, cuero, cordura), ficha técnica y el depósito de reviews.
   Videos de @negrotm; productos, precios y textos de la propia tienda. */
(function () {
  if (window.__nvxNegro) return;
  window.__nvxNegro = true;

  var M = 'https://nevux.ar/clientes/negro/';
  var IG = 'https://www.instagram.com/negrotm/';
  var WA = '541123400219';
  var MAPA = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Cramer 3280, Núñez, CABA');
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    fl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    banco: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/></svg>',
    tarj: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    caja: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5l9 4.5 9-4.5M12 12v9"/></svg>',
    reloj: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    gota: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Barlow:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');\
.ng{--n:#0B0B0B;--n2:#161616;--n3:#232323;--b:#F3F1EC;--g:#8D8B87;--k:#C99A60;--fd:'Anton',Impact,sans-serif;--fb:'Barlow',system-ui,sans-serif;--fm:'IBM Plex Mono',monospace;font-family:var(--fb);color:var(--b);-webkit-font-smoothing:antialiased}\
.ng *{box-sizing:border-box}.ng a{color:inherit;text-decoration:none}.ng img,.ng video{display:block;width:100%;height:100%;object-fit:cover}\
.ng svg{width:20px;height:20px;flex:none}\
.ng-in{max-width:1200px;margin:0 auto;padding:0 20px}\
.ng .et{display:inline-flex;align-items:center;gap:10px;font:500 11px/1 var(--fm);letter-spacing:.2em;text-transform:uppercase;color:var(--k)}\
.ng .et:before{content:'';width:22px;height:1px;background:currentColor}\
.ng h2{font:400 clamp(46px,13.5vw,104px)/.9 var(--fd);text-transform:uppercase;letter-spacing:-.005em;margin:14px 0 14px}\
.ng h2 i{font-style:normal;-webkit-text-stroke:1.4px var(--b);color:transparent}\
.ng .sb{font:300 16px/1.55 var(--fb);max-width:520px;margin:0 0 22px;color:#bdbab4}\
.ng .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;font:600 13px/1 var(--fb);letter-spacing:.18em;text-transform:uppercase;padding:17px 22px;background:var(--b);color:var(--n);border:0;cursor:pointer}\
.ng .bt.ln{background:transparent;color:var(--b);border:1.5px solid var(--b)}.ng .bt.kr{background:var(--k);color:var(--n)}\
.ng .rv{opacity:0;transform:translateY(22px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}.ng .rv.in{opacity:1;transform:none}\
body.ng-on .js-home-sections-container{display:none!important}\
.ng-home{background:var(--n);overflow:hidden}\
/* destacadas */\
.ng-hl{padding:16px 0 10px;background:var(--n)}\
.ng-hl .rw{display:flex;gap:16px;overflow-x:auto;padding:4px 20px 6px;scrollbar-width:none}.ng-hl .rw::-webkit-scrollbar{display:none}\
.ng-hl button{flex:none;border:0;background:none;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:8px;font:500 12.5px/1 var(--fb);color:var(--b);letter-spacing:.04em}\
.ng-hl .ri{width:76px;height:76px;border-radius:50%;padding:2.5px;background:conic-gradient(from 210deg,#fff,#C99A60,#fff)}\
.ng-hl .ri.vis{background:#3a3a3a}\
.ng-hl .ri span{display:block;width:100%;height:100%;border-radius:50%;border:3px solid var(--n);overflow:hidden;background:#000}\
.ng-hl.cl{background:transparent}\
/* visor */\
.ng-sv{position:fixed;inset:0;z-index:2147483000;background:#000;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .25s}\
.ng-sv.on{opacity:1}\
.ng-sv .fr{position:relative;width:100%;max-width:480px;height:100%;max-height:100svh;overflow:hidden;background:#000}\
.ng-sv .md{position:absolute;inset:0}.ng-sv .md img,.ng-sv .md video{width:100%;height:100%;object-fit:cover}.ng-sv .md img.ct{object-fit:contain;background:#f1efea}\
.ng-sv .md:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.5),transparent 20%,transparent 58%,rgba(0,0,0,.78))}\
.ng-sv .pg{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:4px;z-index:3}\
.ng-sv .pg i{flex:1;height:2.5px;background:rgba(255,255,255,.3);overflow:hidden}.ng-sv .pg i b{display:block;height:100%;width:0;background:#fff}\
.ng-sv .hd{position:absolute;left:12px;right:12px;top:22px;display:flex;align-items:center;gap:10px;z-index:3;color:#fff;font:600 13.5px/1.2 var(--fb)}\
.ng-sv .hd img{width:34px;height:34px;border-radius:50%;object-fit:cover}.ng-sv .hd small{display:block;font-weight:400;opacity:.8;font-size:11.5px}\
.ng-sv .hd button{margin-left:auto;background:none;border:0;color:#fff;padding:6px;cursor:pointer}\
.ng-sv .tx{position:absolute;left:18px;right:18px;bottom:28px;z-index:3;color:#fff}\
.ng-sv .tx p{font:400 38px/.95 var(--fd);text-transform:uppercase;margin:0 0 8px}\
.ng-sv .tx span{display:block;font:300 14.5px/1.45 var(--fb);opacity:.95;margin-bottom:16px}\
.ng-sv .tp{position:absolute;top:70px;bottom:130px;width:40%;z-index:2;background:none;border:0;cursor:pointer}.ng-sv .tp.iz{left:0}.ng-sv .tp.de{right:0}\
/* hero */\
.ng-hero{position:relative;height:calc(100svh - 160px);min-height:560px;max-height:900px;background:#000;overflow:hidden}\
.ng-hero video{position:absolute;inset:0}\
.ng-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,0) 35%,rgba(0,0,0,.85))}\
.ng-hero .in{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:0 20px 28px;max-width:1200px;margin:0 auto}\
.ng-hero h1{font:400 clamp(84px,27vw,230px)/.82 var(--fd);text-transform:uppercase;margin:14px 0 16px;letter-spacing:-.01em}\
.ng-hero h1 sup{font:500 13px/1 var(--fm);vertical-align:top;margin-left:4px;letter-spacing:0}\
.ng-hero p{font:300 16px/1.5 var(--fb);margin:0 0 20px;max-width:400px;color:#dcd9d3}\
.ng-hero .cta{display:flex;gap:10px;flex-wrap:wrap}\
.ng-hero .tc{position:absolute;top:16px;right:16px;z-index:2;font:500 10.5px/1.5 var(--fm);letter-spacing:.14em;text-align:right;color:#e8e5df;text-transform:uppercase}\
.ng-hero .tc b{color:#e23b3b;font-weight:500}\
/* cinta */\
.ng-tk{background:var(--k);color:var(--n);overflow:hidden;white-space:nowrap}\
.ng-tk div{display:inline-flex;gap:28px;padding:12px 0;animation:ngTk 38s linear infinite;font:400 19px/1 var(--fd);text-transform:uppercase;letter-spacing:.04em}\
.ng-tk span:after{content:'■';margin-left:28px;font-size:9px;vertical-align:middle}\
@keyframes ngTk{to{transform:translateX(-50%)}}\
/* un día en negro */\
.ng-dia{padding:72px 0 60px;background:var(--n)}\
.ng-dia .hs{display:flex;gap:6px;overflow-x:auto;margin:0 -20px 18px;padding:0 20px;scrollbar-width:none}.ng-dia .hs::-webkit-scrollbar{display:none}\
.ng-dia .hs button{flex:none;display:flex;flex-direction:column;gap:6px;align-items:flex-start;border:0;border-top:2px solid #333;background:none;color:var(--g);padding:12px 14px 6px 0;min-width:104px;cursor:pointer;text-align:left}\
.ng-dia .hs button b{font:400 26px/1 var(--fd)}.ng-dia .hs button span{font:500 10.5px/1 var(--fm);letter-spacing:.14em;text-transform:uppercase}\
.ng-dia .hs button.on{border-color:var(--k);color:var(--b)}.ng-dia .hs button.on span{color:var(--k)}\
.ng-dia .es{display:grid;gap:12px}\
.ng-dia .vd{position:relative;aspect-ratio:4/5;overflow:hidden;background:#111}\
.ng-dia .vd .cp{position:absolute;left:14px;bottom:14px;right:14px;z-index:2}\
.ng-dia .vd:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 55%,rgba(0,0,0,.75))}\
.ng-dia .vd .cp b{display:block;font:400 34px/1 var(--fd);text-transform:uppercase}\
.ng-dia .vd .cp span{font:300 14px/1.4 var(--fb);color:#d8d5cf}\
.ng-dia .vd .hr{position:absolute;top:12px;left:12px;z-index:2;font:500 11px/1 var(--fm);letter-spacing:.12em;background:var(--n);padding:7px 9px}\
.ng-gr{display:grid;grid-template-columns:1fr 1fr;gap:16px 10px}\
.ng-gr.tr{grid-template-columns:repeat(3,1fr);gap:8px}\
.ng-pc{display:flex;flex-direction:column;gap:6px}\
.ng-pc .im{position:relative;aspect-ratio:1/1;overflow:hidden;background:#EFEDE8}\
.ng-pc .im img{object-fit:contain;transition:transform .6s}.ng-pc:hover .im img{transform:scale(1.05)}\
.ng-pc .bd{position:absolute;left:0;top:0;font:500 9.5px/1 var(--fm);letter-spacing:.14em;text-transform:uppercase;padding:6px 7px;background:var(--n);color:var(--b)}\
.ng-pc .bd.nv{background:var(--k);color:var(--n)}\
.ng-pc b{font:500 13.5px/1.25 var(--fb);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-transform:capitalize}\
.ng-pc .pr{font:600 14.5px/1 var(--fb)}.ng-pc .pr s{font-weight:400;color:var(--g);font-size:12px;margin-left:6px}\
.ng-pc .tf{font:400 11.5px/1.2 var(--fm);color:var(--k)}\
.ng-gr.tr .ng-pc b{font-size:12px}.ng-gr.tr .ng-pc .pr{font-size:13px}.ng-gr.tr .ng-pc .tf{display:none}\
.ng-sk{aspect-ratio:1/1;background:linear-gradient(90deg,#1a1a1a,#262626,#1a1a1a);background-size:200% 100%;animation:ngSk 1.2s infinite}\
@keyframes ngSk{to{background-position:-200% 0}}\
/* materiales */\
.ng-mt{background:var(--b);color:var(--n);padding:72px 0}\
.ng-mt .et{color:#8a6436}.ng-mt h2 i{-webkit-text-stroke-color:var(--n)}.ng-mt .sb{color:#55524d}\
.ng-mt .sw{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px}\
.ng-mt .sw button{border:0;cursor:pointer;padding:0;background:none;text-align:left;color:var(--n)}\
.ng-mt .sw .tx{display:block;aspect-ratio:1/1;border:2px solid transparent;transition:transform .3s}\
.ng-mt .sw button.on .tx{border-color:var(--n);transform:translateY(-4px)}\
.ng-mt .sw b{display:block;font:400 22px/1 var(--fd);text-transform:uppercase;margin-top:8px}\
.ng-mt .sw small{font:500 10px/1.2 var(--fm);letter-spacing:.1em;text-transform:uppercase;color:#77736d}\
.ng-mt .tx.goma{background:radial-gradient(circle at 30% 25%,#3a3a3a,#0d0d0d 70%);box-shadow:inset 0 0 0 1px #000,inset 0 10px 24px rgba(255,255,255,.08)}\
.ng-mt .tx.cuero{background:radial-gradient(circle at 1px 1px,rgba(255,255,255,.08) 1px,transparent 1.5px) 0 0/5px 5px,radial-gradient(circle at 40% 30%,#2b2622,#0e0c0b 75%)}\
.ng-mt .tx.cordura{background:repeating-linear-gradient(0deg,#151515 0 2px,#252525 2px 4px),repeating-linear-gradient(90deg,transparent 0 2px,rgba(255,255,255,.05) 2px 4px);background-blend-mode:screen}\
.ng-mt .fc{background:var(--n);color:var(--b);padding:20px;margin-bottom:16px}\
.ng-mt .fc p{font:300 15px/1.55 var(--fb);margin:0 0 14px;color:#d6d3cd}\
.ng-mt .fc ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}\
.ng-mt .fc li{display:flex;gap:10px;align-items:center;font:500 12px/1.3 var(--fm);letter-spacing:.06em;text-transform:uppercase}\
.ng-mt .fc li:before{content:'';width:7px;height:7px;background:var(--k);flex:none}\
.ng-mt .ng-pc .im{background:#fff}\
.ng-mt .mas{margin-top:18px}.ng-mt .mas .bt{background:var(--n);color:var(--b)}\
/* depósito */\
.ng-dp{padding:72px 0;background:linear-gradient(#0b0b0b,#141210)}\
.ng-dp .vv{display:flex;gap:10px;overflow-x:auto;margin:0 -20px;padding:0 20px 6px;scroll-snap-type:x mandatory;scrollbar-width:none}.ng-dp .vv::-webkit-scrollbar{display:none}\
.ng-dp figure{flex:0 0 68%;margin:0;position:relative;aspect-ratio:9/16;overflow:hidden;scroll-snap-align:start;background:#111}\
.ng-dp figcaption{position:absolute;left:0;right:0;bottom:0;padding:40px 14px 14px;background:linear-gradient(transparent,rgba(0,0,0,.85));font:400 24px/1 var(--fd);text-transform:uppercase}\
.ng-dp figcaption small{display:block;font:500 10.5px/1.3 var(--fm);letter-spacing:.12em;color:var(--k);margin-bottom:6px}\
/* acero */\
.ng-ac{background:var(--n2);padding:72px 0}\
.ng-ac .lay{display:grid;gap:18px}\
.ng-ac .vd{aspect-ratio:4/5;overflow:hidden}\
.ng-ac .sp{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:#333;border:1px solid #333}\
.ng-ac .sp div{background:var(--n2);padding:16px 14px}\
.ng-ac .sp b{display:block;font:400 30px/1 var(--fd)}\
.ng-ac .sp span{font:500 10.5px/1.35 var(--fm);letter-spacing:.1em;text-transform:uppercase;color:var(--g)}\
.ng-ac .ms{display:flex;align-items:flex-end;gap:14px;height:170px;margin:18px 0 6px;padding:0 4px;border-bottom:1px solid #3a3a3a}\
.ng-ac .ms div{flex:1;display:flex;flex-direction:column;align-items:center;gap:8px}\
.ng-ac .ms i{display:block;width:62%;background:linear-gradient(90deg,#2a2a2a,#4b4b4b 45%,#1c1c1c);border-radius:6px 6px 2px 2px;transform-origin:bottom;transform:scaleY(0);transition:transform 1.1s cubic-bezier(.2,.7,.2,1)}\
.ng-ac.in .ms i{transform:none}\
.ng-ac .ms b{font:400 20px/1 var(--fd)}.ng-ac .ms span{font:500 10px/1.2 var(--fm);color:var(--g);text-transform:uppercase;letter-spacing:.08em;text-align:center}\
/* local */\
.ng-lo{background:var(--b);color:var(--n);padding:72px 0}\
.ng-lo .et{color:#8a6436}.ng-lo h2 i{-webkit-text-stroke-color:var(--n)}\
.ng-lo .ca{display:grid;gap:1px;background:#cfcbc3;border:1px solid #cfcbc3;margin:6px 0 20px}\
.ng-lo .ca div{background:var(--b);padding:16px;display:flex;gap:14px;align-items:center}\
.ng-lo .ca svg{width:24px;height:24px}\
.ng-lo .ca b{display:block;font:400 24px/1 var(--fd);text-transform:uppercase}\
.ng-lo .ca span{font:400 14px/1.4 var(--fb);color:#55524d}\
.ng-lo .bt{background:var(--n);color:var(--b)}\
.ng-be{background:var(--n);border-top:1px solid #2a2a2a}\
.ng-be .g{display:grid;grid-template-columns:1fr 1fr}\
.ng-be .g>div{padding:20px 16px;border-right:1px solid #2a2a2a;border-bottom:1px solid #2a2a2a;display:flex;flex-direction:column;gap:8px}\
.ng-be svg{color:var(--k);width:24px;height:24px}\
.ng-be b{font:400 21px/1 var(--fd);text-transform:uppercase}.ng-be span{font:300 13px/1.4 var(--fb);color:#a9a6a0}\
.ng-fin{background:#000;text-align:center;padding:70px 20px 76px}\
.ng-fin h3{font:400 clamp(90px,30vw,250px)/.8 var(--fd);margin:0 0 14px;text-transform:uppercase}\
.ng-fin h3 sup{font:500 14px/1 var(--fm);vertical-align:top}\
.ng-fin p{font:500 11px/1.6 var(--fm);letter-spacing:.2em;color:var(--g);text-transform:uppercase;margin:0 0 24px}\
/* categoría */\
.ng-cat{background:var(--n);color:var(--b);margin-bottom:22px}\
.ng-cat .in{max-width:1200px;margin:0 auto;padding:26px 20px 16px}\
.ng-cat h1{font:400 clamp(60px,18vw,140px)/.86 var(--fd);text-transform:uppercase;margin:12px 0 10px}\
.ng-cat p{font:300 14.5px/1.5 var(--fb);color:#c5c2bc;margin:0 0 14px;max-width:560px}\
.ng-cat .ch{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -20px;padding:0 20px}.ng-cat .ch::-webkit-scrollbar{display:none}\
.ng-cat .ch a{flex:none;border:1px solid #3a3a3a;padding:10px 13px;font:500 11px/1 var(--fm);letter-spacing:.1em;text-transform:uppercase}\
.ng-cat .ch a.on{background:var(--b);color:var(--n);border-color:var(--b)}\
.ng-cat .ng-hl{margin:0 -20px;padding-top:14px}\
/* producto */\
.ng-fx{margin:10px 0 16px;display:grid;gap:8px;clear:both}\
.ng-fx .rw{display:flex;align-items:center;gap:12px;background:#F3F1EC;padding:12px 14px;font:400 13.5px/1.35 'Barlow',sans-serif;color:#0B0B0B}\
.ng-fx .rw svg{color:#8a6436;width:24px;height:24px;flex:none}\
.ng-fx .rw b{display:block;font:600 17px/1.1 'Barlow',sans-serif}\
.ng-fx .wab{display:flex;align-items:center;justify-content:center;padding:16px;background:#25D366;color:#fff!important;font:600 14px/1 'Barlow',sans-serif;text-decoration:none!important;letter-spacing:.04em}\
body.ng-p #product_form .js-addtocart:not(.js-addtocart-placeholder){background:#0B0B0B!important;border:0!important;color:#F3F1EC!important;border-radius:0!important;font-family:'Barlow',sans-serif!important;font-weight:600!important;letter-spacing:.2em!important;text-transform:uppercase!important;font-size:13.5px!important;min-height:56px!important;width:100%!important;box-shadow:inset 0 -3px 0 #C99A60!important;text-shadow:none!important}\
body.ng-p #product-name{font-family:'Anton',Impact,sans-serif!important;font-weight:400!important;text-transform:uppercase!important;font-size:38px!important;line-height:.95!important;letter-spacing:0!important}\
body.ng-dsok .product-description-mobile,body.ng-dsok .product-description-desktop{display:none!important}\
.ng-ds{margin:10px 0 22px;background:#0B0B0B;color:#F3F1EC;clear:both;float:none;width:100%}\
.ng-ds .hd{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;border-bottom:1px solid #2a2a2a;font:500 10.5px/1 'IBM Plex Mono',monospace;letter-spacing:.2em;text-transform:uppercase}\
.ng-ds .hd i{font-style:normal;color:#C99A60}\
.ng-ds .ld{font:400 30px/.95 'Anton',sans-serif;text-transform:uppercase;margin:0;padding:18px 16px 4px}\
.ng-ds .sp{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:#2a2a2a;margin:14px 0 0;border-top:1px solid #2a2a2a;border-bottom:1px solid #2a2a2a}\
.ng-ds .sp div{background:#0B0B0B;padding:14px 16px}\
.ng-ds .sp b{display:block;font:400 22px/1.05 'Anton',sans-serif;text-transform:uppercase}\
.ng-ds .sp span{font:500 10px/1.2 'IBM Plex Mono',monospace;letter-spacing:.14em;text-transform:uppercase;color:#8D8B87}\
.ng-ds ul{list-style:none;margin:0;padding:16px;display:grid;gap:12px}\
.ng-ds li{display:grid;grid-template-columns:26px 1fr;gap:10px;font:300 14.5px/1.5 'Barlow',sans-serif;color:#d6d3cd}\
.ng-ds li em{font:500 11px/1.9 'IBM Plex Mono',monospace;font-style:normal;color:#C99A60}\
.ng-ds .ch{display:flex;flex-wrap:wrap;gap:6px;padding:0 16px 18px}\
.ng-ds .ch span{font:500 10px/1 'IBM Plex Mono',monospace;letter-spacing:.12em;text-transform:uppercase;padding:8px 10px;border:1px solid #3a3a3a}\
.ng-px{background:var(--n);padding:60px 0 0;margin-top:30px;clear:both}\
.ng-px h2{font-size:clamp(44px,12vw,90px)}\
.ng-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:24px 0 0}\
.ng-px .vv figure{margin:0;aspect-ratio:9/14;overflow:hidden}\
.ng-px .ng-be{margin:28px -20px 0}\
/* carrito */\
.ng-cx{margin:14px 0;background:#0B0B0B;color:#F3F1EC;font-family:'Barlow',sans-serif;clear:both}\
.ng-cx .tt{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-bottom:1px solid #2a2a2a;font:500 10.5px/1 'IBM Plex Mono',monospace;letter-spacing:.2em;text-transform:uppercase}\
.ng-cx .tt i{font-style:normal;color:#C99A60}\
.ng-cx .tf{display:flex;align-items:center;gap:10px;padding:12px 14px;font:400 13.5px/1.4 'Barlow',sans-serif}\
.ng-cx .tf b{font-weight:600}.ng-cx .tf svg{width:22px;height:22px;color:#C99A60;flex:none}\
.ng-cx .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:0 14px 14px}\
.ng-cx .it{display:flex;flex-direction:column;gap:5px;color:#F3F1EC!important;text-decoration:none!important}\
.ng-cx .it img{width:100%;aspect-ratio:1/1;object-fit:contain;background:#EFEDE8}\
.ng-cx .it b{font:500 11.5px/1.25 'Barlow',sans-serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-transform:capitalize}\
.ng-cx .it em{font:600 12.5px/1 'Barlow',sans-serif;font-style:normal}\
@media(min-width:760px){\
.ng-in{padding:0 36px}.ng-hero .in{padding:0 36px 50px}.ng-hl .rw{padding:4px 36px 6px;justify-content:center}\
.ng-gr{grid-template-columns:repeat(4,1fr)}\
.ng-dia .es{grid-template-columns:1fr 1.3fr;align-items:start}\
.ng-mt .lay{display:grid;grid-template-columns:1fr 1.3fr;gap:30px;align-items:start}\
.ng-dp figure{flex-basis:23%}\
.ng-ac .lay{grid-template-columns:1fr 1fr;align-items:center}\
.ng-lo .lay{display:grid;grid-template-columns:1fr 1fr;gap:30px;align-items:center}\
.ng-be .g{grid-template-columns:repeat(4,1fr)}\
.ng-px .vv{grid-template-columns:repeat(4,1fr)}.ng-px .ng-be{margin:28px 0 0}\
.ng-cat .in{padding:42px 36px 24px}\
}";
  var st = document.createElement('style'); st.id = 'ng-css'; st.textContent = css; document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function vid(n, extra) { return '<video data-auto muted playsinline loop preload="metadata" poster="' + M + n + '.jpg" ' + (extra || '') + '><source src="' + M + n + '.mp4" type="video/mp4"></video>'; }
  function revelar(root) {
    var els = $$('.rv', root);
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }
  function videosVisibles(root) {
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { var v = e.target; if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }, { threshold: .2 });
    $$('video[data-auto]', root).forEach(function (v) { io.observe(v); });
  }

  // ---------- catálogo en vivo ----------
  var cache = {};
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), out = [], vistos = {};
      $$('[data-component="product-list-item"]', doc).forEach(function (it) {
        var a = $('a[href*="/productos/"]', it); if (!a) return;
        var u = new URL(a.getAttribute('href'), location.href).pathname; if (vistos[u]) return;
        var n = (a.getAttribute('title') || '').replace(/\s+/g, ' ').trim(); if (!n || /^compra r[aá]pida/i.test(n)) return;
        vistos[u] = 1;
        var dv = it.hasAttribute('data-variants') ? it : $('[data-variants]', it), vs = []; try { vs = JSON.parse((dv && dv.getAttribute('data-variants')) || '[]'); } catch (e) {}
        var v = vs[0] || {}, hay = vs.some(function (x) { return x.available && (x.stock === null || x.stock > 0); });
        var im = v.image_url || ''; im = im.replace(/-1024-1024\./, '-480-0.'); if (im.indexOf('//') === 0) im = 'https:' + im;
        var nuevo = /\bnuevo\b/i.test(n);
        out.push({ u: u, n: n.replace(/\s*\bnuevo\b\s*/i, ' ').trim().toLowerCase(), nuevo: nuevo, img: im, precio: v.price_number || 0, antes: v.compare_at_price_number || 0, tr: +(String(v.price_with_payment_discount_short || '').replace(/[^\d]/g, '')) || 0, hay: hay });
      });
      return out;
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function tarjeta(x) {
    var bd = !x.hay ? '<span class="bd">sin stock</span>' : x.nuevo ? '<span class="bd nv">nuevo</span>' : '';
    return '<a class="ng-pc" href="' + x.u + '"><span class="im">' + (x.img ? '<img loading="lazy" src="' + x.img + '" alt="">' : '') + bd + '</span><b>' + esc(x.n) + '</b>' +
      (x.precio ? '<span class="pr">' + plata(x.precio) + (x.antes > x.precio ? '<s>' + plata(x.antes) + '</s>' : '') + '</span>' + (x.tr && x.tr < x.precio ? '<span class="tf">' + plata(x.tr) + ' transferencia</span>' : '') : '') + '</a>';
  }
  function llenar(el, ruta, n, extra) {
    el.innerHTML = new Array(n + 1).join('<span class="ng-sk"></span>');
    return traer(ruta).then(function (L) {
      L = L.filter(function (x) { return x.img && x.hay && (!extra || extra(x)); }).slice(0, n);
      el.innerHTML = L.map(tarjeta).join(''); return L;
    });
  }

  var BENEF = '<div>' + ICO.tarj + '<b>3 o 6 cuotas</b><span>Sin interés con tarjetas de crédito.</span></div>' +
    '<div>' + ICO.banco + '<b>10% off</b><span>Pagando por transferencia.</span></div>' +
    '<div>' + ICO.pin + '<b>Local Núñez</b><span>Cramer 3280, lunes a sábado de 11 a 19.</span></div>' +
    '<div>' + ICO.caja + '<b>Envíos</b><span>Calculá el costo con tu código postal.</span></div>';

  // ---------- historias destacadas ----------
  var HL = [
    { k: 'cooler', n: 'Cooler', c: 'h-cooler', it: [
      { v: 'n02', t: 'Nuevo Cooler Negro', s: 'Conservadora semirrígida, el primer producto de la línea Aqua.', l: '/productos/cooler-negro-1varh/', b: 'ver el cooler' },
      { i: 'g5', ct: 1, t: 'Cooler Negro', s: 'Para la playa, el campo o el finde.', l: '/productos/cooler-negro-1varh/', b: 'ver el cooler' }] },
    { k: 'navidad', n: 'Navidad', c: 'h-navidad', it: [
      { i: 'g1', ct: 1, t: 'Set matero mochila cuero', s: 'Todo el equipo matero en un solo regalo.', l: '/productos/set-matero-mochila-cuero-opuqn/', b: 'ver el set' },
      { i: 'g4', ct: 1, t: 'Set matero Fire', s: 'La matera Fire con todo adentro.', l: '/productos/set-matero-fire-g2xva/', b: 'ver el set' },
      { i: 'g2', ct: 1, t: 'Kit barman', s: 'Para el que arma los tragos.', l: '/productos/kit-barman/', b: 'ver el kit' },
      { i: 'g3', ct: 1, t: 'Billetera Cuero Guita', s: 'Un clásico que siempre suma.', l: '/productos/billetera-cuero-guita/', b: 'ver la billetera' }] },
    { k: 'mate', n: 'Mate', c: 'h-mate', it: [
      { v: 'n03', t: 'Matera Fire', s: 'Termo, mate y yerba, a mano en la playa o donde estés.', l: '/mate/', b: 'ver mate' },
      { v: 'n04', t: 'Termo 1,2 L', s: 'Acero 304, libre de BPA y BPS, apto INAL.', l: '/mate/', b: 'ver mate' }] },
    { k: 'cuero', n: 'Cuero', c: 'h-cuero', it: [
      { v: 'n05', t: 'Morral Cubo', s: 'Conocelo en detalle.', l: '/bolsos-y-acccesorios/cuero/', b: 'ver cuero' },
      { v: 'n06', t: 'Mochila matera cuero', s: 'Un review completo para que la conozcas.', l: '/bolsos-y-acccesorios/cuero/', b: 'ver cuero' }] }
  ];
  function barraHL(clara) {
    var vistos = {}; try { vistos = JSON.parse(localStorage.getItem('ngHL') || '{}'); } catch (e) {}
    return '<div class="ng-hl' + (clara ? ' cl' : '') + '"><div class="rw">' + HL.map(function (g, i) {
      return '<button type="button" data-hl="' + i + '"><span class="ri' + (vistos[g.k] ? ' vis' : '') + '"><span><img src="' + M + g.c + '.jpg" alt=""></span></span>' + g.n + '</button>';
    }).join('') + '</div></div>';
  }
  var visor = null;
  function abrirHL(gi, ii) {
    cerrarHL();
    var g = HL[gi], idx = ii || 0, t0 = 0, dur = 6000, raf = 0, pausa = false;
    try { var vs = JSON.parse(localStorage.getItem('ngHL') || '{}'); vs[g.k] = 1; localStorage.setItem('ngHL', JSON.stringify(vs)); } catch (e) {}
    $$('.ng-hl button[data-hl="' + gi + '"] .ri').forEach(function (r) { r.classList.add('vis'); });
    visor = h('<div class="ng ng-sv" role="dialog" aria-label="Historias destacadas"><div class="fr"><div class="md"></div>' +
      '<div class="pg">' + g.it.map(function () { return '<i><b></b></i>'; }).join('') + '</div>' +
      '<div class="hd"><img src="' + M + g.c + '.jpg" alt=""><div>negrotm<small>' + g.n.toLowerCase() + '</small></div><button type="button" aria-label="Cerrar">' + ICO.x + '</button></div>' +
      '<button class="tp iz" type="button" aria-label="Anterior"></button><button class="tp de" type="button" aria-label="Siguiente"></button><div class="tx"></div></div></div>');
    document.body.appendChild(visor); document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function () { visor && visor.classList.add('on'); });
    function pintar() {
      var it = g.it[idx], md = $('.md', visor);
      md.innerHTML = it.v ? '<video muted playsinline autoplay preload="auto" poster="' + M + it.v + '.jpg"><source src="' + M + it.v + '.mp4" type="video/mp4"></video>' : '<img' + (it.ct ? ' class="ct"' : '') + ' src="' + M + it.i + '.jpg" alt="">';
      $('.tx', visor).innerHTML = '<p>' + esc(it.t) + '</p><span>' + esc(it.s) + '</span><a class="bt" href="' + it.l + '">' + it.b + ' ' + ICO.fl + '</a>';
      $$('.pg i b', visor).forEach(function (b, k) { b.style.width = k < idx ? '100%' : '0'; });
      var v = $('video', md); dur = 6000;
      if (v) { v.addEventListener('loadedmetadata', function () { dur = Math.min(11000, (v.duration || 6) * 1000); }); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      t0 = performance.now();
    }
    function paso(t) {
      if (!visor) return;
      if (!pausa) { var k = Math.min(1, (t - t0) / dur), b = $$('.pg i b', visor)[idx]; if (b) b.style.width = k * 100 + '%'; if (k >= 1) return siguiente(); }
      else t0 += 16;
      raf = requestAnimationFrame(paso);
    }
    function siguiente() { if (idx < g.it.length - 1) { idx++; pintar(); raf = requestAnimationFrame(paso); } else if (gi < HL.length - 1) abrirHL(gi + 1, 0); else cerrarHL(); }
    function anterior() { if (idx > 0) { idx--; pintar(); } else if (gi > 0) abrirHL(gi - 1, HL[gi - 1].it.length - 1); else t0 = performance.now(); }
    $('.hd button', visor).addEventListener('click', cerrarHL);
    $('.tp.de', visor).addEventListener('click', function () { cancelAnimationFrame(raf); siguiente(); });
    $('.tp.iz', visor).addEventListener('click', function () { cancelAnimationFrame(raf); anterior(); if (visor) raf = requestAnimationFrame(paso); });
    $('.md', visor).addEventListener('pointerdown', function () { pausa = true; });
    visor.addEventListener('pointerup', function () { pausa = false; });
    visor._raf = function () { cancelAnimationFrame(raf); };
    pintar(); raf = requestAnimationFrame(paso);
  }
  function cerrarHL() { if (!visor) return; visor._raf && visor._raf(); quitar(visor); visor = null; document.documentElement.style.overflow = ''; }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrarHL(); });
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.ng-hl button[data-hl]'); if (b) abrirHL(+b.getAttribute('data-hl'), 0); });

  // ---------- un día en negro ----------
  var DIA = [
    { h: '08:00', k: 'Café', r: '/cafe/', v: 'n07', t: 'Primer café', s: 'Mugs, botellas y filtro de acero para arrancar.' },
    { h: '09:30', k: 'Escritorio', r: '/escritorio/', v: 'n11', t: 'A trabajar', s: 'Libretas, lapiceras y mochilas para la notebook.' },
    { h: '13:00', k: 'Mate', r: '/mate/', v: 'n13', t: 'Mate al mediodía', s: 'Materas, sets y termos para llevar a todos lados.' },
    { h: '18:00', k: 'Sport', r: '/sport/', v: 'n09', t: 'Después del laburo', s: 'Bolsos, botellas y todo para el entrenamiento.' },
    { h: 'Finde', k: 'Playa', r: '/playa/', v: 'n08', t: 'Finde de playa', s: 'Cooler, bolsón, botellas térmicas y piluso.' },
    { h: '21:00', k: 'Cocina y bar', r: '/cocina-y-bar/', v: 'n12', t: 'A la noche', s: 'Kit barman, bandeja y cuchillos para la cena.' }
  ];
  function dia(sec) {
    var vd = $('.vd', sec), gr = $('.ng-gr', sec), mas = $('.mas a', sec);
    function ir(i) {
      var d = DIA[i];
      $$('.hs button', sec).forEach(function (b, k) { b.classList.toggle('on', k === i); });
      vd.innerHTML = vid(d.v, 'autoplay') + '<span class="hr">' + d.h + '</span><div class="cp"><b>' + d.t + '</b><span>' + d.s + '</span></div>';
      var v = $('video', vd); var p = v.play(); if (p && p.catch) p.catch(function () {});
      mas.setAttribute('href', d.r); mas.innerHTML = 'ver ' + d.k.toLowerCase() + ' ' + ICO.fl;
      llenar(gr, d.r, 4);
    }
    $('.hs', sec).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) ir(+b.getAttribute('data-i')); });
    ir(0);
  }

  // ---------- materiales ----------
  var MAT = {
    goma: { r: '/bolsos-y-acccesorios/goma/', p: 'Goma impermeable, con cierres impermeables en los compartimentos exteriores. Se limpia con un trapo y aguanta lluvia, playa y uso diario.', l: ['Impermeable', 'Se limpia fácil', 'Para todos los días'] },
    cuero: { r: '/bolsos-y-acccesorios/cuero/', p: 'Cuero para morrales, materas, billeteras y libretas. Las piezas que mejoran con el uso.', l: ['Morrales y materas', 'Billeteras y libretas', 'Toma carácter con el uso'] },
    cordura: { r: '/bolsos-y-acccesorios/cordura/', p: 'Cordura certificada e impermeable, la tela de las mochilas y bolsos de viaje. Liviana y resistente.', l: ['Certificada', 'Impermeable', 'Liviana para viajar'] }
  };
  function materiales(sec) {
    var fc = $('.fc', sec), gr = $('.ng-gr', sec), mas = $('.mas a', sec);
    function ir(k) {
      var m = MAT[k];
      $$('.sw button', sec).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-m') === k); });
      fc.innerHTML = '<p>' + m.p + '</p><ul>' + m.l.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
      mas.setAttribute('href', m.r); mas.innerHTML = 'todo en ' + k + ' ' + ICO.fl;
      llenar(gr, m.r, 4);
    }
    $('.sw', sec).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) ir(b.getAttribute('data-m')); });
    ir('goma');
  }

  // ---------- portada ----------
  function portada() {
    var ref = $('.js-home-sections-container'); if (!ref || $('.ng-home')) return;
    var tk = ['Todo en negro', '3 o 6 cuotas sin interés', '10% off por transferencia', 'Local en Núñez', 'Goma · Cuero · Cordura', 'Acero 304 libre de BPA'];
    var tkh = tk.concat(tk).map(function (t) { return '<span>' + t + '</span>'; }).join('');
    var home = h('<div class="ng ng-home">' + barraHL(false) +
      '<section class="ng-hero">' + vid('n01', 'autoplay') + '<div class="tc"><b>●</b> rec<br>Núñez · CABA</div>' +
        '<div class="in"><span class="et">NEGROtm</span><h1>Todo<br>en negro<sup>TM</sup></h1><p>Mochilas, bolsos, materas y drinkware. Diseño propio, en goma, cuero y cordura.</p>' +
        '<div class="cta"><a class="bt" href="/bolsos/">ver bolsos ' + ICO.fl + '</a><a class="bt ln" href="#ng-dia">un día en negro</a></div></div></section>' +
      '<div class="ng-tk"><div>' + tkh + '</div></div>' +

      '<section class="ng-dia" id="ng-dia"><div class="ng-in"><span class="et rv">Un día en negro</span><h2 class="rv">De las 8 <i>a las 21</i></h2><p class="sb rv">Elegí la hora y te mostramos lo que usás en ese momento.</p>' +
        '<div class="hs rv">' + DIA.map(function (d, i) { return '<button type="button" data-i="' + i + '"><b>' + d.h + '</b><span>' + d.k + '</span></button>'; }).join('') + '</div>' +
        '<div class="es rv"><div class="vd"></div><div><div class="ng-gr"></div><div style="margin-top:16px" class="mas"><a class="bt ln" href="/cafe/">ver</a></div></div></div></div></section>' +

      '<section class="ng-mt"><div class="ng-in"><div class="lay"><div><span class="et rv">Laboratorio de materiales</span><h2 class="rv">Goma, cuero <i>o cordura</i></h2><p class="sb rv">El mismo negro, tres materiales. Tocá uno y mirá qué hay en cada uno.</p>' +
        '<div class="sw rv"><button type="button" data-m="goma" class="on"><span class="tx goma"></span><b>Goma</b><small>impermeable</small></button><button type="button" data-m="cuero"><span class="tx cuero"></span><b>Cuero</b><small>con carácter</small></button><button type="button" data-m="cordura"><span class="tx cordura"></span><b>Cordura</b><small>certificada</small></button></div>' +
        '<div class="fc rv"></div></div><div><div class="ng-gr rv"></div><div class="mas rv"><a class="bt" href="/bolsos-y-acccesorios/goma/">ver</a></div></div></div></div></section>' +

      '<section class="ng-dp"><div class="ng-in"><span class="et rv">El depósito</span><h2 class="rv">Conocelos <i>en detalle</i></h2><p class="sb rv">Los reviews que hacemos de cada producto, entre las cajas de NEGRO.</p>' +
        '<div class="vv rv"><figure>' + vid('n14') + '<figcaption><small>Review completo</small>Mochila Súper</figcaption></figure><figure>' + vid('n17') + '<figcaption><small>Review completo</small>Mochila matera cuero</figcaption></figure><figure>' + vid('n15') + '<figcaption><small>Por dentro</small>Mochila Súper</figcaption></figure><figure>' + vid('n18') + '<figcaption><small>Por dentro</small>Mochila matera cuero</figcaption></figure></div></div></section>' +

      '<section class="ng-ac"><div class="ng-in"><div class="lay"><div class="vd rv">' + vid('n10') + '</div><div><span class="et rv">Acero 304</span><h2 class="rv">Frío o <i>caliente</i></h2><p class="sb rv">Termos, vasos y tumblers de acero inoxidable 304, libres de BPA y BPS y aptos INAL.</p>' +
        '<div class="ms rv"><div><i style="height:52px"></i><b>650 ml</b><span>vaso sorbete</span></div><div><i style="height:74px"></i><b>910 ml</b><span>tumbler</span></div><div><i style="height:96px"></i><b>1,2 L</b><span>termo</span></div></div>' +
        '<div class="sp rv"><div><b>304</b><span>acero inoxidable</span></div><div><b>0 BPA</b><span>libre de BPA y BPS</span></div><div><b>INAL</b><span>apto alimentos</span></div><div><b>' + ICO.gota + '</b><span>frío o caliente</span></div></div>' +
        '<div style="margin-top:18px" class="rv"><a class="bt" href="/drinkware/">ver drinkware ' + ICO.fl + '</a></div></div></div></div></section>' +

      '<section class="ng-lo"><div class="ng-in"><div class="lay"><div><span class="et rv">Local Negro</span><h2 class="rv">Vení a <i>Núñez</i></h2></div><div>' +
        '<div class="ca rv"><div>' + ICO.pin + '<div><b>Cramer 3280</b><span>Núñez, CABA</span></div></div><div>' + ICO.reloj + '<div><b>Lunes a sábado</b><span>De 11 a 19 hs</span></div></div></div>' +
        '<a class="bt rv" href="' + MAPA + '" target="_blank" rel="noopener">cómo llegar ' + ICO.fl + '</a></div></div></div></section>' +

      '<div class="ng-be"><div class="g">' + BENEF + '</div></div>' +
      '<section class="ng-fin"><h3 class="rv">Negro<sup>TM</sup></h3><p class="rv">Cramer 3280 · Núñez · @negrotm</p><a class="bt rv" href="/bolsos-y-acccesorios/">ver toda la tienda ' + ICO.fl + '</a></section>' +
    '</div>');
    ref.parentNode.insertBefore(home, ref);
    body.classList.add('ng-on');
    revelar(home); videosVisibles(home);
    dia($('.ng-dia', home)); materiales($('.ng-mt', home));
    var ac = $('.ng-ac', home);
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { ac.classList.add('in'); io.disconnect(); } }, { threshold: .3 }); io.observe(ac); } else ac.classList.add('in');
    $$('a[href^="#ng-"]', home).forEach(function (a) { a.addEventListener('click', function (e) { var t = $(a.getAttribute('href')); if (t) { e.preventDefault(); scrollTo({ top: t.getBoundingClientRect().top + scrollY - 50, behavior: 'smooth' }); } }); });
  }

  // ---------- categorías ----------
  var CATS = [['bolsos', 'Bolsos'], ['mochilas', 'Mochilas'], ['rinoneras-y-morrales', 'Riñoneras y morrales'], ['carteras', 'Carteras'], ['billeteras', 'Billeteras'], ['mate', 'Mate'], ['drinkware', 'Drinkware'], ['cafe', 'Café'], ['escritorio', 'Escritorio'], ['sport', 'Sport'], ['playa', 'Playa'], ['cocina-y-bar', 'Cocina y bar'], ['anteojos-negros', 'Anteojos'], ['ropa', 'Ropa']];
  function categoria() {
    var h1 = $('.span8.offset2 h1') || $('#container h1'); if (!h1 || $('.ng-cat')) return;
    var ruta = location.pathname.split('/').filter(Boolean).join('/');
    var box = h1.closest('.span8') || h1.parentNode, wrap = box.closest('.container') || box.closest('.row-fluid') || box;
    var p = $('p', box), txt = p ? p.textContent.trim() : '';
    var b = h('<div class="ng ng-cat"><div class="in"><span class="et">NEGROtm</span><h1>' + esc(h1.textContent.trim().toLowerCase()) + '</h1>' + (txt ? '<p>' + esc(txt) + '</p>' : '<p>3 o 6 cuotas sin interés y 10% off por transferencia.</p>') +
      '<div class="ch">' + CATS.map(function (c) { return '<a href="/' + c[0] + '/"' + (c[0] === ruta ? ' class="on"' : '') + '>' + c[1] + '</a>'; }).join('') + '</div>' + barraHL(true) + '</div></div>');
    wrap.parentNode.insertBefore(b, wrap); wrap.style.display = 'none';
  }

  // ---------- descripción ----------
  function descripcion() {
    var uc = $('.product-description-mobile') || $('.product-description-desktop'); if (!uc || $('.ng-ds')) return;
    var lineas = [];
    $$('p, li', uc).forEach(function (e) { var t = e.textContent.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim(); if (t) lineas.push(t); });
    if (!lineas.length) { var t0 = uc.textContent.replace(/\s+/g, ' ').trim(); if (t0) lineas = [t0]; }
    if (!lineas.length) return;
    var nombreP = (($('#product-name') || {}).textContent || '').trim();
    var specs = [], resto = [];
    lineas.forEach(function (t) {
      var m;
      if ((m = t.match(/^medidas?\s*:?\s*(.+)$/i))) specs.push([m[1], 'medidas']);
      else if ((m = t.match(/^capacidad\s*:?\s*(.+)$/i))) specs.push([m[1], 'capacidad']);
      else if ((m = t.match(/^peso\s*:?\s*(.+)$/i))) specs.push([m[1], 'peso']);
      else if (t.toLowerCase() === nombreP.toLowerCase()) return;
      else resto.push(t);
    });
    var todo = (lineas.join(' ') + ' ' + nombreP).toLowerCase(), tags = [];
    [[/goma/, 'Goma'], [/cuero/, 'Cuero'], [/cordura/, 'Cordura'], [/impermeable/, 'Impermeable'], [/acero/, 'Acero inoxidable'], [/bpa/, 'Libre de BPA'], [/inal/, 'Apto INAL'], [/notebook/, 'Porta notebook'], [/t[eé]rmic/, 'Térmico']].forEach(function (q) { if (q[0].test(todo)) tags.push(q[1]); });
    var html = '<div class="ng ng-ds"><div class="hd"><span>Ficha técnica</span><i>NEGROtm</i></div><p class="ld">' + esc(nombreP) + '</p>' +
      (specs.length ? '<div class="sp">' + specs.map(function (s) { return '<div><b>' + esc(s[0]) + '</b><span>' + s[1] + '</span></div>'; }).join('') + (specs.length % 2 ? '<div><b>' + (tags[0] || 'Negro') + '</b><span>material</span></div>' : '') + '</div>' : '') +
      (resto.length ? '<ul>' + resto.map(function (r, i) { return '<li><em>' + (i < 9 ? '0' : '') + (i + 1) + '</em><span>' + esc(r) + '</span></li>'; }).join('') + '</ul>' : '') +
      (tags.length ? '<div class="ch">' + tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' : '') + '</div>';
    uc.parentNode.insertBefore(h(html), uc);
    body.classList.add('ng-dsok');
  }

  // ---------- ficha ----------
  function ficha() {
    var nm = $('#product-name'), form = $('#product_form');
    if (!nm || !form || $('.ng-px')) return;
    body.classList.add('ng-p');
    var nombreP = nm.textContent.trim();
    if (!$('.ng-fx')) {
      var pd = $('#price_display') || $('.js-price-display'), sinPrecio = !pd || !/\d/.test(pd.textContent);
      var precio = pd ? (+pd.getAttribute('data-product-price') || 0) / 100 : 0;
      var anc = $('.js-product-buy-container', form) || $('.js-addtocart', form) || form;
      anc.insertAdjacentElement('afterend', h('<div class="ng-fx">' +
        (sinPrecio ? '<a class="wab" href="https://wa.me/' + WA + '?text=' + encodeURIComponent('Hola! Quería consultar el precio de ' + nombreP + '\n' + location.origin + location.pathname) + '" target="_blank" rel="noopener">consultar precio por whatsapp</a>' :
          '<div class="rw">' + ICO.banco + '<div><b>' + plata(precio * .9) + '</b>pagando por transferencia (10% off)</div></div>' +
          '<div class="rw">' + ICO.tarj + '<div><b>3 cuotas de ' + plata(precio / 3) + '</b>o 6 sin interés de ' + plata(precio / 6) + '</div></div>') + '</div>'));
    }
    descripcion();
    var bloque = h('<section class="ng ng-px"><div class="ng-in"><span class="et rv">Completá el equipo</span><h2 class="rv">Sumale <i>algo negro</i></h2><div class="ng-gr rv"><span class="ng-sk"></span><span class="ng-sk"></span><span class="ng-sk"></span><span class="ng-sk"></span></div>' +
      '<div class="vv rv"><figure>' + vid('n16') + '</figure><figure>' + vid('n19') + '</figure><figure>' + vid('n20') + '</figure><figure>' + vid('n21') + '</figure></div>' +
      '<div class="ng-be rv"><div class="g">' + BENEF + '</div></div></div></section>');
    var ref = $('#related-products');
    if (ref && ref.parentNode) ref.parentNode.insertBefore(bloque, ref); else { var f = $('footer'); f.parentNode.insertBefore(bloque, f); }
    var n = nombreP.toLowerCase();
    var rutas = /termo|mate|matera|yerba/.test(n) ? ['/mate/', '/drinkware/'] : /botella|vaso|tumbler|mug|taza/.test(n) ? ['/drinkware/', '/cafe/'] : /billetera|tarjetero|libreta/.test(n) ? ['/billeteras/', '/escritorio/'] : ['/drinkware/', '/billeteras/', '/rinoneras-y-morrales/'];
    Promise.all(rutas.map(traer)).then(function (Ls) {
      var aqui = location.pathname.replace(/\/?$/, '/'), out = [], i = 0;
      Ls = Ls.map(function (L) { return L.filter(function (x) { return x.hay && x.img && x.u !== aqui; }); });
      while (out.length < 4 && Ls.some(function (L) { return L.length; })) { var L = Ls[i++ % Ls.length]; if (L.length) out.push(L.shift()); }
      $('.ng-gr', bloque).innerHTML = out.map(tarjeta).join('');
    });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent.replace(/\D/g, ''), 10) || 0 : 0; }
  function subtotal() {
    var e = $('.js-ajax-cart-total[data-priceraw]') || $('.js-cart-subtotal[data-priceraw]') || $('[data-priceraw]');
    if (e) return (+e.getAttribute('data-priceraw') || 0) / 100;
    var t = $('.js-ajax-cart-total, .js-cart-subtotal'); return t ? +(t.textContent.replace(/[^\d]/g, '')) || 0 : 0;
  }
  function sugerencias() {
    var lista = $('.js-ajax-cart-list'); if (!lista) return;
    if (!cantidad() && !lista.children.length) { quitar($('.ng-cx')); return; }
    var cx = $('.ng-cx'), s = subtotal();
    if (!cx) {
      cx = h('<div class="ng-cx"><div class="tt"><span>Sumale algo</span><i>todo en negro</i></div><div class="tf">' + ICO.banco + '<span></span></div><div class="gr"></div></div>');
      lista.insertAdjacentElement('afterend', cx);
      var txt = lista.textContent.toLowerCase();
      Promise.all([traer('/drinkware/'), traer('/billeteras/')]).then(function (Ls) {
        var vistos = {}, L = [].concat(Ls[0].slice(0, 6), Ls[1].slice(0, 6)).filter(function (x) { if (vistos[x.u] || !x.hay || !x.img || txt.indexOf(x.n.slice(0, 14)) >= 0) return false; vistos[x.u] = 1; return true; });
        L = [L[0], L[6] || L[1], L[2]].filter(Boolean);
        $('.gr', cx).innerHTML = L.map(function (x) { return '<a class="it" href="' + x.u + '"><img src="' + x.img + '" alt="" loading="lazy"><b>' + esc(x.n) + '</b><em>' + plata(x.precio) + '</em></a>'; }).join('');
        if (!L.length) quitar($('.gr', cx));
      });
    }
    $('.tf span', cx).innerHTML = s ? 'Por transferencia pagás <b>' + plata(s * .9) + '</b> y ahorrás ' + plata(s * .1) + '.' : '<b>10% off</b> pagando por transferencia.';
  }
  function carrito() { sugerencias(); setInterval(sugerencias, 1500); }

  function firma() {
    if (window.__nvxFirma || $('script[src*="nevux.ar/firma.js"]')) return;
    var sc = document.createElement('script'); sc.src = 'https://nevux.ar/firma.js'; sc.defer = true; document.head.appendChild(sc);
  }
  function iniciar() {
    if (T === 'home') portada();
    if (T === 'category' || T === 'search') categoria();
    if (T === 'product') ficha();
    carrito(); firma();
    try { document.dispatchEvent(new Event('nvx-listo')); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
