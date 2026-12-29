/* Nevux · Club Owners (clubowners.store · Tiendanube, plantilla Rio)
   Estilo "The Club": tarjeta de socio, lino, arena y negro; el manifiesto Grisch y un dress code que arma el outfit.
   Videos y fotos de @clubowners_; prendas, precios y textos de la propia tienda. */
(function () {
  if (window.__nvxClubOwners) return;
  window.__nvxClubOwners = 1;

  var M = 'https://nevux.ar/clientes/clubowners/';
  var WA = '541127837680';
  var IG = 'https://www.instagram.com/clubowners_/';
  var body = document.body;
  var T = (window.LS && LS.template) || (body.className.match(/template-([a-z-]+)/) || [])[1] || '';

  var ICO = {
    wa: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>',
    truck: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 6h11v10H2zM13 10h4l4 3v3h-8z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>',
    card: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19M6 15h4"/></svg>',
    bank: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9.5 12 4l9 5.5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18"/></svg>',
    swap: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  var css = "\
@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,500;1,500;1,600&family=Inter:wght@400;500;600;700;800&display=swap');\
:root{--c-lino:#F6F2EA;--c-arena:#ECE3D4;--c-duna:#D9CBB4;--c-negro:#0F0F0E;--c-tinta:#2B2925;--c-gris:#77716A;--c-club:#1E3A2B;--c-oro:#B39466;--c-linea:rgba(15,15,14,.12);--c-o:'Oswald',sans-serif;--c-s:'Cormorant Garamond',serif;--c-i:'Inter',sans-serif}\
.co,.co *{box-sizing:border-box}\
.co{font-family:var(--c-i);color:var(--c-negro);-webkit-font-smoothing:antialiased}\
.co img,.co video{display:block;max-width:100%}\
.co figure{margin:0}\
.co video{width:100%;height:100%;object-fit:cover;background:#ddd2c0}\
.co a{color:inherit;text-decoration:none}\
.co .mn{display:inline-flex;align-items:center;gap:10px;font:600 11px/1 var(--c-i);letter-spacing:.28em;text-transform:uppercase;color:var(--c-gris)}\
.co .mn:before{content:'';width:22px;height:1px;background:currentColor}\
.co h2{font:500 clamp(40px,11vw,78px)/.95 var(--c-o);text-transform:uppercase;letter-spacing:-.005em;margin:14px 0 0}\
.co h2 em,.co h3 em{font:italic 600 1.02em/1 var(--c-s);text-transform:none;letter-spacing:0}\
.co p.ld{font:400 16px/1.6 var(--c-i);color:var(--c-tinta);margin:16px 0 0;max-width:560px}\
.co .bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 24px;border-radius:999px;font:700 12px/1 var(--c-i);letter-spacing:.16em;text-transform:uppercase;transition:transform .25s,background .25s}\
.co .bt:active{transform:scale(.97)}\
.co .bt.ng{background:var(--c-negro);color:var(--c-lino)}\
.co .bt.cl{background:var(--c-lino);color:var(--c-negro)}\
.co .bt.ln{border:1px solid currentColor}\
.co .bt.wa{background:#1E3A2B;color:#F6F2EA}\
.co .rv{opacity:0;transform:translateY(22px);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1)}\
.co .rv.in{opacity:1;transform:none}\
.co-home{background:var(--c-lino);overflow:hidden}\
.co-home section{padding:72px 20px}\
.co-in{max-width:1180px;margin:0 auto}\
.co-hero{position:relative;height:calc(100svh - 70px);min-height:560px;max-height:900px;padding:0!important;color:var(--c-lino);overflow:hidden;background:#cdbfa8}\
.co-hero video{position:absolute;inset:0}\
.co-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,15,14,.05) 30%,rgba(15,15,14,.72) 100%)}\
.co-hero .tx{position:absolute;left:20px;right:20px;bottom:30px;z-index:2;max-width:1180px;margin:0 auto}\
.co-hero .tag{display:inline-flex;gap:8px;align-items:center;font:600 11px/1 var(--c-i);letter-spacing:.26em;text-transform:uppercase;padding:9px 14px;border:1px solid rgba(246,242,234,.5);border-radius:999px;backdrop-filter:blur(6px)}\
.co-hero .tag i{width:7px;height:7px;border-radius:50%;background:#9fd38a;box-shadow:0 0 0 4px rgba(159,211,138,.25)}\
.co-hero h1{font:500 clamp(54px,15vw,120px)/.9 var(--c-o);text-transform:uppercase;margin:16px 0 0;letter-spacing:-.01em}\
.co-hero h1 em{font:italic 600 .95em/1 var(--c-s);text-transform:none}\
.co-hero p{font:400 15px/1.55 var(--c-i);margin:14px 0 22px;max-width:420px;color:rgba(246,242,234,.88)}\
.co-hero .bts{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:440px}\
.co-tk{background:var(--c-negro);color:var(--c-lino);padding:15px 0!important;overflow:hidden;white-space:nowrap}\
.co-tk .w{display:inline-flex;gap:38px;animation:coTk 26s linear infinite;font:500 15px/1 var(--c-o);letter-spacing:.14em;text-transform:uppercase}\
.co-tk .w span{display:inline-flex;align-items:center;gap:38px}\
.co-tk .w span:after{content:'✦';color:var(--c-oro);font-size:11px}\
@keyframes coTk{to{transform:translateX(-50%)}}\
.co-man{background:var(--c-lino)}\
.co-man .tri{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;margin:30px 0 8px;font:500 15px/1.2 var(--c-o);text-transform:uppercase;letter-spacing:.08em;text-align:center}\
.co-man .tri span{padding:14px 6px;border:1px solid var(--c-linea);border-radius:14px;color:var(--c-gris);text-decoration:line-through;text-decoration-color:rgba(15,15,14,.35)}\
.co-man .tri b{font:italic 600 34px/1 var(--c-s);text-transform:none;letter-spacing:0;color:var(--c-club);padding:0 8px}\
.co-man .vv{display:grid;grid-template-columns:1.05fr .95fr;gap:10px;margin-top:26px}\
.co-man .vv>*{border-radius:20px;overflow:hidden;aspect-ratio:9/14}\
.co-man .vv img{width:100%;height:100%;object-fit:cover}\
.co-man .cr{display:grid;gap:0;margin-top:26px;border-top:1px solid var(--c-linea)}\
.co-man .cr div{display:grid;grid-template-columns:96px 1fr;gap:14px;padding:18px 0;border-bottom:1px solid var(--c-linea)}\
.co-man .cr b{font:500 13px/1.3 var(--c-o);letter-spacing:.16em;text-transform:uppercase}\
.co-man .cr span{font:400 14px/1.55 var(--c-i);color:var(--c-tinta)}\
.co-col{background:var(--c-arena)}\
.co-col .hd{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}\
.co-gr{display:grid;grid-template-columns:1fr 1fr;gap:22px 12px;margin-top:28px}\
.co-pc{display:block;position:relative}\
.co-pc .ft{display:block;position:relative;aspect-ratio:3/4;border-radius:16px;overflow:hidden;background:#e2d7c5}\
.co-pc .ft img{width:100%;height:100%;object-fit:cover;transition:transform .9s cubic-bezier(.2,.7,.2,1)}\
.co-pc:hover .ft img{transform:scale(1.04)}\
.co-pc .no{position:absolute;left:10px;top:10px;font:600 10px/1 var(--c-i);letter-spacing:.2em;background:rgba(246,242,234,.9);padding:7px 9px;border-radius:999px}\
.co-pc .of{position:absolute;right:10px;top:10px;font:700 10px/1 var(--c-i);letter-spacing:.14em;background:var(--c-negro);color:var(--c-lino);padding:7px 9px;border-radius:999px}\
.co-pc .nm{display:block;font:500 15px/1.2 var(--c-o);text-transform:uppercase;letter-spacing:.04em;margin-top:12px}\
.co-pc .pr{display:block;font:700 15px/1.2 var(--c-i);margin-top:6px}\
.co-pc .pr s{font-weight:500;color:var(--c-gris);margin-left:6px;font-size:13px}\
.co-pc .tr{display:block;font:500 12px/1.3 var(--c-i);color:var(--c-club);margin-top:4px}\
.co-sk{display:block;aspect-ratio:3/4;border-radius:16px;background:linear-gradient(90deg,#e2d7c5,#efe7da,#e2d7c5);background-size:200% 100%;animation:coSk 1.4s infinite}\
@keyframes coSk{to{background-position:-200% 0}}\
.co-dc{background:var(--c-club);color:var(--c-lino)}\
.co-dc .mn{color:rgba(246,242,234,.65)}\
.co-dc .top{display:grid;grid-template-columns:1fr 112px;gap:16px;align-items:end}\
.co-dc .top figure{margin:0;border-radius:16px;overflow:hidden;aspect-ratio:9/16;border:1px solid rgba(246,242,234,.25)}\
.co-dc .oc{display:flex;gap:8px;overflow-x:auto;margin:26px -20px 0;padding:0 20px 4px;scrollbar-width:none}\
.co-dc .oc::-webkit-scrollbar{display:none}\
.co-dc .oc button{flex:none;height:44px;padding:0 18px;border-radius:999px;border:1px solid rgba(246,242,234,.35);background:transparent;color:var(--c-lino);font:600 12px/1 var(--c-i);letter-spacing:.1em;text-transform:uppercase;cursor:pointer}\
.co-dc .oc button.on{background:var(--c-lino);color:var(--c-club);border-color:var(--c-lino)}\
.co-dc .card{margin-top:18px;background:var(--c-lino);color:var(--c-negro);border-radius:22px;padding:18px}\
.co-dc .card .ct{display:flex;justify-content:space-between;align-items:baseline;gap:10px}\
.co-dc .card .ct b{font:500 22px/1 var(--c-o);text-transform:uppercase}\
.co-dc .card .ct small{font:600 10px/1 var(--c-i);letter-spacing:.2em;text-transform:uppercase;color:var(--c-gris)}\
.co-dc .card .ds{font:italic 500 18px/1.35 var(--c-s);color:var(--c-tinta);margin:8px 0 14px}\
.co-dc .pz{display:grid;grid-template-columns:1fr 1fr;gap:10px}\
.co-dc .pz a{display:block}\
.co-dc .pz img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:12px;background:#e2d7c5}\
.co-dc .pz b{display:block;font:500 13px/1.2 var(--c-o);text-transform:uppercase;margin-top:8px}\
.co-dc .pz i{display:block;font:700 13px/1 var(--c-i);font-style:normal;margin-top:4px}\
.co-dc .tot{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:16px 0 14px;padding:14px 0 0;border-top:1px dashed var(--c-linea);font:600 13px/1.3 var(--c-i)}\
.co-dc .tot b{font:700 20px/1 var(--c-i)}\
.co-dc .tot span small{display:block;font:500 12px/1.3 var(--c-i);color:var(--c-club)}\
.co-dc .card .bt{width:100%}\
.co-lb{background:var(--c-lino)}\
.co-lb .wrap{display:grid;grid-template-columns:1fr;gap:16px;margin-top:26px}\
.co-lb figure{margin:0;border-radius:22px;overflow:hidden;aspect-ratio:9/13}\
.co-lb .ls{display:grid;gap:0;border-top:1px solid var(--c-linea)}\
.co-lb .ls a{display:flex;justify-content:space-between;align-items:center;padding:16px 2px;border-bottom:1px solid var(--c-linea);font:500 16px/1.2 var(--c-o);text-transform:uppercase;letter-spacing:.04em}\
.co-lb .ls a i{font:italic 500 15px/1 var(--c-s);text-transform:none;color:var(--c-gris)}\
.co-bs{background:var(--c-negro);color:var(--c-lino)}\
.co-bs .mn{color:rgba(246,242,234,.6)}\
.co-bs .big{margin-top:26px;border-radius:22px;overflow:hidden;aspect-ratio:9/12}\
.co-bs .st{display:flex;gap:8px;overflow-x:auto;margin:10px -20px 0;padding:0 20px;scroll-snap-type:x mandatory;scrollbar-width:none}\
.co-bs .st::-webkit-scrollbar{display:none}\
.co-bs .st figure{flex:none;width:38vw;max-width:200px;aspect-ratio:3/4;margin:0;border-radius:14px;overflow:hidden;scroll-snap-align:start;position:relative}\
.co-bs .st figure figcaption{position:absolute;left:8px;bottom:8px;font:600 9px/1 var(--c-i);letter-spacing:.2em;text-transform:uppercase;background:rgba(15,15,14,.6);padding:6px 8px;border-radius:999px}\
.co-bs p.ld{color:rgba(246,242,234,.78)}\
.co-fg{background:var(--c-arena)}\
.co-fg .vv{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:26px}\
.co-fg .vv>*{border-radius:18px;overflow:hidden;aspect-ratio:9/15}\
.co-fg .ph{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}\
.co-fg .ph img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:12px}\
.co-fg .gt{display:flex;gap:10px;margin-top:20px;flex-wrap:wrap}\
.co-mb{background:var(--c-lino)}\
.co-mem{position:relative;margin-top:26px;border-radius:24px;padding:24px 22px;background:linear-gradient(135deg,#151514 0%,#26241f 60%,#3a3325 100%);color:var(--c-lino);overflow:hidden;box-shadow:0 30px 60px -30px rgba(15,15,14,.6)}\
.co-mem:before{content:'';position:absolute;inset:0;background:radial-gradient(320px 180px at 90% 0%,rgba(179,148,102,.35),transparent 70%)}\
.co-mem .h{position:relative;display:flex;justify-content:space-between;align-items:flex-start}\
.co-mem .lg{font:800 26px/.9 var(--c-i);letter-spacing:-.04em}\
.co-mem .ch{width:42px;height:32px;border-radius:7px;background:linear-gradient(135deg,#d9c08f,#9c7c4c);opacity:.9}\
.co-mem .nm{position:relative;margin-top:34px;font:600 10px/1 var(--c-i);letter-spacing:.3em;text-transform:uppercase;color:rgba(246,242,234,.6)}\
.co-mem .nm b{display:block;font:500 22px/1.1 var(--c-o);letter-spacing:.12em;color:var(--c-lino);margin-top:8px}\
.co-pk{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}\
.co-pk div{background:#fff;border:1px solid var(--c-linea);border-radius:16px;padding:16px 14px}\
.co-pk div svg{color:var(--c-club)}\
.co-pk b{display:block;font:500 15px/1.15 var(--c-o);text-transform:uppercase;letter-spacing:.03em;margin-top:10px}\
.co-pk span{display:block;font:400 12.5px/1.45 var(--c-i);color:var(--c-gris);margin-top:5px}\
.co-ig{background:var(--c-arena)}\
.co-ig .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:24px;border-radius:18px;overflow:hidden}\
.co-ig .g3 img{width:100%;aspect-ratio:4/5;object-fit:cover}\
.co-ig .bt{margin-top:18px;width:100%}\
.co-cl{position:relative;padding:0!important;height:88svh;max-height:820px;min-height:520px;color:var(--c-lino);overflow:hidden}\
.co-cl video{position:absolute;inset:0}\
.co-cl:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,15,14,.1),rgba(15,15,14,.75))}\
.co-cl .tx{position:absolute;left:20px;right:20px;bottom:34px;z-index:2;text-align:center}\
.co-cl .tx h2{color:var(--c-lino)}\
.co-cl .tx p{font:italic 500 21px/1.3 var(--c-s);margin:12px 0 22px;color:rgba(246,242,234,.9)}\
.co-cl .tx .bt{min-width:240px}\
.co-cb{background:var(--c-lino);padding:0 20px 34px;margin:0}\
.co-cb .in{display:grid;grid-template-columns:1fr 104px;gap:14px;align-items:center;padding:16px;border-radius:20px;background:var(--c-arena);border:1px solid var(--c-linea)}\
.co-cb figure{margin:0;border-radius:14px;overflow:hidden;aspect-ratio:9/13}\
.co-cb b{display:block;font:500 26px/1 var(--c-o);text-transform:uppercase}\
.co-cb span{display:block;font:400 13.5px/1.5 var(--c-i);color:var(--c-tinta);margin-top:8px}\
.co-cb .chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}\
.co-cb .chips a{font:600 11px/1 var(--c-i);letter-spacing:.1em;text-transform:uppercase;padding:9px 12px;border-radius:999px;background:var(--c-negro);color:var(--c-lino)}\
.co-px{background:var(--c-lino);padding:56px 20px;margin-top:30px}\
.co-px .vv{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:22px}\
.co-px .vv>*{border-radius:18px;overflow:hidden;aspect-ratio:9/15}\
.co-px .ff{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}\
.co-px .ff img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:12px}\
.co-px .cmb{margin-top:26px}\
.co-px .cmb .tt{font:500 22px/1 var(--c-o);text-transform:uppercase}\
.co-px .cmb .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}\
.co-px .cmb .gr a img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:12px;background:#e2d7c5}\
.co-px .cmb .gr b{display:block;font:500 12px/1.2 var(--c-o);text-transform:uppercase;margin-top:6px}\
.co-px .cmb .gr i{display:block;font:700 12px/1 var(--c-i);font-style:normal;margin-top:3px}\
.co-wab{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:50px;margin-top:12px;border-radius:999px;border:1px solid var(--c-negro);font:700 12px/1 var(--c-i);letter-spacing:.12em;text-transform:uppercase;color:var(--c-negro)!important;text-decoration:none!important}\
.co-nota{margin-top:12px;padding:14px 16px;border-radius:16px;background:var(--c-arena);font:400 13px/1.5 var(--c-i);color:var(--c-tinta)}\
.co-nota b{display:block;font:500 14px/1.2 var(--c-o);text-transform:uppercase;letter-spacing:.06em;color:var(--c-negro);margin-bottom:4px}\
.co-tip{display:grid;grid-template-columns:40px 1fr;gap:12px;align-items:start;margin:14px 0 4px;padding:14px;border-radius:16px;background:var(--c-arena)}\
.co-tip i{width:40px;height:40px;border-radius:50%;background:var(--c-negro);color:var(--c-lino);display:grid;place-items:center;font:800 11px/1 var(--c-i);font-style:normal;letter-spacing:-.04em}\
.co-tip small{display:block;font:600 10px/1 var(--c-i);letter-spacing:.2em;text-transform:uppercase;color:var(--c-gris)}\
.co-tip p{font:400 13px/1.45 var(--c-i);margin:5px 0 0;color:var(--c-tinta)}\
.co-cx{margin:8px 0 6px}\
.co-cx .tt{font:500 15px/1 var(--c-o);text-transform:uppercase;letter-spacing:.06em;display:flex;justify-content:space-between}\
.co-cx .tt small{font:600 10px/1 var(--c-i);letter-spacing:.18em;color:var(--c-gris)}\
.co-cx .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}\
.co-cx img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:10px;background:#e2d7c5}\
.co-cx b{display:block;font:500 11px/1.2 var(--c-o);text-transform:uppercase;margin-top:5px}\
.co-cx i{display:block;font:700 11px/1 var(--c-i);font-style:normal;margin-top:2px}\
.co-cbn{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:12px 0 14px}\
.co-cbn span{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:10px 4px;border-radius:12px;background:var(--c-arena);font:600 10px/1.25 var(--c-i);letter-spacing:.04em;text-transform:uppercase;color:var(--c-negro)}\
.co-cbn svg{width:18px;height:18px;color:var(--c-club)}\
.co-intro{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;background:var(--c-lino);transition:opacity .8s,visibility .8s}\
.co-intro.fuera{opacity:0;visibility:hidden}\
.co-intro .k{width:min(78vw,340px);aspect-ratio:1.586;border-radius:18px;padding:20px;background:linear-gradient(135deg,#151514,#2b281f 65%,#3d3527);color:#F6F2EA;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 40px 80px -30px rgba(15,15,14,.55);animation:coK 1.6s cubic-bezier(.2,.8,.2,1) both;position:relative;overflow:hidden}\
.co-intro .k:after{content:'';position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.22),transparent);animation:coSh 1.4s .9s ease-in-out both}\
.co-intro .k .lg{font:800 30px/.88 'Inter',sans-serif;letter-spacing:-.045em}\
.co-intro .k .ft{display:flex;justify-content:space-between;align-items:flex-end;font:600 9px/1.4 'Inter',sans-serif;letter-spacing:.26em;text-transform:uppercase;color:rgba(246,242,234,.7)}\
.co-intro .k .ft b{display:block;font:500 15px/1 'Oswald',sans-serif;letter-spacing:.14em;color:#F6F2EA;margin-top:5px}\
.co-intro .k .ch{width:38px;height:28px;border-radius:6px;background:linear-gradient(135deg,#d9c08f,#9c7c4c)}\
.co-intro small{position:absolute;bottom:12vh;left:0;right:0;text-align:center;font:italic 500 18px/1 'Cormorant Garamond',serif;color:#2B2925;animation:coF 1s .9s both}\
@keyframes coK{from{opacity:0;transform:translateY(40px) rotateX(35deg) scale(.92)}to{opacity:1;transform:none}}\
@keyframes coSh{to{left:130%}}\
@keyframes coF{from{opacity:0}to{opacity:1}}\
@media(min-width:900px){\
.co-home section{padding:110px 48px}\
.co-hero .tx{left:48px;right:48px;bottom:56px}\
.co-gr{grid-template-columns:repeat(4,1fr);gap:34px 18px}\
.co-man .in2{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:start}\
.co-man .vv{margin-top:0}\
.co-dc .in2{display:grid;grid-template-columns:.9fr 1.1fr;gap:56px;align-items:start}\
.co-dc .top{grid-template-columns:1fr}\
.co-dc .top figure{display:none}\
.co-dc .oc{margin:26px 0 0;padding:0;flex-wrap:wrap}\
.co-dc .pz{grid-template-columns:repeat(2,minmax(0,220px))}\
.co-lb .wrap{grid-template-columns:.8fr 1.2fr;gap:56px;align-items:center}\
.co-bs .in2{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}\
.co-bs .big{margin-top:0}\
.co-bs .st{margin:20px 0 0;padding:0}\
.co-bs .st figure{width:180px}\
.co-fg .vv{grid-template-columns:repeat(2,1fr);max-width:720px}\
.co-fg .ph{grid-template-columns:repeat(6,1fr)}\
.co-mb .in2{display:grid;grid-template-columns:.8fr 1.2fr;gap:56px;align-items:center}\
.co-pk{grid-template-columns:repeat(3,1fr)}\
.co-ig .g3{grid-template-columns:repeat(6,1fr)}\
.co-ig .bt{width:auto}\
.co-cb{padding:0 48px 40px}\
.co-cb .in{grid-template-columns:1fr 150px;max-width:1180px;margin:0 auto;padding:24px}\
.co-px{padding:90px 48px}\
.co-px .vv{grid-template-columns:repeat(2,minmax(0,300px))}\
.co-px .ff{grid-template-columns:repeat(3,minmax(0,200px))}\
.co-px .cmb .gr{grid-template-columns:repeat(3,minmax(0,200px))}\
}\
html body.template-home .js-home-sections-container>*:not(.co-home){display:none!important}\
html body a.btn-whatsapp{background:#1E3A2B!important;box-shadow:0 0 0 1px #B39466,0 10px 24px -8px rgba(0,0,0,.4)!important}\
";
  var st = document.createElement('style'); st.id = 'co-css'; st.textContent = css; document.head.appendChild(st);

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function quitar(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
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
  function num(t) { return parseFloat(String(t || '').replace(/[^\d,]/g, '').replace(',', '.')) || 0; }

  // ---------- prendas en vivo ----------
  var cache = {};
  function traer(ruta) {
    if (cache[ruta]) return cache[ruta];
    cache[ruta] = fetch(ruta, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), vistos = {};
      return $$('.js-item-product', doc).map(function (it) {
        var a = $('a[href*="/productos/"]', it), img = $('img', it);
        var ss = img ? (img.getAttribute('srcset') || img.getAttribute('data-srcset') || img.getAttribute('src') || img.getAttribute('data-src') || '') : '';
        var m = ss.match(/(\/\/[^\s,]+?\.(?:webp|jpg|jpeg|png))/);
        var src = m ? 'https:' + m[1].replace(/-\d+-0\.(webp|jpg|jpeg|png)$/, '-640-0.$1') : '';
        var pd = $('.js-price-display', it), cp = $('.js-compare-price-display', it);
        var nm = (a && (a.getAttribute('title') || a.getAttribute('aria-label'))) || '';
        var cpN = cp && cp.offsetParent !== undefined ? num(cp.textContent) : 0;
        var hay = !/sin stock/i.test(it.textContent);
        return { url: a ? a.getAttribute('href').split('?')[0] : '#', nombre: nm.trim(), img: src, precio: pd ? num(pd.textContent) : 0, antes: cpN, hay: hay };
      }).filter(function (p) { if (!p.img || !p.nombre || vistos[p.url]) return false; vistos[p.url] = 1; return true; }).map(function (p) { if (p.antes <= p.precio) p.antes = 0; return p; });
    }).catch(function () { return []; });
    return cache[ruta];
  }
  function transf(n) { return plata(n * 0.9); }
  function tarjeta(p, i) {
    return '<a class="co-pc" href="' + p.url + '"><span class="ft"><span class="no">N.º ' + ('0' + (i + 1)).slice(-2) + '</span>' + (p.antes ? '<span class="of">−' + Math.round((1 - p.precio / p.antes) * 100) + '%</span>' : '') + '<img loading="lazy" src="' + p.img + '" alt=""></span>' +
      '<span class="nm">' + esc(p.nombre) + '</span><span class="pr">' + plata(p.precio) + (p.antes ? '<s>' + plata(p.antes) + '</s>' : '') + '</span>' + (p.hay ? '<span class="tr">' + transf(p.precio) + ' con transferencia</span>' : '<span class="tr" style="color:#77716A">Sin stock</span>') + '</a>';
  }
  function llenar(gr, ruta, n) {
    gr.innerHTML = '<span class="co-sk"></span><span class="co-sk"></span><span class="co-sk"></span><span class="co-sk"></span>';
    traer(ruta).then(function (ps) {
      ps = ps.filter(function (p) { return p.hay; }).concat(ps.filter(function (p) { return !p.hay; })).slice(0, n || 8);
      if (!ps.length) { quitar(gr); return; }
      gr.innerHTML = ps.map(tarjeta).join('');
    });
  }

  // ---------- dress code ----------
  var DC = [
    ['Día de playa', 'Liviano, claro y con algo para meterse al agua.', [/tank|musculosa/i, /traje de ba/i], 'Arena'],
    ['Beach club', 'Lino negro para cuando baja el sol y sube la música.', [/mao negra/i, /pantal[oó]n de lino/i], 'Sunset'],
    ['Asado', 'Rayado y cómodo: se banca la tarde entera.', [/chomba/i, /bermuda de algod/i], 'Afternoon'],
    ['Ciudad', 'Calce prolijo, sin logos, para el día a día.', [/henley/i, /pantal[oó]n de lino/i], 'Daily'],
    ['Cena', 'Blanco y lino: la noche arranca bien.', [/mao blanca|rayada visby/i, /pantal[oó]n de lino|bermuda de lino/i], 'Evening']
  ];
  function dresscode(sec) {
    var oc = $('.oc', sec), card = $('.card', sec), k = 0;
    oc.innerHTML = DC.map(function (d, i) { return '<button data-i="' + i + '">' + d[0] + '</button>'; }).join('');
    function pintar() {
      $$('button', oc).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-i') === k); });
      var d = DC[k];
      card.innerHTML = '<div class="ct"><b>' + d[0] + '</b><small>Dress code · ' + d[3] + '</small></div><div class="ds">' + d[1] + '</div><div class="pz"><span class="co-sk"></span><span class="co-sk"></span></div>';
      traer('/new-in/').then(function (ps) {
        if (DC[k] !== d) return;
        var dispo = ps.filter(function (p) { return p.hay; }), el = [];
        d[2].forEach(function (re, j) {
          var c = dispo.filter(function (p) { return re.test(p.nombre) && el.indexOf(p) < 0; });
          if (c.length) el.push(c[(new Date().getDate() + j) % c.length]);
        });
        if (!el.length) el = dispo.slice(0, 2);
        var tot = el.reduce(function (s, p) { return s + p.precio; }, 0);
        var msg = 'Hola Club Owners! Me gustó el outfit "' + d[0] + '": ' + el.map(function (p) { return p.nombre; }).join(' + ') + '. ¿Me ayudan con los talles?';
        card.innerHTML = '<div class="ct"><b>' + d[0] + '</b><small>Dress code · ' + d[3] + '</small></div><div class="ds">' + d[1] + '</div>' +
          '<div class="pz">' + el.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(p.nombre) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('') + '</div>' +
          '<div class="tot"><span>El outfit completo<small>' + transf(tot) + ' con transferencia</small></span><b>' + plata(tot) + '</b></div>' +
          '<a class="bt wa" href="' + wa(msg) + '" target="_blank" rel="noopener">' + ICO.wa + ' Consultar talles</a>';
      });
    }
    $$('button', oc).forEach(function (b) { b.onclick = function () { k = +b.getAttribute('data-i'); pintar(); }; });
    pintar();
  }

  // ---------- portada ----------
  var PERKS = '<div>' + ICO.truck + '<b>Envío gratis</b><span>A toda Argentina, con Correo Argentino.</span></div>' +
    '<div>' + ICO.card + '<b>6 cuotas sin interés</b><span>Con tarjeta de crédito.</span></div>' +
    '<div>' + ICO.bank + '<b>10% off</b><span>Pagando con transferencia.</span></div>' +
    '<div>' + ICO.swap + '<b>Cambios de talle</b><span>Con la prenda sin uso y con su packaging.</span></div>' +
    '<div>' + ICO.clock + '<b>3 a 7 días hábiles</b><span>Desde que se acredita el pago.</span></div>' +
    '<div>' + ICO.wa + '<b>Te asesoramos</b><span>Por WhatsApp, con el talle y el outfit.</span></div>';
  function portada() {
    var cont = $('.js-home-sections-container');
    if (!cont || $('.co-home')) return;
    var tk = '<span>Envío gratis a toda Argentina</span><span>6 cuotas sin interés</span><span>10% off con transferencia</span><span>Summer Collection SS27</span>';
    var home = h('<div class="co co-home">' +
      '<section class="co-hero">' + vid('v01', 'autoplay') +
        '<div class="tx"><span class="tag"><i></i>Summer Collection · SS27</span>' +
        '<h1>Big dreams,<br><em>expensive taste.</em></h1>' +
        '<p>Lino, calce a medida y cero logos gigantes. Ropa para los que eligen su propio camino.</p>' +
        '<div class="bts"><a class="bt cl" href="/summer-collection/">Ver SS27</a><a class="bt ln" href="/new-in/">Shop all</a></div></div></section>' +
      '<section class="co-tk"><div class="w">' + tk + tk + tk + tk + '</div></section>' +
      '<section class="co-man"><div class="co-in in2"><div>' +
        '<span class="mn rv">The style</span><h2 class="rv">Ni streetwear.<br>Ni old money.<br><em>Grisch.</em></h2>' +
        '<div class="tri rv"><span>Street</span><b>Grisch</b><span>Old money</span></div>' +
        '<p class="ld rv">En Suecia muchos jóvenes no querían vestirse formales todos los días, pero tampoco se sentían cómodos con el oversize urbano. De ese punto medio nace el estilo Stockholm / Grisch, y Club Owners lo trae a Argentina.</p>' +
        '<div class="cr rv"><div><b>Club</b><span>Pertenencia: una comunidad que comparte un gusto y una forma de pensar.</span></div><div><b>Owners</b><span>Ser dueño de tu camino, de tus decisiones y de tu futuro.</span></div><div><b>Detalles</b><span>El estilo no depende de cuánto cuesta una prenda, sino del calce y el criterio.</span></div></div>' +
      '</div><div class="vv rv"><figure>' + vid('v02') + '</figure><figure><img loading="lazy" src="' + M + 'f04.jpg" alt=""></figure></div></div></section>' +
      '<section class="co-col"><div class="co-in"><div class="hd"><div><span class="mn rv">Summer Collection</span><h2 class="rv">Lino para<br><em>todo el verano.</em></h2></div><a class="bt ng rv" href="/summer-collection/">Ver todo ' + ICO.arrow + '</a></div><div class="co-gr"></div></div></section>' +
      '<section class="co-dc"><div class="co-in in2"><div class="top"><div><span class="mn rv">Dress code</span><h2 class="rv">¿A dónde<br><em>vas hoy?</em></h2><p class="ld rv" style="color:rgba(246,242,234,.8)">Elegí el plan y te armamos el outfit con prendas que hay en stock.</p></div><figure class="rv">' + vid('v20') + '</figure></div>' +
        '<div><div class="oc"></div><div class="card"></div></div></div></section>' +
      '<section class="co-lb"><div class="co-in"><span class="mn rv">Lookbook</span><h2 class="rv">Outfits<br><em>completos.</em></h2><div class="wrap"><figure class="rv">' + vid('v03') + '</figure><div>' +
        '<p class="ld rv">Cada prenda está pensada para combinar con las demás: camisas de lino, bermudas y pantalones en blanco, arena y negro.</p>' +
        '<div class="ls rv" style="margin-top:22px"><a href="/summer-collection/">Camisas de lino <i>Mao, Sandhamn, Visby</i></a><a href="/summer-collection/">Bermudas <i>Lino y algodón</i></a><a href="/summer-collection/">Pantalones <i>Båstad, Marstrand</i></a><a href="/new-in/">Chombas y tanks <i>Marstrand, Visby</i></a></div></div></div></div></section>' +
      '<section class="co-bs"><div class="co-in in2"><div><span class="mn rv">Backstage</span><h2 class="rv">Así se hizo<br><em>la SS27.</em></h2><p class="ld rv">Arena, sombrillas de paja y lino blanco: detrás de escena de la sesión de la Summer Collection.</p>' +
        '<div class="st rv">' + ['v05', 'v06', 'v07', 'v08', 'v09', 'v10', 'v11'].map(function (v, i) { return '<figure>' + vid(v) + '<figcaption>Take ' + ('0' + (i + 1)).slice(-2) + '</figcaption></figure>'; }).join('') + '</div></div>' +
        '<div class="big rv">' + vid('v04') + '</div></div></section>' +
      '<section class="co-fg"><div class="co-in"><span class="mn rv">Capsule</span><h2 class="rv">Focus on<br><em>the goal.</em></h2><p class="ld rv">Frisa pesada, estampa DTG de alta calidad y bolsillo canguro. La cápsula que arrancó todo.</p>' +
        '<div class="vv rv"><figure>' + vid('v13') + '</figure><figure>' + vid('v14') + '</figure></div>' +
        '<div class="ph rv">' + ['f08', 'f09', 'f13', 'f14', 'f15', 'f10'].map(function (f) { return '<img loading="lazy" src="' + M + f + '.jpg" alt="">'; }).join('') + '</div>' +
        '<div class="gt rv"><a class="bt ng" href="/productos/tee-focus-on-the-goal/">Tee Focus</a><a class="bt ln" href="/productos/focus-on-the-goal-longsleeve/">Longsleeve</a></div></div></section>' +
      '<section class="co-mb"><div class="co-in in2"><div><span class="mn rv">Members</span><h2 class="rv">Beneficios<br><em>del club.</em></h2>' +
        '<div class="co-mem rv"><div class="h"><div class="lg">Club<br>Owners.</div><div class="ch"></div></div><div class="nm">Member since 2026<b>Buenos Aires</b></div></div></div>' +
        '<div class="co-pk rv">' + PERKS + '</div></div></section>' +
      '<section class="co-ig"><div class="co-in"><span class="mn rv">@clubowners_</span><h2 class="rv">En el<br><em>feed.</em></h2>' +
        '<div class="g3 rv">' + ['f01', 'f02', 'f03', 'f05', 'f06', 'f07'].map(function (f) { return '<a href="' + IG + '" target="_blank" rel="noopener"><img loading="lazy" src="' + M + f + '.jpg" alt=""></a>'; }).join('') + '</div>' +
        '<a class="bt ng rv" href="' + IG + '" target="_blank" rel="noopener">Seguinos en Instagram</a></div></section>' +
      '<section class="co-cl">' + vid('v17') + '<div class="tx"><span class="mn" style="color:rgba(246,242,234,.75)">Big dreams, house music &amp; expensive taste</span><h2>Summer<br>Collection</h2><p>Ya disponible en clubowners.store</p><a class="bt cl" href="/summer-collection/">Comprar ahora</a></div></section>' +
    '</div>');
    cont.insertBefore(home, cont.firstChild);
    llenar($('.co-gr', home), '/summer-collection/', 8);
    dresscode($('.co-dc', home));
    revelar(home); videosVisibles(home);
  }

  // ---------- categorías ----------
  function categoria() {
    if ($('.co-cb')) return;
    var grid = $('.js-product-table');
    if (!grid) return;
    var ruta = location.pathname;
    var ss = /summer/.test(ruta);
    var b = h('<div class="co co-cb"><div class="in"><div><b>' + (ss ? 'Summer<br>Collection' : 'Shop all') + '</b><span>' + (ss ? 'Lino y algodón para el verano. Envío gratis a toda Argentina y 10% off con transferencia.' : 'Toda la colección. 6 cuotas sin interés y envío gratis a toda Argentina.') + '</span>' +
      '<div class="chips"><a href="/summer-collection/">SS27</a><a href="/new-in/">Shop all</a><a href="' + wa('Hola Club Owners! Quiero consultar por un talle.') + '" target="_blank" rel="noopener">Talles por WhatsApp</a></div></div>' +
      '<figure>' + vid(ss ? 'v12' : 'v15') + '</figure></div></div>');
    var cont = grid.closest('section') || grid.parentNode;
    cont.parentNode.insertBefore(b, cont);
    videosVisibles(b);
  }

  // ---------- ficha ----------
  var MAT = [
    [/focus|hoodie|longsleeve/i, ['v18', 'v19'], ['f08', 'f13', 'f14'], 'Focus on', 'the goal.', /focus/i],
    [/camisa/i, ['v16', 'v17'], ['f02', 'f04', 'f06'], 'Lino que', 'respira.', /bermuda|pantal[oó]n/i],
    [/bermuda|pantal[oó]n/i, ['v17', 'v16'], ['f01', 'f03', 'f12'], 'El calce', 'justo.', /camisa|chomba|henley/i],
    [/chomba|henley|tank|tee/i, ['v16', 'v18'], ['f05', 'f11', 'f07'], 'Sin logos,', 'con criterio.', /bermuda|pantal[oó]n/i],
    [/traje de ba/i, ['v17', 'v16'], ['f03', 'f05', 'f12'], 'Del agua', 'al beach club.', /tank|camisa/i],
    [/./, ['v16', 'v17'], ['f02', 'f04', 'f06'], 'Pensada', 'para el día a día.', /./]
  ];
  function ficha() {
    var nm = $('.js-product-name') || $('h1');
    if (!nm || $('.co-px')) return;
    var nombre = nm.textContent.trim(), m;
    for (var i = 0; i < MAT.length; i++) if (MAT[i][0].test(nombre)) { m = MAT[i]; break; }
    var add = $('#product_form .js-addtocart') || $('.js-addtocart');
    if (add && !$('.co-wab')) {
      var pie = add.closest('form') || add.parentNode;
      pie.insertAdjacentElement('afterend', h('<div class="co"><a class="co-wab" href="' + wa('Hola Club Owners! Quiero consultar el talle de la ' + nombre + '.') + '" target="_blank" rel="noopener">' + ICO.wa + ' ¿Dudas con el talle? Escribinos</a>' +
        '<div class="co-nota"><b>Club Owners</b>Envío gratis a toda Argentina (3 a 7 días hábiles), 6 cuotas sin interés y 10% off con transferencia. Cambios de talle con la prenda sin uso.</div></div>'));
    }
    var bloque = h('<section class="co co-px"><div class="co-in">' +
      '<span class="mn rv">Club Owners · SS27</span><h2 class="rv">' + m[3] + '<br><em>' + m[4] + '</em></h2>' +
      '<div class="vv rv">' + m[1].map(function (v) { return '<figure>' + vid(v) + '</figure>'; }).join('') + '</div>' +
      '<div class="ff rv">' + m[2].map(function (f) { return '<img loading="lazy" src="' + M + f + '.jpg" alt="">'; }).join('') + '</div>' +
      '<div class="co-pk rv">' + PERKS + '</div>' +
      '<div class="cmb rv"><div class="tt">Completá el outfit</div><div class="gr"><span class="co-sk"></span><span class="co-sk"></span><span class="co-sk"></span></div></div>' +
    '</div></section>');
    var ref = $('[data-store="related-products"]');
    var sec = ref && (ref.closest('section') || ref);
    if (sec && sec.parentNode) sec.parentNode.insertBefore(bloque, sec); else { var f = $('[data-store=footer]') || $('footer'); f.parentNode.insertBefore(bloque, f); }
    traer('/new-in/').then(function (ps) {
      var ps2 = ps.filter(function (p) { return p.hay && p.nombre !== nombre && m[5].test(p.nombre); });
      if (ps2.length < 3) ps2 = ps2.concat(ps.filter(function (p) { return p.hay && p.nombre !== nombre && ps2.indexOf(p) < 0; }));
      var gr = $('.cmb .gr', bloque);
      if (!ps2.length) return quitar($('.cmb', bloque));
      gr.innerHTML = ps2.slice(0, 3).map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(p.nombre) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('');
    });
    revelar(bloque); videosVisibles(bloque);
  }

  // ---------- carrito ----------
  var TIPS = [
    [/camisa/i, 'Una camisa de lino pide una bermuda o un pantalón al tono: el outfit queda completo.', /bermuda|pantal[oó]n/i],
    [/bermuda|pantal[oó]n/i, 'Sumale una camisa de lino o una chomba rayada y tenés el look del lookbook.', /camisa|chomba/i],
    [/traje de ba/i, 'Del agua al beach club: un tank top o una camisa de lino y salís directo.', /tank|camisa/i],
    [/./, '¿Dudas con el talle? Escribinos por WhatsApp antes de pagar y te asesoramos.', /./]
  ];
  function cantidad() { var w = $('.js-cart-widget-amount'); return w ? parseInt(w.textContent, 10) || 0 : 0; }
  function tip() {
    var modal = $('#modal-cart'); if (!modal) return;
    var lista = $('.js-ajax-cart-list', modal), viejo = $('.co-tip', modal);
    if (!lista || !cantidad()) { quitar(viejo); quitar($('.co-cx', modal)); return; }
    var txt = lista.textContent, t;
    for (var i = 0; i < TIPS.length; i++) if (TIPS[i][0].test(txt)) { t = TIPS[i]; break; }
    if (viejo && viejo.getAttribute('data-t') === t[1]) return;
    quitar(viejo); quitar($('.co-cx', modal));
    var el = h('<div class="co co-tip"><i>CO.</i><div><small>Tip del club</small><p>' + t[1] + '</p></div></div>');
    el.setAttribute('data-t', t[1]);
    lista.insertAdjacentElement('afterend', el);
    var cx = h('<div class="co co-cx"><div class="tt">Completá el outfit <small>SUGERIDO</small></div><div class="gr"></div></div>');
    el.insertAdjacentElement('afterend', cx);
    traer('/new-in/').then(function (ps) {
      var txtU = txt.toUpperCase();
      var libres = ps.filter(function (p) { return p.hay && txtU.indexOf(p.nombre.toUpperCase()) < 0; });
      var sel = libres.filter(function (p) { return t[2].test(p.nombre); });
      sel = sel.concat(libres.filter(function (p) { return sel.indexOf(p) < 0; })).slice(0, 3);
      if (!sel.length) return quitar(cx);
      $('.gr', cx).innerHTML = sel.map(function (p) { return '<a href="' + p.url + '"><img src="' + p.img + '" alt="" loading="lazy"><b>' + esc(p.nombre) + '</b><i>' + plata(p.precio) + '</i></a>'; }).join('');
    });
    if (!$('.co-cbn')) {
      var tot = $('.cart-totals-container', modal) || $('[data-store="cart-subtotal"]', modal);
      if (tot) tot.parentNode.insertBefore(h('<div class="co co-cbn"><span>' + ICO.truck + 'Envío gratis</span><span>' + ICO.bank + '10% off transf.</span><span>' + ICO.swap + 'Cambios de talle</span></div>'), tot);
    }
  }
  function carrito() {
    var w = $('.js-cart-widget-amount');
    if (w && 'MutationObserver' in window) new MutationObserver(function () { setTimeout(tip, 600); }).observe(w, { childList: true, characterData: true, subtree: true });
    tip();
    setInterval(function () { var m = $('#modal-cart'); if (m && /modal-show/.test(m.className)) tip(); }, 1500);
  }

  // ---------- comunes ----------
  function intro() {
    if (T !== 'home' || sessionStorage.getItem('coIntro')) return;
    sessionStorage.setItem('coIntro', '1');
    var el = h('<div class="co-intro"><div class="k"><div style="display:flex;justify-content:space-between;align-items:flex-start;position:relative;z-index:1"><div class="lg">Club<br>Owners.</div><div class="ch"></div></div><div class="ft" style="position:relative;z-index:1"><div>Member<b>Since 2026</b></div><div style="text-align:right">SS27<b>Summer</b></div></div></div><small>Big dreams, house music &amp; expensive taste.</small></div>');
    body.appendChild(el);
    setTimeout(function () { el.classList.add('fuera'); setTimeout(function () { quitar(el); }, 900); }, 2800);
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
