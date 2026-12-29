/* Galpón Mates · diseño propio de su Tiendanube (tienda 8675103).
   Lo carga la app Nevux con el cargador común (nevux.ar/clientes/tn/<tienda>.js).
   Creado y desarrollado por NEVUX · nevux.ar */
(function () {
  'use strict';
  // Interruptor: apagado hasta que Bruno pague (29/12: "mañana te paso la plata"). Al pagar, ACTIVO = true.
  // Para verlo igual mientras está apagado: agregar ?nvxver=1 a la dirección.
  var ACTIVO = false;
  if (!ACTIVO && !/[?&]nvxver=1/.test(location.search)) return;
  if (window.__galponNevux) return;
  window.__galponNevux = true;

  var M = 'https://nevux.ar/clientes/galpon/';
  var WA = '5491166594919';
  var IG = 'https://www.instagram.com/galpon_mates/';
  var CDN = 'https://dcdn-us.mitiendanube.com/stores/008/675/103/products/';
  var FOTO = {
    imperial: CDN + 'a18389c4-61fc-461e-b2cd-94f0e040d0e3-5a892209425f61f19e17984318113645-1024-1024.jpg',
    torpedo: CDN + 'b764e789-d6a2-4321-859d-881c75536d95-7ffae0070ceef7baa517984318215208-1024-1024.jpg',
    camionero: CDN + '2654b755-6147-46e3-b8ad-dac65da1a988-838e968019949724de17984318384309-1024-1024.jpg',
    ranchero: CDN + '15fa8fff-f48d-46ce-9a68-aaa16f503f84-9d8905f719b30e64c617984318440325-1024-1024.jpg',
    bombillon: CDN + 'a42c811d-15e0-442b-9496-7b63a47ad0d3-86da42ce29d95a44f017984318691272-1024-1024.jpg',
    yerba: CDN + 'ebf9a2df-6395-414c-bcc7-764a09755ef2-9fd948695e120011cc17984318517913-1024-1024.jpg',
    serena: CDN + '98f79c11-ffce-499e-9aea-9b3a250050d4-0dc72af29ecc69dfb917984318542752-1024-1024.jpg',
    jengibre: CDN + '0bfe5c22-63be-4f1e-a369-f0d6f41f6019-da5894976a61c385ec17984318568202-1024-1024.jpg'
  };
  var body = document.body;
  var T = (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    wa: '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-1-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.9 5.2 2.2.9 3 1 4.1.8.7-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5l-.6-.3z"/></svg>',
    flecha: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    camion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    cambio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h13l-3-3M20 15H7l3 3"/></svg>',
    escudo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    mano: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a4 4 0 0 1 4 4v1h1a3 3 0 0 1 3 3v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6a3 3 0 0 1 3-3h1V7a4 4 0 0 1 4-4z"/><path d="M9 13h6"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    mate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9h11c0 6-1.5 11-5.5 11S6 15 6 9z"/><path d="M7 9c0-1.5 2-2.5 4.5-2.5S16 7.5 16 9"/><path d="M13 7l4-5"/></svg>',
    bombilla: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M15 2l-6 15"/><ellipse cx="8" cy="19" rx="2.6" ry="3" transform="rotate(20 8 19)"/></svg>',
    hoja: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15z"/><path d="M5 19l8-8"/></svg>',
    corazon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 20s-8-4.6-8-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8C20 15.4 12 20 12 20z"/></svg>'
  };

  // ---------- estilos ----------
  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Fraunces:ital,opsz,wght@1,9..144,400;1,9..144,500&display=swap');\
:root{--g-bg:#14100d;--g-bg2:#1c1612;--g-bg3:#251d17;--g-crema:#f2e8da;--g-arena:#d9c6ab;--g-gris:#a8957f;--g-bronce:#c8975b;--g-bronce2:#e3bd84;--g-verde:#7e9f4c;--g-linea:rgba(242,232,218,.12);--g-f:'Manrope',system-ui,sans-serif;--g-s:'Fraunces',Georgia,serif}\
html,body{background:var(--g-bg)!important}\
body,body *:not(.g .ser):not(svg):not(svg *){font-family:var(--g-f)!important}\
body{color:var(--g-crema)!important;-webkit-font-smoothing:antialiased}\
body a{color:inherit}\
.head-main,.head-main .head-logo-row,.head-main .nav-desktop{background:rgba(20,16,13,.9)!important;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid var(--g-linea)!important;color:var(--g-crema)!important}\
.head-main svg,.head-main .btn-utility{color:var(--g-crema)!important;fill:var(--g-crema)}\
.head-main .js-logo-container{padding-top:6px!important;padding-bottom:10px!important}\
.logo-text{font-size:0!important;line-height:0!important;display:inline-block}\
.js-cart-widget-amount,.cart-widget-amount{background:var(--g-bronce)!important;color:var(--g-bg)!important;font-weight:800}\
.modal,.modal-content,.nav-list-panel,.modal-body,.modal-header,.modal-footer{background:var(--g-bg2)!important;color:var(--g-crema)!important;border-color:var(--g-linea)!important}\
.nav-list-link,.nav-list-panel a{color:var(--g-crema)!important}\
.footer-colors,footer.js-footer{background:#0e0b09!important;color:var(--g-arena)!important}\
footer.js-footer a{color:var(--g-arena)!important}\
.btn-primary,.btn-add-to-cart,input.btn-primary{background:var(--g-bronce)!important;border-color:var(--g-bronce)!important;color:#1a120b!important;border-radius:999px!important;font-weight:800!important;letter-spacing:.06em;text-transform:uppercase;font-size:14px!important;box-shadow:0 12px 30px -10px rgba(200,151,91,.6)}\
.btn-secondary,.btn-default{border-radius:999px!important}\
.form-control,.form-select,select,input[type=text],input[type=email],input[type=tel],input[type=number]{background:var(--g-bg3)!important;color:var(--g-crema)!important;border-color:var(--g-linea)!important;border-radius:14px!important}\
.section-title,.h1,.h2,.h3,.h4,h1,h2,h3,h4{color:var(--g-crema)!important;letter-spacing:-.02em}\
.item-product .item-image,.product-item-image-container{border-radius:18px;overflow:hidden;background:var(--g-bg3)}\
.item-product .item-name{color:var(--g-arena)!important;opacity:1!important;font-size:14px!important;font-weight:500;text-align:left}\
.item-product .item-price{color:var(--g-crema)!important;font-weight:800;font-size:16px!important}\
.item-product .item-description{text-align:left!important;padding:10px 2px 0}\
.item-product .item-price-container{justify-content:flex-start!important;text-align:left}\
.label-default,.label{background:var(--g-crema)!important;color:var(--g-bg)!important;border-radius:999px!important;font-weight:700;letter-spacing:.08em;font-size:10px!important;text-transform:uppercase}\
.label-accent{background:var(--g-verde)!important;color:#fff!important}\
.price-compare{color:var(--g-gris)!important}\
.user-content,.user-content p,.user-content li{color:var(--g-arena)!important;font-size:15px!important;line-height:1.65!important}\
.user-content strong{color:var(--g-crema)}\
.user-content h3{font-size:13px!important;letter-spacing:.24em;text-transform:uppercase;color:var(--g-bronce2)!important;margin:22px 0 10px!important}\
.user-content ul{padding-left:0;list-style:none}\
.user-content li{position:relative;padding-left:22px;margin-bottom:8px}\
.user-content li:before{content:'';position:absolute;left:2px;top:.6em;width:8px;height:8px;border-radius:50%;background:var(--g-bronce)}\
.breadcrumbs,.breadcrumbs a{color:var(--g-gris)!important;font-size:12px}\
.template-product .js-product-name{font-size:30px!important;font-weight:800!important;line-height:1.05;text-align:left!important}\
.template-product .price-container{text-align:left!important}\
.template-product #price_display{font-size:28px!important;font-weight:800;color:var(--g-crema)}\
.template-product [data-store^=product-description]{text-align:left!important}\
.template-product .js-product-variants-group{text-align:left!important}\
.template-product .js-product-variants-group label,.template-product .form-label{color:var(--g-gris)!important;font-size:11px!important;letter-spacing:.24em;text-transform:uppercase}\
.btn-variant{background:transparent!important;color:var(--g-crema)!important;border:1.5px solid var(--g-linea)!important;border-radius:999px!important;padding:8px 16px!important}\
.btn-variant.selected,.btn-variant-active{border-color:var(--g-bronce)!important;background:rgba(200,151,91,.14)!important}\
.js-quantity,.form-quantity{background:var(--g-bg3)!important;border-radius:999px!important;border-color:var(--g-linea)!important}\
.js-quantity input,.form-quantity input{background:transparent!important}\
.template-product section,.template-product .container{color:var(--g-crema)}\
.swiper-pagination-bullet{background:var(--g-crema)!important}\
.category-controls,.category-controls-container{background:var(--g-bg)!important;border-color:var(--g-linea)!important}.category-controls .btn-link{color:var(--g-crema)!important;font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:12px}.template-category .section-title,.template-category h1{text-align:left!important;font-size:44px!important;font-weight:800!important;letter-spacing:-.04em}\
.cookie-banner,.js-notification-cookie-banner,.notification-floating,.notification-cookie{background:var(--g-bg3)!important;color:var(--g-crema)!important;border-top:1px solid var(--g-linea)}\
.cart-row,.cart-item,.js-cart-item{border-color:var(--g-linea)!important}\
.cart-row a,.cart-item-name{color:var(--g-crema)!important}\
.template-home .js-home-sections-container>section,.template-home [data-store^=home-]{display:none!important}\
.template-home main,.template-home .js-home-sections-container{padding:0!important}\
/* ---- bloques Nevux ---- */\
.g *{box-sizing:border-box}\
.g{color:var(--g-crema);font-family:var(--g-f);overflow:hidden}\
.g img,.g video{display:block;max-width:100%}\
.g a{text-decoration:none!important}\
.g .ser,.g .ser *{font-family:var(--g-s)!important;font-style:italic;font-weight:400;color:var(--g-bronce2)}\
.g .eb{font-size:11px;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:var(--g-bronce);display:inline-flex;align-items:center;gap:10px}\
.g .eb:before{content:'';width:24px;height:1px;background:currentColor}\
.g .t2{font-size:clamp(34px,9.5vw,68px);line-height:.98;font-weight:800;letter-spacing:-.04em;margin:14px 0 0;color:var(--g-crema)}\
.g .wrap{max-width:1240px;margin:0 auto;padding:0 18px}\
.g .sec{padding:64px 0}\
.g .lead{color:var(--g-gris);font-size:16px;line-height:1.6;margin-top:14px;max-width:520px}\
.g .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:54px;padding:0 26px;border-radius:999px;font-weight:800;font-size:13px;letter-spacing:.12em;text-transform:uppercase;transition:transform .2s;border:0;cursor:pointer}\
.g .btn svg{width:18px;height:18px}\
.g .btn:active{transform:scale(.97)}\
.g .btn.br{background:var(--g-bronce);color:#1a120b;box-shadow:0 14px 34px -12px rgba(200,151,91,.7)}\
.g .btn.ln{border:1.5px solid rgba(242,232,218,.35);color:var(--g-crema);background:rgba(20,16,13,.25);backdrop-filter:blur(6px)}\
.g .rv{opacity:0;transform:translateY(28px);transition:opacity .9s cubic-bezier(.2,.8,.2,1),transform .9s cubic-bezier(.2,.8,.2,1)}\
.g .rv.in{opacity:1;transform:none}\
.g-cinta{background:var(--g-bronce);color:#1a120b;height:36px;display:flex;align-items:center;overflow:hidden;white-space:nowrap;font-size:11px;font-weight:800;letter-spacing:.24em;text-transform:uppercase}\
.g-cinta .tr{display:inline-flex;animation:gcin 32s linear infinite}\
.g-cinta span{display:inline-flex;align-items:center;gap:22px;padding:0 22px}\
.g-cinta span:after{content:'✦'}\
@keyframes gcin{to{transform:translateX(-50%)}}\
.g-hero{position:relative;height:calc(100svh - 120px);min-height:580px;max-height:880px;background:#000;overflow:hidden}\
.g-hero video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.08);animation:ghz 16s ease-out forwards}\
@keyframes ghz{to{transform:scale(1)}}\
.g-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,16,13,.35) 0%,rgba(20,16,13,0) 30%,rgba(20,16,13,.55) 62%,var(--g-bg) 100%)}\
.g-hero .pill{position:absolute;top:18px;left:18px;z-index:2;display:flex;align-items:center;gap:10px;padding:6px 14px 6px 6px;border-radius:999px;background:rgba(20,16,13,.55);backdrop-filter:blur(10px);border:1px solid var(--g-linea);font-size:13px}\
.g-hero .pill i{width:26px;height:26px;border-radius:50%;background:#000 url(" + M + "galpon-logo.png) center/80% no-repeat;border:1px solid var(--g-linea)}\
.g-hero .pill b{font-weight:600}.g-hero .pill em{font-style:normal;color:var(--g-gris)}\
.g-hero .tx{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:0 20px 34px}\
.g-hero h1{font-size:clamp(56px,16vw,128px);line-height:.88;font-weight:800;letter-spacing:-.05em;margin:0;color:var(--g-crema)!important}\
.g-hero h1 .w{display:inline-block;opacity:0;transform:translateY(55%);animation:gsube 1.1s cubic-bezier(.2,.8,.2,1) forwards}\
.g-hero h1 .ser{display:block;font-size:.8em;letter-spacing:-.02em}\
@keyframes gsube{to{opacity:1;transform:none}}\
.g-hero p{max-width:430px;margin:16px 0 0;font-size:16px;line-height:1.55;color:rgba(242,232,218,.85)}\
.g-hero .bt{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}\
.g-dest{display:flex;gap:16px;overflow-x:auto;padding:26px 18px 6px;scrollbar-width:none}\
.g-dest::-webkit-scrollbar{display:none}\
.g-dest button{flex:none;width:76px;display:flex;flex-direction:column;align-items:center;gap:9px;background:none;border:0;color:var(--g-crema);cursor:pointer;padding:0}\
.g-dest .ar{width:74px;height:74px;border-radius:50%;padding:3px;background:conic-gradient(from 210deg,var(--g-bronce),var(--g-bronce2),#7a4a2a,var(--g-bronce))}\
.g-dest .ar i{display:block;width:100%;height:100%;border-radius:50%;border:3px solid var(--g-bg);background:var(--g-bg3) center/cover no-repeat}\
.g-dest b{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}\
.g-sv{position:fixed;inset:0;z-index:100000;background:#000;display:none;color:#fff}\
.g-sv.on{display:block}\
.g-sv .md{position:absolute;inset:0}\
.g-sv .md img,.g-sv .md video{width:100%;height:100%;object-fit:cover}\
.g-sv .md .card{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:30px;background:radial-gradient(circle at 50% 35%,#2b2119,#0e0b09)}\
.g-sv .md .card img{width:70%;height:auto;object-fit:contain;margin-bottom:26px}\
.g-sv .bars{position:absolute;top:10px;left:10px;right:10px;display:flex;gap:4px;z-index:3}\
.g-sv .bars i{flex:1;height:2.5px;border-radius:2px;background:rgba(255,255,255,.35);overflow:hidden}\
.g-sv .bars i b{display:block;height:100%;width:0;background:#fff}\
.g-sv .hd{position:absolute;top:22px;left:12px;right:12px;z-index:3;display:flex;align-items:center;gap:10px}\
.g-sv .hd .av{width:34px;height:34px;border-radius:50%;background:#000 url(" + M + "galpon-logo.png) center/78% no-repeat;border:1px solid rgba(255,255,255,.4)}\
.g-sv .hd b{font-size:13px}.g-sv .hd small{opacity:.7;font-size:12px}\
.g-sv .hd .x{margin-left:auto;width:38px;height:38px;display:grid;place-items:center;background:none;border:0;color:#fff;cursor:pointer}\
.g-sv .hd .x svg{width:22px;height:22px}\
.g-sv .pie{position:absolute;left:0;right:0;bottom:0;z-index:3;padding:100px 20px 28px;background:linear-gradient(transparent,rgba(0,0,0,.8))}\
.g-sv .pie h4{font-size:28px;font-weight:800;letter-spacing:-.02em;line-height:1.05;margin:0;color:#fff!important}\
.g-sv .pie p{margin:8px 0 0;opacity:.85;font-size:15px}\
.g-sv .pie .btn{margin-top:16px;height:48px}\
.g-sv .tap{position:absolute;top:70px;bottom:150px;z-index:2}.g-sv .tap.l{left:0;width:35%}.g-sv .tap.r{right:0;width:65%}\
.g-sellos{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--g-linea);border-block:1px solid var(--g-linea);margin-top:22px}\
.g-sellos div{background:var(--g-bg);padding:18px 16px;display:flex;gap:12px;align-items:center}\
.g-sellos svg{width:26px;height:26px;flex:none;color:var(--g-bronce)}\
.g-sellos b{display:block;font-size:14px;font-weight:700}.g-sellos small{font-size:12px;color:var(--g-gris)}\
.g-cats{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:26px}\
.g-cat{position:relative;display:block;border-radius:22px;overflow:hidden;aspect-ratio:3/4;background:var(--g-bg3)}\
.g-cat img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s cubic-bezier(.2,.8,.2,1)}\
.g-cat:hover img{transform:scale(1.06)}\
.g-cat:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(14,11,9,.85))}\
.g-cat .tx{position:absolute;left:14px;right:14px;bottom:14px;z-index:2}\
.g-cat .tx small{display:block;font-size:10px;letter-spacing:.24em;text-transform:uppercase;color:var(--g-bronce2)}\
.g-cat .tx b{display:block;font-size:22px;font-weight:800;letter-spacing:-.02em;line-height:1.05;margin-top:4px;color:var(--g-crema)}\
.g-cat .fl{position:absolute;top:12px;right:12px;z-index:2;width:36px;height:36px;border-radius:50%;background:rgba(242,232,218,.92);color:var(--g-bg);display:grid;place-items:center}\
.g-cat .fl svg{width:16px;height:16px}\
.g-cat.ancha{grid-column:span 2;aspect-ratio:16/10}\
.g-tabs{display:flex;gap:8px;overflow-x:auto;margin-top:22px;scrollbar-width:none}\
.g-tabs::-webkit-scrollbar{display:none}\
.g-tabs button{flex:none;height:38px;padding:0 16px;border-radius:999px;border:1px solid var(--g-linea);background:transparent;color:var(--g-crema);font-size:13px;font-weight:600;cursor:pointer}\
.g-tabs button.on{background:var(--g-crema);color:var(--g-bg);border-color:var(--g-crema)}\
.g-rail{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;margin:20px -18px 0;padding:4px 18px 12px;scrollbar-width:none;min-height:340px}\
.g-rail::-webkit-scrollbar{display:none}\
.g-pc{flex:none;width:62vw;max-width:270px;scroll-snap-align:start;color:var(--g-crema)}\
.g-pc .ft{position:relative;border-radius:20px;overflow:hidden;aspect-ratio:3/4;background:var(--g-bg3)}\
.g-pc .ft img{width:100%;height:100%;object-fit:cover;transition:transform 1s}\
.g-pc:hover .ft img{transform:scale(1.05)}\
.g-pc .tag{position:absolute;top:10px;left:10px;font-size:10px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;padding:6px 9px;border-radius:999px;background:var(--g-crema);color:var(--g-bg)}\
.g-pc .tag.sin{background:#000;color:var(--g-crema)}\
.g-pc .mas{position:absolute;right:10px;bottom:10px;width:42px;height:42px;border-radius:50%;background:var(--g-bronce);color:#1a120b;display:grid;place-items:center;box-shadow:0 8px 22px rgba(0,0,0,.35)}\
.g-pc .mas svg{width:18px;height:18px}\
.g-pc .nm{display:block;margin-top:10px;font-size:14px;font-weight:500;line-height:1.25;color:var(--g-arena)}\
.g-pc .pr{display:block;margin-top:4px;font-size:17px;font-weight:800}\
.g-pc .cu{display:block;font-size:11px;color:var(--g-gris);margin-top:2px}\
.g-sk{flex:none;width:62vw;max-width:270px;aspect-ratio:3/4;border-radius:20px;background:linear-gradient(90deg,var(--g-bg2),var(--g-bg3),var(--g-bg2));background-size:200% 100%;animation:gsk 1.4s infinite}\
@keyframes gsk{to{background-position:-200% 0}}\
.g-foco{background:var(--g-bg2)}\
.g-foco .in{display:grid;gap:28px}\
.g-foco .vd{position:relative;border-radius:28px;overflow:hidden;aspect-ratio:4/5;background:#000}\
.g-foco .vd video{width:100%;height:100%;object-fit:cover}\
.g-foco .vd .pl{position:absolute;left:14px;right:14px;bottom:14px;display:flex;align-items:center;gap:12px;background:rgba(242,232,218,.95);color:var(--g-bg);border-radius:18px;padding:8px 10px 8px 8px}\
.g-foco .vd .pl img{width:48px;height:60px;object-fit:cover;border-radius:12px}\
.g-foco .vd .pl b{display:block;font-size:13px;font-weight:600}\
.g-foco .vd .pl span{font-size:16px;font-weight:800}\
.g-foco .vd .pl em{margin-left:auto;width:40px;height:40px;border-radius:50%;background:var(--g-bg);color:var(--g-crema);display:grid;place-items:center}\
.g-foco .vd .pl em svg{width:18px;height:18px}\
.g-pasos{display:grid;gap:14px;margin-top:24px}\
.g-pasos div{display:grid;grid-template-columns:48px 1fr;gap:14px;padding:16px;border-radius:20px;background:var(--g-bg3);border:1px solid var(--g-linea)}\
.g-pasos em{font-style:normal;font-family:var(--g-s)!important;font-size:30px;color:var(--g-bronce2);line-height:1}\
.g-pasos b{display:block;font-size:16px;font-weight:700}\
.g-pasos p{margin:4px 0 0;font-size:14px;line-height:1.5;color:var(--g-gris)}\
.g-cita{margin-top:22px;padding:18px 0 0;border-top:1px solid var(--g-linea);font-family:var(--g-s)!important;font-style:italic;font-size:20px;line-height:1.4;color:var(--g-crema)}\
.g-cita small{display:block;font-family:var(--g-f)!important;font-style:normal;font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--g-bronce);margin-top:10px}\
.g-reels .tr{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;margin:24px -18px 0;padding:0 18px;scrollbar-width:none}\
.g-reels .tr::-webkit-scrollbar{display:none}\
.g-reels figure{flex:none;margin:0;width:58vw;max-width:250px;aspect-ratio:9/16;border-radius:24px;overflow:hidden;position:relative;background:#000;scroll-snap-align:start}\
.g-reels video{width:100%;height:100%;object-fit:cover}\
.g-reels figcaption{position:absolute;left:12px;right:12px;bottom:12px;display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase}\
.g-reels figcaption svg{width:14px;height:14px}\
.g-ig .perf{display:flex;align-items:center;gap:14px;margin-top:24px}\
.g-ig .perf .av{width:62px;height:62px;border-radius:50%;flex:none;background:#000 url(" + M + "galpon-logo.png) center/78% no-repeat;border:2px solid var(--g-bronce)}\
.g-ig .perf b{display:block;font-size:17px}.g-ig .perf small{color:var(--g-gris);font-size:13px}\
.g-ig .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:18px;border-radius:22px;overflow:hidden}\
.g-ig .grid3 a{position:relative;aspect-ratio:1;overflow:hidden;display:block}\
.g-ig .grid3 img{width:100%;height:100%;object-fit:cover;transition:transform .8s}\
.g-ig .grid3 a:hover img{transform:scale(1.08)}\
.g-ig .btn{margin-top:18px;width:100%}\
.g-faq details{border-bottom:1px solid var(--g-linea);padding:18px 0}\
.g-faq summary{list-style:none;display:flex;justify-content:space-between;gap:14px;font-size:17px;font-weight:600;cursor:pointer;color:var(--g-crema)}\
.g-faq summary::-webkit-details-marker{display:none}\
.g-faq summary i{font-style:normal;flex:none;width:28px;height:28px;border-radius:50%;border:1px solid var(--g-linea);display:grid;place-items:center;transition:transform .3s}\
.g-faq details[open] summary i{transform:rotate(45deg);background:var(--g-bronce);color:var(--g-bg);border-color:var(--g-bronce)}\
.g-faq p{margin:10px 0 0;color:var(--g-gris);line-height:1.6;font-size:15px}\
.g-faq .vm{display:inline-flex;gap:8px;align-items:center;margin-top:20px;color:var(--g-bronce2);font-weight:700}\
.g-faq .vm svg{width:16px;height:16px}\
.g-cierre{position:relative;text-align:center;padding:72px 20px;background:radial-gradient(circle at 50% 0,#2e2219,var(--g-bg) 70%)}\
.g-cierre .btn{margin-top:22px}\
.g-wa{position:fixed;right:16px;bottom:18px;z-index:9999;width:58px;height:58px;border-radius:50%;background:#25d366;color:#fff;display:grid;place-items:center;box-shadow:0 12px 30px rgba(0,0,0,.4);transition:transform .3s}\
.g-wa svg{width:30px;height:30px}\
.g-wa:after{content:'';position:absolute;inset:0;border-radius:50%;border:2px solid #25d366;animation:gwa 2.4s infinite}\
@keyframes gwa{0%{transform:scale(1);opacity:.7}100%{transform:scale(1.6);opacity:0}}\
.template-product .g-wa{bottom:88px}\
.g-conf{margin:18px 0 6px;border-radius:20px;background:var(--g-bg3);border:1px solid var(--g-linea);padding:4px 16px;text-align:left}\
.g-conf div{display:flex;gap:12px;align-items:center;padding:13px 0;border-bottom:1px solid var(--g-linea);font-size:14px;color:var(--g-arena)}\
.g-conf div:last-child{border:0}\
.g-conf svg{width:22px;height:22px;color:var(--g-bronce);flex:none}\
.g-conf b{display:block;color:var(--g-crema);font-weight:700}\
.g-wab{display:flex!important;align-items:center;justify-content:center;gap:10px;width:100%;height:52px;margin-top:10px;border-radius:999px;border:1.5px solid var(--g-linea);color:var(--g-crema)!important;font-weight:700;font-size:14px;text-decoration:none!important}\
.g-wab svg{width:20px;height:20px;color:#25d366}\
.g-cur{margin-top:14px;border-radius:20px;border:1px solid var(--g-linea);padding:4px 16px;text-align:left}\
.g-cur summary{list-style:none;cursor:pointer;padding:14px 0;font-weight:700;display:flex;justify-content:space-between;color:var(--g-crema)}\
.g-cur summary::-webkit-details-marker{display:none}\
.g-cur p{color:var(--g-gris);font-size:14px;line-height:1.6;margin:0 0 14px}\
.g-bar{position:fixed;left:0;right:0;bottom:0;z-index:9998;display:flex;align-items:center;gap:12px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(20,16,13,.96);backdrop-filter:blur(12px);border-top:1px solid var(--g-linea);transform:translateY(110%);transition:transform .4s cubic-bezier(.2,.8,.2,1)}\
.g-bar.on{transform:none}\
.g-bar img{width:44px;height:56px;object-fit:cover;border-radius:10px}\
.g-bar b{display:block;font-size:13px;line-height:1.2;color:var(--g-crema);max-width:44vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\
.g-bar span{font-weight:800;color:var(--g-crema)}\
.g-bar .btn{margin-left:auto;height:46px;padding:0 18px;font-size:12px}\
.g-catban{position:relative;border-radius:26px;overflow:hidden;aspect-ratio:16/9;margin:18px 0 8px;background:#000}\
.g-catban img,.g-catban video{width:100%;height:100%;object-fit:cover;opacity:.85}\
.g-catban:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(14,11,9,.85),transparent 75%)}\
.g-catban .tx{position:absolute;left:18px;bottom:18px;right:30%;z-index:2}\
.g-catban small{font-size:10px;letter-spacing:.26em;text-transform:uppercase;color:var(--g-bronce2);font-weight:700}\
.g-catban b{display:block;font-size:22px;font-weight:800;letter-spacing:-.02em;line-height:1.1;margin-top:6px;color:var(--g-crema)}\
/* ---- logo premium ---- */\
.g-logo{display:inline-block!important;vertical-align:middle;height:30px;width:146px;background:linear-gradient(105deg,#d9c6ab 0%,#f2e8da 30%,#c8975b 42%,#fff6e4 50%,#c8975b 58%,#f2e8da 70%,#d9c6ab 100%);background-size:280% 100%;-webkit-mask:url(" + M + "galpon-logo.png) center/contain no-repeat;mask:url(" + M + "galpon-logo.png) center/contain no-repeat;animation:gbrillo 5.5s cubic-bezier(.4,0,.2,1) infinite;filter:drop-shadow(0 0 10px rgba(227,189,132,.25))}\
@keyframes gbrillo{0%,30%{background-position:100% 0}70%,100%{background-position:0 0}}\
.g-intro{position:fixed;inset:0;z-index:100001;background:radial-gradient(circle at 50% 45%,#2a1f17,#0c0907 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;transition:opacity .8s ease,visibility .8s}\
.g-intro.fuera{opacity:0;visibility:hidden}\
.g-intro .lg{width:min(68vw,380px);aspect-ratio:900/185;background:linear-gradient(105deg,#6b5642 0%,#d9c6ab 35%,#fff6e4 50%,#d9c6ab 65%,#6b5642 100%);background-size:300% 100%;-webkit-mask:url(" + M + "galpon-logo.png) center/contain no-repeat;mask:url(" + M + "galpon-logo.png) center/contain no-repeat;opacity:0;transform:scale(.94);animation:gintro 2.2s cubic-bezier(.2,.8,.2,1) forwards}\
@keyframes gintro{0%{opacity:0;transform:scale(.94);background-position:100% 0}35%{opacity:1}100%{opacity:1;transform:none;background-position:0 0}}\
.g-intro .ln{width:0;height:1px;background:linear-gradient(90deg,transparent,#c8975b,transparent);animation:glinea 1.6s .5s ease forwards}\
@keyframes glinea{to{width:min(50vw,260px)}}\
.g-intro small{font-family:var(--g-f);font-size:10px;letter-spacing:.5em;text-transform:uppercase;color:#a8957f;opacity:0;animation:gsub .8s 1s forwards}\
@keyframes gsub{to{opacity:1}}\
.g-hero .marca{display:block;width:min(52vw,250px);aspect-ratio:900/185;margin-bottom:14px;background:linear-gradient(105deg,#d9c6ab 0%,#f2e8da 30%,#c8975b 42%,#fff6e4 50%,#c8975b 58%,#f2e8da 70%,#d9c6ab 100%);background-size:280% 100%;-webkit-mask:url(" + M + "galpon-logo.png) left center/contain no-repeat;mask:url(" + M + "galpon-logo.png) left center/contain no-repeat;animation:gbrillo 5.5s 1s cubic-bezier(.4,0,.2,1) infinite}\
.g-cierre .marca{display:block;width:200px;aspect-ratio:900/185;margin:0 auto 22px;background:linear-gradient(105deg,#d9c6ab 0%,#f2e8da 30%,#c8975b 42%,#fff6e4 50%,#c8975b 58%,#f2e8da 70%,#d9c6ab 100%);background-size:280% 100%;-webkit-mask:url(" + M + "galpon-logo.png) center/contain no-repeat;mask:url(" + M + "galpon-logo.png) center/contain no-repeat;animation:gbrillo 5.5s cubic-bezier(.4,0,.2,1) infinite}\
/* ---- carrito premium ---- */\
.js-alert-added-to-cart{display:none!important}\
#modal-cart.modal{background:var(--g-bg)!important;color:var(--g-crema)!important;border-left:1px solid var(--g-linea)!important}\
#modal-cart .modal-header{background:var(--g-bg2)!important;border-bottom:1px solid var(--g-linea)!important;padding:18px 18px!important;font-size:0!important;color:var(--g-crema)!important}\
#modal-cart .modal-header .col{padding-left:0!important}\
#modal-cart .modal-header .col:before{content:'Tu carrito';display:block;font-size:22px;font-weight:800;letter-spacing:-.02em;color:var(--g-crema)}\
#modal-cart .modal-header .col:after{content:'Revisado a mano antes de salir';display:block;font-size:12px;letter-spacing:.08em;color:var(--g-gris);margin-top:2px}\
#modal-cart .modal-close svg{fill:var(--g-crema)!important;color:var(--g-crema)!important;width:22px;height:22px}\
#modal-cart .modal-body{background:var(--g-bg)!important;padding:16px!important}\
#modal-cart .cart-item{background:var(--g-bg2);border:1px solid var(--g-linea);border-radius:20px;padding:12px!important;margin-bottom:12px!important;align-items:center}\
#modal-cart .cart-item img,#modal-cart .cart-item-image{width:72px!important;height:90px!important;max-width:none!important;border-radius:14px!important;object-fit:cover;display:block;position:static!important;transform:none!important;top:auto!important;left:auto!important}#modal-cart .cart-item>div:first-child{position:static!important;height:auto!important;width:auto!important;padding-top:0!important;margin-right:12px}#modal-cart .modal-header .col{text-align:left!important}\
#modal-cart .cart-item a,#modal-cart .cart-item-name{color:var(--g-crema)!important;font-weight:600;text-decoration:none!important}\
#modal-cart .cart-item .js-cart-item-subtotal,#modal-cart .cart-item-subtotal{color:var(--g-bronce2)!important;font-weight:800}\
#modal-cart .cart-item .btn-link,#modal-cart .js-cart-item-delete,#modal-cart .cart-item-delete{color:var(--g-gris)!important;font-size:12px!important}\
#modal-cart .cart-item svg{fill:var(--g-gris)}\
#modal-cart .form-quantity,#modal-cart .cart-item .js-quantity{background:var(--g-bg3)!important;border:1px solid var(--g-linea)!important;border-radius:999px!important;color:var(--g-crema)!important}\
#modal-cart .form-quantity *,#modal-cart .js-quantity *{color:var(--g-crema)!important;fill:var(--g-crema)!important;background:transparent!important;border:0!important}\
#modal-cart .subtotal-price,#modal-cart .cart-subtotal,#modal-cart .cart-row{color:var(--g-arena)!important;font-family:var(--g-f)!important;font-size:15px!important;letter-spacing:0!important;border-color:var(--g-linea)!important}\
#modal-cart .cart-totals-container{border-top:1px dashed rgba(242,232,218,.2);padding-top:16px;margin-top:8px}\
#modal-cart .cart-total,#modal-cart .cart-total *{font-family:var(--g-f)!important;color:var(--g-crema)!important;font-weight:800!important;font-size:24px!important;letter-spacing:-.02em!important}\
#modal-cart .js-ajax-cart-submit .btn-primary{height:58px!important;font-size:14px!important}\
#modal-cart a.btn-link,#modal-cart .js-modal-close.btn-link,#modal-cart .text-center a{color:var(--g-arena)!important}\
#modal-cart .alert-info{background:var(--g-bg2)!important;color:var(--g-arena)!important;border:1px solid var(--g-linea)!important;border-radius:18px!important}\
#modal-cart .text-accent{color:var(--g-verde)!important}\
.g-cartx{margin-top:16px;border-radius:20px;border:1px solid var(--g-linea);background:var(--g-bg2);padding:4px 14px}\
.g-cartx div{display:flex;gap:12px;align-items:center;padding:11px 0;border-bottom:1px solid var(--g-linea);font-size:13px;color:var(--g-arena);font-family:var(--g-f)}\
.g-cartx div:last-child{border:0}\
.g-cartx svg{width:20px;height:20px;color:var(--g-bronce);flex:none}\
.g-cartx b{color:var(--g-crema)}\
.g-cartwa{display:flex!important;align-items:center;justify-content:center;gap:8px;margin-top:12px;font-size:13px;font-weight:700;color:var(--g-crema)!important;text-decoration:none!important;font-family:var(--g-f)}\
.g-cartwa svg{width:18px;height:18px;color:#25d366}\
.g-flcart{position:fixed;right:16px;bottom:88px;z-index:9999;width:58px;height:58px;border-radius:50%;background:var(--g-crema);color:var(--g-bg);display:grid;place-items:center;box-shadow:0 12px 30px rgba(0,0,0,.45);border:0;cursor:pointer;transition:transform .3s}\
.g-flcart svg{width:26px;height:26px}\
.g-flcart i{position:absolute;top:-2px;right:-2px;min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:var(--g-bronce);color:#1a120b;font-style:normal;font-size:12px;font-weight:800;display:grid;place-items:center;font-family:var(--g-f)}\
.g-flcart.pop{animation:gpop .6s cubic-bezier(.2,.8,.2,1.4)}\
@keyframes gpop{40%{transform:scale(1.22)}}\
.template-product .g-flcart{bottom:240px}\
.g-toast{position:fixed;left:50%;top:84px;z-index:100000;transform:translate(-50%,-20px);opacity:0;display:flex;align-items:center;gap:10px;padding:10px 16px 10px 10px;border-radius:999px;background:rgba(28,22,18,.96);border:1px solid rgba(200,151,91,.5);color:var(--g-crema);font-family:var(--g-f);font-size:13px;font-weight:600;box-shadow:0 16px 40px rgba(0,0,0,.5);transition:all .45s cubic-bezier(.2,.8,.2,1);pointer-events:none}\
.g-toast.on{opacity:1;transform:translate(-50%,0)}\
.g-toast span{width:26px;height:26px;border-radius:50%;background:var(--g-bronce);color:#1a120b;display:grid;place-items:center;font-weight:900}\
@media(min-width:900px){.g-cats{grid-template-columns:repeat(4,1fr)}.g-cat.ancha{aspect-ratio:auto}.g-foco .in{grid-template-columns:1fr 1fr;align-items:center}.g-sellos{grid-template-columns:repeat(4,1fr)}.g-pc,.g-sk{width:260px}}\
@media(prefers-reduced-motion:reduce){.g *{animation:none!important;transition:none!important}.g .rv{opacity:1;transform:none}}";
  var st = document.createElement('style');
  st.id = 'galpon-nevux-css';
  st.textContent = css;
  document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function wa(texto) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(texto); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }

  // ---------- comunes a todas las páginas ----------
  function logo() {
    var a = $('.logo-text');
    if (a && !$('.g-logo')) a.innerHTML = '<span class="g-logo" role="img" aria-label="Galpón Mates"></span>';
  }
  function flotante() {
    if ($('.g-wa')) return;
    var txt = T === 'product' && $('.js-product-name') ? 'Hola Galpón! Quiero consultar por el ' + $('.js-product-name').textContent.trim() : 'Hola Galpón! Quiero hacer una consulta';
    body.appendChild(h('<a class="g-wa" href="' + wa(txt) + '" target="_blank" rel="noopener" aria-label="Escribinos por WhatsApp">' + ICO.wa + '</a>'));
  }
  function firma() {
    if (window.__nvxFirma || document.querySelector('script[src*="nevux.ar/firma.js"]')) return;
    var sc = document.createElement('script'); sc.src = 'https://nevux.ar/firma.js'; sc.defer = true; document.head.appendChild(sc);
  }
  function revelar(root) {
    var els = $$('.rv', root);
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }
  function videosVisibles(root) {
    var vs = $$('video[data-auto]', root);
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { var v = e.target; if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); });
    }, { threshold: 0.25 });
    vs.forEach(function (v) { io.observe(v); });
  }
  function vid(n, extra) {
    return '<video data-auto muted playsinline loop preload="metadata" poster="' + M + n + '.jpg" ' + (extra || '') + '><source src="' + M + n + '.mp4" type="video/mp4"></video>';
  }

  // ---------- productos en vivo desde las categorías de la tienda ----------
  var cache = {};
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html');
      return $$('.js-item-product', doc).map(function (it) {
        var a = $('a[title]', it), img = $('img.js-item-image', it), pr = $('.js-price-display', it), sin = $('.js-stock-label', it);
        var src = '';
        if (img) {
          var ss = img.getAttribute('data-srcset') || img.getAttribute('srcset') || '';
          var m = ss.match(/(\/\/[^\s,]+)/);
          src = m ? m[1] : (img.getAttribute('data-src') || img.getAttribute('src') || '');
          if (src.indexOf('data:') === 0) src = '';
        }
        src = src.replace(/-\d+-0\.webp/, '-640-0.webp');
        if (src.indexOf('//') === 0) src = 'https:' + src;
        var precio = pr ? pr.textContent.trim().replace(/,00$/, '') : '';
        return { url: a ? a.href : '#', nombre: a ? a.getAttribute('title') : '', img: src, precio: precio, sin: !!(sin && sin.style.display !== 'none') };
      });
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function tarjeta(p) {
    return '<a class="g-pc" href="' + p.url + '"><span class="ft"><img decoding="async" src="' + p.img + '" alt="' + p.nombre + '">' +
      (p.sin ? '<span class="tag sin">Sin stock</span>' : '') + '<span class="mas">' + ICO.flecha + '</span></span>' +
      '<span class="nm">' + p.nombre + '</span><span class="pr">' + p.precio + '</span></a>';
  }
  function llenarRail(rail, ruta) {
    rail.innerHTML = '<span class="g-sk"></span><span class="g-sk"></span><span class="g-sk"></span>';
    traer(ruta).then(function (ps) {
      ps = ps.filter(function (p) { return p.img; });
      ps.sort(function (a, b) { return a.sin - b.sin; });
      rail.innerHTML = ps.length ? ps.map(tarjeta).join('') : '<a class="g-pc" href="' + ruta + '"><span class="nm">Ver productos</span></a>';
      rail.scrollLeft = 0; $$('img', rail).slice(0, 4).forEach(function (i) { i.fetchPriority = 'high'; });
    });
  }

  // ---------- destacadas (como las historias de su Instagram) ----------
  var HISTORIAS = [
    { t: 'Mates', ico: M + 'i_imperial.jpg', s: [
      { img: M + 'i_imperial.jpg', h: 'Imperiales', p: 'Calabaza, alpaca y bronce.', url: '/imperiales/' },
      { img: M + 'i_torpedo2.jpg', h: 'Torpedos', p: 'El mate de todas las rondas.', url: '/torpedos/' },
      { video: 'v_ranchero', h: 'Ranchero', p: 'Muuu. El que saca sonrisas.', url: '/productos/mate-ranchero/' },
      { img: M + 'i_ranchero1.jpg', h: 'Rancheros y galletas', p: 'Formatos de campo, hechos a mano.', url: '/ranchero-y-galleta/' },
      { img: M + 'i_coquito2.jpg', h: 'Coquito criollo', p: 'Chico, de mano y para llevar.', url: '/productos/mate-coquito-criollo/' }
    ] },
    { t: 'Bombillas', ico: M + 'i_bombi2.jpg', s: [
      { video: 'v_bombillon', h: 'Bombillones', p: 'Alpaca y picos de bronce.', url: '/bombillones/' },
      { img: M + 'i_bombi2.jpg', h: 'Pala uruguaya', p: 'Filtra mejor la yerba fina.', url: '/productos/bombillon-curvo-de-alpaca-y-pala-uruguaya/' },
      { img: M + 'i_bombi3.jpg', h: 'Pico loro', p: 'En 15 o 18 cm.', url: '/productos/bombillon-pico-loro-premium/' }
    ] },
    { t: 'Yerbas', ico: FOTO.yerba, s: [
      { img: FOTO.yerba, h: 'Canarias', p: 'La tradicional. En 500 g o 1 kg.', url: '/productos/yerba-canarias/' },
      { img: FOTO.serena, h: 'Canarias Serena', p: 'Compuesta con hierbas.', url: '/productos/yerba-canarias-serena/' },
      { img: FOTO.jengibre, h: 'Té y jengibre', p: 'El cuerpo de siempre, con un toque especiado.', url: '/productos/yerba-canarias-te-y-jengibre/' }
    ] },
    { t: 'Clientes', ico: M + 'i_marca.jpg', s: [
      { card: true, h: 'Nuestros clientes', p: 'Las fotos de quienes ya matean con Galpón están en las historias destacadas de nuestro Instagram.', url: IG, cta: 'Ver en Instagram' }
    ] }
  ];
  var sv, svI = 0, svJ = 0, svT;
  function abrirHistoria(i) {
    if (!sv) {
      sv = h('<div class="g g-sv"><div class="md"></div><div class="bars"></div><div class="hd"><span class="av"></span><b>galpon_mates</b><small></small><button class="x" aria-label="Cerrar">' + ICO.x + '</button></div><span class="tap l"></span><span class="tap r"></span><div class="pie"></div></div>');
      body.appendChild(sv);
      $('.x', sv).onclick = cerrarHistoria;
      $('.tap.l', sv).onclick = function () { paso(-1); };
      $('.tap.r', sv).onclick = function () { paso(1); };
    }
    HISTORIAS[i].s.forEach(function (x) { if (x.img) { var im = new Image(); im.src = x.img; } });
    svI = i; svJ = 0; sv.classList.add('on'); document.documentElement.style.overflow = 'hidden'; mostrar();
  }
  function cerrarHistoria() { clearTimeout(svT); sv.classList.remove('on'); $('.md', sv).innerHTML = ''; document.documentElement.style.overflow = ''; }
  function paso(d) {
    var g = HISTORIAS[svI]; svJ += d;
    if (svJ < 0) { svJ = 0; }
    if (svJ >= g.s.length) { if (svI < HISTORIAS.length - 1) { svI++; svJ = 0; } else return cerrarHistoria(); }
    mostrar();
  }
  function mostrar() {
    clearTimeout(svT);
    var g = HISTORIAS[svI], s = g.s[svJ], md = $('.md', sv);
    $('.hd small', sv).textContent = g.t;
    $('.bars', sv).innerHTML = g.s.map(function (_, k) { return '<i><b style="width:' + (k < svJ ? '100%' : '0') + '"></b></i>'; }).join('');
    if (s.card) md.innerHTML = '<div class="card"><img src="' + M + 'galpon-logo.png" alt="Galpón"></div>';
    else if (s.video) md.innerHTML = '<video autoplay muted playsinline poster="' + M + s.video + '.jpg"><source src="' + M + s.video + '.mp4" type="video/mp4"></video>';
    else md.innerHTML = '<img src="' + s.img + '" alt="' + s.h + '">';
    $('.pie', sv).innerHTML = '<h4>' + s.h + '</h4><p>' + s.p + '</p><a class="btn br" href="' + s.url + '"' + (s.url.indexOf('http') === 0 ? ' target="_blank" rel="noopener"' : '') + '>' + (s.cta || 'Ver ahora') + ICO.flecha + '</a>';
    var dur = 5200, v = $('video', md);
    var bar = $$('.bars i b', sv)[svJ];
    function correr(ms) { bar.style.transition = 'width ' + ms + 'ms linear'; requestAnimationFrame(function () { bar.style.width = '100%'; }); svT = setTimeout(function () { paso(1); }, ms); }
    if (v) { v.addEventListener('loadedmetadata', function () { correr(Math.min(v.duration, 12) * 1000); }, { once: true }); setTimeout(function () { if (!bar.style.transition) correr(dur); }, 1500); }
    else correr(dur);
  }

  // ---------- portada ----------
  function portada() {
    var ancla = $('.js-home-sections-container') || $('main') || $('footer.js-footer');
    if (!ancla || $('.g-home')) return;
    var cinta = ['Envíos a todo el país', 'Revisado a mano', 'Cambios dentro de 30 días', '6 meses de garantía', 'Alpaca y bronce'];
    var cintaHtml = cinta.concat(cinta).concat(cinta).concat(cinta).map(function (t) { return '<span>' + t + '</span>'; }).join('');
    var html = '<div class="g g-home">' +
      '<div class="g-cinta"><div class="tr">' + cintaHtml + '</div></div>' +
      '<section class="g-hero">' + vid('v_imperial', 'autoplay') +
        '<div class="pill"><i></i><b>Galpón Mates</b><em>· Hechos para compartir</em></div>' +
        '<div class="tx"><span class="marca" role="img" aria-label="Galpón Mates"></span><span class="eb">Mates · Bombillones · Yerbas</span>' +
        '<h1><span class="w" style="animation-delay:.15s">Encontrá</span> <span class="w ser" style="animation-delay:.35s">tu mate.</span></h1>' +
        '<p>Elegimos cada calabaza y la revisamos a mano. Alpaca, bronce y cuero, embalado para viajar a todo el país.</p>' +
        '<div class="bt"><a class="btn br" href="/mates/">Ver mates' + ICO.flecha + '</a><a class="btn ln" href="/bombillones/">Bombillones</a></div></div>' +
      '</section>' +
      '<div class="g-dest">' + HISTORIAS.map(function (g, i) { return '<button data-h="' + i + '"><span class="ar"><i style="background-image:url(' + g.ico + ')"></i></span><b>' + g.t + '</b></button>'; }).join('') + '</div>' +
      '<div class="g-sellos rv">' +
        '<div>' + ICO.camion + '<span><b>Envíos a todo el país</b><small>Con número de seguimiento</small></span></div>' +
        '<div>' + ICO.mano + '<span><b>Revisado a mano</b><small>Si no pasa, no sale</small></span></div>' +
        '<div>' + ICO.cambio + '<span><b>Cambios en 30 días</b><small>Sin uso, te respetamos el precio</small></span></div>' +
        '<div>' + ICO.escudo + '<span><b>6 meses de garantía</b><small>En mates y bombillas</small></span></div>' +
      '</div>' +
      '<section class="sec"><div class="wrap"><div class="rv"><span class="eb">La colección</span><h2 class="t2">Cada mate, <span class="ser">su carácter.</span></h2></div>' +
        '<div class="g-cats">' +
          cat('/imperiales/', FOTO.imperial, 'Boca ancha', 'Imperiales', 'ancha') +
          cat('/torpedos/', FOTO.torpedo, 'El clásico', 'Torpedos') +
          cat('/camioneros/', FOTO.camionero, 'Rondas largas', 'Camioneros') +
          cat('/ranchero-y-galleta/', FOTO.ranchero, 'De campo', 'Ranchero y galleta') +
          cat('/bombillones/', FOTO.bombillon, 'Alpaca y bronce', 'Bombillones') +
          cat('/yerbas/', FOTO.yerba, 'Canarias', 'Yerbas', 'ancha') +
        '</div></div></section>' +
      '<section class="sec" style="padding-top:8px"><div class="wrap"><div class="rv"><span class="eb">Elegí el tuyo</span><h2 class="t2">Directo <span class="ser">a la ronda.</span></h2></div>' +
        '<div class="g-tabs"><button class="on" data-r="/imperiales/">Imperiales</button><button data-r="/torpedos/">Torpedos</button><button data-r="/camioneros/">Camioneros</button><button data-r="/ranchero-y-galleta/">Ranchero y galleta</button><button data-r="/bombillones/">Bombillones</button><button data-r="/yerbas/">Yerbas</button></div>' +
        '<div class="g-rail" id="g-rail"></div></div></section>' +
      '<section class="sec g-foco"><div class="wrap in">' +
        '<div class="vd rv">' + vid('v_torpedo') + '<a class="pl" href="/productos/mate-torpedo-premium/"><img src="' + FOTO.torpedo + '" alt=""><span><b>Mate Torpedo Premium</b><span class="g-fp">Ver pieza</span></span><em>' + ICO.flecha + '</em></a></div>' +
        '<div class="rv"><span class="eb">Cómo trabajamos</span><h2 class="t2">Dos socios. <span class="ser">Un galpón.</span></h2>' +
        '<p class="lead">Galpón nació entre dos socios que compartían la misma costumbre: un buen mate al lado. Hoy elegimos cada pieza, la revisamos a mano y la mandamos a todo el país.</p>' +
        '<div class="g-pasos"><div><em>01</em><span><b>Elegimos cada calabaza</b><p>Formas parejas, paredes firmes y buena boca. Si no pasa la revisión, no sale.</p></span></div>' +
        '<div><em>02</em><span><b>Alpaca y bronce</b><p>Virolas cinceladas, bases y bombillones con picos de bronce: los detalles que hacen que un mate dure.</p></span></div>' +
        '<div><em>03</em><span><b>Embalado para viajar</b><p>Cada pedido sale protegido y con seguimiento, a cualquier provincia del país.</p></span></div></div>' +
        '<div class="g-cita">"No vendemos lo que no usaríamos. Cada mate pasa por nuestras manos antes de llegar a las tuyas."<small>Bruno Galimberti · Socio fundador</small></div></div>' +
      '</div></section>' +
      '<section class="sec g-reels"><div class="wrap"><div class="rv"><span class="eb">En la ronda</span><h2 class="t2">Así se toma <span class="ser">un Galpón.</span></h2></div>' +
        '<div class="tr">' +
          '<figure>' + vid('v_reel2') + '<figcaption>' + ICO.play + 'Mate con vista</figcaption></figure>' +
          '<figure>' + vid('v_reel1') + '<figcaption>' + ICO.play + 'La primera cebada</figcaption></figure>' +
          '<figure>' + vid('v_reel3') + '<figcaption>' + ICO.play + 'Al aire libre</figcaption></figure>' +
        '</div></div></section>' +
      '<section class="sec g-ig"><div class="wrap"><div class="rv"><span class="eb">Instagram</span><h2 class="t2">Sumate <span class="ser">a la ronda.</span></h2></div>' +
        '<a class="perf" href="' + IG + '" target="_blank" rel="noopener"><span class="av"></span><span><b>@galpon_mates</b><small>Más de 86 mil personas ya nos siguen</small></span></a>' +
        '<div class="grid3">' + ['i_torpedo1', 'i_coquito1', 'i_ranchero2', 'i_bombi1', 'i_marca', 'i_torpedo3', 'i_ranchero3', 'i_flores', 'i_torpedo4'].map(function (n) { return '<a href="' + IG + '" target="_blank" rel="noopener"><img loading="lazy" src="' + M + n + '.jpg" alt=""></a>'; }).join('') + '</div>' +
        '<a class="btn ln" href="' + IG + '" target="_blank" rel="noopener">' + ICO.ig + 'Seguinos en Instagram</a></div></section>' +
      '<section class="sec g-faq" style="padding-top:20px"><div class="wrap"><div class="rv"><span class="eb">Ayuda</span><h2 class="t2">Preguntas <span class="ser">frecuentes.</span></h2></div><div style="margin-top:14px">' +
        faq('¿Hacen envíos a todo el país?', 'Sí. El costo depende del método que elijas y lo ves antes de pagar. Cuando despachamos tu pedido te llega por mail el número de seguimiento.') +
        faq('¿Cómo curo un mate de calabaza?', 'Llenalo con yerba usada humedecida con agua tibia y dejalo reposar 24 horas. Al día siguiente vacialo, raspá suave el interior con una cuchara y repetí el proceso 2 o 3 días. Los mates térmicos no se curan.') +
        faq('¿Puedo cambiar un producto?', 'Sí, dentro de los 30 días corridos de recibido, sin uso y en su estado original. Te respetamos el precio que pagaste.') +
        faq('¿Qué garantía tienen?', 'Los mates y las bombillas nuevos tienen 6 meses de garantía legal por defectos (Ley 24.240). El traslado corre por nuestra cuenta.') +
        '<a class="vm" href="/preguntas-frecuentes/">Ver todas las preguntas' + ICO.flecha + '</a></div></div></section>' +
      '<section class="g-cierre"><span class="marca" role="img" aria-label="Galpón Mates"></span><h2 class="t2" style="font-size:clamp(30px,8vw,54px)">¿Dudás con cuál <span class="ser">elegir?</span></h2><p class="lead" style="margin:12px auto 0">Escribinos y te ayudamos a encontrar tu mate, tu bombilla y tu yerba.</p>' +
        '<a class="btn br" href="' + wa('Hola Galpón! Me ayudan a elegir un mate?') + '" target="_blank" rel="noopener">' + ICO.wa + 'Escribinos por WhatsApp</a></section>' +
    '</div>';
    var nodo = h(html);
    ancla.parentNode.insertBefore(nodo, ancla);
    $$('.g-dest button', nodo).forEach(function (b) { b.onclick = function () { abrirHistoria(+b.getAttribute('data-h')); }; });
    var rail = $('#g-rail', nodo);
    llenarRail(rail, '/imperiales/');
    $$('.g-tabs button', nodo).forEach(function (b) {
      b.onclick = function () { $$('.g-tabs button', nodo).forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); llenarRail(rail, b.getAttribute('data-r')); };
    });
    traer('/torpedos/').then(function (ps) { var p = ps.filter(function (x) { return /Premium/.test(x.nombre); })[0]; var e = $('.g-fp', nodo); if (p && e) e.textContent = p.precio; });
    revelar(nodo); videosVisibles(nodo);
  }
  function cat(url, img, chico, titulo, extra) {
    return '<a class="g-cat rv ' + (extra || '') + '" href="' + url + '"><img loading="lazy" src="' + img + '" alt="' + titulo + '"><span class="fl">' + ICO.flecha + '</span><span class="tx"><small>' + chico + '</small><b>' + titulo + '</b></span></a>';
  }
  function faq(q, a) { return '<details><summary>' + q + '<i>+</i></summary><p>' + a + '</p></details>'; }

  // ---------- categoría ----------
  var BANNERS = {
    mates: { v: 'v_imperial', t: 'Calabaza, alpaca y cuero. Cada uno revisado a mano.' },
    imperiales: { i: 'i_imperial', t: 'Boca ancha, virolas de alpaca y pies firmes.' },
    torpedos: { i: 'i_torpedo1', t: 'El mate de todas las rondas, con detalles que se notan.' },
    camioneros: { i: 'i_ranchero2', t: 'Para rondas largas sin cebar a cada rato.' },
    'ranchero-y-galleta': { i: 'i_ranchero1', t: 'Formatos de campo, cálidos y hechos a mano.' },
    bombillones: { i: 'i_bombi1', t: 'Alpaca y picos de bronce que no cambian el sabor.' },
    yerbas: { i: 'i_coquito1', t: 'Canarias en 500 g y 1 kg, para acompañar tu mate.' }
  };
  function categoria() {
    var k = location.pathname.split('/').filter(Boolean).pop();
    var b = BANNERS[k], tit = $('.template-category h1, .template-category .section-title');
    if (!b || !tit || $('.g-catban')) return;
    var media = b.v ? '<video autoplay muted playsinline loop poster="' + M + b.v + '.jpg"><source src="' + M + b.v + '.mp4" type="video/mp4"></video>' : '<img src="' + M + b.i + '.jpg" alt="">';
    tit.insertAdjacentElement('afterend', h('<div class="g g-catban">' + media + '<span class="tx"><small>Galpón Mates</small><b>' + b.t + '</b></span></div>'));
  }

  // ---------- ficha de producto ----------
  function ficha() {
    var boton = $('.js-buy-button-container') || $('.js-addtocart');
    var form = $('#product_form');
    if (!form || $('.g-conf')) return;
    var nombre = ($('.js-product-name') || {}).textContent || '';
    nombre = nombre.trim();
    var calabaza = /mate|imperial|torpedo|camionero|ranchero|galleta|coquito/i.test(nombre) && !/t[eé]rmico/i.test(nombre);
    var extra = h('<div class="g">' +
      '<a class="g-wab" href="' + wa('Hola Galpón! Quiero consultar por el ' + nombre) + '" target="_blank" rel="noopener">' + ICO.wa + 'Consultar por WhatsApp</a>' +
      '<div class="g-conf">' +
        '<div>' + ICO.camion + '<span><b>Envío a todo el país</b>Embalado para viajar y con seguimiento</span></div>' +
        '<div>' + ICO.mano + '<span><b>Revisado a mano</b>Antes de salir, cada pieza pasa por nosotros</span></div>' +
        '<div>' + ICO.cambio + '<span><b>Cambios dentro de 30 días</b>Sin uso y en su estado original</span></div>' +
        '<div>' + ICO.escudo + '<span><b>6 meses de garantía legal</b>En mates y bombillas nuevos</span></div>' +
      '</div>' +
      (calabaza ? '<details class="g-cur"><summary>Cómo curar tu mate <span>+</span></summary><p>Llenalo con yerba usada humedecida con agua tibia y dejalo reposar 24 horas. Al día siguiente vacialo, raspá suave el interior con una cuchara y repetí el proceso 2 o 3 días. Después de cada uso, secá el cuero con un paño y evitá dejarlo al sol.</p></details>' : '') +
    '</div>');
    form.insertAdjacentElement('afterend', extra);
    // barra fija de compra
    var img = $('.js-product-slide-img, .product-slider-image, [data-store^=product-image] img');
    var src = img ? (img.currentSrc || img.getAttribute('src') || img.getAttribute('data-src') || '') : '';
    var bar = h('<div class="g g-bar">' + (src ? '<img src="' + src + '" alt="">' : '') + '<span><b>' + nombre + '</b><span class="g-bp">' + (($('#price_display') || {}).textContent || '') + '</span></span><button class="btn br" type="button">Agregar</button></div>');
    body.appendChild(bar);
    $('button', bar).onclick = function () { var b = $('.js-prod-submit-form'); if (b) b.click(); };
    var ref = $('.js-addtocart') || form;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { bar.classList.toggle('on', !en[0].isIntersecting && en[0].boundingClientRect.top < 0); }).observe(ref);
    var pd = $('#price_display');
    if (pd && 'MutationObserver' in window) new MutationObserver(function () { $('.g-bp', bar).textContent = pd.textContent; }).observe(pd, { childList: true, characterData: true, subtree: true });
  }


  // ---------- carrito premium ----------
  var ICO_CARRITO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>';
  function abrirCarrito() {
    var b = $('#ajax-cart a, [data-toggle="#modal-cart"]');
    if (b) b.click();
  }
  function cantidad() {
    var w = $('.js-cart-widget-amount');
    return w ? parseInt(w.textContent, 10) || 0 : 0;
  }
  function carrito() {
    var modal = $('#modal-cart');
    if (!modal || $('.g-flcart')) return;
    var fl = h('<button class="g-flcart" type="button" aria-label="Ver carrito">' + ICO_CARRITO + '<i>0</i></button>');
    body.appendChild(fl);
    fl.onclick = abrirCarrito;
    var toast = h('<div class="g-toast"><span>✓</span>Agregado a tu carrito</div>');
    body.appendChild(toast);
    function pintar() { $('i', fl).textContent = cantidad(); }
    pintar();
    var w = $('.js-cart-widget-amount');
    if (w && 'MutationObserver' in window) {
      var antes = cantidad();
      new MutationObserver(function () {
        var n = cantidad();
        pintar();
        if (n > antes) {
          fl.classList.remove('pop'); void fl.offsetWidth; fl.classList.add('pop');
          toast.classList.add('on');
          setTimeout(function () { toast.classList.remove('on'); }, 1800);
          setTimeout(function () { if (!modal.classList.contains('modal-show')) abrirCarrito(); }, 700);
        }
        antes = n;
      }).observe(w, { childList: true, characterData: true, subtree: true });
    }
    var tot = $('.js-ajax-cart-submit', modal);
    tot = tot ? tot.parentNode : $('.js-cart-total-container', modal);
    if (tot && !$('.g-cartx', modal)) {
      tot.parentNode.appendChild(h('<div class="g-cartx">' +
        '<div>' + ICO.camion + '<span><b>Envío a todo el país</b> con seguimiento</span></div>' +
        '<div>' + ICO.cambio + '<span><b>Cambios dentro de 30 días</b> sin uso</span></div>' +
        '<div>' + ICO.escudo + '<span><b>6 meses de garantía</b> en mates y bombillas</span></div></div>'));
      tot.parentNode.appendChild(h('<a class="g-cartwa" href="' + wa('Hola Galpón! Tengo una consulta antes de terminar mi compra') + '" target="_blank" rel="noopener">' + ICO.wa + '¿Dudas? Escribinos antes de pagar</a>'));
    }
  }
  function intro() {
    try { if (sessionStorage.getItem('g-intro')) return; sessionStorage.setItem('g-intro', '1'); } catch (e) {}
    var el = h('<div class="g-intro"><span class="lg"></span><span class="ln"></span><small>Mates · Bombillones · Yerbas</small></div>');
    body.appendChild(el);
    setTimeout(function () { el.classList.add('fuera'); setTimeout(function () { el.remove(); }, 900); }, 2500);
  }

  function iniciar() {
    logo(); flotante(); firma(); carrito();
    if (T === 'home') { intro(); portada(); }
    if (T === 'category') categoria();
    if (T === 'product') ficha();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
  var n = 0, t = setInterval(function () { logo(); firma(); if (++n > 20) clearInterval(t); }, 500);
})();
