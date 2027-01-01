/* Nevux · Artesanías Scarponi (artesanias-scarponi.com.ar · Tiendanube, plantilla Morelia)
   Estilo "Taller de grabado": madera, cuero y brasa. El láser graba la marca al entrar,
   los títulos se queman como un grabado y las piezas caen como un sello sobre el cuero.
   Reels y fotos de @artesanias.scarponi; productos, precios y textos de la propia tienda. */
(function () {
  if (window.__nvxScarponi) return;
  window.__nvxScarponi = 1;

  var M = 'https://nevux.ar/clientes/scarponi/';
  var WA = '543572402337';
  var IG = 'https://www.instagram.com/artesanias.scarponi/';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';
  var ENVIO = 100000;

  var ICO = {
    wa: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
    flecha: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    ok: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    laser: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2v6M9 5h6M12 8l-2 6h4l-2-6ZM5 20h14M8 17l4-3 4 3"/></svg>',
    cuotas: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/></svg>',
    camion: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 6h11v10H2zM13 9h4l3 3v4h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/></svg>',
    banco: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9 12 4l9 5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></svg>',
    caja: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9ZM3 7.5 12 12l9-4.5M12 12v9"/></svg>',
    mas: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };

  var css = [
    "@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,800;1,9..144,400;1,9..144,600&family=Inter:wght@400;500;600;700;800&family=Great+Vibes&display=swap');",
    ":root{--s-carbon:#17120E;--s-cuero:#5A3520;--s-madera:#B98555;--s-crema:#F4ECE0;--s-piel:#E9DCC8;--s-brasa:#E0632A;--s-oro:#98600f;--s-d:'Fraunces',Georgia,serif;--s-s:'Inter',system-ui,sans-serif;--s-f:'Great Vibes',cursive}",
    ".scx,.scx *{box-sizing:border-box}",
    ".scx{font-family:var(--s-s);color:var(--s-carbon);-webkit-font-smoothing:antialiased}",
    ".scx img,.scx video{display:block;max-width:100%}",
    ".scx figure{margin:0}",
    ".scx video{width:100%;height:100%;object-fit:cover;background:#2a1e15}",
    ".scx img{object-fit:cover}",
    ".scx a{color:inherit;text-decoration:none}",
    ".scx .et{display:inline-flex;align-items:center;gap:10px;font:700 10.5px/1 var(--s-s);letter-spacing:.28em;text-transform:uppercase;color:var(--s-oro)}",
    ".scx .et:before{content:'';width:22px;height:2px;background:var(--s-brasa);box-shadow:0 0 10px var(--s-brasa)}",
    ".scx h2{font:600 clamp(36px,10vw,74px)/.98 var(--s-d);letter-spacing:-.025em;margin:14px 0 0}",
    ".scx h2 em,.scx h1 em{font-style:italic;font-weight:400}",
    ".scx p.ld{font:400 16px/1.65 var(--s-s);color:#5a4b3e;margin:16px 0 0;max-width:560px}",
    ".scx .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:54px;padding:0 24px;border-radius:999px;font:700 12.5px/1 var(--s-s);letter-spacing:.12em;text-transform:uppercase;transition:transform .25s,box-shadow .25s;white-space:nowrap}",
    ".scx .bt:active{transform:scale(.97)}",
    ".scx .bt.br{background:var(--s-brasa);color:#fff;box-shadow:0 14px 30px -12px rgba(224,99,42,.8)}",
    ".scx .bt.cr{background:var(--s-crema);color:var(--s-carbon)}",
    ".scx .bt.ca{background:var(--s-carbon);color:var(--s-crema)}",
    ".scx .bt.ln{border:1.5px solid currentColor}",
    ".scx .wr{max-width:1180px;margin:0 auto}",
    /* revelado general + grabado de títulos */
    ".scx .rv{opacity:0;transform:translateY(26px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}",
    ".scx .rv.in{opacity:1;transform:none}",
    ".scx h2.rv{opacity:1;transform:none;clip-path:inset(0 100% 0 0);transition:clip-path 1.3s cubic-bezier(.6,.05,.3,1)}",
    ".scx h2.rv.in{clip-path:inset(0 -4% 0 0)}",
    ".scx h2.rv.in{animation:sc-quema 2.2s ease-out both}",
    "@keyframes sc-quema{0%{text-shadow:0 0 18px rgba(255,140,60,.95),0 0 4px #ffb27a;color:#ff9a52}45%{text-shadow:0 0 10px rgba(224,99,42,.6);color:#c2551f}100%{text-shadow:none}}",
    ".scx .sello{opacity:0;transform:scale(1.12) rotate(-1.5deg);filter:blur(2px);transition:opacity .5s,transform .7s cubic-bezier(.2,1.5,.4,1),filter .5s}",
    ".scx .sello.in{opacity:1;transform:none;filter:none}",
    /* home */
    "html body.template-home .js-home-sections-container>*:not(.sc-home){display:none!important}",
    ".sc-home{background:var(--s-crema);overflow:hidden}",
    ".sc-home>section{padding:76px 20px}",
    /* historias destacadas */
    ".sc-hl{padding:18px 0 6px!important;background:var(--s-crema)}",
    ".sc-hl .w{display:flex;gap:16px;overflow-x:auto;padding:0 20px;scrollbar-width:none;justify-content:flex-start}",
    ".sc-hl .w::-webkit-scrollbar{display:none}",
    ".sc-hl button{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:8px;flex:0 0 auto;width:76px}",
    ".sc-hl button i{width:72px;height:72px;border-radius:50%;padding:3px;background:conic-gradient(from 200deg,var(--s-brasa),var(--s-oro),var(--s-madera),var(--s-brasa));display:block}",
    ".sc-hl button img{width:100%;height:100%;border-radius:50%;border:3px solid var(--s-crema)}",
    ".sc-hl button span{font:600 11px/1.2 var(--s-s);text-align:center;color:var(--s-carbon);max-width:80px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    "@media(min-width:760px){.sc-hl .w{justify-content:center;gap:28px}}",
    ".sc-hv{position:fixed;inset:0;z-index:100000;background:rgba(10,7,5,.94);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;transition:opacity .3s}",
    ".sc-hv.on{opacity:1}",
    ".sc-hv .cj{position:relative;width:min(420px,100%);height:min(760px,calc(100svh - 32px));border-radius:18px;overflow:hidden;background:var(--s-carbon);color:var(--s-crema)}",
    ".sc-hv .br{position:absolute;top:10px;left:12px;right:12px;display:flex;gap:4px;z-index:5}",
    ".sc-hv .br b{flex:1;height:3px;border-radius:3px;background:rgba(255,255,255,.3);overflow:hidden}",
    ".sc-hv .br b i{display:block;height:100%;width:0;background:#fff}",
    ".sc-hv .br b.ok i{width:100%}",
    ".sc-hv .br b.va i{animation:sc-hl 6s linear forwards}",
    "@keyframes sc-hl{to{width:100%}}",
    ".sc-hv .cab{position:absolute;top:22px;left:14px;right:14px;z-index:5;display:flex;align-items:center;gap:10px;font:700 13px/1 var(--s-s)}",
    ".sc-hv .cab img{width:32px;height:32px;border-radius:50%}",
    ".sc-hv .cab button{all:unset;margin-left:auto;cursor:pointer;padding:6px}",
    ".sc-hv .sl{position:absolute;inset:0}",
    ".sc-hv .sl>img,.sc-hv .sl>video{width:100%;height:100%;object-fit:cover}",
    ".sc-hv .sl:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.45),transparent 22%,transparent 50%,rgba(0,0,0,.85))}",
    ".sc-hv .tx{position:absolute;left:20px;right:20px;bottom:26px;z-index:3}",
    ".sc-hv .tx h4{font:600 28px/1.05 var(--s-d);margin:0 0 10px}",
    ".sc-hv .tx p{font:400 14.5px/1.55 var(--s-s);margin:0 0 8px;color:rgba(244,236,224,.92)}",
    ".sc-hv .tx ul{list-style:none;margin:6px 0 14px;padding:0;display:grid;gap:7px}",
    ".sc-hv .tx li{display:flex;gap:8px;font:500 13.5px/1.4 var(--s-s)}",
    ".sc-hv .tx li svg{color:var(--s-brasa);flex:0 0 auto;margin-top:2px}",
    ".sc-hv .tx .bt{height:46px;font-size:11.5px;margin-top:6px}",
    ".sc-hv .tp{position:absolute;top:70px;bottom:120px;width:40%;z-index:4}",
    ".sc-hv .tp.a{left:0}.sc-hv .tp.b{right:0}",
    ".sc-hv .faq{background:linear-gradient(160deg,#2b1c12,#17120E)}",
    /* portada */
    ".sc-hero{position:relative;height:calc(100svh - 70px);min-height:600px;max-height:920px;padding:0!important;color:var(--s-crema);background:#2a1e15;overflow:hidden}",
    ".sc-hero video{position:absolute;inset:0;transform:scale(1.12);transition:transform 2.6s cubic-bezier(.2,.7,.2,1)}",
    ".sc-hero.in video{transform:scale(1)}",
    ".sc-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(23,18,14,.55),rgba(23,18,14,.05) 30%,rgba(23,18,14,.2) 55%,rgba(23,18,14,.92))}",
    ".sc-hero .tx{position:absolute;left:22px;right:22px;bottom:34px;z-index:4;max-width:1180px;margin:0 auto}",
    ".sc-hero .et{color:#f0c79a}",
    ".sc-hero h1{font:600 clamp(44px,12.6vw,112px)/.94 var(--s-d);letter-spacing:-.035em;margin:14px 0 0}",
    ".sc-hero h1 .ln{display:block;overflow:hidden;padding-bottom:.06em}",
    ".sc-hero h1 .ln>span{display:block;transform:translateY(105%);transition:transform 1.1s cubic-bezier(.2,.8,.2,1)}",
    ".sc-hero.in h1 .ln>span{transform:none}",
    ".sc-hero.in h1 .ln:nth-child(2)>span{transition-delay:.15s}",
    ".sc-hero h1 em{color:#f0c79a}",
    ".sc-hero p{font:400 15px/1.6 var(--s-s);margin:16px 0 22px;max-width:440px;color:rgba(244,236,224,.92);opacity:0;transition:opacity 1s .5s}",
    ".sc-hero.in p{opacity:1}",
    ".sc-hero .bts{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:460px}",
    ".sc-hero .bts .bt{padding:0 12px;font-size:11.5px}",
    ".sc-hero .top{position:absolute;top:22px;left:22px;right:22px;z-index:4;display:flex;justify-content:space-between;align-items:flex-start}",
    ".sc-hero .fi{font:400 34px/1 var(--s-f);color:#f0c79a;text-shadow:0 2px 20px rgba(0,0,0,.5)}",
    ".sc-hero .lu{font:700 10px/1.5 var(--s-s);letter-spacing:.22em;text-transform:uppercase;text-align:right;color:rgba(244,236,224,.85)}",
    ".sc-hero .rayo{position:absolute;left:0;right:0;height:2px;top:0;z-index:3;background:linear-gradient(90deg,transparent,#ff8a4a,#fff2e0,#ff8a4a,transparent);box-shadow:0 0 18px 4px rgba(255,120,60,.6);animation:sc-rayo 5.5s 1.2s cubic-bezier(.5,0,.5,1) infinite;opacity:0}",
    "@keyframes sc-rayo{0%{top:12%;opacity:0}8%{opacity:.9}50%{top:88%;opacity:.9}58%,100%{top:88%;opacity:0}}",
    /* cinta */
    ".sc-ci{background:var(--s-carbon);color:var(--s-crema);padding:0!important;overflow:hidden;white-space:nowrap}",
    ".sc-ci .w{display:inline-flex;animation:sc-ci 32s linear infinite}",
    ".sc-ci span{display:inline-flex;align-items:center;gap:10px;padding:17px 22px;font:700 11.5px/1 var(--s-s);letter-spacing:.2em;text-transform:uppercase}",
    ".sc-ci span:after{content:'';width:7px;height:7px;border-radius:50%;background:var(--s-brasa);box-shadow:0 0 10px var(--s-brasa);margin-left:22px}",
    "@keyframes sc-ci{to{transform:translateX(-50%)}}",
    /* tres mundos */
    ".sc-mu .g{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;margin-top:30px}",
    ".sc-mu a{position:relative;display:block;width:100%;height:min(118vw,560px);border-radius:22px;overflow:hidden;color:var(--s-crema);background:#2a1e15}",
    ".sc-mu a>img,.sc-mu a>video{position:absolute;inset:0;width:100%;height:100%;transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}",
    ".sc-mu a:hover>img,.sc-mu a:hover>video{transform:scale(1.05)}",
    ".sc-mu a:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 40%,rgba(23,18,14,.9))}",
    ".sc-mu .n{position:absolute;top:18px;left:20px;z-index:2;font:400 40px/1 var(--s-f);color:#f0c79a}",
    ".sc-mu .c{position:absolute;left:20px;right:20px;bottom:20px;z-index:2}",
    ".sc-mu .c b{display:block;font:600 38px/1 var(--s-d);letter-spacing:-.02em}",
    ".sc-mu .c small{display:block;font:400 13.5px/1.5 var(--s-s);margin:8px 0 12px;color:rgba(244,236,224,.88);max-width:340px}",
    ".sc-mu .ch{display:flex;flex-wrap:wrap;gap:6px}",
    ".sc-mu .ch span{font:600 11px/1 var(--s-s);padding:8px 11px;border-radius:999px;background:rgba(244,236,224,.14);backdrop-filter:blur(6px);border:1px solid rgba(244,236,224,.25)}",
    "@media(min-width:860px){.sc-mu .g{grid-template-columns:repeat(3,minmax(0,1fr))}.sc-mu a{height:560px}}",
    /* grabador */
    ".sc-gb{background:var(--s-carbon);color:var(--s-crema);position:relative}",
    ".sc-gb .et{color:#f0c79a}",
    ".sc-gb p.ld{color:rgba(244,236,224,.78)}",
    ".sc-gb .lay{display:grid;gap:26px;margin-top:28px;align-items:center}",
    ".sc-gb .tabla{position:relative;aspect-ratio:4/3;border-radius:26px;overflow:hidden;box-shadow:0 30px 60px -20px rgba(0,0,0,.7),inset 0 0 0 1px rgba(255,255,255,.06)}",
    ".sc-gb .tabla.madera{background:repeating-linear-gradient(94deg,rgba(90,53,32,.0) 0 14px,rgba(90,53,32,.16) 15px 17px,rgba(90,53,32,0) 18px 36px),repeating-linear-gradient(88deg,rgba(255,255,255,.05) 0 3px,transparent 3px 9px),radial-gradient(120% 90% at 30% 20%,#d7a56f,#b98555 50%,#8e5f36)}",
    ".sc-gb .tabla.cuero{background:radial-gradient(circle at 20% 20%,rgba(255,255,255,.08) 0 1px,transparent 2px) 0 0/7px 7px,radial-gradient(120% 90% at 30% 20%,#8a5432,#5A3520 55%,#3a2214)}",
    ".sc-gb .tabla:before{content:'';position:absolute;inset:16px;border-radius:16px;border:2px solid rgba(40,20,8,.25);box-shadow:inset 0 0 40px rgba(40,20,8,.25)}",
    ".sc-gb .tabla.cuero:before{border:2px dashed rgba(244,220,190,.35)}",
    ".sc-gb .gr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:30px}",
    ".sc-gb .gr .nm{font:400 clamp(40px,12vw,82px)/1.05 var(--s-f);color:#3b1e0c;text-shadow:0 1px 0 rgba(255,220,180,.35),0 -1px 1px rgba(0,0,0,.35);max-width:100%;overflow-wrap:anywhere}",
    ".sc-gb .gr .fr{font:600 12px/1.4 var(--s-s);letter-spacing:.3em;text-transform:uppercase;color:#4a2610;margin-top:8px;opacity:.8}",
    ".sc-gb .tabla.cuero .gr .nm{color:#2a150a;text-shadow:0 1px 0 rgba(255,210,170,.22),0 -1px 1px rgba(0,0,0,.5)}",
    ".sc-gb .tabla.cuero .gr .fr{color:#e9c9a0;opacity:.6}",
    ".sc-gb .haz{position:absolute;top:0;bottom:0;width:3px;left:-10px;background:linear-gradient(180deg,transparent,#fff3e0,#ff8a4a,#fff3e0,transparent);box-shadow:0 0 22px 6px rgba(255,120,50,.65);opacity:0}",
    ".sc-gb .tabla.grabando .haz{animation:sc-haz 1.3s cubic-bezier(.5,0,.5,1)}",
    ".sc-gb .tabla.grabando .gr{animation:sc-grab 1.3s cubic-bezier(.5,0,.5,1)}",
    "@keyframes sc-haz{0%{left:6%;opacity:1}100%{left:94%;opacity:1}}",
    "@keyframes sc-grab{0%{clip-path:inset(0 94% 0 6%);filter:drop-shadow(0 0 8px #ff8a4a)}100%{clip-path:inset(0 6% 0 6%);filter:none}}",
    ".sc-gb .ct{display:grid;gap:12px}",
    ".sc-gb label{font:700 10.5px/1 var(--s-s);letter-spacing:.22em;text-transform:uppercase;color:rgba(244,236,224,.6)}",
    ".sc-gb input{width:100%;height:56px;border-radius:14px;border:1.5px solid rgba(244,236,224,.2);background:rgba(244,236,224,.06);color:var(--s-crema);padding:0 18px;font:500 17px/1 var(--s-s);outline:none}",
    ".sc-gb input:focus{border-color:var(--s-brasa)}",
    ".sc-gb .op{display:flex;gap:8px;flex-wrap:wrap}",
    ".sc-gb .op button{all:unset;cursor:pointer;font:600 12.5px/1 var(--s-s);padding:12px 16px;border-radius:999px;border:1.5px solid rgba(244,236,224,.22)}",
    ".sc-gb .op button.on{background:var(--s-crema);color:var(--s-carbon);border-color:var(--s-crema)}",
    ".sc-gb .dt{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px}",
    ".sc-gb .dt div{padding:14px;border-radius:14px;background:rgba(244,236,224,.06);font:400 12.5px/1.45 var(--s-s);color:rgba(244,236,224,.78)}",
    ".sc-gb .dt b{display:block;font:600 20px/1.1 var(--s-d);color:var(--s-crema);margin-bottom:4px}",
    "@media(min-width:860px){.sc-gb .lay{grid-template-columns:1.2fr 1fr;gap:50px}}",
    /* productos */
    ".sc-pr .tabs{display:flex;gap:8px;margin-top:24px;overflow-x:auto;scrollbar-width:none}",
    ".sc-pr .tabs button{all:unset;cursor:pointer;font:700 12px/1 var(--s-s);letter-spacing:.1em;text-transform:uppercase;padding:14px 18px;border-radius:999px;border:1.5px solid rgba(23,18,14,.15);white-space:nowrap}",
    ".sc-pr .tabs button.on{background:var(--s-carbon);color:var(--s-crema);border-color:var(--s-carbon)}",
    ".sc-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px 12px;margin-top:22px}",
    "@media(min-width:860px){.sc-grid{grid-template-columns:repeat(4,1fr);gap:28px 20px}}",
    ".sc-pc{display:block}",
    ".sc-pc .ft{position:relative;display:block;aspect-ratio:1;border-radius:18px;overflow:hidden;background:var(--s-piel)}",
    ".sc-pc .ft img{width:100%;height:100%;transition:transform .8s cubic-bezier(.2,.7,.2,1)}",
    ".sc-pc:hover .ft img{transform:scale(1.06)}",
    ".sc-pc .tg{position:absolute;top:10px;left:10px;display:flex;flex-direction:column;gap:5px;align-items:flex-start}",
    ".sc-pc .tg i{font:700 10px/1 var(--s-s);letter-spacing:.08em;text-transform:uppercase;font-style:normal;padding:6px 9px;border-radius:999px;background:var(--s-crema);color:var(--s-carbon)}",
    ".sc-pc .tg i.of{background:var(--s-brasa);color:#fff}",
    ".sc-pc .nm{display:block;font:500 14px/1.3 var(--s-s);margin-top:11px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
    ".sc-pc .pr{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;font:700 16px/1 var(--s-s);margin-top:7px}",
    ".sc-pc .pr s{font:400 12.5px/1 var(--s-s);color:#8c7b6c}",
    ".sc-pc .tr{display:block;font:600 12px/1.2 var(--s-s);color:var(--s-oro);margin-top:6px}",
    ".sc-pc.ag{opacity:.55}",
    ".sc-sk{display:block;aspect-ratio:.8;border-radius:18px;background:linear-gradient(90deg,var(--s-piel),#f3e9da,var(--s-piel));background-size:200% 100%;animation:sc-sk 1.2s linear infinite}",
    "@keyframes sc-sk{to{background-position:-200% 0}}",
    /* tierra viva */
    ".sc-tv{background:var(--s-cuero);color:var(--s-crema)}",
    ".sc-tv .et{color:#f0c79a}",
    ".sc-tv p.ld{color:rgba(244,236,224,.82)}",
    ".sc-tv .lay{display:grid;gap:22px;margin-top:28px}",
    ".sc-tv .vs{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
    ".sc-tv .vs figure{aspect-ratio:9/15;border-radius:20px;overflow:hidden}",
    ".sc-tv .vs figure:nth-child(2){margin-top:40px}",
    ".sc-tv .li{display:grid;gap:0;border-top:1px solid rgba(244,236,224,.2)}",
    ".sc-tv .li a{display:flex;align-items:center;justify-content:space-between;padding:17px 2px;border-bottom:1px solid rgba(244,236,224,.2);font:500 18px/1.2 var(--s-d);transition:padding .3s,color .3s}",
    ".sc-tv .li a:hover{padding-left:10px;color:#f0c79a}",
    ".sc-tv .li a small{font:600 11px/1 var(--s-s);letter-spacing:.14em;text-transform:uppercase;opacity:.6}",
    "@media(min-width:860px){.sc-tv .lay{grid-template-columns:1fr 1fr;gap:60px;align-items:center}}",
    /* detalles */
    ".sc-de .lay{display:grid;gap:22px;margin-top:26px}",
    ".sc-de figure{border-radius:22px;overflow:hidden}",
    ".sc-de .v{aspect-ratio:9/14}",
    ".sc-de .fs{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
    ".sc-de .fs figure{aspect-ratio:4/5}",
    ".sc-de .fs figure img{width:100%;height:100%}",
    ".sc-de blockquote{margin:0;font:400 clamp(26px,7vw,44px)/1.15 var(--s-d);font-style:italic;letter-spacing:-.02em}",
    ".sc-de blockquote b{font-weight:600;font-style:normal;color:var(--s-brasa)}",
    "@media(min-width:860px){.sc-de .lay{grid-template-columns:.8fr 1.2fr;gap:40px;align-items:center}}",
    /* pedido personalizado */
    ".sc-pp{background:var(--s-piel)}",
    ".sc-pp .tl{display:grid;gap:12px;margin-top:30px;counter-reset:p}",
    ".sc-pp .tl>div{position:relative;display:grid;grid-template-columns:56px 1fr;gap:14px;align-items:center;padding:18px;border-radius:20px;background:var(--s-crema)}",
    ".sc-pp .tl i{width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:600 20px/1 var(--s-d);font-style:normal;background:var(--s-carbon);color:#f0c79a}",
    ".sc-pp .tl b{display:block;font:600 19px/1.15 var(--s-d)}",
    ".sc-pp .tl span{display:block;font:400 13.5px/1.5 var(--s-s);color:#5a4b3e;margin-top:3px}",
    ".sc-pp .tl em{font-style:normal;font-weight:700;color:var(--s-oro)}",
    ".sc-pp .nota{margin-top:16px;font:400 13px/1.55 var(--s-s);color:#6b5a4a}",
    "@media(min-width:860px){.sc-pp .tl{grid-template-columns:repeat(4,1fr)}.sc-pp .tl>div{grid-template-columns:1fr;align-content:start}}",
    /* empresariales */
    ".sc-em{background:var(--s-carbon);color:var(--s-crema)}",
    ".sc-em .et{color:#f0c79a}",
    ".sc-em p.ld{color:rgba(244,236,224,.8)}",
    ".sc-em .lay{display:grid;gap:24px;margin-top:28px}",
    ".sc-em figure{position:relative;border-radius:22px;overflow:hidden;aspect-ratio:4/5}",
    ".sc-em figure img{width:100%;height:100%}",
    ".sc-em figure figcaption{position:absolute;left:14px;bottom:14px;font:700 10.5px/1 var(--s-s);letter-spacing:.18em;text-transform:uppercase;padding:9px 12px;border-radius:999px;background:var(--s-brasa);color:#fff}",
    ".sc-em .cd{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
    ".sc-em .cd div{padding:18px 16px;border-radius:18px;border:1px solid rgba(244,236,224,.16);background:rgba(244,236,224,.04)}",
    ".sc-em .cd b{display:block;font:600 30px/1 var(--s-d);color:#f0c79a}",
    ".sc-em .cd span{display:block;font:400 12.5px/1.45 var(--s-s);color:rgba(244,236,224,.78);margin-top:8px}",
    ".sc-em .ej{margin-top:14px;font:400 13px/1.55 var(--s-s);color:rgba(244,236,224,.7)}",
    ".sc-em .bts{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}",
    "@media(min-width:860px){.sc-em .lay{grid-template-columns:.9fr 1.1fr;gap:50px;align-items:center}}",
    /* envios */
    ".sc-en .lay{display:grid;gap:22px;margin-top:26px}",
    ".sc-en figure{aspect-ratio:9/13;border-radius:22px;overflow:hidden}",
    ".sc-en .ms{display:grid;gap:10px}",
    ".sc-en .ms div{display:flex;gap:14px;align-items:flex-start;padding:18px;border-radius:18px;background:var(--s-piel)}",
    ".sc-en .ms svg{color:var(--s-brasa);flex:0 0 auto}",
    ".sc-en .ms b{display:block;font:600 17px/1.2 var(--s-d)}",
    ".sc-en .ms span{display:block;font:400 13px/1.5 var(--s-s);color:#5a4b3e;margin-top:3px}",
    "@media(min-width:860px){.sc-en .lay{grid-template-columns:.8fr 1.2fr;gap:50px;align-items:center}}",
    /* nosotros */
    ".sc-no{background:var(--s-crema)}",
    ".sc-no .fs{display:grid;grid-template-columns:1.1fr .9fr;gap:10px;margin-top:28px}",
    ".sc-no .fs figure{border-radius:22px;overflow:hidden}",
    ".sc-no .fs figure img{width:100%;height:100%}",
    ".sc-no .fs figure:first-child{grid-row:span 2;aspect-ratio:3/5}",
    ".sc-no .fs figure:nth-child(2),.sc-no .fs figure:nth-child(3){aspect-ratio:1}",
    ".sc-no .fi{font:400 46px/1 var(--s-f);color:var(--s-oro);margin-top:26px}",
    ".sc-no .nu{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:22px}",
    ".sc-no .nu div{padding:16px 12px;border-top:2px solid var(--s-carbon)}",
    ".sc-no .nu b{display:block;font:600 30px/1 var(--s-d)}",
    ".sc-no .nu span{display:block;font:500 12px/1.35 var(--s-s);color:#5a4b3e;margin-top:6px}",
    ".sc-no .dn{display:grid;grid-template-columns:96px 1fr;gap:14px;align-items:center;margin-top:24px;padding:12px;border-radius:20px;background:var(--s-piel)}",
    ".sc-no .dn img{width:96px;height:96px;border-radius:14px}",
    ".sc-no .dn b{display:block;font:600 18px/1.2 var(--s-d)}",
    ".sc-no .dn span{display:block;font:400 13px/1.45 var(--s-s);color:#5a4b3e;margin-top:3px}",
    "@media(min-width:860px){.sc-no .lay{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}}",
    /* faq */
    ".sc-fq{background:var(--s-piel)}",
    ".sc-fq .ls{margin-top:24px;border-top:1px solid rgba(23,18,14,.15)}",
    ".sc-fq details{border-bottom:1px solid rgba(23,18,14,.15)}",
    ".sc-fq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:14px;padding:20px 2px;font:600 17px/1.3 var(--s-d)}",
    ".sc-fq summary::-webkit-details-marker{display:none}",
    ".sc-fq summary svg{flex:0 0 auto;transition:transform .3s}",
    ".sc-fq details[open] summary svg{transform:rotate(45deg);color:var(--s-brasa)}",
    ".sc-fq details p{margin:0 0 20px;font:400 14.5px/1.6 var(--s-s);color:#5a4b3e}",
    /* beneficios */
    ".sc-be{padding:40px 20px!important;background:var(--s-crema)}",
    ".sc-be .g{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
    ".sc-be .g div{padding:18px 14px;border-radius:18px;background:#fff;box-shadow:0 1px 0 rgba(23,18,14,.06)}",
    ".sc-be svg{color:var(--s-brasa)}",
    ".sc-be b{display:block;font:700 14px/1.25 var(--s-s);margin-top:10px}",
    ".sc-be span{display:block;font:400 12.5px/1.45 var(--s-s);color:#6b5a4a;margin-top:3px}",
    "@media(min-width:860px){.sc-be .g{grid-template-columns:repeat(4,1fr)}}",
    /* instagram + cierre */
    ".sc-ig .g{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:24px}",
    ".sc-ig .g a{aspect-ratio:1;overflow:hidden;border-radius:10px;display:block}",
    ".sc-ig .g img,.sc-ig .g video{width:100%;height:100%;transition:transform .8s}",
    ".sc-ig .g a:hover img{transform:scale(1.06)}",
    ".sc-ig .bt{margin-top:22px}",
    ".sc-fin{position:relative;min-height:80svh;padding:0!important;display:flex;align-items:flex-end;color:var(--s-crema);background:#2a1e15}",
    ".sc-fin video{position:absolute;inset:0}",
    ".sc-fin:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(23,18,14,.25),rgba(23,18,14,.9))}",
    ".sc-fin .tx{position:relative;z-index:2;padding:40px 22px;max-width:1180px;margin:0 auto;width:100%}",
    ".sc-fin .et{color:#f0c79a}",
    ".sc-fin h2 em{color:#f0c79a}",
    ".sc-fin p{font:400 15px/1.6 var(--s-s);color:rgba(244,236,224,.88);margin:14px 0 22px;max-width:420px}",
    /* categorias */
    ".sc-cb{margin:10px 0 24px}",
    ".sc-cb .cj{position:relative;border-radius:22px;overflow:hidden;color:var(--s-crema);background:var(--s-carbon);display:grid;grid-template-columns:1fr 112px;gap:14px;padding:20px;align-items:center}",
    ".sc-cb .et{color:#f0c79a}",
    ".sc-cb b{display:block;font:600 28px/1.02 var(--s-d);margin-top:10px;letter-spacing:-.02em}",
    ".sc-cb p{font:400 13px/1.5 var(--s-s);color:rgba(244,236,224,.8);margin:8px 0 0}",
    ".sc-cb figure{aspect-ratio:9/14;border-radius:16px;overflow:hidden}",
    ".sc-cb .ch{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin-top:12px}",
    ".sc-cb .ch a{flex:0 0 auto;font:600 12px/1 var(--s-s);padding:11px 14px;border-radius:999px;background:var(--s-piel);color:var(--s-carbon)}",
    ".sc-cb .ch a.on{background:var(--s-brasa);color:#fff}",
    ".sc-cb .bn{display:flex;gap:16px;overflow-x:auto;scrollbar-width:none;margin-top:12px;font:600 11.5px/1 var(--s-s);color:#5a4b3e}",
    ".sc-cb .bn span{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}",
    ".sc-cb .bn svg{width:16px;height:16px;color:var(--s-brasa)}",
    "@media(min-width:860px){.sc-cb .cj{grid-template-columns:1fr 180px;padding:30px}.sc-cb b{font-size:40px}}",
    /* ficha */
    ".sc-fx{display:grid;gap:8px;margin:14px 0 6px}",
    ".sc-fx>div{display:flex;gap:12px;align-items:center;padding:13px 14px;border-radius:14px;background:#faf5ee;border:1px solid #eee2d2}",
    ".sc-fx svg{color:var(--s-brasa);flex:0 0 auto}",
    ".sc-fx b{display:block;font:700 13.5px/1.25 var(--s-s)}",
    ".sc-fx span{display:block;font:400 12.5px/1.4 var(--s-s);color:#6b5a4a;margin-top:2px}",
    ".sc-fx .gb{background:var(--s-carbon);border-color:var(--s-carbon);color:var(--s-crema)}",
    ".sc-fx .gb span{color:rgba(244,236,224,.75)}",
    ".sc-fx .gb svg{color:#f0c79a}",
    ".sc-wab{display:flex;align-items:center;justify-content:center;gap:10px;height:52px;border-radius:999px;background:#1f8f4e;color:#fff!important;font:700 13px/1 var(--s-s);text-transform:lowercase;margin:12px 0}",
    "html body.sc-p .js-addtocart.btn{border-radius:999px!important;background:var(--s-brasa)!important;border-color:var(--s-brasa)!important;color:#fff!important;font-weight:700!important;letter-spacing:.08em!important;text-transform:uppercase!important;box-shadow:0 14px 30px -14px rgba(224,99,42,.9)!important}",
    "html body.sc-dsok [data-store^='product-description'] .user-content{display:none}",
    ".sc-ds{margin:6px 0 20px;padding:22px 20px;border-radius:22px;background:var(--s-crema);border:1px solid #eadcc8}",
    ".sc-ds .hd{display:flex;justify-content:space-between;align-items:center}",
    ".sc-ds .hd span{font:700 10.5px/1 var(--s-s);letter-spacing:.24em;text-transform:uppercase;color:var(--s-oro)}",
    ".sc-ds .hd i{font:400 24px/1 var(--s-f);color:var(--s-cuero)}",
    ".sc-ds h3{font:600 22px/1.15 var(--s-d);margin:12px 0 0;letter-spacing:-.01em}",
    ".sc-ds .lead{font:400 14.5px/1.65 var(--s-s);color:#4d3f33;margin:10px 0 0}",
    ".sc-ds ul{list-style:none;padding:0;margin:16px 0 0;display:grid;grid-template-columns:1fr 1fr;gap:8px}",
    ".sc-ds li{display:flex;gap:8px;align-items:flex-start;padding:11px 12px;border-radius:12px;background:#fff;font:500 12.5px/1.35 var(--s-s)}",
    ".sc-ds li svg{color:var(--s-brasa);flex:0 0 auto;margin-top:1px}",
    ".sc-ds .ci{margin:14px 0 0;font:400 20px/1.3 var(--s-f);color:var(--s-cuero)}",
    ".sc-ds .xt{font:400 13.5px/1.6 var(--s-s);color:#5a4b3e;margin:10px 0 0}",
    ".sc-px{background:var(--s-crema);padding:60px 20px;margin-top:30px}",
    ".sc-px .lay{display:grid;gap:22px;margin-top:24px}",
    ".sc-px figure{aspect-ratio:9/13;border-radius:22px;overflow:hidden}",
    ".sc-px .sim .tt{font:700 11px/1 var(--s-s);letter-spacing:.2em;text-transform:uppercase;color:var(--s-oro);margin-bottom:12px}",
    ".sc-px .sim .g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}",
    ".sc-px .sim a{display:block}",
    ".sc-px .sim img{width:100%;aspect-ratio:1;border-radius:14px;background:var(--s-piel)}",
    ".sc-px .sim b{display:block;font:500 12.5px/1.3 var(--s-s);margin-top:8px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
    ".sc-px .sim i{display:block;font:700 13.5px/1 var(--s-s);font-style:normal;margin-top:5px}",
    ".sc-px .be{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:20px}",
    ".sc-px .be div{padding:14px;border-radius:14px;background:#fff;font:400 12px/1.4 var(--s-s);color:#6b5a4a}",
    ".sc-px .be b{display:block;font:700 13px/1.2 var(--s-s);color:var(--s-carbon);margin:6px 0 2px}",
    ".sc-px .be svg{color:var(--s-brasa)}",
    "@media(min-width:860px){.sc-px .lay{grid-template-columns:.7fr 1.3fr;gap:50px;align-items:center}}",
    /* carrito */
    ".sc-cx{margin:14px 0;padding:16px;border-radius:18px;background:var(--s-crema);border:1px solid #eadcc8}",
    ".sc-cx .pg b{display:block;font:700 13.5px/1.35 var(--s-s)}",
    ".sc-cx .pg b em{font-style:normal;color:var(--s-brasa)}",
    ".sc-cx .bar{height:8px;border-radius:8px;background:#eadcc8;overflow:hidden;margin-top:10px}",
    ".sc-cx .bar i{display:block;height:100%;width:0;border-radius:8px;background:linear-gradient(90deg,var(--s-oro),var(--s-brasa));transition:width .8s cubic-bezier(.2,.7,.2,1)}",
    ".sc-cx .gb{display:flex;gap:10px;align-items:center;margin-top:14px;padding:12px;border-radius:14px;background:var(--s-carbon);color:var(--s-crema);font:400 12.5px/1.4 var(--s-s)}",
    ".sc-cx .gb svg{color:#f0c79a;flex:0 0 auto}",
    ".sc-cx .gb b{font-weight:700}",
    ".sc-cx .tt{font:700 11px/1 var(--s-s);letter-spacing:.18em;text-transform:uppercase;color:var(--s-oro);margin:16px 0 10px}",
    ".sc-cx .g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}",
    ".sc-cx .g a{display:block;color:var(--s-carbon)!important;text-decoration:none}",
    ".sc-cx .g img{width:100%;aspect-ratio:1;border-radius:12px;object-fit:cover;background:var(--s-piel)}",
    ".sc-cx .g b{display:block;font:500 11.5px/1.25 var(--s-s);margin-top:6px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
    ".sc-cx .g i{display:block;font:700 12.5px/1 var(--s-s);font-style:normal;margin-top:4px}",
    /* intro: el láser graba la marca */
    ".sc-intro{position:fixed;inset:0;z-index:100001;display:flex;align-items:center;justify-content:center;background:#120d0a;transition:opacity .8s,transform 1s cubic-bezier(.7,0,.3,1)}",
    ".sc-intro.fuera{opacity:0;transform:translateY(-6%)}",
    ".sc-intro .tb{position:relative;width:min(86vw,560px);aspect-ratio:4/3;border-radius:28px;overflow:hidden;background:repeating-linear-gradient(94deg,rgba(90,53,32,0) 0 14px,rgba(90,53,32,.18) 15px 17px,rgba(90,53,32,0) 18px 36px),radial-gradient(120% 90% at 30% 20%,#d7a56f,#b98555 50%,#8e5f36);box-shadow:0 40px 80px -20px rgba(0,0,0,.8);transform:scale(.92) rotate(-2deg);animation:sc-tb 1s cubic-bezier(.2,1.2,.4,1) forwards}",
    "@keyframes sc-tb{to{transform:none}}",
    ".sc-intro .tb:before{content:'';position:absolute;inset:16px;border-radius:18px;border:2px solid rgba(40,20,8,.22)}",
    ".sc-intro .gr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;clip-path:inset(0 100% 0 0);animation:sc-igr 1.9s .7s cubic-bezier(.45,0,.55,1) forwards}",
    "@keyframes sc-igr{to{clip-path:inset(0 0 0 0)}}",
    ".sc-intro .gr small{font:600 10px/1 var(--s-s);letter-spacing:.42em;text-transform:uppercase;color:#4a2610}",
    ".sc-intro .gr b{font:400 clamp(58px,17vw,120px)/1.05 var(--s-f);color:#3b1e0c;text-shadow:0 1px 0 rgba(255,220,180,.35),0 -1px 1px rgba(0,0,0,.35)}",
    ".sc-intro .gr span{font:600 10px/1 var(--s-s);letter-spacing:.34em;text-transform:uppercase;color:#4a2610;opacity:.8}",
    ".sc-intro .pt{position:absolute;top:50%;left:6%;width:12px;height:12px;margin:-6px;border-radius:50%;background:#fff5e6;box-shadow:0 0 14px 6px rgba(255,140,60,.9),0 0 40px 14px rgba(255,90,30,.5);animation:sc-ipt 1.9s .7s cubic-bezier(.45,0,.55,1) forwards;opacity:0}",
    "@keyframes sc-ipt{0%{left:6%;top:50%;opacity:1}12%{top:34%}25%{top:62%}37%{top:40%}50%{top:58%}62%{top:36%}75%{top:60%}88%{top:44%}99%{left:94%;top:50%;opacity:1}100%{left:94%;opacity:0}}",
    ".sc-intro .hm{position:absolute;inset:0;pointer-events:none}",
    ".sc-intro .hm i{position:absolute;bottom:40%;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle,rgba(230,220,210,.5),transparent 70%);opacity:0;animation:sc-hm 1.6s ease-out forwards}",
    "@keyframes sc-hm{0%{opacity:0;transform:translateY(0) scale(.4)}20%{opacity:.7}100%{opacity:0;transform:translateY(-120px) scale(2.4)}}",
    ".sc-intro p{position:absolute;bottom:9%;left:0;right:0;text-align:center;font:600 10.5px/1 var(--s-s);letter-spacing:.32em;text-transform:uppercase;color:rgba(244,236,224,.6);opacity:0;animation:sc-ip .8s 2.6s forwards}",
    "@keyframes sc-ip{to{opacity:1}}",
    "@media (prefers-reduced-motion:reduce){.sc-intro{display:none}.scx h2.rv,.scx .rv,.scx .sello{opacity:1!important;transform:none!important;clip-path:none!important;filter:none!important;animation:none!important}}",
    "html body a.btn-whatsapp{background:#1f8f4e!important}"
  ].join('\n');
  var st = document.createElement('style'); st.id = 'sc-css'; st.textContent = css; document.head.appendChild(st);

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
    var els = $$('.rv,.sello', root);
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e, i) { if (e.classList.contains('sello')) e.style.transitionDelay = ((i % 4) * 0.08) + 's'; io.observe(e); });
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
        var a = $('a[href*="/productos/"]', it), im = $('img', it), vv = [], dv = $('[data-variants]', it) || it;
        try { vv = JSON.parse(dv.getAttribute('data-variants') || '[]'); } catch (e) {}
        var disp = vv.filter(function (x) { return x.available; });
        var v = disp[0] || vv[0] || {};
        var ss = im ? (im.getAttribute('data-srcset') || im.getAttribute('srcset') || im.getAttribute('data-src') || im.getAttribute('src') || '') : '';
        var m = ss.match(/(\/\/[^\s,]+?\.(?:webp|jpg|jpeg|png))/);
        var src = m ? 'https:' + m[1].replace(/-\d+-0\.(webp|jpg|jpeg|png)$/, '-640-0.$1') : '';
        var stock = disp.reduce(function (s, x) { return s + (x.stock == null ? 99 : x.stock); }, 0);
        var nm = (a && (a.getAttribute('title') || a.getAttribute('aria-label'))) || (($('.js-item-name, .item-name', it) || {}).textContent || '');
        var tr = 0; if (v.price_with_payment_discount_short) tr = parseFloat(v.price_with_payment_discount_short.replace(/[^\d,]/g, '').replace(',', '.')) || 0;
        return { url: a ? a.getAttribute('href').split('?')[0] : '#', nombre: nm.trim(), img: src, precio: v.price_number || 0, antes: v.compare_at_price_number || 0, tr: tr, hay: disp.length > 0, stock: stock };
      }).filter(function (p) { if (!p.img || !p.nombre || vistos[p.url]) return false; vistos[p.url] = 1; return true; }).map(function (p) { if (p.antes <= p.precio) p.antes = 0; return p; });
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function tarjeta(p) {
    var tg = (p.antes ? '<i class="of">' + Math.round((1 - p.precio / p.antes) * 100) + '% off</i>' : '') + (p.hay && p.stock <= 2 ? '<i>Últimas unidades</i>' : '') + (!p.hay ? '<i>Sin stock</i>' : '');
    return '<a class="sc-pc sello' + (p.hay ? '' : ' ag') + '" href="' + p.url + '"><span class="ft"><img loading="lazy" src="' + p.img + '" alt=""><span class="tg">' + tg + '</span></span>' +
      '<span class="nm">' + esc(p.nombre) + '</span><span class="pr">' + plata(p.precio) + (p.antes ? '<s>' + plata(p.antes) + '</s>' : '') + '</span>' +
      (p.tr && p.tr < p.precio ? '<span class="tr">' + plata(p.tr) + ' con Mercado Pago</span>' : '') + '</a>';
  }
  function llenar(gr, ruta, n) {
    gr.innerHTML = '<span class="sc-sk"></span><span class="sc-sk"></span><span class="sc-sk"></span><span class="sc-sk"></span>';
    traer(ruta).then(function (ps) {
      ps = ps.filter(function (p) { return p.hay; }).concat(ps.filter(function (p) { return !p.hay; })).slice(0, n || 8);
      if (!ps.length) { gr.innerHTML = ''; return; }
      gr.innerHTML = ps.map(tarjeta).join('');
      revelar(gr);
    });
  }

  // ---------- historias destacadas ----------
  var HL = [
    ['EMPRESARIALES', 'h-empresariales', [
      { i: 'f06', t: 'Regalos empresariales', p: ['Productos personalizados con logo, nombre de marca o diseño institucional, para clientes, equipos, eventos y fechas especiales.'] },
      { i: 'f04', t: 'Compras mayoristas', l: ['Mínimo 20 unidades del mismo producto', 'Surtido: 20 unidades, 5 por modelo', 'Seña del 50% para confirmar', 'Producción de 10 a 30 días'], b: ['Consultar por WhatsApp', 'Hola! Quería consultar por un pedido empresarial o mayorista.'] }
    ]],
    ['FAQS', 'h-faqs', [
      { faq: 1, t: 'Todo lo que querés saber', l: ['Somos de Oncativo, a 65 km de Córdoba Capital', 'Enviamos a todo el país', 'El precio publicado es en 3 cuotas sin interés', '10% de descuento pagando con transferencia'] },
      { faq: 1, t: 'Grabados personalizados', l: ['Los grabados no tienen cargo adicional', 'Cada producto admite 2 grabados', 'Podés elegir texto, imagen, tamaño y variedad'], b: ['Ver preguntas frecuentes', '/faqs/', 1] }
    ]],
    ['CUERO', 'h-cuero', [
      { v: 'm04', t: 'Línea Tierra Viva', p: ['Mochilas, bolsos, carteras, morrales, billeteras y accesorios de cuero.'], b: ['Ver la línea', '/tierra-viva/', 1] }
    ]],
    ['NOSOTROS', 'h-nosotros', [
      { i: 'f01', t: 'Mariano y Mario', p: ['Hermanos mellizos y creadores de Artesanías Scarponi. Desde nuestro taller en Rivadavia 1230, Oncativo, transformamos ideas en piezas únicas desde 2018.'] },
      { i: 'f05', t: 'Piezas que cuentan historias', p: ['Cada producto es artesanal, pensado y elaborado con dedicación, sin producciones en serie, porque cada cliente merece algo totalmente propio.'], b: ['Conocé nuestra historia', '/quienes-somos/', 1] }
    ]]
  ];
  function abrirHL(k) {
    var hl = HL[k], n = 0, tm;
    var el = h('<div class="sc-hv scx"><div class="cj"><div class="br">' + hl[2].map(function () { return '<b><i></i></b>'; }).join('') + '</div>' +
      '<div class="cab">' + img(hl[1]) + 'artesanias.scarponi<button aria-label="Cerrar">' + ICO.x + '</button></div><div class="sl"></div><span class="tp a"></span><span class="tp b"></span></div></div>');
    body.appendChild(el); requestAnimationFrame(function () { el.classList.add('on'); });
    function cerrar() { clearTimeout(tm); el.classList.remove('on'); setTimeout(function () { quitar(el); }, 300); }
    function ver(i) {
      if (i < 0) i = 0; if (i >= hl[2].length) return cerrar();
      n = i; var s = hl[2][i];
      $$('.br b', el).forEach(function (b, j) { b.className = j < i ? 'ok' : j === i ? 'va' : ''; });
      var bt = s.b ? (s.b[2] ? '<a class="bt br" href="' + s.b[1] + '">' + s.b[0] + '</a>' : '<a class="bt br" href="' + wa(s.b[1]) + '" target="_blank" rel="noopener">' + ICO.wa + s.b[0] + '</a>') : '';
      $('.sl', el).className = 'sl' + (s.faq ? ' faq' : '');
      $('.sl', el).innerHTML = (s.v ? '<video autoplay muted playsinline loop poster="' + M + s.v + '.jpg"><source src="' + M + s.v + '.mp4"></video>' : s.i ? img(s.i) : '') +
        '<div class="tx"><h4>' + s.t + '</h4>' + (s.p || []).map(function (x) { return '<p>' + x + '</p>'; }).join('') +
        (s.l ? '<ul>' + s.l.map(function (x) { return '<li>' + ICO.ok + x + '</li>'; }).join('') + '</ul>' : '') + bt + '</div>';
      clearTimeout(tm); tm = setTimeout(function () { ver(n + 1); }, 6000);
    }
    $('.cab button', el).onclick = cerrar;
    $('.tp.a', el).onclick = function () { ver(n - 1); };
    $('.tp.b', el).onclick = function () { ver(n + 1); };
    el.addEventListener('click', function (e) { if (e.target === el) cerrar(); });
    ver(0);
  }

  // ---------- grabador ----------
  function grabador(sec) {
    var tb = $('.tabla', sec), nm = $('.nm', sec), fr = $('.fr', sec), inp = $('input', sec), t;
    function grabar() {
      tb.classList.remove('grabando'); void tb.offsetWidth; tb.classList.add('grabando');
    }
    inp.addEventListener('input', function () {
      nm.textContent = inp.value.trim() || 'Rodri M.';
      clearTimeout(t); t = setTimeout(grabar, 450);
    });
    $$('.op button', sec).forEach(function (b) {
      b.onclick = function () {
        $$('.op button', sec).forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
        tb.className = 'tabla ' + b.getAttribute('data-m'); fr.textContent = b.getAttribute('data-f'); grabar();
      };
    });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { grabar(); io.disconnect(); } }, { threshold: .5 });
      io.observe(tb);
    }
  }

  // ---------- portada ----------
  var FAQ = [
    ['¿De dónde son?', 'Somos de Oncativo, estamos a 65 km de Córdoba Capital sobre Ruta Nacional N° 9. El local y taller está en Rivadavia 1230.'],
    ['¿Realizan envíos a todo el país?', 'Sí. Por Correo Argentino, a domicilio o a sucursal, por Credifin, y por comisionista para la zona y localidades de alrededor.'],
    ['¿Cuánto tarda en llegar un pedido personalizado?', 'De 0 a 4 días hábiles desde que se confirma el pedido, más 1 a 2 días hábiles para el despacho, más 2 a 6 días hábiles de envío según tu ubicación.'],
    ['¿El precio se puede pagar en cuotas?', 'Sí, el precio publicado de cada producto es en 3 cuotas sin interés. Pagando por transferencia bancaria tenés un 10% de descuento.'],
    ['¿Qué costo tiene personalizar un producto?', 'Ninguno: los grabados personalizados no tienen cargo adicional, los precios ya incluyen el grabado. Cada producto puede llevar 2 grabados.'],
    ['¿Cómo pido un producto personalizado?', 'En cada producto elegís el grabado de textos e imágenes, el tamaño y la variedad, hasta la guarda de un mate, según corresponda.']
  ];
  function portada() {
    var cont = $('.js-home-sections-container');
    if (!cont || $('.sc-home')) return;
    var ci = '<span>Grabado incluido</span><span>3 cuotas sin interés</span><span>10% off con transferencia</span><span>Envío gratis desde $100.000</span><span>Hecho en Oncativo, Córdoba</span>';
    var chip = function (a) { return '<div class="ch">' + a.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>'; };
    var home = h('<div class="scx sc-home">' +
      '<section class="sc-hl"><div class="w">' + HL.map(function (x, i) { return '<button data-hl="' + i + '"><i>' + img(x[1]) + '</i><span>' + x[0] + '</span></button>'; }).join('') + '</div></section>' +
      '<section class="sc-hero">' + vid('m01', 'autoplay') + '<i class="rayo"></i>' +
        '<div class="top"><span class="fi">Scarponi</span><span class="lu">Oncativo · Córdoba<br>Desde 2018</span></div>' +
        '<div class="tx"><span class="et">Mate · Asado · Cuero</span><h1><span class="ln"><span>Piezas únicas</span></span><span class="ln"><span><em>que cuentan historias.</em></span></span></h1>' +
        '<p>Regalos artesanales grabados a tu gusto, sin costo extra. Hechos a mano en nuestro taller de Oncativo y enviados a todo el país.</p>' +
        '<div class="bts"><a class="bt br" href="/productos/">Ver productos</a><a class="bt cr" href="#sc-grabado">Probá tu grabado</a></div></div></section>' +
      '<section class="sc-ci"><div class="w">' + ci + ci + ci + ci + '</div></section>' +
      '<section class="sc-mu"><div class="wr"><span class="et rv">Tres oficios</span><h2 class="rv">Elegí <em>tu mundo.</em></h2>' +
        '<div class="g">' +
          '<a class="sello" href="/mate/">' + img('f04') + '<span class="n">Mate</span><span class="c"><b>Para el mate</b><small>Mates imperiales, bombillas, termos, yerberas y bolsos materos.</small>' + chip(['Mates', 'Bombillas', 'Termos', 'Bolsos materos']) + '</span></a>' +
          '<a class="sello" href="/asado/">' + vid('m02') + '<span class="n">Asado</span><span class="c"><b>Para el asado</b><small>Cubiertos, tablas, choperas, combos y todo para el asador.</small>' + chip(['Cubiertos', 'Tablas', 'Choperas', 'Combos']) + '</span></a>' +
          '<a class="sello" href="/tierra-viva/">' + vid('m03') + '<span class="n">Cuero</span><span class="c"><b>Tierra Viva</b><small>Nuestra línea de cuero: mochilas, bolsos, carteras y accesorios.</small>' + chip(['Mochilas', 'Bolsos', 'Riñoneras', 'Billeteras']) + '</span></a>' +
        '</div></div></section>' +
      '<section class="sc-gb" id="sc-grabado"><div class="wr"><span class="et rv">Grabado incluido</span><h2 class="rv">Hacelo <em>tuyo.</em></h2>' +
        '<p class="ld rv">Los grabados personalizados no tienen cargo adicional. Escribí un nombre y mirá cómo quedaría.</p>' +
        '<div class="lay"><div class="tabla madera rv"><div class="gr"><span class="nm">Rodri M.</span><span class="fr">Grabado en madera</span></div><i class="haz"></i></div>' +
        '<div class="ct rv"><label for="sc-nm">Tu grabado</label><input id="sc-nm" maxlength="22" placeholder="Escribí un nombre o una frase" autocomplete="off">' +
          '<div class="op"><button class="on" data-m="madera" data-f="Grabado en madera">Madera</button><button data-m="cuero" data-f="Grabado en cuero">Cuero</button></div>' +
          '<div class="dt"><div><b>2 grabados</b>por producto, de texto o imagen</div><div><b>$0</b>el grabado ya está en el precio</div></div>' +
          '<a class="bt br" href="/productos/" style="margin-top:8px">Elegí tu pieza ' + ICO.flecha + '</a></div></div></div></section>' +
      '<section class="sc-pr"><div class="wr"><span class="et rv">Los más elegidos</span><h2 class="rv">Para regalar <em>y usar.</em></h2>' +
        '<div class="tabs rv"><button class="on" data-r="/mate/">Mate</button><button data-r="/asado/">Asado</button><button data-r="/tierra-viva/">Cuero</button><button data-r="/oficina/">Oficina</button></div>' +
        '<div class="sc-grid"></div><div class="rv" style="margin-top:28px"><a class="bt ca" href="/productos/">Ver todos los productos ' + ICO.flecha + '</a></div></div></section>' +
      '<section class="sc-tv"><div class="wr lay"><div><span class="et rv">Línea de cuero</span><h2 class="rv">Tierra <em>Viva.</em></h2>' +
        '<p class="ld rv">Cuero graneado, engrasado y texturado, en modelos pensados para el día a día: desde la mochila que lleva todo hasta la billetera de bolsillo.</p>' +
        '<div class="li rv" style="margin-top:22px">' + [['Mochilas', 'mochilas-16hc4'], ['Bolsos y maletines', 'bolsos-y-maletines-1jzwu'], ['Carteras y bandoleras', 'carteras-y-bandoleras-19h4m'], ['Morrales y riñoneras', 'morrales-y-rinoneras-8mch4'], ['Billeteras y tarjeteros', 'billeteras-y-tarjeteros-d5wie'], ['Neceseres', 'neceseres-1ak5k']].map(function (x) { return '<a href="/tierra-viva/' + x[1] + '/">' + x[0] + '<small>Ver ' + ICO.flecha + '</small></a>'; }).join('') + '</div></div>' +
        '<div class="vs rv"><figure>' + vid('m04') + '</figure><figure>' + img('f08') + '</figure></div></div></section>' +
      '<section class="sc-de"><div class="wr lay"><figure class="v rv">' + vid('m05') + '</figure><div><span class="et rv">Los detalles</span>' +
        '<blockquote class="rv" style="margin-top:16px">Todo cambia <b>con los detalles.</b></blockquote>' +
        '<p class="ld rv">Cinturones, llaveros, riñoneras y bolsos de cuero: esos accesorios que no pasan desapercibidos.</p>' +
        '<div class="fs rv" style="margin-top:20px"><figure>' + img('f09') + '</figure><figure>' + img('f10') + '</figure></div></div></div></section>' +
      '<section class="sc-pp"><div class="wr"><span class="et rv">Tu pedido personalizado</span><h2 class="rv">Del taller <em>a tu casa.</em></h2>' +
        '<div class="tl">' +
          '<div class="sello"><i>1</i><div><b>Elegís y personalizás</b><span>Texto o imagen, tamaño y variedad, hasta la guarda del mate.</span></div></div>' +
          '<div class="sello"><i>2</i><div><b>Lo hacemos</b><span><em>0 a 4 días hábiles</em> desde que se confirma el pedido.</span></div></div>' +
          '<div class="sello"><i>3</i><div><b>Lo despachamos</b><span><em>1 a 2 días hábiles</em> para el despacho, con número de seguimiento.</span></div></div>' +
          '<div class="sello"><i>4</i><div><b>Te llega</b><span><em>2 a 6 días hábiles</em> de envío, según tu ubicación.</span></div></div>' +
        '</div><p class="nota rv">Cuando se despacha te llega un correo de Pedido completado con el número y el link para seguirlo. Revisá también el correo no deseado.</p></div></section>' +
      '<section class="sc-em"><div class="wr lay"><figure class="rv">' + img('f06') + '<figcaption>Grabado láser</figcaption></figure><div>' +
        '<span class="et rv">Empresariales y mayoristas</span><h2 class="rv">Regalos <em>con tu marca.</em></h2>' +
        '<p class="ld rv">Trabajamos con comercios, revendedores, marcas, empresas, instituciones y eventos. Cada pedido se adapta con nombres, frases, imágenes o logos.</p>' +
        '<div class="cd rv" style="margin-top:22px"><div><b>20</b><span>unidades de compra mínima</span></div><div><b>50%</b><span>de seña para confirmar el pedido</span></div><div><b>10 a 30</b><span>días de producción según el pedido</span></div><div><b>4x4 cm</b><span>de grabado láser incluido en el precio</span></div></div>' +
        '<p class="ej rv">Surtido: mínimo 5 unidades por modelo. Por ejemplo, 5 mates, 5 choperas, 5 cuchillos y 5 termos.</p>' +
        '<div class="bts rv"><a class="bt br" href="' + wa('Hola! Quería consultar por un pedido empresarial o mayorista.') + '" target="_blank" rel="noopener">' + ICO.wa + 'Pedir presupuesto</a><a class="bt ln" href="/empresariales-y-mayoristas/">Condiciones</a></div></div></div></section>' +
      '<section class="sc-en"><div class="wr lay"><figure class="rv">' + vid('m06') + '</figure><div><span class="et rv">Envíos</span><h2 class="rv">Viaja <em>a todo el país.</em></h2>' +
        '<p class="ld rv">Cada pedido se prepara con cariño en el taller y sale desde Oncativo.</p>' +
        '<div class="ms rv" style="margin-top:20px">' +
          '<div>' + ICO.caja + '<div><b>Correo Argentino</b><span>Envío a domicilio o a sucursal.</span></div></div>' +
          '<div>' + ICO.camion + '<div><b>Credifin</b><span>Otra opción de envío para todo el país.</span></div></div>' +
          '<div>' + ICO.pin + '<div><b>Comisionista</b><span>Para la zona y localidades de alrededor.</span></div></div>' +
        '</div><p class="ld rv" style="font-size:14px">Envío gratis en compras desde $100.000. El costo se calcula en el checkout según el total y tu ubicación.</p></div></div></section>' +
      '<section class="sc-no"><div class="wr lay"><div class="fs rv"><figure>' + img('f01') + '</figure><figure>' + img('f05') + '</figure><figure>' + img('f03') + '</figure></div><div>' +
        '<span class="et rv">Quiénes somos</span><h2 class="rv">Dos hermanos, <em>un taller.</em></h2>' +
        '<p class="ld rv">Somos Mariano y Mario Scarponi, hermanos mellizos y creadores de Artesanías Scarponi. Nuestro emprendimiento nació con la intención de unir creatividad, trabajo manual y diseño.</p>' +
        '<p class="ld rv">Cada producto es artesanal, pensado y elaborado con dedicación, sin producciones en serie, porque cada cliente merece algo totalmente propio.</p>' +
        '<div class="fi rv">Mariano &amp; Mario</div>' +
        '<div class="nu rv"><div><b>2018</b><span>el año en que empezamos</span></div><div><b>21,6 mil</b><span>seguidores en Instagram</span></div><div><b>100%</b><span>artesanal, sin producción en serie</span></div></div>' +
        '<a class="dn rv" href="https://maps.google.com/?q=Rivadavia+1230+Oncativo+Cordoba" target="_blank" rel="noopener">' + img('f02') + '<div><b>Rivadavia 1230</b><span>Oncativo, Córdoba. Vení a conocer el local y el taller.</span></div></a></div></div></section>' +
      '<section class="sc-fq"><div class="wr"><span class="et rv">Preguntas frecuentes</span><h2 class="rv">Sacate <em>las dudas.</em></h2>' +
        '<div class="ls rv">' + FAQ.map(function (q, i) { return '<details' + (i ? '' : ' open') + '><summary>' + q[0] + ICO.mas + '</summary><p>' + q[1] + '</p></details>'; }).join('') + '</div>' +
        '<div class="rv" style="margin-top:24px"><a class="bt ca" href="' + wa('Hola! Tengo una consulta.') + '" target="_blank" rel="noopener">' + ICO.wa + 'Escribinos</a></div></div></section>' +
      '<section class="sc-be"><div class="wr g">' +
        '<div class="sello">' + ICO.laser + '<b>Grabado incluido</b><span>Sin cargo adicional, hasta 2 por producto.</span></div>' +
        '<div class="sello">' + ICO.cuotas + '<b>3 cuotas sin interés</b><span>El precio publicado ya es en cuotas.</span></div>' +
        '<div class="sello">' + ICO.banco + '<b>10% off</b><span>Pagando con transferencia bancaria.</span></div>' +
        '<div class="sello">' + ICO.camion + '<b>Envío gratis</b><span>En compras desde $100.000.</span></div></div></section>' +
      '<section class="sc-ig"><div class="wr"><span class="et rv">@artesanias.scarponi</span><h2 class="rv">La familia <em>Scarponi.</em></h2>' +
        '<div class="g rv">' + ['f07', 'f12', 'f11'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener">' + img(f) + '</a>'; }).join('') +
          ['f13', 'f02', 'f06'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener">' + img(f) + '</a>'; }).join('') + '</div>' +
        '<a class="bt ca rv" href="' + IG + '" target="_blank" rel="noopener">Seguinos en Instagram</a></div></section>' +
      '<section class="sc-fin">' + vid('m07') + '<div class="tx"><span class="et">Familia Scarponi</span><h2>Hecho en familia,<br><em>para regalar.</em></h2>' +
        '<p>Mate, asado y cuero, grabados a tu gusto y hechos a mano en Oncativo.</p><a class="bt br" href="/productos/">Comprar ahora</a></div></section>' +
    '</div>');
    cont.insertBefore(home, cont.firstChild);
    $$('.sc-hl button', home).forEach(function (b) { b.onclick = function () { abrirHL(+b.getAttribute('data-hl')); }; });
    var grid = $('.sc-pr .sc-grid', home);
    llenar(grid, '/mate/', 8);
    $$('.sc-pr .tabs button', home).forEach(function (b) {
      b.onclick = function () { $$('.sc-pr .tabs button', home).forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); llenar(grid, b.getAttribute('data-r'), 8); };
    });
    grabador($('.sc-gb', home));
    var hero = $('.sc-hero', home); setTimeout(function () { hero.classList.add('in'); }, 120);
    revelar(home); videosVisibles(home);
  }

  // ---------- categorías ----------
  var CATS = [
    [/tierra-viva/, 'Línea de cuero', 'Tierra Viva', 'Mochilas, bolsos, carteras, morrales, billeteras y accesorios de cuero.', 'm04', [['Mochilas', '/tierra-viva/mochilas-16hc4/'], ['Bolsos', '/tierra-viva/bolsos-y-maletines-1jzwu/'], ['Carteras', '/tierra-viva/carteras-y-bandoleras-19h4m/'], ['Riñoneras', '/tierra-viva/morrales-y-rinoneras-8mch4/'], ['Billeteras', '/tierra-viva/billeteras-y-tarjeteros-d5wie/']]],
    [/asado/, 'Para el asado', 'Asado', 'Cubiertos, tablas, choperas y combos, grabados a tu gusto.', 'm02', [['Cubiertos', '/asado/cubiertos/'], ['Tablas', '/asado/platos-tablas-bandejas/'], ['Choperas', '/asado/choperas/'], ['Combos', '/asado/combos-asado/']]],
    [/empresariales/, 'Empresariales y mayoristas', 'Con tu marca', 'Productos personalizados con logo, desde 20 unidades.', 'm01', [['Mate', '/empresariales/mate-xq2d0/'], ['Asado', '/empresariales/asado-11upq/'], ['Cuero', '/empresariales/cuero-74vxc/'], ['Vasos y térmicos', '/empresariales/vasos-y-termicos-1ym3r/'], ['Gorras', '/empresariales/gorras-1yxhx/']]],
    [/oficina/, 'Oficina', 'Para el escritorio', 'Anotadores y accesorios de cuero para trabajar con estilo.', 'm05', [['Mate', '/mate/'], ['Asado', '/asado/'], ['Cuero', '/tierra-viva/']]],
    [/mate/, 'Para el mate', 'Mate', 'Mates, bombillas, termos, yerberas y bolsos materos.', 'm01', [['Mates', '/mate/mates/'], ['Bombillas', '/mate/bombillas/'], ['Termos', '/mate/termos/'], ['Yerberas', '/mate/yerberas-azucareras/'], ['Bolsos materos', '/mate/bolsos-materos/']]],
    [/./, 'Artesanías Scarponi', 'Todos los productos', 'Mate, asado y cuero, con grabado personalizado incluido.', 'm01', [['Mate', '/mate/'], ['Asado', '/asado/'], ['Cuero', '/tierra-viva/'], ['Oficina', '/oficina/'], ['Empresariales', '/empresariales-y-mayoristas/']]]
  ];
  function categoria() {
    if ($('.sc-cb')) return;
    var grid = $('.js-product-table');
    if (!grid) return;
    var r = location.pathname, c;
    for (var i = 0; i < CATS.length; i++) if (CATS[i][0].test(r)) { c = CATS[i]; break; }
    var b = h('<div class="scx sc-cb"><div class="cj"><div><span class="et">' + c[1] + '</span><b>' + c[2] + '</b><p>' + c[3] + '</p></div><figure>' + vid(c[4], 'autoplay') + '</figure></div>' +
      '<div class="ch">' + c[5].map(function (x) { return '<a href="' + x[1] + '"' + (r === x[1] ? ' class="on"' : '') + '>' + x[0] + '</a>'; }).join('') + '</div>' +
      '<div class="bn"><span>' + ICO.laser + 'Grabado incluido</span><span>' + ICO.cuotas + '3 cuotas sin interés</span><span>' + ICO.banco + '10% off transferencia</span><span>' + ICO.camion + 'Envío gratis desde $100.000</span></div></div>');
    grid.parentNode.insertBefore(b, grid);
    videosVisibles(b);
  }

  // ---------- ficha ----------
  function num(t) { return parseFloat(String(t || '').replace(/[^\d,]/g, '').replace(',', '.')) || 0; }
  function descripcion() {
    var uc = $('[data-store^="product-description"] .user-content'); if (!uc || $('.sc-ds')) return;
    var bloques = $$('p,h1,h2,h3,h4,li', uc).filter(function (e) { return !e.querySelector('p,li'); }).map(function (e) { return [e.tagName, e.textContent.replace(/\s+/g, ' ').trim()]; }).filter(function (x) { return x[1]; });
    if (!bloques.length) return;
    var tit = '', lead = [], items = [], cierre = '', vistoCar = false;
    bloques.forEach(function (b, i) {
      var t = b[1];
      if (/^caracter[ií]sticas\s*:?$/i.test(t)) { vistoCar = true; return; }
      if (b[0] === 'LI') { items.push(t.replace(/\.$/, '')); return; }
      if (!tit && i === 0 && t.length < 80 && !/\.$/.test(t)) { tit = t; return; }
      if (vistoCar && items.length) { cierre = (cierre ? cierre + ' ' : '') + t; return; }
      lead.push(t);
    });
    if (!items.length && lead.length > 2) { items = lead.slice(1).filter(function (x) { return x.length < 60; }); lead = lead.filter(function (x) { return items.indexOf(x) < 0; }); }
    var limpia = function (s) { return s.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, '').trim(); };
    var html = '<div class="scx sc-ds"><div class="hd"><span>Ficha del taller</span><i>Scarponi</i></div>' +
      (tit ? '<h3>' + esc(limpia(tit)) + '</h3>' : '') +
      lead.map(function (x) { return '<p class="lead">' + esc(limpia(x)) + '</p>'; }).join('') +
      (items.length ? '<ul>' + items.map(function (x) { return '<li>' + ICO.ok + esc(limpia(x)) + '</li>'; }).join('') + '</ul>' : '') +
      (cierre ? '<p class="ci">' + esc(limpia(cierre)) + '</p>' : '') +
      '<p class="xt">Al ser productos artesanales, la madera, el cuero y otros materiales naturales pueden presentar variaciones, vetas y tonos propios de su origen.</p></div>';
    uc.parentNode.insertBefore(h(html), uc);
    body.classList.add('sc-dsok');
  }
  function ficha() {
    var nmEl = $('.js-product-name') || $('h1');
    if (!nmEl || $('.sc-px')) return;
    var nombre = nmEl.textContent.trim();
    var add = $('#product_form .js-addtocart') || $('.js-addtocart');
    var pd = $('#price_display'), precio = pd ? ((parseFloat(pd.getAttribute('data-product-price')) || 0) / 100 || num(pd.textContent)) : 0, sinPrecio = !precio;
    if (add && !$('.sc-fx')) {
      body.classList.add('sc-p');
      var fx = '<div class="scx">' + (sinPrecio ? '<a class="sc-wab" href="' + wa('Hola! Quería consultar el precio de ' + nombre + '.') + '" target="_blank" rel="noopener">' + ICO.wa + ' consultar precio por whatsapp</a>' : '') +
        '<div class="sc-fx">' +
          '<div class="gb">' + ICO.laser + '<div><b>Grabado personalizado incluido</b><span>Hasta 2 grabados de texto o imagen, sin cargo adicional.</span></div></div>' +
          '<div>' + ICO.pin + '<div><b>Hecho en Oncativo, Córdoba</b><span>Artesanal, sin producción en serie. Local y taller en Rivadavia 1230.</span></div></div>' +
          '<div>' + ICO.camion + '<div><b>' + (precio >= ENVIO ? 'Este producto tiene envío gratis' : 'Envío gratis desde $100.000') + '</b><span>A todo el país por Correo Argentino, Credifin o comisionista.</span></div></div>' +
        '</div></div>';
      var form = add.closest('form') || add.parentNode;
      form.parentNode.insertBefore(h(fx), form);
    }
    descripcion();
    var cat = /cuero|mochila|bolso|cartera|billetera|ri[ñn]onera|morral|neceser|matera|cintur/i.test(nombre) ? ['/tierra-viva/', 'm03', 'Cuero que dura.'] : /cuchill|tabla|chopera|asado|parrill|delantal|combo|tenedor|plato/i.test(nombre) ? ['/asado/', 'm02', 'Para el asado.'] : /anotador|agenda|porta/i.test(nombre) ? ['/oficina/', 'm05', 'Para el escritorio.'] : ['/mate/', 'm01', 'Para la mateada.'];
    var bloque = h('<section class="scx sc-px"><div class="wr"><span class="et rv">Completá el regalo</span><h2 class="rv">' + cat[2].replace(/(\S+\.)$/, '<em>$1</em>') + '</h2>' +
      '<div class="lay"><figure class="rv">' + vid(cat[1]) + '</figure><div>' +
        '<div class="sim rv"><div class="tt">Sumalo con</div><div class="g"><span class="sc-sk"></span><span class="sc-sk"></span><span class="sc-sk"></span></div></div>' +
        '<div class="be rv"><div>' + ICO.laser + '<b>Grabado incluido</b>Sin cargo adicional.</div><div>' + ICO.cuotas + '<b>3 cuotas sin interés</b>En el precio publicado.</div><div>' + ICO.banco + '<b>10% off</b>Con transferencia.</div><div>' + ICO.pin + '<b>Oncativo, Córdoba</b>Rivadavia 1230.</div></div>' +
      '</div></div></div></section>');
    var ref = $('[data-store="related-products"]');
    var sec = ref && (ref.closest('section') || ref);
    if (sec && sec.parentNode) sec.parentNode.insertBefore(bloque, sec); else { var f = $('[data-store=footer]') || $('footer'); if (f) f.parentNode.insertBefore(bloque, f); }
    traer(cat[0]).then(function (ps) {
      var sel = ps.filter(function (p) { return p.hay && p.nombre !== nombre; }).slice(0, 3);
      var g = $('.sim .g', bloque);
      if (!sel.length) return quitar($('.sim', bloque));
      g.innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(p.nombre) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('');
    });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent, 10) || 0 : 0; }
  function tip() {
    var modal = $('#modal-cart'); if (!modal) return;
    var lista = $('.js-ajax-cart-list', modal), viejo = $('.sc-cx', modal);
    if (!lista || !cantidad()) { quitar(viejo); return; }
    var totEl = $('.js-ajax-cart-total', modal), total = totEl ? (parseFloat(totEl.getAttribute('data-priceraw')) || 0) / 100 : 0;
    var txt = lista.textContent, firma = total + '|' + txt.length;
    if (viejo && viejo.getAttribute('data-f') === firma) return;
    quitar(viejo);
    var cx = h('<div class="scx sc-cx"><div class="gb" style="margin-top:0">' + ICO.laser + '<span><b>Grabado incluido.</b> Elegí el texto o la imagen en cada producto, sin cargo adicional.</span></div>' +
      '<div class="tt">Sumá al regalo</div><div class="g"></div></div>');
    cx.setAttribute('data-f', firma);
    lista.insertAdjacentElement('afterend', cx);
    var ruta = /mate|bombilla|termo|yerbera/i.test(txt) ? '/asado/' : /cuchill|tabla|chopera|asado/i.test(txt) ? '/tierra-viva/' : '/mate/';
    traer(ruta).then(function (ps) {
      var U = txt.toUpperCase();
      var sel = ps.filter(function (p) { return p.hay && U.indexOf(p.nombre.toUpperCase()) < 0; }).slice(0, 3);
      if (!sel.length) return quitar($('.tt', cx)), quitar($('.g', cx));
      $('.g', cx).innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(p.nombre) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('');
    });
  }
  function carrito() {
    var w = $('.js-cart-widget-amount');
    if (w && 'MutationObserver' in window) new MutationObserver(function () { setTimeout(tip, 700); }).observe(w, { childList: true, characterData: true, subtree: true });
    tip();
    setInterval(function () { var m = $('#modal-cart'); if (m && m.style.display !== 'none') tip(); }, 1500);
  }

  // ---------- intro: el láser graba la marca en la tabla ----------
  function intro() {
    var ss; try { ss = window.sessionStorage; } catch (e) { return; }
    if (T !== 'home' || ss.getItem('scIntro')) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    ss.setItem('scIntro', '1');
    var humo = ''; for (var i = 0; i < 9; i++) humo += '<i style="left:' + (8 + i * 10) + '%;animation-delay:' + (0.75 + i * 0.2).toFixed(2) + 's"></i>';
    var el = h('<div class="sc-intro scx"><div class="tb"><div class="gr"><small>Artesanías</small><b>Scarponi</b><span>Oncativo · Córdoba</span></div><i class="pt"></i><div class="hm">' + humo + '</div></div><p>Mate · Asado · Cuero</p></div>');
    body.appendChild(el);
    var fuera = function () { el.classList.add('fuera'); setTimeout(function () { quitar(el); }, 1000); };
    var t = setTimeout(fuera, 3500);
    el.addEventListener('click', function () { clearTimeout(t); fuera(); });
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
