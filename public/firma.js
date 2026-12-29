/* Nevux · Firma del pie: "Creado y desarrollado por NEVUX" pegada al final del footer.
   Sirve en tiendas (la carga nevux.js) y en sitios web: <script src="https://nevux.ar/firma.js" defer></script>
   Opcional en el script: data-texto="Diseño y desarrollo" data-tema="oscuro|claro" data-ref="id-del-cliente" */
(function () {
  if (window.__nvxFirma) return; window.__nvxFirma = 1;
  var S = document.currentScript || document.querySelector('script[src*="nevux.ar/firma.js"]') || {};
  var ds = (S && S.dataset) || {}, O = window.NEVUX_FIRMA || {};
  var TEXTO = O.texto || ds.texto || 'Creado y desarrollado por', REF = O.ref || ds.ref || location.hostname.replace(/^www\./, '');

  function luz(c) { var m = (c || '').match(/\d+(\.\d+)?/g); if (!m || m.length < 3) return 1; if (m.length > 3 && +m[3] === 0) return -1; return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255; }
  function fondoDe(el) { while (el && el !== document.documentElement) { var l = luz(getComputedStyle(el).backgroundColor); if (l >= 0) return l; el = el.parentElement; } return luz(getComputedStyle(document.body).backgroundColor) < 0 ? 1 : luz(getComputedStyle(document.body).backgroundColor); }

  function poner() {
    if (document.querySelector('.nvx-fm')) return true;
    var fs = document.querySelectorAll('footer, [data-store="footer"]'), pie = fs[fs.length - 1];
    var host = pie || document.body; if (!host) return false;
    var tema = O.tema || ds.tema || (fondoDe(host) < 0.5 ? 'oscuro' : 'claro');
    if (!document.getElementById('nvx-fm-css')) {
      var st = document.createElement('style'); st.id = 'nvx-fm-css';
      st.textContent =
        '.nvx-fm{--t:#fff;--m:rgba(255,255,255,.55);--l:rgba(255,255,255,.1);--b:#0f1115;position:relative;clear:both;display:block;width:100%;margin:0;padding:0;border-top:1px solid var(--l);background:var(--b)!important;font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:center;box-sizing:border-box}' +
        '.nvx-fm.cl{--t:#0f1115;--m:rgba(15,17,21,.55);--l:rgba(15,17,21,.1);--b:rgba(15,17,21,.03)}' +
        '.nvx-fm:before{content:"";position:absolute;left:50%;top:-1px;width:min(320px,70%);height:1px;transform:translateX(-50%);background:linear-gradient(90deg,transparent,#34d399,#38bdf8,#fbbf24,transparent);background-size:200% 100%;animation:nvxFmL 6s linear infinite}' +
        '.nvx-fm a.nvx-fm-a{display:inline-flex;align-items:center;gap:11px;padding:16px 18px calc(16px + env(safe-area-inset-bottom));color:var(--t)!important;text-decoration:none!important;-webkit-tap-highlight-color:transparent}' +
        '.nvx-fm .nvx-fm-i{position:relative;width:30px;height:30px;flex:none;border-radius:50%;display:grid;place-items:center}' +
        '.nvx-fm .nvx-fm-i:before{content:"";position:absolute;inset:-2px;border-radius:50%;background:conic-gradient(from 0deg,#34d399,#38bdf8,#fbbf24,#34d399);animation:nvxFmG 5s linear infinite}' +
        '.nvx-fm .nvx-fm-i img{position:relative;width:30px!important;height:30px!important;max-width:none!important;display:block;border-radius:50%;margin:0!important}' +
        '.nvx-fm .nvx-fm-x{display:flex;flex-direction:column;align-items:flex-start;line-height:1;text-align:left}' +
        '.nvx-fm small{display:block;font-size:9.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--m);margin:0 0 4px}' +
        '.nvx-fm b{display:block;font-size:17px;font-weight:900;letter-spacing:.02em;background:linear-gradient(90deg,var(--t) 0%,var(--t) 35%,#34d399 45%,#38bdf8 55%,var(--t) 65%,var(--t) 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:nvxFmB 4.5s ease-in-out infinite}' +
        '.nvx-fm .nvx-fm-f{margin-left:4px;width:26px;height:26px;border-radius:50%;border:1px solid var(--l);display:grid;place-items:center;color:var(--m);font-size:13px;transition:transform .3s,background .3s,color .3s,border-color .3s}' +
        '.nvx-fm a:hover .nvx-fm-f{transform:translateX(3px);background:#34d399;border-color:#34d399;color:#0f1115}' +
        '@keyframes nvxFmG{to{transform:rotate(360deg)}}@keyframes nvxFmB{0%,20%{background-position:100% 0}60%,100%{background-position:0 0}}@keyframes nvxFmL{to{background-position:-200% 0}}' +
        '@media(prefers-reduced-motion:reduce){.nvx-fm *,.nvx-fm:before{animation:none!important}}';
      document.head.appendChild(st);
    }
    var d = document.createElement('div'); d.className = 'nvx-fm'; // mismo color en todas las tiendas, sin importar el pie
    d.innerHTML = '<a class="nvx-fm-a" href="https://nevux.ar/?ref=' + encodeURIComponent(REF) + '" target="_blank" rel="noopener" aria-label="' + TEXTO + ' · Nevux">' +
      '<span class="nvx-fm-i"><img src="data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22nvxFmN%22%20x1%3D%2213.5%22%20y1%3D%2211.5%22%20x2%3D%2228.5%22%20y2%3D%2230.5%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%2F%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.9%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Ccircle%20cx%3D%2220%22%20cy%3D%2220%22%20r%3D%2220%22%20fill%3D%22%230b0c0f%22%2F%3E%3Crect%20x%3D%2213.5%22%20y%3D%2211.5%22%20width%3D%223.5%22%20height%3D%2217%22%20fill%3D%22%23fff%22%2F%3E%3Crect%20x%3D%2223%22%20y%3D%2211.5%22%20width%3D%223.5%22%20height%3D%229%22%20fill%3D%22%23fff%22%2F%3E%3Cpolygon%20points%3D%2213.5%2C11.5%2017%2C11.5%2028.5%2C30.5%2025%2C30.5%22%20fill%3D%22url%28%23nvxFmN%29%22%2F%3E%3C%2Fsvg%3E" alt="" width="30" height="30"></span>' +
      '<span class="nvx-fm-x"><small>' + TEXTO + '</small><b>NEVUX</b></span><span class="nvx-fm-f" aria-hidden="true">→</span></a>';
    host.appendChild(d);
    // Pegada a los bordes del pie aunque tenga padding (sitios web con py-12, px-5, etc.)
    if (pie) { var cs = getComputedStyle(pie), pb = parseFloat(cs.paddingBottom) || 0, pl = parseFloat(cs.paddingLeft) || 0, pr = parseFloat(cs.paddingRight) || 0;
      if (pb || pl || pr) { d.style.width = 'auto'; d.style.marginLeft = -pl + 'px'; d.style.marginRight = -pr + 'px'; d.style.marginBottom = -pb + 'px'; if (pb) d.style.marginTop = Math.min(pb, 32) + 'px'; } }
    // Si la página tiene barras fijas abajo (agregar al carrito, cookies), deja lugar para que la firma no quede tapada
    function lugar() {
      var h = 0; [].forEach.call(document.body.querySelectorAll('*'), function (e) {
        if (e.closest('.nvx-fm')) return; var cs = getComputedStyle(e); if (cs.position !== 'fixed' && cs.position !== 'sticky') return;
        var r = e.getBoundingClientRect(); if (r.width < innerWidth * 0.6 || r.height > innerHeight * 0.4 || r.height < 20 || r.bottom < innerHeight - 30 || r.top > innerHeight || cs.visibility === 'hidden' || +cs.opacity === 0) return;
        h = Math.max(h, innerHeight - r.top);
      });
      d.style.paddingBottom = h ? (h + 6) + 'px' : '';
    }
    var t; addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(lugar, 250); }, { passive: true }); setTimeout(lugar, 1200);
    return true;
  }
  function arrancar() { if (poner()) return; var k = 0, iv = setInterval(function () { if (poner() || ++k > 20) clearInterval(iv); }, 400); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar); else arrancar();
})();
