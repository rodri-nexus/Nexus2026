/* Nevux · OGGI Zapatería (oggizapateria.com.ar · Tiendanube, plantilla Cali)
   Estilo "Taller 1951": marfil, rojo OGGI y negro, tipografía Bodoni. Legado familiar, buscador por talle
   con el stock real de cada número, espadrilles y looks. Videos y fotos de @oggizapateria; datos de la tienda. */
(function () {
  if (window.__nvxOggi) return;
  window.__nvxOggi = 1;

  var M = 'https://nevux.ar/clientes/oggi/';
  var WA = '541136897897';
  var IG = 'https://www.instagram.com/oggizapateria/';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';
  var TALLES = ['35', '36', '37', '38', '39', '40', '41'];

  var ICO = {
    wa: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>',
    cuotas: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19M6 15h4"/></svg>',
    camion: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 6h11v10H2zM13 10h4l4 3v3h-8z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>',
    rayo: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    tienda: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9h18l-1.5-5h-15zM4 9v11h16V9M9 20v-6h6v6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    regla: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m3 16 13-13 5 5-13 13zM7 12l2 2M10 9l2 2M13 6l2 2"/></svg>',
    flecha: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400&family=Jost:wght@300;400;500;600&display=swap');\
:root{--o-ma:#F7F3EE;--o-pi:#E9E1D6;--o-ro:#B3121D;--o-ne:#151313;--o-cu:#8A5A3C;--o-mu:#7b726a;--o-li:rgba(21,19,19,.12);--o-b:'Bodoni Moda',Didot,serif;--o-s:'Jost',sans-serif}\
.og,.og *{box-sizing:border-box}\
.og{font-family:var(--o-s);color:var(--o-ne);-webkit-font-smoothing:antialiased}\
.og img,.og video{display:block;max-width:100%}\
.og figure{margin:0}\
.og video{width:100%;height:100%;object-fit:cover;background:#ddd3c6}\
.og a{color:inherit;text-decoration:none}\
.og h1,.og h2,.og h3{text-transform:none!important;letter-spacing:normal}\
.og .sb{display:inline-flex;align-items:center;gap:12px;font:500 10.5px/1 var(--o-s);letter-spacing:.32em;text-transform:uppercase;color:var(--o-ro)}\
.og .sb:before{content:'';width:26px;height:1px;background:currentColor}\
.og h2{font:400 clamp(38px,10.5vw,76px)/1 var(--o-b);margin:14px 0 0;letter-spacing:-.01em}\
.og h2 em{font-style:italic;color:var(--o-ro)}\
.og p.ld{font:300 16px/1.65 var(--o-s);color:var(--o-mu);margin:14px 0 0;max-width:540px}\
.og .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 26px;font:500 11.5px/1 var(--o-s);letter-spacing:.22em;text-transform:uppercase;border:0;cursor:pointer;transition:background .25s,color .25s}\
.og .bt.ne{background:var(--o-ne);color:var(--o-ma)}\
.og .bt.ro{background:var(--o-ro);color:#fff}\
.og .bt.ma{background:var(--o-ma);color:var(--o-ne)}\
.og .bt.ln{background:transparent;color:var(--o-ne);box-shadow:inset 0 0 0 1px var(--o-ne)}\
.og .bt.wa{background:#1f8f4e;color:#fff}\
.og .rv{opacity:0;transform:translateY(24px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}\
.og .rv.in{opacity:1;transform:none}\
.og-home{background:var(--o-ma);overflow:hidden}\
.og-home section{padding:72px 20px}\
.og-in{max-width:1180px;margin:0 auto}\
.og-pi{background:var(--o-pi)}\
.og-ne{background:var(--o-ne);color:var(--o-ma)}\
.og-ne p.ld{color:rgba(247,243,238,.7)}\
.og-ne h2 em{color:#e8b4b0}\
.og-hero{position:relative;height:calc(100svh - 110px);min-height:560px;max-height:900px;padding:0!important;color:#fff}\
.og-hero video{position:absolute;inset:0}\
.og-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.1),rgba(0,0,0,0) 40%,rgba(0,0,0,.7))}\
.og-hero .an{position:absolute;top:22px;left:20px;right:20px;z-index:2;display:flex;justify-content:space-between;font:500 10.5px/1 var(--o-s);letter-spacing:.3em;text-transform:uppercase}\
.og-hero .tx{position:absolute;left:20px;right:20px;bottom:30px;z-index:2}\
.og-hero .tx small{display:block;font:500 11px/1 var(--o-s);letter-spacing:.32em;text-transform:uppercase;opacity:.9}\
.og-hero h1{font:400 clamp(50px,14vw,120px)/.95 var(--o-b);margin:14px 0 0;letter-spacing:-.02em}\
.og-hero h1 em{font-style:italic}\
.og-hero p{font:300 15.5px/1.5 var(--o-s);margin:14px 0 20px;max-width:400px;opacity:.92}\
.og-hero .bts{display:flex;gap:10px;flex-wrap:wrap}\
.og-ba{background:var(--o-ro);color:#fff;padding:0!important;overflow:hidden;white-space:nowrap}\
.og-ba .w{display:inline-flex;animation:ogTk 30s linear infinite;padding:13px 0}\
.og-ba span{font:500 11px/1 var(--o-s);letter-spacing:.26em;text-transform:uppercase;padding:0 26px;display:inline-flex;align-items:center;gap:26px}\
.og-ba span:after{content:'·';font-size:18px}\
@keyframes ogTk{to{transform:translateX(-50%)}}\
.og-ta .nums{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:26px}\
.og-ta .nums button{aspect-ratio:1/1.15;border:1px solid var(--o-li);background:#fff;font:400 22px/1 var(--o-b);cursor:pointer;color:var(--o-ne);transition:all .25s}\
.og-ta .nums button.on{background:var(--o-ne);color:var(--o-ma);border-color:var(--o-ne);transform:translateY(-4px)}\
.og-ta .inf{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:18px;font:400 13.5px/1.4 var(--o-s);color:var(--o-mu)}\
.og-ta .inf a{display:inline-flex;align-items:center;gap:6px;font-weight:500;color:var(--o-ne);border-bottom:1px solid currentColor;padding-bottom:2px;white-space:nowrap}\
.og-gr{display:grid;grid-template-columns:1fr 1fr;gap:14px 10px;margin-top:22px}\
.og-pc{display:block;position:relative}\
.og-pc .ft{display:block;position:relative;aspect-ratio:1/1;overflow:hidden;background:#efe9e1}\
.og-pc .ft img{width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.2,.7,.2,1),opacity .5s}\
.og-pc .ft img+img{position:absolute;inset:0;opacity:0}\
.og-pc:hover .ft img+img{opacity:1}\
.og-pc .tg{position:absolute;left:8px;top:8px;font:500 9.5px/1 var(--o-s);letter-spacing:.16em;text-transform:uppercase;background:var(--o-ma);padding:6px 8px}\
.og-pc .tg.r{background:var(--o-ro);color:#fff}\
.og-pc .nm{display:block;font:400 17px/1.2 var(--o-b);margin-top:10px}\
.og-pc .cl{display:block;font:400 12.5px/1.2 var(--o-s);color:var(--o-mu);margin-top:3px}\
.og-pc .pr{display:block;font:500 15px/1 var(--o-s);margin-top:8px}\
.og-pc .cu{display:block;font:400 12px/1.3 var(--o-s);color:var(--o-ro);margin-top:4px}\
.og-pc .tl{display:flex;gap:3px;flex-wrap:wrap;margin-top:8px}\
.og-pc .tl i{font:500 10.5px/1 var(--o-s);font-style:normal;padding:4px 5px;border:1px solid var(--o-li);color:var(--o-ne)}\
.og-pc .tl i.no{color:#bbb;text-decoration:line-through}\
.og-vc{grid-column:1/-1;padding:30px 10px;text-align:center;font:300 15px/1.5 var(--o-s);color:var(--o-mu)}\
.og-sk{display:block;aspect-ratio:1/1.5;background:linear-gradient(90deg,#ece5db,#f7f3ee,#ece5db);background-size:200% 100%;animation:ogSk 1.3s infinite}\
@keyframes ogSk{to{background-position:-200% 0}}\
.og-le .lay{display:grid;grid-template-columns:1fr;gap:18px;margin-top:26px}\
.og-le .yr{font:400 clamp(90px,30vw,200px)/.8 var(--o-b);color:transparent;-webkit-text-stroke:1px rgba(247,243,238,.35);letter-spacing:-.03em}\
.og-le .yr b{font-weight:400;color:var(--o-ma);-webkit-text-stroke:0}\
.og-le .tl{display:grid;margin-top:8px}\
.og-le .tl div{display:grid;grid-template-columns:78px 1fr;gap:14px;padding:16px 0;border-top:1px solid rgba(247,243,238,.14)}\
.og-le .tl strong{font:400 26px/1 var(--o-b);color:#e8b4b0}\
.og-le .tl span{font:300 14.5px/1.5 var(--o-s);color:rgba(247,243,238,.78)}\
.og-le .vv{display:grid;grid-template-columns:1.2fr .8fr;gap:8px}\
.og-le .vv figure{aspect-ratio:9/15;overflow:hidden}\
.og-le .vv figure:last-child{margin-top:60px}\
.og-ar .lay{display:grid;grid-template-columns:1fr;gap:14px;margin-top:26px}\
.og-ar .big{position:relative;aspect-ratio:4/5;overflow:hidden}\
.og-ar .big .q{position:absolute;left:16px;right:16px;bottom:16px;color:#fff;font:400 24px/1.2 var(--o-b);font-style:italic;text-shadow:0 2px 20px rgba(0,0,0,.4)}\
.og-ar .ps{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}\
.og-ar .ps div{background:#fff;padding:14px 10px;text-align:center}\
.og-ar .ps b{display:block;font:400 22px/1 var(--o-b);color:var(--o-ro)}\
.og-ar .ps span{display:block;font:500 9.5px/1.35 var(--o-s);letter-spacing:.16em;text-transform:uppercase;color:var(--o-mu);margin-top:7px}\
.og-es .rl{display:flex;gap:8px;overflow-x:auto;margin:26px -20px 0;padding:0 20px 6px;scroll-snap-type:x mandatory;scrollbar-width:none}\
.og-es .rl::-webkit-scrollbar{display:none}\
.og-es .rl a{flex:none;width:70vw;max-width:340px;scroll-snap-align:start}\
.og-es .rl figure{aspect-ratio:4/5;overflow:hidden}\
.og-es .rl b{display:block;font:400 20px/1.2 var(--o-b);margin-top:10px}\
.og-es .rl span{display:block;font:500 10.5px/1 var(--o-s);letter-spacing:.2em;text-transform:uppercase;color:var(--o-mu);margin-top:6px}\
.og-lk .lay{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:26px}\
.og-lk figure{position:relative;aspect-ratio:9/16;overflow:hidden}\
.og-lk figure span{position:absolute;left:0;right:0;bottom:0;padding:30px 8px 10px;background:linear-gradient(180deg,transparent,rgba(0,0,0,.6));color:#fff;font:400 15px/1.1 var(--o-b);font-style:italic;text-align:center}\
.og-be{padding:0!important}\
.og-be .g{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--o-li)}\
.og-be .g div{padding:24px 16px;border-bottom:1px solid var(--o-li);border-right:1px solid var(--o-li)}\
.og-be .g div:nth-child(2n){border-right:0}\
.og-be .g svg{color:var(--o-ro)}\
.og-be .g b{display:block;font:400 19px/1.15 var(--o-b);margin-top:10px}\
.og-be .g span{display:block;font:300 13px/1.45 var(--o-s);color:var(--o-mu);margin-top:5px}\
.og-lo .lay{display:grid;grid-template-columns:1fr;gap:16px;margin-top:26px}\
.og-lo figure{aspect-ratio:4/5;overflow:hidden}\
.og-lo .dr{border-top:1px solid var(--o-ne);padding-top:18px}\
.og-lo .dr b{display:block;font:400 34px/1.05 var(--o-b)}\
.og-lo .dr span{display:block;font:300 15px/1.5 var(--o-s);color:var(--o-mu);margin-top:8px}\
.og-lo .dr .bts{display:grid;gap:8px;margin-top:18px}\
.og-ig .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:24px}\
.og-ig .g3>*{aspect-ratio:4/5;overflow:hidden}\
.og-ig .g3 img{width:100%;height:100%;object-fit:cover}\
.og-ig .bt{margin-top:16px;width:100%}\
.og-fin{position:relative;padding:0!important;height:80svh;min-height:520px;max-height:820px;color:#fff;overflow:hidden}\
.og-fin video{position:absolute;inset:0}\
.og-fin:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.1),rgba(0,0,0,.7))}\
.og-fin .tx{position:absolute;left:20px;right:20px;bottom:40px;z-index:2;text-align:center}\
.og-fin h2{color:#fff;font-size:clamp(36px,9.5vw,72px)}\
.og-fin h2 em{color:#fff}\
.og-fin p{font:300 15.5px/1.5 var(--o-s);margin:12px 0 22px;opacity:.9}\
.og-cb{margin:0 0 22px}\
.og-cb .in{display:grid;grid-template-columns:1fr 112px;gap:14px;align-items:center;padding:18px 16px;background:var(--o-pi)}\
.og-cb figure{aspect-ratio:9/14;overflow:hidden}\
.og-cb .sb{font-size:9.5px}\
.og-cb b{display:block;font:400 30px/1.05 var(--o-b);margin-top:8px}\
.og-cb b em{font-style:italic;color:var(--o-ro)}\
.og-cb .s{display:block;font:300 13.5px/1.5 var(--o-s);color:var(--o-mu);margin-top:6px}\
.og-cb .tt{display:flex;gap:4px;flex-wrap:wrap;margin-top:12px}\
.og-cb .tt a{font:500 12px/1 var(--o-s);padding:8px 9px;background:#fff}\
.og-fx{margin-top:12px}\
.og-fx .wab{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:50px;background:#1f8f4e;color:#fff!important;font:500 11px/1 'Jost',sans-serif;letter-spacing:.2em;text-transform:uppercase;text-decoration:none!important}\
.og-fx .lnk{display:flex;gap:16px;margin-top:12px;flex-wrap:wrap}\
.og-fx .lnk a{display:inline-flex;align-items:center;gap:6px;font:500 13px/1 'Jost',sans-serif;color:var(--o-ne)!important;border-bottom:1px solid currentColor;padding-bottom:2px;text-decoration:none!important}\
.og-fx .nota{margin-top:14px;padding:16px;background:var(--o-pi);font:300 13.5px/1.55 'Jost',sans-serif}\
.og-fx .nota b{display:block;font:400 18px/1.2 'Bodoni Moda',serif;margin-bottom:4px}\
.og-fx .st{margin-top:12px;font:400 13px/1.4 'Jost',sans-serif;color:var(--o-ro)}\
.og-px{background:var(--o-ma);padding:56px 20px;margin-top:30px}\
.og-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:22px}\
.og-px .vv figure{aspect-ratio:9/15;overflow:hidden}\
.og-px .ff{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}\
.og-px .ff img{width:100%;aspect-ratio:4/5;object-fit:cover}\
.og-px .og-be{margin-top:22px}\
.og-px .cmb{margin-top:28px}\
.og-px .cmb .tt{font:400 26px/1.1 var(--o-b)}\
.og-px .cmb .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}\
.og-px .cmb img{width:100%;aspect-ratio:1/1;object-fit:cover;background:#efe9e1}\
.og-px .cmb b{display:block;font:400 13px/1.2 var(--o-b);margin-top:6px}\
.og-px .cmb i{display:block;font:500 12px/1 var(--o-s);font-style:normal;margin-top:4px}\
.og-tip{display:grid;grid-template-columns:40px 1fr;gap:12px;margin:14px 0 6px;padding:14px;background:var(--o-ne);color:var(--o-ma)}\
.og-tip i{width:40px;height:40px;border-radius:50%;background:var(--o-ro);display:grid;place-items:center;font:italic 400 18px/1 'Bodoni Moda',serif;color:#fff}\
.og-tip small{display:block;font:500 9.5px/1 'Jost',sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#e8b4b0}\
.og-tip p{font:300 13px/1.45 'Jost',sans-serif;margin:5px 0 0}\
.og-cx{margin:10px 0 8px}\
.og-cx .tt{font:400 19px/1 'Bodoni Moda',serif}\
.og-cx .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}\
.og-cx img{width:100%;aspect-ratio:1/1;object-fit:cover;background:#efe9e1}\
.og-cx b{display:block;font:400 12px/1.2 'Bodoni Moda',serif;margin-top:5px}\
.og-cx i{display:block;font:500 11.5px/1 'Jost',sans-serif;font-style:normal;margin-top:3px}\
.og-intro{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;background:#F7F3EE;transition:opacity .8s,visibility .8s}\
.og-intro.fuera{opacity:0;visibility:hidden}\
.og-intro .w{text-align:center;color:#151313}\
.og-intro .an{font:400 64px/1 'Bodoni Moda',serif;letter-spacing:-.02em;font-variant-numeric:tabular-nums}\
.og-intro .ln{width:0;height:1px;background:#B3121D;margin:18px auto;animation:ogLn 1.6s .2s ease forwards}\
.og-intro b{display:block;font:500 46px/1 'Bodoni Moda',serif;letter-spacing:.06em;color:#B3121D;opacity:0;animation:ogF .7s 1.4s forwards}\
.og-intro small{display:block;margin-top:12px;font:500 10.5px/1 'Jost',sans-serif;letter-spacing:.32em;text-transform:uppercase;opacity:0;animation:ogF .7s 1.7s forwards}\
@keyframes ogLn{to{width:160px}}\
@keyframes ogF{to{opacity:1}}\
@media(min-width:900px){\
.og-home section{padding:110px 48px}\
.og-hero .tx,.og-hero .an{left:48px;right:48px}\
.og-ta .nums{max-width:640px}\
.og-gr{grid-template-columns:repeat(4,1fr);gap:28px 16px}\
.og-le .lay{grid-template-columns:1fr 1fr;gap:56px;align-items:center}\
.og-ar .lay{grid-template-columns:1fr 1fr;gap:40px;align-items:end}\
.og-es .rl{margin:26px 0 0;padding:0}\
.og-be .g{grid-template-columns:repeat(4,1fr)}\
.og-be .g div:nth-child(2n){border-right:1px solid var(--o-li)}\
.og-lo .lay{grid-template-columns:1fr 1fr;gap:48px;align-items:center}\
.og-ig .g3{grid-template-columns:repeat(6,1fr)}\
.og-ig .bt{width:auto}\
.og-cb .in{grid-template-columns:1fr 150px;padding:26px}\
.og-px{padding:90px 48px}\
.og-px .vv{grid-template-columns:repeat(2,minmax(0,300px))}\
.og-px .ff{grid-template-columns:repeat(3,minmax(0,200px))}\
.og-px .cmb .gr{grid-template-columns:repeat(3,minmax(0,200px))}\
}\
html body.template-home .js-home-sections-container>*:not(.og-home){display:none!important}\
";
  var st = document.createElement('style'); st.id = 'og-css'; st.textContent = css; document.head.appendChild(st);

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

  // ---------- productos en vivo, con stock por talle ----------
  var cache = {};
  function grande(u) { return u ? 'https:' + u.replace(/^https?:/, '').replace(/-\d+-0\.(webp|jpg|jpeg|png)$/, '-640-0.$1') : ''; }
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), vistos = {};
      return $$('.js-item-product', doc).map(function (it) {
        var a = $('a[href*="/productos/"]', it), ims = $$('img', it);
        var srcs = ims.map(function (im) { var s = im.getAttribute('srcset') || im.getAttribute('data-srcset') || im.getAttribute('data-src') || im.getAttribute('src') || ''; var m = s.match(/(\/\/[^\s,]+?\.(?:webp|jpg|jpeg|png))/); return m ? grande(m[1]) : ''; }).filter(Boolean);
        var vs = []; try { vs = JSON.parse((it.querySelector('[data-variants]') || it).getAttribute('data-variants') || '[]'); } catch (e) {}
        var talles = {}, precio = 0, antes = 0;
        vs.forEach(function (v) {
          if (!precio) { precio = v.price_number || 0; antes = v.compare_at_price_number || 0; }
          ['option0', 'option1', 'option2'].forEach(function (k) { var o = String(v[k] || ''); if (/^(3[3-9]|4[0-4])$/.test(o)) talles[o] = (talles[o] || 0) + (v.available === false ? 0 : (v.stock == null ? 1 : v.stock)); });
        });
        var nm = ((a && (a.getAttribute('title') || a.getAttribute('aria-label'))) || '').trim(), pr = nm.split('/');
        return { url: a ? new URL(a.getAttribute('href'), location.href).pathname : '#', nombre: nm, modelo: pr[0].trim(), color: (pr[1] || '').trim(), img: srcs[0] || '', img2: srcs[1] || '', precio: precio, antes: antes > precio ? antes : 0, talles: talles };
      }).filter(function (p) { if (!p.img || !p.nombre || vistos[p.url]) return false; vistos[p.url] = 1; return true; });
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function todos() {
    return Promise.all(['/productos/', '/sandalias1/', '/zapatos/', '/botas/', '/zapatillas/', '/espa/'].map(traer)).then(function (ls) {
      var v = {}, out = []; ls.forEach(function (l) { l.forEach(function (p) { if (!v[p.url]) { v[p.url] = 1; out.push(p); } }); }); return out;
    });
  }
  function cuotas(p) { return p.precio >= 149000 ? '6 cuotas sin interés de ' + plata(p.precio / 6) : ''; }
  function tarjeta(p, talle) {
    var ts = Object.keys(p.talles).sort();
    var tag = talle ? '<span class="tg r">Talle ' + talle + (p.talles[talle] === 1 ? ' · último' : '') + '</span>' : (p.antes ? '<span class="tg r">Oferta</span>' : '');
    return '<a class="og-pc" href="' + p.url + '"><span class="ft"><img loading="lazy" src="' + p.img + '" alt="">' + (p.img2 ? '<img loading="lazy" src="' + p.img2 + '" alt="">' : '') + tag + '</span>' +
      '<span class="nm">' + esc(p.modelo) + '</span>' + (p.color ? '<span class="cl">' + esc(p.color) + '</span>' : '') +
      '<span class="pr">' + plata(p.precio) + '</span>' + (cuotas(p) ? '<span class="cu">' + cuotas(p) + '</span>' : '') +
      (ts.length ? '<span class="tl">' + ts.map(function (t) { return '<i' + (p.talles[t] > 0 ? '' : ' class="no"') + '>' + t + '</i>'; }).join('') + '</span>' : '') + '</a>';
  }
  function sk(n) { var s = ''; for (var i = 0; i < n; i++) s += '<span class="og-sk"></span>'; return s; }

  // ---------- tu talle ----------
  function buscador(sec) {
    var nums = $('.nums', sec), gr = $('.og-gr', sec), inf = $('.inf span', sec), sel = '37';
    nums.innerHTML = TALLES.map(function (t) { return '<button type="button" data-t="' + t + '">' + t + '</button>'; }).join('');
    function pintar() {
      $$('button', nums).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-t') === sel); });
      gr.innerHTML = sk(4);
      todos().then(function (ps) {
        var hay = ps.filter(function (p) { return p.talles[sel] > 0; });
        inf.textContent = hay.length ? hay.length + ' modelos con tu talle ' + sel + ' en stock' : 'Sin modelos en talle ' + sel + ' ahora';
        gr.innerHTML = hay.length ? hay.slice(0, 8).map(function (p) { return tarjeta(p, sel); }).join('') : '<div class="og-vc">Escribinos y te avisamos cuando entre tu talle.</div>';
      });
    }
    nums.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; sel = b.getAttribute('data-t'); pintar(); });
    pintar();
  }

  // ---------- portada ----------
  var BENEF = '<div>' + ICO.cuotas + '<b>6 cuotas sin interés</b><span>En compras desde $149.000.</span></div>' +
    '<div>' + ICO.camion + '<b>Envío gratis</b><span>Desde $200.000 a puntos de retiro.</span></div>' +
    '<div>' + ICO.rayo + '<b>Envío súper rápido</b><span>A CABA y GBA, y envíos a todo el país.</span></div>' +
    '<div>' + ICO.tienda + '<b>Local en Belgrano</b><span>Av. Cabildo 1582, CABA.</span></div>';
  function portada() {
    var cont = $('.js-home-sections-container');
    if (!cont || $('.og-home')) return;
    var ba = '<span>Legado familiar desde 1951</span><span>6 cuotas sin interés desde $149.000</span><span>Envíos a todo el país</span><span>Av. Cabildo 1582</span><span>Hecho a mano</span>';
    var home = h('<div class="og og-home">' +
      '<section class="og-hero">' + vid('v01', 'autoplay') +
        '<div class="an"><span>OGGI</span><span>Desde 1951</span></div>' +
        '<div class="tx"><small>Zapatería · Belgrano</small><h1>Hecho a mano,<br><em>hace 75 años.</em></h1>' +
          '<p>Zapatos, sandalias, espadrilles y carteras confeccionados por nuestros artesanos con materiales seleccionados.</p>' +
          '<div class="bts"><a class="bt ma" href="/productos/">Ver colección</a><a class="bt ln" style="color:#fff;box-shadow:inset 0 0 0 1px #fff" href="#og-talle">Buscar mi talle</a></div></div></section>' +
      '<section class="og-ba"><div class="w">' + ba + ba + ba + '</div></section>' +
      '<section class="og-ta" id="og-talle"><div class="og-in"><span class="sb rv">Tu talle</span><h2 class="rv">Lo que hay<br><em>en tu número.</em></h2>' +
        '<p class="ld rv">Elegí tu talle y te mostramos solo los modelos que tenemos en stock para vos.</p>' +
        '<div class="nums rv"></div><div class="inf rv"><span>Buscando…</span><a href="/tabla-de-talles1/">' + ICO.regla + ' Tabla de talles</a></div><div class="og-gr"></div></div></section>' +
      '<section class="og-le og-ne"><div class="og-in"><div class="lay"><div class="rv"><span class="sb" style="color:#e8b4b0">Legado familiar</span>' +
        '<div class="yr">19<b>51</b></div><h2>Legado familiar,<br><em>un mismo oficio.</em></h2>' +
        '<div class="tl"><div><strong>1951</strong><span>Nace OGGI, una zapatería familiar.</span></div><div><strong>Hoy</strong><span>Diseños de la Arq. Alvarez, cofundadora y titular de OGGI.</span></div><div><strong>75</strong><span>Años de oficio artesanal, en Av. Cabildo 1582.</span></div></div></div>' +
        '<div class="vv rv"><figure>' + vid('v02') + '</figure><figure>' + vid('v10') + '</figure></div></div></div></section>' +
      '<section class="og-nv"><div class="og-in"><span class="sb rv">Nuevos ingresos</span><h2 class="rv">La colección<br><em>de verano.</em></h2><div class="og-gr"></div>' +
        '<div class="rv" style="margin-top:26px"><a class="bt ne" href="/productos/">Ver todo ' + ICO.flecha + '</a></div></div></section>' +
      '<section class="og-ar og-pi"><div class="og-in"><span class="sb rv">Hecho a mano</span><h2 class="rv">De la naturaleza<br><em>a tus pies.</em></h2>' +
        '<div class="lay"><div class="big rv">' + vid('v04') + '<span class="q">Piezas únicas y diseños exclusivos, para acompañarte en cada paso.</span></div>' +
        '<div class="rv"><p class="ld" style="margin-top:0">Así empieza la historia de nuestras espadrilles: con la textura del yute y el trabajo de nuestros artesanos.</p>' +
        '<div class="ps" style="margin-top:18px"><div><b>1951</b><span>Desde</span></div><div><b>75</b><span>Años de oficio</span></div><div><b>A mano</b><span>Confección</span></div></div>' +
        '<div style="margin-top:18px"><a class="bt ne" href="/espa/">Ver espadrilles</a></div></div></div></div></section>' +
      '<section class="og-es"><div class="og-in"><span class="sb rv">Espadrilles</span><h2 class="rv">Un verano.<br><em>Infinitos planes.</em></h2>' +
        '<div class="rl rv">' + [['f07', 'Natural', 'Ver espadrilles'], ['f08', 'Chocolate', 'Ver espadrilles'], ['f09', 'Negro', 'Ver espadrilles'], ['f10', 'Chocolate', 'Ver espadrilles'], ['f11', 'Negro', 'Ver espadrilles']].map(function (x) {
          return '<a href="/espa/"><figure>' + img(x[0]) + '</figure><b>' + x[1] + '</b><span>' + x[2] + '</span></a>';
        }).join('') + '</div></div></section>' +
      '<section class="og-lk og-pi"><div class="og-in"><span class="sb rv">Looks</span><h2 class="rv">Empezá por<br><em>los zapatos.</em></h2><p class="ld rv">Un mismo look cambia por completo con el par indicado.</p>' +
        '<div class="lay rv"><figure>' + vid('v07') + '<span>Sandalia Mel</span></figure><figure>' + vid('v08') + '<span>Look casamiento</span></figure><figure>' + vid('v09') + '<span>Los complementos</span></figure></div></div></section>' +
      '<section class="og-be"><div class="g">' + BENEF + '</div></section>' +
      '<section class="og-lo"><div class="og-in"><span class="sb rv">El local</span><h2 class="rv">Te esperamos<br><em>en Belgrano.</em></h2>' +
        '<div class="lay"><figure class="rv">' + vid('v06') + '</figure><div class="dr rv"><b>Av. Cabildo 1582</b><span>Belgrano, Ciudad de Buenos Aires. Vení a probarte tu par y conocer toda la colección.</span>' +
          '<div class="bts"><a class="bt ne" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('OGGI Zapatería, Av. Cabildo 1582, CABA') + '" target="_blank" rel="noopener">' + ICO.pin + ' Cómo llegar</a>' +
          '<a class="bt wa" href="' + wa('Hola OGGI! Quería hacer una consulta.') + '" target="_blank" rel="noopener">' + ICO.wa + ' Escribinos</a></div></div></div></div></section>' +
      '<section class="og-ig og-pi"><div class="og-in"><span class="sb rv">@oggizapateria</span><h2 class="rv">Nos siguen<br><em>186 mil.</em></h2>' +
        '<div class="g3 rv">' + ['f04', 'f15', 'f17', 'f22', 'f12', 'f25'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener">' + img(f) + '</a>'; }).join('') + '</div>' +
        '<a class="bt ne rv" href="' + IG + '" target="_blank" rel="noopener">Seguinos en Instagram</a></div></section>' +
      '<section class="og-fin">' + vid('v05') + '<div class="tx"><span class="sb" style="color:#fff">OGGI Zapatería</span><h2>Caminando con vos<br><em>desde 1951.</em></h2><p>6 cuotas sin interés desde $149.000 y envíos a todo el país.</p><a class="bt ma" href="/productos/">Comprar ahora</a></div></section>' +
    '</div>');
    cont.insertBefore(home, cont.firstChild);
    buscador($('.og-ta', home));
    var nv = $('.og-nv .og-gr', home); nv.innerHTML = sk(4);
    traer('/productos/').then(function (ps) { if (!ps.length) return quitar(nv); nv.innerHTML = ps.slice(0, 8).map(function (p) { return tarjeta(p); }).join(''); });
    revelar(home); videosVisibles(home);
  }

  // ---------- categorías ----------
  function categoria() {
    if ($('.og-cb')) return;
    var grid = $('.js-product-table');
    if (!grid) return;
    var r = location.pathname;
    var c = /sandalia/.test(r) ? ['Sandalias', 'de verano', 'Cuero y diseño, hechas a mano.', 'v07'] : /espa/.test(r) ? ['Espadrilles', 'de yute', 'De la naturaleza a tus pies.', 'v02'] : /cartera|accesorio/.test(r) ? ['Carteras', 'y accesorios', 'El complemento que hace al look.', 'v09'] : /zapato|bota|zapatilla/.test(r) ? ['Zapatos', 'con oficio', 'Comprar bien es elegir mejor.', 'v04'] : ['Toda', 'la colección', 'Legado familiar desde 1951.', 'v08'];
    var b = h('<div class="og og-cb"><div class="in"><div><span class="sb">OGGI</span><b>' + c[0] + ' <em>' + c[1] + '</em></b><span class="s">' + c[2] + '</span>' +
      '<div class="tt">' + TALLES.map(function (t) { return '<a href="/#og-talle">' + t + '</a>'; }).join('') + '</div></div><figure>' + vid(c[3]) + '</figure></div></div>');
    grid.parentNode.insertBefore(b, grid);
    videosVisibles(b);
  }

  // ---------- ficha ----------
  var MAT = [
    [/espadrill|yute|sitges/i, ['v02', 'v01'], ['f07', 'f08', 'f10'], 'Hechas', 'a mano.'],
    [/sandalia/i, ['v07', 'v08'], ['f17', 'f19', 'f24'], 'Tu sandalia', 'de verano.'],
    [/cartera|bolso|tote/i, ['v09', 'v03'], ['f13', 'f20', 'f22'], 'El complemento', 'justo.'],
    [/./, ['v04', 'v05'], ['f04', 'f15', 'f25'], 'Con oficio', 'desde 1951.']
  ];
  function ficha() {
    var nm = $('.js-product-name') || $('h1');
    if (!nm || $('.og-px')) return;
    var nombre = nm.textContent.trim(), m;
    for (var i = 0; i < MAT.length; i++) if (MAT[i][0].test(nombre)) { m = MAT[i]; break; }
    var add = $('#product_form .js-addtocart') || $('.js-addtocart');
    if (add && !$('.og-fx')) {
      var precio = (window.LS && LS.variants && LS.variants[0] && LS.variants[0].price_number) || 0;
      if (!precio) { var pd = $('#single-product .js-price-display, .js-price-display'); precio = pd ? parseFloat(pd.textContent.replace(/[^\d]/g, '')) || 0 : 0; }
      add.closest('form').insertAdjacentElement('afterend', h('<div class="og og-fx"><a class="wab" href="' + wa('Hola OGGI! Quería consultar por ' + nombre + '.') + '" target="_blank" rel="noopener">' + ICO.wa + ' Consultar talle o modelo</a>' +
        '<div class="lnk"><a href="/tabla-de-talles1/">' + ICO.regla + ' Tabla de talles</a><a href="/politica-de-devolucion/">Cambios y devoluciones</a></div>' +
        (precio >= 149000 ? '<div class="st">Hasta 6 cuotas sin interés de ' + plata(precio / 6) + '</div>' : '') +
        '<div class="nota"><b>OGGI · Desde 1951</b>Confeccionado a mano por nuestros artesanos. Probalo en nuestro local de Av. Cabildo 1582 o recibilo en tu casa.</div></div>'));
    }
    var bloque = h('<section class="og og-px"><div class="og-in">' +
      '<span class="sb rv">OGGI Zapatería</span><h2 class="rv">' + m[3] + ' <em>' + m[4] + '</em></h2>' +
      '<div class="vv rv">' + m[1].map(function (v) { return '<figure>' + vid(v) + '</figure>'; }).join('') + '</div>' +
      '<div class="ff rv">' + m[2].map(img).join('') + '</div>' +
      '<div class="og-be rv"><div class="g">' + BENEF + '</div></div>' +
      '<div class="cmb rv"><div class="tt">Completá el look</div><div class="gr">' + sk(3) + '</div></div>' +
    '</div></section>');
    var ref = $('[data-store="related-products"]');
    var sec = ref && (ref.closest('section') || ref);
    if (sec && sec.parentNode) sec.parentNode.insertBefore(bloque, sec); else { var f = $('[data-store=footer]') || $('footer'); f.parentNode.insertBefore(bloque, f); }
    traer('/productos/').then(function (ps) {
      var otros = ps.filter(function (p) { return p.nombre !== nombre; });
      var car = /cartera/i.test(nombre);
      var sel = otros.filter(function (p) { return car ? !/cartera/i.test(p.nombre) : /cartera/i.test(p.nombre); });
      sel = sel.concat(otros.filter(function (p) { return sel.indexOf(p) < 0; })).slice(0, 3);
      if (!sel.length) return quitar($('.cmb', bloque));
      $('.cmb .gr', bloque).innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(p.modelo) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('');
    });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent, 10) || 0 : 0; }
  function tip() {
    var modal = $('#modal-cart'); if (!modal) return;
    var lista = $('.js-ajax-cart-list', modal);
    if (!lista || !cantidad()) { quitar($('.og-tip', modal)); quitar($('.og-cx', modal)); return; }
    if ($('.og-tip', modal)) return;
    var txt = lista.textContent, car = /cartera/i.test(txt);
    var el = h('<div class="og og-tip"><i>O</i><div><small>Nota OGGI</small><p>' + (car ? 'Sumá unas sandalias al tono y el look queda completo.' : 'Los complementos hacen al look. Mirá nuestras carteras para acompañar tu par.') + ' Recordá: 6 cuotas sin interés desde $149.000.</p></div></div>');
    lista.insertAdjacentElement('afterend', el);
    var cx = h('<div class="og og-cx"><div class="tt">Completá el look</div><div class="gr"></div></div>');
    el.insertAdjacentElement('afterend', cx);
    traer('/productos/').then(function (ps) {
      var U = txt.toUpperCase();
      var libres = ps.filter(function (p) { return U.indexOf(p.modelo.toUpperCase()) < 0; });
      var sel = libres.filter(function (p) { return car ? !/cartera/i.test(p.nombre) : /cartera/i.test(p.nombre); });
      sel = sel.concat(libres.filter(function (p) { return sel.indexOf(p) < 0; })).slice(0, 3);
      if (!sel.length) return quitar(cx);
      $('.gr', cx).innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(p.modelo) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('');
    });
  }
  function alerta() {
    var m = $('#related-products-notification');
    var it = (m && m.querySelector('.js-cart-notification-item, .modal-body .row')) || $('.js-alert-added-to-cart .js-cart-notification-item');
    if (!it || (it.parentNode && it.parentNode.querySelector('.og-tip'))) return;
    var car = /cartera/i.test(($('.js-cart-notification-item-name') || {}).textContent || '');
    it.insertAdjacentElement('afterend', h('<div class="og og-tip" style="margin:12px 0 4px"><i>O</i><div><small>Nota OGGI</small><p>' + (car ? 'Sumá unas sandalias al tono y el look queda completo.' : 'Los complementos hacen al look, mirá las carteras de abajo.') + '</p></div></div>'));
  }
  function carrito() {
    alerta();
    var w = $('.js-cart-widget-amount');
    if (w && 'MutationObserver' in window) new MutationObserver(function () { setTimeout(tip, 600); setTimeout(alerta, 300); setTimeout(alerta, 1200); }).observe(w, { childList: true, characterData: true, subtree: true });
    tip();
    setInterval(function () { var m = $('#modal-cart'); if (m && /modal-show|show/.test(m.className)) tip(); }, 1500);
  }

  // ---------- comunes ----------
  function intro() {
    var ss; try { ss = window.sessionStorage; } catch (e) { return; }
    if (T !== 'home' || ss.getItem('ogIntro')) return;
    ss.setItem('ogIntro', '1');
    var el = h('<div class="og-intro"><div class="w"><div class="an">1951</div><div class="ln"></div><b>OGGI</b><small>75 años de oficio</small></div></div>');
    body.appendChild(el);
    var an = $('.an', el), y = 1951, t = setInterval(function () { y += 3; if (y >= 2026) { y = 2026; clearInterval(t); } an.textContent = y; }, 50);
    setTimeout(function () { el.classList.add('fuera'); setTimeout(function () { quitar(el); }, 900); }, 2900);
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
