/* Nevux · aurum. (aurumarg.com · Tiendanube, Rio)
   Estilo "Ritual diario": hueso, cacao y los colores de cada fórmula. Instrument Serif + Geist.
   Elegí tu objetivo, fórmulas abiertas, armá tu ritual con 20% off, recetas made with aurum, comunidad.
   Videos y fotos de @aurum.supps; datos de la tienda. */
(function () {
  if (window.__nvxAurum) return;
  window.__nvxAurum = 1;

  var M = 'https://nevux.ar/clientes/aurum/';
  var WA = '5491176633220';
  var IG = 'https://www.instagram.com/aurum.supps/';
  var GRATIS = 100000;
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var LINEAS = [
    { k: 'greens', n: 'greens & superfoods', c: '#E9A2B5', t: '#3a1f27', r: '/greens-superfoods/', p: 56000,
      s: [['5', 'vitaminas'], ['3', 'pre y probióticos'], ['+15', 'extractos vegetales']],
      d: 'Cuando la energía baja y la digestión no acompaña, los pequeños hábitos tienen gran impacto y hacen la diferencia.',
      b: ['Aporta energía sostenida', 'Refuerza el aporte de micronutrientes', 'Mejora la digestión y el equilibrio intestinal'],
      v: [['/productos/greens-superfoods1/', 'frutos rojos', '#B8324A'], ['/productos/greens-superfoods2/', 'mango + maracuyá', '#F0A630']] },
    { k: 'hydration', n: 'hydration complex', c: '#F2B33A', t: '#3b2608', r: '/hydration-complex/', p: 50000,
      s: [['4', 'electrolitos'], ['2 g', 'l-glutamina'], ['6', 'vitaminas']],
      d: 'Cuando transpirás, no solo perdés agua: también perdés minerales esenciales para mantener tu hidratación y rendimiento.',
      b: ['Repone los minerales que perdés al transpirar', 'Hidratación y recuperación'],
      v: [['/productos/hydration-complex1/', 'frambuesa', '#C8323F'], ['/productos/hydration-complex2/', 'maracuyá', '#F2B33A']] },
    { k: 'creatine', n: 'creatine monohydrate', c: '#CFCBC2', t: '#2A211B', r: '/creatine/', p: 30000,
      s: [['5 g', 'creatina por porción']],
      d: 'Lo esencial para la fuerza y el rendimiento. Una sola fórmula, sin vueltas.',
      b: ['Fuerza y rendimiento', 'Sin sabor'],
      v: [['/productos/creatine-monohydrate1/', 'sin sabor', '#B9B4AA']] },
    { k: 'npb', n: 'natural protein blend', c: '#6B5443', t: '#F4F0E9', r: '/protein/natural-protein-blend/', p: 80000,
      s: [['24 g', 'proteína'], ['3', 'fuentes complementarias'], ['9', 'aminoácidos esenciales']],
      d: 'Tres fuentes de proteína con absorción complementaria, pensadas para la recuperación muscular y la saciedad.',
      b: ['Recuperación muscular', 'Saciedad y regeneración', 'Soporte digestivo'],
      v: [['/productos/natural-protein-blend1/', 'chocolate', '#4A3427'], ['/productos/natural-protein-blend2/', 'vainilla', '#E8DCC2']] },
    { k: 'pbp', n: 'plant-based protein', c: '#C9BC9A', t: '#2A211B', r: '/protein/plant-based-protein/', p: 60000,
      s: [['22 g', 'proteína'], ['3', 'fuentes vegetales']],
      d: 'Recuperación muscular a base de plantas, con tres fuentes vegetales complementarias.',
      b: ['Recuperación muscular', 'Tres fuentes de proteína vegetal', 'A base de plantas'],
      v: [['/productos/plant-based-protein1/', 'chocolate', '#4A3427'], ['/productos/plant-based-protein2/', 'vainilla', '#E8DCC2']] }
  ];
  var OBJ = [
    { n: 'energía & digestión', f: 'f05', l: ['greens'], t: 'Para cuando la energía baja y la digestión no acompaña.' },
    { n: 'saciedad & regeneración muscular', f: 'f06', l: ['npb', 'pbp'], t: 'Proteína completa para recuperarte y llegar mejor a la próxima comida.' },
    { n: 'hidratación & recuperación', f: 'f07', l: ['hydration'], t: 'Electrolitos, vitaminas y glutamina para reponer lo que perdés.' },
    { n: 'fuerza & rendimiento', f: 'f08', l: ['creatine'], t: 'La base de cualquier rutina de fuerza.' }
  ];
  function linea(k) { for (var i = 0; i < LINEAS.length; i++) if (LINEAS[i].k === k) return LINEAS[i]; }
  function lineaDeRuta(r) { for (var i = 0; i < LINEAS.length; i++) { var L = LINEAS[i]; if (r.indexOf(L.r) === 0) return L; for (var j = 0; j < L.v.length; j++) if (r.indexOf(L.v[j][0]) === 0) return L; } return null; }

  var ICO = {
    wa: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>',
    fl: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    ok: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m5 12 4.5 4.5L19 7"/></svg>',
    hoja: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M20 4C10 4 4 9 4 16c0 2 .5 3 1 4 1-6 5-9 10-10-4 2-7 5-8 10 9 0 13-7 13-16Z"/></svg>',
    caja: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4"><path d="m3 7 9-4 9 4-9 4zM3 7v10l9 4 9-4V7M12 11v10"/></svg>',
    ciclo: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4"/></svg>',
    tarj: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19M6 15h4"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600;700&display=swap');\
:root{--a-hu:#F4F0E9;--a-h2:#EAE3D8;--a-ca:#2A211B;--a-c2:#4A3A2F;--a-mu:#8a7d70;--a-ro:#E9A2B5;--a-am:#F2B33A;--a-li:rgba(42,33,27,.12);--a-s:'Instrument Serif',Georgia,serif;--a-g:'Geist',system-ui,sans-serif}\
.au,.au *{box-sizing:border-box}\
.au{font-family:var(--a-g);color:var(--a-ca);-webkit-font-smoothing:antialiased}\
.au img,.au video{display:block;max-width:100%}\
.au figure{margin:0}\
.au video{width:100%;height:100%;object-fit:cover;background:#d9d0c3}\
.au a{color:inherit;text-decoration:none}\
.au .vo{display:inline-flex;align-items:center;gap:8px;font:500 11px/1 var(--a-g);letter-spacing:.22em;text-transform:lowercase;color:var(--a-mu)}\
.au .vo b{font-weight:700;color:var(--a-ca);letter-spacing:0}\
.au h2{font:400 clamp(44px,12.5vw,96px)/.92 var(--a-s);letter-spacing:-.02em;margin:12px 0 0}\
.au h2 i{font-style:italic;color:var(--a-c2)}\
.au p.ld{font:400 15.5px/1.6 var(--a-g);color:#5b4f45;margin:14px 0 0;max-width:520px}\
.au .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 26px;border-radius:999px;font:600 13.5px/1 var(--a-g);letter-spacing:.01em;border:0;cursor:pointer;text-transform:lowercase;transition:transform .2s,background .25s}\
.au .bt:active{transform:scale(.97)}\
.au .bt.ca{background:var(--a-ca);color:var(--a-hu)}\
.au .bt.hu{background:var(--a-hu);color:var(--a-ca)}\
.au .bt.ln{background:transparent;color:inherit;box-shadow:inset 0 0 0 1.3px currentColor}\
.au .bt.wa{background:#1f7a4d;color:#fff}\
.au .rv{opacity:0;transform:translateY(22px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}\
.au .rv.in{opacity:1;transform:none}\
.au-home{background:var(--a-hu);overflow:hidden}\
.au-home section{padding:72px 20px}\
.au-in{max-width:1180px;margin:0 auto}\
.au-hero{position:relative;height:calc(100svh - 100px);min-height:560px;max-height:900px;padding:0!important;color:#fff}\
.au-hero video{position:absolute;inset:0}\
.au-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,14,10,.25),rgba(20,14,10,0) 30%,rgba(20,14,10,.05) 50%,rgba(20,14,10,.78))}\
.au-hero .tx{position:absolute;left:20px;right:20px;bottom:28px;z-index:2}\
.au-hero .vo,.au-hero .vo b{color:#fff}\
.au-hero h1{font:400 clamp(58px,17vw,150px)/.86 var(--a-s);letter-spacing:-.03em;margin:12px 0 0}\
.au-hero h1 i{font-style:italic}\
.au-hero p{font:400 15px/1.55 var(--a-g);margin:14px 0 20px;max-width:360px;color:rgba(255,255,255,.88)}\
.au-hero .bts{display:flex;gap:8px;flex-wrap:wrap}\
.au-tk{background:var(--a-ca);color:var(--a-hu);padding:0!important;overflow:hidden;white-space:nowrap}\
.au-tk .w{display:inline-flex;animation:auTk 34s linear infinite;padding:15px 0}\
.au-tk span{font:400 19px/1 var(--a-s);font-style:italic;padding:0 22px;display:inline-flex;align-items:center;gap:22px}\
.au-tk span:after{content:'';width:6px;height:6px;border-radius:50%;background:var(--a-ro)}\
@keyframes auTk{to{transform:translateX(-50%)}}\
.au-ob .tabs{display:flex;gap:6px;overflow-x:auto;margin:24px -20px 0;padding:0 20px 4px;scrollbar-width:none}\
.au-ob .tabs::-webkit-scrollbar{display:none}\
.au-ob .tabs button{flex:none;height:42px;padding:0 16px;border-radius:999px;border:1px solid var(--a-li);background:transparent;color:var(--a-ca);font:500 13px/1 var(--a-g);cursor:pointer;transition:background .25s,color .25s}\
.au-ob .tabs button.on{background:var(--a-ca);color:var(--a-hu);border-color:var(--a-ca)}\
.au-ob .st{display:grid;grid-template-columns:1fr;gap:14px;margin-top:18px}\
.au-ob .ft{position:relative;aspect-ratio:4/5;overflow:hidden;border-radius:18px;background:var(--a-h2)}\
.au-ob .ft img{width:100%;height:100%;object-fit:cover;object-position:center 70%;transition:opacity .5s}\
.au-ob .ft .cap{position:absolute;left:14px;right:14px;bottom:14px;background:rgba(244,240,233,.94);border-radius:14px;padding:14px 16px;font:400 14px/1.5 var(--a-g);color:#4b4037}\
.au-ob .ft .cap b{display:block;font:400 26px/1.05 var(--a-s);color:var(--a-ca);margin-bottom:4px}\
.au-ob .pl{display:grid;gap:10px}\
.au-pc{display:grid;grid-template-columns:96px 1fr;gap:14px;align-items:center;background:#fff;border-radius:18px;padding:10px 14px 10px 10px;box-shadow:0 1px 0 rgba(42,33,27,.06)}\
.au-pc .im{aspect-ratio:1/1;border-radius:12px;overflow:hidden}\
.au-pc .im img{width:100%;height:100%;object-fit:cover}\
.au-pc .nm{display:block;font:400 22px/1.05 var(--a-s)}\
.au-pc .sb{display:flex;gap:6px;flex-wrap:wrap;margin-top:7px}\
.au-pc .sb span{font:500 11px/1 var(--a-g);padding:5px 8px;border-radius:999px;background:var(--a-hu);color:#5b4f45}\
.au-pc .ft2{display:flex;align-items:center;justify-content:space-between;margin-top:9px}\
.au-pc .pr{font:600 15px/1 var(--a-g)}\
.au-pc .pr small{display:block;font:500 11px/1.2 var(--a-g);color:#1f7a4d;margin-top:3px}\
.au-pc .go{width:34px;height:34px;border-radius:50%;background:var(--a-ca);color:var(--a-hu);display:grid;place-items:center}\
.au-pc .ag{font:500 11px/1 var(--a-g);color:var(--a-mu)}\
.au-fo{background:var(--a-ca)!important;color:var(--a-hu)}\
.au-fo h2 i{color:var(--a-ro)}\
.au-fo .vo,.au-fo .vo b{color:rgba(244,240,233,.7)}\
.au-fo .vo b{color:var(--a-hu)}\
.au-fo p.ld{color:rgba(244,240,233,.72)}\
.au-fo .rl{display:flex;gap:12px;overflow-x:auto;margin:26px -20px 0;padding:0 20px 6px;scroll-snap-type:x mandatory;scrollbar-width:none}\
.au-fo .rl::-webkit-scrollbar{display:none}\
.au-fo .cd{flex:none;width:80vw;max-width:340px;scroll-snap-align:start;border-radius:22px;padding:22px 20px 20px;display:flex;flex-direction:column;min-height:440px}\
.au-fo .cd .vo{color:inherit;opacity:.7}\
.au-fo .cd b.n{display:block;font:400 38px/.95 var(--a-s);margin:10px 0 0}\
.au-fo .cd p{font:400 13.5px/1.55 var(--a-g);margin:12px 0 0;opacity:.85}\
.au-fo .cd .nums{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:auto 0 0;padding-top:18px}\
.au-fo .cd .nums div{border-top:1px solid currentColor;padding-top:10px}\
.au-fo .cd .nums b{display:block;font:400 34px/1 var(--a-s)}\
.au-fo .cd .nums span{display:block;font:500 10.5px/1.25 var(--a-g);margin-top:4px;opacity:.8}\
.au-fo .cd .bt{margin-top:16px;height:46px;width:100%}\
.au-ri .lay{display:grid;grid-template-columns:1fr;gap:16px;margin-top:24px}\
.au-ri .op{display:grid;gap:8px}\
.au-ri .op label{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;background:#fff;border-radius:16px;padding:12px 14px;cursor:pointer;border:1.5px solid transparent;transition:border-color .2s}\
.au-ri .op label.on{border-color:var(--a-ca)}\
.au-ri .op input{display:none}\
.au-ri .op .ck{width:24px;height:24px;border-radius:50%;border:1.5px solid var(--a-li);display:grid;place-items:center;color:transparent;transition:.2s}\
.au-ri .op label.on .ck{background:var(--a-ca);border-color:var(--a-ca);color:var(--a-hu)}\
.au-ri .op b{display:block;font:400 21px/1.05 var(--a-s)}\
.au-ri .op small{display:block;font:500 11.5px/1.3 var(--a-g);color:var(--a-mu);margin-top:3px}\
.au-ri .op .sw{display:flex;gap:5px;margin-top:7px}\
.au-ri .op .sw i{font-style:normal;font:500 11px/1 var(--a-g);padding:5px 8px 5px 6px;border-radius:999px;background:var(--a-hu);display:inline-flex;align-items:center;gap:5px;cursor:pointer;border:1px solid transparent}\
.au-ri .op .sw i.on{border-color:var(--a-ca)}\
.au-ri .op .sw i:before{content:'';width:9px;height:9px;border-radius:50%;background:var(--c)}\
.au-ri .op .pr{font:600 14px/1 var(--a-g)}\
.au-ri .tt{background:var(--a-ca);color:var(--a-hu);border-radius:22px;padding:22px 20px}\
.au-ri .tt .vo,.au-ri .tt .vo b{color:rgba(244,240,233,.7)}\
.au-ri .tt .row{display:flex;justify-content:space-between;align-items:baseline;padding:10px 0;border-bottom:1px solid rgba(244,240,233,.14);font:400 14px/1.3 var(--a-g)}\
.au-ri .tt .row s{color:rgba(244,240,233,.5)}\
.au-ri .tt .big{font:400 46px/1 var(--a-s)}\
.au-ri .tt .bar{height:6px;border-radius:9px;background:rgba(244,240,233,.15);margin-top:16px;overflow:hidden}\
.au-ri .tt .bar i{display:block;height:100%;background:var(--a-ro);border-radius:9px;transition:width .6s}\
.au-ri .tt .env{font:500 12.5px/1.4 var(--a-g);margin-top:8px;color:rgba(244,240,233,.8)}\
.au-ri .tt .bt{width:100%;margin-top:16px}\
.au-gh .lay{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:22px}\
.au-gh .lay>*{border-radius:16px;overflow:hidden}\
.au-gh .lay .a{grid-row:span 2;aspect-ratio:9/16}\
.au-gh .lay .b{aspect-ratio:4/5}\
.au-gh .lay img{width:100%;height:100%;object-fit:cover}\
.au-hc{background:var(--a-am)!important}\
.au-hc .vo,.au-hc .vo b,.au-hc p.ld{color:#3b2608}\
.au-hc h2 i{color:#7a2a12}\
.au-hc .lay{display:grid;grid-template-columns:1fr;gap:10px;margin-top:24px}\
.au-hc .lay img{width:100%;border-radius:18px}\
.au-hc .el{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:18px}\
.au-hc .el div{background:rgba(255,255,255,.55);border-radius:14px;padding:14px 8px;text-align:center}\
.au-hc .el b{display:block;font:400 32px/1 var(--a-s);color:#3b2608}\
.au-hc .el span{display:block;font:500 10.5px/1.2 var(--a-g);color:#5a3d10;margin-top:4px}\
.au-re .rl{display:flex;gap:10px;overflow-x:auto;margin:24px -20px 0;padding:0 20px 6px;scroll-snap-type:x mandatory;scrollbar-width:none}\
.au-re .rl::-webkit-scrollbar{display:none}\
.au-re figure{flex:none;width:64vw;max-width:300px;scroll-snap-align:start}\
.au-re figure .v{aspect-ratio:9/15;border-radius:18px;overflow:hidden}\
.au-re figcaption{margin-top:10px}\
.au-re figcaption small{font:500 11px/1 var(--a-g);letter-spacing:.18em;color:var(--a-mu);text-transform:lowercase}\
.au-re figcaption b{display:block;font:400 24px/1.1 var(--a-s);margin-top:4px}\
.au-re figcaption span{display:block;font:400 13px/1.45 var(--a-g);color:#5b4f45;margin-top:4px}\
.au-se .gr{display:grid;grid-template-columns:1fr;gap:10px;margin-top:22px}\
.au-se a.s{display:grid;grid-template-columns:110px 1fr;gap:14px;align-items:center;background:#fff;border-radius:18px;padding:10px}\
.au-se a.s img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:12px}\
.au-se a.s small{font:500 11px/1 var(--a-g);color:var(--a-mu);letter-spacing:.14em}\
.au-se a.s b{display:block;font:400 24px/1.05 var(--a-s);margin-top:4px}\
.au-se a.s span{display:block;font:400 12.5px/1.4 var(--a-g);color:#5b4f45;margin-top:4px}\
.au-se a.s em{display:inline-block;font-style:normal;font:600 13px/1 var(--a-g);margin-top:8px}\
.au-se a.s em i{font-style:normal;font-weight:500;font-size:11px;color:var(--a-mu);margin-left:6px}\
.au-co{position:relative;padding:0!important;min-height:88svh;display:flex;align-items:flex-end;color:#fff}\
.au-co video{position:absolute;inset:0}\
.au-co:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,14,10,.2),rgba(20,14,10,0) 35%,rgba(20,14,10,.85))}\
.au-co .tx{position:relative;z-index:2;padding:0 20px 40px;max-width:1180px;margin:0 auto;width:100%}\
.au-co .vo,.au-co .vo b{color:#fff}\
.au-co h2 i{color:var(--a-ro)}\
.au-co p.ld{color:rgba(255,255,255,.85)}\
.au-co .fs{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:20px}\
.au-co .fs img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px}\
.au-fu .lay{display:grid;grid-template-columns:1fr;gap:16px;margin-top:22px}\
.au-fu .v{aspect-ratio:9/14;border-radius:20px;overflow:hidden}\
.au-fu blockquote{margin:0;font:400 30px/1.15 var(--a-s);font-style:italic;color:var(--a-ca)}\
.au-fu blockquote:before{content:'\\201C';display:block;font-size:64px;line-height:.6;color:var(--a-ro)}\
.au-fu .ph{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:18px}\
.au-fu .ph img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:12px}\
.au-be{padding:0!important;background:var(--a-h2)}\
.au-be .g{display:grid;grid-template-columns:1fr 1fr}\
.au-be .g div{padding:24px 16px;border-bottom:1px solid var(--a-li);border-right:1px solid var(--a-li)}\
.au-be .g div:nth-child(2n){border-right:0}\
.au-be .g svg{color:var(--a-c2)}\
.au-be .g b{display:block;font:400 22px/1.05 var(--a-s);margin-top:10px}\
.au-be .g span{display:block;font:400 12.5px/1.45 var(--a-g);color:#6b5e52;margin-top:4px}\
.au-ig .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:22px}\
.au-ig .g3>*{aspect-ratio:1/1;overflow:hidden;border-radius:6px}\
.au-ig .g3 img{width:100%;height:100%;object-fit:cover}\
.au-ig .bt{margin-top:16px;width:100%}\
.au-fin{position:relative;padding:0!important;min-height:70svh;display:flex;align-items:center;justify-content:center;text-align:center;color:var(--a-hu);background:var(--a-ca)}\
.au-fin video{position:absolute;inset:0;opacity:.55}\
.au-fin .tx{position:relative;z-index:2;padding:40px 20px}\
.au-fin .dt{display:flex;gap:9px;justify-content:center;margin-top:16px}\
.au-fin .dt i{width:11px;height:11px;border-radius:50%}\
.au-fin .lg{font:700 54px/1 var(--a-g);letter-spacing:-.04em}\
.au-fin h2{margin-top:14px}\
.au-fin h2 i{color:var(--a-ro)}\
.au-fin p.ld{color:rgba(244,240,233,.75);margin:14px auto 0}\
.au-fin .bt{margin-top:22px}\
.au-cb{margin:0 0 18px}\
.au-cb .in{display:grid;grid-template-columns:1fr 110px;gap:14px;align-items:end;padding:22px 18px;border-radius:22px;background:var(--bg,#2A211B);color:var(--fg,#F4F0E9)}\
.au-cb .vo,.au-cb .vo b{color:inherit;opacity:.75}\
.au-cb b.n{display:block;font:400 40px/.95 'Instrument Serif',serif;margin-top:8px}\
.au-cb .s{display:block;font:400 13px/1.5 'Geist',sans-serif;opacity:.85;margin-top:8px}\
.au-cb .nums{display:flex;gap:16px;margin-top:12px}\
.au-cb .nums b{display:block;font:400 26px/1 'Instrument Serif',serif}\
.au-cb .nums span{display:block;font:500 10px/1.2 'Geist',sans-serif;opacity:.8;margin-top:2px}\
.au-cb figure{aspect-ratio:9/14;overflow:hidden;border-radius:14px}\
.au-cb .ch{display:flex;gap:6px;overflow-x:auto;margin-top:10px;scrollbar-width:none}\
.au-cb .ch a{flex:none;font:500 12px/1 'Geist',sans-serif;padding:9px 13px;border-radius:999px;border:1px solid rgba(42,33,27,.15);color:#2A211B!important;text-decoration:none!important;background:#fff}\
.au-fx{margin:16px 0 10px;clear:both}\
.au-fx .wab{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:50px;border-radius:999px;background:#1f7a4d;color:#fff!important;font:600 14px/1 'Geist',sans-serif;text-decoration:none!important;text-transform:lowercase}\
.au-fx .wab{margin-bottom:12px}\
.au-fx .fo{margin-top:0;border-radius:20px;padding:18px 16px;background:var(--bg,#2A211B);color:var(--fg,#F4F0E9)}\
.au-fx .fo small{font:500 10.5px/1 'Geist',sans-serif;letter-spacing:.2em;opacity:.75}\
.au-fx .fo .nums{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}\
.au-fx .fo .nums div{border-top:1px solid currentColor;padding-top:8px}\
.au-fx .fo .nums b{display:block;font:400 30px/1 'Instrument Serif',serif}\
.au-fx .fo .nums span{display:block;font:500 10.5px/1.25 'Geist',sans-serif;opacity:.85;margin-top:3px}\
.au-fx .fo ul{list-style:none;margin:14px 0 0;padding:0}\
.au-fx .fo li{display:flex;gap:9px;align-items:center;font:400 13.5px/1.4 'Geist',sans-serif;padding:5px 0}\
.au-fx .fo li svg{flex:none}\
.au-px{background:#F4F0E9;padding:56px 20px;margin-top:30px;clear:both}\
.au-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:22px}\
.au-px .vv figure{aspect-ratio:9/15;overflow:hidden;border-radius:16px}\
.au-px .cmb{margin-top:28px}\
.au-px .cmb .tt{font:400 32px/1 var(--a-s)}\
.au-px .cmb .gr{display:grid;gap:10px;margin-top:14px}\
.au-px .au-be{margin-top:24px;border-radius:18px;overflow:hidden}\
.au-cx{margin:12px 0 10px;clear:both;float:left;width:100%}\
.au-cx .tt{font:400 24px/1 'Instrument Serif',serif;color:#2A211B}\
.au-cx .s{font:400 12.5px/1.4 'Geist',sans-serif;color:#6b5e52;margin-top:4px}\
.au-cx a.it{display:grid;grid-template-columns:64px 1fr auto;gap:10px;align-items:center;margin-top:10px;background:#F4F0E9;border-radius:14px;padding:8px;color:#2A211B!important;text-decoration:none!important}\
.au-cx a.it img{width:64px;height:64px;object-fit:cover;border-radius:10px}\
.au-cx a.it b{display:block;font:400 18px/1.05 'Instrument Serif',serif}\
.au-cx a.it span{display:block;font:500 11px/1.2 'Geist',sans-serif;color:#8a7d70;margin-top:2px}\
.au-cx a.it i{font-style:normal;font:600 13px/1 'Geist',sans-serif}\
body .aurum-pdp-description{position:relative;margin:22px 0 8px!important;padding:20px 18px!important;border-radius:20px;background:#fff!important}\
body .aurum-pdp-description:before{content:'qué lleva';display:block;font:500 10.5px/1 'Geist',sans-serif;letter-spacing:.22em;color:#8a7d70;margin-bottom:10px}\
body .aurum-pdp-description__body{font:400 22px/1.28 'Instrument Serif',Georgia,serif!important;color:#2A211B!important;letter-spacing:-.005em;margin:0!important}\
body .aurum-pdp-description__body strong,body .aurum-pdp-description__body b{font-weight:400!important;font-style:italic;color:#4A3A2F}\
body .btn-primary.js-addtocart,body .js-addtocart.btn-primary{background:#2A211B!important;color:#F4F0E9!important;border:0!important;border-radius:999px!important;box-shadow:none!important;font-family:'Geist',sans-serif!important;font-weight:600!important;letter-spacing:.01em!important;text-transform:lowercase!important}\
body #product_form .js-addtocart{height:54px!important;font-size:15px!important}\
.au-intro{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;background:#F4F0E9;color:#2A211B;transition:opacity .8s,visibility .8s}\
.au-intro.fuera{opacity:0;visibility:hidden}\
.au-intro .w{text-align:center}\
.au-intro b{display:block;font:700 64px/1 'Geist',sans-serif;letter-spacing:-.05em;opacity:0;transform:translateY(12px);animation:auIn .9s .15s forwards}\
.au-intro small{display:block;margin-top:14px;font:400 22px/1 'Instrument Serif',serif;font-style:italic;color:#8a7d70;opacity:0;animation:auIn .9s .7s forwards}\
.au-intro .dots{display:flex;gap:8px;justify-content:center;margin-top:20px}\
.au-intro .dots i{width:9px;height:9px;border-radius:50%;opacity:0;animation:auIn .5s forwards}\
@keyframes auIn{to{opacity:1;transform:none}}\
@media(min-width:900px){\
.au-home section{padding:110px 48px}\
.au-hero .tx{left:48px;right:48px}\
.au-ob .tabs{margin:24px 0 0;padding:0;flex-wrap:wrap}\
.au-ob .st{grid-template-columns:1fr 1fr;gap:24px}\
.au-fo .rl{margin:26px 0 0;padding:0}\
.au-ri .lay{grid-template-columns:1.2fr 1fr;gap:28px;align-items:start}\
.au-ri .tt{position:sticky;top:110px}\
.au-gh .lay{grid-template-columns:1fr 1fr 1fr}\
.au-hc .lay{grid-template-columns:1fr 1fr}\
.au-re .rl{margin:24px 0 0;padding:0}\
.au-se .gr{grid-template-columns:repeat(3,1fr)}\
.au-co .tx{padding:0 48px 70px}\
.au-co .fs{grid-template-columns:repeat(4,1fr);max-width:760px}\
.au-fu .lay{grid-template-columns:.8fr 1fr;align-items:center;gap:40px}\
.au-be .g{grid-template-columns:repeat(4,1fr)}\
.au-be .g div:nth-child(2n){border-right:1px solid var(--a-li)}\
.au-ig .g3{grid-template-columns:repeat(6,1fr)}\
.au-ig .bt{width:auto}\
.au-cb .in{grid-template-columns:1fr 160px;padding:28px}\
.au-px{padding:90px 48px}\
.au-px .vv{grid-template-columns:repeat(2,minmax(0,300px))}\
.au-px .cmb .gr{grid-template-columns:repeat(2,minmax(0,420px))}\
}\
html body.template-home .aurum-home{display:none!important}\
html body.au-catok .ap-page .ap-hero{display:none!important}\
";
  var st = document.createElement('style'); st.id = 'au-css'; st.textContent = css; document.head.appendChild(st);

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

  // ---------- catálogo en vivo (grilla propia de la tienda) ----------
  var catalogo = null;
  function traer() {
    if (catalogo) return catalogo;
    catalogo = fetch('/productos/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), out = {};
      $$('a.ap-card', doc).forEach(function (a) {
        var u = new URL(a.getAttribute('href'), location.href).pathname;
        var im = $('img', a), n = $('.ap-card-name', a), p = $('.ap-card-price', a);
        out[u] = { url: u, nombre: n ? n.textContent.trim() : '', img: im ? 'https:' + (im.getAttribute('src') || '').replace(/^https?:/, '').replace(/-480-0\./, '-640-0.') : '', precio: p ? parseFloat(p.textContent.replace(/[^\d,]/g, '').replace(',', '.')) : 0, hay: !/unavailable/.test(a.className) };
      });
      return out;
    }).catch(function () { return {}; });
    return catalogo;
  }
  function info(cat, u, L) { var x = cat[u] || {}; return { img: x.img || '', precio: x.precio || (L && L.p) || 0, hay: x.hay !== false }; }
  function tarjeta(cat, L, vi) {
    var v = L.v[vi || 0], x = info(cat, v[0], L);
    return '<a class="au-pc" href="' + v[0] + '"><span class="im" style="background:' + L.c + '">' + (x.img ? '<img loading="lazy" src="' + x.img + '" alt="">' : '') + '</span><span>' +
      '<span class="nm">' + esc(L.n) + '</span><span class="sb">' + L.s.map(function (s) { return '<span>' + s[0] + ' ' + s[1] + '</span>'; }).join('') + '</span>' +
      '<span class="ft2"><span class="pr">' + plata(x.precio) + '<small>' + plata(x.precio * .8) + ' con suscripción</small></span>' +
      (L.v.length > 1 ? '<span class="ag">' + L.v.map(function (q) { return q[1]; }).join(' · ') + '</span>' : '<span class="ag">' + v[1] + '</span>') +
      '<span class="go">' + ICO.fl + '</span></span></span></a>';
  }

  // ---------- secciones ----------
  function objetivos(sec, cat) {
    var tabs = $('.tabs', sec), ft = $('.ft', sec), pl = $('.pl', sec);
    tabs.innerHTML = OBJ.map(function (o, i) { return '<button type="button" data-i="' + i + '">' + o.n + '</button>'; }).join('');
    function elegir(i) {
      var o = OBJ[i];
      $$('button', tabs).forEach(function (b, j) { b.classList.toggle('on', i === j); });
      ft.innerHTML = img(o.f) + '<div class="cap"><b>' + o.n + '</b>' + o.t + '</div>';
      var html = '';
      o.l.forEach(function (k) { var L = linea(k); html += tarjeta(cat, L, 0); });
      pl.innerHTML = html;
    }
    tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) elegir(+b.getAttribute('data-i')); });
    elegir(0);
  }
  function formulas(sec, cat) {
    $('.rl', sec).innerHTML = LINEAS.map(function (L) {
      return '<div class="cd rv" style="background:' + L.c + ';color:' + L.t + '"><span class="vo"><b>aurum.</b> fórmula</span><b class="n">' + L.n + '</b><p>' + L.d + '</p>' +
        '<div class="nums">' + L.s.map(function (s) { return '<div><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('') + '</div>' +
        '<a class="bt ' + (L.t === '#F4F0E9' ? 'hu' : 'ca') + '" href="' + L.v[0][0] + '">ver ' + L.n + ' ' + ICO.fl + '</a></div>';
    }).join('');
    revelar(sec);
  }
  function ritual(sec, cat) {
    var op = $('.op', sec), sel = { greens: 0, hydration: -1, creatine: 0, npb: -1, pbp: -1 };
    op.innerHTML = LINEAS.map(function (L) {
      return '<label data-k="' + L.k + '"><input type="checkbox"><span class="ck">' + ICO.ok + '</span><span><b>' + L.n + '</b><small>' + L.s.map(function (s) { return s[0] + ' ' + s[1]; }).join(' · ') + '</small>' +
        '<span class="sw">' + L.v.map(function (v, i) { return '<i data-v="' + i + '" style="--c:' + v[2] + '">' + v[1] + '</i>'; }).join('') + '</span></span><span class="pr">' + plata(L.p) + '</span></label>';
    }).join('');
    function pintar() {
      var tot = 0, n = 0;
      $$('label', op).forEach(function (lb) {
        var k = lb.getAttribute('data-k'), L = linea(k), on = sel[k] >= 0;
        lb.classList.toggle('on', on);
        $$('.sw i', lb).forEach(function (i) { i.classList.toggle('on', on && +i.getAttribute('data-v') === sel[k]); });
        var x = info(cat, L.v[Math.max(sel[k], 0)][0], L);
        $('.pr', lb).textContent = plata(x.precio);
        if (on) { tot += x.precio; n++; }
      });
      var sus = tot * .8;
      $('.n1', sec).textContent = n + (n === 1 ? ' producto' : ' productos');
      $('.lista', sec).innerHTML = plata(tot);
      $('.big', sec).textContent = plata(sus);
      $('.aho', sec).textContent = plata(tot - sus);
      $('.bar i', sec).style.width = Math.min(100, tot / GRATIS * 100) + '%';
      $('.env', sec).textContent = tot >= GRATIS ? 'Tu compra única ya tiene envío gratis, y con la suscripción el envío viene incluido cada mes.' : 'Con la suscripción el envío viene sin costo. En compra única te faltan ' + plata(GRATIS - tot) + ' para el envío gratis.';
    }
    op.addEventListener('click', function (e) {
      e.preventDefault();
      var lb = e.target.closest('label'); if (!lb) return;
      var k = lb.getAttribute('data-k'), sw = e.target.closest('.sw i');
      if (sw) sel[k] = +sw.getAttribute('data-v'); else sel[k] = sel[k] >= 0 ? -1 : 0;
      pintar();
    });
    pintar();
  }
  function sets(sec, cat) {
    var S = [
      ['/productos/strength-recovery/', '01', 'strength & recovery', 'Fuerza y regeneración muscular. Natural protein blend + creatine monohydrate.'],
      ['/productos/strength-recovery-plant-based/', '02', 'strength & recovery plant-based', 'Fuerza y regeneración a base de plantas. Plant-based protein + creatine monohydrate.'],
      ['/productos/energy-hydration/', '03', 'energy & hydration', 'Energía sostenida e hidratación. Hydration complex + greens & superfoods.']
    ];
    $('.gr', sec).innerHTML = S.map(function (s) {
      var x = cat[s[0]] || {};
      return '<a class="s rv" href="' + s[0] + '">' + (x.img ? '<img loading="lazy" src="' + x.img + '" alt="">' : '<span></span>') + '<span><small>set ' + s[1] + '</small><b>' + s[2] + '</b><span>' + s[3] + '</span>' +
        (x.precio ? '<em>' + plata(x.precio) + (x.hay === false ? '<i>sin stock por ahora</i>' : '') + '</em>' : '') + '</span></a>';
    }).join('');
    revelar(sec);
  }

  var BENEF = '<div>' + ICO.caja + '<b>envío gratis</b><span>En compras desde $100.000.</span></div>' +
    '<div>' + ICO.ciclo + '<b>20% off suscribiéndote</b><span>Recibilo cada mes y cancelá cuando quieras.</span></div>' +
    '<div>' + ICO.tarj + '<b>5% off por transferencia</b><span>No acumulable con algunas promociones.</span></div>' +
    '<div>' + ICO.hoja + '<b>origen natural</b><span>Ingredientes de alta calidad, solo lo esencial.</span></div>';

  function portada() {
    var ref = $('.aurum-home');
    if (!ref || $('.au-home')) return;
    var tk = '<span>envío gratis desde $100.000</span><span>20% off en suscripciones</span><span>solo lo esencial</span><span>ingredientes de origen natural</span><span>good habits, everywhere</span>';
    var home = h('<div class="au au-home">' +
      '<section class="au-hero">' + vid('v01', 'autoplay') +
        '<div class="tx"><span class="vo"><b>aurum.</b> boutique de suplementos</span><h1>lo esencial,<br><i>todos los días.</i></h1>' +
        '<p>Fórmulas simples, con ingredientes de origen natural y alta calidad. Menos es más.</p>' +
        '<div class="bts"><a class="bt hu" href="#au-ob">elegí tu objetivo</a><a class="bt ln" href="#au-ri">armá tu ritual</a></div></div></section>' +
      '<section class="au-tk"><div class="w">' + tk + tk + tk + '</div></section>' +
      '<section class="au-ob" id="au-ob"><div class="au-in"><span class="vo rv"><b>aurum.</b> objetivos</span><h2 class="rv">distintos objetivos,<br><i>misma calidad.</i></h2>' +
        '<p class="ld rv">Elegí qué buscás y te mostramos la fórmula para tu rutina.</p><div class="tabs rv"></div>' +
        '<div class="st"><div class="ft rv"></div><div class="pl rv"></div></div></div></section>' +
      '<section class="au-fo"><div class="au-in"><span class="vo rv"><b>aurum.</b> fórmulas</span><h2 class="rv">fórmulas abiertas,<br><i>sin letra chica.</i></h2>' +
        '<p class="ld rv">Cada suplemento parte de un análisis riguroso enfocado en calidad y simpleza. Esto es lo que lleva cada uno.</p><div class="rl"></div></div></section>' +
      '<section class="au-ri" id="au-ri"><div class="au-in"><span class="vo rv"><b>aurum.</b> rituals</span><h2 class="rv">convertí tu rutina<br><i>en un ritual.</i></h2>' +
        '<p class="ld rv">Elegí tus productos y mirá cuánto pagás por mes con la suscripción. Recibilos en tu casa con 20% off y pausá cuando quieras.</p>' +
        '<div class="lay"><div class="op rv"></div><div class="tt rv"><span class="vo"><b>tu ritual</b> <span class="n1"></span></span>' +
          '<div class="row"><span>precio de lista</span><s class="lista"></s></div><div class="row"><span>ahorrás por mes</span><span class="aho"></span></div>' +
          '<div style="margin-top:14px;font:500 12px/1 var(--a-g);opacity:.7">con suscripción, por mes</div><div class="big"></div>' +
          '<div class="bar"><i></i></div><div class="env"></div><a class="bt hu" href="/aurum-rituals/">armar mi ritual ' + ICO.fl + '</a></div></div></div></section>' +
      '<section class="au-gh"><div class="au-in"><span class="vo rv"><b>aurum.</b> everywhere</span><h2 class="rv">good habits,<br><i>everywhere.</i></h2>' +
        '<div class="lay rv"><div class="a">' + vid('v02') + '</div><div class="b">' + img('f02') + '</div><div class="b">' + img('f03') + '</div></div></div></section>' +
      '<section class="au-hc"><div class="au-in"><span class="vo rv"><b>aurum.</b> hydration complex</span><h2 class="rv">no solo<br><i>perdés agua.</i></h2>' +
        '<p class="ld rv">Cuando transpirás también perdés minerales esenciales. El hydration complex lleva 4 electrolitos, 6 vitaminas y 2 g de l-glutamina para reponer lo que tu cuerpo pierde.</p>' +
        '<div class="el rv"><div><b>Na</b><span>sodio</span></div><div><b>K</b><span>potasio</span></div><div><b>Mg</b><span>magnesio</span></div><div><b>Ca</b><span>calcio</span></div></div>' +
        '<div class="lay rv">' + img('f12') + img('f13') + '</div><div class="rv" style="margin-top:18px"><a class="bt ca" href="/hydration-complex/">ver hydration complex ' + ICO.fl + '</a></div></div></section>' +
      '<section class="au-re"><div class="au-in"><span class="vo rv"><b>made with</b> aurum.</span><h2 class="rv">recetas<br><i>con proteína.</i></h2><p class="ld rv">Ideas simples y ricas para sumar proteína sin aburrirte.</p>' +
        '<div class="rl rv"><figure><div class="v">' + vid('v03') + '</div><figcaption><small>ep. 01</small><b>helado proteico</b><span>Una receta simple, rica y con más de 25 g de proteína.</span></figcaption></figure>' +
        '<figure><div class="v">' + vid('v05') + '</div><figcaption><small>con @mili.plants</small><b>alfajores proteicos</b><span>Quedan riquísimos y son súper fáciles de hacer.</span></figcaption></figure>' +
        '<figure><div class="v">' + vid('v07') + '</div><figcaption><small>lo esencial</small><b>todos los días</b><span>Un simple ritual, con un gran impacto.</span></figcaption></figure></div></div></section>' +
      '<section class="au-se"><div class="au-in"><span class="vo rv"><b>aurum.</b> set</span><h2 class="rv">el set ideal<br><i>para vos.</i></h2><div class="gr"></div></div></section>' +
      '<section class="au-co">' + vid('v04') + '<div class="tx"><span class="vo"><b>aurum.</b> club</span><h2 class="rv">una tarde<br><i>de bienestar.</i></h2>' +
        '<p class="ld rv">Así fue el encuentro en hottest studio con la comunidad aurum.</p><div class="fs rv">' + img('f14') + img('f15') + img('f23') + img('f19') + '</div></div></section>' +
      '<section class="au-fu"><div class="au-in"><span class="vo rv"><b>confesiones</b> de un founder</span><div class="lay"><div class="v rv">' + vid('v06') + '</div>' +
        '<div class="rv"><blockquote>Renuncié a la corpo para crear la marca de mis sueños.</blockquote><p class="ld">Después de más de un año y medio de trabajo nació aurum, con una premisa clara: menos es más. Fórmulas que parten de un análisis riguroso enfocado en calidad y simpleza.</p>' +
        '<div class="ph">' + img('f16') + img('f17') + '</div><a class="bt ln" style="margin-top:18px" href="/quienes-somos/">nuestra historia ' + ICO.fl + '</a></div></div></div></section>' +
      '<section class="au-be"><div class="g">' + BENEF + '</div></section>' +
      '<section class="au-ig"><div class="au-in"><span class="vo rv"><b>@aurum.supps</b></span><h2 class="rv">seguinos,<br><i>somos casi 3 mil.</i></h2>' +
        '<div class="g3 rv">' + ['f01', 'f04', 'f20', 'f22', 'f24', 'f18'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener">' + img(f) + '</a>'; }).join('') + '</div>' +
        '<a class="bt ca rv" href="' + IG + '" target="_blank" rel="noopener">seguinos en instagram</a></div></section>' +
      '<section class="au-fin"><div class="tx"><div class="lg rv">aurum.</div><div class="dt rv">' + ['#E9A2B5', '#F2B33A', '#C8323F', '#6B5443', '#C9BC9A'].map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</div><h2 class="rv">solo<br><i>lo esencial.</i></h2>' +
        '<p class="ld rv">Escribinos y te ayudamos a elegir la fórmula para tu rutina.</p><a class="bt wa rv" href="' + wa('Hola aurum! Quería hacer una consulta.') + '" target="_blank" rel="noopener">' + ICO.wa + ' escribinos</a></div></section>' +
    '</div>');
    ref.parentNode.insertBefore(home, ref);
    traer().then(function (cat) {
      objetivos($('.au-ob', home), cat); formulas($('.au-fo', home), cat); ritual($('.au-ri', home), cat); sets($('.au-se', home), cat);
    });
    revelar(home); videosVisibles(home);
  }

  // ---------- categorías ----------
  function categoria() {
    var pg = $('.ap-page'); if (!pg || $('.au-cb')) return;
    var L = lineaDeRuta(location.pathname), set = /productos-set/.test(location.pathname);
    var bg = L ? L.c : '#2A211B', fg = L ? L.t : '#F4F0E9';
    var tit = L ? L.n : set ? 'sets' : 'todos los productos';
    var txt = L ? L.d : set ? 'Combinaciones pensadas para cada objetivo.' : 'Fórmulas simples, con ingredientes de origen natural y alta calidad.';
    var b = h('<div class="au au-cb" style="--bg:' + bg + ';--fg:' + fg + '"><div class="in"><div><span class="vo"><b>aurum.</b> ' + (L ? 'fórmula' : 'tienda') + '</span><b class="n">' + tit + '</b><span class="s">' + txt + '</span>' +
      (L ? '<div class="nums">' + L.s.map(function (s) { return '<div><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('') + '</div>' : '') +
      '</div><figure>' + vid(L && L.k === 'hydration' ? 'v07' : L && /npb|pbp/.test(L.k) ? 'v03' : 'v02') + '</figure></div>' +
      '<div class="ch">' + LINEAS.map(function (x) { return '<a href="' + x.r + '">' + x.n + '</a>'; }).join('') + '<a href="/productos-set/">sets</a></div></div>');
    pg.insertBefore(b, pg.firstChild);
    body.classList.add('au-catok');
    videosVisibles(b);
  }

  // ---------- ficha ----------
  function ficha() {
    var nm = $('#product_form') && ($('.js-product-name') || $('h1'));
    if (!nm || $('.au-px')) return;
    var nombre = nm.textContent.trim(), L = lineaDeRuta(location.pathname);
    var sabor = ''; if (L) L.v.forEach(function (v) { if (location.pathname.indexOf(v[0]) === 0) sabor = v[1]; });
    var form = $('#product_form');
    var pd = $('#price_display') || $('.js-price-display'), sinPrecio = !pd || !/\d/.test(pd.textContent);
    if (!$('.au-fx')) {
      form.insertAdjacentElement('afterend', h('<div class="au au-fx" style="--bg:' + (L ? L.c : '#2A211B') + ';--fg:' + (L ? L.t : '#F4F0E9') + '">' +
        (sinPrecio ? '<a class="wab" href="' + wa('Hola aurum! Quería consultar el precio de este producto: ' + nombre + (sabor ? ' (' + sabor + ')' : '') + '\n' + location.origin + location.pathname) + '" target="_blank" rel="noopener">' + ICO.wa + ' consultar precio por whatsapp</a>' : '') +
        (L ? '<div class="fo"><small>la fórmula</small><div class="nums">' + L.s.map(function (s) { return '<div><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('') + '</div>' +
          '<ul>' + L.b.map(function (x) { return '<li>' + ICO.ok + x + '</li>'; }).join('') + '</ul></div>' : '') + '</div>'));
    }
    var vids = !L ? ['v02', 'v07'] : L.k === 'greens' ? ['v01', 'v02'] : L.k === 'hydration' ? ['v07', 'v04'] : L.k === 'creatine' ? ['v06', 'v02'] : ['v03', 'v05'];
    var otras = !L ? ['greens', 'hydration'] : L.k === 'greens' ? ['hydration', 'npb'] : L.k === 'hydration' ? ['greens', 'creatine'] : L.k === 'creatine' ? ['npb', 'pbp'] : ['creatine', 'greens'];
    var bloque = h('<section class="au au-px"><div class="au-in">' +
      '<span class="vo rv"><b>aurum.</b> ' + (L ? L.n : 'lo esencial') + '</span><h2 class="rv">un simple ritual,<br><i>un gran impacto.</i></h2>' +
      '<div class="vv rv">' + vids.map(function (v) { return '<figure>' + vid(v) + '</figure>'; }).join('') + '</div>' +
      '<div class="au-be rv"><div class="g">' + BENEF + '</div></div>' +
      '<div class="cmb rv"><div class="tt">combinalo con</div><div class="gr"></div></div></div></section>');
    var ref = $('#complementary-products') || $('[data-store="related-products"]');
    if (ref && ref.parentNode) ref.parentNode.insertBefore(bloque, ref); else { var f = $('[data-store=footer]') || $('footer'); f.parentNode.insertBefore(bloque, f); }
    traer().then(function (cat) { $('.cmb .gr', bloque).innerHTML = otras.map(function (k) { return tarjeta(cat, linea(k), 0); }).join(''); });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent, 10) || 0 : 0; }
  function sugerencias() {
    var lista = $('.js-ajax-cart-list'); if (!lista) return;
    if (!cantidad()) { quitar($('.au-cx')); return; }
    if ($('.au-cx')) return;
    var txt = lista.textContent.toLowerCase();
    var faltan = LINEAS.filter(function (L) { return txt.indexOf(L.n) < 0; }).slice(0, 2);
    if (!faltan.length) return;
    var cx = h('<div class="au au-cx"><div class="tt">completá tu ritual</div><div class="s">Sumalo con suscripción y ahorrás 20% todos los meses.</div><div class="gr"></div></div>');
    lista.insertAdjacentElement('afterend', cx);
    traer().then(function (cat) {
      $('.gr', cx).innerHTML = faltan.map(function (L) { var x = info(cat, L.v[0][0], L); return '<a class="it" href="' + L.v[0][0] + '"><img src="' + x.img + '" alt="" loading="lazy"><span><b>' + L.n + '</b><span>' + L.s.slice(0, 2).map(function (s) { return s[0] + ' ' + s[1]; }).join(' · ') + '</span></span><i>' + plata(x.precio) + '</i></a>'; }).join('');
    });
  }
  function carrito() {
    var w = $('.js-cart-widget-amount');
    if (w && 'MutationObserver' in window) new MutationObserver(function () { setTimeout(sugerencias, 700); }).observe(w, { childList: true, characterData: true, subtree: true });
    sugerencias(); setInterval(sugerencias, 2000);
  }

  // ---------- comunes ----------
  function intro() {
    var ss; try { ss = window.sessionStorage; } catch (e) { return; }
    if (T !== 'home' || ss.getItem('auIntro')) return;
    ss.setItem('auIntro', '1');
    var el = h('<div class="au-intro"><div class="w"><b>aurum.</b><small>solo lo esencial</small><div class="dots">' +
      ['#E9A2B5', '#F2B33A', '#C8323F', '#6B5443', '#C9BC9A'].map(function (c, i) { return '<i style="background:' + c + ';animation-delay:' + (1.1 + i * .12) + 's"></i>'; }).join('') + '</div></div></div>');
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
    if (T === 'category' || T === 'search' || $('.ap-page')) categoria();
    if (T === 'product') ficha();
    carrito(); firma();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
