/* Nevux · Ambos Guernica (guernicaargentina.com.ar · Tiendanube, plantilla Baires)
   Estilo "guardia": blanco clínico, marino y celeste acero con la firma roja de la marca.
   Al entrar, un electro dibuja el latido que se convierte en la firma Guernica y la cortina del box se corre.
   Los títulos llevan un pulso que se dibuja solo y las piezas entran como una chaqueta que se cuelga en la percha.
   Reels y fotos de @guernicaindumentaria; productos, precios y textos de la propia tienda. */
(function () {
  if (window.__nvxGuernica) return;
  window.__nvxGuernica = 1;

  var M = 'https://nevux.ar/clientes/guernica/';
  var IG = 'https://www.instagram.com/guernicaindumentaria/';
  var WA = 'https://wa.me/5493412251111';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    fl: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
    ok: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    banco: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9 12 4l9 5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18"/></svg>',
    tarjeta: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/></svg>',
    camion: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 6h11v10H2zM13 9h4l3 3v4h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/></svg>',
    cambio: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 9a8 8 0 0 1 14-3l2 2M20 4v4h-4M20 15a8 8 0 0 1-14 3l-2-2M4 20v-4h4"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    regla: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 16 16 3l5 5L8 21zM7 12l2 2M10 9l2 2M13 6l2 2"/></svg>',
    tela: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 3 3 6l2 5 2-1v11h10V10l2 1 2-5-5-3c0 2-1.8 3.5-4 3.5S8 5 8 3Z"/></svg>',
    regalo: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7S10.5 3 8 3.5 7 7 12 7Zm0 0s1.5-4 4-3.5S17 7 12 7Z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.1.6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z"/></svg>',
    mas: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };
  // latido del electro (se usa en la intro y bajo los títulos)
  var ECG = 'M0 20h46l6-9 6 18 7-27 7 34 6-16h22l4-5 4 5h92';

  var css = [
    "@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Yellowtail&display=swap');",
    ":root{--g-m:#13214a;--g-m2:#1f3266;--g-c:#6f9fba;--g-c2:#dcebf3;--g-r:#c8232c;--g-b:#fff;--g-h:#f2f5f8;--g-g:#5d6b80;--g-s:'Plus Jakarta Sans',system-ui,sans-serif;--g-f:'Yellowtail',cursive}",
    ".gnx,.gnx *{box-sizing:border-box}",
    ".gnx{font-family:var(--g-s);color:var(--g-m);-webkit-font-smoothing:antialiased}",
    ".gnx img,.gnx video{display:block;max-width:100%}",
    ".gnx figure{margin:0}",
    ".gnx video,.gnx figure img{width:100%;height:100%;object-fit:cover}",
    ".gnx video{background:#d9e4ec}",
    ".gnx a{color:inherit;text-decoration:none}",
    ".gnx .wr{max-width:1180px;margin:0 auto}",
    ".gnx .et{display:inline-flex;align-items:center;gap:8px;font:700 11px/1 var(--g-s);letter-spacing:.22em;text-transform:uppercase;color:var(--g-c)}",
    ".gnx .et:before{content:'';width:8px;height:8px;border-radius:50%;background:var(--g-r);box-shadow:0 0 0 4px rgba(200,35,44,.14)}",
    ".gnx h2{font:800 clamp(32px,9vw,68px)/1 var(--g-s);letter-spacing:-.04em;margin:14px 0 0}",
    ".gnx h2 em,.gnx h1 em{font:400 1.12em/.9 var(--g-f);letter-spacing:0;color:var(--g-r);padding-right:.08em}",
    /* pulso que se dibuja bajo los títulos */
    ".gnx .pl{display:block;width:150px;height:30px;margin-top:10px;color:var(--g-c)}",
    ".gnx .pl path{fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:320;stroke-dashoffset:320;transition:stroke-dashoffset 1.8s cubic-bezier(.6,0,.2,1) .2s}",
    ".gnx .pl.in path{stroke-dashoffset:0}",
    ".gnx p.ld{font:400 15.5px/1.65 var(--g-s);color:var(--g-g);margin:14px 0 0;max-width:560px}",
    ".gnx .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 26px;border-radius:14px;font:700 14px/1 var(--g-s);transition:transform .2s,background .3s,color .3s;white-space:nowrap;border:0;cursor:pointer}",
    ".gnx .bt:active{transform:scale(.97)}",
    ".gnx .bt.mr{background:var(--g-m);color:#fff}",
    ".gnx .bt.rj{background:var(--g-r);color:#fff}",
    ".gnx .bt.bl{background:#fff;color:var(--g-m)}",
    ".gnx .bt.ln{background:transparent;border:1.5px solid currentColor}",
    ".gnx .bt svg{transition:transform .3s}.gnx .bt:hover svg{transform:translateX(4px)}",
    ".gnx .rv{opacity:0;transform:translateY(24px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}",
    ".gnx .rv.in{opacity:1;transform:none}",
    /* pieza que se cuelga en la percha: baja y se balancea hasta quedar quieta */
    ".gnx .pc{opacity:0;transform-origin:50% 0;transform:translateY(-30px) rotate(-7deg)}",
    ".gnx .pc.in{animation:gn-percha 1.5s cubic-bezier(.3,.7,.3,1) forwards}",
    "@keyframes gn-percha{0%{opacity:0;transform:translateY(-30px) rotate(-7deg)}30%{opacity:1;transform:translateY(0) rotate(5deg)}52%{transform:rotate(-3deg)}72%{transform:rotate(1.4deg)}88%{transform:rotate(-.5deg)}100%{opacity:1;transform:none}}",
    ".gn-hide-home #MainContent>section:not(#ns-section-newsletter):not(.gn-home){display:none!important}",
    ".gn-home{background:#fff;overflow:hidden}",
    ".gn-home>div{padding:64px 18px}",
    /* hero */
    ".gn-hero{position:relative;height:calc(100svh - 110px);min-height:560px;max-height:860px;overflow:hidden;background:var(--g-m);padding:0!important}",
    ".gn-hero video{position:absolute;inset:0}",
    ".gn-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(19,33,74,.15) 30%,rgba(19,33,74,.88) 100%)}",
    ".gn-hero .tx{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:0 20px 28px;color:#fff}",
    ".gn-hero .fm{font:400 44px/1 var(--g-f);color:#fff;opacity:.95}",
    ".gn-hero h1{font:800 clamp(34px,9.6vw,78px)/1 var(--g-s);letter-spacing:-.045em;margin:8px 0 0}",
    ".gn-hero h1 em{color:#fff;font-size:1.2em}",
    ".gn-hero .bts{display:flex;gap:10px;margin-top:22px}.gn-hero .bts .bt{flex:1}",
    ".gn-hero .mo{position:absolute;top:16px;left:16px;z-index:2;display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.16);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:#fff;border-radius:999px;padding:8px 13px;font:600 11.5px/1 var(--g-s)}",
    ".gn-hero .mo svg{width:60px;height:16px}.gn-hero .mo path{fill:none;stroke:#fff;stroke-width:2.4;stroke-dasharray:320;animation:gn-mon 2.6s linear infinite}",
    "@keyframes gn-mon{from{stroke-dashoffset:320}to{stroke-dashoffset:0}}",
    ".gn-st{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--g-c2);padding:0!important;border-bottom:1px solid var(--g-c2)}",
    ".gn-st>div{background:#fff;padding:18px 8px;text-align:center}",
    ".gn-st b{display:block;font:800 20px/1 var(--g-s);letter-spacing:-.03em}",
    ".gn-st small{display:block;font:500 10.5px/1.3 var(--g-s);color:var(--g-g);margin-top:5px}",
    /* franja */
    ".gn-tk{background:var(--g-m);color:#fff;overflow:hidden;padding:15px 0!important;white-space:nowrap}",
    ".gn-tk .in{display:inline-flex;animation:gn-tk 34s linear infinite}",
    ".gn-tk span{font:600 13px/1 var(--g-s);padding:0 20px;display:inline-flex;align-items:center;gap:20px}",
    ".gn-tk span:after{content:'';width:22px;height:10px;background:no-repeat center/contain url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 44 20'%3E%3Cpath d='M0 10h12l3-6 4 12 4-14 4 16 3-8h14' fill='none' stroke='%236f9fba' stroke-width='2'/%3E%3C/svg%3E\")}",
    "@keyframes gn-tk{to{transform:translateX(-50%)}}",
    /* destacadas */
    ".gn-hl{padding:26px 0 8px!important}",
    ".gn-hl .g{display:flex;gap:16px;overflow-x:auto;padding:0 18px 6px;scrollbar-width:none}.gn-hl .g::-webkit-scrollbar{display:none}",
    ".gn-hl button{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:8px;font:600 12px/1.1 var(--g-s);color:var(--g-m);flex:0 0 auto;width:78px;text-align:center}",
    ".gn-hl i{display:block;width:74px;height:74px;border-radius:50%;padding:3px;background:conic-gradient(from 200deg,var(--g-c),var(--g-m),var(--g-r),var(--g-c))}",
    ".gn-hl i span{display:block;width:100%;height:100%;border-radius:50%;border:3px solid #fff;overflow:hidden;background:#fff}",
    ".gn-hl i img{width:100%;height:100%;object-fit:cover;transform:scale(1.08)}",
    /* líneas */
    ".gn-ln .g{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:26px}",
    ".gn-ln a{position:relative;display:block;border-radius:18px;overflow:hidden;aspect-ratio:3/4.3;background:var(--g-h)}",
    ".gn-ln a:first-child{grid-column:1/-1;aspect-ratio:4/4.4}",
    ".gn-ln a:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(19,33,74,.85))}",
    ".gn-ln a>div{position:absolute;left:14px;right:14px;bottom:14px;z-index:2;color:#fff}",
    ".gn-ln a small{display:block;font:400 22px/1 var(--g-f);color:#ffd9db}",
    ".gn-ln a b{display:block;font:800 20px/1.05 var(--g-s);letter-spacing:-.03em;margin-top:3px}",
    ".gn-ln a:first-child b{font-size:28px}",
    ".gn-ln a p{font:400 12.5px/1.45 var(--g-s);margin:6px 0 0;opacity:.88}",
    /* armá tu ambo */
    ".gn-am{background:var(--g-h)}",
    ".gn-am .tb,.gn-pr .tb{display:flex;gap:8px;margin-top:22px;overflow-x:auto;scrollbar-width:none}",
    ".gn-am .tb button,.gn-pr .tb button{all:unset;cursor:pointer;flex:0 0 auto;padding:11px 18px;border-radius:12px;font:700 13px/1 var(--g-s);background:#fff;color:var(--g-m);border:1.5px solid var(--g-c2)}",
    ".gn-am .tb button.on,.gn-pr .tb button.on{background:var(--g-m);color:#fff;border-color:var(--g-m)}",
    ".gn-am .lay{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;margin-top:18px}",
    ".gn-am .mq{position:relative;background:#fff;border-radius:22px;overflow:hidden;aspect-ratio:3/4;box-shadow:0 20px 50px -30px rgba(19,33,74,.5)}",
    ".gn-am .mq .a,.gn-am .mq .b{position:absolute;left:0;right:0;overflow:hidden;transition:opacity .4s}",
    ".gn-am .mq .a{top:0;height:54%;z-index:2}",
    ".gn-am .mq .b{bottom:0;height:46%}",
    ".gn-am .mq img{position:absolute;left:0;width:100%;height:auto;min-height:100%;object-fit:cover}",
    ".gn-am .mq .a img{top:0;height:185%;object-position:50% 8%}",
    ".gn-am .mq .b img{bottom:0;height:217%;object-position:50% 100%}",
    ".gn-am .mq .cs{position:absolute;left:0;right:0;top:54%;z-index:3;height:0;border-top:2px dashed rgba(111,159,186,.7)}",
    ".gn-am .mq .cs:before{content:'Chaqueta';position:absolute;right:10px;top:-26px;font:700 10px/1 var(--g-s);letter-spacing:.14em;text-transform:uppercase;background:var(--g-m);color:#fff;padding:5px 8px;border-radius:6px}",
    ".gn-am .mq .cs:after{content:'Pantalón';position:absolute;right:10px;top:8px;font:700 10px/1 var(--g-s);letter-spacing:.14em;text-transform:uppercase;background:var(--g-c);color:#fff;padding:5px 8px;border-radius:6px}",
    ".gn-am .mq.cg .a,.gn-am .mq.cg .b{opacity:.35}",
    ".gn-am .sel .tt{font:700 12px/1 var(--g-s);letter-spacing:.16em;text-transform:uppercase;color:var(--g-g);margin:0 0 10px;display:flex;justify-content:space-between}",
    ".gn-am .sel .tt span{letter-spacing:0;text-transform:none;font-weight:600;color:var(--g-m)}",
    ".gn-am .rl{display:flex;gap:8px;overflow-x:auto;padding-bottom:6px;margin-bottom:16px;scrollbar-width:none}.gn-am .rl::-webkit-scrollbar{display:none}",
    ".gn-am .rl button{all:unset;cursor:pointer;flex:0 0 74px;border-radius:14px;overflow:hidden;background:#fff;border:2px solid transparent;transition:border-color .2s,transform .2s}",
    ".gn-am .rl button.on{border-color:var(--g-r);transform:translateY(-2px)}",
    ".gn-am .rl img{width:100%;aspect-ratio:3/4;object-fit:cover;object-position:50% 15%}",
    ".gn-am .rl.p img{object-position:50% 85%}",
    ".gn-am .tl{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px}",
    ".gn-am .tl button{all:unset;cursor:pointer;min-width:44px;height:40px;border-radius:10px;background:#fff;border:1.5px solid var(--g-c2);font:700 13px/40px var(--g-s);text-align:center;padding:0 8px}",
    ".gn-am .tl button.on{background:var(--g-m);color:#fff;border-color:var(--g-m)}",
    ".gn-am .tl button.no{opacity:.35;text-decoration:line-through}",
    ".gn-am .rs{background:#fff;border-radius:18px;padding:16px}",
    ".gn-am .rs .ln{display:flex;justify-content:space-between;gap:10px;font:500 13px/1.35 var(--g-s);color:var(--g-g);padding:5px 0}",
    ".gn-am .rs .ln b{color:var(--g-m);font-weight:700;white-space:nowrap}",
    ".gn-am .rs .tot{display:flex;justify-content:space-between;align-items:flex-end;border-top:1.5px dashed var(--g-c2);margin-top:8px;padding-top:12px}",
    ".gn-am .rs .tot b{font:800 28px/1 var(--g-s);letter-spacing:-.03em}",
    ".gn-am .rs .tot small{display:block;font:600 12px/1.3 var(--g-s);color:#1d7a4d;text-align:right}",
    ".gn-am .rs .nt{font:500 12px/1.45 var(--g-s);color:var(--g-g);margin:10px 0 14px}",
    ".gn-am .rs .bt{width:100%}",
    ".gn-am .ms{font:600 12.5px/1.4 var(--g-s);color:var(--g-r);margin-top:10px;text-align:center;min-height:18px}",
    /* catálogo */
    ".gn-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:18px}",
    ".gn-pc{display:flex;flex-direction:column;background:#fff;border:1px solid #e3eaf0;border-radius:18px;overflow:hidden}",
    ".gn-pc .ft{position:relative;display:block;aspect-ratio:3/4;background:var(--g-h);overflow:hidden}",
    ".gn-pc .ft img{width:100%;height:100%;object-fit:cover;transition:transform 1s cubic-bezier(.2,.7,.2,1)}",
    ".gn-pc:hover .ft img{transform:scale(1.05)}",
    ".gn-pc .tg{position:absolute;left:8px;top:8px;display:flex;flex-direction:column;gap:4px;align-items:flex-start}",
    ".gn-pc .tg i{font:800 10.5px/1 var(--g-s);font-style:normal;padding:6px 8px;border-radius:7px;background:var(--g-r);color:#fff}",
    ".gn-pc .tg i.st{background:#fff;color:var(--g-r)}",
    ".gn-pc .cp{padding:11px 11px 12px;display:flex;flex-direction:column;flex:1}",
    ".gn-pc .nm{font:600 13px/1.3 var(--g-s);min-height:34px}",
    ".gn-pc .bx{margin-top:8px;background:var(--g-h);border-radius:11px;padding:8px 9px}",
    ".gn-pc .bx s{display:block;font:500 11px/1 var(--g-s);color:#8a96a8}",
    ".gn-pc .bx b{display:block;font:800 17px/1.1 var(--g-s);letter-spacing:-.02em;margin-top:2px}",
    ".gn-pc .bx em{display:block;font:700 11.5px/1.3 var(--g-s);font-style:normal;color:#1d7a4d;margin-top:3px}",
    ".gn-pc .bx u{display:block;text-decoration:none;font:600 10.5px/1.3 var(--g-s);color:var(--g-c);margin-top:1px}",
    ".gn-pc .cu{font:500 11px/1.35 var(--g-s);color:var(--g-g);margin-top:7px}",
    ".gn-pc .vm{margin-top:auto;padding-top:10px}",
    ".gn-pc .vm span{display:flex;align-items:center;justify-content:center;gap:6px;height:38px;border-radius:10px;background:var(--g-m);color:#fff;font:700 12.5px/1 var(--g-s)}",
    ".gn-sk{display:block;aspect-ratio:3/5;border-radius:18px;background:linear-gradient(100deg,#e8eef3 40%,#f5f8fa 50%,#e8eef3 60%);background-size:200% 100%;animation:gn-sk 1.3s linear infinite}",
    "@keyframes gn-sk{to{background-position:-200% 0}}",
    ".gn-pr .mas{display:flex;justify-content:center;margin-top:22px}",
    /* año */
    ".gn-an{background:var(--g-m);color:#fff}",
    ".gn-an h2,.gn-an .et{color:#fff}.gn-an p.ld{color:#b9c6dc}",
    ".gn-an .g{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;margin:26px -18px 0;padding:0 18px 10px;scrollbar-width:none}.gn-an .g::-webkit-scrollbar{display:none}",
    ".gn-an .mes{flex:0 0 64%;scroll-snap-align:start;position:relative;border-radius:18px;overflow:hidden;aspect-ratio:4/5;background:#0d1838}",
    ".gn-an .mes img,.gn-an .mes video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}",
    ".gn-an .mes b{position:absolute;right:10px;bottom:10px;font:800 48px/1 var(--g-s);letter-spacing:-.05em;color:rgba(255,255,255,.92);text-shadow:0 2px 20px rgba(0,0,0,.35)}",
    ".gn-an .lin{position:relative;height:30px;margin:6px 0 0;color:var(--g-c)}",
    ".gn-an .lin svg{width:100%;height:30px}",
    /* médicos */
    ".gn-md .cj{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:22px}",
    ".gn-md .cj a{display:block;border-radius:12px;overflow:hidden;aspect-ratio:4/5}",
    ".gn-md .cj a:nth-child(1){grid-column:span 2;grid-row:span 2;aspect-ratio:auto}",
    ".gn-md .cj img{width:100%;height:100%;object-fit:cover}",
    ".gn-md .cita{margin-top:18px;border-left:3px solid var(--g-r);padding:4px 0 4px 14px;font:500 15px/1.55 var(--g-s);color:var(--g-m)}",
    ".gn-md .cita small{display:block;font:600 12px/1.4 var(--g-s);color:var(--g-g);margin-top:6px}",
    /* talles */
    ".gn-ta{background:var(--g-c2)}",
    ".gn-ta .lay{display:grid;gap:18px;margin-top:22px}",
    ".gn-ta figure{border-radius:20px;overflow:hidden;aspect-ratio:4/5}",
    ".gn-ta .ps{display:grid;gap:10px}",
    ".gn-ta .ps>div{display:flex;gap:13px;background:#fff;border-radius:16px;padding:14px}",
    ".gn-ta .ps .n{flex:0 0 34px;height:34px;border-radius:10px;background:var(--g-m);color:#fff;font:800 15px/34px var(--g-s);text-align:center}",
    ".gn-ta .ps b{display:block;font:700 14.5px/1.3 var(--g-s)}",
    ".gn-ta .ps p{margin:4px 0 0;font:400 13px/1.5 var(--g-s);color:var(--g-g)}",
    ".gn-ta .bts{display:flex;gap:10px;margin-top:6px;flex-wrap:wrap}",
    /* locales */
    ".gn-lc .g{display:grid;gap:12px;margin-top:22px}",
    ".gn-lc figure{border-radius:20px;overflow:hidden;aspect-ratio:16/11}",
    ".gn-lc .lo{display:flex;gap:14px;align-items:flex-start;border:1.5px solid var(--g-c2);border-radius:16px;padding:15px}",
    ".gn-lc .lo .i{flex:0 0 42px;height:42px;border-radius:12px;background:var(--g-h);color:var(--g-r);display:flex;align-items:center;justify-content:center}",
    ".gn-lc .lo small{display:block;font:700 10.5px/1 var(--g-s);letter-spacing:.18em;text-transform:uppercase;color:var(--g-c)}",
    ".gn-lc .lo b{display:block;font:800 17px/1.2 var(--g-s);margin-top:5px}",
    ".gn-lc .lo p{margin:5px 0 0;font:400 12.5px/1.5 var(--g-s);color:var(--g-g)}",
    ".gn-lc .lo a{display:inline-flex;align-items:center;gap:6px;margin-top:8px;font:700 12.5px/1 var(--g-s);color:var(--g-m);border-bottom:1.5px solid var(--g-r);padding-bottom:3px}",
    /* gift */
    ".gn-gf .cj{position:relative;border-radius:24px;overflow:hidden;background:var(--g-c);color:#fff;display:grid}",
    ".gn-gf figure{aspect-ratio:1/1}",
    ".gn-gf .tx{padding:24px 20px 24px}",
    ".gn-gf h2,.gn-gf .et{color:#fff}.gn-gf .et:before{background:#fff;box-shadow:0 0 0 4px rgba(255,255,255,.25)}",
    ".gn-gf p{font:400 15px/1.6 var(--g-s);margin:12px 0 20px;opacity:.95}",
    /* faq */
    ".gn-fq .it{border-bottom:1px solid #e1e8ee}",
    ".gn-fq .it:first-of-type{margin-top:18px}",
    ".gn-fq button{all:unset;cursor:pointer;display:flex;width:100%;justify-content:space-between;align-items:center;gap:14px;padding:18px 0;font:700 15px/1.35 var(--g-s)}",
    ".gn-fq button i{flex:0 0 30px;height:30px;border-radius:9px;background:var(--g-h);display:flex;align-items:center;justify-content:center;transition:transform .3s,background .3s}",
    ".gn-fq .it.on button i{transform:rotate(45deg);background:var(--g-r);color:#fff}",
    ".gn-fq .rp{max-height:0;overflow:hidden;transition:max-height .45s ease}",
    ".gn-fq .rp p{margin:0 0 18px;font:400 14px/1.6 var(--g-s);color:var(--g-g)}",
    ".gn-fq .wa{display:flex;align-items:center;gap:12px;margin-top:22px;background:var(--g-h);border-radius:16px;padding:14px}",
    ".gn-fq .wa p{margin:0;flex:1;font:600 13.5px/1.4 var(--g-s)}",
    ".gn-fq .wa .bt{height:42px;padding:0 16px;font-size:13px}",
    /* instagram */
    ".gn-ig{text-align:center}",
    ".gn-ig .us{font:600 13px/1 var(--g-s);color:var(--g-g);margin-top:10px}",
    ".gn-ig .g{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:22px}",
    ".gn-ig .g a{aspect-ratio:1;overflow:hidden;border-radius:6px}",
    ".gn-ig .g img{width:100%;height:100%;object-fit:cover;transition:transform .8s}.gn-ig .g a:hover img{transform:scale(1.06)}",
    /* cierre */
    ".gn-fn{position:relative;padding:0!important;height:92svh;max-height:780px;overflow:hidden}",
    ".gn-fn video{position:absolute;inset:0}",
    ".gn-fn:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(19,33,74,.1),rgba(19,33,74,.85))}",
    ".gn-fn .tx{position:absolute;left:20px;right:20px;bottom:30px;z-index:2;color:#fff}",
    ".gn-fn .fm{font:400 56px/1 var(--g-f)}",
    ".gn-fn h2{color:#fff;margin-top:6px}",
    ".gn-fn .bt{margin-top:20px}",
    /* historias */
    ".gn-hv{position:fixed;inset:0;z-index:100002;background:rgba(8,14,32,.94);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .3s}",
    ".gn-hv.on{opacity:1}",
    ".gn-hv .cj{position:relative;width:min(94vw,430px);height:min(86svh,780px);border-radius:18px;background:#0d1838;overflow:hidden;display:flex;flex-direction:column}",
    ".gn-hv .br{position:absolute;top:10px;left:10px;right:10px;z-index:3;display:flex;gap:4px}",
    ".gn-hv .br b{flex:1;height:2.5px;border-radius:2px;background:rgba(255,255,255,.3);overflow:hidden}",
    ".gn-hv .br b i{display:block;height:100%;width:0;background:#fff}",
    ".gn-hv .br b.ok i{width:100%}.gn-hv .br b.va i{animation:gn-hvb 6s linear forwards}",
    "@keyframes gn-hvb{to{width:100%}}",
    ".gn-hv .us{position:absolute;top:22px;left:12px;z-index:3;display:flex;align-items:center;gap:8px;font:600 12.5px/1 var(--g-s);color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.5)}",
    ".gn-hv .cj.cl .us{color:var(--g-m);text-shadow:none}.gn-hv .cj.cl .cr{color:var(--g-m)}.gn-hv .cj.cl .br b{background:rgba(19,33,74,.18)}.gn-hv .cj.cl .br b i{background:var(--g-m)}",
    ".gn-hv .us img{width:30px;height:30px;border-radius:50%;object-fit:cover}",
    ".gn-hv .cr{all:unset;cursor:pointer;position:absolute;top:18px;right:10px;z-index:4;color:#fff;padding:6px}",
    ".gn-hv .tp{position:absolute;top:60px;bottom:110px;width:40%;z-index:2}.gn-hv .tp.a{left:0}.gn-hv .tp.b{right:0}",
    ".gn-hv .sl{flex:1;position:relative;overflow:hidden}",
    ".gn-hv .sl img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}",
    ".gn-hv .sl .tx{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:70px 26px 30px;background:linear-gradient(180deg,#fff,var(--g-c2));color:var(--g-m)}",
    ".gn-hv .sl .tx small{font:700 11px/1 var(--g-s);letter-spacing:.22em;text-transform:uppercase;color:var(--g-c)}",
    ".gn-hv .sl .tx b{font:800 30px/1.08 var(--g-s);letter-spacing:-.03em;margin-top:12px}",
    ".gn-hv .sl .tx ul{list-style:none;margin:18px 0 0;padding:0;display:grid;gap:9px}",
    ".gn-hv .sl .tx li{display:flex;gap:10px;font:500 14px/1.45 var(--g-s)}",
    ".gn-hv .sl .tx li span:first-child{flex:0 0 22px;height:22px;border-radius:7px;background:var(--g-m);color:#fff;display:flex;align-items:center;justify-content:center}",
    ".gn-hv .pie{position:absolute;left:0;right:0;bottom:0;z-index:3;padding:60px 18px 20px;background:linear-gradient(180deg,transparent,rgba(8,14,32,.9));color:#fff}",
    ".gn-hv .cj.cl .pie{background:none;padding-top:0}",
    ".gn-hv .pie p{margin:0 0 12px;font:500 14px/1.5 var(--g-s)}",
    ".gn-hv .pie .bt{height:46px}",
    /* categoría */
    ".gn-cb{margin:10px 14px 4px}",
    ".gn-cb .cj{position:relative;border-radius:20px;overflow:hidden;aspect-ratio:16/12;background:var(--g-m);color:#fff}",
    ".gn-cb figure{position:absolute;inset:0}",
    ".gn-cb .cj:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(19,33,74,.05) 30%,rgba(19,33,74,.88))}",
    ".gn-cb .cj>div{position:absolute;left:16px;right:16px;bottom:16px;z-index:2}",
    ".gn-cb small{display:block;font:400 26px/1 var(--g-f);color:#ffd9db}",
    ".gn-cb b{display:block;font:800 32px/1 var(--g-s);letter-spacing:-.04em;margin-top:2px}",
    ".gn-cb p{margin:6px 0 0;font:400 13px/1.45 var(--g-s);opacity:.9}",
    ".gn-cb .bn{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}",
    ".gn-cb .bn div{display:flex;gap:9px;align-items:center;background:var(--g-h);border-radius:13px;padding:10px;font:600 11.5px/1.3 var(--g-s)}",
    ".gn-cb .bn span{color:var(--g-r);flex:0 0 auto}.gn-cb .bn svg{width:20px;height:20px}",
    ".gn-hide-cat #ns-section-category_hero{display:none!important}",
    /* tarjetas de la tienda */
    "body.gn-on .js-item-product{background:#fff;border:1px solid #e3eaf0;border-radius:16px;overflow:hidden;padding-bottom:10px}",
    "body.gn-on .js-item-product .item-description,body.gn-on .js-item-product .product-item-information{padding-left:10px;padding-right:10px}",
    /* ficha */
    ".gn-fx{display:grid;gap:8px;margin:14px 0}",
    ".gn-fx>div{display:flex;gap:12px;align-items:center;background:#fff;border:1.5px solid var(--g-c2);border-radius:14px;padding:11px 12px}",
    ".gn-fx>div>span{flex:0 0 38px;height:38px;border-radius:11px;background:var(--g-h);color:var(--g-m);display:flex;align-items:center;justify-content:center}",
    ".gn-fx b{display:block;font:700 13.5px/1.3 var(--g-s)}",
    ".gn-fx small{display:block;font:400 12px/1.4 var(--g-s);color:var(--g-g);margin-top:2px}",
    ".gn-ds{background:var(--g-h);border-radius:18px;padding:18px 16px;margin:6px 0 10px}",
    ".gn-ds .hd{display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px dashed #cfdbe5;padding-bottom:12px;margin-bottom:12px}",
    ".gn-ds .hd span{font:800 17px/1 var(--g-s);letter-spacing:-.02em}",
    ".gn-ds .hd i{font:400 24px/1 var(--g-f);color:var(--g-r);font-style:normal}",
    ".gn-ds p{margin:0 0 10px;font:400 14px/1.6 var(--g-s);color:#3d4a60}",
    ".gn-ds h4{margin:14px 0 8px;font:700 11.5px/1 var(--g-s);letter-spacing:.16em;text-transform:uppercase;color:var(--g-c)}",
    ".gn-ds ul{list-style:none;padding:0;margin:0 0 10px;display:grid;gap:6px}",
    ".gn-ds li{display:flex;gap:9px;align-items:flex-start;background:#fff;border-radius:11px;padding:9px 11px;font:500 13.5px/1.4 var(--g-s)}",
    ".gn-ds li .i{flex:0 0 20px;height:20px;border-radius:6px;background:var(--g-m);color:#fff;display:flex;align-items:center;justify-content:center;margin-top:1px}",
    ".gn-ds .tl{display:flex;gap:12px;align-items:center;background:var(--g-m);color:#fff;border-radius:14px;padding:13px 14px;margin-top:8px}",
    ".gn-ds .tl b{display:block;font:700 14px/1.3 var(--g-s)}.gn-ds .tl small{display:block;font:400 12px/1.4 var(--g-s);opacity:.8;margin-top:2px}",
    "body.gn-dsok #ns-block-description .user-content>*:not(.gn-ds){display:none!important}",
    ".gn-px{padding:44px 16px;background:var(--g-c2)}",
    ".gn-px .lay{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:14px;margin-top:18px;align-items:start}",
    ".gn-px figure{width:100%;min-width:0;height:300px;border-radius:18px;overflow:hidden}",
    ".gn-px .ps{display:grid;gap:8px;align-content:start}",
    ".gn-px .ps>div{background:#fff;border-radius:14px;padding:12px}",
    ".gn-px .ps b{display:block;font:700 13.5px/1.3 var(--g-s)}",
    ".gn-px .ps p{margin:4px 0 0;font:400 12px/1.45 var(--g-s);color:var(--g-g)}",
    ".gn-px .ps a{display:inline-flex;margin-top:2px;font:700 12.5px/1 var(--g-s);border-bottom:1.5px solid var(--g-r);padding-bottom:3px}",
    /* carrito */
    ".gn-cx{margin:14px 0 6px;padding:14px;border-radius:16px;background:var(--g-h)}",
    ".gn-cx .tt{font:800 14px/1 var(--g-s);letter-spacing:-.01em;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center}",
    ".gn-cx .tt i{font:400 20px/1 var(--g-f);color:var(--g-r);font-style:normal}",
    ".gn-cx .br{height:8px;border-radius:9px;background:#dbe5ed;overflow:hidden}",
    ".gn-cx .br u{display:block;height:100%;background:linear-gradient(90deg,var(--g-c),var(--g-m));border-radius:9px;transition:width .6s}",
    ".gn-cx .ms{font:500 12.5px/1.45 var(--g-s);color:var(--g-g);margin:9px 0 0}",
    ".gn-cx .ms b{color:var(--g-m)}",
    ".gn-cx .sp{height:1.5px;background:repeating-linear-gradient(90deg,#cfdbe5 0 6px,transparent 6px 11px);margin:14px 0}",
    ".gn-cx .g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}",
    ".gn-cx .g a{display:block;background:#fff;border-radius:12px;overflow:hidden;font:600 11px/1.3 var(--g-s);color:var(--g-m)}",
    ".gn-cx .g img{width:100%;aspect-ratio:3/4;object-fit:cover;object-position:50% 20%}",
    ".gn-cx .g b{display:block;padding:7px 8px 0;font-weight:600;min-height:36px}",
    ".gn-cx .g i{display:block;padding:3px 8px 9px;font:800 12.5px/1 var(--g-s);font-style:normal}",
    /* intro: electro + firma + cortina del box */
    ".gn-intro{position:fixed;inset:0;z-index:100005;overflow:hidden;cursor:pointer}",
    ".gn-intro .cr{position:absolute;inset:0;background:repeating-linear-gradient(90deg,#d6e6ef 0,#eaf3f8 22px,#cfe0ea 44px,#e2eef5 58px,#d6e6ef 66px);transform-origin:100% 50%;transition:transform 1.15s cubic-bezier(.7,0,.25,1)}",
    ".gn-intro .rl{position:absolute;left:0;right:0;top:0;height:14px;background:linear-gradient(180deg,#8fa6b6,#c7d5de);z-index:2}",
    ".gn-intro .rl i{position:absolute;top:6px;width:12px;height:12px;border:2.5px solid #7d94a5;border-radius:50%;background:transparent}",
    ".gn-intro .cn{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:opacity .4s}",
    ".gn-intro svg.ecg{width:min(86vw,520px);height:80px;overflow:visible}",
    ".gn-intro svg.ecg path{fill:none;stroke:#6f9fba;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:420;stroke-dashoffset:420;animation:gn-dib 1.3s cubic-bezier(.5,0,.3,1) .2s forwards}",
    ".gn-intro svg.fr{width:min(80vw,440px);height:130px;margin-top:-18px;overflow:visible}",
    ".gn-intro svg.fr text{font:400 104px/1 'Yellowtail',cursive;fill:transparent;stroke:#c8232c;stroke-width:1.6;stroke-dasharray:900;stroke-dashoffset:900;animation:gn-dib 1.5s ease-in-out 1.15s forwards,gn-rell .5s ease 2.35s forwards}",
    "@keyframes gn-dib{to{stroke-dashoffset:0}}",
    "@keyframes gn-rell{to{fill:#c8232c}}",
    ".gn-intro .tg{font:700 11px/1 'Plus Jakarta Sans',sans-serif;letter-spacing:.34em;text-transform:uppercase;color:#13214a;opacity:0;animation:gn-ap .6s ease 2.4s forwards;margin-top:4px}",
    "@keyframes gn-ap{to{opacity:1}}",
    ".gn-intro.fuera .cr{transform:scaleX(.06)}",
    ".gn-intro.fuera .cn{opacity:0}",
    ".gn-intro.fuera{pointer-events:none}",
    ".gn-intro.fin{opacity:0;transition:opacity .4s}",
    "@media (min-width:768px){.gn-home>div{padding:96px 40px}.gn-grid{grid-template-columns:repeat(4,1fr)}.gn-ln .g{grid-template-columns:repeat(3,1fr)}.gn-ln a:first-child{grid-column:span 1;aspect-ratio:3/4.3}.gn-am .lay{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}.gn-an .mes{flex-basis:26%}.gn-ta .lay,.gn-lc .g{grid-template-columns:1fr 1fr}.gn-gf .cj{grid-template-columns:1fr 1fr;align-items:center}.gn-hero .bts{max-width:460px}}"
  ].join('\n');

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function vid(n, extra) { return '<video data-auto muted playsinline loop preload="metadata" poster="' + M + n + '.jpg" ' + (extra || '') + '><source src="' + M + n + '.mp4" type="video/mp4"></video>'; }
  function img(n) { return '<img loading="lazy" src="' + M + n + '.jpg" alt="">'; }
  function pl() { return '<svg class="pl rv" viewBox="0 0 200 40"><path d="' + ECG + '"/></svg>'; }
  function revelar(root) {
    var els = $$('.rv,.pc,.pl', root);
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e, i) { if (e.classList.contains('pc')) e.style.animationDelay = ((i % 4) * 0.12) + 's'; io.observe(e); });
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
        var tal = {}, stock = 0;
        vv.forEach(function (x) { if (x.option0) tal[x.option0] = tal[x.option0] || !!x.available; if (x.available) stock += (x.stock == null ? 99 : x.stock); });
        var nm = (($('.js-item-name', it) || $('.item-name', it) || {}).textContent || (a && a.getAttribute('title')) || '').trim();
        return {
          id: it.getAttribute('data-product-id'), url: a ? a.getAttribute('href').split('?')[0] : '#', nombre: nm, img: src,
          precio: v.price_number || 0, antes: v.compare_at_price_number || 0,
          transf: parseFloat(String(v.price_with_payment_discount_short || '').replace(/[^\d,]/g, '').replace(',', '.')) || 0,
          hay: disp.length > 0, talles: tal, stock: stock
        };
      }).filter(function (p) { if (!p.img || !p.nombre || !p.precio || vistos[p.url]) return false; vistos[p.url] = 1; return true; }).map(function (p) { if (p.antes <= p.precio) p.antes = 0; return p; });
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function tarjeta(p) {
    var tg = (p.antes ? '<i>' + Math.round((1 - p.precio / p.antes) * 100) + '% OFF</i>' : '') + (p.hay && p.stock <= 5 ? '<i class="st">Quedan ' + p.stock + '</i>' : '') + (!p.hay ? '<i class="st">Sin stock</i>' : '');
    return '<a class="gn-pc pc" href="' + p.url + '"><span class="ft"><img loading="lazy" src="' + p.img + '" alt=""><span class="tg">' + tg + '</span></span>' +
      '<span class="cp"><span class="nm">' + esc(p.nombre) + '</span><span class="bx">' + (p.antes ? '<s>' + plata(p.antes) + '</s>' : '') + '<b>' + plata(p.precio) + '</b>' +
      (p.transf ? '<em>' + plata(p.transf) + ' con transferencia</em>' : '') + (p.antes ? '<u>Ahorrás ' + plata(p.antes - p.precio) + '</u>' : '') + '</span>' +
      '<span class="cu">6 cuotas sin interés de ' + plata(p.precio / 6) + '</span><span class="vm"><span>Ver más ' + ICO.fl + '</span></span></span></a>';
  }
  function llenar(gr, ruta, n) {
    gr.innerHTML = '<span class="gn-sk"></span><span class="gn-sk"></span><span class="gn-sk"></span><span class="gn-sk"></span>';
    traer(ruta).then(function (ps) {
      ps = ps.filter(function (p) { return p.hay; }).slice(0, n || 8);
      if (!ps.length) { gr.innerHTML = ''; return; }
      gr.innerHTML = ps.map(tarjeta).join('');
      revelar(gr);
    });
  }

  // ---------- historias destacadas (las de su Instagram) ----------
  function li(x) { return '<li><span>' + ICO.ok + '</span><span>' + x + '</span></li>'; }
  var HL = {
    fav: { n: '#GuernicaFav', c: 'h-fav', s: [
      { i: 'f16', p: 'El conteo de sus últimas materias en Ciencias Médicas UBA, siempre con Guernica.' },
      { i: 'f19' }, { i: 'f21' }, { i: 'f23' },
      { i: 'f25', p: 'Y así terminó: recibido y con su ambo Guernica.', b: ['Ver ambos', '/mujer/ambos-completos1/'] }
    ] },
    cambios: { n: 'Cambios', c: 'h-cambios', s: [
      { t: ['Cambios', 'El primer cambio es gratis', '<ul>' + li('Tenés 20 días corridos desde que recibís el pedido.') + li('La prenda tiene que estar sin uso y con sus etiquetas.') + li('Podés cambiar por otro talle del mismo modelo.') + '</ul>'] },
      { t: ['Cómo pedirlo', 'Por mail o WhatsApp', '<ul>' + li('Escribí a cambios@guernicaargentina.com.ar o al +54 9 3413 839593.') + li('Poné Cambio más tu número de orden, la prenda y el talle nuevo.') + li('Coordinamos el retiro por OCA y el envío del talle nuevo corre por cuenta de Guernica.') + '</ul>'], b: ['Ver la política completa', '/politica-de-devolucion/'] }
    ] },
    horarios: { n: 'Horarios', c: 'h-horarios', s: [
      { t: ['Retiro en Rosario', 'Av. Francia 735', '<ul>' + li('Lunes a viernes de 8:30 a 17:30.') + li('Sábados de 9:30 a 12:30.') + li('Los retiros tienen una demora estimada de 3 días hábiles; te avisamos por mail cuando está listo.') + li('Llevá el DNI del titular y el número de orden.') + '</ul>'], b: ['Ver puntos de venta', '/puntos-de-venta/'] }
    ] },
    envios: { n: 'Envíos', c: 'h-envios', s: [
      { t: ['Envíos', 'A todo el país', '<ul>' + li('Envío gratis en compras desde $200.000.') + li('Comprando un día hábil antes de las 13 h, lo despachamos ese mismo día.') + li('Llega en 2 a 4 días hábiles a la mayoría del país.') + li('Para el resto, calculás el costo con tu código postal en el producto o en el carrito.') + '</ul>'] },
      { i: 'f01', p: 'Cada pedido sale en su caja Guernica.', b: ['Ir a la tienda', '/mujer/'] }
    ] }
  };
  function abrirHL(k) {
    var H = HL[k], n = 0, tm;
    var el = h('<div class="gn-hv gnx"><div class="cj"><div class="br">' + H.s.map(function () { return '<b><i></i></b>'; }).join('') + '</div>' +
      '<div class="us"><img src="' + M + H.c + '.jpg" alt="">guernicaindumentaria · ' + H.n + '</div><button class="cr" aria-label="Cerrar">' + ICO.x + '</button>' +
      '<div class="sl"></div><div class="pie"></div><span class="tp a"></span><span class="tp b"></span></div></div>');
    body.appendChild(el); requestAnimationFrame(function () { el.classList.add('on'); });
    function cerrar() { clearTimeout(tm); el.classList.remove('on'); setTimeout(function () { quitar(el); }, 300); }
    function ver(i) {
      if (i < 0) i = 0; if (i >= H.s.length) return cerrar();
      n = i; var s = H.s[i];
      $$('.br b', el).forEach(function (b, j) { b.className = j < i ? 'ok' : j === i ? 'va' : ''; });
      $('.cj', el).classList.toggle('cl', !!s.t);
      $('.sl', el).innerHTML = s.t ? '<div class="tx"><small>' + s.t[0] + '</small><b>' + s.t[1] + '</b>' + s.t[2] + '</div>' : '<img src="' + M + s.i + '.jpg" alt="">';
      $('.pie', el).innerHTML = (s.p ? '<p>' + s.p + '</p>' : '') + (s.b ? '<a class="bt ' + (s.t ? 'mr' : 'bl') + '" href="' + s.b[1] + '">' + s.b[0] + ' ' + ICO.fl + '</a>' : '');
      $('.pie', el).style.display = (s.p || s.b) ? '' : 'none';
      clearTimeout(tm); tm = setTimeout(function () { ver(n + 1); }, 6000);
    }
    $('.tp.a', el).onclick = function () { ver(n - 1); };
    $('.tp.b', el).onclick = function () { ver(n + 1); };
    $('.cr', el).onclick = cerrar;
    el.addEventListener('click', function (e) { if (e.target === el) cerrar(); });
    ver(0);
  }

  // ---------- armá tu ambo ----------
  var AMBO = {
    mujer: ['/mujer/chaquetas1/', '/mujer/pantalones1/'],
    hombre: ['/hombre/chaquetas/', '/hombre/pantalones/']
  };
  var ORDEN_T = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];
  function ambo(sec) {
    var st = { g: 'mujer', ch: null, pa: null, t: 'M', chs: [], pas: [] };
    var mq = $('.mq', sec), rc = $('.rl.c', sec), rp = $('.rl.p', sec), tl = $('.tl', sec), rs = $('.rs', sec), ms = $('.ms', sec);
    function talles() {
      var set = {};
      [st.ch, st.pa].forEach(function (p) { if (p) Object.keys(p.talles).forEach(function (k) { set[k] = 1; }); });
      var ks = Object.keys(set).sort(function (a, b) { return ORDEN_T.indexOf(a) - ORDEN_T.indexOf(b); });
      var ambos = function (k) { return (!st.ch || st.ch.talles[k]) && (!st.pa || st.pa.talles[k]); };
      if (ks.indexOf(st.t) < 0 || (!ambos(st.t) && !st.elegido)) { var pref = ['M', 'S', 'L', 'XL', 'XS', 'XXL'].filter(function (k) { return ks.indexOf(k) >= 0 && ambos(k); })[0]; st.t = pref || ks[0]; }
      tl.innerHTML = ks.map(function (k) { var ok = (!st.ch || st.ch.talles[k]) && (!st.pa || st.pa.talles[k]); return '<button type="button" data-t="' + k + '" class="' + (k === st.t ? 'on ' : '') + (ok ? '' : 'no') + '">' + k + '</button>'; }).join('');
      $$('button', tl).forEach(function (b) { b.onclick = function () { st.t = b.getAttribute('data-t'); st.elegido = 1; talles(); resumen(); }; });
    }
    function resumen() {
      var ch = st.ch, pa = st.pa; if (!ch || !pa) return;
      var tot = ch.precio + pa.precio, tr = (ch.transf || ch.precio * .85) + (pa.transf || pa.precio * .85);
      var ok = ch.talles[st.t] && pa.talles[st.t];
      rs.innerHTML = '<div class="ln"><span>' + esc(ch.nombre) + '</span><b>' + plata(ch.precio) + '</b></div>' +
        '<div class="ln"><span>' + esc(pa.nombre) + '</span><b>' + plata(pa.precio) + '</b></div>' +
        '<div class="tot"><div><span style="font:600 12px/1 var(--g-s);color:var(--g-g)">Tu ambo · talle ' + st.t + '</span><br><b>' + plata(tot) + '</b></div><small>' + plata(tr) + '<br>con transferencia</small></div>' +
        '<div class="nt">O en 6 cuotas sin interés de ' + plata(tot / 6) + '. Llevando 2 prendas o más tenés 7% OFF, y el 15% por transferencia se suma.</div>' +
        '<button type="button" class="bt rj"' + (ok ? '' : ' disabled style="opacity:.5"') + '>' + (ok ? 'Agregar el ambo al carrito' : 'Sin stock en talle ' + st.t) + '</button>';
      var b = $('button', rs);
      if (ok) b.onclick = function () { agregar(b); };
    }
    function agregar(b) {
      b.disabled = true; b.textContent = 'Agregando…'; ms.textContent = '';
      var uno = function (p) { var fd = new FormData(); fd.append('add_to_cart', p.id); fd.append('variation[0]', st.t); fd.append('quantity', '1'); return fetch('/comprar/', { method: 'POST', body: fd, credentials: 'same-origin' }); };
      uno(st.ch).then(function () { return uno(st.pa); }).then(function () {
        try { sessionStorage.setItem('gnAbrirCarrito', '1'); } catch (e) {}
        location.reload();
      }).catch(function () { b.disabled = false; b.textContent = 'Agregar el ambo al carrito'; ms.textContent = 'No se pudo agregar, probá desde cada producto.'; });
    }
    function pintar() {
      mq.classList.add('cg');
      setTimeout(function () {
        $('.a', mq).innerHTML = st.ch ? '<img src="' + st.ch.img + '" alt="">' : '';
        $('.b', mq).innerHTML = st.pa ? '<img src="' + st.pa.img + '" alt="">' : '';
        mq.classList.remove('cg');
      }, 220);
      $('.sel .tt.c span', sec).textContent = st.ch ? st.ch.nombre : '';
      $('.sel .tt.p span', sec).textContent = st.pa ? st.pa.nombre : '';
      talles(); resumen();
    }
    function fila(el, lista, k) {
      el.innerHTML = lista.map(function (p, i) { return '<button type="button" data-i="' + i + '"' + (st[k] === p ? ' class="on"' : '') + '><img src="' + p.img + '" alt="" loading="lazy"></button>'; }).join('');
      $$('button', el).forEach(function (b) { b.onclick = function () { st[k] = lista[+b.getAttribute('data-i')]; $$('button', el).forEach(function (x) { x.classList.toggle('on', x === b); }); pintar(); }; });
    }
    function cargar(g) {
      st.g = g;
      rc.innerHTML = rp.innerHTML = '<span class="gn-sk" style="flex:0 0 74px;aspect-ratio:3/4"></span><span class="gn-sk" style="flex:0 0 74px;aspect-ratio:3/4"></span><span class="gn-sk" style="flex:0 0 74px;aspect-ratio:3/4"></span>';
      Promise.all([traer(AMBO[g][0]), traer(AMBO[g][1])]).then(function (r) {
        if (st.g !== g) return;
        st.chs = r[0].filter(function (p) { return p.hay; }).slice(0, 12);
        st.pas = r[1].filter(function (p) { return p.hay; }).slice(0, 12);
        if (!st.chs.length || !st.pas.length) { quitar(sec); return; }
        st.ch = st.chs[0]; st.pa = st.pas[0];
        for (var i = 0; i < st.pas.length; i++) { var c = (st.ch.nombre.match(/azul marino|negro|bordo|celeste|gris perla|blanco|marr[oó]n|verde/i) || [''])[0].toLowerCase(); if (c && st.pas[i].nombre.toLowerCase().indexOf(c) >= 0) { st.pa = st.pas[i]; break; } }
        fila(rc, st.chs, 'ch'); fila(rp, st.pas, 'pa'); pintar();
      });
    }
    $$('.tb button', sec).forEach(function (b) { b.onclick = function () { $$('.tb button', sec).forEach(function (x) { x.classList.toggle('on', x === b); }); cargar(b.getAttribute('data-g')); }; });
    cargar('mujer');
  }

  // ---------- portada ----------
  var MESES = [['Ene', 'f04'], ['Feb', 't05', 1], ['Mar', 'f06'], ['Abr', 't07', 1], ['May', 'f08'], ['Jun', 't09', 1], ['Jul', 'f10'], ['Ago', 't11', 1], ['Sep', 't12', 1], ['Oct', 'f13'], ['Nov', 't14', 1], ['Dic', 'f15']];
  var FAQ = [
    ['¿Cómo elijo mi talle?', 'Usá ¿Qué talle soy? en cada producto: medís una prenda tuya apoyada sobre una mesa y te decimos el talle. También tenés la tabla de talles completa.'],
    ['¿El 15% por transferencia se suma a otras promos?', 'Sí. El 15% OFF pagando con transferencia se suma a los descuentos vigentes.'],
    ['¿Cuánto cuesta el envío?', 'Es gratis en compras desde $200.000. Para el resto, calculalo con tu código postal en el producto o en el carrito.'],
    ['¿Y si el talle no me queda?', 'El primer cambio es gratis. Tenés 20 días corridos desde que recibís el pedido, con la prenda sin uso y con etiquetas.'],
    ['¿Los ambos completos se pueden armar con talles distintos?', 'No, los ambos completos se venden con chaqueta y pantalón en un mismo talle. Si necesitás talles distintos, comprá la chaqueta y el pantalón por separado.'],
    ['¿Hacen compras para equipos e instituciones?', 'Sí, tenemos línea institucional. Escribinos por WhatsApp y armamos el pedido.']
  ];
  function portada() {
    var main = $('#MainContent'); if (!main || $('.gn-home')) return;
    var tk = ['15% OFF con transferencia, se suma a todas las promos', '6 cuotas sin interés', 'Envío gratis desde $200.000', 'Primer cambio gratis', 'Llevando 2 prendas o más, 7% OFF'];
    var tkh = tk.map(function (x) { return '<span>' + x + '</span>'; }).join('');
    var html = '<section class="gnx gn-home">' +
      '<div class="gn-hero">' + vid('m01') + '<span class="mo"><svg viewBox="0 0 200 40"><path d="' + ECG + '"/></svg>Rosario · CABA</span>' +
        '<div class="tx"><div class="fm rv">Guernica</div><h1 class="rv">Antes se usaban ambos, ahora se usa <em>Guernica</em></h1>' +
        '<div class="bts rv"><a class="bt bl" href="/mujer/">Mujer ' + ICO.fl + '</a><a class="bt ln" href="/hombre/">Hombre ' + ICO.fl + '</a></div></div></div>' +
      '<div class="gn-st"><div><b>79,5 mil</b><small>en la comunidad</small></div><div><b>3</b><small>locales</small></div><div><b>6</b><small>cuotas sin interés</small></div><div><b>15%</b><small>con transferencia</small></div></div>' +
      '<div class="gn-tk"><div class="in">' + tkh + tkh + '</div></div>' +
      '<div class="gn-hl"><div class="g">' + ['fav', 'cambios', 'horarios', 'envios'].map(function (k) { return '<button type="button" data-hl="' + k + '"><i><span><img src="' + M + HL[k].c + '.jpg" alt=""></span></i>' + HL[k].n + '</button>'; }).join('') + '</div></div>' +
      '<div class="gn-ln"><div class="wr"><span class="et rv">Nuestras líneas</span><h2 class="rv">Para cada <em>jornada</em></h2>' + pl() +
        '<div class="g">' +
          '<a class="pc" href="/san-sebastian/">' + vid('m02') + '<div><small>Florecer en todos los colores</small><b>San Sebastián</b><p>La naturaleza nos inspira y nuestros San Sebastián le ponen color a tu rutina.</p></div></a>' +
          '<a class="pc" href="/search/?q=urdin">' + vid('m03') + '<div><small>Nueva</small><b>Chaqueta Urdin</b><p>Diseño, comodidad y funcionalidad para cada momento de tu jornada.</p></div></a>' +
          '<a class="pc" href="/mujer/superflex/">' + vid('m04') + '<div><small>Con elastano</small><b>SuperFlex</b><p>Chaquetas y pantalones de tela Arciel con 1,5% de elastano.</p></div></a>' +
          '<a class="pc" href="/capsula-cafe/">' + img('f12') + '<div><small>Completamos la cápsula</small><b>Cápsula Café</b></div></a>' +
          '<a class="pc" href="/linea-institucional/">' + img('f11') + '<div><small>Para tu equipo</small><b>Línea institucional</b></div></a>' +
        '</div></div></div>' +
      '<div class="gn-am"><div class="wr"><span class="et rv">Probador</span><h2 class="rv">Armá tu <em>ambo</em></h2>' + pl() +
        '<p class="ld rv">Elegí la chaqueta y el pantalón, mirá cómo quedan juntos y sumá el ambo al carrito en tu talle.</p>' +
        '<div class="tb"><button type="button" class="on" data-g="mujer">Mujer</button><button type="button" data-g="hombre">Hombre</button></div>' +
        '<div class="lay"><div class="mq rv"><div class="a"></div><div class="b"></div><span class="cs"></span></div>' +
        '<div class="sel"><div class="tt c">Chaqueta <span></span></div><div class="rl c"></div><div class="tt p">Pantalón <span></span></div><div class="rl p"></div>' +
        '<div class="tt">Talle</div><div class="tl"></div><div class="rs"></div><div class="ms"></div></div></div></div></div>' +
      '<div class="gn-pr"><div class="wr"><span class="et rv">La tienda</span><h2 class="rv">Últimos <em>ingresos</em></h2>' + pl() +
        '<div class="tb"><button type="button" class="on" data-r="/mujer/">Mujer</button><button type="button" data-r="/hombre/">Hombre</button><button type="button" data-r="/san-sebastian/">San Sebastián</button><button type="button" data-r="/oferta/">Ofertas</button><button type="button" data-r="/accesorios/">Accesorios</button></div>' +
        '<div class="gn-grid"></div><div class="mas"><a class="bt mr" href="/mujer/">Ver todo ' + ICO.fl + '</a></div></div></div>' +
      '<div class="gn-an"><div class="wr"><span class="et rv">2026</span><h2 class="rv">Creo que no hicimos <em>nada</em> este año…</h2>' +
        '<p class="ld rv">Hasta que miramos hacia atrás: nuevos proyectos, lanzamientos, desafíos, encuentros y muchísimo trabajo. Así fue, mes por mes.</p>' +
        '<div class="g">' + MESES.map(function (m, i) { return '<div class="mes pc">' + (m[2] ? vid(m[1]) : img(m[1])) + '<b>' + (i + 1) + '</b></div>'; }).join('') + '</div>' +
        '<div class="lin"><svg viewBox="0 0 800 30" preserveAspectRatio="none"><path d="M0 15h120l8-10 8 20 9-24 9 28 7-14h180l8-10 8 20 9-24 9 28 7-14h180l8-10 8 20 9-24 9 28 7-14h170" fill="none" stroke="currentColor" stroke-width="2"/></svg></div></div></div>' +
      '<div class="gn-md"><div class="wr"><span class="et rv">#GuernicaFav</span><h2 class="rv">De la facu a la <em>guardia</em></h2>' + pl() +
        '<div class="cj">' + ['f25', 'f17', 'f18', 'f20', 'f22', 'f24', 'f19', 'f23'].map(function (f) { return '<a class="pc" href="' + IG + '" target="_blank" rel="noopener">' + img(f) + '</a>'; }).join('') + '</div>' +
        '<div class="cita rv">Una mirada hacia atrás en este año con el conteo de mis últimas materias en Ciencias Médicas UBA, y siempre con Guernica que me acompañó de principio a fin.<small>Un estudiante de la comunidad, en Instagram</small></div></div></div>' +
      '<div class="gn-ta"><div class="wr"><span class="et rv">Guía</span><h2 class="rv">¿Qué talle <em>soy?</em></h2>' + pl() +
        '<div class="lay"><figure class="rv">' + vid('m07') + '</figure><div class="ps">' +
          '<div class="rv"><span class="n">1</span><div><b>Agarrá una prenda que te quede cómoda</b><p>Apoyala sobre una mesa y medila, así la comparás con nuestras tablas.</p></div></div>' +
          '<div class="rv"><span class="n">2</span><div><b>Usá ¿Qué talle soy? en cada producto</b><p>Cargás las medidas y te decimos el talle.</p></div></div>' +
          '<div class="rv"><span class="n">3</span><div><b>Las chaquetas de mujer se ajustan</b><p>Tienen tiras a la altura de la cintura que ajustan hasta 10 cm.</p></div></div>' +
          '<div class="rv"><span class="n">4</span><div><b>Telas Arciel</b><p>65% poliéster y 35% viscosa; la línea SuperFlex suma 1,5% de elastano.</p></div></div>' +
          '<div class="bts rv"><a class="bt mr" href="/tabla-de-talles/">Tabla de talles ' + ICO.fl + '</a><a class="bt ln" href="/como-cuidar-miguernica/">Cómo cuidar tu Guernica</a></div>' +
        '</div></div></div></div>' +
      '<div class="gn-lc"><div class="wr"><span class="et rv">Visitanos</span><h2 class="rv">Nuestros <em>locales</em></h2>' + pl() +
        '<div class="g"><figure class="rv">' + vid('m09') + '</figure><div style="display:grid;gap:10px">' +
          '<div class="lo rv"><span class="i">' + ICO.pin + '</span><div><small>Rosario</small><b>Corrientes 532</b><a href="https://www.google.com/maps/search/?api=1&query=Corrientes+532+Rosario" target="_blank" rel="noopener">Cómo llegar ' + ICO.fl + '</a></div></div>' +
          '<div class="lo rv"><span class="i">' + ICO.pin + '</span><div><small>Rosario</small><b>Av. Francia 735</b><p>Retiro de compras online de lunes a viernes de 8:30 a 17:30 y sábados de 9:30 a 12:30.</p><a href="https://www.google.com/maps/search/?api=1&query=Av.+Francia+735+Rosario" target="_blank" rel="noopener">Cómo llegar ' + ICO.fl + '</a></div></div>' +
          '<div class="lo rv"><span class="i">' + ICO.pin + '</span><div><small>CABA</small><b>Ayacucho 1015</b><a href="https://www.google.com/maps/search/?api=1&query=Ayacucho+1015+CABA" target="_blank" rel="noopener">Cómo llegar ' + ICO.fl + '</a></div></div>' +
        '</div></div></div></div>' +
      '<div class="gn-gf"><div class="wr"><div class="cj rv"><figure>' + vid('m05') + '</figure><div class="tx"><span class="et">Gift Cards</span><h2>¿No sabés qué <em style="color:#fff">talle?</em></h2>' +
        '<p>Vos elegís el regalo y esa persona el Guernica que más le guste, sin miedo a equivocarte con el modelo, el color o el talle.</p><a class="bt bl" href="/giftcards/">Regalar una Gift Card ' + ICO.fl + '</a></div></div></div></div>' +
      '<div class="gn-fq"><div class="wr"><span class="et rv">Ayuda</span><h2 class="rv">Preguntas <em>frecuentes</em></h2>' + pl() +
        FAQ.map(function (f) { return '<div class="it rv"><button type="button">' + f[0] + '<i>' + ICO.mas + '</i></button><div class="rp"><p>' + f[1] + '</p></div></div>'; }).join('') +
        '<div class="wa rv"><p>¿Te quedó una duda? Te respondemos por WhatsApp</p><a class="bt mr" href="' + WA + '" target="_blank" rel="noopener">' + ICO.wa + ' Escribinos</a></div></div></div>' +
      '<div class="gn-ig"><div class="wr"><span class="et rv">Instagram</span><h2 class="rv">Seguinos en <em>@guernicaindumentaria</em></h2><p class="us rv">79,5 mil personas ya nos siguen</p><div class="g">' +
        ['f28', 'f26', 'f30', 'f27', 'f02', 'f14'].map(function (f) { return '<a class="pc" href="' + IG + '" target="_blank" rel="noopener">' + img(f) + '</a>'; }).join('') + '</div></div></div>' +
      '<div class="gn-fn">' + vid('m06') + '<div class="tx"><div class="fm rv">Guernica</div><h2 class="rv">Tu próxima guardia, con <em style="color:#fff">estilo</em></h2><a class="bt bl rv" href="/mujer/">Ver la tienda ' + ICO.fl + '</a></div></div>' +
      '</section>';
    var sec = h(html);
    main.insertBefore(sec, main.firstChild);
    body.classList.add('gn-hide-home');
    var gr = $('.gn-pr .gn-grid', sec), mas = $('.gn-pr .mas a', sec);
    llenar(gr, '/mujer/');
    $$('.gn-pr .tb button', sec).forEach(function (b) {
      b.onclick = function () { $$('.gn-pr .tb button', sec).forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); llenar(gr, b.getAttribute('data-r')); mas.setAttribute('href', b.getAttribute('data-r')); };
    });
    $$('.gn-hl button', sec).forEach(function (b) { b.onclick = function () { abrirHL(b.getAttribute('data-hl')); }; });
    $$('.gn-fq .it', sec).forEach(function (it) { $('button', it).onclick = function () { var on = it.classList.toggle('on'); $('.rp', it).style.maxHeight = on ? $('.rp p', it).scrollHeight + 30 + 'px' : '0'; }; });
    ambo($('.gn-am', sec));
    revelar(sec); videosVisibles(sec);
  }

  // ---------- categoría ----------
  var CATS = [
    [/^\/mujer/, 'Para ella', 'Mujer', 'Chaquetas, pantalones, SuperFlex, ambos completos y guardapolvos.', 'm04', 1],
    [/^\/hombre/, 'Para él', 'Hombre', 'Chaquetas, pantalones, SuperFlex, ambos completos, guardapolvos y cofias.', 'f16'],
    [/^\/san-sebastian/, 'Florecer en todos los colores', 'San Sebastián', 'Nuestros San Sebastián le ponen color a tu rutina.', 'm02', 1],
    [/^\/capsula-cafe|^\/cafe/, 'Completamos la cápsula', 'Cápsula Café', 'Chaquetas y pantalones en tonos café para combinar.', 'f12'],
    [/^\/linea-institucional/, 'Para tu equipo', 'Línea institucional', 'Uniformes para equipos e instituciones. Escribinos por WhatsApp y armamos el pedido.', 'f11'],
    [/^\/(oferta|sale|outlet|gran-barata)/, 'Oportunidades', 'Ofertas', 'Modelos seleccionados con descuento, y el 15% por transferencia se suma.', 'f26'],
    [/^\/accesorios/, 'Detalles', 'Accesorios', 'Cofias y colitas de pelo para completar tu look.', 'f30'],
    [/^\/giftcards/, 'Para regalar', 'Gift Cards', 'Vos elegís el regalo y esa persona el Guernica que más le guste.', 'm05', 1],
    [/./, 'Ambos Guernica', 'Tienda', 'Ambos y uniformes médicos para profesionales y estudiantes de la salud.', 'm01', 1]
  ];
  function categoria() {
    if ($('.gn-cb')) return;
    var ref = $('#ns-section-heading') || $('#ns-section-product_list');
    if (!ref) return;
    var r = location.pathname, c = CATS[CATS.length - 1];
    for (var i = 0; i < CATS.length; i++) if (CATS[i][0].test(r)) { c = CATS[i]; break; }
    var b = h('<div class="gnx gn-cb"><div class="cj pc"><figure>' + (c[5] ? vid(c[4]) : img(c[4])) + '</figure><div><small>' + c[1] + '</small><b>' + c[2] + '</b><p>' + c[3] + '</p></div></div>' +
      '<div class="bn"><div><span>' + ICO.banco + '</span>15% OFF con transferencia</div><div><span>' + ICO.tarjeta + '</span>6 cuotas sin interés</div><div><span>' + ICO.camion + '</span>Envío gratis desde $200.000</div><div><span>' + ICO.cambio + '</span>Primer cambio gratis</div></div></div>');
    ref.parentNode.insertBefore(b, ref);
    body.classList.add('gn-hide-cat');
    revelar(b); videosVisibles(b);
  }

  // ---------- ficha ----------
  function descripcion() {
    var uc = $('#ns-block-description .user-content'); if (!uc || $('.gn-ds', uc)) return;
    var kids = $$(':scope > *', uc); if (!kids.length) return;
    var out = [], tela = '', sigTela = false;
    kids.forEach(function (k) {
      var tx = k.textContent.replace(/\s+/g, ' ').trim(); if (!tx) return;
      if (k.tagName === 'UL' || k.tagName === 'OL') {
        var lis = $$('li', k).map(function (x) { return x.textContent.replace(/\s+/g, ' ').trim(); }).filter(Boolean);
        if (lis.length) out.push('<ul>' + lis.map(function (x) { return '<li><span class="i">' + ICO.ok + '</span><span>' + esc(x) + '</span></li>'; }).join('') + '</ul>');
        return;
      }
      if (/composici[oó]n/i.test(tx) && tx.length < 40) { sigTela = true; return; }
      if (sigTela || /\d+\s*%\s*poli/i.test(tx)) { tela = tx; sigTela = false; return; }
      if (/:$/.test(tx) && tx.length < 50) { out.push('<h4>' + esc(tx.replace(/:$/, '')) + '</h4>'); return; }
      out.push('<p>' + esc(tx) + '</p>');
    });
    if (!out.length && !tela) return;
    uc.insertBefore(h('<div class="gnx gn-ds"><div class="hd"><span>Ficha técnica</span><i>Guernica</i></div>' + out.join('') +
      (tela ? '<div class="tl"><span>' + ICO.tela + '</span><div><b>Composición de la tela</b><small>' + esc(tela) + '</small></div></div>' : '') + '</div>'), uc.firstChild);
    body.classList.add('gn-dsok');
  }
  function ficha() {
    if ($('.gn-px')) return;
    var form = $('#product_form');
    if (form && !$('.gn-fx')) {
      form.parentNode.insertBefore(h('<div class="gnx gn-fx">' +
        '<div><span>' + ICO.banco + '</span><div><b>15% OFF con transferencia</b><small>Se suma a todas las promos.</small></div></div>' +
        '<div><span>' + ICO.tarjeta + '</span><div><b>6 cuotas sin interés</b><small>Con tarjetas de crédito.</small></div></div>' +
        '<div><span>' + ICO.cambio + '</span><div><b>Primer cambio gratis</b><small>Si el talle no te queda, tenés 20 días corridos.</small></div></div>' +
        '<div><span>' + ICO.pin + '</span><div><b>Retiro gratis en Rosario</b><small>Av. Francia 735, o envío gratis desde $200.000.</small></div></div></div>'), form.nextSibling);
    }
    descripcion();
    var bloque = h('<section class="gnx gn-px"><div class="wr"><span class="et rv">Antes de comprar</span><h2 class="rv">Elegí bien tu <em>talle</em></h2>' + pl() +
      '<div class="lay"><figure class="pc">' + vid('m07') + '</figure><div class="ps">' +
        '<div class="rv"><b>Medí una prenda tuya</b><p>Apoyala sobre una mesa y compará con la tabla.</p></div>' +
        '<div class="rv"><b>Chaquetas de mujer</b><p>Las tiras de la cintura ajustan hasta 10 cm.</p></div>' +
        '<div class="rv"><b>Ambos completos</b><p>Chaqueta y pantalón vienen en el mismo talle.</p></div>' +
        '<div class="rv"><a href="/tabla-de-talles/">Ver tabla de talles</a></div>' +
        '<div class="rv"><a href="' + WA + '" target="_blank" rel="noopener">Consultar por WhatsApp</a></div>' +
      '</div></div></div></section>');
    var ref = $('#ns-section-complementary_products') || $('#ns-section-alternative_products');
    if (ref && ref.parentNode) ref.parentNode.insertBefore(bloque, ref); else { var f = $('footer'); if (f) f.parentNode.insertBefore(bloque, f); }
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito (panel lateral) ----------
  function numero(t) { return parseFloat(String(t || '').replace(/[^\d,]/g, '').replace(',', '.')) || 0; }
  function tip() {
    var modal = $('#modal-cart'); if (!modal) return;
    var lista = $('.js-ajax-cart-list', modal); if (!lista) return;
    var viejo = $('.gn-cx', modal), items = $$('.js-cart-item', lista);
    if (!items.length) { quitar(viejo); return; }
    var sub = numero(($('.js-cart-subtotal', modal) || $('[data-store="cart-subtotal"]', modal) || {}).textContent);
    var q = 0, nombres = '';
    items.forEach(function (it) { var i = $('.js-cart-quantity-input', it); q += i ? parseInt(i.value, 10) || 1 : 1; nombres += ' ' + it.textContent.replace(/\s+/g, ' ').toUpperCase(); });
    var firma = sub + '|' + q + '|' + items.length;
    if (viejo && viejo.getAttribute('data-f') === firma) return;
    quitar(viejo);
    var falta = 200000 - sub;
    var tieneCh = /CHAQUETA/.test(nombres), tienePa = /PANTAL/.test(nombres);
    var cx = h('<div class="gnx gn-cx"><div class="tt">Tu pedido <i>Guernica</i></div>' +
      (sub ? '<div class="br"><u style="width:' + Math.min(100, sub / 200000 * 100) + '%"></u></div><div class="ms">' + (falta > 0 ? 'Te faltan <b>' + plata(falta) + '</b> para el envío gratis.' : '<b>Ya tenés envío gratis.</b>') + '</div>' : '') +
      '<div class="ms">' + (q >= 2 ? 'Llevás <b>' + q + ' prendas</b>: tenés 7% OFF, y el 15% por transferencia se suma.' : 'Sumá <b>una prenda más</b> y tenés 7% OFF llevando 2 o más.') + '</div>' +
      '<div class="sp"></div><div class="tt">' + (tieneCh && !tienePa ? 'Completá tu ambo con un pantalón' : tienePa && !tieneCh ? 'Completá tu ambo con una chaqueta' : 'Sumá a tu pedido') + '</div><div class="g"></div></div>');
    cx.setAttribute('data-f', firma);
    lista.insertAdjacentElement('afterend', cx);
    var g = /HOMBRE/.test(nombres) && !/MUJER/.test(nombres) ? 'hombre' : 'mujer';
    var ruta = tieneCh && !tienePa ? AMBO[g][1] : tienePa && !tieneCh ? AMBO[g][0] : '/accesorios/';
    traer(ruta).then(function (ps) {
      var sel = ps.filter(function (p) { return p.hay && nombres.indexOf(p.nombre.toUpperCase()) < 0; }).slice(0, 3);
      if (!sel.length) return;
      $('.g', cx).innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(p.nombre) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('');
    });
  }
  function carrito() {
    var abrir = false; try { abrir = sessionStorage.getItem('gnAbrirCarrito'); sessionStorage.removeItem('gnAbrirCarrito'); } catch (e) {}
    if (abrir) setTimeout(function () { var b = $('.js-modal-open-private[data-target="#modal-cart"]') || $('[data-target="#modal-cart"]'); if (b) b.click(); }, 900);
    document.addEventListener('click', function () { setTimeout(tip, 900); });
    setInterval(tip, 1500);
    tip();
  }

  // ---------- intro: el electro dibuja la firma y se corre la cortina del box ----------
  function intro() {
    var ss; try { ss = window.sessionStorage; } catch (e) { return; }
    if (T !== 'home' || ss.getItem('gnIntro')) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    ss.setItem('gnIntro', '1');
    var aros = ''; for (var i = 0; i < 14; i++) aros += '<i style="left:' + (3 + i * 7) + '%"></i>';
    var el = h('<div class="gn-intro"><div class="cr"></div><div class="rl">' + aros + '</div><div class="cn">' +
      '<svg class="ecg" viewBox="0 0 200 40" preserveAspectRatio="none"><path d="' + ECG + '"/></svg>' +
      '<svg class="fr" viewBox="-220 -70 440 140"><text x="0" y="14" text-anchor="middle" dominant-baseline="middle">Guernica</text></svg>' +
      '<div class="tg">Ambos · Rosario · CABA</div></div></div>');
    body.appendChild(el);
    var fuera = function () { el.classList.add('fuera'); setTimeout(function () { el.classList.add('fin'); }, 1050); setTimeout(function () { quitar(el); }, 1500); };
    var t = setTimeout(fuera, 3300);
    el.addEventListener('click', function () { clearTimeout(t); fuera(); });
  }
  function firma() {
    if (window.__nvxFirma || $('script[src*="nevux.ar/firma.js"]')) return;
    var sc = document.createElement('script'); sc.src = 'https://nevux.ar/firma.js'; sc.defer = true; document.head.appendChild(sc);
  }
  function iniciar() {
    if (!$('#gn-css')) { var st = document.createElement('style'); st.id = 'gn-css'; st.textContent = css; document.head.appendChild(st); }
    body.classList.add('gn-on');
    intro();
    if (T === 'home') portada();
    if (T === 'category' || T === 'search') categoria();
    if (T === 'product') ficha();
    carrito();
    firma();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
