/* Nevux · KYMA (kyma.com.ar · Tiendanube)
   Estilo "Vestuario": negro grafito, blanco y celeste, Big Shoulders Display + Inter Tight.
   Selector "Elegí tu club" con productos oficiales en vivo, líneas Official y Basics, Atenea, Troya, Leyendas.
   Videos y fotos de @kyma.ar; datos de la tienda. */
(function () {
  if (window.__nvxKyma) return;
  window.__nvxKyma = 1;

  var M = 'https://nevux.ar/clientes/kyma/';
  var WA = '5491170835966';
  var IG = 'https://www.instagram.com/kyma.ar/';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var CLUBES = [
    { n: 'Selección', r: '/futbol/afa/', c: ['#75AADB', '#fff'], v: 'v01', t: 'La pasión por la Selección se lleva a todos lados.' },
    { n: 'Boca', r: '/futbol/boca-jrs/', c: ['#0b3c8c', '#f2c230'], v: 'v02', t: 'La pasión xeneize se lleva a todos lados.' },
    { n: 'River', r: '/futbol/river-plate/', c: ['#fff', '#d5122b'], v: 'v03', t: 'La pasión millonaria se lleva a todos lados.' },
    { n: 'Vélez', r: '/futbol/velez/', c: ['#fff', '#1c4fa1'], v: 'v04', t: 'La pasión fortinera se lleva a todos lados.' },
    { n: "Newell's", r: '/futbol/newells-old-boys/', c: ['#d5122b', '#111'], v: 'v05', t: 'La pasión leprosa se lleva a todos lados.' },
    { n: 'Central', r: '/futbol/rosario-central/', c: ['#1b3f94', '#f4c400'], v: 'v06', t: 'El clásico se juega en la cancha. La pasión, todos los días.' },
    { n: 'Independiente', r: '/futbol/independiente/', c: ['#d5122b', '#fff'], v: '', t: 'Productos oficiales del Rojo.' },
    { n: 'Racing', r: '/futbol/racing/', c: ['#6cb4e4', '#fff'], v: '', t: 'Productos oficiales de la Academia.' },
    { n: 'San Lorenzo', r: '/futbol/sanlorenzo/', c: ['#1c3f8c', '#d5122b'], v: '', t: 'Productos oficiales del Ciclón.' },
    { n: 'Platense', r: '/futbol/platense1/', c: ['#5a3a22', '#fff'], v: '', t: 'Productos oficiales del Calamar.' }
  ];

  var ICO = {
    wa: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>',
    cuotas: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19M6 15h4"/></svg>',
    camion: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 6h11v10H2zM13 10h4l4 3v3h-8z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>',
    escudo: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>',
    gota: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"/></svg>',
    capa: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></svg>',
    pluma: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 4C10 4 5 10 4 20c4-6 8-8 12-8-3-1-5-1-7 0 2-3 6-6 11-8Z"/></svg>',
    fl: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    logo: '<svg viewBox="0 0 40 36" width="34" height="30" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="miter"><path d="M20 3 37 33H3z"/><path d="M20 15 28 29H12"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;800;900&family=Inter+Tight:wght@300;400;500;600;700&display=swap');\
:root{--k-ne:#0B0B0C;--k-gr:#16171A;--k-g2:#202227;--k-bl:#F4F4F2;--k-ce:#75AADB;--k-mu:#8b8e95;--k-li:rgba(255,255,255,.1);--k-d:'Big Shoulders Display',Impact,sans-serif;--k-s:'Inter Tight',sans-serif}\
.ky,.ky *{box-sizing:border-box}\
.ky{font-family:var(--k-s);color:var(--k-bl);-webkit-font-smoothing:antialiased}\
.ky img,.ky video{display:block;max-width:100%}\
.ky figure{margin:0}\
.ky video{width:100%;height:100%;object-fit:cover;background:#111}\
.ky a{color:inherit;text-decoration:none}\
.ky h1,.ky h2,.ky h3{letter-spacing:normal}\
.ky .sb{display:inline-flex;align-items:center;gap:10px;font:600 10.5px/1 var(--k-s);letter-spacing:.3em;text-transform:uppercase;color:var(--k-ce)}\
.ky .sb:before{content:'';width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-bottom:9px solid currentColor}\
.ky h2{font:900 clamp(46px,13.5vw,104px)/.9 var(--k-d);text-transform:uppercase;margin:14px 0 0}\
.ky h2 em{font-style:normal;color:transparent;-webkit-text-stroke:1.3px var(--k-bl)}\
.ky p.ld{font:400 15.5px/1.6 var(--k-s);color:var(--k-mu);margin:14px 0 0;max-width:540px}\
.ky .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 24px;font:700 11.5px/1 var(--k-s);letter-spacing:.18em;text-transform:uppercase;border:0;cursor:pointer;border-radius:0}\
.ky .bt.bl{background:var(--k-bl);color:var(--k-ne)}\
.ky .bt.ce{background:var(--k-ce);color:var(--k-ne)}\
.ky .bt.ln{background:transparent;color:var(--k-bl);box-shadow:inset 0 0 0 1.5px var(--k-bl)}\
.ky .bt.wa{background:#1f8f4e;color:#fff}\
.ky .rv{opacity:0;transform:translateY(24px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}\
.ky .rv.in{opacity:1;transform:none}\
.ky-home{background:var(--k-ne);overflow:hidden;margin:0 -15px}\
.ky-home section{padding:72px 20px}\
.ky-in{max-width:1180px;margin:0 auto}\
.ky-gr2{background:var(--k-gr)}\
.ky-hero{position:relative;height:calc(100svh - 110px);min-height:580px;max-height:920px;padding:0!important}\
.ky-hero video{position:absolute;inset:0}\
.ky-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,11,12,.35),rgba(11,11,12,0) 30%,rgba(11,11,12,.1) 50%,rgba(11,11,12,.95))}\
.ky-hero .tp{position:absolute;top:20px;left:20px;right:20px;z-index:2;display:flex;justify-content:space-between;align-items:center;font:600 10px/1 var(--k-s);letter-spacing:.3em;text-transform:uppercase}\
.ky-hero .tx{position:absolute;left:20px;right:20px;bottom:26px;z-index:2}\
.ky-hero h1{font:900 clamp(62px,19vw,170px)/.82 var(--k-d);text-transform:uppercase;margin:0}\
.ky-hero h1 em{font-style:normal;display:block;color:transparent;-webkit-text-stroke:1.5px #fff}\
.ky-hero p{font:400 15px/1.5 var(--k-s);margin:16px 0 20px;max-width:380px;color:#cfd1d6}\
.ky-hero .bts{display:grid;grid-template-columns:1fr 1fr;gap:8px}\
.ky-tk{background:var(--k-ce);color:var(--k-ne);padding:0!important;overflow:hidden;white-space:nowrap}\
.ky-tk .w{display:inline-flex;animation:kyTk 30s linear infinite;padding:14px 0}\
.ky-tk span{font:800 15px/1 var(--k-d);letter-spacing:.08em;text-transform:uppercase;padding:0 20px;display:inline-flex;align-items:center;gap:20px}\
.ky-tk span:after{content:'';border-left:5px solid transparent;border-right:5px solid transparent;border-bottom:9px solid var(--k-ne)}\
@keyframes kyTk{to{transform:translateX(-50%)}}\
.ky-cl .chips{display:flex;gap:6px;overflow-x:auto;margin:24px -20px 0;padding:0 20px 4px;scrollbar-width:none}\
.ky-cl .chips::-webkit-scrollbar{display:none}\
.ky-cl .chips button{flex:none;display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 14px;background:var(--k-g2);border:1px solid var(--k-li);color:var(--k-bl);font:700 12px/1 var(--k-s);letter-spacing:.08em;text-transform:uppercase;cursor:pointer}\
.ky-cl .chips button i{width:14px;height:14px;border-radius:50%;flex:none}\
.ky-cl .chips button.on{background:var(--k-bl);color:var(--k-ne)}\
.ky-cl .st{display:grid;grid-template-columns:1fr;gap:14px;margin-top:18px}\
.ky-cl .vd{position:relative;aspect-ratio:4/5;overflow:hidden;background:var(--k-g2)}\
.ky-cl .vd .ba{position:absolute;left:0;right:0;bottom:0;height:8px;z-index:2}\
.ky-cl .vd .nm{position:absolute;left:16px;bottom:22px;z-index:2;font:900 54px/.9 var(--k-d);text-transform:uppercase;text-shadow:0 4px 30px rgba(0,0,0,.5)}\
.ky-cl .vd .of{position:absolute;right:12px;top:12px;z-index:2;font:700 9.5px/1 var(--k-s);letter-spacing:.2em;text-transform:uppercase;background:rgba(0,0,0,.6);padding:7px 9px;border:1px solid rgba(255,255,255,.25)}\
.ky-cl .vd:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 50%,rgba(0,0,0,.7))}\
.ky-cl .vd .ph{position:absolute;inset:0;display:grid;place-items:center;color:rgba(255,255,255,.12)}\
.ky-cl .vd .ph svg{width:46%;height:auto}\
.ky-cl .ds{font:400 15px/1.5 var(--k-s);color:#cfd1d6}\
.ky-gr{display:grid;grid-template-columns:1fr 1fr;gap:14px 8px;margin-top:16px}\
.ky-pc{display:block;position:relative;background:var(--k-g2)}\
.ky-pc .ft{display:block;position:relative;aspect-ratio:1/1;overflow:hidden;background:#fff}\
.ky-pc .ft img{width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.2,.7,.2,1)}\
.ky-pc:hover .ft img{transform:scale(1.05)}\
.ky-pc .tg{position:absolute;left:0;top:0;font:800 13px/1 var(--k-d);letter-spacing:.06em;text-transform:uppercase;background:var(--k-ce);color:var(--k-ne);padding:6px 8px}\
.ky-pc .if{display:block;padding:12px 10px 14px}\
.ky-pc .nm{display:block;font:600 12.5px/1.3 var(--k-s);min-height:32px}\
.ky-pc .pr{display:flex;gap:8px;align-items:baseline;margin-top:8px}\
.ky-pc .pr b{font:800 22px/1 var(--k-d)}\
.ky-pc .pr s{font:400 12px/1 var(--k-s);color:var(--k-mu)}\
.ky-pc .tr{display:block;font:600 11.5px/1.3 var(--k-s);color:var(--k-ce);margin-top:5px}\
.ky-sk{display:block;aspect-ratio:1/1.5;background:linear-gradient(90deg,#16171a,#24262b,#16171a);background-size:200% 100%;animation:kySk 1.3s infinite}\
@keyframes kySk{to{background-position:-200% 0}}\
.ky-vac{grid-column:1/-1;padding:24px;background:var(--k-g2);font:400 14px/1.5 var(--k-s);color:var(--k-mu)}\
.ky-li .lay{display:grid;grid-template-columns:1fr;gap:10px;margin-top:24px}\
.ky-li .ln{position:relative;min-height:440px;overflow:hidden;padding:24px 20px;display:flex;flex-direction:column;justify-content:flex-end}\
.ky-li .ln video{position:absolute;inset:0}\
.ky-li .ln:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.1),rgba(0,0,0,.85))}\
.ky-li .ln>*:not(video){position:relative;z-index:2}\
.ky-li .ln small{font:700 10px/1 var(--k-s);letter-spacing:.3em;text-transform:uppercase;color:var(--k-ce)}\
.ky-li .ln b{display:block;font:900 52px/.9 var(--k-d);text-transform:uppercase;margin-top:8px}\
.ky-li .ln p{font:400 14px/1.55 var(--k-s);color:#d5d7db;margin:10px 0 16px}\
.ky-li .ln .bt{align-self:flex-start}\
.ky-at .lay{display:grid;grid-template-columns:1fr;gap:16px;margin-top:24px}\
.ky-at .sp{display:grid;gap:0}\
.ky-at .sp div{display:grid;grid-template-columns:40px 1fr;gap:12px;padding:16px 0;border-top:1px solid var(--k-li)}\
.ky-at .sp svg{color:var(--k-ce)}\
.ky-at .sp b{display:block;font:800 20px/1.1 var(--k-d);text-transform:uppercase;letter-spacing:.02em}\
.ky-at .sp span{display:block;font:400 13.5px/1.5 var(--k-s);color:var(--k-mu);margin-top:3px}\
.ky-tr{position:relative;padding:0!important;min-height:92svh;display:flex;align-items:flex-end}\
.ky-tr video{position:absolute;inset:0}\
.ky-tr:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,11,12,.6),rgba(11,11,12,0) 35%,rgba(11,11,12,.92))}\
.ky-tr .tx{position:relative;z-index:2;padding:0 20px 44px;max-width:1180px;margin:0 auto;width:100%}\
.ky-tr .bts{display:flex;gap:8px;margin-top:20px;flex-wrap:wrap}\
.ky-le .lay{display:grid;grid-template-columns:1fr;gap:10px;margin-top:24px}\
.ky-le .vd{aspect-ratio:9/14;overflow:hidden;border:1px solid rgba(201,162,39,.4)}\
.ky-le .fs{display:grid;grid-template-columns:1fr 1fr;gap:6px}\
.ky-le .fs img{width:100%;aspect-ratio:1/1;object-fit:cover}\
.ky-le h2 em{-webkit-text-stroke-color:#d8b44a}\
.ky-le .sb{color:#d8b44a}\
.ky-ca .rl{display:flex;gap:8px;overflow-x:auto;margin:24px -20px 0;padding:0 20px 6px;scroll-snap-type:x mandatory;scrollbar-width:none}\
.ky-ca .rl::-webkit-scrollbar{display:none}\
.ky-ca .rl figure{flex:none;width:58vw;max-width:280px;aspect-ratio:9/16;overflow:hidden;scroll-snap-align:start;position:relative}\
.ky-ca .rl figure span{position:absolute;left:10px;bottom:10px;font:800 16px/1 var(--k-d);text-transform:uppercase;background:var(--k-ne);padding:6px 8px}\
.ky-be{padding:0!important}\
.ky-be .g{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--k-li)}\
.ky-be .g div{padding:24px 16px;border-bottom:1px solid var(--k-li);border-right:1px solid var(--k-li)}\
.ky-be .g div:nth-child(2n){border-right:0}\
.ky-be .g svg{color:var(--k-ce)}\
.ky-be .g b{display:block;font:800 21px/1.05 var(--k-d);text-transform:uppercase;margin-top:12px}\
.ky-be .g span{display:block;font:400 12.5px/1.45 var(--k-s);color:var(--k-mu);margin-top:5px}\
.ky-ig .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:22px}\
.ky-ig .g3>*{aspect-ratio:1/1;overflow:hidden}\
.ky-ig .g3 img{width:100%;height:100%;object-fit:cover}\
.ky-ig .bt{margin-top:16px;width:100%}\
.ky-fin{text-align:center;padding:90px 20px!important}\
.ky-fin .lg{display:inline-grid;place-items:center;color:var(--k-bl)}\
.ky-fin .lg svg{width:70px;height:62px}\
.ky-fin h2{margin-top:22px}\
.ky-fin .bt{margin-top:24px}\
.ky-cb{margin:0 0 20px}\
.ky-cb .in{display:grid;grid-template-columns:1fr 104px;gap:14px;align-items:center;padding:18px 16px;background:#0B0B0C;color:#F4F4F2}\
.ky-cb figure{aspect-ratio:9/14;overflow:hidden}\
.ky-cb .sb{font-size:9.5px}\
.ky-cb b{display:block;font:900 38px/.9 'Big Shoulders Display',sans-serif;text-transform:uppercase;margin-top:8px}\
.ky-cb .s{display:block;font:400 13px/1.5 'Inter Tight',sans-serif;color:#b9bcc2;margin-top:6px}\
.ky-cb .ch{display:flex;gap:5px;flex-wrap:wrap;margin-top:12px}\
.ky-cb .ch a{font:700 10.5px/1 'Inter Tight',sans-serif;letter-spacing:.06em;text-transform:uppercase;padding:8px 9px;background:rgba(255,255,255,.1);color:#fff!important;text-decoration:none!important}\
.ky-fx{margin:14px 0 18px;clear:both}\
.ky-fx .wab{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:50px;background:#1f8f4e;color:#fff!important;font:700 11.5px/1 'Inter Tight',sans-serif;letter-spacing:.16em;text-transform:uppercase;text-decoration:none!important}\
.ky-fx .of{display:grid;grid-template-columns:auto 1fr;gap:12px;margin-top:12px;padding:14px;background:#0B0B0C;color:#F4F4F2;font:400 13px/1.5 'Inter Tight',sans-serif}\
.ky-fx .of svg{color:#75AADB}\
.ky-fx .of b{display:block;font:800 18px/1.1 'Big Shoulders Display',sans-serif;text-transform:uppercase;letter-spacing:.03em}\
.ky-px{background:#0B0B0C;padding:56px 20px;margin-top:30px;clear:both}\
.ky-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:22px}\
.ky-px .vv figure{aspect-ratio:9/15;overflow:hidden}\
.ky-px .ky-be{margin-top:22px}\
.ky-px .cmb{margin-top:28px}\
.ky-px .cmb .tt{font:900 32px/1 var(--k-d);text-transform:uppercase}\
.ky-px .cmb .gr,.ky-cx .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}\
.ky-px .cmb img,.ky-cx img{width:100%;aspect-ratio:1/1;object-fit:cover;background:#fff}\
.ky-px .cmb b{display:block;font:600 12px/1.25 var(--k-s);margin-top:6px}\
.ky-px .cmb i{display:block;font:800 18px/1 var(--k-d);font-style:normal;margin-top:4px}\
.ky-cx{margin:12px 0 10px;clear:both;float:left;width:100%}\
.ky-cx .tt{font:900 22px/1 'Big Shoulders Display',sans-serif;text-transform:uppercase;color:#0B0B0C}\
.ky-cx b{display:block;font:600 11.5px/1.2 'Inter Tight',sans-serif;margin-top:5px;color:#0B0B0C}\
.ky-cx i{display:block;font:800 15px/1 'Big Shoulders Display',sans-serif;font-style:normal;margin-top:3px;color:#0B0B0C}\
.ky-intro{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;background:#0B0B0C;color:#F4F4F2;transition:opacity .8s,visibility .8s}\
.ky-intro.fuera{opacity:0;visibility:hidden}\
.ky-intro .w{text-align:center}\
.ky-intro svg{width:84px;height:76px;stroke-dasharray:200;stroke-dashoffset:200;animation:kyDr 1.3s .1s ease forwards}\
.ky-intro b{display:block;margin-top:20px;font:900 50px/1 'Big Shoulders Display',sans-serif;letter-spacing:.3em;padding-left:.3em;opacity:0;animation:kyF .6s 1s forwards}\
.ky-intro small{display:block;margin-top:10px;font:600 10px/1 'Inter Tight',sans-serif;letter-spacing:.34em;text-transform:uppercase;color:#75AADB;opacity:0;animation:kyF .6s 1.3s forwards}\
@keyframes kyDr{to{stroke-dashoffset:0}}\
@keyframes kyF{to{opacity:1}}\
.ky-ds{margin:18px 0 6px;clear:both;float:left;width:100%;background:#0B0B0C;color:#F4F4F2;padding:26px 18px 22px}\
.ky-ds .sb{font-size:10px}\
.ky-ds h3{font:900 40px/.92 'Big Shoulders Display',sans-serif;text-transform:uppercase;margin:10px 0 0;color:#F4F4F2}\
.ky-ds .ld{font:400 15px/1.6 'Inter Tight',sans-serif;color:#cfd1d6;margin:14px 0 0}\
.ky-ds .ld b,.ky-ds li b,.ky-ds .pt b{color:#fff;font-weight:600}\
.ky-ds .hh{display:flex;align-items:center;gap:10px;font:800 19px/1 'Big Shoulders Display',sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#75AADB;margin:26px 0 10px}\
.ky-ds .hh:after{content:'';flex:1;height:1px;background:rgba(255,255,255,.12)}\
.ky-ds .pt{display:grid;grid-template-columns:34px 1fr;gap:12px;padding:14px 0;border-top:1px solid rgba(255,255,255,.1);font:400 14px/1.6 'Inter Tight',sans-serif;color:#c3c6cc}\
.ky-ds .pt i{font:900 24px/1 'Big Shoulders Display',sans-serif;font-style:normal;color:#75AADB}\
.ky-ds ul{list-style:none;margin:0;padding:0}\
.ky-ds li{position:relative;padding:9px 0 9px 20px;font:400 14px/1.55 'Inter Tight',sans-serif;color:#c3c6cc;border-top:1px solid rgba(255,255,255,.07)}\
.ky-ds li:before{content:'';position:absolute;left:2px;top:15px;border-left:4px solid transparent;border-right:4px solid transparent;border-bottom:7px solid #75AADB}\
.ky-ds .cu{position:relative;max-height:620px;overflow:hidden;transition:max-height .8s ease}\
.ky-ds .cu.ab{max-height:9000px}\
.ky-ds .cu:not(.ab):after{content:'';position:absolute;left:0;right:0;bottom:0;height:120px;background:linear-gradient(transparent,#0B0B0C)}\
.ky-ds .mas{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:48px;margin-top:14px;background:transparent;border:0;box-shadow:inset 0 0 0 1.5px #F4F4F2;color:#F4F4F2;font:700 11px/1 'Inter Tight',sans-serif;letter-spacing:.18em;text-transform:uppercase;cursor:pointer}\
body.ky-dsok .product-description{display:none!important}\
body .btn-primary.js-addtocart,body .js-addtocart.btn-primary,body #related-products-notification .btn-primary,body .js-ajax-cart-submit .btn-primary,body .js-ajax-cart-submit input,body .js-ajax-cart-submit .btn{background:#75AADB!important;color:#0B0B0C!important;border:0!important;border-radius:0!important;box-shadow:none!important;font-family:'Inter Tight',sans-serif!important;font-weight:700!important;letter-spacing:.16em!important;text-transform:uppercase!important;transition:background .25s,color .25s!important}\
body .btn-primary.js-addtocart:hover,body #related-products-notification .btn-primary:hover{background:#0B0B0C!important;color:#fff!important}\
body #product_form .js-addtocart{height:56px!important;font-size:13px!important;line-height:56px!important;padding:0 18px!important}\
body .js-item-product .js-addtocart{height:40px!important;font-size:10.5px!important;line-height:40px!important;letter-spacing:.14em!important;padding:0 8px!important}\
body .js-addtocart .transition-container,body .js-addtocart span{color:inherit!important}\
@media(min-width:900px){\
.ky-home{margin:0}\
.ky-home section{padding:110px 48px}\
.ky-hero .tx,.ky-hero .tp{left:48px;right:48px}\
.ky-hero .bts{display:flex}\
.ky-cl .chips{margin:24px 0 0;padding:0;flex-wrap:wrap}\
.ky-cl .st{grid-template-columns:.8fr 1.2fr;gap:24px;align-items:start}\
.ky-gr{grid-template-columns:repeat(4,1fr);gap:16px}\
.ky-cl .ky-gr{grid-template-columns:repeat(3,1fr)}\
.ky-li .lay{grid-template-columns:1fr 1fr}\
.ky-at .lay{grid-template-columns:1fr 1fr;gap:48px}\
.ky-le .lay{grid-template-columns:.8fr 1fr;align-items:center;gap:24px}\
.ky-tr .tx{padding:0 48px 80px}\
.ky-ca .rl{margin:24px 0 0;padding:0}\
.ky-be .g{grid-template-columns:repeat(4,1fr)}\
.ky-be .g div:nth-child(2n){border-right:1px solid var(--k-li)}\
.ky-ig .g3{grid-template-columns:repeat(6,1fr)}\
.ky-ig .bt{width:auto}\
.ky-cb .in{grid-template-columns:1fr 150px;padding:26px}\
.ky-px{padding:90px 48px}\
.ky-px .vv{grid-template-columns:repeat(2,minmax(0,300px))}\
.ky-px .cmb .gr{grid-template-columns:repeat(3,minmax(0,200px))}\
}\
html body.template-home .js-home-sections-container>*:not(.ky-home){display:none!important}\
";
  var st = document.createElement('style'); st.id = 'ky-css'; st.textContent = css; document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function vid(n, extra) { return '<video data-auto muted playsinline loop preload="metadata" poster="' + M + n + '.jpg" ' + (extra || '') + '><source src="' + M + n + '.mp4" type="video/mp4"></video>'; }
  function img(n) { return '<img loading="lazy" src="' + M + n + '.jpg" alt="">'; }
  function lindo(t) { return t.toLowerCase().replace(/(^|[\s\-\/(])([a-záéíóúñ])/g, function (m, a, b) { return a + b.toUpperCase(); }).replace(/\bAfa\b/g, 'AFA').replace(/\bC\/bomb\b/gi, 'c/bomb'); }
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
  function num(s) { return parseFloat(String(s || '').replace(/[^\d,]/g, '').replace(',', '.')) || 0; }
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), vistos = {};
      return $$('.js-item-product', doc).map(function (it) {
        var a = $('a[href*="/productos/"]', it);
        var srcs = $$('img', it).map(function (im) { var s = im.getAttribute('data-srcset') || im.getAttribute('srcset') || im.getAttribute('data-src') || im.getAttribute('src') || ''; var m = s.match(/(\/\/[^\s,]+?\.(?:webp|jpg|jpeg|png))/); return m ? grande(m[1]) : ''; }).filter(Boolean);
        var vs = []; try { vs = JSON.parse((it.querySelector('[data-variants]') || it).getAttribute('data-variants') || '[]'); } catch (e) {}
        var v0 = vs[0] || {};
        if (!srcs.length && v0.image_url) srcs.push(grande(v0.image_url));
        var nm = ((a && (a.getAttribute('title') || a.getAttribute('aria-label'))) || '').trim();
        return { url: a ? new URL(a.getAttribute('href'), location.href).pathname : '#', nombre: nm, img: srcs[0] || '', precio: v0.price_number || 0, trans: num(v0.price_with_payment_discount_short), antes: v0.compare_at_price_number || 0, dto: v0.discount_percentage_number || 0, hay: !vs.length || vs.some(function (v) { return v.available; }) };
      }).filter(function (p) { if (!p.img || !p.nombre || vistos[p.url] || !p.hay) return false; vistos[p.url] = 1; return true; });
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function tarjeta(p) {
    return '<a class="ky-pc" href="' + p.url + '"><span class="ft"><img loading="lazy" src="' + p.img + '" alt="">' + (p.dto ? '<span class="tg">' + p.dto + '% OFF</span>' : '') + '</span>' +
      '<span class="if"><span class="nm">' + esc(lindo(p.nombre)) + '</span><span class="pr"><b>' + plata(p.precio) + '</b>' + (p.antes > p.precio ? '<s>' + plata(p.antes) + '</s>' : '') + '</span>' +
      (p.trans && p.trans < p.precio ? '<span class="tr">' + plata(p.trans) + ' con transferencia</span>' : '') + '</span></a>';
  }
  function sk(n) { var s = ''; for (var i = 0; i < n; i++) s += '<span class="ky-sk"></span>'; return s; }
  function grilla(el, ruta, n) {
    el.innerHTML = sk(Math.min(n, 4));
    return traer(ruta).then(function (ps) { if (!ps.length) { el.innerHTML = '<div class="ky-vac">Escribinos y te contamos qué hay disponible.</div>'; return ps; } el.innerHTML = ps.slice(0, n).map(tarjeta).join(''); return ps; });
  }

  // ---------- elegí tu club ----------
  function selector(sec) {
    var chips = $('.chips', sec), vd = $('.vd', sec), ds = $('.ds', sec), gr = $('.ky-gr', sec), ver = $('.ver', sec);
    chips.innerHTML = CLUBES.map(function (c, i) { return '<button type="button" data-i="' + i + '"><i style="background:linear-gradient(90deg,' + c.c[0] + ' 50%,' + c.c[1] + ' 50%)"></i>' + c.n + '</button>'; }).join('');
    function elegir(i) {
      var c = CLUBES[i];
      $$('button', chips).forEach(function (b, j) { b.classList.toggle('on', i === j); });
      vd.innerHTML = (c.v ? vid(c.v, 'autoplay') : '<div class="ph">' + ICO.logo + '</div>') + '<span class="of">Producto oficial</span><span class="nm">' + c.n + '</span><span class="ba" style="background:linear-gradient(90deg,' + c.c[0] + ' 50%,' + c.c[1] + ' 50%)"></span>';
      var v = $('video', vd); if (v) { var p = v.play(); p && p.catch && p.catch(function () {}); }
      ds.textContent = c.t;
      ver.href = c.r; ver.innerHTML = 'Ver todo ' + c.n + ' ' + ICO.fl;
      grilla(gr, c.r, 4);
    }
    chips.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) elegir(+b.getAttribute('data-i')); });
    elegir(0);
  }

  // ---------- portada ----------
  var BENEF = '<div>' + ICO.cuotas + '<b>Hasta 6 cuotas sin interés</b><span>En toda la tienda.</span></div>' +
    '<div>' + ICO.camion + '<b>Envío gratis</b><span>En compras mayores a $130.000.</span></div>' +
    '<div>' + ICO.camion + '<b>Envíos a todo el país</b><span>Despachamos ágilmente.</span></div>' +
    '<div>' + ICO.escudo + '<b>Compra segura</b><span>Procesada por Mercado Pago.</span></div>';
  function portada() {
    var cont = $('.js-home-sections-container');
    if (!cont || $('.ky-home')) return;
    var tk = '<span>Hasta 6 cuotas sin interés</span><span>Envío gratis desde $130.000</span><span>Productos oficiales</span><span>Envíos a todo el país</span><span>When quality meets design</span>';
    var home = h('<div class="ky ky-home">' +
      '<section class="ky-hero">' + vid('v01', 'autoplay') +
        '<div class="tp"><span>KYMA</span><span>Buenos Aires · AR</span></div>' +
        '<div class="tx"><span class="sb">When quality meets design</span><h1>Llevá<br>tus colores<em>con calidad.</em></h1>' +
          '<p>Materas, termos, billeteras y riñoneras oficiales de tu club, y la línea Basics para todos los días.</p>' +
          '<div class="bts"><a class="bt ce" href="#ky-club">Elegí tu club</a><a class="bt ln" href="/kyma-basics/">KYMA Basics</a></div></div></section>' +
      '<section class="ky-tk"><div class="w">' + tk + tk + tk + '</div></section>' +
      '<section class="ky-cl" id="ky-club"><div class="ky-in"><span class="sb rv">KYMA Official</span><h2 class="rv">Elegí<br><em>tu club.</em></h2>' +
        '<div class="chips rv"></div><div class="st"><div class="rv"><div class="vd"></div><p class="ds" style="margin:14px 0 0"></p></div>' +
        '<div class="rv"><div class="ky-gr" style="margin-top:0"></div><a class="bt bl ver" style="width:100%;margin-top:12px" href="/futbol/">Ver todo</a></div></div></div></section>' +
      '<section class="ky-li ky-gr2"><div class="ky-in"><span class="sb rv">Dos líneas</span><h2 class="rv">Hinchas<br><em>y prácticos.</em></h2>' +
        '<div class="lay"><div class="ln rv">' + vid('v09') + '<small>KYMA Official</small><b>Pertenencia y orgullo</b><p>Para el hincha apasionado que no resigna calidad ni diseño por llevar los colores de su club.</p><a class="bt bl" href="/futbol/">Ver fútbol ' + ICO.fl + '</a></div>' +
        '<div class="ln rv">' + vid('v08') + '<small>KYMA Basics</small><b>Productos que resuelven</b><p>Diseños prácticos para toda ocasión, para quienes valoran la estética sobria, la funcionalidad y los materiales nobles.</p><a class="bt bl" href="/kyma-basics/">Ver Basics ' + ICO.fl + '</a></div></div></div></section>' +
      '<section class="ky-mv"><div class="ky-in"><span class="sb rv">Lo más elegido</span><h2 class="rv">Toda<br><em>la tienda.</em></h2><div class="ky-gr"></div>' +
        '<div class="rv" style="margin-top:22px"><a class="bt bl" href="/productos/">Ver todos ' + ICO.fl + '</a></div></div></section>' +
      '<section class="ky-at ky-gr2"><div class="ky-in"><span class="sb rv">Producto estrella</span><h2 class="rv">Matera<br><em>Atenea.</em></h2>' +
        '<div class="lay"><div class="rv"><p class="ld" style="margin-top:0">La mochila matera bandolera, pensada para llevar todo el equipo del mate con estilo.</p>' +
          '<div class="sp" style="margin-top:18px"><div>' + ICO.gota + '<span><b>Impermeable</b>Resiste la lluvia y el uso diario.</span></div><div>' + ICO.capa + '<span><b>Tela de buceo + Cordura 900D</b>Polyester de alta calidad y grueso gramaje, resistente a rasgaduras.</span></div><div>' + ICO.pluma + '<span><b>Robusta y liviana</b>Soporta buena carga de peso sin sumar de más.</span></div></div>' +
          '<a class="bt ce" style="margin-top:20px" href="/mochilas-materas/">Ver materas ' + ICO.fl + '</a></div><div class="ky-gr rv" style="margin-top:0"></div></div></div></section>' +
      '<section class="ky-tr">' + vid('v10') + '<div class="tx"><span class="sb">Edición Scaloneta</span><h2 class="rv">El vaso<br><em>campeón.</em></h2><p class="ld rv" style="color:#cfd1d6">El vaso ideal para acompañarte en todo momento, frío o caliente.</p>' +
        '<div class="bts rv"><a class="bt bl" href="/termos-mates/">Termos y mates</a><a class="bt ln" href="/futbol/afa/">Selección</a></div></div></section>' +
      '<section class="ky-le"><div class="ky-in"><span class="sb rv">Leyendas</span><h2 class="rv">Un mate<br><em>para la eternidad.</em></h2><p class="ld rv">Hay leyendas que hacen historia, y hay historias que merecen un mate a su altura.</p>' +
        '<div class="lay"><div class="vd rv">' + vid('v11') + '</div><div class="fs rv">' + ['f01', 'f02', 'f03', 'f04'].map(img).join('') + '</div></div>' +
        '<div class="rv" style="margin-top:16px"><a class="bt bl" href="/termos-mates/">Ver mates ' + ICO.fl + '</a></div></div></section>' +
      '<section class="ky-ca ky-gr2"><div class="ky-in"><span class="sb rv">Así suena la calidad</span><h2 class="rv">Cada<br><em>detalle.</em></h2><p class="ld rv">Abrí la caja con nosotros: costuras, cierres y terminaciones.</p>' +
        '<div class="rl rv"><figure>' + vid('v07') + '<span>Billetera RFID</span></figure><figure>' + vid('v05') + '<span>Matera Leprosa</span></figure><figure>' + vid('v04') + '<span>Matera Fortinera</span></figure><figure>' + vid('v03') + '<span>Mochila River</span></figure></div></div></section>' +
      '<section class="ky-be"><div class="g">' + BENEF + '</div></section>' +
      '<section class="ky-ig"><div class="ky-in"><span class="sb rv">@kyma.ar</span><h2 class="rv">Nos siguen<br><em>23 mil.</em></h2>' +
        '<div class="g3 rv">' + ['v02', 'v06', 'f05', 'v09', 'v08', 'v10'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener">' + img(f) + '</a>'; }).join('') + '</div>' +
        '<a class="bt bl rv" href="' + IG + '" target="_blank" rel="noopener">Seguinos en Instagram</a></div></section>' +
      '<section class="ky-fin ky-gr2"><div class="ky-in"><span class="lg rv">' + ICO.logo + '</span><h2 class="rv">When quality<br><em>meets design.</em></h2>' +
        '<p class="ld rv" style="margin:14px auto 0">No hay mejor publicidad que un cliente conforme. Conocenos, no te vas a arrepentir.</p>' +
        '<div class="rv"><a class="bt wa" href="' + wa('Hola KYMA! Quería hacer una consulta.') + '" target="_blank" rel="noopener">' + ICO.wa + ' Escribinos</a></div></div></section>' +
    '</div>');
    cont.insertBefore(home, cont.firstChild);
    selector($('.ky-cl', home));
    grilla($('.ky-mv .ky-gr', home), '/productos/', 8);
    grilla($('.ky-at .ky-gr', home), '/mochilas-materas/', 4);
    revelar(home); videosVisibles(home);
  }

  // ---------- categorías ----------
  function categoria() {
    if ($('.ky-cb')) return;
    var grid = $('.js-product-table');
    if (!grid) return;
    var r = location.pathname, club = null;
    CLUBES.forEach(function (c) { if (r.indexOf(c.r) === 0) club = c; });
    var c = club ? [club.n, 'Producto oficial. ' + club.t, club.v || 'v09'] : /billetera|tarjetero/.test(r) ? ['Billeteras', 'Diseño, protección y materiales nobles.', 'v07'] : /termo|mate/.test(r) ? ['Termos y mates', 'Para acompañarte en todo momento.', 'v10'] : /matera|mochila/.test(r) ? ['Materas', 'Todo el equipo del mate, con estilo.', 'v02'] : /rino|bolso/.test(r) ? ['Riñoneras', 'Hechas para acompañarte. Construidas para durar.', 'v08'] : /basics/.test(r) ? ['KYMA Basics', 'Productos y accesorios que resuelven.', 'v08'] : ['KYMA', 'When quality meets design.', 'v01'];
    var b = h('<div class="ky ky-cb"><div class="in"><div><span class="sb">' + (club ? 'KYMA Official' : 'KYMA') + '</span><b>' + c[0] + '</b><span class="s">' + c[1] + ' Hasta 6 cuotas sin interés.</span>' +
      '<div class="ch"><a href="/futbol/">Fútbol</a><a href="/mochilas-materas/">Materas</a><a href="/termos-mates/">Termos</a><a href="/billeteras-tarjeteros/">Billeteras</a></div></div><figure>' + vid(c[2]) + '</figure></div></div>');
    grid.parentNode.insertBefore(b, grid);
    videosVisibles(b);
  }

  // ---------- descripción ----------
  function descripcion(nombre, club) {
    if ($('.ky-ds')) return;
    var src = null;
    $$('.product-description').forEach(function (d) { if (!src && d.textContent.trim().length > 30) src = d; });
    if (!src) return;
    var x = src.innerHTML.replace(/<\s*(strong|b)(\s[^>]*)?>/gi, '\u0001').replace(/<\s*\/\s*(strong|b)\s*>/gi, '\u0002')
      .replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li|h\d)>/gi, '\n').replace(/<li[^>]*>/gi, '\n• ').replace(/<[^>]+>/g, '');
    var ta = document.createElement('textarea'); ta.innerHTML = x; x = ta.value;
    x = x.replace(/[\u200B-\u200D\u2060\uFE0F\uFE0E\u00AD]/g, '').replace(/\p{Extended_Pictographic}/gu, '').replace(/[ \t\u00A0]+/g, ' ');
    function fmt(l) {
      var o = esc(l).replace(/\u0001\s*\u0002/g, ''), n = 0;
      o = o.replace(/[\u0001\u0002]/g, function (c) { if (c === '\u0001') { n++; return n === 1 ? '<b>' : ''; } if (n > 0) { n = 0; return '</b>'; } return ''; });
      if (n > 0) o += '</b>';
      return o.replace(/\s+<\/b>/g, '</b> ').replace(/<b>\s+/g, ' <b>').replace(/\s+([,.:)])/g, '$1').replace(/\s+(<\/b>)([,.:)])/g, '$1$2').replace(/\(\s+/g, '(').replace(/<b>\s*<\/b>/g, '').replace(/\s*<b>([.,:;])<\/b>/g, '$1').replace(/\s{2,}/g, ' ').trim();
    }
    var lineas = x.split('\n').map(function (l) { return l.trim(); }).filter(function (l) { return l.replace(/[\u0001\u0002\s.]/g, '').length > 1; });
    var html = '', lead = [], nb = 0, enLista = false;
    function cerrar() { if (enLista) { html += '</ul>'; enLista = false; } }
    lineas.forEach(function (l) {
      var pl = l.replace(/[\u0001\u0002]/g, '').trim();
      var esTit = /^\|+.*\|+$/.test(pl) || /^¿.{3,60}\?$/.test(pl) || (/^[•\-]?\s*[A-ZÁÉÍÓÚÑ0-9 ,&\/]{3,40}:?$/.test(pl) && pl.length < 42);
      if (esTit) { cerrar(); html += '<div class="hh">' + esc(pl.replace(/^[•\-|¿\s]+/, '').replace(/[|:?\s]+$/, '')) + '</div>'; return; }
      if (/^•/.test(pl)) { cerrar(); nb++; html += '<div class="pt"><i>' + String(nb).padStart(2, '0') + '</i><span>' + fmt(l.replace(/^[\u0001\u0002\s]*•\s*/, '')) + '</span></div>'; return; }
      if (/^[-–]/.test(pl)) { if (!enLista) { html += '<ul>'; enLista = true; } html += '<li>' + fmt(l.replace(/^[\u0001\u0002\s]*[-–]\s*/, '')) + '</li>'; return; }
      cerrar();
      if (!html) lead.push(fmt(l)); else html += '<p class="ld">' + fmt(l) + '</p>';
    });
    cerrar();
    var corto = nombre.split(' - ')[0];
    var largo = (lead.join(' ') + html).replace(/<[^>]+>/g, '').length > 1100;
    var b = h('<div class="ky ky-ds"><span class="sb">' + (club ? 'Producto oficial · ' + club.n : 'Descripción') + '</span><h3>' + esc(lindo(corto)) + '</h3>' +
      '<div class="cu' + (largo ? '' : ' ab') + '">' + lead.map(function (q) { return '<p class="ld">' + q + '</p>'; }).join('') + html + '</div>' +
      (largo ? '<button type="button" class="mas">Ver descripción completa</button>' : '') + '</div>');
    var ref = $('.ky-fx') || $('#product_form');
    if (!ref) return;
    ref.insertAdjacentElement('afterend', b);
    var mas = $('.mas', b);
    if (mas) mas.addEventListener('click', function () { $('.cu', b).classList.add('ab'); mas.style.display = 'none'; });
    body.classList.add('ky-dsok');
  }

  // ---------- ficha ----------
  function ficha() {
    var nm = $('#product-name') || $('.js-product-name') || $('h1');
    if (!nm || $('.ky-px')) return;
    var nombre = nm.textContent.trim(), N = nombre.toUpperCase();
    var club = null;
    [['AFA', 0], ['BOCA', 1], ['XENEIZE', 1], ['RIVER', 2], ['MILLONARI', 2], ['VELEZ', 3], ['VÉLEZ', 3], ['FORTINER', 3], ['NEWELL', 4], ['LEPROS', 4], ['CENTRAL', 5], ['CANALLA', 5], ['INDEPENDIENTE', 6], ['RACING', 7], ['SAN LORENZO', 8], ['PLATENSE', 9]].forEach(function (k) { if (!club && N.indexOf(k[0]) >= 0) club = CLUBES[k[1]]; });
    var form = $('#product_form');
    if (form && !$('.ky-fx')) {
      form.insertAdjacentElement('afterend', h('<div class="ky ky-fx"><a class="wab" href="' + wa('Hola KYMA! Quería consultar por este producto: ' + lindo(nombre) + '\n' + location.origin + location.pathname) + '" target="_blank" rel="noopener">' + ICO.wa + ' Consultar por WhatsApp</a>' +
        '<div class="of">' + ICO.escudo + '<div><b>' + (club ? 'Producto oficial · ' + club.n : 'Calidad KYMA') + '</b>Hasta 6 cuotas sin interés, envío gratis en compras mayores a $130.000 y compra segura con Mercado Pago.</div></div></div>'));
    }
    descripcion(nombre, club);
    var vids = club && club.v ? [club.v, club.v === 'v09' ? 'v02' : 'v09'] : /billetera|tarjetero/i.test(nombre) ? ['v07', 'v06'] : /matera|mochila/i.test(nombre) ? ['v04', 'v08'] : /termo|mate|vaso/i.test(nombre) ? ['v10', 'v11'] : ['v08', 'v04'];
    if (club && club.v === 'v02') vids = ['v02', 'v09'];
    var bloque = h('<section class="ky ky-px"><div class="ky-in">' +
      '<span class="sb rv">' + (club ? 'KYMA Official' : 'KYMA') + '</span><h2 class="rv">Cada<br><em>detalle.</em></h2>' +
      '<div class="vv rv">' + vids.map(function (v) { return '<figure>' + vid(v) + '</figure>'; }).join('') + '</div>' +
      '<div class="ky-be rv"><div class="g">' + BENEF + '</div></div>' +
      '<div class="cmb rv"><div class="tt">' + (club ? 'Más de ' + club.n : 'Completá tu equipo') + '</div><div class="gr">' + sk(3) + '</div></div>' +
    '</div></section>');
    var ref = $('#complementary-products') || $('[data-store="related-products"]');
    if (ref && ref.parentNode) ref.parentNode.insertBefore(bloque, ref); else { var f = $('[data-store=footer]') || $('footer'); f.parentNode.insertBefore(bloque, f); }
    traer(club ? club.r : '/productos/').then(function (ps) {
      var sel = ps.filter(function (p) { return p.nombre.toUpperCase() !== N; }).slice(0, 3);
      if (!sel.length) return quitar($('.cmb', bloque));
      $('.cmb .gr', bloque).innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(lindo(p.nombre)) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('');
    });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent, 10) || 0 : 0; }
  function sugerencias() {
    var panel = $('.js-ajax-cart-panel') || $('#modal-cart'); if (!panel) return;
    var lista = $('.js-ajax-cart-list', panel);
    if (!lista || !cantidad()) { quitar($('.ky-cx', panel)); return; }
    if ($('.ky-cx', panel)) return;
    var txt = lista.textContent.toUpperCase();
    var ruta = /MATERA|MOCHILA/.test(txt) ? '/termos-mates/' : /TERMO|MATE/.test(txt) ? '/mochilas-materas/' : '/billeteras-tarjeteros/';
    var cx = h('<div class="ky ky-cx"><div class="tt">' + (ruta === '/termos-mates/' ? 'Sumale el termo o el mate' : ruta === '/mochilas-materas/' ? 'Llevalo en una matera' : 'Completá tu equipo') + '</div><div class="gr"></div></div>');
    lista.insertAdjacentElement('afterend', cx);
    traer(ruta).then(function (ps) {
      var sel = ps.filter(function (p) { return txt.indexOf(p.nombre.toUpperCase()) < 0; }).slice(0, 3);
      if (!sel.length) return quitar(cx);
      $('.gr', cx).innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(lindo(p.nombre)) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('');
    });
  }
  function carrito() {
    var w = $('.js-cart-widget-amount');
    if (w && 'MutationObserver' in window) new MutationObserver(function () { setTimeout(sugerencias, 700); }).observe(w, { childList: true, characterData: true, subtree: true });
    sugerencias();
    setInterval(sugerencias, 2000);
  }

  // ---------- comunes ----------
  function intro() {
    var ss; try { ss = window.sessionStorage; } catch (e) { return; }
    if (T !== 'home' || ss.getItem('kyIntro')) return;
    ss.setItem('kyIntro', '1');
    var el = h('<div class="ky-intro"><div class="w">' + ICO.logo + '<b>KYMA</b><small>When quality meets design</small></div></div>');
    body.appendChild(el);
    setTimeout(function () { el.classList.add('fuera'); setTimeout(function () { quitar(el); }, 900); }, 2600);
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
