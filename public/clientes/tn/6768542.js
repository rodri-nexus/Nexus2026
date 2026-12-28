/* Nevux · Estudio SB (estudiosb.com.ar · Tiendanube, plantilla Morelia)
   Estilo "Cuaderno": papel, grafito, nogal y terracota; hoja punteada, notas a mano y el monograma dibujado a lápiz.
   Reels de @estudiosb.ar; piezas, precios y textos de la propia tienda. */
(function () {
  if (window.__nvxEstudioSB) return;
  window.__nvxEstudioSB = 1;

  var M = 'https://nevux.ar/clientes/estudiosb/';
  var WA = '5491125564069';
  var IG = 'https://www.instagram.com/estudiosb.ar/';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var SB = '<svg viewBox="140 60 360 530" class="sb-mono" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="butt"><path pathLength="1" d="M465 228A153 153 0 1 0 316 380"/><path pathLength="1" d="M245 145H335A78 78 0 0 1 335 300H245Z"/><path pathLength="1" d="M430 292A158 158 0 1 1 162 405"/></svg>';
  var ICO = {
    fl: '<svg viewBox="0 0 24 24" class="ic"><path d="M4 12h15M14 7l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    wa: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
    lapiz: '<svg viewBox="0 0 24 24" class="ic"><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19zM14.5 6.5l3 3" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',
    vuelta: '<svg viewBox="0 0 24 24" class="ic"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
    escudo: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 3l8 3v5.5c0 4.6-3.3 8.4-8 9.5-4.7-1.1-8-4.9-8-9.5V6z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',
    camion: '<svg viewBox="0 0 24 24" class="ic"><path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><circle cx="6.5" cy="17" r="1.8" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="17" cy="17" r="1.8" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>',
    tarjeta: '<svg viewBox="0 0 24 24" class="ic"><rect x="2.5" y="5" width="19" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M2.5 9.5h19M6 15h4" stroke="currentColor" stroke-width="1.3"/></svg>',
    banco: '<svg viewBox="0 0 24 24" class="ic"><path d="M3 9l9-5 9 5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
    mano: '<svg viewBox="0 0 24 24" class="ic"><path d="M7 12V6.5a1.5 1.5 0 0 1 3 0V11m0-1V4.5a1.5 1.5 0 0 1 3 0V11m0-5.5a1.5 1.5 0 0 1 3 0V12m0-3.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.2a6 6 0 0 1-4.6-2.2L4 15.6a1.5 1.5 0 0 1 2.3-1.9L7 14.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    flecha: '<svg viewBox="0 0 60 40" class="fh"><path d="M4 6c14 2 30 10 40 26M44 32l-1-11M44 32l-10-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Gloock&family=Figtree:wght@300;400;500;600;700&family=Caveat:wght@500;700&display=swap');\
:root{--s-papel:#f4f0e8;--s-hoja:#fbf9f4;--s-grafito:#2f2e2c;--s-nogal:#8a5a36;--s-terra:#c4532b;--s-salvia:#56624b;--s-gris:#8b857c;--s-linea:rgba(47,46,44,.14);--s-t:'Gloock',Georgia,serif;--s-f:'Figtree',system-ui,sans-serif;--s-a:'Caveat',cursive}\
html body{background:var(--s-papel)!important}\
.sb,.sb *{box-sizing:border-box}.sb{font-family:var(--s-f);color:var(--s-grafito);-webkit-font-smoothing:antialiased}\
.sb .ic{width:18px;height:18px;flex:none;display:inline-block;vertical-align:middle}\
.sb h2,.sb h3,.sb h4{font:400 clamp(40px,11.5vw,70px)/1 var(--s-t)!important;letter-spacing:-.02em;margin:0;text-transform:none!important}\
.sb h2 em,.sb h3 em{font-style:normal;color:var(--s-nogal)}\
.sb .mn{font:700 25px/1 var(--s-a);color:var(--s-terra);margin:0 0 10px;display:inline-block;transform:rotate(-2deg)}\
.sb .sub{position:relative;display:inline-block}.sb .sub:after{content:'';position:absolute;left:-2%;right:-2%;bottom:-.04em;height:.28em;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 12' preserveAspectRatio='none'%3E%3Cpath d='M2 8c40-6 90-7 196-3' fill='none' stroke='%23c4532b' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E\") 0 100%/100% 100% no-repeat;z-index:-1}\
.sb .sec{padding:62px 20px}\
.sb .hoja{background-color:var(--s-hoja);background-image:radial-gradient(rgba(47,46,44,.16) 1px,transparent 1.3px);background-size:18px 18px;background-position:9px 9px}\
.sb .rv{opacity:0;transform:translateY(18px);transition:opacity .9s ease,transform .9s ease}.sb .rv.in{opacity:1;transform:none}\
.sb video,.sb img{display:block;max-width:100%}\
.sb .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 24px;border-radius:999px;background:var(--s-grafito);color:var(--s-hoja);font:600 13px/1 var(--s-f);letter-spacing:.06em;text-decoration:none;border:1px solid var(--s-grafito);cursor:pointer;transition:.25s}\
.sb .bt.ln{background:transparent;color:inherit;border-color:currentColor}\
.sb .bt.te{background:var(--s-terra);border-color:var(--s-terra);color:#fff}\
.sb .bt.cl{background:var(--s-hoja);color:var(--s-grafito);border-color:var(--s-hoja)}\
.sb .fh{width:56px;height:38px;color:var(--s-terra)}\
.sb-mono{width:100%;height:100%}\
/* intro: monograma a lápiz */\
.sb-intro{position:fixed;inset:0;z-index:100000;background-color:var(--s-hoja);background-image:radial-gradient(rgba(47,46,44,.16) 1px,transparent 1.3px);background-size:18px 18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;transition:opacity .9s,visibility .9s}\
.sb-intro.fuera{opacity:0;visibility:hidden}\
.sb-intro .m{width:120px;height:176px;color:var(--s-grafito)}\
.sb-intro path{stroke-dasharray:1;stroke-dashoffset:1;animation:sbTrazo 1.1s cubic-bezier(.6,.1,.3,1) forwards}\
.sb-intro path:nth-child(2){animation-delay:.55s}.sb-intro path:nth-child(3){animation-delay:1s}\
.sb-intro b{font:700 34px/1 var(--s-a);color:var(--s-nogal);opacity:0;animation:sbFade .6s ease 1.8s forwards}\
.sb-intro small{font:500 11px/1 var(--s-f);letter-spacing:.26em;text-transform:uppercase;color:var(--s-gris);opacity:0;animation:sbFade .6s ease 2.1s forwards}\
@keyframes sbTrazo{to{stroke-dashoffset:0}}@keyframes sbFade{to{opacity:1}}\
/* portada */\
.sb-hero{position:relative;padding:14px 12px 0}\
.sb-hero .vd{position:relative;height:calc(100svh - 190px);min-height:560px;border-radius:26px;overflow:hidden;background:#1d1a17}\
.sb-hero video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.sb-hero .vd:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,17,14,.25),transparent 30%,transparent 50%,rgba(20,17,14,.85))}\
.sb-hero .nt{position:absolute;top:22px;left:20px;z-index:3;display:flex;align-items:flex-start;gap:4px;font:700 26px/1.05 var(--s-a);color:#f3e6d6;transform:rotate(-3deg)}\
.sb-hero .nt .fh{color:#f3e6d6;margin-top:14px}\
.sb-hero .tx{position:absolute;left:22px;right:22px;bottom:26px;z-index:3;color:var(--s-hoja)}\
.sb-hero h1{font:400 clamp(44px,12.5vw,80px)/1 var(--s-t)!important;margin:0 0 14px!important;color:var(--s-hoja)!important;letter-spacing:-.025em!important;text-transform:none!important}\
.sb-hero h1 em{font-style:normal;color:#e9b98f}\
.sb-hero .fi{font:700 24px/1 var(--s-a);color:#e9b98f;margin:0 0 20px}\
.sb-hero .bts{display:grid;grid-template-columns:1fr 1fr;gap:8px}\
.sb-cinta{overflow:hidden;white-space:nowrap;padding:22px 0 8px}\
.sb-cinta div{display:inline-flex;animation:sbCinta 36s linear infinite}\
.sb-cinta span{display:inline-flex;align-items:center;gap:16px;padding:0 8px;font:400 21px/1 var(--s-t)}\
.sb-cinta span:after{content:'✎';font:400 15px/1 var(--s-f);color:var(--s-terra)}\
.sb-cinta em{font:700 25px/1 var(--s-a);color:var(--s-nogal)}\
@keyframes sbCinta{to{transform:translateX(-50%)}}\
/* sole */\
.sb-sole .cd{border-radius:22px;padding:22px 18px 24px;box-shadow:0 1px 0 var(--s-linea),0 20px 40px -30px rgba(47,46,44,.5);position:relative}\
.sb-sole .cd:before{content:'';position:absolute;left:28px;top:-10px;width:70px;height:22px;background:rgba(196,83,43,.22);transform:rotate(-4deg)}\
.sb-sole .vv{display:grid;grid-template-columns:1.1fr .9fr;gap:10px;margin:20px 0}\
.sb-sole figure{margin:0;border-radius:16px;overflow:hidden;background:#000;aspect-ratio:9/16}\
.sb-sole figure:last-child{aspect-ratio:auto}\
.sb-sole video,.sb-sole figure img{width:100%;height:100%;object-fit:cover}\
.sb-sole blockquote{margin:0;font:400 27px/1.15 var(--s-t)}\
.sb-sole p{font:400 15px/1.65 var(--s-f);color:#4c4944;margin:16px 0 0}\
.sb-sole .fi{display:flex;align-items:center;gap:12px;margin-top:18px}\
.sb-sole .fi b{font:700 34px/1 var(--s-a);color:var(--s-nogal)}\
.sb-sole .fi i{width:44px;height:64px;color:var(--s-grafito);font-style:normal}\
/* piezas por categoría */\
.sb-cat{display:grid;grid-template-columns:1fr 1fr;gap:12px}\
.sb-cat a{display:block;text-decoration:none;color:var(--s-grafito)}\
.sb-cat .im{position:relative;display:block;aspect-ratio:3/4;border-radius:18px;overflow:hidden;background:#e7e1d5}\
.sb-cat a:nth-child(2) .im,.sb-cat a:nth-child(3) .im{aspect-ratio:3/3.4}\
.sb-cat img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s}\
.sb-cat b{display:block;font:400 25px/1 var(--s-t);margin:12px 2px 2px}\
.sb-cat small{font:700 20px/1 var(--s-a);color:var(--s-terra)}\
/* grilla de piezas */\
.sb-gr{display:grid;grid-template-columns:1fr 1fr;gap:20px 12px}\
.sb-pc{display:block;text-decoration:none;color:var(--s-grafito)}\
.sb-pc .ft{position:relative;display:block;aspect-ratio:4/5;border-radius:16px;overflow:hidden;background:#e7e1d5}\
.sb-pc .ft img{width:100%;height:100%;object-fit:cover}\
.sb-pc .n{position:absolute;left:10px;top:10px;font:700 18px/1 var(--s-a);background:var(--s-hoja);padding:4px 9px 3px;border-radius:999px;color:var(--s-nogal)}\
.sb-pc .nm{display:block;font:400 20px/1.05 var(--s-t);margin:11px 2px 6px}\
.sb-pc .pr{display:block;font:600 13.5px/1 var(--s-f);margin:0 2px}\
.sb-pc .tr{display:block;font:700 18px/1.1 var(--s-a);color:var(--s-terra);margin:5px 2px 0}\
.sb-sk{display:block;aspect-ratio:4/5;border-radius:16px;background:linear-gradient(90deg,#e7e1d5,#f1ece3,#e7e1d5);background-size:200% 100%;animation:sbSk 1.2s infinite}\
@keyframes sbSk{to{background-position:-200% 0}}\
/* asesor */\
.sb-as{border-radius:26px;margin:0 12px;padding:34px 18px 26px!important}\
.sb-as p.ld{font:400 15px/1.6 var(--s-f);color:#4c4944;margin:14px 0 22px}\
.sb-as .pg{font:700 23px/1 var(--s-a);color:var(--s-nogal);margin:18px 0 10px}\
.sb-as .ch{display:flex;flex-wrap:wrap;gap:7px}\
.sb-as .ch button{height:40px;padding:0 16px;border-radius:999px;border:1px solid var(--s-linea);background:var(--s-hoja);font:500 13.5px/1 var(--s-f);color:var(--s-grafito);cursor:pointer;transition:.2s}\
.sb-as .ch button.on{background:var(--s-grafito);border-color:var(--s-grafito);color:var(--s-hoja)}\
.sb-as .rs{margin-top:22px;padding-top:20px;border-top:1.5px dashed var(--s-linea)}\
.sb-as .rs .tt{font:400 23px/1.15 var(--s-t);margin-bottom:14px}\
.sb-as .rs .tt em{font-style:normal;color:var(--s-terra)}\
.sb-as .sg{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;margin:0 -18px 18px;padding:0 18px}.sb-as .sg::-webkit-scrollbar{display:none}\
.sb-as .sg a{flex:none;width:42vw;max-width:180px;text-decoration:none;color:var(--s-grafito)}\
.sb-as .sg img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:14px;background:#e7e1d5}\
.sb-as .sg b{display:block;font:400 16px/1.1 var(--s-t);margin:8px 2px 3px}.sb-as .sg i{font:600 12px/1 var(--s-f);font-style:normal;margin:0 2px}\
.sb-as .bt{width:100%}\
/* taller */\
.sb-tal .vd{position:relative;aspect-ratio:4/5;border-radius:22px;overflow:hidden;background:#000}\
.sb-tal .vd video{width:100%;height:100%;object-fit:cover}\
.sb-tal .vd .ed{position:absolute;right:14px;bottom:14px;z-index:3;font:700 26px/1 var(--s-a);color:#fff;transform:rotate(-4deg);text-shadow:0 2px 12px rgba(0,0,0,.5)}\
.sb-tal ol{list-style:none;margin:24px 0 0;padding:0;counter-reset:n}\
.sb-tal li{counter-increment:n;display:grid;grid-template-columns:46px 1fr;gap:8px;padding:16px 0;border-top:1px solid var(--s-linea);font:400 14px/1.55 var(--s-f);color:#4c4944}\
.sb-tal li:before{content:counter(n) '.';font:700 32px/1 var(--s-a);color:var(--s-terra)}\
.sb-tal li b{display:block;font:400 23px/1.05 var(--s-t);color:var(--s-grafito);margin-bottom:4px}\
/* luz */\
.sb-luz{background:#26211c;color:#f3ebdf;border-radius:26px;margin:0 12px}\
.sb-luz .mn{color:#e9b98f}.sb-luz h2{color:#f6efe4}.sb-luz h2 em{color:#e9b98f}\
.sb-luz p.ld{font:300 15px/1.6 var(--s-f);color:#d8ccbd;margin:14px 0 22px}\
.sb-luz .vd{position:relative;border-radius:18px;overflow:hidden;aspect-ratio:4/5;background:#000}\
.sb-luz .vd video{width:100%;height:100%;object-fit:cover}\
.sb-luz .sb-gr{margin-top:22px}.sb-luz .sb-pc{color:#f6efe4}.sb-luz .sb-pc .ft{background:#3a332c}.sb-luz .sb-pc .tr{color:#e9b98f}\
/* lazo */\
.sb-lazo .vv{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:22px}\
.sb-lazo figure{position:relative;margin:0;border-radius:18px;overflow:hidden;aspect-ratio:9/16;background:#000}\
.sb-lazo figure img,.sb-lazo figure video{width:100%;height:100%;object-fit:cover}\
.sb-lazo figcaption{position:absolute;left:10px;bottom:10px;font:700 21px/1 var(--s-a);background:var(--s-hoja);padding:5px 10px 4px;border-radius:999px;color:var(--s-grafito)}\
.sb-lazo p{font:400 15px/1.6 var(--s-f);color:#4c4944;margin:14px 0 0}\
/* interiorismo */\
.sb-int .pr{margin-top:22px;border-radius:20px;overflow:hidden;position:relative}\
.sb-int .pr video,.sb-int .pr img{width:100%;aspect-ratio:4/5;object-fit:cover}\
.sb-int .pr .lb{position:absolute;left:12px;right:12px;bottom:12px;background:var(--s-hoja);border-radius:16px;padding:16px;z-index:3}\
.sb-int .pr .lb b{display:block;font:400 25px/1 var(--s-t);margin-bottom:6px}.sb-int .pr .lb span{font:400 13px/1.5 var(--s-f);color:#4c4944}\
.sb-int .pr .lb small{display:block;font:700 19px/1 var(--s-a);color:var(--s-terra);margin-bottom:6px}\
.sb-int .bt{width:100%;margin-top:14px}\
/* garantías */\
.sb-ga{display:grid;grid-template-columns:1fr 1fr;gap:10px}\
.sb-ga div{border-radius:18px;padding:18px 15px;background:var(--s-hoja);border:1px solid var(--s-linea)}\
.sb-ga .ic{width:26px;height:26px;color:var(--s-nogal);margin-bottom:14px}\
.sb-ga b{display:block;font:400 21px/1.05 var(--s-t);margin-bottom:6px}.sb-ga span{font:400 12.5px/1.45 var(--s-f);color:#5f5a53}\
.sb-ga div:first-child{grid-column:1/-1;background:var(--s-salvia);color:#f2efe6;border-color:var(--s-salvia)}\
.sb-ga div:first-child .ic{color:#e9d7b9}.sb-ga div:first-child span{color:#dfe0d2}.sb-ga div:first-child b{font-size:27px}\
/* ig */\
.sb-ig .us{display:flex;align-items:center;gap:12px;margin-bottom:18px}\
.sb-ig .us i{width:56px;height:56px;border-radius:50%;flex:none;background:#bdb7ae;color:#3a3836;padding:9px 14px;box-shadow:0 0 0 3px var(--s-papel),0 0 0 4.5px var(--s-terra)}\
.sb-ig .us b{display:block;font:400 22px/1 var(--s-t)}.sb-ig .us span{font:500 12px/1.3 var(--s-f);color:var(--s-gris)}\
.sb-ig .us .bt{margin-left:auto;height:40px;padding:0 16px}\
.sb-ig .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;border-radius:18px;overflow:hidden}\
.sb-ig .g3 a{aspect-ratio:4/5;overflow:hidden;display:block;background:#e7e1d5}.sb-ig .g3 img{width:100%;height:100%;object-fit:cover}\
/* cierre */\
.sb-fin{position:relative;height:82svh;min-height:540px;overflow:hidden;background:#000;color:var(--s-hoja);display:flex;align-items:flex-end;border-radius:26px 26px 0 0;margin-top:16px}\
.sb-fin video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.sb-fin:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 35%,rgba(20,17,14,.9))}\
.sb-fin .tx{position:relative;z-index:3;padding:0 22px 42px;width:100%}\
.sb-fin .m{display:block;width:46px;height:68px;color:var(--s-hoja);margin-bottom:22px}\
.sb-fin h2{color:var(--s-hoja);margin-bottom:12px}.sb-fin h2 em{color:#e9b98f}\
.sb-fin p{font:700 25px/1.1 var(--s-a);color:#e9b98f;margin:0 0 22px}\
.sb-fin .bt{width:100%}\
/* categoría */\
.sb-cab{position:relative;overflow:hidden;background:#1d1a17;color:var(--s-hoja);height:300px;width:calc(100vw - 24px);margin:8px 0 18px calc(50% - 50vw + 12px);border-radius:24px}\
.sb-cab>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.9}\
.sb-cab:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 35%,rgba(20,17,14,.82))}\
.sb-cab .tx{position:absolute;left:22px;right:22px;bottom:22px;z-index:3}\
.sb-cab small{display:block;font:700 23px/1 var(--s-a);color:#e9b98f;margin-bottom:6px}\
.sb-cab h2{font-size:clamp(44px,13vw,76px)!important;color:var(--s-hoja)}\
html body h1.sb-h1{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\
/* ficha */\
.sb-wab{display:flex!important;align-items:center;justify-content:center;gap:10px;height:50px;border-radius:999px;border:1px solid var(--s-grafito);color:var(--s-grafito)!important;text-decoration:none!important;font:600 13px/1 var(--s-f);letter-spacing:.04em;margin:12px 0 6px}\
.sb-nota{position:relative;margin:14px 0 8px;padding:18px 16px 16px;border-radius:14px;transform:rotate(-.6deg);box-shadow:0 12px 26px -20px rgba(47,46,44,.6)}\
.sb-nota:before{content:'';position:absolute;right:26px;top:-9px;width:62px;height:20px;background:rgba(196,83,43,.22);transform:rotate(5deg)}\
.sb-nota b{display:block;font:700 25px/1 var(--s-a);color:var(--s-terra);margin-bottom:6px}\
.sb-nota span{font:400 13.5px/1.55 var(--s-f);color:#4c4944}\
.sb-px{padding:56px 20px 26px;margin-top:34px}\
.sb-px h2{margin-bottom:22px}\
.sb-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:10px}\
.sb-px .vv figure{margin:0;overflow:hidden;aspect-ratio:9/16;background:#000;border-radius:16px}\
.sb-px .vv video{width:100%;height:100%;object-fit:cover}\
.sb-px .ff{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:10px}\
.sb-px .ff img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:12px}\
.sb-px .po{margin:28px 0 0}\
.sb-px .po>div{display:flex;gap:16px;align-items:flex-start;padding:16px 0;border-top:1px solid var(--s-linea)}\
.sb-px .po .ic{width:24px;height:24px;color:var(--s-nogal);margin-top:2px}\
.sb-px .po b{display:block;font:400 21px/1.05 var(--s-t);margin-bottom:4px}.sb-px .po span{font:400 13.5px/1.5 var(--s-f);color:#5f5a53}\
.sb-px .ban{position:relative;margin:28px -8px 0;height:480px;overflow:hidden;display:flex;align-items:flex-end;border-radius:22px}\
.sb-px .ban video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.sb-px .ban:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 40%,rgba(20,17,14,.88))}\
.sb-px .ban>div{position:relative;z-index:3;padding:0 20px 24px;width:100%;color:var(--s-hoja)}\
.sb-px .ban h3{font-size:46px!important;margin-bottom:8px;color:var(--s-hoja)}\
.sb-px .ban p{font:700 23px/1.1 var(--s-a);color:#e9b98f;margin:0 0 18px}\
.sb-px .ban .bt{width:100%}\
/* carrito */\
.sb-tip{margin:16px 0 0;padding:16px;border-radius:14px;display:flex;gap:14px;position:relative}\
.sb-tip i{width:30px;height:44px;flex:none;color:var(--s-grafito);font-style:normal}\
.sb-tip small{display:block;font:700 21px/1 var(--s-a);color:var(--s-terra);margin-bottom:5px}\
.sb-tip p{margin:0;font:400 13.5px/1.5 var(--s-f);color:#4c4944}\
.sb-cx{width:100%;min-width:0}\
.sb-cx .tt{display:flex;justify-content:space-between;align-items:baseline;margin:18px 0 12px;font:400 24px/1 var(--s-t)}\
.sb-cx .tt small{font:700 19px/1 var(--s-a);color:var(--s-terra)}\
.sb-cx .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\
.sb-cx .gr a{display:block;text-decoration:none;color:var(--s-grafito)}\
.sb-cx .gr img{width:100%;aspect-ratio:4/5;object-fit:cover;background:#e7e1d5;border-radius:12px}\
.sb-cx .gr b{display:block;font:400 15px/1.05 var(--s-t);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:8px 2px 4px}\
.sb-cx .gr i{display:block;font:600 11.5px/1 var(--s-f);font-style:normal;margin:0 2px}\
.sb-cb{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:14px 0 18px}\
.sb-cb span{display:flex;flex-direction:column;align-items:center;gap:7px;text-align:center;font:600 10.5px/1.3 var(--s-f);padding:12px 6px;border-radius:14px;background:var(--s-hoja);border:1px solid var(--s-linea)}\
.sb-cb .ic{width:20px;height:20px;color:var(--s-nogal)}\
/* ===== tienda completa: Morelia con la estética del cuaderno ===== */\
html body .section-adbar{background:var(--s-grafito)!important}\
html body .section-adbar *{color:var(--s-hoja)!important}\
html body .js-head-main,html body .head-main{background:var(--s-papel)!important}\
html body .js-product-name,html body .page-header h1,html body h1.h2{font:400 38px/1.02 var(--s-t)!important;letter-spacing:-.02em!important;text-transform:none!important;color:var(--s-grafito)!important}\
html body .btn-primary,html body .js-addtocart,html body .js-ajax-cart-submit input{background:var(--s-grafito)!important;border-color:var(--s-grafito)!important;color:var(--s-hoja)!important;border-radius:999px!important;font-family:var(--s-f)!important;font-weight:600!important;letter-spacing:.04em!important;min-height:52px}\
html body .btn-secondary{border-radius:999px!important}\
html body .item-name,html body .js-item-name{font:400 19px/1.1 var(--s-t)!important;text-transform:none!important;color:var(--s-grafito)!important}\
html body .item-image,html body .js-item-image{border-radius:16px;overflow:hidden}\
html body #price_display{font:400 36px/1 var(--s-t)!important;color:var(--s-grafito)!important}\
html body select,html body .form-select,html body .form-control{border-radius:12px!important;border-color:var(--s-linea)!important;background-color:var(--s-hoja)!important}\
html body .btn-variant{border-radius:999px!important}\
html body #modal-cart,html body #modal-cart .modal-content,html body #modal-cart .modal-body,html body #modal-cart .modal-header,html body #modal-cart .modal-footer{background:var(--s-papel)!important}\
html body .js-alert-added-to-cart .notification{background:var(--s-hoja)!important;border-radius:16px!important;border:1px solid var(--s-linea)!important}\
html body [data-store=footer],html body footer{background:var(--s-grafito)!important;color:var(--s-hoja)!important}\
html body [data-store=footer] *:not(img):not(svg):not(path):not(.nvx-fm *){color:var(--s-hoja)!important;border-color:#45423e!important}\
html body footer>div,html body footer [class*=legal],html body footer [class*=copyright]{background:var(--s-grafito)!important}\
html body [data-store=footer] input,html body [data-store=footer] select{background:transparent!important}\
html body .js-notification-cookie-banner{background:var(--s-grafito)!important;border-radius:14px}\
html body .js-notification-cookie-banner *{color:var(--s-hoja)!important}\
html body a.btn-whatsapp{background:var(--s-grafito)!important;border-radius:50%!important;box-shadow:0 0 0 1px var(--s-terra),0 10px 24px -8px rgba(0,0,0,.4)!important}\
html body a.btn-whatsapp svg,html body a.btn-whatsapp path{fill:var(--s-hoja)!important}\
html body.template-home .js-home-sections-container>*:not(.sb-home){display:none!important}\
";
  var st = document.createElement('style'); st.id = 'sb-css'; st.textContent = css; document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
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
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { var v = e.target; if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }, { threshold: .25 });
    $$('video[data-auto]', root).forEach(function (v) { io.observe(v); });
  }
  function hashTxt(t) { var x = 0; for (var i = 0; i < t.length; i++) x = (x * 31 + t.charCodeAt(i)) >>> 0; return x; }
  function rotar(a, k) { k = k % a.length; return a.slice(k).concat(a.slice(0, k)); }

  // ---------- piezas en vivo ----------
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
        return { url: a ? a.getAttribute('href').split('?')[0] : '#', nombre: nm.trim(), img: src, precio: v.price_number || 0, precioTxt: (v.price_short || '').replace(/,00$/, ''), hay: hay };
      }).filter(function (p) { if (!p.img || !p.nombre || vistos[p.url]) return false; vistos[p.url] = 1; return true; });
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function pTxt(p) { return p.precioTxt || plata(p.precio); }
  function transf(p) { return p.precio ? plata(p.precio * 0.8) + ' con transferencia' : ''; }
  function tarjeta(p, i) {
    return '<a class="sb-pc" href="' + p.url + '"><span class="ft"><span class="n">N.º ' + (i + 1) + '</span><img loading="lazy" src="' + p.img + '" alt=""></span>' +
      '<span class="nm">' + esc(p.nombre) + '</span><span class="pr">' + pTxt(p) + '</span>' + (p.hay ? '<span class="tr">' + transf(p) + '</span>' : '') + '</a>';
  }
  function llenar(gr, ruta, n) {
    gr.innerHTML = '<span class="sb-sk"></span><span class="sb-sk"></span>';
    traer(ruta).then(function (ps) {
      ps = ps.filter(function (p) { return p.hay; }).concat(ps.filter(function (p) { return !p.hay; })).slice(0, n || 6);
      if (!ps.length) { quitar(gr); return; }
      gr.innerHTML = ps.map(tarjeta).join('');
    });
  }

  // ---------- asesor: qué y dónde ----------
  var QUE = [['Banqueta', '/banquetas-y-bancos/', /banqueta/i], ['Banco', '/banquetas-y-bancos/', /banco/i], ['Mesa', '/productos-mesa-de-apoyo-orilla/', /mesa/i], ['Lámpara', '/iluminacion/', /l[aá]mpara|aplique|luz/i], ['Vajillero', '/vajilleros/', /vajillero|consola/i], ['A medida', '', null]];
  var DONDE = ['Cocina', 'Living', 'Comedor', 'Pasillo', 'Dormitorio', 'Otro'];
  function asesor(sec) {
    var q = 0, d = 0;
    var cq = $('.cq', sec), cd = $('.cd', sec), rs = $('.rs', sec);
    cq.innerHTML = QUE.map(function (x, i) { return '<button data-i="' + i + '">' + x[0] + '</button>'; }).join('');
    cd.innerHTML = DONDE.map(function (x, i) { return '<button data-i="' + i + '">' + x + '</button>'; }).join('');
    function pintar() {
      $$('button', cq).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-i') === q); });
      $$('button', cd).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-i') === d); });
      var x = QUE[q], donde = DONDE[d].toLowerCase();
      var msg = x[1] ? 'Hola Sole! Estoy buscando ' + (x[0] === 'Lámpara' ? 'una lámpara' : x[0] === 'Banco' ? 'un banco' : x[0] === 'Vajillero' ? 'un vajillero' : 'una ' + x[0].toLowerCase()) + (DONDE[d] === 'Otro' ? '' : ' para ' + (donde === 'living' || donde === 'comedor' || donde === 'pasillo' || donde === 'dormitorio' ? 'el ' : 'la ') + donde) + '. Te mando una foto del espacio.'
        : 'Hola Sole! Quiero hacer un mueble a medida' + (DONDE[d] === 'Otro' ? '' : ' para ' + (donde === 'cocina' ? 'la ' : 'el ') + donde) + '. Te mando una foto del espacio.';
      rs.innerHTML = '<div class="tt">' + (x[1] ? 'Piezas que <em>van</em>' : 'Lo <em>diseñamos</em> para vos') + '</div>' + (x[1] ? '<div class="sg"><span class="sb-sk" style="width:42vw;max-width:180px;flex:none;aspect-ratio:1/1"></span></div>' : '') +
        '<a class="bt te" href="' + wa(msg) + '" target="_blank" rel="noopener">' + ICO.wa + ' Mandale una foto a Sole</a>';
      if (x[1]) traer(x[1]).then(function (ps) {
        var f = ps.filter(function (p) { return x[2].test(p.nombre); }); if (!f.length) f = ps;
        var sg = $('.sg', rs); if (!sg) return;
        sg.innerHTML = f.slice(0, 6).map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(p.nombre) + '</b><i>' + pTxt(p) + '</i></a>'; }).join('');
      });
    }
    $$('button', cq).forEach(function (b) { b.onclick = function () { q = +b.getAttribute('data-i'); pintar(); }; });
    $$('button', cd).forEach(function (b) { b.onclick = function () { d = +b.getAttribute('data-i'); pintar(); }; });
    pintar();
  }

  // ---------- portada ----------
  var CATS = [['Banquetas y bancos', '/banquetas-y-bancos/', 'para la isla y el pasillo'], ['Iluminación', '/iluminacion/', 'luz cálida, cerámica y madera'], ['Mesas', '/productos-mesa-de-apoyo-orilla/', 'de apoyo y de arrime'], ['Vajilleros', '/vajilleros/', 'y consolas']];
  var CINTA = ['20% off <em>con transferencia</em>', '3 cuotas <em>sin interés</em>', 'Envíos <em>a todo el país</em>', '30 días <em>para devolverlo</em>', 'Hecho a mano <em>en Argentina</em>'];

  function portada() {
    var cont = $('.js-home-sections-container');
    if (!cont || $('.sb-home')) return;
    var ci = CINTA.concat(CINTA, CINTA).map(function (t) { return '<span>' + t + '</span>'; }).join('');
    var nodo = h('<div class="sb sb-home">' +
      '<section class="sb-hero"><div class="vd">' + vid('v01', 'autoplay') +
        '<div class="nt">petiribí macizo' + ICO.flecha + '</div>' +
        '<div class="tx"><h1>Una pieza bien elegida <em>cambia el ambiente.</em></h1><div class="fi">— Sole Ballester</div>' +
        '<div class="bts"><a class="bt cl" href="/productos/">Ver las piezas</a><a class="bt ln" href="#sb-asesor">Asesoramiento</a></div></div></div>' +
      '</section>' +
      '<div class="sb-cinta"><div>' + ci + '</div></div>' +
      '<section class="sec sb-sole"><div class="cd hoja rv"><span class="mn">empezó así…</span><h2>Todo empezó en un <span class="sub">cuaderno.</span></h2>' +
        '<div class="vv"><figure>' + vid('v02') + '</figure><figure><img src="' + M + 'f04.jpg" alt="" loading="lazy"></figure></div>' +
        '<blockquote>“No hacemos muebles para todo el mundo. Hacemos muebles para los que buscan algo distinto.”</blockquote>' +
        '<p>Soy Sole, diseñadora de interiores, y esto es Estudio SB: banquetas, bancos, mesas y lámparas que dibujo yo y hacemos en el taller, a pedido.</p>' +
        '<div class="fi"><i>' + SB + '</i><b>Sole Ballester</b></div></div></section>' +
      '<section class="sec" style="padding-top:10px"><div class="rv"><span class="mn">las piezas</span><h2>Elegí por <em>dónde</em> empezar</h2></div><div style="height:24px"></div>' +
        '<div class="sb-cat rv">' + CATS.map(function (c) { return '<a href="' + c[1] + '" data-r="' + c[1] + '"><span class="im"><img alt="" loading="lazy"></span><b>' + c[0] + '</b><small>' + c[2] + '</small></a>'; }).join('') + '</div></section>' +
      '<section class="sec" style="padding-top:6px"><div class="rv" style="display:flex;justify-content:space-between;align-items:flex-end;gap:10px"><div><span class="mn">en la tienda</span><h2>Diseño <em>propio</em></h2></div><a href="/productos/" style="font:700 22px/1 var(--s-a);color:var(--s-terra);text-decoration:none;white-space:nowrap">ver todas →</a></div><div style="height:24px"></div>' +
        '<div class="sb-gr rv" data-g="/productos/" data-n="6"></div></section>' +
      '<section class="sec sb-as hoja" id="sb-asesor"><div class="rv"><span class="mn">¿cuál va?</span><h2>Te ayudo a <em>elegir.</em></h2>' +
        '<p class="ld">¿Cómo se elige una pieza? Conversando. Me mandás una foto de tu espacio, me contás qué buscás y te ayudo a definir cuál va.</p></div>' +
        '<div class="rv"><div class="pg">1. ¿Qué buscás?</div><div class="ch cq"></div><div class="pg">2. ¿Para dónde?</div><div class="ch cd"></div></div>' +
        '<div class="rs rv"></div></section>' +
      '<section class="sec sb-tal"><div class="rv"><span class="mn">el taller</span><h2>Cada pieza <em>es única.</em></h2></div><div style="height:22px"></div>' +
        '<div class="vd rv">' + vid('v05') + '<span class="ed">Banquetas Nudo</span></div>' +
        '<ol class="rv"><li><span><b>Conversamos</b>Me contás qué buscás y me mandás una foto de tu espacio.</span></li><li><span><b>Definimos la pieza</b>La medida, la madera y la terminación. Muchas piezas también se hacen a medida.</span></li><li><span><b>Taller</b>La hacemos a mano, a pedido, con el tiempo que lleva hacerla bien.</span></li><li><span><b>Llega a tu casa</b>Envíos a todo el país, con costo según tu zona.</span></li></ol></section>' +
      '<section class="sec sb-luz"><div class="rv"><span class="mn">iluminación</span><h2>Luz <em>cálida.</em></h2><p class="ld">Apliques de luz artesanales y originales, en cerámica y madera. Los conseguís solo acá.</p></div>' +
        '<div class="vd rv">' + vid('v03') + '</div><div class="sb-gr rv" data-g="/iluminacion/" data-n="4"></div></section>' +
      '<section class="sec sb-lazo"><div class="rv"><span class="mn">nuevos</span><h2>Sillones <em>Lazo.</em></h2><p>Sillones individuales, ideales para complementar cualquier ambiente. Disponibles en dos colores.</p></div>' +
        '<div class="vv rv"><figure>' + vid('v04') + '</figure><figure><img src="' + M + 'f06.jpg" alt="" loading="lazy"><figcaption>en verde</figcaption></figure></div></section>' +
      '<section class="sec sb-int" style="padding-top:8px"><div class="rv"><span class="mn">interiorismo</span><h2>Proyectos <em>a medida.</em></h2></div>' +
        '<div class="pr rv">' + vid('v06') + '<div class="lb"><small>Proyecto Monroe</small><b>Una biblioteca liviana y precisa</b><span>Que se fusionara con el mármol y el cielorraso. Detrás de cada proyecto hay personas e historias distintas.</span></div></div>' +
        '<div class="pr rv"><img src="' + M + 'f09.jpg" alt="" loading="lazy"><div class="lb"><small>Vestidores Callao</small><b>Hechos para cada ambiente</b><span>Realizados a medida para cada necesidad: placard, guardado y escritorio integrados a la luz.</span></div></div>' +
        '<a class="bt rv" href="' + wa('Hola Sole! Quería contarte sobre un proyecto de interiorismo.') + '" target="_blank" rel="noopener">' + ICO.wa + ' Contame tu proyecto</a></section>' +
      '<section class="sec" style="padding-top:10px"><div class="rv"><span class="mn">tranquilidad</span><h2>Comprá <em>tranquilo.</em></h2></div><div style="height:22px"></div><div class="sb-ga rv">' +
        '<div>' + ICO.vuelta + '<b>30 días para devolverlo, sin preguntas</b><span>Y garantía de calidad de por vida.</span></div>' +
        '<div>' + ICO.banco + '<b>20% off</b><span>Pagando con transferencia.</span></div>' +
        '<div>' + ICO.tarjeta + '<b>3 cuotas sin interés</b><span>Con todas las tarjetas de crédito.</span></div>' +
        '<div>' + ICO.camion + '<b>Envíos al país</b><span>Costo según tu zona.</span></div>' +
        '<div>' + ICO.mano + '<b>Hecho a mano</b><span>En el taller, en Argentina.</span></div>' +
      '</div></section>' +
      '<section class="sec sb-ig" style="padding-top:6px"><div class="us rv"><i>' + SB + '</i><div><b>@estudiosb.ar</b><span>Muebles e interiorismo</span></div><a class="bt" href="' + IG + '" target="_blank" rel="noopener">Seguir</a></div>' +
        '<div class="g3 rv">' + ['f05', 'f07', 'f08', 'f10', 'f11', 'f12'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener"><img loading="lazy" src="' + M + f + '.jpg" alt=""></a>'; }).join('') + '</div></section>' +
      '<section class="sb-fin">' + vid('v07') + '<div class="tx rv"><span class="m">' + SB + '</span><h2>Diseño para los que buscan algo <em>distinto.</em></h2><p>Escribime y lo vemos.</p><a class="bt cl" href="' + wa('Hola Sole! Quiero asesoramiento para elegir una pieza.') + '" target="_blank" rel="noopener">' + ICO.wa + ' Escribile a Sole</a></div></section>' +
    '</div>');
    cont.insertBefore(nodo, cont.firstChild);
    $$('.sb-cat a', nodo).forEach(function (a) { traer(a.getAttribute('data-r')).then(function (ps) { var p = ps.filter(function (x) { return x.hay; })[0] || ps[0]; if (p) $('img', a).src = p.img; else a.style.display = 'none'; }); });
    $$('[data-g]', nodo).forEach(function (g) { llenar(g, g.getAttribute('data-g'), +g.getAttribute('data-n')); });
    asesor($('.sb-as', nodo));
    revelar(nodo); videosVisibles(nodo);
  }

  // ---------- categorías ----------
  var BAN = [[/banqueta|banco/, 'f10.jpg'], [/iluminacion/, 'f12.jpg'], [/mesa/, 'f04.jpg'], [/vajillero/, 'f07.jpg']];
  function categoria() {
    if ($('.sb-cab')) return;
    var h1 = $('.page-header h1') || $('h1'); if (!h1) return;
    var p = location.pathname.toLowerCase(), b = ['', 'f05.jpg'];
    for (var i = 0; i < BAN.length; i++) if (BAN[i][0].test(p)) { b = BAN[i]; break; }
    var ban = h('<section class="sb sb-cab"><img src="' + M + b[1] + '" alt=""><div class="tx"><small>diseño de Sole Ballester</small><h2>' + esc(h1.textContent.trim()) + '</h2></div></section>');
    var ref = h1;
    while (ref.parentElement && ref.parentElement !== body && !ref.parentElement.querySelector('.js-item-product')) ref = ref.parentElement;
    ref.parentNode.insertBefore(ban, ref);
    h1.classList.add('sb-h1');
  }

  // ---------- ficha ----------
  var MAT = [
    [/banqueta|nudo/i, ['v05', 'v01'], ['f10', 'f07', 'f04'], 'Para la isla'],
    [/banco|horizonte|olmo/i, ['v07', 'v05'], ['f10', 'f01', 'f08'], 'Para el pasillo'],
    [/l[aá]mpara|aplique|lumo|aura/i, ['v03', 'v02'], ['f12', 'f02', 'f11'], 'Para la luz'],
    [/mesa|trazo|orilla|caliza/i, ['v08', 'v01'], ['f11', 'f04', 'f05'], 'Para el apoyo'],
    [/sill[oó]n|lazo/i, ['v04', 'v08'], ['f05', 'f06', 'f04'], 'Para el living'],
    [/./, ['v01', 'v07'], ['f04', 'f11', 'f08'], 'Para tu espacio']
  ];
  function ficha() {
    var nm = $('.js-product-name') || $('h1');
    if (!nm || $('.sb-px')) return;
    var nombre = nm.textContent.trim(), k = hashTxt(nombre), m;
    for (var i = 0; i < MAT.length; i++) if (MAT[i][0].test(nombre)) { m = MAT[i]; break; }
    var add = $('#product_form .js-addtocart') || $('.js-addtocart');
    if (add && !$('.sb-wab')) {
      var pie = add.closest('form') || add.parentNode;
      pie.insertAdjacentElement('afterend', h('<div class="sb"><a class="sb-wab" href="' + wa('Hola Sole! Quería consultar por la ' + nombre + ' para mi espacio.') + '" target="_blank" rel="noopener">' + ICO.wa + ' ¿Va en tu espacio? Consultale a Sole</a>' +
        '<div class="sb-nota hoja"><b>Nota del taller</b><span>Diseño de Sole Ballester, hecho a mano a pedido. Tenés 30 días para devolverlo, sin preguntas, y garantía de calidad de por vida.</span></div></div>'));
    }
    var vs = rotar(m[1], k), fs = rotar(m[2], k);
    var resto = ['v01', 'v03', 'v04', 'v05', 'v07', 'v08'].filter(function (v) { return vs.indexOf(v) < 0; });
    var vb = resto[k % resto.length];
    var bloque = h('<section class="sb sb-px hoja">' +
      '<span class="mn rv">en su lugar</span><h2 class="rv">' + m[3] + ',<br><em>a mano.</em></h2>' +
      '<div class="vv rv">' + vs.map(function (v) { return '<figure>' + vid(v) + '</figure>'; }).join('') + '</div>' +
      '<div class="ff rv">' + fs.map(function (f) { return '<img loading="lazy" src="' + M + f + '.jpg" alt="">'; }).join('') + '</div>' +
      '<div class="po rv">' +
        '<div>' + ICO.lapiz + '<div><b>Diseño propio</b><span>Lo dibuja Sole y lo hacemos en el taller.</span></div></div>' +
        '<div>' + ICO.vuelta + '<div><b>30 días para devolverlo</b><span>Sin preguntas, y con garantía de calidad de por vida.</span></div></div>' +
        '<div>' + ICO.tarjeta + '<div><b>3 cuotas sin interés</b><span>O 20% off pagando con transferencia.</span></div></div>' +
        '<div>' + ICO.camion + '<div><b>Envíos a todo el país</b><span>Costo según tu zona.</span></div></div>' +
      '</div>' +
      '<div class="ban">' + vid(vb) + '<div><h3>Algo distinto.</h3><p>¿Dudás de la medida? Escribime y lo vemos.</p><a class="bt cl" href="/productos/">Seguir mirando</a></div></div>' +
    '</section>');
    var ref = $('[data-store="related-products"]');
    var sec = ref && (ref.closest('section') || ref);
    if (sec && sec.parentNode) sec.parentNode.insertBefore(bloque, sec); else { var f = $('[data-store=footer]') || $('footer'); f.parentNode.insertBefore(bloque, f); }
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  var TIPS = [
    [/banqueta|banco/i, 'Una mesa de apoyo al lado del banco suma lugar para un libro o una taza.', '/productos-mesa-de-apoyo-orilla/'],
    [/mesa/i, 'Al lado de una mesa de apoyo, una lámpara cálida arma el rincón completo.', '/iluminacion/'],
    [/l[aá]mpara|aplique/i, 'La luz cálida se luce sobre la veta de la madera: sumale una mesa de apoyo.', '/productos-mesa-de-apoyo-orilla/'],
    [/./, 'Si dudás de cómo combinarla, mandame una foto de tu espacio y lo vemos juntos.', '/productos/']
  ];
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent, 10) || 0 : 0; }
  function tip() {
    var modal = $('#modal-cart'); if (!modal) return;
    var lista = $('.js-ajax-cart-list', modal), viejo = $('.sb-tip', modal);
    if (!lista || !cantidad()) { quitar(viejo); quitar($('.sb-cx', modal)); return; }
    var txt = lista.textContent, t;
    for (var i = 0; i < TIPS.length; i++) if (TIPS[i][0].test(txt)) { t = TIPS[i]; break; }
    if (viejo && viejo.getAttribute('data-t') === t[1]) return;
    quitar(viejo); quitar($('.sb-cx', modal));
    var el = h('<div class="sb sb-tip hoja"><i>' + SB + '</i><div><small>Nota de Sole</small><p>' + t[1] + '</p></div></div>');
    el.setAttribute('data-t', t[1]);
    lista.insertAdjacentElement('afterend', el);
    var cx = h('<div class="sb sb-cx"><div class="tt">Para completar <small>sugerido</small></div><div class="gr"></div></div>');
    el.insertAdjacentElement('afterend', cx);
    Promise.all([traer(t[2]), traer('/productos/')]).then(function (rr) {
      var txtU = txt.toUpperCase(), vistos = {};
      var ps = rr[0].concat(rr[1]).filter(function (p) { if (vistos[p.url] || !p.hay || txtU.indexOf(p.nombre.toUpperCase()) >= 0) return false; vistos[p.url] = 1; return true; }).slice(0, 3);
      if (!ps.length) return quitar(cx);
      $('.gr', cx).innerHTML = ps.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(p.nombre) + '</b><i>' + pTxt(p) + '</i></a>'; }).join('');
    });
    if (!$('.sb-cb')) {
      var tot = $('.cart-totals-container', modal) || $('[data-store="cart-subtotal"]', modal) || $('.js-ajax-cart-submit', modal);
      if (tot) tot.parentNode.insertBefore(h('<div class="sb sb-cb"><span>' + ICO.vuelta + '30 días para devolverlo</span><span>' + ICO.banco + '20% off transferencia</span><span>' + ICO.mano + 'Hecho a mano</span></div>'), tot);
    }
  }
  function carrito() {
    var w = $('.js-cart-widget-amount');
    if (w && 'MutationObserver' in window) new MutationObserver(function () { setTimeout(tip, 600); }).observe(w, { childList: true, characterData: true, subtree: true });
    tip();
    setInterval(function () { var m = $('#modal-cart'); if (m && m.offsetParent !== null) tip(); }, 1500);
  }

  // ---------- comunes ----------
  function intro() {
    if (T !== 'home' || sessionStorage.getItem('sbIntro')) return;
    sessionStorage.setItem('sbIntro', '1');
    var el = h('<div class="sb sb-intro hoja"><div class="m">' + SB + '</div><b>Estudio SB</b><small>Muebles de diseño propio</small></div>');
    body.appendChild(el);
    setTimeout(function () { el.classList.add('fuera'); setTimeout(function () { quitar(el); }, 900); }, 3000);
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
