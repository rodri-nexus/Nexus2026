/* Nevux · diseño a medida para Charo Store (charostoreok.com · Tiendanube 858385)
   Concepto: "CH. Journal · La vida de una musa" — la tienda como una revista de moda.
   Tapa con su video, historias destacadas, looks según cada plan, team blanco o team color,
   outfit check, sus stores y ficha editorial. Videos y fotos de @charostoreok; productos y precios de la tienda. */
(function () {
  if (window.__nvxCharo) return;
  window.__nvxCharo = true;

  var M = 'https://nevux.ar/clientes/charo/';
  var WA = '5491161428031';
  var GRATIS = 210000;
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    fl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    banco: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/></svg>',
    tarj: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    camion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 6h12v10H2zM14 9h4l3 3v4h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    rayo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
    copa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M7 3h10l-1 7a4 4 0 0 1-8 0zM12 14v7M8 21h8"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,600;1,6..96,400;1,6..96,500&family=Jost:wght@300;400;500;600&display=swap');\
.ch{--bo:#5C0D1B;--bo2:#3E0812;--cr:#F4EEE5;--cr2:#EAE1D3;--ch:#C6A36F;--ti:#1C1412;--gr:#8A7F76;--fd:'Bodoni Moda',Didot,Georgia,serif;--fb:'Jost',system-ui,sans-serif;font-family:var(--fb);color:var(--ti);-webkit-font-smoothing:antialiased}\
.ch *{box-sizing:border-box}.ch a{color:inherit;text-decoration:none}.ch img,.ch video{display:block;width:100%;height:100%;object-fit:cover}\
.ch svg{width:20px;height:20px;flex:none}\
.ch-in{max-width:1180px;margin:0 auto;padding:0 20px}\
.ch .ki{display:flex;align-items:center;gap:10px;font:500 10.5px/1 var(--fb);letter-spacing:.28em;text-transform:uppercase;color:var(--bo)}\
.ch .ki i{font:italic 400 13px/1 var(--fd);letter-spacing:0;text-transform:none;color:var(--ch)}\
.ch h2{font:400 clamp(40px,11.5vw,84px)/.95 var(--fd);letter-spacing:-.015em;margin:12px 0 14px;color:var(--ti)}\
.ch h2 em{font-style:italic;color:var(--bo)}\
.ch .sb{font:300 15.5px/1.6 var(--fb);max-width:500px;margin:0 0 22px;color:#5b514b}\
.ch .bt{display:inline-flex;align-items:center;justify-content:center;gap:12px;font:500 12px/1 var(--fb);letter-spacing:.22em;text-transform:uppercase;padding:17px 24px;background:var(--bo);color:var(--cr);border:0;cursor:pointer;border-radius:999px}\
.ch .bt.ln{background:transparent;color:var(--ti);border:1px solid var(--ti)}.ch .bt.cl{background:var(--cr);color:var(--bo)}\
.ch .rv{opacity:0;transform:translateY(24px);transition:opacity .9s ease,transform .9s cubic-bezier(.2,.7,.2,1)}.ch .rv.in{opacity:1;transform:none}\
body.ch-on .js-home-sections-container>section:not([data-store=home-newsletter]){display:none!important}\
.ch-home{background:var(--cr);overflow:hidden}\
/* destacadas */\
.ch-hl{padding:16px 0 12px;background:var(--cr)}\
.ch-hl .rw{display:flex;gap:18px;overflow-x:auto;padding:4px 20px 4px;scrollbar-width:none}.ch-hl .rw::-webkit-scrollbar{display:none}\
.ch-hl button{flex:none;border:0;background:none;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:8px;font:400 12.5px/1 var(--fb);color:var(--ti)}\
.ch-hl .ri{width:74px;height:74px;border-radius:50%;padding:2px;background:conic-gradient(from 200deg,var(--bo),var(--ch),var(--bo))}\
.ch-hl .ri.vis{background:#cfc5b8}\
.ch-hl .ri span{display:block;width:100%;height:100%;border-radius:50%;border:3px solid var(--cr);overflow:hidden;background:#ddd}\
/* visor */\
.ch-sv{position:fixed;inset:0;z-index:2147483000;background:#120a08;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .25s}\
.ch-sv.on{opacity:1}\
.ch-sv .fr{position:relative;width:100%;max-width:480px;height:100%;max-height:100svh;overflow:hidden;background:#000}\
.ch-sv .md{position:absolute;inset:0}.ch-sv .md img,.ch-sv .md video{width:100%;height:100%;object-fit:cover}\
.ch-sv .md:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.45),transparent 22%,transparent 55%,rgba(30,6,10,.85))}\
.ch-sv .pg{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:4px;z-index:3}\
.ch-sv .pg i{flex:1;height:2px;background:rgba(255,255,255,.3);overflow:hidden;border-radius:2px}.ch-sv .pg i b{display:block;height:100%;width:0;background:#fff}\
.ch-sv .hd{position:absolute;left:12px;right:12px;top:22px;display:flex;align-items:center;gap:10px;z-index:3;color:#fff;font:500 13.5px/1.2 var(--fb)}\
.ch-sv .hd img{width:34px;height:34px;border-radius:50%;object-fit:cover}.ch-sv .hd small{display:block;font-weight:300;opacity:.85;font-size:11.5px}\
.ch-sv .hd button{margin-left:auto;background:none;border:0;color:#fff;padding:6px;cursor:pointer}\
.ch-sv .tx{position:absolute;left:20px;right:20px;bottom:30px;z-index:3;color:#fff}\
.ch-sv .tx p{font:italic 400 36px/1 var(--fd);margin:0 0 10px}\
.ch-sv .tx span{display:block;font:300 14.5px/1.5 var(--fb);opacity:.95;margin-bottom:18px}\
.ch-sv .tx .bt{background:var(--cr);color:var(--bo)}\
.ch-sv .tp{position:absolute;top:70px;bottom:140px;width:40%;z-index:2;background:none;border:0;cursor:pointer}.ch-sv .tp.iz{left:0}.ch-sv .tp.de{right:0}\
/* tapa */\
.ch-tapa{position:relative;height:calc(100svh - 150px);min-height:600px;max-height:920px;background:var(--bo2);overflow:hidden;color:var(--cr)}\
.ch-tapa video{position:absolute;inset:0}\
.ch-tapa:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(62,8,18,.55),rgba(0,0,0,0) 30%,rgba(0,0,0,0) 55%,rgba(40,5,12,.82))}\
.ch-tapa .mh{position:absolute;top:14px;left:0;right:0;z-index:2;text-align:center}\
.ch-tapa .mh b{display:block;font:400 clamp(96px,30vw,230px)/.8 var(--fd);letter-spacing:-.03em}\
.ch-tapa .mh span{display:flex;justify-content:space-between;max-width:360px;margin:8px auto 0;padding:0 20px;font:500 9.5px/1 var(--fb);letter-spacing:.24em;text-transform:uppercase}\
.ch-tapa .cl{position:absolute;z-index:2;left:20px;top:44%;font:italic 400 17px/1.2 var(--fd);max-width:42%}\
.ch-tapa .cl small{display:block;font:500 9.5px/1 var(--fb);letter-spacing:.22em;text-transform:uppercase;color:var(--ch);margin-bottom:6px;font-style:normal}\
.ch-tapa .cr{position:absolute;z-index:2;right:20px;top:56%;text-align:right;font:italic 400 17px/1.2 var(--fd);max-width:40%}\
.ch-tapa .cr small{display:block;font:500 9.5px/1 var(--fb);letter-spacing:.22em;text-transform:uppercase;color:var(--ch);margin-bottom:6px;font-style:normal}\
.ch-tapa .in{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:0 20px 26px;text-align:center}\
.ch-tapa h1{font:italic 400 clamp(38px,11vw,80px)/1 var(--fd);margin:0 0 16px}\
.ch-tapa .cta{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}\
.ch-tapa .bt.ln{color:var(--cr);border-color:var(--cr)}\
/* cinta */\
.ch-tk{background:var(--bo);color:var(--cr);overflow:hidden;white-space:nowrap;border-top:1px solid rgba(198,163,111,.4)}\
.ch-tk div{display:inline-flex;gap:26px;padding:13px 0;animation:chTk 42s linear infinite;font:italic 400 17px/1 var(--fd)}\
.ch-tk span:after{content:'✦';margin-left:26px;font-size:10px;color:var(--ch);font-style:normal;vertical-align:middle}\
@keyframes chTk{to{transform:translateX(-50%)}}\
/* tarjeta producto */\
.ch-gr{display:grid;grid-template-columns:1fr 1fr;gap:20px 12px}\
.ch-pc{display:flex;flex-direction:column;gap:5px}\
.ch-pc .im{position:relative;aspect-ratio:2/3;overflow:hidden;background:var(--cr2);border-radius:2px}\
.ch-pc .im img{transition:transform .8s cubic-bezier(.2,.7,.2,1)}.ch-pc:hover .im img{transform:scale(1.05)}\
.ch-pc .bd{position:absolute;left:8px;top:8px;font:500 9px/1 var(--fb);letter-spacing:.18em;text-transform:uppercase;padding:6px 8px;background:var(--cr);color:var(--bo);border-radius:999px}\
.ch-pc .bd.st{background:var(--bo);color:var(--cr)}\
.ch-pc b{font:400 16px/1.2 var(--fd);margin-top:4px}\
.ch-pc .pr{font:500 13.5px/1 var(--fb);letter-spacing:.02em}.ch-pc .pr s{font-weight:300;color:var(--gr);font-size:12px;margin-left:6px}\
.ch-pc .tf{font:400 11.5px/1.2 var(--fb);color:var(--bo)}\
.ch-sk{aspect-ratio:2/3;background:linear-gradient(90deg,#e8dfd2,#f1eae0,#e8dfd2);background-size:200% 100%;animation:chSk 1.2s infinite}\
@keyframes chSk{to{background-position:-200% 0}}\
/* planes */\
.ch-pl{padding:70px 0 60px;background:var(--cr)}\
.ch-pl .tb{display:flex;gap:8px;overflow-x:auto;margin:0 -20px 18px;padding:0 20px;scrollbar-width:none}.ch-pl .tb::-webkit-scrollbar{display:none}\
.ch-pl .tb button{flex:none;border:1px solid #cdbfae;background:transparent;color:var(--ti);padding:11px 16px;border-radius:999px;font:400 13px/1 var(--fb);cursor:pointer;display:flex;gap:8px;align-items:center}\
.ch-pl .tb button i{font:italic 400 15px/1 var(--fd);color:var(--ch)}\
.ch-pl .tb button.on{background:var(--bo);border-color:var(--bo);color:var(--cr)}\
.ch-pl .es{display:grid;gap:14px}\
.ch-pl .vd{position:relative;aspect-ratio:4/5;overflow:hidden;border-radius:2px;background:#2a0b10}\
.ch-pl .vd:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 50%,rgba(40,5,12,.78))}\
.ch-pl .vd .cp{position:absolute;left:16px;right:16px;bottom:16px;z-index:2;color:var(--cr)}\
.ch-pl .vd .cp small{display:block;font:500 9.5px/1 var(--fb);letter-spacing:.24em;text-transform:uppercase;color:var(--ch);margin-bottom:8px}\
.ch-pl .vd .cp b{display:block;font:italic 400 32px/1.05 var(--fd)}\
.ch-pl .vd .cp span{font:300 14px/1.45 var(--fb);opacity:.92}\
.ch-pl .mas{margin-top:18px}\
/* team blanco o team color */\
.ch-tm{background:var(--bo);color:var(--cr);padding:72px 0}\
.ch-tm .ki{color:var(--ch)}.ch-tm h2{color:var(--cr)}.ch-tm h2 em{color:var(--ch)}.ch-tm .sb{color:#e2cfc6}\
.ch-tm .sw{position:relative;display:grid;grid-template-columns:1fr 1fr;background:rgba(255,255,255,.08);border-radius:999px;padding:5px;margin:0 0 22px;max-width:420px}\
.ch-tm .sw:before{content:'';position:absolute;top:5px;bottom:5px;left:5px;width:calc(50% - 5px);border-radius:999px;background:var(--cr);transition:transform .45s cubic-bezier(.2,.7,.2,1)}\
.ch-tm .sw.col:before{transform:translateX(100%);background:linear-gradient(90deg,#c6a36f,#b5485a)}\
.ch-tm .sw button{position:relative;z-index:1;border:0;background:none;color:var(--cr);padding:14px 10px;font:italic 400 19px/1 var(--fd);cursor:pointer;transition:color .3s}\
.ch-tm .sw button.on{color:var(--bo)}.ch-tm .sw.col button.on{color:#fff}\
.ch-tm .ch-pc b{color:var(--cr)}.ch-tm .ch-pc .tf{color:var(--ch)}.ch-tm .ch-pc .pr s{color:#c9a9a3}\
.ch-tm .ch-pc .im{background:#4a0a16}\
.ch-tm .ch-sk{background:linear-gradient(90deg,#4a0a16,#62101f,#4a0a16);background-size:200% 100%}\
.ch-tm .bt{background:var(--cr);color:var(--bo)}\
.ch-tm .cn{font:italic 400 15px/1.4 var(--fd);color:var(--ch);margin:18px 0 0}\
/* outfit check */\
.ch-oc{padding:72px 0;background:var(--cr2)}\
.ch-oc .vv{display:flex;gap:10px;overflow-x:auto;margin:0 -20px;padding:0 20px 6px;scroll-snap-type:x mandatory;scrollbar-width:none}.ch-oc .vv::-webkit-scrollbar{display:none}\
.ch-oc figure{flex:0 0 66%;margin:0;position:relative;aspect-ratio:9/16;overflow:hidden;scroll-snap-align:start;border-radius:2px;background:#2a0b10}\
.ch-oc figcaption{position:absolute;left:0;right:0;bottom:0;padding:50px 14px 16px;background:linear-gradient(transparent,rgba(40,5,12,.85));color:var(--cr);font:italic 400 22px/1.1 var(--fd)}\
.ch-oc figcaption small{display:block;font:500 9.5px/1 var(--fb);font-style:normal;letter-spacing:.22em;text-transform:uppercase;color:var(--ch);margin-bottom:7px}\
/* musas */\
.ch-mu{padding:72px 0;background:var(--cr)}\
.ch-mu .gl{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:150px;gap:8px}\
.ch-mu .gl a{position:relative;overflow:hidden;border-radius:2px}\
.ch-mu .gl a:nth-child(1){grid-row:span 2}.ch-mu .gl a:nth-child(4){grid-row:span 2}.ch-mu .gl a:nth-child(5){grid-row:span 2}\
.ch-mu .gl img{transition:transform 1s}.ch-mu .gl a:hover img{transform:scale(1.05)}\
.ch-mu .gl span{position:absolute;left:10px;bottom:10px;font:italic 400 15px/1 var(--fd);color:#fff;text-shadow:0 1px 10px rgba(0,0,0,.5)}\
/* stores */\
.ch-st{background:var(--bo2);color:var(--cr);padding:72px 0}\
.ch-st .ki{color:var(--ch)}.ch-st h2{color:var(--cr)}.ch-st h2 em{color:var(--ch)}.ch-st .sb{color:#d8c3bb}\
.ch-st .lay{display:grid;gap:20px}\
.ch-st .vd{aspect-ratio:4/5;overflow:hidden;border-radius:2px}\
.ch-st ul{list-style:none;margin:0 0 22px;padding:0;border-top:1px solid rgba(198,163,111,.35)}\
.ch-st li{display:flex;align-items:center;gap:14px;padding:16px 0;border-bottom:1px solid rgba(198,163,111,.35)}\
.ch-st li em{font:italic 400 13px/1 var(--fd);color:var(--ch);width:24px}\
.ch-st li b{display:block;font:400 22px/1.1 var(--fd)}\
.ch-st li span{font:300 13.5px/1.4 var(--fb);color:#d8c3bb}\
.ch-st li a{margin-left:auto;color:var(--ch)}\
.ch-st .bt{background:var(--cr);color:var(--bo)}\
/* beneficios */\
.ch-be{background:var(--cr);border-top:1px solid #ddd1c1}\
.ch-be .g{display:grid;grid-template-columns:1fr 1fr}\
.ch-be .g>div{padding:22px 16px;border-right:1px solid #ddd1c1;border-bottom:1px solid #ddd1c1;display:flex;flex-direction:column;gap:7px}\
.ch-be svg{color:var(--bo);width:24px;height:24px}\
.ch-be b{font:italic 400 19px/1.1 var(--fd)}.ch-be span{font:300 13px/1.4 var(--fb);color:#6a5f58}\
.ch-fin{background:var(--bo);color:var(--cr);text-align:center;padding:70px 20px 76px}\
.ch-fin b{display:block;font:400 clamp(110px,34vw,260px)/.8 var(--fd);letter-spacing:-.03em}\
.ch-fin p{font:italic 400 20px/1.4 var(--fd);margin:14px 0 26px;color:#ead7cf}\
.ch-fin .bt{background:var(--cr);color:var(--bo)}\
/* categoría */\
.ch-cat{background:var(--cr);margin:0 0 18px}\
.ch-cat .in{max-width:1180px;margin:0 auto;padding:24px 20px 6px}\
.ch-cat h1{font:italic 400 clamp(52px,15vw,120px)/.95 var(--fd);margin:10px 0 8px;color:var(--ti)}\
.ch-cat p{font:300 14.5px/1.5 var(--fb);color:#5b514b;margin:0 0 14px}\
.ch-cat .chs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -20px;padding:0 20px 4px}.ch-cat .chs::-webkit-scrollbar{display:none}\
.ch-cat .chs a{flex:none;border:1px solid #cdbfae;padding:10px 14px;border-radius:999px;font:400 12.5px/1 var(--fb);color:var(--ti)}\
.ch-cat .chs a.on{background:var(--bo);border-color:var(--bo);color:var(--cr)}\
.ch-cat .ch-hl{margin:0 -20px;padding-top:14px}\
body.ch-c section[data-store=page-title],body.ch-c .category-breadcrumbs-container{display:none!important}\
/* producto */\
body.ch-p .js-product-name{font-family:'Bodoni Moda',Didot,Georgia,serif!important;font-style:italic!important;font-weight:400!important;font-size:34px!important;line-height:1.05!important;letter-spacing:-.01em!important;color:#1C1412!important}\
body.ch-p #product_form .js-addtocart:not(.js-addtocart-placeholder){background:#5C0D1B!important;border:0!important;color:#F4EEE5!important;border-radius:999px!important;font-family:'Jost',sans-serif!important;font-weight:500!important;letter-spacing:.24em!important;text-transform:uppercase!important;font-size:12.5px!important;min-height:56px!important;box-shadow:0 12px 26px -14px #5C0D1B!important}\
body.ch-dsok .product-description{display:none!important}\
.ch-fx{margin:6px 0 16px;display:grid;gap:8px}\
.ch-fx .rw{display:flex;align-items:center;gap:12px;background:#F4EEE5;border:1px solid #e3d8c8;padding:12px 14px;border-radius:14px;font:400 13.5px/1.35 'Jost',sans-serif;color:#1C1412}\
.ch-fx .rw svg{color:#5C0D1B;width:22px;height:22px;flex:none}\
.ch-fx .rw b{display:block;font:500 16px/1.15 'Jost',sans-serif}\
.ch-fx .wab{display:flex;align-items:center;justify-content:center;padding:16px;border-radius:999px;background:#25D366;color:#fff!important;font:500 14px/1 'Jost',sans-serif;text-decoration:none!important}\
.ch-ds{margin:8px 0 24px;background:#F4EEE5;border:1px solid #e3d8c8;border-radius:4px;color:#1C1412;font-family:'Jost',sans-serif}\
.ch-ds .hd{display:flex;justify-content:space-between;align-items:baseline;padding:16px 18px 12px;border-bottom:1px solid #e3d8c8}\
.ch-ds .hd span{font:500 10px/1 'Jost',sans-serif;letter-spacing:.26em;text-transform:uppercase;color:#5C0D1B}\
.ch-ds .hd i{font:italic 400 14px/1 'Bodoni Moda',serif;color:#C6A36F}\
.ch-ds .ld{font:italic 400 24px/1.25 'Bodoni Moda',serif;margin:0;padding:18px 18px 6px}\
.ch-ds p.tx{font:300 15px/1.65 'Jost',sans-serif;color:#4e4540;margin:0;padding:6px 18px}\
.ch-ds .md{margin:14px 18px 6px;border:1px solid #e3d8c8;border-radius:4px;overflow:hidden}\
.ch-ds .md div{display:flex;justify-content:space-between;padding:12px 14px;border-bottom:1px solid #e3d8c8;font:400 13.5px/1.3 'Jost',sans-serif}\
.ch-ds .md div:last-child{border-bottom:0}.ch-ds .md div b{font:italic 400 17px/1 'Bodoni Moda',serif;color:#5C0D1B}\
.ch-ds .md .t{background:#5C0D1B;color:#F4EEE5;font:500 10px/1 'Jost',sans-serif;letter-spacing:.24em;text-transform:uppercase}\
.ch-ds .tg{display:flex;flex-wrap:wrap;gap:6px;padding:12px 18px 18px}\
.ch-ds .tg span{font:400 11.5px/1 'Jost',sans-serif;padding:8px 12px;border-radius:999px;border:1px solid #cdbfae}\
.ch-px{background:var(--cr);padding:60px 0 0;margin-top:30px}\
.ch-px h2{font-size:clamp(38px,10vw,72px)}\
.ch-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:26px 0 0}\
.ch-px .vv figure{margin:0;aspect-ratio:9/14;overflow:hidden;border-radius:2px}\
.ch-px .ch-be{margin:28px -20px 0}\
/* carrito */\
.ch-cx{margin:12px 0;background:#F4EEE5;border:1px solid #e3d8c8;border-radius:14px;color:#1C1412;font-family:'Jost',sans-serif;overflow:hidden}\
.ch-cx .tt{display:flex;justify-content:space-between;align-items:baseline;padding:12px 14px;border-bottom:1px solid #e3d8c8}\
.ch-cx .tt span{font:500 10px/1 'Jost',sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#5C0D1B}\
.ch-cx .tt i{font:italic 400 14px/1 'Bodoni Moda',serif;color:#C6A36F}\
.ch-cx .br{padding:12px 14px 4px;font:400 13px/1.4 'Jost',sans-serif}\
.ch-cx .br .bar{height:4px;background:#e3d8c8;border-radius:4px;margin-top:8px;overflow:hidden}.ch-cx .br .bar i{display:block;height:100%;background:linear-gradient(90deg,#5C0D1B,#C6A36F);border-radius:4px;transition:width .6s}\
.ch-cx .tf{display:flex;align-items:center;gap:10px;padding:10px 14px;font:400 13px/1.4 'Jost',sans-serif}\
.ch-cx .tf b{font-weight:600}.ch-cx .tf svg{width:20px;height:20px;color:#5C0D1B;flex:none}\
.ch-cx .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:2px 14px 14px}\
.ch-cx .it{display:flex;flex-direction:column;gap:4px;color:#1C1412!important;text-decoration:none!important}\
.ch-cx .it img{width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:2px}\
.ch-cx .it b{font:italic 400 13px/1.2 'Bodoni Moda',serif}\
.ch-cx .it em{font:500 12px/1 'Jost',sans-serif;font-style:normal}\
@media(min-width:760px){\
.ch-in{padding:0 36px}.ch-hl .rw{justify-content:center}\
.ch-gr{grid-template-columns:repeat(4,1fr)}\
.ch-pl .es{grid-template-columns:1fr 1.4fr;align-items:start}\
.ch-oc figure{flex-basis:24%}\
.ch-mu .gl{grid-template-columns:repeat(4,1fr);grid-auto-rows:220px}\
.ch-st .lay{grid-template-columns:1fr 1fr;align-items:center;gap:40px}\
.ch-be .g{grid-template-columns:repeat(4,1fr)}\
.ch-px .vv{grid-template-columns:repeat(4,1fr)}.ch-px .ch-be{margin:28px 0 0}\
.ch-tapa .cl,.ch-tapa .cr{font-size:22px}\
}";
  var st = document.createElement('style'); st.id = 'ch-css'; st.textContent = css; document.head.appendChild(st);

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
  var BLANCOS = /off ?white|blanc|crudo|cream|crema|natural|nude|marfil|ivory|perla/i;
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), out = [], vistos = {};
      $$('[data-component="product-list-item"]', doc).forEach(function (it) {
        var a = $('a[href*="/productos/"]', it); if (!a) return;
        var u = new URL(a.getAttribute('href'), location.href).pathname; if (vistos[u]) return;
        var n = (a.getAttribute('title') || '').replace(/\s+/g, ' ').trim(); if (!n) return;
        vistos[u] = 1;
        var dv = it.hasAttribute('data-variants') ? it : $('[data-variants]', it), vs = []; try { vs = JSON.parse((dv && dv.getAttribute('data-variants')) || '[]'); } catch (e) {}
        var v = vs[0] || {}, hay = vs.some(function (x) { return x.available && (x.stock === null || x.stock > 0); });
        var stock = vs.reduce(function (s, x) { return s + (x.available ? (x.stock === null ? 99 : x.stock) : 0); }, 0);
        var im = v.image_url || ''; im = im.replace(/-1024-1024\./, '-480-0.'); if (im.indexOf('//') === 0) im = 'https:' + im;
        var cols = vs.map(function (x) { return [x.option0, x.option1, x.option2].join(' '); }).join(' ') + ' ' + n;
        out.push({ u: u, n: n, img: im, precio: v.price_number || 0, antes: v.compare_at_price_number || 0, tr: +(String(v.price_with_payment_discount_short || '').replace(/[^\d]/g, '')) || 0, hay: hay, poco: hay && stock <= 3, blanco: BLANCOS.test(cols), color: vs.some(function (x) { var c = [x.option0, x.option1].join(' '); return c.trim() && !BLANCOS.test(c) && !/^\s*(\d+|xs|s|m|l|xl|u|único|unico)\s*$/i.test(c); }) });
      });
      return out;
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function tarjeta(x) {
    var bd = !x.hay ? '<span class="bd st">agotado</span>' : x.poco ? '<span class="bd">últimas unidades</span>' : '';
    return '<a class="ch-pc" href="' + x.u + '"><span class="im">' + (x.img ? '<img loading="lazy" src="' + x.img + '" alt="">' : '') + bd + '</span><b>' + esc(x.n) + '</b>' +
      (x.precio ? '<span class="pr">' + plata(x.precio) + (x.antes > x.precio ? '<s>' + plata(x.antes) + '</s>' : '') + '</span>' + (x.tr && x.tr < x.precio ? '<span class="tf">' + plata(x.tr) + ' con transferencia</span>' : '') : '') + '</a>';
  }
  function llenar(el, ruta, n, extra) {
    el.innerHTML = new Array(n + 1).join('<span class="ch-sk"></span>');
    return traer(ruta).then(function (L) {
      L = L.filter(function (x) { return x.img && x.hay && (!extra || extra(x)); }).slice(0, n);
      el.innerHTML = L.map(tarjeta).join(''); return L;
    });
  }

  var BENEF = '<div>' + ICO.tarj + '<b>3 y 6 cuotas</b><span>Sin interés con tarjeta.</span></div>' +
    '<div>' + ICO.banco + '<b>10% off</b><span>Pagando con transferencia.</span></div>' +
    '<div>' + ICO.camion + '<b>Envío gratis</b><span>Con Andreani en compras superiores a $210.000.</span></div>' +
    '<div>' + ICO.pin + '<b>5 stores</b><span>Varela, Berazategui, Quilmes, Solano y Lomitas.</span></div>';

  var STORES = [['Varela', 'España 3012, Florencio Varela'], ['Berazategui', 'Calle 13 4777, Berazategui'], ['Quilmes', 'Brown 509, Quilmes'], ['Solano', 'Av. 844 2509, Solano'], ['Lomitas', 'España 192, Lomas de Zamora']];
  function mapa(dir) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(dir + ', Buenos Aires'); }

  // ---------- historias destacadas ----------
  var HL = [
    { k: 'uy', n: '🇺🇾', c: 'h-uy', it: [
      { i: 'f01', t: 'Party look', s: 'White looks para recibir el año.', l: '/new-in-f-w-2020/vestidos/', b: 'ver vestidos' },
      { i: 'f02', t: 'Lencero y encaje', s: 'Del brindis a la noche.', l: '/new-in-f-w-2020/vestidos/', b: 'ver vestidos' }] },
    { k: 'stores', n: 'Stores', c: 'h-stores', it: [
      { v: 'c10', t: 'Nuestros stores', s: 'Varela, Berazategui, Quilmes, Solano y Lomitas.', l: '/stores/', b: 'ver direcciones' },
      { i: 'f03', t: 'Te esperamos', s: 'Vení a probarte tu look en el store más cerca.', l: '/stores/', b: 'ver direcciones' }] },
    { k: 'presummer', n: 'Pre Summer', c: 'h-presummer', it: [
      { i: 'f11', t: 'Pre Summer', s: 'Los vestidos más lindos para empezar el año.', l: '/new-in-f-w-2020/vestidos/', b: 'ver vestidos' },
      { i: 'f12', t: 'Vestido Sari', s: 'Tejido, liviano y para todo el verano.', l: '/new-in-f-w-2020/vestidos/', b: 'ver vestidos' },
      { i: 'f13', t: 'Shorts y minis', s: 'Para los días de calor.', l: '/new-in-f-w-2020/shorts-y-minis/', b: 'ver shorts' }] },
    { k: 'babes', n: 'Ch babes', c: 'h-babes', it: [
      { v: 'c11', t: 'Ch babes', s: 'Vestido Calia. Team blanco o team color.', l: '/new-in-f-w-2020/vestidos/', b: 'ver vestidos' },
      { i: 'f09', t: 'White party', s: 'Los looks blancos de la temporada.', l: '/new-in-f-w-2020/', b: 'ver todo' }] }
  ];
  function barraHL() {
    var vistos = {}; try { vistos = JSON.parse(localStorage.getItem('chHL') || '{}'); } catch (e) {}
    return '<div class="ch-hl"><div class="rw">' + HL.map(function (g, i) {
      return '<button type="button" data-hl="' + i + '"><span class="ri' + (vistos[g.k] ? ' vis' : '') + '"><span><img src="' + M + g.c + '.jpg" alt=""></span></span>' + g.n + '</button>';
    }).join('') + '</div></div>';
  }
  var visor = null;
  function abrirHL(gi, ii) {
    cerrarHL();
    var g = HL[gi], idx = ii || 0, t0 = 0, dur = 6000, raf = 0, pausa = false;
    try { var vs = JSON.parse(localStorage.getItem('chHL') || '{}'); vs[g.k] = 1; localStorage.setItem('chHL', JSON.stringify(vs)); } catch (e) {}
    $$('.ch-hl button[data-hl="' + gi + '"] .ri').forEach(function (r) { r.classList.add('vis'); });
    visor = h('<div class="ch ch-sv" role="dialog" aria-label="Historias destacadas"><div class="fr"><div class="md"></div>' +
      '<div class="pg">' + g.it.map(function () { return '<i><b></b></i>'; }).join('') + '</div>' +
      '<div class="hd"><img src="' + M + g.c + '.jpg" alt=""><div>charostoreok<small>' + esc(g.n) + '</small></div><button type="button" aria-label="Cerrar">' + ICO.x + '</button></div>' +
      '<button class="tp iz" type="button" aria-label="Anterior"></button><button class="tp de" type="button" aria-label="Siguiente"></button><div class="tx"></div></div></div>');
    document.body.appendChild(visor); document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function () { visor && visor.classList.add('on'); });
    function pintar() {
      var it = g.it[idx], md = $('.md', visor);
      md.innerHTML = it.v ? '<video muted playsinline autoplay preload="auto" poster="' + M + it.v + '.jpg"><source src="' + M + it.v + '.mp4" type="video/mp4"></video>' : '<img src="' + M + it.i + '.jpg" alt="">';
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
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.ch-hl button[data-hl]'); if (b) abrirHL(+b.getAttribute('data-hl'), 0); });

  // ---------- looks según cada plan ----------
  var PLANES = [
    { k: 'Brindis', i: 'i', r: '/new-in-f-w-2020/vestidos/', v: 'c02', t: 'Para el brindis', s: 'Vestidos para recibir el año.' },
    { k: 'Party', i: 'ii', r: '/new-in-f-w-2020/tops-bodys-y-blusas/', v: 'c03', t: 'Tu party look', s: 'Tops, bodys y corsets para salir.' },
    { k: 'De día', i: 'iii', r: '/new-in-f-w-2020/shorts-y-minis/', v: 'c04', t: 'Para el día', s: 'Shorts y minis para el calor.' },
    { k: 'Pre Summer', i: 'iv', r: '/new-in-f-w-2020/swimwear-by-ch/', v: 'c05', t: 'Pre Summer', s: 'Swimwear by CH para la temporada.' }
  ];
  function planes(sec) {
    var vd = $('.vd', sec), gr = $('.ch-gr', sec), mas = $('.mas a', sec);
    function ir(i) {
      var d = PLANES[i];
      $$('.tb button', sec).forEach(function (b, k) { b.classList.toggle('on', k === i); });
      vd.innerHTML = vid(d.v, 'autoplay') + '<div class="cp"><small>Plan ' + d.i + '</small><b>' + d.t + '</b><span>' + d.s + '</span></div>';
      var v = $('video', vd); var p = v.play(); if (p && p.catch) p.catch(function () {});
      mas.setAttribute('href', d.r); mas.innerHTML = 'ver todo ' + ICO.fl;
      llenar(gr, d.r, 4).then(function (L) { if (!L.length) llenar(gr, '/new-in-f-w-2020/', 4); });
    }
    $('.tb', sec).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) ir(+b.getAttribute('data-i')); });
    ir(0);
  }

  // ---------- team blanco o team color ----------
  function team(sec) {
    var sw = $('.sw', sec), gr = $('.ch-gr', sec);
    function ir(k) {
      sw.classList.toggle('col', k === 'color');
      $$('.sw button', sec).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-t') === k); });
      gr.innerHTML = '<span class="ch-sk"></span><span class="ch-sk"></span><span class="ch-sk"></span><span class="ch-sk"></span>';
      Promise.all([traer('/new-in-f-w-2020/vestidos/'), traer('/new-in-f-w-2020/tops-bodys-y-blusas/')]).then(function (Ls) {
        var vistos = {}, L = [].concat(Ls[0], Ls[1]).filter(function (x) { if (vistos[x.u] || !x.hay || !x.img) return false; vistos[x.u] = 1; return k === 'blanco' ? x.blanco : x.color && !x.blanco; }).slice(0, 4);
        gr.innerHTML = L.map(tarjeta).join('');
      });
    }
    sw.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) ir(b.getAttribute('data-t')); });
    ir('blanco');
  }

  // ---------- portada ----------
  function portada() {
    var ref = $('.js-home-sections-container'); if (!ref || $('.ch-home')) return;
    var tk = ['La vida de una musa', 'Festive Season by CH', '3 y 6 cuotas sin interés', '10% off con transferencia', 'Envío gratis desde $210.000', '5 stores'];
    var tkh = tk.concat(tk).map(function (t) { return '<span>' + t + '</span>'; }).join('');
    var home = h('<div class="ch ch-home">' + barraHL() +
      '<section class="ch-tapa">' + vid('c01', 'autoplay') +
        '<div class="mh"><b>CH.</b><span><em>Charo Store</em><em>New Year 2027</em></span></div>' +
        '<div class="cl rv"><small>En esta edición</small>Looks para año nuevo según cada plan</div>' +
        '<div class="cr rv"><small>Además</small>Team blanco o team color</div>' +
        '<div class="in"><h1>La vida de una musa</h1><div class="cta"><a class="bt cl" href="/new-in-f-w-2020/">ver new in ' + ICO.fl + '</a><a class="bt ln" href="#ch-planes">según tu plan</a></div></div></section>' +
      '<div class="ch-tk"><div>' + tkh + '</div></div>' +

      '<section class="ch-pl" id="ch-planes"><div class="ch-in"><span class="ki rv">Capítulo I <i>· looks</i></span><h2 class="rv">Según cada <em>plan</em></h2><p class="sb rv">Elegí a dónde vas y te armamos la vidriera.</p>' +
        '<div class="tb rv">' + PLANES.map(function (d, i) { return '<button type="button" data-i="' + i + '"><i>' + d.i + '</i>' + d.k + '</button>'; }).join('') + '</div>' +
        '<div class="es rv"><div class="vd"></div><div><div class="ch-gr"></div><div class="mas"><a class="bt ln" href="/new-in-f-w-2020/">ver todo</a></div></div></div></div></section>' +

      '<section class="ch-tm"><div class="ch-in"><span class="ki rv">Capítulo II <i>· la pregunta</i></span><h2 class="rv">Team blanco <em>o team color</em></h2><p class="sb rv">Elegí tu team y te mostramos los vestidos y tops que van con vos.</p>' +
        '<div class="sw rv"><button type="button" data-t="blanco" class="on">Team blanco</button><button type="button" data-t="color">Team color</button></div>' +
        '<div class="ch-gr rv"></div><p class="cn rv">Las leemos en Instagram.</p><div style="margin-top:20px" class="rv"><a class="bt" href="/new-in-f-w-2020/vestidos/">ver todos los vestidos ' + ICO.fl + '</a></div></div></section>' +

      '<section class="ch-oc"><div class="ch-in"><span class="ki rv">Capítulo III <i>· outfit check</i></span><h2 class="rv">Outfit <em>check</em></h2><p class="sb rv">Color combos, festive season y new year edition, como en nuestras redes.</p>' +
        '<div class="vv rv"><figure>' + vid('c06') + '<figcaption><small>New Year 2027</small>Color combos para manifestar</figcaption></figure><figure>' + vid('c07') + '<figcaption><small>Festive Season</small>La noche de los stores</figcaption></figure><figure>' + vid('c08') + '<figcaption><small>XOXO CH</small>Celebrate with us</figcaption></figure><figure><img loading="lazy" src="' + M + 'f02.jpg" alt=""><figcaption><small>New Year</small>White party look</figcaption></figure></div></div></section>' +

      '<section class="ch-mu"><div class="ch-in"><span class="ki rv">Capítulo IV <i>· musas</i></span><h2 class="rv">Musas <em>CH</em></h2><p class="sb rv">Las fotos de la temporada. Tocá una y mirá la categoría.</p>' +
        '<div class="gl rv"><a href="/new-in-f-w-2020/vestidos/"><img loading="lazy" src="' + M + 'f04.jpg" alt=""><span>Festive season</span></a><a href="/new-in-f-w-2020/tops-bodys-y-blusas/"><img loading="lazy" src="' + M + 'f05.jpg" alt=""><span>Corset Flower</span></a><a href="/new-in-f-w-2020/vestidos/"><img loading="lazy" src="' + M + 'f10.jpg" alt=""><span>White party</span></a><a href="/new-in-f-w-2020/vestidos/"><img loading="lazy" src="' + M + 'f07.jpg" alt=""><span>Dear Santa</span></a><a href="/new-in-f-w-2020/tops-bodys-y-blusas/"><img loading="lazy" src="' + M + 'f14.jpg" alt=""><span>Corset Flower</span></a><a href="/new-in-f-w-2020/vestidos/"><img loading="lazy" src="' + M + 'f08.jpg" alt=""><span>Party looks</span></a></div></div></section>' +

      '<section class="ch-st"><div class="ch-in"><div class="lay"><div class="vd rv">' + vid('c09') + '</div><div><span class="ki rv">Capítulo V <i>· stores</i></span><h2 class="rv">Vení a <em>probártelo</em></h2><p class="sb rv">Cinco stores en zona sur para que te pruebes tu look.</p>' +
        '<ul class="rv">' + STORES.map(function (s, i) { return '<li><em>0' + (i + 1) + '</em><div><b>' + s[0] + '</b><span>' + s[1] + '</span></div><a href="' + mapa(s[1]) + '" target="_blank" rel="noopener" aria-label="Cómo llegar">' + ICO.fl + '</a></li>'; }).join('') + '</ul>' +
        '<a class="bt rv" href="/stores/">ver stores ' + ICO.fl + '</a></div></div></div></section>' +

      '<div class="ch-be"><div class="g">' + BENEF + '</div></div>' +
      '<section class="ch-fin"><b class="rv">CH.</b><p class="rv">La vida de una musa empieza acá.</p><a class="bt rv" href="/new-in-f-w-2020/">ver toda la tienda ' + ICO.fl + '</a></section>' +
    '</div>');
    ref.parentNode.insertBefore(home, ref);
    body.classList.add('ch-on');
    revelar(home); videosVisibles(home);
    planes($('.ch-pl', home)); team($('.ch-tm', home));
    $$('a[href^="#ch-"]', home).forEach(function (a) { a.addEventListener('click', function (e) { var t = $(a.getAttribute('href')); if (t) { e.preventDefault(); scrollTo({ top: t.getBoundingClientRect().top + scrollY - 60, behavior: 'smooth' }); } }); });
  }

  // ---------- categorías ----------
  var CATS = [['new-in-f-w-2020', 'Todo'], ['new-in-f-w-2020/vestidos', 'Vestidos'], ['new-in-f-w-2020/tops-bodys-y-blusas', 'Tops y bodys'], ['new-in-f-w-2020/pantalones', 'Pantalones'], ['new-in-f-w-2020/shorts-y-minis', 'Shorts y minis'], ['new-in-f-w-2020/swimwear-by-ch', 'Swimwear'], ['new-in-f-w-2020/camisas', 'Camisas'], ['new-in-f-w-2020/remeras', 'Remeras'], ['new-in-f-w-2020/jackets', 'Jackets'], ['new-in-f-w-2020/sweater', 'Sweaters'], ['new-in-f-w-2020/calzado', 'Calzado'], ['accesorios', 'Accesorios'], ['gift-cards', 'Gift cards']];
  function categoria() {
    var tit = $('section[data-store="page-title"]'), h1 = tit && $('h1', tit); if (!h1 || $('.ch-cat')) return;
    var ruta = location.pathname.split('/').filter(Boolean).join('/');
    var cont = tit.closest('.container, .container-fluid') || tit.parentNode;
    var nombre = h1.textContent.trim(); if (/^productos$/i.test(nombre)) nombre = 'New in';
    var b = h('<div class="ch ch-cat"><div class="in"><span class="ki">CH. Journal <i>· ' + esc(nombre.toLowerCase()) + '</i></span><h1>' + esc(nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase()) + '</h1><p>3 y 6 cuotas sin interés y 10% off con transferencia.</p>' +
      '<div class="chs">' + CATS.map(function (c) { return '<a href="/' + c[0] + '/"' + (c[0] === ruta ? ' class="on"' : '') + '>' + c[1] + '</a>'; }).join('') + '</div>' + barraHL() + '</div></div>');
    cont.parentNode.insertBefore(b, cont);
    body.classList.add('ch-c');
  }

  // ---------- descripción ----------
  function descripcion() {
    var uc = $('.product-description'); if (!uc || $('.ch-ds')) return;
    var nombreP = (($('.js-product-name') || {}).textContent || '').trim();
    var parrafos = [], medidas = [];
    $$('p, li', uc).forEach(function (e) { if (e.closest('table')) return; var t = e.textContent.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim(); if (t && t.toLowerCase() !== nombreP.toLowerCase()) parrafos.push(t); });
    $$('tr', uc).forEach(function (tr) { var td = $$('td,th', tr).map(function (x) { return x.textContent.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim(); }); if (td.length >= 2 && td[0] && td[1] && !/^medidas$/i.test(td[0])) medidas.push([td[0], td.slice(1).join(' · ')]); });
    if (!parrafos.length && !medidas.length) return;
    var todo = (parrafos.join(' ') + ' ' + nombreP).toLowerCase(), tags = [];
    [[/tul/, 'Tul'], [/lino/, 'Lino'], [/encaje/, 'Encaje'], [/sat[eé]n|satin/, 'Satén'], [/seda/, 'Seda'], [/algod[oó]n/, 'Algodón'], [/lentejuela/, 'Lentejuelas'], [/forrer[ií]a|forrado/, 'Con forrería'], [/frunce/, 'Frunces'], [/tejid/, 'Tejido'], [/corset/, 'Corset'], [/el[aá]stic/, 'Elastizado']].forEach(function (q) { if (q[0].test(todo)) tags.push(q[1]); });
    var lead = parrafos.shift() || '';
    var html = '<div class="ch ch-ds"><div class="hd"><span>La pieza</span><i>CH. Journal</i></div>' + (lead ? '<p class="ld">' + esc(lead) + '</p>' : '<p class="ld">' + esc(nombreP) + '</p>') +
      parrafos.map(function (p) { return '<p class="tx">' + esc(p) + '</p>'; }).join('') +
      (medidas.length ? '<div class="md"><div class="t"><span>Medidas</span><span>cm</span></div>' + medidas.map(function (m) { return '<div><span>' + esc(m[0]) + '</span><b>' + esc(m[1]) + '</b></div>'; }).join('') + '</div>' : '') +
      (tags.length ? '<div class="tg">' + tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' : '') + '</div>';
    uc.parentNode.insertBefore(h(html), uc);
    body.classList.add('ch-dsok');
  }

  // ---------- ficha ----------
  function ficha() {
    var nm = $('.js-product-name'), form = $('#product_form');
    if (!nm || !form || $('.ch-px')) return;
    body.classList.add('ch-p');
    var nombreP = nm.textContent.trim();
    if (!$('.ch-fx')) {
      var pd = $('#price_display') || $('.js-price-display'), sinPrecio = !pd || !/\d/.test(pd.textContent);
      var precio = pd ? (+pd.getAttribute('data-product-price') || 0) / 100 : 0;
      var anc = $('.js-addtocart:not(.js-addtocart-placeholder)', form); anc = anc ? (anc.closest('.row, .form-row, div') || anc) : form;
      var fx = h('<div class="ch-fx">' +
        (sinPrecio ? '<a class="wab" href="https://wa.me/' + WA + '?text=' + encodeURIComponent('Hola! Quería consultar el precio de ' + nombreP + '\n' + location.origin + location.pathname) + '" target="_blank" rel="noopener">consultar precio por whatsapp</a>' :
          '<div class="rw">' + ICO.banco + '<div><b>' + plata(precio * .9) + '</b>con transferencia (10% off)</div></div>' +
          '<div class="rw">' + ICO.tarj + '<div><b>3 cuotas de ' + plata(precio / 3) + '</b>o 6 sin interés de ' + plata(precio / 6) + '</div></div>' +
          (precio < GRATIS ? '<div class="rw">' + ICO.camion + '<div><b>Envío gratis</b>con Andreani en compras superiores a $210.000</div></div>' : '<div class="rw">' + ICO.camion + '<div><b>Envío gratis</b>esta pieza ya supera los $210.000</div></div>')) + '</div>');
      anc.parentNode.insertBefore(fx, anc.nextSibling);
    }
    descripcion();
    var bloque = h('<section class="ch ch-px"><div class="ch-in"><span class="ki rv">Completá el look <i>· CH.</i></span><h2 class="rv">Sumale <em>una pieza</em></h2><div class="ch-gr rv"><span class="ch-sk"></span><span class="ch-sk"></span><span class="ch-sk"></span><span class="ch-sk"></span></div>' +
      '<div class="vv rv"><figure>' + vid('c12') + '</figure><figure><img loading="lazy" src="' + M + 'f06.jpg" alt=""></figure><figure><img loading="lazy" src="' + M + 'f13.jpg" alt=""></figure><figure><img loading="lazy" src="' + M + 'f12.jpg" alt=""></figure></div>' +
      '<div class="ch-be rv"><div class="g">' + BENEF + '</div></div></div></section>');
    var ref = $('#related-products');
    if (ref && ref.parentNode) ref.parentNode.insertBefore(bloque, ref); else { var f = $('footer'); f.parentNode.insertBefore(bloque, f); }
    var n = nombreP.toLowerCase();
    var rutas = /vestido/.test(n) ? ['/new-in-f-w-2020/accesorios/', '/new-in-f-w-2020/calzado/', '/new-in-f-w-2020/jackets/'] : /top|body|corset|blusa|camisa|remera/.test(n) ? ['/new-in-f-w-2020/pantalones/', '/new-in-f-w-2020/shorts-y-minis/', '/new-in-f-w-2020/accesorios/'] : ['/new-in-f-w-2020/tops-bodys-y-blusas/', '/new-in-f-w-2020/accesorios/'];
    Promise.all(rutas.map(traer)).then(function (Ls) {
      var aqui = location.pathname.replace(/\/?$/, '/'), out = [], i = 0;
      Ls = Ls.map(function (L) { return L.filter(function (x) { return x.hay && x.img && x.u !== aqui; }); });
      while (out.length < 4 && Ls.some(function (L) { return L.length; })) { var L = Ls[i++ % Ls.length]; if (L.length) out.push(L.shift()); }
      if (out.length < 4) return traer('/new-in-f-w-2020/').then(function (T2) { T2.filter(function (x) { return x.hay && x.img && x.u !== aqui; }).slice(0, 4 - out.length).forEach(function (x) { out.push(x); }); $('.ch-gr', bloque).innerHTML = out.map(tarjeta).join(''); });
      $('.ch-gr', bloque).innerHTML = out.map(tarjeta).join('');
    });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent.replace(/\D/g, ''), 10) || 0 : 0; }
  function subtotal() {
    var e = $('#modal-cart .js-ajax-cart-total[data-priceraw]') || $('#modal-cart [data-priceraw]');
    if (e) return (+e.getAttribute('data-priceraw') || 0) / 100;
    var t = $('#modal-cart .js-ajax-cart-total, #modal-cart .js-cart-total'); return t ? +(t.textContent.replace(/[^\d]/g, '')) || 0 : 0;
  }
  function sugerencias() {
    var lista = $('#modal-cart .js-ajax-cart-list') || $('.js-ajax-cart-list'); if (!lista) return;
    if (!cantidad() && !lista.children.length) { quitar($('.ch-cx')); return; }
    var cx = $('.ch-cx'), s = subtotal();
    if (!cx) {
      cx = h('<div class="ch-cx"><div class="tt"><span>Completá tu look</span><i>CH.</i></div><div class="br"><span></span><div class="bar"><i></i></div></div><div class="tf">' + ICO.banco + '<span></span></div><div class="gr"></div></div>');
      lista.insertAdjacentElement('afterend', cx);
      var txt = lista.textContent.toLowerCase();
      Promise.all([traer('/new-in-f-w-2020/accesorios/'), traer('/new-in-f-w-2020/tops-bodys-y-blusas/')]).then(function (Ls) {
        var vistos = {}, L = [].concat(Ls[0].slice(0, 6), Ls[1].slice(0, 6)).filter(function (x) { if (vistos[x.u] || !x.hay || !x.img || txt.indexOf(x.n.toLowerCase().slice(0, 12)) >= 0) return false; vistos[x.u] = 1; return true; });
        L = [L[0], L[6] || L[1], L[2]].filter(Boolean);
        $('.gr', cx).innerHTML = L.map(function (x) { return '<a class="it" href="' + x.u + '"><img src="' + x.img + '" alt="" loading="lazy"><b>' + esc(x.n) + '</b><em>' + plata(x.precio) + '</em></a>'; }).join('');
        if (!L.length) quitar($('.gr', cx));
      });
    }
    var falta = GRATIS - s;
    $('.br span', cx).innerHTML = s ? (falta > 0 ? 'Te faltan <b>' + plata(falta) + '</b> para el envío gratis con Andreani.' : '<b>Tenés envío gratis</b> con Andreani.') : 'Envío gratis con Andreani superando los $210.000.';
    $('.br .bar i', cx).style.width = Math.min(100, s / GRATIS * 100) + '%';
    $('.tf span', cx).innerHTML = s ? 'Con transferencia pagás <b>' + plata(s * .9) + '</b> y ahorrás ' + plata(s * .1) + '.' : '<b>10% off</b> pagando con transferencia.';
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
