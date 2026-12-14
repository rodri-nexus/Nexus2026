/* Nevux · Intro de perfumería (pantalla completa, un mundo por perfume).
   Lee NEVUX_CFG.intro = { marca, perfumes:[{ url, nombre, marca, linea, notas:{salida,corazon,fondo}, color, color2, fondo, fondoMovil, frasco }] }.
   El precio sale de la ficha real de cada producto en Tiendanube. Solo en la home. */
(function () {
  var CFG = window.NEVUX_CFG || {}, I = CFG.intro;
  if (!I || !I.perfumes || !I.perfumes.length || window.__nvxIntro) return;
  var LS = window.LS || {}, TPL = LS.template || (document.body.className.match(/template-(\w+)/) || [])[1];
  if (TPL !== 'home') return;
  window.__nvxIntro = 1;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var plata = function (n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  var P = I.perfumes, N = P.length, cur = 0, timer = null, DUR = I.duracion || 5600;
  var SER = '"Cormorant Garamond",Georgia,serif', SAN = 'Inter,system-ui,sans-serif';
  if (!document.getElementById('nvx-intro-f')) { var lk = document.createElement('link'); lk.id = 'nvx-intro-f'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@400;500;600&display=swap'; document.head.appendChild(lk); }

  var css = '' +
    '.sf-in{position:relative;height:calc(100svh - var(--sf-h,64px));min-height:560px;overflow:hidden;background:#0b0907;color:#fff;font-family:' + SAN + ';isolation:isolate}' +
    '.sf-in *{box-sizing:border-box}' +
    '.sf-bg{position:absolute;inset:-4%;background-size:cover;background-position:center;opacity:0;transform:scale(1.08);transition:opacity 1.1s ease,transform 7s ease-out;z-index:0}' +
    '.sf-bg.on{opacity:1;transform:scale(1)}' +
    '.sf-bg:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.62) 0%,rgba(0,0,0,.25) 38%,rgba(0,0,0,0) 60%,rgba(0,0,0,.35) 100%),linear-gradient(0deg,rgba(0,0,0,.55),rgba(0,0,0,0) 35%)}' +
    '.sf-luz{position:absolute;inset:0;z-index:6;pointer-events:none;opacity:0;background:radial-gradient(circle at 55% 50%,rgba(255,250,235,.95),rgba(255,240,210,.55) 30%,rgba(255,235,200,0) 70%);mix-blend-mode:screen}' +
    '.sf-luz.go{animation:sfLuz .8s ease}@keyframes sfLuz{0%{opacity:0}35%{opacity:.3}100%{opacity:0}}' +
    '.sf-cv{position:absolute;inset:0;z-index:2;pointer-events:none}' +
    '.sf-wm{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:1;font:500 clamp(90px,19vw,300px)/.8 ' + SER + ';letter-spacing:-.02em;white-space:nowrap;color:transparent;-webkit-text-stroke:1px rgba(255,255,255,.16);pointer-events:none;transition:opacity .6s}' +
    '.sf-fr{position:absolute;left:52%;top:52%;z-index:3;width:min(30vw,400px);height:min(64svh,600px);transform:translate(-50%,-50%);pointer-events:none}' +
    '.sf-fr img{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 30px 40px rgba(0,0,0,.55));opacity:0;transform:translateY(-14px) scale(.97);transition:opacity .3s ease,transform .3s ease}' +
    '.sf-fr img.on{opacity:1;transform:none;transition:opacity .6s ease .3s,transform 1s cubic-bezier(.2,.8,.2,1) .3s;animation:sfFlota 6s ease-in-out 1.4s infinite}.sf-fr img:not(.on){animation:none}' +
    '@keyframes sfFlota{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}' +
    '.sf-fr:after{content:"";position:absolute;left:18%;right:18%;bottom:-14px;height:26px;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.6),transparent)}' +
    '.sf-tx{position:absolute;left:clamp(20px,6vw,90px);top:50%;transform:translateY(-50%);z-index:5;width:min(40vw,520px)}' +
    '.sf-tx>*{opacity:0;transform:translateY(10px);transition:opacity .25s ease,transform .25s ease}.sf-tx.on>*{transition:opacity .6s ease .25s,transform .8s cubic-bezier(.2,.8,.2,1) .25s}' +
    '.sf-tx.on>*{opacity:1;transform:none}' +
    '.sf-tx.on>*:nth-child(2){transition-delay:.33s}.sf-tx.on>*:nth-child(3){transition-delay:.41s}.sf-tx.on>*:nth-child(4){transition-delay:.49s}.sf-tx.on>*:nth-child(5){transition-delay:.57s}' +
    '.sf-ey{font:600 11px/1.3 ' + SAN + ';letter-spacing:.24em;text-transform:uppercase;color:var(--sf-c2,#e7c98d)}' +
    '.sf-h{margin:14px 0 8px;font:500 clamp(46px,6.2vw,96px)/.92 ' + SER + ';letter-spacing:-.01em;color:#fff}' +
    '.sf-l{margin:0 0 18px;font:italic 400 clamp(18px,1.7vw,24px)/1.3 ' + SER + ';color:rgba(255,255,255,.82)}' +
    '.sf-no{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;margin:0 0 26px;font:400 13px/1.45 ' + SAN + ';color:rgba(255,255,255,.78)}' +
    '.sf-no b{font-weight:600;font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--sf-c2,#e7c98d);padding-top:2px}' +
    '.sf-cta{display:flex;align-items:center;gap:14px;flex-wrap:wrap}' +
    '.sf-bt{display:inline-flex;align-items:center;gap:12px;height:52px;padding:0 10px 0 24px;border-radius:99px;background:#fff;color:#111!important;font:600 14px/1 ' + SAN + ';text-decoration:none!important;box-shadow:0 10px 30px rgba(0,0,0,.35);transition:transform .25s}' +
    '.sf-bt:hover{transform:translateY(-2px)}.sf-bt span{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#111;color:#fff;font-size:16px}' +
    '.sf-pr{font:600 13px/1 ' + SAN + ';color:#111;opacity:.65}' +
    '.sf-ml{display:inline-flex;align-items:center;height:30px;padding:0 14px;border:1px solid rgba(255,255,255,.4);border-radius:99px;font:500 12px/1 ' + SAN + ';color:#fff}' +
    '.sf-ls{position:absolute;right:clamp(14px,2.4vw,36px);top:50%;transform:translateY(-50%);z-index:5;display:flex;flex-direction:column;gap:8px;width:210px}' +
    '.sf-it{display:flex;align-items:center;gap:10px;padding:7px 12px 7px 7px;border-radius:14px;background:rgba(10,8,6,.35);border:1px solid rgba(255,255,255,.12);color:#fff;text-align:left;cursor:pointer;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:background .3s,border-color .3s,transform .3s;font-family:' + SAN + '}' +
    '.sf-it img{width:34px;height:40px;object-fit:contain;flex:none}' +
    '.sf-it i{font-style:normal;display:block;font:500 12px/1.2 ' + SAN + '}.sf-it small{display:block;font:400 11px/1.2 ' + SAN + ';opacity:.7;margin-top:2px}' +
    '.sf-it.on{background:rgba(255,255,255,.16);border-color:var(--sf-c2,#e7c98d);transform:translateX(-6px)}' +
    '.sf-bar{position:absolute;left:0;bottom:0;height:3px;width:100%;z-index:7;background:rgba(255,255,255,.12)}.sf-bar i{display:block;height:100%;width:0;background:var(--sf-c2,#e7c98d)}' +
    '.sf-bar i.go{animation:sfBar linear forwards}@keyframes sfBar{to{width:100%}}' +
    '.sf-nx{position:absolute;left:clamp(20px,6vw,90px);bottom:28px;z-index:5;display:flex;align-items:center;gap:14px;font:500 12px/1 ' + SAN + ';letter-spacing:.2em;color:rgba(255,255,255,.7)}' +
    '.sf-nx button{width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;cursor:pointer;font-size:16px}' +
    '@media (max-width:767px){' +
      '.sf-in{height:calc(100svh - var(--sf-h,56px));min-height:600px}' +
      '.sf-bg:after{background:linear-gradient(0deg,rgba(0,0,0,.85) 0%,rgba(0,0,0,.45) 42%,rgba(0,0,0,0) 62%),linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,0) 18%)}' +
      '.sf-wm{top:30%;font-size:38vw}' +
      '.sf-fr{left:50%;top:30%;width:62vw;height:38svh}' +
      '.sf-tx{left:20px;right:20px;top:auto;bottom:96px;transform:none;width:auto}' +
      '.sf-h{font-size:clamp(40px,12vw,56px);margin:8px 0 4px}.sf-l{font-size:17px;margin-bottom:12px}' +
      '.sf-no{font-size:12px;margin-bottom:16px;gap:3px 10px}' +
      '.sf-bt{height:48px}' +
      '.sf-ls{top:auto;bottom:14px;right:0;left:0;transform:none;width:auto;flex-direction:row;overflow-x:auto;padding:0 20px;gap:8px;scrollbar-width:none}.sf-ls::-webkit-scrollbar{display:none}' +
      '.sf-it{flex:none;padding:5px;border-radius:12px}.sf-it div{display:none}.sf-it img{width:40px;height:46px}.sf-it.on{transform:translateY(-4px)}' +
      '.sf-nx{display:none}' +
    '}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var sec = document.createElement('section'); sec.className = 'sf-in'; sec.setAttribute('aria-label', 'Perfumes destacados');
  var h = '';
  P.forEach(function (p, i) { h += '<div class="sf-bg" data-i="' + i + '"></div>'; });
  h += '<canvas class="sf-cv"></canvas><div class="sf-wm"></div><div class="sf-fr">';
  P.forEach(function (p, i) { h += '<img data-i="' + i + '" alt="' + esc(p.nombre) + '" src="' + esc(p.frasco) + '"' + (i ? '' : '') + '>'; });
  h += '</div><div class="sf-tx"></div><div class="sf-ls">';
  P.forEach(function (p, i) { h += '<button class="sf-it" data-i="' + i + '" aria-label="' + esc(p.nombre) + '"><img src="' + esc(p.frasco) + '" alt=""><div><i>' + esc(p.corto || p.nombre) + '</i><small class="sf-p' + i + '">&nbsp;</small></div></button>'; });
  h += '</div><div class="sf-nx"><button class="sf-prev" aria-label="Anterior">←</button><span class="sf-num"></span><button class="sf-next" aria-label="Siguiente">→</button></div><div class="sf-luz"></div><div class="sf-bar"><i></i></div>';
  sec.innerHTML = h;
  var bgs = sec.querySelectorAll('.sf-bg'), frs = sec.querySelectorAll('.sf-fr img'), its = sec.querySelectorAll('.sf-it');
  var tx = sec.querySelector('.sf-tx'), wm = sec.querySelector('.sf-wm'), luz = sec.querySelector('.sf-luz'), bar = sec.querySelector('.sf-bar i'), num = sec.querySelector('.sf-num');
  var movil = function () { return innerWidth < 768; };
  var fondo = function (i) {
    var p = P[i], b = bgs[i], img = movil() ? (p.fondoMovil || p.fondo) : (p.fondo || p.fondoMovil);
    b.style.background = img ? 'url("' + img + '") center/cover no-repeat, ' + p.color : 'radial-gradient(120% 90% at 60% 45%,' + (p.color2 || p.color) + ' 0%,' + p.color + ' 45%,#070605 100%)';
  };
  var precios = [];
  P.forEach(function (p, i) {
    fetch(p.url, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var m = t.match(/"price_number":\s*([\d.]+)/); if (!m) return; precios[i] = +m[1];
      var e = sec.querySelector('.sf-p' + i); if (e) e.textContent = plata(precios[i]);
      if (i === cur) pintar(cur);
    }).catch(function () {});
  });
  var pintar = function (i) {
    var p = P[i], n = p.notas || {}, pr = precios[i];
    var fila = function (k, v) { return v && v.length ? '<b>' + k + '</b><span>' + esc(v.slice(0, 4).join(' · ')) + '</span>' : ''; };
    tx.innerHTML = '<div class="sf-ey">' + esc([p.marca, p.genero, '100 ml'].filter(Boolean).join(' · ')) + '</div>' +
      '<h2 class="sf-h">' + esc(p.nombre) + '</h2>' + (p.linea ? '<p class="sf-l">' + esc(p.linea) + '</p>' : '') +
      '<div class="sf-no">' + fila('Salida', n.salida) + fila('Corazón', n.corazon) + fila('Fondo', n.fondo) + '</div>' +
      '<div class="sf-cta"><a class="sf-bt" href="' + esc(p.url) + '">' + (pr ? 'Comprar · ' + plata(pr) : 'Ver el perfume') + '<span>→</span></a><span class="sf-ml">100 ml</span></div>';
  };
  var ir = function (i, primero) {
    i = (i + N) % N; var p = P[i];
    sec.style.setProperty('--sf-c2', p.acento || '#e7c98d');
    if (!primero && !reduce) { luz.classList.remove('go'); void luz.offsetWidth; luz.classList.add('go'); }
    fondo(i); if (i + 1 < N) fondo((i + 1) % N);
    bgs.forEach(function (b, k) { b.classList.toggle('on', k === i); });
    frs.forEach(function (f, k) { f.classList.toggle('on', k === i); });
    its.forEach(function (f, k) { f.classList.toggle('on', k === i); });
    wm.style.opacity = 0; setTimeout(function () { wm.textContent = p.corto || p.nombre; wm.style.opacity = 1; }, 300);
    tx.classList.remove('on'); setTimeout(function () { pintar(i); void tx.offsetWidth; tx.classList.add('on'); }, primero ? 50 : 380);
    num.textContent = ('0' + (i + 1)).slice(-2) + ' / ' + ('0' + N).slice(-2);
    var it = its[i]; if (it && movil()) { var ls = it.parentNode; ls.scrollTo({ left: it.offsetLeft - ls.clientWidth / 2 + it.clientWidth / 2, behavior: 'smooth' }); }
    cur = i; color = p.particulas || p.acento || '#e7c98d';
    bar.classList.remove('go'); void bar.offsetWidth; bar.style.animationDuration = DUR + 'ms'; bar.classList.add('go');
    clearTimeout(timer); timer = setTimeout(function () { ir(cur + 1); }, DUR);
  };
  its.forEach(function (b) { b.addEventListener('click', function () { ir(+b.dataset.i); }); });
  sec.querySelector('.sf-prev').addEventListener('click', function () { ir(cur - 1); });
  sec.querySelector('.sf-next').addEventListener('click', function () { ir(cur + 1); });
  var x0 = null;
  sec.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  sec.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50 && !e.target.closest('.sf-ls')) ir(cur + (dx < 0 ? 1 : -1)); x0 = null; });

  // Partículas (polvo de luz del color del perfume) que suben despacio
  var cv = sec.querySelector('.sf-cv'), cx = cv.getContext('2d'), W, H, color = '#e7c98d', pts = [], vis = true;
  var med = function () { var d = Math.min(2, devicePixelRatio || 1); W = sec.clientWidth; H = sec.clientHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); };
  if (!reduce) {
    for (var k = 0; k < 46; k++) pts.push({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 1.8, v: .0006 + Math.random() * .0012, o: Math.random() * 6 });
    (function loop(t) {
      requestAnimationFrame(loop); if (!vis || document.hidden || !W) return;
      cx.clearRect(0, 0, W, H); cx.fillStyle = color;
      pts.forEach(function (p) { p.y -= p.v; if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); } cx.globalAlpha = .25 + .55 * Math.abs(Math.sin(t / 900 + p.o)); cx.beginPath(); cx.arc(p.x * W + Math.sin(t / 2000 + p.o) * 14, p.y * H, p.r, 0, 6.283); cx.fill(); });
    })(0);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(sec);
  }
  // Parallax suave del frasco con el mouse
  if (!reduce && matchMedia('(hover:hover)').matches) sec.addEventListener('mousemove', function (e) {
    var r = sec.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
    sec.querySelector('.sf-fr').style.transform = 'translate(calc(-50% + ' + (dx * 18).toFixed(1) + 'px),calc(-50% + ' + (dy * 12).toFixed(1) + 'px))';
    bgs[cur].style.translate = (dx * -14).toFixed(1) + 'px ' + (dy * -10).toFixed(1) + 'px';
  });

  var montar = function () {
    var head = document.querySelector('[data-store="head"]');
    if (head) sec.style.setProperty('--sf-h', head.offsetHeight + 'px');
    var ref = document.querySelector('section[data-store^="home-"]') || (head && head.nextElementSibling);
    (I.ocultar || ['[data-store="home-slider"]']).forEach(function (s) { document.querySelectorAll(s).forEach(function (e) { e.style.display = 'none'; }); });
    if (ref && ref.parentNode) ref.parentNode.insertBefore(sec, ref); else document.body.insertBefore(sec, document.body.firstChild);
    med(); addEventListener('resize', function () { med(); fondo(cur); });
    ir(0, true);
    // precarga de fondos
    P.forEach(function (p) { var u = movil() ? (p.fondoMovil || p.fondo) : (p.fondo || p.fondoMovil); if (u) { var im = new Image(); im.src = u; } });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
