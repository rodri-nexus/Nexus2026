/* Nevux · Omega (omega98.mitiendanube.com · Tiendanube, plantilla Brasilia)
   Estilo "Showroom Avellaneda": asfalto, concreto y arena; el local, los colores de cada prenda y la compra por mayor.
   Videos y fotos de @_omega.oficial; prendas, precios y datos de la propia tienda. */
(function () {
  if (window.__nvxOmega) return;
  window.__nvxOmega = 1;

  var M = 'https://nevux.ar/clientes/omega/';
  var WA = '5491123296080';
  var IG = 'https://www.instagram.com/_omega.oficial/';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    wa: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    camion: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 6h11v10H2zM13 10h4l4 3v3h-8z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>',
    banco: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 9.5 12 4l9 5.5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18"/></svg>',
    tarjeta: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19M6 15h4"/></svg>',
    caja: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zM3 7.5l9 4.5 9-4.5M12 12v9"/></svg>',
    regla: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m3 16 13-13 5 5-13 13zM7 12l2 2M10 9l2 2M13 6l2 2"/></svg>',
    flecha: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;500;600;700;800&family=Archivo+Narrow:wght@500;600;700&display=swap');\
:root{--o-asf:#121212;--o-con:#1d1d1d;--o-gris:#2b2b2b;--o-cem:#E9E6E1;--o-tiza:#F6F4F0;--o-arena:#D8C3A5;--o-oro:#C9A15B;--o-mut:#8b8780;--o-linea:rgba(255,255,255,.12);--o-a:'Anton',sans-serif;--o-s:'Archivo',sans-serif;--o-n:'Archivo Narrow',sans-serif}\
.om,.om *{box-sizing:border-box}\
.om{font-family:var(--o-s);color:var(--o-asf);-webkit-font-smoothing:antialiased}\
.om img,.om video{display:block;max-width:100%}\
.om figure{margin:0}\
.om video{width:100%;height:100%;object-fit:cover;background:#2b2b2b}\
.om a{color:inherit;text-decoration:none}\
.om .ch{display:inline-flex;align-items:center;gap:8px;font:700 11px/1 var(--o-n);letter-spacing:.24em;text-transform:uppercase;color:var(--o-oro)}\
.om .ch:before{content:'';width:8px;height:8px;background:currentColor;transform:rotate(45deg)}\
.om h2{font:400 clamp(46px,13vw,96px)/.9 var(--o-a);text-transform:uppercase;letter-spacing:.005em;margin:14px 0 0}\
.om h2 span{color:var(--o-oro)}\
.om h2 .ol{color:transparent;-webkit-text-stroke:1.5px currentColor}\
.om p.ld{font:400 15.5px/1.6 var(--o-s);color:#4d4a45;margin:14px 0 0;max-width:560px}\
.om .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:54px;padding:0 24px;font:800 12px/1 var(--o-s);letter-spacing:.16em;text-transform:uppercase;transition:transform .2s,background .2s;clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px))}\
.om .bt:active{transform:scale(.97)}\
.om .bt.or{background:var(--o-oro);color:var(--o-asf)}\
.om .bt.ng{background:var(--o-asf);color:var(--o-tiza)}\
.om .bt.bl{background:var(--o-tiza);color:var(--o-asf)}\
.om .bt.wa{background:#1f8f4e;color:#fff}\
.om .rv{opacity:0;transform:translateY(26px);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1)}\
.om .rv.in{opacity:1;transform:none}\
.om-home{background:var(--o-cem);overflow:hidden}\
.om-home section{padding:72px 20px}\
.om-in{max-width:1180px;margin:0 auto}\
.om-dk{background:var(--o-asf);color:var(--o-tiza)}\
.om-dk p.ld{color:rgba(246,244,240,.72)}\
.om-hero{position:relative;height:calc(100svh - 60px);min-height:580px;max-height:920px;padding:0!important;color:var(--o-tiza);background:#222}\
.om-hero video{position:absolute;inset:0}\
.om-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,18,18,.35),rgba(18,18,18,0) 30%,rgba(18,18,18,.88))}\
.om-hero .tx{position:absolute;left:20px;right:20px;bottom:30px;z-index:2;max-width:1180px;margin:0 auto}\
.om-hero h1{font:400 clamp(64px,19vw,150px)/.86 var(--o-a);text-transform:uppercase;margin:14px 0 0}\
.om-hero h1 span{color:var(--o-oro)}\
.om-hero h1 .ol{color:transparent;-webkit-text-stroke:2px var(--o-tiza)}\
.om-hero p{font:500 15px/1.5 var(--o-s);margin:14px 0 20px;max-width:400px;color:rgba(246,244,240,.88)}\
.om-hero .bts{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:440px}\
.om-hero .lc{position:absolute;top:18px;left:20px;right:20px;z-index:2;display:flex;justify-content:space-between;font:700 10.5px/1.3 var(--o-n);letter-spacing:.2em;text-transform:uppercase;color:rgba(246,244,240,.85)}\
.om-hero .lc b{display:inline-flex;align-items:center;gap:6px}\
.om-hero .lc b i{width:7px;height:7px;border-radius:50%;background:#f33;animation:omRec 1.2s infinite}\
@keyframes omRec{50%{opacity:.2}}\
.om-tk{background:var(--o-oro);color:var(--o-asf);padding:0!important;overflow:hidden;white-space:nowrap;transform:rotate(-1.5deg);margin:-14px -10px 0;position:relative;z-index:3}\
.om-tk .w{display:inline-flex;animation:omTk 24s linear infinite;padding:14px 0}\
.om-tk span{font:400 22px/1 var(--o-a);text-transform:uppercase;padding:0 18px;display:inline-flex;align-items:center;gap:18px}\
.om-tk span:after{content:'';width:9px;height:9px;background:var(--o-asf);transform:rotate(45deg)}\
@keyframes omTk{to{transform:translateX(-50%)}}\
.om-gr{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:28px}\
.om-pc{display:block;background:var(--o-tiza);position:relative}\
.om-pc .ft{display:block;position:relative;aspect-ratio:2/3;overflow:hidden;background:linear-gradient(180deg,#efece7,#dcd8d1)}\
.om-pc .ft:before{content:'Ω';position:absolute;right:-10px;bottom:-34px;font:400 150px/1 var(--o-a);color:rgba(18,18,18,.05)}\
.om-pc .ft img{position:relative;width:100%;height:100%;object-fit:contain;transition:transform .7s cubic-bezier(.2,.7,.2,1)}\
.om-pc:hover .ft img{transform:scale(1.05)}\
.om-pc .n{position:absolute;left:0;top:0;font:400 14px/1 var(--o-a);background:var(--o-asf);color:var(--o-tiza);padding:7px 9px}\
.om-pc .st{position:absolute;right:8px;top:8px;font:700 9.5px/1 var(--o-n);letter-spacing:.14em;text-transform:uppercase;background:var(--o-oro);padding:6px 8px}\
.om-pc .tx{display:block;padding:12px 12px 14px}\
.om-pc .nm{display:block;font:700 13.5px/1.25 var(--o-s);text-transform:uppercase;letter-spacing:.02em;min-height:34px}\
.om-pc .pr{display:block;font:400 24px/1 var(--o-a);margin-top:8px}\
.om-pc .pr s{font:500 12px/1 var(--o-s);color:var(--o-mut);margin-left:6px}\
.om-pc .tr{display:block;font:600 11.5px/1.3 var(--o-s);color:#1f8f4e;margin-top:5px}\
.om-sk{display:block;aspect-ratio:2/3.6;background:linear-gradient(90deg,#dcd8d1,#efece7,#dcd8d1);background-size:200% 100%;animation:omSk 1.3s infinite}\
@keyframes omSk{to{background-position:-200% 0}}\
.om-co .lay{display:grid;grid-template-columns:1fr;gap:16px;margin-top:26px}\
.om-co .vw{position:relative;aspect-ratio:1/1;overflow:hidden;background:#222}\
.om-co .vw img{width:100%;height:100%;object-fit:cover;animation:omIn .5s both}\
@keyframes omIn{from{opacity:0;transform:scale(1.04)}to{opacity:1;transform:none}}\
.om-co .vw b{position:absolute;left:14px;bottom:14px;font:400 34px/1 var(--o-a);text-transform:uppercase;color:var(--o-tiza);text-shadow:0 2px 20px rgba(0,0,0,.4)}\
.om-co .sw{display:flex;gap:10px;flex-wrap:wrap;margin-top:6px}\
.om-co .sw button{display:flex;align-items:center;gap:8px;height:42px;padding:0 14px 0 8px;border:1px solid var(--o-linea);background:transparent;color:var(--o-tiza);font:700 11px/1 var(--o-n);letter-spacing:.14em;text-transform:uppercase;cursor:pointer}\
.om-co .sw button i{width:26px;height:26px;border:2px solid rgba(255,255,255,.3)}\
.om-co .sw button.on{background:var(--o-tiza);color:var(--o-asf)}\
.om-co .sw button.on i{border-color:var(--o-asf)}\
.om-co .side{display:grid;grid-template-columns:1fr 1fr;gap:10px}\
.om-co .side figure{aspect-ratio:9/14;overflow:hidden}\
.om-co .dt{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--o-linea);margin:18px 0}\
.om-co .dt div{background:var(--o-asf);padding:14px 10px}\
.om-co .dt b{display:block;font:400 24px/1 var(--o-a);color:var(--o-oro)}\
.om-co .dt span{display:block;font:600 10.5px/1.3 var(--o-n);letter-spacing:.12em;text-transform:uppercase;color:rgba(246,244,240,.7);margin-top:5px}\
.om-lk .rl{display:flex;gap:10px;overflow-x:auto;margin:26px -20px 0;padding:0 20px 6px;scroll-snap-type:x mandatory;scrollbar-width:none}\
.om-lk .rl::-webkit-scrollbar{display:none}\
.om-lk .rl a{flex:none;width:64vw;max-width:300px;scroll-snap-align:start;position:relative;display:block}\
.om-lk .rl figure{aspect-ratio:9/15;overflow:hidden}\
.om-lk .rl .lb{position:absolute;left:0;right:0;bottom:0;padding:40px 14px 14px;background:linear-gradient(180deg,transparent,rgba(18,18,18,.85));color:var(--o-tiza)}\
.om-lk .rl .lb small{display:block;font:700 10px/1 var(--o-n);letter-spacing:.2em;text-transform:uppercase;color:var(--o-oro)}\
.om-lk .rl .lb b{display:block;font:400 24px/1 var(--o-a);text-transform:uppercase;margin-top:6px}\
.om-lk .rl .no{position:absolute;top:10px;left:10px;font:400 40px/1 var(--o-a);color:transparent;-webkit-text-stroke:1.5px var(--o-tiza)}\
.om-cb2 .g{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:26px}\
.om-cb2 .g figure{position:relative;aspect-ratio:4/5;overflow:hidden}\
.om-cb2 .g figure:first-child{grid-column:span 2;aspect-ratio:16/12}\
.om-cb2 .g img{width:100%;height:100%;object-fit:cover}\
.om-cb2 .g figcaption{position:absolute;left:8px;bottom:8px;font:700 10px/1 var(--o-n);letter-spacing:.16em;text-transform:uppercase;background:var(--o-tiza);padding:6px 8px}\
.om-my{position:relative}\
.om-my .lay{display:grid;grid-template-columns:1fr;gap:18px;margin-top:26px}\
.om-my figure{aspect-ratio:9/13;overflow:hidden}\
.om-my .ps{display:grid;gap:0;counter-reset:p}\
.om-my .ps>div{counter-increment:p;display:grid;grid-template-columns:62px 1fr;gap:14px;padding:18px 0;border-bottom:1px solid var(--o-linea)}\
.om-my .ps>div:before{content:'0' counter(p);font:400 44px/1 var(--o-a);color:transparent;-webkit-text-stroke:1.5px var(--o-oro)}\
.om-my .ps b{display:block;font:400 24px/1 var(--o-a);text-transform:uppercase}\
.om-my .ps span{display:block;font:400 13.5px/1.5 var(--o-s);color:rgba(246,244,240,.7);margin-top:5px}\
.om-my .bts{display:grid;gap:10px;margin-top:20px}\
.om-lo .two{display:grid;grid-template-columns:1fr;gap:14px;margin-top:26px}\
.om-lo .lc{background:var(--o-tiza);display:grid;grid-template-columns:120px 1fr}\
.om-lo .lc figure{aspect-ratio:9/14;overflow:hidden}\
.om-lo .lc .tx{padding:16px}\
.om-lo .lc small{display:block;font:700 10px/1 var(--o-n);letter-spacing:.2em;text-transform:uppercase;color:var(--o-mut)}\
.om-lo .lc b{display:block;font:400 28px/1 var(--o-a);text-transform:uppercase;margin-top:8px}\
.om-lo .lc span{display:flex;gap:6px;align-items:flex-start;font:500 13.5px/1.45 var(--o-s);color:#4d4a45;margin-top:10px}\
.om-lo .lc span svg{flex:none;color:var(--o-oro)}\
.om-lo .lc a.mp{display:inline-flex;align-items:center;gap:6px;margin-top:14px;font:800 11px/1 var(--o-s);letter-spacing:.14em;text-transform:uppercase;border-bottom:2px solid var(--o-oro);padding-bottom:4px}\
.om-be{padding:0!important}\
.om-be .g{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--o-linea)}\
.om-be .g div{background:var(--o-con);color:var(--o-tiza);padding:22px 16px}\
.om-be .g svg{color:var(--o-oro)}\
.om-be .g b{display:block;font:400 22px/1 var(--o-a);text-transform:uppercase;margin-top:10px}\
.om-be .g span{display:block;font:400 12.5px/1.45 var(--o-s);color:rgba(246,244,240,.65);margin-top:5px}\
.om-ig .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:24px}\
.om-ig .g3>*{aspect-ratio:1/1;overflow:hidden}\
.om-ig .g3 img{width:100%;height:100%;object-fit:cover}\
.om-ig .bt{margin-top:16px;width:100%}\
.om-fin{position:relative;padding:0!important;height:82svh;min-height:520px;max-height:800px;color:var(--o-tiza);overflow:hidden}\
.om-fin video{position:absolute;inset:0}\
.om-fin:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,18,18,.2),rgba(18,18,18,.85))}\
.om-fin .tx{position:absolute;left:20px;right:20px;bottom:36px;z-index:2;text-align:center}\
.om-fin h2{color:var(--o-tiza)}\
.om-fin p{font:500 15px/1.5 var(--o-s);margin:12px 0 20px;color:rgba(246,244,240,.85)}\
.om-fin .bt{min-width:240px}\
.om-cb{margin:0 0 22px}\
.om-cb .in{display:grid;grid-template-columns:1fr 108px;gap:14px;align-items:center;padding:16px;background:var(--o-asf);color:var(--o-tiza)}\
.om-cb figure{aspect-ratio:9/13;overflow:hidden}\
.om-cb b{display:block;font:400 34px/.95 var(--o-a);text-transform:uppercase}\
.om-cb b span{color:var(--o-oro)}\
.om-cb .s{display:block;font:500 13px/1.5 var(--o-s);color:rgba(246,244,240,.75);margin-top:8px}\
.om-cb .chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}\
.om-cb .chips a{font:700 10.5px/1 var(--o-n);letter-spacing:.14em;text-transform:uppercase;padding:9px 11px;background:var(--o-oro);color:var(--o-asf)}\
.om-cb .chips a.w{background:#1f8f4e;color:#fff}\
.om-px{background:var(--o-asf);color:var(--o-tiza);padding:56px 20px;margin-top:30px}\
.om-px h2{color:var(--o-tiza)}\
.om-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:22px}\
.om-px .vv figure{aspect-ratio:9/15;overflow:hidden}\
.om-px .ff{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}\
.om-px .ff img{width:100%;aspect-ratio:1/1;object-fit:cover}\
.om-px .om-be{margin-top:18px}\
.om-px .cmb{margin-top:26px}\
.om-px .cmb .tt{font:400 28px/1 var(--o-a);text-transform:uppercase}\
.om-px .cmb .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}\
.om-px .cmb a{background:var(--o-tiza);color:var(--o-asf);display:block}\
.om-px .cmb img{width:100%;aspect-ratio:2/3;object-fit:contain;background:linear-gradient(180deg,#efece7,#dcd8d1)}\
.om-px .cmb b{display:block;font:700 11px/1.2 var(--o-s);text-transform:uppercase;padding:8px 8px 0}\
.om-px .cmb i{display:block;font:400 17px/1 var(--o-a);font-style:normal;padding:4px 8px 10px}\
.om-wab{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:52px;margin-top:12px;background:#1f8f4e;color:#fff!important;font:800 11.5px/1 var(--o-s);letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important}\
.om-nota{margin-top:10px;padding:14px 16px;background:var(--o-cem);border-left:4px solid var(--o-oro);font:500 13px/1.5 var(--o-s);color:#4d4a45}\
.om-nota b{display:block;font:400 18px/1 var(--o-a);text-transform:uppercase;color:var(--o-asf);margin-bottom:5px}\
.om-tip{display:grid;grid-template-columns:42px 1fr;gap:12px;align-items:start;margin:14px 0 4px;padding:14px;background:var(--o-asf);color:var(--o-tiza)}\
.om-tip i{width:42px;height:42px;background:var(--o-oro);color:var(--o-asf);display:grid;place-items:center;font:400 24px/1 var(--o-a);font-style:normal}\
.om-tip small{display:block;font:700 10px/1 var(--o-n);letter-spacing:.2em;text-transform:uppercase;color:var(--o-oro)}\
.om-tip p{font:500 13px/1.45 var(--o-s);margin:5px 0 0;color:rgba(246,244,240,.85)}\
.om-cx{margin:8px 0 6px}\
.om-cx .tt{font:400 19px/1 var(--o-a);text-transform:uppercase;display:flex;justify-content:space-between;align-items:center}\
.om-cx .tt small{font:700 9.5px/1 var(--o-n);letter-spacing:.18em;color:var(--o-mut)}\
.om-cx .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}\
.om-cx img{width:100%;aspect-ratio:2/3;object-fit:contain;background:linear-gradient(180deg,#efece7,#dcd8d1)}\
.om-cx b{display:block;font:700 10.5px/1.2 var(--o-s);text-transform:uppercase;margin-top:5px}\
.om-cx i{display:block;font:400 15px/1 var(--o-a);font-style:normal;margin-top:3px}\
.om-cbn{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:12px 0 14px}\
.om-cbn span{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:10px 4px;background:var(--o-asf);color:var(--o-tiza);font:700 9.5px/1.25 var(--o-n);letter-spacing:.1em;text-transform:uppercase}\
.om-cbn svg{width:18px;height:18px;color:var(--o-oro)}\
.om-intro{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;background:#121212;overflow:hidden;transition:opacity .7s,visibility .7s}\
.om-intro.fuera{opacity:0;visibility:hidden}\
.om-intro .bg{position:absolute;font:400 70vh/1 'Anton',sans-serif;color:rgba(201,161,91,.08);animation:omZ 2.8s ease-out both}\
.om-intro .w{position:relative;text-align:center;color:#F6F4F0}\
.om-intro .w b{display:block;font:400 clamp(70px,24vw,160px)/.85 'Anton',sans-serif;letter-spacing:.04em;text-transform:uppercase;clip-path:inset(0 0 100% 0);animation:omUp .9s .2s cubic-bezier(.2,.8,.2,1) forwards}\
.om-intro .w small{display:block;margin-top:14px;font:700 11px/1 'Archivo Narrow',sans-serif;letter-spacing:.32em;text-transform:uppercase;color:#C9A15B;opacity:0;animation:omF .8s 1s forwards}\
.om-intro .ln{position:absolute;left:0;bottom:22vh;height:3px;background:#C9A15B;width:0;animation:omLn 2.2s .3s ease-in-out forwards}\
@keyframes omUp{to{clip-path:inset(0 0 0 0)}}\
@keyframes omF{to{opacity:1}}\
@keyframes omZ{from{transform:scale(1.3)}to{transform:scale(1)}}\
@keyframes omLn{to{width:100%}}\
@media(min-width:900px){\
.om-home section{padding:110px 48px}\
.om-hero .tx{left:48px;right:48px;bottom:56px}\
.om-hero .lc{left:48px;right:48px}\
.om-gr{grid-template-columns:repeat(4,1fr);gap:16px}\
.om-co .lay{grid-template-columns:1.1fr .9fr;gap:40px;align-items:start}\
.om-lk .rl{margin:26px 0 0;padding:0}\
.om-cb2 .g{grid-template-columns:repeat(4,1fr)}\
.om-cb2 .g figure:first-child{grid-column:span 2;grid-row:span 2;aspect-ratio:auto}\
.om-my .lay{grid-template-columns:.8fr 1.2fr;gap:56px;align-items:center}\
.om-lo .two{grid-template-columns:1fr 1fr}\
.om-be .g{grid-template-columns:repeat(4,1fr)}\
.om-ig .g3{grid-template-columns:repeat(6,1fr)}\
.om-ig .bt{width:auto}\
.om-cb .in{grid-template-columns:1fr 150px;padding:24px}\
.om-px{padding:90px 48px}\
.om-px .vv{grid-template-columns:repeat(2,minmax(0,300px))}\
.om-px .ff{grid-template-columns:repeat(3,minmax(0,200px))}\
.om-px .cmb .gr{grid-template-columns:repeat(3,minmax(0,200px))}\
}\
body{--main-foreground:#121212;--main-foreground-opacity-03:#12121208;--main-foreground-opacity-05:#1212120D;--main-foreground-opacity-10:#1212121A;--main-foreground-opacity-20:#12121233;--main-foreground-opacity-30:#1212124D;--main-foreground-opacity-40:#12121266;--main-foreground-opacity-50:#12121280;--main-foreground-opacity-60:#12121299}\
header,.js-head-main,footer,[data-store=footer],.js-adbar,.section-adbar{--main-foreground:#f39c12;--main-foreground-opacity-03:#f39c1208;--main-foreground-opacity-05:#f39c120D;--main-foreground-opacity-10:#f39c121A;--main-foreground-opacity-20:#f39c1233;--main-foreground-opacity-30:#f39c124D;--main-foreground-opacity-40:#f39c1266;--main-foreground-opacity-50:#f39c1280;--main-foreground-opacity-60:#f39c1299}\
header .notification-cart-container,header .notification-cart-container *{color:#121212!important}\
/* precios y textos de la plantilla en tono asfalto, sin amarillo */\
.js-item-product .product-item-name,.js-item-product .product-item-name a,.js-product-name{color:#121212!important}\
.js-price-display,.product-item-price,#price_display{color:#121212!important;font-weight:800!important}\
.js-compare-price-display,.product-item-price-compare{color:#8b8780!important}\
.payment-discount-price-product-container,.payment-discount-price-product-container *,.js-payment-discount-price-product{color:#1f8f4e!important}\
.text-accent,.text-accent *{color:#4d4a45!important}\
footer .text-accent,footer .text-accent *{color:inherit!important}\
html body.template-home .js-home-sections-container>*:not(.om-home){display:none!important}\
";
  var st = document.createElement('style'); st.id = 'om-css'; st.textContent = css; document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function vid(n, extra) { return '<video data-auto muted playsinline loop preload="metadata" poster="' + M + n + '.jpg" ' + (extra || '') + '><source src="' + M + n + '.mp4" type="video/mp4"></video>'; }
  function img(n) { return '<img loading="lazy" src="' + M + n + '.jpg" alt="">'; }
  function num(t) { return parseFloat(String(t || '').replace(/[^\d,]/g, '').replace(',', '.')) || 0; }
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

  // ---------- prendas en vivo ----------
  var cache = {};
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), vistos = {};
      return $$('.js-item-product', doc).map(function (it) {
        var a = $('a[href*="/productos/"]', it), im = $('img', it);
        var ss = im ? (im.getAttribute('data-srcset') || im.getAttribute('srcset') || im.getAttribute('data-src') || '') : '';
        var m = ss.match(/(\/\/[^\s,]+?\.(?:webp|jpg|jpeg|png))/);
        var src = m ? 'https:' + m[1].replace(/-\d+-0\.(webp|jpg|jpeg|png)$/, '-640-0.$1') : '';
        var pd = $('.js-price-display', it), cp = $('.js-compare-price-display', it);
        var trM = it.textContent.match(/\$\s?([\d.]+,\d{2})\s*con Transferencia/i);
        var nm = (a && (a.getAttribute('title') || a.getAttribute('aria-label'))) || '';
        var stock = (it.textContent.match(/quedan\s+(\d+)/i) || [])[1];
        return { url: a ? a.getAttribute('href').split('?')[0] : '#', nombre: nm.trim(), img: src, precio: pd ? num(pd.textContent) : 0, antes: cp ? num(cp.textContent) : 0, transf: trM ? num(trM[1]) : 0, hay: !/sin stock/i.test(it.textContent), quedan: stock ? +stock : 0 };
      }).filter(function (p) { if (!p.img || !p.nombre || vistos[p.url]) return false; vistos[p.url] = 1; return true; }).map(function (p) { if (p.antes <= p.precio) p.antes = 0; return p; });
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function tarjeta(p, i) {
    return '<a class="om-pc" href="' + p.url + '"><span class="ft"><img loading="lazy" src="' + p.img + '" alt=""><span class="n">' + ('0' + (i + 1)).slice(-2) + '</span>' + (p.quedan && p.quedan <= 5 ? '<span class="st">Quedan ' + p.quedan + '</span>' : !p.hay ? '<span class="st">Sin stock</span>' : '') + '</span>' +
      '<span class="tx"><span class="nm">' + esc(p.nombre) + '</span><span class="pr">' + plata(p.precio) + (p.antes ? '<s>' + plata(p.antes) + '</s>' : '') + '</span>' + (p.transf ? '<span class="tr">' + plata(p.transf) + ' con transferencia</span>' : '') + '</span></a>';
  }
  function llenar(gr, ruta, n) {
    gr.innerHTML = '<span class="om-sk"></span><span class="om-sk"></span><span class="om-sk"></span><span class="om-sk"></span>';
    traer(ruta).then(function (ps) {
      ps = ps.filter(function (p) { return p.hay; }).concat(ps.filter(function (p) { return !p.hay; })).slice(0, n || 8);
      if (!ps.length) { quitar(gr); return; }
      gr.innerHTML = ps.map(tarjeta).join('');
    });
  }

  // ---------- colores ----------
  var COL = [['Beige', '#D8C3A5', 'f01'], ['Blanco', '#F3F1EC', 'f05'], ['Celeste', '#A9C8E6', 'f11'], ['Azul', '#1E2A44', 'f14'], ['Negro', '#151515', 'f09']];
  function colores(sec) {
    var sw = $('.sw', sec), vw = $('.vw', sec), k = 0;
    sw.innerHTML = COL.map(function (c, i) { return '<button data-i="' + i + '"><i style="background:' + c[1] + '"></i>' + c[0] + '</button>'; }).join('');
    function pintar() {
      $$('button', sw).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-i') === k); });
      vw.innerHTML = img(COL[k][2]) + '<b>' + COL[k][0] + '</b>';
    }
    $$('button', sw).forEach(function (b) { b.onclick = function () { k = +b.getAttribute('data-i'); pintar(); }; });
    pintar();
  }

  // ---------- portada ----------
  var BENEF = '<div>' + ICO.camion + '<b>Envíos</b><span>A todo el país.</span></div>' +
    '<div>' + ICO.banco + '<b>Transferencia</b><span>Precio especial pagando por transferencia.</span></div>' +
    '<div>' + ICO.tarjeta + '<b>Medios de pago</b><span>Varios métodos para pagar.</span></div>' +
    '<div>' + ICO.pin + '<b>Dos locales</b><span>Galería Moda y Galería 8 del 8, Flores.</span></div>';
  var LOCALES = [
    ['Galería Moda', 'Av. Avellaneda 3232, locales 8 y 10', 'Av. Avellaneda 3232, CABA', 'v09'],
    ['Galería 8 del 8', 'Bogotá 3263, local 41', 'Bogotá 3263, CABA', 'v10']
  ];
  function portada() {
    var cont = $('.js-home-sections-container');
    if (!cont || $('.om-home')) return;
    var tk = '<span>Envíos a todo el país</span><span>Avellaneda 3232</span><span>Lino · Algodón · Tech</span><span>Venta por mayor</span><span>Talles 38 al 48</span>';
    var home = h('<div class="om om-home">' +
      '<section class="om-hero">' + vid('v01', 'autoplay') +
        '<div class="lc"><b><i></i>Omega · Flores</b><span>Av. Avellaneda 3232</span></div>' +
        '<div class="tx"><span class="ch">Indumentaria masculina</span><h1>Estilo<br><span>urbano</span><br><em class="ol" style="font-style:normal">directo.</em></h1>' +
          '<p>Bermudas, baggys, chombas y remeras desde nuestro local en Avellaneda a todo el país.</p>' +
          '<div class="bts"><a class="bt or" href="/productos/">Ver productos</a><a class="bt bl" href="' + wa('Hola Omega! Quiero hacer un pedido.') + '" target="_blank" rel="noopener">Pedir por WA</a></div></div></section>' +
      '<section class="om-tk"><div class="w">' + tk + tk + tk + tk + '</div></section>' +
      '<section class="om-nw"><div class="om-in"><span class="ch rv">Lo nuevo</span><h2 class="rv">Recién<br><span>llegado.</span></h2><div class="om-gr"></div>' +
        '<div class="rv" style="margin-top:22px"><a class="bt ng" href="/productos/">Ver todo ' + ICO.flecha + '</a></div></div></section>' +
      '<section class="om-co om-dk"><div class="om-in"><span class="ch rv">Bermudas de lino</span><h2 class="rv">Una bermuda,<br><span class="ol">todos</span> los colores.</h2>' +
        '<div class="lay"><div class="rv"><div class="vw"></div><div class="sw" style="margin-top:12px"></div></div>' +
        '<div class="rv"><div class="dt"><div><b>38-48</b><span>Talles</span></div><div><b>Lino</b><span>Con spandex</span></div><div><b>4</b><span>Líneas</span></div></div>' +
          '<div class="side"><figure>' + vid('v05') + '</figure><figure>' + vid('v06') + '</figure></div>' +
          '<div style="margin-top:16px"><a class="bt or" href="/pantalones/bermudas/">Ver bermudas ' + ICO.flecha + '</a></div></div></div></div></section>' +
      '<section class="om-lk"><div class="om-in"><span class="ch rv">Outfits</span><h2 class="rv">Armá<br><span>el fit.</span></h2><p class="ld rv">Combinaciones reales, como las armamos en el local.</p>' +
        '<div class="rl rv">' +
          [['v02', 'Chomba de lino', 'Chomba + bermuda', '/chombas/'], ['v03', 'Remera + baggy', 'Monocromo', '/pantalones/baggy/'], ['v04', 'Baggy sastrero', 'Disponible', '/pantalones/baggy/'], ['v12', 'Del local', 'Fit completo', '/productos/']].map(function (x, i) {
            return '<a href="' + x[3] + '"><figure>' + vid(x[0]) + '</figure><span class="no">0' + (i + 1) + '</span><span class="lb"><small>' + x[2] + '</small><b>' + x[1] + '</b></span></a>';
          }).join('') + '</div></div></section>' +
      '<section class="om-cb2"><div class="om-in"><span class="ch rv">Chombas</span><h2 class="rv">Lino en<br><span>cinco tonos.</span></h2>' +
        '<div class="g rv">' + [['f17', 'Arena'], ['f18', 'Negro'], ['f19', 'Gris'], ['f20', 'Chocolate'], ['f21', 'Crema']].map(function (x) { return '<figure>' + img(x[0]) + '<figcaption>' + x[1] + '</figcaption></figure>'; }).join('') + '</div>' +
        '<div class="rv" style="margin-top:20px"><a class="bt ng" href="/chombas/">Ver chombas ' + ICO.flecha + '</a></div></div></section>' +
      '<section class="om-my om-dk"><div class="om-in"><span class="ch rv">Venta por mayor</span><h2 class="rv">Comprá<br><span>por curva.</span></h2>' +
        '<div class="lay"><figure class="rv">' + vid('v11') + '</figure><div class="rv"><div class="ps">' +
          '<div><div><b>Elegís en la web</b><span>Todos los modelos con precio y colores disponibles.</span></div></div>' +
          '<div><div><b>Armás tu pedido</b><span>Por curva de talles, combinando modelos. Compra mínima de $65.000.</span></div></div>' +
          '<div><div><b>Lo preparamos</b><span>Desde el local, pedido por pedido.</span></div></div>' +
          '<div><div><b>Te llega</b><span>Envíos a todo el país, o retirás en el local.</span></div></div></div>' +
          '<div class="bts"><a class="bt or" href="/productos/">Armar mi pedido</a><a class="bt wa" href="' + wa('Hola Omega! Quiero consultar por compra mayorista.') + '" target="_blank" rel="noopener">' + ICO.wa + ' Consultar por mayor</a></div></div></div></div></section>' +
      '<section class="om-lo"><div class="om-in"><span class="ch rv">Locales</span><h2 class="rv">Vení a<br><span>probarte.</span></h2><p class="ld rv">Pasá a ver todo lo nuevo y probá tus fits favoritos.</p>' +
        '<div class="two rv">' + LOCALES.map(function (l) {
          return '<div class="lc"><figure>' + vid(l[3]) + '</figure><div class="tx"><small>Local Omega</small><b>' + l[0] + '</b><span>' + ICO.pin + l[1] + '</span>' +
            '<a class="mp" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(l[2]) + '" target="_blank" rel="noopener">Cómo llegar ' + ICO.flecha + '</a></div></div>';
        }).join('') + '</div></div></section>' +
      '<section class="om-be"><div class="g">' + BENEF + '</div></section>' +
      '<section class="om-ig"><div class="om-in"><span class="ch rv">@_omega.oficial</span><h2 class="rv">En la<br><span>calle.</span></h2>' +
        '<div class="g3 rv">' + ['f06', 'f08', 'f15'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener">' + img(f) + '</a>'; }).join('') +
          '<a href="' + IG + '" target="_blank" rel="noopener">' + vid('v08') + '</a>' + ['f12', 'f03'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener">' + img(f) + '</a>'; }).join('') + '</div>' +
        '<a class="bt ng rv" href="' + IG + '" target="_blank" rel="noopener">Seguinos en Instagram</a></div></section>' +
      '<section class="om-fin">' + vid('v07') + '<div class="tx"><span class="ch">Omega</span><h2>Tu próximo<br><span>fit</span> está acá.</h2><p>Hacé tu pedido online y te lo enviamos a todo el país.</p><a class="bt or" href="/productos/">Comprar ahora</a></div></section>' +
    '</div>');
    cont.insertBefore(home, cont.firstChild);
    llenar($('.om-gr', home), '/productos/', 8);
    colores($('.om-co', home));
    revelar(home); videosVisibles(home);
  }

  // ---------- categorías ----------
  function categoria() {
    if ($('.om-cb')) return;
    var grid = $('.js-product-table');
    if (!grid) return;
    var r = location.pathname;
    var c = /bermuda/.test(r) ? ['Bermudas', 'de lino y algodón', 'Talles 38 al 48, en todos los colores.', 'v06'] : /baggy|pantal|cargo/.test(r) ? ['Pantalones', 'baggy y cargo', 'Sastreros, de lino y tech impermeable.', 'v04'] : /chomba/.test(r) ? ['Chombas', 'de lino', 'Lino spandex en varios tonos.', 'v02'] : /remera|musculosa|polera/.test(r) ? ['Remeras', 'y musculosas', 'Básicos para armar el fit.', 'v12'] : ['Toda', 'la colección', 'Envíos a todo el país, también por mayor.', 'v13'];
    var b = h('<div class="om om-cb"><div class="in"><div><b>' + c[0] + '<br><span>' + c[1] + '</span></b><span class="s">' + c[2] + '</span>' +
      '<div class="chips"><a href="/pantalones/bermudas/">Bermudas</a><a href="/pantalones/baggy/">Baggy</a><a href="/chombas/">Chombas</a><a class="w" href="' + wa('Hola Omega! Quiero consultar por un pedido.') + '" target="_blank" rel="noopener">WhatsApp</a></div></div>' +
      '<figure>' + vid(c[3]) + '</figure></div></div>');
    grid.parentNode.insertBefore(b, grid);
    videosVisibles(b);
  }

  // ---------- ficha ----------
  var MAT = [
    [/bermuda/i, ['v05', 'v06'], ['f02', 'f13', 'f10'], 'Bermuda', 'para todo.', /chomba|remera|camiseta|musculosa/i],
    [/baggy|pantal|cargo/i, ['v04', 'v03'], ['f17', 'f20', 'f19'], 'El baggy', 'que buscabas.', /chomba|remera|camiseta|musculosa|sweater/i],
    [/chomba|remera|camiseta|musculosa|polera/i, ['v02', 'v12'], ['f18', 'f21', 'f08'], 'Arriba', 'del fit.', /bermuda|baggy|pantal/i],
    [/./, ['v03', 'v12'], ['f06', 'f15', 'f19'], 'Estilo', 'urbano.', /./]
  ];
  function ficha() {
    var nm = $('.js-product-name') || $('h1');
    if (!nm || $('.om-px')) return;
    var nombre = nm.textContent.trim(), m;
    for (var i = 0; i < MAT.length; i++) if (MAT[i][0].test(nombre)) { m = MAT[i]; break; }
    var add = $('#product_form .js-addtocart') || $('.js-addtocart');
    if (add && !$('.om-wab')) {
      var pie = add.closest('form') || add.parentNode;
      pie.insertAdjacentElement('afterend', h('<div class="om"><a class="om-wab" href="' + wa('Hola Omega! Quería consultar por ' + nombre + '.') + '" target="_blank" rel="noopener">' + ICO.wa + ' Consultar talle o mayor</a>' +
        '<div class="om-nota"><b>Omega</b>Envíos a todo el país o retirás en nuestros locales de Flores: Av. Avellaneda 3232 y Bogotá 3263.</div></div>'));
    }
    var bloque = h('<section class="om om-px"><div class="om-in">' +
      '<span class="ch rv">Omega · Avellaneda</span><h2 class="rv">' + m[3] + '<br><span>' + m[4] + '</span></h2>' +
      '<div class="vv rv">' + m[1].map(function (v) { return '<figure>' + vid(v) + '</figure>'; }).join('') + '</div>' +
      '<div class="ff rv">' + m[2].map(img).join('') + '</div>' +
      '<div class="om-be rv"><div class="g">' + BENEF + '</div></div>' +
      '<div class="cmb rv"><div class="tt">Completá el fit</div><div class="gr"><span class="om-sk"></span><span class="om-sk"></span><span class="om-sk"></span></div></div>' +
    '</div></section>');
    var ref = $('[data-store="related-products"]');
    var sec = ref && (ref.closest('section') || ref);
    if (sec && sec.parentNode) sec.parentNode.insertBefore(bloque, sec); else { var f = $('[data-store=footer]') || $('footer'); f.parentNode.insertBefore(bloque, f); }
    traer('/productos/').then(function (ps) {
      var otros = ps.filter(function (p) { return p.hay && p.nombre !== nombre; });
      var sel = otros.filter(function (p) { return m[5].test(p.nombre); });
      sel = sel.concat(otros.filter(function (p) { return sel.indexOf(p) < 0; })).slice(0, 3);
      var gr = $('.cmb .gr', bloque);
      if (!sel.length) return quitar($('.cmb', bloque));
      gr.innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(p.nombre) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('');
    });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  var TIPS = [
    [/bermuda/i, 'Una chomba de lino arriba y tenés el fit completo, como en el local.', /chomba|remera|camiseta|musculosa/i],
    [/baggy|pantal|cargo/i, 'El baggy queda con una remera o chomba al tono. Sumá una arriba.', /chomba|remera|camiseta|musculosa/i],
    [/chomba|remera|camiseta|musculosa|polera/i, 'Para completar el fit, sumá una bermuda o un baggy.', /bermuda|baggy|pantal/i],
    [/./, '¿Comprás por mayor? Escribinos por WhatsApp y te ayudamos a armar la curva.', /./]
  ];
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent, 10) || 0 : 0; }
  function tip() {
    var modal = $('#modal-cart'); if (!modal) return;
    var lista = $('.js-ajax-cart-list', modal), viejo = $('.om-tip', modal);
    if (!lista || !cantidad()) { quitar(viejo); quitar($('.om-cx', modal)); return; }
    var txt = lista.textContent, t;
    for (var i = 0; i < TIPS.length; i++) if (TIPS[i][0].test(txt)) { t = TIPS[i]; break; }
    if (viejo && viejo.getAttribute('data-t') === t[1]) return;
    quitar(viejo); quitar($('.om-cx', modal));
    var el = h('<div class="om om-tip"><i>Ω</i><div><small>Tip Omega</small><p>' + t[1] + '</p></div></div>');
    el.setAttribute('data-t', t[1]);
    lista.insertAdjacentElement('afterend', el);
    var cx = h('<div class="om om-cx"><div class="tt">Completá el fit <small>SUGERIDO</small></div><div class="gr"></div></div>');
    el.insertAdjacentElement('afterend', cx);
    traer('/productos/').then(function (ps) {
      var txtU = txt.toUpperCase();
      var libres = ps.filter(function (p) { return p.hay && txtU.indexOf(p.nombre.toUpperCase()) < 0; });
      var sel = libres.filter(function (p) { return t[2].test(p.nombre); });
      sel = sel.concat(libres.filter(function (p) { return sel.indexOf(p) < 0; })).slice(0, 3);
      if (!sel.length) return quitar(cx);
      $('.gr', cx).innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(p.nombre) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('');
    });
    if (!$('.om-cbn')) {
      var tot = $('.cart-totals-container', modal) || $('[data-store="cart-subtotal"]', modal);
      if (tot) tot.parentNode.insertBefore(h('<div class="om om-cbn"><span>' + ICO.camion + 'Envíos al país</span><span>' + ICO.banco + 'Precio transf.</span><span>' + ICO.pin + 'Retiro en local</span></div>'), tot);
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
    if (T !== 'home' || ss.getItem('omIntro')) return;
    ss.setItem('omIntro', '1');
    var el = h('<div class="om-intro"><div class="bg">Ω</div><div class="w"><b>Omega</b><small>Avellaneda · Flores</small></div><div class="ln"></div></div>');
    body.appendChild(el);
    setTimeout(function () { el.classList.add('fuera'); setTimeout(function () { quitar(el); }, 800); }, 2700);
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
