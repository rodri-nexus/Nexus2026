import { CLIENTES } from "@/lib/clientes";
import { estadoCobro } from "@/lib/cobros";

// Línea de instalación de cada tienda: https://nevux.ar/c/<cliente>.js
// Se arma en el momento según el estado de cobro del cliente. Si está al día carga el motor con su
// configuración; si no, devuelve un script vacío y Nevux no aparece en la tienda.
export const dynamic = "force-dynamic";

const cabeceras = {
  "Content-Type": "application/javascript; charset=utf-8",
  // 5 minutos en el navegador y en Vercel: no se consulta Mercado Pago en cada visita
  "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=600",
};

export async function GET(_req: Request, { params }: { params: { archivo: string } }) {
  const id = params.archivo.replace(/\.js$/, "");
  const cliente = CLIENTES[id];
  if (!cliente) {
    return new Response("/* Nevux: tienda no encontrada */\n", { status: 404, headers: cabeceras });
  }

  const estado = await estadoCobro(cliente, Date.now(), id);
  if (!estado.prendida) {
    return new Response(`/* Nevux · ${cliente.nombre}: apagado (${estado.motivo}) */\n`, { headers: cabeceras });
  }

  // Anti-flash v2: pre-oculta el contenido de Tiendanube hasta que Nevux esté listo.
  // Estrategia: ocultar body → cargar nevux.js → observar cuando el DOM cambie → mostrar.
  const js = `/* Nevux · ${cliente.nombre} */
(function () {
  var dominios = ${JSON.stringify(cliente.dominios)};
  var host = location.hostname.replace(/^www\\./, '');
  var permitido = dominios.some(function (d) { return host === d || host.slice(-(d.length + 1)) === '.' + d; });
  if (!permitido) return;
  
  var CFG = ${JSON.stringify(cliente.config)};
  var fondo = (CFG.marca && CFG.marca.fondo) || '#ffffff';

  /* Tienda de un solo producto: el inicio va directo a la ficha, sin esperar a cargar el motor */
  if (CFG.inicioAProducto && /^\\/?$/.test(location.pathname)) {
    var cubre = document.createElement('style');
    cubre.textContent = 'html,body{background:' + fondo + '!important}body>*{visibility:hidden!important}';
    (document.head || document.documentElement).appendChild(cubre);
    location.replace(CFG.inicioAProducto + location.search);
    return;
  }

  /* Anti-flash: oculta el contenido original (con el fondo de la marca) hasta que Nevux transforme el DOM */
  var style = document.createElement('style');
  style.id = 'nvx-preload';
  style.textContent = 'html{background:' + fondo + '!important}body{opacity:0 !important;transition:opacity 0.2s ease-out;}body.nvx-ready{opacity:1 !important;}';
  (document.head || document.documentElement).appendChild(style);

  /* Los colores propios de la tienda se aplican ya, antes de que cargue el motor */
  if (CFG.css) {
    var cssP = document.createElement('style'); cssP.id = 'nvx-css-propio'; cssP.textContent = CFG.css;
    (document.head || document.documentElement).appendChild(cssP);
  }
  
  /* Marca como listo cuando Nevux haya transformado el DOM */
  var marcarListo = function() {
    document.body.classList.add('nvx-ready');
    setTimeout(function() {
      var preloadStyle = document.getElementById('nvx-preload');
      if (preloadStyle) preloadStyle.remove();
    }, 200);
  };
  
  /* Está lista cuando ya se transformó lo que se ve primero: la cabecera (si tiene) y la ficha Pro (en productos) */
  var completo = function () {
    var cab = !CFG.premium || CFG.premium.tema !== 'destino' || !document.querySelector('header[data-store="head"], header.js-head-main, header.js-header') || document.documentElement.classList.contains('nvx-dh-on');
    var fic = CFG.estiloFicha !== 'pro' || !/\\/productos\\/[^/]+/.test(location.pathname) || !!document.querySelector('.nvx-esc, .nvx-pro');
    return cab && fic;
  };

  /* Timeout de seguridad. Con internet lento el motor puede tardar más de 2,5 s en llegar: mientras se
     está descargando se espera hasta 9 s (si no, se ve la tienda original y después salta el diseño).
     Si el motor no carga (error), se muestra la tienda original enseguida. */
  var motorListo = false;
  var t0 = Date.now();
  var timeout;
  var vigilar = function () {
    var pasado = Date.now() - t0;
    if (pasado >= 9000 || (motorListo && pasado >= 2500)) { marcarListo(); return; }
    timeout = setTimeout(vigilar, motorListo ? Math.max(2500 - pasado, 50) : 250);
  };
  timeout = setTimeout(vigilar, 250);
  
  /* Observer: detecta cuando Nevux agregue elementos al DOM */
  var observerIniciado = false;
  var iniciarObserver = function() {
    if (observerIniciado || !window.MutationObserver) return;
    observerIniciado = true;
    
    var obs = new MutationObserver(function(mutations) {
      /* Si se agregaron nodos con clase nvx-, Nevux está activo */
      for (var i = 0; i < mutations.length; i++) {
        var added = mutations[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var node = added[j];
          if (node.nodeType === 1 && (node.className || '').indexOf('nvx-') >= 0 && completo()) {
            clearTimeout(timeout);
            requestAnimationFrame(function () { requestAnimationFrame(marcarListo); });
            obs.disconnect();
            return;
          }
        }
      }
    });
    
    obs.observe(document.documentElement, { childList: true, subtree: true });
  };
  
  /* Los diseños a medida avisan con un evento cuando terminaron de armar la página */
  document.addEventListener('nvx-listo', function () { clearTimeout(timeout); requestAnimationFrame(function () { requestAnimationFrame(marcarListo); }); });

  /* Inicia el observer cuando el DOM esté listo */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarObserver);
  } else {
    iniciarObserver();
  }
  
  window.NEVUX_CFG = CFG;
  
  var s = document.createElement('script');
  s.src = ${JSON.stringify(cliente.motor || 'https://nevux.ar/nevux.js')};
  s.async = true;
  /* Ya cargado, el motor tiene 1,2 s más para transformar la página */
  s.onload = function () { motorListo = true; t0 = Math.min(t0, Date.now() - 1300); };
  s.onerror = function () { clearTimeout(timeout); marcarListo(); };
  (document.head || document.documentElement).appendChild(s);
})();
`;
  return new Response(js, { headers: cabeceras });
}
