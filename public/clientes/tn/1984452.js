/* Nevux · diseño a medida para KINGU® (kingu.com.ar)
   Concepto: "40 GRADOS · RACE DAY" — streetwear de Rosario con estética de motocross,
   números de carrera, calor y tipografía gótica del logo.
*/
(function () {
  if (window.__nvxKingu) return;
  window.__nvxKingu = true;

  var M = 'https://nevux.ar/clientes/kingu/';
  var WA = '543416930588';
  var IG = 'https://www.instagram.com/kingu.arg/';
  var CUOTAS = 100000, GRATIS = 130000;
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    flecha: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    tarj: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/></svg>',
    camion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 6h12v10H2zM14 10h4l4 3v3h-8"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    banco: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
    mas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
    estrella: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.3L12 17.6 5.7 21.5l1.7-7.3L2 9.5l7.1-.6z"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;800;900&family=Inter+Tight:wght@400;500;600;700&family=UnifrakturMaguntia&display=swap');\
.kg{--n:#0E0E0E;--h:#F1EDE4;--r:#E2231A;--t:#B98A55;--g:#8A847A;--fd:'Big Shoulders Display',Impact,sans-serif;--fb:'Inter Tight',system-ui,sans-serif;--fg:'UnifrakturMaguntia',serif;font-family:var(--fb);color:var(--n);-webkit-font-smoothing:antialiased}\
.kg *{box-sizing:border-box}.kg a{color:inherit;text-decoration:none}.kg img,.kg video{display:block;width:100%;height:100%;object-fit:cover}\
.kg svg{width:20px;height:20px;flex:none}\
.kg-in{max-width:1240px;margin:0 auto;padding:0 18px}\
.kg .lb{font:700 11px/1 var(--fb);letter-spacing:.22em;text-transform:uppercase;display:inline-flex;gap:8px;align-items:center}\
.kg .lb:before{content:'';width:18px;height:2px;background:var(--r)}\
.kg h2{font:900 clamp(46px,13vw,120px)/.84 var(--fd);text-transform:uppercase;letter-spacing:-.01em;margin:14px 0 18px}\
.kg h2 em{font-style:normal;color:var(--r)}\
.kg .gt{font-family:var(--fg);font-weight:400;text-transform:none;letter-spacing:0}\
.kg .bt{display:inline-flex;align-items:center;gap:10px;font:800 17px/1 var(--fd);letter-spacing:.06em;text-transform:uppercase;padding:16px 22px;background:var(--r);color:#fff;border:0;clip-path:polygon(0 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%)}\
.kg .bt.cl{background:var(--h);color:var(--n)}\
.kg .bt.ng{background:var(--n);color:#fff}\
.kg .rv{opacity:0;transform:translateY(26px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}.kg .rv.in{opacity:1;transform:none}\
body.kg-on .js-home-sections-container{display:none!important}\
.kg-home{background:var(--h)}\
/* hero */\
.kg-hero{position:relative;height:calc(100svh - 40px);min-height:620px;max-height:980px;background:var(--n);color:#fff;overflow:hidden}\
.kg-hero video{position:absolute;inset:0;opacity:.78}\
.kg-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,14,14,.55) 0,rgba(14,14,14,0) 30%,rgba(14,14,14,0) 50%,rgba(14,14,14,.92) 100%)}\
.kg-hero .tp{position:absolute;z-index:2;top:16px;left:18px;right:18px;display:flex;justify-content:space-between;font:700 10.5px/1.4 var(--fb);letter-spacing:.2em;text-transform:uppercase}\
.kg-hero .tp b{color:var(--r)}\
.kg-hero .gr{position:absolute;z-index:2;left:0;right:0;top:18%;text-align:center;pointer-events:none}\
.kg-hero .gr b{display:block;font:900 clamp(170px,58vw,430px)/.78 var(--fd);letter-spacing:-.04em;color:transparent;-webkit-text-stroke:2px rgba(255,255,255,.92);animation:kgCal 3.4s ease-in-out infinite}\
.kg-hero .gr b sup{font-size:.42em;vertical-align:.95em;-webkit-text-stroke:0;color:var(--r)}\
@keyframes kgCal{0%,100%{transform:skewX(0) scaleY(1);filter:blur(0)}50%{transform:skewX(-1.5deg) scaleY(1.015);filter:blur(.6px)}}\
.kg-hero .bx{position:absolute;z-index:2;left:18px;right:18px;bottom:26px}\
.kg-hero .bx small{display:block;font:600 12px/1.3 var(--fb);letter-spacing:.2em;text-transform:uppercase;opacity:.85}\
.kg-hero h1{font:900 clamp(54px,15vw,120px)/.84 var(--fd);text-transform:uppercase;margin:8px 0 6px}\
.kg-hero p{font:400 15px/1.45 var(--fb);max-width:430px;opacity:.9;margin:0 0 18px}\
.kg-hero .cta{display:flex;gap:10px;flex-wrap:wrap}\
.kg-hero .pl{position:absolute;z-index:2;right:18px;top:62px;width:76px;height:64px;background:var(--h);color:var(--n);border-radius:10px 10px 18px 18px;display:grid;place-items:center;font:900 40px/1 var(--fd);transform:rotate(6deg);box-shadow:0 8px 24px rgba(0,0,0,.35)}\
.kg-hero .pl:before{content:'KNG';position:absolute;top:5px;font:800 8px/1 var(--fb);letter-spacing:.3em;color:var(--r)}\
/* ticker */\
.kg-tk{background:var(--r);color:#fff;overflow:hidden;white-space:nowrap;border-block:2px solid var(--n)}\
.kg-tk div{display:inline-flex;gap:26px;padding:12px 0;animation:kgTk 34s linear infinite;font:800 18px/1 var(--fd);letter-spacing:.06em;text-transform:uppercase}\
.kg-tk span{display:inline-flex;gap:26px;align-items:center}.kg-tk svg{width:14px;height:14px;color:var(--n)}\
@keyframes kgTk{to{transform:translateX(-50%)}}\
/* drop */\
.kg-dr{padding:64px 0 56px;background:var(--h)}\
.kg-dr .top{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:22px}\
.kg-dr .top figure{margin:0;aspect-ratio:4/5;overflow:hidden;position:relative;background:#ddd}\
.kg-dr .top figure small{position:absolute;left:10px;bottom:10px;background:var(--n);color:#fff;font:700 10px/1 var(--fb);letter-spacing:.18em;text-transform:uppercase;padding:7px 9px}\
.kg-dr .sb{display:flex;justify-content:space-between;align-items:end;gap:16px;margin-bottom:14px}\
.kg-dr .sb p{margin:0;font:400 14.5px/1.5 var(--fb);color:#3b3833;max-width:430px}\
.kg-rl{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 18px 14px;margin:0 -18px;scrollbar-width:none}\
.kg-rl::-webkit-scrollbar{display:none}\
.kg-pc{flex:0 0 62%;max-width:280px;scroll-snap-align:start;background:#fff;position:relative;display:flex;flex-direction:column;border:2px solid var(--n)}\
.kg-pc .im{aspect-ratio:1/1.12;background:#fff;position:relative;overflow:hidden}\
.kg-pc .im img{object-fit:contain;padding:8%;transition:transform .5s}.kg-pc:hover .im img{transform:scale(1.05)}\
.kg-pc .nr{position:absolute;top:8px;left:8px;font:900 26px/1 var(--fd);color:var(--n)}\
.kg-pc .nr:before{content:'#';color:var(--r);font-size:.7em;vertical-align:.25em}\
.kg-pc .bd{position:absolute;top:10px;right:8px;background:var(--r);color:#fff;font:700 10px/1 var(--fb);letter-spacing:.1em;padding:6px 7px;text-transform:uppercase}\
.kg-pc .tx{padding:12px 12px 14px;border-top:2px solid var(--n);display:flex;flex-direction:column;gap:4px;flex:1}\
.kg-pc .tx b{font:800 20px/1 var(--fd);text-transform:uppercase;letter-spacing:.02em}\
.kg-pc .pr{font:700 15px/1.2 var(--fb)}.kg-pc .pr s{color:var(--g);font-weight:400;margin-left:6px;font-size:13px}\
.kg-pc .cu{font:500 11.5px/1.3 var(--fb);color:var(--r)}\
.kg-gd{display:grid;grid-template-columns:1fr 1fr;gap:10px}.kg-gd .kg-pc{max-width:none}\
/* fit */\
.kg-ft{background:var(--n);color:#fff;padding:64px 0}\
.kg-ft h2{color:#fff}\
.kg-ft .lay{display:grid;gap:18px}.kg-ft .lay>*{min-width:0}\
.kg-ft .mq{background:#fff;position:relative;border:2px solid #fff;aspect-ratio:4/5;max-height:520px;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4% 10%}\
.kg-ft .mq .a,.kg-ft .mq .b{width:100%;flex:1;min-height:0;position:relative}\
.kg-ft .mq img{object-fit:contain;transition:opacity .3s,transform .35s}\
.kg-ft .mq .b{margin-top:-6%}\
.kg-ft .mq .c{position:absolute;right:10px;bottom:10px;width:24%;aspect-ratio:1;background:#fff;border:2px solid var(--n)}\
.kg-ft .mq .c img{object-fit:contain;padding:8%}\
.kg-ft .mq .tag{position:absolute;left:10px;top:10px;background:var(--n);color:#fff;font:800 14px/1 var(--fd);letter-spacing:.12em;padding:7px 9px;text-transform:uppercase}\
.kg-ft .fila{margin-bottom:12px}\
.kg-ft .fila>small{display:flex;justify-content:space-between;font:700 11px/1 var(--fb);letter-spacing:.2em;text-transform:uppercase;color:#bdb6aa;margin-bottom:8px}\
.kg-ft .ops{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:4px}.kg-ft .ops::-webkit-scrollbar{display:none}\
.kg-ft .ops button{flex:0 0 86px;height:96px;background:#fff;border:2px solid transparent;padding:6px;cursor:pointer;position:relative}\
.kg-ft .ops button img{object-fit:contain}\
.kg-ft .ops button.on{border-color:var(--r);box-shadow:0 0 0 2px var(--r)}\
.kg-ft .ops button i{position:absolute;left:0;right:0;bottom:0;background:rgba(14,14,14,.82);color:#fff;font:600 9px/1.2 var(--fb);padding:3px 2px;text-align:center;font-style:normal;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\
.kg-ft .tot{border:2px solid #fff;padding:16px;margin-top:6px}\
.kg-ft .tot .ln{display:flex;justify-content:space-between;font:500 13.5px/1.5 var(--fb);color:#d9d3c8}\
.kg-ft .tot .ln a{text-decoration:underline;text-underline-offset:3px}\
.kg-ft .tot .sm{display:flex;justify-content:space-between;align-items:end;margin:10px 0 12px;border-top:1px dashed #555;padding-top:12px}\
.kg-ft .tot .sm b{font:900 44px/1 var(--fd)}\
.kg-term{position:relative;height:16px;background:#2a2a2a;border:2px solid #fff;margin:22px 0 30px}\
.kg-term i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#F6B01E,var(--r));transition:width .6s cubic-bezier(.2,.7,.2,1)}\
.kg-term span{position:absolute;top:-2px;bottom:-2px;width:2px;background:#fff}\
.kg-term span em{position:absolute;top:20px;transform:translateX(-50%);white-space:nowrap;font:600 10px/1.2 var(--fb);letter-spacing:.06em;font-style:normal;color:#bdb6aa;text-transform:uppercase;text-align:center}\
.kg-term span.ok em{color:#fff}\
.kg-ft .msg{font:600 14px/1.4 var(--fb);color:#fff;min-height:40px}\
.kg-ft .msg b{color:#F6B01E}\
/* categorías */\
.kg-ca{padding:64px 0;background:var(--h)}\
.kg-ca .gd{display:grid;grid-template-columns:1fr 1fr;gap:10px}\
.kg-ca a{position:relative;aspect-ratio:3/4;overflow:hidden;background:var(--n);display:block}\
.kg-ca a img{opacity:.88;transition:transform .7s,opacity .4s}.kg-ca a:hover img{transform:scale(1.06);opacity:1}\
.kg-ca a:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(14,14,14,.85))}\
.kg-ca .pl{position:absolute;z-index:2;top:10px;left:10px;width:54px;height:46px;background:var(--h);border-radius:7px 7px 14px 14px;display:grid;place-items:center;font:900 26px/1 var(--fd);color:var(--n)}\
.kg-ca .pl:before{content:'KNG';position:absolute;top:4px;font:800 6.5px/1 var(--fb);letter-spacing:.25em;color:var(--r)}\
.kg-ca b{position:absolute;z-index:2;left:12px;right:12px;bottom:12px;color:#fff;font:900 30px/.9 var(--fd);text-transform:uppercase;display:flex;justify-content:space-between;align-items:end}\
.kg-ca b svg{width:22px;height:22px;color:var(--r)}\
/* race day lookbook */\
.kg-lk{background:var(--n);color:#fff;padding:64px 0 54px;overflow:hidden}\
.kg-lk h2{color:#fff}\
.kg-lk .st{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;padding:12px 18px;margin:0 -18px;scrollbar-width:none;background:repeating-linear-gradient(90deg,#fff 0 8px,transparent 8px 18px) top/100% 6px no-repeat,repeating-linear-gradient(90deg,#fff 0 8px,transparent 8px 18px) bottom/100% 6px no-repeat}\
.kg-lk .st::-webkit-scrollbar{display:none}\
.kg-lk figure{flex:0 0 64%;max-width:300px;margin:0;aspect-ratio:4/5;position:relative;scroll-snap-align:start;overflow:hidden}\
.kg-lk figure small{position:absolute;left:8px;bottom:8px;font:800 15px/1 var(--fd);letter-spacing:.08em;text-transform:uppercase;background:var(--r);padding:5px 7px}\
.kg-lk figure em{position:absolute;right:8px;top:8px;font:600 10px/1 var(--fb);font-style:normal;letter-spacing:.14em;color:#fff;text-shadow:0 1px 4px #000}\
.kg-lk .ch{display:flex;align-items:center;gap:12px;margin-top:14px;font:600 12px/1.4 var(--fb);color:#bdb6aa}\
.kg-lk .ch i{flex:1;height:12px;background:repeating-conic-gradient(#fff 0 25%,#0E0E0E 0 50%) 0 0/12px 12px}\
/* styling */\
.kg-sy{padding:64px 0;background:var(--h)}\
.kg-sy .rw{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -18px;padding:4px 18px 6px;scrollbar-width:none}.kg-sy .rw::-webkit-scrollbar{display:none}\
.kg-sy figure{flex:0 0 58%;max-width:270px;margin:0;scroll-snap-align:start}\
.kg-sy figure .vd{aspect-ratio:9/16;overflow:hidden;border:2px solid var(--n);background:#222}\
.kg-sy figcaption{display:flex;justify-content:space-between;gap:8px;margin-top:8px;font:800 17px/1.1 var(--fd);text-transform:uppercase}\
.kg-sy figcaption span{font:500 12px/1.3 var(--fb);color:var(--g);text-transform:none;text-align:right}\
/* woman */\
.kg-wm{background:#fff;padding:64px 0}\
.kg-wm h2 .gt{color:var(--r);font-size:.78em}\
.kg-wm .gd{display:grid;grid-template-columns:1.1fr 1fr;grid-template-rows:auto auto;gap:8px}\
.kg-wm .gd>*{overflow:hidden;position:relative;margin:0;background:#eee}\
.kg-wm .v1{grid-row:span 2;aspect-ratio:9/16}\
.kg-wm .v2{aspect-ratio:4/5}.kg-wm .f1{aspect-ratio:4/5}\
.kg-wm .ph{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}.kg-wm .ph figure{margin:0;aspect-ratio:3/4;overflow:hidden}\
.kg-wm .bs{display:flex;justify-content:space-between;align-items:center;gap:14px;margin-top:18px}\
.kg-wm .bs p{margin:0;font:400 14px/1.45 var(--fb);color:#3b3833}\
/* manifiesto */\
.kg-mf{position:relative;background:var(--n);color:#fff;overflow:hidden;padding:90px 0}\
.kg-mf video{position:absolute;inset:0;opacity:.38}\
.kg-mf .kg-in{position:relative;z-index:2}\
.kg-mf .q{font:900 clamp(44px,12vw,104px)/.9 var(--fd);text-transform:uppercase;margin:16px 0 20px}\
.kg-mf .q em{font-style:normal;color:var(--r)}\
.kg-mf p{font:400 16px/1.55 var(--fb);max-width:560px;color:#e7e1d7;margin:0 0 12px}\
.kg-mf .sg{font:400 46px/1 var(--fg);color:#fff;margin-top:20px}\
/* locales */\
.kg-lc{background:var(--h);padding:64px 0}\
.kg-lc .lay{display:grid;gap:12px}\
.kg-lc .vd{aspect-ratio:4/5;overflow:hidden;position:relative;border:2px solid var(--n)}\
.kg-lc .vd small{position:absolute;left:10px;top:10px;background:var(--h);font:700 10px/1 var(--fb);letter-spacing:.18em;padding:7px 9px;text-transform:uppercase}\
.kg-lc .lo{display:block;border:2px solid var(--n);background:#fff;padding:16px;position:relative}\
.kg-lc .lo .nr{position:absolute;right:14px;top:10px;font:900 54px/1 var(--fd);color:var(--h);-webkit-text-stroke:2px var(--n)}\
.kg-lc .lo small{font:700 10.5px/1 var(--fb);letter-spacing:.2em;text-transform:uppercase;color:var(--r)}\
.kg-lc .lo b{display:block;font:900 34px/1 var(--fd);text-transform:uppercase;margin:8px 0 6px}\
.kg-lc .lo span{display:flex;gap:8px;align-items:center;font:500 14px/1.4 var(--fb)}\
.kg-lc .lo u{display:inline-flex;gap:6px;align-items:center;margin-top:12px;font:700 12px/1 var(--fb);letter-spacing:.14em;text-transform:uppercase;text-decoration:none;border-bottom:2px solid var(--r);padding-bottom:4px}\
.kg-lc .my{display:flex;justify-content:space-between;align-items:center;background:var(--n);color:#fff;padding:16px;gap:12px}\
.kg-lc .my b{font:800 22px/1 var(--fd);text-transform:uppercase}\
.kg-lc .my span{font:400 13px/1.4 var(--fb);color:#cfc8bc;display:block;margin-top:4px}\
/* beneficios */\
.kg-be{background:var(--n);color:#fff;border-top:2px solid var(--r)}\
.kg-be .g{display:grid;grid-template-columns:1fr 1fr}\
.kg-be .g>div{padding:20px 16px;border-right:1px solid #2c2c2c;border-bottom:1px solid #2c2c2c;display:flex;flex-direction:column;gap:6px}\
.kg-be svg{color:var(--r);width:24px;height:24px}\
.kg-be b{font:800 19px/1 var(--fd);text-transform:uppercase;letter-spacing:.02em}\
.kg-be span{font:400 12.5px/1.4 var(--fb);color:#bdb6aa}\
/* ig */\
.kg-ig{padding:56px 0 0;background:var(--h)}\
.kg-ig .hd{display:flex;justify-content:space-between;align-items:end;margin-bottom:14px}\
.kg-ig .hd b{font:900 34px/1 var(--fd);text-transform:uppercase}\
.kg-ig .gd{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}\
.kg-ig .gd a{aspect-ratio:1;overflow:hidden}.kg-ig .gd img{transition:transform .5s}.kg-ig .gd a:hover img{transform:scale(1.07)}\
/* fin */\
.kg-fin{background:#fff;padding:40px 0 54px;text-align:center}\
.kg-fin .vd{width:min(300px,70vw);aspect-ratio:9/16;margin:0 auto;overflow:hidden;max-height:420px}\
.kg-fin .vd video{object-fit:cover}\
.kg-fin .lg{font:400 clamp(70px,22vw,150px)/1 var(--fg);margin:6px 0 2px}\
.kg-fin small{display:block;font:700 11px/1.6 var(--fb);letter-spacing:.3em;text-transform:uppercase;color:var(--g)}\
/* categoría */\
.kg-cb{position:relative;background:var(--n);color:#fff;overflow:hidden;margin:0 0 18px}\
.kg-cb video{position:absolute;inset:0;opacity:.45}\
.kg-cb .in{position:relative;z-index:2;padding:34px 18px 20px;max-width:1240px;margin:0 auto}\
.kg-cb .n{display:block;font:900 clamp(64px,19vw,150px)/.82 var(--fd);text-transform:uppercase;margin:12px 0 10px}\
.kg-cb .s{display:block;font:400 14px/1.45 var(--fb);color:#e2dcd2;max-width:440px}\
.kg-cb .ch{display:flex;gap:8px;overflow-x:auto;margin-top:18px;scrollbar-width:none;padding-bottom:4px}.kg-cb .ch::-webkit-scrollbar{display:none}\
.kg-cb .ch a{flex:none;border:2px solid #fff;padding:9px 13px;font:800 15px/1 var(--fd);letter-spacing:.06em;text-transform:uppercase}\
.kg-cb .ch a.on{background:var(--r);border-color:var(--r)}\
body.kg-cat .js-item-product .js-item-name{font-family:'Big Shoulders Display',Impact,sans-serif!important;font-weight:800!important;font-size:18px!important;letter-spacing:.02em;text-transform:uppercase}\
/* ficha */\
.kg-fx{margin:6px 0 18px;display:flex;flex-direction:column;gap:10px}\
.kg-fx .wab{display:flex;align-items:center;justify-content:center;gap:10px;padding:15px;background:#25D366;color:#fff;font:800 17px/1 var(--fd);letter-spacing:.06em;text-transform:uppercase}\
.kg-fx .wab svg{width:20px;height:20px}\
.kg-fx .hb{border:2px solid var(--n);background:#fff}\
.kg-fx .hb>div{display:flex;gap:12px;align-items:center;padding:12px 14px;font:500 13.5px/1.4 var(--fb)}\
.kg-fx .hb>div+div{border-top:1px dashed #cfc8bc}\
.kg-fx .hb svg{color:var(--r);width:22px;height:22px}\
.kg-fx .hb b{font-weight:700}\
.kg-fx .tm{height:6px;background:#eee;margin-top:6px;position:relative;overflow:hidden}.kg-fx .tm i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#F6B01E,var(--r))}\
.kg-fx .lc{display:flex;gap:8px;flex-wrap:wrap}\
.kg-fx .lc span{font:700 10.5px/1 var(--fb);letter-spacing:.14em;text-transform:uppercase;padding:8px 10px;background:var(--n);color:#fff}\
body.kg-prod #product_form .js-addtocart:not(.js-addtocart-placeholder){background:var(--kr,#E2231A)!important;border:0!important;color:#fff!important;font-family:'Big Shoulders Display',Impact,sans-serif!important;font-weight:900!important;font-size:21px!important;letter-spacing:.08em!important;text-transform:uppercase!important;border-radius:0!important;padding:17px 12px!important;clip-path:polygon(0 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%);box-shadow:inset 0 -5px 0 rgba(0,0,0,.18)}\
body.kg-prod #product_form .js-addtocart-placeholder{background:#0E0E0E!important;color:#fff!important;border:0!important;border-radius:0!important;font-family:'Big Shoulders Display',Impact,sans-serif!important;font-weight:900!important;letter-spacing:.08em}\
body.kg-prod .js-product-name{font-family:'Big Shoulders Display',Impact,sans-serif!important;font-weight:900!important;font-size:clamp(34px,9vw,52px)!important;line-height:.92!important;text-transform:uppercase;letter-spacing:.01em}\
body.kg-dsok [data-store^='product-description'] .user-content{display:none!important}\
.kg-ds{border:2px solid var(--n);background:#fff;margin:6px 0 10px;font-family:var(--fb)}\
.kg-ds .hd{display:flex;justify-content:space-between;align-items:center;background:var(--n);color:#fff;padding:11px 14px}\
.kg-ds .hd b{font:800 18px/1 var(--fd);letter-spacing:.08em;text-transform:uppercase}\
.kg-ds .hd span{font:700 10px/1 var(--fb);letter-spacing:.2em;color:#F6B01E}\
.kg-ds .ld{margin:0;padding:16px 14px 4px;font:500 15.5px/1.55 var(--fb);color:#1d1b18}\
.kg-ds .tg{display:flex;flex-wrap:wrap;gap:6px;padding:10px 14px 4px}\
.kg-ds .tg span{font:700 10.5px/1 var(--fb);letter-spacing:.12em;text-transform:uppercase;border:1.5px solid var(--n);padding:7px 9px}\
.kg-ds .tg span:first-child{background:var(--r);border-color:var(--r);color:#fff}\
.kg-ds .rw{padding:6px 14px 14px}\
.kg-ds .rw div{display:grid;grid-template-columns:34px 1fr;gap:8px;padding:10px 0;border-top:1px dashed #cfc8bc;font:400 14px/1.5 var(--fb);color:#2c2925}\
.kg-ds .rw i{font:900 20px/1.1 var(--fd);font-style:normal;color:var(--r)}\
.kg-px{background:var(--h);padding:56px 0 40px;margin-top:30px}\
.kg-px h2{font-size:clamp(44px,12vw,96px)}\
.kg-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px}\
.kg-px .vv figure{margin:0;aspect-ratio:9/14;overflow:hidden;border:2px solid var(--n)}\
.kg-px .kg-be{margin:0 -18px 26px}\
/* carrito */\
.kg-cx{margin:14px 0 8px;border:2px solid #0E0E0E;font-family:'Inter Tight',system-ui,sans-serif;background:#fff}\
.kg-cx .tt{background:#0E0E0E;color:#fff;font:800 17px/1 'Big Shoulders Display',Impact,sans-serif;letter-spacing:.08em;text-transform:uppercase;padding:10px 12px;display:flex;justify-content:space-between;align-items:center}\
.kg-cx .tt span{font:600 10px/1 'Inter Tight',sans-serif;letter-spacing:.14em;color:#F6B01E}\
.kg-cx .tc{padding:10px 12px 12px;border-bottom:1px dashed #cfc8bc}\
.kg-cx .tc p{margin:0 0 7px;font:500 12.5px/1.4 'Inter Tight',sans-serif;color:#2c2925}.kg-cx .tc p b{color:#E2231A}\
.kg-cx .tc .br{height:8px;background:#eee;position:relative}.kg-cx .tc .br i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#F6B01E,#E2231A);transition:width .5s}\
.kg-cx .gr{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:10px 12px 12px}\
.kg-cx .it{display:flex;flex-direction:column;border:1.5px solid #0E0E0E;color:#0E0E0E!important;text-decoration:none!important}\
.kg-cx .it img{width:100%;aspect-ratio:1;object-fit:contain;background:#fff;padding:6px}\
.kg-cx .it span{padding:7px 8px;border-top:1.5px solid #0E0E0E;display:flex;flex-direction:column;gap:2px}\
.kg-cx .it b{font:800 14px/1.05 'Big Shoulders Display',Impact,sans-serif;text-transform:uppercase}\
.kg-cx .it em{font:700 12.5px/1 'Inter Tight',sans-serif;font-style:normal;color:#E2231A}\
/* intro */\
.kg-intro{position:fixed;inset:0;z-index:99999;background:#0E0E0E;color:#fff;display:grid;place-items:center;transition:opacity .8s,visibility .8s}\
.kg-intro.fuera{opacity:0;visibility:hidden}\
.kg-intro .w{text-align:center}\
.kg-intro b{display:block;font:900 120px/.8 'Big Shoulders Display',Impact,sans-serif;color:transparent;-webkit-text-stroke:2px #fff;animation:kgCal 1.6s ease-in-out infinite}\
.kg-intro b sup{font-size:.42em;vertical-align:.95em;-webkit-text-stroke:0;color:#E2231A}\
.kg-intro i{display:block;font:400 52px/1 'UnifrakturMaguntia',serif;font-style:normal;margin-top:10px;opacity:0;animation:kgAp .8s .5s forwards}\
.kg-intro small{display:block;font:700 10px/1 'Inter Tight',sans-serif;letter-spacing:.34em;margin-top:12px;color:#bdb6aa;opacity:0;animation:kgAp .8s .9s forwards}\
@keyframes kgAp{to{opacity:1}}\
@media(min-width:760px){\
.kg-in{padding:0 32px}\
.kg-hero .tp{left:32px;right:32px}.kg-hero .bx{left:32px;right:32px;bottom:40px}.kg-hero .gr{top:12%}.kg-hero .pl{right:40px;top:80px;width:100px;height:84px;font-size:54px}\
.kg-dr .top{grid-template-columns:1fr 1fr 1fr 1fr}\
.kg-pc{flex-basis:24%}\
.kg-rl,.kg-lk .st,.kg-sy .rw{margin:0 -32px;padding-left:32px;padding-right:32px}\
.kg-gd{grid-template-columns:repeat(4,1fr)}\
.kg-ft .lay{grid-template-columns:1fr 1.15fr;gap:32px;align-items:start}\
.kg-ca .gd{grid-template-columns:repeat(4,1fr)}\
.kg-lk figure{flex-basis:23%}\
.kg-sy figure{flex-basis:23%}\
.kg-wm .gd{grid-template-columns:1fr 1fr 1fr;grid-template-rows:auto}.kg-wm .v1{grid-row:auto}\
.kg-wm .ph{grid-template-columns:repeat(4,1fr)}\
.kg-lc .lay{grid-template-columns:1fr 1fr 1fr;align-items:stretch}.kg-lc .vd{grid-row:span 2;aspect-ratio:auto}\
.kg-be .g{grid-template-columns:repeat(4,1fr)}\
.kg-ig .gd{grid-template-columns:repeat(6,1fr)}\
.kg-px .vv{grid-template-columns:1fr 1fr 1fr 1fr}.kg-px .kg-be{margin:0 0 26px}\
.kg-cb .in{padding:50px 32px 26px}\
}";
  var st = document.createElement('style'); st.id = 'kg-css'; st.textContent = css; document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function vid(n, extra) { return '<video data-auto muted playsinline loop preload="metadata" poster="' + M + n + '.jpg" ' + (extra || '') + '><source src="' + M + n + '.mp4" type="video/mp4"></video>'; }
  function img(n) { return '<img loading="lazy" src="' + M + n + '.jpg" alt="">'; }
  function nombreLindo(s) { return String(s || '').replace(/\.\s*$/, '').trim(); }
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

  // ---------- catálogo en vivo (por categoría) ----------
  var cache = {};
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), out = [], vistos = {};
      $$('.js-item-product', doc).forEach(function (it) {
        var a = $('a[href*="/productos/"]', it), c = $('[data-variants]', it) || it; if (!a) return;
        var u = new URL(a.getAttribute('href'), location.href).pathname; if (vistos[u]) return; vistos[u] = 1;
        var v = {};
        try { v = JSON.parse(c.getAttribute('data-variants'))[0] || {}; } catch (e) {}
        var n = $('.js-item-name', it);
        out.push({ u: u, n: nombreLindo(n ? n.textContent : ''), img: v.image_url ? 'https:' + v.image_url.replace(/-1024-1024\./, '-640-0.') : '', precio: v.price_number || 0, antes: v.compare_at_price_number || 0, hay: v.available !== false && v.stock !== 0 });
      });
      return out;
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function tarjeta(x, i) {
    var bd = !x.hay ? '<span class="bd">sin stock</span>' : x.antes > x.precio ? '<span class="bd">' + Math.round((1 - x.precio / x.antes) * 100) + '% off</span>' : '';
    return '<a class="kg-pc" href="' + x.u + '"><span class="im">' + (x.img ? '<img loading="lazy" src="' + x.img + '" alt="">' : '') + '<span class="nr">' + String(i + 1).padStart(2, '0') + '</span>' + bd + '</span><span class="tx"><b>' + esc(x.n) + '</b>' +
      '<span class="pr">' + plata(x.precio) + (x.antes > x.precio ? '<s>' + plata(x.antes) + '</s>' : '') + '</span><span class="cu">' + (x.precio >= CUOTAS ? '6 cuotas sin interés de ' + plata(x.precio / 6) : '15% off con transferencia') + '</span></span></a>';
  }

  var BENEF = '<div>' + ICO.tarj + '<b>6 cuotas sin interés</b><span>En compras desde $100.000.</span></div>' +
    '<div>' + ICO.camion + '<b>Envío gratis</b><span>En compras desde $130.000.</span></div>' +
    '<div>' + ICO.banco + '<b>15% off</b><span>Pagando con efectivo o transferencia.</span></div>' +
    '<div>' + ICO.pin + '<b>2 locales</b><span>Centro y zona sur, Rosario.</span></div>';

  // ---------- armá tu fit ----------
  function fit(sec) {
    var filas = { a: [], b: [], c: [] }, sel = { a: 0, b: 0, c: -1 };
    var mq = $('.mq', sec), tot = $('.tot', sec);
    Promise.all([traer('/remeras/'), traer('/bermudas1/'), traer('/accesorios/')]).then(function (r) {
      filas.a = r[0].filter(function (x) { return x.img && x.hay; }).slice(0, 10);
      filas.b = r[1].filter(function (x) { return x.img && x.hay; }).slice(0, 10);
      filas.c = r[2].filter(function (x) { return x.img && x.hay && !/boxer/i.test(x.n); }).slice(0, 8);
      if (!filas.a.length || !filas.b.length) { quitar(sec); return; }
      ['a', 'b', 'c'].forEach(function (g) {
        $('.ops.' + g, sec).innerHTML = (g === 'c' ? '<button type="button" data-g="c" data-i="-1" class="on" style="display:grid;place-items:center;font:800 14px/1 var(--fd);text-transform:uppercase">sin extra</button>' : '') +
          filas[g].map(function (x, i) { return '<button type="button" data-g="' + g + '" data-i="' + i + '"><img src="' + x.img + '" alt="" loading="lazy"><i>' + esc(x.n) + '</i></button>'; }).join('');
      });
      pintar();
    });
    function cambiar(box, src) {
      var im = $('img', box);
      if (!src) { if (im) quitar(im); return; }
      if (!im) { box.innerHTML = '<img alt="" src="' + src + '">'; return; }
      if (im.getAttribute('src') === src) return;
      im.style.opacity = 0; im.style.transform = 'translateY(10px)';
      setTimeout(function () { im.src = src; im.style.opacity = 1; im.style.transform = 'none'; }, 220);
    }
    function pintar() {
      $$('.ops button', sec).forEach(function (b) { b.classList.toggle('on', String(sel[b.getAttribute('data-g')]) === b.getAttribute('data-i')); });
      var A = filas.a[sel.a], B = filas.b[sel.b], C = sel.c >= 0 ? filas.c[sel.c] : null;
      cambiar($('.a', mq), A.img); cambiar($('.b', mq), B.img);
      var cb = $('.c', mq); cb.style.display = C ? '' : 'none'; if (C) cambiar(cb, C.img);
      var s = A.precio + B.precio + (C ? C.precio : 0), mx = GRATIS * 1.25;
      $('.lst', tot).innerHTML = [A, B, C].filter(Boolean).map(function (x) { return '<div class="ln"><a href="' + x.u + '">' + esc(x.n) + '</a><span>' + plata(x.precio) + '</span></div>'; }).join('');
      $('.sm b', tot).textContent = plata(s);
      $('.sm span', tot).textContent = s >= CUOTAS ? '6 × ' + plata(s / 6) : 'con transferencia ' + plata(s * .85);
      $('.kg-term i', sec).style.width = Math.min(100, s / mx * 100) + '%';
      $$('.kg-term span', sec).forEach(function (m) { m.classList.toggle('ok', s >= +m.getAttribute('data-v')); });
      $('.msg', sec).innerHTML = s >= GRATIS ? 'Este fit ya tiene <b>envío gratis</b> y <b>6 cuotas sin interés</b>.' : s >= CUOTAS ? 'Ya tenés <b>6 cuotas sin interés</b>. Te faltan <b>' + plata(GRATIS - s) + '</b> para el envío gratis.' : 'Te faltan <b>' + plata(CUOTAS - s) + '</b> para pagarlo en 6 cuotas sin interés.';
    }
    sec.addEventListener('click', function (e) { var b = e.target.closest('.ops button'); if (!b) return; sel[b.getAttribute('data-g')] = +b.getAttribute('data-i'); pintar(); });
  }

  // ---------- portada ----------
  var CATS = [['remeras', 'Remeras', 'f08'], ['bermudas1', 'Bermudas', 'f12'], ['pantalones', 'Pantalones', 'f19'], ['camisas', 'Camisas', 'f06'], ['conjuntos', 'Conjuntos', 'f10'], ['woman', 'Woman', 'f22'], ['remeras/chombas2', 'Chombas', 'f09'], ['accesorios', 'Accesorios', 'f28']];
  function portada() {
    var cont = $('.js-home-sections-container'); if (!cont || $('.kg-home')) return;
    var tk = ['6 cuotas sin interés desde $100.000', 'envío gratis desde $130.000', '15% off con transferencia', 'locales en Rosario', 'KNG for the real ones'];
    var tkh = tk.concat(tk).map(function (t) { return '<span>' + t + ICO.estrella + '</span>'; }).join('');
    var home = h('<div class="kg kg-home">' +
      '<section class="kg-hero">' + vid('v01', 'autoplay') +
        '<div class="tp"><span>KINGU<b>®</b> · Rosario, ARG</span><span>Est. 2021</span></div>' +
        '<div class="pl">23</div>' +
        '<div class="gr"><b>40<sup>°</sup></b></div>' +
        '<div class="bx"><small>New drop · 40 grados</small><h1>It\'s hotter<br>than you think</h1><p>Streetwear de Rosario para todo el país. Prendas pensadas para destacar, hechas en casa.</p>' +
        '<div class="cta"><a class="bt" href="/new-2025/">ver el drop ' + ICO.flecha + '</a><a class="bt cl" href="/productos/">shop</a></div></div></section>' +
      '<div class="kg-tk"><div>' + tkh + '</div></div>' +

      '<section class="kg-dr"><div class="kg-in">' +
        '<div class="top rv"><figure>' + img('f01') + '<small>40 grados</small></figure><figure>' + vid('v02') + '<small>the last drop</small></figure><figure>' + img('f02') + '<small>line up</small></figure><figure>' + img('f18') + '<small>race day</small></figure></div>' +
        '<span class="lb rv">New 2026</span><div class="sb rv"><h2>40 <em>grados</em></h2></div>' +
        '<div class="sb rv"><p>Último drop, prendas únicas hechas en casa. Deslizá para ver todo lo nuevo.</p><a class="bt ng" href="/new-2025/">ver todo</a></div>' +
        '<div class="kg-rl rv"></div></div></section>' +

      '<section class="kg-ft"><div class="kg-in">' +
        '<span class="lb rv">Fit builder</span><h2 class="rv">Armá tu <em>fit</em></h2>' +
        '<div class="lay rv"><div class="mq"><span class="tag">tu fit</span><div class="a"></div><div class="b"></div><div class="c" style="display:none"></div></div>' +
        '<div><div class="fila"><small><span>01 · arriba</span><span>deslizá</span></small><div class="ops a"></div></div>' +
        '<div class="fila"><small><span>02 · abajo</span><span>deslizá</span></small><div class="ops b"></div></div>' +
        '<div class="fila"><small><span>03 · el detalle</span><span>opcional</span></small><div class="ops c"></div></div>' +
        '<div class="tot"><div class="lst"></div><div class="sm"><span></span><b>$0</b></div>' +
        '<div class="kg-term"><i></i><span data-v="' + CUOTAS + '" style="left:' + (CUOTAS / (GRATIS * 1.25) * 100) + '%"><em>6 cuotas<br>$100.000</em></span><span data-v="' + GRATIS + '" style="left:' + (1 / 1.25 * 100) + '%"><em>envío gratis<br>$130.000</em></span></div>' +
        '<div class="msg"></div></div></div></div></div></section>' +

      '<section class="kg-ca"><div class="kg-in"><span class="lb rv">Categorías</span><h2 class="rv">Elegí tu <em>línea</em></h2><div class="gd">' +
        CATS.map(function (c, i) { return '<a class="rv" href="/' + c[0] + '/">' + img(c[2]) + '<span class="pl">' + String(i + 1).padStart(2, '0') + '</span><b>' + c[1] + ICO.flecha + '</b></a>'; }).join('') +
      '</div></div></section>' +

      '<section class="kg-lk"><div class="kg-in"><span class="lb rv">Lookbook</span><h2 class="rv">Race <em>day</em></h2><div class="st rv">' +
        [['f03', 'the crew'], ['v12', 'full send'], ['f17', 'kingu girls'], ['f20', 'air time'], ['f13', 'denim'], ['f11', 'shirt kng'], ['f29', 'horizonte'], ['f05', 'racing'], ['f15', 'jorts'], ['f21', 'all black']].map(function (q, i) {
          return '<figure>' + (q[0].charAt(0) === 'v' ? vid(q[0]) : img(q[0])) + '<em>' + String(i + 1).padStart(2, '0') + ' / 10</em><small>' + q[1] + '</small></figure>';
        }).join('') +
      '</div><div class="ch rv"><span>Deslizá</span><i></i><span>40 grados</span></div></div></section>' +

      '<section class="kg-sy"><div class="kg-in"><span class="lb rv">Styling</span><h2 class="rv">Styling <em class="gt">kng</em></h2><div class="rw rv">' +
        [['v03', 'Remera + jorts', 'all pieces online'], ['v04', 'Only 4 koolz', 'styling KNG'], ['v07', 'Chomba company', 'look completo'], ['v13', '40 grados', 'the last drop']].map(function (q) {
          return '<figure><div class="vd">' + vid(q[0]) + '</div><figcaption>' + q[1] + '<span>' + q[2] + '</span></figcaption></figure>';
        }).join('') +
      '</div></div></section>' +

      '<section class="kg-wm"><div class="kg-in"><span class="lb rv">Woman</span><h2 class="rv">Kingu <span class="gt">woman</span> <small style="font-size:.32em;vertical-align:.9em;color:var(--r)">★★★</small></h2>' +
        '<div class="gd rv"><figure class="v1">' + vid('v05') + '</figure><figure class="v2">' + vid('v06') + '</figure><figure class="f1">' + img('f04') + '</figure></div>' +
        '<div class="ph rv"><figure>' + img('f24') + '</figure><figure>' + img('f27') + '</figure><figure>' + img('f22') + '</figure><figure>' + img('f07') + '</figure></div>' +
        '<div class="bs rv"><p>Baby tees, crop tops y básicos con la misma actitud.</p><a class="bt" href="/woman/">ver woman ' + ICO.flecha + '</a></div></div></section>' +

      '<section class="kg-mf">' + vid('v08') + '<div class="kg-in"><span class="lb rv" style="color:#fff">Quiénes somos</span>' +
        '<div class="q rv">No vendemos ropa,<br><em>creamos estilo.</em></div>' +
        '<p class="rv">Nos movemos al ritmo del streetwear, combinando actitud, calidad y diseño en cada prenda. No seguimos tendencias, las marcamos.</p>' +
        '<p class="rv">Cada pieza que hacemos está pensada para quienes se atreven a destacar, a vivir sin miedo y a vestir con personalidad. Acá no hay reglas, solo autenticidad.</p>' +
        '<div class="sg rv">Bienvenido a Kingu</div></div></section>' +

      '<section class="kg-lc"><div class="kg-in"><span class="lb rv">Locales</span><h2 class="rv">Vení a <em>Rosario</em></h2><div class="lay">' +
        '<div class="vd rv">' + vid('v09') + '<small>hecho en casa</small></div>' +
        '<a class="lo rv" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Rioja 1526, Rosario, Santa Fe') + '" target="_blank" rel="noopener"><span class="nr">01</span><small>Zona centro</small><b>Rioja 1526</b><span>10:00 a 20:00 hs</span><u>cómo llegar ' + ICO.flecha + '</u></a>' +
        '<a class="lo rv" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Av. San Martín 5272, Rosario, Santa Fe') + '" target="_blank" rel="noopener"><span class="nr">02</span><small>Zona sur</small><b>San Martín 5272</b><span>10:00 a 13:00 y 16:00 a 20:00 hs</span><u>cómo llegar ' + ICO.flecha + '</u></a>' +
        '<a class="my rv" href="/venta-mayorisa/"><div><b>Venta mayorista</b><span>Llevá KINGU a tu local.</span></div>' + ICO.flecha + '</a>' +
        '<a class="my rv" href="' + IG + '" target="_blank" rel="noopener"><div><b>@kingu.arg</b><span>Drops, styling y novedades.</span></div>' + ICO.flecha + '</a>' +
      '</div></div></section>' +

      '<div class="kg-be"><div class="g">' + BENEF + '</div></div>' +

      '<section class="kg-ig"><div class="kg-in"><div class="hd rv"><div><span class="lb">Instagram</span><b>@kingu.arg</b></div><a class="bt ng" href="' + IG + '" target="_blank" rel="noopener">seguinos</a></div></div><div class="gd">' +
        ['f23', 'f25', 'f26', 'f16', 'f14', 'f33'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener">' + img(f) + '</a>'; }).join('') + '</div></section>' +

      '<section class="kg-fin"><div class="vd">' + vid('v11') + '</div><div class="lg">Kingu</div><small>Only for kings · Rosario 2021</small></section>' +
    '</div>');
    cont.parentNode.insertBefore(home, cont);
    body.classList.add('kg-on');
    revelar(home); videosVisibles(home);
    traer('/new-2025/').then(function (L) { var rl = $('.kg-dr .kg-rl', home); if (!L.length) { quitar(rl); return; } rl.innerHTML = L.slice(0, 12).map(tarjeta).join(''); });
    fit($('.kg-ft', home));
  }

  // ---------- categorías ----------
  var SUBS = {
    remeras: [['remeras/oversize', 'Oversize'], ['remeras/musculosas1', 'Musculosas'], ['remeras/full-strass-kljeb', 'Full strass'], ['remeras/boxy-fit', 'Boxy fit'], ['remeras/regular-fit', 'Regular fit'], ['remeras/chombas2', 'Chombas'], ['remeras/nfl-4vupu', 'NFL'], ['remeras/mangas-largas', 'Mangas largas']],
    bermudas1: [['bermudas1/jeans-1mbu6', 'Jeans'], ['bermudas1/short-rc09g', 'Shorts'], ['bermudas1/mallas-ajluc', 'Mallas']],
    pantalones: [['pantalones/joggins', 'Joggins'], ['pantalones/denim', 'Jeans'], ['pantalones/gabardina-bibqm', 'Gabardina']],
    accesorios: [['accesorios/medias', 'Medias'], ['accesorios/boxers', 'Boxers'], ['accesorios/gorras', 'Gorras'], ['accesorios/panuelos', 'Pañuelos'], ['accesorios/gorros', 'Gorros'], ['accesorios/cinturon', 'Cinturón'], ['accesorios/bags', 'Bags'], ['accesorios/pilusos', 'Pilusos'], ['accesorios/gift-card', 'Gift card']]
  };
  var GEN = [['new-2025', 'New 2026'], ['remeras', 'Remeras'], ['bermudas1', 'Bermudas'], ['pantalones', 'Pantalones'], ['buzos', 'Buzos'], ['camperas-y-rompevientos', 'Camperas'], ['conjuntos', 'Conjuntos'], ['camisas', 'Camisas'], ['woman', 'Woman'], ['accesorios', 'Accesorios']];
  function categoria() {
    var tb = $('.js-product-table'); if (!tb || $('.kg-cb')) return;
    body.classList.add('kg-cat');
    var partes = location.pathname.split('/').filter(Boolean), raiz = partes[0] || 'productos', ruta = partes.join('/');
    var h1 = $('h1'), titulo = h1 ? h1.textContent.trim() : 'Shop';
    var chips = SUBS[raiz] ? [[raiz, 'Todo']].concat(SUBS[raiz]) : GEN;
    var b = h('<div class="kg kg-cb">' + vid('v10', 'autoplay') + '<div class="in"><span class="lb">KINGU® · ' + esc(titulo.toLowerCase()) + '</span><b class="n">' + esc(titulo) + '</b><span class="s">6 cuotas sin interés desde $100.000 y envío gratis desde $130.000.</span>' +
      '<div class="ch">' + chips.map(function (c) { return '<a href="/' + c[0] + '/"' + (c[0] === ruta ? ' class="on"' : '') + '>' + c[1] + '</a>'; }).join('') + '</div></div></div>');
    var bn = $('[data-store="category-banner"]');
    if (bn) { bn.parentNode.insertBefore(b, bn); bn.style.display = 'none'; }
    else { var ref = h1 && h1.closest('section, .container, .container-fluid'); ref = ref && ref.contains(tb) ? null : ref; (ref || tb).parentNode.insertBefore(b, ref || tb); }
    if (h1) { var hc = h1.closest('.page-header, .container'); if (hc && !hc.contains(tb)) hc.style.display = 'none'; }
    videosVisibles(b);
  }

  // ---------- descripción ----------
  var CLAVES = [[/oversize/i, 'oversize'], [/boxy/i, 'boxy fit'], [/baggy/i, 'calce baggy'], [/regular/i, 'regular fit'], [/strass/i, 'strass'], [/washed|lavad/i, 'washed'], [/r[uú]stic/i, 'algodón rústico'], [/algod[oó]n/i, 'algodón'], [/premium/i, 'premium'], [/bordad/i, 'bordado'], [/estampad/i, 'estampado'], [/denim|jean/i, 'denim'], [/3\/4/i, 'largo 3/4']];
  function descripcion() {
    var uc = $('[data-store^="product-description"] .user-content'); if (!uc || $('.kg-ds')) return;
    var pz = [];
    $$('p, li, h3, h4, h5', uc).forEach(function (el) { var t = el.textContent.replace(/\s+/g, ' ').trim(); if (t && t.length > 2) pz.push(t); });
    if (!pz.length) { var t = uc.textContent.replace(/\s+/g, ' ').trim(); if (t) pz = t.split(/(?<=\.)\s+(?=[A-ZÁÉÍÓÚ])/); }
    if (!pz.length) return;
    var todo = pz.join(' '), tags = [];
    CLAVES.forEach(function (c) { if (c[0].test(todo) && tags.indexOf(c[1]) < 0 && !(c[1] === 'algodón' && tags.indexOf('algodón rústico') >= 0)) tags.push(c[1]); });
    var lead = pz.shift();
    var out = '<div class="kg kg-ds"><div class="hd"><b>Ficha KNG</b><span>★★★</span></div><p class="ld">' + esc(lead) + '</p>' +
      (tags.length ? '<div class="tg">' + tags.slice(0, 5).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
      (pz.length ? '<div class="rw">' + pz.map(function (t, i) { return '<div><i>' + String(i + 1).padStart(2, '0') + '</i><span>' + esc(t) + '</span></div>'; }).join('') + '</div>' : '<div style="height:12px"></div>') + '</div>';
    uc.parentNode.insertBefore(h(out), uc);
    body.classList.add('kg-dsok');
    var cont = uc.closest('[data-store^="product-description"]'); if (cont) cont.style.display = '';
  }

  // ---------- ficha ----------
  function tipo(n) { n = (n || '').toLowerCase(); return /conjunto/.test(n) ? 'd' : /short|bermuda|malla|pant|jean|jogg|gabardina/.test(n) ? 'b' : /pin|media|boxer|gorr|pañuelo|bufanda|cintur|hebilla|bag|abanico|piluso|gift/.test(n) ? 'c' : 'a'; }
  function ficha() {
    var nm = $('.js-product-name'), form = $('#product_form');
    if (!nm || !form || $('.kg-px')) return;
    body.classList.add('kg-prod');
    var nombre = nm.textContent.trim(), tp = tipo(nombre);
    if (!$('.kg-fx')) {
      var pd = $('#price_display') || $('.js-price-display'), sinPrecio = !pd || !/\d/.test(pd.textContent);
      var precio = pd ? (+pd.getAttribute('data-product-price') || 0) / 100 : 0;
      var hb = '';
      if (!sinPrecio && precio) {
        hb = '<div class="hb"><div>' + ICO.tarj + '<span>' + (precio >= CUOTAS ? '<b>6 cuotas sin interés</b> de ' + plata(precio / 6) : 'Sumá <b>' + plata(CUOTAS - precio) + '</b> y pagás en <b>6 cuotas sin interés</b>') + '</span></div>' +
          '<div>' + ICO.camion + '<span style="flex:1">' + (precio >= GRATIS ? 'Tenés <b>envío gratis</b>' : 'Te faltan <b>' + plata(GRATIS - precio) + '</b> para el <b>envío gratis</b><span class="tm"><i style="width:' + Math.min(100, precio / GRATIS * 100) + '%"></i></span>') + '</span></div>' +
          '<div>' + ICO.banco + '<span><b>15% off</b> con efectivo o transferencia</span></div></div>';
      }
      form.insertAdjacentElement('afterend', h('<div class="kg kg-fx">' + (sinPrecio ? '<a class="wab" href="' + wa('Hola KINGU! Quería consultar el precio de este producto: ' + nombre + '\n' + location.origin + location.pathname) + '" target="_blank" rel="noopener">' + ICO.wa + ' consultar precio por whatsapp</a>' : '') + hb +
        '<div class="lc"><span>Rioja 1526</span><span>San Martín 5272</span><span>Rosario</span></div></div>'));
    }
    descripcion();
    var rutas = tp === 'a' ? ['/bermudas1/', '/accesorios/'] : tp === 'b' ? ['/remeras/', '/accesorios/'] : tp === 'd' ? ['/new-2025/', '/accesorios/'] : ['/new-2025/', '/remeras/'];
    var bloque = h('<section class="kg kg-px"><div class="kg-in"><span class="lb rv">KINGU® · ' + esc(nombreLindo(nombre)) + '</span><h2 class="rv">Completá<br>el <em>fit</em></h2>' +
      '<div class="cmb rv"><div class="kg-gd"></div></div>' +
      '<div class="vv rv" style="margin-top:22px"><figure>' + vid('v14') + '</figure><figure>' + vid('v15') + '</figure><figure>' + img('f31') + '</figure><figure>' + img('f30') + '</figure></div>' +
      '<div class="kg-be rv"><div class="g">' + BENEF + '</div></div></div></section>');
    var ref = $('#related-products') || $('[data-store="related-products"]');
    if (ref && ref.parentNode) ref.parentNode.insertBefore(bloque, ref); else { var f = $('[data-store=footer]') || $('footer'); f.parentNode.insertBefore(bloque, f); }
    Promise.all(rutas.map(traer)).then(function (r) {
      var aqui = location.pathname.replace(/\/?$/, '/'), yaN = {};
      function unico(x) { var k = x.n.toLowerCase(); if (yaN[k]) return false; yaN[k] = 1; return true; }
      var L = r[0].filter(function (x) { return x.hay && x.u !== aqui && unico(x); }).slice(0, 3).concat(r[1].filter(function (x) { return x.hay && x.u !== aqui && !/boxer/i.test(x.n) && unico(x); }).slice(0, 1));
      var gd = $('.kg-gd', bloque); if (!L.length) { quitar($('.cmb', bloque)); return; }
      gd.innerHTML = L.map(tarjeta).join('');
    });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent.replace(/\D/g, ''), 10) || 0 : 0; }
  function subtotal() { var e = $('.js-ajax-cart-total'); if (!e) return 0; var r = +e.getAttribute('data-priceraw') || +e.getAttribute('data-component-value') || 0; return r / 100; }
  function sugerencias() {
    var lista = $('.js-ajax-cart-list'); if (!lista) return;
    if (!cantidad()) { quitar($('.kg-cx')); return; }
    var cx = $('.kg-cx'), s = subtotal();
    if (!cx) {
      cx = h('<div class="kg-cx"><div class="tt">Completá el fit<span>★★★</span></div><div class="tc"><p></p><div class="br"><i></i></div></div><div class="gr"></div></div>');
      lista.insertAdjacentElement('afterend', cx);
      var txt = lista.textContent.toLowerCase();
      Promise.all([traer('/accesorios/'), traer('/new-2025/')]).then(function (r) {
        var L = r[0].filter(function (x) { return x.hay && x.img && !/boxer/i.test(x.n) && txt.indexOf(x.n.toLowerCase()) < 0; });
        var vistos = {}; L = L.filter(function (x) { var k = x.n.toLowerCase(); if (vistos[k]) return false; vistos[k] = 1; return true; }).slice(0, 2);
        if (L.length < 2) L = L.concat(r[1].filter(function (x) { return x.hay && x.img && txt.indexOf(x.n.toLowerCase()) < 0; }).slice(0, 2 - L.length));
        $('.gr', cx).innerHTML = L.map(function (x) { return '<a class="it" href="' + x.u + '"><img src="' + x.img + '" alt="" loading="lazy"><span><b>' + esc(x.n) + '</b><em>' + plata(x.precio) + '</em></span></a>'; }).join('');
      });
    }
    var p = $('.tc p', cx);
    if (s) {
      p.innerHTML = s >= CUOTAS ? 'Tu compra ya se puede pagar en <b>6 cuotas sin interés</b>.' : 'Sumá <b>' + plata(CUOTAS - s) + '</b> y la pagás en <b>6 cuotas sin interés</b>.';
      $('.tc i', cx).style.width = Math.min(100, s / CUOTAS * 100) + '%';
      $('.tc', cx).style.display = '';
    } else $('.tc', cx).style.display = 'none';
  }
  function carrito() {
    var w = $('.js-cart-widget-amount');
    if (w && 'MutationObserver' in window) new MutationObserver(function () { setTimeout(sugerencias, 700); }).observe(w, { childList: true, characterData: true, subtree: true });
    sugerencias(); setInterval(sugerencias, 2000);
  }

  // ---------- comunes ----------
  function intro() {
    var ss; try { ss = window.sessionStorage; } catch (e) { return; }
    if (T !== 'home' || ss.getItem('kgIntro')) return;
    ss.setItem('kgIntro', '1');
    var el = h('<div class="kg-intro"><div class="w"><b>40<sup>°</sup></b><i>Kingu</i><small>IT\'S HOTTER THAN YOU THINK</small></div></div>');
    body.appendChild(el);
    setTimeout(function () { el.classList.add('fuera'); setTimeout(function () { quitar(el); }, 900); }, 2600);
  }
  function firma() {
    if (window.__nvxFirma || $('script[src*="nevux.ar/firma.js"]')) return;
    var sc = document.createElement('script'); sc.src = 'https://nevux.ar/firma.js'; sc.defer = true; document.head.appendChild(sc);
  }
  function iniciar() {
    intro();
    if (T === 'home') portada();
    if (T === 'category' || T === 'search') categoria();
    if (T === 'product') ficha();
    carrito(); firma();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
