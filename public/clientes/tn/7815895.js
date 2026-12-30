/* Nevux · OCCO (occo.com.ar · Tiendanube, Brasilia)
   Estilo "Acero": negro profundo, acero cepillado y tipografía técnica. Archivo expandida + JetBrains Mono.
   OCCO ONE con ficha técnica interactiva, armador de combinaciones con sets reales, 316L vs 304, grosores.
   Videos y fotos de @occo.ar y de la tienda; datos de la tienda. */
(function () {
  if (window.__nvxOcco) return;
  window.__nvxOcco = 1;

  var M = 'https://nevux.ar/clientes/occo/';
  var WA = '541122378897';
  var IG = 'https://www.instagram.com/occo.ar/';
  var GRATIS = 55000;
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var P = {
    one: { u: '/productos/occo-one-reloj/', n: 'OCCO ONE', d: 'Reloj dial negro', f: 'f26', p: 149900 },
    crucifix: { u: '/productos/crucifix-chain/', n: 'Crucifix Chain', d: 'Cadena con crucifijo', f: 'f34', p: 44900, mm: 1, s: [['50 cm', '+ 2,4 cm regulable'], ['1 mm', 'espesor'], ['2 × 3 cm', 'crucifijo']] },
    cuban: { u: '/productos/cuban-chain/', n: 'Cuban Chain', d: 'Cadena cubana', f: 'f33', p: 39900, mm: 3, s: [['50 cm', '+ 2,4 cm regulable'], ['3 mm', 'espesor']] },
    cross: { u: '/productos/cross-chain/', n: 'Cross Chain', d: 'Cadena con cruz', f: 'f31', p: 44900, mm: 2, s: [['50 cm', '+ 2,4 cm regulable'], ['2 mm', 'espesor'], ['1,5 × 1 cm', 'cruz']] },
    rope: { u: '/productos/bracelet/', n: 'Rope Bracelet', d: 'Pulsera soga', f: 'f30', p: 29900, mm: 3, s: [['18 cm', '+ 2,4 cm regulable'], ['3 mm', 'espesor']] },
    crossb: { u: '/productos/cross-bracelet/', n: 'Cross Bracelet', d: 'Pulsera con cruz', f: 'f32', p: 29900, mm: 2, s: [['18 cm', '+ 2,4 cm regulable'], ['2 mm', 'espesor']] }
  };
  var SETS = [
    { k: 'onyx', u: '/productos/set-onyx/', n: 'SET ONYX', i: ['crucifix', 'rope'], p: 61900 },
    { k: 'cross', u: '/productos/set-cross/', n: 'SET CROSS', i: ['cross', 'rope'], p: 61900 },
    { k: 'daily', u: '/productos/set-daily/', n: 'SET DAILY 1', i: ['cuban', 'rope'], p: 57900 },
    { k: 'complete', u: '/productos/set-complete/', n: 'SET COMPLETE', i: ['rope', 'crossb', 'cuban', 'cross'], p: 119900 }
  ];
  function deRuta(r) { for (var k in P) if (r.indexOf(P[k].u) === 0) return k; return ''; }
  function setDeRuta(r) { for (var i = 0; i < SETS.length; i++) if (r.indexOf(SETS[i].u) === 0) return SETS[i]; return null; }

  var ICO = {
    wa: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>',
    fl: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
    mas: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg>',
    gota: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11Z"/></svg>',
    escudo: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>',
    camion: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2.5 6h11v10h-11zM13.5 9.5h4l3 3.5v3h-7"/><circle cx="6.5" cy="17.5" r="1.7"/><circle cx="17" cy="17.5" r="1.7"/></svg>',
    tarj: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="2.5" y="5" width="19" height="14" rx="1.5"/><path d="M2.5 9.5h19M6 15h4"/></svg>',
    ok: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4.5 4.5L19 7"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..800&family=JetBrains+Mono:wght@400;500&display=swap');\
:root{--o-ne:#0A0A0A;--o-n2:#141414;--o-n3:#1d1d1d;--o-bl:#EDEDEA;--o-gr:#8d8d8a;--o-li:rgba(237,237,234,.12);--o-ac:linear-gradient(115deg,#fafafa 0%,#a9a9a6 28%,#f1f1ee 46%,#7f7f7c 70%,#e6e6e3 100%);--o-a:'Archivo',system-ui,sans-serif;--o-m:'JetBrains Mono',ui-monospace,monospace}\
.oc,.oc *{box-sizing:border-box}\
.oc{font-family:var(--o-a);color:var(--o-bl);-webkit-font-smoothing:antialiased}\
.oc img,.oc video{display:block;max-width:100%}\
.oc figure{margin:0}\
.oc video{width:100%;height:100%;object-fit:cover;background:#111}\
.oc a{color:inherit;text-decoration:none}\
.oc .lb{display:inline-flex;align-items:center;gap:10px;font:500 10.5px/1 var(--o-m);letter-spacing:.16em;text-transform:uppercase;color:var(--o-gr)}\
.oc .lb:before{content:'';width:18px;height:1px;background:currentColor}\
.oc h2{font-family:var(--o-a);font-stretch:125%;font-weight:700;font-size:clamp(32px,9.4vw,84px);line-height:.92;letter-spacing:-.02em;text-transform:uppercase;margin:14px 0 0}\
.oc h2 em{font-style:normal;background:var(--o-ac);-webkit-background-clip:text;background-clip:text;color:transparent}\
.oc p.ld{font:400 15px/1.6 var(--o-a);color:#a7a7a3;margin:14px 0 0;max-width:520px}\
.oc .bt{display:inline-flex;align-items:center;justify-content:center;gap:12px;height:52px;padding:0 24px;font-family:var(--o-a);font-stretch:112%;font-weight:600;font-size:12.5px;letter-spacing:.14em;text-transform:uppercase;border:0;cursor:pointer;transition:transform .2s,background .3s,color .3s}\
.oc .bt:active{transform:scale(.97)}\
.oc .bt.ac{background:var(--o-ac);color:#0A0A0A}\
.oc .bt.bl{background:var(--o-bl);color:#0A0A0A}\
.oc .bt.ln{background:transparent;color:inherit;box-shadow:inset 0 0 0 1px rgba(237,237,234,.45)}\
.oc .bt.wa{background:#EDEDEA;color:#0A0A0A}\
.oc .rv{opacity:0;transform:translateY(24px);transition:opacity 1s cubic-bezier(.2,.7,.2,1),transform 1s cubic-bezier(.2,.7,.2,1)}\
.oc .rv.in{opacity:1;transform:none}\
.oc-home{background:var(--o-ne);overflow:hidden}\
.oc-home section{padding:76px 20px;border-top:1px solid var(--o-li)}\
.oc-in{max-width:1200px;margin:0 auto}\
.oc-hero{position:relative;height:calc(100svh - 96px);min-height:560px;max-height:920px;padding:0!important;border:0!important}\
.oc-hero video{position:absolute;inset:0}\
.oc-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,10,10,.35),rgba(10,10,10,0) 30%,rgba(10,10,10,.1) 55%,rgba(10,10,10,.92))}\
.oc-hero .tx{position:absolute;left:20px;right:20px;bottom:30px;z-index:2}\
.oc-hero .lb{color:#d6d6d3}\
.oc-hero h1{font-family:var(--o-a);font-stretch:125%;font-weight:800;font-size:clamp(40px,11.2vw,150px);line-height:.86;letter-spacing:-.03em;text-transform:uppercase;margin:14px 0 0}\
.oc-hero h1 em{font-style:normal;background:var(--o-ac);-webkit-background-clip:text;background-clip:text;color:transparent}\
.oc-hero p{font:400 15px/1.55 var(--o-a);color:#cfcfcb;margin:16px 0 22px;max-width:380px}\
.oc-hero .bts{display:flex;gap:8px;flex-wrap:wrap}\
.oc-tk{padding:0!important;overflow:hidden;white-space:nowrap;background:var(--o-ac)}\
.oc-tk .w{display:inline-flex;animation:ocTk 30s linear infinite;padding:14px 0}\
.oc-tk span{font:500 11.5px/1 var(--o-m);letter-spacing:.14em;text-transform:uppercase;color:#0A0A0A;padding:0 22px;display:inline-flex;align-items:center;gap:22px}\
.oc-tk span:after{content:'';width:5px;height:5px;background:#0A0A0A;transform:rotate(45deg)}\
@keyframes ocTk{to{transform:translateX(-50%)}}\
.oc-on .stage{position:relative;margin-top:26px;background:radial-gradient(ellipse 60% 44% at 50% 38%,#f5f5f5 0%,#e2e2e0 36%,#3a3a3a 74%,#0A0A0A 100%);border:1px solid var(--o-li);aspect-ratio:4/5;overflow:hidden}\
.oc-on .stage .wt{position:absolute;left:8%;right:8%;top:3%;bottom:24%}\
.oc-on .stage .wt img{width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply}\
.oc-on .stage:before{content:'';position:absolute;left:50%;top:-20%;width:36%;height:40%;transform:translateX(-50%);background:radial-gradient(closest-side,rgba(255,255,255,.5),transparent);pointer-events:none;z-index:1;mix-blend-mode:screen}\
.oc-on .hs{position:absolute;z-index:3;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;border:1px solid rgba(255,255,255,.9);background:rgba(10,10,10,.55);color:#fff;display:grid;place-items:center;cursor:pointer;transition:background .3s,transform .3s}\
.oc-on .hs:after{content:'';position:absolute;inset:-6px;border-radius:50%;border:1px solid rgba(255,255,255,.35);animation:ocPu 2.2s infinite}\
.oc-on .hs.on{background:#EDEDEA;color:#0A0A0A;transform:rotate(45deg)}\
@keyframes ocPu{0%{transform:scale(.8);opacity:1}100%{transform:scale(1.5);opacity:0}}\
.oc-on .info{position:absolute;left:14px;right:14px;bottom:14px;z-index:3;background:rgba(10,10,10,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid var(--o-li);padding:14px 16px;min-height:82px}\
.oc-on .info small{display:block;font:500 10px/1 var(--o-m);letter-spacing:.16em;text-transform:uppercase;color:var(--o-gr)}\
.oc-on .info b{display:block;font-stretch:118%;font-weight:700;font-size:21px;line-height:1.1;text-transform:uppercase;margin-top:7px}\
.oc-on .info span{display:block;font:400 13px/1.45 var(--o-a);color:#b3b3af;margin-top:4px}\
.oc-on .sp{display:grid;grid-template-columns:repeat(3,1fr);margin-top:14px;border-top:1px solid var(--o-li);border-left:1px solid var(--o-li)}\
.oc-on .sp div{border-right:1px solid var(--o-li);border-bottom:1px solid var(--o-li);padding:14px 10px}\
.oc-on .sp b{display:block;font-stretch:118%;font-weight:700;font-size:22px;line-height:1}\
.oc-on .sp span{display:block;font:500 9.5px/1.3 var(--o-m);letter-spacing:.08em;text-transform:uppercase;color:var(--o-gr);margin-top:6px}\
.oc-on .buy{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-top:18px;flex-wrap:wrap}\
.oc-on .buy .pr{font-stretch:118%;font-weight:700;font-size:34px;line-height:1}\
.oc-on .buy .pr s{display:block;font:400 13px/1 var(--o-m);color:var(--o-gr);margin-bottom:6px}\
.oc-on .buy .pr small{display:block;font:500 11.5px/1.3 var(--o-m);color:#b3b3af;margin-top:6px;letter-spacing:.02em}\
.oc-on .vv{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:18px}\
.oc-on .vv>*{aspect-ratio:9/15;overflow:hidden}\
.oc-on .vv img{width:100%;height:100%;object-fit:cover;filter:grayscale(.2)}\
.oc-ar .lay{display:grid;grid-template-columns:1fr;gap:14px;margin-top:24px}\
.oc-ar .vis{position:relative;aspect-ratio:1/1;background:#f2f2f2;overflow:hidden}\
.oc-ar .vis img{position:absolute;object-fit:contain;mix-blend-mode:multiply;transition:opacity .45s,transform .6s cubic-bezier(.2,.7,.2,1)}\
.oc-ar .vis .c{left:4%;top:-4%;width:62%;height:96%}\
.oc-ar .vis .b{right:2%;bottom:-6%;width:52%;height:70%}\
.oc-ar .vis .tag{position:absolute;left:12px;top:12px;font:500 10px/1 var(--o-m);letter-spacing:.14em;color:#0A0A0A;background:#fff;padding:7px 9px;text-transform:uppercase}\
.oc-ar .gp small{display:block;font:500 10px/1 var(--o-m);letter-spacing:.16em;text-transform:uppercase;color:var(--o-gr);margin:4px 0 8px}\
.oc-ar .ops{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:14px}\
.oc-ar .ops.b2{grid-template-columns:repeat(2,1fr)}\
.oc-ar .ops button{background:var(--o-n2);border:1px solid var(--o-li);color:var(--o-bl);padding:10px 8px;text-align:left;cursor:pointer;transition:border-color .25s,background .25s}\
.oc-ar .ops button b{display:block;font-stretch:112%;font-weight:600;font-size:12.5px;letter-spacing:.04em;text-transform:uppercase}\
.oc-ar .ops button span{display:block;font:400 10.5px/1.3 var(--o-m);color:var(--o-gr);margin-top:4px}\
.oc-ar .ops button.on{border-color:#EDEDEA;background:var(--o-n3)}\
.oc-ar .res{border:1px solid var(--o-li);padding:18px 16px;background:var(--o-n2)}\
.oc-ar .res .nm{font-stretch:125%;font-weight:700;font-size:26px;line-height:1;text-transform:uppercase}\
.oc-ar .res .nm em{font-style:normal;background:var(--o-ac);-webkit-background-clip:text;background-clip:text;color:transparent}\
.oc-ar .res .it{font:400 12px/1.5 var(--o-m);color:#a7a7a3;margin-top:8px}\
.oc-ar .res .row{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid var(--o-li);margin-top:12px;padding-top:12px;font:400 12.5px/1.3 var(--o-m);color:#a7a7a3}\
.oc-ar .res .row b{font-family:var(--o-a);font-stretch:118%;font-weight:700;font-size:28px;color:var(--o-bl)}\
.oc-ar .res .ah{font:500 12px/1.4 var(--o-m);color:#EDEDEA;margin-top:8px}\
.oc-ar .res .bt{width:100%;margin-top:14px}\
.oc-ma{background:var(--o-n2)!important}\
.oc-ma .tb{margin-top:24px;border-top:1px solid var(--o-li)}\
.oc-ma .tb .r{display:grid;grid-template-columns:1.1fr 1fr 1fr;border-bottom:1px solid var(--o-li)}\
.oc-ma .tb .r>*{padding:13px 8px;font:400 12.5px/1.35 var(--o-a);color:#b3b3af}\
.oc-ma .tb .r>*:first-child{font:500 10px/1.35 var(--o-m);letter-spacing:.1em;text-transform:uppercase;color:var(--o-gr);padding-left:0}\
.oc-ma .tb .r.h>*{font:600 11px/1 var(--o-m);letter-spacing:.12em;color:var(--o-bl);text-transform:uppercase}\
.oc-ma .tb .r.h>*:nth-child(2){background:var(--o-ac);-webkit-background-clip:text;background-clip:text;color:transparent}\
.oc-ma .tb .r>*:nth-child(2){color:var(--o-bl)}\
.oc-ma .q{display:grid;grid-template-columns:1fr;gap:10px;margin-top:22px}\
.oc-ma .q figure{aspect-ratio:4/5;overflow:hidden}\
.oc-ma .q img{width:100%;height:100%;object-fit:cover}\
.oc-ma blockquote{margin:22px 0 0;font-stretch:112%;font-weight:600;font-size:22px;line-height:1.2;text-transform:uppercase}\
.oc-gr .ch{display:flex;gap:6px;margin-top:22px;overflow-x:auto;scrollbar-width:none}\
.oc-gr .ch button{flex:none;height:38px;padding:0 14px;border:1px solid var(--o-li);background:transparent;color:var(--o-bl);font:500 10.5px/1 var(--o-m);letter-spacing:.12em;text-transform:uppercase;cursor:pointer}\
.oc-gr .ch button.on{background:var(--o-bl);color:#0A0A0A}\
.oc-gr .gd{display:grid;grid-template-columns:1fr 1fr;gap:1px;margin-top:16px;background:var(--o-li);border:1px solid var(--o-li)}\
.oc-pc{display:block;background:var(--o-ne);position:relative}\
.oc-pc .im{aspect-ratio:1/1;background:#f2f2f2;overflow:hidden;position:relative}\
.oc-pc .im img{width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.2,.7,.2,1)}\
.oc-pc:hover .im img{transform:scale(1.05)}\
.oc-pc .bd{position:absolute;left:8px;top:8px;font:500 9.5px/1 var(--o-m);letter-spacing:.12em;padding:6px 7px;background:#0A0A0A;color:#fff;text-transform:uppercase}\
.oc-pc .bd.ag{background:#fff;color:#0A0A0A}\
.oc-pc .tx{padding:12px 10px 14px}\
.oc-pc b{display:block;font-stretch:112%;font-weight:600;font-size:13px;letter-spacing:.04em;text-transform:uppercase}\
.oc-pc small{display:block;font:400 10.5px/1.3 var(--o-m);color:var(--o-gr);margin-top:4px}\
.oc-pc .pr{display:flex;gap:8px;align-items:baseline;margin-top:8px;font-stretch:112%;font-weight:700;font-size:16px}\
.oc-pc .pr s{font:400 11px/1 var(--o-m);color:var(--o-gr)}\
.oc-pc .cu{display:block;font:400 10.5px/1.3 var(--o-m);color:#a7a7a3;margin-top:4px}\
.oc-es .rows{margin-top:24px;border-top:1px solid var(--o-li)}\
.oc-es .rw{display:grid;grid-template-columns:76px 1fr auto;gap:14px;align-items:center;padding:16px 0;border-bottom:1px solid var(--o-li)}\
.oc-es .rw .ln{height:60px;display:flex;align-items:center;justify-content:center;background:var(--o-n2)}\
.oc-es .rw .ln i{display:block;width:54px;background:var(--o-ac);border-radius:9px}\
.oc-es .rw b{display:block;font-stretch:118%;font-weight:700;font-size:17px;text-transform:uppercase}\
.oc-es .rw span{display:block;font:400 11px/1.4 var(--o-m);color:var(--o-gr);margin-top:4px}\
.oc-es .rw em{font-style:normal;font-stretch:118%;font-weight:700;font-size:26px}\
.oc-lk .rl{display:flex;gap:6px;overflow-x:auto;margin:24px -20px 0;padding:0 20px 6px;scroll-snap-type:x mandatory;scrollbar-width:none}\
.oc-lk .rl::-webkit-scrollbar{display:none}\
.oc-lk .rl>*{flex:none;width:66vw;max-width:340px;aspect-ratio:3/4;overflow:hidden;scroll-snap-align:start;position:relative}\
.oc-lk .rl img{width:100%;height:100%;object-fit:cover}\
.oc-lk .rl small{position:absolute;left:10px;bottom:10px;font:500 9.5px/1 var(--o-m);letter-spacing:.14em;background:rgba(10,10,10,.75);padding:6px 8px;text-transform:uppercase}\
.oc-re .gd{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:24px}\
.oc-re .gd>*{aspect-ratio:9/16;overflow:hidden;position:relative}\
.oc-re .gd>*:first-child{grid-column:span 2;aspect-ratio:4/5}\
.oc-re .gd small{position:absolute;left:10px;bottom:10px;z-index:2;font:500 9.5px/1 var(--o-m);letter-spacing:.14em;background:rgba(10,10,10,.75);padding:6px 8px;text-transform:uppercase}\
.oc-ga{position:relative;padding:0!important;min-height:86svh;display:flex;align-items:flex-end}\
.oc-ga video{position:absolute;inset:0}\
.oc-ga:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,10,10,.3),rgba(10,10,10,.15) 40%,rgba(10,10,10,.92))}\
.oc-ga .tx{position:relative;z-index:2;padding:0 20px 40px;max-width:1200px;margin:0 auto;width:100%}\
.oc-ga .pt{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;margin-top:22px;background:var(--o-li);border:1px solid var(--o-li)}\
.oc-ga .pt div{background:rgba(10,10,10,.72);padding:14px 10px}\
.oc-ga .pt b{display:block;font-stretch:100%;font-weight:700;font-size:12.5px;letter-spacing:.02em;text-transform:uppercase}\
.oc-ga .pt span{display:block;font:400 10.5px/1.35 var(--o-m);color:#b3b3af;margin-top:5px}\
.oc-br .lay{display:grid;grid-template-columns:1fr;gap:18px;margin-top:22px}\
.oc-br .ph{display:grid;grid-template-columns:1.2fr 1fr;gap:6px}\
.oc-br .ph>*{overflow:hidden}\
.oc-br .ph>*:first-child{grid-row:span 2;aspect-ratio:3/5}\
.oc-br .ph>*:not(:first-child){aspect-ratio:1/1}\
.oc-br .ph img{width:100%;height:100%;object-fit:cover}\
.oc-br p.big{font-stretch:112%;font-weight:500;font-size:21px;line-height:1.3;margin:0;color:var(--o-bl)}\
.oc-br p.big b{font-weight:700}\
.oc-be{padding:0!important}\
.oc-be .g{display:grid;grid-template-columns:1fr 1fr}\
.oc-be .g div{padding:24px 16px;border-right:1px solid var(--o-li);border-bottom:1px solid var(--o-li)}\
.oc-be .g div:nth-child(2n){border-right:0}\
.oc-be .g svg{color:#d6d6d3}\
.oc-be .g b{display:block;font-stretch:118%;font-weight:700;font-size:15px;text-transform:uppercase;margin-top:12px}\
.oc-be .g span{display:block;font:400 11px/1.45 var(--o-m);color:var(--o-gr);margin-top:5px}\
.oc-ig .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;margin-top:22px}\
.oc-ig .g3>*{aspect-ratio:1/1;overflow:hidden}\
.oc-ig .g3 img{width:100%;height:100%;object-fit:cover;filter:grayscale(1);transition:filter .5s}\
.oc-ig .g3 a:hover img{filter:none}\
.oc-ig .bt{margin-top:16px;width:100%}\
.oc-fin{position:relative;padding:0!important;min-height:80svh;display:flex;align-items:center;justify-content:center;text-align:center}\
.oc-fin video{position:absolute;inset:0;opacity:.4;filter:grayscale(1)}\
.oc-fin .tx{position:relative;z-index:2;padding:40px 20px}\
.oc-fin .lg{font-stretch:125%;font-weight:300;font-size:58px;letter-spacing:.32em;margin-right:-.32em}\
.oc-fin h2{margin-top:18px}\
.oc-fin p.ld{margin:14px auto 0}\
.oc-fin .bt{margin-top:24px}\
.oc-cb{margin:0 0 18px;background:#0A0A0A;color:#EDEDEA;position:relative;overflow:hidden}\
.oc-cb .in{position:relative;z-index:2;padding:30px 18px 22px}\
.oc-cb figure{position:absolute;inset:0;opacity:.45}\
.oc-cb:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,10,10,.95),rgba(10,10,10,.55))}\
.oc-cb b.n{display:block;font-family:'Archivo',sans-serif;font-stretch:125%;font-weight:800;font-size:40px;line-height:.92;text-transform:uppercase;margin-top:12px}\
.oc-cb .s{display:block;font:400 13.5px/1.5 'Archivo',sans-serif;color:#b3b3af;margin-top:10px;max-width:420px}\
.oc-cb .ch{display:flex;gap:6px;overflow-x:auto;margin-top:16px;scrollbar-width:none}\
.oc-cb .ch a{flex:none;font:500 10.5px/1 'JetBrains Mono',monospace;letter-spacing:.12em;text-transform:uppercase;padding:10px 12px;border:1px solid rgba(237,237,234,.3);color:#EDEDEA!important;text-decoration:none!important}\
.oc-cb .ch a.on{background:#EDEDEA;color:#0A0A0A!important}\
.oc-fx{margin:14px 0 8px;clear:both}\
.oc-fx .wab{margin-bottom:12px;display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:52px;background:transparent;color:#0A0A0A!important;box-shadow:inset 0 0 0 1.2px #0A0A0A;font:600 12.5px/1 'Archivo',sans-serif;font-stretch:112%;letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important}\
.oc-fx .ms{display:grid;grid-template-columns:repeat(3,1fr);margin-top:0;border:1px solid #e2e2df;background:#fff}\
.oc-fx .ms div{padding:12px 10px;border-right:1px solid #e2e2df}\
.oc-fx .ms div:last-child{border-right:0}\
.oc-fx .ms b{display:block;font:700 18px/1 'Archivo',sans-serif;font-stretch:118%;color:#0A0A0A}\
.oc-fx .ms span{display:block;font:500 9.5px/1.3 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:#7a7a77;margin-top:5px}\
.oc-fx .gr{display:flex;align-items:center;gap:10px;margin-top:8px;padding:12px;background:#0A0A0A;color:#EDEDEA;font:500 11px/1.4 'JetBrains Mono',monospace;letter-spacing:.04em}\
.oc-fx .gr svg{flex:none}\
.oc-ds{margin:8px 0 26px;color:#0A0A0A;font-family:'Archivo',sans-serif}\
.oc-ds .tt{display:flex;align-items:center;gap:10px;font:500 10.5px/1 'JetBrains Mono',monospace;letter-spacing:.16em;text-transform:uppercase;color:#7a7a77;margin-bottom:14px}\
.oc-ds .tt:before{content:'';width:18px;height:1px;background:currentColor}\
.oc-ds .ld{font:500 19px/1.32 'Archivo',sans-serif;font-stretch:108%;margin:0 0 14px;color:#0A0A0A}\
.oc-ds .ft{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:#e2e2df;border:1px solid #e2e2df;margin-bottom:14px}\
.oc-ds .ft div{background:#fff;padding:14px 12px;display:flex;flex-direction:column;gap:8px}\
.oc-ds .ft div:last-child:nth-child(odd){grid-column:span 2}\
.oc-ds .ft i{font:500 10px/1 'JetBrains Mono',monospace;font-style:normal;color:#9a9a97}\
.oc-ds .ft b{font:600 13px/1.3 'Archivo',sans-serif}\
.oc-ds .spx{border-top:1px solid #0A0A0A;margin-bottom:14px}\
.oc-ds .spx div{display:grid;grid-template-columns:110px 1fr;gap:10px;padding:11px 0;border-bottom:1px solid #e2e2df}\
.oc-ds .spx span{font:500 10px/1.4 'JetBrains Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:#7a7a77}\
.oc-ds .spx b{font:500 13.5px/1.4 'Archivo',sans-serif}\
.oc-ds .md{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}\
.oc-ds .md span{font:500 11.5px/1 'JetBrains Mono',monospace;padding:9px 11px;background:#0A0A0A;color:#EDEDEA}\
.oc-ds details{border-top:1px solid #e2e2df}\
.oc-ds details:last-child{border-bottom:1px solid #e2e2df}\
.oc-ds summary{list-style:none;display:flex;justify-content:space-between;align-items:center;padding:15px 0;cursor:pointer;font:700 13px/1.2 'Archivo',sans-serif;font-stretch:112%;letter-spacing:.06em;text-transform:uppercase}\
.oc-ds summary::-webkit-details-marker{display:none}\
.oc-ds summary svg{transition:transform .3s}\
.oc-ds details[open] summary svg{transform:rotate(45deg)}\
.oc-ds details p{font:400 14px/1.6 'Archivo',sans-serif;color:#3d3d3b;margin:0 0 12px}\
.oc-ds details p b,.oc-ds details p strong{color:#0A0A0A}\
.oc-ds .pp{font:400 14px/1.6 'Archivo',sans-serif;color:#3d3d3b;margin:0 0 12px}\
body.oc-dsok [data-store^=product-description] .user-content{display:none!important}\
body.oc-dsok [data-store^=product-description]>.font-weight-bold{display:none!important}\
.oc-px{background:#0A0A0A;padding:60px 20px;margin-top:30px;clear:both}\
.oc-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:22px}\
.oc-px .vv figure{aspect-ratio:9/15;overflow:hidden}\
.oc-px .cmb{margin-top:30px}\
.oc-px .cmb .gd{display:grid;grid-template-columns:1fr 1fr;gap:1px;margin-top:14px;background:var(--o-li);border:1px solid var(--o-li)}\
.oc-px .oc-be{margin-top:26px;border:1px solid var(--o-li)}\
.oc-cx{margin:12px 0 10px;clear:both;float:left;width:100%}\
.oc-cx .tt{font:700 14px/1 'Archivo',sans-serif;font-stretch:118%;letter-spacing:.06em;text-transform:uppercase;color:#0A0A0A}\
.oc-cx .s{font:400 11px/1.4 'JetBrains Mono',monospace;color:#7a7a77;margin-top:5px}\
.oc-cx a.it{display:grid;grid-template-columns:62px 1fr auto;gap:10px;align-items:center;margin-top:10px;border:1px solid #e2e2df;padding:6px;color:#0A0A0A!important;text-decoration:none!important}\
.oc-cx a.it img{width:62px;height:62px;object-fit:cover;background:#f2f2f2}\
.oc-cx a.it b{display:block;font:600 12.5px/1.2 'Archivo',sans-serif;text-transform:uppercase;letter-spacing:.03em}\
.oc-cx a.it span{display:block;font:400 10.5px/1.3 'JetBrains Mono',monospace;color:#7a7a77;margin-top:3px}\
.oc-cx a.it i{font-style:normal;font:700 13px/1 'Archivo',sans-serif}\
body .js-addtocart.btn-primary,body #related-products-notification .btn-primary,body .js-ajax-cart-submit{background:#0A0A0A!important;color:#EDEDEA!important;border:0!important;border-radius:0!important;box-shadow:none!important;font-family:'Archivo',sans-serif!important;font-stretch:112%!important;font-weight:600!important;letter-spacing:.16em!important;text-transform:uppercase!important;transition:background .3s!important}\
body #product_form .js-addtocart.btn-primary{height:56px!important;font-size:13px!important;background:linear-gradient(115deg,#1a1a1a,#0A0A0A 45%,#2a2a2a)!important}\
body .js-item-product .js-addtocart.btn-primary{font-size:10.5px!important;letter-spacing:.12em!important}\
.oc-intro{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;background:#0A0A0A;color:#EDEDEA;transition:opacity .8s,visibility .8s}\
.oc-intro.fuera{opacity:0;visibility:hidden}\
.oc-intro .w{text-align:center}\
.oc-intro b{display:block;font:300 56px/1 'Archivo',sans-serif;font-stretch:125%;letter-spacing:.5em;margin-right:-.5em;opacity:0;animation:ocIn 1.2s .15s forwards}\
.oc-intro i{display:block;height:1px;width:0;margin:22px auto 0;background:linear-gradient(90deg,transparent,#EDEDEA,transparent);animation:ocLn 1.4s .6s forwards}\
.oc-intro small{display:block;margin-top:18px;font:500 10.5px/1 'JetBrains Mono',monospace;letter-spacing:.3em;color:#8d8d8a;opacity:0;animation:ocIn 1s 1.1s forwards}\
@keyframes ocIn{from{opacity:0;letter-spacing:.9em}to{opacity:1}}\
@keyframes ocLn{to{width:220px}}\
@media(min-width:900px){\
.oc-home section{padding:120px 48px}\
.oc-hero .tx{left:48px;right:48px;bottom:50px}\
.oc-on .lay{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}\
.oc-on .stage{margin-top:0}\
.oc-ar .lay{grid-template-columns:1fr 1fr;gap:30px;align-items:start}\
.oc-ma .q{grid-template-columns:1fr 1fr 1fr}\
.oc-gr .gd{grid-template-columns:repeat(4,1fr)}\
.oc-lk .rl{margin:24px 0 0;padding:0}\
.oc-re .gd{grid-template-columns:2fr 1fr 1fr 1fr}\
.oc-re .gd>*:first-child{grid-column:auto;aspect-ratio:auto}\
.oc-ga .tx{padding:0 48px 70px}\
.oc-ga .pt{max-width:760px}\
.oc-br .lay{grid-template-columns:1fr 1fr;gap:48px;align-items:center}\
.oc-be .g{grid-template-columns:repeat(4,1fr)}\
.oc-be .g div:nth-child(2n){border-right:1px solid var(--o-li)}\
.oc-ig .g3{grid-template-columns:repeat(6,1fr)}\
.oc-ig .bt{width:auto}\
.oc-px{padding:100px 48px}\
.oc-px .vv{grid-template-columns:repeat(2,minmax(0,300px))}\
.oc-px .cmb .gd{grid-template-columns:repeat(4,1fr)}\
.oc-cb .in{padding:50px 40px 30px}\
}\
body.template-home .js-home-sections-container{display:none!important}\
";
  var st = document.createElement('style'); st.id = 'oc-css'; st.textContent = css; document.head.appendChild(st);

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

  // ---------- catálogo en vivo ----------
  var catalogo = null;
  function traer() {
    if (catalogo) return catalogo;
    catalogo = fetch('/productos/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), out = {};
      $$('.js-item-product', doc).forEach(function (it) {
        var a = $('a[href*="/productos/"]', it); if (!a) return;
        var u = new URL(a.getAttribute('href'), location.href).pathname, v = {};
        try { v = JSON.parse(it.getAttribute('data-variants'))[0] || {}; } catch (e) {}
        var n = $('.js-item-name', it);
        out[u] = { url: u, nombre: n ? n.textContent.trim() : '', img: v.image_url ? 'https:' + v.image_url.replace(/-1024-1024\./, '-640-0.') : '', precio: v.price_number || 0, antes: v.compare_at_price_number || 0, transf: v.price_with_payment_discount_short || '', hay: v.available !== false && v.stock !== 0 };
      });
      return out;
    }).catch(function () { return {}; });
    return catalogo;
  }
  function dato(cat, u, base) { var x = cat[u] || {}; return { img: x.img || '', precio: x.precio || base || 0, antes: x.antes || 0, transf: x.transf || '', hay: x.hay !== false, nombre: x.nombre || '' }; }
  function tarjeta(cat, u, nom, sub) {
    var x = dato(cat, u);
    var bd = !x.hay ? '<span class="bd ag">sin stock</span>' : x.antes > x.precio ? '<span class="bd">' + Math.round((1 - x.precio / x.antes) * 100) + '% off</span>' : '';
    return '<a class="oc-pc" href="' + u + '"><span class="im">' + (x.img ? '<img loading="lazy" src="' + x.img + '" alt="">' : '') + bd + '</span><span class="tx"><b>' + esc(nom) + '</b><small>' + esc(sub) + '</small>' +
      '<span class="pr">' + plata(x.precio) + (x.antes > x.precio ? '<s>' + plata(x.antes) + '</s>' : '') + '</span><span class="cu">3 × ' + plata(x.precio / 3) + ' sin interés</span></span></a>';
  }
  function todas() {
    var L = [];
    ['one', 'crucifix', 'cuban', 'cross', 'rope', 'crossb'].forEach(function (k) { L.push({ u: P[k].u, n: P[k].n, s: P[k].d, t: k === 'one' ? 'relojes' : /b$|rope/.test(k) ? 'pulseras' : 'cadenas' }); });
    SETS.forEach(function (s) { L.push({ u: s.u, n: s.n, s: s.i.map(function (k) { return P[k].n; }).join(' + '), t: 'sets' }); });
    return L;
  }

  // ---------- secciones ----------
  var HOT = [
    { x: 36, y: 25, t: 'caja', b: 'Acero 316L · 40 mm', s: 'La caja es de acero inoxidable 316L: no se oxida ni pierde color.' },
    { x: 50, y: 37, t: 'cristal', b: 'Zafiro', s: 'Cristal de zafiro resistente a rayones.' },
    { x: 71, y: 35, t: 'movimiento', b: 'Cuarzo japonés Miyota', s: 'Maquinaria japonesa, precisa y para todos los días.' },
    { x: 50, y: 62, t: 'malla', b: 'Eslabones macizos', s: 'Malla de acero 316, 25 mm en la caja y 18 mm en el cierre. Se ajusta en cualquier relojería.' },
    { x: 31, y: 47, t: 'agua', b: '5 ATM', s: 'Apto para uso diario, salpicaduras y lluvia. No para nadar.' }
  ];
  function reloj(sec, cat) {
    var stg = $('.stage', sec), inf = $('.info', stg);
    HOT.forEach(function (p, i) { var b = h('<button type="button" class="hs" style="left:' + p.x + '%;top:' + p.y + '%" aria-label="' + p.t + '">' + ICO.mas + '</button>'); b.addEventListener('click', function () { elegir(i); auto = false; }); stg.appendChild(b); });
    var auto = true, cur = 0;
    function elegir(i) { cur = i; $$('.hs', stg).forEach(function (b, j) { b.classList.toggle('on', i === j); }); var p = HOT[i]; inf.innerHTML = '<small>' + String(i + 1).padStart(2, '0') + ' / ' + p.t + '</small><b>' + p.b + '</b><span>' + p.s + '</span>'; }
    elegir(0);
    setInterval(function () { if (auto && stg.getBoundingClientRect().top < innerHeight && stg.getBoundingClientRect().bottom > 0) elegir((cur + 1) % HOT.length); }, 3200);
    var x = dato(cat, P.one.u, P.one.p);
    $('.buy .pr', sec).innerHTML = (x.antes > x.precio ? '<s>' + plata(x.antes) + '</s>' : '') + plata(x.precio) + '<small>3 cuotas sin interés de ' + plata(x.precio / 3) + (x.transf ? ' · ' + x.transf.replace(/,00$/, '') + ' con transferencia' : '') + '</small>';
  }
  function armador(sec, cat) {
    var sel = { c: 'crucifix', b: 'rope' };
    var cs = ['crucifix', 'cuban', 'cross'], bs = ['rope', 'crossb'];
    function boton(k, g) { return '<button type="button" data-g="' + g + '" data-k="' + k + '"><b>' + P[k].n.replace(/ (Chain|Bracelet)$/, '') + '</b><span>' + P[k].s[1][0] + ' · ' + P[k].s[0][0] + '</span></button>'; }
    $('.ops.c1', sec).innerHTML = cs.map(function (k) { return boton(k, 'c'); }).join('');
    $('.ops.b2', sec).innerHTML = bs.map(function (k) { return boton(k, 'b'); }).join('');
    function pintar() {
      $$('.ops button', sec).forEach(function (b) { b.classList.toggle('on', sel[b.getAttribute('data-g')] === b.getAttribute('data-k')); });
      var ci = $('.vis .c', sec), bi = $('.vis .b', sec);
      [[ci, sel.c], [bi, sel.b]].forEach(function (q) { var nuevo = M + P[q[1]].f + '.jpg'; if (q[0].getAttribute('src') !== nuevo) { q[0].style.opacity = 0; q[0].style.transform = 'translateY(14px)'; setTimeout(function () { q[0].src = nuevo; q[0].style.opacity = 1; q[0].style.transform = 'none'; }, 260); } });
      var a = dato(cat, P[sel.c].u, P[sel.c].p), b = dato(cat, P[sel.b].u, P[sel.b].p), suma = a.precio + b.precio, set = null;
      SETS.forEach(function (s) { if (s.i.length === 2 && s.i.indexOf(sel.c) >= 0 && s.i.indexOf(sel.b) >= 0) set = s; });
      var r = $('.res', sec);
      if (set) {
        var x = dato(cat, set.u, set.p), ah = suma - x.precio;
        $('.vis .tag', sec).textContent = set.n;
        r.innerHTML = '<div class="nm">' + set.n.replace('SET ', 'SET <em>') + '</em></div><div class="it">' + P[sel.c].n + ' + ' + P[sel.b].n + '</div>' +
          '<div class="row"><span>por separado</span><s>' + plata(suma) + '</s></div><div class="row"><span>en set</span><b>' + plata(x.precio) + '</b></div>' +
          (ah > 0 ? '<div class="ah">Ahorrás ' + plata(ah) + ' llevándolo en set. 3 cuotas de ' + plata(x.precio / 3) + ' sin interés.</div>' : '') +
          (x.hay ? '' : '<div class="ah">Este set está sin stock por ahora.</div>') + '<a class="bt ac" href="' + set.u + '">ver ' + set.n.toLowerCase() + ' ' + ICO.fl + '</a>';
      } else {
        var c = dato(cat, '/productos/set-complete/', 119900);
        $('.vis .tag', sec).textContent = 'tu combinación';
        r.innerHTML = '<div class="nm">tu <em>combinación</em></div><div class="it">' + P[sel.c].n + ' + ' + P[sel.b].n + '</div>' +
          '<div class="row"><span>total</span><b>' + plata(suma) + '</b></div><div class="ah">3 cuotas de ' + plata(suma / 3) + ' sin interés. Si querés las cuatro piezas, el SET COMPLETE sale ' + plata(c.precio) + '.</div>' +
          '<a class="bt ac" href="' + P[sel.c].u + '">ver ' + P[sel.c].n.toLowerCase() + ' ' + ICO.fl + '</a>';
      }
    }
    sec.addEventListener('click', function (e) { var b = e.target.closest('.ops button'); if (!b) return; sel[b.getAttribute('data-g')] = b.getAttribute('data-k'); pintar(); });
    $('.vis .c', sec).src = M + P[sel.c].f + '.jpg'; $('.vis .b', sec).src = M + P[sel.b].f + '.jpg';
    pintar();
  }
  function grilla(sec, cat) {
    var L = todas(), ch = $('.ch', sec), gd = $('.gd', sec);
    var tabs = ['todo', 'relojes', 'cadenas', 'pulseras', 'sets'];
    ch.innerHTML = tabs.map(function (t, i) { return '<button type="button" data-t="' + t + '"' + (i ? '' : ' class="on"') + '>' + t + '</button>'; }).join('');
    function pintar(t) { gd.innerHTML = L.filter(function (x) { return t === 'todo' || x.t === t; }).map(function (x) { return tarjeta(cat, x.u, x.n, x.s); }).join(''); }
    ch.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; $$('button', ch).forEach(function (q) { q.classList.toggle('on', q === b); }); pintar(b.getAttribute('data-t')); });
    pintar('todo');
  }

  var BENEF = '<div>' + ICO.tarj + '<b>3 cuotas sin interés</b><span>Y 10% off pagando con transferencia.</span></div>' +
    '<div>' + ICO.camion + '<b>envío gratis</b><span>Superando los $55.000, a todo el país.</span></div>' +
    '<div>' + ICO.escudo + '<b>garantía de por vida</b><span>Contra oxidación, decoloración y defectos de fabricación.</span></div>' +
    '<div>' + ICO.gota + '<b>acero 316L</b><span>Mar, pileta, ducha, calor y sudor.</span></div>';

  function portada() {
    var ref = $('.js-home-sections-container');
    if (!ref || $('.oc-home')) return;
    var tk = '<span>keep it essential</span><span>acero 316L</span><span>3 cuotas sin interés</span><span>envío gratis desde $55.000</span><span>10% off transferencia</span><span>garantía de por vida</span>';
    var home = h('<div class="oc oc-home">' +
      '<section class="oc-hero">' + vid('v01', 'autoplay') +
        '<div class="tx"><span class="lb">OCCO · diseñado en Buenos Aires</span><h1>keep it<br><em>essential.</em></h1>' +
        '<p>Joyería masculina minimalista en acero 316L. Sin logos visibles, sin excesos.</p>' +
        '<div class="bts"><a class="bt ac" href="#oc-on">OCCO ONE</a><a class="bt ln" href="#oc-ar">armá tu combinación</a></div></div></section>' +
      '<section class="oc-tk"><div class="w">' + tk + tk + tk + '</div></section>' +
      '<section class="oc-on" id="oc-on"><div class="oc-in lay"><div class="stage rv"><div class="wt">' + img('f26') + '</div><div class="info"></div></div>' +
        '<div><span class="lb rv">edición 01 · relojes</span><h2 class="rv">OCCO <em>ONE</em></h2><p class="ld rv">Acero 316L, cristal de zafiro y maquinaria japonesa. Lo esencial, en tu muñeca. Tocá los puntos para ver cada detalle.</p>' +
        '<div class="sp rv"><div><b>40 mm</b><span>caja</span></div><div><b>5 ATM</b><span>resistencia</span></div><div><b>2 años</b><span>garantía</span></div></div>' +
        '<div class="buy rv"><div class="pr"></div><a class="bt bl" href="' + P.one.u + '">comprar ' + ICO.fl + '</a></div>' +
        '<div class="vv rv"><div>' + vid('v02') + '</div><div>' + img('f28') + '</div><div>' + vid('v03') + '</div></div></div></div></section>' +
      '<section class="oc-ar" id="oc-ar"><div class="oc-in"><span class="lb rv">sets · 20% off</span><h2 class="rv">armá tu<br><em>combinación.</em></h2>' +
        '<p class="ld rv">Elegí una cadena y una pulsera. Si tu combinación existe como set, te mostramos cuánto ahorrás.</p>' +
        '<div class="lay"><div class="vis rv"><img class="c" alt=""><img class="b" alt=""><span class="tag"></span></div>' +
        '<div class="gp rv"><small>01 · cadena</small><div class="ops c1"></div><small>02 · pulsera</small><div class="ops b2"></div><div class="res"></div></div></div></div></section>' +
      '<section class="oc-gr"><div class="oc-in"><span class="lb rv">catálogo</span><h2 class="rv">poder en<br><em>lo simple.</em></h2><div class="ch rv"></div><div class="gd rv"></div></div></section>' +
      '<section class="oc-ma"><div class="oc-in"><span class="lb rv">material</span><h2 class="rv">316L, no<br><em>"quirúrgico".</em></h2>' +
        '<p class="ld rv">Muchas marcas llaman acero quirúrgico al 304, un material más económico que puede oxidarse con el sudor. OCCO usa 316L exclusivamente, el mismo estándar de instrumental médico e implantes.</p>' +
        '<div class="tb rv"><div class="r h"><span></span><span>316L · OCCO</span><span>304</span></div>' +
          '<div class="r"><span>molibdeno</span><span>Sí, más resistente a la corrosión</span><span>No</span></div>' +
          '<div class="r"><span>sudor y piel</span><span>No se oxida ni mancha la piel</span><span>Puede oxidarse</span></div>' +
          '<div class="r"><span>color</span><span>No se decolora</span><span>—</span></div>' +
          '<div class="r"><span>resistencia</span><span>Permanente, no es un recubrimiento</span><span>—</span></div>' +
          '<div class="r"><span>uso</span><span>Instrumental médico e implantes</span><span>Material más económico</span></div></div>' +
        '<div class="q rv"><figure>' + img('f11') + '</figure><figure>' + img('f14') + '</figure><figure>' + img('f09') + '</figure></div>' +
        '<blockquote class="rv">Resistente al agua, sudor y calor. Sin mantenimiento. Sin excusas.</blockquote></div></section>' +
      '<section class="oc-es"><div class="oc-in"><span class="lb rv">medidas</span><h2 class="rv">elegí tu<br><em>espesor.</em></h2><p class="ld rv">Todas las cadenas miden 50 cm y las pulseras 18 cm, con 2,4 cm regulables.</p><div class="rows rv">' +
        ['crucifix', 'cross', 'cuban'].map(function (k) { return '<a class="rw" href="' + P[k].u + '"><span class="ln"><i style="height:' + (P[k].mm * 2.2) + 'px"></i></span><span><b>' + P[k].n + '</b><span>' + P[k].s.map(function (s) { return s[0] + ' ' + s[1]; }).join(' · ') + '</span></span><em>' + P[k].mm + ' mm</em></a>'; }).join('') +
        ['crossb', 'rope'].map(function (k) { return '<a class="rw" href="' + P[k].u + '"><span class="ln"><i style="height:' + (P[k].mm * 2.2) + 'px;width:34px"></i></span><span><b>' + P[k].n + '</b><span>' + P[k].s.map(function (s) { return s[0] + ' ' + s[1]; }).join(' · ') + '</span></span><em>' + P[k].mm + ' mm</em></a>'; }).join('') +
        '</div></div></section>' +
      '<section class="oc-lk"><div class="oc-in"><span class="lb rv">lookbook</span><h2 class="rv">para el<br><em>día a día.</em></h2><div class="rl rv">' +
        [['f15', 'cross chain'], ['f04', 'crucifix chain'], ['f22', 'cuban chain'], ['f05', 'crucifix chain'], ['f13', 'cross chain'], ['f23', 'set daily'], ['f03', 'cross chain'], ['f08', 'rope bracelet'], ['f20', 'OCCO ONE'], ['f01', 'occo.ar']].map(function (q) { return '<figure>' + img(q[0]) + '<small>' + q[1] + '</small></figure>'; }).join('') + '</div></div></section>' +
      '<section class="oc-re"><div class="oc-in"><span class="lb rv">@occo.ar</span><h2 class="rv">un reloj que<br><em>va con todo.</em></h2><div class="gd rv">' +
        '<div>' + vid('v05') + '<small>OCCO ONE</small></div><div>' + vid('v06') + '<small>styling</small></div><div>' + vid('v07') + '<small>packaging</small></div><div>' + vid('v10') + '<small>rope bracelet</small></div></div></div></section>' +
      '<section class="oc-ga">' + vid('v09') + '<div class="tx"><span class="lb">garantía</span><h2 class="rv">de por<br><em>vida.</em></h2>' +
        '<p class="ld rv">Si tu pieza presenta oxidación, decoloración o un defecto de fabricación en condiciones normales de uso, la reponemos sin costo.</p>' +
        '<div class="pt rv"><div><b>oxidación</b><span>no se oxida</span></div><div><b>decoloración</b><span>no pierde color</span></div><div><b>fabricación</b><span>la reponemos sin costo</span></div></div></div></section>' +
      '<section class="oc-br"><div class="oc-in"><span class="lb rv">nosotros</span><div class="lay"><div class="ph rv"><div>' + vid('v08') + '</div><div>' + img('f16') + '</div><div>' + img('f25') + '</div></div>' +
        '<div class="rv"><h2>hecho<br><em>para durar.</em></h2><p class="ld" style="margin-bottom:18px">OCCO nació de una idea simple: que el hombre que cuida su imagen merece joyería a la altura.</p>' +
        '<p class="big">Cada pieza está pensada para el hombre que no necesita que su joyería grite. <b>Solo que se note.</b></p><a class="bt ln" style="margin-top:22px" href="/brand/">nuestra historia ' + ICO.fl + '</a></div></div></div></section>' +
      '<section class="oc-be"><div class="g">' + BENEF + '</div></section>' +
      '<section class="oc-ig"><div class="oc-in"><span class="lb rv">instagram</span><h2 class="rv">seguinos en<br><em>@occo.ar</em></h2><div class="g3 rv">' +
        ['f02', 'f10', 'f17', 'f21', 'f24', 'f07'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener">' + img(f) + '</a>'; }).join('') + '</div>' +
        '<a class="bt ln rv" href="' + IG + '" target="_blank" rel="noopener">somos 2,6 mil · seguinos</a></div></section>' +
      '<section class="oc-fin">' + vid('v04') + '<div class="tx"><div class="lg rv">OCCO</div><h2 class="rv">keep it<br><em>essential.</em></h2>' +
        '<p class="ld rv">Escribinos y te ayudamos a elegir tu pieza o tu medida.</p><a class="bt wa rv" href="' + wa('Hola OCCO! Quería hacer una consulta.') + '" target="_blank" rel="noopener">' + ICO.wa + ' escribinos</a></div></section>' +
    '</div>');
    ref.parentNode.insertBefore(home, ref);
    traer().then(function (cat) { reloj($('.oc-on', home), cat); armador($('.oc-ar', home), cat); grilla($('.oc-gr', home), cat); });
    revelar(home); videosVisibles(home);
  }

  // ---------- categorías ----------
  var CATS = { relojes: ['relojes', 'Acero 316L, cristal de zafiro y maquinaria japonesa.', 'v02'], sets: ['sets', 'Piezas pensadas para complementarse, con 20% off.', 'v07'], cadenas: ['cadenas', '50 cm + 2,4 cm regulables. En 1, 2 y 3 mm.', 'v08'], pulseras: ['pulseras', '18 cm + 2,4 cm regulables. Para el gimnasio y el día a día.', 'v10'], productos: ['catálogo', 'Joyería masculina minimalista en acero 316L.', 'v06'] };
  function categoria() {
    var tb = $('.js-product-table'); if (!tb || $('.oc-cb')) return;
    var slug = (location.pathname.split('/').filter(Boolean)[0] || 'productos'), C = CATS[slug] || CATS.productos;
    var hd = $('h1') && $('h1').closest('section, .container, div');
    var b = h('<div class="oc oc-cb"><figure>' + vid(C[2], 'autoplay') + '</figure><div class="in"><span class="lb">OCCO · ' + C[0] + '</span><b class="n">' + C[0] + '</b><span class="s">' + C[1] + '</span>' +
      '<div class="ch">' + ['productos', 'relojes', 'cadenas', 'pulseras', 'sets'].map(function (s) { return '<a href="/' + s + '/"' + (s === slug ? ' class="on"' : '') + '>' + (s === 'productos' ? 'todo' : s) + '</a>'; }).join('') + '</div></div></div>');
    var bn = $('[data-store="category-banner"]');
    if (bn) { bn.parentNode.insertBefore(b, bn); bn.style.display = 'none'; } else tb.parentNode.insertBefore(b, tb);
    videosVisibles(b);
  }

  // ---------- descripción ----------
  function descripcion() {
    var uc = $('[data-store^="product-description"] .user-content'); if (!uc || $('.oc-ds')) return;
    var box = uc.firstElementChild && uc.firstElementChild.tagName === 'DIV' && uc.children.length === 1 ? uc.firstElementChild : uc;
    var it = [];
    function limpio(s) { var d = document.createElement('div'); d.innerHTML = s; return d.textContent.replace(/\s+/g, ' ').trim(); }
    $$(':scope > *', box).forEach(function (el) {
      var tg = el.tagName;
      if (tg === 'HR') return;
      if (tg === 'UL' || tg === 'OL') { $$('li', el).forEach(function (li) { var t = li.textContent.replace(/\s+/g, ' ').trim(); if (t) it.push({ t: 'li', x: t }); }); return; }
      el.innerHTML.split(/<br\s*\/?>/i).forEach(function (pz) {
        var t = limpio(pz); if (!t) return;
        var st = (pz.match(/<strong>([\s\S]*?)<\/strong>/i) || [])[1];
        if (/^[•·\-]/.test(t)) { it.push({ t: 'li', x: t.replace(/^[•·\-]\s*/, '') }); return; }
        var m = t.match(/^(Medidas|Cuidados|Incluye)\s*:\s*(.*)$/i);
        if (m) { it.push({ t: 'h', x: m[1] }); if (m[2]) it.push({ t: 'p', x: m[2], html: esc(m[2]) }); return; }
        if ((st && limpio(st) === t) || (t.length < 40 && /:$/.test(t))) { it.push({ t: 'h', x: t.replace(/:$/, '') }); return; }
        it.push({ t: 'p', x: t, html: pz.replace(/<(?!\/?(strong|b)\b)[^>]+>/gi, '').trim() });
      });
    });
    var secs = [{ h: '', li: [], p: [] }];
    it.forEach(function (q) { if (q.t === 'h') secs.push({ h: q.x, li: [], p: [] }); else secs[secs.length - 1][q.t].push(q); });
    var nombre = ($('.js-product-name') || {}).textContent || '';
    var out = '<div class="oc-ds"><div class="tt">la pieza</div>', acc = '';
    secs.forEach(function (s, si) {
      if (!s.h && !s.li.length && !s.p.length) return;
      var H = s.h.toLowerCase(), esNombre = s.h && nombre.toLowerCase().indexOf(H) >= 0;
            if (/^medida/.test(H)) {
        var chips = s.li.map(function (l) { return l.x; }).concat(s.p.length ? s.p[0].x.split(/\.\s+/) : []).filter(function (x) { return x.trim(); });
        out += '<div class="tt">medidas</div><div class="md">' + chips.map(function (c) { return '<span>' + esc(c.replace(/\.$/, '')) + '</span>'; }).join('') + '</div>';
        return;
      }
      if (!s.h || esNombre || /^incluye/.test(H)) {
        if (/^incluye/.test(H)) out += '<div class="tt">incluye</div>';
        s.p.forEach(function (p, i) { out += (i === 0 && !s.h ? '<p class="ld">' : '<p class="pp">') + p.html + '</p>'; });
        var kv = s.li.filter(function (l) { return /^[^:]{2,28}:/.test(l.x); }), rest = s.li.filter(function (l) { return !/^[^:]{2,28}:/.test(l.x); });
        if (kv.length < 2) { kv = []; rest = s.li; }
        if (kv.length) out += '<div class="spx">' + kv.map(function (l) { var k = l.x.indexOf(':'); return '<div><span>' + esc(l.x.slice(0, k)) + '</span><b>' + esc(l.x.slice(k + 1).trim()) + '</b></div>'; }).join('') + '</div>';
        if (rest.length) out += '<div class="ft">' + rest.map(function (l, i) { return '<div><i>' + String(i + 1).padStart(2, '0') + '</i><b>' + esc(l.x) + '</b></div>'; }).join('') + '</div>';
        return;
      }
      acc += '<details' + (/garant/.test(H) && acc.indexOf('<details') < 0 ? ' open' : '') + '><summary>' + esc(s.h.replace(/[¿?"]/g, '')) + ICO.mas + '</summary>' + s.p.map(function (p) { return '<p>' + p.html + '</p>'; }).join('') +
        (s.li.length ? '<p>' + s.li.map(function (l) { return esc(l.x); }).join('<br>') + '</p>' : '') + '</details>';
    });
    out += acc + '</div>';
    uc.parentNode.insertBefore(h(out), uc);
    body.classList.add('oc-dsok');
  }

  // ---------- ficha ----------
  function ficha() {
    var nm = $('.js-product-name'), form = $('#product_form');
    if (!nm || !form || $('.oc-px')) return;
    var nombre = nm.textContent.trim(), k = deRuta(location.pathname), set = setDeRuta(location.pathname);
    var ms = k && P[k].s ? P[k].s : k === 'one' ? [['40 mm', 'caja'], ['zafiro', 'cristal'], ['5 ATM', 'resistencia']] : set ? [[String(set.i.length), 'piezas'], ['20%', 'off en set'], ['316L', 'acero']] : null;
    if (!$('.oc-fx')) {
      var pd = $('#price_display') || $('.js-price-display'), sinPrecio = !pd || !/\d/.test(pd.textContent);
      form.insertAdjacentElement('afterend', h('<div class="oc oc-fx">' + (sinPrecio ? '<a class="wab" href="' + wa('Hola OCCO! Quería consultar el precio de este producto: ' + nombre + '\n' + location.origin + location.pathname) + '" target="_blank" rel="noopener">' + ICO.wa + ' consultar precio por whatsapp</a>' : '') +
        (ms ? '<div class="ms">' + ms.map(function (s) { return '<div><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('') + '</div>' : '') +
        '<div class="gr">' + ICO.escudo + (k === 'one' ? 'Garantía de 2 años contra defectos de fabricación.' : 'Garantía de por vida contra oxidación y decoloración.') + '</div></div>'));
    }
    descripcion();
    var vids = k === 'one' ? ['v04', 'v05'] : /b$|rope/.test(k) ? ['v10', 'v09'] : set ? ['v07', 'v09'] : ['v08', 'v06'];
    var otras = k === 'one' ? ['/productos/set-complete/', '/productos/cuban-chain/', '/productos/bracelet/', '/productos/set-onyx/'] : set ? ['/productos/occo-one-reloj/'].concat(SETS.filter(function (s) { return s !== set; }).map(function (s) { return s.u; })) : ['/productos/occo-one-reloj/'].concat(SETS.filter(function (s) { return s.i.indexOf(k) >= 0; }).map(function (s) { return s.u; })).concat(['/productos/set-complete/', '/productos/bracelet/', '/productos/crucifix-chain/']);
    otras = otras.filter(function (u, i, a) { return a.indexOf(u) === i && u !== location.pathname.replace(/\/?$/, '/'); }).slice(0, 4);
    var nomDe = {}; todas().forEach(function (x) { nomDe[x.u] = x; });
    var bloque = h('<section class="oc oc-px"><div class="oc-in"><span class="lb rv">OCCO · ' + esc(k ? P[k].n : set ? set.n : nombre) + '</span><h2 class="rv">keep it<br><em>essential.</em></h2>' +
      '<div class="vv rv">' + vids.map(function (v) { return '<figure>' + vid(v) + '</figure>'; }).join('') + '</div>' +
      '<div class="oc-be rv"><div class="g">' + BENEF + '</div></div>' +
      '<div class="cmb rv"><span class="lb">combinalo con</span><div class="gd"></div></div></div></section>');
    var ref = $('#related-products') || $('[data-store="related-products"]');
    if (ref && ref.parentNode) ref.parentNode.insertBefore(bloque, ref); else { var f = $('[data-store=footer]') || $('footer'); f.parentNode.insertBefore(bloque, f); }
    traer().then(function (cat) { $('.cmb .gd', bloque).innerHTML = otras.map(function (u) { var x = nomDe[u]; return x ? tarjeta(cat, u, x.n, x.s) : ''; }).join(''); });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent.replace(/\D/g, ''), 10) || 0 : 0; }
  function sugerencias() {
    var lista = $('.js-ajax-cart-list'); if (!lista) return;
    if (!cantidad()) { quitar($('.oc-cx')); return; }
    if ($('.oc-cx')) return;
    var txt = lista.textContent.toLowerCase();
    var cand = [['/productos/occo-one-reloj/', 'OCCO ONE', 'Acero 316L · zafiro · Miyota', 'occo one'], ['/productos/bracelet/', 'Rope Bracelet', '18 cm + 2,4 · 3 mm', 'rope'], ['/productos/set-complete/', 'Set Complete', '4 piezas · 20% off', 'complete'], ['/productos/crucifix-chain/', 'Crucifix Chain', '50 cm + 2,4 · 1 mm', 'crucifix']];
    var faltan = cand.filter(function (c) { return txt.indexOf(c[3]) < 0; }).slice(0, 2);
    if (!faltan.length) return;
    var cx = h('<div class="oc-cx"><div class="tt">completá tu look</div><div class="s">Todas las piezas con garantía de por vida.</div><div class="gr"></div></div>');
    lista.insertAdjacentElement('afterend', cx);
    traer().then(function (cat) { $('.gr', cx).innerHTML = faltan.map(function (c) { var x = dato(cat, c[0]); return '<a class="it" href="' + c[0] + '"><img src="' + x.img + '" alt="" loading="lazy"><span><b>' + c[1] + '</b><span>' + c[2] + '</span></span><i>' + plata(x.precio) + '</i></a>'; }).join(''); });
  }
  function carrito() {
    var w = $('.js-cart-widget-amount');
    if (w && 'MutationObserver' in window) new MutationObserver(function () { setTimeout(sugerencias, 700); }).observe(w, { childList: true, characterData: true, subtree: true });
    sugerencias(); setInterval(sugerencias, 2000);
  }

  // ---------- comunes ----------
  function intro() {
    var ss; try { ss = window.sessionStorage; } catch (e) { return; }
    if (T !== 'home' || ss.getItem('ocIntro')) return;
    ss.setItem('ocIntro', '1');
    var el = h('<div class="oc-intro"><div class="w"><b>OCCO</b><i></i><small>KEEP IT ESSENTIAL</small></div></div>');
    body.appendChild(el);
    setTimeout(function () { el.classList.add('fuera'); setTimeout(function () { quitar(el); }, 900); }, 2700);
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
    try { document.dispatchEvent(new Event('nvx-listo')); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
