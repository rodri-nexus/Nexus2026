/* Nevux · Nazarena: paleta clara de la tienda + toques navideños (NEVUX_CFG.nazarena) */
(function () {
  var N = (window.NEVUX_CFG || {}).nazarena; if (!N) return;
  var FONDO = N.fondo || '#daf2f4', CAB = N.cabecera || '#00c1ff', CABT = N.cabeceraTexto || '#ff00b0',
    AC = N.acento || '#ff00e5', ROSA = N.etiqueta || '#ea4dcb', PIE = N.pie || '#efabe7', TX = '#000000', DO = '#d9b45a';
  var nav = N.navidad, t = Date.now();
  var esNav = nav && (!nav.desde || t >= new Date(nav.desde).getTime()) && (!nav.hasta || t <= new Date(nav.hasta).getTime());

  function css(id, s) { if (document.getElementById(id)) return; var e = document.createElement('style'); e.id = id; e.textContent = s; document.head.appendChild(e); }
  if (N.titulos || N.texto) {
    var l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(N.titulos || 'Domine') + ':wght@500;700&family=' + encodeURIComponent(N.texto || 'Roboto') + ':wght@400;500;700&display=swap';
    document.head.appendChild(l);
  }
  var TF = '"' + (N.titulos || 'Domine') + '",Georgia,serif', BF = '"' + (N.texto || 'Roboto') + '",Arial,sans-serif';

  // 1) Paleta clara: las secciones oscuras pasan a fondo celeste agua con texto negro y detalles fucsia
  css('nz-claro',
    'body,.nvh-dark,.nvp{background:' + FONDO + '!important}' +
    '.nvh-dark h2,.nvh-dark h3,.nvh-dark p,.nvh-dark li,.nvh-dark summary,.nvh-dark details div,.nvh-dark small,.nvh-dark b,.nvh-dark .nvh-faq-l,.nvp p,.nvp .b,.nvp-fr .t{color:' + TX + '!important}' +
    '.nvh-dark .nvh-eb,.nvp-fr,.nvh-dark .nvh-faq-l{color:' + AC + '!important}' +
    '.nvh-faq-s details{border-color:rgba(0,0,0,.14)!important}.nvh-faq-s summary:after{color:' + AC + '!important}' +
    '.nvh-h,.nvh-hero h1,.nvx-h,.nvp h1,.nvp h2,.nvh-dark h2{font-family:' + TF + '!important;text-transform:none!important;letter-spacing:-.01em!important;line-height:1.08!important;font-weight:700!important}' +
    '.nvp h1,.nvh-hero h1{font-size:clamp(40px,11.5vw,84px)!important}' +
    'body,.nvh-p,.nvp p,.nvh-faq-s details div{font-family:' + BF + '!important}' +
    'html body h1,html body h2,html body .nvh h3,html body .nvh-sec h2,html body h2.nvh-h,html body .nvh-h,html body .nvp h1,html body .nvp h1 span,html body .nvp h1 em,html body .nvp .m em,html body .nvh-hero h1 span{font-family:' + TF + '!important;text-transform:none!important;letter-spacing:-.01em!important;font-weight:700!important}' +
    '.nvh b,.nvh big,.nvh summary,.nvh-tag big,.nvh-sec b{font-family:' + BF + '!important;letter-spacing:0!important}html body .nvh-vw b,html body .nvh b.t,html body [class*="nvh-"] b{font-weight:700!important}' +
    '.nvh summary{text-transform:none!important;font-weight:600!important;font-size:16px!important}' +
    '.nvh-gw-btn{background:#000!important;color:#fff!important;border-color:#000!important}' +
    // Cabecera celeste con íconos y textos fucsia (los colores de su Tiendanube)
    'header.nvx-hd,header.nvx-hd .head-main,.nvx-hd{background:' + CAB + '!important}' +
    'header.nvx-hd a,header.nvx-hd .nav-list-link,header.nvx-hd svg{color:' + CABT + '!important;fill:' + CABT + '!important}' +
    '.nvx-evbar{background:' + AC + '!important}' +
    // Etiquetas de promoción: fondo blanco y letra rosa
    '.nvx-tag,.nvh-tag,.label,.js-label{background:#fff!important;color:' + ROSA + '!important}' +
    // Pie con su rosa
    'footer.nvx-ft{background:' + PIE + '!important}footer.nvx-ft,footer.nvx-ft a,footer.nvx-ft b,footer.nvx-ft li{color:#fff!important}');

  function letra() { document.querySelectorAll('h1,h2').forEach(function (h) { if (h.closest('.sf-in')) return; h.style.setProperty('font-family', TF, 'important'); h.style.setProperty('text-transform', 'none', 'important'); h.style.setProperty('font-weight', '700', 'important'); }); }
  var nl = 0, ivl = setInterval(function () { letra(); if (++nl > 20) clearInterval(ivl); }, 500);
  if (!esNav) return;

  // 2) Navidad
  var LUCES = [AC, CAB, DO, '#ffffff'];
  css('nz-nav',
    '.nz-luces{position:relative;height:26px;pointer-events:none;overflow:hidden;z-index:30}.nz-luces svg{position:absolute;inset:0;width:100%;height:100%}' +
    '.nz-luces i{position:absolute;width:7px;height:10px;margin-left:-3.5px;border-radius:50% 50% 45% 45%;animation:nzLuz 1.8s ease-in-out infinite}' +
    '.nz-luces i:nth-of-type(4n+2){animation-delay:.45s}.nz-luces i:nth-of-type(4n+3){animation-delay:.9s}.nz-luces i:nth-of-type(4n){animation-delay:1.35s}' +
    '@keyframes nzLuz{0%,100%{opacity:1;box-shadow:0 0 9px 2px currentColor}50%{opacity:.4;box-shadow:none}}' +
    '.nz-chip{display:inline-flex;align-items:center;gap:8px;margin:0 0 12px;padding:7px 14px 7px 10px;border-radius:999px;background:#fff;color:' + AC + ';font:700 12px/1 ' + BF + ';letter-spacing:.08em;text-transform:uppercase;box-shadow:0 6px 18px rgba(255,0,229,.18)}' +
    '.nz-chip svg{width:18px;height:18px}' +
    '.nz-nieve{position:absolute;inset:0;pointer-events:none;z-index:2}' +
    '.nz-mono{position:absolute;z-index:4;top:-8px;right:-4px;width:40px;height:40px;pointer-events:none;filter:drop-shadow(0 3px 4px rgba(0,0,0,.2));animation:nzMono 3.4s ease-in-out infinite;transform-origin:50% 40%}' +
    '@keyframes nzMono{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(5deg)}}' +
    '.nz-fiestas{padding:26px 16px 6px;text-align:center;font:italic 700 26px/1.1 ' + TF + ';color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.12)}' +
    '.nz-fiestas small{display:block;margin-top:6px;font:500 11px/1 ' + BF + ';letter-spacing:.28em;text-transform:uppercase;font-style:normal}' +
    '@media (prefers-reduced-motion:reduce){.nz-luces i,.nz-mono{animation:none}.nz-nieve{display:none}}');

  var ARBOL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 5h-2l4 6h-2.5l3.5 5H6l3.5-5H7l4-6H9z" fill="#2f9e5b"/><rect x="10.8" y="18" width="2.4" height="4" rx=".6" fill="#8a5a2b"/><circle cx="12" cy="2.6" r="1.4" fill="' + DO + '"/><circle cx="10" cy="11" r=".9" fill="' + AC + '"/><circle cx="14" cy="14.5" r=".9" fill="' + CAB + '"/></svg>';
  var MONO = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 22c-6-10-18-12-18-4 0 6 10 6 18 4zm0 0c6-10 18-12 18-4 0 6-10 6-18 4z" fill="' + AC + '" stroke="#c400ae" stroke-width="1.5"/><path d="M22 23l-7 17 5-3 3 5 2-18zm4 0l7 17-5-3-3 5-2-18z" fill="' + AC + '" stroke="#c400ae" stroke-width="1.5"/><circle cx="24" cy="22" r="4" fill="#c400ae"/></svg>';

  function luces() {
    var w = document.createElement('div'); w.className = 'nz-luces'; var cable = 'M0 4', h = '';
    for (var i = 0; i < 24; i++) { var x = 2 + i * 4.2, y = 5 + Math.abs(Math.sin(i * .8)) * 9; cable += ' L' + x.toFixed(1) + ' ' + y.toFixed(1); h += '<i style="left:' + x.toFixed(1) + '%;top:' + (y + 2).toFixed(1) + 'px;background:' + LUCES[i % 4] + ';color:' + LUCES[i % 4] + '"></i>'; }
    w.innerHTML = '<svg viewBox="0 0 100 26" preserveAspectRatio="none"><path d="' + cable + ' L100 5" fill="none" stroke="#2c5e3f" stroke-width=".6" vector-effect="non-scaling-stroke"/></svg>' + h;
    return w;
  }
  function nieve(box) {
    if (box.querySelector('.nz-nieve')) return;
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    var c = document.createElement('canvas'); c.className = 'nz-nieve'; box.appendChild(c);
    var x = c.getContext('2d'), W, H, F = [], cols = ['255,255,255', '255,0,229', '0,193,255', '217,180,90'];
    function tam() { W = c.width = box.offsetWidth; H = c.height = box.offsetHeight; }
    tam(); addEventListener('resize', tam);
    for (var i = 0; i < 46; i++) F.push({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.4, v: .15 + Math.random() * .45, o: Math.random() * 6, c: cols[i % 7 === 0 ? 1 + (i % 3) : 0] });
    (function paso() {
      x.clearRect(0, 0, W, H);
      F.forEach(function (f) { f.y += f.v / H * 2.2; f.o += .012; if (f.y > 1.02) { f.y = -.02; f.x = Math.random(); }
        x.beginPath(); x.arc((f.x + Math.sin(f.o) * .012) * W, f.y * H, f.r, 0, 6.3); x.fillStyle = 'rgba(' + f.c + ',.85)'; x.fill(); });
      requestAnimationFrame(paso);
    })();
  }
  function aplicar() {
    var hd = document.querySelector('header.nvx-hd, header[data-store="head"], header.js-head-main');
    if (hd && !document.querySelector('.nz-luces')) hd.parentNode.insertBefore(luces(), hd.nextSibling);
    var hero = document.querySelector('.nvp, .nvh-hero');
    if (hero) {
      nieve(hero);
      var h1 = hero.querySelector('h1');
      if (h1 && !hero.querySelector('.nz-chip')) { var ch = document.createElement('div'); ch.className = 'nz-chip'; ch.innerHTML = ARBOL + (nav.frase || 'Felices Fiestas'); h1.parentNode.insertBefore(ch, h1); }
    }
    var vistos = [];
    document.querySelectorAll('a[href*="/productos/"] img, .js-product-slide img, [data-store^="product-image"] img').forEach(function (im) { var k = im.parentElement; if (k && vistos.indexOf(k) < 0 && k.offsetWidth > 100) vistos.push(k); });
    vistos.forEach(function (k, i) {
      if (i > 15 || k.querySelector('.nz-mono')) return; if (getComputedStyle(k).position === 'static') k.style.position = 'relative'; k.style.overflow = 'visible';
      var m = document.createElement('div'); m.className = 'nz-mono'; m.innerHTML = MONO; m.style.animationDelay = (i * .3) + 's'; k.appendChild(m);
    });
    var ft = document.querySelector('footer.nvx-ft, footer.js-footer');
    if (ft && !ft.querySelector('.nz-fiestas')) {
      var top = document.createElement('div'); top.appendChild(luces());
      var fz = document.createElement('div'); fz.className = 'nz-fiestas'; fz.innerHTML = (nav.frase || 'Felices Fiestas') + '<small>' + (nav.firma || 'Nazarena Accesorios') + '</small>';
      top.appendChild(fz); ft.insertBefore(top, ft.firstChild);
    }
  }
  var n = 0, iv = setInterval(function () { aplicar(); if (++n > 20) clearInterval(iv); }, 500);
})();
