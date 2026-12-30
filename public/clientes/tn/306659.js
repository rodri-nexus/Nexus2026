/* Nevux · Wellington Polo Club (wellingtonpoloclub.com.ar · Tiendanube, plantilla Rio)
   Estilo "Club House": azul club, arena y verde polo, DM Serif Display + Manrope. Armador de looks con
   productos reales, ocasiones, 2x1, locales en CABA y barra de envío gratis. Material de @wpcoficial. */
(function () {
  if (window.__nvxWpc) return;
  window.__nvxWpc = 1;

  var M = 'https://nevux.ar/clientes/wellington/';
  var WA = '5491169660022';
  var IG = 'https://www.instagram.com/wpcoficial/';
  var GRATIS = 199999;
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    wa: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>',
    cuotas: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19M6 15h4"/></svg>',
    trans: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 10h16M6 10V8l6-4 6 4v2M6 10v8M10 10v8M14 10v8M18 10v8M4 20h16"/></svg>',
    camion: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 6h11v10H2zM13 10h4l4 3v3h-8z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>',
    rayo: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    reloj: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    regla: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m3 16 13-13 5 5-13 13zM7 12l2 2M10 9l2 2M13 6l2 2"/></svg>',
    fl: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    izq: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m15 6-6 6 6 6"/></svg>',
    der: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m9 6 6 6-6 6"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Manrope:wght@300;400;500;600;700&display=swap');\
:root{--w-az:#1A2030;--w-ar:#EDE6DA;--w-bl:#F8F5EF;--w-ve:#1F4D3A;--w-br:#B08D57;--w-mu:#6f6a62;--w-li:rgba(26,32,48,.12);--w-d:'DM Serif Display',Georgia,serif;--w-s:'Manrope',sans-serif}\
.wp,.wp *{box-sizing:border-box}\
.wp{font-family:var(--w-s);color:var(--w-az);-webkit-font-smoothing:antialiased}\
.wp img,.wp video{display:block;max-width:100%}\
.wp figure{margin:0}\
.wp video{width:100%;height:100%;object-fit:cover;background:#d9d2c5}\
.wp a{color:inherit;text-decoration:none}\
.wp h1,.wp h2,.wp h3{text-transform:none!important;letter-spacing:normal}\
.wp .sb{display:inline-flex;align-items:center;gap:10px;font:700 10.5px/1 var(--w-s);letter-spacing:.28em;text-transform:uppercase;color:var(--w-ve)}\
.wp .sb i{width:6px;height:6px;background:var(--w-br);transform:rotate(45deg)}\
.wp h2{font:400 clamp(36px,10vw,70px)/1.02 var(--w-d);margin:14px 0 0}\
.wp h2 em{font-style:italic;color:var(--w-ve)}\
.wp p.ld{font:400 15.5px/1.65 var(--w-s);color:var(--w-mu);margin:14px 0 0;max-width:540px}\
.wp .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 24px;font:700 11px/1 var(--w-s);letter-spacing:.2em;text-transform:uppercase;border:0;cursor:pointer;border-radius:0}\
.wp .bt.az{background:var(--w-az);color:var(--w-bl)}\
.wp .bt.ve{background:var(--w-ve);color:#fff}\
.wp .bt.bl{background:var(--w-bl);color:var(--w-az)}\
.wp .bt.ln{background:transparent;color:var(--w-az);box-shadow:inset 0 0 0 1.5px var(--w-az)}\
.wp .bt.wa{background:#1f8f4e;color:#fff}\
.wp .rv{opacity:0;transform:translateY(22px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}\
.wp .rv.in{opacity:1;transform:none}\
.wp-home{background:var(--w-bl);overflow:hidden}\
.wp-home section{padding:70px 20px}\
.wp-in{max-width:1180px;margin:0 auto}\
.wp-ar{background:var(--w-ar)}\
.wp-az{background:var(--w-az);color:var(--w-bl)}\
.wp-az h2 em{color:#c9b28a}\
.wp-az p.ld{color:rgba(248,245,239,.72)}\
.wp-az .sb{color:#c9b28a}\
.wp-hero{position:relative;height:calc(100svh - 104px);min-height:560px;max-height:900px;padding:0!important;color:#fff}\
.wp-hero video{position:absolute;inset:0;object-position:50% 70%}\
.wp-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(26,32,48,.55),rgba(26,32,48,0) 30%,rgba(26,32,48,0) 45%,rgba(26,32,48,.88))}\
.wp-hero .cr{position:absolute;top:22px;left:0;right:0;z-index:2;text-align:center;font:700 10px/1 var(--w-s);letter-spacing:.34em;text-transform:uppercase}\
.wp-hero .cr b{display:block;font:400 26px/1 var(--w-d);letter-spacing:.02em;text-transform:none;margin-bottom:8px}\
.wp-hero .tx{position:absolute;left:20px;right:20px;bottom:28px;z-index:2}\
.wp-hero h1{font:400 clamp(44px,12.5vw,104px)/.98 var(--w-d);margin:0}\
.wp-hero h1 em{font-style:italic;color:#e3d3b4}\
.wp-hero p{font:400 15px/1.5 var(--w-s);margin:14px 0 20px;max-width:400px;opacity:.9}\
.wp-hero .bts{display:grid;grid-template-columns:1fr 1fr;gap:8px}\
.wp-tk{background:var(--w-ve);color:#fff;padding:0!important;overflow:hidden;white-space:nowrap}\
.wp-tk .w{display:inline-flex;animation:wpTk 32s linear infinite;padding:13px 0}\
.wp-tk span{font:700 10.5px/1 var(--w-s);letter-spacing:.22em;text-transform:uppercase;padding:0 22px;display:inline-flex;align-items:center;gap:22px}\
.wp-tk span:after{content:'';width:5px;height:5px;background:var(--w-br);transform:rotate(45deg)}\
@keyframes wpTk{to{transform:translateX(-50%)}}\
.wp-oc .tabs{display:flex;gap:0;margin-top:24px;border-bottom:1px solid var(--w-li)}\
.wp-oc .tabs button{flex:1;background:none;border:0;padding:14px 4px;font:700 11px/1 var(--w-s);letter-spacing:.16em;text-transform:uppercase;color:var(--w-mu);cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px}\
.wp-oc .tabs button.on{color:var(--w-az);border-color:var(--w-az)}\
.wp-oc .pn{display:none;grid-template-columns:1fr;gap:16px;margin-top:20px}\
.wp-oc .pn.on{display:grid;animation:wpIn .6s ease}\
@keyframes wpIn{from{opacity:0;transform:translateY(10px)}}\
.wp-oc .pn figure{aspect-ratio:4/5;overflow:hidden}\
.wp-oc .pn b{display:block;font:400 30px/1.1 var(--w-d)}\
.wp-oc .pn p{font:400 15px/1.6 var(--w-s);color:var(--w-mu);margin:8px 0 16px}\
.wp-gr{display:grid;grid-template-columns:1fr 1fr;gap:18px 10px;margin-top:24px}\
.wp-pc{display:block;position:relative}\
.wp-pc .ft{display:block;position:relative;aspect-ratio:3/4;overflow:hidden;background:#e8e1d5}\
.wp-pc .ft img{width:100%;height:100%;object-fit:cover;transition:opacity .5s}\
.wp-pc .ft img+img{position:absolute;inset:0;opacity:0}\
.wp-pc:hover .ft img+img{opacity:1}\
.wp-pc .tg{position:absolute;left:0;top:10px;font:700 9.5px/1 var(--w-s);letter-spacing:.16em;text-transform:uppercase;background:var(--w-az);color:#fff;padding:6px 9px}\
.wp-pc .tg.v{background:var(--w-ve)}\
.wp-pc .nm{display:block;font:600 13.5px/1.3 var(--w-s);margin-top:10px}\
.wp-pc .pr{display:block;font:400 19px/1 var(--w-d);margin-top:7px}\
.wp-pc .tr{display:block;font:600 12px/1.3 var(--w-s);color:var(--w-ve);margin-top:4px}\
.wp-pc .tl{display:flex;gap:3px;flex-wrap:wrap;margin-top:8px}\
.wp-pc .tl i{font:600 10px/1 var(--w-s);font-style:normal;padding:4px 5px;border:1px solid var(--w-li)}\
.wp-pc .tl i.no{color:#bbb;text-decoration:line-through}\
.wp-sk{display:block;aspect-ratio:3/4.6;background:linear-gradient(90deg,#e6dfd2,#f8f5ef,#e6dfd2);background-size:200% 100%;animation:wpSk 1.3s infinite}\
@keyframes wpSk{to{background-position:-200% 0}}\
.wp-lk .box{display:grid;grid-template-columns:1fr;gap:12px;margin-top:24px}\
.wp-lk .cap{display:grid;gap:6px}\
.wp-lk .sl{position:relative;background:#fff}\
.wp-lk .sl .lb{position:absolute;left:10px;top:10px;z-index:2;font:700 9.5px/1 var(--w-s);letter-spacing:.2em;text-transform:uppercase;background:var(--w-bl);padding:6px 8px}\
.wp-lk .sl a.im{display:block;aspect-ratio:4/3.6;overflow:hidden;background:#e8e1d5}\
.wp-lk .sl a.im img{width:100%;height:100%;object-fit:contain;object-position:50% 50%;background:#efe9df}\
.wp-lk .sl .nv{display:flex;align-items:center;justify-content:space-between;padding:10px}\
.wp-lk .sl .nv button{width:38px;height:38px;border:1px solid var(--w-li);background:var(--w-bl);display:grid;place-items:center;cursor:pointer;color:var(--w-az)}\
.wp-lk .sl .nv span{flex:1;text-align:center;font:600 12.5px/1.3 var(--w-s);padding:0 8px}\
.wp-lk .sl .nv span i{display:block;font:400 16px/1.2 var(--w-d);font-style:normal;margin-top:3px}\
.wp-lk .rs{background:var(--w-az);color:var(--w-bl);padding:22px 18px}\
.wp-lk .rs small{font:700 10px/1 var(--w-s);letter-spacing:.24em;text-transform:uppercase;color:#c9b28a}\
.wp-lk .rs .to{font:400 40px/1 var(--w-d);margin-top:10px}\
.wp-lk .rs .tr{font:600 14px/1.4 var(--w-s);color:#9fd3b6;margin-top:6px}\
.wp-lk .rs .cu{font:400 13px/1.4 var(--w-s);color:rgba(248,245,239,.7);margin-top:2px}\
.wp-lk .rs .bar{height:6px;background:rgba(255,255,255,.15);margin-top:16px}\
.wp-lk .rs .bar i{display:block;height:100%;background:var(--w-br);transition:width .6s}\
.wp-lk .rs .en{font:500 12.5px/1.4 var(--w-s);margin-top:8px}\
.wp-lk .rs .bts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px}\
.wp-lk .rs .bts .bt{height:46px;padding:0 10px;font-size:10px}\
.wp-li .lay{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:24px}\
.wp-li .lay figure{aspect-ratio:3/4;overflow:hidden}\
.wp-li .lay figure:first-child{grid-row:span 2;aspect-ratio:auto}\
.wp-li .lay figure img{width:100%;height:100%;object-fit:cover}\
.wp-li .pz{display:grid;gap:8px;margin-top:16px}\
.wp-li .pz a{display:flex;justify-content:space-between;align-items:center;padding:16px;background:#fff;font:600 13.5px/1.2 var(--w-s)}\
.wp-li .pz a i{font:400 18px/1 var(--w-d);font-style:normal}\
.wp-de .rl{display:flex;gap:8px;overflow-x:auto;margin:24px -20px 0;padding:0 20px 6px;scroll-snap-type:x mandatory;scrollbar-width:none}\
.wp-de .rl::-webkit-scrollbar{display:none}\
.wp-de .rl>*{flex:none;width:62vw;max-width:300px;aspect-ratio:3/4;overflow:hidden;scroll-snap-align:start}\
.wp-de .rl img{width:100%;height:100%;object-fit:cover}\
.wp-he{padding:0!important}\
.wp-he .vd{position:relative;aspect-ratio:16/10;max-height:640px;width:100%;overflow:hidden}\
.wp-he .vd:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(26,32,48,0) 40%,var(--w-az))}\
.wp-he .tx{padding:10px 20px 70px;max-width:1180px;margin:0 auto}\
.wp-he .es{font:400 clamp(70px,24vw,170px)/.8 var(--w-d);color:transparent;-webkit-text-stroke:1px rgba(201,178,138,.6);margin-top:-30px;position:relative;z-index:2}\
.wp-he .pl{display:grid;margin-top:22px}\
.wp-he .pl div{display:grid;grid-template-columns:34px 1fr;gap:12px;padding:16px 0;border-top:1px solid rgba(248,245,239,.14)}\
.wp-he .pl strong{font:400 22px/1 var(--w-d);color:#c9b28a}\
.wp-he .pl span{font:400 14.5px/1.5 var(--w-s);color:rgba(248,245,239,.8)}\
.wp-he .pl b{display:block;color:#fff;font-weight:600}\
.wp-ca .ch{display:flex;flex-wrap:wrap;gap:6px;margin-top:22px}\
.wp-ca .ch a{font:600 12.5px/1 var(--w-s);padding:12px 14px;background:#fff;border:1px solid var(--w-li)}\
.wp-ca .ch a.d{background:var(--w-az);color:#fff;border-color:var(--w-az)}\
.wp-lo .lay{display:grid;grid-template-columns:1fr;gap:12px;margin-top:24px}\
.wp-lo .lc{display:grid;grid-template-columns:120px 1fr;gap:14px;background:#fff;padding:10px}\
.wp-lo .lc figure{aspect-ratio:3/4;overflow:hidden}\
.wp-lo .lc b{display:block;font:400 25px/1.05 var(--w-d);margin-top:6px}\
.wp-lo .lc small{display:block;font:700 9.5px/1 var(--w-s);letter-spacing:.2em;text-transform:uppercase;color:var(--w-ve)}\
.wp-lo .lc p{display:flex;gap:6px;font:400 13px/1.45 var(--w-s);color:var(--w-mu);margin:8px 0 0}\
.wp-lo .lc p svg{flex:none;margin-top:1px}\
.wp-lo .lc a.mp{display:inline-flex;align-items:center;gap:6px;font:700 10.5px/1 var(--w-s);letter-spacing:.16em;text-transform:uppercase;margin-top:12px;border-bottom:1.5px solid currentColor;padding-bottom:3px}\
.wp-be{padding:0!important}\
.wp-be .g{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--w-li)}\
.wp-be .g div{padding:22px 16px;border-bottom:1px solid var(--w-li);border-right:1px solid var(--w-li)}\
.wp-be .g div:nth-child(2n){border-right:0}\
.wp-be .g svg{color:var(--w-ve)}\
.wp-be .g b{display:block;font:400 19px/1.15 var(--w-d);margin-top:10px}\
.wp-be .g span{display:block;font:400 12.5px/1.45 var(--w-s);color:var(--w-mu);margin-top:5px}\
.wp-ig .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:22px}\
.wp-ig .g3>*{aspect-ratio:4/5;overflow:hidden}\
.wp-ig .g3 img{width:100%;height:100%;object-fit:cover}\
.wp-ig .bt{margin-top:16px;width:100%}\
.wp-fin{position:relative;padding:0!important;height:78svh;min-height:520px;max-height:820px;color:#fff;overflow:hidden}\
.wp-fin>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}\
.wp-fin:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(26,32,48,.85),rgba(26,32,48,.15) 45%,rgba(26,32,48,0))}\
.wp-fin .tx{position:absolute;left:20px;right:20px;top:44px;z-index:2;text-align:center}\
.wp-fin h2{color:#fff}\
.wp-fin h2 em{color:#e3d3b4}\
.wp-fin p{font:400 15px/1.5 var(--w-s);margin:12px 0 22px;opacity:.9}\
.wp-cb{margin:0 0 20px}\
.wp-cb .in{display:grid;grid-template-columns:1fr 104px;gap:14px;align-items:center;padding:18px 16px;background:var(--w-az);color:var(--w-bl)}\
.wp-cb figure{aspect-ratio:9/14;overflow:hidden}\
.wp-cb .sb{color:#c9b28a;font-size:9.5px}\
.wp-cb b{display:block;font:400 30px/1.05 'DM Serif Display',serif;margin-top:8px}\
.wp-cb b em{color:#e3d3b4}\
.wp-cb .s{display:block;font:400 13px/1.5 'Manrope',sans-serif;color:rgba(248,245,239,.75);margin-top:6px}\
.wp-cb .ch{display:flex;gap:5px;flex-wrap:wrap;margin-top:12px}\
.wp-cb .ch a{font:600 11px/1 'Manrope',sans-serif;padding:8px 9px;background:rgba(255,255,255,.1);color:#fff!important;text-decoration:none!important}\
.wp-fx{margin:4px 0 18px}\
.wp-fx .wab{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:50px;background:#1f8f4e;color:#fff!important;font:700 11px/1 'Manrope',sans-serif;letter-spacing:.18em;text-transform:uppercase;text-decoration:none!important}\
.wp-fx .lnk{display:flex;gap:16px;margin-top:12px;flex-wrap:wrap}\
.wp-fx .lnk a{display:inline-flex;align-items:center;gap:6px;font:600 13px/1 'Manrope',sans-serif;color:var(--w-az)!important;border-bottom:1px solid currentColor;padding-bottom:2px;text-decoration:none!important}\
.wp-fx .nota{display:grid;grid-template-columns:auto 1fr;gap:12px;margin-top:14px;padding:16px;background:var(--w-ar);font:400 13.5px/1.55 'Manrope',sans-serif}\
.wp-fx .nota b{display:block;font:400 18px/1.2 'DM Serif Display',serif;margin-bottom:3px}\
.wp-fx .nota svg{color:var(--w-ve);margin-top:3px}\
.wp-px{background:var(--w-bl);padding:56px 20px;margin-top:30px}\
.wp-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:22px}\
.wp-px .vv figure{aspect-ratio:9/15;overflow:hidden}\
.wp-px .ff{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}\
.wp-px .ff img{width:100%;aspect-ratio:3/4;object-fit:cover}\
.wp-px .wp-be{margin-top:22px}\
.wp-px .cmb{margin-top:28px}\
.wp-px .cmb .tt{font:400 26px/1.1 var(--w-d)}\
.wp-px .cmb .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}\
.wp-px .cmb img,.wp-cx img{width:100%;aspect-ratio:3/4;object-fit:cover;background:#e8e1d5}\
.wp-px .cmb b{display:block;font:600 12px/1.25 var(--w-s);margin-top:6px}\
.wp-px .cmb i{display:block;font:400 15px/1 var(--w-d);font-style:normal;margin-top:4px}\
.wp-env{margin:12px 0 4px;padding:14px;background:var(--w-az);color:var(--w-bl);font:500 13px/1.4 'Manrope',sans-serif}\
.wp-env b{color:#c9b28a}\
.wp-env .bar{height:5px;background:rgba(255,255,255,.15);margin-top:10px}\
.wp-env .bar i{display:block;height:100%;background:#B08D57;transition:width .6s}\
.wp-cx{margin:10px 0 8px}\
.wp-cx .tt{font:400 19px/1 'DM Serif Display',serif}\
.wp-cx .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}\
.wp-cx b{display:block;font:600 11.5px/1.2 'Manrope',sans-serif;margin-top:5px}\
.wp-cx i{display:block;font:400 13px/1 'DM Serif Display',serif;font-style:normal;margin-top:3px}\
.wp-intro{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;background:#1A2030;color:#F8F5EF;transition:opacity .8s,visibility .8s}\
.wp-intro.fuera{opacity:0;visibility:hidden}\
.wp-intro .w{text-align:center}\
.wp-intro .cr{width:92px;height:92px;margin:0 auto;border:1px solid #B08D57;display:grid;place-items:center;transform:rotate(45deg);animation:wpRo 1.2s cubic-bezier(.2,.7,.2,1)}\
.wp-intro .cr span{transform:rotate(-45deg);font:400 30px/1 'DM Serif Display',serif;color:#e3d3b4}\
.wp-intro b{display:block;margin-top:34px;font:400 30px/1 'DM Serif Display',serif;opacity:0;animation:wpF .7s .7s forwards}\
.wp-intro small{display:block;margin-top:12px;font:700 10px/1 'Manrope',sans-serif;letter-spacing:.34em;text-transform:uppercase;color:#c9b28a;opacity:0;animation:wpF .7s 1.1s forwards}\
@keyframes wpRo{from{transform:rotate(-135deg) scale(.6);opacity:0}}\
@keyframes wpF{to{opacity:1}}\
@media(min-width:900px){\
.wp-home section{padding:110px 48px}\
.wp-hero .tx{left:48px;right:48px}\
.wp-hero .bts{display:flex}\
.wp-oc .pn{grid-template-columns:1fr 1fr;gap:48px;align-items:center}\
.wp-gr{grid-template-columns:repeat(4,1fr);gap:28px 16px}\
.wp-lk .box{grid-template-columns:1fr 1fr .9fr;align-items:stretch}\
.wp-lk .cap{grid-column:span 2;grid-template-columns:1fr 1fr}\
.wp-li .lay{grid-template-columns:1.2fr 1fr 1fr}\
.wp-de .rl{margin:24px 0 0;padding:0}\
.wp-he .tx{padding:10px 48px 100px}\
.wp-he .pl{grid-template-columns:repeat(3,1fr);gap:24px}\
.wp-lo .lay{grid-template-columns:repeat(3,1fr)}\
.wp-be .g{grid-template-columns:repeat(4,1fr)}\
.wp-be .g div:nth-child(2n){border-right:1px solid var(--w-li)}\
.wp-ig .g3{grid-template-columns:repeat(6,1fr)}\
.wp-ig .bt{width:auto}\
.wp-cb .in{grid-template-columns:1fr 150px;padding:26px}\
.wp-px{padding:90px 48px}\
.wp-px .vv{grid-template-columns:repeat(2,minmax(0,300px))}\
.wp-px .ff,.wp-px .cmb .gr{grid-template-columns:repeat(3,minmax(0,200px))}\
}\
html body.template-home .js-home-sections-container>*:not(.wp-home){display:none!important}\
";
  var st = document.createElement('style'); st.id = 'wp-css'; st.textContent = css; document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function vid(n, extra) { return '<video data-auto muted playsinline loop preload="metadata" poster="' + M + n + '.jpg" ' + (extra || '') + '><source src="' + M + n + '.mp4" type="video/mp4"></video>'; }
  function img(n) { return '<img loading="lazy" src="' + M + n + '.jpg" alt="">'; }
  function lindo(t) { return t.replace(/\b([A-ZÁÉÍÓÚÑ]{2,})\b/g, function (w, x, i) { return i === 0 ? w.charAt(0) + w.slice(1).toLowerCase() : w; }); }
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

  // ---------- productos en vivo ----------
  var cache = {};
  function grande(u) { return u ? 'https:' + u.replace(/^https?:/, '').replace(/-\d+-\d+\.(webp|jpg|jpeg|png)$/, '-640-0.$1') : ''; }
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), vistos = {};
      return $$('.js-item-product', doc).map(function (it) {
        var a = $('a[href*="/productos/"]', it);
        var srcs = $$('img', it).map(function (im) { var s = im.getAttribute('data-srcset') || im.getAttribute('srcset') || im.getAttribute('data-src') || im.getAttribute('src') || ''; var m = s.match(/(\/\/[^\s,]+?\.(?:webp|jpg|jpeg|png))/); return m ? grande(m[1]) : ''; }).filter(function (s, i, ar) { return s && ar.indexOf(s) === i; });
        var vs = []; try { vs = JSON.parse((it.querySelector('[data-variants]') || it).getAttribute('data-variants') || '[]'); } catch (e) {}
        var talles = {}, v0 = vs[0] || {};
        vs.forEach(function (v) { ['option1', 'option0', 'option2'].forEach(function (k) { var o = String(v[k] || ''); if (/^(XS|S|M|L|XL|XXL|XXXL|[2-6][0-9])$/.test(o)) talles[o] = (talles[o] || 0) + (v.available ? 1 : 0); }); });
        if (!srcs.length && v0.image_url) srcs.push(grande(v0.image_url));
        var nm = ((a && (a.getAttribute('title') || a.getAttribute('aria-label'))) || ($('.js-item-name', it) || {}).textContent || '').trim();
        var hay = vs.some(function (v) { return v.available; });
        return { url: a ? new URL(a.getAttribute('href'), location.href).pathname : '#', nombre: nm, img: srcs[0] || '', img2: srcs[1] || '', precio: v0.price_number || 0, trans: parseFloat(String(v0.price_with_payment_discount_short || '').replace(/[^\d,]/g, '').replace(',', '.')) || 0, antes: v0.compare_at_price_number || 0, talles: talles, hay: hay || !vs.length };
      }).filter(function (p) { if (!p.img || !p.nombre || vistos[p.url] || !p.hay) return false; vistos[p.url] = 1; return true; });
    }).catch(function () { return []; });
    return cache[ruta];
  }
  var ORDEN = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];
  function tarjeta(p, tag) {
    var ts = Object.keys(p.talles).sort(function (a, b) { var x = ORDEN.indexOf(a), y = ORDEN.indexOf(b); return (x < 0 ? +a : x) - (y < 0 ? +b : y); });
    var t = tag ? '<span class="tg v">' + tag + '</span>' : (p.antes > p.precio ? '<span class="tg">Oferta</span>' : '');
    return '<a class="wp-pc" href="' + p.url + '"><span class="ft"><img loading="lazy" src="' + p.img + '" alt="">' + (p.img2 ? '<img loading="lazy" src="' + p.img2 + '" alt="">' : '') + t + '</span>' +
      '<span class="nm">' + esc(lindo(p.nombre)) + '</span><span class="pr">' + plata(p.precio) + '</span>' + (p.trans ? '<span class="tr">' + plata(p.trans) + ' con transferencia</span>' : '') +
      (ts.length ? '<span class="tl">' + ts.slice(0, 7).map(function (x) { return '<i' + (p.talles[x] ? '' : ' class="no"') + '>' + x + '</i>'; }).join('') + '</span>' : '') + '</a>';
  }
  function sk(n) { var s = ''; for (var i = 0; i < n; i++) s += '<span class="wp-sk"></span>'; return s; }
  function grilla(el, ruta, n, tag) {
    el.innerHTML = sk(4);
    return traer(ruta).then(function (ps) { if (!ps.length) { quitar(el.closest('section')); return; } el.innerHTML = ps.slice(0, n).map(function (p) { return tarjeta(p, tag); }).join(''); });
  }

  // ---------- armá tu look ----------
  var ARRIBA = ['/verano-2021/camisas1/', '/verano-2021/chombas/', '/verano-2021/remeras/'];
  var ABAJO = ['/verano-2021/bermudas/', '/verano-2021/jeans1/'];
  function juntar(rs) { return Promise.all(rs.map(traer)).then(function (ls) { var v = {}, o = []; var mx = Math.max.apply(null, ls.map(function (l) { return l.length; })); for (var i = 0; i < mx; i++) ls.forEach(function (l) { var p = l[i]; if (p && !v[p.url]) { v[p.url] = 1; o.push(p); } }); return o; }); }
  function armador(sec) {
    var st = { a: [], b: [], ia: 0, ib: 0 };
    function slot(k) { return $('.sl[data-k="' + k + '"]', sec); }
    function pintar() {
      ['a', 'b'].forEach(function (k) {
        var l = st[k], p = l[st['i' + k]], s = slot(k); if (!p) return;
        $('a.im', s).href = p.url; $('a.im', s).innerHTML = '<img src="' + p.img + '" alt="">';
        $('.nv span', s).innerHTML = esc(lindo(p.nombre)) + '<i>' + plata(p.precio) + '</i>';
      });
      var a = st.a[st.ia], b = st.b[st.ib]; if (!a || !b) return;
      var tot = a.precio + b.precio, tr = (a.trans || a.precio) + (b.trans || b.precio), rs = $('.rs', sec);
      $('.to', rs).textContent = plata(tot);
      $('.tr', rs).textContent = plata(tr) + ' con transferencia';
      $('.cu', rs).textContent = '3 cuotas sin interés de ' + plata(tot / 3);
      $('.bar i', rs).style.width = Math.min(100, tot / GRATIS * 100) + '%';
      $('.en', rs).innerHTML = tot >= GRATIS ? 'Este look ya tiene <b>envío gratis</b>.' : 'Te faltan ' + plata(GRATIS - tot) + ' para el envío gratis.';
      var bs = $$('.bts a', rs); bs[0].href = a.url; bs[1].href = b.url;
    }
    $$('.sl', sec).forEach(function (s) {
      var k = s.getAttribute('data-k');
      $$('.nv button', s).forEach(function (b) { b.addEventListener('click', function () { var l = st[k]; if (!l.length) return; st['i' + k] = (st['i' + k] + (+b.getAttribute('data-d')) + l.length) % l.length; pintar(); }); });
    });
    Promise.all([juntar(ARRIBA), juntar(ABAJO)]).then(function (r) { st.a = r[0]; st.b = r[1]; if (!st.a.length || !st.b.length) return quitar(sec); pintar(); });
  }

  // ---------- portada ----------
  var BENEF = '<div>' + ICO.cuotas + '<b>3 y 6 cuotas sin interés</b><span>Y cuotas sin interés con débito.</span></div>' +
    '<div>' + ICO.trans + '<b>15% OFF</b><span>Pagando con transferencia.</span></div>' +
    '<div>' + ICO.camion + '<b>Envío gratis</b><span>En compras desde $199.999.</span></div>' +
    '<div>' + ICO.rayo + '<b>Envíos Flash</b><span>En CABA, y envíos a todo el país.</span></div>';
  var LOCALES = [
    ['Palermo', 'Av. Córdoba 4802', 'Entre Córdoba y Acevedo.', 'Lunes a sábados de 11 a 19 hs.', 'v04'],
    ['Villa Crespo', 'Loyola 599', 'Esquina Acevedo.', 'Lunes a sábados de 11 a 19 hs.', 'v10'],
    ['Villa Crespo', 'Gurruchaga 829', 'Entre Aguirre y Loyola.', 'Lunes a sábados de 11 a 19 hs. Domingos de 12 a 18 hs.', 'v05']
  ];
  function portada() {
    var cont = $('.js-home-sections-container');
    if (!cont || $('.wp-home')) return;
    var tk = '<span>3 y 6 cuotas sin interés</span><span>15% OFF con transferencia</span><span>Envío gratis desde $199.999</span><span>Envíos Flash en CABA</span><span>3 locales en CABA</span>';
    var slot = function (k, lb) { return '<div class="sl" data-k="' + k + '"><span class="lb">' + lb + '</span><a class="im" href="#"><span class="wp-sk" style="aspect-ratio:auto;height:100%"></span></a><div class="nv"><button type="button" data-d="-1" aria-label="Anterior">' + ICO.izq + '</button><span>Cargando…</span><button type="button" data-d="1" aria-label="Siguiente">' + ICO.der + '</button></div></div>'; };
    var home = h('<div class="wp wp-home">' +
      '<section class="wp-hero">' + vid('v01', 'autoplay') +
                '<div class="tx"><h1>Vestir bien,<br><em>sin explicar demasiado.</em></h1><p>Indumentaria masculina con espíritu polo y mirada actual. Verano 27 ya disponible.</p>' +
        '<div class="bts"><a class="bt bl" href="/verano/">Verano 27</a><a class="bt ln" style="color:#fff;box-shadow:inset 0 0 0 1.5px #fff" href="#wp-look">Armá tu look</a></div></div></section>' +
      '<section class="wp-tk"><div class="w">' + tk + tk + tk + '</div></section>' +
      '<section class="wp-oc"><div class="wp-in"><span class="sb rv"><i></i>Para cada momento</span><h2 class="rv">¿Para qué<br><em>te vestís hoy?</em></h2>' +
        '<div class="tabs rv"><button type="button" class="on" data-i="0">Estrenar</button><button type="button" data-i="1">Pasear</button><button type="button" data-i="2">Regalar</button></div>' +
        '<div class="pn on"><figure>' + vid('v02') + '</figure><div><b>Para estrenar</b><p>De blanco para recibir el año. Bermuda para un brindis en la terraza o pantalón largo para la cena.</p><a class="bt az" href="/para-estrenar/">Ver selección ' + ICO.fl + '</a></div></div>' +
        '<div class="pn"><figure>' + vid('v03') + '</figure><div><b>Para pasear</b><p>Camisas de lino, remeras y bermudas para la ciudad, el fin de semana y los días largos de verano.</p><a class="bt az" href="/para-pasear/">Ver selección ' + ICO.fl + '</a></div></div>' +
        '<div class="pn"><figure>' + vid('v07') + '</figure><div><b>Para regalar</b><p>Las personas que nos importan merecen un detalle especial. También tenés Gift Cards.</p><a class="bt az" href="/para-regalar/">Ver regalos ' + ICO.fl + '</a></div></div>' +
      '</div></section>' +
      '<section class="wp-nv wp-ar"><div class="wp-in"><span class="sb rv"><i></i>Verano 27</span><h2 class="rv">Lo nuevo<br><em>de la temporada.</em></h2><div class="wp-gr"></div>' +
        '<div class="rv" style="margin-top:26px"><a class="bt az" href="/verano/">Ver Verano 27 ' + ICO.fl + '</a></div></div></section>' +
      '<section class="wp-lk" id="wp-look"><div class="wp-in"><span class="sb rv"><i></i>Armá tu look</span><h2 class="rv">Arriba y abajo,<br><em>resuelto.</em></h2><p class="ld rv">Elegí una prenda de arriba y una de abajo, y mirá el total con el descuento por transferencia.</p>' +
        '<div class="box rv"><div class="cap">' + slot('a', 'Arriba') + slot('b', 'Abajo') + '</div>' +
        '<div class="rs"><small>Tu look</small><div class="to">—</div><div class="tr"></div><div class="cu"></div><div class="bar"><i style="width:0"></i></div><div class="en"></div>' +
        '<div class="bts"><a class="bt bl" href="#">Ver arriba</a><a class="bt bl" href="#">Ver abajo</a></div></div></div></div></section>' +
      '<section class="wp-li wp-ar"><div class="wp-in"><span class="sb rv"><i></i>Fiestas en lino</span><h2 class="rv">Fresco para la cena,<br><em>cómodo en la sobremesa.</em></h2>' +
        '<div class="lay rv"><figure>' + img('f15') + '</figure><figure>' + img('f16') + '</figure><figure>' + img('f17') + '</figure></div>' +
        '<div class="pz rv"><a href="/productos/camisa-lino-manga-larga-leuca/">Camisa de lino Leuca <i>' + ICO.fl + '</i></a><a href="/productos/pantalon-chino-lino-fohen-riwhi/">Pantalón chino de lino Fohen <i>' + ICO.fl + '</i></a></div></div></section>' +
      '<section class="wp-2x"><div class="wp-in"><span class="sb rv"><i></i>Promo</span><h2 class="rv">2x1 en<br><em>seleccionados.</em></h2><div class="wp-gr"></div>' +
        '<div class="rv" style="margin-top:26px"><a class="bt az" href="/2x1-1uat7/">Ver todo el 2x1 ' + ICO.fl + '</a></div></div></section>' +
      '<section class="wp-de wp-ar"><div class="wp-in"><span class="sb rv"><i></i>En detalle</span><h2 class="rv">Telas, calce<br><em>y terminaciones.</em></h2>' +
        '<div class="rl rv"><figure>' + vid('v06') + '</figure>' + img('f04') + '<figure>' + vid('v09') + '</figure>' + img('f07') + img('f12') + img('f05') + '</div></div></section>' +
      '<section class="wp-he wp-az"><div class="vd">' + vid('v08') + '</div><div class="tx"><div class="es rv">2014</div><span class="sb rv"><i></i>Desde Buenos Aires</span>' +
        '<h2 class="rv">Códigos clásicos,<br><em>llevados al presente.</em></h2><p class="ld rv">Wellington Polo Club es una marca argentina de indumentaria masculina fundada en 2014, para hombres que buscan verse actuales, seguros y bien resueltos.</p>' +
        '<div class="pl rv"><div><strong>I</strong><span><b>Universo polo</b>La elegancia, la disciplina y la tradición del club.</span></div><div><strong>II</strong><span><b>Inspiración heritage</b>Prendas pensadas para quedarse en tu placard.</span></div><div><strong>III</strong><span><b>Mirada actual</b>Nuevas siluetas, texturas, colores y combinaciones.</span></div></div></div></section>' +
      '<section class="wp-ca"><div class="wp-in"><span class="sb rv"><i></i>Categorías</span><h2 class="rv">Encontrá<br><em>lo que buscás.</em></h2>' +
        '<div class="ch rv">' + [['Camisas', '/verano-2021/camisas1/'], ['Chombas', '/verano-2021/chombas/'], ['Remeras', '/verano-2021/remeras/'], ['Bermudas', '/verano-2021/bermudas/'], ['Pantalones', '/verano-2021/jeans1/'], ['Shorts de baño', '/verano-2021/shorts-de-bano/'], ['Zapatillas', '/verano-2021/calzado1/'], ['Accesorios', '/verano-2021/accesorios/'], ['Talles extendidos', '/verano-2021/talles-extendidos/'], ['Outlet', '/outlet'], ['Gift Card', '/gift-cards-tarjetas-de-regalo/']].map(function (c) { return '<a href="' + c[1] + '">' + c[0] + '</a>'; }).join('') +
        '<a class="d" href="/guia-de-talles/">Guía de talles</a></div></div></section>' +
      '<section class="wp-lo wp-ar"><div class="wp-in"><span class="sb rv"><i></i>Nuestros locales</span><h2 class="rv">Vení a probarte<br><em>tu talle.</em></h2>' +
        '<div class="lay">' + LOCALES.map(function (l) {
          return '<div class="lc rv"><figure>' + vid(l[4]) + '</figure><div><small>' + l[0] + ' · CABA</small><b>' + l[1] + '</b><p>' + ICO.pin + l[2] + '</p><p>' + ICO.reloj + l[3] + '</p>' +
            '<a class="mp" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(l[1] + ', ' + l[0] + ', CABA') + '" target="_blank" rel="noopener">Cómo llegar ' + ICO.fl + '</a></div></div>';
        }).join('') + '</div>' +
        '<div class="rv" style="margin-top:16px"><a class="bt wa" style="width:100%" href="' + wa('Hola Wellington! Quería hacer una consulta.') + '" target="_blank" rel="noopener">' + ICO.wa + ' Escribinos 11-6966-0022</a></div></div></section>' +
      '<section class="wp-be"><div class="g">' + BENEF + '</div></section>' +
      '<section class="wp-ig"><div class="wp-in"><span class="sb rv"><i></i>@wpcoficial</span><h2 class="rv">Nos siguen<br><em>23 mil.</em></h2>' +
        '<div class="g3 rv">' + ['f01', 'f06', 'f08', 'f10', 'f13', 'f14'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener">' + img(f) + '</a>'; }).join('') + '</div>' +
        '<a class="bt az rv" href="' + IG + '" target="_blank" rel="noopener">Seguinos en Instagram</a></div></section>' +
      '<section class="wp-fin">' + img('f09') + '<div class="tx"><span class="sb" style="color:#e3d3b4"><i></i>Permanencia</span><h2>Prendas que<br><em>se quedan.</em></h2><p>15% OFF con transferencia y envío gratis desde $199.999.</p><a class="bt bl" href="/verano/">Comprar ahora</a></div></section>' +
    '</div>');
    cont.insertBefore(home, cont.firstChild);
    $$('.wp-oc .tabs button', home).forEach(function (b) { b.addEventListener('click', function () { var i = +b.getAttribute('data-i'); $$('.wp-oc .tabs button', home).forEach(function (x, j) { x.classList.toggle('on', i === j); }); $$('.wp-oc .pn', home).forEach(function (x, j) { x.classList.toggle('on', i === j); var v = $('video', x); if (v) { if (i === j) { var p = v.play(); p && p.catch && p.catch(function () {}); } else v.pause(); } }); }); });
    grilla($('.wp-nv .wp-gr', home), '/verano/', 8);
    grilla($('.wp-2x .wp-gr', home), '/2x1-1uat7/', 4, '2x1');
    armador($('.wp-lk', home));
    revelar(home); videosVisibles(home);
  }

  // ---------- categorías ----------
  function categoria() {
    if ($('.wp-cb')) return;
    var grid = $('.js-product-table');
    if (!grid) return;
    var r = location.pathname;
    var c = /camisa/.test(r) ? ['Camisas', 'con calce', 'Lino, rayas y clásicos lisos.', 'v09'] : /chomba|remera/.test(r) ? ['Remeras', 'y chombas', 'Básicos con carácter, para todo el verano.', 'v06'] : /bermuda|jean|bano/.test(r) ? ['Bermudas', 'y pantalones', 'De la terraza a la cena.', 'v02'] : /2x1|outlet/.test(r) ? ['Promos', 'del club', 'Seleccionados con precio especial.', 'v07'] : ['Wellington', 'Polo Club', 'Verano 27 ya disponible.', 'v01'];
    var b = h('<div class="wp wp-cb"><div class="in"><div><span class="sb">WPC · For men</span><b>' + c[0] + ' <em>' + c[1] + '</em></b><span class="s">' + c[2] + ' 15% OFF con transferencia.</span>' +
      '<div class="ch"><a href="/guia-de-talles/">Guía de talles</a><a href="/2x1-1uat7/">2x1</a><a href="/verano/">Verano 27</a></div></div><figure>' + vid(c[3]) + '</figure></div></div>');
    grid.parentNode.insertBefore(b, grid);
    videosVisibles(b);
  }

  // ---------- ficha ----------
  function ficha() {
    var nm = $('.js-product-name') || $('h1');
    if (!nm || $('.wp-px')) return;
    var nombre = lindo(nm.textContent.trim());
    var arriba = /camisa|chomba|remera|buzo|sweater|campera/i.test(nombre);
    var add = $('#product_form .js-addtocart') || $('.js-addtocart');
    if (add && !$('.wp-fx')) {
      add.insertAdjacentElement('afterend', h('<div class="wp wp-fx" style="margin-top:14px"><a class="wab" href="' + wa('Hola Wellington! Quería consultar por ' + nombre + '.') + '" target="_blank" rel="noopener">' + ICO.wa + ' Consultar talle por WhatsApp</a>' +
        '<div class="lnk"><a href="/guia-de-talles/">' + ICO.regla + ' Guía de talles</a><a href="/locales/">' + ICO.pin + ' Locales</a></div>' +
        '<div class="nota">' + ICO.pin + '<div><b>Probátelo en el local</b>Av. Córdoba 4802, Loyola 599 y Gurruchaga 829, CABA. Envío gratis desde $199.999 y 15% OFF con transferencia.</div></div></div>'));
    }
    var vids = arriba ? ['v09', 'v06'] : ['v02', 'v03'];
    var fotos = arriba ? ['f04', 'f07', 'f11'] : ['f02', 'f14', 'f17'];
    var bloque = h('<section class="wp wp-px"><div class="wp-in">' +
      '<span class="sb rv"><i></i>Wellington Polo Club</span><h2 class="rv">Así se <em>lleva.</em></h2>' +
      '<div class="vv rv">' + vids.map(function (v) { return '<figure>' + vid(v) + '</figure>'; }).join('') + '</div>' +
      '<div class="ff rv">' + fotos.map(img).join('') + '</div>' +
      '<div class="wp-be rv"><div class="g">' + BENEF + '</div></div>' +
      '<div class="cmb rv"><div class="tt">' + (arriba ? 'Combinalo con' : 'Sumale arriba') + '</div><div class="gr">' + sk(3) + '</div></div>' +
    '</div></section>');
    var ref = $('[data-store="related-products"]');
    var sec = ref && (ref.closest('section') || ref);
    if (sec && sec.parentNode) sec.parentNode.insertBefore(bloque, sec); else { var f = $('[data-store=footer]') || $('footer'); f.parentNode.insertBefore(bloque, f); }
    juntar(arriba ? ABAJO : ARRIBA).then(function (ps) {
      var sel = ps.filter(function (p) { return lindo(p.nombre) !== nombre; }).slice(0, 3);
      if (!sel.length) return quitar($('.cmb', bloque));
      $('.cmb .gr', bloque).innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(lindo(p.nombre)) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('');
    });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  function total() {
    var e = $('.js-cart-total') || $('[data-component="cart.total"]') || $('.js-ajax-cart-total');
    return e ? parseFloat(e.textContent.replace(/[^\d,]/g, '').replace(',', '.')) || 0 : 0;
  }
  function envio(el) {
    var t = total(); if (!t) return '';
    return t >= GRATIS ? '<b>¡Tenés envío gratis!</b> Y 15% OFF si pagás con transferencia.' : 'Te faltan <b>' + plata(GRATIS - t) + '</b> para el envío gratis.';
  }
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent, 10) || 0 : 0; }
  function barra(dest, despues) {
    if (!dest) return;
    var t = total(), b = dest.parentNode && dest.parentNode.querySelector('.wp-env');
    if (!cantidad() || !t) { quitar(b); return; }
    if (!b) { b = h('<div class="wp-env"><span></span><div class="bar"><i style="width:0"></i></div></div>'); dest.insertAdjacentElement(despues ? 'afterend' : 'beforebegin', b); }
    $('span', b).innerHTML = envio();
    $('.bar i', b).style.width = Math.min(100, t / GRATIS * 100) + '%';
  }
  function sugerencias() {
    var modal = $('#modal-cart'); if (!modal) return;
    var lista = $('.js-ajax-cart-list', modal);
    if (!lista || !cantidad()) { quitar($('.wp-cx', modal)); return; }
    if ($('.wp-cx', modal)) return;
    var txt = lista.textContent.toUpperCase(), arriba = /CAMISA|CHOMBA|REMERA/.test(txt) && !/BERMUDA|PANTAL/.test(txt);
    var cx = h('<div class="wp wp-cx"><div class="tt">' + (arriba ? 'Completá con una bermuda' : 'Completá el look') + '</div><div class="gr"></div></div>');
    lista.insertAdjacentElement('afterend', cx);
    juntar(arriba ? ABAJO : ARRIBA).then(function (ps) {
      var sel = ps.filter(function (p) { return txt.indexOf(p.nombre.toUpperCase()) < 0; }).slice(0, 3);
      if (!sel.length) return quitar(cx);
      $('.gr', cx).innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(lindo(p.nombre)) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('');
    });
  }
  function alerta() {
    var a = $('#related-products-notification .js-cart-notification-item') || $('.js-alert-added-to-cart .js-cart-notification-item');
    if (a) barra(a, true);
  }
  function carrito() {
    var w = $('.js-cart-widget-amount');
    var upd = function () { setTimeout(sugerencias, 600); setTimeout(alerta, 400); setTimeout(alerta, 1400); };
    if (w && 'MutationObserver' in window) new MutationObserver(upd).observe(w, { childList: true, characterData: true, subtree: true });
    sugerencias();
    setInterval(function () { var m = $('#modal-cart'); if (m && /modal-show|show/.test(m.className)) sugerencias(); }, 1500);
  }

  // ---------- comunes ----------
  function intro() {
    var ss; try { ss = window.sessionStorage; } catch (e) { return; }
    if (T !== 'home' || ss.getItem('wpIntro')) return;
    ss.setItem('wpIntro', '1');
    var el = h('<div class="wp-intro"><div class="w"><div class="cr"><span>W</span></div><b>Wellington Polo Club</b><small>For men · Est. 2014</small></div></div>');
    body.appendChild(el);
    setTimeout(function () { el.classList.add('fuera'); setTimeout(function () { quitar(el); }, 900); }, 2500);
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
