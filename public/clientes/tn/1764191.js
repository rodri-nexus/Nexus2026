/* Nevux · Krudo (krudooficial.com · Tiendanube, plantilla Morelia)
   Estilo "Piezas de autor": tierra de la Puna, cuero y costura a mano; el taller de Sol y lo que entra en la matera.
   Videos y fotos de @krudo___; piezas, precios y textos de la propia tienda. */
(function () {
  if (window.__nvxKrudo) return;
  window.__nvxKrudo = 1;

  var M = 'https://nevux.ar/clientes/krudo/';
  var WA = '541152573838';
  var IG = 'https://www.instagram.com/krudo___/';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    wa: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>',
    mano: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10M10 9.5V4a1.5 1.5 0 0 1 3 0v6M13 9.5V5a1.5 1.5 0 0 1 3 0v6M16 10V7.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.5a7 7 0 0 1-5.6-2.8L3.5 15a1.6 1.6 0 0 1 2.4-2l1.1 1"/></svg>',
    cuero: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 3c2 1 4 1 6 0 2 1 4 1 6 0 1 3 1 5-1 7 2 3 2 7 0 11-2-1-4-1-5 0-1-1-3-1-5 0-2-4-2-8 0-11-2-2-2-4-1-7Z"/><path d="M8.5 7.5c2 .8 5 .8 7 0" stroke-dasharray="1.5 1.8"/></svg>',
    estrella: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6-4.5-4.1 6-.7Z"/></svg>',
    globo: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.3 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.3-3.5-8.5s1-6 3.5-8.5Z"/></svg>',
    flecha: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    ok: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&family=Libre+Caslon+Text:ital@0;1&family=Manrope:wght@400;500;600;700;800&display=swap');\
:root{--k-arena:#F1E9DE;--k-piel:#E6D8C6;--k-cuero:#7A4A2E;--k-tierra:#A8653A;--k-piedra:#8B8072;--k-carbon:#1F1A16;--k-musgo:#5E6B4E;--k-linea:rgba(31,26,22,.14);--k-d:'Libre Caslon Display',serif;--k-t:'Libre Caslon Text',serif;--k-s:'Manrope',sans-serif}\
.kr,.kr *{box-sizing:border-box}\
.kr{font-family:var(--k-s);color:var(--k-carbon);-webkit-font-smoothing:antialiased}\
.kr img,.kr video{display:block;max-width:100%}\
.kr figure{margin:0}\
.kr video{width:100%;height:100%;object-fit:cover;background:#d9c9b4}\
.kr a{color:inherit;text-decoration:none}\
.kr .et{display:inline-flex;align-items:center;gap:8px;font:700 10.5px/1 var(--k-s);letter-spacing:.3em;text-transform:uppercase;color:var(--k-tierra);padding:8px 12px;border:1px dashed currentColor;border-radius:4px}\
.kr h2{font:400 clamp(40px,11vw,76px)/.98 var(--k-d);letter-spacing:-.01em;margin:16px 0 0}\
.kr h2 em,.kr h1 em{font-family:var(--k-t);font-style:italic;color:var(--k-tierra)}\
.kr p.ld{font:400 16px/1.65 var(--k-s);color:#4a4038;margin:16px 0 0;max-width:560px}\
.kr .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 24px;border-radius:3px;font:700 12px/1 var(--k-s);letter-spacing:.18em;text-transform:uppercase;transition:transform .25s}\
.kr .bt:active{transform:scale(.97)}\
.kr .bt.cu{background:var(--k-cuero);color:var(--k-arena)}\
.kr .bt.ca{background:var(--k-carbon);color:var(--k-arena)}\
.kr .bt.ar{background:var(--k-arena);color:var(--k-carbon)}\
.kr .bt.ln{border:1px solid currentColor}\
.kr .rv{opacity:0;transform:translateY(24px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}\
.kr .rv.in{opacity:1;transform:none}\
.kr-home{background:var(--k-arena);overflow:hidden}\
.kr-home section{padding:72px 20px}\
.kr-in{max-width:1180px;margin:0 auto}\
.kr .cos{position:relative}\
.kr .cos:before{content:'';position:absolute;inset:8px;border:1.5px dashed rgba(241,233,222,.55);border-radius:inherit;pointer-events:none;z-index:3}\
.kr-hero{position:relative;height:calc(100svh - 60px);min-height:560px;max-height:900px;padding:0!important;color:var(--k-arena);background:#6d5640}\
.kr-hero video{position:absolute;inset:0}\
.kr-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(31,26,22,.15),rgba(31,26,22,0) 30%,rgba(31,26,22,.78))}\
.kr-hero .tx{position:absolute;left:24px;right:24px;bottom:34px;z-index:4;max-width:1180px;margin:0 auto}\
.kr-hero .et{color:var(--k-arena)}\
.kr-hero h1{font:400 clamp(52px,14vw,118px)/.94 var(--k-d);margin:16px 0 0;letter-spacing:-.015em}\
.kr-hero h1 em{color:#E7C39C}\
.kr-hero p{font:400 15px/1.6 var(--k-s);margin:14px 0 22px;max-width:420px;color:rgba(241,233,222,.9)}\
.kr-hero .bts{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:440px}\
.kr-hero .firma{position:absolute;right:24px;top:24px;z-index:4;font:italic 400 15px/1.2 var(--k-t);text-align:right;color:rgba(241,233,222,.9)}\
.kr-cs{background:var(--k-cuero);color:var(--k-arena);padding:0!important;overflow:hidden;white-space:nowrap;border-top:1.5px dashed rgba(241,233,222,.5);border-bottom:1.5px dashed rgba(241,233,222,.5);outline:6px solid var(--k-cuero)}\
.kr-cs .w{display:inline-flex;animation:krCs 30s linear infinite;padding:16px 0}\
.kr-cs span{font:italic 400 18px/1 var(--k-t);padding:0 22px;display:inline-flex;align-items:center;gap:22px}\
.kr-cs span:after{content:'';width:6px;height:6px;border-radius:50%;border:1px solid #E7C39C}\
@keyframes krCs{to{transform:translateX(-50%)}}\
.kr-el .dos{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:28px}\
.kr-el .dos a{position:relative;display:block;border-radius:10px;overflow:hidden;aspect-ratio:9/14;color:var(--k-arena)}\
.kr-el .dos a:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(31,26,22,.75))}\
.kr-el .dos b{position:absolute;left:16px;bottom:38px;z-index:4;font:400 30px/1 var(--k-d)}\
.kr-el .dos small{position:absolute;left:16px;bottom:18px;z-index:4;font:700 10px/1 var(--k-s);letter-spacing:.24em;text-transform:uppercase;display:flex;gap:6px;align-items:center}\
.kr-gr{display:grid;grid-template-columns:1fr 1fr;gap:24px 12px;margin-top:28px}\
.kr-pc{display:block}\
.kr-pc .ft{display:block;position:relative;aspect-ratio:4/5;border-radius:8px;overflow:hidden;background:var(--k-piel)}\
.kr-pc .ft img{width:100%;height:100%;object-fit:cover;transition:transform 1s cubic-bezier(.2,.7,.2,1)}\
.kr-pc:hover .ft img{transform:scale(1.05)}\
.kr-pc .tg{position:absolute;left:10px;top:10px;display:flex;flex-direction:column;gap:5px;align-items:flex-start}\
.kr-pc .tg i{font:700 9.5px/1 var(--k-s);font-style:normal;letter-spacing:.16em;text-transform:uppercase;padding:6px 8px;border-radius:3px;background:var(--k-arena);color:var(--k-carbon)}\
.kr-pc .tg i.of{background:var(--k-cuero);color:var(--k-arena)}\
.kr-pc .tg i.ul{background:var(--k-carbon);color:#E7C39C}\
.kr-pc .nm{display:block;font:400 20px/1.15 var(--k-d);margin-top:12px}\
.kr-pc .pr{display:block;font:700 14px/1.2 var(--k-s);margin-top:6px}\
.kr-pc .pr s{font-weight:500;color:var(--k-piedra);margin-left:6px;font-size:12.5px}\
.kr-pc .cl{display:block;font:500 12px/1.3 var(--k-s);color:var(--k-piedra);margin-top:3px}\
.kr-pc.ag .ft{filter:grayscale(.6);opacity:.75}\
.kr-sk{display:block;aspect-ratio:4/5;border-radius:8px;background:linear-gradient(90deg,#e6d8c6,#f1e9de,#e6d8c6);background-size:200% 100%;animation:krSk 1.4s infinite}\
@keyframes krSk{to{background-position:-200% 0}}\
.kr-mt{background:var(--k-piel)}\
.kr-mt .lay{display:grid;grid-template-columns:1fr;gap:18px;margin-top:26px}\
.kr-mt figure{border-radius:12px;overflow:hidden;aspect-ratio:9/12}\
.kr-mt .ck{display:grid;gap:8px}\
.kr-mt .ck button{display:grid;grid-template-columns:28px 1fr auto;align-items:center;gap:12px;width:100%;text-align:left;padding:14px 14px;border-radius:8px;border:1px dashed rgba(31,26,22,.3);background:transparent;font:600 14px/1.3 var(--k-s);color:var(--k-carbon);cursor:pointer;transition:background .25s,border-color .25s}\
.kr-mt .ck button span.b{width:28px;height:28px;border-radius:50%;border:1.5px solid var(--k-cuero);display:grid;place-items:center;color:transparent;transition:all .25s}\
.kr-mt .ck button small{font:500 12px/1.2 var(--k-s);color:var(--k-piedra)}\
.kr-mt .ck button.on{background:var(--k-arena);border-style:solid;border-color:var(--k-cuero)}\
.kr-mt .ck button.on span.b{background:var(--k-cuero);color:var(--k-arena)}\
.kr-mt .bar{height:10px;border-radius:99px;background:rgba(31,26,22,.1);overflow:hidden;margin:16px 0 8px}\
.kr-mt .bar i{display:block;height:100%;width:0;background:repeating-linear-gradient(90deg,var(--k-cuero) 0 10px,var(--k-tierra) 10px 14px);transition:width .6s cubic-bezier(.2,.7,.2,1)}\
.kr-mt .rs{font:italic 400 18px/1.4 var(--k-t);color:var(--k-cuero);min-height:50px}\
.kr-mt .xt{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:16px 0}\
.kr-mt .xt div{padding:12px;border-radius:8px;background:var(--k-arena);font:500 12.5px/1.4 var(--k-s);color:#4a4038}\
.kr-mt .xt b{display:block;font:400 17px/1.1 var(--k-d);color:var(--k-carbon);margin-bottom:4px}\
.kr-ta{background:var(--k-carbon);color:var(--k-arena)}\
.kr-ta h2 em{color:#E7C39C}\
.kr-ta .et{color:#E7C39C}\
.kr-ta p.ld{color:rgba(241,233,222,.78)}\
.kr-ta .big{margin-top:26px;border-radius:12px;overflow:hidden;aspect-ratio:9/13}\
.kr-ta .pas{display:grid;gap:0;margin-top:20px;border-top:1px dashed rgba(241,233,222,.3)}\
.kr-ta .pas>div{display:grid;grid-template-columns:54px 1fr;gap:12px;padding:18px 0;border-bottom:1px dashed rgba(241,233,222,.3)}\
.kr-ta .pas i{font:400 30px/1 var(--k-d);font-style:normal;color:#E7C39C}\
.kr-ta .pas b{display:block;font:400 21px/1.1 var(--k-d)}\
.kr-ta .pas span{display:block;font:400 13.5px/1.55 var(--k-s);color:rgba(241,233,222,.72);margin-top:4px}\
.kr-ta .two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}\
.kr-ta .two figure{border-radius:10px;overflow:hidden;aspect-ratio:9/14}\
.kr-pa .sw{display:flex;gap:10px;overflow-x:auto;margin:26px -20px 0;padding:4px 20px 6px;scrollbar-width:none}\
.kr-pa .sw::-webkit-scrollbar{display:none}\
.kr-pa .sw button{flex:none;display:flex;flex-direction:column;align-items:center;gap:8px;background:none;border:0;padding:0;cursor:pointer;font:600 11px/1.2 var(--k-s);color:var(--k-piedra);letter-spacing:.06em}\
.kr-pa .sw button i{width:58px;height:58px;border-radius:50%;border:3px solid var(--k-arena);box-shadow:0 0 0 1px var(--k-linea);transition:box-shadow .25s,transform .25s}\
.kr-pa .sw button.on{color:var(--k-carbon)}\
.kr-pa .sw button.on i{box-shadow:0 0 0 2px var(--k-cuero);transform:scale(1.06)}\
.kr-pa .vw{display:grid;grid-template-columns:1fr;gap:14px;margin-top:20px}\
.kr-pa .vw figure{border-radius:12px;overflow:hidden;aspect-ratio:1/1;background:var(--k-piel)}\
.kr-pa .vw img{width:100%;height:100%;object-fit:cover;transition:opacity .35s}\
.kr-pa .vw b{display:block;font:400 30px/1.05 var(--k-d)}\
.kr-pa .vw p{font:400 14.5px/1.6 var(--k-s);color:#4a4038;margin:10px 0 16px}\
.kr-ed{background:var(--k-cuero);color:var(--k-arena)}\
.kr-ed .et{color:#E7C39C}\
.kr-ed h2 em{color:#E7C39C}\
.kr-ed p.ld{color:rgba(241,233,222,.85)}\
.kr-ed .tr{display:grid;grid-template-columns:1.2fr .8fr;grid-template-rows:auto auto;gap:10px;margin-top:26px}\
.kr-ed .tr figure{border-radius:10px;overflow:hidden}\
.kr-ed .tr figure:first-child{grid-row:span 2;aspect-ratio:9/16}\
.kr-ed .tr figure:not(:first-child){aspect-ratio:9/11}\
.kr-ed .nu{display:flex;gap:10px;margin-top:22px;flex-wrap:wrap}\
.kr-ed .nu span{font:700 10.5px/1 var(--k-s);letter-spacing:.2em;text-transform:uppercase;padding:9px 12px;border:1px dashed rgba(241,233,222,.6);border-radius:3px}\
.kr-so .lay{display:grid;grid-template-columns:1fr;gap:20px;margin-top:26px}\
.kr-so figure{border-radius:12px;overflow:hidden;aspect-ratio:9/14}\
.kr-so blockquote{margin:0;font:italic 400 22px/1.4 var(--k-t);color:var(--k-cuero)}\
.kr-so .tl{margin-top:22px;border-left:1.5px dashed var(--k-tierra);padding-left:18px;display:grid;gap:18px}\
.kr-so .tl div{position:relative}\
.kr-so .tl div:before{content:'';position:absolute;left:-24px;top:4px;width:10px;height:10px;border-radius:50%;background:var(--k-arena);border:2px solid var(--k-tierra)}\
.kr-so .tl b{display:block;font:400 19px/1.15 var(--k-d)}\
.kr-so .tl span{display:block;font:400 13.5px/1.55 var(--k-s);color:#4a4038;margin-top:3px}\
.kr-ra{position:relative;background:#3b2c20;color:var(--k-arena);padding:0!important}\
.kr-ra .ph{display:grid;grid-template-columns:1fr 1fr}\
.kr-ra .ph img{width:100%;aspect-ratio:3/4;object-fit:cover}\
.kr-ra .tx{padding:44px 24px 56px;max-width:720px;margin:0 auto;text-align:center}\
.kr-ra .tx p{font:italic 400 23px/1.45 var(--k-t);margin:16px 0 0;color:rgba(241,233,222,.92)}\
.kr-ra .tx small{display:block;margin-top:16px;font:700 10.5px/1 var(--k-s);letter-spacing:.28em;text-transform:uppercase;color:#E7C39C}\
.kr-be{background:var(--k-arena)}\
.kr-be .g{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:26px}\
.kr-be .g div{padding:18px 14px;border-radius:8px;border:1px dashed rgba(31,26,22,.28)}\
.kr-be .g svg{color:var(--k-tierra)}\
.kr-be .g b{display:block;font:400 19px/1.15 var(--k-d);margin-top:10px}\
.kr-be .g span{display:block;font:400 12.5px/1.5 var(--k-s);color:var(--k-piedra);margin-top:5px}\
.kr-ig{background:var(--k-piel)}\
.kr-ig .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:24px;border-radius:10px;overflow:hidden}\
.kr-ig .g3>*{aspect-ratio:1/1;overflow:hidden}\
.kr-ig .g3 img{width:100%;height:100%;object-fit:cover}\
.kr-ig .bt{margin-top:18px;width:100%}\
.kr-fin{position:relative;padding:0!important;height:80svh;min-height:520px;max-height:780px;color:var(--k-arena);overflow:hidden}\
.kr-fin img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.kr-fin:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(31,26,22,.1),rgba(31,26,22,.75))}\
.kr-fin .tx{position:absolute;left:24px;right:24px;bottom:40px;z-index:4;text-align:center}\
.kr-fin h2{color:var(--k-arena)}\
.kr-fin p{font:italic 400 19px/1.4 var(--k-t);margin:12px 0 22px;color:rgba(241,233,222,.9)}\
.kr-fin .bt{min-width:240px}\
.kr-cb{padding:0 0 26px;margin:0}\
.kr-cb .in{display:grid;grid-template-columns:1fr 104px;gap:14px;align-items:center;padding:16px;border-radius:10px;background:var(--k-piel);border:1px dashed rgba(31,26,22,.25)}\
.kr-cb figure{border-radius:8px;overflow:hidden;aspect-ratio:9/13}\
.kr-cb b{display:block;font:400 28px/1 var(--k-d)}\
.kr-cb span{display:block;font:400 13.5px/1.5 var(--k-s);color:#4a4038;margin-top:8px}\
.kr-cb .chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}\
.kr-cb .chips a{font:700 10.5px/1 var(--k-s);letter-spacing:.12em;text-transform:uppercase;padding:9px 11px;border-radius:3px;background:var(--k-cuero);color:var(--k-arena)}\
.kr-px{background:var(--k-arena);padding:56px 20px;margin-top:30px}\
.kr-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:22px}\
.kr-px .vv figure{border-radius:10px;overflow:hidden;aspect-ratio:9/15}\
.kr-px .ff{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}\
.kr-px .ff img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:8px}\
.kr-px .kit{margin-top:22px;padding:18px;border-radius:10px;background:var(--k-piel)}\
.kr-px .kit b{font:400 22px/1.1 var(--k-d)}\
.kr-px .kit ul{list-style:none;margin:12px 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:8px}\
.kr-px .kit li{display:flex;gap:8px;align-items:center;font:600 13px/1.3 var(--k-s)}\
.kr-px .kit li svg{color:var(--k-cuero);flex:none}\
.kr-px .sim{margin-top:24px}\
.kr-px .sim .tt{font:400 24px/1 var(--k-d)}\
.kr-px .sim .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}\
.kr-px .sim img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:8px;background:var(--k-piel)}\
.kr-px .sim b{display:block;font:400 14px/1.15 var(--k-d);margin-top:6px}\
.kr-px .sim i{display:block;font:700 12px/1 var(--k-s);font-style:normal;margin-top:3px}\
.kr-ds{text-align:left;margin:6px 0 22px;background:var(--k-arena);border:1.5px dashed var(--k-cuero);border-radius:6px;padding:18px 16px;position:relative}\
.kr-ds .hd{display:flex;justify-content:space-between;align-items:baseline;gap:10px;border-bottom:1px solid var(--k-linea);padding-bottom:10px;margin-bottom:14px}\
.kr-ds .hd span{font:700 10.5px/1 var(--k-s);letter-spacing:.28em;text-transform:uppercase;color:var(--k-cuero)}\
.kr-ds .hd i{font:italic 400 13px/1 var(--k-t);color:var(--k-piedra)}\
.kr-ds .lead{font:400 19px/1.35 var(--k-d);margin:0 0 14px;color:var(--k-carbon)}\
.kr-ds .ch{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}\
.kr-ds .ch span{font:700 10px/1 var(--k-s);letter-spacing:.14em;text-transform:uppercase;padding:8px 10px;border-radius:3px;background:var(--k-cuero);color:var(--k-arena)}\
.kr-ds .ch span+span{background:var(--k-piel);color:var(--k-carbon)}\
.kr-ds dl{margin:0}\
.kr-ds dl div{display:grid;grid-template-columns:92px 1fr;gap:12px;padding:11px 0;border-top:1px solid var(--k-linea)}\
.kr-ds dt{font:700 10px/1.5 var(--k-s);letter-spacing:.18em;text-transform:uppercase;color:var(--k-tierra)}\
.kr-ds dd{margin:0;font:400 14px/1.55 var(--k-s);color:#4a4038}\
.kr-ds .md{margin-top:14px;background:var(--k-cuero);color:var(--k-arena);border-radius:4px;padding:16px 14px;outline:1.5px dashed rgba(241,233,222,.55);outline-offset:-6px}\
.kr-ds .md .tt{font:700 10px/1 var(--k-s);letter-spacing:.26em;text-transform:uppercase;opacity:.85;margin-bottom:12px;text-align:center}\
.kr-ds .nums{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center}\
.kr-ds .nums b{font:400 34px/1 var(--k-d)}.kr-ds .nums small{font:600 11px/1 var(--k-s);margin-left:2px}\
.kr-ds .nums span{display:block;font:600 10px/1 var(--k-s);letter-spacing:.16em;text-transform:uppercase;margin-top:6px;opacity:.85}\
body.kr-dsok [data-store^='product-description'] .user-content{display:none!important}\
body.kr-p #product_form .js-addtocart:not(.js-addtocart-placeholder){background:#7A4A2E!important;border:0!important;color:#F1E9DE!important;border-radius:3px!important;font-family:'Manrope',sans-serif!important;font-weight:700!important;letter-spacing:.2em!important;text-transform:uppercase!important;font-size:12.5px!important;min-height:56px!important;outline:1.5px dashed rgba(241,233,222,.6)!important;outline-offset:-6px!important;box-shadow:0 10px 22px -12px rgba(31,26,22,.6)!important}\
body.kr-p #product_form .js-addtocart.nostock{background:#8B8072!important}\
.kr-wab{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:50px;margin-top:12px;border-radius:3px;border:1px solid var(--k-cuero);font:700 11.5px/1 var(--k-s);letter-spacing:.14em;text-transform:uppercase;color:var(--k-cuero)!important;text-decoration:none!important}\
.kr-nota{margin-top:12px;padding:14px 16px;border-radius:8px;border:1px dashed rgba(31,26,22,.28);background:var(--k-arena);font:400 13px/1.5 var(--k-s);color:#4a4038}\
.kr-nota b{display:block;font:italic 400 16px/1.2 var(--k-t);color:var(--k-cuero);margin-bottom:4px}\
.kr-tip{display:grid;grid-template-columns:40px 1fr;gap:12px;align-items:start;margin:14px 0 4px;padding:14px;border-radius:8px;background:var(--k-piel);border:1px dashed rgba(31,26,22,.25)}\
.kr-tip i{width:40px;height:40px;border-radius:50%;background:var(--k-cuero);color:var(--k-arena);display:grid;place-items:center;font:400 18px/1 var(--k-d);font-style:normal}\
.kr-tip small{display:block;font:700 10px/1 var(--k-s);letter-spacing:.2em;text-transform:uppercase;color:var(--k-tierra)}\
.kr-tip p{font:400 13px/1.45 var(--k-s);margin:5px 0 0;color:#4a4038}\
.kr-cx{margin:8px 0 6px}\
.kr-cx .tt{font:400 17px/1 var(--k-d);display:flex;justify-content:space-between;align-items:center}\
.kr-cx .tt small{font:700 9.5px/1 var(--k-s);letter-spacing:.18em;color:var(--k-piedra)}\
.kr-cx .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}\
.kr-cx img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:6px;background:var(--k-piel)}\
.kr-cx b{display:block;font:400 12.5px/1.15 var(--k-d);margin-top:5px}\
.kr-cx i{display:block;font:700 11px/1 var(--k-s);font-style:normal;margin-top:2px}\
.kr-cbn{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:12px 0 14px}\
.kr-cbn span{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:10px 4px;border-radius:6px;background:var(--k-piel);font:700 9.5px/1.25 var(--k-s);letter-spacing:.06em;text-transform:uppercase;color:var(--k-carbon)}\
.kr-cbn svg{width:18px;height:18px;color:var(--k-cuero)}\
.kr-intro{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;background:#3b2c20;transition:opacity .8s,visibility .8s}\
.kr-intro.fuera{opacity:0;visibility:hidden}\
.kr-intro .tag{position:relative;width:min(58vw,230px);aspect-ratio:3/4;border-radius:14px 14px 10px 10px;background:linear-gradient(160deg,#9b6640,#6e4229);color:#F1E9DE;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;animation:krTag 1.5s cubic-bezier(.2,.8,.2,1) both;box-shadow:0 40px 70px -30px rgba(0,0,0,.6)}\
.kr-intro .tag:before{content:'';position:absolute;inset:10px;border:1.5px dashed rgba(241,233,222,.6);border-radius:8px;clip-path:inset(0 100% 0 0);animation:krCos 1.4s .6s ease-out forwards}\
.kr-intro .tag:after{content:'';position:absolute;top:18px;width:14px;height:14px;border-radius:50%;background:#3b2c20;box-shadow:inset 0 0 0 2px #c9a27a}\
.kr-intro .tag b{font:400 30px/1 'Libre Caslon Display',serif;letter-spacing:.32em;margin-left:.32em}\
.kr-intro .tag small{font:italic 400 14px/1 'Libre Caslon Text',serif;opacity:.85}\
.kr-intro p{position:absolute;bottom:12vh;left:0;right:0;text-align:center;font:700 10.5px/1 'Manrope',sans-serif;letter-spacing:.32em;text-transform:uppercase;color:#E7C39C;animation:krF 1s 1s both}\
@keyframes krTag{from{opacity:0;transform:translateY(-40px) rotate(-8deg)}60%{transform:translateY(6px) rotate(2deg)}to{opacity:1;transform:none}}\
@keyframes krCos{to{clip-path:inset(0 0 0 0)}}\
@keyframes krF{from{opacity:0}to{opacity:1}}\
@media(min-width:900px){\
.kr-home section{padding:110px 48px}\
.kr-hero .tx{left:48px;right:48px;bottom:56px}\
.kr-gr{grid-template-columns:repeat(4,1fr);gap:34px 18px}\
.kr-el .dos{grid-template-columns:1fr 1fr;max-width:900px}\
.kr-mt .lay{grid-template-columns:.8fr 1.2fr;gap:56px;align-items:center}\
.kr-ta .in2{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:start}\
.kr-ta .big{margin-top:0}\
.kr-pa .sw{margin:26px 0 0;padding:4px 0}\
.kr-pa .vw{grid-template-columns:1fr 1fr;gap:48px;align-items:center}\
.kr-ed .in2{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}\
.kr-so .lay{grid-template-columns:.8fr 1.2fr;gap:56px}\
.kr-ra .ph{grid-template-columns:repeat(2,1fr);max-height:640px;overflow:hidden}\
.kr-be .g{grid-template-columns:repeat(4,1fr)}\
.kr-ig .g3{grid-template-columns:repeat(6,1fr)}\
.kr-ig .bt{width:auto}\
.kr-cb .in{grid-template-columns:1fr 150px;padding:24px}\
.kr-px{padding:90px 48px}\
.kr-px .vv{grid-template-columns:repeat(2,minmax(0,300px))}\
.kr-px .ff{grid-template-columns:repeat(3,minmax(0,200px))}\
.kr-px .sim .gr{grid-template-columns:repeat(3,minmax(0,200px))}\
}\
html body.template-home .js-home-sections-container>*:not(.kr-home){display:none!important}\
html body a.btn-whatsapp{background:#7A4A2E!important;box-shadow:0 0 0 2px #F1E9DE,0 10px 24px -8px rgba(0,0,0,.4)!important}\
";
  var st = document.createElement('style'); st.id = 'kr-css'; st.textContent = css; document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function vid(n, extra) { return '<video data-auto muted playsinline loop preload="metadata" poster="' + M + n + '.jpg" ' + (extra || '') + '><source src="' + M + n + '.mp4" type="video/mp4"></video>'; }
  function img(n) { return '<img loading="lazy" src="' + M + n + '.jpg" alt="">'; }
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

  // ---------- piezas en vivo ----------
  var cache = {};
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), vistos = {};
      return $$('.js-item-product', doc).map(function (it) {
        var a = $('a[href*="/productos/"]', it), im = $('img', it), vv = [], dv = $('[data-variants]', it) || it;
        try { vv = JSON.parse(dv.getAttribute('data-variants') || '[]'); } catch (e) {}
        var disp = vv.filter(function (x) { return x.available; });
        var v = disp[0] || vv[0] || {};
        var ss = im ? (im.getAttribute('data-srcset') || im.getAttribute('srcset') || im.getAttribute('data-src') || im.getAttribute('src') || '') : '';
        var m = ss.match(/(\/\/[^\s,]+?\.(?:webp|jpg|jpeg|png))/);
        var src = m ? 'https:' + m[1].replace(/-\d+-0\.(webp|jpg|jpeg|png)$/, '-640-0.$1') : '';
        var stock = disp.reduce(function (s, x) { return s + (x.stock == null ? 99 : x.stock); }, 0);
        var nm = (a && (a.getAttribute('title') || a.getAttribute('aria-label'))) || (($('.js-item-name, .item-name', it) || {}).textContent || '');
        return { url: a ? a.getAttribute('href').split('?')[0] : '#', nombre: nm.trim(), img: src, precio: v.price_number || 0, antes: v.compare_at_price_number || 0, color: v.option1 || '', hay: disp.length > 0, stock: stock };
      }).filter(function (p) { if (!p.img || !p.nombre || vistos[p.url]) return false; vistos[p.url] = 1; return true; }).map(function (p) { if (p.antes <= p.precio) p.antes = 0; return p; });
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function tarjeta(p) {
    var tg = (p.antes ? '<i class="of">' + Math.round((1 - p.precio / p.antes) * 100) + '% off</i>' : '') + (p.hay && p.stock <= 2 ? '<i class="ul">Últimas unidades</i>' : '') + (!p.hay ? '<i>Sin stock</i>' : '');
    return '<a class="kr-pc' + (p.hay ? '' : ' ag') + '" href="' + p.url + '"><span class="ft"><img loading="lazy" src="' + p.img + '" alt=""><span class="tg">' + tg + '</span></span>' +
      '<span class="nm">' + esc(p.nombre) + '</span><span class="pr">' + plata(p.precio) + (p.antes ? '<s>' + plata(p.antes) + '</s>' : '') + '</span>' + (p.color ? '<span class="cl">' + esc(p.color) + '</span>' : '') + '</a>';
  }
  function llenar(gr, ruta, n) {
    gr.innerHTML = '<span class="kr-sk"></span><span class="kr-sk"></span><span class="kr-sk"></span><span class="kr-sk"></span>';
    traer(ruta).then(function (ps) {
      ps = ps.filter(function (p) { return p.hay; }).concat(ps.filter(function (p) { return !p.hay; })).slice(0, n || 8);
      if (!ps.length) { quitar(gr); return; }
      gr.innerHTML = ps.map(tarjeta).join('');
    });
  }

  // ---------- ¿qué entra en tu matera? ----------
  var KIT = [['Termo', 'hasta 1,2 L'], ['Botella de agua', ''], ['Yerbero', ''], ['Mate grande', ''], ['Bombilla', ''], ['Celular y billetera', 'bolsillo interno con cierre'], ['Llaves', 'correa porta llaves']];
  function matera(sec) {
    var ck = $('.ck', sec), bar = $('.bar i', sec), rs = $('.rs', sec), on = {};
    ck.innerHTML = KIT.map(function (k, i) { return '<button data-i="' + i + '"><span class="b">' + ICO.ok + '</span><span>' + k[0] + '</span><small>' + k[1] + '</small></button>'; }).join('');
    function pintar() {
      var n = Object.keys(on).length;
      $$('button', ck).forEach(function (b) { b.classList.toggle('on', !!on[b.getAttribute('data-i')]); });
      bar.style.width = Math.round(n / KIT.length * 100) + '%';
      rs.textContent = n === 0 ? 'Tocá lo que llevás a la plaza…' : n < KIT.length ? 'Entra. Todavía queda lugar (' + n + ' de ' + KIT.length + ').' : 'Entra todo. El kit completo, en una sola matera.';
    }
    $$('button', ck).forEach(function (b) { b.onclick = function () { var i = b.getAttribute('data-i'); if (on[i]) delete on[i]; else on[i] = 1; pintar(); }; });
    pintar();
  }

  // ---------- paleta de cueros ----------
  var PAL = [
    ['Verde musgo', '#5E6B4E', 'f14', 'Cuero vacuno verde musgo con herrajes bronce. La nueva Matera PUNA.', 'verde'],
    ['Marrón stone', '#7A5238', 'f20', 'Cuero maleable de marrón gastado: cada pieza toma su propia pátina.', 'marr%C3%B3n'],
    ['Negro', '#1F1A16', 'f04', 'Gamuza reptil negra con herrajes níquel: la Cartera Origen Black.', 'black'],
    ['Toffee', '#B07A45', 'f03', 'Gamuza texturada cocodrilo color dulce de leche, edición limitada.', 'toffee'],
    ['Burgundy', '#7E2A2C', 'f02', 'Gamuza roja con print reptil hecho a mano y doble correa de cadena.', 'burgundy']
  ];
  function paleta(sec) {
    var sw = $('.sw', sec), vw = $('.vw', sec), k = 0;
    sw.innerHTML = PAL.map(function (c, i) { return '<button data-i="' + i + '"><i style="background:' + c[1] + '"></i>' + c[0] + '</button>'; }).join('');
    function pintar() {
      $$('button', sw).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-i') === k); });
      var c = PAL[k];
      vw.innerHTML = '<figure>' + img(c[2]) + '</figure><div><span class="et">Cuero · ' + c[0] + '</span><b style="margin-top:14px">' + c[0] + '</b><p>' + c[3] + '</p><a class="bt cu" href="/search/?q=' + c[4] + '">Ver piezas ' + ICO.flecha + '</a></div>';
    }
    $$('button', sw).forEach(function (b) { b.onclick = function () { k = +b.getAttribute('data-i'); pintar(); }; });
    pintar();
  }

  // ---------- portada ----------
  var BENEF = '<div>' + ICO.mano + '<b>Hecho a mano</b><span>Pieza por pieza, en producciones chicas.</span></div>' +
    '<div>' + ICO.cuero + '<b>Cuero argentino</b><span>Vacuno y gamuza de curtiembre argentina.</span></div>' +
    '<div>' + ICO.estrella + '<b>Ediciones limitadas</b><span>Stock limitado en cada modelo.</span></div>' +
    '<div>' + ICO.globo + '<b>Envíos</b><span>A todo el país y al exterior.</span></div>';
  function portada() {
    var cont = $('.js-home-sections-container');
    if (!cont || $('.kr-home')) return;
    var cs = '<span>Piezas de autor</span><span>Hecho a mano</span><span>Cuero argentino</span><span>Ediciones limitadas</span><span>Carteras y materas</span>';
    var home = h('<div class="kr kr-home">' +
      '<section class="kr-hero cos" style="border-radius:0">' + vid('v11', 'autoplay') +
        '<div class="firma">by Sol Dianda</div>' +
        '<div class="tx"><span class="et">Piezas de autor · Cuero</span><h1>Hecho a mano,<br><em>pieza por pieza.</em></h1>' +
        '<p>Carteras y materas de cuero argentino, diseñadas y armadas en el taller de Krudo.</p>' +
        '<div class="bts"><a class="bt ar" href="/materas/">Materas</a><a class="bt ln" href="/carteras/">Carteras</a></div></div></section>' +
      '<section class="kr-cs"><div class="w">' + cs + cs + cs + cs + '</div></section>' +
      '<section class="kr-el"><div class="kr-in"><span class="et rv">Elegí tu pieza</span><h2 class="rv">Dos oficios,<br><em>un mismo cuero.</em></h2>' +
        '<div class="dos rv"><a class="cos" href="/materas/" style="border-radius:10px">' + vid('v07') + '<b>Materas</b><small>Ver modelos ' + ICO.flecha + '</small></a>' +
        '<a class="cos" href="/carteras/" style="border-radius:10px">' + vid('v06') + '<b>Carteras</b><small>Ver modelos ' + ICO.flecha + '</small></a></div></div></section>' +
      '<section class="kr-col" style="background:var(--k-arena);padding-top:0"><div class="kr-in"><span class="et rv">La colección</span><h2 class="rv">Todas<br><em>las piezas.</em></h2><div class="kr-gr"></div>' +
        '<div style="margin-top:26px" class="rv"><a class="bt ca" href="/productos/">Ver toda la tienda ' + ICO.flecha + '</a></div></div></section>' +
      '<section class="kr-mt"><div class="kr-in"><span class="et rv">Para el mate</span><h2 class="rv">¿Qué entra<br><em>en tu matera?</em></h2>' +
        '<div class="lay"><figure class="rv">' + vid('v01') + '</figure><div class="rv">' +
          '<p class="ld" style="margin-top:0">Espaciosa y resistente, pensada para llevar el kit completo de mate. Tocá lo que llevás:</p>' +
          '<div class="bar"><i></i></div><div class="rs"></div><div class="ck"></div>' +
          '<div class="xt"><div><b>Forrada</b>Interior con tela impermeable de calidad.</div><div><b>Regulable</b>Correa larga y ancha con herrajes bronce.</div></div>' +
          '<a class="bt cu" href="/materas/">Ver materas ' + ICO.flecha + '</a></div></div></div></section>' +
      '<section class="kr-ta"><div class="kr-in in2"><div><span class="et rv">El taller</span><h2 class="rv">Un trabajo<br><em>de muchos pasos.</em></h2>' +
        '<p class="ld rv">Preferimos hacer menos cantidad y hacerla bien: cada pieza pasa por las manos de Sol, del diseño a la última costura.</p>' +
        '<div class="pas rv"><div><i>01</i><div><b>Diseño de autor</b><span>Cada modelo nace en el taller, con texturas y prints propios.</span></div></div>' +
          '<div><i>02</i><div><b>Corte del cuero</b><span>Vacuno y gamuza seleccionados, pieza por pieza.</span></div></div>' +
          '<div><i>03</i><div><b>Herrajes</b><span>Bronce y níquel elegidos para cada cartera y matera.</span></div></div>' +
          '<div><i>04</i><div><b>Armado a mano</b><span>Forrería impermeable, bolsillos y correas regulables.</span></div></div></div>' +
        '<div class="two rv"><figure>' + vid('v03') + '</figure><figure>' + vid('v04') + '</figure></div></div>' +
        '<div class="big rv">' + vid('v02') + '</div></div></section>' +
      '<section class="kr-pa"><div class="kr-in"><span class="et rv">Paleta de cueros</span><h2 class="rv">Elegí<br><em>tu color.</em></h2><div class="sw rv"></div><div class="vw rv"></div></div></section>' +
      '<section class="kr-ed"><div class="kr-in in2"><div><span class="et rv">Edición limitada</span><h2 class="rv">Producciones<br><em>chicas.</em></h2>' +
        '<p class="ld rv">Carteras, minibags, bolsos y accesorios hechos a mano y en producciones chicas, con stock limitado. Cuando se terminan, no vuelven igual.</p>' +
        '<div class="nu rv"><span>Origen</span><span>Toffee</span><span>Black</span><span>Burgundy</span></div>' +
        '<div class="rv" style="margin-top:24px"><a class="bt ar" href="/edicion-limitada/">Ver edición limitada</a></div></div>' +
        '<div class="tr rv"><figure>' + vid('v09') + '</figure><figure>' + vid('v05') + '</figure><figure>' + vid('v12') + '</figure></div></div></section>' +
      '<section class="kr-so"><div class="kr-in"><span class="et rv">Somos Krudo</span><h2 class="rv">Conocé<br><em>mi historia.</em></h2>' +
        '<div class="lay"><figure class="rv">' + vid('v08') + '</figure><div class="rv">' +
          '<blockquote>“La mezcla de materiales nobles y la pasión por crear piezas innovadoras, de calidad y auténticas, resume lo que soy hoy.”</blockquote>' +
          '<div class="tl"><div><b>Diseño en la UBA</b><span>Sol estudió Diseño de Indumentaria y Textil.</span></div>' +
            '<div><b>Alta costura</b><span>Vestidos de novia, madrinas y fiesta de alta confección.</span></div>' +
            '<div><b>2020 · Nace Krudo</b><span>Un proyecto más urbano y de calidad, en plena pandemia.</span></div>' +
            '<div><b>Vuelta a lo artesanal</b><span>Del volumen al trabajo manual: hoy, carteras y materas de cuero.</span></div></div>' +
          '<div style="margin-top:22px"><a class="bt ln" href="/somos-krudo/" style="color:var(--k-cuero)">Leer la historia completa</a></div></div></div></div></section>' +
      '<section class="kr-ra"><div class="ph">' + img('f17') + img('f18') + '</div>' +
        '<div class="tx"><span class="et rv" style="color:#E7C39C">Matera PUNA</span><p class="rv">“Nos conecta con nuestras raíces, nuestra tierra. Krudo se inspira en la belleza natural: sus suelos, sus texturas, sus colores.”</p><small class="rv">Krudo · Colección Raíz</small></div></section>' +
      '<section class="kr-be"><div class="kr-in"><span class="et rv">Por qué Krudo</span><h2 class="rv">Piezas<br><em>que duran.</em></h2><div class="g rv">' + BENEF + '</div></div></section>' +
      '<section class="kr-ig"><div class="kr-in"><span class="et rv">@krudo___</span><h2 class="rv">Krudo<br><em>en uso.</em></h2>' +
        '<div class="g3 rv">' + ['f05', 'f08', 'f19'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener">' + img(f) + '</a>'; }).join('') +
          '<a href="' + IG + '" target="_blank" rel="noopener">' + vid('v10') + '</a>' + ['f21', 'f23'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener">' + img(f) + '</a>'; }).join('') + '</div>' +
        '<a class="bt ca rv" href="' + IG + '" target="_blank" rel="noopener">Seguinos en Instagram</a></div></section>' +
      '<section class="kr-fin">' + img('f24') + '<div class="tx"><span class="et" style="color:#E7C39C">Krudo · by Sol Dianda</span><h2>Tu próxima<br><em style="color:#E7C39C">pieza de autor.</em></h2><p>Hecha a mano, para acompañarte muchos años.</p><a class="bt ar" href="/productos/">Comprar ahora</a></div></section>' +
    '</div>');
    cont.insertBefore(home, cont.firstChild);
    llenar($('.kr-gr', home), '/productos/', 8);
    matera($('.kr-mt', home)); paleta($('.kr-pa', home));
    revelar(home); videosVisibles(home);
  }

  // ---------- categorías ----------
  function categoria() {
    if ($('.kr-cb')) return;
    var grid = $('.js-product-table');
    if (!grid) return;
    var r = location.pathname, mt = /materas/.test(r), ed = /edicion/.test(r), ca = /carteras/.test(r);
    var tit = mt ? 'Materas' : ed ? 'Edición limitada' : ca ? 'Carteras' : 'Todas las piezas';
    var txt = mt ? 'Para llevar el kit completo de mate: termo de hasta 1,2 L, yerbero, mate y bombilla.' : ed ? 'Producciones chicas, con stock limitado.' : ca ? 'Gamuzas texturadas, prints hechos a mano y herrajes metálicos.' : 'Carteras y materas de cuero, hechas a mano pieza por pieza.';
    var b = h('<div class="kr kr-cb"><div class="in"><div><b>' + tit + '</b><span>' + txt + '</span>' +
      '<div class="chips"><a href="/materas/">Materas</a><a href="/carteras/">Carteras</a><a href="' + wa('Hola Sol! Quería consultar por una pieza de Krudo.') + '" target="_blank" rel="noopener">Consultar</a></div></div>' +
      '<figure>' + vid(mt ? 'v07' : ed ? 'v09' : ca ? 'v06' : 'v01') + '</figure></div></div>');
    grid.parentNode.insertBefore(b, grid);
    videosVisibles(b);
  }

  // ---------- ficha ----------
  var MAT = [
    [/matera|puna|iruya/i, ['v11', 'v07'], ['f13', 'f15', 'f22'], 'Para el mate,', 'a mano.', true, /matera/i],
    [/origen|toffee|black|cartera/i, ['v06', 'v09'], ['f07', 'f09', 'f03'], 'Una pieza', 'de autor.', false, /cartera/i],
    [/./, ['v05', 'v12'], ['f01', 'f06', 'f20'], 'Hecha', 'en el taller.', false, /./]
  ];

  // ---------- descripción: ficha de taller ----------
  var RASGOS = [[/d[ií]a como de noche|pensada/i, 'Para usar'], [/bolsillo/i, 'Bolsillos'], [/interior|forrad/i, 'Interior'], [/correa/i, 'Correa'], [/cierre|broche|im[aá]n/i, 'Cierre'], [/kit|termo|stanley|standley|yerbero/i, 'Qué lleva'], [/d[ií]a como de noche|funcional|elegante/i, 'Para usar']];
  function descripcion() {
    var uc = $('[data-store^="product-description"] .user-content'); if (!uc || $('.kr-ds')) return;
    var ps = $$('p', uc).map(function (e) { return e.textContent.replace(/\s+/g, ' ').trim(); }).filter(function (x) { return x; });
    if (!ps.length) return;
    var med = [], resto = [], capsula = '';
    ps.forEach(function (x) {
      var m = x.match(/^(largo|ancho|prof(?:undidad)?\.?|alto)\s*:?\s*([\d.,]+)\s*cm/i);
      if (m) med.push([/^prof/i.test(m[1]) ? 'Profundidad' : m[1], m[2]]);
      else if (/^medidas\s*:?$/i.test(x)) return;
      else if (/^c[aá]psula/i.test(x)) capsula = x.replace(/\.$/, '');
      else resto.push(x);
    });
    var lead = resto.shift() || '', filas = [];
    resto.forEach(function (x) {
      x.split(/\.\s+(?=[A-ZÁÉÍÓÚ])/).forEach(function (fr) {
        fr = fr.trim(); if (!fr) return; if (!/\.$/.test(fr)) fr += '.';
        var tag = 'Detalle'; for (var i = 0; i < RASGOS.length; i++) if (RASGOS[i][0].test(fr)) { tag = RASGOS[i][1]; break; }
        filas.push([tag, fr]);
      });
    });
    var mat = (lead.match(/de (cuero [a-záéíóúñ]+|gamuza(?: [a-záéíóúñ]+)?)/i) || [])[1] || '';
    var color = (lead.match(/color ([a-záéíóúñ]+(?: de [a-záéíóúñ]+| (?!y\b|con\b|de\b)[a-záéíóúñ]+)?)/i) || [])[1] || '';
    lead = lead.replace(/^([A-ZÁÉÍÓÚÑ]{3,})\b/, function (w) { return w.charAt(0) + w.slice(1).toLowerCase(); });
    var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
    var html = '<div class="kr kr-ds"><div class="hd"><span>Ficha de taller</span><i>hecho a mano</i></div>' +
      '<p class="lead">' + esc(lead) + '</p>' +
      ((mat || color || capsula) ? '<div class="ch">' + (mat ? '<span>' + esc(cap(mat)) + '</span>' : '') + (color ? '<span>Color ' + esc(color) + '</span>' : '') + (capsula ? '<span>' + esc(capsula) + '</span>' : '') + '</div>' : '') +
      (filas.length ? '<dl>' + filas.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' : '') +
      (med.length ? '<div class="md"><div class="tt">Medidas</div><div class="nums">' + med.map(function (m) { return '<div><b>' + m[1] + '</b><small>cm</small><span>' + cap(m[0].toLowerCase()) + '</span></div>'; }).join('') + '</div></div>' : '') +
      '</div>';
    uc.parentNode.insertBefore(h(html), uc);
    body.classList.add('kr-dsok');
  }
  function ficha() {
    var nm = $('.js-product-name') || $('h1');
    if (!nm || $('.kr-px')) return;
    var nombre = nm.textContent.trim(), m;
    for (var i = 0; i < MAT.length; i++) if (MAT[i][0].test(nombre)) { m = MAT[i]; break; }
    var add = $('#product_form .js-addtocart') || $('.js-addtocart');
    var pd = $('#price_display') || $('.js-price-display'), sinPrecio = !pd || !/\d/.test(pd.textContent);
    if (add && !$('.kr-nota')) {
      body.classList.add('kr-p');
      var pie = add.closest('form') || add.parentNode;
      pie.insertAdjacentElement('afterend', h('<div class="kr">' + (sinPrecio ? '<a class="kr-wab" href="' + wa('Hola Sol! Quería consultar el precio de la ' + nombre + '.') + '" target="_blank" rel="noopener">' + ICO.wa + ' consultar precio por whatsapp</a>' : '') +
        '<div class="kr-nota"><b>Del taller de Krudo</b>Pieza hecha a mano en cuero argentino, en producciones chicas y con stock limitado.</div></div>'));
    }
    descripcion();
    var bloque = h('<section class="kr kr-px"><div class="kr-in">' +
      '<span class="et rv">Krudo · Piezas de autor</span><h2 class="rv">' + m[3] + '<br><em>' + m[4] + '</em></h2>' +
      '<div class="vv rv">' + m[1].map(function (v) { return '<figure>' + vid(v) + '</figure>'; }).join('') + '</div>' +
      '<div class="ff rv">' + m[2].map(img).join('') + '</div>' +
      (m[5] ? '<div class="kit rv"><b>Entra el kit completo</b><ul>' + KIT.map(function (k) { return '<li>' + ICO.ok + k[0] + '</li>'; }).join('') + '</ul></div>' : '') +
      '<div class="kr-be" style="background:none;padding:0"><div class="g rv">' + BENEF + '</div></div>' +
      '<div class="sim rv"><div class="tt">También te puede gustar</div><div class="gr"><span class="kr-sk"></span><span class="kr-sk"></span><span class="kr-sk"></span></div></div>' +
    '</div></section>');
    var ref = $('[data-store="related-products"]');
    var sec = ref && (ref.closest('section') || ref);
    if (sec && sec.parentNode) sec.parentNode.insertBefore(bloque, sec); else { var f = $('[data-store=footer]') || $('footer'); f.parentNode.insertBefore(bloque, f); }
    traer('/productos/').then(function (ps) {
      var otros = ps.filter(function (p) { return p.hay && p.nombre !== nombre; });
      var sel = otros.filter(function (p) { return !m[6].test(p.nombre); }).slice(0, 1);
      sel = sel.concat(otros.filter(function (p) { return sel.indexOf(p) < 0; })).slice(0, 3);
      var gr = $('.sim .gr', bloque);
      if (!sel.length) return quitar($('.sim', bloque));
      gr.innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(p.nombre) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('');
    });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  var TIPS = [
    [/matera/i, 'Tu matera lleva el kit completo: termo de hasta 1,2 L, yerbero, mate y bombilla. Y para salir de noche, una cartera de edición limitada.', /cartera/i],
    [/cartera/i, 'Las carteras son de producciones chicas: cuando se terminan, no vuelven igual. Para el mate, mirá las materas.', /matera/i],
    [/./, 'Cada pieza sale del taller de Sol, hecha a mano en cuero argentino y en producciones chicas.', /./]
  ];
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent, 10) || 0 : 0; }
  function tip() {
    var modal = $('#modal-cart'); if (!modal) return;
    var lista = $('.js-ajax-cart-list', modal), viejo = $('.kr-tip', modal);
    if (!lista || !cantidad()) { quitar(viejo); quitar($('.kr-cx', modal)); return; }
    var txt = lista.textContent, t;
    for (var i = 0; i < TIPS.length; i++) if (TIPS[i][0].test(txt)) { t = TIPS[i]; break; }
    if (viejo && viejo.getAttribute('data-t') === t[1]) return;
    quitar(viejo); quitar($('.kr-cx', modal));
    var el = h('<div class="kr kr-tip"><i>K</i><div><small>Nota de Sol</small><p>' + t[1] + '</p></div></div>');
    el.setAttribute('data-t', t[1]);
    lista.insertAdjacentElement('afterend', el);
    var cx = h('<div class="kr kr-cx"><div class="tt">Sumá otra pieza <small>SUGERIDO</small></div><div class="gr"></div></div>');
    el.insertAdjacentElement('afterend', cx);
    traer('/productos/').then(function (ps) {
      var txtU = txt.toUpperCase();
      var libres = ps.filter(function (p) { return p.hay && txtU.indexOf(p.nombre.toUpperCase()) < 0; });
      var sel = libres.filter(function (p) { return t[2].test(p.nombre); });
      sel = sel.concat(libres.filter(function (p) { return sel.indexOf(p) < 0; })).slice(0, 3);
      if (!sel.length) return quitar(cx);
      $('.gr', cx).innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(p.nombre) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('');
    });
    if (!$('.kr-cbn')) {
      var tot = $('.cart-totals-container', modal) || $('[data-store="cart-subtotal"]', modal);
      if (tot) tot.parentNode.insertBefore(h('<div class="kr kr-cbn"><span>' + ICO.mano + 'Hecho a mano</span><span>' + ICO.cuero + 'Cuero argentino</span><span>' + ICO.estrella + 'Stock limitado</span></div>'), tot);
    }
  }
  function carrito() {
    var w = $('.js-cart-widget-amount');
    if (w && 'MutationObserver' in window) new MutationObserver(function () { setTimeout(tip, 600); }).observe(w, { childList: true, characterData: true, subtree: true });
    tip();
    setInterval(function () { var m = $('#modal-cart'); if (m && /modal-show/.test(m.className)) tip(); }, 1500);
  }

  // ---------- comunes ----------
  function intro() {
    var ss; try { ss = window.sessionStorage; } catch (e) { return; }
    if (T !== 'home' || ss.getItem('krIntro')) return;
    ss.setItem('krIntro', '1');
    var el = h('<div class="kr-intro"><div class="tag"><b>KRUDO</b><small>piezas de autor</small></div><p>Hecho a mano · Cuero argentino</p></div>');
    body.appendChild(el);
    setTimeout(function () { el.classList.add('fuera'); setTimeout(function () { quitar(el); }, 900); }, 2800);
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
