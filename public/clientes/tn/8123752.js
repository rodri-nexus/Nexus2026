/* White Brand · rediseño de su Tiendanube (tienda 8123752).
   Lo carga la app Nevux (nevux.ar/clientes/tn/<tienda>.js).
   Creado y desarrollado por NEVUX · nevux.ar */
(function () {
  'use strict';
  if (window.__wbNevux) return;
  window.__wbNevux = true;

  var M = 'https://nevux.ar/clientes/whitebrand/';
  var WA = '5491122818065';
  var IG = 'https://www.instagram.com/whitebrand.oficial/';
  var CDN = 'https://acdn-us.mitiendanube.com/stores/008/123/752/products/';
  var HERO = [
    { img: CDN + 'img_2663-98b8cf7acf284905c917872873057288-1024-1024.webp', t: 'Living', url: '/alfombras-para-ambientes/' },
    { img: CDN + '540d6067-b9ea-40ab-a04e-1177bf98b822-a5470ab36de08dc25017876351893520-1024-1024.webp', t: 'Baño', url: '/bano/' },
    { img: CDN + '46e1df9a-c36c-4ac4-80e9-1442331021f6-d158076c427f3391aa17875895182168-1024-1024.webp', t: 'Mantas', url: '/dormitorio/' },
    { img: CDN + 'crop_photo-2026-08-03-12-22-58-53d9d8e134ef79f5dd17873319575792-1024-1024-1f5867e189314a588c17938014360809-1024-1024.webp', t: 'Cortinas', url: '/bano/' }
  ];
  var body = document.body;
  var T = (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    wa: '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-1-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.9 5.2 2.2.9 3 1 4.1.8.7-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5l-.6-.3z"/></svg>',
    fl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
    camion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    tarjeta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/></svg>',
    etiqueta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/></svg>',
    regalo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><rect x="3.5" y="9" width="17" height="11.5" rx="1"/><path d="M2.5 9h19M12 9v11.5M12 9s-1.5-5-4.5-5a2 2 0 0 0 0 4c2 0 4.5 1 4.5 1zm0 0s1.5-5 4.5-5a2 2 0 0 1 0 4c-2 0-4.5 1-4.5 1z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    bolsa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6l8.5 7 8.5-7"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap');\
:root{--w-bg:#fbf8f4;--w-lino:#f4ede4;--w-arena:#e8ddd0;--w-taupe:#8c7d70;--w-tinta:#231d1a;--w-terra:#a3564a;--w-terra2:#c07a6b;--w-linea:rgba(35,29,26,.12);--w-s:'Cormorant Garamond',Georgia,serif;--w-f:'Jost',system-ui,sans-serif}\
body{background:var(--w-bg)!important}\
.w *{box-sizing:border-box}\
.w{font-family:var(--w-f);color:var(--w-tinta);overflow:hidden;-webkit-font-smoothing:antialiased}\
.w img,.w video{display:block;max-width:100%}\
.w a{text-decoration:none!important;color:inherit}\
.w .ser{font-family:var(--w-s);font-weight:400;letter-spacing:-.01em}\
.w .it{font-family:var(--w-s);font-style:italic;font-weight:400;color:var(--w-terra)}\
.w .wrap{padding:0 20px;max-width:1240px;margin:0 auto}\
.w .sec{padding:64px 0}\
.w .num{display:flex;align-items:center;gap:12px;font-size:11px;font-weight:500;letter-spacing:.32em;text-transform:uppercase;color:var(--w-taupe)}\
.w .num b{font-family:var(--w-s);font-style:italic;font-size:15px;font-weight:500;letter-spacing:0;color:var(--w-terra)}\
.w .num:after{content:'';flex:1;height:1px;background:var(--w-linea)}\
.w .t2{font-family:var(--w-s);font-weight:400;font-size:clamp(40px,11vw,76px);line-height:.95;letter-spacing:-.02em;margin:18px 0 0;color:var(--w-tinta)}\
.w .lead{font-size:15px;line-height:1.7;color:var(--w-taupe);margin:14px 0 0;max-width:460px;font-weight:300}\
.w .btn{display:inline-flex;align-items:center;justify-content:center;gap:12px;height:54px;padding:0 28px;font-size:11px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;border:0;cursor:pointer;transition:all .3s}\
.w .btn svg{width:20px;height:20px}\
.w .btn.os{background:var(--w-tinta);color:var(--w-bg)}\
.w .btn.cl{background:var(--w-bg);color:var(--w-tinta)}\
.w .btn.ln{background:transparent;color:var(--w-tinta);border:1px solid var(--w-tinta)}\
.w .btn.lb{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.7)}\
.w .rv{opacity:0;transform:translateY(30px);transition:opacity 1s cubic-bezier(.2,.8,.2,1),transform 1s cubic-bezier(.2,.8,.2,1)}\
.w .rv.in{opacity:1;transform:none}\
.template-home [data-store^=home-],.template-home #ns-section-destacados_carrusel,.template-home #ns-section-ambientes,.template-home #ns-section-beneficios,.template-home #ns-section-redes.section-custom-container,.template-home #ns-section-puntos_tarjetas,.template-home #ns-section-primer_banner_largo,.template-home #ns-section-wb_swatches,.template-home #ns-section-club_wb,.template-home #ns-section-portada,.template-home #ns-section-destacados,.template-home #ns-section-bazar_lista,.template-home #ns-section-toallas_lista,.template-home #ns-section-newsletter{display:none!important}\
#ns-section-navigation_bar,#ns-section-redes.section-navigation-bar,#ns-section-envio_gratis,.section-announcement-bar,.section-navigation-bar,.adbar,.js-navigation-bar{display:none!important}\
.head-main{background:rgba(251,248,244,.92)!important;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid var(--w-linea)!important}\
.logo-img{transition:opacity .3s}\
.w-logo{display:inline-block;width:92px;height:46px;background:var(--w-tinta);-webkit-mask:url(" + M + "wb-logo.png) center/contain no-repeat;mask:url(" + M + "wb-logo.png) center/contain no-repeat}\
.footer-container{background:var(--w-lino)!important}\
.btn-primary,.js-addtocart{background:var(--w-tinta)!important;border-color:var(--w-tinta)!important;color:var(--w-bg)!important;border-radius:0!important;letter-spacing:.24em!important;text-transform:uppercase!important;font-size:12px!important;font-weight:500!important;font-family:var(--w-f)!important;min-height:56px}\
.template-product .js-product-name{font-family:var(--w-s)!important;font-weight:400!important;font-size:34px!important;line-height:1.05!important;letter-spacing:-.01em}\
.template-product #price_display{font-family:var(--w-f)!important;font-weight:500!important;font-size:26px!important;color:var(--w-tinta)!important}\
.template-product .product-offer-label{background:var(--w-terra)!important;color:#fff!important;padding:4px 8px!important;font-size:11px!important;letter-spacing:.16em;font-weight:500}\
.template-category .page-header-title{font-family:var(--w-s)!important;font-weight:400!important;font-size:52px!important;letter-spacing:-.02em}\
.w-cinta{background:var(--w-tinta);color:var(--w-lino);height:38px;display:flex;align-items:center;overflow:hidden;white-space:nowrap;font-size:10.5px;font-weight:500;letter-spacing:.28em;text-transform:uppercase}\
.w-cinta .tr{display:inline-flex;animation:wcin 36s linear infinite}\
.w-cinta span{display:inline-flex;align-items:center;gap:26px;padding:0 26px}\
.w-cinta span:after{content:'';width:4px;height:4px;border-radius:50%;background:var(--w-terra2)}\
@keyframes wcin{to{transform:translateX(-50%)}}\
.w-hero{position:relative;height:calc(100svh - 110px);min-height:600px;max-height:900px;overflow:hidden;background:var(--w-arena)}\
.w-hero .sl{position:absolute;inset:0;opacity:0;transition:opacity 1.6s ease}\
.w-hero .sl.on{opacity:1}\
.w-hero .sl img{width:100%;height:100%;object-fit:cover;transform:scale(1.12);transition:transform 7.5s cubic-bezier(.2,.6,.3,1)}\
.w-hero .sl.on img{transform:scale(1)}\
.w-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(35,29,26,.25),rgba(35,29,26,0) 28%,rgba(35,29,26,.1) 50%,rgba(35,29,26,.72));pointer-events:none}\
.w-hero .tx{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:0 22px 30px;color:#fff}\
.w-hero .eb{font-size:10.5px;letter-spacing:.34em;text-transform:uppercase;font-weight:500;opacity:.9}\
.w-hero h1{font-family:var(--w-s)!important;font-weight:400!important;font-size:clamp(60px,17vw,140px);line-height:.86;letter-spacing:-.03em;margin:14px 0 0;color:#fff!important}\
.w-hero h1 em{font-style:italic;color:#f3dcd2}\
.w-hero h1 .l{display:block;overflow:hidden}\
.w-hero h1 .l span{display:block;transform:translateY(105%);animation:wsube 1.3s cubic-bezier(.2,.8,.2,1) forwards}\
@keyframes wsube{to{transform:none}}\
.w-hero p{margin:16px 0 0;max-width:380px;font-size:15px;line-height:1.6;font-weight:300;color:rgba(255,255,255,.88)}\
.w-hero .bt{display:flex;gap:10px;margin-top:22px;flex-wrap:wrap}\
.w-hero .ind{position:absolute;top:20px;left:22px;right:22px;z-index:3;display:flex;gap:6px}\
.w-hero .ind button{flex:1;background:none;border:0;padding:0;cursor:pointer;color:#fff;text-align:left;font-family:var(--w-f);font-size:10px;letter-spacing:.2em;text-transform:uppercase}\
.w-hero .ind i{display:block;height:2px;background:rgba(255,255,255,.35);margin-bottom:8px;overflow:hidden}\
.w-hero .ind i b{display:block;height:100%;width:0;background:#fff}\
.w-hero .ind button.on i b{animation:wbar 6s linear forwards}\
@keyframes wbar{to{width:100%}}\
.w-hero .ind button span{opacity:.6}.w-hero .ind button.on span{opacity:1}\
.w-dest{display:flex;gap:18px;overflow-x:auto;padding:28px 20px 8px;scrollbar-width:none}\
.w-dest::-webkit-scrollbar{display:none}\
.w-dest button{flex:none;width:72px;background:none;border:0;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:10px;font-family:var(--w-f);color:var(--w-tinta)}\
.w-dest .ar{width:72px;height:72px;border-radius:50%;padding:2.5px;background:conic-gradient(var(--w-terra),var(--w-arena),var(--w-terra2),var(--w-terra))}\
.w-dest .ar i{display:block;width:100%;height:100%;border-radius:50%;border:3px solid var(--w-bg);background:var(--w-lino) center/cover no-repeat}\
.w-dest b{font-size:10.5px;font-weight:500;letter-spacing:.16em;text-transform:uppercase}\
.w-ben{display:grid;grid-template-columns:1fr 1fr;border-block:1px solid var(--w-linea);margin-top:24px}\
.w-ben div{padding:20px 16px;display:flex;flex-direction:column;gap:8px;border-right:1px solid var(--w-linea);border-bottom:1px solid var(--w-linea)}\
.w-ben div:nth-child(2n){border-right:0}.w-ben div:nth-child(n+3){border-bottom:0}\
.w-ben svg{width:28px;height:28px;color:var(--w-terra)}\
.w-ben b{font-family:var(--w-s);font-size:22px;font-weight:500;line-height:1}\
.w-ben small{font-size:12.5px;color:var(--w-taupe);line-height:1.4}\
.w-amb{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:28px}\
.w-amb a{position:relative;display:block;aspect-ratio:3/4;overflow:hidden;background:var(--w-lino)}\
.w-amb a.an{grid-column:span 2;aspect-ratio:16/11}\
.w-amb img{width:100%;height:100%;object-fit:cover;transition:transform 1.4s cubic-bezier(.2,.8,.2,1)}\
.w-amb a:hover img{transform:scale(1.06)}\
.w-amb a:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(35,29,26,.6))}\
.w-amb .tx{position:absolute;left:14px;right:14px;bottom:14px;z-index:2;color:#fff;display:flex;align-items:flex-end;justify-content:space-between}\
.w-amb .tx small{display:block;font-size:10px;letter-spacing:.28em;text-transform:uppercase;opacity:.85}\
.w-amb .tx b{display:block;font-family:var(--w-s);font-size:30px;font-weight:400;line-height:1;margin-top:4px}\
.w-amb .tx svg{width:22px;height:22px;flex:none}\
.w-tabs{display:flex;gap:22px;overflow-x:auto;margin-top:26px;border-bottom:1px solid var(--w-linea);scrollbar-width:none}\
.w-tabs::-webkit-scrollbar{display:none}\
.w-tabs button{flex:none;background:none;border:0;padding:0 0 12px;font-family:var(--w-f);font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--w-taupe);cursor:pointer;border-bottom:1.5px solid transparent;margin-bottom:-1px}\
.w-tabs button.on{color:var(--w-tinta);border-color:var(--w-tinta)}\
.w-rail{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;margin:22px -20px 0;padding:0 20px 8px;scrollbar-width:none;min-height:420px}\
.w-rail::-webkit-scrollbar{display:none}\
.w-pc{flex:none;width:64vw;max-width:290px;scroll-snap-align:start;color:var(--w-tinta)}\
.w-pc .ft{position:relative;display:block;aspect-ratio:3/4;overflow:hidden;background:var(--w-lino)}\
.w-pc .ft img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s cubic-bezier(.2,.8,.2,1)}\
.w-pc:hover .ft img{transform:scale(1.05)}\
.w-pc .of{position:absolute;top:10px;left:10px;background:var(--w-terra);color:#fff;font-size:10px;font-weight:500;letter-spacing:.16em;padding:5px 8px}\
.w-pc .sin{position:absolute;top:10px;right:10px;background:var(--w-bg);color:var(--w-tinta);font-size:10px;letter-spacing:.16em;text-transform:uppercase;padding:5px 8px}\
.w-pc .mas{position:absolute;right:10px;bottom:10px;width:40px;height:40px;background:var(--w-bg);color:var(--w-tinta);display:grid;place-items:center}\
.w-pc .mas svg{width:20px;height:20px}\
.w-pc .nm{display:block;margin-top:12px;font-size:14px;line-height:1.35;font-weight:400;min-height:38px}\
.w-pc .pr{display:flex;align-items:baseline;gap:8px;margin-top:6px}\
.w-pc .pr b{font-size:17px;font-weight:500}\
.w-pc .pr s{font-size:12.5px;color:var(--w-taupe)}\
.w-pc .cu{display:block;font-size:12px;color:var(--w-terra);margin-top:3px}\
.w-sk{flex:none;width:64vw;max-width:290px;aspect-ratio:3/4;background:linear-gradient(90deg,var(--w-lino),var(--w-arena),var(--w-lino));background-size:200% 100%;animation:wsk 1.4s infinite}\
@keyframes wsk{to{background-position:-200% 0}}\
.w-edit{background:var(--w-lino)}\
.w-edit .ft{position:relative;aspect-ratio:4/5;overflow:hidden;margin-top:26px}\
.w-edit .ft img{width:100%;height:100%;object-fit:cover}\
.w-edit .ft .tag{position:absolute;left:14px;bottom:14px;background:var(--w-bg);padding:10px 14px;font-size:11px;letter-spacing:.2em;text-transform:uppercase}\
.w-mini{margin-top:18px;display:grid;gap:10px}\
.w-mini a{display:grid;grid-template-columns:70px 1fr 24px;gap:14px;align-items:center;background:var(--w-bg);padding:10px;border:1px solid var(--w-linea)}\
.w-mini img{width:70px;height:88px;object-fit:cover}\
.w-mini b{display:block;font-size:13.5px;font-weight:400;line-height:1.3}\
.w-mini span{display:block;font-size:15px;font-weight:500;margin-top:4px}\
.w-mini span s{font-size:12px;color:var(--w-taupe);font-weight:400;margin-left:6px}\
.w-mini svg{width:20px;height:20px;color:var(--w-taupe)}\
.w-reels .tr{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;margin:26px -20px 0;padding:0 20px;scrollbar-width:none}\
.w-reels .tr::-webkit-scrollbar{display:none}\
.w-reels figure{flex:none;margin:0;width:56vw;max-width:250px;aspect-ratio:9/16;position:relative;overflow:hidden;background:var(--w-arena);scroll-snap-align:start}\
.w-reels video{width:100%;height:100%;object-fit:cover}\
.w-reels figcaption{position:absolute;inset:auto 0 0 0;padding:60px 14px 14px;background:linear-gradient(transparent,rgba(35,29,26,.75));color:#fff;font-family:var(--w-s);font-style:italic;font-size:19px;line-height:1.15}\
.w-reels figcaption small{display:flex;align-items:center;gap:6px;font-family:var(--w-f);font-style:normal;font-size:9.5px;letter-spacing:.24em;text-transform:uppercase;margin-bottom:6px;opacity:.85}\
.w-reels figcaption svg{width:12px;height:12px}\
.w-club{position:relative;color:#fff;overflow:hidden}\
.w-club img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.w-club:before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(35,29,26,.25),rgba(35,29,26,.78));z-index:1}\
.w-club .in{position:relative;z-index:2;padding:120px 22px 44px}\
.w-club .t2{color:#fff}\
.w-club .t2 em{font-style:italic;color:#f3dcd2}\
.w-club p{color:rgba(255,255,255,.85);font-weight:300;font-size:15px;line-height:1.6;max-width:400px;margin:14px 0 22px}\
.w-club ul{list-style:none;padding:0;margin:0 0 24px;display:grid;gap:8px}\
.w-club li{display:flex;gap:10px;align-items:center;font-size:13px;letter-spacing:.04em}\
.w-club li:before{content:'';width:14px;height:1px;background:#f3dcd2}\
.w-ig .perf{display:flex;align-items:center;gap:14px;margin-top:24px}\
.w-ig .perf .av{width:58px;height:58px;border-radius:50%;flex:none;background:var(--w-bg) url(" + M + "wb-logo.png) center/62% no-repeat;border:1px solid var(--w-linea)}\
.w-ig .perf b{display:block;font-size:16px;font-weight:500}.w-ig .perf small{font-size:13px;color:var(--w-taupe)}\
.w-ig .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;margin-top:18px}\
.w-ig .g3 a{aspect-ratio:4/5;overflow:hidden;display:block}\
.w-ig .g3 img{width:100%;height:100%;object-fit:cover;transition:transform .9s}\
.w-ig .g3 a:hover img{transform:scale(1.07)}\
.w-ig .btn{width:100%;margin-top:18px}\
.w-cont{background:var(--w-tinta);color:var(--w-lino);text-align:center}\
.w-cont .lg{display:block;width:150px;height:75px;margin:0 auto 22px;background:var(--w-lino);-webkit-mask:url(" + M + "wb-logo.png) center/contain no-repeat;mask:url(" + M + "wb-logo.png) center/contain no-repeat}\
.w-cont .t2{color:var(--w-lino);font-size:clamp(34px,9vw,58px)}\
.w-cont .t2 em{font-style:italic;color:var(--w-terra2)}\
.w-cont .lead{color:rgba(244,237,228,.7);margin-left:auto;margin-right:auto}\
.w-cont .li{display:grid;gap:12px;margin:26px auto 0;max-width:360px;text-align:left}\
.w-cont .li a,.w-cont .li span{display:flex;gap:14px;align-items:center;padding:14px 0;border-bottom:1px solid rgba(244,237,228,.14);font-size:14px;color:var(--w-lino)}\
.w-cont .li svg{width:20px;height:20px;color:var(--w-terra2);flex:none}\
.w-cont .btn{margin-top:26px}\
.w-wa{position:fixed;right:16px;bottom:18px;z-index:9999;width:56px;height:56px;border-radius:50%;background:#25d366;color:#fff;display:grid;place-items:center;box-shadow:0 12px 28px rgba(35,29,26,.3)}\
.w-wa svg{width:29px;height:29px}\
.w-flcart{position:fixed;right:16px;bottom:84px;z-index:9999;width:56px;height:56px;border-radius:50%;background:var(--w-tinta);color:var(--w-bg);display:grid;place-items:center;border:0;cursor:pointer;box-shadow:0 12px 28px rgba(35,29,26,.3)}\
.w-flcart svg{width:24px;height:24px}\
.w-flcart i{position:absolute;top:-3px;right:-3px;min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:var(--w-terra);color:#fff;font-style:normal;font-size:11.5px;font-weight:600;font-family:var(--w-f);display:grid;place-items:center}\
.w-flcart.pop{animation:wpop .6s cubic-bezier(.2,.8,.2,1.4)}\
@keyframes wpop{40%{transform:scale(1.2)}}\
.template-product .w-wa{bottom:90px}.template-product .w-flcart{bottom:156px}\
.w-toast{position:fixed;left:50%;top:80px;z-index:100000;transform:translate(-50%,-16px);opacity:0;background:var(--w-tinta);color:var(--w-bg);font-family:var(--w-f);font-size:12px;letter-spacing:.14em;text-transform:uppercase;padding:14px 20px;display:flex;gap:10px;align-items:center;transition:all .45s cubic-bezier(.2,.8,.2,1);pointer-events:none;white-space:nowrap}\
.w-toast.on{opacity:1;transform:translate(-50%,0)}\
.w-toast i{width:8px;height:8px;border-radius:50%;background:var(--w-terra2)}\
.w-conf{margin:20px 0 4px;border-top:1px solid var(--w-linea);font-family:var(--w-f)}\
.w-conf div{display:flex;gap:14px;align-items:center;padding:14px 2px;border-bottom:1px solid var(--w-linea);font-size:13.5px;color:var(--w-taupe);line-height:1.4}\
.w-conf svg{width:24px;height:24px;color:var(--w-terra);flex:none}\
.w-conf b{display:block;color:var(--w-tinta);font-weight:500}\
.w-wab{display:flex!important;align-items:center;justify-content:center;gap:10px;height:54px;margin-top:10px;border:1px solid var(--w-tinta);color:var(--w-tinta)!important;font-family:var(--w-f);font-size:11.5px;letter-spacing:.22em;text-transform:uppercase;text-decoration:none!important}\
.w-wab svg{width:20px;height:20px;color:#25d366}\
.w-bar{position:fixed;left:0;right:0;bottom:0;z-index:9998;display:flex;align-items:center;gap:12px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(251,248,244,.97);backdrop-filter:blur(12px);border-top:1px solid var(--w-linea);transform:translateY(110%);transition:transform .45s cubic-bezier(.2,.8,.2,1);font-family:var(--w-f)}\
.w-bar.on{transform:none}\
.w-bar img{width:46px;height:58px;object-fit:cover}\
.w-bar b{display:block;font-size:12.5px;font-weight:400;line-height:1.25;max-width:42vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--w-tinta)}\
.w-bar span{font-weight:500;color:var(--w-tinta);font-size:15px}\
.w-bar .btn{margin-left:auto;height:48px;padding:0 18px;font-size:10.5px}\
.w-catban{position:relative;aspect-ratio:16/9;overflow:hidden;margin:8px 0 18px}\
.w-catban img{width:100%;height:100%;object-fit:cover}\
.w-catban:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(35,29,26,.7),transparent 70%)}\
.w-catban .tx{position:absolute;left:18px;bottom:18px;right:30%;z-index:2;color:#fff}\
.w-catban small{font-size:10px;letter-spacing:.3em;text-transform:uppercase}\
.w-catban b{display:block;font-family:var(--w-s);font-weight:400;font-style:italic;font-size:26px;line-height:1.05;margin-top:6px}\
.w-sv{position:fixed;inset:0;z-index:100000;background:#000;display:none;color:#fff}\
.w-sv.on{display:block}\
.w-sv .md{position:absolute;inset:0}\
.w-sv .md img,.w-sv .md video{width:100%;height:100%;object-fit:cover}\
.w-sv .bars{position:absolute;top:10px;left:10px;right:10px;display:flex;gap:4px;z-index:3}\
.w-sv .bars i{flex:1;height:2px;background:rgba(255,255,255,.35);overflow:hidden}\
.w-sv .bars i b{display:block;height:100%;width:0;background:#fff}\
.w-sv .hd{position:absolute;top:22px;left:12px;right:12px;z-index:3;display:flex;align-items:center;gap:10px;font-family:var(--w-f)}\
.w-sv .hd .av{width:34px;height:34px;border-radius:50%;background:#fff url(" + M + "wb-logo.png) center/62% no-repeat}\
.w-sv .hd b{font-size:13px;font-weight:500}.w-sv .hd small{opacity:.7;font-size:12px}\
.w-sv .hd .x{margin-left:auto;width:38px;height:38px;display:grid;place-items:center;background:none;border:0;color:#fff;cursor:pointer}\
.w-sv .hd .x svg{width:22px;height:22px}\
.w-sv .pie{position:absolute;left:0;right:0;bottom:0;z-index:3;padding:90px 20px 28px;background:linear-gradient(transparent,rgba(0,0,0,.75))}\
.w-sv .pie h4{font-family:var(--w-s);font-weight:400;font-size:34px;line-height:1;margin:0;color:#fff!important}\
.w-sv .pie .btn{margin-top:16px;height:48px}\
.w-sv .tap{position:absolute;top:70px;bottom:150px;z-index:2}.w-sv .tap.l{left:0;width:35%}.w-sv .tap.r{right:0;width:65%}\
.w-intro{position:fixed;inset:0;z-index:100001;background:var(--w-bg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;transition:opacity .9s ease,visibility .9s}\
.w-intro.fuera{opacity:0;visibility:hidden}\
.w-intro .lg{width:min(46vw,220px);aspect-ratio:2/1;background:linear-gradient(90deg,var(--w-tinta) 50%,rgba(35,29,26,.08) 50%);background-size:200% 100%;background-position:100% 0;-webkit-mask:url(" + M + "wb-logo.png) center/contain no-repeat;mask:url(" + M + "wb-logo.png) center/contain no-repeat;animation:wtinta 1.6s .2s cubic-bezier(.6,0,.2,1) forwards}\
@keyframes wtinta{to{background-position:0 0}}\
.w-intro small{font-family:var(--w-s);font-style:italic;font-size:20px;color:var(--w-terra);opacity:0;animation:wsub .9s 1.2s forwards}\
@keyframes wsub{to{opacity:1}}\
#modal-cart{background:var(--w-bg)!important;font-family:var(--w-f)!important}\
#modal-cart .modal-header{border-bottom:1px solid var(--w-linea)!important;font-family:var(--w-s)!important;font-size:28px!important;font-weight:400!important}\
#modal-cart .btn-primary{width:100%}\
.w-cartx{margin-top:18px;border-top:1px solid var(--w-linea);font-family:var(--w-f)}\
.w-cartx div{display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--w-linea);font-size:13px;color:var(--w-taupe)}\
.w-cartx svg{width:20px;height:20px;color:var(--w-terra);flex:none}\
.w-cartx b{color:var(--w-tinta);font-weight:500}\
.w-cartwa{display:flex!important;align-items:center;justify-content:center;gap:8px;margin-top:14px;font-family:var(--w-f);font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--w-tinta)!important;text-decoration:none!important}\
.w-cartwa svg{width:18px;height:18px;color:#25d366}\
/* ---- tienda completa ---- */\
body,body *:not(svg):not(path):not(.w-hero h1 *):not(.t2):not(.t2 *):not(.ser):not(.it){font-family:var(--w-f)!important}\
h1:not(.w *),h2:not(.w *),h3:not(.w *),.heading-block,.page-header-title,.section-title,.product-description-heading{font-family:var(--w-s)!important;font-weight:400!important;letter-spacing:-.01em!important;color:var(--w-tinta)!important}\
.heading-block.h2,#ns-block-alternative_heading{font-size:36px!important}\
.w-hero h1,.w-hero h1 *,.w .t2,.w .t2 *,.w .it,.w .ser,.w-amb .tx b,.w-ben b,.w-reels figcaption,.w-catban b,.w-sv .pie h4,.w-intro small,.w .num b{font-family:var(--w-s)!important}\
.w-reels figcaption small,.w-catban small,.w-amb .tx small{font-family:var(--w-f)!important}\
a{color:inherit}\
.text-accent,.js-offer-percentage,.product-offer-label{color:var(--w-terra)!important}\
.btn,.btn-primary,.btn-secondary,.btn-small{border-radius:0!important;letter-spacing:.2em!important;text-transform:uppercase!important;font-weight:500!important;box-shadow:none!important}\
.btn-primary,.btn-primary:hover{background:var(--w-tinta)!important;border-color:var(--w-tinta)!important;color:var(--w-bg)!important}\
.btn-secondary{background:transparent!important;border:1px solid var(--w-tinta)!important;color:var(--w-tinta)!important}\
.form-control,.form-select,select,input[type=text],input[type=email],input[type=tel],input[type=number],input[type=search],textarea{border-radius:0!important;border-color:var(--w-linea)!important;background:#fff!important}\
.js-item-product{text-align:left!important}\
.product-item-image-container{background:var(--w-lino)!important;border-radius:0!important}\
.product-item-name{font-size:14px!important;line-height:1.35!important;font-weight:400!important;color:var(--w-tinta)!important;margin-top:4px}\
.product-item-price{font-size:17px!important;font-weight:500!important;color:var(--w-tinta)!important}\
.product-item-price-compare,.product-price-compare,#compare_price_display{color:var(--w-taupe)!important;font-size:13px!important}\
.product-item-colors-bullet{width:14px!important;height:14px!important;border:1px solid var(--w-linea)!important}\
.wbpn{background:transparent!important;border:0!important;border-left:2px solid var(--w-terra)!important;border-radius:0!important;padding:2px 0 2px 10px!important;margin:8px 0!important;font-size:11.5px!important;line-height:1.45!important;color:var(--w-taupe)!important;box-shadow:none!important}\
.wbpn *{color:var(--w-taupe)!important;background:transparent!important}\
.wbpn strong{color:var(--w-tinta)!important;font-weight:500!important}\
.wbpn-i,.wbpn-h{display:none!important}\
.wbptc{background:transparent!important;border:0!important;padding:0!important;margin:4px 0!important;font-size:11.5px!important;color:var(--w-taupe)!important;border-radius:0!important}\
.wbptc svg{display:none!important}\
.wbptc strong{color:var(--w-terra)!important;font-weight:500!important}\
.js-product-stock,[class*=stock-msg],[class*=low-stock],.js-product-item-private [class*=stock]{color:var(--w-terra)!important;font-size:12px!important}\
.product-item-quick-shop-modal-trigger{background:transparent!important;color:var(--w-tinta)!important;border:1px solid var(--w-tinta)!important;width:100%!important;height:42px!important;font-size:10.5px!important;display:flex!important;align-items:center;justify-content:center}\
.product-item-quick-shop-modal-trigger *{color:var(--w-tinta)!important}\
.wbpts-box{background:var(--w-lino)!important;border:1px solid var(--w-linea)!important;border-radius:0!important;color:var(--w-tinta)!important}\
.wbpts-box *{color:var(--w-tinta)!important}\
.wbpts-box strong,.wbpts-box b{color:var(--w-terra)!important}\
.wbpts-link{color:var(--w-taupe)!important}\
.wbeg-n{background:var(--w-tinta)!important;color:var(--w-bg)!important;border-radius:0!important}\
.wbeg-n *{color:var(--w-bg)!important}\
.wbeg,.ship-free-rest-text,.ship-free-rest-message,.ship-free-rest-message *{color:var(--w-terra)!important}\
.shipping-progress-bar{background:var(--w-lino)!important;border-radius:0!important;border:0!important}\
.shipping-progress-bar svg{color:var(--w-terra)!important;fill:var(--w-terra)!important}\
.wbcl-fab{background:var(--w-bg)!important;color:var(--w-tinta)!important;border:1px solid var(--w-tinta)!important;border-radius:0!important;box-shadow:0 10px 24px rgba(35,29,26,.12)!important;letter-spacing:.14em;text-transform:uppercase;font-size:10.5px!important;font-weight:500!important;padding:10px 14px!important}\
.wbcl-fab *{color:var(--w-tinta)!important;fill:none}\
.product-free-shipping{background:var(--w-lino)!important;border:0!important;border-radius:0!important}\
.product-payments-link,.btn-link{color:var(--w-tinta)!important}\
.btn-variant,.js-insta-variant{border-radius:0!important;border-color:var(--w-linea)!important}\
.btn-variant.selected{border-color:var(--w-tinta)!important}\
.form-quantity{border-radius:0!important;border-color:var(--w-linea)!important}\
.notification,.notification-cart-inline{background:var(--w-bg)!important;border:1px solid var(--w-linea)!important;border-radius:0!important}\
.modal,.modal-content,.modal-body,.modal-header,.modal-footer,.nav-hamburger,.js-modal-private{background-color:var(--w-bg)!important}\
.modal-header{font-family:var(--w-s)!important;font-size:26px!important}\
.icon-text-item svg{color:var(--w-terra)!important}\
.label,.badge-offer,[class*=offer-label],.product-label{border-radius:0!important}\
.product-item .label-accent,.product-item [class*=label-offer],.js-offer-label{background:var(--w-terra)!important;color:#fff!important;letter-spacing:.14em}\
.footer-container,.section-footer{background:var(--w-lino)!important;color:var(--w-tinta)!important}\
.footer-container .h6,.footer-container h4,.footer-container [class*=title]{font-family:var(--w-s)!important;font-size:22px!important;font-weight:400!important;text-transform:none!important}\
.footer-container a{color:var(--w-tinta)!important}\
.section-reviews,.reviews,[class*=review]{font-family:var(--w-f)!important}\
[class*=review] .btn,[class*=review] button{border-radius:0!important}\
.swiper-pagination-bullet-active{background:var(--w-tinta)!important}\
.breadcrumbs,.breadcrumbs a{color:var(--w-taupe)!important;font-size:11px!important;letter-spacing:.14em;text-transform:uppercase}\
.product-item-stock-notice,.product-stock-alert,.text-stock{color:var(--w-taupe)!important;font-size:11.5px!important;font-weight:400!important;letter-spacing:.02em}\
.product-stock-alert{font-size:13px!important;color:var(--w-terra)!important}\
.wbep{background:var(--w-tinta)!important;color:var(--w-bg)!important;border-radius:0!important;border:0!important;letter-spacing:.06em;font-size:12.5px!important}\
.wbep *{color:var(--w-bg)!important}\
.bar-progress-active,.js-bar-progress-active{background:var(--w-terra)!important}\
.wbcl-cart{background:var(--w-lino)!important;border:1px solid var(--w-linea)!important;border-radius:0!important;color:var(--w-tinta)!important}\
.wbcl-cart *{color:var(--w-tinta)!important}\
.wbcl-cart strong,.wbcl-cart a{color:var(--w-terra)!important}\
.wbfx summary span{background:transparent!important;color:var(--w-tinta)!important;border:1px solid var(--w-linea)!important;border-radius:0!important;letter-spacing:.14em;text-transform:uppercase;font-size:10px!important}\
.wbfx summary{font-family:var(--w-s)!important;font-size:20px!important}\
.cart-totals-promotions,.promotions-wrapper,.payment-discount-price-cart-container,.payment-discount-price-cart-container *{color:var(--w-taupe)!important}\
.cart-item-discount-badge,.notification-cart-discount-badge,.product-item-discount{color:var(--w-terra)!important;background:transparent!important;font-weight:500!important}\
html body .wbeg,html body .wbeg *,html body .wbeg-on,html body .wbeg-on *,html body .ship-free-rest-message,html body .ship-free-rest-message *,html body .ship-free-rest-text{color:var(--w-terra)!important}\
html body .bar-progress-active,html body .js-bar-progress-active,html body .shipping-progress-bar .bar-progress-active{background:var(--w-terra)!important;background-color:var(--w-terra)!important;border-color:var(--w-terra)!important}\
html body .wbep .bar-progress-active,html body .wbep [class*=bar]{background:var(--w-terra)!important}\
.nav-hamburger .nav-list-link,.nav-hamburger .nav-item>a,.nav-hamburger .nav-list-panel-link{font-family:var(--w-s)!important;font-size:24px!important;text-transform:none!important;letter-spacing:0!important;color:var(--w-tinta)!important;padding-top:14px!important;padding-bottom:14px!important}\
.nav-hamburger .nav-item{border-color:var(--w-linea)!important}\
html body .js-ship-free-rest svg,html body .js-ship-free-rest svg *{color:var(--w-terra)!important;stroke:var(--w-terra)!important;fill:var(--w-terra)!important}\
html body .js-ship-free-rest .progress-bar-title,html body .js-ship-free-rest .progress-bar-title *,html body .js-ship-free-rest .progress-bar-icon,html body .js-ship-free-rest .progress-bar-icon *{color:var(--w-terra)!important}\
html body .js-ship-free-rest .js-bar-progress-active,html body .js-ship-free-rest .bar-progress-active,html body .js-ship-free-rest [class*=bar-progress-active]{background:var(--w-terra)!important;background-color:var(--w-terra)!important;border-color:var(--w-terra)!important}\
html body .js-ship-free-rest [class*=bar-progress-active]::after,html body .js-ship-free-rest [class*=bar-progress-active]::before{background:var(--w-terra)!important;border-color:var(--w-terra)!important}\
.w-rev{background:var(--w-bg)!important;padding:56px 0 40px!important;margin:0!important}\
.w-rev .w-revcab{padding:0 22px 18px}\
.w-rev .js-nubesdk-slot{padding:0 6px}\
.w-rev [class*=card],.w-rev .swiper-slide>div{border-radius:0!important;border:1px solid var(--w-linea)!important;box-shadow:none!important;background:#fff!important}\
.w-rev button:not(.swiper-button-prev):not(.swiper-button-next),.w-rev .btn,.w-rev a[class*=btn]{background:transparent!important;color:var(--w-tinta)!important;border:1px solid var(--w-tinta)!important;border-radius:0!important;letter-spacing:.18em;text-transform:uppercase;font-size:10.5px!important;font-weight:500!important}\
.w-rev [class*=star],.w-rev .fa-star{color:var(--w-terra)!important;fill:var(--w-terra)!important}\
.js-item-product .btn-primary,.js-item-product .btn-small,.js-item-product input.js-addtocart{background:transparent!important;color:var(--w-tinta)!important;border:1px solid var(--w-tinta)!important;width:100%!important;height:42px!important;font-size:10.5px!important}\
.btn-whatsapp,.js-btn-fixed-bottom.btn-whatsapp{display:none!important}\
.template-product .w-wa{bottom:92px}\
.w-px{background:var(--w-bg);padding:8px 0 10px}\
.w-px .cab{padding:44px 22px 18px}\
.w-px .t2{font-size:34px}\
.w-pxv{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0 16px}\
.w-pxv figure{position:relative;margin:0;aspect-ratio:9/16;overflow:hidden;background:var(--w-lino)}\
.w-pxv video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.w-pxv figcaption{position:absolute;left:0;right:0;bottom:0;padding:30px 12px 12px;background:linear-gradient(transparent,rgba(20,16,14,.7));color:#fff;font-size:10px;letter-spacing:.16em;text-transform:uppercase}\
.w-pxv figcaption svg{width:10px;height:10px;display:inline-block;vertical-align:-1px;margin-right:4px}\
.w-pxs{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:0 16px;margin-top:10px}\
.w-pxs img{width:100%;aspect-ratio:1;object-fit:cover;display:block}\
.w-pxp{padding:0 22px}\
.w-pxp li{display:flex;gap:14px;align-items:flex-start;padding:16px 0;border-bottom:1px solid var(--w-linea);list-style:none}\
.w-pxp li i{font-family:var(--w-s);font-style:italic;font-size:22px;color:var(--w-terra);line-height:1;min-width:26px}\
.w-pxp li b{display:block;font-family:var(--w-s);font-size:21px;font-weight:400;line-height:1.15}\
.w-pxp li span{display:block;font-size:13px;color:var(--w-taupe);line-height:1.5;margin-top:4px}\
.w-pxp ul{margin:0;padding:0}\
.w-pxh{position:relative;margin:34px 0 0;min-height:520px;overflow:hidden;color:#fff;display:flex;align-items:flex-end}\
.w-pxh video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.w-pxh:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,16,14,.05) 30%,rgba(20,16,14,.78))}\
.w-pxh .tx{position:relative;z-index:1;padding:28px 22px}\
.w-pxh .tx small{font-size:10.5px;letter-spacing:.3em;text-transform:uppercase;opacity:.8}\
.w-pxh .tx b{display:block;font-family:var(--w-s);font-weight:400;font-size:36px;line-height:1.02;margin:8px 0 16px}\
.w-pxh .tx b em{color:#f1d9cf}\
.w-pxr{padding:0 16px}\
.w-pxr .w-mini a{background:#fff}\
.w-crec{margin:6px 0 14px;padding:18px 0 16px;border-top:1px solid var(--w-linea);border-bottom:1px solid var(--w-linea);background:var(--w-lino)}\
.w-crec .hd{padding:0 16px}\
.w-crec .hd small{display:block;font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:var(--w-taupe)}\
.w-crec .hd b{display:block;font-family:var(--w-s);font-weight:400;font-size:26px;line-height:1.05;margin-top:4px;color:var(--w-tinta)}\
.w-crec .hd em{color:var(--w-terra)}\
.w-crec .tip{display:flex;gap:12px;align-items:flex-start;margin:14px 16px 4px;padding:12px 14px;background:var(--w-bg);border:1px solid var(--w-linea)}\
.w-crec .tip svg{width:20px;height:20px;flex:none;color:var(--w-terra);margin-top:2px}\
.w-crec .tip span{font-size:12.5px;line-height:1.5;color:var(--w-taupe)}\
.w-crec .tip b{display:block;color:var(--w-tinta);font-weight:500;font-size:11px;letter-spacing:.18em;text-transform:uppercase;margin-bottom:2px}\
.w-crec .rl{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:12px 16px 2px;scrollbar-width:none}\
.w-crec .rl::-webkit-scrollbar{display:none}\
.w-crec .cc{flex:0 0 138px;scroll-snap-align:start;display:flex;flex-direction:column;background:var(--w-bg);border:1px solid var(--w-linea)}\
.w-crec .ft{position:relative;display:block;aspect-ratio:4/5;overflow:hidden;background:#fff}\
.w-crec .ft img{width:100%;height:100%;object-fit:cover}\
.w-crec .ft i{position:absolute;left:6px;top:6px;background:var(--w-terra);color:#fff;font-style:normal;font-size:9px;letter-spacing:.14em;padding:3px 6px}\
.w-crec .nm{padding:8px 9px 0;font-size:11.5px;line-height:1.3;color:var(--w-tinta);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:30px}\
.w-crec .pr{padding:4px 9px 0;font-size:13px}\
.w-crec .pr b{font-weight:500;color:var(--w-tinta)}\
.w-crec .pr s{margin-left:5px;font-size:10.5px;color:var(--w-taupe)}\
.w-crec button{margin:8px 9px 9px;height:34px;border:1px solid var(--w-tinta);background:transparent;color:var(--w-tinta);font-family:var(--w-f);font-size:10px;letter-spacing:.18em;text-transform:uppercase;cursor:pointer}\
.w-crec button.cargando{opacity:.6}\
.w-crec button.listo{background:var(--w-tinta);color:var(--w-bg)}\
@media(min-width:900px){.w-amb{grid-template-columns:repeat(4,1fr)}.w-amb a.an{aspect-ratio:auto}.w-ben{grid-template-columns:repeat(4,1fr)}.w-ben div{border-bottom:0!important;border-right:1px solid var(--w-linea)!important}.w-pc,.w-sk{width:280px}.w-edit .in{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}}\
@media(prefers-reduced-motion:reduce){.w *{animation:none!important;transition:none!important}.w .rv{opacity:1;transform:none}}";
  var st = document.createElement('style');
  st.id = 'wb-nevux-css';
  st.textContent = css;
  document.head.appendChild(st);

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
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { var v = e.target; if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }, { threshold: 0.25 });
    $$('video[data-auto]', root).forEach(function (v) { io.observe(v); });
  }

  // ---------- productos en vivo ----------
  var cache = {};
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html');
      return $$('.js-item-product', doc).map(function (it) {
        var a = $('a[title]', it), img = $('img', it), v = {};
        try { var vv = JSON.parse(it.getAttribute('data-variants') || '[]'); v = vv.filter(function (x) { return x.available; })[0] || vv[0] || {}; } catch (e) {}
        var ss = img ? (img.getAttribute('data-srcset') || img.getAttribute('srcset') || '') : '';
        var m = ss.match(/(\/\/[^\s,]+)/);
        var src = m ? 'https:' + m[1].replace(/-\d+-0\.(webp|jpg|png)/, '-640-0.$1') : '';
        return {
          url: a ? a.getAttribute('href').split('?')[0] : '#',
          nombre: a ? a.getAttribute('title') : '',
          img: src,
          precio: v.price_number || 0,
          antes: v.compare_at_price_number || 0,
          precioTxt: (v.price_short || '').replace(/,00$/, ''),
          antesTxt: (v.compare_at_price_short || '').replace(/,00$/, ''),
          hay: v.available !== false,
          pid: v.product_id || it.getAttribute('data-product-id'),
          ops: [v.option0, v.option1, v.option2].filter(function (o) { return o != null; })
        };
      }).filter(function (p) { return p.img; });
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function off(p) { return p.antes > p.precio && p.precio ? Math.round((1 - p.precio / p.antes) * 100) : 0; }
  function tarjeta(p) {
    var o = off(p);
    return '<a class="w-pc" href="' + p.url + '"><span class="ft"><img decoding="async" src="' + p.img + '" alt="' + p.nombre + '">' +
      (o ? '<span class="of">' + o + '% OFF</span>' : '') + (p.hay ? '' : '<span class="sin">Sin stock</span>') +
      '<span class="mas">' + ICO.fl + '</span></span><span class="nm">' + p.nombre + '</span>' +
      '<span class="pr"><b>' + p.precioTxt + '</b>' + (o ? '<s>' + p.antesTxt + '</s>' : '') + '</span>' +
      (p.precio ? '<span class="cu">3 cuotas sin interés de ' + plata(p.precio / 3) + '</span>' : '') + '</a>';
  }
  function llenarRail(rail, ruta) {
    rail.innerHTML = '<span class="w-sk"></span><span class="w-sk"></span><span class="w-sk"></span>';
    traer(ruta).then(function (ps) {
      ps = ps.slice().sort(function (a, b) { return b.hay - a.hay; });
      rail.innerHTML = ps.length ? ps.slice(0, 12).map(tarjeta).join('') : '';
      rail.scrollLeft = 0;
    });
  }
  function mini(cont, ruta, n) {
    traer(ruta).then(function (ps) {
      cont.innerHTML = ps.filter(function (p) { return p.hay; }).slice(0, n).map(function (p) {
        return '<a href="' + p.url + '"><img src="' + p.img + '" alt=""><span><b>' + p.nombre + '</b><span>' + p.precioTxt + (off(p) ? '<s>' + p.antesTxt + '</s>' : '') + '</span></span>' + ICO.fl + '</a>';
      }).join('');
    });
  }

  // ---------- historias destacadas ----------
  var HIST = [
    { t: 'Dormitorio', ico: M + 'i_cama3.jpg', url: '/dormitorio/', s: [M + 'i_cama3.jpg', M + 'i_berlin.jpg', M + 'i_cama1.jpg', M + 'i_cama2.jpg', M + 'i_cama4.jpg'] },
    { t: 'Baño', ico: M + 'i_bano4.jpg', url: '/bano/', s: [M + 'i_bano1.jpg', M + 'i_bano2.jpg', M + 'i_bano3.jpg', M + 'i_bano4.jpg'] },
    { t: 'Fiestas', ico: M + 'i_fiestas4.jpg', url: '/productos/', s: [M + 'i_fiestas1.jpg', M + 'i_fiestas2.jpg', M + 'i_fiestas3.jpg', M + 'i_fiestas4.jpg'] },
    { t: 'Ofertas', ico: M + 'i_sale.jpg', url: '/productos/', s: [M + 'i_sale.jpg', M + 'i_envios.jpg'] },
    { t: 'Club WB', ico: M + 'i_club.jpg', url: '/account/register', s: [M + 'i_club.jpg'] }
  ];
  var sv, svI = 0, svJ = 0, svT;
  function abrir(i) {
    if (!sv) {
      sv = h('<div class="w w-sv"><div class="md"></div><div class="bars"></div><div class="hd"><span class="av"></span><b>whitebrand.oficial</b><small></small><button class="x" aria-label="Cerrar">' + ICO.x + '</button></div><span class="tap l"></span><span class="tap r"></span><div class="pie"></div></div>');
      body.appendChild(sv);
      $('.x', sv).onclick = cerrar;
      $('.tap.l', sv).onclick = function () { paso(-1); };
      $('.tap.r', sv).onclick = function () { paso(1); };
    }
    HIST[i].s.forEach(function (u) { var im = new Image(); im.src = u; });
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
    var g = HIST[svI];
    $('.hd small', sv).textContent = g.t;
    $('.bars', sv).innerHTML = g.s.map(function (_, k) { return '<i><b style="width:' + (k < svJ ? '100%' : '0') + '"></b></i>'; }).join('');
    $('.md', sv).innerHTML = '<img src="' + g.s[svJ] + '" alt="">';
    $('.pie', sv).innerHTML = '<h4>' + g.t + '</h4><a class="btn cl" href="' + g.url + '">' + (g.t === 'Club WB' ? 'Registrarme' : 'Ver productos') + ICO.fl + '</a>';
    var bar = $$('.bars i b', sv)[svJ];
    bar.style.transition = 'width 5000ms linear';
    requestAnimationFrame(function () { bar.style.width = '100%'; });
    svT = setTimeout(function () { paso(1); }, 5000);
  }

  // ---------- portada ----------
  function portada() {
    var main = $('main') || $('footer');
    if (!main || $('.w-home')) return;
    var cinta = ['50% OFF en toda la tienda', '3 cuotas sin interés', 'Envío gratis desde $150.000', 'Sumá puntos con cada compra'];
    var c4 = cinta.concat(cinta, cinta, cinta).map(function (t) { return '<span>' + t + '</span>'; }).join('');
    var html = '<div class="w w-home">' +
      '<div class="w-cinta"><div class="tr">' + c4 + '</div></div>' +
      '<section class="w-hero">' + HERO.map(function (s, i) { return '<div class="sl' + (i ? '' : ' on') + '"><img src="' + s.img + '" alt="" ' + (i ? 'loading="lazy"' : 'fetchpriority="high"') + '></div>'; }).join('') +
        '<div class="ind">' + HERO.map(function (s, i) { return '<button data-i="' + i + '"' + (i ? '' : ' class="on"') + '><i><b></b></i><span>' + s.t + '</span></button>'; }).join('') + '</div>' +
        '<div class="tx"><span class="eb">Blanquería & Bazar · White Brand</span>' +
        '<h1><span class="l"><span style="animation-delay:.2s">Tu casa,</span></span><span class="l"><span style="animation-delay:.4s"><em>nivel hotel.</em></span></span></h1>' +
        '<p>Sábanas, toallas, cortinas, alfombras y vajilla para renovar cada espacio. Hoy con 50% OFF y 3 cuotas sin interés.</p>' +
        '<div class="bt"><a class="btn cl" href="/productos/">Comprar ahora' + ICO.fl + '</a><a class="btn lb" href="#w-amb">Elegí tu espacio</a></div></div>' +
      '</section>' +
      '<div class="w-dest">' + HIST.map(function (g, i) { return '<button data-h="' + i + '"><span class="ar"><i style="background-image:url(' + g.ico + ')"></i></span><b>' + g.t + '</b></button>'; }).join('') + '</div>' +
      '<div class="w-ben rv">' +
        '<div>' + ICO.etiqueta + '<b>50% OFF</b><small>En todos los productos</small></div>' +
        '<div>' + ICO.tarjeta + '<b>3 cuotas</b><small>Sin interés y sin mínimo de compra</small></div>' +
        '<div>' + ICO.camion + '<b>Envíos</b><small>A domicilio o sucursal. Gratis desde $150.000</small></div>' +
        '<div>' + ICO.regalo + '<b>Club WB</b><small>Sumá puntos y canjealos por premios</small></div>' +
      '</div>' +
      '<section class="sec" id="w-amb"><div class="wrap"><div class="rv"><span class="num"><b>N°01</b>Ambientes</span><h2 class="t2">Elegí qué <span class="it">renovar.</span></h2></div>' +
        '<div class="w-amb">' +
          amb('/dormitorio/', 'Dormitorio', 'Sábanas y acolchados', 'an', '') +
          amb('/bano/', 'Baño', 'Toallas y cortinas', '', '') +
          amb('/alfombras-para-ambientes/', 'Alfombras', 'Para cada ambiente', '', '') +
          amb('/cocina/', 'Cocina', 'Mesa y cocina', '', '') +
          amb('/comedor-living-1rz4h/', 'Living', 'Comedor y living', '', '') +
          amb('/bazar/', 'Bazar', 'Vasos, floreros y vajilla', 'an', '') +
        '</div></div></section>' +
      '<section class="sec" style="padding-top:0"><div class="wrap"><div class="rv"><span class="num"><b>N°02</b>La selección</span><h2 class="t2">Lo que más <span class="it">se lleva.</span></h2></div>' +
        '<div class="w-tabs"><button class="on" data-r="/productos/">Más vendidos</button><button data-r="/dormitorio/">Dormitorio</button><button data-r="/bano/">Baño</button><button data-r="/alfombras-para-ambientes/">Alfombras</button><button data-r="/cocina/">Cocina</button><button data-r="/bazar/">Bazar</button></div>' +
        '<div class="w-rail" id="w-rail"></div></div></section>' +
      '<section class="sec w-edit"><div class="wrap in"><div class="rv"><span class="num"><b>N°03</b>Dormitorio</span><h2 class="t2">Una cama bien vestida <span class="it">cambia todo.</span></h2>' +
        '<p class="lead">A veces, renovar la habitación empieza por algo tan simple como cambiar las sábanas. Elegí tu color y transformá tu espacio.</p></div>' +
        '<div class="rv"><div class="ft"><img loading="lazy" src="' + M + 'i_berlin.jpg" alt=""></div><div class="w-mini" data-m="/dormitorio/"></div>' +
        '<a class="btn os" style="width:100%;margin-top:14px" href="/dormitorio/">Ver todo dormitorio' + ICO.fl + '</a></div></div></section>' +
      '<section class="sec"><div class="wrap in"><div class="rv"><span class="num"><b>N°04</b>Baño</span><h2 class="t2">Tu baño también <span class="it">merece un cambio.</span></h2>' +
        '<p class="lead">Toallas, toallones, cortinas y alfombras para el espacio que usás todos los días.</p></div>' +
        '<div class="rv"><div class="ft" style="position:relative;aspect-ratio:4/5;overflow:hidden;margin-top:26px"><img loading="lazy" style="width:100%;height:100%;object-fit:cover" src="' + M + 'i_bano3.jpg" alt=""></div><div class="w-mini" data-m="/bano/"></div>' +
        '<a class="btn ln" style="width:100%;margin-top:14px" href="/bano/">Ver todo baño' + ICO.fl + '</a></div></div></section>' +
      '<section class="sec w-reels" style="padding-top:12px"><div class="wrap"><div class="rv"><span class="num"><b>N°05</b>En casa</span><h2 class="t2">Así lo <span class="it">viven.</span></h2></div>' +
        '<div class="tr">' +
          reel('v_hotel', 'Tu cama estilo hotel, a mitad de precio') +
          reel('v_sabanas', 'Renovar empieza por las sábanas') +
          reel('v_sets', 'Sets para sumar comodidad') +
          reel('v_sillas', 'Renová tus sillas sin cambiarlas') +
          reel('v_almohadones', 'Almohaditas para tu comedor') +
        '</div></div></section>' +
      '<section class="w-club rv"><img loading="lazy" src="' + HERO[2].img + '" alt=""><div class="in"><span class="num" style="color:#f3dcd2"><b style="color:#fff">N°06</b>Club White Brand</span>' +
        '<h2 class="t2">Comprá, sumá <em>y canjeá.</em></h2><p>Cada compra en White Brand te acerca a tu próximo regalo para la casa. Registrarte es gratis y tus puntos no se pierden.</p>' +
        '<ul><li>10 puntos extra al registrarte</li><li>Puntos en cada compra</li><li>Canje por descuentos en la tienda</li></ul>' +
        '<a class="btn cl" href="/account/register">Registrarme y sumar' + ICO.fl + '</a></div></section>' +
      '<section class="sec w-ig"><div class="wrap"><div class="rv"><span class="num"><b>N°07</b>Instagram</span><h2 class="t2">Ideas para <span class="it">tu casa.</span></h2></div>' +
        '<a class="perf" href="' + IG + '" target="_blank" rel="noopener"><span class="av"></span><span><b>@whitebrand.oficial</b><small>Novedades, ideas y ofertas</small></span></a>' +
        '<div class="g3">' + ['i_cama1', 'i_bano2', 'i_envios', 'i_cama2', 'i_fiestas4', 'i_bano1', 'i_cama4', 'i_sale', 'i_bano3'].map(function (n) { return '<a href="' + IG + '" target="_blank" rel="noopener"><img loading="lazy" src="' + M + n + '.jpg" alt=""></a>'; }).join('') + '</div>' +
        '<a class="btn ln" href="' + IG + '" target="_blank" rel="noopener">' + ICO.ig + 'Seguinos</a></div></section>' +
      '<section class="sec w-cont"><div class="wrap"><span class="lg" role="img" aria-label="White Brand"></span><h2 class="t2">¿Te ayudamos <em>a elegir?</em></h2>' +
        '<p class="lead">Escribinos y te asesoramos con medidas, colores y combinaciones.</p>' +
        '<div class="li"><a href="' + wa('Hola White Brand! Quiero hacer una consulta') + '" target="_blank" rel="noopener">' + ICO.wa + '+54 9 11 2281-8065</a><a href="mailto:Whitebrand.oficial@gmail.com">' + ICO.mail + 'Whitebrand.oficial@gmail.com</a><span>' + ICO.pin + 'Argerich 383</span></div>' +
        '<a class="btn cl" href="' + wa('Hola White Brand! Me ayudan a elegir?') + '" target="_blank" rel="noopener">' + ICO.wa + 'Escribinos por WhatsApp</a></div></section>' +
    '</div>';
    var nodo = h(html);
    main.parentNode.insertBefore(nodo, main);
    // hero
    var sls = $$('.w-hero .sl', nodo), bts = $$('.w-hero .ind button', nodo), cur = 0, ht;
    function ir(i) {
      sls[cur].classList.remove('on'); bts[cur].classList.remove('on');
      cur = i; sls[cur].classList.add('on'); void bts[cur].offsetWidth; bts[cur].classList.add('on');
      clearTimeout(ht); ht = setTimeout(function () { ir((cur + 1) % sls.length); }, 6000);
    }
    bts.forEach(function (b) { b.onclick = function () { ir(+b.getAttribute('data-i')); }; });
    ht = setTimeout(function () { ir(1); }, 6000);
    $$('.w-dest button', nodo).forEach(function (b) { b.onclick = function () { abrir(+b.getAttribute('data-h')); }; });
    var rail = $('#w-rail', nodo);
    llenarRail(rail, '/productos/');
    $$('.w-tabs button', nodo).forEach(function (b) { b.onclick = function () { $$('.w-tabs button', nodo).forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); llenarRail(rail, b.getAttribute('data-r')); }; });
    $$('.w-mini', nodo).forEach(function (c) { mini(c, c.getAttribute('data-m'), 3); });
    $$('.w-amb a[data-r]', nodo).forEach(function (a) {
      traer(a.getAttribute('data-r')).then(function (ps) { var im = $('img', a); if (ps[0] && !im.getAttribute('src')) im.src = ps[0].img; });
    });
    var intentos = 0;
    (function moverResenas() {
      var host = $('.vrn-widget-host');
      if (host && host.shadowRoot && host.shadowRoot.textContent.length > 20) {
        if (host.getAttribute('data-w')) return; host.setAttribute('data-w', '1');
        var slot = host.closest('.js-nubesdk-slot') || host;
        var sec = document.createElement('section'); sec.className = 'w w-rev';
        sec.innerHTML = '<div class="w-revcab"><p class="num"><b>N°</b>Opiniones</p><h2 class="t2">Lo que dicen <span class="it">quienes compran.</span></h2></div>';
        slot.insertAdjacentElement('beforebegin', sec); sec.appendChild(slot);
        var st = document.createElement('style');
        st.textContent = ':host{all:initial}*{font-family:Jost,sans-serif!important}' +
          '[class*=title]:not([class*=item]),h2,h3{font-family:"Cormorant Garamond",serif!important;font-weight:400!important}' +
          '.vrn-hfr-header-row>*:first-child{display:none!important}' +
          'button,[class*=btn]{background:transparent!important;color:#231d1a!important;border:1px solid #231d1a!important;border-radius:0!important;letter-spacing:.18em!important;text-transform:uppercase!important;font-size:10.5px!important;font-weight:500!important;box-shadow:none!important}' +
          '[class*=card],[class*=review-item],[class*=slide]>div{border-radius:0!important;box-shadow:none!important;border-color:#e6dccf!important;background:#fff!important}' +
          '[class*=star],svg[class*=star] *{color:#a3564a!important;fill:#a3564a!important}' +
          '[class*=avatar]{background:#f4ede4!important;color:#a3564a!important;font-family:"Cormorant Garamond",serif!important}' +
          '.vrn-root,.vrn-container,[class*=wrap],[class*=inner]{background:transparent!important}' +
          '[class*=arrow],[class*=nav] button,[class*=prev],[class*=next]{border-radius:0!important;letter-spacing:0!important}';
        host.shadowRoot.appendChild(st);
      } else if (++intentos < 600) setTimeout(moverResenas, 500);
    })();
    revelar(nodo); videosVisibles(nodo);
  }
  function amb(url, t, chico, extra, img) {
    return '<a class="rv ' + extra + '" href="' + url + '" data-r="' + url + '"><img loading="lazy" ' + (img ? 'src="' + img + '"' : '') + ' alt="' + t + '"><span class="tx"><span><small>' + chico + '</small><b>' + t + '</b></span>' + ICO.fl + '</span></a>';
  }
  function reel(n, t) { return '<figure>' + vid(n) + '<figcaption><small>' + ICO.play + '@whitebrand.oficial</small>' + t + '</figcaption></figure>'; }

  // ---------- comunes ----------
  function logo() {
    var img = $('.logo-img');
    if (img && !$('.w-logo')) { img.style.display = 'none'; img.insertAdjacentHTML('afterend', '<span class="w-logo" role="img" aria-label="White Brand"></span>'); }
  }
  function flotantes() {
    if ($('.w-wa')) return;
    var n = $('.js-product-name');
    var t = T === 'product' && n ? 'Hola White Brand! Quiero consultar por: ' + n.textContent.trim() : 'Hola White Brand! Quiero hacer una consulta';
    body.appendChild(h('<a class="w-wa" href="' + wa(t) + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + ICO.wa + '</a>'));
  }
  function firma() {
    if (window.__nvxFirma || $('script[src*="nevux.ar/firma.js"]')) return;
    var sc = document.createElement('script'); sc.src = 'https://nevux.ar/firma.js'; sc.defer = true; document.head.appendChild(sc);
  }
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent, 10) || 0 : 0; }
  function abrirCarrito() { var b = $('[data-target="#modal-cart"], [data-toggle="#modal-cart"]'); if (b) b.click(); }
  function carrito() {
    var modal = $('#modal-cart');
    if (!modal || $('.w-toast')) return;
    var fl = h('<i></i>');
    var toast = h('<div class="w w-toast"><i></i>Agregado a tu carrito</div>');
    body.appendChild(toast);
    function pintar() {}
    pintar();
    var w = $('.js-cart-widget-amount');
    if (w && 'MutationObserver' in window) {
      var antes = cantidad();
      new MutationObserver(function () {
        var n = cantidad(); pintar();
        if (n > antes) {
          toast.classList.add('on'); setTimeout(function () { toast.classList.remove('on'); }, 1800);
        }
        antes = n;
        setTimeout(function () { cartRec(true); }, 700);
      }).observe(w, { childList: true, characterData: true, subtree: true });
    }
    var sub = $('.js-ajax-cart-submit', modal) || $('[type=submit]', modal);
    var ref = sub ? (sub.closest('div') || sub) : null;
    if (ref && !$('.w-cartx', modal)) {
      ref.parentNode.appendChild(h('<div class="w-cartx"><div>' + ICO.tarjeta + '<span><b>3 cuotas sin interés</b> sin mínimo de compra</span></div><div>' + ICO.camion + '<span><b>Envío gratis</b> desde $150.000</span></div><div>' + ICO.regalo + '<span><b>Sumás puntos</b> con esta compra</span></div></div>'));
      ref.parentNode.appendChild(h('<a class="w-cartwa" href="' + wa('Hola White Brand! Tengo una consulta antes de terminar mi compra') + '" target="_blank" rel="noopener">' + ICO.wa + '¿Dudas? Escribinos</a>'));
    }
  }

  // ---------- carrito: complementos e ideas ----------
  var COMP = {
    bano: { r: ['/bano/', '/alfombras-para-ambientes/'], tip: 'Combiná la cortina con toallas y alfombra en el mismo tono: el baño se ve más ordenado y más grande.' },
    alfombras: { r: ['/alfombras-para-ambientes/', '/bano/'], tip: 'Una alfombra chica al lado de la cama o la ducha suma calidez sin cambiar nada más.' },
    dormitorio: { r: ['/dormitorio/', '/comedor-living-1rz4h/'], tip: 'Para una cama nivel hotel: sábanas lisas, un acolchado neutro y almohadones que repitan un color.' },
    living: { r: ['/comedor-living-1rz4h/', '/dormitorio/'], tip: 'Mezclá dos texturas en los almohadones y repetí un color de la alfombra o las cortinas.' },
    cocina: { r: ['/cocina/', '/bazar/'], tip: 'Una mesa linda se arma con tres cosas: mantel, vajilla del mismo tono y un detalle que destaque.' }
  };
  function ambienteDe(t) {
    t = (t || '').toLowerCase();
    if (/baño|bano|toalla|cortina/.test(t)) return 'bano';
    if (/alfombra/.test(t)) return 'alfombras';
    if (/sábana|sabana|acolchado|manta|almohada|cubrecama|frazada/.test(t)) return 'dormitorio';
    if (/almohad|silla|funda|living|cortina/.test(t)) return 'living';
    if (/vaso|vajilla|plato|copa|taza|frasco|florero|mantel|cocina|bazar|organizador|escurridor/.test(t)) return 'cocina';
    return 'dormitorio';
  }
  function agregarRapido(p, btn) {
    var f = document.createElement('form'); f.method = 'post'; f.action = '/comprar/'; f.style.display = 'none';
    var html = '<input type="hidden" name="add_to_cart" value="' + p.pid + '"><input type="hidden" name="quantity" value="1">';
    p.ops.forEach(function (o, i) { html += '<input type="hidden" name="variation[' + i + ']" value="' + String(o).replace(/"/g, '&quot;') + '">'; });
    f.innerHTML = html + '<input type="submit" class="js-addtocart">'; body.appendChild(f);
    btn.classList.add('cargando'); btn.textContent = 'Agregando…';
    function ok() { btn.classList.remove('cargando'); btn.classList.add('listo'); btn.textContent = 'Agregado ✓'; f.remove(); setTimeout(function () { cartRec(true); }, 900); }
    function mal() { btn.classList.remove('cargando'); btn.textContent = 'Ver producto'; f.remove(); location.href = p.url; }
    if (window.LS && LS.addToCartEnhanced) {
      try { LS.addToCartEnhanced(f, 'Agregado', 'Agregando…', 'Sin stock', true, ok, mal); return; } catch (e) {}
    }
    fetch('/comprar/', { method: 'POST', body: new FormData(f), credentials: 'same-origin' }).then(function () { location.reload(); }).catch(mal);
  }
  var recPintando = false;
  function cartRec(forzar) {
    var modal = $('#modal-cart'), lista = modal && $('.js-ajax-cart-list', modal);
    if (!lista || recPintando) return;
    var txt = lista.textContent || '';
    var viejo = $('.w-crec', modal);
    if (!cantidad()) { if (viejo) viejo.remove(); return; }
    if (viejo && !forzar && viejo.getAttribute('data-t') === txt.length + '') return;
    var amb = ambienteDe(txt), c = COMP[amb];
    recPintando = true;
    Promise.all(c.r.map(traer)).then(function (rs) {
      var vistos = {}, ps = [];
      rs.forEach(function (l) { l.forEach(function (p) { if (!vistos[p.url] && p.hay && p.pid && txt.indexOf(p.nombre.slice(0, 22)) < 0) { vistos[p.url] = 1; ps.push(p); } }); });
      ps.sort(function (a, b) { return a.precio - b.precio; });
      ps = ps.slice(0, 8);
      var el = h('<div class="w w-crec" data-t="' + txt.length + '">' +
        '<div class="hd"><small>Ideas para tu pedido</small><b>Sumale <em>el toque final.</em></b></div>' +
        '<div class="tip">' + ICO.etiqueta + '<span><b>Tip de deco</b>' + c.tip + '</span></div>' +
        (ps.length ? '<div class="rl">' + ps.map(function (p, i) {
          var o = off(p);
          return '<div class="cc"><a href="' + p.url + '" class="ft"><img src="' + p.img + '" alt="">' + (o ? '<i>' + o + '% OFF</i>' : '') + '</a>' +
            '<span class="nm">' + p.nombre + '</span><span class="pr"><b>' + p.precioTxt + '</b>' + (o ? '<s>' + p.antesTxt + '</s>' : '') + '</span>' +
            '<button type="button" data-i="' + i + '">+ Agregar</button></div>';
        }).join('') + '</div>' : '') +
      '</div>');
      $$('button[data-i]', el).forEach(function (b) { b.onclick = function () { agregarRapido(ps[+b.getAttribute('data-i')], b); }; });
      var v2 = $('.w-crec', modal); if (v2) v2.remove();
      lista.insertAdjacentElement('afterend', el);
      recPintando = false;
    }).catch(function () { recPintando = false; });
  }
  function intro() {
    try { if (sessionStorage.getItem('w-intro')) return; sessionStorage.setItem('w-intro', '1'); } catch (e) {}
    var el = h('<div class="w w-intro"><span class="lg"></span><small>Blanquería & Bazar</small></div>');
    body.appendChild(el);
    setTimeout(function () { el.classList.add('fuera'); setTimeout(function () { el.remove(); }, 1000); }, 2500);
  }

  // ---------- categoría ----------
  var BAN = {
    dormitorio: ['i_cama3', 'Una cama bien vestida cambia todo.'],
    bano: ['i_bano4', 'Tu baño también merece un cambio.'],
    'alfombras-para-ambientes': ['i_bano3', 'Suavidad y confort en cada paso.'],
    productos: ['i_berlin', 'Todo para renovar tu casa, hoy con 50% OFF.'],
    cocina: ['i_envios', 'Una mesa linda se nota en cada comida.'],
    'comedor-living-1rz4h': ['i_cama2', 'Renová tus espacios para recibir mejor.'],
    bazar: ['i_envios', 'Detalles que hacen que tu casa se sienta especial.'],
    'vasos-floreros-y-vajilla': ['i_envios', 'Detalles que hacen que tu casa se sienta especial.']
  };
  function categoria() {
    var k = location.pathname.split('/').filter(Boolean).pop();
    var b = BAN[k], tit = $('.page-header-title');
    if (!b || !tit || $('.w-catban')) return;
    var cont = tit.closest('section') || tit.parentNode;
    cont.insertAdjacentElement('afterend', h('<div class="w w-catban"><img src="' + M + b[0] + '.jpg" alt=""><span class="tx"><small>White Brand</small><b>' + b[1] + '</b></span></div>'));
  }


  // ---------- material para la ficha: cambia según el ambiente y el producto ----------
  var MAT = {
    bano: { v: ['v_r11', 'v_sets', 'v_r10'], f: ['i_bano1', 'i_bano2', 'i_bano3', 'i_bano4'], r: '/bano/', t: 'baño',
      p: [['Renová sin obra', 'Cortina, toallas y alfombra cambian el baño en un rato.'], ['Combiná colores', 'Elegí tonos que acompañen tus toallas y accesorios.'], ['Para el día a día', 'Piezas pensadas para usar todos los días.']] },
    dormitorio: { v: ['v_hotel', 'v_sabanas', 'v_r12', 'v_r06'], f: ['i_cama1', 'i_cama2', 'i_cama3', 'i_cama4', 'i_berlin'], r: '/dormitorio/', t: 'dormitorio',
      p: [['Tu cama, nivel hotel', 'Sábanas, acolchados y mantas para armar una cama que da ganas de usar.'], ['Elegí tu color', 'Combiná tonos y texturas para cambiar la habitación.'], ['Para todo el año', 'Opciones para los días frescos y para el calor.']] },
    alfombras: { v: ['v_r09', 'v_r10', 'v_r08'], f: ['i_bano3', 'i_cama2', 'i_bano1', 'i_cama4'], r: '/alfombras-para-ambientes/', t: 'casa',
      p: [['Suavidad en cada paso', 'Una alfombra cambia cómo se siente el ambiente.'], ['Para cada rincón', 'Medidas para baño, dormitorio y living.'], ['Combiná con tu deco', 'Colores neutros que acompañan cualquier estilo.']] },
    living: { v: ['v_almohadones', 'v_sillas', 'v_r06'], f: ['i_cama2', 'i_club', 'i_fiestas4', 'i_cama1'], r: '/comedor-living-1rz4h/', t: 'living',
      p: [['Renová sin cambiar los muebles', 'Almohadones y fundas cambian el look en minutos.'], ['Recibí mejor', 'Detalles que hacen que tu casa se sienta lista.'], ['Combiná texturas', 'Mezclá colores y telas para darle calidez.']] },
    cocina: { v: ['v_r07', 'v_r08', 'v_sets'], f: ['i_envios', 'i_fiestas1', 'i_fiestas2', 'i_sale', 'i_fiestas3'], r: '/cocina/', t: 'mesa',
      p: [['Una mesa linda', 'Se nota en cada comida y en cada visita.'], ['Para regalar', 'Ideas para fiestas y para darte un gusto.'], ['Todo en un lugar', 'Bazar, vajilla y textiles para la cocina.']] }
  };
  function ambienteFicha() {
    var bc = $$('.breadcrumbs a, .breadcrumb a, .breadcrumbs .breadcrumb-crumb, .breadcrumbs span').map(function (e) { return e.textContent; }).join(' ').toLowerCase();
    var nm = (($('.js-product-name') || {}).textContent || '').toLowerCase();
    function de(t) {
      if (/baño|bano/.test(t)) return 'bano';
      if (/alfombra/.test(t)) return 'alfombras';
      if (/dormitorio|sábana|sabana|acolchado|manta|almohada|cubrecama/.test(t)) return 'dormitorio';
      if (/living|comedor|almohad|silla|funda/.test(t)) return 'living';
      if (/cocina|bazar|vaso|vajilla|plato|copa|taza|frasco|florero|mantel/.test(t)) return 'cocina';
      return '';
    }
    return de(bc) || de(nm) || 'dormitorio';
  }
  function hashTxt(t) { var x = 0; for (var i = 0; i < t.length; i++) x = (x * 31 + t.charCodeAt(i)) >>> 0; return x; }
  function rotar(a, k) { return a.slice(k % a.length).concat(a.slice(0, k % a.length)); }
  function fichaExtra(n) {
    if ($('.w-px')) return;
    var amb = ambienteFicha(), m = MAT[amb], k = hashTxt(n || location.pathname);
    var vs = rotar(m.v, k), fs = rotar(m.f, k + 1);
    var otros = [];
    Object.keys(MAT).forEach(function (o) { if (o !== amb) otros = otros.concat(MAT[o].v); });
    var vh = otros.filter(function (v) { return vs.indexOf(v) < 0; });
    vh = vh[k % vh.length];
    var sec = h('<section class="w w-px">' +
      '<div class="cab rv"><p class="num"><b>N°01</b>En casa</p><h2 class="t2">Así queda <span class="it">en tu ' + m.t + '.</span></h2></div>' +
      '<div class="w-pxv rv">' + vs.slice(0, 2).map(function (v) { return '<figure>' + vid(v) + '<figcaption>' + ICO.play + ' @whitebrand.oficial</figcaption></figure>'; }).join('') + '</div>' +
      '<div class="w-pxs rv">' + fs.slice(0, 3).map(function (f) { return '<img loading="lazy" src="' + M + f + '.jpg" alt="">'; }).join('') + '</div>' +
      '<div class="cab rv"><p class="num"><b>N°02</b>Por qué elegirlo</p><h2 class="t2">Pensado para <span class="it">tu casa.</span></h2></div>' +
      '<div class="w-pxp rv"><ul>' + m.p.map(function (x, i) { return '<li><i>0' + (i + 1) + '</i><div><b>' + x[0] + '</b><span>' + x[1] + '</span></div></li>'; }).join('') + '</ul></div>' +
      '<div class="cab rv"><p class="num"><b>N°03</b>Completá el ambiente</p><h2 class="t2">Combina <span class="it">con esto.</span></h2></div>' +
      '<div class="w-pxr rv"><div class="w-mini" data-m="' + m.r + '"></div><a class="btn os" style="display:flex;margin-top:12px;height:50px;align-items:center;justify-content:center;gap:10px" href="' + m.r + '">Ver todo ' + ICO.fl + '</a></div>' +
      '<div class="w-pxh rv">' + vid(vh) + '<div class="tx"><small>White Brand · Blanquería & Bazar</small><b>Tu casa, <em>nivel hotel.</em></b><a class="btn cl" href="/productos/">Seguir comprando ' + ICO.fl + '</a></div></div>' +
    '</section>');
    var rel = $('#ns-section-alternative_products') || $('.section-related-products');
    if (rel) rel.insertAdjacentElement('beforebegin', sec);
    else { var pc = $('.product-columns') || $('#product_form'); (pc.closest('section') || pc).insertAdjacentElement('afterend', sec); }
    var cont = $('.w-mini', sec);
    traer(m.r).then(function (ps) {
      var actual = location.pathname.replace(/\/$/, '');
      ps = ps.filter(function (p) { return p.hay && (p.url || '').replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, '') !== actual; });
      ps = rotar(ps, k).slice(0, 4);
      cont.innerHTML = ps.map(function (p) {
        return '<a href="' + p.url + '"><img loading="lazy" src="' + p.img + '" alt=""><span><b>' + p.nombre + '</b><span>' + p.precioTxt + (off(p) ? '<s>' + p.antesTxt + '</s>' : '') + '</span></span>' + ICO.fl + '</a>';
      }).join('');
    });
    revelar(sec); videosVisibles(sec);
  }
  // ---------- ficha ----------
  function ficha() {
    var form = $('#product_form');
    if (!form || $('.w-conf')) return;
    var n = ($('.js-product-name') || {}).textContent || ''; n = n.trim();
    var pd = $('#price_display');
    var precio = pd ? parseFloat(pd.getAttribute('content')) || 0 : 0;
    var conf = h('<div class="w">' +
      '<a class="w-wab" href="' + wa('Hola White Brand! Quiero consultar por: ' + n) + '" target="_blank" rel="noopener">' + ICO.wa + 'Consultar por WhatsApp</a>' +
      '<div class="w-conf">' +
        '<div>' + ICO.tarjeta + '<span><b>3 cuotas sin interés' + (precio ? ' de <span class="w-cuota">' + plata(precio / 3) + '</span>' : '') + '</b>Sin mínimo de compra</span></div>' +
        '<div>' + ICO.camion + '<span><b>Envío a domicilio o sucursal</b>Gratis en compras desde $150.000</span></div>' +
        '<div>' + ICO.regalo + '<span><b>Sumás puntos con esta compra</b>Canjealos por descuentos en la tienda</span></div>' +
      '</div></div>');
    form.insertAdjacentElement('afterend', conf);
    fichaExtra(n);
    var img = $('.js-product-images img');
    var src = img ? (img.currentSrc || img.getAttribute('src') || '') : '';
    if (/^data:/.test(src)) { var ss = img.getAttribute('data-srcset') || ''; var m = ss.match(/(\/\/[^\s,]+)/); src = m ? 'https:' + m[1] : ''; }
    var bar = h('<div class="w w-bar">' + (src ? '<img src="' + src + '" alt="">' : '') + '<span><b>' + n + '</b><span class="w-bp">' + (pd ? pd.textContent.trim() : '') + '</span></span><button class="btn os" type="button">Agregar</button></div>');
    body.appendChild(bar);
    $('button', bar).onclick = function () { var b = $('.js-addtocart'); if (b) b.click(); };
    var ref = $('.js-addtocart') || form;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { bar.classList.toggle('on', !en[0].isIntersecting && en[0].boundingClientRect.top < 0); }).observe(ref);
    if (pd && 'MutationObserver' in window) new MutationObserver(function () {
      $('.w-bp', bar).textContent = pd.textContent.trim();
      var c = $('.w-cuota', conf), v = parseFloat(pd.getAttribute('content')) || 0; if (c && v) c.textContent = plata(v / 3);
    }).observe(pd, { childList: true, characterData: true, subtree: true, attributes: true });
  }

  var CSS_REV = ':host{all:initial}*{font-family:Jost,sans-serif!important}' +
    '[class*=title]:not([class*=item]),h2,h3{font-family:"Cormorant Garamond",serif!important;font-weight:400!important;color:#231d1a!important}' +
    'button,[class*=btn]{background:transparent!important;color:#231d1a!important;border:1px solid #231d1a!important;border-radius:0!important;letter-spacing:.18em!important;text-transform:uppercase!important;font-size:10.5px!important;font-weight:500!important;box-shadow:none!important}' +
    '[class*=card],[class*=review-item],[class*=slide]>div{border-radius:0!important;box-shadow:none!important;border-color:#e6dccf!important;background:#fff!important}' +
    '[class*=star],svg[class*=star] *{color:#a3564a!important;fill:#a3564a!important}' +
    '[class*=empty],[class*=first]{color:#8c7d70!important}' +
    '[class*=avatar]{background:#f4ede4!important;color:#a3564a!important}' +
    '.vrn-root,.vrn-container,[class*=wrap],[class*=inner]{background:transparent!important}';
  function opiniones() {
    $$('.vrn-widget-host').forEach(function (hh) {
      if (!hh.shadowRoot || hh.shadowRoot.querySelector('#w-rev-css')) return;
      var st = document.createElement('style'); st.id = 'w-rev-css'; st.textContent = CSS_REV; hh.shadowRoot.appendChild(st);
    });
  }
  setInterval(opiniones, 1500);
  setInterval(function () { var m = $('#modal-cart'); if (m && (m.classList.contains('modal-show') || m.classList.contains('modal-visible') || m.offsetWidth)) cartRec(false); }, 1200);
  function iniciar() {
    logo(); flotantes(); firma(); carrito();
    if (T === 'home') { intro(); portada(); }
    if (T === 'category') categoria();
    if (T === 'product') ficha();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
  var k = 0, t = setInterval(function () { logo(); firma(); carrito(); if (++k > 20) clearInterval(t); }, 500);
})();
