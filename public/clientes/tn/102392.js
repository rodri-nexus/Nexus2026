/* Nevux · diseño a medida para Tejano Stores (tejano.com.ar · Tiendanube 102392)
   Concepto: "Lo esencial permanece" — ropa que hacen en Córdoba desde 1994 y te muestran cómo usarla.
   Entrada con cierre (se abre como una campera), Hombre y Mujer, top 10, encontrá tu calce de jean,
   fits en reels, nuevos ingresos, básicos, 14 locales y mayorista. Videos y fotos de @tejanostores;
   productos y precios en vivo de la tienda. */
(function () {
  if (window.__nvxTJ) return;
  window.__nvxTJ = true;

  var M = 'https://nevux.ar/clientes/tejano/';
  var WA = '5493515266077';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    fl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    tr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 10l9-6 9 6M5 10v8M19 10v8M9 10v8M15 10v8M3 20h18"/></svg>',
    tarj: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/></svg>',
    camion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 6h12v10H2zM14 9h4l3 3v4h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    tienda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6"/></svg>',
    cambio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
    regla: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 15.5L15.5 3 21 8.5 8.5 21z"/><path d="M7 12l2 2M10 9l2 2M13 6l2 2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    caja: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5l9 4.5 9-4.5M12 12v9"/></svg>',
    regalo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9c-2-4-6-4-6-1.5S9 9 12 9zm0 0c2-4 6-4 6-1.5S15 9 12 9z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg>'
  };

  var css = [
    "@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Mono:wght@400;500&family=Inter:wght@400;500;600&display=swap');",
    '.tjx{--pi:#EDE8E2;--pi2:#E3DCD2;--ar:#CDBFAE;--ti:#141414;--ti2:#3a3632;--de:#2F4A6D;--de2:#22384f;--gr:#7d766d;--bl:#FBF9F6;--fd:"Syne",system-ui,sans-serif;--fm:"DM Mono",ui-monospace,monospace;--fb:"Inter",system-ui,sans-serif;font-family:var(--fb);color:var(--ti);-webkit-font-smoothing:antialiased}',
    '.tjx *{box-sizing:border-box}.tjx a{color:inherit;text-decoration:none}.tjx img,.tjx video{display:block;width:100%;height:100%;object-fit:cover}',
    '.tjx svg{width:20px;height:20px;flex:none}',
    '.tj-in{max-width:1180px;margin:0 auto;padding:0 18px}',
    '.tjx .ki{display:inline-flex;align-items:center;gap:10px;font:500 11px/1 var(--fm);letter-spacing:.16em;text-transform:uppercase;color:var(--de)}',
    '.tjx .ki:before{content:"";width:8px;height:8px;border-radius:50%;border:1.5px solid currentColor}',
    '.tjx h2{font:800 clamp(32px,9.2vw,80px)/.98 var(--fd);letter-spacing:-.03em;margin:12px 0 14px;color:var(--ti);position:relative;display:inline-block}',
    '.tjx h2 em{font-style:normal;color:var(--de)}',
    '.tjx .sb{font:400 15.5px/1.6 var(--fb);max-width:540px;margin:0 0 22px;color:var(--ti2)}',
    '.tjx .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;font:600 13px/1 var(--fb);letter-spacing:.04em;padding:16px 22px;background:var(--ti);color:var(--pi);border:0;border-radius:999px;cursor:pointer}',
    '.tjx .bt.ln{background:transparent;color:inherit;border:1.5px solid currentColor}.tjx .bt.de{background:var(--de);color:#fff}.tjx .bt.cl{background:var(--pi);color:var(--ti)}',
    '.tjx .rv{opacity:0;transform:translateY(24px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}.tjx .rv.in{opacity:1;transform:none}',
    'body.tj-on .js-home-sections-container>section,body.tj-on [data-store^=home-]:not([data-store=home-newsletter]){display:none!important}',
    '.tj-home{background:var(--pi);overflow:hidden}',
    '.tj-sec{padding:62px 0}',
    /* destacadas */
    '.tj-hl{padding:16px 0 12px;background:var(--pi)}',
    '.tj-hl .rw{display:flex;gap:16px;overflow-x:auto;padding:4px 18px;scrollbar-width:none}.tj-hl .rw::-webkit-scrollbar{display:none}',
    '.tj-hl button{flex:none;border:0;background:none;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:7px;font:500 12px/1 var(--fb);color:var(--ti)}',
    '.tj-hl .ri{width:74px;height:74px;border-radius:50%;padding:2.5px;background:conic-gradient(from 210deg,var(--de),#8fa7c4,var(--ar),var(--de))}',
    '.tj-hl .ri.vis{background:#c9c1b6}',
    '.tj-hl .ri span{display:block;width:100%;height:100%;border-radius:50%;border:3px solid var(--pi);overflow:hidden;background:#d8d0c5}',
    '.tj-sv{position:fixed;inset:0;z-index:2147483000;background:#000;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .25s}',
    '.tj-sv.on{opacity:1}',
    '.tj-sv .fr{position:relative;width:100%;max-width:480px;height:100%;max-height:100svh;overflow:hidden;background:#000}',
    '.tj-sv .md{position:absolute;inset:0}.tj-sv .md img,.tj-sv .md video{width:100%;height:100%;object-fit:cover}',
    '.tj-sv .md:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.45),transparent 22%,transparent 50%,rgba(0,0,0,.88))}',
    '.tj-sv .pg{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:4px;z-index:3}',
    '.tj-sv .pg i{flex:1;height:2.5px;background:rgba(255,255,255,.3);overflow:hidden;border-radius:2px}.tj-sv .pg i b{display:block;height:100%;width:0;background:#fff}',
    '.tj-sv .hd{position:absolute;left:12px;right:12px;top:22px;display:flex;align-items:center;gap:10px;z-index:3;color:#fff;font:600 13.5px/1.2 var(--fb)}',
    '.tj-sv .hd img{width:34px;height:34px;border-radius:50%;object-fit:cover}.tj-sv .hd small{display:block;font-weight:400;opacity:.85;font-size:11.5px}',
    '.tj-sv .hd button{margin-left:auto;background:none;border:0;color:#fff;padding:6px;cursor:pointer}',
    '.tj-sv .tx{position:absolute;left:20px;right:20px;bottom:30px;z-index:3;color:#fff}',
    '.tj-sv .tx p{font:800 34px/1 var(--fd);letter-spacing:-.02em;margin:0 0 10px}',
    '.tj-sv .tx span{display:block;font:400 15px/1.5 var(--fb);opacity:.95;margin-bottom:18px}',
    '.tj-sv .tx .bt{background:#fff;color:var(--ti)}',
    '.tj-sv .tp{position:absolute;top:70px;bottom:150px;width:40%;z-index:2;background:none;border:0;cursor:pointer}.tj-sv .tp.iz{left:0}.tj-sv .tp.de{right:0}',
    /* portada */
    '.tj-tapa{position:relative;height:calc(100svh - 250px);min-height:540px;max-height:900px;background:#1b1915;overflow:hidden;color:#fff}',
    '.tj-tapa .vd{position:absolute;inset:-6% 0 0}',
    '.tj-tapa:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.3),rgba(0,0,0,0) 26%,rgba(0,0,0,.05) 48%,rgba(0,0,0,.82))}',
    '.tj-tapa .cn{position:absolute;z-index:2;top:16px;left:18px;right:18px;display:flex;justify-content:space-between;font:500 11px/1 var(--fm);letter-spacing:.14em;text-transform:uppercase}',
    '.tj-tapa .cn b{font-weight:500;background:rgba(255,255,255,.16);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);padding:8px 11px;border-radius:999px}',
    '.tj-tapa .in{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:0 18px 26px}',
    '.tj-tapa small{display:block;font:500 12px/1.4 var(--fm);letter-spacing:.12em;text-transform:uppercase;margin-bottom:12px;opacity:.9}',
    '.tj-tapa h1{font:800 clamp(38px,10.5vw,96px)/.95 var(--fd);letter-spacing:-.035em;margin:0 0 20px}',
    '.tj-tapa h1 .pe{display:block;font-size:.62em;letter-spacing:.02em;color:var(--pi);margin-top:6px}',
    '.tj-tapa .cta{display:flex;gap:8px;flex-wrap:wrap}',
    '.tj-tapa .bt{padding:15px 20px}',
    '.tj-mq{background:var(--ti);color:var(--pi);overflow:hidden;white-space:nowrap;padding:16px 0}',
    '.tj-mq div{display:inline-flex;gap:30px;animation:tjMq 34s linear infinite;font:800 30px/1 var(--fd);letter-spacing:-.01em;text-transform:uppercase;will-change:transform}',
    '.tj-mq span{display:inline-flex;align-items:center;gap:30px}.tj-mq span:nth-child(even){color:transparent;-webkit-text-stroke:1px var(--pi)}',
    '.tj-mq span:after{content:"✳";font-size:18px;color:var(--ar);-webkit-text-stroke:0}',
    '@keyframes tjMq{to{transform:translateX(-50%)}}',
    /* hombre / mujer */
    '.tj-lados .gr{display:grid;gap:12px}',
    '@media(min-width:760px){.tj-lados .gr{grid-template-columns:1fr 1fr}}',
    '.tj-lado{position:relative;border-radius:22px;overflow:hidden;background:var(--ti);color:#fff;min-height:520px;display:flex;flex-direction:column;justify-content:flex-end}',
    '.tj-lado>.im{position:absolute;inset:0}',
    '.tj-lado:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 35%,rgba(0,0,0,.78))}',
    '.tj-lado .tx{position:relative;z-index:2;padding:22px}',
    '.tj-lado .tx b{display:flex;align-items:center;justify-content:space-between;font:800 54px/1 var(--fd);letter-spacing:-.04em;margin-bottom:14px}',
    '.tj-lado .tx b svg{width:34px;height:34px}',
    '.tj-lado .ch{display:flex;flex-wrap:wrap;gap:6px}',
    '.tj-lado .ch .c{font:500 12.5px/1 var(--fb);padding:9px 12px;border-radius:999px;background:rgba(255,255,255,.16);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.25)}',
    /* tarjetas */
    '.tj-gr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 10px}',
    '@media(min-width:760px){.tj-gr{grid-template-columns:repeat(4,minmax(0,1fr))}}',
    '.tj-pc{display:flex;flex-direction:column;gap:6px;min-width:0;position:relative}',
    '.tj-pc .im{position:relative;aspect-ratio:3/4;border-radius:14px;overflow:hidden;background:var(--pi2)}',
    '.tj-pc .im img{transition:transform .7s cubic-bezier(.2,.7,.2,1)}.tj-pc:hover .im img{transform:scale(1.04)}',
    '.tj-pc .bd{position:absolute;top:10px;left:10px;background:var(--ti);color:var(--pi);font:500 10.5px/1 var(--fm);letter-spacing:.06em;padding:6px 8px;border-radius:999px;text-transform:uppercase}',
    '.tj-pc .nu{position:absolute;top:6px;right:10px;font:800 44px/1 var(--fd);color:#fff;letter-spacing:-.05em;text-shadow:0 2px 18px rgba(0,0,0,.35)}',
    '.tj-pc b{font:500 13.5px/1.3 var(--fb);color:var(--ti);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:35px;margin-top:4px}',
    '.tj-pc .pr{font:600 16px/1 var(--fb);color:var(--ti)}.tj-pc .pr s{font-weight:400;font-size:12.5px;color:var(--gr);margin-left:6px}',
    '.tj-pc .tf{font:500 11.5px/1.2 var(--fm);color:var(--de);letter-spacing:.02em}',
    '.tj-sk{display:block;aspect-ratio:.62;border-radius:14px;background:linear-gradient(90deg,#e0d9cf,#ebe5dd,#e0d9cf);background-size:200% 100%;animation:tjSk 1.2s infinite}',
    '@keyframes tjSk{to{background-position:-200% 0}}',
    '.tj-tabs{display:inline-flex;background:var(--pi2);border-radius:999px;padding:4px;margin-bottom:20px}',
    '.tj-tabs button{border:0;background:none;font:600 13px/1 var(--fb);padding:11px 20px;border-radius:999px;cursor:pointer;color:var(--ti2);transition:all .3s}',
    '.tj-tabs button.on{background:var(--ti);color:var(--pi)}',
    '.tj-top{background:var(--bl)}',
    '.tj-top .tj-gr{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:58%;overflow-x:auto;scrollbar-width:none;margin:0 -18px;padding:0 18px;scroll-snap-type:x mandatory}',
    '.tj-top .tj-gr::-webkit-scrollbar{display:none}.tj-top .tj-pc,.tj-top .tj-sk{scroll-snap-align:start}',
    '@media(min-width:760px){.tj-top .tj-gr{grid-auto-columns:23%}}',
    /* fits */
    '.tj-fits{background:var(--ti);color:var(--pi)}',
    '.tj-fits h2{color:var(--pi)}.tj-fits h2 em{color:var(--ar)}.tj-fits .ki{color:var(--ar)}.tj-fits .sb{color:#cfc7bb}',
    '.tj-fits .rw{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;margin:0 -18px;padding:0 18px;scroll-snap-type:x mandatory}.tj-fits .rw::-webkit-scrollbar{display:none}',
    '.tj-fits figure{flex:none;width:64%;max-width:300px;margin:0;scroll-snap-align:start}',
    '.tj-fits figure .vd{aspect-ratio:9/16;border-radius:18px;overflow:hidden;background:#222}',
    '.tj-fits figcaption{font:500 11.5px/1.4 var(--fm);letter-spacing:.04em;margin-top:10px;color:#cfc7bb}',
    '.tj-fits figcaption b{display:block;font:700 16px/1.2 var(--fd);letter-spacing:-.01em;color:var(--pi);margin-bottom:3px}',
    /* calce */
    '.tj-ca .sel{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -18px 18px;padding:0 18px}.tj-ca .sel::-webkit-scrollbar{display:none}',
    '.tj-ca .sel button{flex:none;border:1.5px solid var(--ar);background:none;color:var(--ti);font:500 13px/1 var(--fb);padding:11px 15px;border-radius:999px;cursor:pointer;transition:all .3s}',
    '.tj-ca .sel button.on{background:var(--de);border-color:var(--de);color:#fff}',
    '.tj-ca .cab{display:grid;grid-template-columns:110px 1fr;gap:14px;align-items:center;margin-bottom:22px;background:var(--bl);border-radius:18px;padding:10px;overflow:hidden}',
    '.tj-ca .cab .vd{aspect-ratio:9/14;border-radius:12px;overflow:hidden}',
    '.tj-ca .cab b{display:block;font:800 28px/1 var(--fd);letter-spacing:-.03em;margin-bottom:6px}',
    '.tj-ca .cab p{margin:0;font:400 14px/1.5 var(--fb);color:var(--ti2)}',
    /* lookbook */
    '.tj-lb{background:var(--pi2)}',
    '.tj-lb .gr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}',
    '@media(min-width:760px){.tj-lb .gr{grid-template-columns:repeat(4,minmax(0,1fr))}}',
    '.tj-lb .gr a{position:relative;aspect-ratio:3/4;border-radius:14px;overflow:hidden;background:#d6cec3}',
    '.tj-lb .gr a:nth-child(3n+1){aspect-ratio:3/4.6}',
    '.tj-lb .gr a span{position:absolute;left:10px;bottom:10px;font:500 10.5px/1 var(--fm);letter-spacing:.08em;text-transform:uppercase;background:rgba(237,232,226,.9);color:var(--ti);padding:7px 9px;border-radius:999px}',
    /* básicos */
    '.tj-ba .cj{display:grid;gap:14px;align-items:center}',
    '@media(min-width:760px){.tj-ba .cj{grid-template-columns:1fr 1fr}}',
    '.tj-ba .vd{aspect-ratio:4/5;border-radius:22px;overflow:hidden;position:relative}',
    '.tj-ba .vd i{position:absolute;top:14px;left:14px;font:500 11px/1 var(--fm);letter-spacing:.12em;text-transform:uppercase;background:var(--pi);color:var(--ti);padding:8px 11px;border-radius:999px;font-style:normal}',
    /* locales */
    '.tj-lo{background:var(--de);color:#fff}',
    '.tj-lo h2{color:#fff}.tj-lo h2 em{color:var(--ar)}.tj-lo .ki{color:var(--ar)}.tj-lo .sb{color:#d4dce6}',
    '.tj-lo .vv{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:22px}',
    '.tj-lo .vv figure{margin:0;aspect-ratio:9/14;border-radius:16px;overflow:hidden}',
    '.tj-lo .ls{display:grid;gap:8px}',
    '@media(min-width:760px){.tj-lo .ls{grid-template-columns:1fr 1fr 1fr}}',
    '.tj-lo .ls a{display:flex;gap:12px;align-items:flex-start;padding:14px;border-radius:14px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12)}',
    '.tj-lo .ls a svg{color:var(--ar);margin-top:2px}',
    '.tj-lo .ls b{display:block;font:600 14.5px/1.3 var(--fb)}.tj-lo .ls span{display:block;font:400 12.5px/1.4 var(--fb);color:#c9d3df;margin-top:2px}',
    '.tj-lo .mas{margin-top:12px;display:flex;gap:8px;flex-wrap:wrap}',
    '.tj-lo .ls a.oc{display:none}.tj-lo .ls.ab a.oc{display:flex}',
    /* historia + mayorista */
    '.tj-hi .nm{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:8px 0 24px}',
    '@media(min-width:760px){.tj-hi .nm{grid-template-columns:repeat(4,minmax(0,1fr))}}',
    '.tj-hi .nm div{border-top:1.5px solid var(--ti);padding-top:12px}',
    '.tj-hi .nm b{display:block;font:800 44px/1 var(--fd);letter-spacing:-.04em}',
    '.tj-hi .nm span{display:block;font:400 13px/1.4 var(--fb);color:var(--ti2);margin-top:4px}',
    '.tj-my{position:relative;border-radius:22px;overflow:hidden;background:var(--ti);color:var(--pi);padding:28px 22px}',
    '.tj-my h3{font:800 32px/1 var(--fd);letter-spacing:-.03em;margin:10px 0}',
    '.tj-my p{font:400 14.5px/1.55 var(--fb);color:#cfc7bb;margin:0 0 18px;max-width:520px}',
    '.tj-my .ki{color:var(--ar)}',
    '.tj-my .cta{display:flex;gap:8px;flex-wrap:wrap}',
    /* beneficios */
    '.tj-be{background:var(--bl)}',
    '.tj-be .g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}',
    '@media(min-width:760px){.tj-be .g{grid-template-columns:repeat(4,minmax(0,1fr))}}',
    '.tj-be .g>*{display:flex;flex-direction:column;gap:6px;padding:16px;border-radius:16px;background:var(--pi)}',
    '.tj-be .g svg{color:var(--de);width:24px;height:24px}',
    '.tj-be .g b{font:600 14px/1.25 var(--fb)}.tj-be .g span{font:400 12.5px/1.45 var(--fb);color:var(--ti2)}',
    /* comunidad */
    '.tj-co .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}',
    '@media(min-width:760px){.tj-co .gr{grid-template-columns:repeat(6,minmax(0,1fr))}}',
    '.tj-co .gr a{aspect-ratio:1;overflow:hidden;border-radius:6px}',
    '.tj-fin{background:var(--ti);color:var(--pi);text-align:center;padding:70px 0}',
    '.tj-fin b{display:block;font:800 clamp(34px,10vw,96px)/.95 var(--fd);letter-spacing:-.04em;margin-bottom:18px}',
    '.tj-fin b em{font-style:normal;color:transparent;-webkit-text-stroke:1.2px var(--pi)}',
    '.tj-fin p{font:500 12px/1.5 var(--fm);letter-spacing:.12em;text-transform:uppercase;color:var(--ar);margin:0 0 22px}',
    /* categoría */
    '.tj-ch{background:var(--pi);padding:26px 0 14px}',
    '.tj-ch h1{font:800 clamp(40px,12vw,84px)/.95 var(--fd);letter-spacing:-.04em;margin:10px 0 8px;color:var(--ti)}',
    '.tj-ch p{font:400 14.5px/1.55 var(--fb);color:var(--ti2);margin:0 0 16px;max-width:560px}',
    '.tj-ch .chs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -18px;padding:0 18px 4px}.tj-ch .chs::-webkit-scrollbar{display:none}',
    '.tj-ch .chs a{flex:none;font:500 13px/1 var(--fb);padding:10px 14px;border-radius:999px;border:1.5px solid var(--ar);color:var(--ti)}',
    '.tj-ch .chs a.on{background:var(--ti);border-color:var(--ti);color:var(--pi)}',
    '.tj-ch .bn{display:flex;gap:14px;overflow-x:auto;scrollbar-width:none;margin:14px -18px 0;padding:12px 18px 0;border-top:1px solid var(--ar);font:500 11.5px/1.2 var(--fm);letter-spacing:.03em;color:var(--ti2);white-space:nowrap}',
    '.tj-ch .bn span{display:inline-flex;align-items:center;gap:6px}.tj-ch .bn svg{width:16px;height:16px;color:var(--de)}',
    /* ficha */
    'body.tj-p .js-addtocart.btn-add-to-cart{background:#141414!important;border-color:#141414!important;color:#EDE8E2!important;border-radius:999px!important;font:600 15px/1 Inter,system-ui,sans-serif!important;letter-spacing:.03em;min-height:54px}',
    '.tj-fx{margin:14px 0 6px;display:grid;gap:8px;font-family:Inter,system-ui,sans-serif}',
    '.tj-fx .rw{display:flex;gap:12px;align-items:flex-start;padding:13px 14px;border-radius:14px;background:#F4F0EA;color:#141414;font:400 13px/1.4 Inter,system-ui,sans-serif}',
    '.tj-fx .rw b{display:block;font-weight:600;font-size:14px}',
    '.tj-fx .rw svg{width:22px;height:22px;flex:none;color:#2F4A6D}',
    '.tj-fx .rw.de{background:#2F4A6D;color:#fff}.tj-fx .rw.de svg{color:#CDBFAE}',
    '.tj-fx .rw a{text-decoration:underline;color:inherit}',
    '.tj-fx .wab{display:flex;align-items:center;justify-content:center;gap:10px;padding:16px;border-radius:999px;background:#1f8a4c;color:#fff!important;font:600 14px/1 Inter,system-ui,sans-serif;text-decoration:none!important}',
    '.tj-fx .wab svg{width:22px;height:22px}',
    '.tj-ds{font-family:Inter,system-ui,sans-serif;color:#141414}',
    '.tj-ds p{font:400 15px/1.65 Inter,system-ui,sans-serif;margin:0 0 14px}',
    '.tj-ds .sp{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin:6px 0 16px}',
    '.tj-ds .sp div{padding:13px 14px;border-radius:14px;background:#F4F0EA}',
    '.tj-ds .sp small{display:block;font:500 10.5px/1 "DM Mono",monospace;letter-spacing:.12em;text-transform:uppercase;color:#2F4A6D;margin-bottom:6px}',
    '.tj-ds .sp b{font:600 14.5px/1.35 Inter,system-ui,sans-serif}',
    '.tj-ds .lk{display:flex;gap:8px;flex-wrap:wrap}',
    '.tj-ds .lk a{display:inline-flex;align-items:center;gap:8px;font:500 13px/1 Inter,system-ui,sans-serif;padding:11px 14px;border-radius:999px;border:1.5px solid #CDBFAE;color:#141414!important;text-decoration:none!important}',
    '.tj-ds .lk a svg{width:18px;height:18px;color:#2F4A6D}',
    '.tj-px{background:var(--pi);padding:54px 0}',
    '.tj-px .vv{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:26px 0}',
    '.tj-px .vv figure{margin:0;aspect-ratio:3/4.4;border-radius:12px;overflow:hidden}',
    /* carrito */
    '.tj-cx{margin:12px 0;padding:14px;border-radius:16px;background:#EDE8E2;color:#141414;font-family:Inter,system-ui,sans-serif}',
    '.tj-cx .tt{display:flex;justify-content:space-between;align-items:center;font:700 15px/1 Syne,system-ui,sans-serif;letter-spacing:-.01em;margin-bottom:10px}',
    '.tj-cx .tt i{font:500 10px/1 "DM Mono",monospace;letter-spacing:.14em;font-style:normal;color:#2F4A6D}',
    '.tj-cx .tf{display:flex;gap:10px;align-items:flex-start;font:400 12.5px/1.45 Inter,system-ui,sans-serif;background:#fff;border-radius:12px;padding:10px 12px;margin-bottom:10px}',
    '.tj-cx .tf svg{width:20px;height:20px;flex:none;color:#2F4A6D}',
    '.tj-cx .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}',
    '.tj-cx .it{display:flex;flex-direction:column;gap:5px;color:#141414!important;min-width:0;text-decoration:none!important}',
    '.tj-cx .it img{aspect-ratio:3/4;width:100%;object-fit:cover;border-radius:10px;background:#E3DCD2}',
    '.tj-cx .it b{font:500 11.5px/1.25 Inter,system-ui,sans-serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
    '.tj-cx .it em{font-style:normal;font:600 12.5px/1 Inter,system-ui,sans-serif}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'tj-css'; st.textContent = css; document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function vid(n, extra) { return '<video data-auto muted playsinline loop preload="metadata" poster="' + M + n + '.jpg" ' + (extra || '') + '><source src="' + M + n + '.mp4" type="video/mp4"></video>'; }
  function foto(n) { return '<img loading="lazy" src="' + M + n + '.jpg" alt="">'; }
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
  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }

  // ---------- catálogo en vivo ----------
  var cache = {};
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), out = [], vistos = {};
      $$('[data-component="product-list-item"]', doc).forEach(function (it) {
        var a = $('a[href*="/productos/"][title]', it) || $('a[href*="/productos/"]', it); if (!a) return;
        var u = new URL(a.getAttribute('href'), location.href).pathname; if (vistos[u]) return;
        var n = (a.getAttribute('title') || '').replace(/\s+/g, ' ').trim(); if (!n) return;
        vistos[u] = 1;
        var dv = it.hasAttribute('data-variants') ? it : $('[data-variants]', it), vs = []; try { vs = JSON.parse((dv && dv.getAttribute('data-variants')) || '[]'); } catch (e) {}
        var disp = vs.filter(function (x) { return x.available && (x.stock === null || x.stock > 0); });
        var v = disp[0] || vs[0] || {};
        var im = v.image_url || ''; im = im.replace(/-1024-1024\./, '-480-0.'); if (im.indexOf('//') === 0) im = 'https:' + im;
        out.push({ u: u, n: n, img: im, precio: v.price_number || 0, antes: v.compare_at_price_number || 0, tr: +(String(v.price_with_payment_discount_short || '').replace(/,\d\d$/, '').replace(/[^\d]/g, '')) || 0, hay: disp.length > 0, contacto: !!v.contact });
      });
      return out;
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function off(x) { return x.antes > x.precio ? Math.round((1 - x.precio / x.antes) * 100) : 0; }
  function tarjeta(x, i) {
    var o = off(x), bd = o ? '<span class="bd">' + o + '% off</span>' : '';
    return '<a class="tj-pc" href="' + x.u + '"><span class="im">' + (x.img ? '<img loading="lazy" src="' + x.img + '" alt="">' : '') + bd + (typeof i === 'number' ? '<span class="nu">' + (i < 9 ? '0' : '') + (i + 1) + '</span>' : '') + '</span><b>' + esc(x.n) + '</b>' +
      (x.precio ? '<span class="pr">' + plata(x.precio) + (x.antes > x.precio ? '<s>' + plata(x.antes) + '</s>' : '') + '</span>' + (x.tr && x.tr < x.precio ? '<span class="tf">' + plata(x.tr) + ' con transferencia</span>' : '') : '<span class="tf">consultar precio</span>') + '</a>';
  }
  function esqueleto(n) { return new Array(n + 1).join('<span class="tj-sk"></span>'); }
  function llenar(el, ruta, n, numerar) {
    el.innerHTML = esqueleto(Math.min(n, 4));
    return traer(ruta).then(function (L) {
      L = L.filter(function (x) { return x.img && x.hay; }).slice(0, n);
      el.innerHTML = L.length ? L.map(function (x, i) { return tarjeta(x, numerar ? i : null); }).join('') : '';
      return L;
    });
  }

  var BENEF = '<div>' + ICO.camion + '<b>Envío gratis</b><span>En compras desde $80.000.</span></div>' +
    '<div>' + ICO.tarj + '<b>6 cuotas sin interés</b><span>Desde $80.000 con tarjetas bancarizadas. 4 sin interés con débito por GOcuotas.</span></div>' +
    '<div>' + ICO.tr + '<b>5% off</b><span>Pagando con transferencia.</span></div>' +
    '<div>' + ICO.tienda + '<b>14 locales</b><span>En Córdoba Capital, Carlos Paz y Jesús María.</span></div>';

  // ---------- historias destacadas ----------
  var HL = [
    { n: 'Inspo', c: 'h-inspo', it: [
      { i: 'f02', t: 'De Pinterest a tu placard', d: 'Los fits que guardás, armados con ropa Tejano.', l: '/mujer1/', b: 'Ver Mujer' },
      { i: 'f15', t: 'Conjunto de punto', d: 'Remera y bermuda al tono, cómodo y prolijo.', l: '/hombre1/', b: 'Ver Hombre' },
      { i: 'f09', t: 'Jean claro y musculosa', d: 'Lo simple que nunca falla.', l: '/mujer1/jeansypantalones/', b: 'Ver jeans' }] },
    { n: 'NAVIDAD TJN', c: 'h-navidad', it: [
      { v: 'm09', t: 'Regalos que se usan', d: 'Ropa que permanece, para regalar o regalarte.', l: '/hombre1/top-10-mas-elegidos/', b: 'Ver los más elegidos' },
      { i: 'f23', t: 'Una gift card y listo', d: 'Que elijan lo que más les guste, en locales o en la web.', l: '/gift-cards/', b: 'Ver gift cards' }] },
    { n: 'VER27', c: 'h-ver27', it: [
      { v: 'm06', t: 'Hablemos de shorts y bermudas', d: 'Jean, gabardina y baño, en muchos modelos y colores.', l: '/hombre1/bermudas/', b: 'Ver bermudas' },
      { i: 'f13', t: 'Verano 27', d: 'Ya está en locales y en la tienda online.', l: '/nuevatemporada', b: 'Ver nueva temporada' },
      { i: 'f16', t: 'Remera, short y listo', d: 'Fits frescos para todo el verano.', l: '/mujer1/', b: 'Ver Mujer' }] },
    { n: 'NUEVA IMAGEN', c: 'h-imagen', it: [
      { v: 'm03', t: 'Nueva imagen, misma esencia', d: 'Locales renovados para que elijas con tiempo.', l: '#tj-lo', b: 'Ver locales' },
      { v: 'm07', t: 'Tejano Nuevocentro', d: 'Duarte Quirós 1400, Córdoba.', l: '#tj-lo', b: 'Ver locales' }] }
  ];
  function barraHL() {
    return '<div class="tj-hl"><div class="rw">' + HL.map(function (g, i) {
      return '<button type="button" data-hl="' + i + '"><span class="ri"><span><img src="' + M + g.c + '.jpg" alt=""></span></span>' + esc(g.n) + '</button>';
    }).join('') + '</div></div>';
  }
  var visor = null;
  function abrirHL(gi, ii) {
    cerrarHL();
    var g = HL[gi], idx = ii || 0, raf = 0, t0 = 0, dur = 6000, pausa = false, acum = 0;
    $$('.tj-hl button[data-hl="' + gi + '"] .ri').forEach(function (r) { r.classList.add('vis'); });
    visor = h('<div class="tj-sv tjx"><div class="fr"><div class="md"></div>' +
      '<div class="pg">' + g.it.map(function () { return '<i><b></b></i>'; }).join('') + '</div>' +
      '<div class="hd"><img src="' + M + g.c + '.jpg" alt=""><div>' + esc(g.n) + '<small>tejanostores</small></div><button type="button" aria-label="Cerrar">' + ICO.x + '</button></div>' +
      '<button class="tp iz" type="button" aria-label="Anterior"></button><button class="tp de" type="button" aria-label="Siguiente"></button><div class="tx"></div></div></div>');
    body.appendChild(visor); document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function () { visor && visor.classList.add('on'); });
    function pintar() {
      var it = g.it[idx];
      $('.md', visor).innerHTML = it.v ? '<video muted playsinline autoplay preload="auto" poster="' + M + it.v + '.jpg"><source src="' + M + it.v + '.mp4" type="video/mp4"></video>' : '<img src="' + M + it.i + '.jpg" alt="">';
      $('.tx', visor).innerHTML = '<p>' + esc(it.t) + '</p><span>' + esc(it.d) + '</span><a class="bt" href="' + it.l + '">' + esc(it.b) + ICO.fl + '</a>';
      var a = $('.tx a', visor); if (it.l.charAt(0) === '#') a.addEventListener('click', function (e) { e.preventDefault(); cerrarHL(); var t = $(it.l); if (t) scrollTo({ top: t.getBoundingClientRect().top + scrollY - 10, behavior: 'smooth' }); });
      $$('.pg i b', visor).forEach(function (b, k) { b.style.width = k < idx ? '100%' : '0'; });
      dur = 6000; acum = 0; t0 = performance.now();
      var v = $('video', visor); if (v) { v.addEventListener('loadedmetadata', function () { dur = Math.min(10000, (v.duration || 6) * 1000); }); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    }
    function paso(t) {
      if (!visor) return;
      if (pausa) { t0 = t - acum; raf = requestAnimationFrame(paso); return; }
      acum = t - t0; var b = $$('.pg i b', visor)[idx]; if (b) b.style.width = Math.min(100, acum / dur * 100) + '%';
      if (acum >= dur) siguiente(); else raf = requestAnimationFrame(paso);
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
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.tj-hl button[data-hl]'); if (b) abrirHL(+b.getAttribute('data-hl'), 0); });

  // ---------- encontrá tu calce ----------
  var CALCES = {
    h: [['/hombre1/jeans/baggy-lmz0t/', 'Baggy', 'Amplio de arriba a abajo, el calce del momento.'], ['/hombre1/jeans/regular/', 'Regular', 'Recto y cómodo, el de todos los días.'], ['/hombre1/jeans/slim/', 'Slim', 'Entallado sin apretar.'], ['/hombre1/jeans/skinny-i15lm/', 'Skinny', 'Al cuerpo, de la cadera al tobillo.'], ['/hombre1/jeans/cargo/', 'Cargo', 'Con bolsillos laterales y onda urbana.']],
    m: [['/mujer1/jeansypantalones/wide-leg-balloon/', 'Wide leg', 'Pierna ancha y caída suelta, también en balloon.'], ['/mujer1/jeansypantalones/mom/', 'Mom', 'Tiro alto y pierna recta, un clásico.'], ['/mujer1/jeansypantalones/tiro-alto/', 'Tiro alto', 'Marca la cintura y estiliza.'], ['/mujer1/jeansypantalones/flare/', 'Flare', 'Ajustado arriba y acampanado abajo.'], ['/mujer1/jeansypantalones/skinny1/', 'Skinny', 'Al cuerpo, fácil de combinar.']]
  };
  function calce(sec) {
    var lado = 'm', k = 0;
    var tabs = $('.tj-tabs', sec), sel = $('.sel', sec), cab = $('.cab>div:last-child', sec), gr = $('.tj-gr', sec), ver = $('.ver', sec);
    function pintarSel() {
      sel.innerHTML = CALCES[lado].map(function (c, i) { return '<button type="button" data-k="' + i + '"' + (i === k ? ' class="on"' : '') + '>' + c[1] + '</button>'; }).join('');
      var c = CALCES[lado][k];
      cab.innerHTML = '<b>' + c[1] + '</b><p>' + c[2] + '</p>';
      ver.href = c[0];
      llenar(gr, c[0], 4);
    }
    tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; lado = b.getAttribute('data-l'); k = 0; $$('button', tabs).forEach(function (x) { x.classList.toggle('on', x === b); }); pintarSel(); });
    sel.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; k = +b.getAttribute('data-k'); pintarSel(); });
    pintarSel();
  }

  // ---------- top 10 ----------
  function top10(sec) {
    var tabs = $('.tj-tabs', sec), gr = $('.tj-gr', sec), ver = $('.ver', sec);
    var R = { h: '/hombre1/top-10-mas-elegidos/', m: '/mujer1/top-10-mas-elegidos1/' };
    function ir(l) { ver.href = R[l]; llenar(gr, R[l], 10, true).then(function () { gr.scrollLeft = 0; }); }
    tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; $$('button', tabs).forEach(function (x) { x.classList.toggle('on', x === b); }); ir(b.getAttribute('data-l')); });
    ir('h');
  }

  var LOCALES = [
    ['Nuevocentro Shopping', 'Duarte Quirós 1400, Córdoba'], ['Patio Olmos Shopping', 'Av. Vélez Sarsfield 361, Córdoba'], ['Paseo del Jockey', 'Bv. Elías Yofre 1050, Córdoba'],
    ['WO, Carlos Paz', '9 de Julio 21, Villa Carlos Paz'], ['Hiper ChangoMas, Paseo Talleres', 'Mauricio Yadarola 1699, Córdoba'], ['Dinosaurio Mall, Ruta 20', 'Av. Fuerza Aérea 1700, Córdoba'],
    ['Dinosaurio Mall, Alto Verde', 'Rodríguez del Busto 4086, Córdoba'], ['Paseo Libertad, Rivera Indarte', 'Av. Ricardo Rojas y Manuel de Falla 5018, Córdoba'], ['Paseo Libertad, General Paz', 'Libertad 1100, Córdoba'],
    ['Paseo Libertad, Poeta Lugones', 'Fray Luis Beltrán esq. Av. Manuel Cardeñosa, Córdoba'], ['Paseo Libertad, Av. Sabattini', 'Av. Amadeo Sabattini 3250, Córdoba'], ['Mariano Max, Vélez Sarsfield', 'Av. Vélez Sarsfield 4051, Córdoba'],
    ['Mariano Max, Jesús María', 'Ruta Nacional 9 esq. Corrientes, Jesús María'], ['Outlet by Tejano, Opera Fun', 'Av. San Martín esq. Moreno, Villa Carlos Paz']
  ];

  // ---------- portada ----------
  function portada() {
    var cont = $('.js-home-sections-container') || $('[data-store="home-slider"]') && $('[data-store="home-slider"]').parentNode;
    if (!cont || $('.tj-home')) return;
    body.classList.add('tj-on');
    var mq = ['Lo esencial permanece', 'VER27', 'Hombre', 'Mujer', 'Córdoba desde 1994', 'Locales y online'];
    mq = mq.concat(mq);
    var home = h('<div class="tjx tj-home">' +
      barraHL() +
      '<section class="tj-tapa"><div class="vd">' + vid('m01', 'autoplay') + '</div>' +
        '<div class="cn"><b>VER27</b><b>Córdoba · desde 1994</b></div>' +
        '<div class="in"><small>Hacemos ropa y te mostramos cómo usarla</small><h1>La moda cambia. <span class="pe">Lo esencial permanece.</span></h1>' +
        '<div class="cta"><a class="bt cl" href="/mujer1/">Mujer' + ICO.fl + '</a><a class="bt ln" href="/hombre1/">Hombre' + ICO.fl + '</a></div></div></section>' +
      '<div class="tj-mq"><div>' + mq.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div></div>' +

      '<section class="tj-sec tj-lados"><div class="tj-in"><span class="ki rv">Elegí por dónde empezar</span><h2 class="rv">Hombre <em>y</em> Mujer</h2>' +
        '<div class="gr">' +
          '<a class="tj-lado" href="/mujer1/"><span class="im">' + foto('f11') + '</span><span class="tx"><b>Mujer' + ICO.fl + '</b><span class="ch">' +
            ['Jeans y pantalones', 'Musculosas', 'Baby tee', 'Vestidos', 'Shorts y bermudas', 'Camisas'].map(function (c) { return '<span class="c">' + c + '</span>'; }).join('') + '</span></span></a>' +
          '<a class="tj-lado" href="/hombre1/"><span class="im">' + foto('f07') + '</span><span class="tx"><b>Hombre' + ICO.fl + '</b><span class="ch">' +
            ['Remeras', 'Jeans', 'Bermudas', 'Camisas', 'Pantalones', 'Shorts de baño'].map(function (c) { return '<span class="c">' + c + '</span>'; }).join('') + '</span></span></a>' +
        '</div></div></section>' +

      '<section class="tj-sec tj-top"><div class="tj-in"><span class="ki rv">Lo que más se llevan</span><h2 class="rv">Top 10 <em>más elegidos</em></h2>' +
        '<div class="tj-tabs rv"><button type="button" class="on" data-l="h">Hombre</button><button type="button" data-l="m">Mujer</button></div>' +
        '<div class="tj-gr"></div><p style="margin:20px 0 0"><a class="bt ver" href="/hombre1/top-10-mas-elegidos/">Ver el top 10 completo' + ICO.fl + '</a></p></div></section>' +

      '<section class="tj-sec tj-fits"><div class="tj-in"><span class="ki rv">Te mostramos cómo usarla</span><h2 class="rv">Fits <em>que funcionan</em></h2><p class="sb rv">Lo que subimos a Instagram, listo para comprar. Tocá y armá el tuyo.</p>' +
        '<div class="rw">' +
          '<figure><a href="/hombre1/camisas/"><div class="vd">' + vid('m02') + '</div></a><figcaption><b>Camisas para todo</b>Fiestas, eventos y el día a día</figcaption></figure>' +
          '<figure><a href="/mujer1/"><div class="vd">' + vid('m04') + '</div></a><figcaption><b>Un fit para cada plan</b>Hombre y mujer, al tono</figcaption></figure>' +
          '<figure><a href="/hombre1/remeras/"><div class="vd">' + vid('m05') + '</div></a><figcaption><b>Remera blanca, siempre</b>El básico que permanece</figcaption></figure>' +
          '<figure><a href="/hombre1/remeras/oversize/"><div class="vd">' + vid('m10') + '</div></a><figcaption><b>Oversize y cómodo</b>Para el verano en la ciudad</figcaption></figure>' +
        '</div></div></section>' +

      '<section class="tj-sec tj-ca"><div class="tj-in"><span class="ki rv">Jeans</span><h2 class="rv">Encontrá <em>tu calce</em></h2><p class="sb rv">Elegí cómo te gusta que te quede y te mostramos los modelos que hay en stock.</p>' +
        '<div class="tj-tabs rv"><button type="button" class="on" data-l="m">Mujer</button><button type="button" data-l="h">Hombre</button></div>' +
        '<div class="sel"></div><div class="cab"><div class="vd">' + vid('m06') + '</div><div></div></div>' +
        '<div class="tj-gr"></div><p style="margin:20px 0 0"><a class="bt ver" href="/mujer1/jeansypantalones/">Ver todos los de este calce' + ICO.fl + '</a></p></div></section>' +

      '<section class="tj-sec tj-lb"><div class="tj-in"><span class="ki rv">Lookbook</span><h2 class="rv">Verano <em>27</em></h2>' +
        '<div class="gr">' + [['f13', '/hombre1/', 'Hombre'], ['f17', '/mujer1/', 'Mujer'], ['f14', '/hombre1/', 'Conjuntos'], ['f12', '/mujer1/bermuda/', 'Bermudas'], ['f19', '/hombre1/camisas/', 'Camisas'], ['f22', '/mujer1/', 'Shorts'], ['f04', '/hombre1/remeras/', 'Remeras'], ['f10', '/mujer1/remeras1/musculosas/', 'Musculosas']].map(function (x) {
          return '<a href="' + x[1] + '">' + foto(x[0]) + '<span>' + x[2] + '</span></a>'; }).join('') + '</div>' +
        '<p style="margin:22px 0 0"><a class="bt" href="/nuevatemporada">Ver nueva temporada' + ICO.fl + '</a></p></div></section>' +

      '<section class="tj-sec tj-nu"><div class="tj-in"><span class="ki rv">Recién llegados</span><h2 class="rv">Nuevos <em>ingresos</em></h2><div class="tj-gr"></div></div></section>' +

      '<section class="tj-sec tj-ba" style="padding-top:10px"><div class="tj-in"><div class="cj"><div class="vd rv">' + vid('m09') + '<i>Básicos</i></div>' +
        '<div class="rv"><span class="ki">Lo que no puede faltar</span><h2>Básicos que <em>permanecen</em></h2><p class="sb">Remeras lisas en calce slim, regular y oversize, boxers y todo lo que usás todos los días. Los que se compran de a varios.</p>' +
        '<div class="tj-gr bg"></div><p style="margin:18px 0 0"><a class="bt" href="/hombre1/remeras/basicas-3xlj3/">Ver básicas' + ICO.fl + '</a></p></div></div></div></section>' +

      '<section class="tj-sec tj-lo" id="tj-lo"><div class="tj-in"><span class="ki rv">Vení a probártelo</span><h2 class="rv">14 locales <em>en Córdoba</em></h2><p class="sb rv">Comprá online o acercate a cualquiera de los locales. También podés escribirnos por WhatsApp.</p>' +
        '<div class="vv rv"><figure>' + vid('m07') + '</figure><figure>' + vid('m03') + '</figure></div>' +
        '<div class="ls">' + LOCALES.map(function (l, i) { return '<a' + (i > 5 ? ' class="oc"' : '') + ' href="https://www.google.com/maps/search/' + encodeURIComponent('Tejano ' + l[0] + ' ' + l[1]) + '" target="_blank" rel="noopener">' + ICO.pin + '<div><b>' + esc(l[0]) + '</b><span>' + esc(l[1]) + '</span></div></a>'; }).join('') + '</div>' +
        '<div class="mas"><button type="button" class="bt cl tod">Ver los 14 locales</button><a class="bt ln" href="' + wa('Hola! Tengo una consulta') + '" target="_blank" rel="noopener">' + ICO.wa + 'Escribinos</a></div></div></section>' +

      '<section class="tj-sec tj-hi"><div class="tj-in"><span class="ki rv">Quiénes somos</span><h2 class="rv">Una empresa <em>familiar</em></h2><p class="sb rv">En 1994 abrió en Córdoba el primer local Tejano. Hoy diseñamos y fabricamos nuestras propias marcas, Go North para hombre y Mía Denim para mujer.</p>' +
        '<div class="nm rv"><div><b>1994</b><span>Primer local en Córdoba</span></div><div><b>30+</b><span>Años en el rubro textil</span></div><div><b>14</b><span>Locales propios</span></div><div><b>2006</b><span>Fábrica y centro de distribución propios</span></div></div>' +
        '<div class="tj-my rv"><span class="ki">Venta mayorista</span><h3>¿Tenés un local?</h3><p>Vendemos por mayor Go North y Mía Denim a comercios y revendedores de todo el país, con envíos nacionales y stock permanente.</p>' +
        '<div class="cta"><a class="bt cl" href="https://mayoristatejano.mitiendanube.com" target="_blank" rel="noopener">Tienda mayorista' + ICO.fl + '</a><a class="bt ln" href="/compra-por-mayor/">Cómo comprar por mayor</a></div></div></div></section>' +

      '<section class="tj-sec tj-be"><div class="tj-in"><span class="ki rv">Comprar en Tejano</span><h2 class="rv">Fácil <em>y seguro</em></h2><div class="g rv">' + BENEF + '</div>' +
        '<p style="margin:18px 0 0;display:flex;gap:8px;flex-wrap:wrap"><a class="bt ln" href="/tabla-de-talles/">' + ICO.regla + 'Tabla de talles</a><a class="bt ln" href="/cambios-y-devoluciones/">' + ICO.cambio + 'Cambios y devoluciones</a><a class="bt ln" href="/gift-cards/">' + ICO.regalo + 'Gift cards</a></p></div></section>' +

      '<section class="tj-sec tj-co"><div class="tj-in"><span class="ki rv">TJN Squad</span><h2 class="rv" style="font-size:clamp(28px,8.4vw,72px)">@tejanostores</h2><p class="sb rv">Más de 75 mil personas ya nos siguen. Sumate y mirá cómo lo usamos.</p>' +
        '<div class="gr rv">' + ['f01', 'f03', 'f05', 'f06', 'f08', 'f18', 'f20', 'f21', 'f16', 'f23', 'f09', 'f15'].map(function (f) { return '<a href="https://www.instagram.com/tejanostores/" target="_blank" rel="noopener">' + foto(f) + '</a>'; }).join('') + '</div></div></section>' +

      '<section class="tj-fin"><div class="tj-in"><p>Hacemos ropa y te mostramos cómo usarla</p><b>Lo esencial <em>permanece.</em></b><a class="bt cl" href="/nuevatemporada">Ver VER27' + ICO.fl + '</a></div></section>' +
    '</div>');
    cont.parentNode.insertBefore(home, cont);

    top10($('.tj-top', home));
    calce($('.tj-ca', home));
    llenar($('.tj-nu .tj-gr', home), '/nuevatemporada', 8).then(function (L) { if (!L.length) llenar($('.tj-nu .tj-gr', home), '/mujer1/', 8); });
    llenar($('.tj-ba .bg', home), '/hombre1/remeras/basicas-3xlj3/', 2);
    $('.tj-lo .tod', home).addEventListener('click', function () { $('.tj-lo .ls', home).classList.add('ab'); quitar(this); });
    revelar(home); videosVisibles(home);
  }

  // ---------- categoría ----------
  var CH_H = [['hombre1', 'Todo Hombre'], ['hombre1/top-10-mas-elegidos', 'Top 10'], ['hombre1/remeras', 'Remeras'], ['hombre1/jeans', 'Jeans'], ['hombre1/bermudas', 'Bermudas'], ['hombre1/camisas', 'Camisas'], ['hombre1/pantalones', 'Pantalones'], ['hombre1/shorts-de-bano-1db8y', 'Shorts de baño'], ['hombre1/abrigos-livianos-1iine', 'Abrigos livianos'], ['hombre1/accesorios', 'Accesorios']];
  var CH_M = [['mujer1', 'Todo Mujer'], ['mujer1/top-10-mas-elegidos1', 'Top 10'], ['mujer1/jeansypantalones', 'Jeans y pantalones'], ['mujer1/remeras1', 'Remeras'], ['mujer1/remeras1/musculosas', 'Musculosas'], ['mujer1/vestidos', 'Vestidos'], ['mujer1/bermuda', 'Shorts y bermudas'], ['mujer1/camisas2', 'Camisas'], ['mujer1/abrigos-livianos-3siqt', 'Abrigos livianos'], ['mujer1/accesorios1', 'Accesorios']];
  var TXT = { 'hombre1': 'Remeras, jeans, bermudas y camisas de Go North y más. Ropa que se usa todo el año.', 'mujer1': 'Jeans, musculosas, vestidos y más de Mía Denim. Tendencia con calidad.', 'liquidacion-final-b1gl2': 'Últimos talles y modelos a precio final.', 'nuevatemporada': 'Lo nuevo de VER27, ya en locales y online.' };
  function categoria() {
    if ($('.tj-ch')) return;
    var ruta = location.pathname.replace(/^\/|\/$/g, '');
    var base = ruta.split('/')[0];
    var lista = base === 'mujer1' ? CH_M : base === 'hombre1' ? CH_H : null;
    var t = (($('h1') || {}).textContent || document.title.split(' | ')[0] || '').replace(/\s+/g, ' ').trim();
    var grid = $('.js-product-table'); if (!grid) return;
    var ancla = grid.closest('section') || grid.parentNode;
    var titulo = T === 'search' ? 'Resultados' : t.charAt(0) + t.slice(1).toLowerCase();
    var chips = lista || [['hombre1', 'Hombre'], ['mujer1', 'Mujer'], ['nuevatemporada', 'Nueva temporada'], ['liquidacion-final-b1gl2', 'Liquidación'], ['gift-cards', 'Gift cards']];
    var cab = h('<div class="tjx tj-ch"><div class="tj-in"><span class="ki">Tejano · ' + (base === 'mujer1' ? 'Mujer' : base === 'hombre1' ? 'Hombre' : 'Tienda online') + '</span><h1>' + esc(titulo) + '</h1>' + (TXT[ruta] || TXT[base] ? '<p>' + (TXT[ruta] || TXT[base]) + '</p>' : '') +
      '<div class="chs">' + chips.map(function (c) { return '<a href="/' + c[0] + '/"' + (c[0] === ruta ? ' class="on"' : '') + '>' + c[1] + '</a>'; }).join('') + '</div>' +
      '<div class="bn"><span>' + ICO.camion + 'Envío gratis desde $80.000</span><span>' + ICO.tarj + '6 cuotas sin interés</span><span>' + ICO.tr + '5% off con transferencia</span><span>' + ICO.cambio + 'Cambios en locales</span></div></div></div>');
    ancla.parentNode.insertBefore(cab, ancla);
    $$('h1', ancla.parentNode).forEach(function (x) { if (!cab.contains(x) && x.textContent.replace(/\s+/g, ' ').trim() === t) { var b = x.closest('section'); (b && !b.contains(grid) ? b : x).style.display = 'none'; } });
  }

  // ---------- descripción ----------
  function descripcion() {
    var uc = $('[data-store^="product-description"] .user-content') || $('.user-content');
    if (!uc || $('.tj-ds')) return;
    var t = uc.textContent.replace(/\s+/g, ' ').trim(); if (!t) return;
    var sp = [], resto = t;
    var mC = t.match(/calce\s+([A-Za-zÁÉÍÓÚáéíóúñ ]+?)(?:[.,]|$)/i); if (mC) sp.push(['Calce', mC[1].trim()]);
    var mT = t.match(/talles?\s+([^.]+?)\.(?:\s|$)/i); if (mT) { sp.push(['Talles', mT[1].replace(/^del\s+/i, '').trim()]); resto = resto.replace(mT[0], ' '); }
    var mK = t.match(/colou?res?:?\s+([^.]+?)\.(?:\s|$)/i); if (mK) { sp.push(['Colores', mK[1].trim()]); resto = resto.replace(mK[0], ' '); }
    resto = resto.replace(/Fabricad[oa] en\s*/i, '').replace(/\s+/g, ' ').trim();
    var ds = h('<div class="tj-ds">' + (resto ? '<p>' + esc(resto) + '</p>' : '') +
      (sp.length ? '<div class="sp">' + sp.map(function (s) { return '<div><small>' + s[0] + '</small><b>' + esc(s[1]) + '</b></div>'; }).join('') + '</div>' : '') +
      '<div class="lk"><a href="/tabla-de-talles/">' + ICO.regla + 'Tabla de talles</a><a href="/cambios-y-devoluciones/">' + ICO.cambio + 'Cambios y devoluciones</a></div></div>');
    uc.style.display = 'none'; uc.parentNode.insertBefore(ds, uc);
  }

  // ---------- ficha ----------
  function ficha() {
    var nm = $('.js-product-name'), form = $('#product_form');
    if (!nm || !form || $('.tj-px')) return;
    body.classList.add('tj-p');
    var nombreP = nm.textContent.trim();
    if (!$('.tj-fx')) {
      var pd = $('#price_display'), sinPrecio = !pd || !/\d/.test(pd.textContent) || pd.style.display === 'none';
      var precio = pd ? (+pd.getAttribute('data-product-price') || 0) / 100 : 0;
      var trf = $('#single-product .js-payment-discount-price-product') || $('.js-payment-discount-price-product'), trN = trf ? (+trf.getAttribute('data-priceraw-without-shipping') || +trf.getAttribute('data-priceraw') || 0) / 100 : 0;
      if (!trN && precio) trN = Math.round(precio * 0.95);
      var btn = $('.js-addtocart:not(.js-addtocart-placeholder)', form); var anc = btn ? (btn.closest('.row') || btn.parentNode) : form;
      var fx = h('<div class="tj-fx">' +
        (sinPrecio ? '<a class="wab" href="' + wa('Hola! Quería consultar el precio de ' + nombreP + '\n' + location.origin + location.pathname) + '" target="_blank" rel="noopener">' + ICO.wa + 'consultar precio por whatsapp</a>' :
          '<div class="rw de">' + ICO.tr + '<div><b>' + plata(trN) + ' con transferencia</b>5% off pagando por transferencia o depósito</div></div>' +
          '<div class="rw">' + ICO.tarj + '<div>' + (precio >= 80000 ? '<b>6 cuotas sin interés de ' + plata(precio / 6) + '</b>con tarjetas bancarizadas' : '<b>6 cuotas sin interés</b>comprando desde $80.000 con tarjetas bancarizadas') + '</div></div>' +
          '<div class="rw">' + ICO.camion + '<div><b>Envío gratis desde $80.000</b>a todo el país</div></div>' +
          '<div class="rw">' + ICO.tienda + '<div><b>14 locales en Córdoba</b><a href="/puntos-de-venta/">Ver dónde están</a></div></div>') + '</div>');
      anc.parentNode.insertBefore(fx, anc.nextSibling);
    }
    descripcion();
    var migas = $$('.breadcrumbs a, [class*="breadcrumb"] a').map(function (a) { return a.getAttribute('href') || ''; }).join(' ');
    var n = nombreP.toLowerCase(), esM = /mujer1/.test(migas), esH = /hombre1/.test(migas);
    var arriba = /remera|camisa|musculosa|top|blusa|baby|chomba|polo|buzo|campera|abrigo/.test(n);
    var rutas = esM ? (arriba ? ['/mujer1/jeansypantalones/', '/mujer1/bermuda/', '/mujer1/accesorios1/'] : ['/mujer1/remeras1/', '/mujer1/remeras1/musculosas/', '/mujer1/camisas2/'])
      : esH ? (arriba ? ['/hombre1/jeans/', '/hombre1/bermudas/', '/hombre1/accesorios/'] : ['/hombre1/remeras/', '/hombre1/camisas/', '/hombre1/accesorios/'])
      : ['/hombre1/top-10-mas-elegidos/', '/mujer1/top-10-mas-elegidos1/'];
    var fotos = esM ? ['f02', 'f08', 'f17', 'f22'] : esH ? ['f03', 'f13', 'f19', 'f05'] : ['f07', 'f11', 'f14', 'f12'];
    var bloque = h('<section class="tjx tj-px"><div class="tj-in"><span class="ki rv">Te mostramos cómo usarla</span><h2 class="rv">Completá <em>el fit</em></h2><div class="tj-gr rv">' + esqueleto(4) + '</div>' +
      '<div class="vv rv">' + fotos.map(function (f) { return '<figure>' + foto(f) + '</figure>'; }).join('') + '</div>' +
      '<div class="tj-be" style="background:none"><div class="g rv">' + BENEF + '</div></div></div></section>');
    var ref = $('#related-products');
    if (ref && ref.parentNode) ref.parentNode.insertBefore(bloque, ref); else { var f = $('footer'); f.parentNode.insertBefore(bloque, f); }
    var aqui = location.pathname.replace(/\/?$/, '/');
    Promise.all(rutas.map(traer)).then(function (Ls) {
      Ls = Ls.map(function (L) { return L.filter(function (x) { return x.hay && x.img && x.precio && x.u !== aqui; }); });
      var out = [], i = 0; while (out.length < 4 && Ls.some(function (L) { return L.length; })) { var L = Ls[i++ % Ls.length]; if (L.length) out.push(L.shift()); }
      $('.tj-gr', bloque).innerHTML = out.map(function (x) { return tarjeta(x); }).join('');
    });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  function subtotal() { var e = $('.js-ajax-cart-total[data-priceraw]') || $('.js-cart-subtotal[data-priceraw]'); return e ? (+e.getAttribute('data-priceraw') || 0) / 100 : 0; }
  function trCarrito() { var e = $('.js-payment-discount-price-cart[data-priceraw-without-shipping]'); return e ? (+e.getAttribute('data-priceraw-without-shipping') || 0) / 100 : 0; }
  function sugerencias() {
    var lista = $('.js-ajax-cart-list'); if (!lista) return;
    if (!lista.children.length || !/\$/.test(lista.textContent)) { quitar($('.tj-cx')); return; }
    var cx = $('.tj-cx'), s = subtotal(), tr = trCarrito();
    if (!cx) {
      cx = h('<div class="tj-cx"><div class="tt"><span>Sumale al fit</span><i>TEJANO</i></div><div class="tf"><span class="ic"></span><span class="t"></span></div><div class="gr"></div></div>');
      lista.insertAdjacentElement('afterend', cx);
      var txt = lista.textContent.toLowerCase();
      Promise.all([traer('/hombre1/accesorios/'), traer('/mujer1/accesorios1/'), traer('/hombre1/remeras/basicas-3xlj3/')]).then(function (Ls) {
        var out = [], vistos = {};
        Ls = Ls.map(function (L) { return L.filter(function (y) { return y.hay && y.img && y.precio && txt.indexOf(y.n.toLowerCase().slice(0, 18)) < 0; }); });
        for (var r = 0; r < 3 && out.length < 3; r++) Ls.forEach(function (L) { var x = L[r]; if (x && out.length < 3 && !vistos[x.u]) { vistos[x.u] = 1; out.push(x); } });
        $('.gr', cx).innerHTML = out.map(function (x) { return '<a class="it" href="' + x.u + '"><img src="' + x.img + '" alt="" loading="lazy"><b>' + esc(x.n) + '</b><em>' + plata(x.precio) + '</em></a>'; }).join('');
        if (!out.length) quitar($('.gr', cx));
      });
    }
    var tf = $('.tf', cx), falta = 80000 - s;
    if (falta > 0 && s > 0) { $('.ic', tf).innerHTML = ICO.camion; $('.t', tf).innerHTML = 'Te faltan <b>' + plata(falta) + '</b> para el envío gratis y las 6 cuotas sin interés.'; }
    else if (tr && tr < s) { $('.ic', tf).innerHTML = ICO.tr; $('.t', tf).innerHTML = 'Tenés envío gratis. Con transferencia queda en <b>' + plata(tr) + '</b>.'; }
    else { $('.ic', tf).innerHTML = ICO.camion; $('.t', tf).innerHTML = 'Tenés <b>envío gratis</b> y 6 cuotas sin interés de ' + plata(s / 6) + '.'; }
  }
  function carrito() { sugerencias(); setInterval(sugerencias, 1500); }

  function firma() {
    if (window.__nvxFirma || $('script[src*="nevux.ar/firma.js"]')) return;
    var sc = document.createElement('script'); sc.src = 'https://nevux.ar/firma.js'; sc.defer = true; document.head.appendChild(sc);
  }

  // ---------- movimiento: el cierre ----------
  function movimiento() {
    var c = [
      '.tj-intro{position:fixed;inset:0;z-index:2147483600;overflow:hidden;cursor:pointer}',
      '.tj-intro .mi{position:absolute;top:0;bottom:0;width:50%;background:#EDE8E2;overflow:hidden;transition:transform 1s cubic-bezier(.75,0,.25,1)}',
      '.tj-intro .mi.a{left:0;transform-origin:0 100%}.tj-intro .mi.b{right:0;transform-origin:100% 100%}',
      '.tj-intro .mi i{position:absolute;top:0;bottom:0;width:100vw;display:flex;flex-direction:column;align-items:center;justify-content:center;font-style:normal;color:#141414}',
      '.tj-intro .mi.a i{left:0}.tj-intro .mi.b i{right:0}',
      '.tj-intro .mi b{font:800 clamp(48px,14.5vw,150px)/1 Syne,system-ui,sans-serif;letter-spacing:-.05em;opacity:0;transform:translateY(30px);animation:tjLe .7s .15s cubic-bezier(.2,.9,.2,1) forwards}',
      '.tj-intro .mi small{font:500 11px/1 "DM Mono",monospace;letter-spacing:.3em;text-transform:uppercase;color:#2F4A6D;margin-top:14px;opacity:0;animation:tjLe .6s .45s forwards}',
      '.tj-intro .di{position:absolute;top:0;bottom:0;left:50%;width:12px;margin-left:-6px;background:repeating-linear-gradient(180deg,#2F4A6D 0 5px,transparent 5px 9px),repeating-linear-gradient(180deg,transparent 0 4.5px,#2F4A6D 4.5px 9px);background-size:6px 100%,6px 100%;background-position:0 0,6px 0;background-repeat:repeat-y;z-index:2;transition:opacity .3s}',
      '.tj-intro .ti{position:absolute;left:50%;top:0;width:30px;height:66px;margin-left:-15px;border-radius:8px 8px 15px 15px;background:linear-gradient(180deg,#3d5b80,#1d3047);box-shadow:0 8px 18px rgba(0,0,0,.3);z-index:3;transform:translateY(-90px);animation:tjTi 1.05s .5s cubic-bezier(.6,0,.3,1) forwards}',
      '.tj-intro .ti:after{content:"";position:absolute;left:9px;right:9px;top:10px;height:30px;border-radius:6px;background:#EDE8E2}.tj-intro .ti:before{content:"";position:absolute;left:50%;top:-14px;width:16px;height:18px;margin-left:-8px;border-radius:4px;background:#1d3047}',
      '.tj-intro.ab .mi.a{transform:translateX(-102%) rotate(-5deg)}.tj-intro.ab .mi.b{transform:translateX(102%) rotate(5deg)}',
      '.tj-intro.ab .di,.tj-intro.ab .ti{opacity:0;transition:opacity .25s}',
      '@keyframes tjLe{to{opacity:1;transform:none}}',
      '.tj-intro .di{animation:tjDi 1.05s .5s cubic-bezier(.6,0,.3,1) forwards}@keyframes tjDi{to{clip-path:inset(100% 0 0 0)}}',
      '.tj-intro .mi.a{clip-path:polygon(0 0,100% 0,100% 100%,0 100%);animation:tjVa 1.05s .5s cubic-bezier(.6,0,.3,1) forwards}.tj-intro .mi.b{clip-path:polygon(0 0,100% 0,100% 100%,0 100%);animation:tjVb 1.05s .5s cubic-bezier(.6,0,.3,1) forwards}',
      '@keyframes tjVa{to{clip-path:polygon(0 0,80% 0,100% 100%,0 100%)}}@keyframes tjVb{to{clip-path:polygon(20% 0,100% 0,100% 100%,0 100%)}}',
      '@keyframes tjTi{to{transform:translateY(calc(100vh + 20px))}}',
      '.tj-pr{position:fixed;left:0;top:0;height:3px;width:100%;z-index:2147483500;background:repeating-linear-gradient(90deg,#2F4A6D 0 10px,transparent 10px 16px);clip-path:inset(0 100% 0 0)}',
      '.tj-tapa h1 .pa{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.06em}.tj-tapa h1 .pa>span{display:inline-block;transform:translateY(105%);transition:transform .9s cubic-bezier(.2,.9,.2,1)}',
      '.tj-tapa.ya h1 .pa>span{transform:none}',
      '.tj-tapa h1 .pe{letter-spacing:.35em;opacity:0;transition:letter-spacing 1.6s .5s cubic-bezier(.2,.8,.2,1),opacity 1s .5s}.tj-tapa.ya h1 .pe{letter-spacing:.02em;opacity:1}',
      '.tj-tapa small,.tj-tapa .cta,.tj-tapa .cn{opacity:0;transform:translateY(16px);transition:opacity .7s .6s,transform .7s .6s}.tj-tapa.ya small,.tj-tapa.ya .cta,.tj-tapa.ya .cn{opacity:1;transform:none}',
      '.tj-tapa .vd{transform:scale(1.18);transition:transform 2.2s cubic-bezier(.2,.8,.2,1)}.tj-tapa.ya .vd{transform:scale(1)}',
      '.tjx h2.rv{opacity:1;transform:none}',
      '.tjx h2.rv:after{content:"";position:absolute;left:0;bottom:-6px;height:2px;width:100%;background:repeating-linear-gradient(90deg,#2F4A6D 0 9px,transparent 9px 15px);clip-path:inset(0 100% 0 0);transition:clip-path 1.2s .25s cubic-bezier(.7,0,.2,1)}',
      '.tj-fits h2.rv:after,.tj-lo h2.rv:after{background:repeating-linear-gradient(90deg,#CDBFAE 0 9px,transparent 9px 15px)}',
      '.tjx h2.rv.in:after{clip-path:inset(0 0 0 0)}',
      '.tjx h2.rv .pl{display:inline-block;opacity:0;transform:translateY(.5em) rotate(4deg);transition:opacity .6s,transform .8s cubic-bezier(.2,.9,.2,1)}',
      '.tjx h2.rv.in .pl{opacity:1;transform:none}',
      '.tj-cu{opacity:0;transform:translateY(40px);transition:opacity .6s,transform .9s cubic-bezier(.2,.9,.2,1)}.tj-cu.in{opacity:1;transform:none}',
      '.tj-cu .im img,.tj-cu.im img{transform:scale(1.15);transition:transform 1.4s cubic-bezier(.2,.8,.2,1)}.tj-cu.in .im img{transform:scale(1)}',
      '.tj-pl{clip-path:inset(0 0 100% 0);transition:clip-path 1.1s cubic-bezier(.75,0,.25,1)}.tj-pl.in{clip-path:inset(0)}',
      '.tj-pl img,.tj-pl video{transform:scale(1.25) translateY(-4%);transition:transform 1.6s cubic-bezier(.2,.8,.2,1)}.tj-pl.in img,.tj-pl.in video{transform:none}',
      '.tj-pc .bd,.tj-pc .nu{transform-origin:50% -10px}.tj-cu.in .bd{animation:tjCo 1.6s .3s ease-out}',
      '@keyframes tjCo{0%{transform:rotate(0)}15%{transform:rotate(14deg)}35%{transform:rotate(-9deg)}55%{transform:rotate(5deg)}75%{transform:rotate(-2deg)}100%{transform:rotate(0)}}',
      '.tj-cu.in .nu{animation:tjNu .8s .2s cubic-bezier(.3,1.4,.5,1) backwards}@keyframes tjNu{from{opacity:0;transform:translateY(-20px) scale(.6)}}',
      '.tj-lado>.im img{transition:transform .1s linear;will-change:transform}',
      '.tj-lado .ch .c{opacity:0;transform:translateY(10px);transition:opacity .4s .3s,transform .5s .3s}.tj-lado.in .ch .c{opacity:1;transform:none}',
      '.tj-fx .rw{opacity:0;transform:translateY(14px);animation:tjLe .6s cubic-bezier(.2,.9,.2,1) forwards}',
      '.tj-tabs button{position:relative}.tj-tabs button:active{transform:scale(.96)}',
      '.tjx .bt{transition:transform .25s,box-shadow .25s}.tjx .bt:active{transform:scale(.96)}',
      'body.tj-p .js-addtocart.btn-add-to-cart{transition:transform .2s}body.tj-p .js-addtocart.btn-add-to-cart:active{transform:scale(.97)}'
    ].join('\n');
    var st2 = document.createElement('style'); st2.textContent = c; document.head.appendChild(st2);
    var pr = h('<div class="tj-pr"></div>'); body.appendChild(pr);
    var mq = $('.tj-mq div'), ult = scrollY, sk = 0;
    addEventListener('scroll', function () {
      var m = document.documentElement.scrollHeight - innerHeight, p = m > 0 ? scrollY / m : 0;
      pr.style.clipPath = 'inset(0 ' + (100 - p * 100) + '% 0 0)';
      var v = scrollY - ult; ult = scrollY; sk = Math.max(-12, Math.min(12, v * 0.35));
      if (mq) mq.style.transform = '';
      if (mq) mq.parentNode.style.transform = 'skewX(' + (-sk) + 'deg)';
      $$('.tj-lado.in').forEach(function (l) { var r = l.getBoundingClientRect(), k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; var im = $('.im img', l); if (im) im.style.transform = 'scale(1.12) translateY(' + (k * -30) + 'px)'; });
    }, { passive: true });
    setInterval(function () { if (mq && Math.abs(sk) > 0.1) { sk *= 0.8; mq.parentNode.style.transform = 'skewX(' + (-sk) + 'deg)'; } }, 60);
    var tapa = $('.tj-tapa');
    if (tapa) {
      var h1 = $('h1', tapa);
      if (h1 && !$('.pa', h1)) {
        var pe = $('.pe', h1); var txt = h1.firstChild && h1.firstChild.nodeType === 3 ? h1.firstChild : null;
        if (txt) { var sp = document.createElement('span'); sp.innerHTML = txt.textContent.trim().split(/\s+/).map(function (w, i) { return '<span class="pa"><span style="transition-delay:' + (0.1 + i * 0.12) + 's">' + w + '</span></span>'; }).join(' ') + ' '; h1.replaceChild(sp, txt); }
      }
      var soltar = function () { tapa.classList.add('ya'); };
      if (!sessionStorage.getItem('tj-intro')) {
        sessionStorage.setItem('tj-intro', '1');
        var inner = '<i><b>TEJANO</b><small>Córdoba · desde 1994</small></i>';
        var it = h('<div class="tj-intro"><div class="mi a">' + inner + '</div><div class="mi b">' + inner + '</div><div class="di"></div><div class="ti"></div></div>');
        body.appendChild(it);
        var fin = function () { if (it.classList.contains('ab')) return; it.classList.add('ab'); setTimeout(soltar, 250); setTimeout(function () { quitar(it); }, 1100); };
        var tt = setTimeout(fin, 1700);
        it.addEventListener('click', function () { clearTimeout(tt); fin(); });
      } else setTimeout(soltar, 120);
    }
    $$('.tjx h2.rv').forEach(function (e) {
      if ($('.pl', e)) return;
      var em = $('em', e);
      if (em) { em.innerHTML = em.textContent.split(' ').map(function (w, i) { return '<span class="pl" style="transition-delay:' + (0.2 + i * 0.1) + 's">' + w + '</span>'; }).join(' '); }
    });
    function subir() {
      var els = $$('.tj-pc:not(.tj-cu), .js-item-product:not(.tj-cu), .tj-be .g>div:not(.tj-cu), .tj-fits figure:not(.tj-cu), .tj-lo .ls a:not(.tj-cu), .tj-hi .nm div:not(.tj-cu), .tj-lado:not(.tj-cu)');
      var fotos = $$('.tj-lb a:not(.tj-pl), .tj-co .gr a:not(.tj-pl), .tj-lo .vv figure:not(.tj-pl), .tj-px .vv figure:not(.tj-pl), .tj-ba .vd:not(.tj-pl), .tj-ca .cab .vd:not(.tj-pl)');
      if (!els.length && !fotos.length) return;
      var io = new IntersectionObserver(function (en) { var n = 0; en.forEach(function (e) { if (e.isIntersecting) { e.target.style.transitionDelay = (n++ % 4) * 0.09 + 's'; e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -6% 0px' });
      els.forEach(function (e) { e.classList.add('tj-cu'); io.observe(e); });
      fotos.forEach(function (e) { e.classList.add('tj-pl'); io.observe(e); });
    }
    subir(); setInterval(subir, 1000);
    $$('.tj-fx .rw').forEach(function (r, i) { r.style.animationDelay = 0.15 + i * 0.1 + 's'; });
  }

  function iniciar() {
    if (T === 'home') portada();
    if (T === 'category' || T === 'search') categoria();
    if (T === 'product') ficha();
    carrito(); firma(); try { movimiento(); } catch (e) {}
    try { document.dispatchEvent(new Event('nvx-listo')); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
