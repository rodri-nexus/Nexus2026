/* Nevux · López Taibo (lopeztaibo.com.ar · Tiendanube, plantilla Ipanema)
   Estilo "Piedra y cuero": crema, piedra, bordó y tabaco. Al entrar, un sello lacrado marca
   el monograma LT y los años corren de 1897 a hoy; las losas de piedra se abren y aparece la tienda.
   Los títulos se marcan como un repujado en el cuero y las fotos se revelan con un corte de piedra.
   Reels y fotos de @lopeztaibo1897; productos, precios y textos de la propia tienda. */
(function () {
  if (window.__nvxLopezTaibo) return;
  window.__nvxLopezTaibo = 1;

  var M = 'https://nevux.ar/clientes/lopeztaibo/';
  var IG = 'https://www.instagram.com/lopeztaibo1897/';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';
  var ENVIO = 300000;

  var ICO = {
    flecha: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
    ok: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    cuotas: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="3" y="6" width="18" height="12" rx="1.5"/><path d="M3 10h18M7 15h4"/></svg>',
    banco: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3 9 12 4l9 5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18"/></svg>',
    camion: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 6h11v10H2zM13 9h4l3 3v4h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/></svg>',
    mundo: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.8 3.8 5.8 3.8 9s-1.2 6.2-3.8 9c-2.6-2.8-3.8-5.8-3.8-9S9.4 5.8 12 3Z"/></svg>',
    reloj: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    cinta: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3 7h18v4H3zM5 11h14v9H5zM12 7v13M12 7c-2-3-6-3-6 0M12 7c2-3 6-3 6 0"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></svg>',
    moto: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M8.5 16.5h5l3-6h-4M16.5 10.5 15 6h-3M5.5 16.5 9 10h4"/></svg>',
    regla: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.3"><path d="m3 16 13-13 5 5L8 21zM7 12l2 2M10 9l2 2M13 6l2 2"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };

  var css = [
    "@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500;600&display=swap');",
    ":root{--l-tinta:#16110d;--l-bordo:#5a1218;--l-bordo2:#7a1d24;--l-crema:#f4ece0;--l-papel:#faf6ef;--l-piedra:#cdbb9d;--l-piedra2:#e8dcc8;--l-tabaco:#8b4a26;--l-oro:#a8874f;--l-d:'Cormorant Garamond',Georgia,serif;--l-s:'Jost',system-ui,sans-serif}",
    ".ltx,.ltx *{box-sizing:border-box}",
    ".ltx{font-family:var(--l-s);color:var(--l-tinta);-webkit-font-smoothing:antialiased}",
    ".ltx img,.ltx video{display:block;max-width:100%}",
    ".ltx figure{margin:0}",
    ".ltx video,.ltx img{width:100%;height:100%;object-fit:cover}",
    ".ltx video{background:#2b211a}",
    ".ltx a{color:inherit;text-decoration:none}",
    ".ltx .wr{max-width:1180px;margin:0 auto}",
    ".ltx .et{display:inline-flex;align-items:center;gap:12px;font:500 10.5px/1 var(--l-s);letter-spacing:.34em;text-transform:uppercase;color:var(--l-tabaco)}",
    ".ltx .et:before,.ltx .et:after{content:'';width:18px;height:1px;background:currentColor;opacity:.6}",
    ".ltx h2{font:400 clamp(40px,11vw,84px)/.95 var(--l-d);letter-spacing:-.01em;margin:16px 0 0}",
    ".ltx h2 em,.ltx h1 em{font-style:italic}",
    ".ltx p.ld{font:400 15.5px/1.7 var(--l-s);color:#5b4d40;margin:16px 0 0;max-width:560px}",
    ".ltx .bt{display:inline-flex;align-items:center;justify-content:center;gap:12px;height:52px;padding:0 26px;font:500 11.5px/1 var(--l-s);letter-spacing:.22em;text-transform:uppercase;transition:background .3s,color .3s,transform .2s;white-space:nowrap}",
    ".ltx .bt:active{transform:scale(.97)}",
    ".ltx .bt.bo{background:var(--l-bordo);color:var(--l-crema)}",
    ".ltx .bt.cr{background:var(--l-crema);color:var(--l-tinta)}",
    ".ltx .bt.ln{border:1px solid currentColor}",
    ".ltx .bt svg{transition:transform .3s}.ltx .bt:hover svg{transform:translateX(4px)}",
    /* repujado de títulos, corte de piedra en fotos y subida de piezas */
    ".ltx .rv{opacity:0;transform:translateY(24px);transition:opacity 1s cubic-bezier(.2,.7,.2,1),transform 1s cubic-bezier(.2,.7,.2,1)}",
    ".ltx .rv.in{opacity:1;transform:none}",
    ".ltx h2.rv{transform:none;letter-spacing:.2em;filter:blur(6px);transition:opacity 1.2s,letter-spacing 1.6s cubic-bezier(.2,.8,.2,1),filter 1.2s}",
    ".ltx h2.rv.in{letter-spacing:-.01em;filter:none;text-shadow:0 1px 0 rgba(255,255,255,.35),0 -1px 0 rgba(0,0,0,.12)}",
    ".ltx .pc{clip-path:polygon(0 100%,14% 100%,31% 100%,48% 100%,63% 100%,80% 100%,100% 100%,100% 100%,0 100%);transition:clip-path 1.4s cubic-bezier(.7,0,.2,1)}",
    ".ltx .pc.in{clip-path:polygon(0 0,14% 0,31% 0,48% 0,63% 0,80% 0,100% 0,100% 100%,0 100%)}",
    ".ltx .pc.in>*{animation:lt-zoom 2.4s cubic-bezier(.2,.7,.2,1) both}",
    "@keyframes lt-zoom{from{transform:scale(1.14)}to{transform:none}}",
    ".ltx .sb{opacity:0;transform:translateY(34px)}",
    ".ltx .sb.in{opacity:1;transform:none;transition:opacity .9s,transform 1s cubic-bezier(.2,.8,.2,1)}",
    /* portada: se oculta lo original */
    "html body.template-home #MainContent>.ns-section:not(.lt-home){display:none!important}",
    ".lt-home{background:var(--l-papel);overflow:hidden}",
    /* hero */
    ".lt-hero{position:relative;height:calc(100svh - 110px);min-height:560px;max-height:920px;color:var(--l-crema);overflow:hidden;background:#1d1712}",
    ".lt-hero video{position:absolute;inset:-6% 0 0;height:112%;will-change:transform}",
    ".lt-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,13,10,.35),rgba(18,13,10,0) 28%,rgba(18,13,10,.15) 52%,rgba(18,13,10,.88))}",
    ".lt-hero .tx{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:0 22px 30px}",
    ".lt-hero .yr{display:flex;align-items:center;gap:14px;font:500 10.5px/1 var(--l-s);letter-spacing:.38em;text-transform:uppercase;color:var(--l-piedra)}",
    ".lt-hero .yr i{flex:0 0 46px;height:1px;background:var(--l-piedra)}",
    ".lt-hero h1{font:400 clamp(58px,17vw,150px)/.86 var(--l-d);margin:16px 0 0;letter-spacing:-.02em}",
    ".lt-hero h1 span{display:block;overflow:hidden}.lt-hero h1 span b{display:block;font-weight:400;transform:translateY(105%);animation:lt-sube 1.3s cubic-bezier(.2,.8,.2,1) forwards}",
    ".lt-hero h1 span:nth-child(2) b{animation-delay:.15s;font-style:italic;color:var(--l-piedra2)}",
    "@keyframes lt-sube{to{transform:none}}",
    ".lt-hero p{font:400 15px/1.6 var(--l-s);color:rgba(244,236,224,.86);margin:18px 0 0;max-width:430px}",
    ".lt-hero .bts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:24px;max-width:480px}",
    ".lt-hero .bts .bt{padding:0 12px;letter-spacing:.16em;font-size:10.5px}",
    ".lt-hero .bs{display:flex;justify-content:space-between;gap:10px;margin-top:22px;padding-top:16px;border-top:1px solid rgba(244,236,224,.22);font:500 9.5px/1.5 var(--l-s);letter-spacing:.2em;text-transform:uppercase;color:rgba(244,236,224,.7)}",
    ".lt-hero .bs b{display:block;font-weight:500;color:var(--l-crema)}",
    "@media(min-width:860px){.lt-hero .tx{padding:0 60px 60px}.lt-hero .bs{max-width:560px}}",
    /* cinta */
    ".lt-tk{background:var(--l-bordo);color:var(--l-crema);overflow:hidden;white-space:nowrap;padding:15px 0}",
    ".lt-tk div{display:inline-flex;animation:lt-tk 40s linear infinite}",
    ".lt-tk span{display:inline-flex;align-items:center;gap:22px;padding-right:22px;font:400 17px/1 var(--l-d);font-style:italic;letter-spacing:.02em}",
    ".lt-tk span:after{content:'';width:5px;height:5px;transform:rotate(45deg);background:var(--l-oro)}",
    "@keyframes lt-tk{to{transform:translateX(-50%)}}",
    /* antes de comprar (historia destacada) */
    ".lt-ac{padding:34px 22px 10px}",
    ".lt-ac .cj{display:grid;grid-template-columns:86px 1fr;gap:18px;align-items:center;max-width:720px;margin:0 auto}",
    ".lt-ac button{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:8px;font:500 9.5px/1 var(--l-s);letter-spacing:.18em;text-transform:uppercase;color:var(--l-tinta)}",
    ".lt-ac button i{display:block;width:78px;height:78px;border-radius:50%;padding:3px;background:conic-gradient(var(--l-oro),var(--l-bordo2),var(--l-tabaco),var(--l-oro));animation:lt-gira 6s linear infinite}",
    ".lt-ac button img{border-radius:50%;border:2px solid var(--l-papel);animation:lt-gira 6s linear infinite reverse}",
    "@keyframes lt-gira{to{transform:rotate(360deg)}}",
    ".lt-ac ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}",
    ".lt-ac li{display:flex;gap:12px;align-items:center;font:400 13.5px/1.35 var(--l-s);color:#4d4035}",
    ".lt-ac li svg{flex:0 0 auto;color:var(--l-tabaco);width:20px;height:20px}",
    /* caminos */
    ".lt-ca{padding:56px 0 64px}",
    ".lt-ca .hd{padding:0 22px}",
    ".lt-ca .g{display:grid;grid-auto-flow:column;grid-auto-columns:78%;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:30px 22px 6px;scrollbar-width:none}",
    ".lt-ca .g::-webkit-scrollbar{display:none}",
    ".lt-ca a{position:relative;display:block;height:480px;scroll-snap-align:center;overflow:hidden;color:var(--l-crema);background:#2b211a}",
    ".lt-ca a figure{position:absolute;inset:0}",
    ".lt-ca a:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(18,13,10,.82))}",
    ".lt-ca a div{position:absolute;left:20px;right:20px;bottom:22px;z-index:2}",
    ".lt-ca a small{font:500 10px/1 var(--l-s);letter-spacing:.32em;text-transform:uppercase;color:var(--l-piedra)}",
    ".lt-ca a b{display:block;font:400 48px/1 var(--l-d);margin-top:8px}",
    ".lt-ca a span{display:inline-flex;align-items:center;gap:10px;margin-top:12px;font:500 10.5px/1 var(--l-s);letter-spacing:.24em;text-transform:uppercase}",
    "@media(min-width:860px){.lt-ca .g{grid-auto-flow:row;grid-template-columns:repeat(3,1fr);padding:40px 60px 0;max-width:1300px;margin:0 auto}.lt-ca a{height:600px}.lt-ca .hd{text-align:center}}",
    /* productos */
    ".lt-pr{padding:60px 22px;background:var(--l-crema)}",
    ".lt-pr .tb{display:flex;gap:0;margin-top:24px;border-bottom:1px solid rgba(22,17,13,.15);overflow-x:auto;scrollbar-width:none}",
    ".lt-pr .tb button{all:unset;cursor:pointer;flex:1;text-align:center;padding:14px 8px;font:500 10.5px/1 var(--l-s);letter-spacing:.22em;text-transform:uppercase;color:#8a7a6a;border-bottom:2px solid transparent;transition:color .3s,border-color .3s;white-space:nowrap}",
    ".lt-pr .tb button.on{color:var(--l-bordo);border-color:var(--l-bordo)}",
    ".lt-grid{display:grid;grid-template-columns:1fr 1fr;gap:26px 12px;margin-top:26px}",
    "@media(min-width:860px){.lt-grid{grid-template-columns:repeat(4,1fr);gap:40px 22px}}",
    ".lt-pc{display:block}",
    ".lt-pc .ft{position:relative;display:block;aspect-ratio:3/4;overflow:hidden;background:#ece3d5}",
    ".lt-pc .ft img{transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}",
    ".lt-pc:hover .ft img{transform:scale(1.06)}",
    ".lt-pc .tg{position:absolute;left:8px;top:8px;display:flex;flex-direction:column;gap:4px;align-items:flex-start}",
    ".lt-pc .tg i{font:500 9px/1 var(--l-s);letter-spacing:.16em;text-transform:uppercase;font-style:normal;background:var(--l-papel);color:var(--l-tinta);padding:6px 8px}",
    ".lt-pc .tg i.of{background:var(--l-bordo);color:var(--l-crema)}",
    ".lt-pc .nm{display:block;font:500 18px/1.15 var(--l-d);margin-top:12px;min-height:42px}",
    ".lt-pc .pr{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;font:500 14px/1 var(--l-s);margin-top:8px}",
    ".lt-pc .pr s{font-size:12px;color:#9a8b7c}",
    ".lt-pc .cu{display:block;font:400 11.5px/1.35 var(--l-s);color:#6d5e50;margin-top:6px}",
    ".lt-pc .tr{display:block;font:500 11.5px/1.35 var(--l-s);color:var(--l-bordo2);margin-top:2px}",
    ".lt-pc.ag{opacity:.55}",
    ".lt-sk{display:block;aspect-ratio:3/4;background:linear-gradient(100deg,#ece3d5 40%,#f6efe4 50%,#ece3d5 60%);background-size:200% 100%;animation:lt-sk 1.3s linear infinite}",
    "@keyframes lt-sk{to{background-position:-200% 0}}",
    ".lt-pr .vm{display:flex;justify-content:center;margin-top:34px}",
    /* pedra i pell */
    ".lt-pp{position:relative;color:var(--l-crema);background:#17110d;overflow:hidden}",
    ".lt-pp .fd{position:absolute;inset:0;opacity:.55}",
    ".lt-pp .fd:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(23,17,13,.6),rgba(23,17,13,.2) 40%,rgba(23,17,13,.95))}",
    ".lt-pp .in{position:relative;z-index:2;padding:90px 22px 70px;text-align:center}",
    ".lt-pp .et{color:var(--l-piedra)}",
    ".lt-pp h2{font-size:clamp(50px,15vw,120px)}",
    ".lt-pp .cor{font:400 20px/1.5 var(--l-d);font-style:italic;color:var(--l-piedra2);max-width:520px;margin:22px auto 0}",
    ".lt-pp .mn{font:500 10.5px/1.9 var(--l-s);letter-spacing:.3em;text-transform:uppercase;color:var(--l-piedra);margin-top:18px}",
    ".lt-pp .vs{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;margin-top:44px;text-align:left}",
    ".lt-pp .vs a{position:relative;display:block;aspect-ratio:9/13;overflow:hidden;background:#2b211a}",
    ".lt-pp .vs a div{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:18px;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(14,10,8,.85));display:flex;justify-content:space-between;align-items:flex-end}",
    ".lt-pp .vs small{font:500 10px/1 var(--l-s);letter-spacing:.3em;text-transform:uppercase;color:var(--l-piedra)}",
    ".lt-pp .vs b{display:block;font:400 30px/1 var(--l-d);margin-top:6px}",
    "@media(min-width:860px){.lt-pp .vs{grid-template-columns:repeat(3,minmax(0,1fr));max-width:1100px;margin-left:auto;margin-right:auto}}",
    /* editorial */
    ".lt-ed{padding:64px 22px;background:var(--l-papel)}",
    ".lt-ed .g{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:30px}",
    ".lt-ed figure{position:relative;overflow:hidden;aspect-ratio:4/5}",
    ".lt-ed figure.al{grid-row:span 2;aspect-ratio:auto}",
    ".lt-ed figure.an{grid-column:span 2;aspect-ratio:16/10}",
    ".lt-ed figcaption{position:absolute;left:10px;bottom:10px;right:10px;font:500 9.5px/1.4 var(--l-s);letter-spacing:.18em;text-transform:uppercase;color:var(--l-crema);text-shadow:0 1px 8px rgba(0,0,0,.6)}",
    "@media(min-width:860px){.lt-ed .g{grid-template-columns:repeat(4,1fr)}.lt-ed figure.an{grid-column:span 2}}",
    /* línea de tiempo */
    ".lt-hi{padding:70px 0 60px;background:var(--l-piedra2);position:relative}",
    ".lt-hi .hd{padding:0 22px}",
    ".lt-hi .an{position:relative;font:400 clamp(110px,34vw,260px)/.8 var(--l-d);color:var(--l-bordo);margin:26px 22px 0;letter-spacing:-.03em;font-variant-numeric:lining-nums}",
    ".lt-hi .an small{position:absolute;right:0;bottom:12px;font:500 10px/1 var(--l-s);letter-spacing:.3em;text-transform:uppercase;color:var(--l-tabaco)}",
    ".lt-hi .ln{position:relative;height:1px;background:rgba(90,18,24,.25);margin:24px 22px 0}",
    ".lt-hi .ln i{position:absolute;left:0;top:-1px;height:3px;background:var(--l-bordo);transition:width .6s cubic-bezier(.2,.8,.2,1)}",
    ".lt-hi .g{display:grid;grid-auto-flow:column;grid-auto-columns:82%;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:24px 22px 8px;scrollbar-width:none}",
    ".lt-hi .g::-webkit-scrollbar{display:none}",
    ".lt-hi .it{scroll-snap-align:start;background:var(--l-papel);padding:22px;display:flex;flex-direction:column;gap:12px;opacity:.45;transform:scale(.96);transition:opacity .5s,transform .5s}",
    ".lt-hi .it.on{opacity:1;transform:none}",
    ".lt-hi .it figure{aspect-ratio:16/10;overflow:hidden}",
    ".lt-hi .it small{font:500 10px/1 var(--l-s);letter-spacing:.3em;text-transform:uppercase;color:var(--l-tabaco)}",
    ".lt-hi .it b{font:500 26px/1.1 var(--l-d)}",
    ".lt-hi .it p{font:400 14px/1.6 var(--l-s);color:#5b4d40;margin:0}",
    ".lt-hi .nv{display:flex;justify-content:space-between;align-items:center;padding:16px 22px 0}",
    ".lt-hi .nv span{font:500 10px/1 var(--l-s);letter-spacing:.26em;text-transform:uppercase;color:var(--l-tabaco)}",
    ".lt-hi .nv div{display:flex;gap:8px}",
    ".lt-hi .nv button{all:unset;cursor:pointer;width:44px;height:44px;border:1px solid rgba(90,18,24,.4);display:flex;align-items:center;justify-content:center;color:var(--l-bordo)}",
    ".lt-hi .nv button:first-child svg{transform:rotate(180deg)}",
    "@media(min-width:860px){.lt-hi .g{grid-auto-columns:38%;padding-left:60px}.lt-hi .hd,.lt-hi .nv{padding-left:60px;padding-right:60px}.lt-hi .an,.lt-hi .ln{margin-left:60px;margin-right:60px}}",
    /* la casa */
    ".lt-cs{padding:64px 22px;background:var(--l-tinta);color:var(--l-crema)}",
    ".lt-cs .lay{display:grid;gap:30px}",
    ".lt-cs figure{aspect-ratio:9/14;max-height:620px;overflow:hidden}",
    ".lt-cs .et{color:var(--l-piedra)}",
    ".lt-cs p.ld{color:rgba(244,236,224,.75)}",
    ".lt-cs ul{list-style:none;padding:0;margin:24px 0 0;display:grid;gap:14px}",
    ".lt-cs li{display:grid;grid-template-columns:40px 1fr;gap:12px;align-items:start;font:400 14px/1.5 var(--l-s);color:rgba(244,236,224,.8)}",
    ".lt-cs li svg{color:var(--l-oro);width:26px;height:26px}",
    ".lt-cs li b{display:block;font:500 20px/1.2 var(--l-d);color:var(--l-crema)}",
    ".lt-cs .bts{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}",
    "@media(min-width:860px){.lt-cs .lay{grid-template-columns:.8fr 1.2fr;gap:70px;align-items:center}}",
    /* cuidado */
    ".lt-cu{padding:64px 22px;background:var(--l-papel)}",
    ".lt-cu ol{list-style:none;margin:30px 0 0;padding:0;border-top:1px solid rgba(22,17,13,.14)}",
    ".lt-cu li{display:grid;grid-template-columns:56px 1fr;gap:10px;padding:18px 0;border-bottom:1px solid rgba(22,17,13,.14);font:400 14.5px/1.6 var(--l-s);color:#4d4035}",
    ".lt-cu li b{font:400 34px/1 var(--l-d);color:var(--l-bordo)}",
    ".lt-cu .nt{margin-top:22px;padding:18px 20px;background:var(--l-crema);font:400 17px/1.5 var(--l-d);font-style:italic;color:var(--l-tabaco)}",
    "@media(min-width:860px){.lt-cu .lay{display:grid;grid-template-columns:1fr 1fr;gap:60px}}",
    /* boutiques */
    ".lt-bq{padding:64px 22px;background:var(--l-bordo);color:var(--l-crema)}",
    ".lt-bq .et{color:var(--l-piedra)}",
    ".lt-bq .g{display:grid;gap:12px;margin-top:30px}",
    ".lt-bq .c{border:1px solid rgba(244,236,224,.22);padding:24px}",
    ".lt-bq .c small{font:500 10px/1 var(--l-s);letter-spacing:.32em;text-transform:uppercase;color:var(--l-piedra)}",
    ".lt-bq .c b{display:block;font:400 34px/1.05 var(--l-d);margin-top:10px}",
    ".lt-bq .c p{font:400 13.5px/1.7 var(--l-s);color:rgba(244,236,224,.8);margin:12px 0 0}",
    ".lt-bq .c a{display:inline-flex;align-items:center;gap:10px;margin-top:16px;font:500 10.5px/1 var(--l-s);letter-spacing:.22em;text-transform:uppercase;border-bottom:1px solid currentColor;padding-bottom:4px}",
    "@media(min-width:860px){.lt-bq .g{grid-template-columns:1fr 1fr}}",
    /* beneficios */
    ".lt-be{padding:44px 22px;background:var(--l-crema)}",
    ".lt-be .g{display:grid;grid-template-columns:1fr 1fr;gap:22px 14px;max-width:1100px;margin:0 auto}",
    ".lt-be div div{display:flex;flex-direction:column;gap:8px;font:400 12.5px/1.45 var(--l-s);color:#5b4d40}",
    ".lt-be svg{color:var(--l-bordo)}",
    ".lt-be b{font:500 17px/1.15 var(--l-d);color:var(--l-tinta)}",
    "@media(min-width:860px){.lt-be .g{grid-template-columns:repeat(4,1fr)}}",
    /* instagram */
    ".lt-ig{padding:64px 22px;background:var(--l-papel);text-align:center}",
    ".lt-ig .g{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:26px}",
    ".lt-ig .g a{aspect-ratio:1;overflow:hidden}",
    ".lt-ig .g img{transition:transform .8s}.lt-ig .g a:hover img{transform:scale(1.07)}",
    ".lt-ig .us{font:400 17px/1 var(--l-d);font-style:italic;color:var(--l-tabaco);margin-top:14px}",
    /* fin */
    ".lt-fn{position:relative;height:78svh;min-height:520px;color:var(--l-crema);overflow:hidden;display:flex;align-items:flex-end;background:#1d1712}",
    ".lt-fn figure{position:absolute;inset:0}",
    ".lt-fn:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,13,10,.1),rgba(18,13,10,.85))}",
    ".lt-fn .tx{position:relative;z-index:2;padding:0 22px 44px;width:100%;text-align:center}",
    ".lt-fn .mo{display:inline-flex;width:64px;height:64px;border:1px solid rgba(244,236,224,.5);align-items:center;justify-content:center;font:500 22px/1 var(--l-d);letter-spacing:.06em}",
    ".lt-fn h2{font-size:clamp(40px,11vw,86px)}",
    ".lt-fn .bt{margin-top:26px}",
    /* historia destacada (visor) */
    ".lt-hv{position:fixed;inset:0;z-index:100002;background:rgba(10,7,5,.92);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .3s}",
    ".lt-hv.on{opacity:1}",
    ".lt-hv .cj{position:relative;width:min(94vw,440px);height:min(86svh,780px);background:#1a130f;overflow:hidden;display:flex;flex-direction:column}",
    ".lt-hv .br{position:absolute;top:10px;left:10px;right:10px;z-index:3;display:flex;gap:4px}",
    ".lt-hv .br b{flex:1;height:2px;background:rgba(255,255,255,.3);overflow:hidden}",
    ".lt-hv .br b i{display:block;height:100%;width:0;background:#fff}",
    ".lt-hv .br b.ok i{width:100%}.lt-hv .br b.va i{animation:lt-hvb 6s linear forwards}",
    "@keyframes lt-hvb{to{width:100%}}",
    ".lt-hv .tp{position:absolute;top:50px;bottom:90px;width:40%;z-index:2}.lt-hv .tp.a{left:0}.lt-hv .tp.b{right:0}",
    ".lt-hv .us{position:absolute;top:22px;left:14px;z-index:3;display:flex;align-items:center;gap:8px;font:500 12px/1 var(--l-s);color:#fff}",
    ".lt-hv .us img{width:30px;height:30px;border-radius:50%}",
    ".lt-hv .cr{all:unset;cursor:pointer;position:absolute;top:18px;right:10px;z-index:4;color:#fff;padding:6px}",
    ".lt-hv .sl{flex:1;display:flex;align-items:center;justify-content:center;padding:60px 0 0;background:#f4ece0}",
    ".lt-hv .sl img{width:100%;height:auto;max-height:100%;object-fit:contain}",
    ".lt-hv .pie{padding:14px 16px 18px;background:#1a130f;color:var(--l-crema);display:flex;flex-direction:column;gap:12px}",
    ".lt-hv .pie p{margin:0;font:400 13px/1.5 var(--l-s);color:rgba(244,236,224,.8)}",
    ".lt-hv .pie .bt{height:46px}",
    /* intro: sello lacrado y losas de piedra */
    ".lt-intro{position:fixed;inset:0;z-index:100001;pointer-events:auto}",
    ".lt-intro .lo{position:absolute;left:0;right:0;height:50.5%;background:radial-gradient(120% 80% at 30% 20%,#efe5d3,#d9c8ab 60%,#c8b491);overflow:hidden;transition:transform 1.2s cubic-bezier(.75,0,.2,1)}",
    ".lt-intro .lo:before{content:'';position:absolute;inset:0;opacity:.5;background:repeating-radial-gradient(circle at 20% 30%,rgba(120,95,60,.08) 0 2px,transparent 2px 9px),repeating-linear-gradient(115deg,rgba(255,255,255,.08) 0 1px,transparent 1px 14px)}",
    ".lt-intro .lo.a{top:0}.lt-intro .lo.b{bottom:0}",
    ".lt-intro .lo.a:after,.lt-intro .lo.b:after{content:'';position:absolute;left:0;right:0;height:1px;background:rgba(90,60,30,.25)}",
    ".lt-intro .lo.a:after{bottom:0}.lt-intro .lo.b:after{top:0}",
    ".lt-intro.fuera .lo.a{transform:translateY(-101%)}.lt-intro.fuera .lo.b{transform:translateY(101%)}",
    ".lt-intro .cn{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;transition:opacity .5s}",
    ".lt-intro.fuera .cn{opacity:0}",
    ".lt-intro .se{position:relative;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#9b2f37,#6e161d 55%,#4a0c11);box-shadow:inset 0 -8px 18px rgba(0,0,0,.45),inset 0 6px 12px rgba(255,160,160,.18),0 24px 40px -14px rgba(60,10,14,.7);transform:scale(2.4) translateY(-40px);opacity:0;animation:lt-se .75s .25s cubic-bezier(.5,0,.3,1.4) forwards}",
    ".lt-intro .se:before{content:'';position:absolute;inset:-10px;border-radius:47% 53% 49% 51%/52% 46% 54% 48%;background:radial-gradient(circle at 40% 35%,#8d2830,#5e1218);z-index:-1;transform:scale(.6);animation:lt-de .6s .85s cubic-bezier(.2,1.4,.4,1) forwards}",
    ".lt-intro .se:after{content:'';position:absolute;inset:14px;border-radius:50%;border:1.5px solid rgba(0,0,0,.28);box-shadow:0 1px 0 rgba(255,190,190,.18)}",
    ".lt-intro .se b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:500 58px/1 var(--l-d);letter-spacing:.02em;color:#4a0c11;text-shadow:0 1px 0 rgba(255,170,170,.35),0 -1px 1px rgba(0,0,0,.5)}",
    "@keyframes lt-se{70%{transform:scale(.92);opacity:1}100%{transform:none;opacity:1}}",
    "@keyframes lt-de{to{transform:none}}",
    ".lt-intro .an{font:400 64px/1 var(--l-d);color:#3a2616;letter-spacing:.04em;font-variant-numeric:tabular-nums;opacity:0;animation:lt-ap .5s 1s forwards}",
    ".lt-intro .nm{font:500 11px/1 var(--l-s);letter-spacing:.5em;text-transform:uppercase;color:#5a3f28;opacity:0;animation:lt-ap .6s 1.3s forwards}",
    "@keyframes lt-ap{to{opacity:1}}",
    /* categoría */
    ".lt-cb{padding:0 0 10px}",
    ".lt-cb .cj{position:relative;height:300px;overflow:hidden;color:var(--l-crema);display:flex;align-items:flex-end;background:#1d1712}",
    ".lt-cb .cj figure{position:absolute;inset:0}",
    ".lt-cb .cj:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,13,10,.05),rgba(18,13,10,.8))}",
    ".lt-cb .cj div{position:relative;z-index:2;padding:0 20px 22px}",
    ".lt-cb .et{color:var(--l-piedra)}",
    ".lt-cb b{display:block;font:400 52px/1 var(--l-d);margin-top:8px}",
    ".lt-cb p{font:400 13.5px/1.5 var(--l-s);color:rgba(244,236,224,.82);margin:8px 0 0;max-width:420px}",
    ".lt-cb .ch{display:flex;gap:8px;overflow-x:auto;padding:16px 16px 4px;scrollbar-width:none}",
    ".lt-cb .ch::-webkit-scrollbar{display:none}",
    ".lt-cb .ch a{flex:0 0 auto;padding:11px 16px;border:1px solid rgba(22,17,13,.2);font:500 10px/1 var(--l-s);letter-spacing:.2em;text-transform:uppercase}",
    ".lt-cb .ch a.on{background:var(--l-bordo);border-color:var(--l-bordo);color:var(--l-crema)}",
    ".lt-cb .bn{display:flex;gap:18px;overflow-x:auto;padding:14px 16px 6px;scrollbar-width:none;font:400 11.5px/1.3 var(--l-s);color:#5b4d40;white-space:nowrap}",
    ".lt-cb .bn span{display:inline-flex;align-items:center;gap:8px}.lt-cb .bn svg{width:18px;height:18px;color:var(--l-tabaco)}",
    /* ficha */
    "body.lt-p .js-product-name{font-family:var(--l-d)!important;font-weight:500!important;font-size:32px!important;line-height:1.05!important;letter-spacing:-.005em}",
    "body.lt-p .js-addtocart{background:var(--l-bordo)!important;border-color:var(--l-bordo)!important;color:var(--l-crema)!important;font-family:var(--l-s)!important;font-weight:500!important;letter-spacing:.22em!important;text-transform:uppercase!important;font-size:12px!important;border-radius:0!important;min-height:54px;transition:background .3s!important}",
    "body.lt-p .js-addtocart:hover{background:var(--l-bordo2)!important}",
    ".lt-fx{display:grid;gap:0;margin:6px 0 20px;border-top:1px solid rgba(22,17,13,.12)}",
    ".lt-fx>div{display:grid;grid-template-columns:30px 1fr;gap:12px;align-items:center;padding:13px 2px;border-bottom:1px solid rgba(22,17,13,.12)}",
    ".lt-fx svg{color:var(--l-tabaco)}",
    ".lt-fx b{display:block;font:500 13.5px/1.3 var(--l-s);color:var(--l-tinta)}",
    ".lt-fx span{display:block;font:400 12px/1.4 var(--l-s);color:#6d5e50;margin-top:2px}",
    ".lt-fx a{text-decoration:underline;text-underline-offset:3px}",
    ".lt-ds{background:var(--l-crema);padding:24px 20px;margin:0 0 18px}",
    ".lt-ds .hd{display:flex;align-items:center;justify-content:space-between;padding-bottom:14px;border-bottom:1px solid rgba(90,18,24,.2);font:500 10px/1 var(--l-s);letter-spacing:.3em;text-transform:uppercase;color:var(--l-tabaco)}",
    ".lt-ds .hd i{font:500 18px/1 var(--l-d);letter-spacing:.04em;font-style:normal;color:var(--l-bordo)}",
    ".lt-ds .lead{font:400 20px/1.4 var(--l-d);font-style:italic;color:var(--l-tinta);margin:16px 0 0}",
    ".lt-ds p{font:400 14px/1.7 var(--l-s);color:#4d4035;margin:12px 0 0}",
    ".lt-ds h4{font:500 10.5px/1 var(--l-s);letter-spacing:.3em;text-transform:uppercase;color:var(--l-bordo);margin:22px 0 0}",
    ".lt-ds ul{list-style:none;padding:0;margin:10px 0 0;display:grid;gap:8px}",
    ".lt-ds li{display:grid;grid-template-columns:18px 1fr;gap:8px;font:400 13.5px/1.55 var(--l-s);color:#4d4035}",
    ".lt-ds li svg{color:var(--l-tabaco);margin-top:4px}",
    "body.lt-dsok [data-store^='product-description'] .user-content>p{display:none}",
    "body.lt-dsok [data-store^='product-description'] .product-description-heading{display:none}",
    "body.lt-p [data-store^='product-description'] table{width:100%;border-collapse:collapse;font-family:var(--l-s)}",
    "body.lt-p [data-store^='product-description'] td,body.lt-p [data-store^='product-description'] th{border:1px solid rgba(22,17,13,.15)!important;padding:8px!important;text-align:center}",
    ".lt-px{padding:60px 22px;background:var(--l-papel)}",
    ".lt-px .lay{display:grid;gap:22px;margin-top:26px}",
    ".lt-px figure{aspect-ratio:4/5;overflow:hidden}",
    ".lt-px .tt{font:500 10.5px/1 var(--l-s);letter-spacing:.3em;text-transform:uppercase;color:var(--l-tabaco);margin-bottom:12px}",
    ".lt-px .sim .g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}",
    ".lt-px .sim a{display:block}",
    ".lt-px .sim img{aspect-ratio:3/4;height:auto}",
    ".lt-px .sim b{display:block;font:500 14px/1.15 var(--l-d);margin-top:8px}",
    ".lt-px .sim i{display:block;font:500 12px/1 var(--l-s);font-style:normal;margin-top:6px}",
    ".lt-px .be{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:20px}",
    ".lt-px .be div{background:var(--l-crema);padding:14px;font:400 12px/1.4 var(--l-s);color:#5b4d40}",
    ".lt-px .be svg{color:var(--l-bordo);display:block;margin-bottom:8px}",
    ".lt-px .be b{display:block;font:500 16px/1.15 var(--l-d);color:var(--l-tinta)}",
    "@media(min-width:860px){.lt-px .lay{grid-template-columns:.7fr 1.3fr;gap:50px;align-items:center}}",
    /* carrito */
    ".lt-cx{padding:16px;margin:10px 0;background:var(--l-crema)}",
    ".lt-cx .nt{display:grid;grid-template-columns:26px 1fr;gap:10px;align-items:center;font:400 12.5px/1.45 var(--l-s);color:#4d4035}",
    ".lt-cx .nt svg{color:var(--l-bordo)}",
    ".lt-cx .tt{font:500 10px/1 var(--l-s);letter-spacing:.3em;text-transform:uppercase;color:var(--l-tabaco);margin:16px 0 10px}",
    ".lt-cx .g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}",
    ".lt-cx .g a{display:block}",
    ".lt-cx .g img{aspect-ratio:3/4;height:auto}",
    ".lt-cx .g b{display:block;font:500 13px/1.15 var(--l-d);margin-top:6px}",
    ".lt-cx .g i{display:block;font:500 11.5px/1 var(--l-s);font-style:normal;margin-top:4px}",
    "@media (prefers-reduced-motion:reduce){.lt-intro{display:none}.ltx .rv,.ltx .sb,.ltx .pc{opacity:1!important;transform:none!important;clip-path:none!important;filter:none!important;letter-spacing:normal!important}}"
  ].join('\n');

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function vid(n, extra) { return '<video data-auto muted playsinline loop preload="metadata" poster="' + M + n + '.jpg" ' + (extra || '') + '><source src="' + M + n + '.mp4" type="video/mp4"></video>'; }
  function img(n) { return '<img loading="lazy" src="' + M + n + '.jpg" alt="">'; }
  function revelar(root) {
    var els = $$('.rv,.sb,.pc', root);
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e, i) { if (e.classList.contains('sb')) e.style.transitionDelay = ((i % 4) * 0.09) + 's'; io.observe(e); });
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
        try { vv = JSON.parse(it.getAttribute('data-variants') || '[]'); } catch (e) {}
        var disp = vv.filter(function (x) { return x.available; });
        var v = disp[0] || vv[0] || {};
        var src = v.image_url || '';
        if (!src) { var im = $('img', it); var ss = im ? (im.getAttribute('data-srcset') || im.getAttribute('srcset') || '') : ''; var m = ss.match(/(\/\/[^\s,]+?\.(?:webp|jpg|jpeg|png))/); src = m ? m[1] : ''; }
        if (src) src = (src.indexOf('//') === 0 ? 'https:' : '') + src.replace(/-\d+-\d+\.(webp|jpg|jpeg|png)$/, '-640-0.$1');
        var stock = disp.reduce(function (s, x) { return s + (x.stock == null ? 99 : x.stock); }, 0);
        var nm = (($('.js-item-name', it) || {}).textContent || (a && a.getAttribute('title')) || '').trim();
        var tr = v.price_with_payment_discount_short ? parseFloat(v.price_with_payment_discount_short.replace(/[^\d,]/g, '').replace(',', '.')) || 0 : 0;
        return { url: a ? a.getAttribute('href').split('?')[0] : '#', nombre: nm, img: src, precio: v.price_number || 0, antes: v.compare_at_price_number || 0, tr: tr, hay: disp.length > 0, stock: stock };
      }).filter(function (p) { if (!p.img || !p.nombre || !p.precio || vistos[p.url]) return false; vistos[p.url] = 1; return true; }).map(function (p) { if (p.antes <= p.precio) p.antes = 0; return p; });
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function tarjeta(p) {
    var tg = (p.antes ? '<i class="of">' + Math.round((1 - p.precio / p.antes) * 100) + '% off</i>' : '') + (p.precio >= ENVIO ? '<i>Envío gratis</i>' : '') + (p.hay && p.stock <= 2 ? '<i>Últimas unidades</i>' : '') + (!p.hay ? '<i>Sin stock</i>' : '');
    return '<a class="lt-pc sb' + (p.hay ? '' : ' ag') + '" href="' + p.url + '"><span class="ft"><img loading="lazy" src="' + p.img + '" alt=""><span class="tg">' + tg + '</span></span>' +
      '<span class="nm">' + esc(p.nombre) + '</span><span class="pr">' + plata(p.precio) + (p.antes ? '<s>' + plata(p.antes) + '</s>' : '') + '</span>' +
      '<span class="cu">6 cuotas sin interés de ' + plata(p.precio / 6) + '</span>' +
      (p.tr && p.tr < p.precio ? '<span class="tr">' + plata(p.tr) + ' con transferencia o efectivo</span>' : '') + '</a>';
  }
  function llenar(gr, ruta, n) {
    gr.innerHTML = '<span class="lt-sk"></span><span class="lt-sk"></span><span class="lt-sk"></span><span class="lt-sk"></span>';
    traer(ruta).then(function (ps) {
      ps = ps.filter(function (p) { return p.hay; }).concat(ps.filter(function (p) { return !p.hay; })).slice(0, n || 8);
      if (!ps.length) { gr.innerHTML = ''; return; }
      gr.innerHTML = ps.map(tarjeta).join('');
      revelar(gr);
    });
  }

  // ---------- historia destacada "Información" (de su Instagram) ----------
  var INFO = [
    { i: 'i1', p: 'Los pedidos requieren 24 horas de preparación. Si tenés dudas con el talle, el equipo mide el calzado o la prenda en el momento.' },
    { i: 'i2', p: 'Mercado Pago con todas las tarjetas, transferencia desde cualquier banco o billetera, y efectivo en Rapipago, Pago Fácil o en las boutiques.' },
    { i: 'i3', p: 'Enviamos a todo el país y también al exterior. La logística internacional se coordina una vez confirmado el pago.' },
    { i: 'i4', p: 'Recoleta, Av. Alvear 1902. Microcentro, Av. Corrientes 350. Retirar en las boutiques no tiene costo.', b: ['Ver toda la información', '/informacion/'] }
  ];
  function abrirInfo() {
    var n = 0, tm;
    var el = h('<div class="lt-hv ltx"><div class="cj"><div class="br">' + INFO.map(function () { return '<b><i></i></b>'; }).join('') + '</div>' +
      '<div class="us"><img src="' + M + 'h-info.jpg" alt="">lopeztaibo1897 · Información</div><button class="cr" aria-label="Cerrar">' + ICO.x + '</button>' +
      '<div class="sl"></div><div class="pie"></div><span class="tp a"></span><span class="tp b"></span></div></div>');
    body.appendChild(el); requestAnimationFrame(function () { el.classList.add('on'); });
    function cerrar() { clearTimeout(tm); el.classList.remove('on'); setTimeout(function () { quitar(el); }, 300); }
    function ver(i) {
      if (i < 0) i = 0; if (i >= INFO.length) return cerrar();
      n = i; var s = INFO[i];
      $$('.br b', el).forEach(function (b, j) { b.className = j < i ? 'ok' : j === i ? 'va' : ''; });
      $('.sl', el).innerHTML = '<img src="' + M + s.i + '.jpg" alt="">';
      $('.pie', el).innerHTML = '<p>' + s.p + '</p>' + (s.b ? '<a class="bt cr" href="' + s.b[1] + '">' + s.b[0] + ' ' + ICO.flecha + '</a>' : '');
      clearTimeout(tm); tm = setTimeout(function () { ver(n + 1); }, 6000);
    }
    $('.tp.a', el).onclick = function () { ver(n - 1); };
    $('.tp.b', el).onclick = function () { ver(n + 1); };
    $('.cr', el).onclick = cerrar;
    el.addEventListener('click', function (e) { if (e.target === el) cerrar(); });
    ver(0);
  }

  // ---------- línea de tiempo (de su página Nuestra historia) ----------
  var HIST = [
    [1897, 'El origen', 'Don Ricardo López Taibo abre su primer local en Reconquista 383. Se llamaba The London y, además de fabricar piezas propias, importaba calzado de Northampton y Chicago.', 'f04'],
    [1935, 'Para ellas', 'El público femenino pide creaciones especiales y abre el segundo local, exclusivo para mujeres, en Florida 889. En 1947 se muda a Florida 736.', 'f03'],
    [1950, 'El esplendor', 'Torneos de golf y polo que reunían a la sociedad porteña. Entre sus clientes estuvo Eduardo VIII, Príncipe de Gales.', 'f15'],
    [1958, 'Medalla de Oro', 'La casa cotiza en la Bolsa de Comercio de Buenos Aires y gana la Medalla de Oro en la Exposición Universal de Zapatos de Bruselas.', 'f05'],
    [1960, 'Corrientes', 'Hombre y mujer se unen en un solo espacio sobre la calle Corrientes, en pleno auge cultural y comercial.', 'f16'],
    [1995, 'Recoleta', 'Abre la tienda de Av. Alvear 1902, esquina Ayacucho, en el corazón de Recoleta.', 'f13'],
    [2027, 'Pedra i Pell', 'La colección Primavera Verano 2027, realizada en Mura, Barcelona. Piedra y cuero, dos materias que guardan la huella del tiempo.', 'f11']
  ];
  function lineaTiempo(sec) {
    var g = $('.g', sec), an = $('.an b', sec), ln = $('.ln i', sec), its = $$('.it', g), act = -1, cur = 1897, raf;
    function contar(a) {
      cancelAnimationFrame(raf); var de = cur, t0 = performance.now();
      (function paso(t) { var k = Math.min(1, (t - t0) / 700), e = 1 - Math.pow(1 - k, 3); cur = Math.round(de + (a - de) * e); an.textContent = cur; if (k < 1) raf = requestAnimationFrame(paso); })(t0);
    }
    function marcar(i) {
      if (i === act || i < 0 || i >= its.length) return; act = i;
      its.forEach(function (x, j) { x.classList.toggle('on', j === i); });
      contar(HIST[i][0]); ln.style.width = ((i + 1) / its.length * 100) + '%';
      $('.nv span', sec).textContent = (i + 1) + ' / ' + its.length;
    }
    g.addEventListener('scroll', function () {
      var r = g.getBoundingClientRect(), best = 0, bd = 1e9;
      its.forEach(function (x, j) { var d = Math.abs(x.getBoundingClientRect().left - r.left - 22); if (d < bd) { bd = d; best = j; } });
      marcar(best);
    }, { passive: true });
    function ir(d) { var i = Math.max(0, Math.min(its.length - 1, act + d)); g.scrollTo({ left: its[i].offsetLeft - 22, behavior: 'smooth' }); }
    $$('.nv button', sec)[0].onclick = function () { ir(-1); };
    $$('.nv button', sec)[1].onclick = function () { ir(1); };
    an.textContent = 1897; marcar(0);
  }

  // ---------- portada ----------
  function portada() {
    var main = $('#MainContent');
    if (!main || $('.lt-home')) return;
    var tk = ['6 cuotas sin interés con todas las tarjetas bancarias', '10% off pagando con transferencia o efectivo', 'Envío gratis desde $300.000', 'Envíos a todo el mundo', 'Retiro sin cargo en Recoleta y Microcentro', 'Artesanos del cuero desde 1897'];
    var tkh = tk.map(function (x) { return '<span>' + x + '</span>'; }).join('');
    var hist = HIST.map(function (x) { return '<div class="it"><figure>' + img(x[3]) + '</figure><small>' + (x[0] === 1950 || x[0] === 1960 ? 'Década del ' + String(x[0]).slice(2) : x[0]) + '</small><b>' + x[1] + '</b><p>' + x[2] + '</p></div>'; }).join('');
    var html =
      '<section class="ns-section lt-home ltx">' +
      '<div class="lt-hero"><video data-auto autoplay muted playsinline loop preload="auto" poster="' + M + 'm01.jpg"><source src="' + M + 'm01.mp4" type="video/mp4"></video>' +
        '<div class="tx"><div class="yr"><i></i>Artesanos del cuero desde 1897</div>' +
        '<h1><span><b>López</b></span><span><b>Taibo</b></span></h1>' +
        '<p>Pedra i Pell, Primavera Verano 2027. El tiempo deja su huella en lo que perdura.</p>' +
        '<div class="bts"><a class="bt cr" href="/ss27/">Colección SS27</a><a class="bt ln" href="/historia/">Nuestra historia</a></div>' +
        '<div class="bs"><span><b>Recoleta</b>Av. Alvear 1902</span><span><b>Microcentro</b>Av. Corrientes 350</span></div></div></div>' +
      '<div class="lt-tk"><div>' + tkh + tkh + '</div></div>' +
      '<div class="lt-ac"><div class="cj"><button type="button" class="lt-hl"><i><img src="' + M + 'h-info.jpg" alt=""></i>Información</button>' +
        '<ul><li>' + ICO.reloj + 'Cada pedido se prepara en 24 horas</li><li>' + ICO.regla + 'Te medimos la prenda o el calzado en el momento para sugerirte el talle</li><li>' + ICO.moto + 'Moto mensajería en CABA y envíos a todo el país</li></ul></div></div>' +
      '<div class="lt-ca"><div class="hd"><span class="et rv">Shop</span><h2 class="rv">Elegí tu <em>camino</em></h2></div><div class="g">' +
        '<a href="/hombre/" class="sb"><figure>' + vid('m06') + '</figure><div><small>Calzado, indumentaria y accesorios</small><b>Hombre</b><span>Ver todo ' + ICO.flecha + '</span></div></a>' +
        '<a href="/mujer/" class="sb"><figure>' + vid('m08') + '</figure><div><small>Calzado, indumentaria y accesorios</small><b>Mujer</b><span>Ver todo ' + ICO.flecha + '</span></div></a>' +
        '<a href="/accesorios-1te3x" class="sb"><figure>' + vid('m10') + '</figure><div><small>Bolsos, morrales y marroquinería</small><b>Accesorios</b><span>Ver todo ' + ICO.flecha + '</span></div></a>' +
      '</div></div>' +
      '<div class="lt-pr"><div class="wr"><span class="et rv">New in</span><h2 class="rv">Primavera <em>Verano 27</em></h2>' +
        '<div class="tb"><button class="on" data-r="/ss27/calzado-4a81y/">Calzado</button><button data-r="/ss27/indumentaria-1qllj/">Indumentaria</button><button data-r="/ss27/accesorios-pelyh/">Accesorios</button></div>' +
        '<div class="lt-grid"></div><div class="vm"><a class="bt bo" href="/ss27/">Ver la colección ' + ICO.flecha + '</a></div></div></div>' +
      '<div class="lt-pp"><figure class="fd">' + vid('m07') + '</figure><div class="in"><span class="et rv">[ Piedra y cuero ]</span><h2 class="rv">Pedra <em>i</em> Pell</h2>' +
        '<p class="cor rv">En ambas quedan las marcas del uso, del oficio y del paso de los años. La textura cambia, adquiere carácter y cuenta una historia.</p>' +
        '<p class="mn rv">Dos materias · Dos historias · Una misma forma de atravesar el tiempo</p>' +
        '<div class="vs">' +
          '<a href="/pedra-i-pell" class="pc">' + vid('m02') + '<div><span><small>Vol. I</small><b>Camino</b></span>' + ICO.flecha + '</div></a>' +
          '<a href="/pedra-i-pell" class="pc">' + vid('m03') + '<div><span><small>Vol. II</small><b>Materia</b></span>' + ICO.flecha + '</div></a>' +
          '<a href="/pedra-i-pell" class="pc">' + vid('m04') + '<div><span><small>Vol. III · Tiempo, uso, oficio</small><b>Huella</b></span>' + ICO.flecha + '</div></a>' +
        '</div></div></div>' +
      '<div class="lt-ed"><div class="wr"><span class="et rv">Realizado en Mura, Barcelona</span><h2 class="rv">Hechos para <em>durar</em></h2>' +
        '<div class="g"><figure class="pc al">' + img('f13') + '</figure><figure class="pc">' + img('f14') + '<figcaption>Mocasín Centurión en cuero trenzado</figcaption></figure><figure class="pc">' + img('f06') + '<figcaption>Sueco Donna con estribo</figcaption></figure>' +
        '<figure class="pc an">' + img('f09') + '</figure><figure class="pc">' + img('f07') + '</figure><figure class="pc">' + img('f02') + '</figure></div></div></div>' +
      '<div class="lt-hi"><div class="hd"><span class="et rv">Nuestra historia</span><h2 class="rv">Más de un siglo de <em>distinción</em></h2></div>' +
        '<div class="an"><b>1897</b><small>Desliza</small></div><div class="ln"><i></i></div><div class="g">' + hist + '</div>' +
        '<div class="nv"><span>1 / ' + HIST.length + '</span><div><button aria-label="Anterior">' + ICO.flecha + '</button><button aria-label="Siguiente">' + ICO.flecha + '</button></div></div></div>' +
      '<div class="lt-cs"><div class="wr lay"><figure class="pc">' + vid('m05') + '</figure><div><span class="et rv">La casa</span><h2 class="rv">Atendidos como <em>siempre</em></h2>' +
        '<p class="ld rv">En López Taibo nos esforzamos para que cada pieza que elijas sea perfecta para vos.</p>' +
        '<ul class="rv"><li>' + ICO.regla + '<span><b>El calce exacto</b>Nuestro equipo mide el calzado o la prenda extendida en el instante y te sugiere el talle según tus medidas.</span></li>' +
        '<li>' + ICO.cinta + '<span><b>Para regalar</b>Piezas de oficio en cuero, o la gift card para elegir con libertad sin depender de un talle.</span></li></ul>' +
        '<div class="bts rv"><a class="bt cr" href="/talles/">Guía de talles</a><a class="bt ln" href="/gift-card-1aglc/">Gift card</a></div></div></div></div>' +
      '<div class="lt-cu"><div class="wr lay"><div><span class="et rv">Cuidado del cuero</span><h2 class="rv">Mejora con el <em>tiempo</em></h2>' +
        '<p class="ld rv">Trabajamos con cuero vacuno 100% natural. Con el cuidado adecuado no solo dura muchos años, adquiere carácter y una pátina única.</p>' +
        '<div class="nt rv">Evitá el agua, el sol directo y guardarlo en lugares húmedos.</div></div>' +
        '<ol class="rv"><li><b>01</b>Cepillá suavemente con un cepillo de cerdas blandas para sacar polvo y suciedad.</li><li><b>02</b>Aplicá pomada para cuero del tono más cercano, o incolora.</li><li><b>03</b>Dejá actuar unos 20 minutos para que el cuero la absorba.</li><li><b>04</b>Una vez seco, cepillá con cepillo de abrillantado para retirar el excedente.</li><li><b>05</b>Para más brillo, pasá un paño seco y suave.</li></ol></div></div>' +
      '<div class="lt-bq"><div class="wr"><span class="et rv">Visitá nuestras boutiques</span><h2 class="rv">Un legado que se <em>visita</em></h2><div class="g">' +
        '<div class="c sb"><small>Recoleta</small><b>Av. Alvear 1902</b><p>Lunes a viernes de 10 a 19 h<br>Sábados y feriados de 10 a 16 h<br>+54 9 11 3396-1897</p><a href="https://www.google.com/maps/search/?api=1&query=Av.+Alvear+1902+Buenos+Aires" target="_blank" rel="noopener">Ver ubicación ' + ICO.flecha + '</a></div>' +
        '<div class="c sb"><small>Microcentro</small><b>Av. Corrientes 350</b><p>Lunes a viernes de 10 a 19 h<br>Sábados de 10 a 14 h<br>011 4328-2132</p><a href="https://www.google.com/maps/search/?api=1&query=Av.+Corrientes+350+Buenos+Aires" target="_blank" rel="noopener">Ver ubicación ' + ICO.flecha + '</a></div>' +
      '</div></div></div>' +
      '<div class="lt-be"><div class="g">' +
        '<div class="sb">' + ICO.cuotas + '<div><b>6 cuotas sin interés</b>Con todas las tarjetas bancarias.</div></div>' +
        '<div class="sb">' + ICO.banco + '<div><b>10% off</b>Pagando con transferencia o efectivo.</div></div>' +
        '<div class="sb">' + ICO.camion + '<div><b>Envío gratis</b>En compras desde $300.000.</div></div>' +
        '<div class="sb">' + ICO.mundo + '<div><b>Al mundo</b>Aceptamos compras internacionales.</div></div>' +
      '</div></div>' +
      '<div class="lt-ig"><span class="et rv">Instagram</span><h2 class="rv">Detalles de la <em>experiencia</em></h2><p class="us rv">@lopeztaibo1897</p><div class="g">' +
        ['f01', 'f08', 'f10', 'f12', 'f15', 'f03'].map(function (f) { return '<a class="sb" href="' + IG + '" target="_blank" rel="noopener">' + img(f) + '</a>'; }).join('') + '</div></div>' +
      '<div class="lt-fn"><figure>' + vid('m11') + '</figure><div class="tx"><span class="mo rv">LT</span><h2 class="rv">Un legado que se renueva en cada <em>detalle</em></h2><a class="bt cr rv" href="/productos">Ver todos los productos ' + ICO.flecha + '</a></div></div>' +
      '</section>';
    var sec = h(html);
    main.insertBefore(sec, main.firstChild);
    var gr = $('.lt-pr .lt-grid', sec);
    llenar(gr, '/ss27/calzado-4a81y/');
    $$('.lt-pr .tb button', sec).forEach(function (b) {
      b.onclick = function () { $$('.lt-pr .tb button', sec).forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); llenar(gr, b.getAttribute('data-r')); };
    });
    $('.lt-hl', sec).onclick = abrirInfo;
    lineaTiempo($('.lt-hi', sec));
    var hv = $('.lt-hero video', sec);
    window.addEventListener('scroll', function () { var y = window.scrollY; if (y < 900) hv.style.transform = 'translateY(' + (y * 0.25) + 'px)'; }, { passive: true });
    revelar(sec); videosVisibles(sec);
  }

  // ---------- categoría ----------
  var CATS = [
    [/^\/(ss27|pedra-i-pell|colecciones)/, 'Primavera Verano 2027', 'Pedra i Pell', 'Piedra y cuero. Realizado en Mura, Barcelona.', 'f11'],
    [/^\/hombre/, 'Shop', 'Hombre', 'Calzado, indumentaria y accesorios de puro cuero.', 'f15'],
    [/^\/mujer/, 'Shop', 'Mujer', 'Calzado, indumentaria y accesorios de puro cuero.', 'f07'],
    [/^\/calzado/, 'Shop', 'Calzado', 'Mocasines, zapatos y botinetas hechos para durar.', 'f14'],
    [/^\/indumentaria/, 'Shop', 'Indumentaria', 'Camisas, blazers y camperas de cuero.', 'f10'],
    [/^\/accesorios/, 'Shop', 'Accesorios', 'Bolsos, morrales y marroquinería.', 'f12'],
    [/^\/sale/, 'Oportunidades', 'Sale', 'Piezas de temporadas anteriores.', 'f05'],
    [/./, 'López Taibo', 'Colección', 'Artesanos del cuero desde 1897.', 'f01']
  ];
  var CHIPS = [['SS27', '/ss27/'], ['Hombre', '/hombre/'], ['Mujer', '/mujer/'], ['Calzado', '/calzado/'], ['Indumentaria', '/indumentaria/'], ['Accesorios', '/accesorios-1te3x'], ['Sale', '/sale1/']];
  function categoria() {
    if ($('.lt-cb')) return;
    var grid = $('.section-main-products-grid') || $('[data-store^="category-grid"]');
    var sec = grid && (grid.closest('.ns-section') || grid);
    if (!sec) return;
    var r = location.pathname, c = CATS[CATS.length - 1];
    for (var i = 0; i < CATS.length; i++) if (CATS[i][0].test(r)) { c = CATS[i]; break; }
    var b = h('<div class="ltx lt-cb"><div class="cj"><figure class="pc">' + img(c[4]) + '</figure><div><span class="et">' + c[1] + '</span><b>' + c[2] + '</b><p>' + c[3] + '</p></div></div>' +
      '<div class="ch">' + CHIPS.map(function (x) { return '<a href="' + x[1] + '"' + (r.indexOf(x[1].replace(/\/$/, '')) === 0 ? ' class="on"' : '') + '>' + x[0] + '</a>'; }).join('') + '</div>' +
      '<div class="bn"><span>' + ICO.cuotas + '6 cuotas sin interés</span><span>' + ICO.banco + '10% off transferencia o efectivo</span><span>' + ICO.camion + 'Envío gratis desde $300.000</span><span>' + ICO.mundo + 'Envíos al mundo</span></div></div>');
    sec.parentNode.insertBefore(b, sec);
    revelar(b);
  }

  // ---------- ficha ----------
  function descripcion() {
    var uc = $('[data-store^="product-description"] .user-content'); if (!uc || $('.lt-ds')) return;
    var ps = $$(':scope > p', uc); if (!ps.length) return;
    var lineas = [];
    ps.forEach(function (p) { p.innerHTML.split(/<br\s*\/?>/i).forEach(function (x) { var d = document.createElement('div'); d.innerHTML = x; var t = d.textContent.replace(/\s+/g, ' ').trim(); if (t) lineas.push(t); }); lineas.push(''); });
    var lead = [], grupos = [], g = null, libre = [];
    lineas.forEach(function (t) {
      if (!t) { g = g && g.items.length ? null : g; return; }
      if (/^[A-ZÁÉÍÓÚÑ ]{4,30}:?$/.test(t)) { g = { t: t.replace(/:$/, ''), items: [] }; grupos.push(g); return; }
      if (/^[–\-•·]\s*/.test(t)) { var x = t.replace(/^[–\-•·]\s*/, ''); if (g) g.items.push(x); else libre.push(x); return; }
      if (g && !g.items.length) { g.items.push(t); return; }
      if (!grupos.length) lead.push(t); else libre.push(t);
    });
    if (!lead.length && !grupos.length) return;
    var limpia = function (s) { return s.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, '').trim(); };
    var html = '<div class="ltx lt-ds"><div class="hd"><span>Ficha de la casa</span><i>LT · 1897</i></div>' +
      (lead[0] ? '<p class="lead">' + esc(limpia(lead[0])) + '</p>' : '') +
      lead.slice(1).map(function (x) { return '<p>' + esc(limpia(x)) + '</p>'; }).join('') +
      grupos.filter(function (g) { return g.items.length; }).map(function (g) { return '<h4>' + esc(g.t.charAt(0) + g.t.slice(1).toLowerCase()) + '</h4><ul>' + g.items.map(function (x) { return '<li>' + ICO.ok + '<span>' + esc(limpia(x)) + '</span></li>'; }).join('') + '</ul>'; }).join('') +
      libre.map(function (x) { return '<p>' + esc(limpia(x)) + '</p>'; }).join('') + '</div>';
    uc.parentNode.insertBefore(h(html), uc);
    body.classList.add('lt-dsok');
  }
  function ficha() {
    var nmEl = $('.js-product-name') || $('h1');
    if (!nmEl || $('.lt-px')) return;
    var nombre = nmEl.textContent.trim();
    var add = $('#product_form .js-addtocart') || $('.js-addtocart');
    var pd = $('#price_display'), precio = pd ? (parseFloat(pd.getAttribute('data-product-price')) || 0) / 100 : 0;
    body.classList.add('lt-p');
    if (add && !$('.lt-fx')) {
      var fx = '<div class="ltx lt-fx">' +
        '<div>' + ICO.cuotas + '<div><b>6 cuotas sin interés</b><span>Con todas las tarjetas bancarias.</span></div></div>' +
        '<div>' + ICO.camion + '<div><b>' + (precio >= ENVIO ? 'Este producto tiene envío gratis' : 'Envío gratis desde $300.000') + '</b><span>A todo el país, moto mensajería en CABA o retiro sin cargo en Recoleta y Microcentro.</span></div></div>' +
        '<div>' + ICO.regla + '<div><b>¿Dudas con el talle?</b><span>Revisá la <a href="/talles/">guía de talles</a>; el equipo mide el producto en el momento si lo necesitás.</span></div></div>' +
        '<div>' + ICO.reloj + '<div><b>Preparación en 24 horas</b><span>Artesanos del cuero desde 1897.</span></div></div></div>';
      var form = add.closest('form') || add.parentNode;
      form.parentNode.insertBefore(h(fx), form);
    }
    descripcion();
    var cal = /mocas|zapat|botin|sueco|zapatilla|bota|driver|derby|oxford|sandal/i.test(nombre);
    var cat = cal ? ['/accesorios-1te3x', 'Completá con un accesorio'] : /bolso|morral|porta|billeter|cintur|mochila|cartera|valija/i.test(nombre) ? ['/calzado/', 'Sumá el calzado'] : ['/calzado/', 'Sumá el calzado'];
    var bloque = h('<section class="ltx lt-px"><div class="wr"><span class="et rv">Completá el look</span><h2 class="rv">Pensado para <em>acompañar</em></h2>' +
      '<div class="lay"><figure class="pc">' + vid('m09') + '</figure><div>' +
        '<div class="sim rv"><div class="tt">' + cat[1] + '</div><div class="g"><span class="lt-sk"></span><span class="lt-sk"></span><span class="lt-sk"></span></div></div>' +
        '<div class="be rv"><div>' + ICO.cuotas + '<b>6 cuotas</b>Sin interés.</div><div>' + ICO.banco + '<b>10% off</b>Transferencia o efectivo.</div><div>' + ICO.camion + '<b>Envío gratis</b>Desde $300.000.</div><div>' + ICO.pin + '<b>Boutiques</b>Recoleta y Microcentro.</div></div>' +
      '</div></div></div></section>');
    var ref = $('[data-store="related-products"]');
    var sec = ref && (ref.closest('.ns-section') || ref);
    if (sec && sec.parentNode) sec.parentNode.insertBefore(bloque, sec); else { var f = $('footer'); if (f) f.parentNode.insertBefore(bloque, f); }
    traer(cat[0]).then(function (ps) {
      var sel = ps.filter(function (p) { return p.hay && p.nombre !== nombre; }).slice(0, 3);
      var g = $('.sim .g', bloque);
      if (!sel.length) return quitar($('.sim', bloque));
      g.innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(p.nombre) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('');
    });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  function tip() {
    var modal = $('#modal-cart'); if (!modal) return;
    var lista = $('.js-ajax-cart-list', modal), viejo = $('.lt-cx', modal);
    var items = lista ? $$('.js-cart-item', lista) : [];
    if (!items.length) { quitar(viejo); return; }
    var txt = lista.textContent, firma = items.length + '|' + txt.length;
    if (viejo && viejo.getAttribute('data-f') === firma) return;
    quitar(viejo);
    var cx = h('<div class="ltx lt-cx"><div class="nt">' + ICO.cinta + '<span><b>Preparamos tu pedido en 24 horas.</b> 10% off pagando con transferencia o efectivo.</span></div>' +
      '<div class="tt">Completá el look</div><div class="g"></div></div>');
    cx.setAttribute('data-f', firma);
    lista.insertAdjacentElement('afterend', cx);
    var ruta = /mocas|zapat|botin|sueco|zapatilla|driver/i.test(txt) ? '/accesorios-1te3x' : '/calzado/';
    traer(ruta).then(function (ps) {
      var U = txt.toUpperCase();
      var sel = ps.filter(function (p) { return p.hay && U.indexOf(p.nombre.toUpperCase()) < 0; }).slice(0, 3);
      if (!sel.length) return quitar($('.tt', cx)), quitar($('.g', cx));
      $('.g', cx).innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(p.nombre) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('');
    });
  }
  function carrito() {
    var l = $('#modal-cart .js-ajax-cart-list');
    if (l && 'MutationObserver' in window) new MutationObserver(function () { setTimeout(tip, 500); }).observe(l, { childList: true, subtree: true });
    tip();
    setInterval(function () { var m = $('#modal-cart'); if (m && m.offsetWidth) tip(); }, 1500);
  }

  // ---------- intro: sello lacrado, años que corren y losas que se abren ----------
  function intro() {
    var ss; try { ss = window.sessionStorage; } catch (e) { return; }
    if (T !== 'home' || ss.getItem('ltIntro')) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    ss.setItem('ltIntro', '1');
    var el = h('<div class="lt-intro ltx"><div class="lo a"></div><div class="lo b"></div><div class="cn"><div class="se"><b>LT</b></div><div class="an">1897</div><div class="nm">López Taibo</div></div></div>');
    body.appendChild(el);
    var an = $('.an', el), fin = new Date().getFullYear(), t0 = null;
    setTimeout(function () {
      (function paso(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 1300), e = 1 - Math.pow(1 - k, 3); an.textContent = Math.round(1897 + (fin - 1897) * e); if (k < 1) requestAnimationFrame(paso); })(performance.now());
    }, 1100);
    var fuera = function () { el.classList.add('fuera'); setTimeout(function () { quitar(el); }, 1300); };
    var t = setTimeout(fuera, 3300);
    el.addEventListener('click', function () { clearTimeout(t); fuera(); });
  }
  function firma() {
    if (window.__nvxFirma || $('script[src*="nevux.ar/firma.js"]')) return;
    var sc = document.createElement('script'); sc.src = 'https://nevux.ar/firma.js'; sc.defer = true; document.head.appendChild(sc);
  }
  function iniciar() {
    if (!$('#lt-css')) { var st = document.createElement('style'); st.id = 'lt-css'; st.textContent = css; document.head.appendChild(st); }
    intro();
    if (T === 'home') portada();
    if (T === 'category' || T === 'search') categoria();
    if (T === 'product') ficha();
    carrito(); firma();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
