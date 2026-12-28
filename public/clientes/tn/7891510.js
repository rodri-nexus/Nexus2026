/* Nevux · control shîft (ctrlshift.com.ar · Tiendanube, plantilla Morelia)
   Estilo "Teclado": dos teclas, una idea. Negro, hueso y el apricot de su polo N7062,
   teclas que se hunden, cursor que escribe. Fotos y reels de @ctrlshift_ar; productos y precios de la propia tienda. */
(function () {
  if (window.__nvxCtrlShift) return;
  window.__nvxCtrlShift = 1;

  var M = 'https://nevux.ar/clientes/ctrlshift/';
  var WA = '5491130383415';
  var IG = 'https://www.instagram.com/ctrlshift_ar/';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    fl: '<svg viewBox="0 0 24 24" class="ic"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"/></svg>',
    enter: '<svg viewBox="0 0 24 24" class="ic"><path d="M19 5v7H6M10 8l-4 4 4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"/></svg>',
    x: '<svg viewBox="0 0 24 24" class="ic"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="square"/></svg>',
    play: '<svg viewBox="0 0 24 24" class="ic"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
    ig: '<svg viewBox="0 0 24 24" class="ic"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/></svg>',
    wa: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
    estrella: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    tarjeta: '<svg viewBox="0 0 24 24" class="ic"><rect x="2.5" y="5" width="19" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M2.5 9.5h19M6 15h4" stroke="currentColor" stroke-width="1.5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 21s7-6.3 7-12a7 7 0 1 0-14 0c0 5.7 7 12 7 12z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="9" r="2.4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    regla: '<svg viewBox="0 0 24 24" class="ic"><rect x="2" y="8" width="20" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4" stroke="currentColor" stroke-width="1.5"/></svg>',
    camion: '<svg viewBox="0 0 24 24" class="ic"><path d="M2 6h11v9H2zM13 9h4l3 3v3h-7z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="6" cy="17" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="16.5" cy="17" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    cambio: '<svg viewBox="0 0 24 24" class="ic"><path d="M4 9a8 8 0 0 1 14-3l2 2M20 15a8 8 0 0 1-14 3l-2-2M20 4v4h-4M4 20v-4h4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    banco: '<svg viewBox="0 0 24 24" class="ic"><path d="M3 9l9-5 9 5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');\
:root{--k-negro:#0c0c0c;--k-grafito:#1b1b1a;--k-hueso:#eeebe4;--k-papel:#f7f5f0;--k-gris:#85827a;--k-ap:#e9a77c;--k-linea:rgba(12,12,12,.12);--k-f:'Space Grotesk',system-ui,sans-serif;--k-m:'JetBrains Mono',ui-monospace,monospace}\
html body{background:var(--k-hueso)!important;color:var(--k-negro);font-family:var(--k-f)!important}\
.cs,.cs *{box-sizing:border-box}.cs{font-family:var(--k-f);color:var(--k-negro);-webkit-font-smoothing:antialiased}\
.cs .ic{width:18px;height:18px;flex:none;display:inline-block;vertical-align:middle}\
.cs h2,.cs h3{font:700 clamp(40px,12vw,72px)/.92 var(--k-f);letter-spacing:-.045em;margin:0}\
.cs .mono{font-family:var(--k-m)}\
.cs .eb{display:inline-flex;align-items:center;gap:8px;font:500 11px/1 var(--k-m);letter-spacing:.06em;text-transform:lowercase;color:var(--k-gris);margin:0 0 14px}\
.cs .eb:before{content:'>';color:var(--k-ap);font-weight:700}\
.cs .sec{padding:60px 18px}\
.cs .hd{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:24px}\
.cs .hd a{font:500 11px/1 var(--k-m);color:inherit;text-decoration:none;border-bottom:1px solid currentColor;padding-bottom:4px;white-space:nowrap}\
.cs .rv{opacity:0;transform:translateY(22px);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1)}.cs .rv.in{opacity:1;transform:none}\
.cs video,.cs img{display:block;max-width:100%}\
/* tecla */\
.cs .key{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:10px;min-width:56px;height:54px;padding:0 20px;border-radius:12px;background:var(--k-papel);color:var(--k-negro);font:500 13px/1 var(--k-m);text-decoration:none;border:1px solid rgba(0,0,0,.18);box-shadow:0 5px 0 #b9b5ab,0 6px 14px rgba(0,0,0,.25);transition:transform .12s,box-shadow .12s;cursor:pointer}\
.cs .key:active,.cs .key.down{transform:translateY(4px);box-shadow:0 1px 0 #b9b5ab,0 2px 6px rgba(0,0,0,.2)}\
.cs .key.os{background:#202020;color:var(--k-papel);border-color:#000;box-shadow:0 5px 0 #000,0 6px 14px rgba(0,0,0,.4)}\
.cs .key.os:active,.cs .key.os.down{box-shadow:0 1px 0 #000}\
.cs .key.ap{background:var(--k-ap);border-color:#b97a52;box-shadow:0 5px 0 #b97a52,0 6px 14px rgba(0,0,0,.3)}\
.cs .key.ap:active{box-shadow:0 1px 0 #b97a52}\
.cs .key small{position:absolute;left:9px;top:7px;font:500 9px/1 var(--k-m);opacity:.55}\
/* intro */\
.cs-intro{position:fixed;inset:0;z-index:100000;background:var(--k-negro);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;transition:opacity .7s,visibility .7s}\
.cs-intro.fuera{opacity:0;visibility:hidden}\
.cs-intro .ks{display:flex;gap:12px}\
.cs-intro .key{height:64px;min-width:96px;font-size:15px;opacity:0;animation:csKin .4s ease forwards}\
.cs-intro .key:nth-child(2){animation-delay:.25s;min-width:150px}\
.cs-intro .key.down{transform:translateY(4px);box-shadow:0 1px 0 #b9b5ab}\
.cs-intro .t{font:300 30px/1 var(--k-f);color:var(--k-papel);letter-spacing:-.02em;min-height:32px}\
.cs-intro .t:after,.cs .cur:after{content:'';display:inline-block;width:2px;height:.95em;background:var(--k-ap);margin-left:3px;vertical-align:-2px;animation:csBl 1s steps(1) infinite}\
@keyframes csKin{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:none}}@keyframes csBl{50%{opacity:0}}\
/* portada */\
.cs-hero{position:relative;height:calc(100svh - 70px);min-height:580px;overflow:hidden;background:var(--k-negro);color:var(--k-papel)}\
.cs-hero video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.cs-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,0) 30%,rgba(0,0,0,.2) 55%,rgba(0,0,0,.85))}\
.cs-hero .ks{position:absolute;top:18px;left:18px;z-index:2;display:flex;gap:8px;align-items:center;font:500 13px/1 var(--k-m)}\
.cs-hero .ks .key{height:38px;min-width:0;padding:0 14px;font-size:12px;box-shadow:0 3px 0 #b9b5ab}\
.cs-hero .tx{position:absolute;left:18px;right:18px;bottom:30px;z-index:2}\
.cs-hero h1{font:700 clamp(50px,14.5vw,110px)/.9 var(--k-f)!important;letter-spacing:-.05em!important;margin:0 0 16px!important;color:var(--k-papel)!important;text-transform:none!important}\
.cs-hero h1 span{display:block}.cs-hero h1 .b{color:var(--k-ap)}\
.cs-hero p{font:400 15px/1.5 var(--k-f);margin:0 0 24px;max-width:330px;color:#dcd8cf}\
.cs-hero .bts{display:flex;gap:12px;flex-wrap:wrap}\
.cs-hero .lv{position:absolute;right:16px;top:22px;z-index:2;font:500 10.5px/1 var(--k-m);color:rgba(247,245,240,.8);display:flex;align-items:center;gap:6px}\
.cs-hero .lv i{width:7px;height:7px;border-radius:50%;background:#e44;animation:csBl 1.2s steps(1) infinite}\
/* cinta */\
.cs-cinta{background:var(--k-negro);color:var(--k-papel);overflow:hidden;white-space:nowrap;border-top:1px solid #222}\
.cs-cinta div{display:inline-flex;animation:csCinta 34s linear infinite}\
.cs-cinta span{display:inline-flex;align-items:center;padding:14px 18px;font:500 11.5px/1 var(--k-m)}\
.cs-cinta span:before{content:'⌘';color:var(--k-ap);margin-right:14px}\
@keyframes csCinta{to{transform:translateX(-50%)}}\
/* destacadas */\
.cs-dest{display:flex;gap:16px;overflow-x:auto;padding:24px 18px 6px;scrollbar-width:none}.cs-dest::-webkit-scrollbar{display:none}\
.cs-dest button{flex:none;background:none;border:0;padding:0;display:flex;flex-direction:column;align-items:center;gap:8px;cursor:pointer;color:var(--k-negro)}\
.cs-dest .ar{width:74px;height:74px;border-radius:50%;padding:3px;background:conic-gradient(var(--k-ap),#3c3c3a,var(--k-ap))}\
.cs-dest .ar i{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;border:3px solid var(--k-hueso);background:var(--k-negro);color:var(--k-papel)}\
.cs-dest .ar i .ic{width:26px;height:26px}\
.cs-dest small{font:500 11px/1 var(--k-m)}\
.cs-sv{position:fixed;inset:0;z-index:100001;background:#000;display:none;color:#fff}.cs-sv.on{display:block}\
.cs-sv .md{position:absolute;inset:0}.cs-sv .md img{width:100%;height:100%;object-fit:cover}\
.cs-sv .md:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.5),transparent 22%,transparent 58%,rgba(0,0,0,.8));pointer-events:none}\
.cs-sv .bars{position:absolute;top:10px;left:10px;right:10px;display:flex;gap:4px;z-index:3}.cs-sv .bars i{flex:1;height:2.5px;background:rgba(255,255,255,.3);overflow:hidden}.cs-sv .bars b{display:block;height:100%;background:#fff;width:0}\
.cs-sv .top{position:absolute;top:24px;left:14px;right:8px;display:flex;align-items:center;gap:10px;z-index:3;font:500 12.5px/1 var(--k-m)}\
.cs-sv .top .av{width:32px;height:32px;border-radius:50%;background:#000;border:1px solid #444;display:flex;align-items:center;justify-content:center;font:500 8px/1 var(--k-f)}\
.cs-sv .top button{margin-left:auto;background:none;border:0;color:#fff;padding:8px}\
.cs-sv .tap{position:absolute;top:80px;bottom:150px;width:40%;z-index:2}.cs-sv .tap.l{left:0}.cs-sv .tap.r{right:0}\
.cs-sv .pie{position:absolute;left:18px;right:18px;bottom:30px;z-index:3}\
.cs-sv .pie h4{font:700 40px/1 var(--k-f);letter-spacing:-.04em;margin:0 0 8px}.cs-sv .pie p{font:400 13.5px/1.5 var(--k-f);margin:0 0 18px;opacity:.9}\
.cs-sv .card{position:absolute;inset:0;background:var(--k-negro);display:flex;flex-direction:column;justify-content:center;padding:90px 22px 150px}\
.cs-sv .card .ti{font:500 12px/1 var(--k-m);color:var(--k-ap);margin-bottom:14px}\
.cs-sv .card h5{font:700 44px/.95 var(--k-f);letter-spacing:-.04em;margin:0 0 24px}\
.cs-sv .card ul{margin:0;padding:0;list-style:none}.cs-sv .card li{border-top:1px solid #2a2a2a;padding:14px 0;font:400 14px/1.45 var(--k-f);display:flex;gap:12px}\
.cs-sv .card li b{font-weight:600}.cs-sv .card li .k{flex:none;font:500 11px/1 var(--k-m);background:#222;border:1px solid #333;border-radius:6px;padding:6px 8px;height:fit-content;color:var(--k-ap)}\
/* atajos (categorías como teclas) */\
.cs-teclas{display:grid;grid-template-columns:1fr 1fr;gap:12px}\
.cs-teclas a{position:relative;display:block;aspect-ratio:1/1.08;border-radius:16px;background:var(--k-papel);border:1px solid rgba(0,0,0,.14);box-shadow:0 6px 0 #c4c0b6,0 10px 20px -8px rgba(0,0,0,.3);overflow:hidden;text-decoration:none;color:var(--k-negro);transition:transform .12s,box-shadow .12s}\
.cs-teclas a:active{transform:translateY(5px);box-shadow:0 1px 0 #c4c0b6}\
.cs-teclas img{position:absolute;inset:34px 10px 44px;width:calc(100% - 20px);height:calc(100% - 78px);object-fit:cover;border-radius:10px;background:#e6e2da}\
.cs-teclas .l{position:absolute;left:12px;top:10px;font:700 15px/1 var(--k-m)}\
.cs-teclas .s{position:absolute;right:12px;top:11px;font:500 10px/1 var(--k-m);color:var(--k-gris)}\
.cs-teclas b{position:absolute;left:12px;right:12px;bottom:13px;font:600 14px/1.1 var(--k-f);letter-spacing:-.01em;display:flex;justify-content:space-between;align-items:center}\
.cs-teclas b .ic{width:15px;height:15px}\
/* tarjetas */\
.cs-rail{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -18px;padding:0 18px 8px}.cs-rail::-webkit-scrollbar{display:none}\
.cs-pc{flex:none;width:60vw;max-width:260px;scroll-snap-align:start;text-decoration:none;color:var(--k-negro);display:block}\
.cs-pc .ft{position:relative;display:block;aspect-ratio:4/5;background:#e3dfd6;border-radius:12px;overflow:hidden}\
.cs-pc .ft img{width:100%;height:100%;object-fit:cover}\
.cs-pc .cod{position:absolute;left:8px;top:8px;background:var(--k-papel);border-radius:6px;padding:5px 7px;font:500 10px/1 var(--k-m);box-shadow:0 2px 0 #c4c0b6}\
.cs-pc .nm{display:block;font:600 14px/1.25 var(--k-f);margin:12px 0 6px;letter-spacing:-.01em}\
.cs-pc .pr{display:flex;gap:8px;align-items:baseline;font:500 14px/1 var(--k-m)}.cs-pc .pr s{opacity:.45;font-size:12px}\
.cs-pc .cu{display:block;font:400 11.5px/1.3 var(--k-m);color:var(--k-gris);margin-top:6px}\
.cs-sk{flex:none;width:60vw;max-width:260px;aspect-ratio:4/5;border-radius:12px;background:linear-gradient(90deg,#e3dfd6,#d6d1c7,#e3dfd6);background-size:200% 100%;animation:csSk 1.2s infinite}\
@keyframes csSk{to{background-position:-200% 0}}\
/* dos teclas */\
.cs-dos{background:var(--k-negro);color:var(--k-papel)}\
.cs-dos .vd{position:relative;border-radius:16px;overflow:hidden;aspect-ratio:9/12;margin-bottom:28px;border:1px solid #2a2a2a}\
.cs-dos .vd video{width:100%;height:100%;object-fit:cover}\
.cs-dos h2{margin-bottom:22px}\
.cs-dos .par{display:grid;gap:12px;margin:26px 0}\
.cs-dos .par div{display:flex;gap:16px;align-items:flex-start;padding:16px;border:1px solid #262626;border-radius:14px;background:#141414}\
.cs-dos .par .key{flex:none;height:46px;min-width:74px;font-size:12px}\
.cs-dos .par p{margin:0;font:400 14px/1.5 var(--k-f);color:#cfcbc2}\
.cs-dos .par b{display:block;color:var(--k-papel);font-weight:600;margin-bottom:2px}\
.cs-dos .lead{font:400 15.5px/1.6 var(--k-f);color:#cfcbc2;margin:0}\
/* mix & match */\
.cs-mix .gr{display:grid;grid-template-columns:1.1fr 1fr;gap:10px}\
.cs-mix .gr figure{margin:0;border-radius:14px;overflow:hidden;position:relative;background:#000}\
.cs-mix .gr video,.cs-mix .gr img{width:100%;height:100%;object-fit:cover}\
.cs-mix .gr figure:first-child{grid-row:1/3;aspect-ratio:9/16}\
.cs-mix .cnt{display:flex;gap:10px;margin-top:22px}\
.cs-mix .cnt div{flex:1;border:1px solid var(--k-linea);border-radius:12px;padding:14px}\
.cs-mix .cnt b{display:block;font:700 40px/1 var(--k-f);letter-spacing:-.04em}.cs-mix .cnt span{font:500 11px/1.3 var(--k-m);color:var(--k-gris)}\
/* reels */\
.cs-reels{background:var(--k-grafito);color:var(--k-papel)}\
.cs-rl{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -18px;padding:0 18px}.cs-rl::-webkit-scrollbar{display:none}\
.cs-rl figure{flex:none;width:60vw;max-width:270px;margin:0;scroll-snap-align:start;position:relative;border-radius:14px;overflow:hidden;aspect-ratio:9/16;background:#000;border:1px solid #2c2c2c}\
.cs-rl video{width:100%;height:100%;object-fit:cover}\
.cs-rl figcaption{position:absolute;left:0;right:0;bottom:0;padding:48px 12px 12px;background:linear-gradient(transparent,rgba(0,0,0,.8));font:600 17px/1.15 var(--k-f);letter-spacing:-.01em}\
.cs-rl figcaption small{display:flex;align-items:center;gap:6px;font:500 10px/1 var(--k-m);color:var(--k-ap);margin-bottom:8px}\
.cs-rl figcaption small .ic{width:11px;height:11px}\
/* calces */\
.cs-cal .tabs{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;margin:0 -18px 20px;padding:2px 18px 10px}.cs-cal .tabs::-webkit-scrollbar{display:none}\
.cs-cal .tabs .key{flex:none;height:44px;font-size:12px}\
.cs-cal .tabs .key.on{background:var(--k-negro);color:var(--k-papel);border-color:#000;box-shadow:0 1px 0 #000;transform:translateY(4px)}\
.cs-cal .pn{display:none}.cs-cal .pn.on{display:block;animation:csFade .5s ease}\
@keyframes csFade{from{opacity:0}to{opacity:1}}\
.cs-cal .ph{position:relative;border-radius:16px;overflow:hidden;aspect-ratio:4/5}\
.cs-cal .ph img{width:100%;height:100%;object-fit:cover}\
.cs-cal .ph .lb{position:absolute;left:12px;bottom:12px;right:12px;background:rgba(247,245,240,.94);border-radius:12px;padding:12px 14px;font:400 13px/1.45 var(--k-f)}\
.cs-cal .ph .lb b{display:block;font:500 11px/1 var(--k-m);color:var(--k-gris);margin-bottom:6px}\
.cs-cal .ls{margin-top:12px;border:1px solid var(--k-linea);border-radius:14px;background:var(--k-papel)}\
.cs-cal .ls a{display:flex;gap:12px;align-items:center;padding:10px 12px;border-top:1px solid var(--k-linea);text-decoration:none;color:var(--k-negro)}.cs-cal .ls a:first-child{border-top:0}\
.cs-cal .ls img{width:54px;height:66px;object-fit:cover;border-radius:8px;background:#e3dfd6}\
.cs-cal .ls span{flex:1;min-width:0}.cs-cal .ls b{display:block;font:600 13px/1.3 var(--k-f)}\
.cs-cal .ls span span{font:500 13px/1 var(--k-m);display:block;margin-top:6px}\
/* beneficios */\
.cs-ben{display:grid;grid-template-columns:1fr 1fr;gap:10px}\
.cs-ben div{border-radius:14px;padding:16px;background:var(--k-papel);border:1px solid rgba(0,0,0,.12);box-shadow:0 4px 0 #c4c0b6}\
.cs-ben .ic{width:24px;height:24px;margin-bottom:12px}\
.cs-ben b{display:block;font:700 19px/1.05 var(--k-f);letter-spacing:-.02em;margin-bottom:6px}.cs-ben span{font:400 12px/1.45 var(--k-f);color:#55524b}\
.cs-ben .cod{grid-column:1/3;background:var(--k-ap);border-color:#b97a52;box-shadow:0 4px 0 #b97a52;display:flex;align-items:center;justify-content:space-between;gap:12px}\
.cs-ben .cod b{margin:0}.cs-ben .cod span{color:#3a2618}\
.cs-ben .cod .key{height:42px;font-size:13px;font-weight:700;flex:none}\
/* retiro */\
.cs-ret{background:var(--k-papel)}\
.cs-ret .box{border:1px solid var(--k-linea);border-radius:16px;overflow:hidden}\
.cs-ret .box img{width:100%;aspect-ratio:16/10;object-fit:cover}\
.cs-ret .box div{padding:18px}\
.cs-ret .box h3{font-size:30px;margin-bottom:8px}.cs-ret .box p{margin:0 0 16px;font:400 14px/1.55 var(--k-f);color:#55524b}\
.cs-ret .box .mono{font-size:12px;color:var(--k-gris);display:block;margin-bottom:6px}\
/* ig */\
.cs-ig .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:0 -18px}\
.cs-ig .g3 a{aspect-ratio:4/5;overflow:hidden;display:block}.cs-ig .g3 img{width:100%;height:100%;object-fit:cover}\
.cs-ig .us{display:flex;align-items:center;gap:12px;margin-bottom:20px}\
.cs-ig .us i{width:52px;height:52px;border-radius:50%;background:#000;color:#fff;display:flex;align-items:center;justify-content:center;font:400 9px/1 var(--k-f);flex:none}\
.cs-ig .us b{display:block;font:600 15px/1.2 var(--k-f)}.cs-ig .us span{font:400 12px/1.3 var(--k-m);color:var(--k-gris)}\
.cs-ig .us .key{margin-left:auto;height:42px;font-size:12px;padding:0 14px}\
/* cierre */\
.cs-fin{position:relative;height:88svh;min-height:520px;overflow:hidden;background:#000;color:var(--k-papel);display:flex;align-items:flex-end}\
.cs-fin video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.9}\
.cs-fin .tx{position:relative;z-index:2;padding:0 18px 40px}\
.cs-fin h2{font-size:clamp(44px,13vw,90px);margin-bottom:24px}\
.cs-fin h2 em{font-style:normal;color:var(--k-ap)}\
/* categoría */\
.cs-cat{position:relative;margin:0 0 6px;overflow:hidden;background:var(--k-negro);color:var(--k-papel);height:300px;width:100vw;margin-left:calc(50% - 50vw)}\
.cs-cat img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.75}\
.cs-cat:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 30%,rgba(0,0,0,.8))}\
.cs-cat .tx{position:absolute;left:18px;right:18px;bottom:20px;z-index:2}\
.cs-cat .key{height:40px;font-size:12px;margin-bottom:14px;box-shadow:0 3px 0 #b9b5ab}\
.cs-cat h2{font-size:clamp(46px,14vw,84px);color:var(--k-papel)}\
html body h1.cs-h1{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\
/* ficha */\
.cs-px{padding:54px 18px 20px;background:var(--k-negro);color:var(--k-papel);margin-top:30px}\
.cs-px h2{font-size:clamp(38px,11vw,60px);margin-bottom:22px}\
.cs-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:10px}\
.cs-px .vv figure{margin:0;border-radius:14px;overflow:hidden;aspect-ratio:9/16;background:#000;position:relative;border:1px solid #2a2a2a}\
.cs-px .vv video{width:100%;height:100%;object-fit:cover}\
.cs-px .vv figcaption{position:absolute;left:10px;bottom:10px;font:500 10px/1 var(--k-m);display:flex;gap:6px;align-items:center}\
.cs-px .vv figcaption .ic{width:11px;height:11px;color:var(--k-ap)}\
.cs-px .ff{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:10px}\
.cs-px .ff img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:12px}\
.cs-px .po{margin:34px 0 0;display:grid;gap:10px}\
.cs-px .po>div{display:flex;gap:14px;align-items:flex-start;padding:14px;border:1px solid #262626;border-radius:14px;background:#141414}\
.cs-px .po .k{flex:none;font:500 11px/1 var(--k-m);background:#222;border:1px solid #333;border-radius:6px;padding:7px 8px;color:var(--k-ap)}\
.cs-px .po b{display:block;font:600 14px/1.3 var(--k-f);margin-bottom:3px}.cs-px .po span{font:400 13px/1.5 var(--k-f);color:#bdb9b0}\
.cs-px .ban{position:relative;margin:34px -18px 0;height:500px;overflow:hidden;display:flex;align-items:flex-end}\
.cs-px .ban video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.cs-px .ban:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 40%,rgba(0,0,0,.85))}\
.cs-px .ban>div{position:relative;z-index:2;padding:0 18px 30px}\
.cs-px .ban h3{font-size:40px;margin-bottom:20px}\
.cs-wab{display:flex!important;align-items:center;justify-content:center;gap:10px;height:50px;border-radius:12px;border:1px solid var(--k-negro);color:var(--k-negro)!important;text-decoration:none!important;font:500 12px/1 var(--k-m);margin:12px 0 6px;background:var(--k-papel);box-shadow:0 4px 0 #c4c0b6}\
.cs-wab small{display:block;text-align:center;font:400 11.5px/1.4 var(--k-f);color:var(--k-gris);margin:6px 0 14px}\
/* carrito */\
.cs-tip{margin:14px 0;padding:14px;border-radius:12px;background:var(--k-negro);color:var(--k-papel);display:flex;gap:12px}\
.cs-tip .k{flex:none;font:500 11px/1 var(--k-m);background:#222;border:1px solid #333;border-radius:6px;padding:7px 8px;height:fit-content;color:var(--k-ap)}\
.cs-tip small{display:block;font:500 10px/1 var(--k-m);color:var(--k-ap);margin-bottom:6px}\
.cs-tip p{margin:0;font:400 13px/1.5 var(--k-f)}\
.cs-toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,30px);opacity:0;z-index:100002;background:var(--k-negro);color:var(--k-papel);padding:13px 18px;border-radius:12px;font:500 12px/1 var(--k-m);transition:.35s;pointer-events:none;box-shadow:0 4px 0 #000}.cs-toast.on{opacity:1;transform:translate(-50%,0)}\
.cs-toast b{color:var(--k-ap)}\
/* logo que se escribe */\
html body #logo img.logo-img{display:none!important}\
html body #logo a{text-decoration:none!important;display:inline-flex;flex-direction:column;align-items:center}\
.cs-logo{display:inline-flex;align-items:center;font:300 27px/1 var(--k-f);letter-spacing:-.02em;color:var(--k-negro);white-space:nowrap;min-width:6.4em;justify-content:center}\
.cs-logo .c{display:inline-block;width:2px;height:.95em;background:var(--k-ap);margin-left:2px;animation:csBl 1s steps(1) infinite}\
.cs-logo .tx span{display:inline-block;border-radius:4px;white-space:pre}\
.cs-logo .tx span.k{animation:csTecla .42s cubic-bezier(.3,.7,.3,1)}\
@keyframes csTecla{0%{transform:translateY(-7px) scale(1.18);background:var(--k-papel);box-shadow:0 0 0 3px var(--k-papel),0 0 0 4px rgba(0,0,0,.22),0 6px 0 4px #b9b5ab}45%{transform:translateY(2px) scale(1.06);background:var(--k-papel);box-shadow:0 0 0 3px var(--k-papel),0 0 0 4px rgba(0,0,0,.22),0 1px 0 4px #b9b5ab}100%{transform:none;background:transparent;box-shadow:0 0 0 3px transparent,0 0 0 4px transparent,0 0 0 4px transparent}}\
.cs-logo .tx .sel{background:var(--k-ap);color:var(--k-negro)}\
.cs-tag{display:block;font:400 9.5px/1 var(--k-m);color:var(--k-gris);margin-top:6px;letter-spacing:.02em;min-height:10px;transition:opacity .5s}\
html body .adbar-hidden .cs-tag,html body .compress .cs-tag{display:none}\
/* carrito más completo */\
.cs-cx{margin:16px 0 6px}\
.cs-cx .tt{display:flex;justify-content:space-between;align-items:baseline;margin:16px 0 10px;font:600 15px/1 var(--k-f);letter-spacing:-.01em}\
.cs-cx .tt small{font:500 10px/1 var(--k-m);color:var(--k-gris)}\
.cs-cx .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}\
.cs-cx .gr a{display:block;text-decoration:none;color:var(--k-negro);background:var(--k-papel);border:1px solid rgba(0,0,0,.1);border-radius:10px;overflow:hidden;box-shadow:0 3px 0 #d3cfc5}\
.cs-cx .gr img{width:100%;aspect-ratio:4/5;object-fit:cover;background:#e3dfd6}\
.cs-cx .gr span{display:block;padding:7px 8px 8px}\
.cs-cx .gr b{display:block;font:600 11.5px/1.2 var(--k-f);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\
.cs-cx .gr i{display:block;font:500 11px/1 var(--k-m);font-style:normal;margin-top:4px}\
.cs-cb{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 16px}\
.cs-cb span{display:inline-flex;align-items:center;gap:6px;font:500 10.5px/1 var(--k-m);padding:7px 9px;border-radius:7px;background:var(--k-papel);border:1px solid rgba(0,0,0,.12);box-shadow:0 2px 0 #d3cfc5}\
.cs-cb .ic{width:13px;height:13px}\
.cs-tip{margin:14px 0 0!important}\
/* bloque de precio y medios de pago en la ficha */\
html body.template-product .price-container{display:grid!important;grid-template-columns:1fr 1fr;gap:8px;background:var(--k-papel)!important;border:1px solid rgba(0,0,0,.12);border-radius:16px;padding:18px 16px 16px!important;box-shadow:0 5px 0 #d3cfc5;margin:16px 0 22px!important;text-align:left!important}\
html body.template-product .price-container .js-price-container{grid-column:1/3;grid-row:1;order:0;margin:0 0 6px!important;padding-bottom:14px;border-bottom:1px dashed rgba(0,0,0,.18)}\
html body.template-product .price-container #price_display{font:700 30px/1 var(--k-m)!important;letter-spacing:-.03em;color:var(--k-negro)!important}\
html body.template-product .price-container .js-payment-discount-price-product-container{display:inline-flex!important;align-items:center;gap:5px;margin-top:12px!important;background:var(--k-negro);border-radius:8px;padding:8px 11px;box-shadow:0 3px 0 #000}\
html body.template-product .price-container .js-payment-discount-price-product-container *{color:var(--k-papel)!important;font:500 12px/1 var(--k-m)!important;opacity:1!important}\
html body.template-product .price-container .js-payment-discount-price-product{color:var(--k-ap)!important;font-weight:700!important}\
html body.template-product .price-container .js-product-payments-container{display:contents!important}\
html body.template-product .price-container .js-product-payments-container>*{grid-column:1/3}\
html body.template-product .price-container .js-max-installments-container{grid-column:1!important;grid-row:2}\
html body.template-product .price-container .js-product-discount-container{grid-column:2!important;grid-row:2}\
html body.template-product .price-container .js-free-shipping-minimum-message{grid-row:3}\
html body.template-product .price-container #btn-installments{grid-row:4}\
html body.template-product .price-container .js-max-installments-container,html body.template-product .price-container .js-product-discount-container,html body.template-product .price-container .js-free-shipping-minimum-message{margin:0!important;background:var(--k-hueso);border:1px solid rgba(0,0,0,.1);border-radius:12px;padding:12px!important;font:400 12.5px/1.4 var(--k-f)!important;color:#55524b!important;text-align:left!important}\
html body.template-product .price-container .js-max-installments-container:before,html body.template-product .price-container .js-product-discount-container:before,html body.template-product .price-container .js-free-shipping-minimum-message:before{display:block;font:500 10px/1 var(--k-m);color:var(--k-gris);margin-bottom:8px}\
html body.template-product .price-container .js-max-installments-container:before{content:'// cuotas'}\
html body.template-product .price-container .js-product-discount-container:before{content:'// transferencia'}\
html body.template-product .price-container .js-free-shipping-minimum-message:before{content:'// envío'}\
html body.template-product .price-container .js-max-installments{font:400 12.5px/1.4 var(--k-f)!important;color:#55524b!important}\
html body.template-product .price-container .product-installment-amount{display:inline;font:700 19px/1 var(--k-f)!important;color:var(--k-negro)!important;letter-spacing:-.02em}\
html body.template-product .price-container .product-installment-value{display:block;font:500 13px/1.2 var(--k-m)!important;color:var(--k-negro)!important;margin-top:5px}\
html body.template-product .price-container .js-product-discount-container .text-accent{display:block;font:700 19px/1.05 var(--k-f)!important;color:var(--k-negro)!important;letter-spacing:-.02em;margin-bottom:3px}\
html body.template-product .price-container #btn-installments{grid-column:1/3;order:3;margin-top:2px;display:flex!important;align-items:center;justify-content:center;height:42px;border:1px solid var(--k-negro);border-radius:10px;font:500 11.5px/1 var(--k-m)!important;color:var(--k-negro)!important;text-decoration:none!important;text-transform:lowercase;background:transparent}\
html body.template-product .price-container .js-free-shipping-minimum-message{grid-column:1/3;order:2;display:flex!important;align-items:baseline;justify-content:space-between}\
html body.template-product .price-container .js-free-shipping-minimum-message:before{margin:0!important}\
html body.template-product .text-accent{color:var(--k-negro)!important;font-weight:600!important}\
html body.template-product .price-container .js-free-shipping-minimum-message .text-accent{font:700 17px/1 var(--k-f)!important;color:var(--k-negro)!important;letter-spacing:-.02em}\
html body.template-product .js-product-name{text-align:left}\
html body.template-product [data-store^='page-title']{text-align:left!important}\
/* ===== tienda completa: tema Morelia con la estética control shîft ===== */\
html body .js-head-main,html body .head-main{background:rgba(238,235,228,.95)!important;backdrop-filter:blur(10px);border-bottom:1px solid var(--k-linea)!important}\
html body .section-adbar{background:var(--k-negro)!important}\
html body .section-adbar *{color:var(--k-papel)!important;font-family:var(--k-m)!important;font-size:11px!important;letter-spacing:0!important}\
html body h1:not(.cs *),html body .js-product-name,html body h2:not(.cs *){font-family:var(--k-f)!important;font-weight:700!important;letter-spacing:-.035em!important;text-transform:none!important}\
html body.template-product .js-product-name{font-size:30px!important;line-height:1!important}\
html body .btn-primary,html body .js-addtocart,html body .js-ajax-cart-submit{background:var(--k-negro)!important;border-color:#000!important;color:var(--k-papel)!important;border-radius:12px!important;font-family:var(--k-m)!important;font-weight:500!important;letter-spacing:.02em!important;text-transform:lowercase!important;box-shadow:0 4px 0 #000;height:52px}\
html body .js-addtocart:active{transform:translateY(3px);box-shadow:0 1px 0 #000}\
html body .js-item-product .item-name,html body .item-name{font:600 13.5px/1.25 var(--k-f)!important;letter-spacing:-.01em!important;text-transform:none!important;color:var(--k-negro)!important}\
html body .js-item-product .item-price,html body .item-price{font:500 14px/1 var(--k-m)!important;color:var(--k-negro)!important}\
html body .js-item-product .item-image,html body .item-image{border-radius:12px;overflow:hidden}\
html body .label,html body .item-label,html body [class*=label-shipping],html body [class*=label-offer]{background:var(--k-negro)!important;color:var(--k-papel)!important;border-radius:6px!important;font-family:var(--k-m)!important;font-size:10px!important;letter-spacing:0!important}\
html body select,html body .form-select,html body .form-control,html body input.js-quantity-input{border-radius:10px!important;border-color:rgba(0,0,0,.2)!important;background:var(--k-papel)!important;font-family:var(--k-m)!important}\
html body .breadcrumbs,html body .breadcrumbs a{font:400 11px/1.5 var(--k-m)!important;color:var(--k-gris)!important;text-transform:lowercase}\
html body #modal-cart,html body #modal-cart .modal-content,html body #modal-cart .modal-body{background:var(--k-hueso)!important}\
html body #modal-cart .modal-header{font-family:var(--k-m)!important;text-transform:lowercase}\
html body .js-bar-progress-active,html body [class*=bar-progress-active]{background:var(--k-ap)!important}\
html body [data-store=footer],html body footer{background:var(--k-negro)!important;color:var(--k-papel)!important}\
html body [data-store=footer] *:not(img):not(svg):not(path):not(.nvx-fm *){color:var(--k-papel)!important;border-color:#2a2a2a!important}\
html body [data-store=footer] input{background:transparent!important}\
html body .js-notification-cookie-banner{background:var(--k-negro)!important}\
html body .js-notification-cookie-banner *{color:var(--k-papel)!important}\
html body a.btn-whatsapp{background:var(--k-negro)!important;border-radius:14px!important;box-shadow:0 4px 0 #000,0 10px 24px -8px rgba(0,0,0,.5)!important}\
html body a.btn-whatsapp svg,html body a.btn-whatsapp path{fill:var(--k-papel)!important;color:var(--k-papel)!important}\
html body.template-home .js-home-sections-container>section{display:none!important}\
";
  var st = document.createElement('style'); st.id = 'cs-css'; st.textContent = css; document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function vid(n, extra) { return '<video data-auto muted playsinline loop preload="metadata" poster="' + M + n + '.jpg" ' + (extra || '') + '><source src="' + M + n + '.mp4" type="video/mp4"></video>'; }
  function revelar(root) {
    var els = $$('.rv', root);
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }
  function videosVisibles(root) {
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { var v = e.target; if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }, { threshold: .25 });
    $$('video[data-auto]', root).forEach(function (v) { io.observe(v); });
  }
  function hashTxt(t) { var x = 0; for (var i = 0; i < t.length; i++) x = (x * 31 + t.charCodeAt(i)) >>> 0; return x; }
  function rotar(a, k) { k = k % a.length; return a.slice(k).concat(a.slice(0, k)); }
  // Cursor que escribe un texto
  function escribir(el, txt, vel, fin) {
    var i = 0; el.textContent = '';
    (function paso() { el.textContent = txt.slice(0, ++i); if (i < txt.length) setTimeout(paso, vel); else if (fin) fin(); })();
  }

  // ---------- productos en vivo ----------
  var cache = {};
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html');
      return $$('.js-item-product', doc).map(function (it) {
        var a = $('a[href*="/productos/"]', it), img = $('img', it), v = {};
        try { var vv = JSON.parse(it.getAttribute('data-variants') || '[]'); v = vv.filter(function (x) { return x.available; })[0] || vv[0] || {}; } catch (e) {}
        var ss = img ? (img.getAttribute('data-srcset') || img.getAttribute('srcset') || img.getAttribute('data-src') || img.getAttribute('src') || '') : '';
        var m = ss.match(/(\/\/[^\s,]+?\.(?:webp|jpg|jpeg|png))/);
        var src = m ? 'https:' + m[1].replace(/-\d+-0\.(webp|jpg|jpeg|png)$/, '-640-0.$1') : '';
        var pd = $('.js-price-display', it) || $('[data-store^="product-item-price"] .item-price', it) || $('.item-price', it);
        var pdTxt = pd ? pd.textContent.trim().replace(/,00$/, '') : '';
        var pdNum = pdTxt ? parseFloat(pdTxt.replace(/[^\d,]/g, '').replace(',', '.')) || 0 : 0;
        if (!v.price_number && pdNum) { v.price_number = pdNum; v.price_short = pdTxt; }
        var nm = (a && (a.getAttribute('title') || a.getAttribute('aria-label'))) || (($('.js-item-name, .item-name', it) || {}).textContent || '').trim();
        return { url: a ? a.getAttribute('href').split('?')[0] : '#', nombre: nm, img: src, precio: v.price_number || 0, antes: v.compare_at_price_number || 0,
          precioTxt: (v.price_short || '').replace(/,00$/, ''), antesTxt: (v.compare_at_price_short || '').replace(/,00$/, ''), hay: v.available !== false };
      }).filter(function (p) { return p.img && p.nombre; });
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function off(p) { return p.antes > p.precio && p.precio ? Math.round((1 - p.precio / p.antes) * 100) : 0; }
  function partes(n) { var m = n.match(/^(.*?)\s+([A-Z0-9]{4,})$/i); return m ? [m[1], m[2]] : [n, '']; }
  function nombreLindo(n) { var p = partes(n); return p[0].charAt(0) + p[0].slice(1).toLowerCase(); }
  function tarjeta(p) {
    var pt = partes(p.nombre);
    return '<a class="cs-pc" href="' + p.url + '"><span class="ft"><img loading="lazy" src="' + p.img + '" alt="">' + (pt[1] ? '<span class="cod">' + pt[1] + '</span>' : '') + '</span>' +
      '<span class="nm">' + nombreLindo(p.nombre) + '</span><span class="pr"><b>' + (p.precioTxt || plata(p.precio)) + '</b>' + (off(p) ? '<s>' + p.antesTxt + '</s>' : '') + '</span>' +
      (p.precio ? '<span class="cu">3 cuotas sin interés de ' + plata(p.precio / 3) + '</span>' : '') + '</a>';
  }
  function llenarRail(rail, ruta) {
    rail.innerHTML = '<span class="cs-sk"></span><span class="cs-sk"></span>';
    traer(ruta).then(function (ps) { rail.innerHTML = ps.filter(function (p) { return p.hay; }).slice(0, 12).map(tarjeta).join(''); });
  }
  function mini(cont, ruta, n, filtro) {
    traer(ruta).then(function (ps) {
      ps = ps.filter(function (p) { return p.hay; });
      if (filtro) ps = ps.filter(function (p) { return filtro.test(p.nombre); }).concat(ps.filter(function (p) { return !filtro.test(p.nombre); }));
      cont.innerHTML = ps.slice(0, n).map(function (p) {
        var pt = partes(p.nombre);
        return '<a href="' + p.url + '"><img src="' + p.img + '" alt=""><span><b>' + nombreLindo(p.nombre) + (pt[1] ? ' <span class="mono" style="display:inline;font-size:11px;color:#85827a">' + pt[1] + '</span>' : '') + '</b><span>' + (p.precioTxt || plata(p.precio)) + '</span></span>' + ICO.fl + '</a>';
      }).join('');
    });
  }

  // ---------- destacadas (las de su Instagram: COLABS, Pagos, Retiro, Talles) ----------
  var HIST = [
    { t: 'COLABS', ico: ICO.estrella, url: '/productos/', bt: 'Ver productos', s: [
      { i: 'f01.jpg', p: '@saccaezequiel con el Polo Rayado N7076 Dark Green.' },
      { i: 'f05.jpg', p: '@genascialacomo con la Campera Rompeviento Bitono CS8690.' },
      { i: 'f16.jpg', p: '@saccaezequiel con el Chaleco cargo MJ128 y la Bermuda negra D6152.' },
      { i: 'f15.jpg', p: 'All black, sin esfuerzo. Remera Oversize 6R7050.' }] },
    { t: 'Pagos', ico: ICO.tarjeta, url: '/como-comprar/', bt: 'Cómo comprar', s: [{ card: ['pagos', 'Pagá como quieras', [
      ['tarjeta', '<b>3 cuotas sin interés</b> con tarjetas de crédito y débito.'],
      ['transf', '<b>10% OFF</b> pagando con transferencia bancaria.'],
      ['mp', 'También podés pagar desde tu cuenta de <b>Mercado Pago</b> eligiendo Transferencia.'],
      ['code', '<b>10% OFF en tu primera compra</b> con el código BIENVENIDO10.']]] }] },
    { t: 'Retiro', ico: ICO.pin, url: '/como-comprar/', bt: 'Más info', s: [{ card: ['retiro', 'Retirá sin cargo', [
      ['dir', '<b>Tres Arroyos 3415</b>, Floresta, CABA.'],
      ['hora', 'De <b>lunes a viernes de 10 a 16 h</b>, cuando te avisemos que tu pedido está listo.'],
      ['envío', 'O te lo mandamos a todo el país con Correo Argentino o Andreani. <b>Gratis desde $59.000</b>.']]] }] },
    { t: 'Talles', ico: ICO.regla, url: '/productos/', bt: 'Ver productos', s: [{ card: ['talles', 'Encontrá tu talle', [
      ['cm', 'Cada producto tiene su <b>tabla de medidas en cm</b>.'],
      ['tip', 'Medí en plano una prenda tuya que te quede bien y comparala con la tabla.'],
      ['wa', '¿Dudas? Escribinos tu <b>altura, peso y el talle que usás</b> y te recomendamos el tuyo.'],
      ['30d', 'Tenés <b>30 días</b> para cambiar talle o color.']]] }] }
  ];
  var sv, svI = 0, svJ = 0, svT;
  function abrir(i) {
    if (!sv) {
      sv = h('<div class="cs cs-sv"><div class="md"></div><div class="bars"></div><div class="top"><span class="av">c·s</span><span>ctrlshift_ar <span style="opacity:.6"></span></span><button aria-label="Cerrar">' + ICO.x + '</button></div><span class="tap l"></span><span class="tap r"></span><div class="pie"></div></div>');
      body.appendChild(sv);
      $('.top button', sv).onclick = cerrar;
      $('.tap.l', sv).onclick = function () { paso(-1); };
      $('.tap.r', sv).onclick = function () { paso(1); };
    }
    svI = i; svJ = 0; sv.classList.add('on'); document.documentElement.style.overflow = 'hidden'; mostrar();
  }
  function cerrar() { clearTimeout(svT); sv.classList.remove('on'); document.documentElement.style.overflow = ''; }
  function paso(d) {
    svJ += d; if (svJ < 0) svJ = 0;
    if (svJ >= HIST[svI].s.length) { if (svI < HIST.length - 1) { svI++; svJ = 0; } else return cerrar(); }
    mostrar();
  }
  function mostrar() {
    clearTimeout(svT);
    var g = HIST[svI], s = g.s[svJ];
    $('.top span span', sv).textContent = '· ' + g.t;
    $('.bars', sv).innerHTML = g.s.map(function (_, k) { return '<i><b style="width:' + (k < svJ ? '100%' : '0') + '"></b></i>'; }).join('');
    if (s.card) {
      $('.md', sv).innerHTML = '<div class="card"><div class="ti">~/' + s.card[0] + '</div><h5>' + s.card[1] + '</h5><ul>' + s.card[2].map(function (l) { return '<li><span class="k">' + l[0] + '</span><span>' + l[1] + '</span></li>'; }).join('') + '</ul></div>';
      $('.pie', sv).innerHTML = '<a class="key" href="' + g.url + '">' + g.bt + ' ' + ICO.enter + '</a>';
    } else {
      $('.md', sv).innerHTML = '<img src="' + M + s.i + '" alt="">';
      $('.pie', sv).innerHTML = '<h4>' + g.t + '</h4><p>' + s.p + '</p><a class="key" href="' + g.url + '">' + g.bt + ' ' + ICO.enter + '</a>';
    }
    var bar = $$('.bars i b', sv)[svJ], dur = s.card ? 7000 : 5000;
    bar.style.transition = 'width ' + dur + 'ms linear';
    requestAnimationFrame(function () { requestAnimationFrame(function () { bar.style.width = '100%'; }); });
    svT = setTimeout(function () { paso(1); }, dur);
  }

  // ---------- portada ----------
  var TECLAS = [['R', 'Remeras', '/remeras/'], ['P', 'Polos', '/polos/'], ['S', 'Sobrecamisas', '/sobrecamisas/'], ['C', 'Camperas y chalecos', '/camperas-y-chalecos/'],
    ['B', 'Bermudas y shorts', '/bermudas-y-shorts/'], ['J', 'Jeans', '/jeans/'], ['W', 'Pantalones', '/pantalones/'], ['K', 'Sets', '/sets/']];
  var CALCES = [
    ['Wide', 'f21.jpg', 'Pantalón wide fit CK3666', 'Pinzas, caída amplia y cinturón incluido.', '/pantalones/', /CK3666|pantal/i],
    ['Bermuda', 'f13.jpg', 'Bermuda D6157 · light blue', 'Denim lavado claro, calce amplio y largo bajo la rodilla.', '/bermudas-y-shorts/', /D6157|bermuda/i],
    ['Polo', 'f01.jpg', 'Polo rayado N7076', 'Modo street: polo rayado con bermuda de jean.', '/polos/', /N7076|polo/i],
    ['Campera', 'f05.jpg', 'Campera rompeviento bitono CS8690', 'Abierta o cerrada.', '/camperas-y-chalecos/', /CS8690|campera/i]
  ];
  var REELS = [['v05', 'Nueve remeras para este verano'], ['v06', 'Rayas en dos tonos'], ['v07', 'Prospect Theory · Polo N7062'], ['v08', '@agustin_cuzen29 apretó ctrl + shift'], ['v09', 'Wide, carrot o regular'], ['v10', 'Detrás de cámara de la primera colección']];

  function portada() {
    var cont = $('.js-home-sections-container');
    if (!cont || $('.cs-home')) return;
    var cinta = ['Envío gratis desde $59.000', '3 cuotas sin interés', '10% OFF con transferencia', 'Cambios hasta 30 días', '10% OFF primera compra · BIENVENIDO10', 'Retiro sin cargo en Floresta, CABA'];
    var c2 = cinta.concat(cinta).map(function (t) { return '<span>' + t + '</span>'; }).join('');
    var nodo = h('<div class="cs cs-home">' +
      '<section class="cs-hero">' + vid('v02', 'autoplay') +
        '<div class="ks"><span class="key">ctrl</span>+<span class="key">shift</span></div><span class="lv"><i></i>rec · street</span>' +
        '<div class="tx"><div class="eb" style="color:#cfcbc2">new collection</div>' +
        '<h1><span>Control your style.</span><span class="b cur">Shift your day.</span></h1>' +
        '<p>Ropa de hombre sporty-casual: cómoda, fácil de combinar y pensada para durar. Hecha en Buenos Aires.</p>' +
        '<div class="bts"><a class="key ap" href="/productos/"><small>enter</small>Ver productos ' + ICO.enter + '</a><a class="key" href="/nuestra-historia/">Nuestra historia</a></div></div>' +
      '</section>' +
      '<div class="cs-cinta"><div>' + c2 + '</div></div>' +
      '<div class="cs-dest">' + HIST.map(function (g, i) { return '<button data-h="' + i + '"><span class="ar"><i>' + g.ico + '</i></span><small>' + g.t + '</small></button>'; }).join('') + '</div>' +
      '<section class="sec" style="padding-top:40px"><div class="rv"><div class="eb">atajos</div><h2>Elegí<br>tu tecla.</h2></div><div style="height:26px"></div>' +
        '<div class="cs-teclas rv">' + TECLAS.map(function (t) { return '<a href="' + t[2] + '" data-r="' + t[2] + '"><span class="l">' + t[0] + '</span><span class="s">ctrl+⇧+' + t[0].toLowerCase() + '</span><img alt="" loading="lazy"><b>' + t[1] + ' ' + ICO.fl + '</b></a>'; }).join('') + '</div></section>' +
      '<section class="sec" style="padding-top:10px"><div class="hd rv"><div><div class="eb">ls ./productos</div><h2>Lo nuevo</h2></div><a href="/productos/">ver todo</a></div><div class="cs-rail rv" data-rail="/productos/"></div></section>' +
      '<section class="sec cs-dos"><div class="vd rv">' + vid('v03') + '</div>' +
        '<div class="rv"><div class="eb">nuestra historia</div><h2>Dos teclas.<br>Una idea.</h2>' +
        '<p class="lead">En cualquier teclado, Control y Shift están siempre ahí, juntas, listas para cambiar lo que hacés con un solo gesto. De esa imagen nació nuestro nombre.</p></div>' +
        '<div class="par rv"><div><span class="key">ctrl</span><p><b>Control</b>Es elegir cómo te vestís, sin seguir reglas ajenas.</p></div><div><span class="key">shift</span><p><b>Shift</b>Es pasar del trabajo a la salida, del día a la noche, sin cambiarte de pies a cabeza.</p></div></div>' +
        '<a class="key rv" href="/nuestra-historia/">Leer la historia ' + ICO.enter + '</a></section>' +
      '<section class="sec cs-mix"><div class="rv"><div class="eb">mix & match</div><h2>8 looks.<br>0 repetidos.</h2></div><div style="height:24px"></div>' +
        '<div class="gr rv"><figure>' + vid('v04') + '</figure><figure><img src="' + M + 'f24.jpg" alt="" loading="lazy"></figure><figure><img src="' + M + 'f13.jpg" alt="" loading="lazy"></figure></div>' +
        '<div class="cnt rv"><div><b>8</b><span>looks con las mismas prendas</span></div><div><b>0</b><span>repetidos</span></div><div><b>1</b><span>idea: combinar fácil</span></div></div></section>' +
      '<section class="sec cs-reels"><div class="hd rv"><div><div class="eb">@ctrlshift_ar</div><h2>Reels</h2></div><a href="' + IG + '" target="_blank" rel="noopener">instagram</a></div>' +
        '<div class="cs-rl">' + REELS.map(function (r) { return '<figure>' + vid(r[0]) + '<figcaption><small>' + ICO.play + 'play</small>' + r[1] + '</figcaption></figure>'; }).join('') + '</div></section>' +
      '<section class="sec cs-cal"><div class="rv"><div class="eb">encontrá tu calce</div><h2>Shop<br>the look.</h2></div><div style="height:22px"></div>' +
        '<div class="tabs rv">' + CALCES.map(function (l, i) { return '<button class="key' + (i ? '' : ' on') + '" data-t="' + i + '">' + l[0] + '</button>'; }).join('') + '</div>' +
        CALCES.map(function (l, i) { return '<div class="pn' + (i ? '' : ' on') + '" data-p="' + i + '"><div class="ph"><img src="' + M + l[1] + '" alt="" loading="lazy"><div class="lb"><b>' + l[2] + '</b>' + l[3] + '</div></div><div class="ls" data-m="' + l[4] + '" data-i="' + i + '"></div></div>'; }).join('') +
      '</section>' +
      '<section class="sec" style="padding-top:10px"><div class="rv"><div class="eb">cómo comprar</div><h2>Simple.</h2></div><div style="height:22px"></div><div class="cs-ben rv">' +
        '<div>' + ICO.camion + '<b>Envío gratis</b><span>A todo el país desde $59.000, con Correo Argentino o Andreani.</span></div>' +
        '<div>' + ICO.tarjeta + '<b>3 cuotas sin interés</b><span>Con tarjetas de crédito y débito.</span></div>' +
        '<div>' + ICO.banco + '<b>10% OFF</b><span>Pagando con transferencia.</span></div>' +
        '<div>' + ICO.cambio + '<b>30 días</b><span>Para cambiar talle o color.</span></div>' +
        '<div class="cod"><div><b>10% OFF en tu primera compra</b><span>Usá el código al pagar.</span></div><span class="key">BIENVENIDO10</span></div>' +
      '</div></section>' +
      '<section class="sec cs-ret"><div class="box rv"><img src="' + M + 'f22.jpg" alt="" loading="lazy" style="object-position:50% 30%"><div><span class="mono">~/retiro</span><h3>Retirá sin cargo en Floresta.</h3><p>Tres Arroyos 3415, CABA. De lunes a viernes de 10 a 16 h, cuando te avisemos que tu pedido está listo. Los cambios ahí también son sin cargo.</p>' +
        '<a class="key os" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Tres Arroyos 3415, Floresta, CABA') + '" target="_blank" rel="noopener">Cómo llego ' + ICO.enter + '</a></div></div></section>' +
      '<section class="sec cs-ig"><div class="us rv"><i>control shîft</i><div><b>@ctrlshift_ar</b><span>streetwear · buenos aires</span></div><a class="key os" href="' + IG + '" target="_blank" rel="noopener">' + ICO.ig + ' Seguir</a></div>' +
        '<div class="g3 rv">' + ['f04', 'f07', 'f08', 'f02', 'f18', 'f09', 'f11', 'f19', 'f20'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener"><img loading="lazy" src="' + M + f + '.jpg" alt=""></a>'; }).join('') + '</div></section>' +
      '<section class="cs-fin">' + vid('v01') + '<div class="tx rv"><div class="eb" style="color:#cfcbc2">control shîft</div><h2>Control your style.<br><em>Shift your day.</em></h2><a class="key ap" href="/productos/"><small>enter</small>Ver la colección ' + ICO.enter + '</a></div></section>' +
    '</div>');
    cont.insertBefore(nodo, cont.firstChild);
    $$('.cs-dest button', nodo).forEach(function (b) { b.onclick = function () { abrir(+b.getAttribute('data-h')); }; });
    $$('.cs-teclas a', nodo).forEach(function (a) { traer(a.getAttribute('data-r')).then(function (ps) { var p = ps.filter(function (x) { return x.hay; })[0] || ps[0]; if (p) $('img', a).src = p.img; }); });
    $$('[data-rail]', nodo).forEach(function (r) { llenarRail(r, r.getAttribute('data-rail')); });
    $$('.cs-cal .tabs button', nodo).forEach(function (b) {
      b.onclick = function () {
        $$('.cs-cal .tabs button', nodo).forEach(function (x) { x.classList.toggle('on', x === b); });
        $$('.cs-cal .pn', nodo).forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-p') === b.getAttribute('data-t')); });
      };
    });
    $$('.cs-cal .ls', nodo).forEach(function (c) { mini(c, c.getAttribute('data-m'), 3, CALCES[+c.getAttribute('data-i')][5]); });
    revelar(nodo); videosVisibles(nodo);
  }

  // ---------- categorías ----------
  var BAN = [[/remera/, 'f07.jpg', 'R'], [/polo/, 'f01.jpg', 'P'], [/sobrecamisa/, 'f22.jpg', 'S'], [/campera|chaleco/, 'f05.jpg', 'C'], [/bermuda|short/, 'f13.jpg', 'B'], [/jean/, 'f14.jpg', 'J'], [/pantalon/, 'f20.jpg', 'W'], [/set/, 'f15.jpg', 'K']];
  function categoria() {
    if ($('.cs-cat')) return;
    var h1 = $('h1'); if (!h1) return;
    var p = location.pathname.toLowerCase(), b = ['', 'f10.jpg', 'A'];
    for (var i = 0; i < BAN.length; i++) if (BAN[i][0].test(p)) { b = BAN[i]; break; }
    var ban = h('<section class="cs cs-cat"><img src="' + M + b[1] + '" alt=""><div class="tx"><span class="key">ctrl + ⇧ + ' + b[2].toLowerCase() + '</span><h2>' + h1.textContent.trim() + '</h2></div></section>');
    var ref = h1;
    while (ref.parentElement && ref.parentElement !== body && !ref.parentElement.querySelector('.js-item-product')) ref = ref.parentElement;
    ref.parentNode.insertBefore(ban, ref);
    h1.classList.add('cs-h1');
  }

  // ---------- ficha ----------
  var MAT = [
    [/polo/i, ['v07', 'v08'], ['f01', 'f02', 'f03'], 'Polo'],
    [/remera/i, ['v05', 'v06'], ['f07', 'f15', 'f10'], 'Remera'],
    [/campera|chaleco/i, ['v02', 'v01'], ['f05', 'f16', 'f08'], 'Campera'],
    [/sobrecamisa/i, ['v10', 'v09'], ['f22', 'f21', 'f12'], 'Sobrecamisa'],
    [/bermuda|short/i, ['v04', 'v08'], ['f13', 'f14', 'f17'], 'Bermuda'],
    [/jean|pantal/i, ['v09', 'v02'], ['f20', 'f21', 'f14'], 'Calce'],
    [/./, ['v04', 'v10'], ['f15', 'f04', 'f19'], 'Look']
  ];
  function ficha() {
    var nm = $('.js-product-name') || $('h1');
    if (!nm || $('.cs-px')) return;
    var nombre = nm.textContent.trim(), k = hashTxt(nombre), m;
    for (var i = 0; i < MAT.length; i++) if (MAT[i][0].test(nombre)) { m = MAT[i]; break; }
    var add = $('.js-addtocart');
    if (add && !$('.cs-wab')) {
      var pie = add.closest('form') || add.parentNode;
      pie.insertAdjacentElement('afterend', h('<div class="cs"><a class="cs-wab" href="' + wa('Hola control shift! Quiero consultar el talle de: ' + nombre + '. Mido __ cm, peso __ kg y uso talle __') + '" target="_blank" rel="noopener">' + ICO.wa + ' ¿Qué talle me va?</a><small style="display:block;text-align:center;font:400 11.5px/1.4 Space Grotesk,sans-serif;color:#85827a;margin:6px 0 14px">Pasanos tu altura, peso y el talle que usás y te recomendamos el tuyo.</small></div>'));
    }
    var vs = rotar(m[1], k), fs = rotar(m[2], k);
    var resto = ['v01', 'v03', 'v04', 'v05', 'v06', 'v07', 'v08', 'v09'].filter(function (v) { return vs.indexOf(v) < 0; });
    var vb = resto[k % resto.length];
    var bloque = h('<section class="cs cs-px">' +
      '<div class="eb rv">así se lleva</div><h2 class="rv">' + m[3] + ' en<br>movimiento.</h2>' +
      '<div class="vv rv">' + vs.map(function (v) { return '<figure>' + vid(v) + '<figcaption>' + ICO.play + '@ctrlshift_ar</figcaption></figure>'; }).join('') + '</div>' +
      '<div class="ff rv">' + fs.map(function (f) { return '<img loading="lazy" src="' + M + f + '.jpg" alt="">'; }).join('') + '</div>' +
      '<div class="po rv">' +
        '<div><span class="k">30d</span><div><b>Cambios hasta 30 días</b><span>Talle o color, sin uso y con etiquetas. En Floresta es sin cargo.</span></div></div>' +
        '<div><span class="k">envío</span><div><b>Envío gratis desde $59.000</b><span>A todo el país con Correo Argentino o Andreani.</span></div></div>' +
        '<div><span class="k">pago</span><div><b>3 cuotas sin interés</b><span>O 10% OFF pagando con transferencia.</span></div></div>' +
        '<div><span class="k">1ra</span><div><b>10% OFF en tu primera compra</b><span>Con el código BIENVENIDO10.</span></div></div>' +
      '</div>' +
      '<div class="ban">' + vid(vb) + '<div><h3>Control your style.<br>Shift your day.</h3><a class="key ap" href="/productos/">Seguir comprando ' + ICO.enter + '</a></div></div>' +
    '</section>');
    var ref = $('[data-store="related-products"]');
    var sec = ref && (ref.closest('section') || ref);
    if (sec && sec.parentNode) sec.parentNode.insertBefore(bloque, sec); else { var f = $('[data-store=footer]') || $('footer'); f.parentNode.insertBefore(bloque, f); }
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  var TIPS = [
    [/polo/i, 'Polo con bermuda de jean clara y zapatillas blancas: el look más fácil del verano.'],
    [/remera/i, 'Remera oversize con pantalón wide: el combo que no falla. Sumale una sobrecamisa abierta para la noche.'],
    [/campera|chaleco/i, 'Campera o chaleco encima de una remera lisa: abierta o cerrada, cambia todo el look.'],
    [/sobrecamisa/i, 'Sobrecamisa abierta sobre remera lisa: pasás del día a la noche sin cambiarte.'],
    [/bermuda|short/i, 'Bermuda amplia con remera oversize y medias blancas: streetwear sin pensarlo.'],
    [/jean|pantal/i, 'Wide, carrot o regular: combiná el calce del pantalón con una remera de calce relajado.'],
    [/./, 'Sets que se usan juntos o por separado: con dos prendas armás varios looks distintos.']
  ];
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent, 10) || 0 : 0; }
  function tip() {
    var modal = $('#modal-cart'); if (!modal) return;
    var lista = $('.js-ajax-cart-list', modal), viejo = $('.cs-tip', modal);
    if (!lista || !cantidad()) { if (viejo) viejo.remove(); var c0 = $('.cs-cx', modal); if (c0) c0.remove(); return; }
    var txt = lista.textContent, t;
    for (var i = 0; i < TIPS.length; i++) if (TIPS[i][0].test(txt)) { t = TIPS[i][1]; break; }
    if (viejo && viejo.getAttribute('data-t') === t) return;
    if (viejo) viejo.remove();
    var cx0 = $('.cs-cx', modal); if (cx0) cx0.remove();
    var el = h('<div class="cs cs-tip"><span class="k">tip</span><div><small>// combinalo así</small><p>' + t + '</p></div></div>');
    el.setAttribute('data-t', t);
    lista.insertAdjacentElement('afterend', el);
    // completá el look: 3 prendas de la categoría que combina con lo que lleva
    var ruta = '/polos/';
    for (var j = 0; j < COMP.length; j++) if (COMP[j][0].test(txt)) { ruta = COMP[j][1]; break; }
    var cx = h('<div class="cs cs-cx"><div class="tt">Completá el look <small>ctrl + c · ctrl + v</small></div><div class="gr"></div></div>');
    el.insertAdjacentElement('afterend', cx);
    traer(ruta).then(function (ps) {
      var txtU = txt.toUpperCase();
      ps = ps.filter(function (p) { return p.hay && txtU.indexOf(p.nombre.toUpperCase()) < 0; }).slice(0, 3);
      if (!ps.length) return cx.remove();
      $('.gr', cx).innerHTML = ps.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><span><b>' + nombreLindo(p.nombre) + ' ' + partes(p.nombre)[1] + '</b><i>' + (p.precioTxt || plata(p.precio)) + '</i></span></a>'; }).join('');
    });
    // beneficios cortos arriba del total
    if (!$('.cs-cb', modal)) {
      var tot = $('.cart-totals-container', modal) || $('[data-store="cart-subtotal"]', modal);
      if (tot) tot.parentNode.insertBefore(h('<div class="cs cs-cb"><span>' + ICO.tarjeta + '3 cuotas sin interés</span><span>' + ICO.banco + '10% OFF transferencia</span><span>' + ICO.cambio + 'Cambios 30 días</span></div>'), tot);
    }
  }
  var COMP = [[/polo/i, '/bermudas-y-shorts/'], [/remera/i, '/pantalones/'], [/campera|chaleco/i, '/remeras/'], [/sobrecamisa/i, '/remeras/'], [/bermuda|short/i, '/polos/'], [/jean|pantal/i, '/remeras/'], [/set/i, '/polos/']];
  function carrito() {
    if ($('.cs-toast')) return;
    var toast = h('<div class="cs cs-toast"><b>ctrl + s</b> · agregado al carrito</div>');
    body.appendChild(toast);
    var w = $('.js-cart-widget-amount');
    if (w && 'MutationObserver' in window) {
      var antes = cantidad();
      new MutationObserver(function () {
        var n = cantidad();
        if (n > antes) { toast.classList.add('on'); setTimeout(function () { toast.classList.remove('on'); }, 1800); }
        antes = n; setTimeout(tip, 600);
      }).observe(w, { childList: true, characterData: true, subtree: true });
    }
    tip();
    setInterval(function () { var m = $('#modal-cart'); if (m && m.offsetParent !== null) tip(); }, 1500);
  }

  // ---------- comunes ----------
  function intro() {
    if (T !== 'home' || sessionStorage.getItem('csIntro')) return;
    sessionStorage.setItem('csIntro', '1');
    var el = h('<div class="cs cs-intro"><div class="ks"><span class="key">ctrl</span><span class="key">shift</span></div><div class="t"></div></div>');
    body.appendChild(el);
    var ks = $$('.key', el);
    setTimeout(function () { ks[0].classList.add('down'); }, 650);
    setTimeout(function () { ks[1].classList.add('down'); }, 850);
    setTimeout(function () { escribir($('.t', el), 'control shîft', 55); }, 1000);
    setTimeout(function () { el.classList.add('fuera'); setTimeout(function () { el.remove(); }, 800); }, 2500);
  }
  function logo() {
    var a = $('#logo a'); if (!a || $('.cs-logo')) return;
    var lg = h('<span class="cs-logo"><span class="tx"></span><span class="c"></span></span>'), tag = h('<span class="cs-tag"></span>');
    a.appendChild(lg); a.appendChild(tag);
    var tx = $('.tx', lg), NOMBRE = 'control shîft', TAG = 'control your style and shift your day';
    // cada letra entra como una tecla que se aprieta y se suelta
    function tecla(ch) { var sp = document.createElement('span'); sp.textContent = ch; if (ch !== ' ') sp.className = 'k'; tx.appendChild(sp); }
    function tipear(desde, vel, fin) { var i = desde; (function p() { tecla(NOMBRE.charAt(i++)); if (i < NOMBRE.length) setTimeout(p, vel + Math.random() * 70); else if (fin) fin(); })(); }
    var esperar = T === 'home' && !sessionStorage.getItem('csLogo') ? 2600 : 250;
    sessionStorage.setItem('csLogo', '1');
    setTimeout(function () {
      tipear(0, 110, function () {
        var j = 0; (function p() { tag.textContent = TAG.slice(0, ++j); if (j < TAG.length) setTimeout(p, 22); })();
        // cada tanto: selecciona "shîft" y lo vuelve a tipear, como en sus reels
        setInterval(function () {
          if (document.hidden) return;
          var ls = $$('span', tx).slice(8);
          ls.forEach(function (x) { x.className = 'sel'; });
          setTimeout(function () { ls.forEach(function (x) { tx.removeChild(x); }); tipear(8, 130); }, 700);
        }, 14000);
      });
    }, esperar);
  }
  function firma() {
    if (window.__nvxFirma || $('script[src*="nevux.ar/firma.js"]')) return;
    var sc = document.createElement('script'); sc.src = 'https://nevux.ar/firma.js'; sc.defer = true; document.head.appendChild(sc);
  }
  function waTema() {
    var b = $('a.btn-whatsapp');
    if (b && T === 'product') { var n = $('.js-product-name'); if (n) b.href = wa('Hola control shift! Quiero consultar por: ' + n.textContent.trim()); }
  }

  function iniciar() {
    intro();
    if (T === 'home') portada();
    if (T === 'category' || T === 'search') categoria();
    if (T === 'product') ficha();
    logo(); carrito(); waTema(); firma();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
