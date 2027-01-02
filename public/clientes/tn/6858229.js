/* Nevux · NUKK (nukk.com.ar · Tiendanube, plantilla Río)
   Estilo "toalla y bordado": blanco, hueso y negro con los tonos pastel de sus pads.
   Al entrar, una puntada borda el logo nukk. y la toalla se dobla para mostrar la tienda.
   Los títulos llevan un pespunte que se cose solo y las piezas entran como una toalla que se despliega.
   Reels y fotos de @nukkoficial; productos, precios y textos de la propia tienda. */
(function () {
  if (window.__nvxNukk) return;
  window.__nvxNukk = 1;

  var M = 'https://nevux.ar/clientes/nukk/';
  var IG = 'https://www.instagram.com/nukkoficial/';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    fl: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
    ok: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    aguja: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 4 7 17M17 4.5l2.5 2.5"/><path d="M7 17c-2 2-4 2-4 0s3-3 5-2 4 4 2 6" stroke-dasharray="2 2"/></svg>',
    caja: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zM3 7.5 12 12l9-4.5M12 12v9"/></svg>',
    tarjeta: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/></svg>',
    banco: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9 12 4l9 5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18"/></svg>',
    reloj: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    mundo: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.8 3.8 5.8 3.8 9s-1.2 6.2-3.8 9c-2.6-2.8-3.8-5.8-3.8-9S9.4 5.8 12 3Z"/></svg>',
    camion: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 6h11v10H2zM13 9h4l3 3v4h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/></svg>',
    gota: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"/></svg>',
    hoja: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19l7-7"/></svg>',
    estrella: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7Z"/></svg>',
    mas: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
    menos: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };

  var css = [
    "@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap');",
    ":root{--n-t:#121212;--n-g:#6b655e;--n-h:#f6f2ec;--n-h2:#ece5da;--n-b:#fff;--n-r:#f3c7d0;--n-a:#9ad7d2;--n-l:#d2c5ea;--n-s:'Outfit',system-ui,sans-serif;--n-d:'Instrument Serif',Georgia,serif}",
    ".nkx,.nkx *{box-sizing:border-box}",
    ".nkx{font-family:var(--n-s);color:var(--n-t);-webkit-font-smoothing:antialiased}",
    ".nkx img,.nkx video{display:block;max-width:100%}",
    ".nkx figure{margin:0}",
    ".nkx video,.nkx figure img{width:100%;height:100%;object-fit:cover}",
    ".nkx video{background:#e9e2d7}",
    ".nkx a{color:inherit;text-decoration:none}",
    ".nkx .wr{max-width:1180px;margin:0 auto}",
    ".nkx .et{display:inline-block;font:500 11px/1 var(--n-s);letter-spacing:.28em;text-transform:uppercase;color:var(--n-g)}",
    ".nkx h2{font:600 clamp(36px,10vw,76px)/.98 var(--n-s);letter-spacing:-.035em;margin:14px 0 0;position:relative}",
    ".nkx h2 em,.nkx h1 em{font:400 italic 1.08em/1 var(--n-d);letter-spacing:-.01em}",
    /* pespunte que se cose bajo los títulos */
    ".nkx .pp{display:block;height:3px;width:0;margin-top:16px;background:repeating-linear-gradient(90deg,currentColor 0 9px,transparent 9px 15px);opacity:.55;transition:width 1.6s cubic-bezier(.6,0,.2,1) .2s}",
    ".nkx .pp.in{width:118px}",
    ".nkx p.ld{font:400 15.5px/1.65 var(--n-s);color:var(--n-g);margin:16px 0 0;max-width:540px}",
    ".nkx .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 26px;border-radius:999px;font:500 14px/1 var(--n-s);letter-spacing:.01em;transition:transform .2s,background .3s,color .3s;white-space:nowrap}",
    ".nkx .bt:active{transform:scale(.97)}",
    ".nkx .bt.ng{background:var(--n-t);color:#fff}",
    ".nkx .bt.bl{background:#fff;color:var(--n-t)}",
    ".nkx .bt.ln{border:1.5px solid currentColor}",
    ".nkx .bt svg{transition:transform .3s}.nkx .bt:hover svg{transform:translateX(4px)}",
    ".nkx .rv{opacity:0;transform:translateY(26px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}",
    ".nkx .rv.in{opacity:1;transform:none}",
    /* pieza que se despliega como una toalla */
    ".nkx .dp{opacity:0;transform:perspective(900px) rotateX(-68deg);transform-origin:50% 0;transition:opacity .7s,transform 1.1s cubic-bezier(.2,.9,.25,1.05)}",
    ".nkx .dp.in{opacity:1;transform:none}",
    "html body.template-home .js-home-sections-container>*:not(.nk-home){display:none!important}",
    ".nk-home{background:var(--n-b);overflow:hidden}",
    /* hero */
    ".nk-hero{position:relative;padding:14px 14px 0}",
    ".nk-hero .cj{position:relative;height:calc(100svh - 190px);min-height:520px;max-height:860px;border-radius:26px;overflow:hidden;color:#fff;background:#d9d1c4}",
    ".nk-hero video{position:absolute;inset:0;transform:scale(1.08);animation:nk-hz 2.2s cubic-bezier(.2,.7,.2,1) forwards}",
    "@keyframes nk-hz{to{transform:none}}",
    ".nk-hero .cj:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.18),rgba(0,0,0,0) 30%,rgba(0,0,0,.08) 50%,rgba(0,0,0,.72))}",
    ".nk-hero .tx{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:0 20px 24px}",
    ".nk-hero .sl{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;background:rgba(255,255,255,.18);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font:500 11.5px/1 var(--n-s);letter-spacing:.04em}",
    ".nk-hero .sl i{width:7px;height:7px;border-radius:50%;background:var(--n-a);box-shadow:0 0 0 4px rgba(154,215,210,.3)}",
    ".nk-hero h1{font:600 clamp(44px,12.5vw,112px)/.94 var(--n-s);letter-spacing:-.045em;margin:16px 0 0}",
    ".nk-hero h1 span{display:block;overflow:hidden}.nk-hero h1 span b{display:block;font-weight:inherit;transform:translateY(110%);animation:nk-sb 1.1s cubic-bezier(.2,.8,.2,1) forwards}",
    ".nk-hero h1 span:nth-child(2) b{animation-delay:.12s}.nk-hero h1 span:nth-child(3) b{animation-delay:.24s}",
    "@keyframes nk-sb{to{transform:none}}",
    ".nk-hero p{font:400 15px/1.55 var(--n-s);color:rgba(255,255,255,.88);margin:14px 0 0;max-width:420px}",
    ".nk-hero .bts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:20px;max-width:460px}",
    ".nk-hero .bts .bt{padding:0 10px;font-size:13.5px}",
    ".nk-hero .dt{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:18px 6px 4px}",
    ".nk-hero .dt div{font:400 11.5px/1.35 var(--n-s);color:var(--n-g)}",
    ".nk-hero .dt b{display:block;font:600 24px/1 var(--n-s);letter-spacing:-.03em;color:var(--n-t);margin-bottom:5px}",
    "@media(min-width:860px){.nk-hero{padding:20px 24px 0}.nk-hero .tx{padding:0 56px 52px}.nk-hero .dt{max-width:760px;margin:0 auto;padding:26px 0 6px}}",
    /* cinta */
    ".nk-tk{margin-top:18px;background:var(--n-t);color:#fff;overflow:hidden;white-space:nowrap;padding:14px 0}",
    ".nk-tk div{display:inline-flex;animation:nk-tk 36s linear infinite}",
    ".nk-tk span{display:inline-flex;align-items:center;gap:20px;padding-right:20px;font:500 13.5px/1 var(--n-s);letter-spacing:.06em;text-transform:uppercase}",
    ".nk-tk span:after{content:'';width:22px;height:2px;background:repeating-linear-gradient(90deg,#fff 0 4px,transparent 4px 7px);opacity:.6}",
    "@keyframes nk-tk{to{transform:translateX(-50%)}}",
    /* destacadas */
    ".nk-hl{padding:30px 20px 8px}",
    ".nk-hl .g{display:flex;justify-content:center;gap:22px}",
    ".nk-hl button{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:9px;font:500 11px/1 var(--n-s);letter-spacing:.14em;text-transform:uppercase}",
    ".nk-hl button i{display:block;width:80px;height:80px;border-radius:50%;padding:3px;background:conic-gradient(var(--n-r),var(--n-a),var(--n-l),var(--n-r))}",
    ".nk-hl button span{display:block;width:100%;height:100%;border-radius:50%;overflow:hidden;border:3px solid #fff;background:#fff}",
    ".nk-hl button img{width:100%;height:100%;object-fit:cover;transform:scale(1.12)}",
    ".nk-hl p{text-align:center;font:400 13px/1.5 var(--n-s);color:var(--n-g);margin:16px auto 0;max-width:340px}",
    /* bordado en vivo */
    ".nk-bo{padding:56px 20px 60px;background:var(--n-h)}",
    ".nk-bo .lay{display:grid;gap:26px}",
    ".nk-bo .pv{position:relative;border-radius:24px;background:radial-gradient(120% 90% at 50% 20%,#fff,var(--n-h2));padding:34px 10px 24px;overflow:hidden}",
    ".nk-bo svg.vn{display:block;width:100%;height:auto;filter:drop-shadow(0 18px 22px rgba(60,40,20,.16))}",
    ".nk-bo .lg{font:700 60px/1 var(--n-s);letter-spacing:-.02em}",
    ".nk-bo .lg.cs{stroke-dasharray:4 3;stroke-width:1.4;fill-opacity:0;animation:nk-cose 1.6s cubic-bezier(.5,0,.3,1) forwards}",
    "@keyframes nk-cose{0%{stroke-dashoffset:600;fill-opacity:0}70%{fill-opacity:0}100%{stroke-dashoffset:0;fill-opacity:1}}",
    ".nk-bo .nt{position:absolute;left:14px;top:14px;font:500 10.5px/1 var(--n-s);letter-spacing:.2em;text-transform:uppercase;color:var(--n-g)}",
    ".nk-bo label{display:block;font:500 11px/1 var(--n-s);letter-spacing:.2em;text-transform:uppercase;color:var(--n-g);margin:22px 0 10px}",
    ".nk-bo input{width:100%;height:54px;border-radius:16px;border:1.5px solid rgba(18,18,18,.15);background:#fff;padding:0 18px;font:500 18px/1 var(--n-s);color:var(--n-t);outline:none}",
    ".nk-bo input:focus{border-color:var(--n-t)}",
    ".nk-bo .cl{display:flex;flex-wrap:wrap;gap:9px}",
    ".nk-bo .cl button{all:unset;cursor:pointer;width:34px;height:34px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12);position:relative;transition:transform .2s}",
    ".nk-bo .cl button.on{box-shadow:inset 0 0 0 1px rgba(0,0,0,.12),0 0 0 2px #fff,0 0 0 3.5px var(--n-t);transform:scale(1.06)}",
    ".nk-bo .cn{font:400 13px/1 var(--n-s);color:var(--n-g);margin-top:10px}",
    ".nk-bo .ac{font:400 12.5px/1.55 var(--n-s);color:var(--n-g);margin-top:18px;padding:14px 16px;border-radius:14px;background:#fff}",
    ".nk-bo .bts{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px}",
    "@media(min-width:860px){.nk-bo .lay{grid-template-columns:1.1fr .9fr;gap:60px;align-items:center}}",
    /* líneas */
    ".nk-li{padding:60px 0 56px}",
    ".nk-li .hd{padding:0 20px}",
    ".nk-li .g{display:grid;grid-auto-flow:column;grid-auto-columns:76%;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:28px 20px 6px;scrollbar-width:none}",
    ".nk-li .g::-webkit-scrollbar{display:none}",
    ".nk-li a{position:relative;display:block;height:460px;border-radius:22px;overflow:hidden;scroll-snap-align:center;color:#fff;background:#ddd}",
    ".nk-li a figure{position:absolute;inset:0}",
    ".nk-li a:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 48%,rgba(0,0,0,.7))}",
    ".nk-li a div{position:absolute;left:18px;right:18px;bottom:18px;z-index:2}",
    ".nk-li a small{display:inline-block;font:500 10.5px/1 var(--n-s);letter-spacing:.16em;text-transform:uppercase;padding:7px 10px;border-radius:999px;background:rgba(255,255,255,.2);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}",
    ".nk-li a b{display:block;font:600 34px/1 var(--n-s);letter-spacing:-.03em;margin-top:12px}",
    ".nk-li a span{display:block;font:400 13px/1.45 var(--n-s);color:rgba(255,255,255,.85);margin-top:8px}",
    "@media(min-width:860px){.nk-li .g{grid-auto-flow:row;grid-template-columns:repeat(4,1fr);padding:36px 40px 0;max-width:1320px;margin:0 auto}.nk-li .hd{text-align:center}}",
    /* productos */
    ".nk-pr{padding:56px 20px;background:var(--n-h)}",
    ".nk-pr .tb{display:flex;gap:8px;margin-top:24px;overflow-x:auto;scrollbar-width:none}",
    ".nk-pr .tb button{all:unset;cursor:pointer;flex:0 0 auto;padding:12px 18px;border-radius:999px;border:1.5px solid rgba(18,18,18,.14);font:500 13px/1 var(--n-s);transition:background .3s,color .3s}",
    ".nk-pr .tb button.on{background:var(--n-t);border-color:var(--n-t);color:#fff}",
    ".nk-grid{display:grid;grid-template-columns:1fr 1fr;gap:22px 12px;margin-top:24px}",
    "@media(min-width:860px){.nk-grid{grid-template-columns:repeat(4,1fr);gap:36px 20px}}",
    ".nk-pc{display:block}",
    ".nk-pc .ft{position:relative;display:block;aspect-ratio:1;border-radius:18px;overflow:hidden;background:#ebe4d9}",
    ".nk-pc .ft img{width:100%;height:100%;object-fit:cover;transition:transform 1s cubic-bezier(.2,.7,.2,1)}",
    ".nk-pc:hover .ft img{transform:scale(1.06)}",
    ".nk-pc .tg{position:absolute;left:8px;top:8px;display:flex;flex-direction:column;gap:4px;align-items:flex-start}",
    ".nk-pc .tg i{font:600 10px/1 var(--n-s);letter-spacing:.06em;text-transform:uppercase;font-style:normal;background:#fff;color:var(--n-t);padding:6px 9px;border-radius:999px}",
    ".nk-pc .tg i.of{background:var(--n-t);color:#fff}",
    ".nk-pc .nm{display:block;font:500 14px/1.25 var(--n-s);margin-top:10px;min-height:36px;text-transform:capitalize}",
    ".nk-pc .pr{display:flex;align-items:baseline;gap:7px;flex-wrap:wrap;font:600 16px/1 var(--n-s);margin-top:6px;letter-spacing:-.01em}",
    ".nk-pc .pr s{font-size:12px;font-weight:400;color:#9a9189}",
    ".nk-pc .pr small{font-size:11px;font-weight:400;color:var(--n-g)}",
    ".nk-pc .cl{display:block;font:400 11.5px/1.35 var(--n-s);color:var(--n-g);margin-top:5px}",
    ".nk-sk{display:block;aspect-ratio:1;border-radius:18px;background:linear-gradient(100deg,#ebe4d9 40%,#f6f1ea 50%,#ebe4d9 60%);background-size:200% 100%;animation:nk-sk 1.3s linear infinite}",
    "@keyframes nk-sk{to{background-position:-200% 0}}",
    ".nk-pr .vm{display:flex;justify-content:center;margin-top:30px}",
    /* armá tu pedido */
    ".nk-kt{padding:60px 20px;background:var(--n-t);color:#fff}",
    ".nk-kt .et{color:rgba(255,255,255,.6)}",
    ".nk-kt p.ld{color:rgba(255,255,255,.7)}",
    ".nk-kt .lay{display:grid;gap:26px;margin-top:26px}",
    ".nk-kt figure{border-radius:22px;overflow:hidden;aspect-ratio:4/5;max-height:560px}",
    ".nk-kt .it{display:grid;grid-template-columns:52px 1fr auto;gap:12px;align-items:center;padding:12px 0;border-bottom:1px dashed rgba(255,255,255,.18)}",
    ".nk-kt .it img{width:52px;height:52px;border-radius:12px;object-fit:cover;background:#2a2a2a}",
    ".nk-kt .it b{display:block;font:500 14px/1.2 var(--n-s);text-transform:capitalize}",
    ".nk-kt .it small{display:block;font:400 12px/1.2 var(--n-s);color:rgba(255,255,255,.55);margin-top:4px}",
    ".nk-kt .st{display:flex;align-items:center;gap:2px;background:rgba(255,255,255,.08);border-radius:999px;padding:3px}",
    ".nk-kt .st button{all:unset;cursor:pointer;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center}",
    ".nk-kt .st button:active{background:rgba(255,255,255,.15)}",
    ".nk-kt .st span{min-width:28px;text-align:center;font:600 15px/1 var(--n-s);font-variant-numeric:tabular-nums}",
    ".nk-kt .sep{font:500 10.5px/1 var(--n-s);letter-spacing:.22em;text-transform:uppercase;color:rgba(255,255,255,.5);margin:20px 0 4px}",
    ".nk-kt .br{margin-top:18px}",
    ".nk-kt .br div{display:flex;justify-content:space-between;font:500 12.5px/1 var(--n-s);color:rgba(255,255,255,.75);margin:14px 0 8px}",
    ".nk-kt .br div b{color:#fff}",
    ".nk-kt .br i{display:block;height:8px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden}",
    ".nk-kt .br i u{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,var(--n-r),var(--n-a));transition:width .6s cubic-bezier(.2,.8,.2,1)}",
    ".nk-kt .br i u.ok{background:var(--n-a)}",
    ".nk-kt .to{margin-top:22px;padding:18px;border-radius:18px;background:rgba(255,255,255,.07)}",
    ".nk-kt .to div{display:flex;justify-content:space-between;align-items:baseline;font:400 13px/1.3 var(--n-s);color:rgba(255,255,255,.72);padding:4px 0}",
    ".nk-kt .to div b{font:600 24px/1 var(--n-s);color:#fff;letter-spacing:-.02em;font-variant-numeric:tabular-nums}",
    ".nk-kt .to div.tr b{font-size:17px;color:var(--n-a)}",
    ".nk-kt .to p{margin:10px 0 0;font:400 11.5px/1.5 var(--n-s);color:rgba(255,255,255,.5)}",
    ".nk-kt .ms{margin-top:14px;font:500 13.5px/1.45 var(--n-s);color:var(--n-r)}",
    ".nk-kt .ms.ok{color:var(--n-a)}",
    ".nk-kt .bts{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}",
    "@media(min-width:860px){.nk-kt .lay{grid-template-columns:.8fr 1.2fr;gap:56px;align-items:start}}",
    /* cómo comprar */
    ".nk-cc{padding:60px 20px;background:var(--n-b)}",
    ".nk-cc .lay{display:grid;gap:26px;margin-top:10px}",
    ".nk-cc figure{border-radius:22px;overflow:hidden;aspect-ratio:9/13;max-height:600px}",
    ".nk-cc ol{list-style:none;margin:26px 0 0;padding:0;position:relative}",
    ".nk-cc ol:before{content:'';position:absolute;left:21px;top:10px;bottom:10px;width:2px;background:repeating-linear-gradient(180deg,rgba(18,18,18,.25) 0 6px,transparent 6px 11px)}",
    ".nk-cc li{position:relative;display:grid;grid-template-columns:44px 1fr;gap:14px;padding:0 0 22px}",
    ".nk-cc li>span{position:relative;z-index:1;width:44px;height:44px;border-radius:50%;background:var(--n-h);display:flex;align-items:center;justify-content:center;font:600 15px/1 var(--n-s)}",
    ".nk-cc li:nth-child(2)>span{background:var(--n-r)}.nk-cc li:nth-child(3)>span{background:var(--n-a)}.nk-cc li:nth-child(4)>span{background:var(--n-l)}",
    ".nk-cc li b{display:block;font:600 17px/1.2 var(--n-s);letter-spacing:-.01em;padding-top:4px}",
    ".nk-cc li p{margin:6px 0 0;font:400 14px/1.6 var(--n-s);color:var(--n-g)}",
    "@media(min-width:860px){.nk-cc .lay{grid-template-columns:.75fr 1.25fr;gap:60px;align-items:center}}",
    /* por qué */
    ".nk-pq{padding:60px 20px;background:var(--n-h)}",
    ".nk-pq .g{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:28px}",
    ".nk-pq .c{background:#fff;border-radius:20px;padding:18px;display:flex;flex-direction:column;gap:10px;min-height:150px}",
    ".nk-pq .c svg{width:26px;height:26px}",
    ".nk-pq .c b{font:600 15.5px/1.2 var(--n-s);letter-spacing:-.01em}",
    ".nk-pq .c span{font:400 12.5px/1.5 var(--n-s);color:var(--n-g)}",
    ".nk-pq .c.gr{grid-column:span 2;background:var(--n-t);color:#fff;min-height:0}",
    ".nk-pq .c.gr span{color:rgba(255,255,255,.7)}",
    "@media(min-width:860px){.nk-pq .g{grid-template-columns:repeat(4,1fr)}}",
    /* clientes */
    ".nk-cl{padding:60px 20px;background:var(--n-b)}",
    ".nk-cl .g{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:26px}",
    ".nk-cl figure{position:relative;border-radius:20px;overflow:hidden;aspect-ratio:9/15}",
    ".nk-cl figcaption{position:absolute;left:0;right:0;bottom:0;padding:40px 14px 14px;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.72));color:#fff;font:400 12.5px/1.45 var(--n-s)}",
    ".nk-cl figcaption b{display:block;font:600 15px/1.2 var(--n-s);margin-bottom:4px}",
    ".nk-cl .qt{margin-top:22px;padding:22px;border-radius:20px;background:var(--n-h);font:400 italic 22px/1.35 var(--n-d)}",
    ".nk-cl .qt small{display:block;font:500 11px/1 var(--n-s);font-style:normal;letter-spacing:.2em;text-transform:uppercase;color:var(--n-g);margin-top:14px}",
    "@media(min-width:860px){.nk-cl .lay{display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:center}}",
    /* internacional */
    ".nk-in{position:relative;padding:64px 20px;background:var(--n-a);overflow:hidden}",
    ".nk-in .g{display:grid;gap:10px;margin-top:26px}",
    ".nk-in .g>div{display:grid;grid-template-columns:46px 1fr;gap:12px;align-items:center;background:rgba(255,255,255,.55);border-radius:18px;padding:14px}",
    ".nk-in .g span{width:46px;height:46px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font:600 14px/1 var(--n-s)}",
    ".nk-in .g b{display:block;font:600 15px/1.2 var(--n-s)}",
    ".nk-in .g p{margin:4px 0 0;font:400 13px/1.45 var(--n-s);color:#2d4b49}",
    ".nk-in .pg{margin-top:18px;font:500 13px/1.5 var(--n-s)}",
    ".nk-in .gl{position:absolute;right:-70px;top:-70px;width:240px;height:240px;border-radius:50%;border:2px dashed rgba(18,18,18,.18);animation:nk-gira 40s linear infinite}",
    "@keyframes nk-gira{to{transform:rotate(360deg)}}",
    "@media(min-width:860px){.nk-in .g{grid-template-columns:repeat(3,1fr)}}",
    /* preguntas */
    ".nk-fq{padding:60px 20px;background:var(--n-b)}",
    ".nk-fq .g{margin-top:24px;border-top:1px solid rgba(18,18,18,.1)}",
    ".nk-fq details{border-bottom:1px solid rgba(18,18,18,.1)}",
    ".nk-fq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:14px;padding:18px 0;font:500 15.5px/1.35 var(--n-s)}",
    ".nk-fq summary::-webkit-details-marker{display:none}",
    ".nk-fq summary i{flex:0 0 30px;height:30px;border-radius:50%;background:var(--n-h);display:flex;align-items:center;justify-content:center;transition:transform .3s,background .3s}",
    ".nk-fq details[open] summary i{transform:rotate(45deg);background:var(--n-r)}",
    ".nk-fq details p{margin:0 0 18px;font:400 14px/1.65 var(--n-s);color:var(--n-g)}",
    /* ig */
    ".nk-ig{padding:60px 20px;background:var(--n-h);text-align:center}",
    ".nk-ig .g{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:24px}",
    ".nk-ig .g a{aspect-ratio:9/14;border-radius:12px;overflow:hidden}",
    ".nk-ig .g img{width:100%;height:100%;object-fit:cover;transition:transform .8s}.nk-ig .g a:hover img{transform:scale(1.06)}",
    ".nk-ig .us{font:400 italic 20px/1 var(--n-d);color:var(--n-g);margin-top:10px}",
    /* fin */
    ".nk-fn{padding:14px}",
    ".nk-fn .cj{position:relative;height:74svh;min-height:500px;border-radius:26px;overflow:hidden;color:#fff;display:flex;align-items:flex-end;background:#d9d1c4}",
    ".nk-fn figure{position:absolute;inset:0}",
    ".nk-fn .cj:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.7))}",
    ".nk-fn .tx{position:relative;z-index:2;padding:0 22px 34px;width:100%;text-align:center}",
    ".nk-fn .lo{font:700 46px/1 var(--n-s);letter-spacing:-.04em}",
    ".nk-fn h2{font-size:clamp(32px,9vw,70px)}",
    ".nk-fn .bts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:22px}",
    /* visor de historias */
    ".nk-hv{position:fixed;inset:0;z-index:100002;background:rgba(10,10,10,.92);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .3s}",
    ".nk-hv.on{opacity:1}",
    ".nk-hv .cj{position:relative;width:min(94vw,430px);height:min(86svh,780px);border-radius:18px;background:#111;overflow:hidden;display:flex;flex-direction:column}",
    ".nk-hv .br{position:absolute;top:10px;left:10px;right:10px;z-index:3;display:flex;gap:4px}",
    ".nk-hv .br b{flex:1;height:2.5px;border-radius:2px;background:rgba(255,255,255,.3);overflow:hidden}",
    ".nk-hv .br b i{display:block;height:100%;width:0;background:#fff}",
    ".nk-hv .br b.ok i{width:100%}.nk-hv .br b.va i{animation:nk-hvb 6s linear forwards}",
    "@keyframes nk-hvb{to{width:100%}}",
    ".nk-hv .us{position:absolute;top:22px;left:12px;z-index:3;display:flex;align-items:center;gap:8px;font:500 12.5px/1 var(--n-s);color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.5)}",
    ".nk-hv .us img{width:30px;height:30px;border-radius:50%;object-fit:cover;transform:scale(1.1)}",
    ".nk-hv .cr{all:unset;cursor:pointer;position:absolute;top:18px;right:10px;z-index:4;color:#fff;padding:6px}",
    ".nk-hv .tp{position:absolute;top:60px;bottom:110px;width:40%;z-index:2}.nk-hv .tp.a{left:0}.nk-hv .tp.b{right:0}",
    ".nk-hv .sl{flex:1;position:relative;overflow:hidden}",
    ".nk-hv .sl img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}",
    ".nk-hv .sl .tx{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:70px 26px 30px;background:var(--n-h);color:var(--n-t)}",
    ".nk-hv .sl .tx small{font:500 11px/1 var(--n-s);letter-spacing:.24em;text-transform:uppercase;color:var(--n-g)}",
    ".nk-hv .sl .tx b{display:block;font:600 34px/1.02 var(--n-s);letter-spacing:-.035em;margin-top:14px}",
    ".nk-hv .sl .tx p{font:400 15px/1.6 var(--n-s);color:var(--n-g);margin:16px 0 0}",
    ".nk-hv .cj.cl .us{color:var(--n-t);text-shadow:none}.nk-hv .cj.cl .cr{color:var(--n-t)}.nk-hv .cj.cl .br b{background:rgba(0,0,0,.15)}.nk-hv .cj.cl .br b i{background:var(--n-t)}",
    ".nk-hv .pie{padding:14px 16px 18px;background:#111;color:#fff;display:flex;flex-direction:column;gap:12px}",
    ".nk-hv .pie p{margin:0;font:400 13px/1.5 var(--n-s);color:rgba(255,255,255,.8)}",
    ".nk-hv .pie .bt{height:46px}",
    /* intro: la puntada borda el logo y la toalla se dobla */
    ".nk-intro{position:fixed;inset:0;z-index:100001;perspective:1400px}",
    ".nk-intro .h{position:absolute;left:0;right:0;height:50.2%;background-color:#f6f2ec;background-image:radial-gradient(circle at 3px 3px,rgba(140,120,95,.16) 1.6px,transparent 2.2px),radial-gradient(circle at 8px 8px,rgba(255,255,255,.9) 1.6px,transparent 2.2px);background-size:10px 10px;transition:transform 1.05s cubic-bezier(.7,0,.25,1),filter 1.05s}",
    ".nk-intro .h.a{top:0;transform-origin:50% 0}.nk-intro .h.b{bottom:0;transform-origin:50% 100%}",
    ".nk-intro .h.a:after,.nk-intro .h.b:after{content:'';position:absolute;left:5%;right:5%;height:2px;background:repeating-linear-gradient(90deg,rgba(18,18,18,.22) 0 8px,transparent 8px 14px)}",
    ".nk-intro .h.a:after{bottom:16px}.nk-intro .h.b:after{top:16px}",
    ".nk-intro.fuera .h.a{transform:rotateX(92deg);filter:brightness(.8)}.nk-intro.fuera .h.b{transform:rotateX(-92deg);filter:brightness(.8)}",
    ".nk-intro .cn{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;transition:opacity .4s}",
    ".nk-intro.fuera .cn{opacity:0}",
    ".nk-intro svg{width:min(76vw,380px);height:auto;overflow:visible}",
    ".nk-intro svg text{font:700 120px/1 'Outfit',system-ui,sans-serif;letter-spacing:-4px;fill:#121212;fill-opacity:0;stroke:#121212;stroke-width:2.2;stroke-dasharray:7 5;stroke-dashoffset:900;animation:nk-ic 1.9s .25s cubic-bezier(.55,0,.35,1) forwards}",
    "@keyframes nk-ic{75%{fill-opacity:0}100%{stroke-dashoffset:0;fill-opacity:1}}",
    ".nk-intro .ag{position:absolute;width:10px;height:10px;border-radius:50%;background:var(--n-r);box-shadow:0 0 0 6px rgba(243,199,208,.35);offset-path:path('M-180,8 C-120,-40 -60,50 0,8 S120,-40 180,8');animation:nk-ag 1.9s .25s cubic-bezier(.55,0,.35,1) forwards;opacity:0}",
    "@keyframes nk-ag{0%{offset-distance:0;opacity:1}90%{opacity:1}100%{offset-distance:100%;opacity:0}}",
    ".nk-intro .tg{font:500 11px/1 var(--n-s);letter-spacing:.42em;text-transform:uppercase;color:#6b655e;opacity:0;animation:nk-ap .6s 1.7s forwards}",
    ".nk-intro .dc{display:flex;gap:8px;opacity:0;animation:nk-ap .5s 1.9s forwards}",
    ".nk-intro .dc i{width:10px;height:10px;border-radius:50%}",
    "@keyframes nk-ap{to{opacity:1}}",
    /* categoría */
    ".nk-cb{padding:12px 14px 4px}",
    ".nk-cb .cj{position:relative;height:270px;border-radius:22px;overflow:hidden;color:#fff;display:flex;align-items:flex-end;background:#ddd}",
    ".nk-cb .cj figure{position:absolute;inset:0}",
    ".nk-cb .cj:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.02),rgba(0,0,0,.66))}",
    ".nk-cb .cj div{position:relative;z-index:2;padding:0 18px 18px}",
    ".nk-cb .et{color:rgba(255,255,255,.8)}",
    ".nk-cb .cj b{display:block;font:600 38px/1 var(--n-s);letter-spacing:-.035em;margin-top:8px}",
    ".nk-cb .cj p{font:400 13.5px/1.5 var(--n-s);color:rgba(255,255,255,.88);margin:8px 0 0;max-width:420px}",
    ".nk-cb .ch{display:flex;gap:8px;overflow-x:auto;padding:14px 2px 2px;scrollbar-width:none}",
    ".nk-cb .ch::-webkit-scrollbar{display:none}",
    ".nk-cb .ch a{flex:0 0 auto;padding:11px 16px;border-radius:999px;border:1.5px solid rgba(18,18,18,.14);font:500 13px/1 var(--n-s)}",
    ".nk-cb .ch a.on{background:var(--n-t);border-color:var(--n-t);color:#fff}",
    ".nk-cb .mn{display:grid;grid-template-columns:34px 1fr;gap:10px;align-items:center;margin-top:12px;padding:12px 14px;border-radius:16px;background:var(--n-h);font:400 12.5px/1.45 var(--n-s);color:var(--n-g)}",
    ".nk-cb .mn b{color:var(--n-t);font-weight:600}",
    ".nk-cb .mn span.i{width:34px;height:34px;border-radius:50%;background:var(--n-r);display:flex;align-items:center;justify-content:center;color:var(--n-t)}",
    /* ficha */
    "body.nk-p .js-product-name{font-family:var(--n-s)!important;font-weight:600!important;font-size:30px!important;line-height:1.05!important;letter-spacing:-.03em!important;text-transform:capitalize}",
    "body.nk-p .js-addtocart{background:var(--n-t)!important;border-color:var(--n-t)!important;color:#fff!important;font-family:var(--n-s)!important;font-weight:500!important;font-size:15px!important;letter-spacing:.01em!important;text-transform:none!important;border-radius:999px!important;min-height:56px;transition:transform .2s,background .3s!important}",
    "body.nk-p .js-addtocart:active{transform:scale(.98)}",
    ".nk-fx{display:grid;gap:8px;margin:4px 0 20px}",
    ".nk-fx>div{display:grid;grid-template-columns:38px 1fr;gap:12px;align-items:center;padding:12px 14px;border-radius:16px;background:var(--n-h)}",
    ".nk-fx>div>span{width:38px;height:38px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center}",
    ".nk-fx>div:nth-child(1)>span{background:var(--n-r)}.nk-fx>div:nth-child(2)>span{background:var(--n-a)}.nk-fx>div:nth-child(3)>span{background:var(--n-l)}",
    ".nk-fx svg{width:20px;height:20px}",
    ".nk-fx b{display:block;font:600 14px/1.25 var(--n-s);color:var(--n-t)}",
    ".nk-fx small{display:block;font:400 12px/1.45 var(--n-s);color:var(--n-g);margin-top:2px}",
    ".nk-fx a{text-decoration:underline;text-underline-offset:3px}",
    ".nk-ds{border-radius:22px;background:var(--n-h);padding:22px 18px;margin:0 0 18px}",
    ".nk-ds .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-bottom:14px;border-bottom:2px dashed rgba(18,18,18,.14)}",
    ".nk-ds .hd span{font:500 11px/1 var(--n-s);letter-spacing:.24em;text-transform:uppercase;color:var(--n-g)}",
    ".nk-ds .hd i{font:700 18px/1 var(--n-s);font-style:normal;letter-spacing:-.03em}",
    ".nk-ds .bd{display:inline-flex;gap:8px;align-items:center;margin-top:16px;padding:9px 13px;border-radius:999px;background:var(--n-l);font:600 12px/1.3 var(--n-s)}",
    ".nk-ds h4{font:600 19px/1.2 var(--n-s);letter-spacing:-.02em;margin:20px 0 0}",
    ".nk-ds p{font:400 14px/1.7 var(--n-s);color:#4f4a44;margin:10px 0 0}",
    ".nk-ds ul{list-style:none;padding:0;margin:14px 0 0;display:grid;gap:8px}",
    ".nk-ds li{display:grid;grid-template-columns:24px 1fr;gap:10px;align-items:start;font:400 13.5px/1.5 var(--n-s);color:#4f4a44;background:#fff;border-radius:12px;padding:10px 12px}",
    ".nk-ds li span.i{width:24px;height:24px;border-radius:50%;background:var(--n-a);display:flex;align-items:center;justify-content:center}",
    "body.nk-dsok .product-description.user-content>*{display:none!important}",
    "body.nk-dsok .product-description.user-content>.nk-ds{display:block!important}",
    ".nk-px{padding:56px 20px;background:var(--n-h)}",
    ".nk-px .lay{display:grid;gap:22px;margin-top:24px}",
    ".nk-px figure{border-radius:22px;overflow:hidden;aspect-ratio:4/5}",
    ".nk-px .tt{font:500 11px/1 var(--n-s);letter-spacing:.22em;text-transform:uppercase;color:var(--n-g);margin-bottom:12px}",
    ".nk-px .sim .g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}",
    ".nk-px .sim a{display:block}",
    ".nk-px .sim img{aspect-ratio:1;width:100%;height:auto;object-fit:cover;border-radius:14px;background:#ebe4d9}",
    ".nk-px .sim b{display:block;font:500 12.5px/1.2 var(--n-s);margin-top:8px;text-transform:capitalize}",
    ".nk-px .sim i{display:block;font:600 13px/1 var(--n-s);font-style:normal;margin-top:5px}",
    ".nk-px .ej{margin-top:20px;border-radius:18px;background:#fff;padding:16px}",
    ".nk-px .ej b{display:block;font:600 15px/1.2 var(--n-s)}",
    ".nk-px .ej p{margin:6px 0 0;font:400 13px/1.55 var(--n-s);color:var(--n-g)}",
    "@media(min-width:860px){.nk-px .lay{grid-template-columns:.7fr 1.3fr;gap:50px;align-items:center}}",
    /* carrito */
    ".nk-cx{margin:16px 0;padding:18px 16px;border-radius:20px;background:var(--n-h)}",
    ".nk-cx .tt{font:500 11px/1 var(--n-s);letter-spacing:.22em;text-transform:uppercase;color:var(--n-g)}",
    ".nk-cx .br div{display:flex;justify-content:space-between;font:500 13px/1 var(--n-s);margin:14px 0 8px}",
    ".nk-cx .br i{display:block;height:8px;border-radius:99px;background:rgba(18,18,18,.08);overflow:hidden}",
    ".nk-cx .br i u{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--n-r),var(--n-a));transition:width .6s}",
    ".nk-cx .ms{margin-top:12px;font:400 13px/1.5 var(--n-s);color:#4f4a44}",
    ".nk-cx .ms b{font-weight:600;color:var(--n-t)}",
    ".nk-cx .g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}",
    ".nk-cx .g a{display:block}",
    ".nk-cx .g img{aspect-ratio:1;width:100%;height:auto;object-fit:cover;border-radius:12px;background:#ebe4d9}",
    ".nk-cx .g b{display:block;font:500 12px/1.2 var(--n-s);margin-top:6px;text-transform:capitalize}",
    ".nk-cx .g i{display:block;font:600 12.5px/1 var(--n-s);font-style:normal;margin-top:4px}",
    ".nk-cx .sp{height:1px;margin:18px 0 16px;background:repeating-linear-gradient(90deg,rgba(18,18,18,.2) 0 6px,transparent 6px 11px)}",
    "@media (prefers-reduced-motion:reduce){.nk-intro{display:none}.nkx .rv,.nkx .dp{opacity:1!important;transform:none!important}}"
  ].join('\n');

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tit(s) { return String(s).toLowerCase(); }
  function vid(n, extra) { return '<video data-auto muted playsinline loop preload="metadata" poster="' + M + n + '.jpg" ' + (extra || '') + '><source src="' + M + n + '.mp4" type="video/mp4"></video>'; }
  function img(n) { return '<img loading="lazy" src="' + M + n + '.jpg" alt="">'; }
  function pp() { return '<span class="pp rv"></span>'; }
  function revelar(root) {
    var els = $$('.rv,.dp', root);
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e, i) { if (e.classList.contains('dp')) e.style.transitionDelay = ((i % 4) * 0.1) + 's'; io.observe(e); });
  }
  function videosVisibles(root) {
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { var v = e.target; if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }, { threshold: .2 });
    $$('video[data-auto]', root).forEach(function (v) { io.observe(v); });
  }

  // ---------- productos en vivo ----------
  var cache = {};
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), vistos = {};
      return $$('.js-item-product', doc).map(function (it) {
        var a = $('a[href*="/productos/"]', it), vv = [];
        var dv = it.getAttribute('data-variants') || ((it.querySelector('[data-variants]') || { getAttribute: function () { return ''; } }).getAttribute('data-variants')); try { vv = JSON.parse(dv || '[]'); } catch (e) {}
        var disp = vv.filter(function (x) { return x.available; });
        var v = disp[0] || vv[0] || {};
        var src = v.image_url || '';
        if (!src) { var im = $('img', it); var ss = im ? (im.getAttribute('data-srcset') || im.getAttribute('srcset') || '') : ''; var m = ss.match(/(\/\/[^\s,]+?\.(?:webp|jpg|jpeg|png))/); src = m ? m[1] : ''; }
        if (src) src = (src.indexOf('//') === 0 ? 'https:' : '') + src.replace(/-\d+-\d+\.(webp|jpg|jpeg|png)$/, '-640-0.$1');
        var cols = {}; vv.forEach(function (x) { if (x.option0) cols[x.option0] = 1; });
        var nm = (($('.js-item-name', it) || {}).textContent || (a && a.getAttribute('title')) || '').trim();
        return { url: a ? a.getAttribute('href').split('?')[0] : '#', nombre: nm, img: src, precio: v.price_number || 0, antes: v.compare_at_price_number || 0, hay: disp.length > 0, colores: Object.keys(cols).length };
      }).filter(function (p) { if (!p.img || !p.nombre || !p.precio || vistos[p.url]) return false; vistos[p.url] = 1; return true; }).map(function (p) { if (p.antes <= p.precio) p.antes = 0; return p; });
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function esPad(n) { return /pads?\b/i.test(n); }
  function tarjeta(p) {
    var tg = (p.antes ? '<i class="of">' + Math.round((1 - p.precio / p.antes) * 100) + '% off</i>' : '') + (esPad(p.nombre) ? '<i>Logo en cinta de satén</i>' : '<i>Logo bordado</i>') + (!p.hay ? '<i>Sin stock</i>' : '');
    return '<a class="nk-pc dp" href="' + p.url + '"><span class="ft"><img loading="lazy" src="' + p.img + '" alt=""><span class="tg">' + tg + '</span></span>' +
      '<span class="nm">' + esc(tit(p.nombre)) + '</span><span class="pr">' + plata(p.precio) + (p.antes ? '<s>' + plata(p.antes) + '</s>' : '') + '<small>c/u</small></span>' +
      (p.colores > 1 ? '<span class="cl">' + p.colores + ' colores para elegir</span>' : '') + '</a>';
  }
  function llenar(gr, ruta, n) {
    gr.innerHTML = '<span class="nk-sk"></span><span class="nk-sk"></span><span class="nk-sk"></span><span class="nk-sk"></span>';
    traer(ruta).then(function (ps) {
      ps = ps.filter(function (p) { return p.hay; }).concat(ps.filter(function (p) { return !p.hay; })).slice(0, n || 8);
      if (!ps.length) { gr.innerHTML = ''; return; }
      gr.innerHTML = ps.map(tarjeta).join('');
      revelar(gr);
    });
  }

  // ---------- historias destacadas (de su Instagram) ----------
  var HL = {
    info: { n: 'Info', c: 'h-info', s: [
      { t: ['Cómo comprar', 'Pedido mínimo de 25 unidades', 'Combinás libremente vinchas, toallas, pareos, capitas, cofias, batas, mantas, campos y muñequeras. Los pads van aparte, desde 50 unidades.'] },
      { i: 'f02', p: '10% off pagando por transferencia o 3 cuotas sin interés.' },
      { t: ['Tu logo', 'Bordado o en cinta de satén', 'Los bordados llevan tu logo bordado en calidad premium. Los pads lo llevan estampado en una cinta de satén. Podés elegir hasta 3 colores por pedido.'] },
      { i: 'f08', p: 'Armá tu pedido mezclando productos y colores como prefieras.', b: ['Ver cómo comprar', '/como-comprar/'] }
    ] },
    vinchas: { n: 'Vinchas', c: 'h-vinchas', s: [
      { i: 'f12', p: 'Las vinchas NUKK, su producto estrella.' },
      { i: 'f10', p: 'Toalla elastizada premium que se adapta a cualquier tamaño de cabeza, sin abrojo.' },
      { i: 'f01', p: 'Antes de elegir las vinchas para tu consultorio, escuchá esto.', b: ['Ver vinchas', '/productos/vinchas-de-toalla-elastizada/'] }
    ] },
    clientes: { n: 'Clientes', c: 'h-clientes', s: [
      { i: 'f09', p: 'Gestos que abrazan. La Dra. Mechi Brown eligió NUKK para agasajar a sus pacientes con batas personalizadas.' },
      { i: 'f05', p: 'Gracias por ser parte. Detrás de cada pedido hay un equipo que ama lo que hace.', b: ['Ver productos', '/productos/'] }
    ] }
  };
  function abrirHL(k) {
    var H = HL[k], n = 0, tm;
    var el = h('<div class="nk-hv nkx"><div class="cj"><div class="br">' + H.s.map(function () { return '<b><i></i></b>'; }).join('') + '</div>' +
      '<div class="us"><img src="' + M + H.c + '.jpg" alt="">nukkoficial · ' + H.n + '</div><button class="cr" aria-label="Cerrar">' + ICO.x + '</button>' +
      '<div class="sl"></div><div class="pie"></div><span class="tp a"></span><span class="tp b"></span></div></div>');
    body.appendChild(el); requestAnimationFrame(function () { el.classList.add('on'); });
    function cerrar() { clearTimeout(tm); el.classList.remove('on'); setTimeout(function () { quitar(el); }, 300); }
    function ver(i) {
      if (i < 0) i = 0; if (i >= H.s.length) return cerrar();
      n = i; var s = H.s[i];
      $$('.br b', el).forEach(function (b, j) { b.className = j < i ? 'ok' : j === i ? 'va' : ''; });
      $('.cj', el).classList.toggle('cl', !!s.t);
      $('.sl', el).innerHTML = s.t ? '<div class="tx"><small>' + s.t[0] + '</small><b>' + s.t[1] + '</b><p>' + s.t[2] + '</p></div>' : '<img src="' + M + s.i + '.jpg" alt="">';
      $('.pie', el).innerHTML = (s.p ? '<p>' + s.p + '</p>' : '') + (s.b ? '<a class="bt bl" href="' + s.b[1] + '">' + s.b[0] + ' ' + ICO.fl + '</a>' : '');
      $('.pie', el).style.display = (s.p || s.b) ? '' : 'none';
      clearTimeout(tm); tm = setTimeout(function () { ver(n + 1); }, 6000);
    }
    $('.tp.a', el).onclick = function () { ver(n - 1); };
    $('.tp.b', el).onclick = function () { ver(n + 1); };
    $('.cr', el).onclick = cerrar;
    el.addEventListener('click', function (e) { if (e.target === el) cerrar(); });
    ver(0);
  }

  // ---------- bordado en vivo sobre la vincha ----------
  var COL = [['Blanco', '#f7f5f1', '#121212'], ['Negro', '#1b1b1b', '#f4f1ea'], ['Rosa', '#f2c2cc', '#121212'], ['Acquamarine', '#8fd3cd', '#121212'], ['Crema', '#efe3cc', '#121212'], ['Gris', '#a9a7a3', '#fff'], ['Chocolate', '#5a3a2a', '#f4f1ea'], ['Rojo', '#c6252f', '#fff'], ['Turquesa', '#2fb3b0', '#fff'], ['Fucsia', '#d63384', '#fff']];
  function bordado(sec) {
    var inp = $('input', sec), svg = $('svg.vn', sec), txt = $('.lg', svg), band = $('.bd', svg), sh = $('.sh', svg), cn = $('.cn', sec), t;
    function dibujar() {
      var v = (inp.value || 'tu logo').slice(0, 14);
      txt.textContent = v;
      var fs = v.length > 10 ? 44 : v.length > 7 ? 52 : 60; txt.style.fontSize = fs + 'px';
      txt.classList.remove('cs'); void txt.getBBox; txt.getBoundingClientRect(); txt.classList.add('cs');
    }
    function color(i) {
      var c = COL[i]; band.setAttribute('fill', c[1]); sh.setAttribute('fill', c[1]);
      txt.setAttribute('fill', c[2]); txt.setAttribute('stroke', c[2]);
      $$('.cl button', sec).forEach(function (b, j) { b.classList.toggle('on', j === i); });
      cn.textContent = 'Color de la vincha: ' + c[0];
      dibujar();
    }
    inp.addEventListener('input', function () { clearTimeout(t); t = setTimeout(dibujar, 250); });
    $$('.cl button', sec).forEach(function (b, i) { b.onclick = function () { color(i); }; });
    color(0);
  }

  // ---------- armá tu pedido (productos y precios en vivo) ----------
  var KIT = [
    ['vinchas-de-toalla-elastizada', 'Vinchas', 25], ['toallas-de-mano', 'Toallas de mano', 20], ['capitas-cosmetologicas', 'Capitas', 2], ['pareos', 'Pareos', 3], ['par-de-munequeras-cosmetologicas', 'Muñequeras', 0], ['cofias-quirurgicas-antisudor', 'Cofias', 0]
  ];
  var PADS = [['pads-desmaquillantes-standard', 'Pads Classic', 0], ['pads-desmaquillantes-premium', 'Pads Premium', 0]];
  function kit(sec) {
    var lista = $('.ls', sec);
    Promise.all([traer('/linea-bordados/'), traer('/linea-estampados-en-etiqueta/')]).then(function (r) {
      var todos = r[0].concat(r[1]), por = {};
      todos.forEach(function (p) { var s = p.url.replace(/\/$/, '').split('/').pop(); por[s] = p; });
      var filas = [];
      function fila(k, grupo) { var p = por[k[0]]; if (!p) return ''; filas.push({ p: p, q: k[2], g: grupo }); var i = filas.length - 1; return '<div class="it"><img src="' + p.img + '" alt="" loading="lazy"><div><b>' + k[1] + '</b><small>' + plata(p.precio) + ' c/u</small></div><div class="st" data-i="' + i + '"><button aria-label="Menos">' + ICO.menos + '</button><span>' + k[2] + '</span><button aria-label="Más">' + ICO.mas + '</button></div></div>'; }
      var html = '<div class="sep">Línea bordados</div>' + KIT.map(function (k) { return fila(k, 'b'); }).join('') + '<div class="sep">Pads desmaquillantes</div>' + PADS.map(function (k) { return fila(k, 'p'); }).join('');
      lista.innerHTML = html;
      function calc() {
        var ub = 0, up = 0, tot = 0;
        filas.forEach(function (f) { if (f.g === 'b') ub += f.q; else up += f.q; tot += f.q * f.p.precio; });
        $('.bb b', sec).textContent = ub + ' / 25'; $('.bb u', sec).style.width = Math.min(100, ub / 25 * 100) + '%'; $('.bb u', sec).classList.toggle('ok', ub >= 25);
        $('.bp b', sec).textContent = up + ' / 50'; $('.bp u', sec).style.width = Math.min(100, up / 50 * 100) + '%'; $('.bp u', sec).classList.toggle('ok', up >= 50);
        $('.tt b', sec).textContent = plata(tot); $('.tr b', sec).textContent = plata(tot * 0.9);
        var ms = $('.ms', sec), falta = [];
        if (ub > 0 && ub < 25) falta.push('te faltan ' + (25 - ub) + ' bordados');
        if (up > 0 && up < 50) falta.push('te faltan ' + (50 - up) + ' pads');
        ms.classList.toggle('ok', !falta.length && (ub || up));
        ms.textContent = !ub && !up ? 'Sumá productos para armar tu pedido.' : falta.length ? 'Para llegar al mínimo ' + falta.join(' y ') + '.' : 'Tu pedido ya llega al mínimo. Podés combinar hasta 3 colores.';
      }
      $$('.st', lista).forEach(function (st) {
        var f = filas[+st.getAttribute('data-i')], bs = $$('button', st), sp = $('span', st);
        var paso = f.g === 'p' ? 10 : 1;
        bs[0].onclick = function () { f.q = Math.max(0, f.q - paso); sp.textContent = f.q; calc(); };
        bs[1].onclick = function () { f.q = f.q + paso; sp.textContent = f.q; calc(); };
      });
      calc();
    });
  }

  // ---------- portada ----------
  var FAQ = [
    ['¿Cuál es la compra mínima?', 'Los productos bordados arrancan desde 25 unidades y se combinan libremente entre sí. Los pads desmaquillantes van desde 50 unidades. En los dos casos podés elegir hasta 3 colores por pedido.'],
    ['¿Los productos llevan mi logo?', 'Sí, todos se entregan con tu logo incluido. Vinchas, toallas, capitas, pareos, cofias, muñequeras y batas lo llevan bordado. Los pads lo llevan estampado en una cinta de satén.'],
    ['¿Qué es la matriz?', 'Antes de producir se hace la matriz de tu logo. En la primera compra tiene un costo único; si ya sos cliente y tu logo no cambió, no se vuelve a abonar. Te mandamos fotos de la prueba por WhatsApp para que la apruebes.'],
    ['¿Cuánto tarda la producción?', 'Después del anticipo del 50%, el tiempo estimado es de 20 a 25 días hábiles.'],
    ['¿Cómo pago?', 'Transferencia bancaria con 10% off o hasta 3 cuotas sin interés. Si retirás por las oficinas en Buenos Aires, también en efectivo.'],
    ['¿Envían a todo el país y al exterior?', 'Sí. En Argentina por Correo Argentino, con número de seguimiento. Al exterior por courier internacional, con pago por PayPal, Western Union o Remitly.']
  ];
  function portada() {
    var cont = $('.js-home-sections-container');
    if (!cont || $('.nk-home')) return;
    var tk = ['Compra mínima 25 unidades', 'Pads desde 50 unidades', '3 cuotas sin interés', '10% off por transferencia', 'Tu logo bordado incluido', 'Worldwide shipping'];
    var tkh = tk.map(function (x) { return '<span>' + x + '</span>'; }).join('');
    var html =
      '<section class="nk-home nkx">' +
      '<div class="nk-hero"><div class="cj"><video data-auto autoplay muted playsinline loop preload="auto" poster="' + M + 'm01.jpg"><source src="' + M + 'm01.mp4" type="video/mp4"></video>' +
        '<div class="tx"><span class="sl"><i></i>Textiles premium para estética y dermatología</span>' +
        '<h1><span><b>Tu logo,</b></span><span><b>bordado en</b></span><span><b><em>cada detalle</em></b></span></h1>' +
        '<p>Vinchas, toallas, pareos, batas y pads personalizados para tu centro de estética, spa o consultorio.</p>' +
        '<div class="bts"><a class="bt bl" href="/productos/">Ver productos</a><a class="bt ln" href="/como-comprar/">Cómo comprar</a></div></div></div>' +
        '<div class="dt"><div><b>+18</b>años de trayectoria</div><div><b>25</b>unidades de compra mínima</div><div><b>52,5 mil</b>seguidores en Instagram</div></div></div>' +
      '<div class="nk-tk"><div>' + tkh + tkh + '</div></div>' +
      '<div class="nk-hl"><div class="g">' + ['info', 'vinchas', 'clientes'].map(function (k) { return '<button type="button" data-hl="' + k + '"><i><span><img src="' + M + HL[k].c + '.jpg" alt=""></span></i>' + HL[k].n + '</button>'; }).join('') + '</div>' +
        '<p>Tocá las historias para ver cómo comprar, las vinchas y a quienes ya eligen NUKK.</p></div>' +
      '<div class="nk-bo"><div class="wr lay"><div class="pv dp"><span class="nt">Vista ilustrativa</span>' +
        '<svg class="vn" viewBox="0 0 400 220"><defs><pattern id="nk-rizo" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.7" fill="rgba(0,0,0,.07)"/><circle cx="1" cy="1" r="1" fill="rgba(255,255,255,.35)"/></pattern></defs>' +
          '<path class="sh" d="M18 118 C 60 40, 340 40, 382 118 L 382 150 C 340 80, 60 80, 18 150 Z" opacity=".55"/>' +
          '<path class="bd" d="M18 92 C 60 14, 340 14, 382 92 L 382 160 C 340 82, 60 82, 18 160 Z"/>' +
          '<path d="M18 92 C 60 14, 340 14, 382 92 L 382 160 C 340 82, 60 82, 18 160 Z" fill="url(#nk-rizo)"/>' +
          '<path d="M24 100 C 64 26, 336 26, 376 100" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="1.4" stroke-dasharray="5 4"/>' +
          '<path d="M24 152 C 64 76, 336 76, 376 152" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="1.4" stroke-dasharray="5 4"/>' +
          '<text class="lg" x="200" y="96" text-anchor="middle" dominant-baseline="middle">tu logo</text></svg></div>' +
        '<div><span class="et rv">Probalo con tu marca</span><h2 class="rv">Así se ve <em>tu logo</em></h2>' + pp() +
          '<p class="ld rv">Escribí el nombre de tu centro y elegí el color de la vincha. Cada pieza NUKK lleva tu logo bordado en calidad premium.</p>' +
          '<label for="nk-marca">Tu marca</label><input id="nk-marca" maxlength="14" placeholder="tu logo" autocomplete="off">' +
          '<label>Color de la vincha</label><div class="cl">' + COL.map(function (c) { return '<button type="button" aria-label="' + c[0] + '" style="background:' + c[1] + '"></button>'; }).join('') + '</div><div class="cn"></div>' +
          '<div class="ac">Antes de producir se arma la matriz con tu logo real y te mandamos fotos de la prueba por WhatsApp para que la apruebes.</div>' +
          '<div class="bts"><a class="bt ng" href="/productos/vinchas-de-toalla-elastizada/">Elegir vinchas ' + ICO.fl + '</a></div></div></div></div>' +
      '<div class="nk-li"><div class="hd"><span class="et rv">Nuestras líneas</span><h2 class="rv">Todo para <em>tu espacio</em></h2>' + pp() + '</div><div class="g">' +
        '<a href="/productos/vinchas-de-toalla-elastizada/" class="dp"><figure>' + vid('m02') + '</figure><div><small>Producto estrella</small><b>Vinchas</b><span>Toalla elastizada premium de fabricación propia.</span></div></a>' +
        '<a href="/linea-bordados/" class="dp"><figure>' + vid('m03') + '</figure><div><small>Línea bordados</small><b>Pareos y batas</b><span>Pareos, capitas, batas, mantas y campos con tu logo.</span></div></a>' +
        '<a href="/linea-estampados-en-etiqueta/" class="dp"><figure>' + vid('m04') + '</figure><div><small>Cinta de satén</small><b>Pads</b><span>Desmaquillantes reutilizables con tu logo estampado.</span></div></a>' +
        '<a href="/outlet-241ko/" class="dp"><figure>' + vid('m10') + '</figure><div><small>Oportunidades</small><b>Outlet</b><span>Vinchas, toallas, capitas y pareos a mitad de precio.</span></div></a>' +
      '</div></div>' +
      '<div class="nk-pr"><div class="wr"><span class="et rv">Catálogo</span><h2 class="rv">Elegí tus <em>textiles</em></h2>' + pp() +
        '<div class="tb"><button class="on" data-r="/linea-bordados/">Línea bordados</button><button data-r="/linea-estampados-en-etiqueta/">Pads</button><button data-r="/outlet-241ko/">Outlet</button></div>' +
        '<div class="nk-grid"></div><div class="vm"><a class="bt ng" href="/productos/">Ver todos los productos ' + ICO.fl + '</a></div></div></div>' +
      '<div class="nk-kt"><div class="wr"><span class="et rv">Armá tu pedido</span><h2 class="rv">Combiná como <em>quieras</em></h2>' + pp() +
        '<p class="ld rv">Sumá productos y mirá en el momento cuántas unidades llevás y cuánto te queda con transferencia. Arrancamos con uno de los kits de ejemplo de NUKK.</p>' +
        '<div class="lay"><figure class="dp">' + vid('m06') + '</figure><div>' +
          '<div class="ls"><span class="nk-sk" style="aspect-ratio:5/1;border-radius:12px;opacity:.15"></span></div>' +
          '<div class="br bb"><div>Bordados <b>0 / 25</b></div><i><u></u></i></div><div class="br bp"><div>Pads <b>0 / 50</b></div><i><u></u></i></div>' +
          '<div class="to"><div class="tt">Total de lista <b>$0</b></div><div class="tr">Con 10% off por transferencia <b>$0</b></div><p>Precios por unidad de la tienda. Los productos con descuento por cantidad lo aplican al agregarlos y la matriz se abona una sola vez en la primera compra.</p></div>' +
          '<div class="ms"></div><div class="bts"><a class="bt bl" href="/linea-bordados/">Empezar mi pedido ' + ICO.fl + '</a><a class="bt ln" href="/como-comprar/">Ver ejemplos de kits</a></div>' +
        '</div></div></div></div>' +
      '<div class="nk-cc"><div class="wr lay"><figure class="dp">' + vid('m12') + '</figure><div><span class="et rv">Cómo comprar</span><h2 class="rv">Así de <em>simple</em></h2>' + pp() +
        '<ol><li class="rv"><span>1</span><div><b>Armás tu pedido</b><p>Elegís productos y colores desde el catálogo, con un mínimo de 25 unidades combinables.</p></div></li>' +
        '<li class="rv"><span>2</span><div><b>Confirmás con el 50%</b><p>Con el anticipo te contactamos por WhatsApp para revisar juntos los detalles del diseño.</p></div></li>' +
        '<li class="rv"><span>3</span><div><b>Aprobás la prueba</b><p>Hacemos la matriz de tu logo y te mandamos fotos de cómo queda aplicado. Nada se produce sin tu OK.</p></div></li>' +
        '<li class="rv"><span>4</span><div><b>Producimos y enviamos</b><p>En 20 a 25 días hábiles, por Correo Argentino con seguimiento o con retiro en Buenos Aires.</p></div></li></ol>' +
        '<a class="bt ng rv" href="/preguntas-frecuentes/">Preguntas frecuentes ' + ICO.fl + '</a></div></div></div>' +
      '<div class="nk-pq"><div class="wr"><span class="et rv">Por qué NUKK</span><h2 class="rv">Calidad que se <em>nota</em></h2>' + pp() + '<div class="g">' +
        '<div class="c dp">' + ICO.aguja + '<b>Logo bordado incluido</b><span>El precio de cada producto ya incluye tu logo en calidad premium.</span></div>' +
        '<div class="c dp">' + ICO.estrella + '<b>Fabricación propia</b><span>Toalla elastizada premium hecha por NUKK.</span></div>' +
        '<div class="c dp">' + ICO.gota + '<b>Hipoalergénicas</b><span>Reutilizables y resistentes a múltiples lavados.</span></div>' +
        '<div class="c dp">' + ICO.hoja + '<b>Cuidan el ambiente</b><span>Textiles que se usan una y otra vez.</span></div>' +
        '<div class="c gr dp"><b>Sin abrojo, para siempre</b><span>A diferencia de las vinchas con abrojo, las VINCHAS NUKK se adaptan a cualquier tamaño de cabeza y se mantienen en excelentes condiciones durante años sin perder su suavidad.</span></div>' +
      '</div></div></div>' +
      '<div class="nk-cl"><div class="wr lay"><div><span class="et rv">Clientes</span><h2 class="rv">Regalos que <em>dejan huella</em></h2>' + pp() +
        '<p class="ld rv">Cuando una paciente se lleva algo con tu logo, tu marca la acompaña todos los días en su rutina.</p>' +
        '<div class="qt rv">Hay profesionales que saben cómo hacer sentir especiales a sus pacientes.<small>Batas personalizadas para la Dra. Mechi Brown</small></div></div>' +
        '<div class="g"><figure class="dp">' + vid('m05') + '<figcaption><b>Batas bordadas</b>Con el logo de la Dra. Mechi Brown.</figcaption></figure><figure class="dp">' + vid('m08') + '<figcaption><b>El equipo NUKK</b>Detrás de cada pedido y cada entrega.</figcaption></figure></div></div></div>' +
      '<div class="nk-in"><span class="gl"></span><div class="wr"><span class="et rv">Nukk internacional</span><h2 class="rv">Worldwide <em>shipping</em></h2>' + pp() +
        '<p class="ld rv" style="color:#2d4b49">Textiles personalizados para estética, skincare, dermatología, spas, hoteles y marcas de todo el mundo.</p><div class="g">' +
        '<div class="dp"><span>01</span><div><b>Elegí tus productos</b><p>Armá tu carrito como necesites.</p></div></div>' +
        '<div class="dp"><span>02</span><div><b>Envianos tu logo</b><p>Te mostramos la muestra para tu aprobación.</p></div></div>' +
        '<div class="dp"><span>03</span><div><b>Recibí tu pedido</b><p>Coordinamos pago, producción y courier internacional.</p></div></div></div>' +
        '<p class="pg rv">Pagos por PayPal, Western Union o Remitly.</p><a class="bt ng rv" href="/nukk-internacional/" style="margin-top:14px">Comprar desde el exterior ' + ICO.fl + '</a></div></div>' +
      '<div class="nk-fq"><div class="wr"><span class="et rv">Dudas</span><h2 class="rv">Preguntas <em>frecuentes</em></h2>' + pp() + '<div class="g">' +
        FAQ.map(function (f) { return '<details class="rv"><summary>' + f[0] + '<i>' + ICO.mas + '</i></summary><p>' + f[1] + '</p></details>'; }).join('') + '</div></div></div>' +
      '<div class="nk-ig"><span class="et rv">Instagram</span><h2 class="rv">Seguinos en <em>@nukkoficial</em></h2><p class="us rv">52,5 mil profesionales ya nos siguen</p><div class="g">' +
        ['f06', 'f12', 'f10', 'f09', 'f01', 'f08'].map(function (f) { return '<a class="dp" href="' + IG + '" target="_blank" rel="noopener">' + img(f) + '</a>'; }).join('') + '</div></div>' +
      '<div class="nk-fn"><div class="cj"><figure>' + vid('m11') + '</figure><div class="tx"><div class="lo rv">nukk.</div><h2 class="rv">Tu marca, en <em>cada rutina</em></h2><div class="bts rv"><a class="bt bl" href="/productos/">Ver productos ' + ICO.fl + '</a></div></div></div></div>' +
      '</section>';
    var sec = h(html);
    cont.insertBefore(sec, cont.firstChild);
    var gr = $('.nk-pr .nk-grid', sec);
    llenar(gr, '/linea-bordados/');
    $$('.nk-pr .tb button', sec).forEach(function (b) {
      b.onclick = function () { $$('.nk-pr .tb button', sec).forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); llenar(gr, b.getAttribute('data-r')); };
    });
    $$('.nk-hl button', sec).forEach(function (b) { b.onclick = function () { abrirHL(b.getAttribute('data-hl')); }; });
    bordado($('.nk-bo', sec));
    kit($('.nk-kt', sec));
    revelar(sec); videosVisibles(sec);
  }

  // ---------- categoría ----------
  var CATS = [
    [/^\/linea-bordados/, 'Línea bordados', 'Bordados', 'Vinchas, toallas, capitas, pareos, cofias, batas, mantas y campos con tu logo bordado.', 'm03'],
    [/^\/linea-estampados/, 'Cinta de satén', 'Pads', 'Pads desmaquillantes reutilizables con tu logo estampado en una cinta de satén.', 'm04'],
    [/^\/outlet/, 'Oportunidades', 'Outlet', 'Productos seleccionados a mitad de precio.', 'm10'],
    [/./, 'Catálogo', 'Productos', 'Textiles premium para estética y dermatología, con tu logo.', 'm01']
  ];
  var CHIPS = [['Todos', '/productos/'], ['Bordados', '/linea-bordados/'], ['Pads', '/linea-estampados-en-etiqueta/'], ['Outlet', '/outlet-241ko/']];
  function categoria() {
    if ($('.nk-cb')) return;
    var ref = $('.js-category-controls') || $('.js-category-body');
    if (!ref) return;
    var r = location.pathname, c = CATS[CATS.length - 1];
    for (var i = 0; i < CATS.length; i++) if (CATS[i][0].test(r)) { c = CATS[i]; break; }
    var pads = /estampados/.test(r);
    var b = h('<div class="nkx nk-cb"><div class="cj dp"><figure>' + img(c[4]) + '</figure><div><span class="et">' + c[1] + '</span><b>' + c[2] + '</b><p>' + c[3] + '</p></div></div>' +
      '<div class="ch">' + CHIPS.map(function (x) { return '<a href="' + x[1] + '"' + (r.indexOf(x[1].replace(/\/$/, '')) === 0 ? ' class="on"' : '') + '>' + x[0] + '</a>'; }).join('') + '</div>' +
      '<div class="mn"><span class="i">' + ICO.caja + '</span><span><b>' + (pads ? 'Compra mínima 50 pads' : 'Compra mínima 25 unidades combinables') + '</b>, hasta 3 colores por pedido. 10% off por transferencia o 3 cuotas sin interés.</span></div></div>');
    ref.parentNode.insertBefore(b, ref);
    revelar(b);
  }

  // ---------- ficha ----------
  function descripcion() {
    var uc = $('.product-description.user-content'); if (!uc || $('.nk-ds', uc)) return;
    var kids = $$(':scope > *', uc); if (!kids.length) return;
    var badge = '', out = [];
    kids.forEach(function (k) {
      var tx = k.textContent.replace(/\s+/g, ' ').trim(); if (!tx) return;
      if (k.tagName === 'UL' || k.tagName === 'OL') {
        var lis = $$('li', k).map(function (li) { return li.textContent.replace(/\s+/g, ' ').trim(); }).filter(Boolean);
        if (lis.length) out.push('<ul>' + lis.map(function (x) { return '<li><span class="i">' + ICO.ok + '</span><span>' + esc(x) + '</span></li>'; }).join('') + '</ul>');
        return;
      }
      if (/^\(.*\)$/.test(tx)) { badge = tx.replace(/^\(|\)$/g, ''); return; }
      var soloNegrita = k.querySelector('strong,b') && k.querySelector('strong,b').textContent.trim() === tx && tx.length < 90;
      out.push(soloNegrita ? '<h4>' + esc(tx) + '</h4>' : '<p>' + esc(tx) + '</p>');
    });
    if (!out.length) return;
    var b = badge ? badge.charAt(0) + badge.slice(1).toLowerCase() : '';
    uc.insertBefore(h('<div class="nkx nk-ds"><div class="hd"><span>Ficha del producto</span><i>nukk.</i></div>' + (b ? '<span class="bd">' + ICO.aguja.replace('width="22" height="22"', 'width="16" height="16"') + esc(b) + '</span>' : '') + out.join('') + '</div>'), uc.firstChild);
    body.classList.add('nk-dsok');
  }
  function ficha() {
    var nmEl = $('.js-product-name') || $('h1');
    if (!nmEl || $('.nk-px')) return;
    var nombre = nmEl.textContent.trim(), pad = esPad(nombre);
    var add = $('#product_form .js-addtocart') || $('.js-addtocart');
    body.classList.add('nk-p');
    if (add && !$('.nk-fx')) {
      var fx = '<div class="nkx nk-fx">' +
        '<div><span>' + ICO.aguja + '</span><div><b>' + (pad ? 'Tu logo estampado en cinta de satén' : 'Tu logo bordado incluido en el precio') + '</b><small>Te mandamos fotos de la prueba por WhatsApp antes de producir.</small></div></div>' +
        '<div><span>' + ICO.caja + '</span><div><b>' + (pad ? 'Compra mínima 50 pads' : 'Compra mínima 25 unidades') + '</b><small>' + (pad ? 'Combinables hasta en 3 colores.' : 'Combinables con todos los productos bordados, hasta 3 colores.') + ' <a href="/como-comprar/">Ver ejemplos</a></small></div></div>' +
        '<div><span>' + ICO.banco + '</span><div><b>10% off por transferencia</b><small>O hasta 3 cuotas sin interés.</small></div></div>' +
        '<div><span>' + ICO.reloj + '</span><div><b>Producción en 20 a 25 días hábiles</b><small>Envíos a todo el país por Correo Argentino y al exterior por courier.</small></div></div></div>';
      var form = add.closest('form') || add.parentNode;
      form.parentNode.insertBefore(h(fx), form);
    }
    descripcion();
    var ruta = pad ? '/linea-bordados/' : '/linea-estampados-en-etiqueta/';
    var bloque = h('<section class="nkx nk-px"><div class="wr"><span class="et rv">Completá tu kit</span><h2 class="rv">Sumale <em>' + (pad ? 'bordados' : 'pads') + '</em></h2>' + pp() +
      '<div class="lay"><figure class="dp">' + vid('m09') + '</figure><div>' +
        '<div class="sim rv"><div class="tt">' + (pad ? 'Línea bordados' : 'Pads desmaquillantes con tu logo') + '</div><div class="g"><span class="nk-sk"></span><span class="nk-sk"></span><span class="nk-sk"></span></div></div>' +
        '<div class="ej rv"><b>Ejemplo de kit combinado</b><p>25 vinchas, 25 toallas de mano y 50 pads: 50 productos bordados más 50 pads con cinta de satén.</p></div>' +
      '</div></div></div></section>');
    var ref = $('[data-store="related-products"]');
    if (ref && ref.parentNode) ref.parentNode.insertBefore(bloque, ref); else { var f = $('footer'); if (f) f.parentNode.insertBefore(bloque, f); }
    traer(ruta).then(function (ps) {
      var sel = ps.filter(function (p) { return p.hay && p.nombre !== nombre && !/outlet/i.test(p.nombre); }).slice(0, 3);
      var g = $('.sim .g', bloque);
      if (!sel.length) return quitar($('.sim', bloque));
      g.innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(tit(p.nombre)) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('');
    });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito (página /comprar/) ----------
  function tip() {
    var lista = $('#shoppingCartPage .js-ajax-cart-list') || $('.js-ajax-cart-list');
    if (!lista) return;
    var viejo = $('.nk-cx'), items = $$('.js-cart-item', lista);
    if (!items.length) { quitar(viejo); return; }
    var ub = 0, up = 0, nombres = '';
    items.forEach(function (it) {
      var q = $('.js-cart-quantity-input', it), n = it.textContent.replace(/\s+/g, ' ');
      var c = q ? parseInt(q.value, 10) || 0 : 1; nombres += ' ' + n.toUpperCase();
      if (esPad(n)) up += c; else ub += c;
    });
    var firma = ub + '|' + up + '|' + items.length;
    if (viejo && viejo.getAttribute('data-f') === firma) return;
    quitar(viejo);
    var msg = [];
    if (ub) msg.push(ub >= 25 ? 'Tus bordados ya llegan al mínimo.' : 'Te faltan <b>' + (25 - ub) + ' bordados</b> para el mínimo de 25.');
    if (up) msg.push(up >= 50 ? 'Tus pads ya llegan al mínimo.' : 'Te faltan <b>' + (50 - up) + ' pads</b> para el mínimo de 50.');
    var cx = h('<div class="nkx nk-cx"><div class="tt">Tu pedido mayorista</div>' +
      (ub ? '<div class="br"><div><span>Bordados</span><b>' + ub + ' / 25</b></div><i><u style="width:' + Math.min(100, ub / 25 * 100) + '%"></u></i></div>' : '') +
      (up ? '<div class="br"><div><span>Pads</span><b>' + up + ' / 50</b></div><i><u style="width:' + Math.min(100, up / 50 * 100) + '%"></u></i></div>' : '') +
      '<div class="ms">' + msg.join(' ') + ' Podés combinar hasta 3 colores y pagar con 10% off por transferencia.</div>' +
      '<div class="sp"></div><div class="tt">Sumá a tu pedido</div><div class="g"></div></div>');
    cx.setAttribute('data-f', firma);
    lista.insertAdjacentElement('afterend', cx);
    traer(up && !ub ? '/linea-bordados/' : '/linea-bordados/').then(function (ps) {
      var todos = ps;
      return traer('/linea-estampados-en-etiqueta/').then(function (pp2) { return todos.concat(pp2); });
    }).then(function (ps) {
      var sel = ps.filter(function (p) { return p.hay && !/outlet/i.test(p.nombre) && nombres.indexOf(p.nombre.toUpperCase()) < 0; }).slice(0, 3);
      if (!sel.length) return;
      $('.g', cx).innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(tit(p.nombre)) + '</b><i>' + plata(p.precio) + ' c/u</i></a>'; }).join('');
    });
  }
  function carrito() {
    var l = $('.js-ajax-cart-list');
    if (l && 'MutationObserver' in window) new MutationObserver(function () { setTimeout(tip, 400); }).observe(l, { childList: true, subtree: true, attributes: true, attributeFilter: ['value'] });
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.js-ajax-cart-list')) setTimeout(tip, 900); });
    tip();
    setInterval(tip, 1500);
  }

  // ---------- intro: la puntada borda el logo y la toalla se dobla ----------
  function intro() {
    var ss; try { ss = window.sessionStorage; } catch (e) { return; }
    if (T !== 'home' || ss.getItem('nkIntro')) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    ss.setItem('nkIntro', '1');
    var el = h('<div class="nk-intro nkx"><div class="h a"></div><div class="h b"></div><div class="cn">' +
      '<div style="position:relative"><svg viewBox="-200 -70 400 140"><text x="0" y="8" text-anchor="middle" dominant-baseline="middle">nukk.</text></svg><span class="ag" style="left:50%;top:50%"></span></div>' +
      '<div class="tg">Textiles premium</div><div class="dc"><i style="background:#f3c7d0"></i><i style="background:#9ad7d2"></i><i style="background:#d2c5ea"></i><i style="background:#121212"></i></div></div></div>');
    body.appendChild(el);
    var fuera = function () { el.classList.add('fuera'); setTimeout(function () { quitar(el); }, 1150); };
    var t = setTimeout(fuera, 3100);
    el.addEventListener('click', function () { clearTimeout(t); fuera(); });
  }
  function firma() {
    if (window.__nvxFirma || $('script[src*="nevux.ar/firma.js"]')) return;
    var sc = document.createElement('script'); sc.src = 'https://nevux.ar/firma.js'; sc.defer = true; document.head.appendChild(sc);
  }
  function iniciar() {
    if (!$('#nk-css')) { var st = document.createElement('style'); st.id = 'nk-css'; st.textContent = css; document.head.appendChild(st); }
    intro();
    if (T === 'home') portada();
    if (T === 'category' || T === 'search' || T === 'products') categoria();
    if (T === 'product') ficha();
    if (T === 'cart') carrito();
    firma();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
