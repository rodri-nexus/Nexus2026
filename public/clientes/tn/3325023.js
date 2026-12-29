/* Nevux · Envases y Gatillos (envasesplasticosygatillos.mitiendanube.com · Tiendanube, plantilla Trend)
   Estilo "Mesa de armado": crema, durazno y el rojo y amarillo del logo. La tienda funciona como catálogo
   (precios a consultar), así que el carrito es una lista de pedido que se manda por WhatsApp.
   Videos y fotos de @envasesplasticosygatillos; productos y líneas de la propia tienda. */
(function () {
  if (window.__nvxEyG) return;
  window.__nvxEyG = 1;

  var M = 'https://nevux.ar/clientes/envasesygatillos/';
  var WA = '5491123991545';
  var IG = 'https://www.instagram.com/envasesplasticosygatillos/';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    wa: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>',
    lista: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    mas: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>',
    ok: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 12 5 5 9-10"/></svg>',
    camion: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 6h11v10H2zM13 10h4l4 3v3h-8z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    reloj: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    caja: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zM3 7.5l9 4.5 9-4.5M12 12v9"/></svg>',
    flecha: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Young+Serif&family=Outfit:wght@400;500;600;700;800&display=swap');\
:root{--g-cr:#FBF4EC;--g-du:#F1D9C4;--g-ar:#E6C3A5;--g-ro:#C62828;--g-am:#F2B705;--g-ti:#2B1D16;--g-mu:#7d6b5f;--g-li:rgba(43,29,22,.12);--g-se:'Young Serif',Georgia,serif;--g-s:'Outfit',sans-serif}\
.eg,.eg *{box-sizing:border-box}\
.eg{font-family:var(--g-s);color:var(--g-ti);-webkit-font-smoothing:antialiased}\
.eg img,.eg video{display:block;max-width:100%}\
.eg figure{margin:0}\
.eg video{width:100%;height:100%;object-fit:cover;background:#e9d6c4}\
.eg a{color:inherit;text-decoration:none}\
.eg .ey{display:inline-flex;align-items:center;gap:8px;font:700 11px/1 var(--g-s);letter-spacing:.2em;text-transform:uppercase;color:var(--g-ro)}\
.eg .ey i{width:18px;height:10px;border-radius:0 0 9px 9px;background:var(--g-am);display:inline-block}\
.eg h1,.eg h2,.eg h3{text-transform:none!important}\
.eg h2{font:400 clamp(34px,9.5vw,64px)/1.02 var(--g-se);margin:12px 0 0;letter-spacing:-.01em}\
.eg h2 em{font-style:normal;color:var(--g-ro)}\
.eg p.ld{font:400 15.5px/1.6 var(--g-s);color:var(--g-mu);margin:12px 0 0;max-width:560px}\
.eg .bt{display:inline-flex;align-items:center;justify-content:center;gap:9px;height:52px;padding:0 24px;border-radius:999px;font:700 13px/1 var(--g-s);letter-spacing:.04em;border:0;cursor:pointer;transition:transform .2s}\
.eg .bt:active{transform:scale(.97)}\
.eg .bt.ro{background:var(--g-ro);color:#fff}\
.eg .bt.ti{background:var(--g-ti);color:var(--g-cr)}\
.eg .bt.cr{background:var(--g-cr);color:var(--g-ti)}\
.eg .bt.wa{background:#1f8f4e;color:#fff}\
.eg .bt.li{background:transparent;color:var(--g-ti);box-shadow:inset 0 0 0 1.5px var(--g-ti)}\
.eg .rv{opacity:0;transform:translateY(24px);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1)}\
.eg .rv.in{opacity:1;transform:none}\
.eg-home{background:var(--g-cr);overflow:hidden}\
.eg-home section{padding:68px 20px}\
.eg-in{max-width:1160px;margin:0 auto}\
.eg-du{background:var(--g-du)}\
.eg-ti{background:var(--g-ti);color:var(--g-cr)}\
.eg-ti p.ld{color:rgba(251,244,236,.72)}\
.eg-ti h2 em{color:var(--g-am)}\
.eg-hero{padding:14px 14px 0!important}\
.eg-hero .cj{position:relative;border-radius:28px;overflow:hidden;height:calc(100svh - 150px);min-height:540px;max-height:860px;color:#fff}\
.eg-hero video{position:absolute;inset:0}\
.eg-hero video{object-position:50% 0}\
.eg-hero .cj:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(43,29,22,.1),rgba(43,29,22,0) 30%,rgba(43,29,22,.88) 62%,rgba(43,29,22,.96))}\
.eg-hero .tx{position:absolute;left:20px;right:20px;bottom:24px;z-index:2}\
.eg-hero .sl{display:inline-flex;align-items:center;gap:8px;background:rgba(251,244,236,.95);color:var(--g-ti);padding:8px 12px 8px 8px;border-radius:999px;font:600 12px/1 var(--g-s)}\
.eg-hero .sl b{background:var(--g-ro);color:#fff;border-radius:999px;padding:5px 8px;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase}\
.eg-hero h1{font:400 clamp(44px,12.5vw,96px)/.98 var(--g-se);margin:16px 0 0;letter-spacing:-.015em}\
.eg-hero h1 em{font-style:normal;color:var(--g-am)}\
.eg-hero p{font:400 15px/1.5 var(--g-s);margin:12px 0 18px;max-width:420px;color:rgba(255,255,255,.88)}\
.eg-hero .bts{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:460px}\
.eg-ru{display:flex;gap:8px;overflow-x:auto;padding:16px 6px 4px;scrollbar-width:none}\
.eg-ru::-webkit-scrollbar{display:none}\
.eg-ru span{flex:none;font:600 12.5px/1 var(--g-s);padding:11px 15px;border-radius:999px;background:var(--g-du);color:var(--g-ti)}\
.eg-ru span:nth-child(3n+1){background:var(--g-am)}\
.eg-ar .tabs{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:24px}\
.eg-ar .tabs button{display:flex;align-items:center;gap:10px;padding:12px;border-radius:18px;border:0;background:#fff;color:var(--g-ti);font:700 14px/1.15 var(--g-s);text-align:left;cursor:pointer;box-shadow:0 1px 0 var(--g-li)}\
.eg-ar .tabs button i{font-style:normal;font-size:22px;width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:var(--g-du);flex:none}\
.eg-ar .tabs button.on{background:var(--g-ti);color:var(--g-cr)}\
.eg-ar .tabs button.on i{background:var(--g-am)}\
.eg-ar .pn{display:grid;grid-template-columns:1fr;gap:14px;margin-top:14px;background:#fff;border-radius:26px;padding:14px;animation:egIn .45s both}\
@keyframes egIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\
.eg-ar .pn figure{aspect-ratio:4/5;border-radius:18px;overflow:hidden}\
.eg-ar .pn h3{font:400 28px/1.05 var(--g-se);margin:4px 0 0}\
.eg-ar .pn p{font:400 14.5px/1.55 var(--g-s);color:var(--g-mu);margin:8px 0 0}\
.eg-ar .pn ul{list-style:none;padding:0;margin:14px 0 0;display:grid;gap:8px}\
.eg-ar .pn li{display:flex;gap:10px;align-items:center;font:500 14px/1.3 var(--g-s)}\
.eg-ar .pn li:before{content:'';width:8px;height:8px;border-radius:50%;background:var(--g-ro);flex:none}\
.eg-ar .pn .bts{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}\
.eg-ca .gr{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:24px}\
.eg-pc{display:flex;flex-direction:column;background:#fff;border-radius:22px;overflow:hidden;position:relative}\
.eg-pc .ft{display:block;aspect-ratio:1/1;overflow:hidden;background:var(--g-du)}\
.eg-pc .ft img{width:100%;height:100%;object-fit:cover;transition:transform .6s cubic-bezier(.2,.7,.2,1)}\
.eg-pc:hover .ft img{transform:scale(1.05)}\
.eg-pc .tx{padding:11px 12px 12px;display:flex;flex-direction:column;gap:10px;flex:1}\
.eg-pc .nm{font:600 12.5px/1.3 var(--g-s);text-transform:uppercase;letter-spacing:.01em;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;min-height:49px}\
.eg-pc .ad{margin-top:auto;display:flex;align-items:center;justify-content:center;gap:6px;height:40px;border-radius:999px;border:0;background:var(--g-du);color:var(--g-ti);font:700 12px/1 var(--g-s);cursor:pointer;transition:background .25s,color .25s}\
.eg-pc .ad.on{background:var(--g-ti);color:var(--g-cr)}\
.eg-pc .cs{position:absolute;left:10px;top:10px;font:700 10px/1 var(--g-s);letter-spacing:.08em;text-transform:uppercase;background:rgba(251,244,236,.95);padding:6px 9px;border-radius:999px}\
.eg-sk{display:block;aspect-ratio:1/1.55;border-radius:22px;background:linear-gradient(90deg,#f1e2d4,#fbf4ec,#f1e2d4);background-size:200% 100%;animation:egSk 1.3s infinite}\
@keyframes egSk{to{background-position:-200% 0}}\
.eg-me .lay{display:grid;grid-template-columns:1fr;gap:18px;margin-top:24px}\
.eg-me .vw{position:relative;aspect-ratio:1/1;border-radius:26px;overflow:hidden;background:var(--g-du)}\
.eg-me .vw img{width:100%;height:100%;object-fit:cover;animation:egIn .45s both}\
.eg-me .vw .tg{position:absolute;left:12px;bottom:12px;right:12px;display:flex;gap:6px;flex-wrap:wrap}\
.eg-me .vw .tg span{font:700 11px/1 var(--g-s);padding:8px 10px;border-radius:999px;background:rgba(43,29,22,.88);color:var(--g-cr)}\
.eg-me .pa{margin-top:6px}\
.eg-me .pa b{display:flex;align-items:center;gap:8px;font:700 11px/1 var(--g-s);letter-spacing:.18em;text-transform:uppercase;color:var(--g-am);margin:18px 0 10px}\
.eg-me .pa b span{width:22px;height:22px;border-radius:50%;background:var(--g-am);color:var(--g-ti);display:grid;place-items:center;letter-spacing:0}\
.eg-me .op{display:flex;gap:8px;flex-wrap:wrap}\
.eg-me .op button{padding:11px 14px;border-radius:999px;border:1.5px solid rgba(251,244,236,.25);background:transparent;color:var(--g-cr);font:600 13px/1 var(--g-s);cursor:pointer}\
.eg-me .op button.on{background:var(--g-cr);color:var(--g-ti);border-color:var(--g-cr)}\
.eg-me .rs{margin-top:22px;padding:16px;border-radius:20px;background:rgba(251,244,236,.08);font:500 14px/1.5 var(--g-s);color:rgba(251,244,236,.85)}\
.eg-me .rs strong{display:block;font:400 22px/1.2 var(--g-se);color:var(--g-cr);margin-bottom:4px}\
.eg-me .rs .bts{display:grid;gap:8px;margin-top:14px}\
.eg-as .rl{display:flex;gap:10px;overflow-x:auto;margin:24px -20px 0;padding:0 20px 6px;scroll-snap-type:x mandatory;scrollbar-width:none}\
.eg-as .rl::-webkit-scrollbar{display:none}\
.eg-as .rl>div{flex:none;width:62vw;max-width:290px;scroll-snap-align:start}\
.eg-as .rl figure{aspect-ratio:9/15;border-radius:22px;overflow:hidden}\
.eg-as .rl b{display:block;font:400 20px/1.15 var(--g-se);margin-top:10px}\
.eg-as .rl span{display:block;font:500 13px/1.4 var(--g-s);color:var(--g-mu);margin-top:3px}\
.eg-li .ch{display:flex;gap:8px;flex-wrap:wrap;margin-top:22px}\
.eg-li .ch a{display:inline-flex;align-items:center;gap:8px;padding:12px 16px;border-radius:999px;background:#fff;font:600 14px/1 var(--g-s);box-shadow:0 1px 0 var(--g-li)}\
.eg-li .ch a small{font:700 10px/1 var(--g-s);color:var(--g-ro);letter-spacing:.1em}\
.eg-li .tr{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:22px}\
.eg-li .tr a{position:relative;border-radius:20px;overflow:hidden;aspect-ratio:3/4}\
.eg-li .tr img,.eg-li .tr video{width:100%;height:100%;object-fit:cover}\
.eg-li .tr span{position:absolute;left:8px;right:8px;bottom:8px;text-align:center;font:700 12px/1.1 var(--g-s);padding:9px 6px;border-radius:999px;background:rgba(251,244,236,.95)}\
.eg-ma .lay{display:grid;grid-template-columns:1fr;gap:16px;margin-top:24px}\
.eg-ma figure{aspect-ratio:4/5;border-radius:26px;overflow:hidden}\
.eg-ma .dt{display:grid;grid-template-columns:1fr 1fr;gap:10px}\
.eg-ma .dt div{background:#fff;border-radius:20px;padding:16px}\
.eg-ma .dt svg{color:var(--g-ro)}\
.eg-ma .dt b{display:block;font:400 19px/1.15 var(--g-se);margin-top:10px}\
.eg-ma .dt span{display:block;font:500 13px/1.45 var(--g-s);color:var(--g-mu);margin-top:4px}\
.eg-ma .cta{display:grid;gap:8px;margin-top:14px}\
.eg-ig .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:22px}\
.eg-ig .g3>*{aspect-ratio:1/1;overflow:hidden;border-radius:14px}\
.eg-ig .g3 img{width:100%;height:100%;object-fit:cover}\
.eg-ig .bt{margin-top:16px;width:100%}\
.eg-fin{padding:0 14px 14px!important}\
.eg-fin .cj{position:relative;border-radius:28px;overflow:hidden;height:72svh;min-height:480px;max-height:760px;color:#fff}\
.eg-fin video{position:absolute;inset:0}\
.eg-fin video{object-position:50% 0}\
.eg-fin .cj:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(43,29,22,.05),rgba(43,29,22,0) 30%,rgba(43,29,22,.88) 62%,rgba(43,29,22,.96))}\
.eg-fin .tx{position:absolute;left:20px;right:20px;bottom:28px;z-index:2;text-align:center}\
.eg-fin h2{color:#fff}\
.eg-fin h2 em{color:var(--g-am)}\
.eg-fin p{font:400 15px/1.5 var(--g-s);margin:10px 0 18px;color:rgba(255,255,255,.85)}\
.eg-cb{margin:0 0 22px}\
.eg-cb .in{display:grid;grid-template-columns:1fr 110px;gap:14px;align-items:center;padding:16px;border-radius:24px;background:var(--g-du)}\
.eg-cb figure{aspect-ratio:9/13;border-radius:16px;overflow:hidden}\
.eg-cb b{display:block;font:400 28px/1.05 var(--g-se)}\
.eg-cb b em{font-style:normal;color:var(--g-ro)}\
.eg-cb .s{display:block;font:500 13.5px/1.5 var(--g-s);color:var(--g-mu);margin-top:6px}\
.eg-cb .chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}\
.eg-cb .chips a{font:700 11.5px/1 var(--g-s);padding:9px 12px;border-radius:999px;background:#fff}\
.eg-cb .chips a.w{background:#1f8f4e;color:#fff}\
.eg-fbt{display:grid;gap:8px;margin-top:12px}\
.eg-fbt .bt{width:100%}\
.eg-nota{margin-top:10px;padding:14px 16px;border-radius:18px;background:var(--g-du);font:500 13.5px/1.5 var(--g-s);color:var(--g-ti)}\
.eg-nota b{display:block;font:400 17px/1.2 var(--g-se);margin-bottom:4px}\
.eg-px{background:var(--g-cr);padding:54px 20px;margin-top:30px}\
.eg-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:20px}\
.eg-px .vv figure{aspect-ratio:9/15;border-radius:22px;overflow:hidden}\
.eg-px .ff{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}\
.eg-px .ff img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:16px}\
.eg-px .ma{margin-top:18px}\
.eg-px .cmb{margin-top:26px}\
.eg-px .cmb .tt{font:400 24px/1.1 var(--g-se)}\
.eg-px .cmb .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}\
.eg-px .cmb a{background:#fff;border-radius:16px;overflow:hidden;display:block}\
.eg-px .cmb img{width:100%;aspect-ratio:1/1;object-fit:cover}\
.eg-px .cmb b{display:block;font:600 10.5px/1.25 var(--g-s);text-transform:uppercase;padding:8px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\
.eg-fab{position:fixed;left:14px;bottom:18px;z-index:9990;display:flex;align-items:center;gap:8px;height:50px;padding:0 18px 0 14px;border-radius:999px;border:0;background:var(--g-ti);color:var(--g-cr);font:700 13px/1 'Outfit',sans-serif;box-shadow:0 10px 30px rgba(43,29,22,.3);cursor:pointer;transform:translateY(120px);transition:transform .4s cubic-bezier(.2,.8,.2,1)}\
.eg-fab.ver{transform:none}\
.eg-fab i{font-style:normal;min-width:22px;height:22px;border-radius:999px;background:var(--g-am);color:var(--g-ti);display:grid;place-items:center;font-size:12px;padding:0 6px}\
.eg-fab.pop{animation:egPop .5s}\
@keyframes egPop{40%{transform:scale(1.12)}}\
.eg-dw{position:fixed;inset:0;z-index:99999;visibility:hidden}\
.eg-dw.ab{visibility:visible}\
.eg-dw .ov{position:absolute;inset:0;background:rgba(43,29,22,.45);opacity:0;transition:opacity .3s}\
.eg-dw.ab .ov{opacity:1}\
.eg-dw .pa{position:absolute;left:0;right:0;bottom:0;max-height:86vh;display:flex;flex-direction:column;background:var(--g-cr);border-radius:26px 26px 0 0;transform:translateY(100%);transition:transform .4s cubic-bezier(.2,.8,.2,1);font-family:'Outfit',sans-serif;color:var(--g-ti)}\
.eg-dw.ab .pa{transform:none}\
.eg-dw .hd{display:flex;align-items:center;justify-content:space-between;padding:18px 18px 12px}\
.eg-dw .hd b{font:400 24px/1 'Young Serif',serif}\
.eg-dw .hd button{border:0;background:var(--g-du);width:40px;height:40px;border-radius:50%;display:grid;place-items:center;cursor:pointer;color:var(--g-ti)}\
.eg-dw .ls{overflow:auto;padding:0 18px;flex:1}\
.eg-dw .it{display:grid;grid-template-columns:56px 1fr auto;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--g-li)}\
.eg-dw .it img{width:56px;height:56px;border-radius:12px;object-fit:cover;background:var(--g-du)}\
.eg-dw .it b{font:600 12.5px/1.3 'Outfit',sans-serif;text-transform:uppercase}\
.eg-dw .qt{display:flex;align-items:center;gap:4px;background:#fff;border-radius:999px;padding:3px}\
.eg-dw .qt button{width:30px;height:30px;border-radius:50%;border:0;background:var(--g-du);font:700 16px/1 'Outfit',sans-serif;cursor:pointer;color:var(--g-ti)}\
.eg-dw .qt span{min-width:26px;text-align:center;font:700 14px/1 'Outfit',sans-serif}\
.eg-dw .vc{padding:26px 0;text-align:center;font:500 14px/1.5 'Outfit',sans-serif;color:var(--g-mu)}\
.eg-dw .ft{padding:14px 18px calc(16px + env(safe-area-inset-bottom));border-top:1px solid var(--g-li)}\
.eg-dw .ft p{font:500 12.5px/1.45 'Outfit',sans-serif;color:var(--g-mu);margin:0 0 10px}\
.eg-dw .ft a{display:flex;align-items:center;justify-content:center;gap:9px;height:54px;border-radius:999px;background:#1f8f4e;color:#fff;font:700 14px/1 'Outfit',sans-serif;text-decoration:none}\
.eg-intro{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;background:#FBF4EC;transition:opacity .7s,visibility .7s}\
.eg-intro.fuera{opacity:0;visibility:hidden}\
.eg-intro .w{text-align:center;color:#2B1D16}\
.eg-intro .fr{width:84px;height:120px;margin:0 auto;position:relative;border:3px solid #2B1D16;border-radius:16px 16px 22px 22px;overflow:hidden}\
.eg-intro .fr:before{content:'';position:absolute;left:24px;right:24px;top:-3px;height:14px;background:#C62828;border-radius:0 0 4px 4px}\
.eg-intro .fr i{position:absolute;left:0;right:0;bottom:0;height:0;background:#F2B705;animation:egLl 1.6s .2s ease-in-out forwards}\
.eg-intro b{display:block;margin-top:20px;font:400 34px/1 'Young Serif',serif;opacity:0;animation:egF .7s 1s forwards}\
.eg-intro small{display:block;margin-top:10px;font:700 11px/1 'Outfit',sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#C62828;opacity:0;animation:egF .7s 1.3s forwards}\
@keyframes egLl{to{height:82%}}\
@keyframes egF{to{opacity:1}}\
@media(min-width:900px){\
.eg-home section{padding:100px 48px}\
.eg-hero .tx{left:44px;right:44px;bottom:44px}\
.eg-ar .tabs{grid-template-columns:repeat(4,1fr)}\
.eg-ar .pn{grid-template-columns:.8fr 1.2fr;align-items:center;padding:20px;gap:32px}\
.eg-ca .gr{grid-template-columns:repeat(4,1fr);gap:16px}\
.eg-me .lay{grid-template-columns:1fr 1fr;gap:44px;align-items:center}\
.eg-as .rl{margin:24px 0 0;padding:0}\
.eg-li .tr{grid-template-columns:repeat(6,1fr)}\
.eg-ma .lay{grid-template-columns:.9fr 1.1fr;gap:40px;align-items:center}\
.eg-ig .g3{grid-template-columns:repeat(6,1fr)}\
.eg-ig .bt{width:auto}\
.eg-px{padding:90px 48px}\
.eg-px .vv{grid-template-columns:repeat(2,minmax(0,300px))}\
.eg-px .ff{grid-template-columns:repeat(3,minmax(0,200px))}\
.eg-px .cmb .gr{grid-template-columns:repeat(3,minmax(0,200px))}\
.eg-dw .pa{left:auto;top:0;width:420px;max-height:none;border-radius:26px 0 0 26px;transform:translateX(100%)}\
}\
html body.template-home .js-home-sections-container>*:not(.eg-home),html body.template-home [data-store^='home-']:not(.eg-home){display:none!important}\
";
  var st = document.createElement('style'); st.id = 'eg-css'; st.textContent = css; document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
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
  var cache = {};
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), vistos = {};
      return $$('.js-item-product', doc).map(function (it) {
        var a = $('a[href*="/productos/"]', it), im = $('img', it);
        var ss = im ? (im.getAttribute('data-srcset') || im.getAttribute('srcset') || '') : '';
        var m = ss.match(/(\/\/[^\s,]+?\.(?:webp|jpg|jpeg|png))/);
        var src = m ? 'https:' + m[1].replace(/-\d+-0\.(webp|jpg|jpeg|png)$/, '-640-0.$1') : '';
        var nm = (a && (a.getAttribute('title') || a.getAttribute('aria-label'))) || '';
        return { id: it.getAttribute('data-product-id'), url: a ? new URL(a.getAttribute('href'), location.href).pathname : '#', nombre: nm.trim(), img: src };
      }).filter(function (p) { if (!p.img || !p.nombre || vistos[p.url]) return false; vistos[p.url] = 1; return true; });
    }).catch(function () { return []; });
    return cache[ruta];
  }

  // ---------- lista de pedido ----------
  var KEY = 'egPedido', pedido = [];
  try { pedido = JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { pedido = []; }
  function guardar() { try { localStorage.setItem(KEY, JSON.stringify(pedido)); } catch (e) {} pintarPedido(); }
  function enPedido(url) { for (var i = 0; i < pedido.length; i++) if (pedido[i].url === url) return pedido[i]; return null; }
  function sumar(p) {
    var x = enPedido(p.url);
    if (x) x.cant++; else pedido.push({ url: p.url, nombre: p.nombre, img: p.img, cant: 1 });
    guardar();
    var f = $('.eg-fab'); if (f) { f.classList.remove('pop'); void f.offsetWidth; f.classList.add('pop'); }
  }
  function mensaje() {
    return 'Hola Envases y Gatillos! Quiero consultar precio y disponibilidad de:\n' + pedido.map(function (p) { return '- ' + p.cant + ' x ' + p.nombre; }).join('\n') + '\nGracias!';
  }
  function armarPedido() {
    if ($('.eg-fab')) return;
    body.appendChild(h('<button class="eg eg-fab" type="button">' + ICO.lista + ' Mi pedido <i>0</i></button>'));
    body.appendChild(h('<div class="eg eg-dw"><div class="ov"></div><div class="pa"><div class="hd"><b>Mi pedido</b><button type="button" aria-label="Cerrar">' + ICO.x + '</button></div><div class="ls"></div>' +
      '<div class="ft"><p>Armá tu lista y mandala por WhatsApp. Te respondemos con precios y stock. Compras mayoristas desde $50.000, envíos a todo el país.</p><a target="_blank" rel="noopener" href="#">' + ICO.wa + ' Enviar pedido por WhatsApp</a></div></div></div>'));
    var dw = $('.eg-dw');
    $('.eg-fab').onclick = function () { dw.classList.add('ab'); };
    $('.ov', dw).onclick = $('.hd button', dw).onclick = function () { dw.classList.remove('ab'); };
    $('.ls', dw).addEventListener('click', function (e) {
      var b = e.target.closest('button[data-u]'); if (!b) return;
      var x = enPedido(b.getAttribute('data-u')); if (!x) return;
      x.cant += +b.getAttribute('data-d');
      if (x.cant < 1) pedido.splice(pedido.indexOf(x), 1);
      guardar();
    });
    pintarPedido();
  }
  function pintarPedido() {
    var n = pedido.reduce(function (a, p) { return a + p.cant; }, 0);
    var f = $('.eg-fab'); if (f) { $('i', f).textContent = n; f.classList.toggle('ver', n > 0); }
    var ls = $('.eg-dw .ls');
    if (ls) ls.innerHTML = pedido.length ? pedido.map(function (p) {
      return '<div class="it"><img src="' + p.img + '" alt=""><b>' + esc(p.nombre) + '</b><span class="qt"><button type="button" data-u="' + p.url + '" data-d="-1">−</button><span>' + p.cant + '</span><button type="button" data-u="' + p.url + '" data-d="1">+</button></span></div>';
    }).join('') : '<div class="vc">Todavía no sumaste productos.</div>';
    var a = $('.eg-dw .ft a'); if (a) a.href = wa(mensaje());
    $$('.eg-pc .ad').forEach(function (b) { var on = !!enPedido(b.getAttribute('data-u')); b.classList.toggle('on', on); b.innerHTML = on ? ICO.ok + ' En tu pedido' : ICO.mas + ' Sumar al pedido'; });
  }
  function tarjeta(p) {
    return '<div class="eg-pc"><a class="ft" href="' + p.url + '"><img loading="lazy" src="' + p.img + '" alt=""></a><span class="cs">Consultar</span>' +
      '<div class="tx"><a class="nm" href="' + p.url + '">' + esc(p.nombre) + '</a><button class="ad" type="button" data-u="' + p.url + '">' + ICO.mas + ' Sumar al pedido</button></div></div>';
  }
  function llenar(gr, ruta, n) {
    gr.innerHTML = '<span class="eg-sk"></span><span class="eg-sk"></span><span class="eg-sk"></span><span class="eg-sk"></span>';
    traer(ruta).then(function (ps) {
      ps = ps.slice(0, n || 8);
      if (!ps.length) { quitar(gr); return; }
      gr.innerHTML = ps.map(tarjeta).join('');
      gr.addEventListener('click', function (e) {
        var b = e.target.closest('.ad'); if (!b) return;
        var u = b.getAttribute('data-u'), p = ps.filter(function (x) { return x.url === u; })[0];
        if (p && !enPedido(u)) sumar(p); else $('.eg-fab').click();
      });
      pintarPedido();
    });
  }

  // ---------- ¿qué vas a armar? ----------
  var RUB = [
    ['🌸', 'Difusores', 'v02', 'Difusores de ambiente', 'Envases de vidrio, varillas de rattan y flores de tela para armar difusores que se vendan solos.', ['Ovalados, cuadrados, boticarios y labrados', 'Varillas naturales y negras', 'Tapas enfundadas oro y plata'], [['Ver vidrio', '/vidrio1/'], ['Ver varillas', '/varillas/']]],
    ['🕯️', 'Velas', 'v04', 'Velas y portavelas', 'Vasos, campanas de vidrio, portavelas de cristal y tapas de madera para tus velas.', ['Campanas de vidrio', 'Vasos y portavelas de cristal', 'Tapas de fibrofácil, pino y eucalipto'], [['Ver vidrio', '/vidrio1/'], ['Buscar velas', '/search/?q=vela']]],
    ['🧴', 'Cosmética', 'v11', 'Cosmética y capilares', 'Envases plásticos por línea y medida, goteros y frascos de vidrio para tu marca.', ['Líneas Lyon, Lisboa, Milano, Roma y más', 'Goteros con inserto y tapa', 'Frascos ámbar tipo veterinario'], [['Ver plástico', '/plastico/'], ['Ver potes', '/plastico/potes/']]],
    ['🧽', 'Limpieza', 'v03', 'Limpieza y gatillos', 'Envases con gatillo y tapas para productos de limpieza y perfumería textil.', ['Gatillos y gatillos mini', 'Envases plásticos de varias medidas', 'Tapas para cada línea'], [['Ver plástico', '/plastico/'], ['Ver tapas', '/plastico/tapas/']]]
  ];
  function armar(sec) {
    var tabs = $('.tabs', sec), pn = $('.pnw', sec), k = 0;
    tabs.innerHTML = RUB.map(function (r, i) { return '<button type="button" data-i="' + i + '"><i>' + r[0] + '</i>' + r[1] + '</button>'; }).join('');
    function pintar() {
      var r = RUB[k];
      $$('button', tabs).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-i') === k); });
      pn.innerHTML = '<div class="pn"><figure>' + vid(r[2], 'autoplay') + '</figure><div><span class="ey"><i></i>' + r[1] + '</span><h3>' + r[3] + '</h3><p>' + r[4] + '</p><ul>' + r[5].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
        '<div class="bts">' + r[6].map(function (b, i) { return '<a class="bt ' + (i ? 'li' : 'ti') + '" href="' + b[1] + '">' + b[0] + '</a>'; }).join('') + '</div></div></div>';
      var v = $('video', pn); if (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    }
    $$('button', tabs).forEach(function (b) { b.onclick = function () { k = +b.getAttribute('data-i'); pintar(); }; });
    pintar();
  }

  // ---------- mesa de armado (difusor) ----------
  var ENV = [['Oval 200 cc', 'f01'], ['Oval 120 cc', 'f02'], ['Cuadrado 150 cc', 'f09'], ['Cuadrado 100 cc', 'f10'], ['Boticario alto', 'f04'], ['Labrado', 'f06'], ['Rapsodia', 'f05']];
  var VAR = ['Naturales', 'Negras'], FLO = ['Con flor de tela', 'Sin flor'];
  function mesa(sec) {
    var s = { e: 0, v: 0, f: 1 };
    var pa = $('.pa', sec);
    function grupo(t, n, ops, key) { return '<b><span>' + n + '</span>' + t + '</b><div class="op" data-k="' + key + '">' + ops.map(function (o, i) { return '<button type="button" data-i="' + i + '">' + o + '</button>'; }).join('') + '</div>'; }
    pa.innerHTML = grupo('Elegí el envase', 1, ENV.map(function (e) { return e[0]; }), 'e') + grupo('Las varillas', 2, VAR, 'v') + grupo('¿Le sumás flor?', 3, FLO, 'f');
    function pintar() {
      $$('.op', pa).forEach(function (g) { var key = g.getAttribute('data-k'); $$('button', g).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-i') === s[key]); }); });
      $('.vw', sec).innerHTML = img(ENV[s.e][1]) + '<div class="tg"><span>' + ENV[s.e][0] + '</span><span>Varillas ' + VAR[s.v].toLowerCase() + '</span>' + (s.f === 0 ? '<span>Flor de tela</span>' : '') + '</div>';
      var txt = 'Difusor ' + ENV[s.e][0] + ' con varillas ' + VAR[s.v].toLowerCase() + (s.f === 0 ? ' y flor de tela' : '');
      $('.rs', sec).innerHTML = '<strong>Tu combo</strong>' + txt + '. Consultá precio por unidad o por cantidad.' +
        '<div class="bts"><a class="bt wa" target="_blank" rel="noopener" href="' + wa('Hola! Quiero consultar por este combo: ' + txt + '.') + '">' + ICO.wa + ' Consultar este combo</a><a class="bt cr" href="/vidrio1/">Ver todos los envases</a></div>';
    }
    pa.addEventListener('click', function (e) { var b = e.target.closest('button[data-i]'); if (!b) return; s[b.parentNode.getAttribute('data-k')] = +b.getAttribute('data-i'); pintar(); });
    pintar();
  }

  // ---------- portada ----------
  var LINEAS = [['Lyon', '/plastico/envasesplasticos/envases-lyon/'], ['Leve', '/plastico/envasesplasticos/linea-leve/'], ['Lisboa', '/plastico/envasesplasticos/linea-lisboa/'], ['Milano', '/plastico/envasesplasticos/linea-milano/'], ['Roma', '/plastico/envasesplasticos/linea-roma/'], ['Sevilla', '/plastico/envasesplasticos/linea-sevilla/'], ['Venecia', '/plastico/envasesplasticos/linea-venecia/'], ['Reims', '/plastico/envasesplasticos/linea-reims/'], ['Málaga', '/plastico/envasesplasticos/linea-malaga/'], ['Florencia', '/plastico/envasesplasticos/linea-florencia-queen/'], ['Baby', '/plastico/envasesplasticos/linea-baby-de-pvc/'], ['York', '/plastico/envasesplasticos/linea-york-de-pvc/']];
  var DATOS = '<div>' + ICO.camion + '<b>Envíos a todo el país</b><span>Despachamos desde Ituzaingó.</span></div>' +
    '<div>' + ICO.caja + '<b>Por mayor</b><span>Compras mayoristas desde $50.000.</span></div>' +
    '<div>' + ICO.pin + '<b>Ituzaingó</b><span>Zona oeste del GBA.</span></div>' +
    '<div>' + ICO.reloj + '<b>Lunes a viernes</b><span>De 9 a 17 hs.</span></div>';
  function portada() {
    var cont = $('.js-home-sections-container') || ($('[data-store="home-slider"]') || {}).parentNode;
    if (!cont || $('.eg-home')) return;
    var home = h('<div class="eg eg-home">' +
      '<section class="eg-hero"><div class="cj">' + vid('v01', 'autoplay') +
        '<div class="tx"><span class="sl"><b>Ituzaingó</b>Envíos a todo el país</span><h1>Tu producto empieza<br>en el <em>envase.</em></h1>' +
        '<p>Envases para velas, deco, capilares, cosmética y limpieza, para emprendedores que quieren que su producto se vea profesional.</p>' +
        '<div class="bts"><a class="bt ro" href="/productos/">Ver catálogo</a><a class="bt cr" href="' + wa('Hola Envases y Gatillos! Quiero hacer una consulta.') + '" target="_blank" rel="noopener">WhatsApp</a></div></div></div>' +
        '<div class="eg-ru"><span>Velas</span><span>Deco</span><span>Capilares</span><span>Cosmética</span><span>Limpieza</span><span>Difusores</span><span>Gatillos</span></div></section>' +
      '<section class="eg-ar"><div class="eg-in"><span class="ey rv"><i></i>Para emprendedores</span><h2 class="rv">¿Qué vas a <em>armar</em>?</h2><p class="ld rv">Elegí tu rubro y te mostramos qué envases usar.</p><div class="tabs rv"></div><div class="pnw rv"></div></div></section>' +
      '<section class="eg-ca eg-du"><div class="eg-in"><span class="ey rv"><i></i>Catálogo</span><h2 class="rv">Armá tu <em>pedido.</em></h2><p class="ld rv">Sumá lo que necesitás a tu lista y mandala por WhatsApp. Te respondemos con precio y stock.</p><div class="gr"></div>' +
        '<div class="rv" style="margin-top:22px"><a class="bt ti" href="/productos/">Ver todo el catálogo ' + ICO.flecha + '</a></div></div></section>' +
      '<section class="eg-me eg-ti"><div class="eg-in"><span class="ey rv" style="color:var(--g-am)"><i></i>Mesa de armado</span><h2 class="rv">Armá tu <em>difusor.</em></h2><p class="ld rv">Combiná envase, varillas y flor, y consultá el combo directo.</p>' +
        '<div class="lay"><div class="vw rv"></div><div class="rv"><div class="pa"></div><div class="rs"></div></div></div></div></section>' +
      '<section class="eg-as"><div class="eg-in"><span class="ey rv"><i></i>Así se arma</span><h2 class="rv">Ideas para <em>vender más.</em></h2>' +
        '<div class="rl rv">' + [['v08', 'Mini difusor', 'Paso a paso para armarlo.'], ['v10', 'Venecia 150 cc', 'Con capuchón difusor símil madera.'], ['v09', 'Boticario fumé', 'Con varillas negras rectas y onduladas.'], ['v07', 'Cera de coco', 'Velas en minutos.']].map(function (x) {
          return '<div><figure>' + vid(x[0]) + '</figure><b>' + x[1] + '</b><span>' + x[2] + '</span></div>';
        }).join('') + '</div></div></section>' +
      '<section class="eg-li eg-du"><div class="eg-in"><span class="ey rv"><i></i>Envases plásticos</span><h2 class="rv">Línea por <em>línea.</em></h2><p class="ld rv">Cada línea en varias medidas, para que toda tu marca combine.</p>' +
        '<div class="ch rv">' + LINEAS.map(function (l) { return '<a href="' + l[1] + '">' + l[0] + ' <small>' + ICO.flecha + '</small></a>'; }).join('') + '</div>' +
        '<div class="tr rv">' + [['/vidrio1/', 'v05', 'Campanas'], ['/vidrio1/', 'f08', 'Veterinario'], ['/varillas/', 'f03', 'Varillas'], ['/search/?q=tapa', 'v06', 'Tapas de madera'], ['/vidrio1/', 'f07', 'Difusores'], ['/search/?q=vaso', 'f11', 'Vasos']].map(function (x) {
          return '<a href="' + x[0] + '">' + (x[1][0] === 'v' ? vid(x[1]) : img(x[1])) + '<span>' + x[2] + '</span></a>';
        }).join('') + '</div></div></section>' +
      '<section class="eg-ma"><div class="eg-in"><span class="ey rv"><i></i>Compras por mayor</span><h2 class="rv">¿Sos <em>emprendedor</em>?</h2><p class="ld rv">Atendemos por WhatsApp y armamos tu pedido para que te llegue a donde estés.</p>' +
        '<div class="lay"><figure class="rv">' + vid('v11') + '</figure><div class="rv"><div class="dt">' + DATOS + '</div>' +
          '<div class="cta"><a class="bt wa" href="' + wa('Hola! Soy emprendedor y quiero consultar por compra mayorista.') + '" target="_blank" rel="noopener">' + ICO.wa + ' Consultar por mayor</a><a class="bt li" href="/productos/">Ver catálogo</a></div></div></div></div></section>' +
      '<section class="eg-ig eg-du"><div class="eg-in"><span class="ey rv"><i></i>@envasesplasticosygatillos</span><h2 class="rv">Más de <em>84 mil</em> nos siguen.</h2>' +
        '<div class="g3 rv">' + ['f09', 'f04', 'f08'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener">' + img(f) + '</a>'; }).join('') + '<a href="' + IG + '" target="_blank" rel="noopener">' + vid('v02') + '</a>' + ['f05', 'f10'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener">' + img(f) + '</a>'; }).join('') + '</div>' +
        '<a class="bt ti rv" href="' + IG + '" target="_blank" rel="noopener">Seguinos en Instagram</a></div></section>' +
      '<section class="eg-fin"><div class="cj">' + vid('v12') + '<div class="tx"><span class="ey" style="color:var(--g-am)"><i></i>Envases y Gatillos</span><h2>Hacé que tu producto<br><em>se luzca.</em></h2><p>Armá tu pedido y te respondemos por WhatsApp.</p><a class="bt ro" href="/productos/">Ver catálogo</a></div></div></section>' +
    '</div>');
    cont.insertBefore(home, cont.firstChild);
    armar($('.eg-ar', home));
    llenar($('.eg-ca .gr', home), '/productos/', 8);
    mesa($('.eg-me', home));
    revelar(home); videosVisibles(home);
  }

  // ---------- categorías ----------
  function categoria() {
    if ($('.eg-cb')) return;
    var grid = $('.js-product-table');
    if (!grid) return;
    var r = location.pathname;
    var c = /varilla/.test(r) ? ['Varillas', 'de rattan', 'Naturales y negras, para tus difusores.', 'v10'] : /vidrio/.test(r) ? ['Envases', 'de vidrio', 'Difusores, campanas, portavelas y frascos.', 'v05'] : /plastico|envases|linea/.test(r) ? ['Envases', 'plásticos', 'Líneas en varias medidas para cosmética y limpieza.', 'v03'] : /aluminio/.test(r) ? ['Aluminio', 'y vasos', 'Consultá por caja cerrada.', 'v06'] : ['Todo', 'el catálogo', 'Sumá productos a tu pedido y consultá por WhatsApp.', 'v08'];
    var b = h('<div class="eg eg-cb"><div class="in"><div><b>' + c[0] + ' <em>' + c[1] + '</em></b><span class="s">' + c[2] + '</span>' +
      '<div class="chips"><a href="/vidrio1/">Vidrio</a><a href="/plastico/">Plástico</a><a href="/varillas/">Varillas</a><a class="w" href="' + wa('Hola! Quiero hacer una consulta.') + '" target="_blank" rel="noopener">WhatsApp</a></div></div>' +
      '<figure>' + vid(c[3]) + '</figure></div></div>');
    grid.parentNode.insertBefore(b, grid);
    videosVisibles(b);
  }

  // ---------- ficha ----------
  var MAT = [
    [/varilla|flor/i, ['v10', 'v09'], ['f03', 'f07', 'f01'], 'Para armar', 'tu difusor.'],
    [/difus|boticario|labrado|rapsodia|oval|cuadrad/i, ['v02', 'v08'], ['f01', 'f06', 'f05'], 'Difusores', 'que enamoran.'],
    [/vela|campana|vaso|portavela|tennes|imperial/i, ['v04', 'v05'], ['f11', 'f04', 'f08'], 'Para tus', 'velas.'],
    [/./, ['v03', 'v11'], ['f08', 'f09', 'f10'], 'El envase', 'justo.']
  ];
  function ficha() {
    var nm = $('h1.product-name') || $('h1');
    if (!nm || $('.eg-px')) return;
    var nombre = nm.textContent.trim(), m;
    for (var i = 0; i < MAT.length; i++) if (MAT[i][0].test(nombre)) { m = MAT[i]; break; }
    var im = $('#single-product img[data-srcset], .js-product-slide img, [data-store="product-detail"] img');
    var ss = im ? (im.getAttribute('data-srcset') || im.getAttribute('srcset') || im.getAttribute('src') || '') : '';
    var mm = ss.match(/(\/\/[^\s,]+?\.(?:webp|jpg|jpeg|png))/);
    var yo = { url: location.pathname, nombre: nombre, img: mm ? 'https:' + mm[1] : '' };
    var add = $('#product_form .js-addtocart');
    if (add && !$('.eg-fbt')) {
      add.closest('form').insertAdjacentElement('afterend', h('<div class="eg"><div class="eg-fbt"><button type="button" class="bt ti eg-sp">' + ICO.lista + ' Sumar a mi pedido</button>' +
        '<a class="bt wa" href="' + wa('Hola! Quería consultar precio de ' + nombre + '.') + '" target="_blank" rel="noopener">' + ICO.wa + ' Consultar precio por WhatsApp</a></div>' +
        '<div class="eg-nota"><b>Envases y Gatillos</b>Estamos en Ituzaingó, zona oeste. Envíos a todo el país. Compras mayoristas desde $50.000. Lunes a viernes de 9 a 17 hs.</div></div>'));
      var sp = $('.eg-sp');
      var marcar = function () { if (enPedido(yo.url)) sp.innerHTML = ICO.ok + ' En tu pedido, ver lista'; };
      sp.onclick = function () { if (enPedido(yo.url)) $('.eg-fab').click(); else sumar(yo); marcar(); };
      marcar();
    }
    var bloque = h('<section class="eg eg-px"><div class="eg-in">' +
      '<span class="ey rv"><i></i>Envases y Gatillos</span><h2 class="rv">' + m[3] + ' <em>' + m[4] + '</em></h2>' +
      '<div class="vv rv">' + m[1].map(function (v) { return '<figure>' + vid(v) + '</figure>'; }).join('') + '</div>' +
      '<div class="ff rv">' + m[2].map(img).join('') + '</div>' +
      '<div class="eg-ma ma rv"><div class="dt">' + DATOS + '</div></div>' +
      '<div class="cmb rv"><div class="tt">También te puede servir</div><div class="gr"><span class="eg-sk"></span><span class="eg-sk"></span><span class="eg-sk"></span></div></div>' +
    '</div></section>');
    var ref = $('[data-store="related-products"]');
    if (ref && ref.parentNode) ref.parentNode.insertBefore(bloque, ref); else { var f = $('[data-store=footer]') || $('footer'); f.parentNode.insertBefore(bloque, f); }
    traer('/productos/').then(function (ps) {
      var sel = ps.filter(function (p) { return p.nombre !== nombre; }).slice(0, 3);
      if (!sel.length) return quitar($('.cmb', bloque));
      $('.cmb .gr', bloque).innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(p.nombre) + '</b></a>'; }).join('');
    });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- comunes ----------
  function intro() {
    var ss; try { ss = window.sessionStorage; } catch (e) { return; }
    if (T !== 'home' || ss.getItem('egIntro')) return;
    ss.setItem('egIntro', '1');
    var el = h('<div class="eg-intro"><div class="w"><div class="fr"><i></i></div><b>Envases y Gatillos</b><small>Ituzaingó · Todo el país</small></div></div>');
    body.appendChild(el);
    setTimeout(function () { el.classList.add('fuera'); setTimeout(function () { quitar(el); }, 800); }, 2700);
  }
  function firma() {
    if (window.__nvxFirma || $('script[src*="nevux.ar/firma.js"]')) return;
    var sc = document.createElement('script'); sc.src = 'https://nevux.ar/firma.js'; sc.defer = true; document.head.appendChild(sc);
  }
  function iniciar() {
    intro();
    armarPedido();
    if (T === 'home') portada();
    if (T === 'category' || T === 'search') categoria();
    if (T === 'product') ficha();
    firma();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
