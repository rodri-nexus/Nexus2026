/* Nevux · estilo "calle" · Navidad completa (vista previa). Corre después de nevux-calle.js.
   Inicio, ficha y carrito con un efecto navideño distinto en cada uno, en los colores de la marca
   (camel, negro y crema) con dorado, bordó y verde pino. Solo entre calle.navidad.desde y .hasta. */
(function () {
  var CFG = window.NEVUX_CFG || {}, C = CFG.calle, NV = C && C.navidad;
  if (!NV || window.__nvxCalleNav) return;
  var now = Date.now();
  if (NV.desde && now < Date.parse(NV.desde) || NV.hasta && now > Date.parse(NV.hasta)) return;
  window.__nvxCalleNav = 1;
  var LS = window.LS || {}, TPL = LS.template || (document.body.className.match(/template-(\w+)/) || [])[1];
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var OR = '#d9b779', OR2 = '#f3dcb4', BO = '#7a1f1f', BO2 = '#9b2b2b', PI = '#1f3b2b', AC = C.acento || '#c8a27c';
  var FIN = NV.fin ? Date.parse(NV.fin) : 0;
  var css = function (id, t) { if (document.getElementById(id)) return; var s = document.createElement('style'); s.id = id; s.textContent = t; document.head.appendChild(s); };
  var dos = function (n) { return (n < 10 ? '0' : '') + n; };
  var resta = function () { var d = Math.max(0, FIN - Date.now()), s = Math.floor(d / 1000); return { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 }; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var TIT = 'Archivo,Inter,system-ui,sans-serif', TXT = 'Inter,system-ui,sans-serif', SCR = '"Pinyon Script",cursive';
  if (!document.getElementById('cl-nav-f')) { var lk = document.createElement('link'); lk.id = 'cl-nav-f'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Pinyon+Script&display=swap'; document.head.appendChild(lk); }

  // ---------- Piezas comunes ----------
  var ESTRELLA4 = function (c) { return '<svg viewBox="0 0 20 20"><path d="M10 0c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z" style="fill:' + (c || OR) + '"/></svg>'; };
  var ACEBO = '<svg class="cn-acebo" viewBox="0 0 34 20"><path d="M16 12C11 4 3 4 1 7c3 0 3 3 6 3-2 2-1 4 1 5 1-3 4-3 8-3z" style="fill:#2f5a3c"/><path d="M18 12c5-8 13-8 15-5-3 0-3 3-6 3 2 2 1 4-1 5-1-3-4-3-8-3z" style="fill:#24472f"/><circle cx="14.5" cy="13.5" r="2.6" style="fill:' + BO2 + '"/><circle cx="19.5" cy="13.5" r="2.6" style="fill:' + BO + '"/><circle cx="17" cy="10" r="2.6" style="fill:#b23a3a"/></svg>';
  var MOÑO = '<svg viewBox="0 0 120 70"><path d="M60 38C44 14 14 8 10 22s22 20 50 16zM60 38c16-24 46-30 50-16S88 42 60 38z" style="fill:' + BO2 + '"/><path d="M60 38C46 22 22 18 18 25c6 2 26 9 42 13zM60 38c14-16 38-20 42-13-6 2-26 9-42 13z" style="fill:#b5403f;opacity:.55"/><path d="M60 38c-8 10-16 22-26 30l10-2 4 6c4-12 8-22 12-34zm0 0c8 10 16 22 26 30l-10-2-4 6c-4-12-8-22-12-34z" style="fill:' + BO + '"/><circle cx="60" cy="37" r="8" style="fill:#a83232"/></svg>';
  // Estallido de estrellitas doradas desde un punto (al abrir el regalo, al sumar al carrito)
  var estallido = function (x, y, n) {
    if (reduce) return;
    for (var i = 0; i < (n || 18); i++) {
      var e = document.createElement('i'), a = Math.random() * 6.283, d = 50 + Math.random() * 90, sz = 7 + Math.random() * 9;
      e.className = 'cn-chispa'; e.innerHTML = ESTRELLA4(Math.random() < .3 ? '#fff' : Math.random() < .5 ? OR2 : OR);
      e.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + sz + 'px;height:' + sz + 'px;--x:' + (Math.cos(a) * d).toFixed(0) + 'px;--y:' + (Math.sin(a) * d - 30).toFixed(0) + 'px;--r:' + (Math.random() * 360).toFixed(0) + 'deg;animation-delay:' + (Math.random() * .12).toFixed(2) + 's';
      document.body.appendChild(e); setTimeout(function (el) { el.remove(); }.bind(null, e), 1500);
    }
  };
  // Lienzo que cae: nieve (blanca) o polvo de estrellas (dorado, gira). Fijo a la pantalla o dentro de un bloque.
  var lluvia = function (cont, cant, modo, fijo) {
    if (reduce) return;
    var cv = document.createElement('canvas'); cv.className = 'cn-lluvia' + (fijo ? ' fijo' : ''); (fijo ? document.body : cont).appendChild(cv);
    var cx = cv.getContext('2d'), W, H, dpr = Math.min(2, devicePixelRatio || 1), P = [], vis = true;
    var med = function () { W = fijo ? innerWidth : cont.clientWidth; H = fijo ? innerHeight : cont.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    med(); addEventListener('resize', med); if (!fijo && 'ResizeObserver' in window) new ResizeObserver(med).observe(cont);
    for (var i = 0; i < cant; i++) P.push({ x: Math.random() * W, y: Math.random() * H, r: modo === 'oro' ? 2 + Math.random() * 3.2 : .7 + Math.random() * 2.1, v: modo === 'oro' ? .3 + Math.random() * .5 : .3 + Math.random() * .8, o: Math.random() * 6.28, a: .35 + Math.random() * .6, g: Math.random() * 6.28 });
    if (!fijo && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }).observe(cont);
    var estrella = function (x, y, r, g) {
      cx.save(); cx.translate(x, y); cx.rotate(g); cx.beginPath();
      for (var k = 0; k < 4; k++) { cx.rotate(Math.PI / 2); cx.quadraticCurveTo(r * .18, r * .18, 0, r); cx.quadraticCurveTo(-r * .18, r * .18, 0, 0); }
      cx.fill(); cx.restore();
    };
    (function loop(t) {
      requestAnimationFrame(loop); if (!vis || document.hidden) return;
      cx.clearRect(0, 0, W, H);
      P.forEach(function (p) {
        p.y += p.v; p.x += Math.sin(t / 1500 + p.o) * .3; p.g += .008; if (p.y > H + 6) { p.y = -6; p.x = Math.random() * W; }
        if (modo === 'oro') { cx.globalAlpha = p.a * (.55 + .45 * Math.sin(t / 420 + p.o * 4)); cx.fillStyle = p.o > 4.6 ? '#fff6e2' : OR; estrella(p.x, p.y, p.r, p.g); }
        else { cx.globalAlpha = p.a; cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill(); }
      });
    })(0);
  };
  // Esfera colgante que se balancea (y se sacude un poco al bajar la página)
  var esfera = function (col, mono, largo) {
    return '<div class="cn-esf" style="--l:' + (largo || 40) + 'px"><i class="hilo"></i><i class="tapa"></i><svg viewBox="0 0 60 60"><defs><radialGradient id="g' + col.slice(1) + '" cx="35%" cy="32%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".18" stop-color="' + col + '"/><stop offset="1" stop-color="#1a0a0a"/></radialGradient></defs>' +
      '<circle cx="30" cy="30" r="28" fill="url(#g' + col.slice(1) + ')"/><path d="M4 26c8 4 44 4 52 0" stroke="' + OR + '" stroke-width="1.6" fill="none" opacity=".8"/><path d="M5 35c8 4 42 4 50 0" stroke="' + OR + '" stroke-width="1" fill="none" opacity=".6"/>' +
      (mono ? '<text x="30" y="34.5" text-anchor="middle" style="font:600 11px ' + TIT + ';letter-spacing:1px;fill:' + OR2 + '">' + esc(mono) + '</text>' : '') + '</svg></div>';
  };
  var sacudir = function () {
    var ult = scrollY, v = 0;
    addEventListener('scroll', function () { v = Math.max(-14, Math.min(14, (scrollY - ult) * .25)); ult = scrollY; document.documentElement.style.setProperty('--cn-sac', v.toFixed(1) + 'deg'); clearTimeout(sacudir.t); sacudir.t = setTimeout(function () { document.documentElement.style.setProperty('--cn-sac', '0deg'); }, 140); }, { passive: true });
  };

  css('cn-base',
    '.cn-lluvia{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}.cn-lluvia.fijo{position:fixed;z-index:40}' +
    '.cn-chispa{position:fixed;z-index:99999;pointer-events:none;margin:-6px 0 0 -6px;animation:cnChis 1.2s cubic-bezier(.2,.7,.3,1) both}.cn-chispa svg{width:100%;height:100%;display:block}' +
    '@keyframes cnChis{0%{transform:translate(0,0) scale(.2) rotate(0);opacity:1}70%{opacity:1}100%{transform:translate(var(--x),calc(var(--y) + 60px)) scale(1) rotate(var(--r));opacity:0}}' +
    '.cn-esf{position:absolute;width:34px;transform-origin:50% 0;animation:cnPend 3.4s ease-in-out infinite;pointer-events:none;z-index:6}' +
    '.cn-esf>*{transform:rotate(var(--cn-sac,0deg));transition:transform .5s cubic-bezier(.3,1.6,.5,1)}' +
    '.cn-esf .hilo{display:block;width:1px;height:var(--l);margin:0 auto;background:linear-gradient(' + OR + ',' + OR2 + ')}' +
    '.cn-esf .tapa{display:block;width:9px;height:6px;margin:0 auto -2px;border-radius:2px 2px 0 0;background:linear-gradient(90deg,#9c7b3c,' + OR2 + ',#9c7b3c)}' +
    '.cn-esf svg{display:block;width:34px;height:34px;filter:drop-shadow(0 6px 8px rgba(0,0,0,.35))}' +
    '@keyframes cnPend{0%,100%{transform:rotate(7deg)}50%{transform:rotate(-7deg)}}' +
    '.cn-acebo{width:22px;height:13px;vertical-align:-2px;margin-right:6px}' +
    '.cn-tw{position:absolute;pointer-events:none;width:12px;height:12px;animation:cnTw 2.6s ease-in-out infinite;z-index:5}.cn-tw svg{width:100%;height:100%;display:block}' +
    '@keyframes cnTw{0%,100%{transform:scale(0) rotate(0);opacity:0}45%,55%{transform:scale(1) rotate(45deg);opacity:1}}' +
    '.cn-brillo{position:relative;overflow:hidden}.cn-brillo:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(105deg,transparent,rgba(255,240,205,.55),transparent);transform:skewX(-18deg);animation:cnBr 3.6s ease-in-out infinite;pointer-events:none}' +
    '@keyframes cnBr{0%,55%{left:-60%}100%{left:130%}}'
  );
  sacudir();

  if (TPL === 'home') home();
  if (TPL === 'product') ficha();
  carrito();

  // ======================= INICIO: "Noche dorada" =======================
  function home() {
    var w = document.querySelector('.cl-w'); if (!w) return;
    var hero = w.querySelector('.cl-hero');
    css('cn-home',
      // Bokeh dorado que respira detrás del texto
      '.cl-hero>.cn-bok,.cl-hero>.cn-gui,.cl-hero>.cn-tri{position:absolute}.cn-bok{position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden}' +
      '.cn-bok i{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(255,225,160,.55),rgba(255,210,140,.18) 45%,transparent 70%);filter:blur(1px);animation:cnBok var(--t) ease-in-out infinite;animation-delay:var(--d)}' +
      '@keyframes cnBok{0%,100%{opacity:.15;transform:translateY(0) scale(.85)}50%{opacity:.9;transform:translateY(-14px) scale(1.08)}}' +
      // Guirnalda de pino con luces y esferas
      '.cn-gui{position:absolute;left:-4%;right:-4%;top:-6px;height:96px;z-index:5;pointer-events:none}.cn-gui svg.ram{position:absolute;inset:0;width:100%;height:58px}' +
      '.cn-gui .lz{position:absolute;width:6px;height:9px;margin-left:-3px;border-radius:50% 50% 45% 45%;animation:cnLz 1.9s ease-in-out infinite}@keyframes cnLz{0%,100%{opacity:1;box-shadow:0 0 9px 2px currentColor}50%{opacity:.3;box-shadow:none}}' +
      '.cn-gui .cn-esf{top:30px}' +
      // "Feliz Navidad" escrito
      '.cn-fn{display:block;font:400 clamp(40px,12vw,64px)/1 ' + SCR + ';color:' + OR2 + ';text-shadow:0 2px 18px rgba(0,0,0,.45);margin:0 0 4px -2px;clip-path:inset(0 100% 0 0);transition:clip-path 2.2s cubic-bezier(.6,0,.2,1) .5s}' +
      '.cl-hero.cl-in .cn-fn{clip-path:inset(0 -10% 0 0)}' +
      // Trineo que cruza el cielo
      '.cn-tri{position:absolute;top:22%;left:0;width:150px;z-index:4;pointer-events:none;animation:cnTri 11s linear infinite;animation-delay:2.2s;opacity:0}' +
      '.cn-tri svg{width:100%;display:block;filter:drop-shadow(0 0 6px rgba(255,215,140,.7))}' +
      '@keyframes cnTri{0%{transform:translate(110vw,30px) rotate(-6deg);opacity:0}3%{opacity:1}45%{transform:translate(-40vw,-20px) rotate(-4deg);opacity:1}48%,100%{transform:translate(-60vw,-30px);opacity:0}}' +
      '.cn-tri .es{position:absolute;right:-6px;top:50%;width:90px;height:2px;background:linear-gradient(90deg,' + OR2 + ',transparent);transform-origin:0 50%;opacity:.8}' +
      '.cn-tri .es:before,.cn-tri .es:after{content:"";position:absolute;width:3px;height:3px;border-radius:50%;background:#fff;box-shadow:14px -6px 0 ' + OR2 + ',30px 5px 0 #fff,48px -4px 0 ' + OR + ',66px 3px 0 ' + OR2 + ';animation:cnTw2 .8s ease-in-out infinite alternate}' +
      '.cn-tri .es:after{top:-8px;left:8px;animation-delay:.4s}@keyframes cnTw2{to{opacity:.2}}' +
      // Etiquetas de regalo en las tarjetas de Mía Navidad
      '.cn-tag{position:absolute;right:10px;top:-2px;z-index:3;transform-origin:50% 0;animation:cnPend 3s ease-in-out infinite}.cn-tag i{display:block;width:1px;height:14px;margin:0 auto;background:' + OR + '}' +
      '.cn-tag span{display:block;background:' + BO + ';color:' + OR2 + ';font:700 8px/1 ' + TXT + ';letter-spacing:.14em;text-transform:uppercase;padding:7px 8px 6px 12px;clip-path:polygon(9px 0,100% 0,100% 100%,9px 100%,0 50%);position:relative}' +
      '.cn-tag span:before{content:"";position:absolute;left:6px;top:50%;width:3px;height:3px;margin-top:-1.5px;border-radius:50%;background:' + OR2 + '}' +
      // Destacados: brillo dorado que cruza la foto
      '.cl-dst .cl-pc .f:after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,rgba(255,236,195,.45) 50%,transparent 65%);background-size:250% 100%;background-position:120% 0;animation:cnFoto 5s ease-in-out infinite;animation-delay:var(--dd,0s);pointer-events:none}' +
      '@keyframes cnFoto{0%,70%{background-position:120% 0}100%{background-position:-120% 0}}' +
      // Opiniones: cielo con estrellas que titilan
      '.cl-op{position:relative}.cl-op:before{content:"";position:absolute;inset:0;background-image:radial-gradient(1.2px 1.2px at 12% 20%,#fff,transparent),radial-gradient(1px 1px at 30% 70%,' + OR2 + ',transparent),radial-gradient(1.4px 1.4px at 55% 15%,#fff,transparent),radial-gradient(1px 1px at 78% 60%,' + OR2 + ',transparent),radial-gradient(1.2px 1.2px at 90% 25%,#fff,transparent),radial-gradient(1px 1px at 65% 88%,#fff,transparent),radial-gradient(1px 1px at 8% 85%,' + OR2 + ',transparent);animation:cnCielo 3s ease-in-out infinite alternate;pointer-events:none}' +
      '@keyframes cnCielo{from{opacity:.35}to{opacity:1}}.cl-op>*{position:relative}' +
      // Regalo: luz cálida detrás
      '.cl-nv .in:before{content:"";position:absolute;left:50%;top:-30%;width:120%;height:90%;margin-left:-60%;background:radial-gradient(closest-side,rgba(217,183,121,.28),transparent);z-index:1}' +
      '.cl-nv .in .cn-acebo{width:30px;height:18px}' +
      // Marca gigante dorada con nieve arriba
      '.cl-wm{position:relative;background:linear-gradient(#0b0b0b,#151010)!important;padding-top:44px!important;overflow:hidden}' +
      '.cl-wm b{background:linear-gradient(100deg,#a8823f 0%,' + OR2 + ' 22%,#b88f47 40%,#fff3da 52%,#b88f47 64%,' + OR + ' 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;animation:cnOro 5s linear infinite}' +
      '.cl-wm b span{color:transparent}@keyframes cnOro{to{background-position:-220% 0}}' +
      '.cl-wm .fn{display:block;font:400 34px/1 ' + SCR + ';color:' + OR2 + ';margin-bottom:-6px;position:relative;z-index:2}' +
      // Encontrá lo tuyo: una esfera cuelga sobre la tarjeta
      '.cl-enc .st .cn-esf{right:22px;top:0;left:auto}'
    );
    // Portada
    if (hero) {
      var bok = '<div class="cn-bok">';
      for (var i = 0; i < 14; i++) { var s = 18 + Math.random() * 60; bok += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 70).toFixed(1) + '%;width:' + s.toFixed(0) + 'px;height:' + s.toFixed(0) + 'px;--t:' + (4 + Math.random() * 4).toFixed(1) + 's;--d:-' + (Math.random() * 6).toFixed(1) + 's"></i>'; }
      hero.insertAdjacentHTML('beforeend', bok + '</div>');
      // Guirnalda: rama de pino hecha de agujas, luces sobre la curva y esferas colgando
      var Wv = 400, ram = '', luces = '', esf = '', curva = function (x) { return 14 + Math.sin(x / Wv * Math.PI * 3) * 6 + 6; };
      for (var x = 0; x <= Wv; x += 2.2) {
        var y = curva(x);
        for (var k = 0; k < 3; k++) { var an = (Math.random() - .5) * 2.6, ln = 7 + Math.random() * 9, c = ['#1f3b2b', '#2a4d38', '#173024', '#33604a'][Math.floor(Math.random() * 4)];
          ram += '<path d="M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'l' + (Math.sin(an) * ln).toFixed(1) + ' ' + (Math.cos(an) * ln * (Math.random() < .5 ? 1 : -1)).toFixed(1) + '" stroke="' + c + '" stroke-width="1.3" stroke-linecap="round"/>'; }
      }
      var cols = [OR2, '#fff2d6', OR, '#ffd7a0'];
      for (var j = 0; j < 16; j++) { var lx = 12 + j * 24.5, ly = curva(lx); luces += '<i class="lz" style="left:' + (lx / Wv * 100).toFixed(2) + '%;top:' + (ly / 58 * 58 + 4).toFixed(1) + 'px;background:' + cols[j % 4] + ';color:' + cols[j % 4] + ';animation-delay:' + (j % 5 * .38).toFixed(2) + 's"></i>'; }
      [[.17, BO2, 34], [.42, '#b88f47', 52], [.66, BO, 30], [.88, '#2a4d38', 46]].forEach(function (e, n) { esf += esfera(e[1], n === 1 ? 'MM' : '', e[2]).replace('class="cn-esf"', 'class="cn-esf" style="left:' + (e[0] * 100) + '%;margin-left:-17px;animation-delay:-' + n * .8 + 's"').replace('" style="--l', ';--l'); });
      hero.insertAdjacentHTML('afterbegin', '<div class="cn-gui"><svg class="ram" viewBox="0 0 ' + Wv + ' 58" preserveAspectRatio="none">' + ram + '</svg>' + luces + esf + '</div>');
      // Trineo con renos (siluetas doradas) que cruza el cielo
      var reno = function (dx) { return '<g transform="translate(' + dx + ' 0)"><path d="M6 22c3-5 10-6 16-5l4-6 2 1-2 6c3 1 4 3 3 6l-3 0-1 7h-2l-1-6-8 0-2 6h-2l1-7c-3 0-5-1-5-2z"/><path d="M27 10l3-6M28 9l4-2M29 7l2-5M26 11l-1-6M26 9l-3-2" stroke="currentColor" stroke-width="1.2" fill="none"/></g>'; };
      var tri = '<svg viewBox="0 0 150 44" style="color:' + OR2 + ';fill:' + OR2 + '">' + reno(70) + reno(104) + '<path d="M70 22 54 26" stroke="' + OR2 + '" stroke-width=".8"/><path d="M8 18h34c4 0 8 3 10 8l2 4H14c-4 0-7-3-7-6zM6 34h52c2 0 3-1 4-3" stroke="' + OR2 + '" stroke-width="1.6" fill="none"/><path d="M8 18h34c4 0 8 3 10 8l2 4H14c-4 0-7-3-7-6z"/><circle cx="24" cy="12" r="5"/><path d="M19 16h11l-2 4h-8z"/><path d="M20 8l8-5 3 4" /></svg>';
      hero.insertAdjacentHTML('beforeend', '<div class="cn-tri">' + tri + '<span class="es"></span></div>');
      var eb = hero.querySelector('.cl-eb'); if (eb) eb.insertAdjacentHTML('beforebegin', '<span class="cn-fn">' + esc(NV.frase || 'Feliz Navidad') + '</span>');
    }
    // Nieve suave en toda la página (fija) y polvo dorado en "Encontrá lo tuyo"
    lluvia(null, 22, 'nieve', true);
    var st = w.querySelector('.cl-enc .st'); if (st) { lluvia(st, 26, 'oro'); st.insertAdjacentHTML('beforeend', esfera(BO2, 'MM', 34)); }
    // Acebo en las etiquetas de cada sección
    [].forEach.call(w.querySelectorAll('.cl-hd .cl-eb, .cl-nv .in>.cl-eb'), function (e) { if (e.textContent.trim()) e.insertAdjacentHTML('afterbegin', ACEBO); });
    // Regalo: estallido de estrellas cuando se abre
    var cj = w.querySelector('.cl-nv .cj');
    if (cj && 'MutationObserver' in window) {
      var mo = new MutationObserver(function () { if (cj.classList.contains('cl-on')) { setTimeout(function () { var r = cj.getBoundingClientRect(); estallido(r.left + r.width / 2, r.top + r.height * .46, 26); }, 500); } });
      mo.observe(cj, { attributes: true, attributeFilter: ['class'] });
    }
    // Marca: "Feliz Navidad" arriba y nieve
    var wm = w.querySelector('.cl-wm'); if (wm) { wm.insertAdjacentHTML('afterbegin', '<span class="fn">' + esc(NV.frase || 'Feliz Navidad') + '</span>'); lluvia(wm, 30, 'nieve'); }
    // Tarjetas que llegan después (destacados y Mía Navidad)
    var dec = function () {
      [].forEach.call(w.querySelectorAll('.cl-dst .cl-pc:not(.cn-ok)'), function (c, i) { c.classList.add('cn-ok'); c.querySelector('.f').style.setProperty('--dd', (i * .6) + 's'); });
      [].forEach.call(w.querySelectorAll('.cl-s2 .cl-pc:not(.cn-ok)'), function (c) { c.classList.add('cn-ok'); c.querySelector('.f').insertAdjacentHTML('beforeend', '<span class="cn-tag"><i></i><span>Navidad</span></span>'); });
    };
    dec(); if ('MutationObserver' in window) new MutationObserver(dec).observe(w, { childList: true, subtree: true });
  }

  // ======================= FICHA: "Regalo dorado" =======================
  function ficha() {
    var gal = document.querySelector('[data-store^="product-image"]');
    css('cn-ficha',
      // Cinta de satén en la esquina de la foto
      '.cn-cin{position:absolute;left:12px;top:6px;width:130px;height:130px;overflow:hidden;z-index:7;pointer-events:none;border-radius:16px 0 0 0}' +
      '.cn-cin span{position:absolute;left:-46px;top:30px;width:190px;transform:rotate(-45deg);background:linear-gradient(180deg,#a83232,' + BO + ' 55%,#5c1414);color:' + OR2 + ';text-align:center;font:700 9.5px/1 ' + TXT + ';letter-spacing:.2em;text-transform:uppercase;padding:8px 0;box-shadow:0 4px 10px rgba(0,0,0,.3);border-top:1px solid ' + OR + ';border-bottom:1px solid ' + OR + ';overflow:hidden}' +
      '.cn-cin span:after{content:"";position:absolute;top:0;bottom:0;left:-40%;width:30%;background:linear-gradient(90deg,transparent,rgba(255,230,190,.6),transparent);animation:cnBr 3.2s ease-in-out infinite}' +
      '.cn-gal .cn-esf{right:30px;top:6px}.cn-gal .cn-esf:nth-of-type(2){right:74px;animation-delay:-1.3s}' +
      // Caja de transferencia envuelta: cinta vertical y moño
      '.cl-pf .trb{position:relative;overflow:visible}.cl-pf .trb:before{content:"";position:absolute;left:56%;top:0;bottom:0;width:12px;background:linear-gradient(90deg,#5c1414,' + BO2 + ',#5c1414);opacity:.95}' +
      '.cl-pf .trb .r1,.cl-pf .trb .r2{position:relative;z-index:1}.cl-pf .trb .r1 em{position:relative;z-index:2}' +
      '.cn-moño{position:absolute;left:56%;margin-left:-24px;top:-24px;width:60px;z-index:3;animation:cnMo 3s ease-in-out infinite;transform-origin:50% 70%}.cn-moño svg{width:100%;display:block;filter:drop-shadow(0 3px 4px rgba(0,0,0,.35))}' +
      '@keyframes cnMo{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg) scale(1.04)}}' +
      // Estrellas que titilan alrededor del precio
      '.cl-pf{position:relative}' +
      // Sello con cuenta regresiva viva
      '.cl-sello{background:linear-gradient(90deg,#111,#2a1414)!important;border:1px solid rgba(217,183,121,.45)}.cl-sello b{font-variant-numeric:tabular-nums}' +
      // Botón con brillo dorado
      'body.cl .js-addtocart{position:relative;overflow:hidden}' +
      'body.cl .js-addtocart.cn-ag{background:' + BO + '!important;border-color:' + BO + '!important}'
    );
    if (gal) {
      var g = gal.querySelector('.js-swiper-product') || gal; gal.classList.add('cn-gal'); if (getComputedStyle(gal).position === 'static') gal.style.position = 'relative';
      gal.insertAdjacentHTML('beforeend', '<div class="cn-cin"><span>' + esc(NV.sello || 'Especial Navidad') + '</span></div>' + esfera(BO2, 'MM', 44) + esfera('#b88f47', '', 26));
    }
    // Polvo de estrellas doradas que cae despacio (fijo)
    lluvia(null, 18, 'oro', true);
    var pf = document.querySelector('.cl-pf');
    if (pf) {
      var trb = pf.querySelector('.trb'); if (trb) trb.insertAdjacentHTML('beforeend', '<span class="cn-moño">' + MOÑO + '</span>');
      [[4, 58], [46, 50], [88, 64], [70, 10], [96, 34]].forEach(function (p, i) { pf.insertAdjacentHTML('beforeend', '<span class="cn-tw" style="left:' + p[0] + '%;top:' + p[1] + 'px;animation-delay:' + (i * .55) + 's;width:' + (9 + i % 3 * 4) + 'px;height:' + (9 + i % 3 * 4) + 'px">' + ESTRELLA4(i % 2 ? OR2 : OR) + '</span>'); });
      // Sello: cuenta regresiva viva hasta Nochebuena
      var se = pf.querySelector('.cl-sello b');
      if (se && FIN) { var tk = function () { var r = resta(); se.textContent = 'faltan ' + r.d + 'd ' + dos(r.h) + 'h ' + dos(r.m) + 'm ' + dos(r.s) + 's'; }; tk(); setInterval(tk, 1000); }
    }
    // Botón de compra: brillo dorado y estallido de estrellas al tocarlo
    var bt = document.querySelector('.js-addtocart');
    if (bt) {
      var wrap = bt.parentElement; if (wrap) { wrap.classList.add('cn-brillo'); wrap.style.borderRadius = '0'; }
      bt.addEventListener('click', function (e) { var r = bt.getBoundingClientRect(); estallido(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2, 22); });
    }
  }

  // ======================= CARRITO: "Tu bolsa de Navidad" =======================
  function carrito() {
    var m = document.querySelector('#modal-cart'); if (!m) return;
    var pan = m.querySelector('.js-ajax-cart-panel') || m;
    css('cn-cart',
      '#modal-cart .modal-header{position:relative;padding-top:30px!important;padding-bottom:22px!important;background:linear-gradient(180deg,#2a1212,#1a1a1a)!important;border:0!important}' +
      '#modal-cart .cn-ch{display:block;font:400 30px/1 ' + SCR + ';color:' + OR2 + ';text-transform:none;letter-spacing:0;margin:0 0 4px}' +
      '#modal-cart .cn-luces{position:absolute;left:0;right:0;bottom:-2px;height:18px;pointer-events:none}' +
      '#modal-cart .cn-luces:before{content:"";position:absolute;left:-2%;right:-2%;top:-6px;height:12px;border-bottom:1px solid rgba(217,183,121,.5);border-radius:0 0 50% 50%/0 0 100% 100%}' +
      '#modal-cart .cn-luces i{position:absolute;top:5px;width:5px;height:8px;margin-left:-2.5px;border-radius:50% 50% 45% 45%;animation:cnLz2 1.7s ease-in-out infinite}@keyframes cnLz2{0%,100%{opacity:1;box-shadow:0 0 8px 2px currentColor}50%{opacity:.3;box-shadow:none}}' +
      // Producto envuelto: cinta cruzada sobre la foto y moño
      '#modal-cart .cart-item-image-container{position:relative}' +
      '#modal-cart .cn-env{position:absolute;inset:0;pointer-events:none;border-radius:8px;overflow:visible}' +
      '#modal-cart .cn-env:before,#modal-cart .cn-env:after{content:"";position:absolute;background:linear-gradient(90deg,#5c1414,' + BO2 + ',#5c1414);box-shadow:0 0 0 1px rgba(217,183,121,.6)}' +
      '#modal-cart .cn-env:before{left:50%;top:0;bottom:0;width:9px;margin-left:-4.5px;transform:scaleY(0);transform-origin:50% 0;transition:transform .7s cubic-bezier(.6,0,.2,1) .3s}' +
      '#modal-cart .cn-env:after{top:50%;left:0;right:0;height:9px;margin-top:-4.5px;background:linear-gradient(180deg,#5c1414,' + BO2 + ',#5c1414);transform:scaleX(0);transform-origin:0 50%;transition:transform .7s cubic-bezier(.6,0,.2,1) .55s}' +
      '#modal-cart .cn-env .mo{position:absolute;left:50%;top:50%;width:46px;margin:-24px 0 0 -23px;transform:scale(0) rotate(-40deg);transition:transform .6s cubic-bezier(.3,1.6,.5,1) 1.15s}.cn-env .mo svg{width:100%;display:block}' +
      '#modal-cart.cn-abierto .cn-env:before{transform:scaleY(1)}#modal-cart.cn-abierto .cn-env:after{transform:scaleX(1)}#modal-cart.cn-abierto .cn-env .mo{transform:none}' +
      // Barra de envío gratis: cinta a rayas que avanza y trineo como marcador
      '#modal-cart .nvx-cg-b i{background:repeating-linear-gradient(-45deg,' + BO2 + ' 0 7px,#f3e6d4 7px 14px)!important;background-size:20px 20px!important;animation:cnRay 1s linear infinite}@keyframes cnRay{to{background-position:20px 0}}' +
      '#modal-cart .nvx-cg-b em{background:transparent!important;box-shadow:none!important;font-size:0!important;width:30px!important;height:22px!important}' +
      '#modal-cart .nvx-cg-b em:before{content:"";display:block;width:30px;height:22px;background:url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 22"><rect x="3" y="7" width="24" height="14" rx="2" fill="' + BO + '"/><rect x="1" y="4" width="28" height="5" rx="1.5" fill="' + BO2 + '"/><rect x="13" y="4" width="4" height="17" fill="' + OR + '"/><path d="M15 4c-3-4-8-4-8-1s5 1 8 1zm0 0c3-4 8-4 8-1s-5 1-8 1z" fill="none" stroke="' + OR + '" stroke-width="1.6"/></svg>') + '") center/contain no-repeat;animation:cnSalto 1.2s ease-in-out infinite}' +
      '@keyframes cnSalto{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px) rotate(-6deg)}}' +
      // Cuenta regresiva arriba del total
      '#modal-cart .cn-cc{display:flex;align-items:center;justify-content:center;gap:8px;margin:10px 0 4px;padding:10px 12px;border-radius:12px;background:linear-gradient(90deg,#2a1212,#1f1a14);border:1px solid rgba(217,183,121,.35);color:' + OR2 + ';font:600 11.5px/1.2 ' + TXT + '}' +
      '#modal-cart .cn-cc b{font-variant-numeric:tabular-nums;color:#fff}#modal-cart .cn-cc svg{width:13px;height:13px;animation:cnGiro2 5s linear infinite}@keyframes cnGiro2{to{transform:rotate(360deg)}}' +
      // Total con brillo dorado y pago online con cinta dorada
      '#modal-cart .js-cart-total{background:linear-gradient(100deg,#fff 0%,#fff 40%,' + OR2 + ' 50%,#fff 60%,#fff 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;animation:cnOro2 3.5s linear infinite}@keyframes cnOro2{from{background-position:120% 0}to{background-position:-130% 0}}' +
      '#modal-cart .nvx-hg-pg a.on{position:relative;overflow:hidden;box-shadow:inset 0 3px 0 ' + OR + '}' +
      '#modal-cart .nvx-hg-pg a.on:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:35%;background:linear-gradient(105deg,transparent,rgba(217,183,121,.35),transparent);transform:skewX(-18deg);animation:cnBr 3.4s ease-in-out infinite}' +
      '#modal-cart .nvx-cg-sg small:before{content:"✦ ";color:' + OR + '}'
    );
    var hd = m.querySelector('.modal-header .text-center') || m.querySelector('.modal-header');
    if (hd && !m.querySelector('.cn-ch')) hd.insertAdjacentHTML('afterbegin', '<span class="cn-ch">' + esc(NV.frase || 'Feliz Navidad') + '</span>');
    var mh = m.querySelector('.modal-header');
    if (mh && !m.querySelector('.cn-luces')) { var cols = [OR2, BO2, '#fff2d6', OR], l = ''; for (var i = 0; i < 18; i++) l += '<i style="left:' + (3 + i * 5.6).toFixed(1) + '%;background:' + cols[i % 4] + ';color:' + cols[i % 4] + ';animation-delay:' + (i % 4 * .4) + 's"></i>'; mh.insertAdjacentHTML('beforeend', '<div class="cn-luces">' + l + '</div>'); }
    var envolver = function () {
      [].forEach.call(m.querySelectorAll('.cart-item-image-container:not(.cn-ok)'), function (c) { c.classList.add('cn-ok'); c.insertAdjacentHTML('beforeend', '<span class="cn-env"><span class="mo">' + MOÑO + '</span></span>'); });
      var tc = m.querySelector('.js-cart-total-container');
      if (tc && FIN && !m.querySelector('.cn-cc')) { tc.insertAdjacentHTML('beforebegin', '<div class="cn-cc">' + ESTRELLA4(OR) + '<span>Faltan <b class="cn-ccv"></b> para Nochebuena</span></div>'); }
    };
    var tic = function () { var v = m.querySelector('.cn-ccv'); if (v) { var r = resta(); v.textContent = r.d + 'd ' + dos(r.h) + 'h ' + dos(r.m) + 'm ' + dos(r.s) + 's'; } };
    setInterval(tic, 1000);
    // Nieve dentro del carrito (solo cuando está abierto)
    var nev = false;
    var abierto = function () {
      var on = m.classList.contains('modal-show') || m.classList.contains('show') || (m.offsetParent !== null && getComputedStyle(m).visibility !== 'hidden' && m.getBoundingClientRect().left < innerWidth - 10);
      envolver(); tic();
      if (on) { if (!nev) { nev = true; var box = document.createElement('div'); box.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:30;overflow:hidden'; pan.style.position = pan.style.position || 'relative'; (m.querySelector('.modal-content') || pan).appendChild(box); lluvia(box, 34, 'nieve'); }
        setTimeout(function () { m.classList.add('cn-abierto'); }, 250); }
      else m.classList.remove('cn-abierto');
    };
    if ('MutationObserver' in window) new MutationObserver(function () { clearTimeout(abierto.t); abierto.t = setTimeout(abierto, 60); }).observe(m, { attributes: true, attributeFilter: ['class', 'style'], childList: true, subtree: true });
    envolver();
  }

  // ---------- Pie de la tienda: noche navideña (sigue a la marca dorada) ----------
  var pie = function () {
    var ft = document.querySelector('[data-store="footer"]'); if (!ft || ft.classList.contains('cn-pie')) return;
    ft.classList.add('cn-pie');
    var luz = '', cols = [OR, BO2, '#fff3da', '#2f5a3c'];
    for (var i = 0; i < 22; i++) luz += '<i style="background:' + cols[i % 4] + ';color:' + cols[i % 4] + ';animation-delay:' + (i % 5 * .35).toFixed(2) + 's"></i>';
    css('cl-nav-pie',
      'footer.cn-pie{position:relative;background:linear-gradient(#151010,#0b0b0b 55%,#120c0c)!important;color:#e9dcc6!important;padding-top:58px!important;overflow:hidden;border:0!important}' +
      'footer.cn-pie>*{position:relative;z-index:2}footer.cn-pie>.cn-lluvia{position:absolute;inset:0;z-index:1;pointer-events:none}' +
      '.cn-pie .cn-pl{position:absolute;left:0;right:0;top:0;height:26px;display:flex;justify-content:space-around;align-items:flex-start;z-index:3}' +
      '.cn-pie .cn-pl:before{content:"";position:absolute;left:-2%;right:-2%;top:-14px;height:24px;border-bottom:1.5px solid #2c3b2f;border-radius:0 0 50% 50%/0 0 100% 100%}' +
      '.cn-pie .cn-pl i{width:7px;height:11px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;margin-top:9px;box-shadow:0 0 9px 2px currentColor;animation:cnPl 1.8s ease-in-out infinite alternate}' +
      '.cn-pie .cn-pl i:nth-child(odd){margin-top:5px}@keyframes cnPl{from{opacity:.35;box-shadow:0 0 3px currentColor}to{opacity:1}}' +
      '.cn-pie .cn-pt{text-align:center;margin:0 0 22px}.cn-pie .cn-pt span{display:block;font:400 32px/1 ' + SCR + ';color:' + OR2 + '}' +
      '.cn-pie .cn-pt small{display:inline-flex;align-items:center;gap:8px;margin-top:8px;font:600 10px/1 ' + TXT + ';letter-spacing:.24em;text-transform:uppercase;color:' + OR + '}.cn-pie .cn-pt .cn-acebo{width:24px;height:14px}' +
      '.cn-pie .social-icon{display:inline-flex!important;align-items:center;justify-content:center;width:42px;height:42px;margin:0 6px;border-radius:50%;border:1px solid rgba(217,183,121,.5);background:rgba(217,183,121,.08)}' +
      '.cn-pie .social-icon svg,.cn-pie .js-accordion-toggle-mobile svg{fill:' + OR + '!important;color:' + OR + '!important}' +
      '.cn-pie .js-accordion-container{border-top:1px solid rgba(217,183,121,.22);padding-top:16px;margin-bottom:0!important}.cn-pie .js-accordion-container+.js-accordion-container{border-bottom:1px solid rgba(217,183,121,.22);margin-bottom:28px!important}' +
      '.cn-pie .subtitle{color:' + OR2 + '!important;font:700 12px/1.2 ' + TXT + '!important;letter-spacing:.2em}' +
      '.cn-pie .footer-menu-link,.cn-pie .contact-link{color:#d8cbb4!important}' +
      '.cn-pie .footer-payments-shipping-logos{background:#f6efe3;border-radius:18px;padding:16px 10px 10px;margin:0 4px 28px!important;box-shadow:0 0 0 1px rgba(217,183,121,.6),0 10px 30px rgba(0,0,0,.35)}' +
      '.cn-pie .footer-legal{background:transparent!important;color:#bfb29c!important;border-top:1px solid rgba(217,183,121,.18);padding-top:20px}.cn-pie .footer-legal a{color:' + OR + '!important}' +
      '.cn-pie .powered-by-logo svg,.cn-pie .powered-by-logo svg *{fill:#bfb29c!important}' +
      '.cn-pie .nvx-fm{background:transparent!important;border-top:1px solid rgba(217,183,121,.18)!important}.cn-pie .nvx-fm *{color:#e9dcc6!important}.cn-pie .nvx-fm b{color:' + OR2 + '!important;background:none!important;-webkit-text-fill-color:' + OR2 + '!important}' +
      '.cl-wm+footer.cn-pie,.cl-wm~footer.cn-pie{margin-top:0!important}'
    );
    ft.insertAdjacentHTML('afterbegin', '<div class="cn-pl" aria-hidden="true">' + luz + '</div><div class="cn-pt"><span>Felices Fiestas</span><small>' + ACEBO + esc(C.marca || 'Moda Mía') + ACEBO + '</small></div>');
    lluvia(ft, 26, 'nieve');
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pie); else pie();
  setTimeout(pie, 1500);
})();
