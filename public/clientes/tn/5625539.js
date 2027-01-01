/* Nevux · diseño a medida para Boss Fitness (bossfitnessar.com.ar · Tiendanube 5625539)
   Concepto: "Tu gym, en serio" — equipamiento hecho para entrenar pesado, de Ciudadela a todo el país.
   Armá tu gym paso a paso (rack, banco, barra y discos, piso), liquidación en vivo, un equipo mil ejercicios,
   pisos, combos, showroom y mayorista. Videos y fotos de @bossfitness.ar; productos y precios de la tienda. */
(function () {
  if (window.__nvxBF) return;
  window.__nvxBF = true;

  var M = 'https://nevux.ar/clientes/boss/';
  var WA = '541168197066';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    fl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    tr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 10l9-6 9 6M5 10v8M19 10v8M9 10v8M15 10v8M3 20h18"/></svg>',
    tarj: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/></svg>',
    camion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 6h12v10H2zM14 9h4l3 3v4h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    escudo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    caja: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5l9 4.5 9-4.5M12 12v9"/></svg>',
    pesa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 12h20M5 8v8M8 6v12M16 6v12M19 8v8"/></svg>',
    mas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>',
    menos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.2.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;500;600;800&display=swap');\
.bfx{--ng:#0B0B0B;--ng2:#151515;--ng3:#222;--am:#F6C400;--am2:#FFD83D;--bl:#F4F2EC;--gr:#9A968C;--fd:'Anton',Impact,sans-serif;--fb:'Archivo',system-ui,sans-serif;font-family:var(--fb);color:var(--bl);-webkit-font-smoothing:antialiased}\
.bfx *{box-sizing:border-box}.bfx a{color:inherit;text-decoration:none}.bfx img,.bfx video{display:block;width:100%;height:100%;object-fit:cover}\
.bfx svg{width:20px;height:20px;flex:none}\
.bf-in{max-width:1180px;margin:0 auto;padding:0 18px}\
.bfx .ki{display:inline-flex;align-items:center;gap:8px;font:800 11px/1 var(--fb);letter-spacing:.22em;text-transform:uppercase;color:var(--am)}\
.bfx .ki:before{content:'';width:22px;height:3px;background:currentColor}\
.bfx h2{font:400 clamp(42px,12vw,92px)/.9 var(--fd);text-transform:uppercase;letter-spacing:.005em;margin:12px 0 14px;color:var(--bl)}\
.bfx h2 em{font-style:normal;color:var(--am)}\
.bfx .sb{font:400 15.5px/1.55 var(--fb);max-width:540px;margin:0 0 22px;color:#bdb9ae}\
.bfx .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;font:800 13px/1 var(--fb);letter-spacing:.08em;text-transform:uppercase;padding:17px 22px;background:var(--am);color:var(--ng);border:0;cursor:pointer;border-radius:4px;white-space:nowrap}\
.bfx .bt.ln{background:transparent;color:var(--bl);border:1.5px solid var(--bl)}.bfx .bt.ng{background:var(--ng);color:var(--am)}\
.bfx .rv{opacity:0;transform:translateY(24px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}.bfx .rv.in{opacity:1;transform:none}\
.bfx .cinta{height:12px;background:repeating-linear-gradient(-45deg,var(--am) 0 14px,var(--ng) 14px 28px)}\
body.bf-on .js-home-sections-container>section,body.bf-on [data-store^=home-]:not([data-store=home-newsletter]){display:none!important}\
.bf-home{background:var(--ng);overflow:hidden}\
.bf-sec{padding:64px 0}\
/* destacadas */\
.bf-hl{padding:16px 0 14px;background:var(--ng)}\
.bf-hl .rw{display:flex;gap:16px;overflow-x:auto;padding:4px 18px;scrollbar-width:none}.bf-hl .rw::-webkit-scrollbar{display:none}\
.bf-hl button{flex:none;border:0;background:none;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:7px;font:600 12.5px/1 var(--fb);color:var(--bl)}\
.bf-hl .ri{width:76px;height:76px;border-radius:50%;padding:2.5px;background:conic-gradient(from 200deg,var(--am),#fff3b0,var(--am2),var(--am))}\
.bf-hl .ri.vis{background:#444}\
.bf-hl .ri span{display:block;width:100%;height:100%;border-radius:50%;border:3px solid var(--ng);overflow:hidden;background:#222}\
.bf-sv{position:fixed;inset:0;z-index:2147483000;background:#000;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .25s}\
.bf-sv.on{opacity:1}\
.bf-sv .fr{position:relative;width:100%;max-width:480px;height:100%;max-height:100svh;overflow:hidden;background:#000}\
.bf-sv .md{position:absolute;inset:0}.bf-sv .md img,.bf-sv .md video{width:100%;height:100%;object-fit:cover}\
.bf-sv .md:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.45),transparent 22%,transparent 50%,rgba(0,0,0,.9))}\
.bf-sv .pg{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:4px;z-index:3}\
.bf-sv .pg i{flex:1;height:2.5px;background:rgba(255,255,255,.3);overflow:hidden;border-radius:2px}.bf-sv .pg i b{display:block;height:100%;width:0;background:var(--am)}\
.bf-sv .hd{position:absolute;left:12px;right:12px;top:22px;display:flex;align-items:center;gap:10px;z-index:3;color:#fff;font:800 13.5px/1.2 var(--fb)}\
.bf-sv .hd img{width:34px;height:34px;border-radius:50%;object-fit:cover}.bf-sv .hd small{display:block;font-weight:400;opacity:.85;font-size:11.5px}\
.bf-sv .hd button{margin-left:auto;background:none;border:0;color:#fff;padding:6px;cursor:pointer}\
.bf-sv .tx{position:absolute;left:20px;right:20px;bottom:30px;z-index:3;color:#fff}\
.bf-sv .tx p{font:400 40px/.95 var(--fd);text-transform:uppercase;margin:0 0 10px}\
.bf-sv .tx span{display:block;font:400 15px/1.5 var(--fb);opacity:.95;margin-bottom:18px}\
.bf-sv .tp{position:absolute;top:70px;bottom:150px;width:40%;z-index:2;background:none;border:0;cursor:pointer}.bf-sv .tp.iz{left:0}.bf-sv .tp.de{right:0}\
/* portada */\
.bf-tapa{position:relative;height:calc(100svh - 300px);min-height:520px;max-height:880px;background:#000;overflow:hidden;color:#fff}\
.bf-tapa video{position:absolute;inset:0}\
.bf-tapa:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,0) 28%,rgba(0,0,0,.1) 45%,rgba(0,0,0,.92))}\
.bf-tapa .se{position:absolute;z-index:2;top:16px;right:16px;width:108px;height:108px;border-radius:50%;background:var(--am);color:var(--ng);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:0 10px 30px -10px rgba(0,0,0,.7);animation:bfGira 16s ease-in-out infinite}\
.bf-tapa .se b{font:400 44px/1 var(--fd)}.bf-tapa .se span{font:800 9px/1.2 var(--fb);letter-spacing:.12em;text-transform:uppercase;margin-top:2px}\
@keyframes bfGira{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(7deg)}}\
.bf-tapa .in{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:0 18px 24px}\
.bf-tapa small{display:block;font:800 11px/1 var(--fb);letter-spacing:.22em;text-transform:uppercase;color:var(--am);margin-bottom:10px}\
.bf-tapa h1{font:400 clamp(58px,17vw,128px)/.86 var(--fd);text-transform:uppercase;margin:0 0 18px}\
.bf-tapa h1 em{font-style:normal;color:var(--am)}\
.bf-tapa .cta{display:flex;gap:8px}\
.bf-tapa .bt{padding:15px 18px;font-size:12px}\
.bf-tk{background:var(--am);color:var(--ng);overflow:hidden;white-space:nowrap}\
.bf-tk div{display:inline-flex;gap:26px;padding:13px 0;animation:bfTk 38s linear infinite;font:800 12.5px/1 var(--fb);letter-spacing:.08em;text-transform:uppercase}\
.bf-tk span{display:inline-flex;align-items:center;gap:26px}.bf-tk span:after{content:'';width:7px;height:7px;background:var(--ng);transform:rotate(45deg)}\
@keyframes bfTk{to{transform:translateX(-50%)}}\
/* categorías */\
.bf-cats .gr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\
.bf-cats a{position:relative;aspect-ratio:1/1.05;border-radius:6px;overflow:hidden;background:var(--ng3)}\
.bf-cats a img{transition:transform .6s}.bf-cats a:hover img{transform:scale(1.05)}\
.bf-cats a:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(0,0,0,.85))}\
.bf-cats a b{position:absolute;z-index:2;left:12px;bottom:12px;right:12px;font:400 26px/1 var(--fd);text-transform:uppercase;display:flex;align-items:flex-end;justify-content:space-between}\
.bf-cats a b svg{color:var(--am)}\
@media(min-width:760px){.bf-cats .gr{grid-template-columns:repeat(4,minmax(0,1fr))}}\
/* tarjetas */\
.bf-gr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 10px}\
@media(min-width:760px){.bf-gr{grid-template-columns:repeat(4,minmax(0,1fr))}}\
.bf-pc{display:flex;flex-direction:column;gap:6px;min-width:0}\
.bf-pc .im{position:relative;aspect-ratio:1;border-radius:6px;overflow:hidden;background:#fff}\
.bf-pc .im img{object-fit:contain;padding:6px}\
.bf-pc .bd{position:absolute;top:8px;left:8px;background:var(--am);color:var(--ng);font:800 11px/1 var(--fb);padding:6px 8px;border-radius:3px;text-transform:uppercase}\
.bf-pc b{font:600 14px/1.25 var(--fb);color:var(--bl);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:35px}\
.bf-pc .pr{font:800 17px/1 var(--fb);color:var(--bl)}.bf-pc .pr s{font-weight:400;font-size:12.5px;color:var(--gr);margin-left:6px}\
.bf-pc .tf{font:600 12.5px/1.2 var(--fb);color:var(--am)}\
.bf-sk{display:block;aspect-ratio:.72;border-radius:6px;background:linear-gradient(90deg,#1b1b1b,#262626,#1b1b1b);background-size:200% 100%;animation:bfSk 1.2s infinite}\
@keyframes bfSk{to{background-position:-200% 0}}\
/* armá tu gym */\
.bf-ar{background:var(--ng2)}\
.bf-ar .pa{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -18px 16px;padding:0 18px}.bf-ar .pa::-webkit-scrollbar{display:none}\
.bf-ar .pa button{flex:none;border:1.5px solid #3a3a3a;background:none;color:var(--bl);font:800 12px/1 var(--fb);letter-spacing:.06em;text-transform:uppercase;padding:12px 14px;border-radius:4px;cursor:pointer;display:flex;align-items:center;gap:8px}\
.bf-ar .pa button i{font:400 15px/1 var(--fd);font-style:normal;color:var(--am)}\
.bf-ar .pa button.on{background:var(--am);border-color:var(--am);color:var(--ng)}.bf-ar .pa button.on i{color:var(--ng)}\
.bf-ar .pa button.ya:not(.on){border-color:var(--am)}\
.bf-ar .op{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;min-height:200px}\
@media(min-width:760px){.bf-ar .op{grid-template-columns:repeat(4,minmax(0,1fr))}}\
.bf-ar .op button{position:relative;text-align:left;border:2px solid transparent;background:var(--ng3);border-radius:6px;padding:0 0 10px;cursor:pointer;color:var(--bl);min-width:0;overflow:hidden}\
.bf-ar .op button .im{display:block;aspect-ratio:1;background:#fff}.bf-ar .op button img{object-fit:contain;padding:6px}\
.bf-ar .op button b{display:block;font:600 13px/1.25 var(--fb);padding:8px 10px 4px;min-height:40px}\
.bf-ar .op button em{display:block;font:800 15px/1 var(--fb);font-style:normal;padding:0 10px}\
.bf-ar .op button small{display:block;font:600 11.5px/1.2 var(--fb);color:var(--am);padding:4px 10px 0}\
.bf-ar .op button.on{border-color:var(--am)}\
.bf-ar .op button .ck{position:absolute;top:8px;right:8px;width:28px;height:28px;border-radius:50%;background:var(--am);color:var(--ng);display:none;align-items:center;justify-content:center}\
.bf-ar .op button.on .ck{display:flex}\
.bf-ar .op .no{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:160px;border:2px dashed #3a3a3a;background:none;font:700 13px/1.3 var(--fb);color:var(--gr);text-align:center;padding:10px}\
.bf-ar .op .no.on{border-color:var(--am);color:var(--am)}\
.bf-ar .cn{display:flex;align-items:center;gap:10px;margin:14px 0 0;font:600 13.5px/1.3 var(--fb);color:#cfcabe}\
.bf-ar .cn .st{display:inline-flex;align-items:center;border:1.5px solid #3a3a3a;border-radius:4px}\
.bf-ar .cn .st button{background:none;border:0;color:var(--bl);padding:9px 10px;cursor:pointer}.bf-ar .cn .st b{min-width:34px;text-align:center;font:800 15px/1 var(--fb)}\
.bf-ar .rs{margin-top:20px;background:var(--ng);border:1.5px solid #2e2e2e;border-radius:8px;padding:18px}\
.bf-ar .rs h3{font:400 30px/1 var(--fd);text-transform:uppercase;margin:0 0 12px}\
.bf-ar .rs ul{list-style:none;margin:0 0 14px;padding:0}\
.bf-ar .rs li{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #262626;font:500 13.5px/1.3 var(--fb)}\
.bf-ar .rs li img{width:44px;height:44px;border-radius:4px;background:#fff;object-fit:contain;flex:none}\
.bf-ar .rs li span{flex:1;min-width:0}.bf-ar .rs li em{font-style:normal;font-weight:800;white-space:nowrap}\
.bf-ar .rs li a{color:var(--am);font-weight:700;font-size:12px;white-space:nowrap}\
.bf-ar .rs .vc{color:var(--gr);font-size:13.5px;padding:6px 0 14px}\
.bf-ar .rs .to{display:flex;justify-content:space-between;align-items:baseline;font:800 15px/1 var(--fb);margin-bottom:8px}\
.bf-ar .rs .to b{font:400 36px/1 var(--fd);color:var(--am)}\
.bf-ar .rs .ex{font:500 13px/1.5 var(--fb);color:#bdb9ae;margin-bottom:16px}.bf-ar .rs .ex strong{color:var(--bl)}\
.bf-ar .rs .bt{width:100%}\
/* liquidación */\
.bf-lq{background:var(--am);color:var(--ng)}\
.bf-lq .ki{color:var(--ng)}.bf-lq h2{color:var(--ng)}.bf-lq h2 em{color:#fff;-webkit-text-stroke:2px var(--ng)}\
.bf-lq .sb{color:#3b3200}\
.bf-lq .bf-pc b,.bf-lq .bf-pc .pr{color:var(--ng)}.bf-lq .bf-pc .pr s{color:#5b4d00}.bf-lq .bf-pc .tf{color:#000;font-weight:800}\
.bf-lq .bf-pc .bd{background:var(--ng);color:var(--am)}.bf-lq .bf-sk{background:linear-gradient(90deg,#e5b600,#f9d33a,#e5b600);background-size:200% 100%}\
/* ejercicios */\
.bf-ej .rl{display:grid;grid-auto-flow:column;grid-auto-columns:76%;gap:12px;overflow-x:auto;scrollbar-width:none;margin:0 -18px;padding:0 18px;scroll-snap-type:x mandatory}\
.bf-ej .rl::-webkit-scrollbar{display:none}\
@media(min-width:760px){.bf-ej .rl{grid-auto-columns:32%}}\
.bf-ej figure{position:relative;margin:0;aspect-ratio:9/15;border-radius:8px;overflow:hidden;scroll-snap-align:start;background:#111}\
.bf-ej figure:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(0,0,0,.92))}\
.bf-ej figcaption{position:absolute;z-index:2;left:14px;right:14px;bottom:14px}\
.bf-ej figcaption b{display:block;font:400 30px/.95 var(--fd);text-transform:uppercase;margin-bottom:8px}\
.bf-ej figcaption ol{margin:0 0 12px;padding:0;list-style:none;counter-reset:e}\
.bf-ej figcaption li{counter-increment:e;font:500 13px/1.45 var(--fb);display:flex;gap:8px}\
.bf-ej figcaption li:before{content:counter(e);font:400 14px/1.35 var(--fd);color:var(--am);width:14px}\
.bf-ej figcaption a{display:inline-flex;align-items:center;gap:6px;font:800 11.5px/1 var(--fb);letter-spacing:.08em;text-transform:uppercase;color:var(--am)}\
.bf-ej figcaption a svg{width:16px;height:16px}\
/* pisos */\
.bf-ps .tp{display:grid;gap:14px}\
@media(min-width:860px){.bf-ps .tp{grid-template-columns:5fr 7fr;align-items:start}}\
.bf-ps .vd{position:relative;aspect-ratio:4/5;border-radius:8px;overflow:hidden}\
.bf-ps .vd span{position:absolute;z-index:2;left:12px;bottom:12px;background:var(--am);color:var(--ng);font:800 11px/1 var(--fb);letter-spacing:.1em;text-transform:uppercase;padding:8px 10px;border-radius:3px}\
.bf-ps .tb{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin-bottom:14px}.bf-ps .tb::-webkit-scrollbar{display:none}\
.bf-ps .tb button{flex:none;border:1.5px solid #3a3a3a;background:none;color:var(--bl);font:800 12px/1 var(--fb);letter-spacing:.06em;text-transform:uppercase;padding:12px 14px;border-radius:4px;cursor:pointer}\
.bf-ps .tb button.on{background:var(--bl);color:var(--ng);border-color:var(--bl)}\
.bf-ps .ds{font:500 14px/1.5 var(--fb);color:#bdb9ae;margin:0 0 14px}\
/* combos */\
.bf-co{background:var(--ng2)}\
/* showroom */\
.bf-sh .gr{display:grid;gap:12px}\
@media(min-width:860px){.bf-sh .gr{grid-template-columns:1fr 1fr;align-items:center}}\
.bf-sh .vv{display:grid;grid-template-columns:1fr 1fr;gap:8px}\
.bf-sh .vv figure{margin:0;aspect-ratio:9/14;border-radius:8px;overflow:hidden}\
.bf-sh .vv figure:nth-child(2){transform:translateY(26px)}\
.bf-sh .dt{display:grid;gap:10px;margin:22px 0}\
.bf-sh .dt a,.bf-sh .dt div{display:flex;gap:12px;align-items:flex-start;padding:14px;border:1.5px solid #2e2e2e;border-radius:6px;font:500 13.5px/1.45 var(--fb);color:#cfcabe}\
.bf-sh .dt svg{color:var(--am);margin-top:1px}.bf-sh .dt b{display:block;color:var(--bl);font-weight:800;font-size:14.5px}\
/* mayorista */\
.bf-my{position:relative;overflow:hidden}\
.bf-my .fd{position:absolute;inset:0}.bf-my .fd:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.94),rgba(0,0,0,.72))}\
.bf-my .bf-in{position:relative;z-index:2}\
.bf-my ul{list-style:none;padding:0;margin:0 0 24px;display:grid;gap:10px}\
.bf-my li{display:flex;gap:10px;align-items:center;font:600 15px/1.35 var(--fb)}.bf-my li svg{color:var(--am)}\
/* comunidad */\
.bf-cm .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}\
@media(min-width:760px){.bf-cm .gr{grid-template-columns:repeat(6,minmax(0,1fr))}}\
.bf-cm .gr a{aspect-ratio:1;overflow:hidden;background:#111}\
.bf-cm .gr a img{transition:transform .5s}.bf-cm .gr a:hover img{transform:scale(1.06)}\
/* beneficios */\
.bf-be .g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\
@media(min-width:860px){.bf-be .g{grid-template-columns:repeat(4,minmax(0,1fr))}}\
.bf-be .g div{background:var(--ng2);border:1.5px solid #262626;border-radius:6px;padding:16px;display:flex;flex-direction:column;gap:6px}\
.bf-be .g svg{color:var(--am);width:26px;height:26px;margin-bottom:4px}\
.bf-be .g b{font:800 14.5px/1.2 var(--fb);color:var(--bl)}.bf-be .g span{font:400 13px/1.45 var(--fb);color:#a8a498}\
.bf-fin{padding:70px 0 80px;text-align:center}\
.bf-fin h2{margin-left:auto;margin-right:auto}.bf-fin .sb{margin-left:auto;margin-right:auto}\
.bf-fin .cta{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}\
/* categoría */\
.bf-ch{padding:26px 0 18px;background:var(--ng);margin-bottom:14px}\
.bf-ch h1{font:400 clamp(44px,12vw,84px)/.92 var(--fd);text-transform:uppercase;margin:8px 0 10px;color:var(--bl)}\
.bf-ch p{font:500 14px/1.5 var(--fb);color:#bdb9ae;margin:0 0 16px;max-width:560px}\
.bf-ch .chs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -18px;padding:0 18px}.bf-ch .chs::-webkit-scrollbar{display:none}\
.bf-ch .chs a{flex:none;border:1.5px solid #3a3a3a;color:var(--bl);font:800 11.5px/1 var(--fb);letter-spacing:.06em;text-transform:uppercase;padding:11px 13px;border-radius:4px}\
.bf-ch .chs a.on{background:var(--am);color:var(--ng);border-color:var(--am)}\
.bf-ch .bn{display:flex;gap:16px;margin-top:16px;font:700 12px/1.2 var(--fb);color:var(--am);flex-wrap:wrap}\
.bf-ch .bn span{display:inline-flex;align-items:center;gap:6px}.bf-ch .bn svg{width:16px;height:16px}\
/* ficha */\
.bf-fx{margin:14px 0 4px;border:1.5px solid #e6e2d6;border-radius:8px;overflow:hidden;font-family:var(--fb)}\
.bf-fx .rw{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-bottom:1px solid #eee9dc;font:500 13px/1.4 'Archivo',sans-serif;color:#5c584e}\
.bf-fx .rw:last-child{border-bottom:0}\
.bf-fx .rw svg{width:22px;height:22px;color:#0B0B0B;flex:none;margin-top:1px}\
.bf-fx .rw b{display:block;color:#0B0B0B;font-weight:800;font-size:15px}\
.bf-fx .rw.am{background:#F6C400}.bf-fx .rw.am,.bf-fx .rw.am b{color:#0B0B0B}\
.bf-fx .wab{display:flex;align-items:center;justify-content:center;gap:10px;padding:16px;background:#1faa53;color:#fff!important;font:800 14px/1 'Archivo',sans-serif;text-transform:lowercase}\
.bf-fx .wab svg{width:22px;height:22px;color:#fff}\
body.bf-p .js-addtocart.btn-add-to-cart{background:#0B0B0B!important;color:#F6C400!important;border:0!important;border-radius:4px!important;font:800 15px/1 'Archivo',sans-serif!important;letter-spacing:.08em!important;text-transform:uppercase!important;min-height:58px}\
body.bf-p .js-addtocart.btn-add-to-cart:hover{background:#F6C400!important;color:#0B0B0B!important}\
.bf-ds{font-family:'Archivo',sans-serif;color:#2b2a26;margin:8px 0 24px}\
.bf-ds h4{font:400 24px/1 'Anton',Impact,sans-serif;text-transform:uppercase;color:#0B0B0B;margin:22px 0 8px;display:flex;align-items:center;gap:10px}\
.bf-ds h4:before{content:'';width:18px;height:4px;background:#F6C400}\
.bf-ds h4:first-child{margin-top:0}\
.bf-ds p{font:400 15px/1.65 'Archivo',sans-serif;margin:0 0 10px}\
.bf-ds .sp{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:6px 0 10px}\
.bf-ds .sp div{background:#0B0B0B;color:#F4F2EC;border-radius:6px;padding:12px;font:600 13px/1.35 'Archivo',sans-serif;display:flex;gap:8px;align-items:flex-start}\
.bf-ds .sp svg{width:16px;height:16px;color:#F6C400;flex:none;margin-top:1px}\
.bf-ds .fn{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}\
.bf-ds .fn span{background:#F6C400;color:#0B0B0B;font:800 12px/1 'Archivo',sans-serif;text-transform:uppercase;letter-spacing:.04em;padding:9px 11px;border-radius:3px}\
.bf-ds .ci{background:#F4F2EC;border-left:4px solid #F6C400;padding:14px 16px;font:600 14px/1.5 'Archivo',sans-serif;margin-top:16px}\
.bf-px{padding:56px 0 46px;background:var(--ng)}\
.bf-px .vv{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:26px 0}\
@media(min-width:760px){.bf-px .vv{grid-template-columns:repeat(4,minmax(0,1fr))}}\
.bf-px .vv figure{margin:0;aspect-ratio:9/14;border-radius:8px;overflow:hidden}\
/* carrito */\
.bf-cx{margin:12px 0;padding:14px;border-radius:8px;background:#0B0B0B;color:#F4F2EC;font-family:'Archivo',sans-serif}\
.bf-cx .tt{display:flex;justify-content:space-between;align-items:center;font:400 22px/1 'Anton',Impact,sans-serif;text-transform:uppercase;margin-bottom:10px}\
.bf-cx .tt i{font-style:normal;background:#F6C400;color:#0B0B0B;font:800 10px/1 'Archivo',sans-serif;padding:5px 7px;border-radius:3px;letter-spacing:.1em}\
.bf-cx .tf{display:flex;gap:10px;align-items:center;background:#F6C400;color:#0B0B0B;border-radius:6px;padding:10px 12px;font:600 13px/1.35 'Archivo',sans-serif;margin-bottom:12px}\
.bf-cx .tf svg{width:22px;height:22px;flex:none}\
.bf-cx .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\
.bf-cx .it{display:flex;flex-direction:column;gap:5px;color:#F4F2EC!important;min-width:0}\
.bf-cx .it img{aspect-ratio:1;width:100%;object-fit:contain;background:#fff;border-radius:5px;padding:4px}\
.bf-cx .it b{font:600 11.5px/1.25 'Archivo',sans-serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\
.bf-cx .it em{font-style:normal;font:800 12.5px/1 'Archivo',sans-serif;color:#F6C400}\
";
  var st = document.createElement('style'); st.id = 'bf-css'; st.textContent = css; document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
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
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { var v = e.target; if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }, { threshold: .2 });
    $$('video[data-auto]', root).forEach(function (v) { io.observe(v); });
  }
  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }

  // ---------- catálogo en vivo ----------
  var cache = {};
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), out = [], vistos = {};
      $$('[data-component="product-list-item"]', doc).forEach(function (it) {
        var a = $('a[href*="/productos/"][title]', it) || $('a[href*="/productos/"]', it); if (!a) return;
        var u = new URL(a.getAttribute('href'), location.href).pathname; if (vistos[u]) return;
        var n = (a.getAttribute('title') || '').replace(/\s+/g, ' ').trim(); if (!n) return;
        vistos[u] = 1;
        var dv = it.hasAttribute('data-variants') ? it : $('[data-variants]', it), vs = []; try { vs = JSON.parse((dv && dv.getAttribute('data-variants')) || '[]'); } catch (e) {}
        var v = vs[0] || {}, hay = vs.some(function (x) { return x.available && (x.stock === null || x.stock > 0); });
        var im = v.image_url || ''; im = im.replace(/-1024-1024\./, '-480-0.'); if (im.indexOf('//') === 0) im = 'https:' + im;
        out.push({ u: u, n: n, img: im, precio: v.price_number || 0, antes: v.compare_at_price_number || 0, tr: +(String(v.price_with_payment_discount_short || '').replace(/,\d\d$/, '').replace(/[^\d]/g, '')) || 0, hay: hay, contacto: !!v.contact });
      });
      return out;
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function off(x) { return x.antes > x.precio ? Math.round((1 - x.precio / x.antes) * 100) : 0; }
  function tarjeta(x) {
    var o = off(x), bd = !x.hay ? '<span class="bd">sin stock</span>' : o ? '<span class="bd">' + o + '% off</span>' : '';
    return '<a class="bf-pc" href="' + x.u + '"><span class="im">' + (x.img ? '<img loading="lazy" src="' + x.img + '" alt="">' : '') + bd + '</span><b>' + esc(x.n) + '</b>' +
      (x.precio ? '<span class="pr">' + plata(x.precio) + (x.antes > x.precio ? '<s>' + plata(x.antes) + '</s>' : '') + '</span>' + (x.tr && x.tr < x.precio ? '<span class="tf">' + plata(x.tr) + ' con transferencia</span>' : '') : '<span class="tf">consultar precio</span>') + '</a>';
  }
  function esqueleto(n) { return new Array(n + 1).join('<span class="bf-sk"></span>'); }
  function llenar(el, ruta, n, filtro, orden) {
    el.innerHTML = esqueleto(n);
    return traer(ruta).then(function (L) {
      L = L.filter(function (x) { return x.img && x.hay && (!filtro || filtro(x)); });
      if (orden) L.sort(orden);
      L = L.slice(0, n); el.innerHTML = L.map(tarjeta).join(''); return L;
    });
  }

  var BENEF = '<div>' + ICO.tarj + '<b>6 cuotas sin interés</b><span>Y 3 sin interés con todas las tarjetas.</span></div>' +
    '<div>' + ICO.tr + '<b>Precio con transferencia</b><span>Lo ves debajo de cada producto.</span></div>' +
    '<div>' + ICO.camion + '<b>Envío gratis</b><span>En productos seleccionados, a todo el país. Despacho en 48 hs.</span></div>' +
    '<div>' + ICO.escudo + '<b>2 años de garantía</b><span>Equipos hechos para entrenar pesado.</span></div>';
  var DIR = 'Marcelo Torcuato de Alvear 3368, Ciudadela, Buenos Aires';

  // ---------- historias destacadas ----------
  var HL = [
    { n: 'Cliente 35', c: 'h-cliente', it: [
      { v: 'm04', t: 'Un banco, cinco ejercicios', d: 'Pecho declinado, plano, inclinado, bíceps y remo con apoyo.', l: '/bancos/', b: 'Ver bancos' },
      { i: 'f07', t: 'Así entrenan los clientes', d: 'Equipos Boss en casa y en el gym.', l: '#bf-ej', b: 'Ver ejercicios' }] },
    { n: 'Clientes 34', c: 'h-clientes', it: [
      { v: 'm02', t: 'Tres ejercicios, un rack', d: 'Curl de bíceps, remo al mentón y remo invertido.', l: '/racks-gimnasio/', b: 'Ver racks' },
      { i: 'f05', t: 'Rack multiposicional', d: '10 posiciones para regularlo a tu altura.', l: '/productos/rack-multifuncional/', b: 'Ver el rack' }] },
    { n: 'Entregas', c: 'h-entregas', it: [
      { v: 'm08', t: 'Pisos listos para instalar', d: 'Caucho continuo importado directo.', l: '/pisos-para-gimnasio/', b: 'Ver pisos' },
      { v: 'm06', t: 'Stock renovado', d: 'Chalecos de 5, 10 y 20 kilos con nuevo sistema de ajuste.', l: '/accesorios-para-gimnasio/', b: 'Ver accesorios' }] },
    { n: 'Nosotros', c: 'h-nosotros', it: [
      { v: 'm01', t: 'Somos Boss Fitness', d: 'Equipamiento para tu gym o tu espacio de entrenamiento, desde Ciudadela a todo el país.', l: '#bf-sh', b: 'Conocernos' },
      { v: 'm10', t: 'Importación directa', d: 'Sin intermediarios: mejor precio, mejor calidad y stock real.', l: '/productos/', b: 'Ver todo' }] }
  ];
  function barraHL() {
    return '<div class="bf-hl"><div class="rw">' + HL.map(function (g, i) {
      return '<button type="button" data-hl="' + i + '"><span class="ri"><span><img src="' + M + g.c + '.jpg" alt=""></span></span>' + esc(g.n) + '</button>';
    }).join('') + '</div></div>';
  }
  var visor = null;
  function abrirHL(gi, ii) {
    cerrarHL();
    var g = HL[gi], idx = ii || 0, raf = 0, t0 = 0, dur = 6000, pausa = false, acum = 0;
    $$('.bf-hl button[data-hl="' + gi + '"] .ri').forEach(function (r) { r.classList.add('vis'); });
    visor = h('<div class="bf-sv bfx"><div class="fr"><div class="md"></div>' +
      '<div class="pg">' + g.it.map(function () { return '<i><b></b></i>'; }).join('') + '</div>' +
      '<div class="hd"><img src="' + M + g.c + '.jpg" alt=""><div>' + esc(g.n) + '<small>bossfitness.ar</small></div><button type="button" aria-label="Cerrar">' + ICO.x + '</button></div>' +
      '<button class="tp iz" type="button" aria-label="Anterior"></button><button class="tp de" type="button" aria-label="Siguiente"></button><div class="tx"></div></div></div>');
    body.appendChild(visor); document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function () { visor && visor.classList.add('on'); });
    function pintar() {
      var it = g.it[idx];
      $('.md', visor).innerHTML = it.v ? '<video muted playsinline autoplay preload="auto" poster="' + M + it.v + '.jpg"><source src="' + M + it.v + '.mp4" type="video/mp4"></video>' : '<img src="' + M + it.i + '.jpg" alt="">';
      $('.tx', visor).innerHTML = '<p>' + esc(it.t) + '</p><span>' + esc(it.d) + '</span><a class="bt" href="' + it.l + '">' + esc(it.b) + ICO.fl + '</a>';
      var a = $('.tx a', visor); if (it.l.charAt(0) === '#') a.addEventListener('click', function (e) { e.preventDefault(); cerrarHL(); var t = $(it.l); if (t) scrollTo({ top: t.getBoundingClientRect().top + scrollY - 10, behavior: 'smooth' }); });
      $$('.pg i b', visor).forEach(function (b, k) { b.style.width = k < idx ? '100%' : '0'; });
      dur = 6000; acum = 0; t0 = performance.now();
      var v = $('video', visor); if (v) { v.addEventListener('loadedmetadata', function () { dur = Math.min(10000, (v.duration || 6) * 1000); }); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    }
    function paso(t) {
      if (!visor) return;
      if (pausa) { t0 = t - acum; raf = requestAnimationFrame(paso); return; }
      acum = t - t0; var b = $$('.pg i b', visor)[idx]; if (b) b.style.width = Math.min(100, acum / dur * 100) + '%';
      if (acum >= dur) siguiente(); else raf = requestAnimationFrame(paso);
    }
    function siguiente() { if (idx < g.it.length - 1) { idx++; pintar(); raf = requestAnimationFrame(paso); } else if (gi < HL.length - 1) abrirHL(gi + 1, 0); else cerrarHL(); }
    function anterior() { if (idx > 0) { idx--; pintar(); } else if (gi > 0) abrirHL(gi - 1, HL[gi - 1].it.length - 1); else t0 = performance.now(); }
    $('.hd button', visor).addEventListener('click', cerrarHL);
    $('.tp.de', visor).addEventListener('click', function () { cancelAnimationFrame(raf); siguiente(); });
    $('.tp.iz', visor).addEventListener('click', function () { cancelAnimationFrame(raf); anterior(); if (visor) raf = requestAnimationFrame(paso); });
    $('.md', visor).addEventListener('pointerdown', function () { pausa = true; });
    visor.addEventListener('pointerup', function () { pausa = false; });
    visor._raf = function () { cancelAnimationFrame(raf); };
    pintar(); raf = requestAnimationFrame(paso);
  }
  function cerrarHL() { if (!visor) return; visor._raf && visor._raf(); quitar(visor); visor = null; document.documentElement.style.overflow = ''; }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrarHL(); });
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.bf-hl button[data-hl]'); if (b) abrirHL(+b.getAttribute('data-hl'), 0); });

  // ---------- armá tu gym ----------
  var PASOS = [
    { k: 'rack', n: 'Rack', t: 'Elegí tu rack', r: ['/racks-gimnasio/'], f: function (x) { return /rack/i.test(x.n) && !/banco/i.test(x.n); } },
    { k: 'banco', n: 'Banco', t: 'Sumale un banco', r: ['/bancos/'], f: function (x) { return /banco/i.test(x.n) && !/rack|salto/i.test(x.n); } },
    { k: 'barra', n: 'Barra y discos', t: 'Barra y discos', r: ['/barras-mancuernas/', '/discos/'], f: null },
    { k: 'piso', n: 'Piso', t: 'Protegé el piso', r: ['/pisos-para-gimnasio/'], f: function (x) { return /placa|eva/i.test(x.n); }, cant: true }
  ];
  function armador(sec) {
    var elegido = {}, listas = {}, paso = 0, placas = 6;
    var pa = $('.pa', sec), op = $('.op', sec), cn = $('.cn', sec), rs = $('.rs', sec);
    pa.innerHTML = PASOS.map(function (p, i) { return '<button type="button" data-p="' + i + '"><i>' + (i + 1) + '</i>' + p.n + '</button>'; }).join('');
    function cargar(p) {
      if (listas[p.k]) return Promise.resolve(listas[p.k]);
      return Promise.all(p.r.map(traer)).then(function (Ls) {
        var L = [].concat.apply([], Ls).filter(function (x) { return x.img && x.hay && x.precio && (!p.f || p.f(x)); });
        var vistos = {}; L = L.filter(function (x) { if (vistos[x.u]) return false; vistos[x.u] = 1; return true; }).slice(0, 7);
        listas[p.k] = L; return L;
      });
    }
    function ir(i) {
      paso = i; var p = PASOS[i];
      $$('button', pa).forEach(function (b, k) { b.classList.toggle('on', k === i); b.classList.toggle('ya', elegido[PASOS[k].k] !== undefined); });
      $('h3.pt', sec).textContent = p.t;
      op.innerHTML = esqueleto(4);
      cargar(p).then(function (L) {
        if (paso !== i) return;
        op.innerHTML = L.map(function (x, j) { return '<button type="button" data-j="' + j + '"' + (elegido[p.k] === j ? ' class="on"' : '') + '><span class="ck">' + ICO.ok + '</span><span class="im"><img loading="lazy" src="' + x.img + '" alt=""></span><b>' + esc(x.n) + '</b><em>' + plata(x.precio) + '</em>' + (x.tr && x.tr < x.precio ? '<small>' + plata(x.tr) + ' con transferencia</small>' : '') + '</button>'; }).join('') +
          '<button type="button" class="no' + (elegido[p.k] === -1 ? ' on' : '') + '" data-j="-1">' + ICO.x + 'Ya tengo o no lo necesito</button>';
        cn.style.display = p.cant ? '' : 'none';
      });
    }
    op.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-j]'); if (!b) return;
      var p = PASOS[paso], j = +b.getAttribute('data-j');
      elegido[p.k] = elegido[p.k] === j ? undefined : j;
      $$('button', op).forEach(function (x) { x.classList.toggle('on', +x.getAttribute('data-j') === elegido[p.k]); });
      resumen();
      if (elegido[p.k] !== undefined && paso < PASOS.length - 1) setTimeout(function () { ir(paso + 1); }, 450);
      else $$('button', pa).forEach(function (bb, k) { bb.classList.toggle('ya', elegido[PASOS[k].k] !== undefined); });
    });
    pa.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) ir(+b.getAttribute('data-p')); });
    cn.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; placas = Math.max(1, Math.min(60, placas + (b.getAttribute('data-d') === '+' ? 1 : -1))); $('.st b', cn).textContent = placas; resumen(); });
    function resumen() {
      var items = [], tot = 0, totTr = 0;
      PASOS.forEach(function (p) {
        var j = elegido[p.k]; if (j === undefined || j < 0) return; var x = listas[p.k][j]; if (!x) return;
        var q = p.cant ? placas : 1; tot += x.precio * q; totTr += (x.tr && x.tr < x.precio ? x.tr : x.precio) * q;
        items.push('<li><img src="' + x.img + '" alt=""><span>' + (q > 1 ? q + ' × ' : '') + esc(x.n) + '</span><em>' + plata(x.precio * q) + '</em><a href="' + x.u + '">ver</a></li>');
      });
      $('ul', rs).innerHTML = items.join('') || '<li class="vc">Elegí los equipos y acá armamos tu gym con el total.</li>';
      $('.to b', rs).textContent = plata(tot);
      $('.ex', rs).innerHTML = tot ? 'Con transferencia queda en <strong>' + plata(totTr) + '</strong>' + (tot > totTr ? ' y ahorrás ' + plata(tot - totTr) : '') + '. O en 6 cuotas sin interés de <strong>' + plata(tot / 6) + '</strong>.' : 'Pagalo en 6 cuotas sin interés o con descuento por transferencia.';
      var txt = 'Hola! Armé mi gym en la web y quiero avanzar:\n' + PASOS.map(function (p) { var j = elegido[p.k]; if (j === undefined || j < 0) return ''; var x = listas[p.k][j]; return x ? '- ' + (p.cant ? placas + ' x ' : '') + x.n + '\n' : ''; }).join('') + 'Total: ' + plata(tot);
      $('.bt', rs).setAttribute('href', wa(txt));
    }
    ir(0); resumen();
  }

  // ---------- pisos ----------
  var PISOS = [
    ['Caucho en placa', '/pisos-para-gimnasio/pisos-caucho1/', 'Placas de caucho virgen y reciclado, por unidad. Aguantan discos, mancuernas y pesos muertos.'],
    ['Goma eva', '/pisos-para-gimnasio/pisos-goma-eva/', 'Placas de 1x1 en distintos espesores y colores. Livianas, encastrables y fáciles de instalar.'],
    ['Caucho continuo', '/pisos-para-gimnasio/pisos-caucho-continuo/', 'Rollos importados directo, listos para instalar. Liso, moneda o semilla de melón.'],
    ['Césped sintético', '/pisos-para-gimnasio/cesped-sintetico1/', 'Alto tránsito de 20 y 30 mm, ideal para arrastre de trineo y zonas funcionales.']
  ];
  function pisos(sec) {
    function ir(i) {
      $$('.tb button', sec).forEach(function (b, k) { b.classList.toggle('on', k === i); });
      $('.ds', sec).textContent = PISOS[i][2];
      llenar($('.bf-gr', sec), PISOS[i][1], 4);
    }
    $('.tb', sec).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) ir(+b.getAttribute('data-i')); });
    ir(0);
  }

  // ---------- portada ----------
  var CATS = [['racks-gimnasio', 'Racks', 'f04'], ['bancos', 'Bancos', 'f08'], ['poleas', 'Poleas', 'f02'], ['pisos-para-gimnasio', 'Pisos', 'f10'], ['barras-mancuernas', 'Barras', 'f06'], ['discos', 'Discos', 'f05'], ['combos-para-gimnasio', 'Combos', 'f03'], ['accesorios-para-gimnasio', 'Accesorios', 'f09']];
  function portada() {
    var cont = $('.js-home-sections-container') || $('[data-store="home-slider"]');
    if (!cont || $('.bf-home')) return;
    body.classList.add('bf-on');
    var tk = ['6 cuotas sin interés', 'descuento pagando con transferencia', 'envío gratis en productos seleccionados', 'despacho en 48 hs', '2 años de garantía', 'importación directa', 'venta minorista y mayorista'];
    var tkh = tk.concat(tk).map(function (t) { return '<span>' + t + '</span>'; }).join('');
    var home = h('<div class="bfx bf-home">' + barraHL() +
      '<section class="bf-tapa">' + vid('m01', 'autoplay') + '<div class="se"><b>2</b><span>años de<br>garantía</span></div>' +
        '<div class="in"><small>Equipamiento deportivo · Ciudadela</small><h1>Tu gym,<br><em>en serio.</em></h1><div class="cta"><a class="bt" href="#bf-ar">Armá tu gym' + ICO.fl + '</a><a class="bt ln" href="/productos/">Ver todo</a></div></div></section>' +
      '<div class="bf-tk"><div>' + tkh + '</div></div>' +
      '<section class="bf-sec bf-cats"><div class="bf-in"><span class="ki rv">Equipá tu espacio</span><h2 class="rv">Todo para <em>entrenar</em></h2><div class="gr rv">' +
        CATS.map(function (c) { return '<a href="/' + c[0] + '/"><img loading="lazy" src="' + M + c[2] + '.jpg" alt=""><b>' + c[1] + ICO.fl + '</b></a>'; }).join('') + '</div></div></section>' +
      '<div class="cinta"></div>' +
      '<section class="bf-sec bf-ar" id="bf-ar"><div class="bf-in"><span class="ki rv">Paso a paso</span><h2 class="rv">Armá tu <em>gym</em></h2><p class="sb rv">Elegí el rack, el banco, la barra y el piso. Te sumamos todo y te mostramos cuánto queda con transferencia o en cuotas.</p>' +
        '<div class="pa rv"></div><h3 class="pt" style="font:400 26px/1 var(--fd);text-transform:uppercase;margin:0 0 12px"></h3><div class="op rv"></div>' +
        '<div class="cn" style="display:none">Cantidad de placas<span class="st"><button type="button" data-d="-">' + ICO.menos + '</button><b>6</b><button type="button" data-d="+">' + ICO.mas + '</button></span></div>' +
        '<div class="rs rv"><h3>Tu gym</h3><ul></ul><div class="to"><span>Total</span><b>$0</b></div><div class="ex"></div><a class="bt" href="#" target="_blank" rel="noopener">' + ICO.wa + 'Lo quiero, coordinemos</a></div></div></section>' +
      '<section class="bf-sec bf-lq"><div class="bf-in"><span class="ki rv">Precios de liquidación</span><h2 class="rv">Ofertas <em>Boss</em></h2><p class="sb rv">Los equipos con más descuento de la tienda, actualizados en vivo.</p><div class="bf-gr rv lq"></div></div></section>' +
      '<section class="bf-sec bf-ej" id="bf-ej"><div class="bf-in"><span class="ki rv">Guardate estas rutinas</span><h2 class="rv">Un equipo,<br><em>mil ejercicios</em></h2><p class="sb rv">Así le sacás jugo a cada equipo, con los mismos que usamos en el galpón.</p><div class="rl rv">' +
        '<figure>' + vid('m02') + '<figcaption><b>Rack multiposicional</b><ol><li>Curl de bíceps con barra</li><li>Remo al mentón</li><li>Remo invertido</li></ol><a href="/productos/rack-multifuncional/">Ver el rack' + ICO.fl + '</a></figcaption></figure>' +
        '<figure>' + vid('m04') + '<figcaption><b>Banco multiangular</b><ol><li>Pecho declinado</li><li>Pecho plano</li><li>Pecho inclinado</li><li>Bíceps inclinado</li><li>Remo con apoyo</li></ol><a href="/productos/banco-multiangular-premium/">Ver el banco' + ICO.fl + '</a></figcaption></figure>' +
        '<figure>' + vid('m03') + '<figcaption><b>Sentadilla y press</b><ol><li>10 posiciones para tu altura</li><li>Sistema J-Hook</li><li>Pecho plano desde el piso</li></ol><a href="/racks-gimnasio/">Ver racks' + ICO.fl + '</a></figcaption></figure>' +
        '<figure>' + vid('m07') + '<figcaption><b>Barras olímpicas</b><ol><li>De 20 y 15 kilos</li><li>Con presillas incluidas</li></ol><a href="/barras-mancuernas/">Ver barras' + ICO.fl + '</a></figcaption></figure>' +
      '</div></div></section>' +
      '<section class="bf-sec bf-ps"><div class="bf-in"><span class="ki rv">Los más vendidos</span><h2 class="rv">Pisos que <em>aguantan</em></h2><div class="tp"><div class="vd rv">' + vid('m08') + '<span>Importación directa</span></div><div class="rv"><div class="tb">' +
        PISOS.map(function (p, i) { return '<button type="button" data-i="' + i + '">' + p[0] + '</button>'; }).join('') + '</div><p class="ds"></p><div class="bf-gr"></div></div></div></div></section>' +
      '<section class="bf-sec bf-co"><div class="bf-in"><span class="ki rv">Combos infaltables</span><h2 class="rv">Llevá el <em>combo</em></h2><p class="sb rv">Banco y rack juntos, poleas con accesorios de regalo y más. Más equipo, mejor precio.</p><div class="bf-gr rv co"></div></div></section>' +
      '<section class="bf-sec bf-sh" id="bf-sh"><div class="bf-in gr"><div class="vv rv"><figure>' + vid('m10') + '</figure><figure>' + vid('m05') + '</figure></div><div class="rv"><span class="ki">Vení a probarlos</span><h2>Showroom en <em>Ciudadela</em></h2><p class="sb">Un espacio para ver y probar las máquinas de la línea premium y home, comprobar la calidad y sacarte todas las dudas antes de comprar.</p>' +
        '<div class="dt"><a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(DIR) + '" target="_blank" rel="noopener">' + ICO.pin + '<div><b>Marcelo T. de Alvear 3368</b>Ciudadela, Buenos Aires</div></a><a href="' + wa('Hola! Quiero coordinar una visita al showroom.') + '" target="_blank" rel="noopener">' + ICO.wa + '<div><b>Coordiná tu visita</b>Escribinos por WhatsApp al 11 6819-7066</div></a></div>' +
        '<a class="bt" href="' + wa('Hola! Quiero coordinar una visita al showroom.') + '" target="_blank" rel="noopener">' + ICO.wa + 'Escribinos</a></div></div></section>' +
      '<section class="bf-sec bf-my"><div class="fd">' + vid('m09') + '</div><div class="bf-in"><span class="ki rv">Venta mayorista</span><h2 class="rv">Equipamos <em>gimnasios</em></h2><p class="sb rv">Gimnasios, boxes y espacios de entrenamiento en todo el país. Te asesoramos y coordinamos el pedido directo por WhatsApp.</p>' +
        '<ul class="rv"><li>' + ICO.ok + 'Sin mínimo de compra</li><li>' + ICO.ok + 'Importación directa, sin intermediarios</li><li>' + ICO.ok + 'Envíos a todo el país</li><li>' + ICO.ok + 'Asesoramiento para armar tu espacio</li></ul>' +
        '<a class="bt rv" href="' + wa('Hola! Quiero consultar por venta mayorista.') + '" target="_blank" rel="noopener">' + ICO.wa + 'Consultar mayorista</a></div></section>' +
      '<section class="bf-sec bf-cm"><div class="bf-in"><span class="ki rv">@bossfitness.ar</span><h2 class="rv">La <em>comunidad</em></h2><p class="sb rv">Más de 104 mil personas entrenan con nosotros en Instagram.</p></div><div class="gr rv">' +
        ['f01', 'f02', 'f03', 'f04', 'f05', 'f06', 'f07', 'f08', 'f09', 'f10', 'f11', 'f12'].map(function (f) { return '<a href="https://instagram.com/bossfitness.ar" target="_blank" rel="noopener"><img loading="lazy" src="' + M + f + '.jpg" alt=""></a>'; }).join('') + '</div></section>' +
      '<section class="bf-sec bf-be"><div class="bf-in"><div class="g rv">' + BENEF + '</div></div></section>' +
      '<div class="cinta"></div>' +
      '<section class="bf-fin"><div class="bf-in"><span class="ki rv">Boss Fitness</span><h2 class="rv">¿Listo para <em>equiparte?</em></h2><p class="sb rv">Bancos, racks, barras, poleas y pisos para entrenar en serio, en tu casa o en tu gym.</p><div class="cta rv"><a class="bt" href="/productos/">Ver todos los productos' + ICO.fl + '</a><a class="bt ln" href="#bf-ar">Armá tu gym</a></div></div></section>' +
    '</div>');
    cont.parentNode.insertBefore(home, cont);
    var lq = $('.lq', home); lq.innerHTML = esqueleto(8);
    traer('/productos/').then(function (L) {
      var grupos = {}, out = [];
      L.filter(function (x) { return x.img && x.hay && off(x) > 0; }).sort(function (a, b) { return off(b) - off(a); }).forEach(function (x) {
        var g = x.n.toLowerCase().replace(/\(.*$/, '').split(/\s+/).slice(0, 2).join(' ');
        grupos[g] = (grupos[g] || 0) + 1; if (grupos[g] <= 1 && out.length < 8) out.push(x);
      });
      lq.innerHTML = out.map(tarjeta).join('');
    });
    llenar($('.co', home), '/combos-para-gimnasio/', 4);
    armador($('.bf-ar', home)); pisos($('.bf-ps', home));
    $$('a[href^="#bf-"]', home).forEach(function (a) { a.addEventListener('click', function (e) { var t = $(a.getAttribute('href')); if (t) { e.preventDefault(); scrollTo({ top: t.getBoundingClientRect().top + scrollY - 10, behavior: 'smooth' }); } }); });
    revelar(home); videosVisibles(home);
  }

  // ---------- categoría ----------
  var CHIPS = [['productos', 'Todo'], ['racks-gimnasio', 'Racks'], ['bancos', 'Bancos'], ['poleas', 'Poleas'], ['combos-para-gimnasio', 'Combos'], ['barras-mancuernas', 'Barras'], ['discos', 'Discos'], ['pisos-para-gimnasio', 'Pisos'], ['barras-de-dominadas', 'Dominadas'], ['accesorios-para-gimnasio', 'Accesorios'], ['hip-thrust1', 'Hip thrust'], ['sissy', 'Sissy'], ['paralelas-para-gimnasio', 'Paralelas'], ['pinos-ordenadores', 'Ordenadores']];
  var TXT = { 'racks-gimnasio': 'Sentadillas, press y dominadas en un solo equipo. Regulables y hechos para cargar pesado.', 'bancos': 'Planos, multiangulares y con rack. Un banco, muchos ejercicios.', 'poleas': 'Simple o doble, para sumarle tracción y aislamiento a tu rutina.', 'pisos-para-gimnasio': 'Caucho, goma eva, caucho continuo y césped sintético para proteger tu espacio.', 'combos-para-gimnasio': 'Equipos que se complementan, juntos y a mejor precio.', 'productos': 'Todo el equipamiento Boss para tu casa o tu gym.' };
  function categoria() {
    if ($('.bf-ch')) return;
    var ruta = location.pathname.replace(/^\/|\/$/g, '');
    var base = ruta.split('/')[0];
    var t = (($('h1') || {}).textContent || document.title.split(' - ')[0] || '').trim();
    var grid = $('.js-product-table') || $('[data-store="category-grid"]'); if (!grid) return;
    var ancla = grid.closest('section') || grid.parentNode;
    var cab = h('<div class="bfx bf-ch"><div class="bf-in"><span class="ki">Boss Fitness</span><h1>' + esc(T === 'search' ? 'Resultados' : t) + '</h1>' + (TXT[base] ? '<p>' + TXT[base] + '</p>' : '') +
      '<div class="chs">' + CHIPS.map(function (c) { return '<a href="/' + c[0] + '/"' + (c[0] === base ? ' class="on"' : '') + '>' + c[1] + '</a>'; }).join('') + '</div>' +
      '<div class="bn"><span>' + ICO.tarj + '6 cuotas sin interés</span><span>' + ICO.tr + 'Descuento con transferencia</span><span>' + ICO.camion + 'Despacho en 48 hs</span></div></div></div>');
    ancla.parentNode.insertBefore(cab, ancla);
    $$('h1', ancla.parentNode).forEach(function (x) { if (!cab.contains(x) && x.textContent.trim() === t) x.style.display = 'none'; });
  }

  // ---------- descripción ----------
  function partir(t) {
    var out = [], acc = '', nivel = 0;
    for (var i = 0; i < t.length; i++) { var c = t[i]; if (c === '(') nivel++; if (c === ')') nivel--; if (c === ',' && !nivel) { out.push(acc); acc = ''; } else acc += c; }
    out.push(acc);
    return [].concat.apply([], out.map(function (s) { return /\(/.test(s) ? [s] : s.split(/ y /); }));
  }
  function descripcion() {
    var uc = $('[data-store^="product-description"] .user-content') || $('.user-content');
    if (!uc || $('.bf-ds')) return;
    var bloques = [], modo = 'tx', spec = [], fn = [], cierre = '';
    $$('p, li, h1, h2, h3, h4, h5, h6', uc).forEach(function (e) {
      if (e.querySelector('p, li')) return;
      var t = e.textContent.replace(/\s+/g, ' ').trim(); if (!t) return;
      var letras = t.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g, '');
      var esTit = letras.length > 3 && letras === letras.toUpperCase() && t.length < 70;
      if (/^datos t[eé]cnicos/i.test(t)) { modo = 'sp'; return; }
      if (/^funciones/i.test(t)) { modo = 'fn'; var r = t.replace(/^funciones:?/i, '').trim(); if (r) partir(r).forEach(function (s) { s = s.replace(/\.$/, '').trim(); if (s && s.length < 48) fn.push(s.charAt(0).toUpperCase() + s.slice(1)); }); return; }
      if (/env[ií]os? gratis|mayorista/i.test(t) && t.length < 90) { cierre = t; return; }
      if (modo === 'sp' && !esTit) { spec.push(t); return; }
      if (modo === 'fn' && !esTit) { partir(t).forEach(function (s) { s = s.replace(/\.$/, '').trim(); if (s && s.length < 48) fn.push(s.charAt(0).toUpperCase() + s.slice(1)); }); return; }
      modo = 'tx';
      bloques.push(esTit ? '<h4>' + esc(t.charAt(0) + t.slice(1).toLowerCase()) + '</h4>' : '<p>' + esc(t) + '</p>');
    });
    if (!bloques.length && !spec.length) return;
    var ds = h('<div class="bf-ds">' + bloques.join('') +
      (spec.length ? '<h4>Datos técnicos</h4><div class="sp">' + spec.map(function (s) { return '<div>' + ICO.ok + esc(s) + '</div>'; }).join('') + '</div>' : '') +
      (fn.length ? '<h4>Para entrenar</h4><div class="fn">' + fn.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div>' : '') +
      '<div class="ci">' + esc(cierre || 'Envíos a todo el país. Venta minorista y mayorista.') + '</div></div>');
    uc.style.display = 'none'; uc.parentNode.insertBefore(ds, uc);
  }

  // ---------- ficha ----------
  function ficha() {
    var nm = $('.js-product-name'), form = $('#product_form');
    if (!nm || !form || $('.bf-px')) return;
    body.classList.add('bf-p');
    var nombreP = nm.textContent.trim();
    if (!$('.bf-fx')) {
      var pd = $('#price_display'), sinPrecio = !pd || !/\d/.test(pd.textContent) || pd.style.display === 'none';
      var precio = pd ? (+pd.getAttribute('data-product-price') || 0) / 100 : 0;
      var trf = $('.js-payment-discount-price-product'), trN = trf ? (+trf.getAttribute('data-priceraw-without-shipping') || 0) / 100 : 0;
      var btn = $('.js-addtocart:not(.js-addtocart-placeholder)', form); var anc = btn ? (btn.closest('.row') || btn.parentNode) : form;
      var fx = h('<div class="bf-fx">' +
        (sinPrecio ? '<a class="wab" href="' + wa('Hola! Quería consultar el precio de ' + nombreP + '\n' + location.origin + location.pathname) + '" target="_blank" rel="noopener">' + ICO.wa + 'consultar precio por whatsapp</a>' :
          (trN && trN < precio ? '<div class="rw am">' + ICO.tr + '<div><b>' + plata(trN) + ' con transferencia</b>ahorrás ' + plata(precio - trN) + ' pagando por transferencia</div></div>' : '') +
          '<div class="rw">' + ICO.tarj + '<div><b>6 cuotas sin interés de ' + plata(precio / 6) + '</b>o 3 sin interés con todas las tarjetas</div></div>' +
          '<div class="rw">' + ICO.camion + '<div><b>Despacho en 48 hs</b>envíos a todo el país, con envío gratis en productos seleccionados</div></div>' +
          '<div class="rw">' + ICO.escudo + '<div><b>2 años de garantía</b>y showroom en Ciudadela para verlo en persona</div></div>') + '</div>');
      anc.parentNode.insertBefore(fx, anc.nextSibling);
    }
    descripcion();
    var n = nombreP.toLowerCase();
    var rutas = /piso|c[eé]sped/.test(n) ? ['/racks-gimnasio/', '/bancos/', '/discos/'] : /rack|dominada/.test(n) ? ['/bancos/', '/barras-mancuernas/', '/pisos-para-gimnasio/pisos-caucho1/'] : /banco/.test(n) ? ['/racks-gimnasio/', '/barras-mancuernas/', '/discos/'] : ['/accesorios-para-gimnasio/', '/pisos-para-gimnasio/pisos-caucho1/', '/bancos/'];
    var bloque = h('<section class="bfx bf-px"><div class="bf-in"><span class="ki rv">Seguí equipándote</span><h2 class="rv">Completá <em>tu gym</em></h2><div class="bf-gr rv">' + esqueleto(4) + '</div>' +
      '<div class="vv rv"><figure>' + vid('m05') + '</figure><figure><img loading="lazy" src="' + M + 'f11.jpg" alt=""></figure><figure>' + vid('m11') + '</figure><figure><img loading="lazy" src="' + M + 'f12.jpg" alt=""></figure></div>' +
      '<div class="bf-be rv"><div class="g">' + BENEF + '</div></div></div></section>');
    var ref = $('#related-products');
    if (ref && ref.parentNode) ref.parentNode.insertBefore(bloque, ref); else { var f = $('footer'); f.parentNode.insertBefore(bloque, f); }
    var aqui = location.pathname.replace(/\/?$/, '/');
    Promise.all(rutas.map(traer)).then(function (Ls) {
      Ls = Ls.map(function (L) { return L.filter(function (x) { return x.hay && x.img && x.precio && x.u !== aqui; }); });
      var out = [], i = 0; while (out.length < 4 && Ls.some(function (L) { return L.length; })) { var L = Ls[i++ % Ls.length]; if (L.length) out.push(L.shift()); }
      $('.bf-gr', bloque).innerHTML = out.map(tarjeta).join('');
    });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  function subtotal() { var e = $('.js-ajax-cart-total[data-priceraw]') || $('.js-cart-subtotal[data-priceraw]'); return e ? (+e.getAttribute('data-priceraw') || 0) / 100 : 0; }
  function trCarrito() { var e = $('.js-payment-discount-price-cart[data-priceraw-without-shipping]'); return e ? (+e.getAttribute('data-priceraw-without-shipping') || 0) / 100 : 0; }
  function sugerencias() {
    var lista = $('.js-ajax-cart-list'); if (!lista) return;
    if (!$('.js-cart-item', lista)) { quitar($('.bf-cx')); return; }
    var cx = $('.bf-cx'), s = subtotal(), tr = trCarrito();
    if (!cx) {
      cx = h('<div class="bf-cx"><div class="tt"><span>Sumale a tu gym</span><i>BOSS</i></div><div class="tf">' + ICO.tr + '<span></span></div><div class="gr"></div></div>');
      lista.insertAdjacentElement('afterend', cx);
      var txt = lista.textContent.toLowerCase();
      Promise.all([traer('/accesorios-para-gimnasio/'), traer('/pisos-para-gimnasio/pisos-caucho1/'), traer('/discos/'), traer('/barras-mancuernas/')]).then(function (Ls) {
        var out = [], vistos = {};
        Ls = Ls.map(function (L) { return L.filter(function (y) { return y.hay && y.img && y.precio && txt.indexOf(y.n.toLowerCase().slice(0, 22)) < 0; }); });
        for (var r = 0; r < 3 && out.length < 3; r++) Ls.forEach(function (L) { var x = L[r]; if (x && out.length < 3 && !vistos[x.u]) { vistos[x.u] = 1; out.push(x); } });
        $('.gr', cx).innerHTML = out.map(function (x) { return '<a class="it" href="' + x.u + '"><img src="' + x.img + '" alt="" loading="lazy"><b>' + esc(x.n) + '</b><em>' + plata(x.precio) + '</em></a>'; }).join('');
        if (!out.length) quitar($('.gr', cx));
      });
    }
    var tf = $('.tf', cx);
    if (tr && tr < s) { tf.style.display = ''; tf.querySelector('span').innerHTML = 'Pagando con transferencia queda en <b>' + plata(tr) + '</b> y ahorrás ' + plata(s - tr) + '.'; }
    else tf.querySelector('span').innerHTML = 'Pagalo en <b>6 cuotas sin interés</b> de ' + plata(s / 6) + '.';
  }
  function carrito() { sugerencias(); setInterval(sugerencias, 1500); }

  function firma() {
    if (window.__nvxFirma || $('script[src*="nevux.ar/firma.js"]')) return;
    var sc = document.createElement('script'); sc.src = 'https://nevux.ar/firma.js'; sc.defer = true; document.head.appendChild(sc);
  }

  // ---------- movimiento: galpón ----------
  function movimiento() {
    var c = "\
.bf-intro{position:fixed;inset:0;z-index:2147483600;pointer-events:auto}\
.bf-intro .pu{position:absolute;left:0;right:0;height:50.5%;background:#0B0B0B;transition:transform .8s cubic-bezier(.8,0,.2,1)}\
.bf-intro .pu.a{top:0}.bf-intro .pu.b{bottom:0}\
.bf-intro .fr{position:absolute;left:-10%;right:-10%;top:50%;height:46px;margin-top:-23px;background:repeating-linear-gradient(-45deg,#F6C400 0 22px,#0B0B0B 22px 44px);transform:translateX(-110%);animation:bfFr .55s .1s cubic-bezier(.7,0,.2,1) forwards;transition:opacity .2s}\
.bf-intro b{position:absolute;left:0;right:0;top:50%;text-align:center;font:400 30vw/1 'Anton',Impact,sans-serif;color:#F6C400;transform:translateY(-50%) scale(2.6);opacity:0;animation:bfSl .45s .55s cubic-bezier(.3,1.4,.5,1) forwards;letter-spacing:.02em}\
.bf-intro b i{font-style:normal;color:#fff}\
.bf-intro.va{animation:bfSh .3s 1s}\
.bf-intro.ab .pu.a{transform:translateY(-101%)}.bf-intro.ab .pu.b{transform:translateY(101%)}.bf-intro.ab b,.bf-intro.ab .fr{opacity:0;transition:opacity .2s}\
@keyframes bfFr{to{transform:none}}@keyframes bfSl{to{opacity:1;transform:translateY(-50%) scale(1)}}\
@keyframes bfSh{0%,100%{transform:none}25%{transform:translate(-6px,3px)}50%{transform:translate(5px,-4px)}75%{transform:translate(-3px,2px)}}\
.bf-pr{position:fixed;left:0;top:0;height:4px;width:100%;background:#F6C400;transform-origin:0 50%;transform:scaleX(0);z-index:2147483500}\
.bf-tapa h1 .ln{display:block;overflow:hidden}.bf-tapa h1 .ln>span{display:inline-block;transform:translateY(110%) skewY(8deg);transition:transform .8s cubic-bezier(.2,.9,.2,1)}\
.bf-tapa.ya h1 .ln>span{transform:none}\
.bf-tapa .se{transform:scale(0) rotate(-180deg);transition:transform .9s .5s cubic-bezier(.3,1.5,.5,1)}.bf-tapa.ya .se{transform:none}\
.bf-tapa small,.bf-tapa .cta{opacity:0;transform:translateY(20px);transition:all .7s .45s}.bf-tapa.ya small,.bf-tapa.ya .cta{opacity:1;transform:none}\
.bf-tapa video{filter:grayscale(1) contrast(1.2);transition:filter 1.6s .3s}.bf-tapa.ya video{filter:none}\
.bfx h2.rv{opacity:1;transform:none;position:relative;clip-path:inset(0 100% 0 0);transition:clip-path .9s cubic-bezier(.8,0,.2,1)}\
.bfx h2.rv.in{clip-path:inset(0 -5% 0 0)}\
.bfx h2.rv:after{content:'';position:absolute;top:0;bottom:0;left:0;width:100%;background:#F6C400;transform:scaleX(0);transform-origin:0 50%}\
.bfx h2.rv.in:after{animation:bfBa .9s cubic-bezier(.8,0,.2,1)}\
@keyframes bfBa{0%{transform:scaleX(0);transform-origin:0 50%}50%{transform:scaleX(1);transform-origin:0 50%}50.1%{transform-origin:100% 50%}100%{transform:scaleX(0);transform-origin:100% 50%}}\
.bf-up{opacity:0;transform:translateY(50px) scale(.96);transition:opacity .5s,transform .7s cubic-bezier(.2,.9,.2,1)}\
.bf-up.in{opacity:1;transform:none}\
.bf-wp{clip-path:inset(0 0 100% 0);transition:clip-path 1s cubic-bezier(.8,0,.2,1)}.bf-wp.in{clip-path:inset(0 0 0 0)}\
.bfx .cinta{background-size:40px 40px;animation:bfCi 1.2s linear infinite}@keyframes bfCi{to{background-position:40px 0}}\
.bf-fx .rw{opacity:0;transform:translateX(40px);animation:bfEn .55s cubic-bezier(.2,.9,.2,1) forwards}@keyframes bfEn{to{opacity:1;transform:none}}\
body.bf-p .js-addtocart.btn-add-to-cart{animation:bfPu 2.8s 2s infinite}\
@keyframes bfPu{0%,100%{box-shadow:0 0 0 0 rgba(246,196,0,.0)}50%{box-shadow:0 0 0 8px rgba(246,196,0,.45)}}\
.bf-ar .rs .to b.gol{animation:bfGo .4s}@keyframes bfGo{50%{transform:scale(1.15)}}\
.bfx .bt{transition:transform .2s}.bfx .bt:active{transform:scale(.95) translateY(2px)}\
";
    var st2 = document.createElement('style'); st2.textContent = c; document.head.appendChild(st2);
    var pr = h('<div class="bf-pr"></div>'); body.appendChild(pr);
    addEventListener('scroll', function () { var m = document.documentElement.scrollHeight - innerHeight; pr.style.transform = 'scaleX(' + (m > 0 ? scrollY / m : 0) + ')'; }, { passive: true });
    var tapa = $('.bf-tapa');
    if (tapa) {
      var h1 = $('h1', tapa);
      if (h1 && !$('.ln', h1)) h1.innerHTML = h1.innerHTML.split(/<br\s*\/?>/i).map(function (l, i) { return '<span class="ln"><span style="transition-delay:' + (0.1 + i * 0.14) + 's">' + l + '</span></span>'; }).join('');
      var soltar = function () { tapa.classList.add('ya'); };
      if (!sessionStorage.getItem('bf-intro')) {
        sessionStorage.setItem('bf-intro', '1');
        var it = h('<div class="bf-intro"><div class="pu a"></div><div class="pu b"></div><div class="fr"></div><b>BOSS<i>.</i></b></div>');
        body.appendChild(it);
        setTimeout(function () { it.classList.add('va'); }, 0);
        var fin = function () { it.classList.add('ab'); setTimeout(soltar, 200); setTimeout(function () { quitar(it); }, 900); };
        var tt = setTimeout(fin, 1500);
        it.addEventListener('click', function () { clearTimeout(tt); fin(); });
      } else setTimeout(soltar, 120);
    }
    function subir() {
      var els = $$('.bf-pc:not(.bf-up), .js-item-product:not(.bf-up), .bf-ar .op button:not(.bf-up), .bf-be .g div:not(.bf-up), .bf-ej figure:not(.bf-up)');
      var fotos = $$('.bf-cats a:not(.bf-wp), .bf-cm .gr a:not(.bf-wp), .bf-sh .vv figure:not(.bf-wp), .bf-px .vv figure:not(.bf-wp), .bf-ps .vd:not(.bf-wp)');
      if (!els.length && !fotos.length) return;
      var io = new IntersectionObserver(function (en) { var n = 0; en.forEach(function (e) { if (e.isIntersecting) { e.target.style.transitionDelay = (n++ % 4) * 0.08 + 's'; e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -5% 0px' });
      els.forEach(function (e) { e.classList.add('bf-up'); io.observe(e); });
      fotos.forEach(function (e) { e.classList.add('bf-wp'); io.observe(e); });
    }
    subir(); setInterval(subir, 1000);
    $$('.bf-fx .rw').forEach(function (r, i) { r.style.animationDelay = 0.15 + i * 0.1 + 's'; });
    var tot = $('.bf-ar .rs .to b');
    if (tot) { var prev = tot.textContent; new MutationObserver(function () { if (tot.textContent !== prev) { prev = tot.textContent; tot.classList.remove('gol'); void tot.offsetWidth; tot.classList.add('gol'); } }).observe(tot, { childList: true, characterData: true, subtree: true }); }
  }
  function iniciar() {
    if (T === 'home') portada();
    if (T === 'category' || T === 'search') categoria();
    if (T === 'product') ficha();
    carrito(); firma(); try { movimiento(); } catch (e) {}
    try { document.dispatchEvent(new Event('nvx-listo')); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
