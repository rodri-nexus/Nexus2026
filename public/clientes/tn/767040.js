/* Nevux · diseño a medida para Basta Providencia (bastaprovidencia.com.ar · Tiendanube)
   Concepto: "Vestite sin reglas" — historias destacadas dentro de la tienda, ruleta de outfits,
   estampas de la colección PUENTE y las clientas que llevan Basta.
   Videos y fotos de @bastaprovidencia; productos, precios y textos de la propia tienda. */
(function () {
  if (window.__nvxBasta) return;
  window.__nvxBasta = true;

  var M = 'https://nevux.ar/clientes/basta/';
  var IG = 'https://www.instagram.com/bastaprovidencia/';
  var WA = '541133350820';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';
  var MAPA = function (q) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q); };

  var ICO = {
    flecha: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    candado: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    abierto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/></svg>',
    dado: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.3" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/></svg>',
    banco: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/></svg>',
    tarj: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/></svg>',
    camion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 6h12v10H2zM14 10h4l4 3v3h-8"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    flor: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1.7 0 3 1.6 3 3.6 0 .5-.1 1-.3 1.4.4-.2.9-.3 1.4-.3 2 0 3.6 1.3 3.6 3s-1.3 3-3 3.2c1.4.5 2.3 1.6 2.3 2.9 0 1.8-1.6 3.2-3.5 3.2-1.2 0-2.3-.6-2.9-1.5-.6.9-1.6 1.5-2.7 1.5-1.9 0-3.5-1.4-3.5-3.2 0-1.3.9-2.4 2.3-2.9C5.3 12.7 4 11.4 4 9.7s1.6-3 3.6-3c.5 0 1 .1 1.4.3-.2-.4-.3-.9-.3-1.4C9 3.6 10.3 2 12 2z" opacity=".9"/><circle cx="12" cy="11.5" r="2.2" fill="#F3EBDD"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,600;1,6..96,400;1,6..96,500&family=Outfit:wght@300;400;500;600;700&display=swap');\
.bp{--c:#F3EBDD;--k:#493524;--r:#F5B5CF;--f:#D23C7E;--n:#17263A;--m:#8A7A6A;--fd:'Bodoni Moda',Georgia,serif;--fb:'Outfit',system-ui,sans-serif;font-family:var(--fb);color:var(--k);-webkit-font-smoothing:antialiased}\
.bp *{box-sizing:border-box}.bp a{color:inherit;text-decoration:none}.bp img,.bp video{display:block;width:100%;height:100%;object-fit:cover}\
.bp svg{width:20px;height:20px;flex:none}\
.bp-in{max-width:1200px;margin:0 auto;padding:0 20px}\
.bp .et{display:inline-flex;align-items:center;gap:8px;font:600 11px/1 var(--fb);letter-spacing:.26em;text-transform:uppercase;color:var(--f)}\
.bp .et svg{width:14px;height:14px}\
.bp h2{font:400 clamp(42px,11.5vw,88px)/.95 var(--fd);letter-spacing:-.02em;margin:14px 0 14px}\
.bp h2 em{font-style:italic;color:var(--f)}\
.bp .sb{font:300 16px/1.6 var(--fb);max-width:520px;margin:0 0 22px;color:#5d4a3a}\
.bp .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;font:600 13px/1 var(--fb);letter-spacing:.14em;text-transform:uppercase;padding:17px 22px;border-radius:999px;background:var(--k);color:var(--c);border:0;cursor:pointer}\
.bp .bt.ro{background:var(--r);color:var(--n)}.bp .bt.cl{background:var(--c);color:var(--k)}.bp .bt.ln{background:transparent;border:1.5px solid currentColor}\
.bp .rv{opacity:0;transform:translateY(24px);transition:opacity .9s ease,transform .9s cubic-bezier(.2,.7,.2,1)}.bp .rv.in{opacity:1;transform:none}\
body.bp-on .ns-section.section{display:none!important}\
.bp-home{background:var(--c);overflow:hidden}\
/* historias destacadas */\
.bp-hl{padding:16px 0 6px;background:var(--c)}\
.bp-hl .rw{display:flex;gap:16px;overflow-x:auto;padding:4px 20px 8px;scrollbar-width:none}.bp-hl .rw::-webkit-scrollbar{display:none}\
.bp-hl button{flex:none;border:0;background:none;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:7px;font:500 12px/1 var(--fb);color:var(--k);letter-spacing:.04em}\
.bp-hl .ri{width:78px;height:78px;border-radius:50%;padding:3px;background:conic-gradient(from 200deg,#F5B5CF,#D23C7E,#F7A23C,#F5B5CF)}\
.bp-hl .ri.vis{background:#cdbfae}\
.bp-hl .ri span{display:block;width:100%;height:100%;border-radius:50%;border:3px solid var(--c);overflow:hidden;background:var(--n)}\
.bp-hl .ri img{transform:scale(1.18)}\
.bp-hl.osc{background:transparent}.bp-hl.osc button{color:var(--c)}.bp-hl.osc .ri span{border-color:var(--n)}\
/* visor */\
.bp-sv{position:fixed;inset:0;z-index:2147483000;background:#0b0f16;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .25s}\
.bp-sv.on{opacity:1}\
.bp-sv .fr{position:relative;width:100%;max-width:480px;height:100%;max-height:100svh;overflow:hidden;background:#000}\
.bp-sv .md{position:absolute;inset:0}.bp-sv .md img,.bp-sv .md video{width:100%;height:100%;object-fit:cover}\
.bp-sv .md:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.45),transparent 22%,transparent 62%,rgba(0,0,0,.7))}\
.bp-sv .pg{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:4px;z-index:3}\
.bp-sv .pg i{flex:1;height:2.5px;border-radius:2px;background:rgba(255,255,255,.35);overflow:hidden}\
.bp-sv .pg i b{display:block;height:100%;width:0;background:#fff}\
.bp-sv .hd{position:absolute;left:12px;right:12px;top:22px;display:flex;align-items:center;gap:10px;z-index:3;color:#fff;font:600 13.5px/1.2 var(--fb)}\
.bp-sv .hd img{width:34px;height:34px;border-radius:50%;object-fit:cover}\
.bp-sv .hd small{display:block;font-weight:400;opacity:.8;font-size:11.5px}\
.bp-sv .hd button{margin-left:auto;background:none;border:0;color:#fff;padding:6px;cursor:pointer}\
.bp-sv .tx{position:absolute;left:18px;right:18px;bottom:28px;z-index:3;color:#fff}\
.bp-sv .tx p{font:400 26px/1.1 var(--fd);margin:0 0 6px;text-shadow:0 2px 12px rgba(0,0,0,.4)}\
.bp-sv .tx span{display:block;font:300 14px/1.45 var(--fb);opacity:.95;margin-bottom:14px}\
.bp-sv .tp{position:absolute;top:70px;bottom:120px;width:40%;z-index:2;background:none;border:0;cursor:pointer}\
.bp-sv .tp.iz{left:0}.bp-sv .tp.de{right:0}\
/* hero */\
.bp-hero{position:relative;height:calc(100svh - 150px);min-height:560px;max-height:900px;color:var(--c);background:var(--n);overflow:hidden}\
.bp-hero video{position:absolute;inset:0}\
.bp-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(23,38,58,.15),rgba(23,38,58,0) 40%,rgba(23,38,58,.82))}\
.bp-hero .in{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:0 20px 30px;max-width:1200px;margin:0 auto}\
.bp-hero .et{color:var(--r)}\
.bp-hero h1{font:400 clamp(60px,17vw,150px)/.86 var(--fd);letter-spacing:-.03em;margin:14px 0 14px}\
.bp-hero h1 em{font-style:italic;color:var(--r)}\
.bp-hero p{font:300 16px/1.5 var(--fb);margin:0 0 20px;max-width:420px}\
.bp-hero .cta{display:flex;gap:10px;flex-wrap:wrap}\
.bp-hero .fl{position:absolute;z-index:1;color:var(--r);opacity:.9;animation:bpGira 14s linear infinite}\
.bp-hero .fl svg{width:100%;height:100%}\
@keyframes bpGira{to{transform:rotate(360deg)}}\
/* ticker */\
.bp-tk{background:var(--r);color:var(--n);overflow:hidden;white-space:nowrap;border-block:1.5px solid var(--n)}\
.bp-tk div{display:inline-flex;align-items:center;gap:26px;padding:13px 0;animation:bpTk 40s linear infinite;font:italic 400 19px/1 var(--fd)}\
.bp-tk svg{width:16px;height:16px;color:var(--f)}\
@keyframes bpTk{to{transform:translateX(-50%)}}\
/* ruleta */\
.bp-ru{background:var(--n);color:var(--c);padding:72px 0}\
.bp-ru .et{color:var(--r)}.bp-ru h2 em{color:var(--r)}.bp-ru .sb{color:#d7cbbb}\
.bp-ru .md{display:flex;gap:8px;margin-bottom:14px}\
.bp-ru .md button{flex:1;border:1.5px solid #3d4b60;background:transparent;color:var(--c);border-radius:999px;padding:12px 10px;font:600 12.5px/1 var(--fb);letter-spacing:.06em;cursor:pointer}\
.bp-ru .md button.on{background:var(--r);color:var(--n);border-color:var(--r)}\
.bp-ru .ca{display:grid;gap:10px}\
.bp-ru .ca.tres{grid-template-columns:repeat(3,1fr)}.bp-ru .ca.uno{grid-template-columns:1fr 1fr}\
.bp-ru .rl{position:relative;border-radius:14px;overflow:hidden;background:#22324a;aspect-ratio:2/3}\
.bp-ru .rl .ti{position:absolute;inset:0;transition:transform .5s}\
.bp-ru .rl .ti img{background:#22324a}\
.bp-ru .rl.gira .ti{animation:bpGiro .12s linear infinite}\
@keyframes bpGiro{0%{transform:translateY(-8%)}100%{transform:translateY(8%)}}\
.bp-ru .rl .lb{position:absolute;left:8px;top:8px;font:600 9.5px/1 var(--fb);letter-spacing:.2em;text-transform:uppercase;background:var(--c);color:var(--k);padding:6px 7px;border-radius:999px}\
.bp-ru .rl .lk{position:absolute;right:8px;top:8px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(23,38,58,.75);color:#fff;display:grid;place-items:center;cursor:pointer}\
.bp-ru .rl .lk svg{width:17px;height:17px}\
.bp-ru .rl.fijo{outline:3px solid var(--r);outline-offset:-3px}.bp-ru .rl.fijo .lk{background:var(--r);color:var(--n)}\
.bp-ru .rl .nm{position:absolute;left:0;right:0;bottom:0;padding:26px 8px 8px;background:linear-gradient(transparent,rgba(10,16,26,.85));font:500 11.5px/1.25 var(--fb);color:#fff}\
.bp-ru .rl .nm b{display:block;font:600 12.5px/1 var(--fb);margin-top:4px;color:var(--r)}\
.bp-ru .rl .vac{position:absolute;inset:0;display:grid;place-items:center;font:italic 400 18px/1 var(--fd);color:#7e8ba0}\
.bp-ru .ft{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:16px;flex-wrap:wrap}\
.bp-ru .tot{font:300 13px/1.4 var(--fb);color:#d7cbbb}\
.bp-ru .tot b{display:block;font:400 34px/1 var(--fd);color:var(--c);margin-bottom:4px}\
.bp-ru .tot i{font-style:normal;color:var(--r);font-weight:600}\
.bp-ru .acc{display:flex;gap:8px;flex-wrap:wrap}\
.bp-ru .gir svg{width:18px;height:18px}\
.bp-ru .gir.on svg{animation:bpGira .6s linear infinite}\
.bp-ru .ls{display:flex;flex-direction:column;gap:6px;margin-top:14px}\
.bp-ru .ls a{display:flex;justify-content:space-between;gap:10px;padding:12px 14px;border-radius:10px;background:#22324a;font:500 13.5px/1.3 var(--fb)}\
.bp-ru .ls a span:last-child{display:flex;align-items:center;gap:6px;color:var(--r);white-space:nowrap;font-weight:600}\
.bp-ru .ls svg{width:15px;height:15px}\
/* puente */\
.bp-pu{padding:72px 0;background:var(--c)}\
.bp-pu .tb{display:flex;gap:8px;overflow-x:auto;margin:0 -20px 16px;padding:0 20px;scrollbar-width:none}.bp-pu .tb::-webkit-scrollbar{display:none}\
.bp-pu .tb button{flex:none;border:1.5px solid var(--k);background:transparent;color:var(--k);border-radius:999px;padding:11px 15px;font:600 12.5px/1 var(--fb);letter-spacing:.06em;cursor:pointer}\
.bp-pu .tb button.on{background:var(--k);color:var(--c)}\
.bp-gr{display:grid;grid-template-columns:1fr 1fr;gap:14px 10px}\
.bp-pc{display:flex;flex-direction:column;gap:6px}\
.bp-pc .im{position:relative;aspect-ratio:2/3;border-radius:12px;overflow:hidden;background:#e7dccb}\
.bp-pc .im img{transition:transform .7s}.bp-pc:hover .im img{transform:scale(1.05)}\
.bp-pc .bd{position:absolute;left:8px;top:8px;font:600 10px/1 var(--fb);letter-spacing:.12em;padding:6px 8px;border-radius:999px;background:var(--f);color:#fff}\
.bp-pc .bd.ag{background:var(--n)}\
.bp-pc b{font:500 13.5px/1.3 var(--fb);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-transform:capitalize}\
.bp-pc .pr{font:600 14.5px/1.2 var(--fb)}.bp-pc .pr s{font-weight:400;color:var(--m);font-size:12px;margin-left:6px}\
.bp-pc .tf{font:400 11.5px/1.2 var(--fb);color:var(--f)}\
.bp-sk{aspect-ratio:2/3;border-radius:12px;background:linear-gradient(90deg,#e7dccb,#efe6d8,#e7dccb);background-size:200% 100%;animation:bpSk 1.2s infinite}\
@keyframes bpSk{to{background-position:-200% 0}}\
.bp-pu .mas{margin-top:20px;display:flex;justify-content:center}\
.bp-pu .des{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:26px 0 0}\
.bp-pu .des figure{margin:0;border-radius:12px;overflow:hidden;aspect-ratio:9/14}\
/* manifiesto */\
.bp-mf{position:relative;background:var(--f);color:#fff;padding:72px 0;overflow:hidden}\
.bp-mf .et{color:var(--c)}\
.bp-mf blockquote{font:italic 400 clamp(34px,9vw,70px)/1.02 var(--fd);margin:16px 0 18px;letter-spacing:-.02em}\
.bp-mf p{font:300 16px/1.55 var(--fb);max-width:480px;margin:0 0 24px;opacity:.95}\
.bp-mf .vv{display:grid;grid-template-columns:1fr 1fr;gap:8px}\
.bp-mf .vv figure{margin:0;aspect-ratio:9/15;border-radius:12px;overflow:hidden}\
.bp-mf .fl{position:absolute;color:rgba(255,255,255,.13);width:260px;height:260px;right:-70px;top:-60px;animation:bpGira 30s linear infinite}\
.bp-mf .fl svg{width:100%;height:100%}\
/* ustedes */\
.bp-us{padding:72px 0;background:var(--c)}\
.bp-us .mu{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:8px}\
.bp-us figure{margin:0;background:#fff;padding:8px 8px 30px;border-radius:4px;box-shadow:0 10px 26px -14px rgba(73,53,36,.5);transition:transform .4s;position:relative}\
.bp-us figure:nth-child(odd){transform:rotate(-2.2deg)}.bp-us figure:nth-child(even){transform:rotate(1.8deg) translateY(14px)}\
.bp-us figure:hover{transform:rotate(0) scale(1.03);z-index:2}\
.bp-us figure div{aspect-ratio:4/5;overflow:hidden;border-radius:2px}\
.bp-us figure span{position:absolute;left:0;right:0;bottom:8px;text-align:center;font:italic 400 14px/1 var(--fd);color:var(--k)}\
.bp-us .pie{display:flex;justify-content:center;margin-top:40px}\
/* locales */\
.bp-lo{background:var(--k);color:var(--c);padding:72px 0}\
.bp-lo .et{color:var(--r)}.bp-lo h2 em{color:var(--r)}.bp-lo .sb{color:#d9cbb8}\
.bp-lo .lay{display:grid;gap:16px}\
.bp-lo .vd{border-radius:14px;overflow:hidden;aspect-ratio:9/13}\
.bp-lo .cs{display:grid;gap:10px}\
.bp-lo .cs a{display:block;background:var(--c);color:var(--k);border-radius:14px;padding:18px}\
.bp-lo .cs small{display:flex;align-items:center;gap:8px;font:600 10.5px/1 var(--fb);letter-spacing:.22em;text-transform:uppercase;color:var(--f)}\
.bp-lo .cs small svg{width:15px;height:15px}\
.bp-lo .cs b{display:block;font:400 30px/1 var(--fd);margin:10px 0 6px}\
.bp-lo .cs span{font:300 14.5px/1.45 var(--fb)}\
.bp-lo .cs em{display:inline-flex;align-items:center;gap:6px;margin-top:12px;font:600 12px/1 var(--fb);font-style:normal;letter-spacing:.12em;text-transform:uppercase;border-bottom:1.5px solid currentColor;padding-bottom:3px}\
.bp-lo .cs em svg{width:15px;height:15px}\
/* beneficios */\
.bp-be{background:var(--c);border-top:1.5px solid var(--k)}\
.bp-be .g{display:grid;grid-template-columns:1fr 1fr}\
.bp-be .g>div{padding:20px 16px;border-right:1px solid #d8c9b4;border-bottom:1px solid #d8c9b4;display:flex;flex-direction:column;gap:7px}\
.bp-be svg{color:var(--f);width:24px;height:24px}\
.bp-be b{font:400 20px/1.05 var(--fd)}.bp-be span{font:300 13px/1.45 var(--fb);color:#5d4a3a}\
.bp-fin{background:var(--n);color:var(--c);text-align:center;padding:64px 20px 70px}\
.bp-fin .fl{width:64px;height:64px;margin:0 auto 18px;color:var(--r)}.bp-fin .fl svg{width:100%;height:100%}\
.bp-fin h3{font:400 clamp(44px,12vw,96px)/.92 var(--fd);margin:0 0 12px;letter-spacing:-.03em}.bp-fin h3 em{color:var(--r)}\
.bp-fin p{font:300 14.5px/1.5 var(--fb);color:#c9bfb2;margin:0 0 22px}\
/* categoría */\
.bp-cat{background:var(--n);color:var(--c);margin-bottom:22px}\
.bp-cat .in{max-width:1200px;margin:0 auto;padding:26px 20px 18px}\
.bp-cat .et{color:var(--r)}\
.bp-cat h1{font:400 clamp(46px,13vw,104px)/.9 var(--fd);letter-spacing:-.03em;margin:12px 0 10px;text-transform:capitalize}\
.bp-cat p{font:300 14.5px/1.5 var(--fb);color:#d7cbbb;margin:0 0 14px;max-width:520px}\
.bp-cat .ch{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -20px;padding:0 20px}.bp-cat .ch::-webkit-scrollbar{display:none}\
.bp-cat .ch a{flex:none;border:1.5px solid #4a5870;border-radius:999px;padding:10px 14px;font:600 12.5px/1 var(--fb);letter-spacing:.04em}\
.bp-cat .ch a.on{background:var(--r);color:var(--n);border-color:var(--r)}\
.bp-cat .bp-hl{padding:14px 0 4px;margin:0 -20px}\
/* producto */\
.bp-fx{margin:6px 0 18px;display:flex;flex-direction:column;gap:8px}\
.bp-fx .rw{display:flex;align-items:center;gap:12px;background:#F3EBDD;border-radius:12px;padding:12px 14px;font:400 13.5px/1.35 'Outfit',sans-serif;color:#493524}\
.bp-fx .rw svg{color:#D23C7E;width:24px;height:24px;flex:none}\
.bp-fx .rw b{display:block;font:600 17px/1.1 'Outfit',sans-serif}\
.bp-fx .wab{display:flex;align-items:center;justify-content:center;gap:10px;padding:16px;border-radius:999px;background:#25D366;color:#fff!important;font:600 14px/1 'Outfit',sans-serif;text-decoration:none!important}\
body.bp-p #product_form .js-addtocart:not(.js-addtocart-placeholder){background:#17263A!important;border:0!important;color:#F3EBDD!important;border-radius:999px!important;font-family:'Outfit',sans-serif!important;font-weight:600!important;letter-spacing:.16em!important;text-transform:uppercase!important;font-size:13px!important;min-height:56px!important;box-shadow:0 0 0 2px #F3EBDD,0 0 0 3.5px #D23C7E,0 12px 24px -12px rgba(23,38,58,.6)!important}\
body.bp-p #product_form .product-actions{grid-template-columns:auto 1fr!important;align-items:center!important}body.bp-p #product_form .product-button-container{width:100%!important;min-width:0!important}body.bp-p #product_form .js-addtocart:not(.js-addtocart-placeholder){width:100%!important;padding:0 18px!important;white-space:nowrap!important}\
body.bp-p #product_form .js-addtocart.nostock{background:#8A7A6A!important;box-shadow:none!important}\
body.bp-p .js-product-name{font-family:'Bodoni Moda',Georgia,serif!important;font-weight:400!important;letter-spacing:-.01em!important;text-transform:capitalize!important;font-size:30px!important;line-height:1.05!important}\
body.bp-dsok #ns-block-description .user-content{display:none!important}\
.bp-ds{margin:8px 0 22px;border-radius:16px;overflow:hidden;background:#F3EBDD;color:#493524}\
.bp-ds .hd{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;background:#17263A;color:#F3EBDD}\
.bp-ds .hd span{font:600 10.5px/1 var(--fb);letter-spacing:.26em;text-transform:uppercase}\
.bp-ds .hd i{font:italic 400 15px/1 var(--fd);color:#F5B5CF}\
.bp-ds .ld{font:400 22px/1.25 var(--fd);margin:0;padding:18px 16px 6px}\
.bp-ds .tx{padding:0 16px 6px}\
.bp-ds .tx p{font:300 14.5px/1.6 var(--fb);margin:0 0 10px;color:#5d4a3a}\
.bp-ds .ch{display:flex;flex-wrap:wrap;gap:6px;padding:4px 16px 16px}\
.bp-ds .ch span{display:inline-flex;align-items:center;gap:6px;font:600 10.5px/1 var(--fb);letter-spacing:.12em;text-transform:uppercase;padding:8px 11px;border-radius:999px;background:#fff;color:#493524}\
.bp-ds .ch span.al{background:#D23C7E;color:#fff}\
.bp-ds .ch svg{width:13px;height:13px}\
.bp-ds details{border-top:1px solid #dfd1bd}\
.bp-ds summary{list-style:none;display:flex;justify-content:space-between;align-items:center;padding:15px 16px;font:600 12px/1 var(--fb);letter-spacing:.18em;text-transform:uppercase;cursor:pointer}\
.bp-ds summary::-webkit-details-marker{display:none}\
.bp-ds summary b{font:400 22px/1 var(--fd);transition:transform .3s}\
.bp-ds details[open] summary b{transform:rotate(45deg)}\
.bp-ds details img{display:block;width:100%;height:auto;background:#fff}\
.bp-px{background:#F3EBDD;padding:60px 0 46px;margin-top:30px}\
.bp-px h2{font-size:clamp(38px,10vw,72px)}\
.bp-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:24px 0}\
.bp-px .vv figure{margin:0;aspect-ratio:9/14;border-radius:12px;overflow:hidden}\
.bp-px .bp-be{margin:0 -20px}\
/* carrito */\
.bp-cx{margin:14px 0;border-radius:16px;overflow:hidden;background:#F3EBDD;font-family:'Outfit',sans-serif;color:#493524}\
.bp-cx .tt{display:flex;justify-content:space-between;align-items:center;background:#17263A;color:#F3EBDD;padding:12px 14px;font:600 10.5px/1 'Outfit',sans-serif;letter-spacing:.24em;text-transform:uppercase}\
.bp-cx .tt i{font:italic 400 15px/1 'Bodoni Moda',serif;letter-spacing:0;text-transform:none;color:#F5B5CF}\
.bp-cx .tf{display:flex;align-items:center;gap:10px;padding:12px 14px;font:400 13px/1.4 'Outfit',sans-serif}\
.bp-cx .tf b{font-weight:600}.bp-cx .tf svg{width:22px;height:22px;color:#D23C7E;flex:none}\
.bp-cx .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:0 14px 14px}\
.bp-cx .it{display:flex;flex-direction:column;gap:5px;color:#493524!important;text-decoration:none!important}\
.bp-cx .it img{width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:10px;background:#e7dccb}\
.bp-cx .it b{font:500 11.5px/1.25 'Outfit',sans-serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-transform:capitalize}\
.bp-cx .it em{font:600 12.5px/1 'Outfit',sans-serif;font-style:normal}\
@media(min-width:760px){\
.bp-in{padding:0 36px}.bp-hero .in{padding:0 36px 50px}.bp-hl .rw{padding:4px 36px 8px;justify-content:center}\
.bp-gr{grid-template-columns:repeat(4,1fr)}\
.bp-ru .lay{display:grid;grid-template-columns:1.3fr 1fr;gap:28px;align-items:start}\
.bp-pu .tb{margin:0 0 16px;padding:0}.bp-pu .des{grid-template-columns:repeat(4,1fr)}\
.bp-mf .lay{display:grid;grid-template-columns:1.2fr 1fr;gap:30px;align-items:center}\
.bp-us .mu{grid-template-columns:repeat(4,1fr)}\
.bp-lo .lay{grid-template-columns:1fr 1.2fr;align-items:center}\
.bp-be .g{grid-template-columns:repeat(4,1fr)}\
.bp-px .vv{grid-template-columns:repeat(4,1fr)}.bp-px .bp-be{margin:0}\
.bp-cat .in{padding:42px 36px 24px}\
}";
  var st = document.createElement('style'); st.id = 'bp-css'; st.textContent = css; document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function vid(n, extra) { return '<video data-auto muted playsinline loop preload="metadata" poster="' + M + n + '.jpg" ' + (extra || '') + '><source src="' + M + n + '.mp4" type="video/mp4"></video>'; }
  function img(n) { return '<img loading="lazy" src="' + M + n + '.jpg" alt="">'; }
  function nombre(s) { return String(s || '').replace(/\s+/g, ' ').trim().toLowerCase(); }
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
        var u = new URL(a.getAttribute('href'), location.href).pathname; if (vistos[u]) return; vistos[u] = 1;
        var vs = []; try { vs = JSON.parse(it.getAttribute('data-variants') || '[]'); } catch (e) {}
        var v = vs[0] || {}, hay = vs.some(function (x) { return x.available && (x.stock === null || x.stock > 0); });
        var im = v.image_url || ''; im = im.replace(/-1024-1024\./, '-640-0.'); if (im.indexOf('//') === 0) im = 'https:' + im;
        out.push({ u: u, n: nombre(a.getAttribute('title') || ''), img: im, precio: v.price_number || 0, antes: v.compare_at_price_number || 0, tr: +(String(v.price_with_payment_discount_short || '').replace(/[^\d]/g, '')) || 0, hay: hay });
      });
      return out;
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function tarjeta(x) {
    var bd = !x.hay ? '<span class="bd ag">agotado</span>' : x.antes > x.precio ? '<span class="bd">-' + Math.round((1 - x.precio / x.antes) * 100) + '%</span>' : '';
    return '<a class="bp-pc" href="' + x.u + '"><span class="im">' + (x.img ? '<img loading="lazy" src="' + x.img + '" alt="">' : '') + bd + '</span><b>' + esc(x.n) + '</b>' +
      (x.precio ? '<span class="pr">' + plata(x.precio) + (x.antes > x.precio ? '<s>' + plata(x.antes) + '</s>' : '') + '</span>' + (x.tr && x.tr < x.precio ? '<span class="tf">' + plata(x.tr) + ' con transferencia</span>' : '') : '') + '</a>';
  }

  var BENEF = '<div>' + ICO.tarj + '<b>3 y 6 cuotas sin interés</b><span>Con tarjetas de crédito.</span></div>' +
    '<div>' + ICO.banco + '<b>10% off</b><span>Pagando con transferencia.</span></div>' +
    '<div>' + ICO.camion + '<b>Envíos a todo el país</b><span>Recibilo donde estés.</span></div>' +
    '<div>' + ICO.pin + '<b>Mercedes y Recoleta</b><span>Showroom y coshowroom.</span></div>';

  // ---------- historias destacadas ----------
  var HL = [
    { k: 'looks', n: 'LOOKS', c: 'h-looks', it: [
      { v: 'v02', t: 'Looks sin reglas', s: 'Estampas, colores y capas: se combina todo.', l: '/puente/', b: 'ver la colección' },
      { v: 'v03', t: 'De espaldas también', s: 'Prendas pensadas para mirarse desde todos lados.', l: '/puente/vestidos/', b: 'ver vestidos' },
      { i: 'f09', t: 'Así lo llevan', s: 'Un look, mil maneras.', l: '/puente/', b: 'ver la colección' }] },
    { k: 'locales', n: 'LOCALES', c: 'h-locales', it: [
      { v: 'v07', t: 'Te esperamos en casita', s: 'Showroom Mercedes · Av. 29 n° 705 e/ 30 y 32', l: MAPA('Av. 29 705, Mercedes, Buenos Aires'), b: 'cómo llegar' },
      { i: 'h-locales', t: 'Coshowroom Recoleta', s: 'Uruguay 1250, CABA', l: MAPA('Uruguay 1250, CABA'), b: 'cómo llegar' }] },
    { k: 'puente', n: 'PUENTE', c: 'h-puente', it: [
      { v: 'v04', t: 'Colección PUENTE', s: 'Estampas nuevas, telas livianas y mucho color.', l: '/puente/vestidos/', b: 'ver vestidos' },
      { v: 'v05', t: 'Vestidos que amamos', s: 'Seda fría, crepé y microtul.', l: '/puente/vestidos/', b: 'ver vestidos' },
      { v: 'v06', t: 'Microtul', s: 'Remeras y kimonos para jugar con las superposiciones.', l: '/puente/kimonos-y-chalecos/', b: 'ver kimonos' },
      { i: 'f10', t: 'De desfile', s: 'El team mostrando parte de la colección PUENTE.', l: '/puente/', b: 'ver la colección' }] },
    { k: 'ustedes', n: 'USTEDES', c: 'h-ustedes', it: [
      { i: 'f02', t: 'Ustedes saben cómo llevar Basta', s: 'Gracias por compartir sus looks.', l: '/puente/', b: 'ver la colección' },
      { i: 'f03', t: 'De viaje', s: 'Basta va a todos lados.', l: '/puente/', b: 'ver la colección' },
      { i: 'f05', t: 'Para cada momento', s: 'Del día a la noche.', l: '/puente/', b: 'ver la colección' },
      { i: 'f06', t: 'Sin reglas', s: 'Cada una a su manera.', l: '/puente/', b: 'ver la colección' },
      { i: 'f08', t: 'Hermanas Sueldo', s: 'Estampas para festejar.', l: '/puente/', b: 'ver la colección' }] }
  ];
  function barraHL(oscura) {
    var vistos = {}; try { vistos = JSON.parse(localStorage.getItem('bpHL') || '{}'); } catch (e) {}
    return '<div class="bp-hl' + (oscura ? ' osc' : '') + '"><div class="rw">' + HL.map(function (g, i) {
      return '<button type="button" data-hl="' + i + '"><span class="ri' + (vistos[g.k] ? ' vis' : '') + '"><span><img src="' + M + g.c + '.jpg" alt=""></span></span>' + g.n + '</button>';
    }).join('') + '</div></div>';
  }
  var visor = null;
  function abrirHL(gi, ii) {
    cerrarHL();
    var g = HL[gi], it = g.it[ii || 0], idx = ii || 0, t0 = 0, dur = 6000, raf = 0, pausa = false;
    try { var vs = JSON.parse(localStorage.getItem('bpHL') || '{}'); vs[g.k] = 1; localStorage.setItem('bpHL', JSON.stringify(vs)); } catch (e) {}
    $$('.bp-hl button[data-hl="' + gi + '"] .ri').forEach(function (r) { r.classList.add('vis'); });
    visor = h('<div class="bp bp-sv" role="dialog" aria-label="Historias destacadas"><div class="fr"><div class="md"></div>' +
      '<div class="pg">' + g.it.map(function () { return '<i><b></b></i>'; }).join('') + '</div>' +
      '<div class="hd"><img src="' + M + g.c + '.jpg" alt=""><div>bastaprovidencia<small>' + g.n.toLowerCase() + '</small></div><button type="button" aria-label="Cerrar">' + ICO.x + '</button></div>' +
      '<button class="tp iz" type="button" aria-label="Anterior"></button><button class="tp de" type="button" aria-label="Siguiente"></button>' +
      '<div class="tx"></div></div></div>');
    document.body.appendChild(visor); document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function () { visor.classList.add('on'); });
    function pintar() {
      it = g.it[idx];
      var md = $('.md', visor);
      md.innerHTML = it.v ? '<video muted playsinline autoplay preload="auto" poster="' + M + it.v + '.jpg"><source src="' + M + it.v + '.mp4" type="video/mp4"></video>' : '<img src="' + M + it.i + '.jpg" alt="">';
      $('.tx', visor).innerHTML = '<p>' + esc(it.t) + '</p><span>' + esc(it.s) + '</span><a class="bt ro" href="' + it.l + '"' + (/^http/.test(it.l) ? ' target="_blank" rel="noopener"' : '') + '>' + it.b + ' ' + ICO.flecha + '</a>';
      $$('.pg i b', visor).forEach(function (b, k) { b.style.width = k < idx ? '100%' : '0'; });
      var v = $('video', md); dur = 6000;
      if (v) { v.addEventListener('loadedmetadata', function () { dur = Math.min(12000, (v.duration || 6) * 1000); }); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      t0 = performance.now();
    }
    function paso(t) {
      if (!visor) return;
      if (!pausa) { var k = Math.min(1, (t - t0) / dur), b = $$('.pg i b', visor)[idx]; if (b) b.style.width = k * 100 + '%'; if (k >= 1) return siguiente(); }
      else t0 += 16;
      raf = requestAnimationFrame(paso);
    }
    function siguiente() { if (idx < g.it.length - 1) { idx++; pintar(); raf = requestAnimationFrame(paso); } else if (gi < HL.length - 1) abrirHL(gi + 1, 0); else cerrarHL(); }
    function anterior() { if (idx > 0) { idx--; pintar(); } else if (gi > 0) abrirHL(gi - 1, HL[gi - 1].it.length - 1); else { t0 = performance.now(); } }
    $('.hd button', visor).addEventListener('click', cerrarHL);
    $('.tp.de', visor).addEventListener('click', function () { cancelAnimationFrame(raf); siguiente(); });
    $('.tp.iz', visor).addEventListener('click', function () { cancelAnimationFrame(raf); anterior(); raf = requestAnimationFrame(paso); });
    $('.md', visor).addEventListener('pointerdown', function () { pausa = true; });
    visor.addEventListener('pointerup', function () { pausa = false; });
    visor._raf = function () { cancelAnimationFrame(raf); };
    pintar(); raf = requestAnimationFrame(paso);
  }
  function cerrarHL() { if (!visor) return; visor._raf && visor._raf(); quitar(visor); visor = null; document.documentElement.style.overflow = ''; }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrarHL(); });
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.bp-hl button[data-hl]'); if (b) abrirHL(+b.getAttribute('data-hl'), 0); });

  // ---------- ruleta sin reglas ----------
  var RU = {
    tres: [['Arriba', ['/puente/remeras/', '/puente/camisas/']], ['Abajo', ['/puente/pantalones1/', '/puente/faldas1/']], ['Encima', ['/puente/kimonos-y-chalecos/']]],
    uno: [['Vestido', ['/puente/vestidos/']], ['Encima', ['/puente/kimonos-y-chalecos/']]]
  };
  function ruleta(sec) {
    var modo = 'tres', pools = {}, elegidos = [], fijos = [];
    var ca = $('.ca', sec), tot = $('.tot', sec), ls = $('.ls', sec), gir = $('.gir', sec);
    function pool(rutas) { return Promise.all(rutas.map(traer)).then(function (Ls) { return [].concat.apply([], Ls).filter(function (x) { return x.hay && x.img && x.precio; }); }); }
    function armar() {
      var slots = RU[modo]; fijos = slots.map(function () { return false; }); elegidos = slots.map(function () { return null; });
      ca.className = 'ca ' + modo;
      ca.innerHTML = slots.map(function (s, i) { return '<div class="rl" data-i="' + i + '"><div class="ti"><span class="vac">…</span></div><span class="lb">' + s[0] + '</span><button class="lk" type="button" aria-label="Fijar">' + ICO.abierto + '</button><span class="nm"></span></div>'; }).join('');
      return Promise.all(slots.map(function (s, i) { return pool(s[1]).then(function (P) { pools[modo + i] = P; }); })).then(function () { girar(true); });
    }
    function pintar(i, x) {
      var rl = $$('.rl', ca)[i]; if (!rl) return;
      $('.ti', rl).innerHTML = x ? '<img src="' + x.img + '" alt="">' : '<span class="vac">sin stock</span>';
      $('.nm', rl).innerHTML = x ? esc(x.n) + '<b>' + plata(x.precio) + '</b>' : '';
    }
    function resumen() {
      var L = elegidos.filter(Boolean), s = L.reduce(function (a, x) { return a + x.precio; }, 0), t = L.reduce(function (a, x) { return a + (x.tr || x.precio); }, 0);
      tot.innerHTML = '<b>' + plata(s) + '</b>' + (t < s ? '<i>' + plata(t) + '</i> con transferencia · ' : '') + 'en 3 y 6 cuotas sin interés';
      ls.innerHTML = L.map(function (x) { return '<a href="' + x.u + '"><span>' + esc(x.n) + '</span><span>ver ' + ICO.flecha + '</span></a>'; }).join('');
    }
    function girar(rapido) {
      gir.classList.add('on');
      var slots = RU[modo], hechos = 0;
      slots.forEach(function (s, i) {
        if (fijos[i]) { hechos++; return; }
        var P = pools[modo + i] || [], rl = $$('.rl', ca)[i];
        if (!P.length) { pintar(i, null); hechos++; return; }
        rl.classList.add('gira');
        var n = 0, vueltas = rapido ? 4 : 9 + i * 4, ultimo = elegidos[i];
        (function rodar() {
          var x; do { x = P[Math.floor(Math.random() * P.length)]; } while (P.length > 1 && x === ultimo);
          ultimo = x; pintar(i, x); n++;
          if (n < vueltas) setTimeout(rodar, 70 + n * 9);
          else { rl.classList.remove('gira'); elegidos[i] = x; hechos++; if (hechos === slots.length) { gir.classList.remove('on'); resumen(); } }
        })();
      });
      if (hechos === slots.length) { gir.classList.remove('on'); resumen(); }
    }
    ca.addEventListener('click', function (e) { var b = e.target.closest('.lk'); if (!b) return; var rl = b.closest('.rl'), i = +rl.getAttribute('data-i'); fijos[i] = !fijos[i]; rl.classList.toggle('fijo', fijos[i]); b.innerHTML = fijos[i] ? ICO.candado : ICO.abierto; });
    gir.addEventListener('click', function () { girar(false); });
    $('.md', sec).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.classList.contains('on')) return; $$('.md button', sec).forEach(function (q) { q.classList.toggle('on', q === b); }); modo = b.getAttribute('data-m'); armar(); });
    armar();
  }

  // ---------- portada ----------
  function portada() {
    var ref = $('#ns-section-slider_1') || $('.ns-section.section'); if (!ref || $('.bp-home')) return;
    var tk = ['3 y 6 cuotas sin interés', '10% off con transferencia', 'Envíos a todo el país', 'Showroom Mercedes', 'Coshowroom Recoleta', 'Ropa de diseño propio'];
    var tkh = tk.concat(tk).map(function (t) { return '<span>' + t + '</span>' + ICO.flor; }).join('');
    var home = h('<div class="bp bp-home">' + barraHL(false) +
      '<section class="bp-hero">' + vid('v01', 'autoplay') + '<span class="fl" style="width:120px;height:120px;right:-24px;top:30px">' + ICO.flor + '</span><span class="fl" style="width:56px;height:56px;left:18px;top:40%;animation-duration:9s">' + ICO.flor + '</span>' +
        '<div class="in"><span class="et">' + ICO.flor + ' Basta Providencia</span><h1>Vestite<br><em>sin reglas.</em></h1><p>Ropa de diseño propio: estampas, color y prendas para combinar como quieras.</p>' +
        '<div class="cta"><a class="bt ro" href="/puente/">ver PUENTE ' + ICO.flecha + '</a><a class="bt ln" href="#bp-ruleta">armá tu look</a></div></div></section>' +
      '<div class="bp-tk"><div>' + tkh + '</div></div>' +

      '<section class="bp-ru" id="bp-ruleta"><div class="bp-in"><div class="lay"><div><span class="et rv">' + ICO.dado + ' Ruleta sin reglas</span><h2 class="rv">Girá y <em>armate un look.</em></h2><p class="sb rv">Mezclamos prendas de la colección al azar. Si una te gusta, fijala con el candado y volvé a girar el resto.</p>' +
        '<div class="md rv"><button type="button" class="on" data-m="tres">Arriba + abajo + encima</button><button type="button" data-m="uno">Vestido + encima</button></div></div>' +
        '<div><div class="ca tres rv"></div><div class="ft rv"><div class="tot"></div><div class="acc"><button type="button" class="bt ro gir">' + ICO.dado + ' girar</button></div></div><div class="ls rv"></div></div></div></div></section>' +

      '<section class="bp-pu"><div class="bp-in"><span class="et rv">' + ICO.flor + ' Colección</span><h2 class="rv">PUENTE, <em>estampa por estampa.</em></h2>' +
        '<div class="tb rv"><button type="button" class="on" data-r="/puente/vestidos/">Vestidos</button><button type="button" data-r="/puente/conjuntos1/">Conjuntos</button><button type="button" data-r="/puente/kimonos-y-chalecos/">Kimonos</button><button type="button" data-r="/puente/monos/">Monos</button><button type="button" data-r="/puente/faldas1/">Faldas</button><button type="button" data-r="/puente/marroquineria1/">Marroquinería</button></div>' +
        '<div class="bp-gr rv"></div><div class="mas rv"><a class="bt" href="/puente/vestidos/">ver todo ' + ICO.flecha + '</a></div>' +
        '<div class="des rv"><figure>' + vid('v04') + '</figure><figure>' + vid('v05') + '</figure><figure>' + vid('v06') + '</figure><figure>' + img('f10') + '</figure></div></div></section>' +

      '<section class="bp-mf"><span class="fl">' + ICO.flor + '</span><div class="bp-in"><div class="lay"><div><span class="et rv">Manifiesto</span><blockquote class="rv">Menos miedo, más libertad.</blockquote><p class="rv">La vida no cambia por lo que otros piensen de vos, sino por lo que vos decidas hacer con ella.</p></div>' +
        '<div class="vv rv"><figure>' + vid('v10') + '</figure><figure>' + vid('v08') + '</figure></div></div></div></section>' +

      '<section class="bp-us"><div class="bp-in"><span class="et rv">' + ICO.flor + ' Ustedes</span><h2 class="rv">Ustedes saben <em>cómo llevar Basta.</em></h2><p class="sb rv">Las fotos que nos comparten con sus looks, de viaje, de fiesta y en el día a día.</p>' +
        '<div class="mu">' + [['f01', 'espejo, espejo'], ['f02', 'de salida'], ['f03', 'de viaje'], ['f04', 'brindis'], ['f05', 'flores'], ['f06', 'frente al mar'], ['f07', 'en la plaza'], ['f08', 'hermanas sueldo']].map(function (q) { return '<figure class="rv"><div>' + img(q[0]) + '</div><span>' + q[1] + '</span></figure>'; }).join('') + '</div>' +
        '<div class="pie rv"><a class="bt" href="' + IG + '" target="_blank" rel="noopener">@bastaprovidencia ' + ICO.flecha + '</a></div></div></section>' +

      '<section class="bp-lo"><div class="bp-in"><div class="lay"><div class="vd rv">' + vid('v07') + '</div><div><span class="et rv">' + ICO.pin + ' Locales</span><h2 class="rv">Vení a <em>casita.</em></h2><p class="sb rv">Probate todo en persona. Te esperamos en Mercedes y en Recoleta.</p>' +
        '<div class="cs"><a class="rv" href="' + MAPA('Av. 29 705, Mercedes, Buenos Aires') + '" target="_blank" rel="noopener"><small>' + ICO.pin + ' Showroom</small><b>Mercedes</b><span>Av. 29 n° 705 e/ 30 y 32</span><br><em>cómo llegar ' + ICO.flecha + '</em></a>' +
        '<a class="rv" href="' + MAPA('Uruguay 1250, CABA') + '" target="_blank" rel="noopener"><small>' + ICO.pin + ' Coshowroom</small><b>Recoleta</b><span>Uruguay 1250, CABA</span><br><em>cómo llegar ' + ICO.flecha + '</em></a></div></div></div></div></section>' +

      '<div class="bp-be"><div class="g">' + BENEF + '</div></div>' +
      '<section class="bp-fin"><div class="fl">' + ICO.flor + '</div><h3 class="rv">Basta de <em>reglas.</em></h3><p class="rv">Ropa de diseño propio · Mercedes y Recoleta</p><a class="bt ro rv" href="/puente/">ver la colección ' + ICO.flecha + '</a></section>' +
    '</div>');
    ref.parentNode.insertBefore(home, ref);
    body.classList.add('bp-on');
    revelar(home); videosVisibles(home);
    ruleta($('.bp-ru', home));
    var pu = $('.bp-pu', home), gr = $('.bp-gr', pu), mas = $('.mas a', pu);
    function coleccion(r) { gr.innerHTML = '<span class="bp-sk"></span><span class="bp-sk"></span><span class="bp-sk"></span><span class="bp-sk"></span>'; mas.setAttribute('href', r); traer(r).then(function (L) { gr.innerHTML = L.filter(function (x) { return x.img; }).slice(0, 8).map(tarjeta).join(''); }); }
    $('.tb', pu).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; $$('.tb button', pu).forEach(function (q) { q.classList.toggle('on', q === b); }); coleccion(b.getAttribute('data-r')); });
    coleccion('/puente/vestidos/');
    $$('a[href^="#bp-"]', home).forEach(function (a) { a.addEventListener('click', function (e) { var t = $(a.getAttribute('href')); if (t) { e.preventDefault(); scrollTo({ top: t.getBoundingClientRect().top + scrollY - 60, behavior: 'smooth' }); } }); });
  }

  // ---------- categorías ----------
  var SUBS = [['puente/vestidos', 'Vestidos'], ['puente/conjuntos1', 'Conjuntos'], ['puente/remeras', 'Remeras'], ['puente/camisas', 'Camisas'], ['puente/kimonos-y-chalecos', 'Kimonos'], ['puente/pantalones1', 'Pantalones'], ['puente/faldas1', 'Faldas'], ['puente/monos', 'Monos'], ['puente/chaquetas', 'Chaquetas'], ['puente/trajes-de-bano', 'Trajes de baño'], ['puente/marroquineria1', 'Marroquinería'], ['sale-basta', 'Sale']];
  function categoria() {
    var h1 = $('.page-header-title') || $('h1'); if (!h1 || $('.bp-cat')) return;
    var ruta = location.pathname.split('/').filter(Boolean).join('/');
    var titulo = h1.textContent.replace(/\s+/g, ' ').trim().toLowerCase();
    var cnt = $('.page-header-count'), n = cnt ? cnt.textContent.trim() : '';
    var b = h('<div class="bp bp-cat"><div class="in"><span class="et">' + ICO.flor + ' ' + (/^puente/.test(ruta) ? 'Colección PUENTE' : 'Basta Providencia') + '</span><h1>' + esc(titulo) + '</h1><p>' + (n ? esc(n) + ' · ' : '') + '3 y 6 cuotas sin interés y 10% off con transferencia.</p>' +
      '<div class="ch">' + SUBS.map(function (c) { return '<a href="/' + c[0] + '/"' + (c[0] === ruta ? ' class="on"' : '') + '>' + c[1] + '</a>'; }).join('') + '</div>' + barraHL(true) + '</div></div>');
    var sec = h1.closest('section') || h1.closest('.page-header') || h1.parentNode;
    sec.parentNode.insertBefore(b, sec); sec.style.display = 'none';
    body.classList.add('bp-c');
  }

  // ---------- descripción ----------
  function descripcion() {
    var uc = $('#ns-block-description .user-content') || $('[data-store^="product-description"] .user-content'); if (!uc || $('.bp-ds')) return;
    var ps = [], tabla = '', alertas = [];
    $$('p, li', uc).forEach(function (e) {
      var im = $('img', e); if (im && !tabla) tabla = im.getAttribute('src');
      var t = e.textContent.replace(/\s+/g, ' ').trim(); if (!t) return;
      if (t === t.toUpperCase() && /[A-ZÁÉÍÓÚ]{4}/.test(t)) alertas.push(t.charAt(0) + t.slice(1).toLowerCase());
      else ps.push(t);
    });
    if (!tabla) { var im2 = $('img', uc); if (im2) tabla = im2.getAttribute('src'); }
    if (!ps.length && !tabla) return;
    var nombreP = (($('.js-product-name') || {}).textContent || '').toLowerCase(), todo = (ps.join(' ') + ' ' + nombreP).toLowerCase();
    var tags = [];
    [[/seda fr[ií]a/, 'Seda fría'], [/crep[eé]/, 'Crepé'], [/microtul/, 'Microtul'], [/modal/, 'Modal soft'], [/lino/, 'Lino'], [/fibrana/, 'Fibrana'], [/jean|denim/, 'Denim'], [/el[aá]stic/, 'Elástico'], [/tajo/, 'Tajos laterales'], [/tiras regulables|regulable/, 'Regulable'], [/bolsillo/, 'Bolsillos'], [/liviana|fresca/, 'Liviana']].forEach(function (q) { if (q[0].test(todo) && tags.indexOf(q[1]) < 0) tags.push(q[1]); });
    var lead = ps.shift() || '';
    var html = '<div class="bp bp-ds"><div class="hd"><span>La prenda</span><i>diseño propio</i></div>' +
      (lead ? '<p class="ld">' + esc(lead) + '</p>' : '') +
      (ps.length ? '<div class="tx">' + ps.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' : '') +
      ((tags.length || alertas.length) ? '<div class="ch">' + alertas.map(function (a) { return '<span class="al">' + esc(a) + '</span>'; }).join('') + tags.map(function (t) { return '<span>' + ICO.flor + t + '</span>'; }).join('') + '</div>' : '') +
      (tabla ? '<details><summary>Tabla de medidas <b>+</b></summary><img loading="lazy" src="' + esc(tabla) + '" alt="Tabla de medidas"></details>' : '') + '</div>';
    uc.parentNode.insertBefore(h(html), uc);
    body.classList.add('bp-dsok');
  }

  // ---------- ficha ----------
  function ficha() {
    var nm = $('.js-product-name'), form = $('#product_form');
    if (!nm || !form || $('.bp-px')) return;
    body.classList.add('bp-p');
    var nombreP = nm.textContent.trim();
    if (!$('.bp-fx')) {
      var pd = $('#price_display') || $('.js-price-display'), sinPrecio = !pd || !/\d/.test(pd.textContent);
      var precio = pd ? (+pd.getAttribute('data-product-price') || 0) / 100 : 0;
      var cont = form.closest('[data-store^="product-info"]') || form.parentNode;
      var btn = $('.js-addtocart:not(.js-addtocart-placeholder)', form), anc = btn ? (btn.closest('.product-actions') || btn.closest('.product-button-container') || btn) : form;
      anc.insertAdjacentElement('afterend', h('<div class="bp-fx">' +
        (sinPrecio ? '<a class="wab" href="https://wa.me/' + WA + '?text=' + encodeURIComponent('Hola! Quería consultar el precio de ' + nombreP + '\n' + location.origin + location.pathname) + '" target="_blank" rel="noopener">consultar precio por whatsapp</a>' :
          '<div class="rw">' + ICO.banco + '<div><b>' + plata(precio * .9) + '</b>pagando con transferencia (10% off)</div></div>' +
          '<div class="rw">' + ICO.tarj + '<div><b>3 cuotas de ' + plata(precio / 3) + '</b>o 6 sin interés de ' + plata(precio / 6) + '</div></div>') +
        '</div>'));
    }
    descripcion();
    var bloque = h('<section class="bp bp-px"><div class="bp-in"><span class="et rv">' + ICO.flor + ' Sin reglas</span><h2 class="rv">Combinalo <em>con todo.</em></h2><div class="bp-gr rv"><span class="bp-sk"></span><span class="bp-sk"></span><span class="bp-sk"></span><span class="bp-sk"></span></div>' +
      '<div class="vv rv"><figure>' + vid('v09') + '</figure><figure>' + vid('v03') + '</figure><figure>' + img('f04') + '</figure><figure>' + img('f07') + '</figure></div>' +
      '<div class="bp-be rv"><div class="g">' + BENEF + '</div></div></div></section>');
    var ref = $('#ns-section-complementary_products') || $('.section-related-products') || $('[data-store="related-products"]');
    if (ref && ref.parentNode) ref.parentNode.insertBefore(bloque, ref); else { var f = $('#ns-section-footer') || $('footer'); f.parentNode.insertBefore(bloque, f); }
    var esVestido = /vestido|solero|t[uú]nica|mono/i.test(nombreP), esAbajo = /pantal|falda|pollera|short|bermuda/i.test(nombreP);
    var rutas = esVestido ? ['/puente/kimonos-y-chalecos/', '/puente/marroquineria1/'] : esAbajo ? ['/puente/remeras/', '/puente/camisas/', '/puente/kimonos-y-chalecos/'] : ['/puente/pantalones1/', '/puente/faldas1/', '/puente/kimonos-y-chalecos/'];
    Promise.all(rutas.map(traer)).then(function (Ls) {
      var aqui = location.pathname.replace(/\/?$/, '/'), out = [], i = 0;
      Ls = Ls.map(function (L) { return L.filter(function (x) { return x.hay && x.img && x.u !== aqui; }); });
      while (out.length < 4 && Ls.some(function (L) { return L.length; })) { var L = Ls[i++ % Ls.length]; if (L.length) out.push(L.shift()); }
      $('.bp-gr', bloque).innerHTML = out.map(tarjeta).join('');
    });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent.replace(/\D/g, ''), 10) || 0 : 0; }
  function subtotal() {
    var e = $('#modal-cart .js-ajax-cart-total[data-priceraw]') || $('.js-cart-subtotal[data-priceraw]') || $('.js-cart-widget-total[data-priceraw]');
    return e ? (+e.getAttribute('data-priceraw') || 0) / 100 : 0;
  }
  function sugerencias() {
    var lista = $('#modal-cart .js-ajax-cart-list') || $('.js-ajax-cart-list'); if (!lista) return;
    if (!cantidad()) { quitar($('.bp-cx')); return; }
    var cx = $('.bp-cx'), s = subtotal();
    if (!cx) {
      cx = h('<div class="bp-cx"><div class="tt"><span>Sumale algo</span><i>sin reglas</i></div><div class="tf">' + ICO.banco + '<span></span></div><div class="gr"></div></div>');
      lista.insertAdjacentElement('afterend', cx);
      var txt = lista.textContent.toLowerCase();
      var r = /vestido|solero|t[uú]nica/.test(txt) ? '/puente/kimonos-y-chalecos/' : '/puente/marroquineria1/';
      Promise.all([traer(r), traer('/puente/kimonos-y-chalecos/')]).then(function (Ls) {
        var vistos = {}, L = [].concat(Ls[0], Ls[1]).filter(function (x) { if (vistos[x.u] || !x.hay || !x.img || txt.indexOf(x.n.slice(0, 16)) >= 0) return false; vistos[x.u] = 1; return true; }).slice(0, 3);
        $('.gr', cx).innerHTML = L.map(function (x) { return '<a class="it" href="' + x.u + '"><img src="' + x.img + '" alt="" loading="lazy"><b>' + esc(x.n) + '</b><em>' + plata(x.precio) + '</em></a>'; }).join('');
        if (!L.length) quitar($('.gr', cx));
      });
    }
    $('.tf span', cx).innerHTML = s ? 'Con transferencia pagás <b>' + plata(s * .9) + '</b> y ahorrás ' + plata(s * .1) + '.' : '<b>10% off</b> pagando con transferencia.';
  }
  function carrito() {
    var w = $('.js-cart-widget-amount');
    if (w && 'MutationObserver' in window) new MutationObserver(function () { setTimeout(sugerencias, 700); }).observe(w, { childList: true, characterData: true, subtree: true, attributes: true });
    sugerencias(); setInterval(sugerencias, 2000);
  }

  // ---------- comunes ----------
  function firma() {
    if (window.__nvxFirma || $('script[src*="nevux.ar/firma.js"]')) return;
    var sc = document.createElement('script'); sc.src = 'https://nevux.ar/firma.js'; sc.defer = true; document.head.appendChild(sc);
  }
  function iniciar() {
    if (T === 'home') portada();
    if (T === 'category' || T === 'search') categoria();
    if (T === 'product') ficha();
    carrito(); firma();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
