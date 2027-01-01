/* Nevux · diseño a medida para VM Bikinis (vmbikinis.com.ar · Tiendanube 376745)
   Concepto: "Hecho en la orilla" — 35 años de bikinis de Mar del Plata.
   Probador para armar tu VM (estampa + top + bombacha), bikinis completas, para la orilla,
   el taller, VM Girls y los dos locales. Videos y fotos de @vmbikinis; productos y precios de la tienda. */
(function () {
  if (window.__nvxVM) return;
  window.__nvxVM = true;

  var M = 'https://nevux.ar/clientes/vm/';
  var WA = '5492236931455';
  var GRATIS = 200000;
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    fl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    efe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.5v5M18 9.5v5"/></svg>',
    tarj: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    camion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 6h12v10H2zM14 9h4l3 3v4h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    sol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.2.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400;1,9..144,500&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap');\
.vmx{--ch:#5A3621;--ch2:#3F2416;--na:#F07A1A;--na2:#FF9A3D;--ar:#F3EADB;--cr:#FBF6EE;--tx:#2B1A10;--gr:#8B7565;--fd:'Fraunces',Georgia,serif;--fb:'DM Sans',system-ui,sans-serif;font-family:var(--fb);color:var(--tx);-webkit-font-smoothing:antialiased}\
.vmx *{box-sizing:border-box}.vmx a{color:inherit;text-decoration:none}.vmx img,.vmx video{display:block;width:100%;height:100%;object-fit:cover}\
.vmx svg{width:20px;height:20px;flex:none}\
.vm-in{max-width:1180px;margin:0 auto;padding:0 20px}\
.vmx .ki{display:inline-flex;align-items:center;gap:8px;font:700 11px/1 var(--fb);letter-spacing:.2em;text-transform:uppercase;color:var(--na)}\
.vmx .ki:before{content:'';width:18px;height:2px;background:currentColor;border-radius:2px}\
.vmx h2{font:400 clamp(38px,10.5vw,78px)/.98 var(--fd);letter-spacing:-.02em;margin:12px 0 14px;color:var(--ch)}\
.vmx h2 em{font-style:italic;color:var(--na)}\
.vmx .sb{font:400 16px/1.55 var(--fb);max-width:520px;margin:0 0 22px;color:#6b5546}\
.vmx .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;font:700 13px/1 var(--fb);letter-spacing:.04em;padding:17px 24px;background:var(--na);color:#fff;border:0;cursor:pointer;border-radius:999px;white-space:nowrap}\
.vmx .bt.ch{background:var(--ch);color:var(--cr)}.vmx .bt.ln{background:transparent;color:var(--ch);border:1.5px solid var(--ch)}.vmx .bt.cr{background:var(--cr);color:var(--ch)}\
.vmx .rv{opacity:0;transform:translateY(22px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}.vmx .rv.in{opacity:1;transform:none}\
.vmx .ola{display:block;width:100%;height:26px;color:var(--ar)}\
#_wpn_chat_container{display:none!important}\
body.vm-on .js-home-sections-container>section,body.vm-on [data-store^=home-]:not([data-store=home-newsletter]){display:none!important}\
.vm-home{background:var(--cr);overflow:hidden}\
/* destacadas */\
.vm-hl{padding:14px 0 12px;background:var(--cr)}\
.vm-hl .rw{display:flex;gap:16px;overflow-x:auto;padding:4px 20px;scrollbar-width:none}.vm-hl .rw::-webkit-scrollbar{display:none}\
.vm-hl button{flex:none;border:0;background:none;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:7px;font:500 12.5px/1 var(--fb);color:var(--tx)}\
.vm-hl .ri{width:74px;height:74px;border-radius:50%;padding:2.5px;background:conic-gradient(from 210deg,var(--na),var(--na2),var(--ch),var(--na))}\
.vm-hl .ri.vis{background:#d8c9b6}\
.vm-hl .ri span{display:block;width:100%;height:100%;border-radius:50%;border:3px solid var(--cr);overflow:hidden;background:#ddd}\
.vm-sv{position:fixed;inset:0;z-index:2147483000;background:#1a0f08;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .25s}\
.vm-sv.on{opacity:1}\
.vm-sv .fr{position:relative;width:100%;max-width:480px;height:100%;max-height:100svh;overflow:hidden;background:#000}\
.vm-sv .md{position:absolute;inset:0}.vm-sv .md img,.vm-sv .md video{width:100%;height:100%;object-fit:cover}\
.vm-sv .md:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.4),transparent 22%,transparent 52%,rgba(40,20,10,.88))}\
.vm-sv .pg{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:4px;z-index:3}\
.vm-sv .pg i{flex:1;height:2.5px;background:rgba(255,255,255,.3);overflow:hidden;border-radius:2px}.vm-sv .pg i b{display:block;height:100%;width:0;background:#fff}\
.vm-sv .hd{position:absolute;left:12px;right:12px;top:22px;display:flex;align-items:center;gap:10px;z-index:3;color:#fff;font:700 13.5px/1.2 var(--fb)}\
.vm-sv .hd img{width:34px;height:34px;border-radius:50%;object-fit:cover}.vm-sv .hd small{display:block;font-weight:400;opacity:.85;font-size:11.5px}\
.vm-sv .hd button{margin-left:auto;background:none;border:0;color:#fff;padding:6px;cursor:pointer}\
.vm-sv .tx{position:absolute;left:20px;right:20px;bottom:30px;z-index:3;color:#fff}\
.vm-sv .tx p{font:italic 400 36px/1.02 var(--fd);margin:0 0 10px}\
.vm-sv .tx span{display:block;font:400 15px/1.5 var(--fb);opacity:.95;margin-bottom:18px}\
.vm-sv .tp{position:absolute;top:70px;bottom:150px;width:40%;z-index:2;background:none;border:0;cursor:pointer}.vm-sv .tp.iz{left:0}.vm-sv .tp.de{right:0}\
/* portada */\
.vm-tapa{position:relative;height:calc(100svh - 290px);min-height:500px;max-height:880px;background:var(--ch2);overflow:hidden;color:#fff}\
.vm-tapa video{position:absolute;inset:0}\
.vm-tapa:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(63,36,22,.35),rgba(0,0,0,0) 30%,rgba(0,0,0,0) 48%,rgba(50,26,12,.85))}\
.vm-tapa .se{position:absolute;z-index:2;top:16px;right:16px;width:104px;height:104px;border-radius:50%;background:var(--na);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;transform:rotate(-10deg);box-shadow:0 10px 30px -10px rgba(0,0,0,.5);animation:vmGira 18s linear infinite}\
.vm-tapa .se b{font:500 38px/1 var(--fd)}.vm-tapa .se span{font:700 9px/1.25 var(--fb);letter-spacing:.14em;text-transform:uppercase;margin-top:3px}\
@keyframes vmGira{0%{transform:rotate(-10deg)}50%{transform:rotate(6deg)}100%{transform:rotate(-10deg)}}\
.vm-tapa .in{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:0 20px 24px}\
.vm-tapa small{display:block;font:700 11px/1 var(--fb);letter-spacing:.22em;text-transform:uppercase;color:var(--na2);margin-bottom:10px}\
.vm-tapa h1{font:400 clamp(46px,13.5vw,104px)/.92 var(--fd);letter-spacing:-.025em;margin:0 0 18px}\
.vm-tapa h1 em{font-style:italic;color:#FFD3A8}\
.vm-tapa .cta{display:flex;gap:8px}\
.vm-tapa .bt{padding:15px 20px;font-size:12.5px}.vm-tapa .bt.ln{color:#fff;border-color:#fff}\
.vm-tk{background:var(--na);color:#fff;overflow:hidden;white-space:nowrap}\
.vm-tk div{display:inline-flex;gap:24px;padding:12px 0;animation:vmTk 40s linear infinite;font:700 12.5px/1 var(--fb);letter-spacing:.06em;text-transform:uppercase}\
.vm-tk span{display:inline-flex;align-items:center;gap:24px}.vm-tk span:after{content:'';width:6px;height:6px;border-radius:50%;background:var(--ch)}\
@keyframes vmTk{to{transform:translateX(-50%)}}\
/* tarjeta */\
.vm-gr{display:grid;grid-template-columns:1fr 1fr;gap:18px 12px}\
.vm-pc{display:flex;flex-direction:column;gap:4px}\
.vm-pc .im{position:relative;aspect-ratio:4/5;overflow:hidden;background:var(--ar);border-radius:18px}\
.vm-pc .im img{transition:transform .8s cubic-bezier(.2,.7,.2,1)}.vm-pc:hover .im img{transform:scale(1.05)}\
.vm-pc .bd{position:absolute;left:8px;top:8px;font:700 10px/1 var(--fb);letter-spacing:.06em;text-transform:uppercase;padding:6px 9px;background:var(--cr);color:var(--ch);border-radius:999px}\
.vm-pc .bd.of{background:var(--na);color:#fff}\
.vm-pc b{font:500 14.5px/1.25 var(--fb);margin-top:5px;color:var(--tx)}.vm-pc b i{display:block;font:italic 400 13px/1.2 var(--fd);color:var(--gr)}\
.vm-pc .pr{font:700 15px/1 var(--fb);color:var(--ch)}.vm-pc .pr s{font-weight:400;color:var(--gr);font-size:12px;margin-left:6px}\
.vm-pc .tf{font:500 12px/1.2 var(--fb);color:var(--na)}\
.vm-sk{aspect-ratio:4/5;border-radius:18px;background:linear-gradient(90deg,#efe4d4,#f7efe4,#efe4d4);background-size:200% 100%;animation:vmSk 1.2s infinite}\
@keyframes vmSk{to{background-position:-200% 0}}\
/* probador */\
.vm-pb{background:var(--ar);padding:64px 0}\
.vm-pb .lay{display:grid;gap:18px;grid-template-columns:minmax(0,1fr)}.vm-pb .lay>*{min-width:0}\
.vm-pb .vd{position:relative;aspect-ratio:4/5;border-radius:24px;overflow:hidden;background:var(--ch2)}\
.vm-pb .vd .tg{position:absolute;left:14px;bottom:14px;z-index:2;background:var(--cr);color:var(--ch);padding:9px 13px;border-radius:999px;font:700 12px/1 var(--fb)}\
.vm-pb .ps{background:var(--cr);border-radius:24px;padding:18px 16px;box-shadow:0 18px 40px -28px rgba(63,36,22,.5)}\
.vm-pb .pa{display:flex;align-items:center;gap:10px;font:700 12px/1 var(--fb);letter-spacing:.14em;text-transform:uppercase;color:var(--ch);margin:4px 0 10px}\
.vm-pb .pa i{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:var(--na);color:#fff;font-style:normal;letter-spacing:0;font-size:12px}\
.vm-pb .es{display:flex;gap:7px;overflow-x:auto;margin:0 -16px 16px;padding:0 16px 2px;scrollbar-width:none}.vm-pb .es::-webkit-scrollbar{display:none}\
.vm-pb .es button{flex:none;border:1.5px solid #dccbb5;background:#fff;color:var(--tx);padding:10px 15px;border-radius:999px;font:500 13px/1 var(--fb);cursor:pointer}\
.vm-pb .es button.on{background:var(--ch);border-color:var(--ch);color:var(--cr)}\
.vm-pb .op{display:flex;gap:9px;overflow-x:auto;margin:0 -16px 16px;padding:0 16px 4px;scroll-snap-type:x mandatory;scrollbar-width:none}.vm-pb .op::-webkit-scrollbar{display:none}\
.vm-pb .op button{flex:0 0 128px;width:128px;min-width:0;scroll-snap-align:start;border:2px solid transparent;background:none;padding:0;border-radius:16px;cursor:pointer;text-align:left;position:relative;font-family:var(--fb)}\
.vm-pb .op button img{width:100%;height:auto;aspect-ratio:4/5;border-radius:14px}\
.vm-pb .op button span{display:block;font:500 12.5px/1.2 var(--fb);padding:6px 4px 2px;color:var(--tx);text-transform:capitalize}\
.vm-pb .op button em{display:block;font:700 12.5px/1 var(--fb);font-style:normal;padding:0 4px 6px;color:var(--ch)}\
.vm-pb .op button.on{border-color:var(--na)}\
.vm-pb .op button.on:after{content:'';position:absolute;top:8px;right:8px;width:24px;height:24px;border-radius:50%;background:var(--na) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5'/%3E%3C/svg%3E\") center/14px no-repeat}\
.vm-pb .op .sk{flex:0 0 128px;aspect-ratio:4/6;border-radius:14px;background:linear-gradient(90deg,#efe4d4,#f7efe4,#efe4d4);background-size:200% 100%;animation:vmSk 1.2s infinite}\
.vm-pb .rs{border-top:1.5px dashed #dccbb5;padding-top:14px;display:grid;gap:10px}\
.vm-pb .rs .to{display:flex;justify-content:space-between;align-items:baseline}\
.vm-pb .rs .to span{font:500 13px/1 var(--fb);color:var(--gr)}.vm-pb .rs .to b{font:500 30px/1 var(--fd);color:var(--ch)}\
.vm-pb .rs .ef{font:500 13.5px/1.3 var(--fb);color:var(--na)}\
.vm-pb .rs .bs{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}.vm-pb .rs .bs .bt{padding:15px 10px;font-size:12.5px}\
.vm-pb .rs p{margin:0;font:400 12.5px/1.45 var(--fb);color:var(--gr)}\
/* secciones */\
.vm-bk{padding:64px 0;background:var(--cr)}\
.vm-bk .mas{margin-top:22px}\
.vm-or{padding:64px 0;background:var(--ch);color:var(--cr)}\
.vm-or h2{color:var(--cr)}.vm-or h2 em{color:var(--na2)}.vm-or .sb{color:#e3d2c2}.vm-or .ki{color:var(--na2)}\
.vm-or .tb{display:flex;gap:7px;overflow-x:auto;margin:0 -20px 18px;padding:0 20px;scrollbar-width:none}.vm-or .tb::-webkit-scrollbar{display:none}\
.vm-or .tb button{flex:none;border:1.5px solid rgba(251,246,238,.35);background:transparent;color:var(--cr);padding:11px 16px;border-radius:999px;font:500 13px/1 var(--fb);cursor:pointer}\
.vm-or .tb button.on{background:var(--na);border-color:var(--na);color:#fff}\
.vm-or .vm-pc b{color:var(--cr)}.vm-or .vm-pc b i{color:#c9b29e}.vm-or .vm-pc .pr{color:#fff}.vm-or .vm-pc .tf{color:var(--na2)}.vm-or .vm-pc .im{background:#6b4430}\
.vm-or .vm-sk{background:linear-gradient(90deg,#6b4430,#7c5039,#6b4430);background-size:200% 100%}\
.vm-or .bt{margin-top:20px}\
.vm-re{padding:64px 0;background:var(--ar)}\
.vm-re .vv{display:flex;gap:10px;overflow-x:auto;margin:0 -20px;padding:0 20px 6px;scroll-snap-type:x mandatory;scrollbar-width:none}.vm-re .vv::-webkit-scrollbar{display:none}\
.vm-re figure{flex:0 0 64%;margin:0;position:relative;aspect-ratio:9/16;overflow:hidden;scroll-snap-align:start;border-radius:22px;background:var(--ch2)}\
.vm-re figcaption{position:absolute;left:0;right:0;bottom:0;padding:50px 14px 16px;background:linear-gradient(transparent,rgba(50,26,12,.85));color:#fff;font:italic 400 22px/1.1 var(--fd)}\
.vm-re figcaption small{display:block;font:700 10px/1 var(--fb);font-style:normal;letter-spacing:.18em;text-transform:uppercase;color:var(--na2);margin-bottom:7px}\
.vm-ta{padding:64px 0;background:var(--cr)}\
.vm-ta .lay{display:grid;gap:22px;grid-template-columns:minmax(0,1fr)}\
.vm-ta .vd{position:relative;aspect-ratio:4/5;border-radius:24px;overflow:hidden}\
.vm-ta blockquote{margin:0 0 22px;padding:0 0 0 16px;border-left:3px solid var(--na);font:italic 400 21px/1.4 var(--fd);color:var(--ch)}\
.vm-ta blockquote small{display:block;margin-top:10px;font:500 12px/1 var(--fb);font-style:normal;color:var(--gr)}\
.vm-ta .nm{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:22px}\
.vm-ta .nm div{background:var(--ar);border-radius:18px;padding:16px 10px;text-align:center}\
.vm-ta .nm b{display:block;font:500 32px/1 var(--fd);color:var(--na)}.vm-ta .nm span{font:500 11.5px/1.3 var(--fb);color:var(--ch)}\
.vm-gi{padding:64px 0;background:var(--ar)}\
.vm-gi .gl{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:150px;gap:8px}\
.vm-gi .gl a{position:relative;overflow:hidden;border-radius:18px}\
.vm-gi .gl a:nth-child(1),.vm-gi .gl a:nth-child(4),.vm-gi .gl a:nth-child(5){grid-row:span 2}\
.vm-gi .gl img{transition:transform 1s}.vm-gi .gl a:hover img{transform:scale(1.05)}\
.vm-gi .gl span{position:absolute;left:10px;bottom:10px;background:rgba(251,246,238,.92);color:var(--ch);font:700 11px/1 var(--fb);padding:7px 10px;border-radius:999px}\
.vm-lo{padding:64px 0;background:var(--ch2);color:var(--cr)}\
.vm-lo h2{color:var(--cr)}.vm-lo h2 em{color:var(--na2)}.vm-lo .sb{color:#dcc8b6}.vm-lo .ki{color:var(--na2)}\
.vm-lo .lay{display:grid;gap:20px;grid-template-columns:minmax(0,1fr)}\
.vm-lo .vd{aspect-ratio:4/5;border-radius:24px;overflow:hidden}\
.vm-lo .lc{display:grid;gap:10px;margin-bottom:18px}\
.vm-lo .lc a{display:flex;align-items:center;gap:14px;background:rgba(251,246,238,.07);border:1px solid rgba(251,246,238,.14);border-radius:18px;padding:16px}\
.vm-lo .lc svg{color:var(--na2);width:26px;height:26px}\
.vm-lo .lc b{display:block;font:500 22px/1.1 var(--fd)}.vm-lo .lc span{font:400 13.5px/1.4 var(--fb);color:#dcc8b6}\
.vm-lo .lc em{margin-left:auto;font-style:normal;color:var(--na2)}\
.vm-lo .bt{background:#25D366}\
.vm-be{background:var(--cr)}\
.vm-be .g{display:grid;grid-template-columns:1fr 1fr}\
.vm-be .g>div{padding:22px 16px;border-right:1px solid #eadccb;border-bottom:1px solid #eadccb;display:flex;flex-direction:column;gap:7px}\
.vm-be svg{color:var(--na);width:26px;height:26px}\
.vm-be b{font:500 18px/1.1 var(--fd);color:var(--ch)}.vm-be span{font:400 13px/1.4 var(--fb);color:#7a6455}\
.vm-fin{background:var(--na);color:#fff;text-align:center;padding:64px 20px 70px}\
.vm-fin b{display:block;font:400 clamp(110px,34vw,260px)/.8 var(--fd);letter-spacing:-.04em}\
.vm-fin p{font:italic 400 21px/1.35 var(--fd);margin:14px 0 24px}\
/* categoría */\
.vm-cat{background:var(--cr);margin:0 0 16px;overflow:hidden}\
.vm-cat .in{max-width:1180px;margin:0 auto;padding:22px 20px 4px}\
.vm-cat h1{font:400 clamp(48px,14vw,110px)/.95 var(--fd);letter-spacing:-.02em;margin:10px 0 8px;color:var(--ch)}\
.vm-cat h1 em{font-style:italic;color:var(--na)}\
.vm-cat p{font:400 14.5px/1.5 var(--fb);color:#6b5546;margin:0 0 14px}\
.vm-cat .chs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -20px;padding:0 20px 4px}.vm-cat .chs::-webkit-scrollbar{display:none}\
.vm-cat .chs a{flex:none;border:1.5px solid #dccbb5;padding:10px 14px;border-radius:999px;font:500 13px/1 var(--fb);color:var(--tx)}\
.vm-cat .chs a.on{background:var(--ch);border-color:var(--ch);color:var(--cr)}\
.vm-cat .vm-hl{margin:0 -20px;padding-top:14px}\
body.vm-c section[data-store=page-title],body.vm-c .breadcrumbs{display:none!important}\
/* producto */\
body.vm-p .js-product-name{font-family:'Fraunces',Georgia,serif!important;font-weight:400!important;font-size:31px!important;line-height:1.08!important;letter-spacing:-.015em!important;color:#5A3621!important;text-transform:none!important}\
body.vm-p #product_form .js-addtocart:not(.js-addtocart-placeholder){background:#F07A1A!important;border:0!important;color:#fff!important;border-radius:999px!important;font-family:'DM Sans',sans-serif!important;font-weight:700!important;letter-spacing:.06em!important;text-transform:uppercase!important;font-size:13.5px!important;min-height:56px!important;box-shadow:0 14px 28px -14px #F07A1A!important}\
body.vm-dsok [data-store^=product-description] .user-content,body.vm-dsok [data-store^=product-description]>h6{display:none!important}\
.vm-fx{margin:8px 0 16px;display:grid;gap:8px;font-family:'DM Sans',sans-serif}\
.vm-fx .rw{display:flex;align-items:center;gap:12px;background:#FBF6EE;border:1px solid #eadccb;padding:12px 14px;border-radius:16px;font:400 13.5px/1.35 'DM Sans',sans-serif;color:#2B1A10}\
.vm-fx .rw svg{color:#F07A1A;width:24px;height:24px;flex:none}\
.vm-fx .rw b{display:block;font:700 16px/1.15 'DM Sans',sans-serif;color:#5A3621}\
.vm-fx .bar{height:5px;background:#eadccb;border-radius:5px;margin-top:7px;overflow:hidden}.vm-fx .bar i{display:block;height:100%;background:#F07A1A;border-radius:5px}\
.vm-fx .wab{display:flex;align-items:center;justify-content:center;gap:10px;padding:16px;border-radius:999px;background:#25D366;color:#fff!important;font:700 14px/1 'DM Sans',sans-serif;text-decoration:none!important}\
.vm-fx .wab svg{width:20px;height:20px}\
.vm-ds{margin:10px 0 24px;background:#FBF6EE;border:1px solid #eadccb;border-radius:22px;color:#2B1A10;font-family:'DM Sans',sans-serif;overflow:hidden}\
.vm-ds .hd{display:flex;justify-content:space-between;align-items:center;padding:16px 18px;background:#5A3621;color:#FBF6EE}\
.vm-ds .hd span{font:700 11px/1 'DM Sans',sans-serif;letter-spacing:.2em;text-transform:uppercase}\
.vm-ds .hd i{font:italic 400 15px/1 'Fraunces',serif;color:#FFB877}\
.vm-ds .ld{font:italic 400 22px/1.3 'Fraunces',serif;color:#5A3621;margin:0;padding:18px 18px 6px}\
.vm-ds p.tx{font:400 15px/1.65 'DM Sans',sans-serif;color:#5b4637;margin:0;padding:6px 18px}\
.vm-ds .tg{display:flex;flex-wrap:wrap;gap:6px;padding:12px 18px 4px}\
.vm-ds .tg span{font:500 12px/1 'DM Sans',sans-serif;padding:8px 12px;border-radius:999px;background:#F3EADB;color:#5A3621}\
.vm-ds .cu{margin:14px 18px 18px;border-radius:16px;background:#F3EADB;padding:14px 16px}\
.vm-ds .cu b{display:flex;align-items:center;gap:8px;font:700 11px/1 'DM Sans',sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#F07A1A;margin-bottom:10px}\
.vm-ds .cu ul{margin:0;padding:0;list-style:none;display:grid;gap:7px}\
.vm-ds .cu li{font:400 13.5px/1.45 'DM Sans',sans-serif;color:#5b4637;padding-left:18px;position:relative}\
.vm-ds .cu li:before{content:'';position:absolute;left:2px;top:7px;width:7px;height:7px;border-radius:50%;background:#F07A1A}\
.vm-px{background:var(--ar);padding:56px 0 0;margin-top:30px}\
.vm-px h2{font-size:clamp(36px,9.5vw,66px)}\
.vm-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:24px 0 0}\
.vm-px .vv figure{margin:0;aspect-ratio:9/14;overflow:hidden;border-radius:18px}\
.vm-px .vm-be{margin:26px -20px 0}\
/* carrito */\
.vm-cx{margin:14px 0;background:#FBF6EE;border:1px solid #eadccb;border-radius:20px;color:#2B1A10;font-family:'DM Sans',sans-serif;overflow:hidden}\
.vm-cx .tt{display:flex;justify-content:space-between;align-items:center;padding:13px 16px;background:#5A3621;color:#FBF6EE}\
.vm-cx .tt span{font:700 11px/1 'DM Sans',sans-serif;letter-spacing:.18em;text-transform:uppercase}\
.vm-cx .tt i{font:italic 400 15px/1 'Fraunces',serif;color:#FFB877}\
.vm-cx .br{padding:13px 16px 4px;font:400 13.5px/1.4 'DM Sans',sans-serif}\
.vm-cx .br .bar{height:5px;background:#eadccb;border-radius:5px;margin-top:8px;overflow:hidden}.vm-cx .br .bar i{display:block;height:100%;background:#F07A1A;border-radius:5px;transition:width .6s}\
.vm-cx .tf{display:flex;align-items:center;gap:10px;padding:10px 16px;font:400 13.5px/1.4 'DM Sans',sans-serif}\
.vm-cx .tf b{font-weight:700}.vm-cx .tf svg{width:22px;height:22px;color:#F07A1A;flex:none}\
.vm-cx .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:4px 16px 16px}\
.vm-cx .it{display:flex;flex-direction:column;gap:4px;color:#2B1A10!important;text-decoration:none!important}\
.vm-cx .it img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:12px}\
.vm-cx .it b{font:500 12px/1.25 'DM Sans',sans-serif;text-transform:capitalize}\
.vm-cx .it em{font:700 12.5px/1 'DM Sans',sans-serif;font-style:normal;color:#5A3621}\
@media(min-width:760px){\
.vm-in{padding:0 36px}.vm-hl .rw{justify-content:center}\
.vm-gr{grid-template-columns:repeat(4,1fr)}\
.vm-ta .lay,.vm-lo .lay{grid-template-columns:1fr 1.15fr;align-items:center;gap:36px}\
.vm-pb .op button{flex-basis:150px;width:150px}.vm-pb .lay{grid-template-columns:1fr 1.15fr}\
.vm-re figure{flex-basis:24%}\
.vm-gi .gl{grid-template-columns:repeat(4,1fr);grid-auto-rows:220px}\
.vm-be .g{grid-template-columns:repeat(4,1fr)}\
.vm-px .vv{grid-template-columns:repeat(4,1fr)}.vm-px .vm-be{margin:26px 0 0}\
}";
  var st = document.createElement('style'); st.id = 'vm-css'; st.textContent = css; document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function cap(t) { t = String(t).toLowerCase(); return t.charAt(0).toUpperCase() + t.slice(1); }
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

  // ---------- catálogo en vivo ----------
  var cache = {};
  function partes(n) {
    var m = n.split(/\s+-\s+/), linea = (m[0] || n).replace(/\(.*?\)/g, '').replace(/\s+/g, ' ').trim(), pieza = m.slice(1).join(' - ').trim();
    return { linea: cap(linea), pieza: pieza.toLowerCase() };
  }
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), out = [], vistos = {};
      $$('[data-component="product-list-item"]', doc).forEach(function (it) {
        var a = $('a[href*="/productos/"]', it); if (!a) return;
        var u = new URL(a.getAttribute('href'), location.href).pathname; if (vistos[u]) return;
        var n = (a.getAttribute('title') || '').replace(/\s+/g, ' ').trim(); if (!n) return;
        vistos[u] = 1;
        var dv = it.hasAttribute('data-variants') ? it : $('[data-variants]', it), vs = []; try { vs = JSON.parse((dv && dv.getAttribute('data-variants')) || '[]'); } catch (e) {}
        var v = vs[0] || {}, hay = vs.some(function (x) { return x.available && (x.stock === null || x.stock > 0); });
        var im = v.image_url || ''; im = im.replace(/-1024-1024\./, '-480-0.'); if (im.indexOf('//') === 0) im = 'https:' + im;
        var p = partes(n);
        out.push({ u: u, n: n, linea: p.linea, pieza: p.pieza, img: im, precio: v.price_number || 0, antes: v.compare_at_price_number || 0, tr: +(String(v.price_with_payment_discount_short || '').replace(/[^\d]/g, '')) || 0, hay: hay });
      });
      return out;
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function tarjeta(x) {
    var bd = !x.hay ? '<span class="bd">sin stock</span>' : x.antes > x.precio ? '<span class="bd of">' + Math.round((1 - x.precio / x.antes) * 100) + '% off</span>' : '';
    return '<a class="vm-pc" href="' + x.u + '"><span class="im">' + (x.img ? '<img loading="lazy" src="' + x.img + '" alt="">' : '') + bd + '</span><b>' + esc(x.linea) + (x.pieza ? '<i>' + esc(x.pieza) + '</i>' : '') + '</b>' +
      (x.precio ? '<span class="pr">' + plata(x.precio) + (x.antes > x.precio ? '<s>' + plata(x.antes) + '</s>' : '') + '</span>' + (x.tr && x.tr < x.precio ? '<span class="tf">' + plata(x.tr) + ' en efectivo</span>' : '') : '') + '</a>';
  }
  function llenar(el, ruta, n, extra) {
    el.innerHTML = new Array(n + 1).join('<span class="vm-sk"></span>');
    return traer(ruta).then(function (L) {
      L = L.filter(function (x) { return x.img && x.hay && (!extra || extra(x)); }).slice(0, n);
      el.innerHTML = L.map(tarjeta).join(''); return L;
    });
  }

  var BENEF = '<div>' + ICO.tarj + '<b>3 y 6 cuotas</b><span>Sin interés. 9 cuotas sin interés en compras desde $300.000.</span></div>' +
    '<div>' + ICO.efe + '<b>Precio en efectivo</b><span>Lo ves debajo de cada producto.</span></div>' +
    '<div>' + ICO.camion + '<b>Envío gratis</b><span>En compras mayores a $200.000.</span></div>' +
    '<div>' + ICO.pin + '<b>2 locales</b><span>Mar del Plata y Palermo.</span></div>';
  var LOCALES = [['Mar del Plata', 'Güemes 3338, Mar del Plata'], ['Palermo · CABA', 'Honduras 4739, CABA']];
  function mapa(d) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('VM Bikinis ' + d); }
  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }

  // ---------- historias destacadas ----------
  var HL = [
    { k: 'horarios', n: 'Horarios', c: 'h-horarios', it: [
      { v: 'm05', t: 'Te esperamos', s: 'Güemes 3338 en Mar del Plata y Honduras 4739 en Palermo.', l: '/locales/', b: 'ver locales' },
      { i: 'f13', t: 'Horarios', s: 'Escribinos por WhatsApp y te pasamos los horarios de cada local.', l: wa('Hola! Quería consultar los horarios de los locales'), b: 'consultar por whatsapp' }] },
    { k: 'girls', n: 'VM Girls', c: 'h-girls', it: [
      { v: 'm06', t: 'VM Girls', s: 'Una tarde de playa con las bikinis más lindas.', l: '/ayre-ss27/bikinis-y1job/', b: 'ver bikinis' },
      { i: 'f01', t: 'Estreno de bikini', s: 'Día de playa con AYRE SS27.', l: '/ayre-ss27/', b: 'ver AYRE SS27' },
      { i: 'f03', t: 'En la orilla', s: 'Sol, mar y tu VM.', l: '/ayre-ss27/', b: 'ver AYRE SS27' }] },
    { k: 'orillas', n: 'SS26 Orillas', c: 'h-orillas', it: [
      { v: 'm07', t: 'Orillas', s: 'Las bikinis de la temporada pasada que siguen en la tienda.', l: '/summer-26/', b: 'ver summer 26' },
      { i: 'f14', t: 'Summer 26', s: 'Estampas para combinar.', l: '/summer-26/', b: 'ver summer 26' }] },
    { k: 'talles', n: 'TALLES', c: 'h-talles', it: [
      { i: 'f12', t: 'Elegí tu VM', s: 'Modelo, color o estampa y talle. Top y bombacha se eligen por separado.', l: '#vm-probador', b: 'armá tu VM' },
      { i: 'f15', t: 'Tu talle', s: 'Si dudás entre dos talles escribinos y te ayudamos a elegir.', l: wa('Hola! Quería consultar por los talles'), b: 'consultar por whatsapp' }] }
  ];
  function barraHL() {
    var vistos = {}; try { vistos = JSON.parse(localStorage.getItem('vmHL') || '{}'); } catch (e) {}
    return '<div class="vm-hl"><div class="rw">' + HL.map(function (g, i) {
      return '<button type="button" data-hl="' + i + '"><span class="ri' + (vistos[g.k] ? ' vis' : '') + '"><span><img src="' + M + g.c + '.jpg" alt=""></span></span>' + g.n + '</button>';
    }).join('') + '</div></div>';
  }
  var visor = null;
  function abrirHL(gi, ii) {
    cerrarHL();
    var g = HL[gi], idx = ii || 0, t0 = 0, dur = 6000, raf = 0, pausa = false;
    try { var vs = JSON.parse(localStorage.getItem('vmHL') || '{}'); vs[g.k] = 1; localStorage.setItem('vmHL', JSON.stringify(vs)); } catch (e) {}
    $$('.vm-hl button[data-hl="' + gi + '"] .ri').forEach(function (r) { r.classList.add('vis'); });
    visor = h('<div class="vmx vm-sv" role="dialog" aria-label="Historias destacadas"><div class="fr"><div class="md"></div>' +
      '<div class="pg">' + g.it.map(function () { return '<i><b></b></i>'; }).join('') + '</div>' +
      '<div class="hd"><img src="' + M + g.c + '.jpg" alt=""><div>vmbikinis<small>' + esc(g.n) + '</small></div><button type="button" aria-label="Cerrar">' + ICO.x + '</button></div>' +
      '<button class="tp iz" type="button" aria-label="Anterior"></button><button class="tp de" type="button" aria-label="Siguiente"></button><div class="tx"></div></div></div>');
    document.body.appendChild(visor); document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function () { visor && visor.classList.add('on'); });
    function pintar() {
      var it = g.it[idx], md = $('.md', visor);
      md.innerHTML = it.v ? '<video muted playsinline autoplay preload="auto" poster="' + M + it.v + '.jpg"><source src="' + M + it.v + '.mp4" type="video/mp4"></video>' : '<img src="' + M + it.i + '.jpg" alt="">';
      var ext = /^https?:/.test(it.l);
      $('.tx', visor).innerHTML = '<p>' + esc(it.t) + '</p><span>' + esc(it.s) + '</span><a class="bt" href="' + it.l + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + it.b + ' ' + ICO.fl + '</a>';
      var a = $('.tx a', visor); if (it.l.charAt(0) === '#') a.addEventListener('click', function (e) { e.preventDefault(); cerrarHL(); var t = $(it.l); if (t) scrollTo({ top: t.getBoundingClientRect().top + scrollY - 60, behavior: 'smooth' }); });
      $$('.pg i b', visor).forEach(function (b, k) { b.style.width = k < idx ? '100%' : '0'; });
      var v = $('video', md); dur = 6000;
      if (v) { v.addEventListener('loadedmetadata', function () { dur = Math.min(11000, (v.duration || 6) * 1000); }); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      t0 = performance.now();
    }
    function paso(t) {
      if (!visor) return;
      if (!pausa) { var k = Math.min(1, (t - t0) / dur), b = $$('.pg i b', visor)[idx]; if (b) b.style.width = k * 100 + '%'; if (k >= 1) return siguiente(); }
      else t0 += 16;
      raf = requestAnimationFrame(paso);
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
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.vm-hl button[data-hl]'); if (b) abrirHL(+b.getAttribute('data-hl'), 0); });

  // ---------- probador: armá tu VM ----------
  function probador(sec) {
    var es = $('.es', sec), opT = $('.op.top', sec), opB = $('.op.bom', sec), rs = $('.rs', sec), elegido = { t: null, b: null }, tops = [], boms = [];
    Promise.all([traer('/ayre-ss27/corpinos3/'), traer('/ayre-ss27/bombachas3/')]).then(function (Ls) {
      tops = Ls[0].filter(function (x) { return x.hay && x.img; }); boms = Ls[1].filter(function (x) { return x.hay && x.img; });
      var lineas = [], cuenta = {};
      tops.forEach(function (x) { if (boms.some(function (y) { return y.linea === x.linea; })) { if (!cuenta[x.linea]) { cuenta[x.linea] = 1; lineas.push(x.linea); } } });
      if (!lineas.length) { quitar(sec); return; }
      es.innerHTML = lineas.slice(0, 10).map(function (l, i) { return '<button type="button" data-l="' + esc(l) + '"' + (i ? '' : ' class="on"') + '>' + esc(l) + '</button>'; }).join('');
      linea(lineas[0]);
    });
    function opciones(el, L, k) {
      el.innerHTML = L.map(function (x, i) { return '<button type="button" data-i="' + i + '"' + (i ? '' : ' class="on"') + '><img loading="lazy" src="' + x.img + '" alt=""><span>' + esc(x.pieza || x.n) + '</span><em>' + plata(x.precio) + '</em></button>'; }).join('');
      elegido[k] = L[0] || null;
      el.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; $$('button', el).forEach(function (x) { x.classList.toggle('on', x === b); }); elegido[k] = L[+b.getAttribute('data-i')]; resumen(); };
    }
    function linea(l) {
      $$('button', es).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-l') === l); });
      opciones(opT, tops.filter(function (x) { return x.linea === l; }), 't');
      opciones(opB, boms.filter(function (x) { return x.linea === l; }), 'b');
      opT.scrollLeft = 0; opB.scrollLeft = 0; resumen();
    }
    function resumen() {
      var t = elegido.t, b = elegido.b; if (!t || !b) return;
      var tot = t.precio + b.precio, ef = (t.tr || t.precio) + (b.tr || b.precio);
      rs.innerHTML = '<div class="to"><span>Tu VM · ' + esc(t.linea) + '</span><b>' + plata(tot) + '</b></div>' +
        (ef < tot ? '<div class="ef">' + plata(ef) + ' en efectivo</div>' : '') +
        '<div class="bs"><a class="bt ch" href="' + t.u + '">ver el top</a><a class="bt" href="' + b.u + '">ver la bombacha</a></div>' +
        '<p>En cada producto elegís tu talle y lo sumás al carrito. ' + (tot >= GRATIS ? 'Con esta combinación ya tenés envío gratis.' : 'Te faltan ' + plata(GRATIS - tot) + ' para el envío gratis.') + '</p>';
    }
    es.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) linea(b.getAttribute('data-l')); });
  }

  // ---------- para la orilla ----------
  var ORILLA = [['Enteras', '/ayre-ss27/enteras-1u1wl/'], ['Ojotas y chanclas', '/accesorios/ojotas/'], ['Vestidos', '/accesorios/vestidos/'], ['Pareos', '/accesorios/pareos/'], ['Sale', '/sale/']];
  function orilla(sec) {
    var gr = $('.vm-gr', sec), mas = $('.mas', sec);
    function ir(i) {
      $$('.tb button', sec).forEach(function (b, k) { b.classList.toggle('on', k === i); });
      mas.setAttribute('href', ORILLA[i][1]); mas.innerHTML = 'ver ' + ORILLA[i][0].toLowerCase() + ' ' + ICO.fl;
      llenar(gr, ORILLA[i][1], 4);
    }
    $('.tb', sec).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) ir(+b.getAttribute('data-i')); });
    ir(0);
  }

  // ---------- portada ----------
  function portada() {
    if ($('.vm-home')) return;
    var ref = $('.js-home-sections-container') || ($('[data-store="home-slider"]') || {}).parentNode; if (!ref) return;
    var anclaje = $('.js-home-sections-container') || $('[data-store="home-slider"]');
    var tk = ['3 y 6 cuotas sin interés', '9 cuotas desde $300.000', 'Envío gratis desde $200.000', 'Mar del Plata & Palermo', 'Hecho en Argentina', '35 años de veranos'];
    var tkh = tk.concat(tk).map(function (t) { return '<span>' + t + '</span>'; }).join('');
    var home = h('<div class="vmx vm-home">' + barraHL() +
      '<section class="vm-tapa">' + vid('m01', 'autoplay') +
        '<div class="se"><b>35</b><span>años de<br>veranos</span></div>' +
        '<div class="in"><small>AYRE SS27 · Mar del Plata</small><h1>Hecho en <em>la orilla</em></h1><div class="cta"><a class="bt" href="/ayre-ss27/">ver AYRE SS27 ' + ICO.fl + '</a><a class="bt ln" href="#vm-probador">armá tu VM</a></div></div></section>' +
      '<div class="vm-tk"><div>' + tkh + '</div></div>' +

      '<section class="vm-pb" id="vm-probador"><div class="vm-in"><span class="ki rv">El probador</span><h2 class="rv">Armá <em>tu VM</em></h2><p class="sb rv">Top y bombacha se venden por separado. Elegí la estampa, combiná las dos piezas y mirá cuánto te queda.</p>' +
        '<div class="lay"><div class="vd rv">' + vid('m02') + '<span class="tg">AYRE SS27</span></div>' +
        '<div class="ps rv"><div class="pa"><i>1</i>Estampa</div><div class="es"></div>' +
        '<div class="pa"><i>2</i>Top</div><div class="op top"><span class="sk"></span><span class="sk"></span><span class="sk"></span></div>' +
        '<div class="pa"><i>3</i>Bombacha</div><div class="op bom"><span class="sk"></span><span class="sk"></span><span class="sk"></span></div>' +
        '<div class="rs"></div></div></div></div></section>' +

      '<section class="vm-bk"><div class="vm-in"><span class="ki rv">Listas para la playa</span><h2 class="rv">Bikinis <em>completas</em></h2><p class="sb rv">Top y bombacha ya combinados de la colección AYRE SS27.</p>' +
        '<div class="vm-gr rv" data-r="/ayre-ss27/bikinis-y1job/"></div><div class="mas rv"><a class="bt ch" href="/ayre-ss27/bikinis-y1job/">ver todas las bikinis ' + ICO.fl + '</a></div></div></section>' +

      '<section class="vm-or"><div class="vm-in"><span class="ki rv">Todo para el día de playa</span><h2 class="rv">Para <em>la orilla</em></h2><p class="sb rv">Enteras, ojotas, vestidos y pareos para completar el look.</p>' +
        '<div class="tb rv">' + ORILLA.map(function (o, i) { return '<button type="button" data-i="' + i + '">' + o[0] + '</button>'; }).join('') + '</div>' +
        '<div class="vm-gr rv"></div><a class="bt mas rv" href="/ayre-ss27/enteras-1u1wl/">ver todo</a></div></section>' +

      '<section class="vm-re"><div class="vm-in"><span class="ki rv">De nuestro Instagram</span><h2 class="rv">Días de <em>playa</em></h2><p class="sb rv">Así se ven las VM en la orilla.</p>' +
        '<div class="vv rv"><figure>' + vid('m09') + '<figcaption><small>AYRE SS27</small>Rojo para el verano</figcaption></figure><figure>' + vid('m10') + '<figcaption><small>La toalla en la arena</small>Tirarte al sol</figcaption></figure><figure>' + vid('m11') + '<figcaption><small>Playa, sol y aire libre</small>El verano está cerca</figcaption></figure><figure><img loading="lazy" src="' + M + 'f05.jpg" alt=""><figcaption><small>AYRE SS27</small>Amalfi</figcaption></figure></div></div></section>' +

      '<section class="vm-ta"><div class="vm-in"><div class="lay"><div class="vd rv">' + vid('m03') + '</div><div><span class="ki rv">El taller</span><h2 class="rv">Bikinis <em>diseñadas</em> para vos</h2>' +
        '<blockquote class="rv">Mucho antes de que una bikini llegue a tus manos, hay un montón de trabajo, decisiones y personas detrás.<small>@vmbikinis</small></blockquote>' +
        '<div class="nm rv"><div><b>35</b><span>años acompañando tus veranos</span></div><div><b>2</b><span>locales en MDQ y Palermo</span></div><div><b>AR</b><span>hecho en Argentina</span></div></div>' +
        '<a class="bt ch rv" href="/ayre-ss27/">ver la colección ' + ICO.fl + '</a></div></div></div></section>' +

      '<section class="vm-gi"><div class="vm-in"><span class="ki rv">VM Girls</span><h2 class="rv">Estreno <em>de bikini</em></h2><p class="sb rv">Las fotos de la temporada. Tocá una y mirá la colección.</p>' +
        '<div class="gl rv"><a href="/ayre-ss27/"><img loading="lazy" src="' + M + 'f02.jpg" alt=""><span>AYRE SS27</span></a><a href="/ayre-ss27/bikinis-y1job/"><img loading="lazy" src="' + M + 'f08.jpg" alt=""><span>Bikinis</span></a><a href="/ayre-ss27/corpinos3/"><img loading="lazy" src="' + M + 'f06.jpg" alt=""><span>Corpiños</span></a><a href="/ayre-ss27/"><img loading="lazy" src="' + M + 'f04.jpg" alt=""><span>En la orilla</span></a><a href="/ayre-ss27/bombachas3/"><img loading="lazy" src="' + M + 'f10.jpg" alt=""><span>Bombachas</span></a><a href="/ayre-ss27/"><img loading="lazy" src="' + M + 'f11.jpg" alt=""><span>Verano 2027</span></a></div></div></section>' +

      '<section class="vm-lo"><div class="vm-in"><div class="lay"><div class="vd rv">' + vid('m04') + '</div><div><span class="ki rv">Locales</span><h2 class="rv">Vení a <em>probártela</em></h2><p class="sb rv">Te esperamos en Mar del Plata y en Palermo para conocer la colección.</p>' +
        '<div class="lc rv">' + LOCALES.map(function (l) { return '<a href="' + mapa(l[1]) + '" target="_blank" rel="noopener">' + ICO.pin + '<div><b>' + l[0] + '</b><span>' + l[1] + '</span></div><em>' + ICO.fl + '</em></a>'; }).join('') + '</div>' +
        '<a class="bt rv" href="' + wa('Hola! Quería consultar los horarios de los locales') + '" target="_blank" rel="noopener">' + ICO.wa + ' consultar horarios</a></div></div></div></section>' +

      '<div class="vm-be"><div class="g">' + BENEF + '</div></div>' +
      '<section class="vm-fin"><b class="rv">VM</b><p class="rv">Elegí tu próxima VM.</p><a class="bt cr rv" href="/ayre-ss27/">ver toda la tienda ' + ICO.fl + '</a></section>' +
    '</div>');
    anclaje.parentNode.insertBefore(home, anclaje);
    body.classList.add('vm-on');
    revelar(home); videosVisibles(home);
    probador($('.vm-pb', home));
    llenar($('.vm-bk .vm-gr', home), '/ayre-ss27/bikinis-y1job/', 4);
    orilla($('.vm-or', home));
    $$('a[href^="#vm-"]', home).forEach(function (a) { a.addEventListener('click', function (e) { var t = $(a.getAttribute('href')); if (t) { e.preventDefault(); scrollTo({ top: t.getBoundingClientRect().top + scrollY - 60, behavior: 'smooth' }); } }); });
  }

  // ---------- categorías ----------
  var CATS = [['ayre-ss27', 'AYRE SS27'], ['ayre-ss27/bikinis-y1job', 'Bikinis'], ['ayre-ss27/corpinos3', 'Corpiños'], ['ayre-ss27/bombachas3', 'Bombachas'], ['ayre-ss27/enteras-1u1wl', 'Enteras'], ['summer-26', 'Summer 26'], ['accesorios', 'Accesorios'], ['sale', 'Sale'], ['gift-cards', 'Gift cards']];
  function categoria() {
    var tit = $('section[data-store="page-title"]'), h1 = tit && $('h1', tit); if (!h1 || $('.vm-cat')) return;
    var ruta = location.pathname.split('/').filter(Boolean).join('/');
    var cont = tit.closest('.container, .container-fluid') || tit.parentNode;
    var nombre = h1.textContent.trim(), w = nombre.split(' ');
    var t1 = w.length > 1 ? esc(cap(w.slice(0, -1).join(' '))) + ' <em>' + esc(w[w.length - 1].toLowerCase()) + '</em>' : '<em>' + esc(cap(nombre)) + '</em>';
    if (/ss27|summer/i.test(nombre)) t1 = esc(nombre.split(' ')[0]) + ' <em>' + esc(nombre.split(' ').slice(1).join(' ')) + '</em>';
    var b = h('<div class="vmx vm-cat"><div class="in"><span class="ki">VM Bikinis</span><h1>' + t1 + '</h1><p>3 y 6 cuotas sin interés y envío gratis desde $200.000.</p>' +
      '<div class="chs">' + CATS.map(function (c) { return '<a href="/' + c[0] + '/"' + (c[0] === ruta ? ' class="on"' : '') + '>' + c[1] + '</a>'; }).join('') + '</div>' + barraHL() + '</div></div>');
    cont.parentNode.insertBefore(b, cont);
    body.classList.add('vm-c');
  }

  // ---------- descripción ----------
  function descripcion() {
    var box = $('[data-store^="product-description"]'), uc = box && $('.user-content', box); if (!uc || $('.vm-ds')) return;
    var parrafos = [], cuidados = [], enCuidados = false;
    $$('p, li', uc).forEach(function (e) {
      var t = e.textContent.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim(); if (!t) return;
      if (/^cuidados/i.test(t)) { enCuidados = true; return; }
      if (enCuidados) { t.split(/(?<=\.)\s+/).forEach(function (s) { s = s.trim(); if (s.length > 3) cuidados.push(s); }); } else parrafos.push(t);
    });
    if (!parrafos.length && !cuidados.length) return;
    var todo = parrafos.join(' ').toLowerCase(), tags = [];
    [[/velvet/, 'Textura velvet'], [/brillo/, 'Textura brillo'], [/lycra/, 'Lycra'], [/forrad/, 'Forrada'], [/regulable/, 'Breteles regulables'], [/tazas desmontables/, 'Tazas desmontables'], [/estampad|dise[nñ]os propios/, 'Estampa propia'], [/frunc/, 'Frunces laterales']].forEach(function (q) { if (q[0].test(todo)) tags.push(q[1]); });
    var oraciones = parrafos.join(' ').split(/(?<=[.!])\s+/), lead = oraciones.shift() || '', resto = oraciones.join(' ');
    var trozos = []; var acc = ''; resto.split(/(?<=[.!])\s+/).forEach(function (s) { acc += (acc ? ' ' : '') + s; if (acc.length > 220) { trozos.push(acc); acc = ''; } }); if (acc) trozos.push(acc);
    var html = '<div class="vmx vm-ds"><div class="hd"><span>Tu VM</span><i>hecho en la orilla</i></div><p class="ld">' + esc(lead) + '</p>' +
      trozos.map(function (p) { return '<p class="tx">' + esc(p) + '</p>'; }).join('') +
      (tags.length ? '<div class="tg">' + tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' : '') +
      (cuidados.length ? '<div class="cu"><b>' + ICO.sol + 'Cuidados de tu bikini</b><ul>' + cuidados.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>' : '<div style="height:16px"></div>') + '</div>';
    box.insertBefore(h(html), box.firstChild);
    body.classList.add('vm-dsok');
  }

  // ---------- ficha ----------
  function ficha() {
    var nm = $('.js-product-name'), form = $('#product_form');
    if (!nm || !form || $('.vm-px')) return;
    body.classList.add('vm-p');
    var nombreP = nm.textContent.trim(), info = partes(nombreP);
    if (!$('.vm-fx')) {
      var pd = $('#price_display'), sinPrecio = !pd || !/\d/.test(pd.textContent) || pd.style.display === 'none';
      var precio = pd ? (+pd.getAttribute('data-product-price') || 0) / 100 : 0;
      var efe = $('.js-payment-discount-price-product'), efN = efe ? (+efe.getAttribute('data-priceraw-without-shipping') || 0) / 100 : 0;
      var efNom = (($('.js-payment-discount-name-product') || {}).textContent || 'efectivo').trim().toLowerCase();
      var btn = $('.js-addtocart:not(.js-addtocart-placeholder)', form); var anc = btn ? (btn.closest('.row') || btn.parentNode) : form;
      var fx = h('<div class="vm-fx">' +
        (sinPrecio ? '<a class="wab" href="' + wa('Hola! Quería consultar el precio de ' + nombreP + '\n' + location.origin + location.pathname) + '" target="_blank" rel="noopener">' + ICO.wa + 'consultar precio por whatsapp</a>' :
          (efN && efN < precio ? '<div class="rw">' + ICO.efe + '<div><b>' + plata(efN) + '</b>pagando en ' + esc(efNom) + '</div></div>' : '') +
          '<div class="rw">' + ICO.tarj + '<div><b>3 cuotas de ' + plata(precio / 3) + '</b>o 6 sin interés de ' + plata(precio / 6) + (precio >= 300000 ? ', o 9 sin interés' : '') + '</div></div>' +
          '<div class="rw">' + ICO.camion + '<div><b>' + (precio >= GRATIS ? 'Envío gratis' : 'Envío gratis desde $200.000') + '</b>' + (precio >= GRATIS ? 'esta compra ya lo tiene' : 'te faltan ' + plata(GRATIS - precio) + '<div class="bar"><i style="width:' + Math.min(100, precio / GRATIS * 100) + '%"></i></div>') + '</div></div>') + '</div>');
      anc.parentNode.insertBefore(fx, anc.nextSibling);
    }
    descripcion();
    var esTop = /tri[aá]ngulo|top|bando|corpi/i.test(info.pieza) && !/\+|vedet|colaless|culott|bombacha/i.test(info.pieza);
    var esBom = /vedet|colaless|culott|bombacha/i.test(info.pieza) && !/\+|tri[aá]ngulo|top/i.test(info.pieza);
    var titulo = esTop ? 'Sumale <em>la bombacha</em>' : esBom ? 'Sumale <em>el top</em>' : 'Completá <em>el día de playa</em>';
    var bloque = h('<section class="vmx vm-px"><div class="vm-in"><span class="ki rv">' + (esTop || esBom ? 'Misma estampa · ' + esc(info.linea) : 'Para la orilla') + '</span><h2 class="rv">' + titulo + '</h2><div class="vm-gr rv"><span class="vm-sk"></span><span class="vm-sk"></span><span class="vm-sk"></span><span class="vm-sk"></span></div>' +
      '<div class="vv rv"><figure>' + vid('m08') + '</figure><figure><img loading="lazy" src="' + M + 'f07.jpg" alt=""></figure><figure>' + vid('m12') + '</figure><figure><img loading="lazy" src="' + M + 'f09.jpg" alt=""></figure></div>' +
      '<div class="vm-be rv"><div class="g">' + BENEF + '</div></div></div></section>');
    var ref = $('#related-products');
    if (ref && ref.parentNode) ref.parentNode.insertBefore(bloque, ref); else { var f = $('footer'); f.parentNode.insertBefore(bloque, f); }
    var aqui = location.pathname.replace(/\/?$/, '/');
    var rutas = esTop ? ['/ayre-ss27/bombachas3/', '/summer-26/bombachas1/'] : esBom ? ['/ayre-ss27/corpinos3/', '/summer-26/corpinos1/'] : ['/accesorios/ojotas/', '/accesorios/pareos/', '/accesorios/sombreros/', '/accesorios/bolsos/'];
    Promise.all(rutas.map(traer)).then(function (Ls) {
      var todos = [].concat.apply([], Ls).filter(function (x) { return x.hay && x.img && x.u !== aqui; }), out;
      if (esTop || esBom) { var mismas = todos.filter(function (x) { return x.linea === info.linea; }); out = mismas.concat(todos.filter(function (x) { return x.linea !== info.linea; })).slice(0, 4); }
      else { out = []; var i = 0; Ls = Ls.map(function (L) { return L.filter(function (x) { return x.hay && x.img; }); }); while (out.length < 4 && Ls.some(function (L) { return L.length; })) { var L = Ls[i++ % Ls.length]; if (L.length) out.push(L.shift()); } }
      $('.vm-gr', bloque).innerHTML = out.map(tarjeta).join('');
    });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  function subtotal() { var e = $('.js-ajax-cart-total[data-priceraw]') || $('.js-cart-subtotal[data-priceraw]'); return e ? (+e.getAttribute('data-priceraw') || 0) / 100 : 0; }
  function efectivoCarrito() { var e = $('.js-payment-discount-price-cart[data-priceraw-without-shipping]'); return e ? (+e.getAttribute('data-priceraw-without-shipping') || 0) / 100 : 0; }
  function sugerencias() {
    var lista = $('.js-ajax-cart-list'); if (!lista) return;
    if (!$('.js-cart-item', lista)) { quitar($('.vm-cx')); return; }
    var cx = $('.vm-cx'), s = subtotal(), ef = efectivoCarrito();
    if (!cx) {
      cx = h('<div class="vm-cx"><div class="tt"><span>Completá tu día de playa</span><i>VM</i></div><div class="br"><span></span><div class="bar"><i></i></div></div><div class="tf">' + ICO.efe + '<span></span></div><div class="gr"></div></div>');
      lista.insertAdjacentElement('afterend', cx);
      var txt = lista.textContent.toLowerCase();
      Promise.all([traer('/accesorios/ojotas/'), traer('/accesorios/pareos/'), traer('/accesorios/sombreros/'), traer('/accesorios/bolsos/'), traer('/accesorios/vestidos/')]).then(function (Ls) {
        var out = [], vistos = {};
        Ls = Ls.map(function (L) { return L.filter(function (y) { return y.hay && y.img && txt.indexOf(y.linea.toLowerCase() + ' - ' + y.pieza) < 0; }); });
        for (var r = 0; r < 3 && out.length < 3; r++) Ls.forEach(function (L) { var x = L[r]; if (x && out.length < 3 && !vistos[x.u]) { vistos[x.u] = 1; out.push(x); } });
        $('.gr', cx).innerHTML = out.map(function (x) { return '<a class="it" href="' + x.u + '"><img src="' + x.img + '" alt="" loading="lazy"><b>' + esc(x.linea) + ' · ' + esc(x.pieza) + '</b><em>' + plata(x.precio) + '</em></a>'; }).join('');
        if (!out.length) quitar($('.gr', cx));
      });
    }
    var falta = GRATIS - s;
    $('.br span', cx).innerHTML = falta > 0 ? 'Te faltan <b>' + plata(falta) + '</b> para el envío gratis.' : '<b>Tenés envío gratis.</b>';
    $('.br .bar i', cx).style.width = Math.min(100, s / GRATIS * 100) + '%';
    var tf = $('.tf', cx);
    if (ef && ef < s) tf.querySelector('span').innerHTML = 'Pagando en efectivo queda en <b>' + plata(ef) + '</b> y ahorrás ' + plata(s - ef) + '.'; else tf.style.display = 'none';
  }
  function carrito() { sugerencias(); setInterval(sugerencias, 1500); }

  function firma() {
    if (window.__nvxFirma || $('script[src*="nevux.ar/firma.js"]')) return;
    var sc = document.createElement('script'); sc.src = 'https://nevux.ar/firma.js'; sc.defer = true; document.head.appendChild(sc);
  }

  // ---------- movimiento: la orilla ----------
  function movimiento() {
    var c = "\
.vm-intro{position:fixed;inset:0;z-index:2147483600;background:#FBF6EE;display:flex;align-items:center;justify-content:center;flex-direction:column;overflow:hidden;transition:transform 1s cubic-bezier(.7,0,.2,1)}\
.vm-intro b{font:italic 400 92px/1 'Fraunces',Georgia,serif;color:#5A3621;opacity:0;transform:translateY(30px);animation:vmIa .9s .15s cubic-bezier(.2,.7,.2,1) forwards}\
.vm-intro span{font:700 11px/1 'DM Sans',sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#F07A1A;margin-top:12px;opacity:0;animation:vmIa .8s .45s forwards}\
.vm-intro svg{position:absolute;left:-10%;width:120%;bottom:-100%;height:100%;transition:bottom 1.1s cubic-bezier(.6,0,.2,1)}\
.vm-intro.ola svg{bottom:0}.vm-intro.fue{transform:translateY(-105%)}\
@keyframes vmIa{to{opacity:1;transform:none}}\
.vm-pr{position:fixed;left:0;top:0;height:3px;width:100%;background:linear-gradient(90deg,#F07A1A,#FF9A3D);transform-origin:0 50%;transform:scaleX(0);z-index:2147483500}\
.vm-tapa video{transform:scale(1.14);transition:transform 2.6s cubic-bezier(.2,.7,.2,1);will-change:transform}\
.vm-tapa.ya video{transform:scale(1)}\
.vm-tapa h1 .pa{display:inline-block;opacity:0;filter:blur(8px);transform:translateY(40px) rotate(3deg);transition:all .9s cubic-bezier(.2,.7,.2,1)}\
.vm-tapa.ya h1 .pa{opacity:1;filter:none;transform:none}\
.vm-tapa small,.vm-tapa .cta,.vm-tapa .se{opacity:0;transition:opacity .8s,transform .8s}.vm-tapa .cta{transform:translateY(16px)}\
.vm-tapa.ya small,.vm-tapa.ya .cta,.vm-tapa.ya .se{opacity:1;transform:none}\
.vmx h2.rv{clip-path:inset(0 0 100% 0);transform:translateY(30px);opacity:1;transition:clip-path 1s cubic-bezier(.2,.7,.2,1),transform 1s cubic-bezier(.2,.7,.2,1)}\
.vmx h2.rv.in{clip-path:inset(0 0 -20% 0);transform:none}\
.vmx .ki.rv:before{width:0;transition:width .8s .2s}.vmx .ki.rv.in:before{width:18px}\
.vm-fl{opacity:0;transform:translateY(34px) rotate(-1.5deg);transition:opacity .8s,transform .9s cubic-bezier(.2,.7,.2,1)}\
.vm-fl.in{opacity:1;transform:none}\
.vm-fl img{transform:scale(1.12);transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}.vm-fl.in img{transform:scale(1)}\
.vm-kb img{animation:vmKb 14s ease-in-out infinite alternate}\
@keyframes vmKb{from{transform:scale(1)}to{transform:scale(1.1) translate(-2%,-2%)}}\
.vmx .ola{animation:vmOla 7s ease-in-out infinite alternate}@keyframes vmOla{from{transform:translateX(-3%)}to{transform:translateX(3%)}}\
.vm-fx .rw{opacity:0;transform:translateX(-18px);animation:vmIa .7s cubic-bezier(.2,.7,.2,1) forwards}\
.vmx .bt{transition:transform .25s,box-shadow .25s}.vmx .bt:active{transform:scale(.96)}\
";
    var st2 = document.createElement('style'); st2.textContent = c; document.head.appendChild(st2);
    var pr = h('<div class="vm-pr"></div>'); body.appendChild(pr);
    addEventListener('scroll', function () { var m = document.documentElement.scrollHeight - innerHeight; pr.style.transform = 'scaleX(' + (m > 0 ? scrollY / m : 0) + ')'; }, { passive: true });
    var tapa = $('.vm-tapa');
    if (tapa) {
      var h1 = $('h1', tapa);
      if (h1 && !$('.pa', h1)) { var k = 0; h1.innerHTML = h1.innerHTML.replace(/(<em>)?([^<\s]+)(<\/em>)?/g, function (m0, a, w, b) { return (a || '') + '<span class="pa" style="transition-delay:' + (0.25 + 0.12 * k++) + 's">' + w + '</span>' + (b || ''); }); }
      var soltar = function () { tapa.classList.add('ya'); };
      if (!sessionStorage.getItem('vm-intro')) {
        sessionStorage.setItem('vm-intro', '1');
        var it = h('<div class="vm-intro"><b>VM</b><span>Hecho en la orilla</span><svg viewBox="0 0 1200 600" preserveAspectRatio="none"><path d="M0 60 C200 0 400 120 600 60 S1000 0 1200 60 V600 H0z" fill="#F07A1A"/><path d="M0 110 C200 50 400 170 600 110 S1000 50 1200 110 V600 H0z" fill="#5A3621"/></svg></div>');
        body.appendChild(it);
        var fin = function () { it.classList.add('fue'); setTimeout(soltar, 250); setTimeout(function () { quitar(it); }, 1100); };
        setTimeout(function () { it.classList.add('ola'); }, 1050); var tt = setTimeout(fin, 1900);
        it.addEventListener('click', function () { clearTimeout(tt); fin(); });
      } else setTimeout(soltar, 120);
      addEventListener('scroll', function () { var v = $('video', tapa); if (v && scrollY < innerHeight) v.style.translate = '0 ' + (scrollY * 0.3) + 'px'; }, { passive: true });
    }
    $$('.vm-gi img, .vm-ta img').forEach(function (i) { var f = i.parentNode; if (f) f.classList.add('vm-kb'); });
    function flotar() {
      var els = $$('.vm-pc:not(.vm-fl), .js-item-product:not(.vm-fl), .vm-gi figure:not(.vm-fl), .vm-re figure:not(.vm-fl)');
      if (!els.length) return;
      var io = new IntersectionObserver(function (en) { var n = 0; en.forEach(function (e) { if (e.isIntersecting) { e.target.style.transitionDelay = (n++ % 4) * 0.09 + 's'; e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -6% 0px' });
      els.forEach(function (e) { e.classList.add('vm-fl'); io.observe(e); });
    }
    flotar(); setInterval(flotar, 1200);
    $$('.vm-fx .rw').forEach(function (r, i) { r.style.animationDelay = 0.15 + i * 0.12 + 's'; });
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
