/* Nevux · Pack Landing Page Pro v5 — motor común para todas las tiendas.
   No se pega en ninguna tienda: lo carga la línea de cada cliente (https://nevux.ar/c/<cliente>.js, ver lib/clientes.ts),
   que define window.NEVUX_CFG con su configuración. */
(function () {
  'use strict';

  // ===== VALORES POR DEFECTO (cada cliente los cambia en lib/clientes.ts) =====
  var NEVUX = {
    // Color principal. Vacío = se toma solo del botón de compra de la tienda
    color: '',
    urgencia: { texto: '🔥 Quedan pocas unidades', porcentaje: 84 },
    // Los descuentos tienen que existir también como promoción en Tiendanube.
    packs: [
      { cantidad: 1, titulo: 'Llevá 1', descuento: 0 },
      { cantidad: 2, titulo: 'Llevá 2', descuento: 15, etiqueta: 'MÁS ELEGIDO' },
      { cantidad: 3, titulo: 'Llevá 3', descuento: 25 }
    ],
    // {cuotas} se reemplaza solo con las cuotas sin interés reales de la tienda.
    confianza: ['🚚 Envío a todo el país', '💳 {cuotas}', '🔒 Compra segura'],
    // % de descuento por transferencia. 0 = se toma de la tienda si lo tiene configurado.
    transferencia: 0,
    // Bloque de precios en tarjetas (transferencia + cuotas sin interés) en lugar del "Mejor precio" simple.
    // true o { transferencia: 'Pagando con transferencia', cuotas: 'cuotas sin interés de' }. Usa los datos reales de la tienda.
    precios: null,
    // Fecha estimada de entrega. null = no se muestra.
    // corte: hora límite para despachar en el día · dias: días de despacho (1 = lunes ... 5 = viernes)
    // min / max: días hábiles que tarda el correo
    envio: null, // ejemplo: { corte: 14, dias: [1, 2, 3, 4, 5], min: 3, max: 6, zona: 'a todo el país' }
    // Monto para envío gratis. 0 = no se muestra.
    envioGratisDesde: 0,
    // Cuenta regresiva grande en la ficha (antes de los packs). true = hasta la hora de corte de envio; o { hasta, texto } para una promo
    cuentaRegresiva: null,
    // WhatsApp con código de país, sin + ni espacios (ej: 5491123456789). '' = no se muestra.
    whatsapp: '',
    // Productos que no se muestran en las grillas de la home ni en "similares" (expresión regular sobre el nombre). '' = ninguno.
    excluirProductos: '',
    // Tienda de un solo producto (landing): la home lleva directo a esta ficha. Ej: '/productos/equipo-matero-completo/'. '' = no.
    inicioAProducto: '',
    // CSS propio de la tienda (por ejemplo, pasar a los colores de la marca los botones y links de la plantilla). '' = nada.
    css: '',
    // Efecto 3D en las fotos de producto: se inclinan siguiendo el mouse o el dedo, con un brillo encima.
    // true = tarjetas de la home, grillas de productos y foto principal de la ficha. En celular las tarjetas flotan suaves.
    // O { selectores: ['...'], flotar: false } para elegir dónde.
    efecto3d: null,

    // ----- Contenido de la ficha (tanda 2). null o [] = no se muestra -----
    // Cinta animada de beneficios
    cinta: [], // ej: ['Despacho en el día', 'Cambios sin drama', '3 cuotas sin interés']
    // Calculadora de talle: elige sola el talle en la ficha
    talles: null, // ej: { medida: 'Contorno de pecho', unidad: 'cm', tabla: [{ talle: 'S', min: 88, max: 94 }, { talle: 'M', min: 95, max: 101 }], nota: 'Si quedás entre dos talles, elegí el más grande.' }
    // Antes / después con deslizador (URLs de las fotos)
    antesDespues: null, // ej: { titulo: 'Mirá la diferencia', antes: 'https://...', despues: 'https://...' }
    // Pasos de uso (foto opcional)
    pasos: null, // ej: { titulo: 'Se usa en 3 pasos', items: [{ titulo: 'Elegís tu talle', texto: '...', foto: '' }] }
    // Comparativa marca vs. alternativa
    comparativa: null, // ej: { titulo: '¿Por qué elegirnos?', marca: 'Nosotros', otro: 'Genérico', filas: ['Talles reales', 'No se deforma'] }
    // Reseñas reales de clientes (verificada: true solo si se puede comprobar)
    resenas: [], // ej: [{ nombre: 'Rocío', lugar: 'Quilmes', texto: '...', estrellas: 5, verificada: false }]
    // Preguntas frecuentes
    faq: [], // ej: [{ p: '¿Cuánto tarda el envío?', r: 'Entre 3 y 6 días hábiles.' }]
    // Suma la pregunta de devoluciones según la Ley de Defensa del Consumidor
    faqDevoluciones: false,
    // Contenido distinto por producto: la clave es una parte de la URL del producto.
    // Lo que se ponga acá reemplaza a lo de arriba solo en ese producto.
    // ----- Venta cruzada y marca (tanda 3) -----
    // Producto complementario que se agrega al carrito sin salir de la ficha
    combina: null, // ej: { url: 'https://mitienda.com/productos/huellitas/', titulo: 'Combiná con' }
    // Videos verticales (mp4 o ID de YouTube)
    videos: [], // ej: [{ mp4: 'https://.../video.mp4' }, { youtube: 'dQw4w9WgXcQ' }]
    // Galería de colores: al tocar una foto se elige ese color en la ficha
    colores: [], // ej: [{ nombre: 'Negro', foto: 'https://...' }]
    // Diseño de marca para las secciones de Nevux
    marca: null, // ej: { secundario: '#5a3e2b', fondo: '#fffaf3', borde: '#eadfce', texto: '#2b2118', radio: 16, fuente: 'inherit' }
    // ----- Home y tarjetas de producto -----
    // Tarjetas de producto (home, categorías y similares): mejor precio por transferencia y stock bajo
    tarjetas: null, // ej: { transferencia: 20, quedan: 5 }
    // Secciones de la home (ver docs/home.md)
    home: null,
    porProducto: {}, // ej: { 'remera-tejida': { talles: { ... }, antesDespues: null } }
    // Evento con fecha (Semana Cyber, Hot Sale, Black Friday): se prende y se apaga solo según las fechas.
    // Durante el evento: barra arriba de toda la tienda, cuenta regresiva hasta el fin (home y ficha), cinta del evento
    // y, si se cargan, packs propios del evento. Antes (los días de anticipo): barra y cuenta regresiva hasta el inicio.
    // Después de "hasta" todo vuelve solo a la configuración normal.
    evento: null, // ej: { nombre: 'Semana Cyber', desde: '2026-11-02T00:00:00-03:00', hasta: '2026-11-04T23:59:59-03:00', anticipo: 3,
                  //       barra: '🔥 SEMANA CYBER · Del 2 al 4 de noviembre', barraAntes: '⚡ Se viene la Semana Cyber · 2 al 4 de noviembre',
                  //       cinta: ['Semana Cyber', 'Hasta 12 cuotas'], packs: [ ... ] }
    // Barra de anuncios que rota arriba de toda la tienda (con flechas). [] = no se muestra
    anuncios: [], // ej: ['Envíos a todo el país', '30 días de garantía', 'Atención por WhatsApp']
    // Medios de pago que acepta la tienda, en chips debajo del precio. [] = no se muestran
    mediosDePago: [], // ej: ['Visa', 'Mastercard', 'Débito', 'Mercado Pago']
    // Antes / después en lista: los problemas sin el producto contra lo que resuelve (solo afirmaciones reales)
    problemaSolucion: null, // ej: { etiqueta: 'El problema', titulo: 'Antes vs. después', antesTitulo: 'Sin...', antes: [...], despuesTitulo: 'Con...', despues: [...] }
    // Estilo de las secciones de la ficha: '' (claro), 'oscuro' (fondo negro con separadores en ola), 'wess' o 'pro' (Ficha Pro, ver docs/disenos.md)
    estiloFicha: '',
    // Textos de la Ficha Pro: tema 'oscuro' | 'claro', sello, presentacion, problema, galeria, porque, oferta (ver docs/disenos.md)
    pro: null,
    // ----- Premium -----
    // Tipografías de marca (Google Fonts) y animación de entrada de las secciones al bajar
    premium: null, // ej: { titulos: 'Cinzel', texto: 'Cormorant Garamond', animar: true }
    // Tabla de especificaciones del producto (solo datos reales)
    especificaciones: null, // ej: { titulo: 'Especificaciones', filas: [['Diámetro', '42 mm'], ['Malla', 'Acero']] }
    // Medidor de muñeca: compara el diámetro de la caja (mm) con la muñeca del cliente
    muneca: null, // ej: { caja: 42 }
    // Qué incluye la compra (caja, garantía, etc.)
    incluye: null, // ej: { titulo: 'Qué incluye', items: [{ icono: '🎁', titulo: 'Caja de regalo', texto: '...' }] }
    // Bloque para regalo
    regalo: null, // ej: { titulo: 'Ideal para regalar', texto: '...' }
    // Carrito lateral estilo Destino: despacho, barra de envío gratis y reseñas reales. true o { envioGratis, resenas, acento }
    carrito: null,
    // Avisos de venta en vivo con productos de la tienda (foto, nombre y precio). false = apagados
    ventas: true, // también: { nombres: [...], ciudades: [...], cada: 20 }
    boton: 'COMPRAR AHORA'
  };
  // ============================================================

  var CFG = window.NEVUX_CFG || {};
  // Tipografía de la tienda (se toma del <body> al arrancar)
  var FONT = 'system-ui,-apple-system,sans-serif';
  Object.keys(CFG).forEach(function (k) { NEVUX[k] = CFG[k]; });

  // Landing de un solo producto: quien entra al inicio va directo a la ficha (se conserva ?query, ej. utm de anuncios)
  if (NEVUX.inicioAProducto && /^\/?$/.test(location.pathname)) {
    try { location.replace(NEVUX.inicioAProducto + location.search); return; } catch (e) {}
  }

  // CSS propio de la tienda (colores de la plantilla que no maneja Nevux)
  if (NEVUX.css) {
    var cssP = document.createElement('style'); cssP.id = 'nvx-css-propio'; cssP.textContent = NEVUX.css;
    (document.head || document.documentElement).appendChild(cssP);
  }

  // Evento con fecha: según el momento, cambia la cuenta regresiva, la cinta y los packs (ver "evento" arriba)
  var EVENTO = null; // 'antes' | 'durante' | null
  (function () {
    var EV = NEVUX.evento;
    if (!EV || !EV.desde || !EV.hasta) return;
    var ahora = Date.now(), ini = new Date(EV.desde).getTime(), fin = new Date(EV.hasta).getTime();
    var nombre = EV.nombre || 'La promo';
    var CR;
    if (ahora >= ini && ahora <= fin) {
      EVENTO = 'durante';
      CR = { hasta: EV.hasta, texto: EV.textoDurante || '🔥 ' + nombre + ' termina en' };
      if (EV.cinta && EV.cinta.length) NEVUX.cinta = EV.cinta.concat(NEVUX.cinta || []);
      if (EV.packs) NEVUX.packs = EV.packs;
    } else if (ahora < ini && ahora >= ini - (EV.anticipo || 0) * 86400000) {
      EVENTO = 'antes';
      CR = { hasta: EV.desde, texto: EV.textoAntes || '⚡ ' + nombre + ' empieza en' };
    }
    if (!CR) return;
    NEVUX.cuentaRegresiva = CR;
    if (NEVUX.home && !NEVUX.home.destino) NEVUX.home.cuentaRegresiva = CR;
  })();

  // ===== FICHA ESTILO WESS (estiloFicha: 'wess', textos en NEVUX.ficha) =====
  // Arriba: etiqueta y título condensado, precio con "MEJOR PRECIO", envío con cuenta regresiva y fechas reales de entrega.
  function fichaWessArriba(root, d) {
    var C = NEVUX.color, CT = NEVUX.colorTexto, FW = NEVUX.ficha || {}, money = d.money;
    if (!document.querySelector('#nvx-anton')) {
      var lk = document.createElement('link'); lk.id = 'nvx-anton'; lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Oswald:wght@500;600;700&display=swap';
      document.head.appendChild(lk);
    }
    var VERDE = '#15803d';
    hCss('nvx-wf-css',
      '#single-product .js-product-name,#single-product h1{font-family:Anton,Oswald,sans-serif!important;font-weight:400!important;text-transform:uppercase;font-size:clamp(26px,7.4vw,38px)!important;line-height:1.04!important;letter-spacing:0!important;text-align:left!important}' +
      '#single-product .js-addtocart{background:' + C + '!important;color:' + CT + '!important;border:0!important;border-radius:999px!important;font:800 13px/1 Inter,sans-serif!important;letter-spacing:.16em!important;text-transform:uppercase!important;min-height:52px}' +
      '#single-product .js-quantity,#single-product .form-quantity{border-radius:999px!important;overflow:hidden}' +
      '.nvx-wpill{display:table;background:' + C + ';color:' + CT + ';font:800 11px/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;padding:7px 10px;border-radius:3px;margin:0 0 10px}' +
      '.nvx-wp{text-align:left;margin:6px 0 12px;font-family:Inter,sans-serif;color:#111}' +
      '.nvx-wp .l{font-size:13.5px;color:#4b5563}.nvx-wp .l b{color:#111}.nvx-wp .l s{color:#9ca3af}' +
      '.nvx-wp .t{display:inline-block;margin-top:8px;background:' + VERDE + ';color:#fff;font:800 10.5px/1 Inter,sans-serif;letter-spacing:.12em;padding:5px 8px;border-radius:3px}' +
      '.nvx-wp .p{display:flex;align-items:baseline;gap:10px;margin-top:4px}.nvx-wp .p b{font:400 clamp(42px,12vw,56px)/1 Anton,Oswald,sans-serif;font-variant-numeric:tabular-nums}' +
      '.nvx-wp .p em{font-style:normal;font:800 17px/1 Inter,sans-serif;color:' + VERDE + '}' +
      '.nvx-wp .s{font-size:13.5px;color:#4b5563;margin-top:4px}.nvx-wp .s b{color:' + VERDE + '}' +
      '.nvx-wp .q{font-size:14px;color:#111;margin-top:10px}' +
      '.nvx-wship{border:1px solid #e5e7eb;border-radius:14px;padding:4px 14px;margin:0 0 14px;font:13.5px/1.4 Inter,sans-serif;color:#111;text-align:left}' +
      '.nvx-wship .r{display:flex;gap:12px;padding:12px 0}.nvx-wship .r+.r{border-top:1px solid #f1f1f1}' +
      '.nvx-wship i{flex:none;width:22px;height:22px;color:#111}.nvx-wship i svg{width:22px;height:22px}' +
      '.nvx-wship b{color:' + C + ';font-weight:800}.nvx-wship small{display:block;color:#6b7280;font-size:12.5px;margin-top:2px}' +
      '.nvx-wcd{background:' + C + '1c;border-radius:10px;padding:10px 12px;margin-top:8px;font-size:13px;color:#111}' +
      '.nvx-wcd strong{display:inline-block;margin-top:6px;margin-right:6px;font-weight:600}.nvx-wcd span{display:inline-block;background:' + C + ';color:' + CT + ';border-radius:4px;padding:3px 6px;font:800 14px/1 Inter,sans-serif;font-variant-numeric:tabular-nums}' +
      '.nvx-wpre{margin:4px 0 12px;text-align:left}' +
      '.nvx-wgift{display:flex;gap:10px;align-items:center;background:#f4f4f2;border-radius:12px;padding:12px 14px;font:500 13.5px/1.4 Inter,sans-serif;color:#111}.nvx-wgift i{flex:none;width:20px;height:20px}.nvx-wgift svg{width:20px;height:20px}' +
      '.nvx-wstar{margin-top:12px;font:400 15px/1 Inter,sans-serif;letter-spacing:.04em;color:#111}.nvx-wstar b{font:800 11.5px/1 Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;margin-left:6px}' +
      '.nvx-wtr{display:block!important;background:#fff!important;border:1px solid #e5e7eb;border-radius:14px;padding:2px 14px!important;text-align:left!important;margin:16px 0 12px!important}' +
      '.nvx-wtr>div{display:flex;gap:12px;align-items:center;padding:12px 0}.nvx-wtr>div+div{border-top:1px solid #f1f1f1}' +
      '.nvx-wtr i{flex:none;width:22px;height:22px;color:#111}.nvx-wtr i svg{width:22px;height:22px}' +
      '.nvx-wtr b{display:block;font:700 14px/1.2 Inter,sans-serif;color:#111}.nvx-wtr small{display:block;font:400 12.5px/1.35 Inter,sans-serif;color:#6b7280;margin-top:2px}');
    if (FW.pill && d.titleEl) d.titleEl.insertAdjacentHTML('beforebegin', '<span class="nvx-wpill">' + hEsc(FW.pill) + '</span>');
    var pb = d.priceBox, precio = d.precio;
    if (pb && precio) {
      var v = d.variant, lista = v && v.compare_at_price_number > precio ? v.compare_at_price_number : 0, h = '';
      if (d.transf > 0) {
        var conT = precio * (1 - d.transf / 100);
        h = '<div class="l">Precio final <b>' + money(precio) + '</b></div><span class="t">MEJOR PRECIO</span><div class="p"><b>' + money(conT) + '</b><em>' + d.transf + '% OFF</em></div>' +
          '<div class="s">por transferencia · <b>ahorrás ' + money(precio - conT) + '</b></div>';
      } else if (lista) {
        h = '<div class="l">Antes <s>' + money(lista) + '</s></div><span class="t">MEJOR PRECIO</span><div class="p"><b>' + money(precio) + '</b><em>' + Math.round((1 - precio / lista) * 100) + '% OFF</em></div>' +
          '<div class="s"><b>ahorrás ' + money(lista - precio) + '</b></div>';
      } else {
        h = '<div class="p"><b>' + money(precio) + '</b></div>';
      }
      if (d.cuotasSin > 1) h += '<div class="q">' + d.cuotasSin + ' cuotas sin interés de <b>' + money(precio / d.cuotasSin) + '</b></div>';
      pb.insertAdjacentHTML('afterend', '<div class="nvx-wp">' + h + '</div>');
      pb.style.display = 'none';
    }
    var E = NEVUX.envio, rows = '';
    if (E && E.dias) {
      var now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' }));
      var hoy = E.dias.indexOf(now.getDay()) > -1 && now.getHours() < E.corte;
      var desp = new Date(now);
      if (!hoy) { do { desp.setDate(desp.getDate() + 1); } while (E.dias.indexOf(desp.getDay()) < 0); }
      var habiles = function (dd, n) { var r = new Date(dd); while (n > 0) { r.setDate(r.getDate() + 1); if (r.getDay() % 6) n--; } return r; };
      var DS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'], DL = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
      var MS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
      var fmt = function (x) { return DS[x.getDay()] + ' ' + x.getDate() + ' de ' + MS[x.getMonth()]; };
      var dif = Math.round((new Date(desp.toDateString()) - new Date(now.toDateString())) / 864e5);
      var dias = E.dias.slice().sort();
      var rango = dias.length > 1 && dias[dias.length - 1] - dias[0] === dias.length - 1 ? 'de ' + DL[dias[0]] + ' a ' + DL[dias[dias.length - 1]] : dias.map(function (x) { return DL[x]; }).join(', ');
      rows += '<div class="r"><i>' + icono('envio') + '</i><div><b>Despachamos ' + (hoy ? 'hoy' : dif === 1 ? 'mañana' : 'el ' + DL[desp.getDay()]) + '</b> tu pedido' +
        (hoy ? '<div class="nvx-wcd">Comprá antes de las ' + E.corte + ' h y sale hoy<br><strong>Faltan</strong><span class="nvx-wcd-t">--:--:--</span></div>' : '<small>Despachamos ' + rango + '</small>') + '</div></div>';
      rows += '<div class="r"><i>' + icono('caja') + '</i><div><b>Llega entre el ' + fmt(habiles(desp, E.min)) + ' y el ' + fmt(habiles(desp, E.max)) + '</b> ' + hEsc(E.zona || 'a todo el país') +
        '<small>' + hEsc(E.texto || 'Con número de seguimiento desde que sale') + '</small></div></div>';
      if (hoy) {
        var tEl = null;
        var tick = function () {
          tEl = tEl || root.querySelector('.nvx-wcd-t');
          if (!tEl) return;
          var n = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' })), f = new Date(n); f.setHours(E.corte, 0, 0, 0);
          var sg = Math.max(0, Math.floor((f - n) / 1000)), dd = function (x) { return (x < 10 ? '0' : '') + x; };
          tEl.textContent = dd(Math.floor(sg / 3600)) + ':' + dd(Math.floor(sg % 3600 / 60)) + ':' + dd(sg % 60);
          if (!sg) tEl.closest('.nvx-wcd').textContent = 'Tu pedido sale en el próximo despacho';
        };
        setTimeout(tick, 0); setInterval(tick, 1000);
      }
    }
    if (NEVUX.envioGratisDesde > 0 && precio) {
      var falta = NEVUX.envioGratisDesde - precio;
      rows += '<div class="r"><i>' + icono('regalo') + '</i><div>' + (falta > 0 ? 'Envío gratis desde ' + money(NEVUX.envioGratisDesde) + ' · <b>te faltan ' + money(falta) + '</b>' : '<b>Este producto tiene envío gratis</b>') + '</div></div>';
    }
    if (rows) {
      var tras = root.querySelector('.nvx-pay') || root.querySelector('.nvx-wp') || pb;
      if (tras) tras.insertAdjacentHTML('afterend', '<div class="nvx-wship">' + rows + '</div>');
    }
  }

  // Abajo: bloque negro de lado a lado con las secciones de la ficha de Wess, pasadas al mundo reloj.
  function fichaWessAbajo(root, d) {
    var C = NEVUX.color, CT = NEVUX.colorTexto, FW = NEVUX.ficha || {}, O = (NEVUX.marca && NEVUX.marca.oscuro) || '#0c0b0a', money = d.money, esc = d.esc;
    // Descripción de la tienda en una tarjeta plegable: título, texto prolijo y "Ver descripción completa"
    // Solo si la tienda lo pide (ficha.descripcion: true): no cambia las fichas que ya están publicadas
    if (FW.descripcion === true) {
      [].forEach.call(document.querySelectorAll('.product-description, [data-store="product-description"], .js-product-description'), function (ds) {
        if (ds.closest('.nvx-dsc') || getComputedStyle(ds).display === 'none' || ds.textContent.trim().length < 280) return;
        hCss('nvx-dsc-css',
          '.nvx-dsc{clear:both;margin:22px 0 6px;border:1px solid #ececec;border-radius:18px;background:#fff;box-shadow:0 10px 30px -18px rgba(0,0,0,.25);overflow:hidden;font-family:Inter,sans-serif;text-align:left}' +
          '.nvx-dsc>.h{display:flex;align-items:center;gap:10px;padding:16px 18px 12px;border-bottom:1px solid #f1f1f1}.nvx-dsc>.h i{display:grid;place-items:center;width:32px;height:32px;border-radius:10px;background:' + C + ';color:' + (luz(C) > 0.45 ? '#111' : '#fff') + ';font-style:normal}.nvx-dsc>.h i svg{width:17px;height:17px}' +
          '.nvx-dsc>.h b{font:400 20px/1 Anton,Oswald,sans-serif;text-transform:uppercase;letter-spacing:.01em;color:#111}' +
          '.nvx-dsc .cu{position:relative;max-height:300px;overflow:hidden;padding:14px 18px 4px;transition:max-height .6s ease}.nvx-dsc.ab .cu{max-height:none}' +
          '.nvx-dsc .cu:after{content:"";position:absolute;left:0;right:0;bottom:0;height:110px;background:linear-gradient(rgba(255,255,255,0),#fff);pointer-events:none}.nvx-dsc.ab .cu:after{display:none}' +
          '.nvx-dsc .cu,.nvx-dsc .cu *{font-family:Inter,sans-serif!important;color:#333;font-size:14.5px!important;line-height:1.55!important}' +
          '.nvx-dsc .cu h1,.nvx-dsc .cu h2,.nvx-dsc .cu h3,.nvx-dsc .cu h4,.nvx-dsc .cu strong{color:#111!important;font-weight:800!important}' +
          '.nvx-dsc .cu h1,.nvx-dsc .cu h2,.nvx-dsc .cu h3{font-size:16px!important;margin:16px 0 6px!important}.nvx-dsc .cu p{margin:0 0 10px!important}.nvx-dsc .cu ul{margin:4px 0 12px!important;padding-left:18px!important}' +
          '.nvx-dsc button{display:flex;align-items:center;justify-content:center;gap:8px;width:calc(100% - 36px);margin:8px 18px 18px;border:1.5px solid #111;background:#fff;color:#111;border-radius:999px;padding:13px;font:800 12px/1 Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;cursor:pointer}' +
          '.nvx-dsc button i{font-style:normal;transition:transform .3s}.nvx-dsc.ab button i{transform:rotate(180deg)}');
        var box = document.createElement('div'); box.className = 'nvx-dsc';
        box.innerHTML = '<div class="h"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h10"/></svg></i><b>' + hEsc(FW.descripcionTitulo || 'Descripción') + '</b></div><div class="cu"></div><button type="button"><span>Ver descripción completa</span> <i>↓</i></button>';
        ds.parentNode.insertBefore(box, ds); box.querySelector('.cu').appendChild(ds);
        box.querySelector('button').addEventListener('click', function () { var ab = box.classList.toggle('ab'); this.querySelector('span').textContent = ab ? 'Ver menos' : 'Ver descripción completa'; if (!ab) box.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
      });
    }
    hCss('nvx-wd-css',
      'html,body{overflow-x:clip}' +
      '.nvx-wd{clear:both;position:relative;left:50%;width:100vw;margin:26px 0 0 -50vw;background:' + O + ';color:#fff;font-family:Inter,sans-serif;text-align:left}' +
      '.nvx-wd *{box-sizing:border-box}.nvx-wd-in{max-width:760px;margin:0 auto;padding:44px 16px 54px}' +
      '.nvx-wd section{margin:0 0 52px}.nvx-wd section:last-child{margin-bottom:0}' +
      '.nvx-wd .eb{font:800 11px/1 Inter,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:' + C + ';margin:0 0 10px;display:inline-block;vertical-align:top}' +
      '.nvx-wd h2{margin:0 0 14px;font:400 clamp(30px,8.6vw,46px)/1.02 Anton,Oswald,sans-serif;text-transform:uppercase;color:#fff;letter-spacing:.005em}' +
      '.nvx-wd h2 em{font:inherit;font-size:1em;font-style:normal;color:' + C + ';display:block}' +
      '.nvx-wd p.tx{margin:0 0 16px;font-size:15px;line-height:1.55;color:#d4d4d4}' +
      '.nvx-wd .bt{display:inline-block;background:' + C + ';color:' + CT + '!important;border:0;border-radius:8px;padding:15px 22px;font:400 18px/1 Anton,Oswald,sans-serif;text-transform:uppercase;letter-spacing:.03em;cursor:pointer;text-decoration:none!important}' +
      '.nvx-wd-cards{display:grid;grid-auto-flow:column;grid-auto-columns:min(78vw,380px);gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 16px;scrollbar-width:none;margin:0 -16px;padding:0 16px}.nvx-wd-cards::-webkit-scrollbar{display:none}' +
      '@media(min-width:768px){.nvx-wd-cards{grid-auto-columns:40%}}' +
      '.nvx-wd-cd{position:relative;scroll-snap-align:start;border-radius:16px;overflow:hidden;aspect-ratio:4/5;background:#1a1816}' +
      '.nvx-wd-cd img,.nvx-wd-cd video{width:100%;height:100%;object-fit:cover;display:block}.nvx-wd-cd.nvx-wd-v{aspect-ratio:9/16;background:#000}' +
      '.nvx-wd-cd .lb{position:absolute;left:16px;top:22px;max-width:80%;background:rgba(10,10,10,.82);border-left:4px solid ' + C + ';padding:10px 14px}' +
      '.nvx-wd-cd .lb small{display:block;font:800 10px/1 Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:' + C + '}' +
      '.nvx-wd-cd .lb b{display:block;margin-top:6px;font:400 24px/1 Anton,Oswald,sans-serif;text-transform:uppercase;color:#fff}' +
      '.nvx-wd-cd .lb span{display:block;margin-top:6px;font-size:12.5px;color:#e5e5e5}' +
      '.nvx-wd ul.li{list-style:none;margin:0 0 20px;padding:0}.nvx-wd ul.li li{position:relative;padding:6px 0 6px 22px;font-size:14.5px;line-height:1.45;color:#e5e5e5}' +
      '.nvx-wd ul.li li:before{content:"";position:absolute;left:0;top:12px;width:9px;height:9px;background:' + C + '}' +
      '.nvx-wd-gr{display:grid;grid-template-columns:1fr 1fr;gap:18px 12px}' +
      '.nvx-wd-gr img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:12px;display:block;background:#1a1816}' +
      '.nvx-wd-gr b{display:block;margin-top:10px;font:400 17px/1.1 Anton,Oswald,sans-serif;text-transform:uppercase}' +
      '.nvx-wd-gr span{display:block;margin-top:4px;font-size:12.5px;line-height:1.4;color:#a3a3a3}' +
      '.nvx-wd-pg{display:grid;grid-template-columns:1fr 1fr;gap:12px}' +
      '.nvx-wd-pg>div{position:relative;border:1px solid rgba(255,255,255,.18);border-radius:12px;padding:18px 14px}.nvx-wd-pg>div.on{border:2px solid #fff}' +
      '.nvx-wd-pg em{position:absolute;top:-10px;left:50%;transform:translateX(-50%);background:' + C + ';color:' + CT + ';font:800 10px/1 Inter,sans-serif;letter-spacing:.1em;padding:4px 8px;border-radius:3px;font-style:normal;white-space:nowrap}' +
      '.nvx-wd-pg b{display:block;font:400 17px/1.1 Anton,Oswald,sans-serif;text-transform:uppercase}.nvx-wd-pg strong{display:block;margin-top:8px;font:400 clamp(24px,7vw,32px)/1 Anton,Oswald,sans-serif}' +
      '.nvx-wd-pg small{display:block;margin-top:6px;font-size:12px;color:#a3a3a3}' +
      '.nvx-wd-cardx{background:#161412;border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:22px 18px}' +
      '.nvx-wd-cardx i{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:' + C + ';color:' + CT + ';margin-bottom:16px}.nvx-wd-cardx i svg{width:22px;height:22px}' +
      '.nvx-wd-cardx b{display:block;font:400 22px/1.1 Anton,Oswald,sans-serif;text-transform:uppercase}.nvx-wd-cardx p{margin:8px 0 0;font-size:14px;line-height:1.5;color:#d4d4d4}' +
      '.nvx-wd-tb{background:#161412;border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:10px 14px 12px}' +
      '.nvx-wd-tb table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}.nvx-wd-tb th{font:700 10.5px/1 Inter,sans-serif;letter-spacing:.12em;color:#a3a3a3;padding:10px 4px;text-align:center}' +
      '.nvx-wd-tb td{padding:11px 4px;text-align:center;font-size:14px;color:#e5e5e5;border-top:1px solid rgba(255,255,255,.06)}.nvx-wd-tb td:first-child{font-weight:800;color:#fff}' +
      '.nvx-wd-tb small{display:block;margin-top:8px;font-size:11.5px;color:#8a8a8a}' +
      '.nvx-wd-tq{display:grid;grid-template-columns:1fr 1fr;gap:10px}.nvx-wd-tq>div{background:#161412;border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:16px 12px}' +
      '.nvx-wd-tq b{display:block;font:400 17px/1.1 Anton,Oswald,sans-serif;text-transform:uppercase}.nvx-wd-tq span{display:block;margin-top:6px;font-size:12.5px;line-height:1.4;color:#a3a3a3}' +
      '.nvx-wd-fq details{border-bottom:1px solid rgba(255,255,255,.12)}.nvx-wd-fq summary{list-style:none;cursor:pointer;position:relative;padding:16px 34px 16px 0;font:500 15px/1.35 Inter,sans-serif;color:#fff}' +
      '.nvx-wd-fq summary::-webkit-details-marker{display:none}.nvx-wd-fq summary:after{content:"+";position:absolute;right:4px;top:50%;transform:translateY(-50%);font-size:24px;font-weight:300}' +
      '.nvx-wd-fq details[open] summary:after{content:"−"}.nvx-wd-fq details div{padding:0 0 16px;font-size:14px;line-height:1.55;color:#bdbdbd}' +
      '.nvx-wd-cta{text-align:center}.nvx-wd-cta .eb{text-align:center}.nvx-wd-cta h2{text-align:center}');
    // Fotos reales del producto (galería de la ficha)
    var fotos = [];
    [].forEach.call(root.querySelectorAll('.js-product-slide img, .js-swiper-product img, img[data-srcset*="/products/"], img[src*="/products/"]'), function (im) {
      var ss = im.getAttribute('data-srcset') || im.getAttribute('srcset') || '';
      var src = ss ? ss.split(',').pop().trim().split(' ')[0] : (im.getAttribute('data-src') || im.getAttribute('src') || '');
      if (!src || /data:image/.test(src)) return;
      src = src.replace(/^\/\//, 'https://');
      var key = src.replace(/-\d+-\d+\.(webp|jpg|jpeg|png)/i, '').replace(/\?.*$/, '');
      if (!fotos.some(function (f) { return f.k === key; })) fotos.push({ k: key, s: src });
    });
    fotos = fotos.map(function (f) { return f.s; });
    if (!fotos.length) { var og = document.querySelector('meta[property="og:image"]'); if (og) fotos.push(og.content); }
    var sec = function (eb, h, body, cls) { return '<section class="nvx-sec' + (cls ? ' ' + cls : '') + '">' + (eb ? '<div class="eb">' + esc(eb) + '</div>' : '') + (h || '') + body + '</section>'; };
    var titulo = function (t, dest) { return t ? '<h2>' + esc(t) + (dest ? ' <em>' + esc(dest) + '</em>' : '') + '</h2>' : ''; };
    var html = '';
    // 1) Mirala de cerca: tarjetas con las fotos y una etiqueta encima (en Wess son videos)
    var DT = FW.detalles || [];
    // Videos del producto (como los de Wess): van primero, verticales, y se reproducen solos sin sonido cuando están en pantalla.
    // Se cargan por producto con porProducto: { '/productos/<url>/': { fichaVideos: [{ mp4, poster }] } }
    var VD = NEVUX.fichaVideos || [];
    var vidHtml = VD.map(function (v) {
      return '<div class="nvx-wd-cd nvx-wd-v"><video src="' + esc(v.mp4) + '"' + (v.poster ? ' poster="' + esc(v.poster) + '"' : '') + ' muted loop playsinline preload="metadata"></video></div>';
    }).join('');
    if ((fotos.length && DT.length) || vidHtml) {
      html += sec(FW.detallesEtiqueta || '', titulo(FW.detallesTitulo || ''), '<div class="nvx-wd-cards">' + vidHtml + (DT.length ? fotos : []).slice(0, Math.max(DT.length, 1)).map(function (f, i) {
        var x = DT[i % DT.length] || {};
        return '<div class="nvx-wd-cd"><img src="' + esc(f) + '" alt="" loading="lazy"><div class="lb"><small>' + (i < 9 ? '0' : '') + (i + 1) + (x.etiqueta ? ' · ' + esc(x.etiqueta) : '') + '</small><b>' + esc(x.titulo || '') + '</b>' + (x.texto ? '<span>' + esc(x.texto) + '</span>' : '') + '</div></div>';
      }).join('') + '</div>');
    }
    // 2) Historia del producto con viñetas y botón
    var HI = FW.historia;
    if (HI && HI.titulo) {
      html += sec(HI.etiqueta, titulo(HI.titulo, HI.destacado), (HI.texto ? '<p class="tx">' + esc(HI.texto) + '</p>' : '') +
        (HI.puntos && HI.puntos.length ? '<ul class="li">' + HI.puntos.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
        '<button type="button" class="bt nvx-wd-go">' + esc(HI.boton || 'Lo quiero') + '</button>');
    }
    // 3) De cerca: grilla de fotos con títulos
    var CE = FW.cerca;
    if (CE && CE.items && CE.items.length && fotos.length > 1) {
      var fc = fotos.slice(1).concat(fotos.slice(0, 1));
      html += sec(CE.etiqueta, titulo(CE.titulo), '<div class="nvx-wd-gr">' + CE.items.slice(0, fc.length).map(function (it, i) {
        return '<div><img src="' + esc(fc[i]) + '" alt="" loading="lazy"><b>' + esc(it.titulo) + '</b>' + (it.texto ? '<span>' + esc(it.texto) + '</span>' : '') + '</div>';
      }).join('') + '</div>');
    }
    // 4) Cómo pagarlo (en Wess, "Cuantas más, mejor"): solo con descuento por transferencia o cuotas sin interés reales
    if (d.precio && (d.transf > 0 || d.cuotasSin > 1)) {
      var PG = FW.pago || {}, cards = [];
      if (d.transf > 0) cards.push('<div class="on"><em>CONVIENE</em><b>Transferencia</b><strong>' + money(d.precio * (1 - d.transf / 100)) + '</strong><small>Ahorrás ' + money(d.precio * d.transf / 100) + '</small></div>');
      if (d.cuotasSin > 1) cards.push('<div><b>' + d.cuotasSin + ' cuotas sin interés</b><strong>' + money(d.precio / d.cuotasSin) + '</strong><small>Total ' + money(d.precio) + '</small></div>');
      if (cards.length < 2) cards.push('<div><b>Precio final</b><strong>' + money(d.precio) + '</strong><small>Con tarjeta</small></div>');
      html += sec(PG.etiqueta || 'Formas de pago', titulo(PG.titulo || 'Elegí cómo pagarlo'), '<div class="nvx-wd-pg">' + cards.join('') + '</div>');
    }
    // 5) Para regalar
    var RG = FW.regalo;
    if (RG && RG.titulo) {
      html += sec(RG.etiqueta, titulo(RG.titulo), '<div class="nvx-wd-cardx"><i>' + icono('regalo') + '</i><b>' + esc(RG.card || '') + '</b>' + (RG.texto ? '<p>' + esc(RG.texto) + '</p>' : '') + '</div>');
    }
    // 6) Calce: tabla de muñeca y diámetro de caja + nota del reloj
    var CA = FW.calce;
    if (CA) {
      var FIL = [['Hasta 15 cm', '34–38 mm', '36–40 mm'], ['15 a 16,5 cm', '36–40 mm', '38–42 mm'], ['16,5 a 18 cm', '38–42 mm', '40–42 mm'], ['18 a 19,5 cm', '40–44 mm', '42–44 mm'], ['Más de 19,5 cm', '42–46 mm', '44–46 mm']];
      var MU = NEVUX.muneca;
      html += sec(CA.etiqueta, titulo(CA.titulo), '<div class="nvx-wd-tb"><table><tr><th>MUÑECA</th><th>CAJA DISCRETA</th><th>CAJA CON PRESENCIA</th></tr>' +
        FIL.map(function (f) { return '<tr><td>' + f[0] + '</td><td>' + f[1] + '</td><td>' + f[2] + '</td></tr>'; }).join('') + '</table><small>Contorno de muñeca medido justo debajo del hueso.</small></div>' +
        '<div class="nvx-wd-cardx" style="margin-top:14px"><b>' + esc(MU && MU.caja ? 'Este reloj mide ' + MU.caja + ' mm' : (CA.notaTitulo || '¿Entre dos tamaños?')) + '</b><p>' +
        esc(CA.nota || 'Si dudás, la caja más chica queda más clásica y la más grande se nota más. Escribinos y te asesoramos.') + '</p>' +
        (CA.url ? '<p style="margin-top:12px"><a class="bt" href="' + esc(CA.url) + '">' + esc(CA.boton || 'Medí tu muñeca') + ' →</a></p>' : '') + '</div>');
    }
    // 6b) Clientes: historias reales y reseñas de Google
    if (NEVUX.clientes && NEVUX.clientes.ficha !== false) html += clientesHtml(NEVUX.clientes, true);
    // 7) Comprá tranquilo
    var TQ = FW.tranquilo;
    if (TQ && TQ.items && TQ.items.length) {
      html += sec(TQ.etiqueta, titulo(TQ.titulo), '<div class="nvx-wd-tq">' + TQ.items.map(function (it) { return '<div><b>' + esc(it.titulo) + '</b>' + (it.texto ? '<span>' + esc(it.texto) + '</span>' : '') + '</div>'; }).join('') + '</div>');
    }
    // 8) Preguntas
    var faqs = (NEVUX.faq || []).slice();
    if (faqs.length) {
      html += sec(FW.faqEtiqueta || 'Preguntas', titulo(FW.faqTitulo || 'Lo que nos preguntan'), '<div class="nvx-wd-fq">' + faqs.map(function (f) { return '<details><summary>' + esc(f.p) + '</summary><div>' + esc(f.r) + '</div></details>'; }).join('') + '</div>');
    }
    // 9) Cierre con botón que vuelve a la compra
    var CT2 = FW.cta;
    if (CT2 && CT2.titulo) html += sec(CT2.etiqueta, titulo(CT2.titulo), '<button type="button" class="bt nvx-wd-go">' + esc(CT2.boton || 'Comprar ahora') + '</button>', 'nvx-wd-cta');
    if (!html) return;
    root.insertAdjacentHTML('afterend', '<div class="nvx-wd"><div class="nvx-wd-in">' + html + '</div></div>');
    activarClientes();
    // Productos similares como en Wess: tarjetas con foto, precios y "VER →" en carrusel, justo después del bloque negro
    var rel = document.querySelector('[data-store="related-products"]');
    var relCards = rel ? [].slice.call(rel.querySelectorAll('.js-item-product')) : [];
    var RG2 = { pill: FW.similaresPill || '', quedan: FW.similaresQuedan || 0, url: '/productos/' };
    hCss('nvx-rel-css',
        '.nvx-rel{position:relative;left:50%;width:100vw;margin-left:-50vw;background:#fff;padding:42px 0 46px}' +
        '.nvx-rel .nvh-gw-h{text-align:left;padding:0 16px;max-width:760px;margin:0 auto 18px;text-transform:none;font-size:clamp(24px,6.4vw,32px)}' +
        '.nvx-rel .nvh-gw{display:grid!important;grid-auto-flow:column;grid-template-columns:none!important;grid-auto-columns:44%;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 16px;scrollbar-width:none;padding:0 16px;max-width:none!important;gap:14px!important}' +
        '.nvx-rel .nvh-gw::-webkit-scrollbar{display:none}.nvx-rel .nvh-gw-c{scroll-snap-align:start}@media(min-width:768px){.nvx-rel .nvh-gw{grid-auto-columns:23%;max-width:1100px!important;margin:0 auto}}');
    if (relCards.length) {
      grillaCss(O);
      document.querySelector('.nvx-wd').insertAdjacentHTML('afterend', '<section class="nvx-rel nvh-gw-s"><h2 class="nvh-gw-h">' + esc(FW.similaresTitulo || 'Productos similares') + '</h2><div class="nvh-gw">' +
        relCards.map(function (c) { return tarjetaGrilla(c, RG2); }).join('') + '</div></section>');
      rel.style.display = 'none';
    }
    // Si la tienda trae pocos similares (comparten categoría), se completa con el resto del catálogo para que el carrusel se vea lleno
    var maxRel = FW.similaresCantidad || 8;
    if (relCards.length < maxRel) {
      var vistos = relCards.map(function (c) { return c.getAttribute('data-product-id'); });
      var propio = (window.LS && LS.product && String(LS.product.id)) || '';
      fetch('/productos/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (txt) {
        var docp = new DOMParser().parseFromString(txt, 'text/html');
        var extra = [].slice.call(docp.querySelectorAll('.js-item-product')).filter(function (c) {
          var id = c.getAttribute('data-product-id');
          var a = c.querySelector('a[href*="/productos/"]');
          return id && vistos.indexOf(id) < 0 && id !== propio && !(a && a.pathname === location.pathname);
        }).slice(0, maxRel - relCards.length);
        if (!extra.length) return;
        grillaCss(O);
        var fila = document.querySelector('.nvx-rel .nvh-gw');
        if (!fila) {
          (document.querySelector('.nvx-wd') || root).insertAdjacentHTML('afterend', '<section class="nvx-rel nvh-gw-s"><h2 class="nvh-gw-h">' + esc(FW.similaresTitulo || 'Productos similares') + '</h2><div class="nvh-gw"></div></section>');
          fila = document.querySelector('.nvx-rel .nvh-gw');
        }
        fila.insertAdjacentHTML('beforeend', extra.map(function (c) { return tarjetaGrilla(c, RG2); }).join(''));
      }).catch(function () {});
    }
    var vs = document.querySelectorAll('.nvx-wd video');
    if (vs.length) {
      if ('IntersectionObserver' in window) {
        var iov = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) e.target.play().catch(function () {}); else e.target.pause(); }); }, { threshold: 0.5 });
        [].forEach.call(vs, function (v) { iov.observe(v); });
      } else [].forEach.call(vs, function (v) { v.autoplay = true; });
    }
    [].forEach.call(document.querySelectorAll('.nvx-wd-go'), function (b) {
      b.addEventListener('click', function () {
        var y = d.buyBtn.getBoundingClientRect().top + window.scrollY - window.innerHeight / 2;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      });
    });
  }

  // ===== FICHA PRO (estiloFicha: 'pro', textos en NEVUX.pro) =====
  // Estructura de las fichas de referencia de 2026 (docs/referencias/wess-buzo.md y praxis-medias.md) con dos estéticas:
  // pro.tema = 'oscuro' (negro con el color de la marca) o 'claro' (blanco con el color de la marca). Efectos en docs/efectos.md.
  // Todo lo que muestra sale de datos reales: precio, transferencia, cuotas y stock de la tienda; reseñas solo si se cargan.
  function proTema() {
    var P = NEVUX.pro || {}, osc = P.tema !== 'claro', C = NEVUX.color;
    return {
      osc: osc, C: C, CT: NEVUX.colorTexto,
      bg: osc ? (P.fondo || '#0a0a0a') : (P.fondo || '#ffffff'),
      tx: osc ? '#ffffff' : '#141414', sub: osc ? '#a3a3a3' : '#5f6368',
      card: osc ? '#151515' : '#ffffff', borde: osc ? 'rgba(255,255,255,.12)' : '#e7e2de',
      suave: osc ? '#1d1d1d' : '#f6f3f1', verde: '#15803d',
      tit: P.fuenteTitulo ? "'" + P.fuenteTitulo + "',Georgia,serif" : (osc ? "Anton,'Archivo Black',sans-serif" : "'Archivo',Inter,sans-serif"),
      pesoTit: P.fuenteTitulo ? (P.pesoTitulo || 700) : (osc ? 400 : 800)
    };
  }
  function proFuentes() {
    if (document.querySelector('#nvx-pro-f')) return;
    var lk = document.createElement('link'); lk.id = 'nvx-pro-f'; lk.rel = 'stylesheet';
    var P = NEVUX.pro || {}, extra = P.fuenteTitulo ? '&family=' + encodeURIComponent(P.fuenteTitulo).replace(/%20/g, '+') + ':wght@500;600;700' : '';
    lk.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@600;700;800;900&family=Inter:wght@400;500;600;700;800' + extra + '&display=swap';
    document.head.appendChild(lk);
  }
  var PRO_IC = {
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>',
    escudo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    tarjeta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
    remera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M8 3 3 6l2 4 2-1v12h10V9l2 1 2-4-5-3c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3z"/></svg>',
    carrito: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6"/></svg>',
    camion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 4h14v12H1zM15 9h4l3 3v4h-7"/><circle cx="5.5" cy="18.5" r="1.8"/><circle cx="18.5" cy="18.5" r="1.8"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.7A8.4 8.4 0 1 1 21 11.5z"/></svg>',
    estrella: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m12 2 3 6.5 7 .9-5.1 4.8 1.3 7L12 17.8 5.8 21.2l1.3-7L2 9.4l7-.9z"/></svg>',
    rayo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9z"/></svg>',
    corazon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',
    cruz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };

  // Arriba: sello, escalera de precios (lista → mejor precio con cinta → cuotas), 3 pasos y estilo de packs, barra y botón.
  function fichaProArriba(root, d) {
    var P = NEVUX.pro || {}, T = proTema(), C = T.C, money = d.money, esc = hEsc;
    proFuentes();
    hCss('nvx-pa-css',
      '#single-product .js-product-name,#single-product h1{font-family:' + T.tit + '!important;font-weight:' + T.pesoTit + '!important;' + (T.osc ? 'text-transform:uppercase;' : '') + 'letter-spacing:' + (T.osc ? '.01em' : '-.01em') + '!important;line-height:1.05!important}' +
      '.nvx-ps0{text-align:left;font:600 10.5px/1.3 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8a8a8a;margin:6px 0 0}.nvx-ps0 b{color:#b08d3c}.nvx-ps0 i{font-style:normal;display:block;color:#c9a227;letter-spacing:.2em;font-size:15px;margin-top:4px}' +
      '.nvx-esc{margin:14px 0 16px;font-family:Inter,sans-serif;text-align:left;color:#141414}' +
      '.nvx-esc .lp{display:flex;align-items:center;gap:12px;padding:2px 4px}.nvx-esc .lp i{width:22px;height:22px;color:#141414}.nvx-esc .lp svg{width:22px;height:22px}' +
      '.nvx-esc small{display:block;font:700 9.5px/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8a8a8a;margin-bottom:4px}' +
      '.nvx-esc .lp b{font:800 25px/1 Inter,sans-serif;font-variant-numeric:tabular-nums}.nvx-esc .lp b.tch{text-decoration:line-through;color:#8a8a8a;font-size:19px}' +
      '.nvx-esc .fl{display:block;text-align:center;color:#c4c4c4;font-size:13px;line-height:1;margin:5px 0}' +
      '.nvx-esc .mp{position:relative;overflow:hidden;display:flex;align-items:center;gap:12px;background:#fff;border:1.5px solid ' + T.verde + ';border-radius:14px;padding:14px 16px}' +
      '.nvx-esc .mp>i{flex:none;width:40px;height:40px;border-radius:50%;background:' + T.verde + ';color:#fff;display:grid;place-items:center}.nvx-esc .mp>i svg{width:20px;height:20px}' +
      '.nvx-esc .mp small{color:#3f6212}.nvx-esc .mp b{display:block;font:800 30px/1 Inter,sans-serif;color:' + T.verde + ';font-variant-numeric:tabular-nums}.nvx-esc .mp span{display:block;font-size:12px;color:#5f6368;margin-top:4px}' +
      '.nvx-esc .cin{position:absolute;right:-34px;top:14px;transform:rotate(38deg);background:' + T.verde + ';color:#fff;font:900 10px/1.15 Inter,sans-serif;letter-spacing:.04em;text-align:center;padding:5px 38px;text-transform:uppercase}.nvx-esc .cin small{color:#fff;font-size:8px;letter-spacing:.06em;margin:0;opacity:.9}' +
      '.nvx-esc .cq{display:flex;align-items:center;gap:12px;background:#0d0d0d;color:#fff;border-radius:14px;padding:14px 16px}.nvx-esc .cq>i{flex:none;width:40px;height:40px;border-radius:50%;border:1.5px solid #fff;display:grid;place-items:center}.nvx-esc .cq>i svg{width:19px;height:19px}' +
      '.nvx-esc .cq div{flex:1;font:800 14px/1.15 Inter,sans-serif}.nvx-esc .cq div span{display:block;font:500 11px/1.3 Inter,sans-serif;color:#bdbdbd;margin-top:3px}.nvx-esc .cq strong{text-align:right;font:800 23px/1 Inter,sans-serif;color:#4ade80;font-variant-numeric:tabular-nums}.nvx-esc .cq strong small{color:#bdbdbd;letter-spacing:0;text-transform:none;font-weight:500;font-size:11px;margin:4px 0 0}' +
      '.nvx-3p{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 0 16px;text-align:center;font:700 11px/1.25 Inter,sans-serif;color:#141414}' +
      '.nvx-3p em{display:grid;place-items:center;width:20px;height:20px;margin:0 auto 6px;border-radius:50%;background:#0d0d0d;color:#fff;font:800 10.5px/1 Inter,sans-serif;font-style:normal}.nvx-3p i{display:block;width:20px;height:20px;margin:0 auto 6px;color:#141414}.nvx-3p svg{width:20px;height:20px}' +
      // Packs (E9): tarjeta elegida con fondo y borde, crece apenas; punto de opción animado
      '.nvx-packs-t{font:800 15px/1.2 ' + T.tit + '!important;' + (T.osc ? 'text-transform:uppercase;font-weight:400!important;letter-spacing:.02em;' : '') + 'color:#141414}' +
      '.nvx-pack{position:relative;border:1.5px solid #e5e5e5!important;border-radius:14px!important;padding:13px 14px 13px 44px!important;transition:background-color .35s ease,border-color .35s ease,transform .35s ease!important}' +
      '.nvx-pack:before{content:"";position:absolute;left:14px;top:50%;width:18px;height:18px;margin-top:-9px;border-radius:50%;border:2px solid #c4c4c4;box-sizing:border-box;transition:border-color .3s ease,transform .3s ease}' +
      '.nvx-pack.nvx-on{border-color:#141414!important;background:#fafafa!important;transform:scale(1.015)}.nvx-pack.nvx-on:before{border:6px solid #141414;transform:scale(1.08)}' +
      '.nvx-pack .nvx-tag{background:' + T.verde + '!important;color:#fff!important;border-radius:4px!important;letter-spacing:.06em}' +
      // Botón de compra con brillo que lo cruza (E5) y "Agregado ✓" con onda (E10)
      '#single-product .js-addtocart{position:relative;overflow:hidden;background:' + C + '!important;color:' + T.CT + '!important;border:0!important;border-radius:' + (T.osc ? '10px' : '12px') + '!important;font:800 14px/1 Inter,sans-serif!important;letter-spacing:.08em!important;text-transform:uppercase!important;min-height:52px;transition:background-color .3s ease!important}' +
      '.nvx-brillo:after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.38),transparent);transform:skewX(-18deg);animation:nvx-brillo 5.5s linear infinite;pointer-events:none}' +
      '@keyframes nvx-brillo{0%{left:-60%}22%{left:130%}100%{left:130%}}' +
      '.nvx-onda{position:absolute;border-radius:50%;background:rgba(255,255,255,.55);transform:scale(0);animation:nvx-onda .6s linear;pointer-events:none}@keyframes nvx-onda{to{transform:scale(4);opacity:0}}' +
      '.nvx-ok{background:#16a34a!important}.nvx-ok:before{content:"Agregado ✓";position:absolute;inset:0;display:grid;place-items:center;background:#16a34a;color:#fff;font:800 14px/1 Inter,sans-serif;letter-spacing:.06em;z-index:2}' +
      // Barra de compra fija (E1): pastilla de color que entra desde abajo
      '.nvx-bar{transition:transform .5s cubic-bezier(.2,.8,.2,1)!important;background:transparent!important;border:0!important;box-shadow:none!important;padding:0 12px calc(12px + env(safe-area-inset-bottom,0px))!important;pointer-events:none}' +
      '.nvx-bar .nvx-bar-i{display:none}.nvx-bar button{pointer-events:auto;width:100%;display:flex;align-items:center;justify-content:center;gap:8px;border-radius:999px!important;padding:15px 18px!important;background:' + C + '!important;box-shadow:0 10px 26px rgba(0,0,0,.28);font:800 13px/1.1 Inter,sans-serif!important;letter-spacing:.02em;text-transform:none}' +
      '.nvx-bar button svg{width:18px;height:18px;flex:none}.nvx-bar button span{opacity:.85;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:62vw}' +
      '.nvx-trust{display:none!important}.nvx-cr-ficha .nvh-cr{background:#3b302b!important;box-shadow:none!important;border-radius:14px!important;padding:12px!important}.nvx-cr-ficha .nvh-cr-t{font:700 13px/1.2 Inter,sans-serif!important;text-transform:none!important}.nvx-cr-ficha .nvh-cr-n b{background:#5a4d46!important;border-radius:8px!important;min-width:40px!important;font-size:19px!important}');
    if (P.sello && d.titleEl) d.titleEl.insertAdjacentHTML('afterend', '<div class="nvx-ps0">' + esc(P.sello) + (P.estrellas ? '<i>★★★★★</i>' : '') + '</div>');
    var pb = d.priceBox, precio = d.precio;
    if (pb && precio) {
      var v = d.variant, lista = v && v.compare_at_price_number > precio ? v.compare_at_price_number : 0, h = '';
      var mejor = d.transf > 0 ? precio * (1 - d.transf / 100) : (lista ? precio : 0);
      var ref = d.transf > 0 ? precio : lista;
      if (mejor) {
        var off = Math.round((1 - mejor / ref) * 100);
        h += '<div class="lp"><i>' + PRO_IC.tag + '</i><div><small>' + (d.transf > 0 ? 'Precio de lista' : 'Antes') + '</small><b' + (d.transf > 0 ? '' : ' class="tch"') + '>' + money(ref) + '</b></div></div><span class="fl">⌄</span>' +
          '<div class="mp"><i>' + PRO_IC.escudo + '</i><div><small>Mejor precio</small><b class="nvx-cnt" data-v="' + Math.round(mejor) + '">' + money(mejor) + '</b><span>' + (d.transf > 0 ? 'Transferencia o depósito bancario' : 'Ahorrás ' + money(ref - mejor)) + '</span></div>' +
          '<div class="cin">' + off + '% OFF<small>aplicado</small></div></div>';
      } else {
        h += '<div class="lp"><i>' + PRO_IC.tag + '</i><div><small>Precio</small><b>' + money(precio) + '</b></div></div>';
      }
      if (d.cuotasSin > 1) h += '<span class="fl">⌄</span><div class="cq"><i>' + PRO_IC.tarjeta + '</i><div>' + d.cuotasSin + ' cuotas<br>sin interés<span>con débito / medios disponibles</span></div><strong>' + money(precio / d.cuotasSin) + '<small>por cuota</small></strong></div>';
      pb.insertAdjacentHTML('afterend', '<div class="nvx-esc">' + h + '</div><div class="nvx-3p">' +
        [[PRO_IC[P.paso1Icono] || PRO_IC.remera, (P.paso1 || 'Elegí color y talle')], [PRO_IC.carrito, 'Agregá al carrito'], [PRO_IC.camion, 'Recibí en tu casa']].map(function (x, i) {
          return '<div><em>' + (i + 1) + '</em><i>' + x[0] + '</i>' + esc(x[1]) + '</div>';
        }).join('') + '</div>');
      pb.style.display = 'none';
    }
  }

  // Abajo: secciones de la ficha Pro de lado a lado, con entrada al aparecer (E4) y la comparativa que se llena (E2/E3).
  function fichaProAbajo(root, d) {
    var P = NEVUX.pro || {}, T = proTema(), C = T.C, CT = T.CT, money = d.money, esc = d.esc;
    var tc = T.osc ? 'text-transform:uppercase;font-weight:400;letter-spacing:.005em;' : 'font-weight:800;letter-spacing:-.015em;';
    hCss('nvx-pb-css',
      'html,body{overflow-x:clip}' +
      '.nvx-pro{position:relative;left:50%;width:100vw;margin:26px 0 0 -50vw;background:' + T.bg + ';color:' + T.tx + ';font-family:Inter,sans-serif;text-align:left}' +
      '.nvx-pro *{box-sizing:border-box}.nvx-pro-in{max-width:720px;margin:0 auto;padding:46px 16px 60px}' +
      '.nvx-pro section{margin:0 0 58px}.nvx-pro section:last-child{margin-bottom:0}' +
      '.nvx-pro .eb{font:700 10.5px/1 Inter,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:' + (T.osc ? '#bdbdbd' : C) + ';margin:0 0 12px;text-align:center}' +
      '.nvx-pro h2{margin:0 0 10px;font:' + (P.fuenteTitulo ? T.pesoTit + ' ' : '') + 'clamp(30px,8.4vw,46px)/1 ' + T.tit + ';' + tc + 'text-align:center;color:' + T.tx + '}' +
      '.nvx-pro p.bj{margin:0 auto 22px;max-width:520px;text-align:center;font-size:14.5px;line-height:1.55;color:' + T.sub + '}' +
      '.nvx-pro .bt{position:relative;overflow:hidden;display:block;width:100%;background:' + C + ';color:' + CT + '!important;border:0;border-radius:' + (T.osc ? '10px' : '12px') + ';padding:17px 20px;font:800 14px/1 Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase;text-align:center;cursor:pointer;text-decoration:none!important}' +
      '.nvx-pro .pls{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}.nvx-pro .pls span{display:inline-flex;align-items:center;gap:6px;border:1px solid ' + T.borde + ';border-radius:999px;padding:7px 12px;font:700 12px/1 Inter,sans-serif;color:' + T.tx + '}.nvx-pro .pls span.ac{background:' + C + ';border-color:' + C + ';color:' + CT + '}' +
      '.nvx-pro .g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
      '.nvx-pro .ck{display:flex;gap:10px;align-items:center;background:' + T.card + ';border:1px solid ' + T.borde + ';border-radius:14px;padding:14px 12px;font:700 13.5px/1.25 Inter,sans-serif}' +
      '.nvx-pro .ck i{flex:none;width:22px;height:22px;border-radius:50%;background:' + T.tx + ';color:' + T.bg + ';display:grid;place-items:center}.nvx-pro .ck i svg{width:13px;height:13px}' +
      '.nvx-pro .pres h2{text-align:left}.nvx-pro .pres .eb{text-align:left}.nvx-pro .pres .st{color:#facc15;letter-spacing:.12em;margin:4px 0 10px}.nvx-pro .pres .sb{font:800 13.5px/1.3 Inter,sans-serif;margin:0 0 10px}' +
      '.nvx-pro .pres p.tx{font-size:15px;line-height:1.6;color:' + T.sub + ';margin:0 0 18px}.nvx-pro .pres .bt{margin-top:16px}' +
      '.nvx-pro .ft{position:relative;border-radius:18px;overflow:hidden;background:#fff}.nvx-pro .ft img{display:block;width:100%;aspect-ratio:1;object-fit:contain;background:#fff}' +
      '.nvx-pro .ft div{position:absolute;left:14px;right:14px;bottom:14px;background:rgba(70,70,70,.9);color:#fff;border-radius:12px;padding:12px 14px;font:800 14px/1.3 Inter,sans-serif}.nvx-pro .ft div small{display:block;font-weight:500;font-size:11.5px;opacity:.85;margin-top:4px}' +
      '.nvx-pro .cf{display:flex;gap:10px;align-items:center;background:' + T.card + ';border:1px solid ' + T.borde + ';border-radius:14px;padding:14px 12px}.nvx-pro .cf i{flex:none;width:22px;height:22px;color:' + T.tx + '}.nvx-pro .cf svg{width:22px;height:22px}' +
      '.nvx-pro .cf b{display:block;font:800 13.5px/1.2 Inter,sans-serif}.nvx-pro .cf small{display:block;font-size:11.5px;color:' + T.sub + ';margin-top:2px}' +
      '.nvx-pro .pb{background:' + T.card + ';border:1px solid ' + T.borde + ';border-radius:14px;padding:14px 12px}.nvx-pro .pb i{display:block;width:18px;height:18px;color:#ef4444;margin-bottom:8px}.nvx-pro .pb i svg{width:18px;height:18px}' +
      '.nvx-pro .pb b{display:block;font:800 13.5px/1.25 Inter,sans-serif}.nvx-pro .pb span{display:block;font-size:12px;line-height:1.45;color:' + T.sub + ';margin-top:5px}' +
      '.nvx-pro .so{margin-top:14px;border-radius:16px;padding:18px 18px;text-align:' + (T.osc ? 'center' : 'left') + ';' + (T.osc ? 'background:#fff;color:#111;font:800 15px/1.4 Inter,sans-serif' : 'background:#fff;border:2px solid ' + C + ';color:#141414') + '}' +
      '.nvx-pro .so .sh{display:flex;align-items:center;gap:10px;margin-bottom:10px;font:700 10.5px/1 Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:' + C + '}.nvx-pro .so .sh i{width:30px;height:30px;border-radius:9px;background:' + C + ';color:' + CT + ';display:grid;place-items:center}.nvx-pro .so .sh i svg{width:16px;height:16px}' +
      '.nvx-pro .so b{display:block;font:800 17px/1.25 Inter,sans-serif;margin-bottom:10px}.nvx-pro .so p{display:flex;gap:10px;margin:0 0 10px;font-size:14px;line-height:1.45}.nvx-pro .so p i{flex:none;width:20px;height:20px;border-radius:50%;background:' + C + ';color:' + CT + ';display:grid;place-items:center;margin-top:1px}.nvx-pro .so p i svg{width:11px;height:11px}' +
      '.nvx-pro .tabs{display:flex;gap:6px;justify-content:center;background:' + T.suave + ';border-radius:999px;padding:5px;width:max-content;max-width:100%;margin:0 auto 14px;overflow-x:auto}' +
      '.nvx-pro .tabs button{border:0;background:transparent;color:' + T.sub + ';border-radius:999px;padding:9px 14px;font:800 11px/1 Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;transition:background-color .3s,color .3s;white-space:nowrap}.nvx-pro .tabs button.on{background:' + (T.osc ? '#fff' : C) + ';color:' + (T.osc ? '#111' : CT) + '}' +
      '.nvx-pro .vis{border-radius:18px;overflow:hidden;background:#fff}.nvx-pro .vis img{display:block;width:100%;aspect-ratio:1;object-fit:contain;transition:opacity .35s ease}' +
      '.nvx-pro .vtx{background:' + T.card + ';border:1px solid ' + T.borde + ';border-radius:0 0 18px 18px;margin-top:-18px;padding:30px 16px 16px}.nvx-pro .vtx b{display:block;font:800 18px/1.2 Inter,sans-serif}.nvx-pro .vtx span{display:block;font-size:13.5px;line-height:1.5;color:' + T.sub + ';margin-top:6px}' +
      '.nvx-pro .pq{background:' + (T.osc ? '#fff' : 'transparent') + ';' + (T.osc ? 'color:#111;' : '') + 'border-radius:14px;padding:' + (T.osc ? '16px 14px' : '6px 2px') + '}.nvx-pro .pq i{display:block;width:22px;height:22px;color:' + C + ';margin-bottom:10px}.nvx-pro .pq i svg{width:22px;height:22px}' +
      '.nvx-pro .pq b{display:block;font:800 14.5px/1.25 Inter,sans-serif}.nvx-pro .pq span{display:block;font-size:12.5px;line-height:1.5;color:' + (T.osc ? '#555' : T.sub) + ';margin-top:6px}' +
      // Comparativa: la columna de la marca se llena de abajo hacia arriba y los tildes saltan con rebote
      '.nvx-pro .cmp{position:relative;background:' + (T.osc ? '#fff' : 'transparent') + ';color:' + (T.osc ? '#111' : T.tx) + ';border-radius:18px;padding:16px 10px 8px}' +
      '.nvx-pro .cmp table{position:relative;z-index:1;width:100%;border-collapse:collapse}.nvx-pro .cmp th{font:700 9.5px/1.2 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;padding:10px 6px;color:#8a8a8a}' +
      '.nvx-pro .cmp td{padding:13px 6px;font:500 13px/1.35 Inter,sans-serif;vertical-align:middle}.nvx-pro .cmp td.o{color:#9a9a9a;text-decoration:line-through;width:40%}.nvx-pro .cmp td.m{font-weight:800;width:44%}' +
      '.nvx-pro .cmp.cl td.f{font-weight:700;width:46%}.nvx-pro .cmp.cl td.m,.nvx-pro .cmp.cl td.x{text-align:center;width:27%}.nvx-pro .cmp.cl th.m{color:' + CT + ';opacity:0;transition:opacity .4s ease .15s}.nvx-pro .cmp.cl.go th.m{opacity:1}' +
      '.nvx-pro .cmp .ci{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;opacity:0;transform:scale(.3);transition:opacity .35s ease,transform .35s cubic-bezier(.175,.885,.32,1.275)}.nvx-pro .cmp .ci svg{width:12px;height:12px}' +
      '.nvx-pro .cmp .ci.ok{background:' + (T.osc ? C : '#fff') + ';color:' + (T.osc ? CT : C) + '}.nvx-pro .cmp .ci.no{color:#ef4444}.nvx-pro .cmp.go .ci{opacity:1;transform:none}' +
      '.nvx-pro .cmp .col{position:absolute;z-index:0;top:8px;bottom:8px;border-radius:16px;background:' + C + ';transform:scaleY(0);transform-origin:50% 100%;transition:transform 1.4s cubic-bezier(.3,.8,.2,1)}.nvx-pro .cmp.go .col{transform:none}' +
      '.nvx-pro .rvs{display:grid;grid-auto-flow:column;grid-auto-columns:82%;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -16px;padding:4px 16px 8px}.nvx-pro .rvs::-webkit-scrollbar{display:none}' +
      '.nvx-pro .rv{scroll-snap-align:start;background:' + T.card + ';border:1px solid ' + T.borde + ';border-radius:16px;overflow:hidden}.nvx-pro .rv img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover}.nvx-pro .rv div{padding:14px}' +
      '.nvx-pro .rv .s{color:' + (T.osc ? '#facc15' : C) + ';letter-spacing:.1em}.nvx-pro .rv b{display:block;font:800 15px/1.25 Inter,sans-serif;margin:6px 0}.nvx-pro .rv p{margin:0;font-size:13.5px;line-height:1.5;color:' + T.sub + '}.nvx-pro .rv small{display:block;margin-top:10px;font:700 12.5px/1.3 Inter,sans-serif}.nvx-pro .rv small em{display:block;font-style:normal;font-weight:500;color:' + T.sub + '}' +
      '.nvx-pro .of{border-radius:22px;padding:30px 18px;text-align:center;' + (T.osc ? 'background:#111;border:1px solid rgba(255,255,255,.1)' : 'background:' + C + ';color:' + CT) + '}' +
      '.nvx-pro .of .eb{color:' + (T.osc ? '#bdbdbd' : CT) + ';' + (T.osc ? '' : 'display:table;margin:0 auto 14px;background:rgba(255,255,255,.18);padding:7px 12px;border-radius:999px') + '}.nvx-pro .of h2{color:' + (T.osc ? '#fff' : CT) + '}.nvx-pro .of p.bj{color:' + (T.osc ? '#bdbdbd' : CT) + ';opacity:.92}' +
      '.nvx-pro .of .rc{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:16px;margin:0 0 16px}.nvx-pro .of .rc b{display:block;font:' + (T.osc ? '400 22px/1 Anton,sans-serif;text-transform:uppercase' : '800 17px/1 Inter,sans-serif') + '}.nvx-pro .of .rc span{display:block;font-size:13px;color:#bdbdbd;margin-top:8px}' +
      '.nvx-pro .of .pls{justify-content:center;margin:0 0 16px}.nvx-pro .of .bt{' + (T.osc ? '' : 'background:#fff;color:' + C + '!important;box-shadow:0 10px 24px rgba(0,0,0,.18);text-transform:none;letter-spacing:0;font-size:16px') + '}' +
      '.nvx-pro .of ul{list-style:none;margin:16px 0 0;padding:0;font:700 13px/1.9 Inter,sans-serif}' +
      '.nvx-pro .fq details{border-bottom:1px solid ' + T.borde + '}.nvx-pro .fq summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:12px;padding:16px 0;font:700 14.5px/1.35 Inter,sans-serif}' +
      '.nvx-pro .fq summary::-webkit-details-marker{display:none}.nvx-pro .fq summary em{flex:none;width:22px;height:22px;border-radius:50%;background:' + T.tx + ';color:' + T.bg + ';display:grid;place-items:center;font:800 12px/1 Inter,sans-serif;font-style:normal}' +
      '.nvx-pro .fq summary:after{content:"+";margin-left:auto;font-size:22px;font-weight:300;transition:transform .3s}.nvx-pro .fq details[open] summary:after{transform:rotate(45deg)}.nvx-pro .fq details div{padding:0 0 16px 34px;font-size:14px;line-height:1.55;color:' + T.sub + '}' +
      // Entrada al aparecer en pantalla (E4): sube y aparece con rebote
      '.nvx-pro .rev{opacity:0;transform:translateY(26px);transition:opacity .6s ease,transform .6s cubic-bezier(.175,.885,.32,1.275)}.nvx-pro .rev.vis-on{opacity:1;transform:none}' +
      // Comparativa atada al scroll: la columna de la marca baja a medida que se baja y cada tilde aparece cuando la columna llega a su fila
      '.nvx-pro .cmp.sc .col{transform-origin:50% 0;transition:transform .12s linear}.nvx-pro .cmp.sc.go .ci{opacity:0;transform:scale(.3)}.nvx-pro .cmp.sc tr.on .ci{opacity:1;transform:none;transition-delay:0s!important}' +
      // Movimiento premium: línea dorada que se dibuja bajo cada título, tarjetas que entran de a una, foto con zoom lento e íconos que se dibujan
      '.nvx-pro h2:after{content:"";display:block;width:0;height:2px;margin:14px auto 0;background:linear-gradient(90deg,transparent,' + (P.dorado || '#c9a227') + ',transparent);transition:width 1.2s cubic-bezier(.2,.7,.2,1) .25s}' +
      '.nvx-pro .pres h2:after{margin-left:0;background:linear-gradient(90deg,' + (P.dorado || '#c9a227') + ',transparent)}.nvx-pro .rev.vis-on h2:after{width:120px}' +
      '.nvx-pro .rev .g2>*{opacity:0;transform:translateY(18px) scale(.97);transition:opacity .55s ease,transform .55s cubic-bezier(.2,.8,.2,1)}.nvx-pro .rev.vis-on .g2>*{opacity:1;transform:none}' +
      '.nvx-pro .rev.vis-on .g2>*:nth-child(2){transition-delay:.12s}.nvx-pro .rev.vis-on .g2>*:nth-child(3){transition-delay:.24s}.nvx-pro .rev.vis-on .g2>*:nth-child(4){transition-delay:.36s}.nvx-pro .rev.vis-on .g2>*:nth-child(5){transition-delay:.48s}' +
      '.nvx-pro .ft img{transform:scale(1.12);transition:transform 6s cubic-bezier(.2,.7,.2,1)}.nvx-pro .rev.vis-on .ft img{transform:scale(1)}' +
      '.nvx-pro .pq i svg{stroke-dasharray:80;stroke-dashoffset:80}.nvx-pro .rev.vis-on .pq i svg{animation:nvxDib 1.6s linear forwards}@keyframes nvxDib{to{stroke-dashoffset:0}}' +
      '@media (prefers-reduced-motion:reduce){.nvx-pro .rev,.nvx-pro .cmp .col,.nvx-pro .cmp .ci,.nvx-pro .rev .g2>*,.nvx-pro .ft img{transition:none;opacity:1;transform:none}.nvx-pro .pq i svg{stroke-dashoffset:0;animation:none}.nvx-brillo:after{animation:none}}');
    // Fotos reales del producto
    var fotos = [];
    [].forEach.call(root.querySelectorAll('.js-product-slide img, .js-swiper-product img, img[data-srcset*="/products/"], img[src*="/products/"], .gal img'), function (im) {
      var ss = im.getAttribute('data-srcset') || im.getAttribute('srcset') || '';
      var src = ss ? ss.split(',').pop().trim().split(' ')[0] : (im.getAttribute('data-src') || im.getAttribute('src') || '');
      if (!src || /data:image|placeholder/.test(src)) return;
      src = src.replace(/^\/\//, 'https://');
      var key = src.replace(/-\d+-\d+\.(webp|jpg|jpeg|png)/i, '').replace(/\?.*$/, '');
      if (!fotos.some(function (f) { return f.k === key; })) fotos.push({ k: key, s: src });
    });
    fotos = fotos.map(function (f) { return f.s; });
    if (!fotos.length) { var og = document.querySelector('meta[property="og:image"]'); if (og) fotos.push(og.content); }
    var nombre = d.titleEl ? d.titleEl.textContent.trim() : '';
    var sec = function (cls, eb, h, bj, body) {
      return '<section class="rev ' + (cls || '') + '">' + (eb ? '<div class="eb">' + esc(eb) + '</div>' : '') + (h ? '<h2>' + esc(h) + '</h2>' : '') + (bj ? '<p class="bj">' + esc(bj) + '</p>' : '') + body + '</section>';
    };
    var pastillas = function (acento) {
      var a = [];
      if (d.cuotasSin > 1) a.push('<span>💳 ' + d.cuotasSin + ' cuotas sin interés</span>');
      a.push('<span>🚚 ' + esc(P.envios || 'Envíos a todo el país') + '</span>');
      if (d.transf > 0) a.push('<span' + (acento ? ' class="ac"' : '') + '>⚡ ' + d.transf + '% OFF transferencia</span>');
      return '<div class="pls">' + a.join('') + '</div>';
    };
    var html = '';
    // 1) Presentación: título grande, texto, 4 tarjetas con tilde, botón y pastillas
    var PR = P.presentacion;
    if (PR && PR.titulo) {
      html += '<section class="rev pres">' + '<div class="eb">' + esc(PR.etiqueta || nombre) + '</div><h2>' + esc(PR.titulo) + '</h2>' +
        (P.estrellas ? '<div class="st">★★★★★</div>' : '') + (PR.resumen ? '<div class="sb">' + esc(PR.resumen) + '</div>' : '') +
        (PR.texto ? '<p class="tx">' + esc(PR.texto) + '</p>' : '') +
        (PR.puntos && PR.puntos.length ? '<div class="g2">' + PR.puntos.slice(0, 4).map(function (t) { return '<div class="ck"><i>' + PRO_IC.check + '</i>' + esc(t) + '</div>'; }).join('') + '</div>' : '') +
        '<button type="button" class="bt nvx-brillo nvx-pro-go">' + esc(PR.boton || 'Comprar ahora') + '</button>' + pastillas(true) + '</section>';
    }
    // 1b) Modo festivo (Navidad): sección de regalo con cuenta regresiva real hasta la fecha
    var FE = festivoActivo();
    if (FE && FE.seccion) {
      var FS = FE.seccion;
      html += '<section class="rev nvx-fe-s"><div class="nvx-fe-c"><div class="nvx-fe-reg">' + FE_REGALO + '</div>' +
        '<div class="eb">' + esc(FS.etiqueta || 'Navidad') + '</div><h2>' + esc(FS.titulo || 'Este año, regalá algo que se use todos los días') + '</h2>' +
        (FS.texto ? '<p class="bj">' + esc(FS.texto) + '</p>' : '') +
        (FE.fecha ? '<div class="nvx-fe-cr" data-h="' + esc(FE.fecha) + '"><small>' + esc(FS.cuentaTexto || 'Faltan para Nochebuena') + '</small><div><span><b>0</b>días</span><span><b>0</b>hs</span><span><b>0</b>min</span><span><b>0</b>seg</span></div></div>' : '') +
        '<button type="button" class="bt nvx-brillo nvx-pro-go">' + esc(FS.boton || 'Quiero regalarlo') + '</button></div></section>';
    }
    // 2) Foto del producto con el recuadro de transferencia
    if (fotos[0] && (d.transf > 0 || d.cuotasSin > 1)) {
      html += '<section class="rev"><div class="ft"><img src="' + esc(fotos[0]) + '" alt="" loading="lazy"><div>' +
        (d.transf > 0 ? d.transf + '% OFF pagando por transferencia' : d.cuotasSin + ' cuotas sin interés') +
        '<small>' + (d.transf > 0 && d.cuotasSin > 1 ? 'O con tarjeta, en ' + d.cuotasSin + ' cuotas sin interés.' : d.transf > 0 ? 'Te queda en ' + money(d.precio * (1 - d.transf / 100)) : 'Precio final ' + money(d.precio)) + '</small></div></div></section>';
    }
    // 3) Confianza en 2×2
    var CF = P.confianza || [
      { icono: 'camion', titulo: 'Envíos', texto: 'A todo el país' },
      { icono: 'escudo', titulo: 'Compra segura', texto: 'Pago protegido' }
    ].concat(d.cuotasSin > 1 ? [{ icono: 'tarjeta', titulo: d.cuotasSin + ' cuotas', texto: 'Sin interés' }] : [])
     .concat(NEVUX.whatsapp ? [{ icono: 'chat', titulo: 'Atención', texto: 'Por WhatsApp' }] : []);
    if (CF.length) html += '<section class="rev"><div class="g2">' + CF.slice(0, 4).map(function (c) { return '<div class="cf"><i>' + (PRO_IC[c.icono] || PRO_IC.check) + '</i><div><b>' + esc(c.titulo) + '</b><small>' + esc(c.texto || '') + '</small></div></div>'; }).join('') + '</div></section>';
    // 4) El problema y la solución
    var PB = P.problema;
    if (PB && PB.items && PB.items.length) {
      var sol = PB.solucion;
      var solHtml = '';
      if (sol) {
        if (typeof sol === 'string') solHtml = '<div class="so">' + esc(sol) + '</div>';
        else solHtml = '<div class="so"><div class="sh"><i>' + PRO_IC.check + '</i>' + esc(sol.etiqueta || 'La solución') + '</div><b>' + esc(sol.titulo || '') + '</b>' + (sol.items || []).map(function (t) { return '<p><i>' + PRO_IC.check + '</i>' + esc(t) + '</p>'; }).join('') + '</div>';
      }
      html += sec('', PB.etiqueta || 'El problema', PB.titulo, PB.bajada, '<div class="g2">' + PB.items.slice(0, 4).map(function (x) {
        return '<div class="pb"><i>' + PRO_IC.cruz + '</i><b>' + esc(x.titulo || x) + '</b>' + (x.texto ? '<span>' + esc(x.texto) + '</span>' : '') + '</div>';
      }).join('') + '</div>' + solHtml);
    }
    // 5) En acción: pestañas que cambian la foto
    var GA = P.galeria;
    if (GA && GA.items && GA.items.length && fotos.length) {
      html += sec('', GA.etiqueta || 'En acción', GA.titulo || 'Miralo de todos los lados', GA.bajada, '<div class="tabs">' + GA.items.map(function (it, i) {
        return '<button type="button" data-i="' + i + '"' + (i ? '' : ' class="on"') + '>' + esc(it.tab) + '</button>';
      }).join('') + '</div><div class="vis"><img src="' + esc(fotos[0]) + '" alt="" loading="lazy"></div><div class="vtx"><b>' + esc(GA.items[0].titulo || '') + '</b><span>' + esc(GA.items[0].texto || '') + '</span></div>');
    }
    // 6) Por qué este: 4 detalles
    var PQ = P.porque;
    if (PQ && PQ.items && PQ.items.length) {
      var icp = ['estrella', 'escudo', 'rayo', 'corazon'];
      html += sec('', PQ.etiqueta || 'Por qué este', PQ.titulo, PQ.bajada, '<div class="g2">' + PQ.items.slice(0, 4).map(function (x, i) {
        return '<div class="pq">' + (T.osc ? '' : '<i>' + PRO_IC[x.icono || icp[i]] + '</i>') + '<b>' + esc(x.titulo) + '</b>' + (x.texto ? '<span>' + esc(x.texto) + '</span>' : '') + '</div>';
      }).join('') + '</div>');
    }
    // 7) Comparativa
    var CM = NEVUX.comparativa;
    if (CM && CM.filas && CM.filas.length) {
      var tabla;
      if (T.osc) {
        tabla = '<div class="cmp os"><table><tr><th>' + esc(CM.otro || 'Genérico') + '</th><th>' + esc(CM.marca || 'Nosotros') + '</th></tr>' + CM.filas.map(function (f, i) {
          var o = (CM.otroFilas && CM.otroFilas[i]) || '—';
          return '<tr><td class="o">' + esc(o) + '</td><td class="m"><span class="ci ok" style="transition-delay:' + (350 + i * 120) + 'ms">' + PRO_IC.check + '</span> ' + esc(f) + '</td></tr>';
        }).join('') + '</table></div>';
      } else {
        tabla = '<div class="cmp cl"><span class="col"></span><table><tr><th></th><th class="m">' + esc(CM.marca || 'Nosotros') + '</th><th>' + esc(CM.otro || 'Genérico') + '</th></tr>' + CM.filas.map(function (f, i) {
          return '<tr><td class="f">' + esc(f) + '</td><td class="m"><span class="ci ok" style="transition-delay:' + (350 + i * 120) + 'ms">' + PRO_IC.check + '</span></td><td class="x"><span class="ci no" style="transition-delay:' + (450 + i * 120) + 'ms">' + PRO_IC.cruz + '</span></td></tr>';
        }).join('') + '</table></div>';
      }
      html += sec('', CM.etiqueta || 'Comparativa', CM.titulo || '¿Por qué este?', CM.bajada, tabla);
    }
    // 8) Reseñas (solo reales)
    var RS = (NEVUX.resenas || []).filter(function (r) { return r && r.texto; });
    if (RS.length) {
      html += sec('', P.resenasEtiqueta || 'Reseñas', P.resenasTitulo || 'Lo que dicen nuestros clientes', P.resenasBajada || '', '<div class="rvs">' + RS.map(function (r) {
        var n = Math.max(1, Math.min(5, r.estrellas || 5));
        return '<div class="rv">' + (r.foto ? '<img src="' + esc(r.foto) + '" alt="" loading="lazy">' : '') + '<div><span class="s">' + '★★★★★'.slice(0, n) + '</span>' + (r.titulo ? '<b>' + esc(r.titulo) + '</b>' : '') +
          '<p>' + esc(r.texto) + '</p><small>' + esc(r.nombre || '') + (r.verificada ? '<em>✓ Compra verificada</em>' : (r.lugar ? '<em>' + esc(r.lugar) + '</em>' : '')) + '</small></div></div>';
      }).join('') + '</div>');
    }
    // 9) Oferta final ("Llevalo hoy" / "Último paso")
    var OF = P.oferta || {};
    if (OF.titulo !== false) {
      var tOf = OF.titulo || (T.osc ? 'Llevalo hoy.' : 'Llevalo hoy y notalo desde el primer uso');
      var bOf = OF.texto || (d.transf > 0 ? 'Pagando por transferencia te llevás un ' + d.transf + '% de descuento.' : 'Si tenés una duda antes de comprar, escribinos y te respondemos.');
      html += '<section class="rev"><div class="of"><div class="eb">' + esc(OF.etiqueta || (T.osc ? 'Oferta' : 'Último paso')) + '</div><h2>' + esc(tOf) + '</h2><p class="bj">' + esc(bOf) + '</p>' +
        (T.osc && OF.recibis !== false ? '<div class="rc"><b>Qué recibís</b><span>' + esc(OF.recibis || (nombre + ' en la variante que elijas.')) + '</span></div>' + pastillas(true) : '') +
        '<button type="button" class="bt nvx-brillo nvx-pro-go">' + esc(OF.boton || (T.osc ? 'Lo quiero' : 'Agregar al carrito')) + '</button>' +
        (T.osc ? '' : '<ul>' + (OF.garantias || ['Envíos a todo el país', 'Compra protegida', 'Cambios sin vueltas']).map(function (g) { return '<li>✓ ' + esc(g) + '</li>'; }).join('') + '</ul>') + '</div></section>';
    }
    // 10) Preguntas frecuentes
    var FQ = (NEVUX.faq || []).slice();
    if (NEVUX.faqDevoluciones) FQ.push({ p: '¿Puedo devolverlo si me arrepiento?', r: 'Sí. Tenés 10 días corridos desde que lo recibís para arrepentirte (art. 34 de la Ley 24.240). Escribinos y te indicamos cómo devolverlo.' });
    if (FQ.length) html += sec('', 'Preguntas frecuentes', P.faqTitulo || 'Antes de comprar', '', '<div class="fq">' + FQ.map(function (f) { return '<details><summary><em>?</em>' + esc(f.p) + '</summary><div>' + esc(f.r) + '</div></details>'; }).join('') + '</div>');
    if (!html) return;
    root.insertAdjacentHTML('afterend', '<div class="nvx-pro"><div class="nvx-pro-in">' + html + '</div></div>');
    var box = document.querySelector('.nvx-pro');
    // Entrada al aparecer y comparativa que se llena (una sola vez, cuando entra en pantalla)
    var cmp = box.querySelector('.cmp.cl');
    if (cmp) {
      var col = cmp.querySelector('.col'), th = cmp.querySelector('th.m');
      var ubicar = function () { col.style.left = th.offsetLeft + 'px'; col.style.width = th.offsetWidth + 'px'; };
      ubicar(); window.addEventListener('resize', ubicar);
    }
    var cmpSc = cmp && P.comparativaScroll !== false && !(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches);
    if (cmpSc) {
      cmp.classList.add('sc');
      var filas = [].slice.call(cmp.querySelectorAll('tr')).slice(1), pend = false;
      var seguir = function () {
        pend = false;
        var r = cmp.getBoundingClientRect(), vh = window.innerHeight;
        // 0 cuando la tabla asoma por abajo de la pantalla, 1 cuando su final llega a unos 3/4 de la pantalla
        var k = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (r.height * 0.85 + vh * 0.05)));
        col.style.transform = 'scaleY(' + k.toFixed(3) + ')';
        cmp.classList.toggle('go', k > 0.02);
        var base = col.offsetTop, alto = col.offsetHeight || 1;
        filas.forEach(function (tr) { tr.classList.toggle('on', k * alto >= tr.offsetTop + tr.offsetHeight * 0.6 - base); });
      };
      var pedir = function () { if (!pend) { pend = true; requestAnimationFrame(seguir); } };
      window.addEventListener('scroll', pedir, { passive: true }); window.addEventListener('resize', pedir); seguir();
    }
    var mostrar = function (el) { el.classList.add('vis-on'); var c = el.querySelector('.cmp'); if (c && !cmpSc) setTimeout(function () { c.classList.add('go'); }, 250); };
    var revs = box.querySelectorAll('.rev');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { mostrar(e.target); io.unobserve(e.target); } }); }, { threshold: 0.18 });
      [].forEach.call(revs, function (s) { io.observe(s); });
    } else [].forEach.call(revs, mostrar);
    // Pestañas de "En acción"
    var tabs = box.querySelectorAll('.tabs button');
    [].forEach.call(tabs, function (b) {
      b.addEventListener('click', function () {
        var i = +b.getAttribute('data-i'), it = GA.items[i], im = box.querySelector('.vis img');
        [].forEach.call(tabs, function (x) { x.classList.toggle('on', x === b); });
        im.style.opacity = 0;
        setTimeout(function () { im.src = fotos[i % fotos.length]; im.style.opacity = 1; }, 200);
        box.querySelector('.vtx b').textContent = it.titulo || '';
        box.querySelector('.vtx span').textContent = it.texto || '';
      });
    });
    if (FE) festivoArrancar(box, FE, T);
    // Botones que llevan a la compra
    [].forEach.call(box.querySelectorAll('.nvx-pro-go'), function (b) {
      b.addEventListener('click', function () {
        var y = d.buyBtn.getBoundingClientRect().top + window.scrollY - window.innerHeight / 2;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      });
    });
  }

  // ===== MODO FESTIVO (NEVUX.festivo) =====
  // { desde, hasta, fecha (cuenta regresiva), nieve: true, guirnalda: true, sello: 'texto', seccion: { etiqueta, titulo, texto, boton, cuentaTexto } }
  // Solo se muestra entre "desde" y "hasta". La cuenta regresiva es hasta una fecha real (Nochebuena), no una promo inventada.
  var FE_REGALO = '<svg viewBox="0 0 120 120" aria-hidden="true"><g class="tp"><rect x="18" y="38" width="84" height="20" rx="4" fill="#b3261e"/><rect x="54" y="38" width="12" height="20" fill="#d4a017"/>' +
    '<path d="M60 38c-10-16-30-18-30-6 0 8 16 8 30 6zm0 0c10-16 30-18 30-6 0 8-16 8-30 6z" fill="none" stroke="#d4a017" stroke-width="5" stroke-linejoin="round"/></g>' +
    '<rect x="24" y="58" width="72" height="48" rx="4" fill="#c8102e"/><rect x="54" y="58" width="12" height="48" fill="#d4a017"/><rect x="24" y="58" width="72" height="6" fill="rgba(0,0,0,.15)"/></svg>';
  function festivoActivo() {
    var F = NEVUX.festivo; if (!F) return null;
    var t = Date.now();
    if (F.desde && t < new Date(F.desde).getTime()) return null;
    if (F.hasta && t > new Date(F.hasta).getTime()) return null;
    return F;
  }
  function festivoArrancar(box, F, T) {
    var DO = (NEVUX.pro && NEVUX.pro.dorado) || '#c9a227';
    hCss('nvx-fe-css',
      '.nvx-fe-s .nvx-fe-c{position:relative;overflow:hidden;border-radius:24px;padding:34px 18px 26px;text-align:center;color:#fbf6ec;background:radial-gradient(circle at 50% 0%,' + T.C + ' 0%,#14260d 75%);box-shadow:0 0 0 1px ' + DO + '55,0 24px 60px rgba(0,0,0,.25)}' +
      '.nvx-fe-s .nvx-fe-c:before{content:"";position:absolute;inset:10px;border:1px dashed ' + DO + '88;border-radius:18px;pointer-events:none}' +
      '.nvx-fe-s .eb{color:' + DO + '!important}.nvx-fe-s h2{color:#fbf6ec!important}.nvx-fe-s p.bj{color:rgba(251,246,236,.8)!important}' +
      '.nvx-fe-reg{width:96px;height:96px;margin:0 auto 10px;animation:nvxFlo 3.2s ease-in-out infinite}.nvx-fe-reg svg{width:100%;height:100%;overflow:visible}.nvx-fe-reg .tp{transform-origin:60px 58px;animation:nvxTapa 3.2s ease-in-out infinite}' +
      '@keyframes nvxFlo{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}@keyframes nvxTapa{0%,70%,100%{transform:none}80%{transform:translateY(-7px) rotate(-6deg)}90%{transform:translateY(-3px) rotate(3deg)}}' +
      '.nvx-fe-cr{margin:6px 0 20px}.nvx-fe-cr small{display:block;font:700 10px/1 Inter,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:' + DO + ';margin-bottom:10px}' +
      '.nvx-fe-cr div{display:flex;justify-content:center;gap:8px}.nvx-fe-cr span{min-width:62px;background:rgba(251,246,236,.1);border:1px solid rgba(251,246,236,.22);border-radius:12px;padding:10px 6px 8px;font:600 9.5px/1 Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:rgba(251,246,236,.7)}' +
      '.nvx-fe-cr b{display:block;font:800 26px/1 Inter,sans-serif;color:#fbf6ec;margin-bottom:6px;font-variant-numeric:tabular-nums}' +
      '.nvx-fe-s .bt{background:' + DO + '!important;color:#14260d!important;font-weight:800}' +
      // Guirnalda de luces arriba de la landing
      '.nvx-fe-g{position:absolute;left:0;right:0;top:0;height:34px;pointer-events:none;overflow:hidden}.nvx-fe-g svg{position:absolute;inset:0;width:100%;height:100%}' +
      '.nvx-fe-g i{position:absolute;width:8px;height:11px;margin-left:-4px;border-radius:50% 50% 45% 45%;animation:nvxLuz 1.6s ease-in-out infinite}.nvx-fe-g i:nth-of-type(3n+2){animation-delay:.5s}.nvx-fe-g i:nth-of-type(3n){animation-delay:1s}' +
      '@keyframes nvxLuz{0%,100%{opacity:1;box-shadow:0 0 8px 2px currentColor}50%{opacity:.35;box-shadow:none}}' +
      // Sello sobre la foto principal
      '.nvx-fe-sello{position:absolute;z-index:5;left:10px;top:10px;display:flex;align-items:center;gap:6px;background:#b3261e;color:#fff;border-radius:999px;padding:8px 13px;font:800 11px/1 Inter,sans-serif;letter-spacing:.06em;box-shadow:0 8px 18px rgba(0,0,0,.25);animation:nvxSel 2.8s ease-in-out infinite}' +
      '@keyframes nvxSel{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg) scale(1.04)}}' +
      '.nvx-fe-cv{position:fixed;inset:0;z-index:2;pointer-events:none}' +
      '@media (prefers-reduced-motion:reduce){.nvx-fe-reg,.nvx-fe-reg .tp,.nvx-fe-g i,.nvx-fe-sello{animation:none}.nvx-fe-cv{display:none}}');
    // Guirnalda
    if (F.guirnalda !== false && !box.querySelector('.nvx-fe-g')) {
      var cols = ['#c8102e', DO, '#3f7d2c'], luces = '', cable = 'M0 6';
      for (var i = 0; i < 22; i++) { var x = 2.3 + i * 4.55, y = 8 + Math.abs(Math.sin(i * 0.72)) * 10; cable += ' L' + x.toFixed(1) + ' ' + y.toFixed(1); luces += '<i style="left:' + x.toFixed(1) + '%;top:' + (y + 2).toFixed(1) + 'px;background:' + cols[i % 3] + ';color:' + cols[i % 3] + '"></i>'; }
      box.insertAdjacentHTML('afterbegin', '<div class="nvx-fe-g"><svg viewBox="0 0 100 34" preserveAspectRatio="none"><path d="' + cable + ' L100 6" stroke="#3a2a1a" stroke-width="1.2" fill="none" vector-effect="non-scaling-stroke"/></svg>' + luces + '</div>');
      box.style.paddingTop = '24px';
    }
    // Sello en la foto principal
    if (F.sello) {
      var gal = document.querySelector('[data-store^="product-image"], .js-swiper-product, .product-slider, .js-product-slide');
      if (gal && !document.querySelector('.nvx-fe-sello')) { var gp = gal.closest('[data-store^="product-image"]') || gal; if (getComputedStyle(gp).position === 'static') gp.style.position = 'relative'; gp.insertAdjacentHTML('afterbegin', '<div class="nvx-fe-sello">🎁 ' + hEsc(F.sello) + '</div>'); }
    }
    // Cuenta regresiva hasta la fecha real
    var cr = box.querySelector('.nvx-fe-cr');
    if (cr) {
      var fin = new Date(cr.getAttribute('data-h')).getTime(), bs = cr.querySelectorAll('b');
      var tic = function () { var r = Math.max(0, fin - Date.now()) / 1000; [Math.floor(r / 86400), Math.floor(r % 86400 / 3600), Math.floor(r % 3600 / 60), Math.floor(r % 60)].forEach(function (v, k) { bs[k].textContent = v; }); };
      tic(); setInterval(tic, 1000);
    }
    // Copos y destellos dorados que caen suaves (pocos, livianos, se frenan si la pestaña no se ve)
    if (F.nieve !== false && window.matchMedia && !matchMedia('(prefers-reduced-motion:reduce)').matches && !document.querySelector('.nvx-fe-cv')) {
      var cv = document.createElement('canvas'); cv.className = 'nvx-fe-cv'; document.body.appendChild(cv);
      var cx = cv.getContext('2d'), W, H, dpr = Math.min(2, window.devicePixelRatio || 1), ps = [];
      var tam = function () { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
      tam(); addEventListener('resize', tam);
      for (var k = 0; k < (W < 600 ? 26 : 44); k++) ps.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.4, v: .25 + Math.random() * .55, o: Math.random() * 6.28, d: Math.random() < .45 });
      var paso = function () {
        if (!document.hidden) {
          cx.clearRect(0, 0, W, H);
          ps.forEach(function (q) { q.y += q.v; q.o += .012; q.x += Math.sin(q.o) * .35; if (q.y > H + 6) { q.y = -6; q.x = Math.random() * W; }
            cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, 6.283); cx.fillStyle = q.d ? 'rgba(201,162,39,.55)' : 'rgba(160,170,150,.35)'; cx.fill(); });
        }
        requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    }
  }

  // Botón de compra: brillo que lo cruza, onda donde se toca y "Agregado ✓" (E5 y E10). No frena el envío del formulario.
  function proBoton(buyBtn) {
    buyBtn.classList.add('nvx-brillo');
    buyBtn.addEventListener('click', function (e) {
      var r = buyBtn.getBoundingClientRect(), s = Math.max(r.width, r.height), o = document.createElement('span');
      o.className = 'nvx-onda'; o.style.width = o.style.height = s + 'px';
      o.style.left = ((e.clientX || r.left + r.width / 2) - r.left - s / 2) + 'px'; o.style.top = ((e.clientY || r.top + r.height / 2) - r.top - s / 2) + 'px';
      buyBtn.appendChild(o); setTimeout(function () { o.remove(); }, 650);
      if (buyBtn.disabled || buyBtn.classList.contains('disabled')) return;
      setTimeout(function () { buyBtn.classList.add('nvx-ok'); setTimeout(function () { buyBtn.classList.remove('nvx-ok'); }, 1800); }, 250);
    });
  }

  function init() {
    Object.keys(NEVUX.porProducto || {}).forEach(function (k) {
      if (location.pathname.indexOf(k) > -1) {
        var o = NEVUX.porProducto[k];
        Object.keys(o).forEach(function (c) { NEVUX[c] = o[c]; });
      }
    });
    // Estilo fábrica: la ficha la arma initFabrica (sin packs, urgencia ni secciones extra)
    if (NEVUX.fabrica && NEVUX.fabrica.ficha) return;
    // Estilo perfumería: la ficha la arma initPerfumeria (sin urgencia, packs ni barra extra)
    if (NEVUX.perfumeria) return;
    var root = document.querySelector('#single-product, .js-product-detail');
    if (!root || root.getAttribute('data-nevux')) return;
    // En la home, si el cliente ocultó el producto principal de la plantilla (ocultar), no se arma la ficha ni su barra fija
    if (window.LS && LS.template === 'home' && !root.getClientRects().length) return;
    var buyBtn = root.querySelector('.js-addtocart.js-prod-submit-form, .js-addtocart, input[type="submit"][name="add"]');
    if (!buyBtn) return;
    root.setAttribute('data-nevux', '1');

    var C = NEVUX.color;
    var css =
      '.nvx-urg{background:#fff7ed;border:1px solid #fed7aa;border-radius:12px;padding:10px 12px;margin:0 0 14px;font:600 13px/1.3 ' + FONT + ';color:#c2410c}' +
      '.nvx-urg-top{display:flex;justify-content:space-between;gap:8px;margin-bottom:6px}' +
      '.nvx-urg-bg{height:7px;background:#ffedd5;border-radius:99px;overflow:hidden}' +
      '.nvx-urg-fill{height:100%;width:0;background:linear-gradient(90deg,#f59e0b,#ef4444);border-radius:99px;transition:width 1.6s ease}' +
      '.nvx-packs{margin:0 0 14px;font-family:' + FONT + '}' +
      '.nvx-packs-t{font-weight:700;font-size:14px;margin-bottom:8px;color:#111827}' +
      '.nvx-pack{display:flex;align-items:center;justify-content:space-between;gap:10px;border:2px solid #e5e7eb;border-radius:12px;padding:10px 12px;margin-bottom:8px;cursor:pointer;background:#fff;transition:border-color .2s,background .2s;color:#111827}' +
      '.nvx-pack.nvx-on{border-color:' + C + ';background:' + C + '12}' +
      '.nvx-pack b{display:block;font-size:14px}' +
      '.nvx-pack small{font-size:12px;color:#6b7280}' +
      '.nvx-pack .nvx-pr{text-align:right;font-weight:800;font-size:14px;white-space:nowrap}' +
      '.nvx-pack .nvx-pr s{display:block;font-weight:400;font-size:11px;color:#9ca3af}' +
      '.nvx-tag{display:inline-block;background:' + C + ';color:' + NEVUX.colorTexto + ';font-size:10px;font-weight:800;border-radius:6px;padding:2px 6px;margin-left:6px;vertical-align:middle}' +
      '.nvx-trust{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0;padding:12px 8px;background:#f9fafb;border-radius:12px;text-align:center;font:600 11px/1.3 ' + FONT + ';color:#374151}' +
      '.nvx-trust span{display:block;font-size:18px;margin-bottom:2px}' +
      '.nvx-bar{position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#fff;border-top:1px solid #e5e7eb;padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;justify-content:space-between;gap:10px;box-shadow:0 -4px 20px rgba(0,0,0,.08);transform:translateY(110%);transition:transform .3s ease;font-family:' + FONT + '}' +
      '.nvx-bar.nvx-show{transform:none}' +
      // El botón flotante de WhatsApp de la plantilla sube para no quedar tapado por la barra
      '.nvx-bar-on .btn-whatsapp,.nvx-bar-on .js-btn-whatsapp,.nvx-bar-on .whatsapp-float{transform:translateY(-74px);transition:transform .3s}' +
      '.nvx-bar-i{display:flex;align-items:center;gap:10px;min-width:0}' +
      '.nvx-bar-i img{width:42px;height:42px;border-radius:8px;object-fit:cover;flex:0 0 auto}' +
      '.nvx-bar-t{font-size:12px;font-weight:600;color:#111827;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
      '.nvx-bar-p{font-size:15px;font-weight:800;color:' + C + '}' +
      '.nvx-bar button{flex:0 0 auto;background:' + C + ';color:' + NEVUX.colorTexto + ';font-weight:800;font-size:13px;padding:12px 16px;border:0;border-radius:10px;cursor:pointer}' +
      '.nvx-best{margin:0 0 14px;font-family:' + FONT + ';color:#111827}' +
      '.nvx-best-tag{display:inline-block;background:' + C + ';color:' + NEVUX.colorTexto + ';font-size:11px;font-weight:800;letter-spacing:.06em;border-radius:5px;padding:3px 7px}' +
      '.nvx-best-p{font-size:30px;font-weight:900;line-height:1.1;margin:4px 0 2px}' +
      '.nvx-best-p em{font-style:normal;font-size:15px;font-weight:800;color:' + C + ';margin-left:6px}' +
      '.nvx-best small{font-size:13px;color:#4b5563}' +
      '.nvx-best small b{color:' + C + '}' +
      '.nvx-ship{border:1px solid #e5e7eb;border-radius:12px;padding:4px 12px;margin:0 0 14px;font:13px/1.35 ' + FONT + ';color:#111827}' +
      '.nvx-ship-r{display:flex;gap:10px;padding:9px 0}' +
      '.nvx-ship-r + .nvx-ship-r{border-top:1px solid #f3f4f6}' +
      '.nvx-ship-r > span{font-size:18px;line-height:1}' +
      '.nvx-ship-r b{color:' + C + '}' +
      '.nvx-ship-r small{display:block;color:#6b7280;font-size:12px}' +
      '.nvx-fs-bg{height:6px;background:#f3f4f6;border-radius:99px;overflow:hidden;margin-top:6px}' +
      '.nvx-fs-bg i{display:block;height:100%;background:' + C + ';border-radius:99px}' +
      '.nvx-wa{display:block;text-align:center;margin:-4px 0 14px;font:13px ' + FONT + ';color:#374151;text-decoration:none}' +
      '.nvx-wa b{text-decoration:underline}' +
      '.nvx-c{font-family:inherit;color:#111827;margin:8px 0 18px;min-width:0;max-width:100%}' +
      '.nvx-c *{box-sizing:border-box}' +
      '.nvx-sec{margin:0 0 22px}' +
      '.nvx-h{font-size:19px;font-weight:800;line-height:1.2;margin:0 0 10px;text-align:center}' +
      '.nvx-cinta{overflow:hidden;background:' + C + ';color:' + NEVUX.colorTexto + ';border-radius:10px;margin:0 0 22px;padding:9px 0;white-space:nowrap}' +
      '.nvx-cinta div{display:inline-block;animation:nvx-mq 28s linear infinite;font:800 12px/1 ' + FONT + ';letter-spacing:.08em;text-transform:uppercase}' +
      '.nvx-cinta span{margin:0 14px}' +
      '@keyframes nvx-mq{to{transform:translateX(-50%)}}' +
      '.nvx-card{background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:14px}' +
      '.nvx-tl-row{display:flex;gap:8px}' +
      '.nvx-tl-row input{flex:1;min-width:0;border:1px solid #d1d5db;border-radius:10px;padding:11px 12px;font-size:16px}' +
      '.nvx-tl-row button{background:' + C + ';color:' + NEVUX.colorTexto + ';border:0;border-radius:10px;padding:11px 16px;font:800 14px ' + FONT + ';cursor:pointer;opacity:1;text-transform:none;letter-spacing:0;width:auto;height:auto}' +
      '.nvx-tl-res{margin:10px 0 0;font-size:14px;text-align:center;min-height:20px}' +
      '.nvx-tl-res b{color:' + C + '}' +
      '.nvx-tl-tab{display:grid;grid-template-columns:repeat(auto-fit,minmax(58px,1fr));gap:6px;margin-top:10px}' +
      '.nvx-tl-tab div{border:1px solid #e5e7eb;border-radius:8px;padding:6px 4px;text-align:center;font-size:11px;color:#6b7280}' +
      '.nvx-tl-tab div b{display:block;font-size:14px;color:#111827}' +
      '.nvx-tl-tab div.nvx-on{border-color:' + C + ';background:' + C + '14}' +
      '.nvx-small{font-size:12px;color:#6b7280;text-align:center;margin:8px 0 0}' +
      '.nvx-ad{position:relative;border-radius:14px;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:pan-y}' +
      '.nvx-ad img{display:block;width:100%;height:auto;max-height:480px;object-fit:cover;pointer-events:none}' +
      '.nvx-ad .nvx-ad-d{position:absolute;inset:0;clip-path:inset(0 0 0 50%)}' +
      '.nvx-ad .nvx-ad-d img{width:100%;height:100%;object-fit:cover}' +
      '.nvx-ad-l{position:absolute;top:10px;z-index:2;background:rgba(0,0,0,.65);color:#fff;font-size:11px;font-weight:800;padding:4px 8px;border-radius:6px}' +
      '.nvx-ad-bar{position:absolute;top:0;bottom:0;left:50%;width:3px;margin-left:-1px;background:#fff;z-index:2;pointer-events:none}' +
      '.nvx-ad-bar:after{content:"↔";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:34px;height:34px;border-radius:50%;background:#fff;color:#111;display:grid;place-items:center;font-size:14px;box-shadow:0 2px 10px rgba(0,0,0,.3)}' +
      '.nvx-ad input{position:absolute;inset:0;width:100%;height:100%;opacity:0;margin:0;cursor:ew-resize;z-index:3}' +
      '.nvx-step{display:flex;gap:12px;align-items:flex-start;margin-bottom:10px}' +
      '.nvx-step i{flex:0 0 28px;height:28px;border-radius:50%;background:' + C + ';color:' + NEVUX.colorTexto + ';font-style:normal;font-weight:800;display:grid;place-items:center;font-size:13px}' +
      '.nvx-step b{display:block;font-size:15px}' +
      '.nvx-step p{margin:2px 0 0;font-size:13px;color:#4b5563}' +
      '.nvx-step img{display:block;width:100%;border-radius:10px;margin-top:8px}' +
      '.nvx-cmp{width:100%;border-collapse:collapse;font-size:13px}' +
      '.nvx-cmp th{font-size:12px;padding:8px 4px}' +
      '.nvx-cmp td{border-top:1px solid #f3f4f6;padding:10px 4px;text-align:center}' +
      '.nvx-cmp td:first-child{text-align:left;font-weight:600}' +
      '.nvx-cmp .nvx-m{background:' + C + '14;color:' + C + ';font-weight:900}' +
      '.nvx-cmp .nvx-x{color:#ef4444;font-weight:900}' +
      '.nvx-eb{font-size:11px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:' + C + ';text-align:center;margin:0 0 6px}' +
      '.nvx-ps{display:grid;gap:10px}' +
      '.nvx-ps>div{border-radius:14px;padding:14px 16px}' +
      '.nvx-ps b{display:block;font-size:13px;font-weight:900;letter-spacing:.08em;text-transform:uppercase;margin-bottom:8px}' +
      '.nvx-ps p{display:flex;gap:9px;margin:0 0 8px;font-size:14px;line-height:1.4}' +
      '.nvx-ps i{font-style:normal;font-weight:900;flex:none}' +
      '.nvx-ps-a{background:#fef2f2;border:1px solid #fecaca;color:#7f1d1d}.nvx-ps-a b,.nvx-ps-a i{color:#dc2626}' +
      '.nvx-ps-d{background:' + C + '12;border:1px solid ' + C + '55;color:#111827}.nvx-ps-d b,.nvx-ps-d i{color:' + C + '}' +
      '.nvx-spec{padding:4px 16px}.nvx-spec div{display:flex;justify-content:space-between;gap:12px;padding:11px 0;border-bottom:1px solid #f1f1f1;font-size:14px}.nvx-spec div:last-child{border:0}' +
      '.nvx-spec span{opacity:.6}.nvx-spec b{text-align:right}' +
      '.nvx-mu p{font-size:13.5px;opacity:.75;margin:0 0 10px;text-align:center}' +
      '.nvx-mu-in{display:flex;gap:8px;align-items:center}.nvx-mu-in input{flex:1;min-width:0;border:1px solid #d1d5db;border-radius:10px;padding:11px;font-size:16px;color:#111;background:#fff}' +
      '.nvx-mu-in span{font-size:13px;opacity:.6}.nvx-mu-in button{border:0;border-radius:10px;padding:12px 14px;background:' + C + ';color:' + NEVUX.colorTexto + ';font-weight:800;font-size:13px;cursor:pointer}' +
      '.nvx-mu-r{text-align:center;margin-top:12px}.nvx-mu-r svg{width:100%;max-width:300px;height:auto}' +
      '.nvx-mu-r .w{fill:#e8d5c0}.nvx-mu-r .c{fill:#d6d3cd;stroke:#8b867d;stroke-width:3;transition:r .5s}.nvx-mu-r .d{fill:#111;transition:r .5s}' +
      '.nvx-mu-r b{display:block;font-size:16px;margin-top:6px}.nvx-mu-r small{display:block;font-size:13px;opacity:.7;margin-top:2px}.nvx-mu-n{display:block;text-align:center;font-size:12px;opacity:.55;margin-top:10px}' +
      '.nvx-inc{display:grid;grid-template-columns:1fr 1fr;gap:10px}.nvx-inc>div{border:1px solid #e5e7eb;border-radius:14px;padding:14px;text-align:center}' +
      '.nvx-inc i{display:block;font-style:normal;font-size:24px}.nvx-inc b{display:block;font-size:13.5px;margin-top:6px}.nvx-inc small{display:block;font-size:12px;opacity:.65;margin-top:3px;line-height:1.35}' +
      '.nvx-rg{display:flex;gap:14px;align-items:center;border-radius:16px;padding:16px;background:' + C + '14;border:1px solid ' + C + '55}.nvx-rg i{font-style:normal;font-size:30px}' +
      '.nvx-rg b{display:block;font-size:15px}.nvx-rg p{margin:3px 0 0;font-size:13.5px;opacity:.75;line-height:1.4}' +
      '.nvx-cmpw{position:relative}' +
      '.nvx-cmpw .nvx-cmp{position:relative;z-index:1}' +
      '.nvx-cmp-bar{position:absolute;top:0;height:0;border-radius:12px;background:linear-gradient(180deg,' + C + '30,' + C + '55);box-shadow:inset 0 -4px 0 ' + C + ';pointer-events:none;transition:height .15s linear}' +
      '.nvx-cmp td.nvx-m{transition:transform .35s cubic-bezier(.2,1.6,.4,1),color .3s}' +
      '.nvx-cmpw.nvx-anim td.nvx-m{opacity:.35}' +
      '.nvx-cmpw.nvx-anim tr.nvx-on td.nvx-m{opacity:1;transform:scale(1.25)}' +
      '.nvx-rv{margin-bottom:10px}' +
      '.nvx-rv-h{display:flex;align-items:center;gap:10px;margin-bottom:6px}' +
      '.nvx-rv-h i{flex:0 0 34px;height:34px;border-radius:50%;background:' + C + ';color:' + NEVUX.colorTexto + ';font-style:normal;font-weight:800;display:grid;place-items:center}' +
      '.nvx-rv-h small{display:block;color:#6b7280;font-size:12px}' +
      '.nvx-rv-s{color:#f59e0b;font-size:13px}' +
      '.nvx-rv p{margin:6px 0 0;font-size:14px;line-height:1.45}' +
      '.nvx-rv em{display:block;margin-top:6px;font-style:normal;font-size:12px;color:#059669;font-weight:700}' +
      '.nvx-faq{border:1px solid #e5e7eb;border-radius:12px;margin-bottom:8px;background:#fff}' +
      '.nvx-faq summary{cursor:pointer;list-style:none;padding:13px 40px 13px 14px;font-weight:700;font-size:14px;position:relative}' +
      '.nvx-faq summary::-webkit-details-marker{display:none}' +
      '.nvx-faq summary:after{content:"+";position:absolute;right:14px;top:50%;transform:translateY(-50%);font-size:20px;color:' + C + '}' +
      '.nvx-faq[open] summary:after{content:"−"}' +
      '.nvx-faq div{padding:0 14px 14px;font-size:14px;color:#4b5563;line-height:1.5}' +
      '.nvx-cd b{color:#dc2626}' +
      '.nvx-pk-t{display:block;font-size:11px;color:' + C + ';font-weight:700;margin-top:1px}' +
      '.nvx-combo{display:flex;gap:12px;align-items:center;border:1px dashed ' + C + ';border-radius:14px;padding:10px;margin:0 0 18px;background:#fff}' +
      '.nvx-combo img{width:64px;height:64px;border-radius:10px;object-fit:cover;flex:0 0 auto}' +
      '.nvx-combo small{display:block;font-size:11px;font-weight:800;letter-spacing:.06em;color:' + C + ';text-transform:uppercase}' +
      '.nvx-combo b{display:block;font-size:13px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
      '.nvx-combo span{font-size:14px;font-weight:800}' +
      '.nvx-combo button{flex:0 0 auto;margin-left:auto;background:' + C + ';color:' + NEVUX.colorTexto + ';border:0;border-radius:10px;padding:10px 12px;font:800 13px ' + FONT + ';cursor:pointer;opacity:1}' +
      '.nvx-combo button:disabled{opacity:1;background:' + C + ';color:' + NEVUX.colorTexto + ';cursor:default}' +
      '.nvx-combo a{display:block;font-size:12px;color:' + C + ';font-weight:700;margin-top:2px}' +
      '.nvx-vids{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;scrollbar-width:none}' +
      '.nvx-vids::-webkit-scrollbar{display:none}' +
      '.nvx-vids > div{flex:0 0 62%;max-width:260px;aspect-ratio:9/16;border-radius:14px;overflow:hidden;background:#111;scroll-snap-align:center}' +
      '.nvx-vids video,.nvx-vids iframe{width:100%;height:100%;object-fit:cover;border:0;display:block}' +
      '.nvx-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:8px}' +
      '.nvx-cols button{border:2px solid #e5e7eb;border-radius:12px;padding:0;overflow:hidden;background:#fff;cursor:pointer;text-align:center;font:700 12px ' + FONT + ';color:#111827;opacity:1}' +
      '.nvx-cols button img{display:block;width:100%;aspect-ratio:1;object-fit:cover}' +
      '.nvx-cols button span{display:block;padding:7px 4px;text-transform:uppercase;letter-spacing:.04em}' +
      '.nvx-cols button.nvx-on{border-color:' + C + '}' +
      '@media (prefers-reduced-motion: reduce){.nvx-cinta div{animation:none}}';
    var M = NEVUX.marca;
    if (M) {
      var rad = M.radio != null ? M.radio + 'px' : null;
      css += (M.fondo || M.borde || rad ? '.nvx-card,.nvx-faq,.nvx-pack,.nvx-ship,.nvx-combo,.nvx-trust{' + (M.fondo ? 'background:' + M.fondo + ';' : '') +
          (M.borde ? 'border-color:' + M.borde + ';' : '') + (rad ? 'border-radius:' + rad + ';' : '') + '}' : '') +
        (M.texto ? '.nvx-c,.nvx-pack,.nvx-ship,.nvx-combo,.nvx-trust,.nvx-packs-t{color:' + M.texto + '}' : '') +
        (M.secundario ? '.nvx-h,.nvx-packs-t{color:' + M.secundario + '}.nvx-cinta{background:' + M.secundario + '}' : '') +
        (M.fuente ? '.nvx-c,.nvx-packs,.nvx-ship,.nvx-combo,.nvx-trust,.nvx-best{font-family:' + M.fuente + '}' : '');
    }
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    var priceEl = root.querySelector('#price_display, .js-price-display');
    var titleEl = root.querySelector('.js-product-name, h1');
    var imgEl = root.querySelector('.js-product-slide img, img[src*="/products/"], img[data-srcset*="/products/"]');

    function priceNumber() {
      var t = priceEl ? priceEl.textContent.replace(/[^\d,]/g, '').replace(',', '.') : '';
      return parseFloat(t) || 0;
    }
    function money(n) {
      return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }

    // Datos reales de la tienda (Tiendanube los expone en window.LS)
    var variant = window.LS && LS.variants && LS.variants[0];
    var cuotasSin = 0;
    try {
      var inst = JSON.parse(variant.installments_data);
      Object.keys(inst).forEach(function (g) {
        Object.keys(inst[g]).forEach(function (n) {
          if (inst[g][n].without_interests && +n > cuotasSin) cuotasSin = +n;
        });
      });
    } catch (e) {}
    var precio = (variant && variant.price_number) || priceNumber();
    var transf = NEVUX.transferencia;
    if (!transf && variant && variant.price_with_payment_discount_short) {
      var pd = parseFloat(variant.price_with_payment_discount_short.replace(/[^\d,]/g, '').replace(',', '.'));
      if (pd && precio) transf = Math.round((1 - pd / precio) * 100);
    }
    var cuotasTxt = cuotasSin > 1 ? cuotasSin + ' cuotas sin interés' : 'Pagá en cuotas';

    // 1) Barra de urgencia, debajo del bloque de precio (la ficha estilo Wess no la usa)
    var WS = NEVUX.estiloFicha === 'wess', FW = NEVUX.ficha || {};
    // Ficha Pro (estiloFicha: 'pro'): arma su propio bloque de precios y sus secciones, como la de Wess
    var PRO = NEVUX.estiloFicha === 'pro', DF = NEVUX.estiloFicha === 'destino', SK = WS || PRO || DF;
    var priceBox = priceEl ? (priceEl.closest('.js-price-container, .price-container') || priceEl.parentElement) : null;
    if (priceBox && !SK) {
      priceBox.insertAdjacentHTML('afterend',
        '<div class="nvx-urg"><div class="nvx-urg-top"><span>' + NEVUX.urgencia.texto + '</span><span>' +
        NEVUX.urgencia.porcentaje + '% vendido</span></div><div class="nvx-urg-bg"><div class="nvx-urg-fill"></div></div></div>');
      setTimeout(function () {
        var f = root.querySelector('.nvx-urg-fill');
        if (f) f.style.width = NEVUX.urgencia.porcentaje + '%';
      }, 400);
    }

    // 1a) Medios de pago en chips
    if (priceBox && NEVUX.mediosDePago && NEVUX.mediosDePago.length) {
      var MPC = { visa: '#1a1f71', mastercard: '#eb001b', 'american express': '#2e77bc', amex: '#2e77bc', naranja: '#fe5000', cabal: '#00557f', 'mercado pago': '#00a2e8', maestro: '#0099df' };
      hCss('nvx-pay-css',
        '.nvx-pay{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px;font-family:' + FONT + '}' +
        '.nvx-pay span{border:1px solid #e5e7eb;background:#fff;border-radius:7px;padding:5px 9px;font-size:11px;font-weight:900;letter-spacing:.02em;color:#374151}' +
        '.nvx-pay span.lg{display:grid;place-items:center;height:30px;min-width:52px;padding:0 8px;box-shadow:0 1px 3px rgba(0,0,0,.08)}.nvx-pay span.lg svg{height:16px;width:auto}');
      priceBox.insertAdjacentHTML('afterend', '<div class="nvx-pay">' + NEVUX.mediosDePago.map(function (m) {
        var c = MPC[String(m).toLowerCase()], lg = LOGOS_PAGO[String(m).toUpperCase().replace(/\s+/g, '')];
        if (lg) return '<span class="lg" title="' + hEsc(m) + '">' + lg + '</span>';
        return '<span' + (c ? ' style="color:' + c + '"' : '') + '>' + hEsc(m) + '</span>';
      }).join('') + '</div>');
    }

    // 1b) Bloque de precios en tarjetas: transferencia (color de la tienda) y cuotas sin interés (oscura)
    if (priceBox && !SK && NEVUX.precios && precio && (transf > 0 || cuotasSin > 1)) {
      var PR = NEVUX.precios === true ? {} : NEVUX.precios;
      var Mp = NEVUX.marca || {};
      var oscuro = Mp.oscuro || '#111827';
      hCss('nvx-prc-css',
        '.nvx-prc{display:grid;gap:10px;margin:0 0 16px;font-family:' + FONT + ';text-align:left}' +
        '.nvx-prc-c{border-radius:16px;padding:14px 16px;position:relative;overflow:hidden}' +
        '.nvx-prc-t{background:linear-gradient(135deg,' + C + ',' + C + 'cc);color:' + NEVUX.colorTexto + ';box-shadow:0 10px 24px ' + C + '40}' +
        '.nvx-prc-q{background:' + oscuro + ';color:#fff}' +
        '.nvx-prc-l{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;opacity:.9;padding-right:78px}' +
        '.nvx-prc-p{font-size:30px;font-weight:900;line-height:1.1;margin-top:3px;letter-spacing:-.01em}' +
        '.nvx-prc-s{font-size:12.5px;opacity:.85;margin-top:3px}' +
        '.nvx-prc-b{position:absolute;right:12px;top:12px;font-size:12px;font-weight:900;padding:4px 9px;border-radius:999px;background:rgba(255,255,255,.22)}' +
        '.nvx-prc-q .nvx-prc-p{font-size:26px}');
      var tarj = '';
      if (transf > 0) {
        var conT = precio * (1 - transf / 100);
        tarj += '<div class="nvx-prc-c nvx-prc-t"><span class="nvx-prc-b">' + transf + '% OFF</span>' +
          '<div class="nvx-prc-l">' + hEsc(PR.transferencia || 'Pagando con transferencia') + '</div>' +
          '<div class="nvx-prc-p">' + money(conT) + '</div>' +
          '<div class="nvx-prc-s">Ahorrás ' + money(precio - conT) + '</div></div>';
      }
      if (cuotasSin > 1) {
        tarj += '<div class="nvx-prc-c nvx-prc-q"><div class="nvx-prc-l">' + cuotasSin + ' ' + hEsc(PR.cuotas || 'cuotas sin interés de') + '</div>' +
          '<div class="nvx-prc-p">' + money(precio / cuotasSin) + '</div>' +
          '<div class="nvx-prc-s">Precio final ' + money(precio) + '</div></div>';
      }
      priceBox.insertAdjacentHTML('afterend', '<div class="nvx-prc">' + tarj + '</div>');
    }

    // 1b) Mejor precio por transferencia, pegado al precio (si no se usa el bloque de precios)
    if (priceBox && !SK && !NEVUX.precios && transf > 0 && precio) {
      var conDesc = precio * (1 - transf / 100);
      priceBox.insertAdjacentHTML('afterend',
        '<div class="nvx-best"><span class="nvx-best-tag">MEJOR PRECIO</span><div class="nvx-best-p">' + money(conDesc) +
        '<em>' + transf + '% OFF</em></div><small>por transferencia · <b>ahorrás ' + money(precio - conDesc) + '</b>' +
        (cuotasSin > 1 ? ' · ' + cuotasSin + ' cuotas sin interés de ' + money(precio / cuotasSin) : '') + '</small></div>');
    }

    // 1c) Entrega estimada y envío gratis
    var rows = '';
    if (NEVUX.envio && !WS && !DF) {
      var E = NEVUX.envio;
      var now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' }));
      var desp = new Date(now);
      if (E.dias.indexOf(desp.getDay()) < 0 || now.getHours() >= E.corte) {
        do { desp.setDate(desp.getDate() + 1); } while (E.dias.indexOf(desp.getDay()) < 0);
      }
      var habiles = function (d, n) {
        var r = new Date(d);
        while (n > 0) { r.setDate(r.getDate() + 1); if (r.getDay() % 6) n--; }
        return r;
      };
      var DS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
      var DL = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
      var MS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
      var fmt = function (d) { return DS[d.getDay()] + ' ' + d.getDate() + ' de ' + MS[d.getMonth()]; };
      var dif = Math.round((new Date(desp.toDateString()) - new Date(now.toDateString())) / 864e5);
      var cuando = dif === 0 ? 'hoy' : dif === 1 ? 'mañana' : 'el ' + DL[desp.getDay()];
      rows += '<div class="nvx-ship-r"><span>📦</span><div><b>Llega entre el ' + fmt(habiles(desp, E.min)) + ' y el ' +
        fmt(habiles(desp, E.max)) + '</b> ' + (E.zona || '') + (dif === 0 && !NEVUX.cuentaRegresiva
          ? '<small class="nvx-cd">Pedí en las próximas <b></b> y sale hoy</small>'
          : '<small>Despachamos ' + cuando + '</small>') + '</div></div>';
    }
    if (NEVUX.envioGratisDesde > 0 && precio && !WS && !DF) {
      var falta = NEVUX.envioGratisDesde - precio;
      rows += '<div class="nvx-ship-r"><span>🚚</span><div style="flex:1">' + (falta > 0
        ? 'Envío gratis desde ' + money(NEVUX.envioGratisDesde) + ' · <b>te faltan ' + money(falta) + '</b><div class="nvx-fs-bg"><i style="width:' +
          Math.round(precio / NEVUX.envioGratisDesde * 100) + '%"></i></div>'
        : '<b>Este producto tiene envío gratis</b>') + '</div></div>';
    }
    var urgEl = root.querySelector('.nvx-urg');
    if (rows && (urgEl || priceBox)) (urgEl || priceBox).insertAdjacentHTML('afterend', '<div class="nvx-ship">' + rows + '</div>');
    // Cuenta regresiva hasta la hora de corte del despacho
    var cd = root.querySelector('.nvx-cd');
    if (cd) {
      var tick = function () {
        var n = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' }));
        var fin = new Date(n); fin.setHours(NEVUX.envio.corte, 0, 0, 0);
        var m = Math.ceil((fin - n) / 60000);
        if (m <= 0) { cd.textContent = 'Tu pedido sale en el próximo despacho'; clearInterval(cdTimer); return; }
        cd.querySelector('b').textContent = (m >= 60 ? Math.floor(m / 60) + ' h ' : '') + (m % 60) + ' min';
      };
      var cdTimer = setInterval(tick, 30000);
      tick();
    }

    // 1d) Ficha estilo Wess: etiqueta y título condensado, bloque de precio, envío con cuenta regresiva y fechas
    if (WS) fichaWessArriba(root, { priceBox: priceBox, priceEl: priceEl, titleEl: titleEl, precio: precio, transf: transf, cuotasSin: cuotasSin, variant: variant, money: money });
    if (DF) fichaDestinoArriba(root, { priceBox: priceBox, priceEl: priceEl, titleEl: titleEl, precio: precio, transf: transf, cuotasSin: cuotasSin, money: money, buyBtn: buyBtn });
    if (PRO) { fichaProArriba(root, { priceBox: priceBox, priceEl: priceEl, titleEl: titleEl, precio: precio, transf: transf, cuotasSin: cuotasSin, variant: variant, money: money }); proBoton(buyBtn); }

    // 2) Selector de packs: cambia la cantidad del formulario
    var qtyInput = root.querySelector('.js-quantity-input, input[name="quantity"]');
    var form = buyBtn.closest('form');
    if (qtyInput && form && NEVUX.packs.length) {
      var base = priceNumber();
      var html = '<div class="nvx-packs"><div class="nvx-packs-t">' + hEsc(PRO && NEVUX.pro && NEVUX.pro.packsTitulo ? NEVUX.pro.packsTitulo : PRO ? 'Elegí cómo querés llevarlo' : 'Elegí tu pack') + '</div>';
      NEVUX.packs.forEach(function (p, i) {
        var full = base * p.cantidad;
        var final = full * (1 - p.descuento / 100);
        html += '<div class="nvx-pack" data-i="' + i + '"><div><b>' + p.titulo +
          (p.descuento ? ' · ' + p.descuento + '% OFF' : '') +
          (p.etiqueta ? '<span class="nvx-tag">' + p.etiqueta + '</span>' : '') + '</b><small>' +
          (p.descuento ? 'Ahorrás ' + money(full - final) : 'Precio de lista') + '</small>' +
          (transf > 0 && base ? '<span class="nvx-pk-t">' + money(final * (1 - transf / 100)) + ' con transferencia</span>' : '') + '</div>' +
          '<div class="nvx-pr">' + (p.descuento ? '<s>' + money(full) + '</s>' : '') + (base ? money(final) : '') + '</div></div>';
      });
      html += '</div>';
      form.insertAdjacentHTML('afterbegin', html);
      var packs = form.querySelectorAll('.nvx-pack');
      var pick = function (i) {
        packs.forEach(function (el, j) { el.classList.toggle('nvx-on', j === i); });
        qtyInput.value = NEVUX.packs[i].cantidad;
        qtyInput.dispatchEvent(new Event('input', { bubbles: true }));
        qtyInput.dispatchEvent(new Event('change', { bubbles: true }));
      };
      packs.forEach(function (el, i) { el.addEventListener('click', function () { pick(i); }); });
      pick(0);
    }

    // 2b) Cuenta regresiva grande, justo antes de los packs (o debajo de la entrega si no hay packs)
    // En la ficha estilo Wess solo va si hay un evento con fecha (no la de despacho, que ya está arriba)
    if (!DF && (!WS || EVENTO)) montarCuenta(NEVUX.cuentaRegresiva, function (html) {
      if (document.querySelector('.nvh-crw')) return null; // la home ya tiene su banner (ficha incrustada en la home)
      var antes = root.querySelector('.nvx-packs');
      var despues = root.querySelector('.nvx-ship') || root.querySelector('.nvx-urg') || priceBox;
      if (antes) antes.insertAdjacentHTML('beforebegin', html);
      else if (despues) despues.insertAdjacentHTML('afterend', html);
      else return null;
      return root.querySelector('.nvx-cr-ficha');
    }, 'nvx-cr-ficha');

    // 3) Insignias de confianza, debajo del botón de compra
    var btnBox = buyBtn.closest('.cart-button-container') || buyBtn;
    // Si el botón está en una columna o grilla angosta de la plantilla, las insignias van debajo del bloque completo
    var ancho = (form || root).getBoundingClientRect().width;
    while (btnBox.parentElement && btnBox.parentElement !== form && btnBox.getBoundingClientRect().width < ancho * 0.9) btnBox = btnBox.parentElement;
    var trust = '<div class="nvx-trust">';
    if (WS && FW.confianza && FW.confianza.length) {
      trust = '<div class="nvx-trust nvx-wtr">' + FW.confianza.map(function (t) {
        return '<div><i>' + icono(t.icono) + '</i><div><b>' + hEsc(t.titulo) + '</b>' + (t.texto ? '<small>' + hEsc(t.texto) + '</small>' : '') + '</div></div>';
      }).join('');
    } else {
      NEVUX.confianza.forEach(function (t) {
        var s = t.split(' ');
        trust += '<div><span>' + s.shift() + '</span>' + s.join(' ').replace('{cuotas}', cuotasTxt) + '</div>';
      });
    }
    if (!DF) btnBox.insertAdjacentHTML('afterend', trust + '</div>');
    // Ficha estilo Wess: "listo para regalar" y estrellas de calidad, arriba del botón de compra
    if (WS && (FW.regaloLinea || FW.calidad)) {
      btnBox.insertAdjacentHTML('beforebegin', '<div class="nvx-wpre">' + (FW.regaloLinea ? '<div class="nvx-wgift"><i>' + icono('regalo') + '</i><span>' + hEsc(FW.regaloLinea) + '</span></div>' : '') +
        (FW.calidad ? '<div class="nvx-wstar">★★★★★ <b>' + hEsc(FW.calidad) + '</b></div>' : '') + '</div>');
    }

    // 3b) Ayuda por WhatsApp
    if (NEVUX.whatsapp && !DF) {
      var msg = 'Hola! Tengo una consulta sobre ' + (titleEl ? titleEl.textContent.trim() : 'un producto') + ' ' + location.href;
      root.querySelector('.nvx-trust').insertAdjacentHTML('afterend',
        '<a class="nvx-wa" target="_blank" rel="noopener" href="https://wa.me/' + NEVUX.whatsapp + '?text=' +
        encodeURIComponent(msg) + '">' + hEsc(WS && FW.whatsappTexto ? FW.whatsappTexto : '¿Dudas con este producto?') + ' <b>Escribinos por WhatsApp</b></a>');
    }

    // 6) Contenido de la ficha: cinta, talles, antes/después, pasos, comparativa, reseñas y preguntas
    var esc = function (t) {
      return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
    };
    // Elige una opción de variante (talle, color) en la ficha: botón de la plantilla o select
    var elegir = function (valor) {
      var t = String(valor).toLowerCase();
      var btn = [].slice.call(root.querySelectorAll('.js-insta-variant[data-option], a[data-option]')).filter(function (e) {
        return (e.getAttribute('data-option') || '').toLowerCase() === t;
      })[0];
      if (btn) { btn.click(); return true; }
      var ok = false;
      [].slice.call(root.querySelectorAll('select')).forEach(function (sel) {
        [].slice.call(sel.options).forEach(function (o) {
          if (!ok && (o.value.toLowerCase() === t || o.text.trim().toLowerCase() === t)) {
            sel.value = o.value;
            sel.dispatchEvent(new Event('change', { bubbles: true }));
            ok = true;
          }
        });
      });
      return ok;
    };
    if (WS) fichaWessAbajo(root, { precio: precio, transf: transf, cuotasSin: cuotasSin, money: money, buyBtn: buyBtn, esc: esc });
    if (DF) fichaDestinoAbajo(root, { buyBtn: buyBtn });
    if (PRO) fichaProAbajo(root, { precio: precio, transf: transf, cuotasSin: cuotasSin, money: money, buyBtn: buyBtn, esc: esc, titleEl: titleEl });
    var cont = '';
    if (SK) { /* las secciones de la ficha estilo Wess ya están armadas */ }
    else if (NEVUX.combina && (NEVUX.combina === 'auto' || NEVUX.combina.url)) {
      cont += '<div class="nvx-combo" hidden></div>';
    }
    if (NEVUX.cinta && NEVUX.cinta.length) {
      var items = NEVUX.cinta.map(function (t) { return '<span>' + esc(t) + '</span><span>·</span>'; }).join('');
      cont += '<div class="nvx-cinta"><div>' + items + items + items + items + '</div></div>';
    }
    var T = NEVUX.talles;
    if (T && T.tabla && T.tabla.length) {
      cont += '<div class="nvx-sec"><div class="nvx-h">' + esc(T.titulo || 'Encontrá tu talle') + '</div><div class="nvx-card">' +
        '<div style="font-weight:700;font-size:14px;margin-bottom:8px">' + esc(T.medida || 'Tu medida') + ' (' + esc(T.unidad || 'cm') + ')</div>' +
        '<div class="nvx-tl-row"><input type="number" inputmode="decimal" placeholder="Ej: ' + T.tabla[Math.floor(T.tabla.length / 2)].min + '" aria-label="' + esc(T.medida || 'Medida') + '"><button type="button">Ver mi talle</button></div>' +
        '<div class="nvx-tl-res"></div><div class="nvx-tl-tab">' +
        T.tabla.map(function (r) { return '<div data-t="' + esc(r.talle) + '"><b>' + esc(r.talle) + '</b>' + (r.min === r.max ? r.min : r.min + '-' + r.max) + '</div>'; }).join('') +
        '</div>' + (T.nota ? '<p class="nvx-small">' + esc(T.nota) + '</p>' : '') + '</div></div>';
    }
    if (NEVUX.colores && NEVUX.colores.length) {
      cont += '<div class="nvx-sec"><div class="nvx-h">Elegí tu color</div><div class="nvx-cols">' +
        NEVUX.colores.map(function (c) {
          return '<button type="button" data-c="' + esc(c.nombre) + '">' + (c.foto ? '<img src="' + esc(c.foto) + '" alt="' + esc(c.nombre) + '" loading="lazy">' : '') +
            '<span>' + esc(c.nombre) + '</span></button>';
        }).join('') + '</div><p class="nvx-small nvx-col-msg"></p></div>';
    }
    var AD = NEVUX.antesDespues;
    if (AD && AD.antes && AD.despues) {
      cont += '<div class="nvx-sec"><div class="nvx-h">' + esc(AD.titulo || 'Mirá la diferencia') + '</div><div class="nvx-ad">' +
        '<img src="' + esc(AD.antes) + '" alt="Antes" loading="lazy"><div class="nvx-ad-d"><img src="' + esc(AD.despues) + '" alt="Después" loading="lazy"></div>' +
        '<span class="nvx-ad-l" style="left:10px">ANTES</span><span class="nvx-ad-l" style="right:10px;background:' + C + '">DESPUÉS</span>' +
        '<div class="nvx-ad-bar"></div><input type="range" min="0" max="100" value="50" aria-label="Comparar antes y después"></div>' +
        '<p class="nvx-small">← Deslizá para comparar →</p></div>';
    }
    if (NEVUX.videos && NEVUX.videos.length) {
      cont += '<div class="nvx-sec"><div class="nvx-h">Miralo en acción</div><div class="nvx-vids">' +
        NEVUX.videos.map(function (v) {
          if (v.youtube) {
            var id = esc(v.youtube);
            return '<div><iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&mute=1&loop=1&playlist=' + id +
              '&controls=0&playsinline=1&rel=0" allow="autoplay; encrypted-media" title="Video"></iframe></div>';
          }
          return '<div><video src="' + esc(v.mp4) + '" muted loop playsinline preload="metadata"' + (v.poster ? ' poster="' + esc(v.poster) + '"' : '') + '></video></div>';
        }).join('') + '</div></div>';
    }
    var P = NEVUX.pasos;
    if (P && P.items && P.items.length) {
      cont += '<div class="nvx-sec"><div class="nvx-h">' + esc(P.titulo || 'Cómo se usa') + '</div><div class="nvx-card">' +
        P.items.map(function (it, i) {
          return '<div class="nvx-step"><i>' + (i + 1) + '</i><div style="flex:1"><b>' + esc(it.titulo) + '</b>' +
            (it.texto ? '<p>' + esc(it.texto) + '</p>' : '') + (it.foto ? '<img src="' + esc(it.foto) + '" alt="" loading="lazy">' : '') + '</div></div>';
        }).join('') + '</div></div>';
    }
    var ES = NEVUX.especificaciones;
    if (ES && ES.filas && ES.filas.length) {
      cont += '<div class="nvx-sec"><div class="nvx-h">' + esc(ES.titulo || 'Especificaciones') + '</div><div class="nvx-card nvx-spec">' +
        ES.filas.map(function (f) { return '<div><span>' + esc(f[0]) + '</span><b>' + esc(f[1]) + '</b></div>'; }).join('') + '</div></div>';
    }
    var MU = NEVUX.muneca;
    if (MU && MU.caja) {
      cont += '<div class="nvx-sec"><div class="nvx-h">' + esc(MU.titulo || '¿Cómo te queda en la muñeca?') + '</div><div class="nvx-card nvx-mu">' +
        '<p>Medí el contorno de tu muñeca con un centímetro o un hilo y escribilo acá.</p>' +
        '<div class="nvx-mu-in"><input type="number" inputmode="decimal" min="12" max="24" step="0.5" placeholder="Ej: 17" aria-label="Contorno de muñeca en cm"><span>cm</span><button type="button">Ver cómo queda</button></div>' +
        '<div class="nvx-mu-r" hidden><svg viewBox="0 0 300 140" aria-hidden="true"><rect class="w" x="0" y="30" width="300" height="80" rx="40"/><circle class="c" cx="150" cy="70" r="30"/><circle class="d" cx="150" cy="70" r="22"/></svg><b></b><small></small></div>' +
        '<small class="nvx-mu-n">Caja de ' + esc(MU.caja) + ' mm de diámetro.</small></div></div>';
    }
    var IN = NEVUX.incluye;
    if (IN && IN.items && IN.items.length) {
      cont += '<div class="nvx-sec"><div class="nvx-h">' + esc(IN.titulo || 'Qué incluye') + '</div><div class="nvx-inc">' +
        IN.items.map(function (it) { return '<div><i>' + esc(it.icono || '✓') + '</i><b>' + esc(it.titulo) + '</b>' + (it.texto ? '<small>' + esc(it.texto) + '</small>' : '') + '</div>'; }).join('') + '</div></div>';
    }
    var RG = NEVUX.regalo;
    if (RG && RG.titulo) {
      cont += '<div class="nvx-sec"><div class="nvx-rg"><i>🎁</i><div><b>' + esc(RG.titulo) + '</b>' + (RG.texto ? '<p>' + esc(RG.texto) + '</p>' : '') + '</div></div></div>';
    }
    var PS = NEVUX.problemaSolucion;
    if (PS && PS.antes && PS.despues) {
      cont += '<div class="nvx-sec">' + (PS.etiqueta ? '<div class="nvx-eb">' + esc(PS.etiqueta) + '</div>' : '') +
        '<div class="nvx-h">' + esc(PS.titulo || 'Antes vs. después') + '</div><div class="nvx-ps">' +
        '<div class="nvx-ps-a"><b>✕ ' + esc(PS.antesTitulo || 'Antes') + '</b>' + PS.antes.map(function (t) { return '<p><i>✕</i>' + esc(t) + '</p>'; }).join('') + '</div>' +
        '<div class="nvx-ps-d"><b>✓ ' + esc(PS.despuesTitulo || 'Ahora') + '</b>' + PS.despues.map(function (t) { return '<p><i>✓</i>' + esc(t) + '</p>'; }).join('') + '</div>' +
        '</div></div>';
    }
    var CP = NEVUX.comparativa;
    if (CP && CP.filas && CP.filas.length) {
      cont += '<div class="nvx-sec nvx-sec-cmp"><div class="nvx-h">' + esc(CP.titulo || '¿Por qué elegirnos?') + '</div><div class="nvx-card" style="padding:6px 10px">' +
        '<div class="nvx-cmpw"><div class="nvx-cmp-bar"></div><table class="nvx-cmp"><tr><th></th><th class="nvx-m">' + esc(CP.marca || 'Nosotros') + '</th><th>' + esc(CP.otro || 'Otros') + '</th></tr>' +
        CP.filas.map(function (f) { return '<tr><td>' + esc(f) + '</td><td class="nvx-m">✓</td><td class="nvx-x">✕</td></tr>'; }).join('') +
        '</table></div></div></div>';
    }
    if (NEVUX.resenas && NEVUX.resenas.length) {
      cont += '<div class="nvx-sec"><div class="nvx-h">Lo que dicen nuestros clientes</div>' +
        NEVUX.resenas.map(function (r) {
          var n = Math.max(1, Math.min(5, r.estrellas || 5));
          return '<div class="nvx-card nvx-rv"><div class="nvx-rv-h"><i>' + esc((r.nombre || '?').charAt(0)) + '</i><div><b>' + esc(r.nombre) + '</b>' +
            (r.lugar ? '<small>' + esc(r.lugar) + '</small>' : '') + '</div></div><div class="nvx-rv-s">' + '★★★★★'.slice(0, n) + '</div>' +
            '<p>“' + esc(r.texto) + '”</p>' + (r.verificada ? '<em>✓ Compra verificada</em>' : '') + '</div>';
        }).join('') + '</div>';
    }
    var faqs = (NEVUX.faq || []).slice();
    if (NEVUX.faqDevoluciones) {
      faqs.push({ p: '¿Puedo devolverlo si me arrepiento?', r: 'Sí. Por ser una compra a distancia tenés 10 días corridos desde que lo recibís para arrepentirte (art. 34 de la Ley 24.240 de Defensa del Consumidor). Escribinos y te indicamos cómo devolverlo.' });
    }
    if (faqs.length) {
      cont += '<div class="nvx-sec nvx-sec-faq"><div class="nvx-h">Preguntas frecuentes</div>' +
        faqs.map(function (f) { return '<details class="nvx-faq"><summary>' + esc(f.p) + '</summary><div>' + esc(f.r) + '</div></details>'; }).join('') + '</div>';
    }
    if (cont && !SK) {
      var after = root.querySelector('.nvx-wa') || root.querySelector('.nvx-trust');
      if (NEVUX.estiloFicha === 'oscuro') {
        var O = (NEVUX.marca && NEVUX.marca.oscuro) || '#0b0f17';
        var ola = function (abajo) {
          return '<svg class="nvx-ola" viewBox="0 0 1200 40" preserveAspectRatio="none" style="' + (abajo ? 'transform:rotate(180deg);' : '') + '"><path d="M0 40V22C150 2 300 2 450 16s300 24 450 6 225-20 300-12v28z" fill="' + O + '"/></svg>';
        };
        hCss('nvx-osc-css',
          '.nvx-osc{background:' + O + ';color:#f3f4f6;margin:-1px -16px;padding:8px 16px 4px;position:relative}' +
          '.nvx-ola{display:block;width:calc(100% + 32px);height:26px;margin:18px -16px 0}.nvx-ola+.nvx-osc+.nvx-ola,.nvx-osc+.nvx-ola{margin:0 -16px 18px}' +
          '.nvx-osc .nvx-h{color:#fff;text-transform:uppercase;letter-spacing:.02em}' +
          '.nvx-osc .nvx-card,.nvx-osc .nvx-faq,.nvx-osc .nvx-step{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.12);color:#f3f4f6}' +
          '.nvx-osc .nvx-faq div,.nvx-osc .nvx-step p,.nvx-osc .nvx-rv p{color:#cbd5e1}' +
          '.nvx-osc .nvx-cmp td{border-color:rgba(255,255,255,.08)}.nvx-osc .nvx-cmp td:first-child,.nvx-osc .nvx-cmp th{color:#f3f4f6}' +
          '.nvx-osc .nvx-spec div{border-color:rgba(255,255,255,.08)}.nvx-osc .nvx-inc>div{border-color:rgba(255,255,255,.12);background:rgba(255,255,255,.04)}' +
          '.nvx-osc .nvx-mu-in input{background:#15130f;border-color:rgba(255,255,255,.18);color:#f3f4f6}' +
          '.nvx-osc .nvx-combo{background:rgba(255,255,255,.06);color:#f3f4f6}.nvx-osc .nvx-combo *{color:inherit}.nvx-osc .nvx-combo button,.nvx-osc .nvx-combo .nvx-cb-add{color:' + NEVUX.colorTexto + '}' +
          '.nvx-osc .nvx-ps-a{background:rgba(220,38,38,.1);border-color:rgba(220,38,38,.35);color:#fecaca}' +
          '.nvx-osc .nvx-ps-d{background:' + C + '1f;border-color:' + C + '66;color:#f3f4f6}');
        after.insertAdjacentHTML('afterend', '<div class="nvx-c">' + ola(false) + '<div class="nvx-osc">' + cont + '</div>' + ola(true) + '</div>');
      } else {
        after.insertAdjacentHTML('afterend', '<div class="nvx-c">' + cont + '</div>');
      }
      var box = root.querySelector('.nvx-c');
      var mu = root.querySelector('.nvx-mu');
      if (mu) {
        var calc = function () {
          var cm = parseFloat(String(mu.querySelector('input').value).replace(',', '.'));
          if (!cm || cm < 12 || cm > 24) return;
          // Diámetro de caja que suele quedar proporcionado para cada contorno de muñeca
          var ideal = cm < 15.5 ? [34, 38] : cm < 17 ? [38, 41] : cm < 18.5 ? [40, 43] : cm < 20 ? [42, 45] : [44, 48];
          var caja = +NEVUX.muneca.caja, r = mu.querySelector('.nvx-mu-r');
          var t = caja < ideal[0] ? 'Te queda discreto y elegante' : caja > ideal[1] ? 'Te queda grande y llamativo' : 'Te queda proporcionado';
          r.hidden = false;
          r.querySelector('b').textContent = t;
          r.querySelector('small').textContent = 'Para una muñeca de ' + cm + ' cm suelen quedar bien cajas de ' + ideal[0] + ' a ' + ideal[1] + ' mm. Esta tiene ' + caja + ' mm.';
          // Dibujo a escala: el ancho de la muñeca (vista de frente) es cerca de un tercio del contorno
          var px = 80 / (cm * 10 / 3.2);
          r.querySelector('.c').setAttribute('r', (caja / 2 * px * 1.0).toFixed(1));
          r.querySelector('.d').setAttribute('r', (caja / 2 * px * 0.74).toFixed(1));
        };
        mu.querySelector('button').addEventListener('click', calc);
        mu.querySelector('input').addEventListener('keydown', function (e) { if (e.key === 'Enter') calc(); });
      }

      // Calculadora: busca el talle y lo elige en la ficha
      var tlBtn = box.querySelector('.nvx-tl-row button');
      if (tlBtn) {
        var tlIn = box.querySelector('.nvx-tl-row input');
        var tlRes = box.querySelector('.nvx-tl-res');
        var calcular = function () {
          var v = parseFloat(String(tlIn.value).replace(',', '.'));
          box.querySelectorAll('.nvx-tl-tab div').forEach(function (d) { d.classList.remove('nvx-on'); });
          if (!v) { tlRes.textContent = 'Ingresá tu medida en ' + (T.unidad || 'cm') + '.'; return; }
          var hits = T.tabla.filter(function (r) { return v >= r.min && v <= r.max; });
          var r = hits[hits.length - 1];
          if (!r) {
            tlRes.innerHTML = 'Esa medida está fuera de la tabla.' + (NEVUX.whatsapp ? ' <b>Escribinos y te asesoramos.</b>' : '');
            return;
          }
          var cell = box.querySelector('.nvx-tl-tab div[data-t="' + esc(r.talle).replace(/"/g, '') + '"]');
          if (cell) cell.classList.add('nvx-on');
          var elegido = elegir(r.talle);
          tlRes.innerHTML = 'Tu talle es <b>' + esc(r.talle) + '</b>' + (elegido ? ' · ya lo elegimos en la ficha ✓' : '');
        };
        tlBtn.addEventListener('click', calcular);
        tlIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); calcular(); } });
      }

      // Galería de colores
      box.querySelectorAll('.nvx-cols button').forEach(function (b) {
        b.addEventListener('click', function () {
          box.querySelectorAll('.nvx-cols button').forEach(function (x) { x.classList.toggle('nvx-on', x === b); });
          var ok = elegir(b.getAttribute('data-c'));
          box.querySelector('.nvx-col-msg').textContent = ok ? 'Color ' + b.getAttribute('data-c') + ' elegido en la ficha ✓' : '';
        });
      });

      // Videos: se reproducen solo cuando están en pantalla
      var vids = box.querySelectorAll('.nvx-vids video');
      if (vids.length && 'IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) {
          es.forEach(function (e) { if (e.isIntersecting) { e.target.play().catch(function () {}); } else { e.target.pause(); } });
        }, { threshold: 0.6 });
        vids.forEach(function (v) { io.observe(v); });
      }

      // Combiná con: lee el producto complementario y lo agrega al carrito sin salir de la ficha
      var combo = box.querySelector('.nvx-combo');
      if (combo) {
        var url;
        if (NEVUX.combina === 'auto') {
          // Automático: el primer producto relacionado de la página que no sea este
          var rel = [].slice.call(document.querySelectorAll('.js-item-product a[href*="/productos/"], .js-product-container a[href*="/productos/"]')).filter(function (a) {
            return !a.closest('#single-product') && a.pathname !== location.pathname;
          })[0];
          url = rel ? location.origin + rel.pathname : null;
        } else {
          try { url = location.origin + new URL(NEVUX.combina.url, location.href).pathname; } catch (e) { url = null; }
        }
        if (url) {
          fetch(url).then(function (r) { return r.text(); }).then(function (h) {
            var d = new DOMParser().parseFromString(h, 'text/html');
            var f = d.querySelector('#product_form, .js-product-form');
            var b = d.querySelector('.js-addtocart');
            if (!f || !b || b.disabled || b.classList.contains('disabled')) return;
            var nombre = (d.querySelector('.js-product-name, h1') || {}).textContent || '';
            var pr = (d.querySelector('#price_display, .js-price-display') || {}).textContent || '';
            var img = (d.querySelector('meta[property="og:image"]') || {}).content || '';
            combo.innerHTML = (img ? '<img src="' + esc(img.replace(/^http:/, 'https:')) + '" alt="">' : '') +
              '<div style="min-width:0"><small>' + esc(NEVUX.combina.titulo || 'Combiná con') + '</small><b>' + esc(nombre.trim()) + '</b><span>' + esc(pr.trim()) + '</span></div>' +
              '<button type="button">Agregar +</button>';
            combo.hidden = false;
            var btn = combo.querySelector('button');
            btn.addEventListener('click', function () {
              btn.disabled = true; btn.textContent = 'Agregando…';
              var body = new URLSearchParams(new FormData(f));
              fetch(location.origin + (f.getAttribute('action') || '/comprar/'), {
                method: 'POST', body: body, headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
              }).then(function (r) {
                if (!r.ok) throw new Error();
                btn.textContent = '✓ Agregado';
                combo.querySelector('div').insertAdjacentHTML('beforeend', '<a href="/comprar/">Ver carrito →</a>');
              }).catch(function () { btn.disabled = false; btn.textContent = 'Reintentar'; });
            });
          }).catch(function () {});
        }
      }

      // Antes / después
      var ad = box.querySelector('.nvx-ad');
      if (ad) {
        ad.querySelector('input').addEventListener('input', function () {
          ad.querySelector('.nvx-ad-d').style.clipPath = 'inset(0 0 0 ' + this.value + '%)';
          ad.querySelector('.nvx-ad-bar').style.left = this.value + '%';
        });
      }
    }

    // 4) Botón de compra pegajoso. La foto sale del srcset o de og:image: con carga diferida, el src es un marcador vacío.
    var fotoBarra = '';
    if (imgEl) {
      var bss = imgEl.getAttribute('data-srcset') || imgEl.getAttribute('srcset') || '';
      fotoBarra = bss ? bss.split(',')[0].trim().split(' ')[0] : (imgEl.currentSrc || imgEl.src || '');
      if (/placeholder|data:image/.test(fotoBarra)) fotoBarra = '';
    }
    if (!fotoBarra) { var ogi = document.querySelector('meta[property="og:image"]'); fotoBarra = ogi ? ogi.content : ''; }
    fotoBarra = fotoBarra.replace(/^\/\//, 'https://').replace(/^http:/, 'https:');
    document.body.insertAdjacentHTML('beforeend',
      '<div class="nvx-bar" id="nvxBar"><div class="nvx-bar-i">' +
      (fotoBarra ? '<img src="' + hEsc(fotoBarra) + '" alt="">' : '') +
      '<div><div class="nvx-bar-t"></div><div class="nvx-bar-p"></div></div></div><button type="button">' + NEVUX.boton + '</button></div>');
    var bar = document.getElementById('nvxBar');
    bar.querySelector('.nvx-bar-t').textContent = titleEl ? titleEl.textContent.trim() : '';
    bar.querySelector('.nvx-bar-p').textContent = priceEl ? priceEl.textContent.trim() : '';
    if (NEVUX.estiloFicha === 'destino') bar.querySelector('button').textContent = 'Agregar';
    if (PRO) bar.querySelector('button').innerHTML = PRO_IC.carrito + '<b>Agregar</b><span>· ' + hEsc(titleEl ? titleEl.textContent.trim() : '') + '</span>';
    bar.querySelector('button').addEventListener('click', function () { buyBtn.click(); });
    var onScroll = function () {
      var on = buyBtn.getBoundingClientRect().bottom < 0;
      bar.classList.toggle('nvx-show', on);
      document.body.classList.toggle('nvx-bar-on', on);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

  }

  // ===== HOME Y TARJETAS DE PRODUCTO =====
  function hEsc(t) {
    return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function hMoney(n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function hNum(t) { return parseFloat(String(t || '').replace(/[^\d,]/g, '').replace(',', '.')) || 0; }
  function hCss(id, css) {
    if (document.getElementById(id)) return;
    var st = document.createElement('style'); st.id = id; st.textContent = css; document.head.appendChild(st);
  }

  // Tarjetas de producto: mejor precio por transferencia y "QUEDAN N"
  function initTarjetas() {
    var T = NEVUX.tarjetas;
    if (!T) return;
    var C = NEVUX.color;
    hCss('nvx-t-css',
      '.nvx-tw{margin:6px 0 2px;font-family:' + FONT + '}' +
      '.nvx-tc{background:' + C + '14;border-radius:8px;padding:6px 8px;line-height:1.15}' +
      '.nvx-tc span{display:block;font-size:9px;font-weight:800;letter-spacing:.08em;color:' + C + '}' +
      '.nvx-tc b{display:block;font-size:17px;font-weight:900;color:#111827}' +
      '.nvx-tc small{display:block;font-size:10px;color:#6b7280}' +
      '.nvx-tq{display:inline-block;margin-top:5px;background:#dc2626;color:#fff;font-size:9px;font-weight:800;letter-spacing:.06em;border-radius:5px;padding:2px 6px}');
    var cards = document.querySelectorAll('.js-item-product, .js-product-container');
    [].forEach.call(cards, function (card) {
      // La ficha principal no es una tarjeta (las tarjetas de algunas plantillas traen su propio formulario de compra rápida)
      if (card.getAttribute('data-nvx-t') || card.id === 'single-product' || card.querySelector('#product_form')) return;
      card.setAttribute('data-nvx-t', '1');
      var pr = card.querySelector('.js-price-display');
      if (!pr) return;
      var precio = hNum(pr.textContent);
      var html = '';
      if (T.estilo === 'cajas') {
        html += tarjetaCajas(card, precio, T);
      } else if (T.estilo === 'wess') {
        html += tarjetaWess(card, precio, T);
      } else if (T.estilo === 'destacado') {
        html += tarjetaDestacada(card, precio, T);
      } else if (T.transferencia > 0 && precio) {
        html += '<div class="nvx-tc"><span>MEJOR PRECIO</span><b>' + hMoney(precio * (1 - T.transferencia / 100)) + '</b><small>pagando por transferencia</small></div>';
      }
      if (T.quedan && T.estilo !== 'cajas') {
        try {
          var dvEl = card.hasAttribute('data-variants') ? card : card.querySelector('[data-variants]');
          var vs = dvEl ? JSON.parse(dvEl.getAttribute('data-variants')) : null;
          if (vs && vs.every(function (v) { return v.stock != null; })) {
            var stock = vs.reduce(function (s, v) { return s + (+v.stock || 0); }, 0);
            if (stock > 0 && stock <= T.quedan) html += '<div class="nvx-tq">QUEDAN ' + stock + '</div>';
          }
        } catch (e) {}
      }
      if (html) {
        var box = pr.closest('.item-price-container, .product-item-price-container, .js-item-price-container') || pr.parentElement;
        box.insertAdjacentHTML('afterend', '<div class="nvx-tw">' + html + '</div>');
      }
    });
  }

  // Tarjeta de producto destacada: precio con transferencia (o el ahorro sobre el precio tachado) en una caja
  // con el color de la tienda, y las cuotas en una caja oscura. Todo con los datos reales de cada producto.
  function tarjetaDestacada(card, precio, T) {
    var C = (T.colores && T.colores.precio) || NEVUX.color;
    var D = (T.colores && T.colores.cuotas) || (NEVUX.marca && NEVUX.marca.oscuro) || '#111827';
    hCss('nvx-td-css',
      '.nvx-td{display:grid;gap:6px;margin-top:6px;text-align:center}' +
      '.nvx-td-p{border-radius:999px;padding:7px 10px;background:' + C + ';color:' + (luz(C) > 0.45 ? '#111827' : '#fff') + ';box-shadow:0 6px 16px ' + C + '55;line-height:1.1}' +
      '.nvx-td-p b{display:block;font-size:17px;font-weight:900}' +
      '.nvx-td-p small{display:block;font-size:9.5px;font-weight:700;opacity:.9}' +
      '.nvx-td-q{position:relative;border-radius:12px;padding:8px 8px 7px;background:' + D + ';color:#fff;line-height:1.15}' +
      '.nvx-td-q span{display:block;font-size:9.5px;font-weight:700;opacity:.85}' +
      '.nvx-td-q b{display:block;font-size:14px;font-weight:900}' +
      '.nvx-td-q i{position:absolute;top:-8px;right:8px;font-style:normal;font-size:8.5px;font-weight:900;letter-spacing:.04em;background:#fff;color:' + D + ';border:1px solid ' + D + ';border-radius:999px;padding:1px 6px}');
    var v = null;
    try {
      var dvEl = card.hasAttribute('data-variants') ? card : card.querySelector('[data-variants]');
      v = dvEl ? JSON.parse(dvEl.getAttribute('data-variants'))[0] : null;
    } catch (e) {}
    precio = (v && v.price_number) || precio;
    if (!precio) return '';
    var out = '';
    // Caja de precio: transferencia si la tienda la tiene; si no, el ahorro sobre el precio tachado
    var transf = T.transferencia || 0;
    if (!transf && v && v.price_with_payment_discount_short) {
      var pd = hNum(v.price_with_payment_discount_short);
      if (pd && pd < precio) transf = Math.round((1 - pd / precio) * 100);
    }
    if (transf > 0) {
      out += '<div class="nvx-td-p"><b>' + hMoney(precio * (1 - transf / 100)) + '</b><small>Transferencia o depósito · ' + transf + '% OFF</small></div>';
    } else if (v && v.compare_at_price_number > precio) {
      var off = Math.round((1 - precio / v.compare_at_price_number) * 100);
      out += '<div class="nvx-td-p"><b>' + hMoney(precio) + '</b><small>' + off + '% OFF · Ahorrás ' + hMoney(v.compare_at_price_number - precio) + '</small></div>';
    }
    // Caja de cuotas: sin interés si las hay; si no, la cantidad máxima de cuotas con su valor real
    try {
      var inst = JSON.parse(v.installments_data), sin = 0, max = 0, valMax = 0;
      Object.keys(inst).forEach(function (g) {
        Object.keys(inst[g]).forEach(function (n) {
          var q = inst[g][n];
          if (q.without_interests && +n > sin) sin = +n;
          if (+n > max) { max = +n; valMax = q.installment_value; }
        });
      });
      if (sin > 1) out += '<div class="nvx-td-q"><i>SIN RECARGO</i><span>' + sin + ' cuotas sin interés de</span><b>' + hMoney(precio / sin) + '</b></div>';
      else if (max > 1 && valMax) out += '<div class="nvx-td-q"><span>Hasta ' + max + ' cuotas de</span><b>' + hMoney(valMax) + '</b></div>';
    } catch (e) {}
    return out ? '<div class="nvx-td">' + out + '</div>' : '';
  }

  // Tarjeta estilo Wess: precio de lista tachado, caja "MEJOR PRECIO" por transferencia, cuotas y botón "VER →"
  function tarjetaWess(card, precio, T) {
    var C = NEVUX.color;
    hCss('nvx-tw2-css',
      '.nvx-tw2{margin-top:6px;font-family:' + FONT + ';text-align:left}' +
      '.nvx-tw2 .l{font-size:9.5px;font-weight:800;letter-spacing:.14em;color:#9ca3af;text-transform:uppercase}' +
      '.nvx-tw2 s{display:block;font-size:12px;color:#9ca3af}' +
      '.nvx-tw2 .mp{background:' + C + '1f;border-radius:12px;padding:8px 10px;margin:8px 0}' +
      '.nvx-tw2 .mp span{display:block;font-size:9.5px;font-weight:900;letter-spacing:.12em;color:' + C + '}' +
      '.nvx-tw2 .mp b{display:block;font-size:20px;font-weight:900;color:#111;line-height:1.1}' +
      '.nvx-tw2 .mp small{display:block;font-size:10.5px;color:' + C + ';opacity:.85}' +
      '.nvx-tw2 .q{font-size:11px;color:#4b5563}.nvx-tw2 .q b{display:block;font-size:15px;color:#111}' +
      '.nvx-tw2 .ver{display:flex;justify-content:center;gap:8px;margin-top:10px;background:#0c0b0a;color:#fff!important;border-radius:999px;padding:10px;font:800 11px/1 ' + FONT + ';letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important}');
    var v = null;
    try { var dv = card.hasAttribute('data-variants') ? card : card.querySelector('[data-variants]'); v = dv ? JSON.parse(dv.getAttribute('data-variants'))[0] : null; } catch (e) {}
    precio = (v && v.price_number) || precio;
    if (!precio) return '';
    var out = '';
    if (v && v.compare_at_price_number > precio) out += '<span class="l">Precio de lista</span><s>' + hMoney(v.compare_at_price_number) + '</s>';
    var transf = T.transferencia || 0;
    if (!transf && v && v.price_with_payment_discount_short) { var pd = hNum(v.price_with_payment_discount_short); if (pd && pd < precio) transf = Math.round((1 - pd / precio) * 100); }
    if (transf > 0) out += '<div class="mp"><span>MEJOR PRECIO</span><b>' + hMoney(precio * (1 - transf / 100)) + '</b><small>pagando por transferencia</small></div>';
    try {
      var inst = JSON.parse(v.installments_data), sin = 0, max = 0, valMax = 0;
      Object.keys(inst).forEach(function (g) { Object.keys(inst[g]).forEach(function (n) { var q = inst[g][n]; if (q.without_interests && +n > sin) sin = +n; if (+n > max) { max = +n; valMax = q.installment_value; } }); });
      if (sin > 1) out += '<div class="q">' + sin + ' cuotas sin interés<b>' + hMoney(precio / sin) + '</b></div>';
      else if (max > 1 && valMax) out += '<div class="q">Hasta ' + max + ' cuotas de<b>' + hMoney(valMax) + '</b></div>';
    } catch (e) {}
    var a = card.querySelector('a[href*="/productos/"]');
    if (a) out += '<a class="ver" href="' + a.getAttribute('href') + '">Ver →</a>';
    return '<div class="nvx-tw2">' + out + '</div>';
  }

  // Logos de medios de pago (versiones simples con los colores de cada marca)
  var LOGOS_PAGO = {
    VISA: '<svg viewBox="0 0 60 20"><text x="30" y="15.5" text-anchor="middle" font-family="Arial Black,Arial" font-style="italic" font-weight="900" font-size="15" fill="#1a1f71">VISA</text></svg>',
    MASTER: '<svg viewBox="0 0 34 20"><circle cx="12" cy="10" r="8.5" fill="#eb001b"/><circle cx="22" cy="10" r="8.5" fill="#f79e1b"/><path d="M17 3.2a8.5 8.5 0 0 1 0 13.6 8.5 8.5 0 0 1 0-13.6z" fill="#ff5f00"/></svg>',
    MASTERCARD: '',
    AMEX: '<svg viewBox="0 0 44 20"><rect width="44" height="20" rx="3" fill="#2e77bc"/><text x="22" y="14" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="10" fill="#fff" letter-spacing=".5">AMEX</text></svg>',
    NARANJA: '<svg viewBox="0 0 64 20"><circle cx="9" cy="10" r="7.5" fill="#fe5000"/><path d="M9 2.5c2 1 3 3 3 4" stroke="#3a9b35" stroke-width="2" fill="none"/><text x="38" y="14" text-anchor="middle" font-family="Arial" font-weight="800" font-size="11" fill="#fe5000">naranja</text></svg>',
    CABAL: '<svg viewBox="0 0 56 20"><rect width="56" height="20" rx="3" fill="#00589c"/><text x="28" y="14.5" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="11" fill="#fff">cabal</text></svg>',
    MP: '<svg viewBox="0 0 30 20"><ellipse cx="15" cy="10" rx="14" ry="9.5" fill="#00b1ea"/><path d="M5 10.5c3-3 5-3 7.5-1s4 2 6 0 3.5-2 6.5 1" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="15" cy="10" rx="14" ry="9.5" fill="none" stroke="#0a0080" stroke-width="1"/></svg>'
    ,DINERS: '<svg viewBox="0 0 30 20"><circle cx="15" cy="10" r="9" fill="#0079be"/><circle cx="15" cy="10" r="6" fill="#fff"/><path d="M13 6.2v7.6M17 6.2v7.6" stroke="#0079be" stroke-width="1.6"/></svg>',
    NATIVA: '<svg viewBox="0 0 56 20"><rect width="56" height="20" rx="3" fill="#7a2c8e"/><text x="28" y="14" text-anchor="middle" font-family="Arial" font-weight="800" font-size="10.5" fill="#fff">nativa</text></svg>',
    PAGOFACIL: '<svg viewBox="0 0 60 20"><rect width="60" height="20" rx="3" fill="#ffd200"/><text x="30" y="14" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="9" fill="#1d3f8f">PAGO FÁCIL</text></svg>',
    RAPIPAGO: '<svg viewBox="0 0 60 20"><rect width="60" height="20" rx="3" fill="#e30613"/><text x="30" y="14" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="9.5" fill="#fff">rapipago</text></svg>'
  };
  var NOMBRES_PAGO = { VISA: 'Visa', MASTER: 'Mastercard', MASTERCARD: 'Mastercard', AMEX: 'Amex', NARANJA: 'Naranja', CABAL: 'Cabal', MP: 'Mercado Pago', MERCADOPAGO: 'Mercado Pago', DINERS: 'Diners', NATIVA: 'Nativa', PAGOFACIL: 'Pago Fácil', RAPIPAGO: 'Rapipago' };
  function nombrePago(m) { return NOMBRES_PAGO[String(m).toUpperCase().replace(/\s+/g, '')] || m; }
  LOGOS_PAGO.MASTERCARD = LOGOS_PAGO.MASTER; LOGOS_PAGO.MERCADOPAGO = LOGOS_PAGO.MP; LOGOS_PAGO.AMERICANEXPRESS = LOGOS_PAGO.AMEX;
  // Tarjeta en cajas (referencia: tarjetas de Wess): precio de lista con "QUEDAN N", transferencia (verde) y cuotas (roja) con
  // los logos de pago, y "VER MÁS →". Todo con datos reales del producto: si la tienda no tiene descuento o cuotas, esa caja no va.
  function tarjetaCajas(card, precio, T) {
    var C = NEVUX.color, F = "'Space Grotesk',Inter," + FONT, OS = (NEVUX.marca && NEVUX.marca.oscuro) || '#111111', CL = luz(C) > 0.45;
    hCss('nvx-tcj-css',
      '.nvx-tcj{margin-top:12px;display:flex;flex-direction:column;gap:8px;font-family:' + F + ';text-align:left}' +
      '.nvx-tcj .bx{position:relative;overflow:hidden;display:flex;align-items:center;gap:10px;border-radius:14px;padding:10px 11px;border:1px solid #ececec;background:linear-gradient(180deg,#fff,#f7f7f8);box-shadow:0 1px 0 #fff inset,0 6px 16px -10px rgba(0,0,0,.25);opacity:0;transform:translateY(12px) scale(.98);transition:opacity .55s ease,transform .55s cubic-bezier(.2,.8,.2,1)}' +
      '.nvx-tcj.on .bx{opacity:1;transform:none}.nvx-tcj.on .bx:nth-child(2){transition-delay:.09s}.nvx-tcj.on .bx:nth-child(3){transition-delay:.18s}.nvx-tcj.on .ver{transition-delay:.27s}' +
      '.nvx-tcj .bx:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);transform:skewX(-18deg);pointer-events:none}' +
      '.nvx-tcj.on .bx:after{animation:nvxTsh 1.1s .35s ease forwards}@keyframes nvxTsh{to{left:130%}}' +
      '.nvx-tcj .ic{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:10px;background:#111;color:#fff}.nvx-tcj .ic svg{width:17px;height:17px}' +
      '.nvx-tcj .bx>div{min-width:0}' +
      '.nvx-tcj .ls .ic{background:linear-gradient(135deg,' + C + ',' + OS + ')}' +
      '.nvx-tcj small{display:block;font:700 9px/1.2 ' + F + ';letter-spacing:.14em;text-transform:uppercase;color:#8a8a8a}' +
      '.nvx-tcj b{display:block;margin-top:2px;font:800 clamp(17px,4.8vw,21px)/1.05 ' + F + ';color:#111;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.nvx-tcj s{color:#9a9a9a;font-weight:600;font-size:12px;margin-left:6px;letter-spacing:0}' +
      '.nvx-tcj .q{display:inline-flex;align-items:center;gap:4px;margin:3px 0 0;background:#fde8ec;color:#d0021b;border-radius:5px;padding:2px 7px;font:800 9px/1.3 ' + F + ';letter-spacing:.1em;animation:nvxTq 1.6s ease-in-out infinite}@keyframes nvxTq{50%{opacity:.55}}' +
      '.nvx-tcj .tr{border-color:#bbf7d0;background:linear-gradient(180deg,#f0fdf4,#dcfce7)}.nvx-tcj .tr .ic{background:#16a34a}.nvx-tcj .tr small{color:#15803d}.nvx-tcj .tr b{color:#14532d}' +
      '.nvx-tcj .cu{flex-direction:column;align-items:stretch;gap:0;border:0;color:#fff;background:linear-gradient(135deg,' + C + ',' + C + 'cc 55%,' + OS + ');box-shadow:0 10px 22px -12px ' + C + '}' +
      '.nvx-tcj .cu .r{display:flex;align-items:center;gap:10px}.nvx-tcj .cu .ic{background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.35)}.nvx-tcj .cu small{color:rgba(255,255,255,.8)}.nvx-tcj .cu b{color:#fff;font-size:clamp(14px,4vw,17px);line-height:1.1}' +
      // Color de marca claro (amarillo, dorado): la caja va en el color plano y el texto oscuro, para que se lea
      (CL ? '.nvx-tcj .cu{background:linear-gradient(135deg,' + C + ',' + C + 'dd)}.nvx-tcj .cu small{color:rgba(0,0,0,.6)}.nvx-tcj .cu b{color:#111}.nvx-tcj .cu .ic{background:#111;border:0;color:' + C + '}' : '') +
      '.nvx-tcj .lg{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:9px}' +
      '.nvx-tcj .lg span{display:grid;place-items:center;height:22px;background:#fff;border-radius:5px;box-shadow:0 1px 2px rgba(0,0,0,.15)}.nvx-tcj .lg svg{height:13px;width:auto;max-width:90%}' +
      '.nvx-tcj .ver{position:relative;overflow:hidden;display:flex;justify-content:center;align-items:center;gap:8px;margin-top:2px;background:#0c0b0a;color:#fff!important;border-radius:12px;padding:13px;font:800 12px/1 ' + F + ';letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important;opacity:0;transform:translateY(12px);transition:opacity .55s ease,transform .55s cubic-bezier(.2,.8,.2,1),background .25s}' +
      '.nvx-tcj .ver i{font-style:normal;display:inline-block;transition:transform .25s}.nvx-tcj .ver:hover i{transform:translateX(4px)}' +
      '.nvx-tcj.on .ver{opacity:1;transform:none}.nvx-tcj .ver.urg{background:' + C + '}.nvx-tcj .ver:hover{background:' + C + '}' +
      '.js-item-product:has(.nvx-tcj) .js-price-display,.js-item-product:has(.nvx-tcj) .item-price-container,.js-item-product:has(.nvx-tcj) .js-compare-price-display{display:none!important}' +
      '@media (prefers-reduced-motion:reduce){.nvx-tcj .bx,.nvx-tcj .ver{opacity:1;transform:none;transition:none}.nvx-tcj .q,.nvx-tcj.on .bx:after{animation:none}}');
    var v = null;
    try { var dv = card.hasAttribute('data-variants') ? card : card.querySelector('[data-variants]'); v = dv ? JSON.parse(dv.getAttribute('data-variants'))[0] : null; } catch (e) {}
    precio = (v && v.price_number) || precio;
    if (!precio) return '';
    var IC_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4"/></svg>';
    var IC_T = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/></svg>';
    var IC_C = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></svg>';
    var stock = null;
    try { var vs = JSON.parse((card.hasAttribute('data-variants') ? card : card.querySelector('[data-variants]')).getAttribute('data-variants')); if (vs.every(function (x) { return x.stock != null; })) stock = vs.reduce(function (a, x) { return a + (+x.stock || 0); }, 0); } catch (e) {}
    var q = T.quedan && stock > 0 && stock <= T.quedan ? '<span class="q">QUEDAN ' + stock + '</span>' : '';
    var antes = v && v.compare_at_price_number > precio ? '<s>' + hMoney(v.compare_at_price_number) + '</s>' : '';
    var out = '<div class="bx ls"><span class="ic">' + IC_L + '</span><div><small>' + hEsc(T.etiquetaPrecio || 'Precio de lista') + '</small>' + q + '<b>' + hMoney(precio) + antes + '</b></div></div>';
    var transf = T.transferencia || 0;
    if (!transf && v && v.price_with_payment_discount_short) { var pd = hNum(v.price_with_payment_discount_short); if (pd && pd < precio) transf = Math.round((1 - pd / precio) * 100); }
    if (transf > 0) out += '<div class="bx tr"><span class="ic">' + IC_T + '</span><div><small>Transferencia · ' + transf + '% OFF</small><b>' + hMoney(precio * (1 - transf / 100)) + '</b></div></div>';
    var sin = 0;
    try { var inst = JSON.parse(v.installments_data); Object.keys(inst).forEach(function (g) { Object.keys(inst[g]).forEach(function (n) { if (inst[g][n].without_interests && +n > sin) sin = +n; }); }); } catch (e) {}
    var MP = NEVUX.mediosDePago || [];
    var logos = MP.length ? '<div class="lg">' + MP.slice(0, 6).map(function (m) { return '<span title="' + hEsc(m) + '">' + (LOGOS_PAGO[m.toUpperCase()] || '<svg viewBox="0 0 60 20"><text x="30" y="14" text-anchor="middle" font-family="Arial" font-weight="800" font-size="11" fill="#333">' + hEsc(m) + '</text></svg>') + '</span>'; }).join('') + '</div>' : '';
    if (sin > 1) out += '<div class="bx cu"><div class="r"><span class="ic">' + IC_C + '</span><div><small>' + sin + ' cuotas sin interés</small><b>' + hMoney(precio / sin) + '</b></div></div>' + logos + '</div>';
    else if (T.pagoTexto) out += '<div class="bx cu"><div class="r"><span class="ic">' + IC_C + '</span><div><small>' + hEsc(T.pagoEtiqueta || 'Con tarjeta') + '</small><b style="font-size:14px">' + hEsc(T.pagoTexto) + '</b></div></div>' + logos + '</div>';
    var a = card.querySelector('a[href*="/productos/"]');
    if (a) out += '<a class="ver' + (q ? ' urg' : '') + '" href="' + a.getAttribute('href') + '">' + hEsc(T.boton || 'Ver más') + ' <i>→</i></a>';
    var id = 'nvxtcj' + Math.random().toString(36).slice(2, 8);
    setTimeout(function () { var el = document.getElementById(id); if (!el) return; if (!('IntersectionObserver' in window)) return el.classList.add('on'); var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { el.classList.add('on'); io.disconnect(); } }, { threshold: .15 }); io.observe(el); }, 0);
    return '<div class="nvx-tcj" id="' + id + '">' + out + '</div>';
  }

  // Comparativa: al bajar, una barra recorre la columna de la marca y cada ✓ se ilumina al pasar
  function initCmpAnim() {
    [].forEach.call(document.querySelectorAll('.nvx-cmpw:not([data-nvx-a])'), function (w) {
      w.setAttribute('data-nvx-a', '1');
      var bar = w.querySelector('.nvx-cmp-bar'), th = w.querySelector('th.nvx-m'), rows = w.querySelectorAll('tr');
      if (!bar || !th) return;
      if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      w.classList.add('nvx-anim');
      var pend = false;
      var pintar = function () {
        pend = false;
        bar.style.left = th.offsetLeft + 'px';
        bar.style.width = th.offsetWidth + 'px';
        var r = w.getBoundingClientRect(), vh = window.innerHeight;
        var p = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (r.height + vh * 0.3)));
        var h = p * w.offsetHeight;
        bar.style.height = h + 'px';
        [].forEach.call(rows, function (tr, i) {
          if (i) tr.classList.toggle('nvx-on', tr.offsetTop + tr.offsetHeight / 2 <= h);
        });
      };
      var pedir = function () { if (!pend) { pend = true; requestAnimationFrame(pintar); } };
      window.addEventListener('scroll', pedir, { passive: true });
      window.addEventListener('resize', pedir);
      pintar();
    });
  }

  // Íconos de línea (beneficios estilo Wess). Si el ícono no es una de estas claves, se muestra el texto tal cual (emoji).
  var ICONOS = {
    cuotas: '<path d="M3 6h18v12H3z"/><path d="M3 10h18M7 15h4"/>',
    descuento: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="8" cy="8" r="1.5"/>',
    envio: '<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    garantia: '<path d="M12 21s8-4 8-10V5l-8-3-8 3v6c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    original: '<circle cx="12" cy="12" r="5"/><path d="M12 10v2l1.5 1M9 4h6l.5 3M9 20h6l.5-3M8.5 7 9 4M8.5 17 9 20"/>',
    regalo: '<path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12"/><path d="M12 9c-2-4-6-4-6-1s6 1 6 1 6 2 6-1-4-3-6 1"/>',
    factura: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
    caja: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    remera: '<path d="M8 3 3 6l2 4 3-1v12h8V9l3 1 2-4-5-3c0 2-1.8 3-4 3S8 5 8 3z"/>',
    pedido: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 19h16"/>',
    local: '<path d="M4 9h16v11H4zM3 9l2-5h14l2 5M10 20v-5h4v5"/>'
  };
  function icono(k) {
    return ICONOS[k] ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + ICONOS[k] + '</svg>' : hEsc(k || '✓');
  }

  // Vitrina estilo Wess: barra de exhibición con ganchos de la que cuelgan las tarjetas
  function vitrinaWess(row, cards, V) {
    row.classList.add('nvh-vw-row');
    cards.forEach(function (c) {
      var a = c.querySelector('a[href*="/productos/"]');
      var im = c.querySelector('img'), src = '';
      if (im) { var ss = im.getAttribute('data-srcset') || im.getAttribute('srcset'); src = im.getAttribute('data-src') || (ss ? ss.split(',').pop().trim().split(' ')[0] : im.getAttribute('src') || ''); }
      var nom = ((c.querySelector('.js-item-name, .item-name, [data-store^="product-item-name"]') || a || {}).textContent || '').trim();
      var pr = c.querySelector('.js-price-display');
      row.insertAdjacentHTML('beforeend', '<a class="nvh-vw" href="' + (a ? a.getAttribute('href') : V.url) + '"><span class="g"></span><span class="f">' +
        (src ? '<img src="' + hEsc(src) + '" alt="" loading="lazy">' : '') + '</span>' + (V.pill ? '<em>' + hEsc(V.pill) + '</em>' : '') +
        '<small>' + hEsc(nom) + '</small><b>' + (pr ? hEsc(pr.textContent.trim().replace(/,00$/, '')) : '') + '</b></a>');
    });
    // Avance automático tarjeta por tarjeta, como en Wess. Se pausa mientras la persona lo toca y vuelve al principio al llegar al final.
    if (V.auto === false || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    var quieto = 0, visible = false;
    var pausa = function () { quieto = Date.now(); };
    ['touchstart', 'pointerdown', 'wheel'].forEach(function (ev) { row.addEventListener(ev, pausa, { passive: true }); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(row);
    setInterval(function () {
      if (!visible || Date.now() - quieto < 6000) return;
      var t = row.querySelector('.nvh-vw');
      if (!t) return;
      var paso = t.offsetWidth + 16;
      var fin = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
      row.scrollTo({ left: fin ? 0 : row.scrollLeft + paso, behavior: 'smooth' });
    }, (V.cada || 3) * 1000);
  }

  // Vitrinas de la home: trae las tarjetas reales de la categoría y las muestra en carrusel con botón "Ver"
  function cargarVitrinas(lista) {
    lista.forEach(function (V, n) {
      var row = document.querySelector('.nvh-vit-row[data-vit="' + n + '"]');
      if (!row || !V.url) return;
      fetch(V.url, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (txt) {
        var doc = new DOMParser().parseFromString(txt, 'text/html');
        var cards = [].slice.call(doc.querySelectorAll('.js-item-product')).slice(0, V.cantidad || 8);
        if (!cards.length) { row.closest('.nvh-sec').remove(); return; }
        if (V.estilo === 'wess') { vitrinaWess(row, cards, V); return; }
        cards.forEach(function (c) {
          [].forEach.call(c.querySelectorAll('form, .js-product-form, .js-quickshop-modal-open, .js-addtocart, .item-actions, .js-item-actions'), function (f) { f.remove(); });
          [].forEach.call(c.querySelectorAll('img'), function (im) {
            var ss = im.getAttribute('data-srcset') || im.getAttribute('srcset');
            var src = im.getAttribute('data-src') || (ss ? ss.split(',').pop().trim().split(' ')[0] : '');
            if (src) im.setAttribute('src', src);
            im.removeAttribute('data-srcset'); im.removeAttribute('srcset'); im.classList.remove('lazyload', 'lazyautosizes', 'fade-in');
            im.style.opacity = 1;
          });
          c.className = c.className.replace(/\bcol-[\w-]+|\bswiper-slide\b|\bjs-item-slide\b/g, '');
          var a = c.querySelector('a[href*="/productos/"]');
          if (a) c.insertAdjacentHTML('beforeend', '<a class="nvh-ver" href="' + a.getAttribute('href') + '">Ver →</a>');
          row.appendChild(c);
        });
        initTarjetas();
      }).catch(function () {});
    });
  }

  // Grilla estilo Wess: trae las tarjetas reales de la categoría y las arma con foto, etiqueta sobre la foto, precio de lista tachado,
  // "QUEDAN N" (stock real), "MEJOR PRECIO" por transferencia, cuotas y "VER →" (ver tarjetaWess)
  // Estilos de las grillas estilo Wess (home y "Productos similares" de la ficha)
  function grillaCss(oscuro) {
    var C = NEVUX.color, CT = NEVUX.colorTexto;
    if (!document.querySelector('#nvx-anton')) {
      var lk = document.createElement('link'); lk.id = 'nvx-anton'; lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Oswald:wght@500;600;700&display=swap';
      document.head.appendChild(lk);
    }
    hCss('nvx-gw-css',
      '.nvh-gw-s{background:#fff!important;color:#111!important;padding-top:40px!important}' +
      '.nvh-gw-h{margin:0 0 22px;text-align:center;font:400 clamp(26px,7vw,40px)/1 Anton,Oswald,sans-serif;text-transform:uppercase;letter-spacing:-.005em;color:#111}' +
      '.nvh-gw{display:grid;grid-template-columns:1fr 1fr;gap:26px 14px}@media(min-width:768px){.nvh-gw{grid-template-columns:repeat(3,1fr);max-width:980px;margin:0 auto;gap:34px 22px}.nvh-gw-cats{max-width:760px;margin-left:auto!important;margin-right:auto!important}}' +
      '.nvh-gw-c{min-width:0;display:flex;flex-direction:column}' +
      '.nvh-gw-c .f{position:relative;display:block;background:#f1efea;aspect-ratio:4/5;overflow:hidden}' +
      '.nvh-gw-c .f img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s ease}' +
      '.nvh-gw-c .f:hover img{transform:scale(1.04)}' +
      '.nvh-gw-c .f em{position:absolute;left:8px;bottom:8px;font-style:normal;background:' + C + ';color:' + CT + ';font:800 10px/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;padding:6px 9px;border-radius:3px}' +
      '.nvh-gw-c .n{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin:12px 0 0;font:500 13px/1.35 Inter,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#111!important;text-decoration:none!important}' +
      '.nvh-gw-c .nvx-tw2{display:flex;flex-direction:column;flex:1}.nvh-gw-c .nvx-tw2 .ver{margin-top:auto}.nvh-gw-c .nvx-tw2 .q{margin-bottom:10px}' +
      '.nvh-gw-c .nvx-tw2 .l{margin-top:4px}' +
      '.nvh-gw-c .pp{display:block;margin:6px 0 10px;font:400 22px/1 Anton,Oswald,sans-serif;color:#111;font-variant-numeric:tabular-nums}' +
      '.nvh-gw-c .nvx-tw2 .ver{background:' + oscuro + '}' +
      '.nvh-gw-c .qd{align-self:flex-start;margin-top:4px;background:' + C + '26;color:#7a6330;font:800 10px/1 Inter,sans-serif;letter-spacing:.12em;padding:5px 7px;border-radius:3px}' +
      '.nvh-gw-b{text-align:center;margin-top:30px}.nvh-gw-btn{display:inline-flex;gap:12px;background:' + oscuro + ';color:#fff!important;border-radius:999px;padding:17px 28px;font:800 12.5px/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important}' +
      '.nvh-gw-cats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:44px}.nvh-gw-cats:first-child{margin-top:0}' +
      '.nvh-gw-cats a{display:flex;flex-direction:column;align-items:center;gap:10px;text-decoration:none!important;color:#111!important;perspective:500px}' +
      '.nvh-gw-cats img{width:100%;max-width:120px;aspect-ratio:5/6;object-fit:contain;animation:nvh-gi 3.6s ease-in-out infinite}' +
      '.nvh-gw-cats a:nth-child(2) img{animation-delay:-.9s}.nvh-gw-cats a:nth-child(3) img{animation-delay:-1.8s}.nvh-gw-cats a:nth-child(4) img{animation-delay:-2.7s}' +
      '@keyframes nvh-gi{0%,100%{transform:rotateY(-24deg) rotate(-3deg)}50%{transform:rotateY(24deg) rotate(3deg)}}' +
      '.nvh-gw-cats span{font:400 clamp(12px,3.4vw,16px)/1 Anton,Oswald,sans-serif;text-transform:uppercase;letter-spacing:.02em;text-align:center}' +
      '@media (prefers-reduced-motion: reduce){.nvh-gw-cats img{animation:none}}');
  }

  // Tarjeta de las grillas estilo Wess: foto con etiqueta, nombre, precios reales, "QUEDAN N" y "VER →"
  function tarjetaGrilla(c, G) {
    var a = c.querySelector('a[href*="/productos/"]'), href = a ? a.getAttribute('href') : G.url;
    var im = c.querySelector('img'), src = '';
    if (im) { var ss = im.getAttribute('data-srcset') || im.getAttribute('srcset'); src = im.getAttribute('data-src') || (ss ? ss.split(',').pop().trim().split(' ')[0] : im.getAttribute('src') || ''); }
    var nom = ((c.querySelector('.js-item-name, .item-name, [data-store^="product-item-name"]') || a || {}).textContent || '').trim();
    var pr = c.querySelector('.js-price-display');
    var datos = ((NEVUX.tarjetas || {}).estilo === 'cajas' ? tarjetaCajas : tarjetaWess)(c, pr ? hNum(pr.textContent) : 0, NEVUX.tarjetas || {});
    // Sin descuento por transferencia, el precio va solo (la grilla no muestra el de la plantilla)
    if (pr && datos.indexOf('class="mp"') < 0 && datos.indexOf('nvx-tcj') < 0) {
      var pp = '<b class="pp">' + hEsc(pr.textContent.trim().replace(/,00$/, '')) + '</b>';
      datos = datos ? datos.replace('<div class="nvx-tw2">', '<div class="nvx-tw2">' + pp) : '<div class="nvx-tw2">' + pp + '<a class="ver" href="' + hEsc(href) + '">Ver →</a></div>';
      if (datos.indexOf('</s>') > -1) datos = datos.replace(pp, '').replace('</s>', '</s>' + pp);
    }
    // "QUEDAN N" solo con el stock real de la tienda
    var qd = '';
    if (G.quedan) {
      try {
        var dv = c.hasAttribute('data-variants') ? c : c.querySelector('[data-variants]');
        var vs = dv ? JSON.parse(dv.getAttribute('data-variants')) : null;
        if (vs && vs.every(function (v) { return v.stock != null; })) {
          var st = vs.reduce(function (s, v) { return s + (+v.stock || 0); }, 0);
          if (st > 0 && st <= G.quedan) qd = '<span class="qd">QUEDAN ' + st + '</span>';
        }
      } catch (e) {}
    }
    if (qd) datos = datos.indexOf('</s>') > -1 ? datos.replace('</s>', '</s>' + qd) : datos.replace('<div class="nvx-tw2">', '<div class="nvx-tw2">' + qd);
    return '<div class="nvh-gw-c"><a class="f" href="' + hEsc(href) + '">' + (src ? '<img src="' + hEsc(src) + '" alt="" loading="lazy">' : '') +
      (G.pill ? '<em>' + hEsc(G.pill) + '</em>' : '') + '</a><a class="n" href="' + hEsc(href) + '">' + hEsc(nom) + '</a>' + datos + '</div>';
  }

  function cargarGrilla(G, oscuro, n) {
    grillaCss(oscuro);
    var box = document.querySelector('.nvh-gw[data-g="' + (n || 0) + '"]');
    if (!box) return;
    var quitar = function () {
      var s = box.closest('.nvh-gw-s'), h = s && s.querySelector('.nvh-gw-h');
      var bt = box.nextElementSibling && box.nextElementSibling.classList.contains('nvh-gw-b') ? box.nextElementSibling : null;
      box.remove(); if (h) h.remove(); if (bt) bt.remove();
      if (s && !s.querySelector('.nvh-gw-cats')) s.remove();
    };
    fetch(G.url, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (txt) {
      var doc = new DOMParser().parseFromString(txt, 'text/html');
      var cards = [].slice.call(doc.querySelectorAll('.js-item-product')).slice(0, G.cantidad || 6);
      if (!cards.length) { quitar(); return; }
      cards.forEach(function (c) { box.insertAdjacentHTML('beforeend', tarjetaGrilla(c, G)); });
    }).catch(quitar);
  }

  // Foto con puntos estilo Wess: título, link, 4 detalles en las esquinas y una línea de cada detalle a su punto sobre la foto.
  // Al aparecer en pantalla se dibujan las líneas y aparecen los puntos, que después laten.
  function puntosWess(PT) {
    var C = NEVUX.color;
    hCss('nvx-pw-css',
      '.nvh-pw-s{background:#fff!important;color:#111!important}' +
      '.nvh-pw-s .nvh-in{max-width:760px}' +
      '.nvh-pw-h{margin:0;font:400 clamp(30px,8.4vw,46px)/1.02 Anton,Oswald,sans-serif;letter-spacing:-.005em;color:#111;text-wrap:balance}' +
      '.nvh-pw-l{display:inline-flex;align-items:center;gap:10px;margin-top:18px;font:500 16px/1 Inter,sans-serif;color:#111!important;text-decoration:none!important}' +
      '.nvh-pw-l i{display:grid;place-items:center;width:20px;height:20px;border:1.5px solid #111;border-radius:50%;font-style:normal;font-size:12px}' +
      '.nvh-pw{position:relative;margin-top:28px}' +
      '.nvh-pw-r{display:grid;grid-template-columns:1fr 1fr;gap:16px;position:relative;z-index:2}' +
      '.nvh-pw-i b{display:block;font:400 clamp(14px,4vw,18px)/1.1 Anton,Oswald,sans-serif;text-transform:uppercase;letter-spacing:.01em}' +
      '.nvh-pw-i p{margin:5px 0 0;font:400 13px/1.45 Inter,sans-serif;color:#6b7280}' +
      '.nvh-pw-i:nth-child(2){text-align:right}' +
      '.nvh-pw-f{position:relative;margin:26px 0}.nvh-pw-f img{width:100%;display:block}' +
      '.nvh-pw svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:1}' +
      '.nvh-pw path{fill:none;stroke:' + C + ';stroke-width:1.6;transition:stroke-dashoffset 1.1s cubic-bezier(.4,0,.2,1)}' +
      '.nvh-pw-p{position:absolute;z-index:3;width:24px;height:24px;margin:-12px 0 0 -12px;border-radius:50%;background:#fff;border:3px solid ' + C + ';box-shadow:0 2px 8px rgba(0,0,0,.25);transform:scale(0);transition:transform .45s cubic-bezier(.3,1.6,.5,1)}' +
      '.nvh-pw-p:after{content:"";position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3.5px;border-radius:50%;background:#111}' +
      '.nvh-pw.on .nvh-pw-p{transform:scale(1);animation:nvh-pwp 2.2s ease-out infinite}' +
      '@keyframes nvh-pwp{0%{box-shadow:0 0 0 0 ' + C + 'aa,0 2px 8px rgba(0,0,0,.25)}70%,100%{box-shadow:0 0 0 14px ' + C + '00,0 2px 8px rgba(0,0,0,.25)}}' +
      '@media (prefers-reduced-motion: reduce){.nvh-pw path{transition:none}.nvh-pw-p{transform:scale(1);transition:none}.nvh-pw.on .nvh-pw-p{animation:none}}');
    var it = PT.items.slice(0, 4);
    var item = function (x, i) { return x ? '<div class="nvh-pw-i" data-i="' + i + '"><b>' + hEsc(x.titulo) + '</b>' + (x.texto ? '<p>' + hEsc(x.texto) + '</p>' : '') + '</div>' : '<div></div>'; };
    return '<section class="nvh-sec nvh-pw-s"><div class="nvh-in"><h2 class="nvh-pw-h">' + hEsc(PT.titulo || '') + '</h2>' +
      (PT.url ? '<a class="nvh-pw-l" href="' + hEsc(PT.url) + '"><i>→</i>' + hEsc(PT.boton || 'Ver producto') + '</a>' : '') +
      '<div class="nvh-pw"><svg aria-hidden="true"></svg><div class="nvh-pw-r">' + item(it[0], 0) + item(it[1], 1) + '</div>' +
      '<div class="nvh-pw-f"><img src="' + hEsc(PT.foto) + '" alt="">' +
      it.map(function (x, i) { return '<span class="nvh-pw-p" data-i="' + i + '" style="left:' + x.x + '%;top:' + x.y + '%;transition-delay:' + (0.5 + i * 0.25) + 's"></span>'; }).join('') +
      '</div><div class="nvh-pw-r">' + item(it[2], 2) + item(it[3], 3) + '</div></div></div></section>';
  }
  function initPuntosWess() {
    [].forEach.call(document.querySelectorAll('.nvh-pw:not([data-nvx-a])'), function (box) {
      box.setAttribute('data-nvx-a', '1');
      var svg = box.querySelector('svg'), img = box.querySelector('img'), on = false;
      // Cada línea baja (o sube) desde su texto hasta la altura del punto y dobla hacia él
      var dibujar = function () {
        var b = box.getBoundingClientRect(), d = '';
        if (!b.width) return;
        svg.setAttribute('viewBox', '0 0 ' + b.width + ' ' + b.height);
        svg.innerHTML = [].map.call(box.querySelectorAll('.nvh-pw-p'), function (p) {
          var i = +p.getAttribute('data-i'), lab = box.querySelector('.nvh-pw-i[data-i="' + i + '"]');
          if (!lab) return '';
          var r = p.getBoundingClientRect(), l = lab.getBoundingClientRect();
          var px = r.left + r.width / 2 - b.left, py = r.top + r.height / 2 - b.top;
          var ay = i < 2 ? l.bottom - b.top + 8 : l.top - b.top - 8;
          var ax = Math.max(l.left - b.left + 14, Math.min(l.right - b.left - 14, px));
          return '<path d="M' + ax.toFixed(1) + ' ' + ay.toFixed(1) + 'V' + py.toFixed(1) + 'H' + px.toFixed(1) + '" style="transition-delay:' + (i * 0.25) + 's"/>';
        }).join('');
        [].forEach.call(svg.querySelectorAll('path'), function (pa) {
          var len = pa.getTotalLength();
          pa.style.strokeDasharray = len;
          pa.style.strokeDashoffset = on ? 0 : len;
        });
      };
      if (img.complete) dibujar(); else img.addEventListener('load', dibujar);
      window.addEventListener('resize', dibujar);
      var prender = function () { on = true; box.classList.add('on'); [].forEach.call(svg.querySelectorAll('path'), function (pa) { pa.style.strokeDashoffset = 0; }); };
      if ('IntersectionObserver' in window && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
        var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); dibujar(); requestAnimationFrame(prender); } }, { threshold: 0.35 });
        io.observe(box);
      } else { dibujar(); prender(); }
    });
  }

  // Medidor de reloj en pasos (el "Tu talle en 20 segundos" de Wess): para quién, muñeca, estilo y uso.
  // Al final recomienda el diámetro de caja según la muñeca. Las fichas del costado se completan a medida que se responde.
  var MD_PASOS = [
    { k: 'para', q: '¿Para quién buscamos?', t: 'Así ajustamos la escala de tamaños.', b: '¡Hola! ¿Para quién buscamos?', o: ['Hombre', 'Mujer', 'Unisex', 'Para regalar'] },
    { k: 'muneca', q: '¿Cuánto mide tu muñeca?', t: 'Medila con una tira de papel, justo debajo del hueso.', b: 'Ahora, tu muñeca.' },
    { k: 'estilo', q: '¿Qué estilo te gusta?', t: 'Elegí el que más uses o el que te guste ver.', b: '¿Qué estilo va con vos?', o: ['Clásico', 'Deportivo', 'Elegante', 'Smartwatch'] },
    { k: 'uso', q: '¿Para qué lo vas a usar?', t: 'Así sabemos qué tan resistente tiene que ser.', b: '¿Cuándo lo vas a usar?', o: ['Todos los días', 'Trabajo', 'Deporte', 'Ocasiones especiales'] },
    { k: 'fin', q: 'Tu reloj ideal', t: '', b: '¡Listo! Este es tu tamaño.' }
  ];
  function mdCaja(R) {
    if (!R.muneca) return '';
    var m = R.muneca, r = m < 15 ? [34, 38] : m < 16.5 ? [36, 40] : m < 18 ? [40, 42] : m < 19.5 ? [42, 44] : [44, 46];
    if (R.para === 'Mujer') r = [r[0] - 4, r[1] - 4];
    return r[0] + '–' + r[1] + ' mm';
  }
  function medidorReloj(MD) {
    var C = NEVUX.color, CT = NEVUX.colorTexto;
    hCss('nvx-md-css',
      '.nvh-md-s{background:#fff!important;color:#111!important;padding-top:14px!important;padding-bottom:14px!important}' +
      '.nvh-md{background:#f4f3f1;border-radius:26px;padding:18px 14px 16px;max-width:860px;margin:0 auto}' +
      '.nvh-md-top{text-align:center;margin-bottom:16px}' +
      '.nvh-md-top .pill{display:inline-flex;align-items:center;gap:8px;background:' + C + ';color:' + CT + ';border-radius:999px;padding:7px 14px;font:800 11px/1 Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase}' +
      '.nvh-md-top .pill i{width:8px;height:8px;border-radius:50%;background:currentColor;animation:nvp-bl 1.2s steps(2) infinite}' +
      '.nvh-md-top h2{margin:12px 0 0;font:400 clamp(24px,6.6vw,38px)/1.05 Anton,Oswald,sans-serif;color:#111}.nvh-md-top h2 em{font-style:normal;color:' + C + ';text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}' +
      '.nvh-md-g{display:grid;grid-template-columns:40% 1fr;gap:10px;align-items:stretch}' +
      '.nvh-md-av{position:relative;background:#e8e6e2;border-radius:18px;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;padding:8px;min-width:0}' +
      '.nvh-md-av .bub{position:relative;z-index:1;background:#fff;border-radius:12px;padding:8px 10px;font:600 12px/1.3 Inter,sans-serif;box-shadow:0 4px 12px rgba(0,0,0,.08)}' +
      '.nvh-md-av img{width:100%;margin:6px 0;object-fit:contain;flex:1;min-height:0;max-height:180px;transition:transform .5s ease}' +
      '.nvh-md-ch{display:grid;grid-template-columns:1fr 1fr;gap:6px}' +
      '.nvh-md-ch div{background:#fff;border-radius:10px;padding:6px 5px;min-width:0}' +
      '.nvh-md-ch small{display:block;font:800 8.5px/1 Inter,sans-serif;letter-spacing:.12em;color:#9ca3af}' +
      '.nvh-md-ch b{display:block;margin-top:4px;font:800 10.5px/1.15 Inter,sans-serif;color:#111;hyphens:auto;-webkit-hyphens:auto}@media(min-width:768px){.nvh-md-ch b{font-size:14px}}' +
      '.nvh-md-q{background:#fff;border-radius:18px;padding:12px;display:flex;flex-direction:column;min-width:0}' +
      '.nvh-md-bar{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}.nvh-md-bar i{height:4px;border-radius:4px;background:#e5e7eb;transition:background .3s}.nvh-md-bar i.on{background:' + C + '}' +
      '.nvh-md-q .ps{margin-top:10px;font:800 9.5px/1 Inter,sans-serif;letter-spacing:.14em;color:' + C + '}' +
      '.nvh-md-q h3{margin:5px 0 3px;font:400 clamp(17px,4.6vw,22px)/1.1 Anton,Oswald,sans-serif;color:#111}' +
      '.nvh-md-q p{margin:0 0 10px;font:400 11.5px/1.4 Inter,sans-serif;color:#6b7280}' +
      '.nvh-md-o{display:grid;grid-template-columns:1fr 1fr;gap:7px}' +
      '.nvh-md-o button{border:1.5px solid #e5e7eb;background:#fff;border-radius:12px;padding:12px 4px;font:700 12.5px/1.15 Inter,sans-serif;color:#111;cursor:pointer;transition:border-color .2s,background .2s}' +
      '.nvh-md-o button.on{border-color:' + C + ';background:' + C + '14}' +
      '.nvh-md-r{text-align:center;padding:6px 0}.nvh-md-r b{display:block;font:400 clamp(34px,10vw,48px)/1 Anton,Oswald,sans-serif;color:#111;font-variant-numeric:tabular-nums}' +
      '.nvh-md-r input{width:100%;margin-top:12px;accent-color:' + C + '}' +
      '.nvh-md-r .rg{display:flex;justify-content:space-between;font:600 10.5px/1 Inter,sans-serif;color:#9ca3af;margin-top:4px}' +
      '.nvh-md-fin{text-align:center;padding:4px 0}.nvh-md-fin big{display:block;font:400 clamp(30px,9vw,44px)/1 Anton,Oswald,sans-serif;color:' + C + '}.nvh-md-fin span{display:block;margin-top:6px;font:500 12.5px/1.45 Inter,sans-serif;color:#4b5563}' +
      '.nvh-md-fin a{display:inline-flex;gap:8px;margin-top:12px;background:' + C + ';color:' + CT + '!important;border-radius:999px;padding:12px 18px;font:800 11.5px/1 Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase;text-decoration:none!important}' +
      '.nvh-md-nav{display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:12px}' +
      '.nvh-md-nav button{border:0;background:none;font:600 12.5px/1 Inter,sans-serif;color:#9ca3af;cursor:pointer;padding:10px}' +
      '.nvh-md-nav .sg{background:' + C + ';color:' + CT + ';border-radius:12px;padding:12px 20px;font-weight:800}.nvh-md-nav .sg:disabled{opacity:.4;cursor:default}' +
      '@media(min-width:768px){.nvh-md{padding:28px}.nvh-md-g{grid-template-columns:38% 1fr;gap:16px}.nvh-md-q{padding:20px}.nvh-md-av img{max-height:260px}}' +
      '@media (prefers-reduced-motion: reduce){.nvh-md-top .pill i{animation:none}}');
    var chip = function (k, l) { return '<div><small>' + l + '</small><b data-k="' + k + '">—</b></div>'; };
    return '<section class="nvh-sec nvh-md-s" id="medidor"><div class="nvh-in"><div class="nvh-md"><div class="nvh-md-top">' +
      '<span class="pill"><i></i>' + hEsc(MD.etiqueta || 'Tu reloj en 20 segundos') + '</span>' +
      '<h2>' + hEsc(MD.titulo || 'Probate el reloj') + ' <em>' + hEsc(MD.destacado || 'sin salir de casa') + '</em></h2></div>' +
      '<div class="nvh-md-g"><div class="nvh-md-av"><div class="bub"></div>' + (MD.foto ? '<img src="' + hEsc(MD.foto) + '" alt="">' : '<span></span>') +
      '<div class="nvh-md-ch">' + chip('para', 'PARA') + chip('muneca', 'MUÑECA') + chip('caja', 'CAJA') + chip('estilo', 'ESTILO') + '</div></div>' +
      '<div class="nvh-md-q"><div class="nvh-md-bar"><i></i><i></i><i></i><i></i><i></i></div><div class="ps"></div><h3></h3><p></p><div class="nvh-md-c"></div>' +
      '<div class="nvh-md-nav"><button type="button" class="at">Atrás</button><button type="button" class="sg">Siguiente</button></div></div></div></div></div></section>';
  }
  function initMedidor(MD) {
    var box = document.querySelector('.nvh-md:not([data-nvx-a])');
    if (!box || !MD) return;
    box.setAttribute('data-nvx-a', '1');
    var R = { muneca: 0 }, paso = 0, $ = function (q) { return box.querySelector(q); };
    var pintar = function () {
      var P = MD_PASOS[paso];
      [].forEach.call(box.querySelectorAll('.nvh-md-bar i'), function (i, n) { i.classList.toggle('on', n <= paso); });
      $('.bub').textContent = P.b;
      $('.ps').textContent = paso < 4 ? 'PASO ' + (paso + 1) + ' DE 4' : 'RESULTADO';
      $('h3').textContent = P.q;
      $('p').textContent = P.t;
      $('p').style.display = P.t ? '' : 'none';
      var c = $('.nvh-md-c');
      if (P.o) {
        c.innerHTML = '<div class="nvh-md-o">' + P.o.map(function (o) { return '<button type="button"' + (R[P.k] === o ? ' class="on"' : '') + '>' + hEsc(o) + '</button>'; }).join('') + '</div>';
        [].forEach.call(c.querySelectorAll('button'), function (b) {
          b.addEventListener('click', function () { R[P.k] = b.textContent; pintar(); });
        });
      } else if (P.k === 'muneca') {
        if (!R.muneca) R.muneca = 17;
        c.innerHTML = '<div class="nvh-md-r"><b>' + R.muneca.toFixed(1).replace('.', ',') + ' cm</b><input type="range" id="nvx-md-muneca" min="13" max="22" step="0.5" value="' + R.muneca + '" aria-label="Contorno de muñeca en centímetros"><div class="rg"><span>13 cm</span><span>22 cm</span></div></div>';
        var inp = c.querySelector('input');
        inp.addEventListener('input', function () { R.muneca = +inp.value; c.querySelector('b').textContent = R.muneca.toFixed(1).replace('.', ',') + ' cm'; fichas(); });
      } else {
        c.innerHTML = '<div class="nvh-md-fin"><big>' + mdCaja(R) + '</big><span>de diámetro de caja' + (R.estilo ? ', estilo ' + R.estilo.toLowerCase() : '') +
          (R.uso ? ', para ' + R.uso.toLowerCase() : '') + '.</span><a href="' + hEsc(MD.url || '/productos/') + '">' + hEsc(MD.boton || 'Ver relojes') + ' →</a></div>';
      }
      var sg = $('.sg'), at = $('.at');
      at.style.visibility = paso ? 'visible' : 'hidden';
      sg.textContent = paso === 4 ? 'Reiniciar' : paso === 3 ? 'Ver resultado' : 'Siguiente';
      sg.disabled = !!(P.o && !R[P.k]);
      fichas();
    };
    var fichas = function () {
      var v = { para: R.para, muneca: R.muneca ? R.muneca.toFixed(1).replace('.', ',') + ' cm' : '', caja: mdCaja(R), estilo: R.estilo };
      Object.keys(v).forEach(function (k) { var b = box.querySelector('[data-k="' + k + '"]'); if (b) b.textContent = v[k] || '—'; });
    };
    $('.sg').addEventListener('click', function () { if (paso === 4) { R = { muneca: 0 }; paso = 0; } else paso++; pintar(); });
    $('.at').addEventListener('click', function () { if (paso) { paso--; pintar(); } });
    pintar();
  }

  // Clientes (config.clientes): historias reales de clientes (fotos y videos 9:16 de sus destacadas) y puntaje de Google con sus reseñas.
  // clientes = { etiqueta, titulo, texto, items: [{ video, poster, foto, pie }], google: { puntaje: '5,0', url, resenas: [{ nombre, texto }] } }
  function clientesHtml(CL, oscuro) {
    if (!CL || !((CL.items && CL.items.length) || CL.google)) return '';
    var C = NEVUX.color, CT = luz(C) > 0.45 ? '#111' : '#fff';
    hCss('nvx-cli-css',
      '.nvx-cli{padding:48px 16px;background:#f6f5f3;color:#111;font-family:Inter,sans-serif;text-align:left;overflow:hidden}.nvx-cli.os{background:transparent;color:#fff;padding:0}' +
      '.nvx-cli .in{max-width:1100px;margin:0 auto}.nvx-cli .eb{display:inline-block;font:800 11px/1 Inter,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:' + (luz(C) > 0.6 ? '#8a6d00' : C) + ';margin:0 0 10px}.nvx-cli.os .eb{color:' + C + '}' +
      '.nvx-cli h2{margin:0 0 8px;font:400 clamp(30px,8.4vw,48px)/.98 Anton,Oswald,sans-serif;text-transform:uppercase;color:inherit}.nvx-cli p.tx{margin:0 0 20px;font-size:15px;line-height:1.5;opacity:.7}' +
      '.nvx-cli .gg{display:flex;gap:14px;align-items:center;background:#fff;color:#111;border-radius:18px;padding:16px;box-shadow:0 14px 30px -18px rgba(0,0,0,.35);margin-bottom:12px;text-decoration:none!important}' +
      '.nvx-cli .gg .n{font:800 40px/1 Inter,sans-serif;letter-spacing:-.03em}.nvx-cli .gg .st{color:#fbbc04;font-size:18px;letter-spacing:2px;line-height:1}.nvx-cli .gg small{display:flex;align-items:center;gap:6px;margin-top:5px;font:600 12px/1 Inter,sans-serif;color:#5f6368}.nvx-cli .gg small svg{width:14px;height:14px}' +
      '.nvx-cli .rs{display:grid;grid-auto-flow:column;grid-auto-columns:min(72vw,300px);gap:10px;overflow-x:auto;scrollbar-width:none;margin:0 -16px 18px;padding:0 16px}.nvx-cli .rs::-webkit-scrollbar{display:none}' +
      '.nvx-cli .rs>div{background:#fff;color:#111;border-radius:16px;padding:14px 16px;border:1px solid rgba(0,0,0,.06)}.nvx-cli .rs b{display:flex;align-items:center;gap:8px;font-size:14px}.nvx-cli .rs b i{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:' + C + ';color:' + CT + ';font-style:normal;font-weight:800}' +
      '.nvx-cli .rs .st{color:#fbbc04;font-size:13px;letter-spacing:1px;margin:8px 0 4px}.nvx-cli .rs p{margin:0;font-size:15px;line-height:1.4}.nvx-cli .rs small{display:block;margin-top:8px;font-size:11px;color:#777}' +
      '.nvx-cli .hs{display:grid;grid-auto-flow:column;grid-auto-columns:min(46vw,220px);gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -16px;padding:0 16px 6px}.nvx-cli .hs::-webkit-scrollbar{display:none}' +
      '.nvx-cli .hs>div{position:relative;scroll-snap-align:start;aspect-ratio:9/16;border-radius:18px;overflow:hidden;background:#111;box-shadow:0 14px 28px -16px rgba(0,0,0,.5)}' +
      '.nvx-cli .hs img,.nvx-cli .hs video{width:100%;height:100%;object-fit:cover;display:block}' +
      '.nvx-cli .hs>div:before{content:"";position:absolute;inset:0;border-radius:18px;padding:2.5px;background:linear-gradient(135deg,' + C + ',#f58529,#dd2a7b);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;z-index:2;pointer-events:none}' +
      '.nvx-cli .hs span{position:absolute;left:8px;right:8px;bottom:8px;z-index:3;background:rgba(0,0,0,.6);backdrop-filter:blur(6px);color:#fff;border-radius:10px;padding:7px 9px;font:700 11.5px/1.25 Inter,sans-serif}');
    var G = CL.google, h = '<section class="nvx-cli' + (oscuro ? ' os' : '') + '"><div class="in">' + (CL.etiqueta ? '<div class="eb">' + hEsc(CL.etiqueta) + '</div>' : '') +
      '<h2>' + hEsc(CL.titulo || 'Lo que dicen nuestros clientes') + '</h2>' + (CL.texto ? '<p class="tx">' + hEsc(CL.texto) + '</p>' : '');
    if (G && G.puntaje) {
      var GL = '<svg viewBox="0 0 24 24"><path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.4-.2-2H12v3.9h6c-.1 1-.8 2.5-2.2 3.5v2.9h3.6c2.1-1.9 3.2-4.8 3.2-8.3z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.4-2.7l-3.6-2.8c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2v2.9C3.8 20.5 7.6 23 12 23z"/><path fill="#FBBC05" d="M5.7 14c-.2-.7-.4-1.4-.4-2s.1-1.4.4-2V7.1H2C1.4 8.6 1 10.2 1 12s.4 3.4 1 4.9L5.7 14z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2C17.5 2.1 15 1 12 1 7.6 1 3.8 3.5 2 7.1L5.7 10c.9-2.6 3.4-4.6 6.3-4.6z"/></svg>';
      h += '<a class="gg"' + (G.url ? ' href="' + hEsc(G.url) + '" target="_blank" rel="noopener"' : '') + '><span class="n">' + hEsc(G.puntaje) + '</span><div><div class="st">★★★★★</div><small>' + GL + hEsc(G.texto || 'Opiniones en Google') + '</small></div></a>';
      if (G.resenas && G.resenas.length) h += '<div class="rs">' + G.resenas.map(function (r) { return '<div><b><i>' + hEsc((r.nombre || '?').charAt(0).toUpperCase()) + '</i>' + hEsc(r.nombre) + '</b><div class="st">★★★★★</div><p>“' + hEsc(r.texto) + '”</p><small>Reseña en Google</small></div>'; }).join('') + '</div>';
    }
    if (CL.items && CL.items.length) h += '<div class="hs">' + CL.items.map(function (it) {
      return '<div>' + (it.video ? '<video muted loop playsinline preload="none" poster="' + hEsc(it.poster || '') + '" data-src="' + hEsc(it.video) + '"></video>' : '<img src="' + hEsc(it.foto) + '" alt="" loading="lazy">') + (it.pie ? '<span>' + hEsc(it.pie) + '</span>' : '') + '</div>';
    }).join('') + '</div>';
    return h + '</div></section>';
  }
  function activarClientes() {
    [].forEach.call(document.querySelectorAll('.nvx-cli video:not([data-nvx-on])'), function (v) {
      v.setAttribute('data-nvx-on', '1');
      var on = function () { if (v.getAttribute('data-src')) { v.src = v.getAttribute('data-src'); v.removeAttribute('data-src'); } var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); };
      if (!('IntersectionObserver' in window)) return on();
      new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) on(); else if (!v.paused) v.pause(); }); }, { threshold: .3 }).observe(v);
    });
  }

  // "Colgado por poco tiempo" estilo Wess: barra curva con productos reales colgados, precios a distintas alturas y flechas
  function colgadoHtml(K) {
    var C = NEVUX.color, O = (NEVUX.marca && NEVUX.marca.oscuro) || '#111';
    hCss('nvx-colg-css',
      '.nvh-cg-s{background:#f6f5f3!important;color:#111!important;overflow:hidden}' +
      '.nvh-cg-h{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;text-align:center}' +
      '.nvh-cg-h button{width:40px;height:40px;border-radius:50%;border:1.5px solid #111;background:none;color:#111;font:400 20px/1 Inter,sans-serif;cursor:pointer;display:grid;place-items:center;padding:0}' +
      '.nvh-cg-h small{display:block;font:800 11px/1 Inter,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#6b7280}' +
      '.nvh-cg-h h2{margin:12px 0 0;font:400 clamp(28px,8vw,46px)/.98 Anton,Oswald,sans-serif;text-transform:uppercase;color:#111;filter:blur(6px);opacity:.25;transition:filter 1s ease,opacity 1s ease}' +
      '.nvh-cg-h h2 span{display:block;color:#8b8b8b}.nvh-cg-s.on .nvh-cg-h h2{filter:none;opacity:1}' +
      '.nvh-cg-rail{position:relative;margin:26px -16px 0}' +
      '.nvh-cg-rail svg{display:block;width:100%;height:34px}' +
      '.nvh-cg-row{display:grid;grid-auto-flow:column;grid-auto-columns:33.333%;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-top:-16px;padding:0 0 10px}' +
      '.nvh-cg-row::-webkit-scrollbar{display:none}@media(min-width:768px){.nvh-cg-row{grid-auto-columns:20%}}' +
      '.nvh-cg-i{scroll-snap-align:start;display:flex;flex-direction:column;align-items:center;text-decoration:none!important;color:#111!important;min-width:0}' +
      '.nvh-cg-i .w{display:flex;flex-direction:column;align-items:center;transform-origin:50% 0;animation:nvh-cgs 3.4s ease-in-out infinite}' +
      '.nvh-cg-i:nth-child(2n) .w{animation-delay:-1.7s}.nvh-cg-i:nth-child(3n) .w{animation-delay:-.8s}' +
      '@keyframes nvh-cgs{0%,100%{transform:rotate(-2.2deg)}50%{transform:rotate(2.2deg)}}' +
      '.nvh-cg-i svg{width:58px;height:40px;display:block}' +
      '.nvh-cg-i img{width:80%;aspect-ratio:1;object-fit:cover;margin-top:-6px;border:3px solid #fff;border-radius:6px;box-shadow:0 16px 26px rgba(0,0,0,.22)}' +
      '.nvh-cg-i b{margin-top:22px;font:400 clamp(18px,5vw,24px)/1 Anton,Oswald,sans-serif;color:' + C + ';font-variant-numeric:tabular-nums}' +
      '.nvh-cg-i:nth-child(2n) b{margin-top:38px}' +
      // Tarjeta completa colgada (nombre, precio, descuento y botón) cuando hay datos
      '.nvh-cg-i .t{position:relative;width:88%;margin-top:-6px;background:#fff;border-radius:12px;padding:6px 6px 10px;box-shadow:0 18px 30px -12px rgba(0,0,0,.3);text-align:center}' +
      '.nvh-cg-i .t img{width:100%;margin:0;border:0;border-radius:8px;box-shadow:none}' +
      '.nvh-cg-i .t em{position:absolute;top:12px;left:12px;background:' + C + ';color:#fff;font:800 10px/1 Inter,sans-serif;font-style:normal;padding:4px 6px;border-radius:5px;letter-spacing:.04em}' +
      '.nvh-cg-i .t u{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-decoration:none;margin:8px 2px 0;min-height:2.5em;font:600 10.5px/1.25 Inter,sans-serif;text-transform:uppercase;letter-spacing:.03em;color:#222}' +
      '.nvh-cg-i .t b{display:block;margin:6px 0 0!important;font-size:clamp(17px,4.6vw,22px)}.nvh-cg-i .t s{display:block;margin-top:2px;font:600 11px/1 Inter,sans-serif;color:#999}' +
      '.nvh-cg-i .t span.v{display:block;margin:8px 4px 0;background:' + O + ';color:#fff;border-radius:999px;padding:8px 0;font:800 9.5px/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase}' +
      '.nvh-cg-row.full{grid-auto-columns:46%;padding-bottom:22px}@media(min-width:768px){.nvh-cg-row.full{grid-auto-columns:22%}}' +
      '.nvh-cg-row.full .nvh-cg-i:nth-child(2n) .t{margin-top:10px}' +
      '.nvh-cg-b{text-align:center;margin-top:22px}.nvh-cg-b a{display:inline-flex;gap:12px;background:' + O + ';color:#fff!important;border-radius:999px;padding:17px 28px;font:800 12.5px/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important}' +
      '@media (prefers-reduced-motion: reduce){.nvh-cg-i .w{animation:none}.nvh-cg-h h2{filter:none;opacity:1;transition:none}}');
    return '<section class="nvh-sec nvh-cg-s"><div class="nvh-in"><div class="nvh-cg-h"><button type="button" class="pv" aria-label="Anterior">‹</button><div>' +
      (K.etiqueta ? '<small>' + hEsc(K.etiqueta) + '</small>' : '') + '<h2>' + hEsc(K.titulo || 'Colgado por') + '<span>' + hEsc(K.titulo2 || 'poco tiempo.') + '</span></h2></div>' +
      '<button type="button" class="nx" aria-label="Siguiente">›</button></div><div class="nvh-cg-rail"><svg viewBox="0 0 100 34" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs><linearGradient id="nvx-cgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f2f2"/><stop offset=".5" stop-color="#b9b9b9"/><stop offset="1" stop-color="#7d7d7d"/></linearGradient></defs>' +
      '<path d="M-2 26 Q50 2 102 26" fill="none" stroke="url(#nvx-cgr)" stroke-width="3.2" vector-effect="non-scaling-stroke" stroke-linecap="round" style="stroke-width:7px"/></svg>' +
      '<div class="nvh-cg-row"></div></div><div class="nvh-cg-b"><a href="' + hEsc(K.url) + '">' + hEsc(K.boton || 'Ver todos') + ' →</a></div></div></section>';
  }
  function cargarColgado(K) {
    var row = document.querySelector('.nvh-cg-row'), sec = row && row.closest('.nvh-cg-s');
    if (!row) return;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { sec.classList.add('on'); io.disconnect(); } }, { threshold: 0.3 });
      io.observe(sec);
    } else sec.classList.add('on');
    var mover = function (d) { var t = row.querySelector('.nvh-cg-i'); if (t) row.scrollBy({ left: d * t.offsetWidth, behavior: 'smooth' }); };
    sec.querySelector('.pv').addEventListener('click', function () { mover(-1); });
    sec.querySelector('.nx').addEventListener('click', function () { mover(1); });
    var gancho = '<svg viewBox="0 0 58 40" aria-hidden="true"><path d="M29 2c4 0 6 3 6 5.5S33 11 29 13v6L4 35h50L29 19" fill="none" stroke="#1a1a1a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    // K.mas: otras categorías para completar la fila cuando la principal tiene pocos productos
    var fuentes = [K.url].concat(K.mas || []);
    Promise.all(fuentes.map(function (u) { return fetch(u, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).catch(function () { return ''; }); })).then(function (txts) {
      var vistos = {}, cards = [];
      txts.forEach(function (txt) { if (!txt) return; [].forEach.call(new DOMParser().parseFromString(txt, 'text/html').querySelectorAll('.js-item-product'), function (c) { var a = c.querySelector('a[href*="/productos/"]'), h = a && a.getAttribute('href'); if (h && !vistos[h]) { vistos[h] = 1; cards.push(c); } }); });
      cards = cards.slice(0, K.cantidad || 8);
      if (!cards.length) { sec.remove(); return; }
      if (K.completo) row.classList.add('full');
      cards.forEach(function (c) {
        var a = c.querySelector('a[href*="/productos/"]'), im = c.querySelector('img'), src = '';
        if (im) { var ss = im.getAttribute('data-srcset') || im.getAttribute('srcset'); src = im.getAttribute('data-src') || (ss ? ss.split(',').pop().trim().split(' ')[0] : im.getAttribute('src') || ''); }
        var pr = c.querySelector('.js-price-display');
        if (K.completo) {
          var cp = c.querySelector('.js-compare-price-display'), nm = c.querySelector('.js-item-name, .item-name'), pn = pr ? hNum(pr.textContent) : 0, cn = cp ? hNum(cp.textContent) : 0;
          var off = cn > pn && pn ? Math.round((1 - pn / cn) * 100) : 0;
          row.insertAdjacentHTML('beforeend', '<a class="nvh-cg-i" href="' + hEsc(a ? a.getAttribute('href') : K.url) + '"><span class="w">' + gancho + '<span class="t">' +
            (src ? '<img src="' + hEsc(src) + '" alt="" loading="lazy">' : '') + (off > 0 ? '<em>-' + off + '%</em>' : '') +
            '<u>' + hEsc(nm ? nm.textContent.trim() : '') + '</u>' + (pr ? '<b>' + hEsc(pr.textContent.trim().replace(/,00$/, '')) + '</b>' : '') +
            (off > 0 ? '<s>' + hEsc(cp.textContent.trim().replace(/,00$/, '')) + '</s>' : '') + '<span class="v">' + hEsc(K.botonItem || 'Ver') + '</span></span></span></a>');
          return;
        }
        row.insertAdjacentHTML('beforeend', '<a class="nvh-cg-i" href="' + hEsc(a ? a.getAttribute('href') : K.url) + '"><span class="w">' + gancho +
          (src ? '<img src="' + hEsc(src) + '" alt="" loading="lazy">' : '') + '</span>' + (pr ? '<b>' + hEsc(pr.textContent.trim().replace(/,00$/, '')) + '</b>' : '') + '</a>');
      });
    }).catch(function () { sec.remove(); });
  }

  // Pie estilo Wess (premium.tema 'wess'): franja de newsletter arriba, menú en filas, marca, redes y franja legal
  function initPie() {
    var P = NEVUX.premium, PI = NEVUX.pie || {};
    if (!P || P.tema !== 'wess') return;
    var ft = document.querySelector('footer[data-store="footer"], footer.js-footer');
    if (!ft || ft.classList.contains('nvx-ft')) return;
    ft.classList.add('nvx-ft');
    var C = NEVUX.color, O = (NEVUX.marca && NEVUX.marca.oscuro) || '#0c0b0a';
    // Texto de la franja: oscuro sobre colores claros (el dorado), blanco sobre colores oscuros
    var CT = luz(C) > 0.3 ? '#111111' : '#ffffff';
    hCss('nvx-ft-css',
      '.nvx-ft{background:' + O + '!important;color:#d4d4d4!important;padding-top:0!important;text-align:left!important;font-family:Inter,sans-serif}' +
      '.nvx-ft .container{text-align:left!important;max-width:760px}' +
      '.nvx-ft-nl{background:' + C + ';color:' + CT + ';text-align:center;padding:28px 16px 24px}' +
      '.nvx-ft-nl p{margin:0 0 14px;font:600 14.5px/1.4 Inter,sans-serif}' +
      '.nvx-ft-nl form{max-width:520px;margin:0 auto}.nvx-ft-nl .input-append{display:flex;flex-direction:column;align-items:center;gap:10px}.nvx-ft-nl .form-group{width:100%}' +
      '.nvx-ft-nl input[type=email]{width:100%;background:transparent!important;border:1.5px solid ' + (CT === '#ffffff' ? 'rgba(255,255,255,.6)' : 'rgba(17,17,17,.45)') + '!important;border-radius:0!important;color:' + CT + '!important;padding:13px 12px!important;font-size:15px!important}' +
      '.nvx-ft-nl input[type=email]::placeholder{color:' + CT + ';opacity:.7}' +
      '.nvx-ft-nl .newsletter-btn,.nvx-ft-nl input[type=submit]{background:none!important;border:0!important;color:' + CT + '!important;text-decoration:underline;text-underline-offset:4px;font:700 14px/1 Inter,sans-serif!important;padding:6px!important}' +
      '.nvx-ft-br{display:flex;align-items:center;gap:14px;padding:30px 0 6px}.nvx-ft-br img{width:58px;flex:none}.nvx-ft-br b{display:block;font:400 22px/1 Anton,Oswald,sans-serif;text-transform:uppercase;color:#fff;letter-spacing:.02em}.nvx-ft-br span{display:block;font-size:12.5px;color:#a3a3a3;margin-top:4px}' +
      '.nvx-ft .list{padding:14px 0 6px!important;margin:0!important}.nvx-ft .footer-menu-item{border-bottom:1px solid rgba(255,255,255,.1);margin:0!important}' +
      '.nvx-ft .footer-menu-link{display:flex!important;justify-content:space-between;padding:15px 2px;color:#fff!important;font:500 16px/1 Inter,sans-serif!important}.nvx-ft .footer-menu-link:after{content:"→";color:' + C + '}' +
      '.nvx-ft-rs{display:flex;gap:12px;padding:20px 0 26px}.nvx-ft-rs a{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.2);color:#fff!important}.nvx-ft-rs svg{width:19px;height:19px}.nvx-ft-rs svg *{fill:none!important}' +
      '.nvx-ft-lg{background:#1b1a18;margin:0 -15px;padding:22px 16px 26px;text-align:center;font-size:12px;color:#a3a3a3}.nvx-ft-lg a{color:#d4d4d4!important}' +
      '.nvx-ft .powered-by-logo svg{fill:#d4d4d4}' +
      // Plantillas con el pie en otro contenedor de color (Linkedman): queda en el oscuro de la marca
      '.nvx-ft>.footer{background:transparent!important;color:#d4d4d4!important}.nvx-ft>.footer h3,.nvx-ft>.footer h4,.nvx-ft>.footer .h5,.nvx-ft>.footer .title{color:#fff!important;font-family:Inter,sans-serif!important}.nvx-ft>.footer a,.nvx-ft>.footer p,.nvx-ft>.footer li,.nvx-ft>.footer span{color:#d4d4d4!important;font-family:Inter,sans-serif!important}.nvx-ft>.footer svg{fill:#d4d4d4!important}');
    var menuEl = ft.querySelector('.list');
    var cont = (menuEl && menuEl.closest('.container')) || ft.querySelector('.container') || ft;
    hCss('nvx-ft2-css',
      '.nvx-ft .newsletter-footer{background:' + C + '!important;color:' + CT + '!important;text-align:center}' +
      '.nvx-ft .newsletter-footer .h2,.nvx-ft .newsletter-footer .h1-md{display:none}' +
      '.nvx-ft .newsletter-footer .font-small{font:600 14.5px/1.4 Inter,sans-serif!important;color:' + CT + '!important;text-align:center}' +
      '.nvx-ft .newsletter-footer input[type=email]{background:transparent!important;border:1.5px solid rgba(17,17,17,.45)!important;border-radius:0!important;color:' + CT + '!important}' +
      '.nvx-ft .newsletter-footer input[type=email]::placeholder{color:' + CT + ';opacity:.7}' +
      '.nvx-ft .newsletter-footer input[type=submit]{color:' + CT + '!important;text-decoration:underline;font-weight:700}' +
      '.nvx-ft .footer-legal{background:#1b1a18!important;color:#a3a3a3!important}.nvx-ft .footer-legal a{color:#d4d4d4!important}' +
      '.nvx-ft .js-accordion-private-toggle-mobile,.nvx-ft .js-accordion-private-toggle-mobile *{color:#fff!important}.nvx-ft svg{fill:#d4d4d4}');
    // Newsletter: pasa arriba de todo como franja de color (Recife ya la trae arriba: solo se le dan los colores)
    var nl = ft.querySelector('.newsletter-footer') ? null : ft.querySelector('.js-newsletter');
    if (nl) {
      var bloque = nl.parentElement && nl.parentElement !== cont ? nl.parentElement : nl;
      var band = document.createElement('div');
      band.className = 'nvx-ft-nl';
      band.innerHTML = '<p>' + hEsc(PI.newsletter || 'Registrate y recibí nuestras novedades.') + '</p>';
      band.appendChild(nl);
      ft.insertBefore(band, ft.firstChild);
      if (bloque !== nl && !bloque.children.length) bloque.remove();
      var em = band.querySelector('input[type=email]');
      if (em) em.setAttribute('placeholder', 'Ingresá tu email...');
    }
    // Marca arriba del menú
    if (PI.logo || PI.titulo) {
      // El logo de la plantilla queda repetido al lado del nuestro: se oculta
      if (PI.logo) [].forEach.call(ft.querySelectorAll('img'), function (im) { if (!im.closest('.nvx-ft-br, .powered-by-logo, .footer-payments, .footer-shipping, [class*="payment"], [class*="shipping"]') && /logo/i.test((im.getAttribute('src') || '') + (im.getAttribute('data-src') || '') + (im.getAttribute('data-srcset') || '') + im.className + (im.parentElement && im.parentElement.className))) { var box = im.closest('a') || im; box.style.display = 'none'; } });
      cont.insertAdjacentHTML('afterbegin', '<div class="nvx-ft-br">' + (PI.logo ? '<img src="' + hEsc(PI.logo) + '" alt="">' : '') +
        '<div><b>' + hEsc(PI.titulo || '') + '</b>' + (PI.texto ? '<span>' + hEsc(PI.texto) + '</span>' : '') + '</div></div>');
    }
    // Redes debajo del menú
    var RS = { instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
      whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1 0-2.5-1.5-2.5-2.5l1-1-1-2z"/></svg>' };
    var redes = '';
    if (PI.instagram) redes += '<a href="' + hEsc(PI.instagram) + '" target="_blank" rel="noopener" aria-label="Instagram">' + RS.instagram + '</a>';
    if (NEVUX.whatsapp) redes += '<a href="https://wa.me/' + hEsc(NEVUX.whatsapp) + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + RS.whatsapp + '</a>';
    var menu = cont.querySelector('.list');
    var menuBox = menu ? (menu.parentElement !== cont ? menu.parentElement : menu) : null;
    if (redes) (menuBox || cont.firstChild).insertAdjacentHTML(menuBox ? 'afterend' : 'beforebegin', '<div class="nvx-ft-rs">' + redes + '</div>');
    // Franja legal: "creado con", copyright y defensa del consumidor
    var leg = [].slice.call(cont.children).filter(function (e) { return e.querySelector('.powered-by-logo') || /Copyright|claim-link/.test(e.className + ' ' + e.textContent); });
    if (leg.length) {
      var lg = document.createElement('div'); lg.className = 'nvx-ft-lg';
      leg[0].parentNode.insertBefore(lg, leg[0]);
      leg.forEach(function (e) { lg.appendChild(e); });
    }
  }

  // Cabecera estilo Wess (premium.tema 'wess' + config.cabecera): fondo de la marca, íconos claros y,
  // en lugar del nombre, la inicial en 3D girando sobre sí misma (como el logo animado de Wess) con el nombre debajo.
  function initCabecera() {
    var P = NEVUX.premium, K = NEVUX.cabecera;
    if (!P || P.tema !== 'wess' || !K) return;
    var hd = document.querySelector('header[data-store="head"], header.js-head-main');
    if (!hd || hd.classList.contains('nvx-hd')) return;
    hd.classList.add('nvx-hd');
    var C = NEVUX.color, O = K.fondo || (NEVUX.marca && NEVUX.marca.oscuro) || '#0c0b0a';
    if (!document.querySelector('#nvx-cinzel')) {
      var lk = document.createElement('link'); lk.id = 'nvx-cinzel'; lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&display=swap';
      document.head.appendChild(lk);
    }
    var capas = '';
    for (var k = 1; k <= 9; k++) capas += '<span class="z" style="transform:translateZ(' + (-k * 0.9).toFixed(1) + 'px);color:' + (k > 7 ? '#3d3218' : k > 4 ? '#6b5a2e' : '#8a7238') + '">' + hEsc(K.inicial || 'V') + '</span>';
    hCss('nvx-hd-css',
      '.nvx-hd{background:' + O + '!important;border-bottom:1px solid ' + C + '55!important;box-shadow:0 6px 18px rgba(0,0,0,.35)}' +
      '.nvx-hd .head-logo-row,.nvx-hd .container{background:transparent!important}' +
      '.nvx-hd .btn-utility,.nvx-hd .utilities-item,.nvx-hd .cart-summary,.nvx-hd a{color:#f4efe6!important}.nvx-hd svg{fill:#f4efe6!important}' +
      '.nvx-hd .js-cart-widget-amount,.nvx-hd .cart-widget-amount,.nvx-hd .badge{background:' + C + '!important;color:#111!important}' +
      // Una sola fila como Wess: menú, logo al medio y carrito
      '@media(max-width:767px){.nvx-hd .head-logo-row>.row{flex-wrap:nowrap!important}.nvx-hd .js-logo-container{order:0!important;flex:1 1 auto!important;max-width:none!important;width:auto!important;padding:6px 0!important}' +
      '.nvx-hd .js-utility-col{flex:0 0 52px!important;max-width:52px!important}.nvx-hd .js-utility-col:last-child{order:1!important}}' +
      '.nvx-hd #no-logo .logo-text,.nvx-hd #logo img:not(.nvx-lg img),.nvx-hd #logo>a:not(.nvx-lg),.nvx-hd .logo-img-container>a:not(.nvx-lg),.nvx-hd .logo-img-container>img{display:none!important}' +
      // Plantillas con la fila de buscador y menú aparte (Linkedman): va adentro de la cabecera, en oscuro
      '.nvx-hd .js-mobile-head-second-row,.nvx-hd .mobile-nav-second-row{background:rgba(255,255,255,.04)!important;border-top:1px solid rgba(255,255,255,.08)}.nvx-hd .mobile-nav-second-row *{color:#f4efe6!important;border-color:rgba(255,255,255,.12)!important}' +
      '.nvx-hd .mobile-nav-second-row input{background:rgba(255,255,255,.06)!important;color:#fff!important}.nvx-hd .mobile-nav-second-row input::placeholder{color:rgba(255,255,255,.5)!important}.nvx-hd .mobile-nav-second-row select,.nvx-hd .mobile-nav-second-row .btn{background:transparent!important}' +
      '.nvx-hd .js-logo-container{text-align:center!important}' +
      '.nvx-hd .js-search-input{background:transparent!important;border-color:transparent!important;color:#fff!important;box-shadow:none!important}.nvx-hd .js-search-input::placeholder{color:transparent}' +
      '@media(max-width:767px){.nvx-hd .col-utility{flex:0 0 52px!important;max-width:52px!important}.nvx-hd .js-logo-container{margin:0!important}}' +
      '.nvx-lg{display:inline-flex;flex-direction:column;align-items:center;gap:3px;text-decoration:none!important;perspective:420px}' +
      '.nvx-lg .r{position:relative;display:flex;flex-direction:column;align-items:center;transform-style:preserve-3d;animation:nvx-lgr 2.6s linear infinite}' +
      '@keyframes nvx-lgr{to{transform:rotateY(360deg)}}' +
      '.nvx-lg .m{position:relative;display:grid;place-items:center;width:46px;height:40px;transform-style:preserve-3d}' +
      '.nvx-lg .m span{position:absolute;inset:0;display:grid;place-items:center;font:700 40px/1 Cinzel,Georgia,serif}' +
      '.nvx-lg .m .f{background:linear-gradient(160deg,#f6e9c6 10%,' + C + ' 45%,#8a7238 75%,#e9d9a8);-webkit-background-clip:text;background-clip:text;color:transparent!important}' +
      '.nvx-lg .n{font:600 9.5px/1 Cinzel,Georgia,serif;letter-spacing:.42em;margin-right:-.42em;color:' + C + '}' +
      '@media (prefers-reduced-motion: reduce){.nvx-lg .r{animation:none}}');
    // Logo en imagen (cabecera.imagen): la imagen gira en 3D con capas atrás que le dan grosor, en lugar de la letra
    var mLogo;
    if (K.imagen) {
      var ci = '';
      for (var ki = 6; ki >= 1; ki--) ci += '<img class="z" src="' + hEsc(K.imagen) + '" alt="" aria-hidden="true" style="transform:translateZ(' + (-ki * 0.8).toFixed(1) + 'px)">';
      hCss('nvx-hd-img-css', '.nvx-lg .m.i{width:' + (K.tamano || 54) + 'px;height:' + (K.tamano || 54) + 'px}.nvx-lg .m.i img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}' +
        '.nvx-lg .m.i .z{filter:brightness(.35)}.nvx-lg .r.i{animation-duration:' + (K.vuelta || 6) + 's}');
      // Frente y dorso: el dorso va girado 180° para que el logo se lea bien de los dos lados (sin verse espejado)
      hCss('nvx-hd-img2-css', '.nvx-lg .m.i .fr,.nvx-lg .m.i .bk{-webkit-backface-visibility:hidden;backface-visibility:hidden}.nvx-lg .m.i .bk{transform:rotateY(180deg) translateZ(' + (6 * 0.8 + 0.1).toFixed(1) + 'px)}' +
        '.nvx-lg .m.i img{border-radius:' + (K.redondeo != null ? K.redondeo : 8) + 'px}.nvx-lg .m.i .fr{transform:translateZ(.1px)}');
      mLogo = '<span class="m i">' + ci + '<img class="fr" src="' + hEsc(K.imagen) + '" alt=""><img class="bk" src="' + hEsc(K.imagen) + '" alt="" aria-hidden="true"></span>';
    } else mLogo = '<span class="m">' + capas + '<span class="f">' + hEsc(K.inicial || 'V') + '</span></span>';
    var html = '<a class="nvx-lg" href="/" aria-label="' + hEsc(K.nombre || 'Inicio') + '"><span class="r' + (K.imagen ? ' i' : '') + '">' + mLogo +
      (K.nombre && !K.imagen ? '<span class="n">' + hEsc(K.nombre) + '</span>' : '') + '</span>' + (K.nombre && K.imagen ? '<span class="n">' + hEsc(K.nombre) + '</span>' : '') + '</a>';
    var cont = hd.querySelector('#no-logo, #logo, .js-logo-container');
    if (cont) cont.insertAdjacentHTML('afterbegin', html);
    var sr2 = document.querySelector('.js-mobile-head-second-row');
    if (sr2 && !hd.contains(sr2)) hd.appendChild(sr2);
  }

  // Secciones de la home
  function initHome() {
    var H = NEVUX.home;
    if (!H || !window.LS || LS.template !== 'home' || document.querySelector('.nvh')) return;
    var C = NEVUX.color, M = NEVUX.marca || {};
    // Acento legible sobre las secciones oscuras (si la marca es oscura, se usa blanco)
    var CA = luz(C) < 0.1 ? '#ffffff' : C;
    var oscuro = M.oscuro || '#0d0d0f', claro = M.fondo || '#ffffff', texto = M.texto || '#111827', borde = M.borde || '#ececec';
    hCss('nvx-h-css',
      '.nvh{font-family:' + (M.fuente || 'inherit') + ';color:' + texto + ';background:' + claro + '}' +
      '.nvh *{box-sizing:border-box}' +
      '.nvh-sec{padding:46px 16px}' +
      '.nvh-in{max-width:1100px;margin:0 auto}' +
      '.nvh-eb{font:800 11px/1.2 ' + FONT + ';letter-spacing:.18em;text-transform:uppercase;color:' + C + ';text-align:center;margin:0 0 10px}' +
      '.nvh-h{font-size:clamp(25px,6.5vw,40px);font-weight:900;line-height:1.06;text-align:center;margin:0 0 10px;letter-spacing:-.01em;text-transform:uppercase}' +
      '.nvh-p{text-align:center;opacity:.7;font-size:15px;line-height:1.5;margin:0 auto 26px;max-width:560px}' +
      '.nvh-dark{background:' + oscuro + ';color:#fff}' +
      '.nvh-ben{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;max-width:1100px;margin:0 auto;padding:18px 16px}' +
      '.nvh-ben>div{display:flex;gap:12px;align-items:flex-start;padding:14px;border:1px solid ' + borde + ';border-radius:14px;background:' + claro + '}' +
      '.nvh-ben i{font-style:normal;font-size:22px;line-height:1}' +
      '.nvh-ben b{display:block;font-size:14px;font-weight:900;text-transform:uppercase}' +
      '.nvh-ben small{display:block;opacity:.65;font-size:13px;margin-top:3px;line-height:1.4}' +
      '.nvh-row{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:4px}' +
      '.nvh-row::-webkit-scrollbar{display:none}' +
      '.nvh-cat{flex:0 0 64%;max-width:280px;scroll-snap-align:start;position:relative;border-radius:18px;overflow:hidden;aspect-ratio:4/5;background:#e5e5e5;color:#fff!important;text-decoration:none!important}' +
      '.nvh-cat img{width:100%;height:100%;object-fit:cover;display:block}' +
      '.nvh-cat span{position:absolute;left:0;right:0;bottom:0;padding:44px 14px 14px;background:linear-gradient(transparent,rgba(0,0,0,.78));font-weight:900;font-size:19px;text-transform:uppercase;line-height:1.1}' +
      '.nvh-cat em{display:block;font-style:normal;font-size:12px;font-weight:700;opacity:.85;margin-top:4px;text-transform:none}' +
      '.nvh-why{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}' +
      '.nvh-tag{position:relative;background:#f3efe6;color:#111;border-radius:6px 6px 16px 16px;padding:30px 18px 16px;clip-path:polygon(18px 0,calc(100% - 18px) 0,100% 18px,100% 100%,0 100%,0 18px)}' +
      '.nvh-tagw{display:flex}.nvh-tagw>.nvh-tag{flex:1}' +
      '.nvh-tag:before{content:"";position:absolute;top:11px;left:50%;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:' + oscuro + '}' +
      '.nvh-tag big{display:block;font-size:32px;font-weight:900;color:' + C + ';line-height:1}' +
      '.nvh-tag b{display:block;font-size:13px;font-weight:900;text-transform:uppercase;margin:6px 0 8px}' +
      '.nvh-tag p{font-size:14px;line-height:1.45;color:#4b5563;margin:0}' +
      '.nvh-tag small{display:block;margin-top:14px;padding-top:10px;border-top:1px dashed #cdc5b4;font:700 10px/1.2 ui-monospace,monospace;letter-spacing:.14em;color:#6b7280;text-transform:uppercase}' +
      '.nvh-nums{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px}' +
      '.nvh-nums div{text-align:center;padding:20px 10px;border-radius:16px;background:rgba(255,255,255,.07)}' +
      '.nvh-nums b{display:block;font-size:32px;font-weight:900;color:' + CA + ';line-height:1.1}' +
      '.nvh-dark .nvh-eb{color:' + CA + '}' +
      '.nvh-nums small{font-size:13px;opacity:.75}' +
      '.nvh-rev{flex:0 0 84%;max-width:360px;scroll-snap-align:start;background:' + claro + ';color:' + texto + ';border:1px solid ' + borde + ';border-radius:18px;padding:18px}' +
      '.nvh-rev .s{color:#f59e0b;font-size:14px;letter-spacing:2px}' +
      '.nvh-rev p{font-size:15px;line-height:1.5;margin:10px 0 12px}' +
      '.nvh-rev b{display:block;font-size:14px}' +
      '.nvh-rev small{opacity:.6;font-size:12px}' +
      '.nvh-faq{max-width:760px;margin:0 auto}' +
      '.nvh-faq details{border-bottom:1px solid ' + borde + '}' +
      '.nvh-dark .nvh-faq details{border-color:rgba(255,255,255,.14)}' +
      '.nvh-faq summary{cursor:pointer;list-style:none;padding:18px 34px 18px 0;font-weight:800;font-size:15px;text-transform:uppercase;position:relative}' +
      '.nvh-faq summary::-webkit-details-marker{display:none}' +
      '.nvh-faq summary:after{content:"+";position:absolute;right:4px;top:50%;transform:translateY(-50%);font-size:22px;font-weight:400}' +
      '.nvh-faq details[open] summary:after{content:"−"}' +
      '.nvh-faq details div{padding:0 0 18px;font-size:15px;line-height:1.55;opacity:.8}' +
      '.nvh-locs{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px}' +
      '.nvh-loc{background:' + claro + ';border:1px solid ' + borde + ';border-radius:18px;overflow:hidden}' +
      '.nvh-loc img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block}' +
      '.nvh-loc>div{padding:16px}' +
      '.nvh-loc small{font:800 10px/1.2 ' + FONT + ';letter-spacing:.14em;text-transform:uppercase;color:' + C + '}' +
      '.nvh-loc b{display:block;font-size:21px;font-weight:900;margin:6px 0;text-transform:uppercase}' +
      '.nvh-loc p{font-size:13px;opacity:.7;margin:0 0 14px}' +
      '.nvh-btn{display:inline-flex;align-items:center;gap:8px;background:#111;color:#fff!important;border-radius:999px;padding:12px 20px;font:800 12px/1 ' + FONT + ';letter-spacing:.1em;text-transform:uppercase;text-decoration:none!important}' +
      '.nvh-dark .nvh-btn{background:#fff;color:#111!important}' +
      '.nvh-cierre{text-align:center;border-radius:32px 32px 0 0}' +
      '.nvh-pts{display:grid;gap:22px;align-items:center}@media(min-width:768px){.nvh-pts{grid-template-columns:1.1fr 1fr}}' +
      '.nvh-pts-f{position:relative;border-radius:22px;overflow:hidden}' +
      '.nvh-pts-f img{width:100%;display:block}' +
      '.nvh-pt{position:absolute;transform:translate(-50%,-50%);width:34px;height:34px;border-radius:50%;border:3px solid #fff;background:' + C + ';color:#fff;font:900 14px/1 ' + FONT + ';cursor:pointer;padding:0;box-shadow:0 0 0 0 ' + C + 'aa;animation:nvh-pl 2s infinite}' +
      '.nvh-pt.on{background:#fff;color:' + C + '}' +
      '@keyframes nvh-pl{0%{box-shadow:0 0 0 0 ' + C + 'aa}70%{box-shadow:0 0 0 16px ' + C + '00}100%{box-shadow:0 0 0 0 ' + C + '00}}' +
      '.nvh-pts-l{display:grid;gap:10px}@media(min-width:600px) and (max-width:767px){.nvh-pts-l{grid-template-columns:1fr 1fr}}' +
      '.nvh-pti{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border:1px solid ' + borde + ';border-radius:14px;transition:border-color .2s,box-shadow .2s}' +
      '.nvh-pti.on{border-color:' + C + ';box-shadow:0 8px 22px ' + C + '30}' +
      '.nvh-pti i{flex:none;width:26px;height:26px;border-radius:50%;background:' + C + ';color:#fff;font:900 12px/26px ' + FONT + ';text-align:center;font-style:normal}' +
      '.nvh-pti b{display:block;font-size:15px;font-weight:900;text-transform:uppercase}' +
      '.nvh-pti p{margin:3px 0 0;font-size:13.5px;opacity:.75;line-height:1.45}' +
      '.nvh-vit-row{display:grid;grid-auto-flow:column;grid-auto-columns:46%;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 12px;-webkit-overflow-scrolling:touch}' +
      '@media(min-width:768px){.nvh-vit-row{grid-auto-columns:23%}}' +
      '.nvh-vit-row>*{scroll-snap-align:start;min-width:0;width:auto!important;max-width:none!important;flex:none!important;margin:0!important;background:#fff;color:#111827;border-radius:16px;padding:8px;box-sizing:border-box}' +
      '.nvh-vit-row img{width:100%;height:auto}' +
      '.nvh-vit-row .nvh-ver{display:flex;justify-content:center;gap:8px;margin-top:8px;background:#111;color:#fff!important;border-radius:999px;padding:10px;font:800 11px/1 ' + FONT + ';letter-spacing:.12em;text-transform:uppercase;text-decoration:none!important}');

    var sec = function (cls, eb, h, p, body) {
      return '<section class="nvh-sec ' + (cls || '') + '"><div class="nvh-in">' + (eb ? '<div class="nvh-eb">' + hEsc(eb) + '</div>' : '') +
        (h ? '<h2 class="nvh-h">' + hEsc(h) + '</h2>' : '') + (p ? '<p class="nvh-p">' + hEsc(p) + '</p>' : '') + body + '</div></section>';
    };
    var html = '';
    if (H.categorias && H.categorias.length) {
      // Estilo "tarjetas": fotos grandes verticales con nombre y bajada encima (como Studio 54)
      if (H.categoriasEstilo === 'tarjetas') hCss('nvx-cat-t-css',
        '.nvh-cats-t{display:grid;grid-template-columns:repeat(' + Math.min(H.categorias.length, 3) + ',1fr);gap:10px}' +
        '.nvh-cats-t a{position:relative;display:block;aspect-ratio:3/4;border-radius:18px;overflow:hidden;background:#111;text-decoration:none!important}' +
        '.nvh-cats-t img{width:100%;height:100%;object-fit:cover;transition:transform .7s}.nvh-cats-t a:hover img{transform:scale(1.06)}' +
        '.nvh-cats-t a:after{content:"";position:absolute;inset:auto 0 0;height:55%;background:linear-gradient(180deg,transparent,rgba(0,0,0,.85))}' +
        '.nvh-cats-t span{position:absolute;left:12px;right:12px;bottom:12px;z-index:1;color:#fff}.nvh-cats-t b{display:block;font:400 clamp(18px,4.8vw,30px)/1 Anton,Oswald,sans-serif;text-transform:uppercase}' +
        '.nvh-cats-t em{display:block;margin-top:5px;font:700 clamp(8px,2.2vw,11px)/1.25 Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;font-style:normal;color:' + (NEVUX.color || '#d4a84f') + '}' +
        '.nvh-cats-t i{display:inline-block;margin-top:8px;font:800 11px/1 Inter,sans-serif;color:#fff;font-style:normal;letter-spacing:.1em}');
      html += sec(H.categoriasEstilo === 'tarjetas' ? 'nvh-cat-s' : '', H.categoriasEtiqueta || 'Categorías', H.categoriasTitulo || 'Elegí lo tuyo', '',
        (H.categoriasEstilo === 'tarjetas' ? '<div class="nvh-cats-t">' + H.categorias.map(function (c) {
          return '<a href="' + hEsc(c.url) + '">' + (c.foto ? '<img src="' + hEsc(c.foto) + '" alt="" loading="lazy">' : '') + '<span><b>' + hEsc(c.nombre) + '</b>' + (c.texto ? '<em>' + hEsc(c.texto) + '</em>' : '') + '<i>Ver →</i></span></a>';
        }).join('') + '</div>' :
        '<div class="nvh-row">' + H.categorias.map(function (c) {
          return '<a class="nvh-cat" href="' + hEsc(c.url) + '">' + (c.foto ? '<img src="' + hEsc(c.foto) + '" alt="" loading="lazy">' : '') +
            '<span>' + hEsc(c.nombre) + (c.texto ? '<em>' + hEsc(c.texto) + '</em>' : '') + '</span></a>';
        }).join('') + '</div>'));
    }
    // Foto con puntos que explican cada detalle del producto
    var PT = H.puntos;
    if (PT && PT.foto && PT.items && PT.items.length && PT.estilo !== 'wess') {
      html += sec('', PT.etiqueta || '', PT.titulo || '', PT.texto || '',
        '<div class="nvh-pts"><div class="nvh-pts-f"><img src="' + hEsc(PT.foto) + '" alt="" loading="lazy">' +
        PT.items.map(function (it, i) { return '<button class="nvh-pt" data-i="' + i + '" style="left:' + it.x + '%;top:' + it.y + '%" aria-label="' + hEsc(it.titulo) + '">' + (i + 1) + '</button>'; }).join('') +
        '</div><div class="nvh-pts-l">' + PT.items.map(function (it, i) {
          return '<div class="nvh-pti" data-i="' + i + '"><i>' + (i + 1) + '</i><div><b>' + hEsc(it.titulo) + '</b>' + (it.texto ? '<p>' + hEsc(it.texto) + '</p>' : '') + '</div></div>';
        }).join('') + '</div></div>' + (PT.url ? '<div style="text-align:center;margin-top:22px"><a class="nvh-btn" href="' + hEsc(PT.url) + '">' + hEsc(PT.boton || 'Ver producto') + ' →</a></div>' : ''));
    }
    // Vitrinas: productos reales de una categoría en carrusel (se cargan de la tienda al abrir la home)
    (H.vitrinas || []).forEach(function (V, n) {
      if (V.estilo === 'wess') {
        html += '<section class="nvh-sec nvh-dark nvh-vit nvh-vw-s"><div class="nvh-in"><div class="nvh-vw-h">' + (V.logo ? '<img src="' + hEsc(V.logo) + '" alt="">' : '') +
          '<div>' + (V.etiqueta ? '<span class="p">' + hEsc(V.etiqueta) + '</span>' : '') + '<h2>' + hEsc(V.titulo || '') + '</h2></div></div>' +
          '<div class="nvh-vw-rail"></div><div class="nvh-vit-row" data-vit="' + n + '"></div>' +
          '<div style="text-align:center;margin-top:26px"><a class="nvh-vw-btn" href="' + hEsc(V.url) + '">' + hEsc(V.boton || 'Ver todos') + ' →</a></div></div></section>';
        return;
      }
      html += sec((V.oscuro ? 'nvh-dark ' : '') + 'nvh-vit', V.etiqueta || '', V.titulo || '', V.texto || '',
        '<div class="nvh-vit-row" data-vit="' + n + '"></div>' +
        '<div style="text-align:center;margin-top:20px"><a class="nvh-btn" href="' + hEsc(V.url) + '">' + hEsc(V.boton || 'Ver todos') + ' →</a></div>');
    });
    // Grillas estilo Wess ("Promociones limitadas", "Ofertas"): productos reales en 2 columnas y, debajo, categorías con fotos recortadas que giran.
    // H.grilla puede ser una sola o una lista. La foto con puntos estilo Wess va después de la primera grilla, como en Wess.
    var GS = [].concat(H.grilla || []).filter(function (G) { return G && (G.url || (G.categorias && G.categorias.length)); });
    var pw = PT && PT.estilo === 'wess' && PT.foto && PT.items && PT.items.length ? puntosWess(PT) : '';
    var md = H.medidor ? medidorReloj(H.medidor) : '';
    GS.forEach(function (G, n) {
      html += '<section class="nvh-sec nvh-gw-s"><div class="nvh-in">' + (G.titulo ? '<h2 class="nvh-gw-h">' + hEsc(G.titulo) + '</h2>' : '') +
        (G.url ? '<div class="nvh-gw" data-g="' + n + '"></div>' + (G.boton ? '<div class="nvh-gw-b"><a class="nvh-gw-btn" href="' + hEsc(G.url) + '">' + hEsc(G.boton) + ' →</a></div>' : '') : '') +
        (G.categorias && G.categorias.length ? '<div class="nvh-gw-cats">' + G.categorias.map(function (c) {
          return '<a href="' + hEsc(c.url) + '">' + (c.foto ? '<img src="' + hEsc(c.foto) + '" alt="" loading="lazy">' : '') + '<span>' + hEsc(c.nombre) + '</span></a>';
        }).join('') + '</div>' : '') + '</div></section>';
      if (!n) { html += pw; pw = ''; }
      if (n === 1) { html += md; md = ''; }
    });
    html += pw + md;
    // Video propio (home.videoSec): bloque oscuro con texto y un video vertical que se reproduce al verse
    var vsHtml = function (VS) {
      if (!VS || !VS.video) return '';
      hCss('nvx-vs-css', '.nvh-vs{display:grid;gap:26px;align-items:center}@media(min-width:900px){.nvh-vs{grid-template-columns:1fr 1fr}}' +
        '.nvh-vs .tx{text-align:left}.nvh-vs .tx .nvh-eb,.nvh-vs .tx .nvh-h,.nvh-vs .tx .nvh-p{text-align:left;margin-left:0}' +
        '.nvh-vs ul{list-style:none;padding:0;margin:0 0 22px;display:grid;gap:10px}.nvh-vs li{display:flex;gap:10px;align-items:center;font-size:15px;color:rgba(255,255,255,.85)}.nvh-vs li:before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:' + CA + ';box-shadow:0 0 0 4px ' + CA + '33}' +
        '.nvh-vs .bt{display:inline-flex;gap:12px;background:#fff;color:#111!important;border-radius:999px;padding:16px 24px;font:800 12px/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important}' +
        '.nvh-vs .vd{position:relative;width:min(78%,360px);margin:0 auto;aspect-ratio:9/16;border-radius:26px;overflow:hidden;background:#000;box-shadow:0 30px 60px -20px ' + CA + '99,0 0 0 1px rgba(255,255,255,.12);transform:rotate(-2deg) translateY(30px);opacity:0;transition:transform 1s cubic-bezier(.2,.8,.2,1),opacity 1s}' +
        '.nvh-vs.on .vd{transform:rotate(-2deg);opacity:1}.nvh-vs .vd video{width:100%;height:100%;object-fit:cover;display:block}' +
        '.nvh-vs .vd b{position:absolute;left:12px;top:12px;display:flex;align-items:center;gap:6px;background:rgba(0,0,0,.55);backdrop-filter:blur(6px);color:#fff;border-radius:999px;padding:6px 10px;font:700 10px/1 Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase}.nvh-vs .vd b:before{content:"";width:7px;height:7px;border-radius:50%;background:#ff2d55;animation:nvx-vsd 1.2s infinite}@keyframes nvx-vsd{50%{opacity:.3}}' +
        '@media (prefers-reduced-motion: reduce){.nvh-vs .vd{transition:none;opacity:1;transform:none}}');
      return '<section class="nvh-sec nvh-dark"><div class="nvh-in nvh-vs"><div class="tx">' + (VS.etiqueta ? '<p class="nvh-eb">' + hEsc(VS.etiqueta) + '</p>' : '') +
        '<h2 class="nvh-h">' + hEsc(VS.titulo || '') + '</h2>' + (VS.texto ? '<p class="nvh-p">' + hEsc(VS.texto) + '</p>' : '') +
        (VS.puntos && VS.puntos.length ? '<ul>' + VS.puntos.map(function (x) { return '<li>' + hEsc(x) + '</li>'; }).join('') + '</ul>' : '') +
        (VS.boton ? '<a class="bt" href="' + hEsc(VS.url || '#') + '"' + (/^https?:/.test(VS.url || '') ? ' target="_blank" rel="noopener"' : '') + '>' + hEsc(VS.boton) + ' →</a>' : '') + '</div>' +
        '<div class="vd"><video muted loop playsinline preload="none"' + (VS.poster ? ' poster="' + hEsc(VS.poster) + '"' : '') + ' data-src="' + hEsc(VS.video) + '"></video>' + (VS.sello ? '<b>' + hEsc(VS.sello) + '</b>' : '') + '</div></div></section>';
    };
    html += vsHtml(H.videoSec);
    var W = H.porQue;
    if (W && W.items && W.items.length) {
      html += sec('nvh-dark nvh-why-s', W.etiqueta || '', W.titulo || 'Por qué elegirnos', W.texto || '',
        '<div class="nvh-why">' + W.items.map(function (it) {
          return '<div class="nvh-tagw"><div class="nvh-tag">' + (it.destacado ? '<big>' + hEsc(it.destacado) + '</big>' : '') + '<b>' + hEsc(it.titulo) + '</b>' +
            (it.texto ? '<p>' + hEsc(it.texto) + '</p>' : '') + (it.pie ? '<small>' + hEsc(it.pie) + '</small>' : '') + '</div></div>';
        }).join('') + '</div>');
    }
    if (NEVUX.clientes && NEVUX.clientes.home !== false) html += clientesHtml(NEVUX.clientes);
    // Equipo (home.equipo): mismo bloque de video, con la gente detrás de la tienda
    html += vsHtml(H.equipo);
    if (H.colgado && H.colgado.url) html += colgadoHtml(H.colgado);
    if (H.numeros && H.numeros.length) {
      html += sec('nvh-dark', '', H.numerosTitulo || '', '',
        '<div class="nvh-nums">' + H.numeros.map(function (n) { return '<div><b>' + hEsc(n.valor) + '</b><small>' + hEsc(n.texto) + '</small></div>'; }).join('') + '</div>');
    }
    if (H.resenas && H.resenas.length) {
      html += sec('', H.resenasEtiqueta || 'Reseñas', H.resenasTitulo || 'Lo que dicen nuestros clientes', H.resenasTexto || '',
        '<div class="nvh-row">' + H.resenas.map(function (r) {
          var n = Math.max(1, Math.min(5, r.estrellas || 5));
          return '<div class="nvh-rev"><div class="s">' + '★★★★★'.slice(0, n) + '</div>' + (r.titulo ? '<b>' + hEsc(r.titulo) + '</b>' : '') +
            '<p>“' + hEsc(r.texto) + '”</p><small>' + hEsc(r.nombre) + (r.lugar ? ' · ' + hEsc(r.lugar) : '') + '</small></div>';
        }).join('') + '</div>');
    }
    if (H.faq && H.faq.length) {
      html += sec('nvh-dark nvh-faq-s', '', H.faqTitulo || 'Lo que siempre nos preguntan', '',
        '<div class="nvh-faq">' + H.faq.map(function (f) { return '<details><summary>' + hEsc(f.p) + '</summary><div>' + hEsc(f.r) + '</div></details>'; }).join('') +
        (H.faqLink && H.faqLink.url ? '<a class="nvh-faq-l" href="' + hEsc(H.faqLink.url) + '">' + hEsc(H.faqLink.texto || 'Ver más') + '</a>' : '') + '</div>');
    }
    // Ubicación (home.ubicacion): mismo bloque que el video propio, con dirección, horario y "Cómo llegar"
    html += vsHtml(H.ubicacion);
    if (H.locales && H.locales.length) {
      html += sec('', H.localesEtiqueta || 'Locales', H.localesTitulo || 'Vení a conocernos', H.localesTexto || '',
        '<div class="nvh-locs">' + H.locales.map(function (l) {
          return '<div class="nvh-loc">' + (l.foto ? '<img src="' + hEsc(l.foto) + '" alt="" loading="lazy">' : '') + '<div>' +
            (l.zona ? '<small>' + hEsc(l.zona) + '</small>' : '') + '<b>' + hEsc(l.direccion) + '</b>' + (l.horario ? '<p>' + hEsc(l.horario) + '</p>' : '') +
            (l.mapa ? '<a class="nvh-btn" target="_blank" rel="noopener" href="' + hEsc(l.mapa) + '">Cómo llegar →</a>' : '') + '</div></div>';
        }).join('') + '</div>');
    }
    var K = H.cierre;
    if (K) {
      html += sec('nvh-dark nvh-cierre', K.etiqueta || '', K.titulo || 'Esto fue una selección', K.texto || '',
        '<a class="nvh-btn" href="' + hEsc(K.url || '/productos/') + '">' + hEsc(K.boton || 'Ver el catálogo completo') + ' →</a>');
    }

    var footer = document.querySelector('footer.js-footer') || document.querySelector('body > footer, footer');
    if (html && H.categoriasArriba && html.indexOf('nvh-cat-s') > 0) {
      // "Elegí por estilo" justo después de la portada (antes de la vitrina), como en Studio 54
      var ic = html.indexOf('<section class="nvh-sec nvh-cat-s'), fc = html.indexOf('</section>', ic) + 10;
      var catSec = html.slice(ic, fc); html = html.slice(0, ic) + html.slice(fc);
      var vi = html.indexOf('<section class="nvh-sec nvh-dark nvh-vit');
      html = vi >= 0 ? html.slice(0, vi) + catSec + html.slice(vi) : catSec + html;
    }
    if (html) {
      var wrap = '<div class="nvh">' + html + '</div>';
      if (footer) {
        var slot = footer.previousElementSibling;
        (slot && slot.classList.contains('js-nubesdk-slot') ? slot : footer).insertAdjacentHTML('beforebegin', wrap);
      } else {
        document.body.insertAdjacentHTML('beforeend', wrap);
      }
    }
    cargarVitrinas(H.vitrinas || []);
    GS.forEach(function (G, n) { cargarGrilla(G, oscuro, n); });
    initPuntosWess();
    initMedidor(H.medidor);
    if (H.colgado && H.colgado.url) cargarColgado(H.colgado);
    activarClientes();
    [].forEach.call(document.querySelectorAll('.nvh-vs'), function (b) {
      var v = b.querySelector('video');
      var on = function () { b.classList.add('on'); if (v && v.getAttribute('data-src')) { v.src = v.getAttribute('data-src'); v.removeAttribute('data-src'); } if (v) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } };
      if (!('IntersectionObserver' in window)) return on();
      new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) on(); else if (v && !v.paused) v.pause(); }); }, { threshold: .25 }).observe(b);
    });
    // Portada estilo Wess: franja con reloj en vivo (o cuenta regresiva del evento), logo, etiqueta, título gigante y botón
    var PO = H.portada;
    if (PO && !document.querySelector('.nvp')) {
      var EVp = NEVUX.evento;
      if (!document.querySelector('#nvx-anton')) {
        var lk = document.createElement('link'); lk.id = 'nvx-anton'; lk.rel = 'stylesheet';
        lk.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Oswald:wght@500;600;700&display=swap';
        document.head.appendChild(lk);
      }
      var CC = CA, CT2 = luz(CC) > 0.45 ? '#111' : '#fff';
      hCss('nvx-portada-css',
        '.nvp{position:relative;overflow:hidden;background:' + oscuro + ';color:#fff;font-family:Inter,system-ui,sans-serif}' +
        '.nvp-fr{position:relative;z-index:2;display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:10px 12px;border-top:1px solid rgba(255,255,255,.08);border-bottom:2px solid ' + CC + ';' +
        'background:repeating-linear-gradient(115deg,rgba(255,255,255,.035) 0 18px,transparent 18px 46px),' + oscuro + '}' +
        '.nvp-fr .m{font:400 19px/1 Anton,Oswald,sans-serif;letter-spacing:.02em;text-transform:uppercase}.nvp-fr .m em{font-style:normal;color:' + CC + '}' +
        '.nvp-fr .dot{width:7px;height:7px;border-radius:50%;background:' + CC + ';animation:nvp-bl 1s steps(2) infinite}' +
        '@keyframes nvp-bl{50%{opacity:.25}}' +
        '.nvp-fr .t{font:700 12px/1 Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase}' +
        '.nvp-fr .n{display:flex;gap:5px}.nvp-fr .n b{background:' + CC + ';color:' + CT2 + ';border-radius:4px;padding:5px 7px 4px;font:400 17px/1 Anton,Oswald,sans-serif;font-variant-numeric:tabular-nums;min-width:38px;text-align:center}' +
        '.nvp-fr .n b small{font:700 10px Inter,sans-serif;margin-left:2px;opacity:.85}' +
        '.nvp-in{position:relative;z-index:2;max-width:1100px;margin:0 auto;padding:44px 20px 56px}' +
        '.nvp-logo{width:min(230px,58vw);display:block;margin-bottom:26px}' +
        '.nvp-pill{display:inline-block;background:' + CC + ';color:' + CT2 + ';border-radius:6px;padding:9px 16px;font:800 15px/1 Inter,sans-serif;letter-spacing:.18em;text-transform:uppercase}' +
        '.nvp h1{margin:14px 0 0;font:400 clamp(78px,24vw,190px)/.86 Anton,Oswald,sans-serif;text-transform:uppercase;letter-spacing:-.005em}' +
        '.nvp h1 .a{display:block;color:' + CC + '}.nvp h1 .b{display:block;color:#fff;font-size:.82em}' +
        '.nvp p{margin:22px 0 30px;max-width:520px;font-size:clamp(16px,4.6vw,20px);line-height:1.45;color:rgba(255,255,255,.75)}' +
        '.nvp-btn{display:inline-flex;align-items:center;gap:14px;background:#fff;color:#111!important;border-radius:999px;padding:20px 28px;white-space:nowrap;font:800 clamp(12px,3.4vw,16px)/1 Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase;text-decoration:none!important}' +
        '.nvp-btn i{font-style:normal;font-size:20px;animation:nvp-dn 1.4s ease-in-out infinite}@keyframes nvp-dn{50%{transform:translateY(4px)}}' +
        '.nvp-diag{position:absolute;z-index:1;right:-46%;top:64%;width:100%;height:64px;background:' + CC + ';transform:rotate(-58deg);transform-origin:center;opacity:.95;box-shadow:0 0 60px ' + CC + '55}' +
        '.nvp-dial{position:absolute;z-index:0;right:-170px;top:60px;width:560px;height:560px;opacity:.13}' +
        '.nvp-dial .sg{transform-origin:280px 280px;animation:nvp-sg 60s steps(60) infinite}@keyframes nvp-sg{to{transform:rotate(360deg)}}' +
        '@media(min-width:900px){.nvp-dial{right:4%;top:40px;width:640px;height:640px;opacity:.18}.nvp-diag{right:-20%;top:58%;width:70%}}' +
        '@media (prefers-reduced-motion: reduce){.nvp-dial .sg,.nvp-btn i,.nvp-fr .dot{animation:none}}');
      var ticks = '';
      for (var tk = 0; tk < 60; tk++) {
        var ang = tk * 6 * Math.PI / 180, r1 = 262, r2 = tk % 5 ? 250 : 226;
        ticks += '<line x1="' + (280 + r1 * Math.sin(ang)).toFixed(1) + '" y1="' + (280 - r1 * Math.cos(ang)).toFixed(1) + '" x2="' + (280 + r2 * Math.sin(ang)).toFixed(1) + '" y2="' + (280 - r2 * Math.cos(ang)).toFixed(1) + '" stroke="#fff" stroke-width="' + (tk % 5 ? 2 : 6) + '"/>';
      }
      var dial = '<svg class="nvp-dial" viewBox="0 0 560 560" aria-hidden="true"><circle cx="280" cy="280" r="276" fill="none" stroke="#fff" stroke-width="3"/>' + ticks +
        '<line x1="280" y1="280" x2="200" y2="160" stroke="#fff" stroke-width="12" stroke-linecap="round"/><line x1="280" y1="280" x2="420" y2="200" stroke="#fff" stroke-width="7" stroke-linecap="round"/>' +
        '<g class="sg"><line x1="280" y1="320" x2="280" y2="40" stroke="' + CC + '" stroke-width="3"/></g><circle cx="280" cy="280" r="10" fill="' + CC + '"/></svg>';
      // Sin reloj (perfumes, ropa, etc.): sin la esfera de fondo y la franja muestra un texto fijo en lugar de la hora
      if (PO.reloj === false) dial = '';
      // Foto o video de producto a la derecha (en celular, debajo del texto)
      var poMedia = PO.video ? '<video class="nvp-media" src="' + hEsc(PO.video) + '"' + (PO.poster ? ' poster="' + hEsc(PO.poster) + '"' : '') + ' autoplay muted loop playsinline></video>' :
        PO.foto ? '<img class="nvp-media" src="' + hEsc(PO.foto) + '" alt="">' : '';
      if (PO.video) hCss('nvx-portada-v-css', 'video.nvp-media{width:min(330px,74%)!important;aspect-ratio:9/16;object-fit:cover;border-radius:24px;filter:none!important;box-shadow:0 30px 60px -18px ' + CC + 'aa,0 0 0 1px rgba(255,255,255,.15);margin:10px auto 0!important;transform:rotate(2deg)}@media(min-width:900px){video.nvp-media{margin:0 auto!important}}');
      if (poMedia) hCss('nvx-portada-m-css', '.nvp-media{position:relative;z-index:2;display:block;width:min(560px,100%);margin:0 auto -20px;filter:drop-shadow(0 30px 40px rgba(0,0,0,.6))}' +
        '.nvp-in.m{padding-bottom:20px}@media(min-width:900px){.nvp-in.m{display:grid;grid-template-columns:1fr 1fr;gap:30px;align-items:center;max-width:1240px}.nvp-in.m h1{font-size:clamp(90px,10vw,170px)}.nvp-media{margin:0;width:100%;max-width:620px}}' +
        '.nvp-diag.f{opacity:.55}');
      var frTexto = PO.franja || 'Hora oficial';
      var poHtml = '<section class="nvp"><div class="nvp-fr"><span class="m">' + (PO.marca ? hEsc(PO.marca).replace(/^(\S+)/, '<em>$1</em>') : '') + '</span><span class="dot"></span>' +
        '<span class="t"></span><span class="n"></span></div>' + dial + '<div class="nvp-diag' + (poMedia ? ' f' : '') + '"></div><div class="nvp-in' + (poMedia ? ' m' : '') + '">' + (poMedia ? '<div>' : '') +
        (PO.logo ? '<img class="nvp-logo" src="' + hEsc(PO.logo) + '" alt="">' : '') +
        (PO.etiqueta ? '<span class="nvp-pill">' + hEsc(PO.etiqueta) + '</span>' : '') +
        '<h1><span class="a">' + hEsc(PO.titulo || '') + '</span>' + (PO.titulo2 ? '<span class="b">' + hEsc(PO.titulo2) + '</span>' : '') + '</h1>' +
        (PO.texto ? '<p>' + hEsc(PO.texto) + '</p>' : '') +
        (PO.boton ? '<a class="nvp-btn" href="' + hEsc(PO.url || '#') + '">' + hEsc(PO.boton) + ' <i>↓</i></a>' : '') + (poMedia ? '</div>' + poMedia : '') + '</div></section>';
      var hdr = document.querySelector('header.js-head-main, .js-head-main, header');
      var slp = document.querySelector('[data-store="home-slider"]');
      if (hdr && hdr.parentNode) hdr.insertAdjacentHTML('afterend', poHtml);
      else if (slp) slp.insertAdjacentHTML('beforebegin', poHtml);
      else document.body.insertAdjacentHTML('afterbegin', poHtml);
      if (slp && PO.reemplazarBanner) slp.style.display = 'none';
      // Franja: cuenta regresiva si hay un evento en curso o por venir; si no, la hora de Argentina en vivo
      var fr = document.querySelector('.nvp-fr'), tN = fr.querySelector('.n'), tT = fr.querySelector('.t');
      var dosD = function (n) { return (n < 10 ? '0' : '') + n; };
      var cajaP = function (n, l) { return '<b>' + dosD(n) + '<small>' + l + '</small></b>'; };
      var tickP = function () {
        var meta = EVENTO === 'durante' ? EVp.hasta : EVENTO === 'antes' ? EVp.desde : null;
        if (meta) {
          var ms = new Date(meta) - Date.now(), sg = Math.max(0, Math.floor(ms / 1000));
          tT.textContent = EVENTO === 'durante' ? (EVp.franjaDurante || 'Termina') : (EVp.franjaAntes || 'Empieza');
          tN.innerHTML = cajaP(Math.floor(sg / 86400), 'D') + cajaP(Math.floor(sg % 86400 / 3600), 'H') + cajaP(Math.floor(sg % 3600 / 60), 'M') + cajaP(sg % 60, 'S');
        } else if (PO.reloj === false) {
          tT.textContent = frTexto; tN.innerHTML = '';
        } else {
          var ar = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' }));
          tT.textContent = frTexto;
          tN.innerHTML = cajaP(ar.getHours(), 'H') + cajaP(ar.getMinutes(), 'M') + cajaP(ar.getSeconds(), 'S');
        }
      };
      tickP(); setInterval(tickP, 1000);
    }
    var HE = H.hero;
    if (HE && (HE.foto || HE.titulo) && !document.querySelector('.nvh-hero')) {
      hCss('nvx-hero-css',
        '.nvh-hero{position:relative;overflow:hidden;background:' + oscuro + ';color:#fff;text-align:center;padding:56px 18px 0;font-family:' + (M.fuente || 'inherit') + '}' +
        '.nvh-hero .nvh-eb{color:' + CA + '}' +
        '.nvh-hero h1{font-size:clamp(34px,9vw,68px);line-height:1.02;font-weight:500;margin:10px 0 12px;letter-spacing:-.01em}' +
        '.nvh-hero h1 em{font-style:italic;color:' + CA + '}' +
        '.nvh-hero p{opacity:.75;max-width:520px;margin:0 auto 24px;font-size:16px;line-height:1.5}' +
        '.nvh-hero .nvh-btn{background:' + CA + ';color:' + (luz(CA) > 0.45 ? '#111' : '#fff') + '!important}' +
        '.nvh-hero-f{position:relative;max-width:560px;margin:34px auto 0;will-change:transform}' +
        '.nvh-hero-f img{width:100%;display:block;filter:drop-shadow(0 40px 60px rgba(0,0,0,.6))}' +
        '.nvh-hero-g{position:absolute;left:50%;top:55%;width:120%;aspect-ratio:1;transform:translate(-50%,-50%);background:radial-gradient(circle,' + CA + '40,transparent 60%);pointer-events:none}');
      var heroHtml = '<section class="nvh-hero"><div class="nvh-eb">' + hEsc(HE.etiqueta || '') + '</div><h1>' + hEsc(HE.titulo || '') +
        (HE.destacado ? '<br><em>' + hEsc(HE.destacado) + '</em>' : '') + '</h1>' + (HE.texto ? '<p>' + hEsc(HE.texto) + '</p>' : '') +
        (HE.url ? '<a class="nvh-btn" href="' + hEsc(HE.url) + '">' + hEsc(HE.boton || 'Ver la colección') + ' →</a>' : '') +
        (HE.foto ? '<div class="nvh-hero-f"><div class="nvh-hero-g"></div><img src="' + hEsc(HE.foto) + '" alt=""></div>' : '<div style="height:56px"></div>') + '</section>';
      var sl = document.querySelector('[data-store="home-slider"]');
      if (sl) { sl.insertAdjacentHTML('beforebegin', heroHtml); if (HE.reemplazarBanner) sl.style.display = 'none'; }
      else (document.querySelector('.nvh') || footer || document.body).insertAdjacentHTML('beforebegin', heroHtml);
      var hf = document.querySelector('.nvh-hero-f');
      if (hf && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
        var pend = false;
        var mov = function () {
          pend = false;
          var y = Math.min(window.scrollY, 700);
          hf.style.transform = 'translateY(' + (-y * 0.12) + 'px) scale(' + (1 + y / 2200) + ') rotate(' + (y / 90) + 'deg)';
        };
        window.addEventListener('scroll', function () { if (!pend) { pend = true; requestAnimationFrame(mov); } }, { passive: true });
      }
    }
    [].forEach.call(document.querySelectorAll('.nvh-pts'), function (box) {
      var marcar = function (i) {
        [].forEach.call(box.querySelectorAll('[data-i]'), function (e) { e.classList.toggle('on', e.getAttribute('data-i') === String(i)); });
      };
      [].forEach.call(box.querySelectorAll('[data-i]'), function (e) { e.addEventListener('click', function () { marcar(e.getAttribute('data-i')); }); });
    });
    if (H.beneficios && H.beneficios.length) {
      var ben = '<div class="nvh"><div class="nvh-ben">' + H.beneficios.map(function (b) {
        return '<div><i>' + icono(b.icono) + '</i><div><b>' + hEsc(b.titulo) + '</b>' + (b.texto ? '<small>' + hEsc(b.texto) + '</small>' : '') + '</div></div>';
      }).join('') + '</div></div>';
      var slider = document.querySelector('[data-store="home-slider"]');
      var portadaEl = document.querySelector('.nvp');
      if (portadaEl) {
        portadaEl.insertAdjacentHTML('afterend', ben);
        // Las vitrinas estilo Wess van pegadas a los beneficios, como en la portada de Wess
        var benEl = portadaEl.nextElementSibling;
        // Con categoriasArriba, "Elegí por estilo" va primero, pegada a los beneficios (como en Studio 54)
        [].slice.call(document.querySelectorAll('.nvh-vw-s, .nvh-gw-s, .nvh-pw-s, .nvh-md-s' + (H.categoriasArriba ? ', .nvh-cat-s' : ''))).reverse().forEach(function (s) {
          benEl.insertAdjacentHTML('afterend', '<div class="nvh"></div>');
          benEl.nextElementSibling.appendChild(s);
        });
      } else if (slider) slider.insertAdjacentHTML('afterend', ben);
      else (document.querySelector('.nvh') || footer || document.body).insertAdjacentHTML(footer || document.querySelector('.nvh') ? 'beforebegin' : 'beforeend', ben);
    }

    // Cuenta regresiva debajo del banner principal
    montarCuenta(H.cuentaRegresiva, function (html) {
      var slider2 = document.querySelector('[data-store="home-slider"]');
      if (slider2) slider2.insertAdjacentHTML('afterend', html);
      else (document.querySelector('.nvh') || footer || document.body).insertAdjacentHTML(footer || document.querySelector('.nvh') ? 'beforebegin' : 'beforeend', html);
      return document.querySelector('.nvh-crw');
    }, 'nvh');
  }

  // Cuenta regresiva: hasta la hora de corte del despacho (envio) o hasta el fin de una promo con fecha (hasta).
  // colocar(html) inserta el banner y devuelve el elemento; clase permite variar el estilo (home o ficha).
  function montarCuenta(CR, colocar, clase) {
    var E = NEVUX.envio, C = NEVUX.color;
    if (CR) {
      CR = CR === true ? {} : CR;
      var finPromo = CR.hasta ? new Date(CR.hasta) : null;
      if (finPromo || (E && E.corte != null && E.dias)) {
        hCss('nvx-cr-css',
          '.nvh-crw{background:transparent}' +
          '.nvh-cr{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 10px;margin:14px 16px 0;padding:14px 12px;border-radius:16px;' +
          'background:' + C + ';color:' + NEVUX.colorTexto + ';font-family:' + FONT + ';text-align:center;box-shadow:0 10px 26px ' + C + '40}' +
          '.nvh-cr-t{font-weight:900;font-size:15px;text-transform:uppercase;letter-spacing:.02em}' +
          '.nvh-cr-n{display:inline-flex;gap:5px;align-items:center}' +
          '.nvh-cr-n b{display:inline-block;min-width:44px;padding:7px 4px 5px;border-radius:10px;background:rgba(0,0,0,.2);font-size:22px;font-weight:900;line-height:1;font-variant-numeric:tabular-nums}' +
          '.nvh-cr-n b small{display:block;font-size:9px;font-weight:700;opacity:.85;margin-top:3px;letter-spacing:.06em}' +
          '.nvh-cr-n i{font-style:normal;font-weight:900;font-size:18px;opacity:.7}' +
          '.nvx-cr-ficha .nvh-cr{margin:0 0 14px}');
        var crBox = colocar('<div class="nvh-crw' + (clase ? ' ' + clase : '') + '"><div class="nvh-cr"><span class="nvh-cr-t"></span><span class="nvh-cr-n"></span><span class="nvh-cr-t nvh-cr-f"></span></div></div>');
        if (!crBox) return;
        var dos = function (n) { return (n < 10 ? '0' : '') + n; };
        var caja = function (n, l) { return '<b>' + dos(n) + '<small>' + l + '</small></b>'; };
        var DL = ['el domingo', 'el lunes', 'el martes', 'el miércoles', 'el jueves', 'el viernes', 'el sábado'];
        var tick = function () {
          var ms, ini, fin;
          if (finPromo) {
            ms = finPromo - Date.now();
            if (ms <= 0) { crBox.remove(); clearInterval(crTimer); return; }
            ini = CR.texto || '🔥 La promo termina en';
            fin = CR.textoFinal || '';
          } else {
            var ar = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' }));
            var corte = new Date(ar); corte.setHours(E.corte, 0, 0, 0);
            if (E.dias.indexOf(ar.getDay()) > -1 && ar < corte) {
              ms = corte - ar;
              ini = CR.texto || '⚡ Pedí en las próximas';
              fin = CR.textoFinal || 'y despachamos hoy';
            } else {
              var d = new Date(ar), k = 0;
              do { d.setDate(d.getDate() + 1); k++; } while (E.dias.indexOf(d.getDay()) < 0 && k < 8);
              crBox.querySelector('.nvh-cr-t').textContent = '🚚 Pedí ahora y despachamos ' + (k === 1 ? 'mañana' : DL[d.getDay()]);
              crBox.querySelector('.nvh-cr-n').innerHTML = '';
              crBox.querySelector('.nvh-cr-f').textContent = '';
              return;
            }
          }
          var seg = Math.floor(ms / 1000), dd = Math.floor(seg / 86400), hh = Math.floor(seg % 86400 / 3600), mm = Math.floor(seg % 3600 / 60), ss = seg % 60;
          crBox.querySelector('.nvh-cr-t').textContent = ini;
          crBox.querySelector('.nvh-cr-n').innerHTML = (dd ? caja(dd, 'DÍAS') + '<i>:</i>' : '') + caja(hh, 'HS') + '<i>:</i>' + caja(mm, 'MIN') + '<i>:</i>' + caja(ss, 'SEG');
          crBox.querySelector('.nvh-cr-f').textContent = fin;
        };
        var crTimer = setInterval(tick, 1000);
        tick();
      }
    }
  }

  // Colores y tipografía de la tienda: Nevux se viste con la marca del cliente, no con la propia
  function hexDe(c) {
    var m = String(c || '').match(/rgba?\(([^)]+)\)/);
    if (!m) return /^#[0-9a-f]{6}$/i.test(c) ? c : null;
    var v = m[1].split(',').map(function (x) { return parseFloat(x); });
    if (v.length > 3 && v[3] === 0) return null;
    return '#' + v.slice(0, 3).map(function (x) { return ('0' + Math.round(x).toString(16)).slice(-2); }).join('');
  }
  function luz(hex) {
    var v = [1, 3, 5].map(function (i) {
      var c = parseInt(hex.substr(i, 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  }
  function detectarMarca() {
    var f = document.body && getComputedStyle(document.body).fontFamily;
    if (f) FONT = f;
    if (!hexDe(NEVUX.color)) {
      NEVUX.color = '';
      ['.js-addtocart', '.btn-primary', '.btn-add-to-cart', 'button[type="submit"]'].some(function (sel) {
        var el = document.querySelector(sel);
        if (!el) return false;
        var cs = getComputedStyle(el);
        var c = [cs.backgroundColor, cs.borderTopColor].map(hexDe).filter(function (x) { return x && luz(x) < 0.85; })[0];
        if (c) NEVUX.color = c;
        return !!c;
      });
      if (!NEVUX.color) NEVUX.color = '#111827';
    }
    NEVUX.colorTexto = luz(NEVUX.color) > 0.45 ? '#111827' : '#ffffff';
    var M = NEVUX.marca = NEVUX.marca || {};
    if (!M.oscuro) {
      var ft = document.querySelector('footer.js-footer');
      var fc = ft && hexDe(getComputedStyle(ft).backgroundColor);
      if (fc && luz(fc) < 0.08) M.oscuro = fc;
    }
  }

  // Avisos de venta en vivo: productos reales de la tienda con su foto y precio
  var NOMBRES = ['Agustina C.', 'Lucas M.', 'Sofía R.', 'Martín G.', 'Valentina P.', 'Joaquín L.', 'Camila F.', 'Tomás B.', 'Florencia D.',
    'Nicolás S.', 'Micaela A.', 'Federico V.', 'Julieta N.', 'Matías H.', 'Romina T.', 'Facundo O.', 'Carolina E.', 'Ezequiel R.',
    'Daniela Q.', 'Gonzalo Z.', 'Milagros I.', 'Santiago K.', 'Lorena J.', 'Pablo U.'];
  var CIUDADES = ['CABA', 'La Plata', 'Mar del Plata', 'Córdoba', 'Rosario', 'Mendoza', 'Quilmes', 'Lanús', 'Morón', 'San Isidro', 'Tigre',
    'Bahía Blanca', 'Tucumán', 'Salta', 'Neuquén', 'Santa Fe', 'Paraná', 'Pilar', 'Merlo', 'San Juan', 'Corrientes', 'Posadas', 'Zárate', 'Campana'];
  function productoDeTarjeta(c) {
    var a = c.querySelector('a[href*="/productos/"]');
    var pr = c.querySelector('.js-price-display');
    var img = c.querySelector('img');
    var nom = c.querySelector('.js-item-name, .item-name, .product-item-name');
    if (!a || !pr || !img) return null;
    var src = img.getAttribute('data-srcset') || img.getAttribute('srcset') || '';
    var mejor = src.split(',').map(function (x) { return x.trim().split(' ')[0]; }).filter(function (u) { return /-(240|320|480)-0\./.test(u); })[0] ||
      src.split(',').map(function (x) { return x.trim().split(' ')[0]; }).pop() || img.getAttribute('data-src') || img.getAttribute('src');
    if (!mejor || /^data:/.test(mejor)) return null;
    var stock = null, antes = 0;
    try { var vs = JSON.parse((c.hasAttribute('data-variants') ? c : c.querySelector('[data-variants]')).getAttribute('data-variants')); if (vs.every(function (x) { return x.stock != null; })) stock = vs.reduce(function (a, x) { return a + (+x.stock || 0); }, 0); antes = vs[0].compare_at_price_number || 0; } catch (e) {}
    var cp = c.querySelector('.js-compare-price-display');
    return {
      stock: stock,
      off: antes && hNum(pr.textContent) && antes > hNum(pr.textContent) ? Math.round((1 - hNum(pr.textContent) / antes) * 100) : 0,
      antes: cp && antes ? cp.textContent.trim().replace(/,00$/, '') : '',
      nombre: ((nom && nom.textContent) || img.getAttribute('alt') || '').trim(),
      precio: pr.textContent.trim().replace(/,00$/, ''),
      foto: mejor.indexOf('//') === 0 ? 'https:' + mejor : mejor,
      url: a.pathname
    };
  }
  function initVentas() {
    var V = NEVUX.ventas;
    if (!V || document.getElementById('nvxToast')) return;
    V = V === true ? {} : V;
    var nombres = V.nombres || NOMBRES, ciudades = V.ciudades || CIUDADES;
    var leer = function (raiz) {
      var vistos = {};
      return [].slice.call(raiz.querySelectorAll('.js-item-product, .js-product-container')).map(productoDeTarjeta).filter(function (p) {
        if (!p || !p.nombre || vistos[p.url]) return false;
        if (NEVUX.excluirProductos && new RegExp(NEVUX.excluirProductos, 'i').test(p.nombre)) return false;
        vistos[p.url] = 1;
        return true;
      });
    };
    var conProductos = function (cb) {
      try { var c = JSON.parse(sessionStorage.getItem('nvx-prods2') || 'null'); if (c && c.t > Date.now() - 1800000 && c.l && c.l.length) return cb(c.l); } catch (e) {}
      var aca = leer(document);
      if (aca.length >= 6) return cb(aca);
      fetch('/productos/').then(function (r) { return r.text(); }).then(function (h) {
        var lista = leer(new DOMParser().parseFromString(h, 'text/html'));
        if (lista.length < 3) lista = aca;
        try { sessionStorage.removeItem('nvx-prods'); sessionStorage.setItem('nvx-prods2', JSON.stringify({ t: Date.now(), l: lista.slice(0, 40) })); } catch (e) {}
        cb(lista);
      }).catch(function () { cb(aca); });
    };
    conProductos(function (prods) {
      if (!prods.length) return;
      hCss('nvx-v-css',
        '.nvx-toast{position:fixed;left:10px;right:10px;top:10px;margin:0 auto;z-index:99998;max-width:360px;background:#fff;border-radius:16px;' +
        'padding:10px 12px 10px 10px;display:flex;align-items:center;gap:10px;box-shadow:0 12px 32px rgba(0,0,0,.18);opacity:0;transform:translateY(-18px);' +
        'transition:all .45s cubic-bezier(.2,.8,.2,1);pointer-events:none;font-family:' + FONT + ';color:#111827;text-decoration:none!important}' +
        '.nvx-toast.nvx-show{opacity:1;transform:none;pointer-events:auto}' +
        '.nvx-toast img{width:52px;height:52px;border-radius:10px;object-fit:cover;flex:0 0 auto;background:#f3f4f6}' +
        '.nvx-toast .t{flex:1;min-width:0;line-height:1.25}' +
        '.nvx-toast small{display:block;font-size:11px;color:#6b7280}' +
        '.nvx-toast b{display:block;font-size:13px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase}' +
        '.nvx-toast em{display:block;font-style:normal;font-size:11px;color:#6b7280;margin-top:2px}' +
        '.nvx-toast em:before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:#22c55e;margin-right:5px;vertical-align:middle}' +
        '.nvx-toast strong{flex:0 0 auto;font-size:14px;font-weight:900}');
      if (V.estilo === 'destino') hCss('nvx-v2-css',
        '.nvx-toast{left:14px;right:auto;top:auto;bottom:calc(16px + env(safe-area-inset-bottom,0px));max-width:330px;margin:0;border-radius:14px;transform:translateY(18px);transition:opacity .4s ease,transform .6s cubic-bezier(.2,.8,.2,1);box-shadow:0 10px 30px rgba(0,0,0,.16)}' +
        '.nvx-toast.nvx-show{transform:none}.nvx-toast b{text-transform:uppercase;font-size:12.5px}.nvx-toast em:before{background:#e3262f;animation:nvx-lat 1.6s ease-in-out infinite}@keyframes nvx-lat{50%{opacity:.25}}' +
        '.nvx-bar-on .nvx-toast{bottom:calc(84px + env(safe-area-inset-bottom,0px))}');
      // Estilo "chico": abajo a la izquierda, más chico y oscuro, para no tapar el logo ni la cabecera
      if (V.estilo === 'chico') hCss('nvx-v3-css',
        '.nvx-toast{left:10px;right:auto;top:auto;bottom:calc(12px + env(safe-area-inset-bottom,0px));max-width:270px;margin:0;padding:7px 10px 7px 7px!important;gap:8px!important;border-radius:12px;' +
        'background:rgba(14,12,9,.94)!important;color:#f5efe4!important;border:1px solid ' + (V.acento || NEVUX.color || '#d4a84f') + '55;box-shadow:0 10px 26px rgba(0,0,0,.45);transform:translateY(14px)}' +
        '.nvx-toast.nvx-show{transform:none}.nvx-toast img{width:38px!important;height:38px!important;border-radius:8px}' +
        '.nvx-toast small{font-size:10px!important;color:#b9b0a1!important}.nvx-toast b{font-size:11px!important;color:#fff!important}' +
        '.nvx-toast em{font-size:9.5px!important;color:#9a9184!important}.nvx-toast em:before{background:' + (V.acento || NEVUX.color || '#d4a84f') + '}' +
        '.nvx-toast strong{font-size:12px!important;color:' + (V.acento || NEVUX.color || '#d4a84f') + '!important}' +
        '.nvx-bar-on .nvx-toast{bottom:calc(84px + env(safe-area-inset-bottom,0px))}');
      document.body.insertAdjacentHTML('beforeend', '<a class="nvx-toast" id="nvxToast" href="#"><img alt=""><div class="t"><small></small><b></b><em></em></div><strong></strong></a>');
      var t = document.getElementById('nvxToast');
      var azar = function (a) { return a[Math.floor(Math.random() * a.length)]; };
      var ultimo = -1;
      // Modo "real" (ventas.modo 'real'): no inventa compras. Muestra datos reales de los productos:
      // stock bajo ("Quedan 3 unidades") y descuentos vigentes, con su foto y precio.
      if (V.modo === 'real') {
        var reales = prods.filter(function (p) { return (p.stock > 0 && p.stock <= (V.quedan || 5)) || p.off > 0; });
        if (!reales.length) { t.remove(); return; }
        var ur = -1;
        var mostrarReal = function () {
          var i; do { i = Math.floor(Math.random() * reales.length); } while (reales.length > 1 && i === ur); ur = i;
          var p = reales[i], bajo = p.stock > 0 && p.stock <= (V.quedan || 5);
          t.querySelector('img').src = p.foto;
          t.querySelector('small').textContent = bajo ? (p.stock === 1 ? 'Queda 1 unidad' : 'Quedan ' + p.stock + ' unidades') : p.off + '% OFF';
          t.querySelector('b').textContent = p.nombre;
          t.querySelector('em').textContent = bajo ? 'Stock actual' + (p.off > 0 ? ' · ' + p.off + '% OFF' : '') : (p.antes ? 'Antes ' + p.antes : 'Precio con descuento');
          t.querySelector('strong').textContent = p.precio;
          t.href = p.url;
          t.classList.add('nvx-show');
          setTimeout(function () { t.classList.remove('nvx-show'); }, 5500);
          setTimeout(mostrarReal, ((V.cada || 20) + Math.random() * 10) * 1000);
        };
        setTimeout(mostrarReal, V.primero || 6000);
        return;
      }
      var mostrar = function () {
        var i;
        do { i = Math.floor(Math.random() * prods.length); } while (prods.length > 1 && i === ultimo);
        ultimo = i;
        var p = prods[i];
        t.querySelector('img').src = p.foto;
        t.querySelector('small').textContent = azar(nombres) + ' de ' + azar(ciudades) + ' compró';
        t.querySelector('b').textContent = p.nombre;
        t.querySelector('em').textContent = 'hace ' + (2 + Math.floor(Math.random() * 38)) + ' min' + (V.marca ? ' · ' + V.marca : '');
        t.querySelector('strong').textContent = p.precio;
        t.href = p.url;
        t.classList.add('nvx-show');
        setTimeout(function () { t.classList.remove('nvx-show'); }, 5500);
        setTimeout(mostrar, ((V.cada || 20) + Math.random() * 10) * 1000);
      };
      setTimeout(mostrar, 6000);
    });
  }

  // Barra arriba de toda la tienda: el mensaje del evento (si hay) y los anuncios, rotando con flechas
  function initBarra() {
    var EV = NEVUX.evento || {};
    var msgs = [];
    var ev = EVENTO === 'durante' ? EV.barra : EVENTO === 'antes' ? EV.barraAntes : '';
    if (ev) msgs.push({ t: ev, u: EV.url || '/productos/' });
    (NEVUX.anuncios || []).forEach(function (a) { msgs.push(typeof a === 'string' ? { t: a } : { t: a.texto, u: a.url }); });
    if (!msgs.length || document.querySelector('.nvx-evbar')) return;
    // Con la cabecera estilo Destino, los anuncios y el evento van en la cinta de la cabecera
    if (NEVUX.premium && NEVUX.premium.tema === 'destino') return;
    var bg = ev ? NEVUX.color : ((NEVUX.marca && NEVUX.marca.oscuro) || '#111827');
    hCss('nvx-evbar-css',
      '.nvx-evbar{position:relative;z-index:2;background:' + bg + ';color:' + (ev ? NEVUX.colorTexto : '#fff') + ';display:flex;align-items:center;justify-content:center;gap:8px;' +
      'font:900 12.5px/1.3 ' + FONT + ';letter-spacing:.06em;text-transform:uppercase;padding:9px 6px;min-height:40px;text-align:center}' +
      '.nvx-evbar a{color:inherit;text-decoration:none}' +
      '.nvx-evbar .m{flex:1;max-width:760px;transition:opacity .35s}' +
      '.nvx-evbar button{background:none;border:0;color:inherit;font-size:18px;line-height:1;padding:2px 10px;cursor:pointer;opacity:.8}');
    var dos = msgs.length > 1;
    document.body.insertAdjacentHTML('afterbegin', '<div class="nvx-evbar">' + (dos ? '<button aria-label="Anterior">‹</button>' : '') +
      '<div class="m"></div>' + (dos ? '<button aria-label="Siguiente">›</button>' : '') + '</div>');
    var bar = document.querySelector('.nvx-evbar'), box = bar.querySelector('.m'), i = 0, timer;
    var pintar = function () {
      var m = msgs[i];
      box.innerHTML = m.u ? '<a href="' + hEsc(m.u) + '">' + hEsc(m.t) + '</a>' : hEsc(m.t);
    };
    var mover = function (d) {
      box.style.opacity = 0;
      setTimeout(function () { i = (i + d + msgs.length) % msgs.length; pintar(); box.style.opacity = 1; }, 250);
    };
    pintar();
    if (dos) {
      var bs = bar.querySelectorAll('button');
      var reiniciar = function () { clearInterval(timer); timer = setInterval(function () { mover(1); }, 4500); };
      bs[0].onclick = function () { mover(-1); reiniciar(); };
      bs[1].onclick = function () { mover(1); reiniciar(); };
      reiniciar();
    }
  }

  // Premium: tipografías de marca y entrada animada de cada sección de Nevux al aparecer en pantalla
  function initPremium() {
    var P = NEVUX.premium;
    if (!P) return;
    var fams = [P.titulos, P.texto].filter(Boolean);
    if (fams.length && !document.querySelector('#nvx-fonts')) {
      var l = document.createElement('link');
      l.id = 'nvx-fonts'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?' + fams.map(function (f) { return 'family=' + f.replace(/ /g, '+') + ':ital,wght@0,400;0,500;0,600;1,400;1,500'; }).join('&') + '&display=swap';
      document.head.appendChild(l);
    }
    hCss('nvx-prem-css',
      (P.titulos ? '.nvx-h,.nvh-h,.nvh-hero h1,.nvh-tag big,.nvh-pti b{font-family:"' + P.titulos + '",serif!important;font-weight:500!important;letter-spacing:.02em}' : '') +
      (P.texto ? '.nvh-p,.nvh-hero p,.nvx-rg p,.nvh-faq details div{font-family:"' + P.texto + '",serif;font-size:1.08em}' : '') +
      '.nvx-rv{opacity:0;transform:translateY(28px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}.nvx-rv.nvx-in{opacity:1;transform:none}' +
      '@media (prefers-reduced-motion: reduce){.nvx-rv{opacity:1;transform:none;transition:none}}');
    if (P.tema === 'wess') {
      var C = NEVUX.color, CT = NEVUX.colorTexto, O = (NEVUX.marca && NEVUX.marca.oscuro) || '#0c0b0a';
      hCss('nvx-wess-css',
        // Títulos condensados en mayúsculas y etiquetas con rombos
        '.nvx-h,.nvh-h,.nvh-hero h1{text-transform:uppercase;letter-spacing:.01em!important;line-height:1.02!important}' +
        '.nvh-hero h1{font-size:clamp(42px,12vw,92px)!important}' +
        '.nvx-eb,.nvh-eb{letter-spacing:.32em!important}.nvx-eb:before,.nvx-eb:after,.nvh-eb:before,.nvh-eb:after{content:"◆";margin:0 10px;font-size:.8em}' +
        // Comparativa con la columna de la marca rellena y tildes en círculos
        '.nvx-sec-cmp .nvx-card{background:#141210!important;border-color:rgba(255,255,255,.08)!important}' +
        '.nvx-sec-cmp th.nvx-m{background:' + C + '!important;color:' + CT + '!important;border-radius:16px 16px 0 0;padding:16px 4px!important;font-size:14px!important;letter-spacing:.14em;text-transform:uppercase}' +
        '.nvx-sec-cmp td.nvx-m{background:' + C + '!important;color:' + CT + '!important;opacity:1!important}' +
        '.nvx-sec-cmp tr:last-child td.nvx-m{border-radius:0 0 16px 16px}' +
        '.nvx-sec-cmp td.nvx-m:before{content:"✓";display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:rgba(0,0,0,.18);font-weight:900}' +
        '.nvx-sec-cmp td.nvx-m{font-size:0!important}.nvx-sec-cmp td.nvx-m:before{font-size:15px}' +
        '.nvx-sec-cmp td.nvx-x{font-size:0!important}.nvx-sec-cmp td.nvx-x:before{content:"✕";display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,.06);color:#6b7280;font-size:13px}' +
        '.nvx-sec-cmp td:first-child{color:#e5e7eb!important}.nvx-sec-cmp th{color:#9ca3af!important}' +
        '.nvx-sec-cmp .nvx-cmp-bar{display:none}' +
        // Preguntas frecuentes sobre el color de la marca, con tarjetas blancas
        '.nvx-sec-faq{background:' + C + ';margin:0 -16px;padding:30px 16px 22px;border-radius:28px 28px 0 0}' +
        '.nvx-sec-faq .nvx-h{color:' + CT + '!important}' +
        '.nvx-sec-faq .nvx-faq{background:#fff!important;border:0!important;color:#111!important;border-radius:14px}' +
        '.nvx-sec-faq .nvx-faq div{color:#4b5563!important}.nvx-sec-faq .nvx-faq summary:after{color:' + C + '!important}' +
        '.nvx-sec-faq .nvx-faq summary:before{content:"◆";color:' + C + ';margin-right:10px;font-size:11px}' +
        // Cinta más grande y en mayúsculas
        '.nvx-cinta{border-radius:0!important;margin-left:-16px!important;margin-right:-16px!important;padding:13px 0!important}.nvx-cinta div{font-size:14px!important;letter-spacing:.18em!important}' +
        // Bloques de la home más contrastados
        '.nvh-dark{background:' + O + '!important}' +
        // Beneficios: lista blanca con íconos de línea en círculo y títulos condensados
        '.nvh-ben{display:block!important;background:#fff!important;padding:12px 18px 6px!important;border-bottom:3px solid ' + C + ';max-width:none!important;margin:0!important}' +
        '.nvh-ben>div{display:flex!important;gap:16px;align-items:flex-start;padding:16px 0!important;border:0!important;border-bottom:1px solid #ececec!important;border-radius:0!important;background:none!important;box-shadow:none!important;max-width:760px;margin:0 auto!important}' +
        '.nvh-ben>div:last-child{border-bottom:0!important}' +
        '.nvh-ben i{flex:none;width:42px;height:42px;border-radius:50%;border:1.5px solid #d4d4d4;display:grid!important;place-items:center;font-size:18px;color:#222;font-style:normal}' +
        '.nvh-ben i svg{width:20px;height:20px}' +
        '.nvh-ben b{display:block;font-family:Oswald,sans-serif!important;font-weight:600!important;font-size:20px!important;text-transform:uppercase;letter-spacing:.01em;color:#111}' +
        '.nvh-ben small{display:block;font-size:14px!important;color:#6b7280!important;line-height:1.45;margin-top:3px}' +
        // Vitrina con barra de exhibición
        '.nvh-vw-s .nvh-in{max-width:1200px}' +
        '.nvh-vw-h{display:flex;align-items:center;gap:16px;margin-bottom:22px}.nvh-vw-h img{width:84px;flex:none}' +
        '.nvh-vw-h .p{display:inline-block;background:' + C + ';color:' + CT + ';font:800 10.5px/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;padding:6px 9px;border-radius:4px}' +
        '.nvh-vw-h h2{margin:6px 0 0;font:400 clamp(34px,9.5vw,60px)/1 Anton,Oswald,sans-serif;text-transform:uppercase;color:#fff}' +
        '.nvh-vw-rail{height:10px;margin:0 -16px;border-radius:2px;background:linear-gradient(180deg,#e9e2d4,' + C + ' 45%,#6b5a2e);box-shadow:0 4px 10px rgba(0,0,0,.5)}' +
        '.nvh-vw-row{display:grid;grid-auto-flow:column;grid-auto-columns:66%;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 2px 8px;-webkit-overflow-scrolling:touch;scrollbar-width:none}' +
        '.nvh-vw-row::-webkit-scrollbar{display:none}@media(min-width:768px){.nvh-vw-row{grid-auto-columns:28%}}' +
        '.nvh-vw-row>.nvh-vw{scroll-snap-align:center;display:flex;flex-direction:column;align-items:center;text-align:center;text-decoration:none!important;color:#fff!important;background:none!important;padding:0!important;border-radius:0!important}' +
        '.nvh-vw .g{width:40px;height:22px;border:3px solid ' + C + ';border-bottom:0;border-radius:20px 20px 0 0;margin-top:-1px}' +
        '.nvh-vw .f{display:block;width:100%;background:#f1efea;border-radius:6px;padding:8px;box-shadow:0 18px 40px rgba(0,0,0,.6);transform-origin:50% -20px;animation:nvh-sw 4s ease-in-out infinite}' +
        '.nvh-vw:nth-child(2n) .f{animation-delay:-2s}@keyframes nvh-sw{0%,100%{transform:rotate(-1.2deg)}50%{transform:rotate(1.2deg)}}' +
        '.nvh-vw .f img{width:100%;aspect-ratio:1;object-fit:cover;display:block;border-radius:4px}' +
        '.nvh-vw em{margin-top:16px;font-style:normal;background:' + C + ';color:' + CT + ';font:800 10.5px/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;padding:6px 10px;border-radius:4px}' +
        '.nvh-vw small{margin-top:8px;font:700 12px/1.3 Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#cfcfcf}' +
        '.nvh-vw b{margin-top:4px;font:400 28px/1 Anton,Oswald,sans-serif;color:#fff}' +
        '.nvh-vw-btn{display:inline-flex;gap:12px;background:' + C + ';color:' + CT + '!important;border-radius:999px;padding:18px 30px;font:800 13px/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important}' +
        '@media (prefers-reduced-motion: reduce){.nvh-vw .f{animation:none}}' +
        // Por qué: título a la izquierda con raya, etiquetas colgadas de un hilo que se balancean y código de barras al pie
        '.nvh-why-s .nvh-eb,.nvh-faq-s .nvh-eb{text-align:left;color:#d1d5db!important;letter-spacing:.28em!important}' +
        '.nvh-why-s .nvh-eb:before{content:"";display:inline-block;width:34px;height:3px;background:' + C + ';vertical-align:middle;margin:0 14px 0 0}.nvh-why-s .nvh-eb:after{content:none}' +
        '.nvh-why-s .nvh-h,.nvh-faq-s .nvh-h{text-align:left;font-family:Anton,Oswald,sans-serif!important;font-weight:400!important;font-size:clamp(34px,10vw,58px)!important}' +
        '.nvh-why-s .nvh-p{text-align:left;margin-left:0}' +
        '.nvh-why-s .nvh-why{grid-template-columns:1fr 1fr;gap:34px 12px;margin-top:40px}@media(min-width:768px){.nvh-why-s .nvh-why{grid-template-columns:repeat(4,1fr)}}' +
        '.nvh-why-s .nvh-tagw{position:relative;transform-origin:50% -24px;animation:nvh-tsw 4.5s ease-in-out infinite}' +
        '.nvh-why-s .nvh-tagw:nth-child(2n){animation-delay:-2.2s}@keyframes nvh-tsw{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}' +
        '.nvh-why-s .nvh-tagw:before{content:"";position:absolute;z-index:1;left:50%;top:-24px;width:1.5px;height:40px;background:#cfcfcf}' +
        '.nvh-why-s .nvh-tag{padding:34px 14px 14px}' +
        '.nvh-why-s .nvh-tag big{font-family:Anton,Oswald,sans-serif!important;font-weight:400!important;font-size:clamp(28px,8vw,40px);text-transform:uppercase}' +
        '.nvh-why-s .nvh-tag p{font-size:13px}' +
        '.nvh-why-s .nvh-tag small{display:flex;justify-content:space-between;align-items:center;gap:6px;border-top:1px solid #cdc5b4!important;font-size:8.5px!important}' +
        '.nvh-why-s .nvh-tag small:after{content:"";flex:none;width:42px;height:18px;background:repeating-linear-gradient(90deg,#111 0 1.5px,transparent 1.5px 3px,#111 3px 4px,transparent 4px 6px,#111 6px 8.5px,transparent 8.5px 9.5px)}' +
        // Preguntas frecuentes: título a la izquierda, preguntas condensadas y link al final
        '.nvh-faq-s .nvh-faq{max-width:none}.nvh-faq-s .nvh-faq summary{font-family:Oswald,Anton,sans-serif;font-weight:600;letter-spacing:.01em;font-size:16px}' +
        '.nvh-faq-s .nvh-faq summary:after{font-size:28px;font-weight:300}' +
        '.nvh-faq-l{display:inline-block;margin-top:20px;color:#fff!important;font:500 14px/1 Inter,sans-serif;text-underline-offset:4px}' +
        '@media (prefers-reduced-motion: reduce){.nvh-why-s .nvh-tagw{animation:none}}' +
        // Cierre en arco
        '.nvh-cierre{border-radius:46% 46% 0 0/120px 120px 0 0!important;margin:0 10px;padding-top:58px!important}' +
        '.nvh-cierre .nvh-eb:before,.nvh-cierre .nvh-eb:after{content:"";display:inline-block;width:26px;height:1.5px;background:' + C + ';vertical-align:middle;margin:0 12px}' +
        '.nvh-cierre .nvh-h{font-family:Anton,Oswald,sans-serif!important;font-weight:400!important}' +
        '.nvh-cierre .nvh-btn{background:#fff!important;color:#111!important;padding:16px 24px}');
    }
    if (P.animar === false || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('nvx-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    [].forEach.call(document.querySelectorAll('.nvx-sec, .nvh-sec .nvh-in > *'), function (el) { el.classList.add('nvx-rv'); io.observe(el); });
  }

  // ===== HOME PREMIUM ESTILO DESTINO (home.destino) — referencia oficial del Premium: docs/referencias/destino.md =====
  // Orden de Destino: portada → beneficios → tira de categorías → destacados → comunidad → arma tu outfit (home.rotador)
  // → números → reseñas → destacados 2 → preguntas → banner → locales → destacados 3. Cada sección aparece solo si se carga.
  // Todo con datos reales del cliente: productos y precios se leen de su tienda; números, reseñas y fotos de clientes, solo reales.
  var DS_IC = {
    reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    local: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    transferencia: '<path d="M3 7h15l-3-3M21 17H6l3 3"/>',
    cuotas: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>',
    envio: '<path d="M1.5 5h13v11h-13zM14.5 9h4l3 3.5V16h-7"/><circle cx="5.5" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/>',
    cambios: '<path d="M8 3 3 6l2 4 2-1v12h10V9l2 1 2-4-5-3c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3z"/>',
    garantia: '<path d="M12 21.5s8-4 8-10V4.8l-8-3-8 3v6.7c0 6 8 10 8 10z"/><path d="m8.5 11.5 2.5 2.5 4.5-4.5"/>',
    regalo: '<rect x="3" y="8" width="18" height="13" rx="1.5"/><path d="M3 12h18M12 8v13M12 8S10.5 3 7.5 4 9 8 12 8zm0 0s1.5-5 4.5-4S15 8 12 8z"/>',
    chat: '<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.7A8.4 8.4 0 1 1 21 11.5z"/>'
  };
  function dsIcono(k) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (DS_IC[k] || DS_IC.garantia) + '</svg>';
  }
  // Texto con la parte clave en rojo: "ENVÍO GRATIS + *2 PRENDAS*"
  function dsRojo(t) { return hEsc(t).replace(/\*([^*]+)\*/g, '<em>$1</em>'); }

  function initDestino() {
    var H = NEVUX.home, D = H && H.destino;
    if (!D || !window.LS || LS.template !== 'home' || document.querySelector('.nvd')) return;
    var R = D.acento || '#BD0003', TJ = NEVUX.tarjetas || {}, TR = TJ.transferencia || NEVUX.transferencia || 0, CU = TJ.cuotas || 0;
    var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.querySelector('#nvx-ds-f')) {
      var lk = document.createElement('link'); lk.id = 'nvx-ds-f'; lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@112..125,700..900&family=Inter:wght@400;500;600;700;800&family=Unbounded:wght@400&family=Space+Grotesk:wght@400;500;600;700&family=Dela+Gothic+One&display=swap';
      document.head.appendChild(lk);
    }
    var TIT = "font-family:Archivo,Inter,sans-serif;font-stretch:125%;font-weight:800;text-transform:uppercase;letter-spacing:-.01em;";
    hCss('nvx-ds-css',
      'html,body{overflow-x:clip}.nvd{font-family:Inter,sans-serif;color:#111;background:#fff}.nvd *{box-sizing:border-box}' +
      '.nvd-in{max-width:1280px;margin:0 auto;padding:0 16px}.nvd-s{padding:44px 0 8px}' +
      '.nvd-eb{font:600 10.5px/1 Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#777;margin:0 0 8px}' +
      '.nvd-h{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin:0 0 18px}.nvd-h h2{margin:0;' + TIT + 'font-size:clamp(22px,5.6vw,34px);line-height:1.02}.nvd-h h2 em{font-style:normal;color:' + R + '}' +
      '.nvd-h a{flex:none;font:700 11px/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#111!important;text-decoration:underline;text-underline-offset:4px}' +
      '.nvd-row{display:grid;grid-auto-flow:column;grid-auto-columns:46%;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -16px;padding:0 16px 6px}.nvd-row::-webkit-scrollbar{display:none}.nvd-row>*{scroll-snap-align:start}' +
      '@media(min-width:900px){.nvd-row{grid-auto-columns:calc((100% - 36px)/4);margin:0;padding:0 0 6px}}' +
      // Cinta de anuncios con la palabra clave en rojo (E25)
      '.nvd-cinta{overflow:hidden;white-space:nowrap;background:#fff;border-bottom:1px solid #eee;padding:8px 0;font:800 10.5px/1 Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#111}' +
      '.nvd-cinta div{display:inline-block;animation:nvd-mq 38s linear infinite}.nvd-cinta span{margin:0 16px}.nvd-cinta span:before{content:"•";margin-right:16px;color:#111}.nvd-cinta em{font-style:normal;color:' + R + '}' +
      '@keyframes nvd-mq{to{transform:translateX(-50%)}}' +
      // Portada
      '.nvd-hero{position:relative;height:min(88vh,820px);min-height:540px;overflow:hidden;background:#111;color:#fff}' +
      '.nvd-hero .m>*{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .5s}.nvd-hero .m>.on{opacity:1}' +
      '.nvd-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,0) 35%,rgba(0,0,0,.65));pointer-events:none}' +
      '.nvd-hero .tx{position:absolute;z-index:2;left:0;right:0;bottom:0;max-width:1280px;margin:0 auto;padding:0 16px 34px}' +
      '.nvd-hero .pl{display:inline-block;border:1px solid rgba(255,255,255,.45);background:rgba(0,0,0,.25);border-radius:999px;padding:7px 12px;font:600 10px/1 Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase}' +
      '.nvd-hero h1{margin:14px 0 10px;' + TIT + 'font-size:clamp(34px,9.6vw,86px);line-height:.95}.nvd-hero hr{border:0;border-top:1px solid rgba(255,255,255,.5);max-width:520px;margin:0 0 12px}' +
      '.nvd-hero p{margin:0 0 18px;font-size:14px;opacity:.9}.nvd-hero .bs{display:flex;gap:10px;flex-wrap:wrap}.nvd-hero .bs a{border:1px solid rgba(255,255,255,.7);border-radius:999px;padding:12px 18px;color:#fff!important;text-decoration:none!important;font:700 11px/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;background:rgba(0,0,0,.2)}' +
      '.nvd-hero .pr{display:none}@media(min-width:900px){.nvd-hero .pr{display:grid;gap:10px;position:absolute;z-index:2;right:max(24px,calc((100vw - 1280px)/2 + 16px));bottom:40px;width:280px}' +
      '.nvd-hero .pr a{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.9);color:#111!important;border-radius:12px;padding:8px;text-decoration:none!important;opacity:0;transform:translateX(20px);transition:opacity .6s,transform .6s cubic-bezier(.2,.8,.2,1)}' +
      '.nvd-hero .pr a.on{opacity:1;transform:none}.nvd-hero .pr img{width:46px;height:46px;border-radius:8px;object-fit:cover}.nvd-hero .pr b{display:block;font:700 10.5px/1.25 Inter,sans-serif;text-transform:uppercase}.nvd-hero .pr small{font:600 11px Inter,sans-serif}.nvd-hero .pr i{margin-left:auto;font-style:normal;opacity:.5}}' +
      // Beneficios con íconos que se dibujan (E23)
      '.nvd-ben{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:16px 0 0}@media(min-width:900px){.nvd-ben{grid-template-columns:repeat(4,1fr)}}' +
      '.nvd-ben>div{background:#f4f4f4;border-radius:14px;padding:16px 14px}.nvd-ben svg{width:26px;height:26px;color:#111;margin-bottom:12px}' +
      '.nvd-ben svg *{stroke-dasharray:120;stroke-dashoffset:120}.nvd-ben.go svg *{animation:nvd-draw 1.6s linear forwards}@keyframes nvd-draw{to{stroke-dashoffset:0}}' +
      '.nvd-ben b{display:block;' + TIT + 'font-size:14px;line-height:1.1}.nvd-ben small{display:block;margin-top:6px;font:600 9.5px/1.4 Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#888}' +
      // Tira de categorías (E24)
      '.nvd-tira{overflow:hidden;padding:20px 0 4px}.nvd-tira .r{display:flex;gap:10px;width:max-content;animation:nvd-mq 54s linear infinite}.nvd-tira:hover .r{animation-play-state:paused}' +
      '.nvd-tira a{flex:none;width:150px;background:#f4f4f4;border-radius:14px;padding:10px 10px 12px;text-align:center;text-decoration:none!important;color:' + R + '!important;transition:color .4s}.nvd-tira a:hover{color:#111!important}' +
      '.nvd-tira img{display:block;width:100%;aspect-ratio:1;object-fit:contain;mix-blend-mode:multiply}.nvd-tira b{display:block;margin-top:8px;' + TIT + 'font-size:12px}' +
      // Tarjeta de producto estilo Destino
      '.nvd-c{min-width:0}.nvd-c .f{position:relative;display:block;border-radius:12px;overflow:hidden;background:#f4f4f4;aspect-ratio:4/5}.nvd-c .f img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .6s}' +
      '.nvd-c .f img+img{opacity:0}.nvd-c .f.b img+img{opacity:1}.nvd-c .f em{position:absolute;left:8px;top:8px;background:' + R + ';color:#fff;font:800 10px/1 Inter,sans-serif;padding:5px 7px;border-radius:5px;font-style:normal}' +
      '.nvd-c .n{display:block;margin:10px 0 4px;font:600 12px/1.3 Inter,sans-serif;text-transform:uppercase;color:#111!important;text-decoration:none!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.nvd-c .p{font:500 12px/1.4 Inter,sans-serif;color:#555}.nvd-c .p s{color:#999;margin-right:6px}.nvd-c .p b{color:#111;font-size:14px;font-weight:800}' +
      '.nvd-c .t{font:800 13px/1.3 Inter,sans-serif;color:#111}.nvd-c .t span{color:' + R + ';font-size:10px;letter-spacing:.06em;text-transform:uppercase;margin-left:4px}.nvd-c .q{font:500 10.5px/1.3 Inter,sans-serif;color:#888;text-transform:uppercase;letter-spacing:.04em;margin-top:2px}' +
      '.nvd-c .a{display:flex;gap:6px;margin-top:10px}.nvd-c .a a{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;background:#111;color:#fff!important;border-radius:999px;padding:10px 8px;font:800 10px/1 Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;text-decoration:none!important}' +
      '.nvd-c .a a+a{flex:none;width:36px;padding:0;background:#fff;color:#111!important;border:1px solid #ddd}.nvd-c .a svg{width:15px;height:15px}' +
      '.nvd-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px 12px}@media(min-width:900px){.nvd-grid{grid-template-columns:repeat(4,1fr)}}' +
      // Comunidad
      '.nvd-com .nvd-row{grid-auto-columns:38%}@media(min-width:900px){.nvd-com .nvd-row{grid-auto-columns:calc((100% - 72px)/7)}}.nvd-com .nvd-row a{position:relative;display:block;border-radius:12px;overflow:hidden;aspect-ratio:3/4;background:#eee}' +
      '.nvd-com .nvd-row img{width:100%;height:100%;object-fit:cover;display:block}.nvd-com .nvd-row span{position:absolute;left:8px;bottom:8px;right:8px;background:rgba(255,255,255,.92);border-radius:999px;padding:6px 9px;font:700 9.5px/1 Inter,sans-serif;text-transform:uppercase;color:#111;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      // Números que suben (E27)
      '.nvd-num{background:#0d0d0d;color:#fff;border-radius:18px;padding:34px 18px 30px;text-align:center}' +
      '.nvd-num h2{margin:0;' + TIT + 'font-size:clamp(22px,5.6vw,40px);line-height:1;opacity:0;transform:translateY(18px);transition:opacity 1s ease,transform 1s cubic-bezier(.2,.7,.2,1)}.nvd-num h2 em{font-style:normal;color:' + R + '}' +
      '.nvd-num i{display:block;height:1px;background:rgba(255,255,255,.25);margin:20px auto 22px;max-width:640px;transform:scaleX(0);transition:transform 1.4s cubic-bezier(.2,.7,.2,1) .2s}' +
      '.nvd-num .g{display:grid;grid-template-columns:1fr 1fr;gap:22px 10px;max-width:900px;margin:0 auto;opacity:0;transform:translateY(18px);transition:opacity .9s ease .35s,transform .9s cubic-bezier(.2,.7,.2,1) .35s}@media(min-width:900px){.nvd-num .g{grid-template-columns:repeat(4,1fr)}}' +
      '.nvd-num .g b{display:block;font:800 clamp(26px,7vw,40px)/1 Archivo,Inter,sans-serif;font-variant-numeric:tabular-nums}.nvd-num .g small{display:block;margin-top:8px;font:600 9.5px/1.3 Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#999}' +
      '.nvd-num.go h2,.nvd-num.go .g{opacity:1;transform:none}.nvd-num.go i{transform:none}' +
      // Reseñas con puntaje (E28)
      '.nvd-rsh{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:-6px 0 16px}.nvd-rsh b{display:block;font:800 11px/1 Inter,sans-serif;letter-spacing:.14em}.nvd-rsh span{color:#f5a623;letter-spacing:.1em}.nvd-rsh small{display:block;font-size:11px;color:#777;margin-top:4px}' +
      '.nvd-rsh a{border:1px solid #111;border-radius:999px;padding:10px 14px;font:800 10px/1 Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#111!important;text-decoration:none!important}' +
      '.nvd-rs{overflow:hidden}.nvd-rs .pista{display:flex;gap:12px;transition:transform .8s cubic-bezier(.65,0,.35,1)}.nvd-rs .pista>div{flex:none;width:78%;background:#f4f4f4;border-radius:14px;padding:16px}@media(min-width:900px){.nvd-rs .pista>div{width:calc((100% - 36px)/4)}}' +
      '.nvd-rs .u{display:flex;align-items:center;gap:8px}.nvd-rs .u i{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#111;color:#fff;font:800 12px Inter,sans-serif;font-style:normal}.nvd-rs .u b{font:700 13px Inter,sans-serif}.nvd-rs .u small{display:block;font-size:10.5px;color:#888}' +
      '.nvd-rs .e{color:#f5a623;letter-spacing:.1em;margin:10px 0 6px}.nvd-rs p{margin:0;font-size:13px;line-height:1.5;color:#333}' +
      // Preguntas
      '.nvd-fq{max-width:760px;margin:0 auto}.nvd-fq .nvd-h{justify-content:center;text-align:center}.nvd-fq details{background:#f4f4f4;border-radius:12px;margin:0 0 8px}.nvd-fq summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;padding:15px 16px;font:700 12.5px/1.3 Inter,sans-serif;text-transform:uppercase}' +
      '.nvd-fq summary::-webkit-details-marker{display:none}.nvd-fq summary:after{content:"+";margin-left:auto;display:grid;place-items:center;width:20px;height:20px;border:1px solid #bbb;border-radius:50%;font-weight:400;transition:transform .3s}.nvd-fq details[open] summary:after{transform:rotate(45deg)}.nvd-fq details div{padding:0 16px 16px;font-size:13.5px;line-height:1.55;color:#555}' +
      // Banner con zoom lento (E29)
      '.nvd-ban{position:relative;display:block;border-radius:18px;overflow:hidden;height:min(70vh,560px);min-height:360px;color:#fff!important;text-decoration:none!important}.nvd-ban img{width:100%;height:100%;object-fit:cover;transform:scale(1.12);transition:transform 3s ease}.nvd-ban.go img{transform:none}' +
      '.nvd-ban:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(0,0,0,.7))}.nvd-ban .tx{position:absolute;z-index:2;left:22px;right:22px;bottom:22px;display:flex;align-items:flex-end;justify-content:space-between;gap:12px}' +
      '.nvd-ban small{display:block;font:600 10px/1 Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase;margin-bottom:8px}.nvd-ban b{display:block;' + TIT + 'font-size:clamp(32px,8vw,64px);line-height:.95}.nvd-ban span{flex:none;border:1px solid rgba(255,255,255,.7);border-radius:999px;padding:11px 16px;font:700 10px/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase}' +
      // Locales con mapa
      '.nvd-loc{display:grid;gap:12px}@media(min-width:900px){.nvd-loc{grid-template-columns:1fr 1fr}}.nvd-loc>div{background:#f4f4f4;border-radius:16px;overflow:hidden}.nvd-loc iframe{display:block;width:100%;height:200px;border:0}' +
      '.nvd-loc .d{padding:16px}.nvd-loc small{font:600 9.5px/1 Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#888}.nvd-loc b{display:block;margin:6px 0 4px;' + TIT + 'font-size:18px}.nvd-loc p{margin:0;font:500 11px/1.5 Inter,sans-serif;color:#666;text-transform:uppercase}' +
      '.nvd-loc .bs{display:flex;gap:8px;margin-top:12px}.nvd-loc .bs a{border-radius:999px;padding:10px 14px;font:800 10px/1 Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;text-decoration:none!important;background:#111;color:#fff!important}.nvd-loc .bs a+a{background:#fff;color:#111!important;border:1px solid #ccc}' +
      '.nvd-loc-t{font-size:13px;color:#555;margin:-8px 0 16px;max-width:560px}' +
      '@media (prefers-reduced-motion:reduce){.nvd-cinta div,.nvd-tira .r{animation:none}.nvd-ben svg *{stroke-dashoffset:0}.nvd-num h2,.nvd-num .g,.nvd-num i,.nvd-ban img{transition:none;opacity:1;transform:none}}');
    // Estilo exacto de Destino, medido en vivo el 01/11 (docs/referencias/destino.md, "Medidas exactas"): fondo gris #eaeaea,
    // tarjetas blancas translúcidas de 18 px, títulos en Unbounded 400 (portada 28/44 px, secciones 19/25 px) y textos en Space Grotesk.
    var UB = "font-family:Unbounded,'Archivo Black',Impact,sans-serif!important;font-stretch:normal!important;font-weight:400!important;letter-spacing:0!important;";
    var SG = "'Space Grotesk','Helvetica Neue',Arial,sans-serif";
    var VID = 'background:rgba(255,255,255,.72);border-radius:18px;box-shadow:0 0 0 1px rgba(255,255,255,.35) inset,0 1px 3px rgba(255,255,255,.9);';
    hCss('nvx-ds2-css',
      'body.nvx-ds-body,html.nvx-ds-html{background:#eaeaea!important}.nvd{background:#eaeaea;font-family:' + SG + ';color:#111}' +
      '.nvd-s{padding:44px 0 0}@media(min-width:900px){.nvd-s{padding:56px 0 0}}' +
      '.nvd-h h2,.nvd-hero h1,.nvd-ben b,.nvd-tira b,.nvd-num h2,.nvd-ban b,.nvd-loc b,.nvr-l li{' + UB + '}' +
      '.nvd-h h2{font-size:19px;line-height:1.1;text-transform:uppercase}@media(min-width:900px){.nvd-h h2{font-size:25px}}' +
      '.nvd-eb{font:400 11px/1 ' + SG + ';letter-spacing:1.54px;color:#4B4B4B}.nvd-h a{font:500 11px/1 ' + SG + ';letter-spacing:.14em}' +
      // Portada
      '.nvd-hero{height:min(86svh,720px);min-height:0;border-radius:0 0 20px 20px;background:#2a2a2a}' +
      '.nvd-hero:after{background:linear-gradient(0deg,rgba(0,0,0,.72) 0%,rgba(0,0,0,.2) 55%,rgba(0,0,0,.1) 100%)}' +
      '.nvd-hero .tx{padding:0 16px 34px}.nvd-hero h1{font-size:28px;line-height:1.05;margin:14px 0 14px;text-transform:uppercase}' +
      '.nvd-hero .pl{font:400 11px/1 ' + SG + ';letter-spacing:1.54px;background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.35)}' +
      '.nvd-hero hr{border-top-color:rgba(255,255,255,.35);margin:0 0 14px}.nvd-hero p{font:400 13px/1.6 ' + SG + ';letter-spacing:.06em;margin:0 0 14px;color:rgba(255,255,255,.88);opacity:1}' +
      '.nvd-hero .bs a{font:500 11px/1 ' + SG + ';letter-spacing:.14em;background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.55);padding:13px 22px}' +
      '@media(min-width:900px){.nvd-hero{height:clamp(560px,92vh,820px)}.nvd-hero h1{font-size:44px}.nvd-hero .tx{padding:0 36px clamp(80px,14vh,140px);max-width:none}.nvd-hero .tx>*{max-width:580px}' +
      '.nvd-hero:after{background:linear-gradient(90deg,rgba(0,0,0,.62) 0%,rgba(0,0,0,.28) 45%,rgba(0,0,0,0) 70%),linear-gradient(0deg,rgba(0,0,0,.35),rgba(0,0,0,0) 40%)}}' +
      // Beneficios: tarjeta blanca translúcida; en computadora, ícono a la izquierda
      '.nvd-ben{gap:8px;padding:8px 0 0}.nvd-ben>div{' + VID + 'padding:20px 18px}.nvd-ben svg{width:30px;height:30px;stroke-width:1.5}' +
      '.nvd-ben b{font-size:13px!important;letter-spacing:.02em!important;text-transform:uppercase}.nvd-ben small{font:400 10px/1.4 ' + SG + ';letter-spacing:.1em;color:#4B4B4B}' +
      '@media(min-width:900px){.nvd-ben>div{display:grid;grid-template-columns:34px 1fr;gap:4px 14px;align-items:center;padding:22px 20px}.nvd-ben svg{grid-row:span 2;margin:0}.nvd-ben small{margin:0}}' +
      // Tira de categorías y tarjetas de producto
      '.nvd-tira a{' + VID + '}.nvd-tira b{font-size:12px!important;text-transform:uppercase}' +
      '.nvd-c{' + VID + 'padding:4px;display:flex;flex-direction:column}.nvd-c .f{border-radius:14px;background:#f2f2f2}' +
      '.nvd-c .n{margin:10px 8px 4px;font:400 13px/1.3 ' + SG + ';text-transform:uppercase}.nvd-c .p,.nvd-c .t,.nvd-c .q{margin-left:8px;margin-right:8px;font-family:' + SG + '}.nvd-c .a{margin:10px 2px 2px}' +
      '.nvd-c .a a{font-family:' + SG + ';font-weight:600}' +
      // Preguntas, números y banner
      '.nvd-fq details{' + VID + 'border-radius:14px}.nvd-fq summary,.nvd-fq details div{font-family:' + SG + '}' +
      '.nvd-num{background:#0B0B0B;border-radius:20px}.nvd-ban{border-radius:20px}' +
      '.nvr,.nvr *{font-family:' + SG + '}' +
      '.nvd-com .nvd-h a{text-transform:lowercase;letter-spacing:.14em}.nvd-st-m{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}' +
      '.nvd-st-r{display:flex;gap:10px;width:max-content;animation:nvd-mq 54s linear infinite}.nvd-st-m:hover .nvd-st-r{animation-play-state:paused}' +
      '.nvd-st{position:relative;display:block;width:clamp(150px,16vw,220px);aspect-ratio:9/16;border-radius:16px;overflow:hidden;background:#cfcfcf;flex:none}.nvd-st img{width:100%;height:100%;object-fit:cover;display:block}' +
      '.nvd-st .p{position:absolute;left:8px;right:8px;top:8px;height:2px;background:rgba(255,255,255,.4);border-radius:2px;overflow:hidden}.nvd-st .p i{display:block;height:100%;width:60%;background:#fff}' +
      '@media (prefers-reduced-motion:reduce){.nvd-st-r{animation:none}}' +
      // Números (medido en Destino): cifras en Dela Gothic One, separadores finos y entrada escalonada (.35 s + .12 s por cifra)
      '.nvd-num h2 em{color:' + R + '}.nvd-num .g{opacity:1;transform:none;transition:none;grid-template-columns:1fr 1fr;row-gap:26px;gap:26px 0}@media(min-width:900px){.nvd-num .g{grid-template-columns:repeat(4,minmax(0,1fr))}}' +
      '.nvd-num .g>div{padding:4px 16px;display:flex;flex-direction:column;align-items:center;gap:10px;transform:translateY(26px);opacity:.15;transition:transform .9s cubic-bezier(.2,.7,.2,1),opacity .9s ease;transition-delay:calc(.35s + var(--i) * .12s)}' +
      '.nvd-num .g>div+div{border-left:1px solid rgba(255,255,255,.14)}@media(max-width:899px){.nvd-num .g>div:nth-child(3){border-left:0}}.nvd-num.go .g>div{transform:none;opacity:1}' +
      '.nvd-num .g b{font-family:"Dela Gothic One","Archivo Black",Impact,sans-serif;font-size:clamp(26px,3.2vw,44px);font-weight:400}.nvd-num .g small{margin:0;font:400 10px/1.3 ' + SG + ';letter-spacing:.16em;color:rgba(255,255,255,.62);text-transform:uppercase}' +
      // "Arma tu outfit" fijo mientras se baja: la categoría cambia con el scroll (Destino: alto de pantalla + 37 % por categoría)
      '.nvd .nvr.pin .nvr-w{position:sticky;top:0;height:100vh;height:100svh}.nvd .nvr.pin .nvr-eb{top:120px}.nvd .nvr.pin .nvr-n{top:120px}' +
      '@media(min-width:900px){.nvd .nvr.pin .nvr-eb{top:130px;left:24px}.nvd .nvr.pin .nvr-n{top:50%}}' +
      // Locales (Destino): tarjeta blanca translúcida con el mapa arriba; con un solo local, en computadora el mapa a la izquierda
      '.nvd-loc>div{' + VID + 'padding:4px}.nvd-loc iframe{border-radius:14px;height:220px}.nvd-loc .d{padding:14px 12px 12px}.nvd-loc small{font:400 10px/1 ' + SG + ';letter-spacing:.16em}.nvd-loc b{font-size:17px!important;text-transform:uppercase}' +
      '.nvd-loc p{font:400 11px/1.5 ' + SG + ';letter-spacing:.06em;text-transform:uppercase;color:#4B4B4B}.nvd-loc .bs a{font-family:' + SG + '!important;font-weight:600}' +
      '@media(min-width:900px){.nvd-loc>div:only-child{grid-column:1/-1;display:grid;grid-template-columns:1.4fr 1fr;align-items:center}.nvd-loc>div:only-child iframe{height:340px}.nvd-loc>div:only-child .d{padding:24px 28px}}' +
      '.nvd-loc-t{font:400 13px/1.5 ' + SG + ';color:#4B4B4B}' +
      '.nvd-c .a a{white-space:nowrap;overflow:hidden;font-size:10px;letter-spacing:.06em;padding:11px 6px}@media(max-width:899px){.nvd-row .nvd-c .a a{font-size:9px;letter-spacing:.03em}}' +
      // "Arma tu outfit" (medido en Destino): un solo panel de 20 px de radio, lista en Unbounded 19/24 px con líneas, inactivas al 42 %,
      // "VER X" subrayado y números con línea a la derecha. En computadora, dos fotos lado a lado y la lista a la izquierda.
      '.nvd .nvr{padding:44px 16px 0}.nvd .nvr .nvr-w{position:relative;max-width:1248px;margin:0 auto;height:min(86svh,720px);border-radius:20px;overflow:hidden;background:#333}' +
      '.nvd .nvr .nvr-c{position:absolute;inset:0;height:auto;min-height:0;max-width:none;margin:0;border-radius:0;background:transparent}' +
      '.nvd .nvr .nvr-m{position:absolute;inset:0}.nvd .nvr .nvr-m>*,.nvd .nvr .nvr-d>*{transform:scale(1.02);transition:opacity .45s ease,transform 3s ease}.nvd .nvr .nvr-m>.on,.nvd .nvr .nvr-d>.on{transform:scale(1)}' +
      '.nvd .nvr .nvr-c:after{background:linear-gradient(0deg,rgba(0,0,0,.6),rgba(0,0,0,.05) 65%)}' +
      '.nvd .nvr .nvr-eb{left:16px;top:22px;font:500 11px/1 ' + SG + ';letter-spacing:1.54px}' +
      '.nvd .nvr .nvr-n{right:16px;top:22px;gap:22px;font:400 10px/1 ' + SG + ';letter-spacing:1px;border-right:1px solid rgba(255,255,255,.35);padding-right:12px;text-align:right}.nvd .nvr .nvr-n span{opacity:1;color:rgba(255,255,255,.45)}.nvd .nvr .nvr-n span.on{color:#fff;font-weight:700}' +
      '.nvd .nvr .nvr-l{left:16px;right:16px;bottom:96px}.nvd .nvr .nvr-l li{' + UB + 'font-size:19px!important;font-style:normal;line-height:1.2;letter-spacing:.01em!important;text-transform:uppercase;color:rgba(255,255,255,.42);-webkit-text-stroke:0;padding:9px 0;border-top:1px solid rgba(255,255,255,.45);transition:color .4s}' +
      '.nvd .nvr .nvr-l li:last-child{border-bottom:1px solid rgba(255,255,255,.45)}.nvd .nvr .nvr-l li.on{color:#fff}' +
      '.nvd .nvr .nvr-bt{left:16px;bottom:36px;background:none;color:#fff!important;border-radius:0;padding:0 0 3px;border-bottom:1px solid rgba(255,255,255,.45);font:500 11px/1 ' + SG + ';letter-spacing:1.54px}' +
      '.nvd .nvr .nvr-d{display:none}' +
      '@media(min-width:900px){.nvd .nvr{padding:56px 16px 0}.nvd .nvr .nvr-w{display:block;height:clamp(560px,92vh,820px)}.nvd .nvr.dos .nvr-m{right:50%}' +
        '.nvd .nvr.dos .nvr-d{display:block;position:absolute;left:50%;top:0;right:0;bottom:0;height:auto;min-height:0;border-radius:0}' +
        '.nvd .nvr .nvr-c{z-index:2}.nvd .nvr .nvr-c:after{background:linear-gradient(90deg,rgba(0,0,0,.42),rgba(0,0,0,.08) 50%,rgba(0,0,0,0))}' +
        '.nvd .nvr .nvr-eb{left:24px;top:30px}.nvd .nvr .nvr-n{right:24px;top:50%;transform:translateY(-50%)}' +
        '.nvd .nvr .nvr-l{left:24px;right:auto;top:50%;bottom:auto;transform:translateY(-50%);width:min(420px,80vw)}.nvd .nvr .nvr-l li{font-size:24px!important;text-align:right;padding:11px 0}' +
        '.nvd .nvr .nvr-bt{left:24px;bottom:auto;top:calc(50% + 175px);width:min(420px,80vw);text-align:right;border:0}}' +
      (D.modo === 'editorial' ?
        '.nvd{font-family:Arial,Helvetica,sans-serif!important;background:#fff!important;color:#171717!important}' +
        '.nvd-s{padding:24px 0 8px!important}' +
        '.nvd-in{max-width:1200px!important;padding:0 5%!important}' +
        '.nvd-cinta{background:#171717!important;color:#fff!important;border:0!important;padding:10px 16px!important;font-size:11px!important;letter-spacing:.04em!important}' +
        '.nvd-cinta span:before{color:#fff!important}' +
        '.nvd-ben{gap:1px!important;padding:24px 0 0!important;background:#e7e7e7;border:1px solid #e7e7e7}' +
        '.nvd-ben>div{border:0!important;border-radius:0!important;background:#f5f5f3!important;padding:20px!important;color:#171717!important}' +
        '.nvd-ben b{font-family:Arial,Helvetica,sans-serif!important;font-size:14px!important;letter-spacing:0!important}' +
        '.nvd-ben small{font-family:Arial,Helvetica,sans-serif!important;letter-spacing:0!important;color:#777!important}' +
        '.nvd-tira{padding:20px 0 4px!important}' +
        '.nvd-tira a{background:#f5f5f3!important;border-radius:0!important;color:#171717!important}' +
        '.nvd-c .f{border-radius:0!important;background:#f5f5f3!important}' +
        '.nvd-c .n{font-family:Arial,Helvetica,sans-serif!important;font-weight:500!important;text-transform:none!important;letter-spacing:0!important}' +
        '.nvd-c .a a{border-radius:0!important;background:#171717!important;letter-spacing:0!important;text-transform:none!important}' +
        '.nvd-c .a a+a{background:#fff!important;border-radius:0!important}' +
        '.nvd-h h2{font-family:Arial,Helvetica,sans-serif!important;font-weight:700!important;text-transform:none!important;letter-spacing:0!important}' +
        '.nvd-h a{font-family:Arial,Helvetica,sans-serif!important;letter-spacing:0!important;text-transform:none!important}' +
        '.nvd-loc,.nvd-num{border-radius:0!important}' +
        '@media(max-width:767px){.nvd-in{padding:0 16px!important}.nvd-ben{margin:0!important}.nvd-tira{margin:0 -16px!important;padding-left:16px!important;padding-right:16px!important}}' : ''));
    // Bloques extra (sello, historia, testimonios, pilares, grilla oscura, botón lleno): estilo deportivo alternando claro y oscuro
    hCss('nvx-dx-css',
      '.nvd-hero .bs a.ll{background:' + R + '!important;border-color:' + R + '!important;color:#fff!important}' +
      '.nvd-sello{display:flex;align-items:center;gap:14px;background:#fff;border:1px solid #ececec;border-radius:16px;padding:14px 16px;margin:14px 0 0;box-shadow:0 8px 24px -16px rgba(0,0,0,.25)}' +
      '.nvd-sello .a{flex:1}.nvd-sello .a span{display:block;color:#f5b400;font-size:13px;letter-spacing:2px}.nvd-sello .a b{font:800 26px/1 Inter,sans-serif;color:#111;margin-right:6px}.nvd-sello .a small{font-size:11.5px;color:#666}' +
      '.nvd-sello .b{border-left:1px solid #eee;padding-left:14px;text-align:center}.nvd-sello .b b{display:block;font:800 22px/1 Inter,sans-serif;color:' + R + '}.nvd-sello .b small{font:700 9.5px/1.2 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#666}' +
      '.nvd-osc{background:#0b0b0b}.nvd-osc .nvd-h h2{color:#fff}.nvd-osc .nvd-eb{color:rgba(255,255,255,.6)}.nvd-osc .nvd-h a{color:#fff!important;border-color:#fff!important}' +
      '.nvd-osc .nvd-c{background:#fff;border-radius:14px;padding:8px 8px 12px}' +
      '.nvd-hi{display:grid;gap:18px}.nvd-hi p{margin:0;font-size:14.5px;line-height:1.6;color:#555}.nvd-hi ul{margin:4px 0 0;padding:0;list-style:none;display:grid;gap:8px}' +
      '.nvd-hi li{display:flex;gap:10px;align-items:flex-start;font:600 13.5px/1.4 Inter,sans-serif;color:#111}.nvd-hi li:before{content:"";flex:none;width:8px;height:8px;margin-top:6px;border-radius:2px;background:' + R + '}' +
      '.nvd-hi .v{position:relative;border-radius:20px;overflow:hidden;aspect-ratio:4/5;background:#111}.nvd-hi video{width:100%;height:100%;object-fit:cover;display:block}' +
      '@media(min-width:900px){.nvd-hi{grid-template-columns:1fr 1fr;align-items:center;gap:48px}.nvd-hi .v{aspect-ratio:4/5;max-height:640px}}' +
      '.nvd-te{background:#0b0b0b;color:#fff;padding:52px 0 40px}.nvd-te .in{padding:0 16px;max-width:1200px;margin:0 auto;text-align:center}' +
      '.nvd-te h2{margin:8px 0 6px;' + TIT + 'font-size:clamp(28px,7.4vw,52px);line-height:.98;color:#fff}.nvd-te h2 em,.nvd-te h2 span{color:' + R + ';font-style:normal}.nvd-te .eb{font:700 10.5px/1 Inter,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:' + R + '}' +
      '.nvd-te p{margin:0 auto;max-width:520px;font-size:13.5px;color:rgba(255,255,255,.7)}' +
      '.nvd-te .rw{display:grid;grid-auto-flow:column;grid-auto-columns:62%;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:22px 16px 6px;scrollbar-width:none}.nvd-te .rw::-webkit-scrollbar{display:none}' +
      '.nvd-te .rw a{scroll-snap-align:center;border-radius:18px;overflow:hidden;border:1px solid rgba(255,255,255,.14);aspect-ratio:9/16;background:#1a1a1a;display:block}.nvd-te .rw img{width:100%;height:100%;object-fit:cover;display:block}' +
      '.nvd-te .bt{display:inline-block;margin-top:18px;background:' + R + ';color:#fff!important;border-radius:999px;padding:12px 22px;font:800 11px/1 Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;text-decoration:none!important}' +
      '@media(min-width:900px){.nvd-te .rw{grid-auto-columns:240px;max-width:1200px;margin:0 auto}}' +
      '.nvd-pi{background:#f4f4f4;position:relative;overflow:hidden}.nvd-pi .nvd-in{position:relative;z-index:1}.nvd-pi .wm{position:absolute;left:50%;bottom:-.18em;transform:translateX(-50%);' + TIT + 'font-size:clamp(90px,30vw,300px);line-height:1;color:' + R + ';opacity:.08;white-space:nowrap;pointer-events:none}' +
      '.nvd-pi .t{text-align:center}.nvd-pi .t .nvd-eb{justify-content:center}.nvd-pi .t h2{margin:8px 0 0;' + TIT + 'font-size:clamp(26px,7vw,48px);line-height:1;color:#111}.nvd-pi .t h2 span{color:' + R + '}' +
      '.nvd-pi .g{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:22px}.nvd-pi .g>div{background:#fff;border-top:3px solid ' + R + ';border-radius:12px;padding:14px 12px 16px;opacity:0;transform:translateY(14px);transition:opacity .6s,transform .6s;transition-delay:calc(var(--i)*.12s)}' +
      '.nvd-pi.go .g>div{opacity:1;transform:none}.nvd-pi .g i{display:block;font:800 12px/1 Inter,sans-serif;color:' + R + ';font-style:normal;margin-bottom:8px}.nvd-pi .g b{display:block;font:800 14px/1.25 Inter,sans-serif;color:#111}.nvd-pi .g small{display:block;margin-top:6px;font-size:12px;line-height:1.45;color:#666}' +
      '@media(min-width:900px){.nvd-pi .g{grid-template-columns:repeat(4,1fr);gap:14px}.nvd-pi .g>div{padding:20px 18px 22px}}' +
      '@media (prefers-reduced-motion:reduce){.nvd-pi .g>div{opacity:1;transform:none}}');
    document.documentElement.classList.add('nvx-ds-html'); document.body.classList.add('nvx-ds-body');
    var hd = function (eb, h, link) {
      return (eb ? '<div class="nvd-eb">' + hEsc(eb) + '</div>' : '') + '<div class="nvd-h"><h2>' + dsRojo(h || '') + '</h2>' + (link && link.url ? '<a href="' + hEsc(link.url) + '">' + hEsc(link.texto || 'Ver todo') + '</a>' : '') + '</div>';
    };
    var sec = function (cls, body) { return '<section class="nvd-s ' + (cls || '') + '"><div class="nvd-in">' + body + '</div></section>'; };
    var html = '';
    // Cinta de anuncios
    if (D.cinta && D.cinta.length) {
      var it = D.cinta.map(function (t) { return '<span>' + dsRojo(t) + '</span>'; }).join('');
      html += '<div class="nvd-cinta"><div>' + it + it + it + it + '</div></div>';
    }
    // Portada
    var P = D.portada;
    if (P) {
      var vids = P.videos || [], fts = P.fotos || [], esV = vids.length > 0, lista = esV ? vids : fts;
      html += '<section class="nvd-hero"><div class="m">' + lista.map(function (u, i) {
        return esV ? '<video src="' + hEsc(u) + '" muted playsinline loop preload="' + (i ? 'metadata' : 'auto') + '"' + (i ? '' : ' class="on" autoplay') + '></video>' : '<img src="' + hEsc(u) + '" alt=""' + (i ? ' loading="lazy"' : ' class="on"') + '>';
      }).join('') + '</div><div class="tx">' + (P.etiqueta ? '<span class="pl">' + hEsc(P.etiqueta) + '</span>' : '') + '<h1>' + dsRojo(P.titulo || '') + '</h1><hr>' +
        (P.texto ? '<p>' + hEsc(P.texto) + '</p>' : '') + '<div class="bs">' + (P.boton ? '<a' + (P.lleno ? ' class="ll"' : '') + ' href="' + hEsc(P.url || '/productos/') + '">' + hEsc(P.boton) + '</a>' : '') + (P.boton2 ? '<a href="' + hEsc(P.url2 || '/productos/') + '">' + hEsc(P.boton2) + '</a>' : '') + '</div></div>' +
        (P.productos !== false ? '<div class="pr"></div>' : '') + '</section>';
    }
    // Beneficios
    if (D.beneficios && D.beneficios.length) {
      html += '<div class="nvd-in"><div class="nvd-ben">' + D.beneficios.slice(0, 4).map(function (b) { return '<div>' + dsIcono(b.icono) + '<b>' + hEsc(b.titulo) + '</b>' + (b.texto ? '<small>' + hEsc(b.texto) + '</small>' : '') + '</div>'; }).join('') + '</div></div>';
    }
    // Sello de reseñas reales (puntaje y cantidad) y un dato extra (ej. seguidores)
    var SE = D.sello;
    if (SE && SE.puntaje) {
      html += '<div class="nvd-in"><div class="nvd-sello"><div class="a"><span>★★★★★</span><b>' + hEsc(SE.puntaje) + '</b><small>' + hEsc(SE.texto || '') + '</small></div>' +
        (SE.dato ? '<div class="b"><b>' + hEsc(SE.dato) + '</b><small>' + hEsc(SE.datoTexto || '') + '</small></div>' : '') + '</div></div>';
    }
    // Tira de categorías
    if (D.tira && D.tira.items && D.tira.items.length) {
      var ti = D.tira.items.map(function (c) { return '<a href="' + hEsc(c.url) + '">' + (c.foto ? '<img src="' + hEsc(c.foto) + '" alt="" loading="lazy">' : '') + '<b>' + hEsc(c.nombre) + '</b></a>'; }).join('');
      html += '<div class="nvd-tira"><div class="r">' + ti + ti + '</div></div>';
    }
    var DE = [].concat(D.destacados || []);
    var grilla = function (G, n) {
      // Con filtros: botones por categoría arriba de la grilla (todo el catálogo, filtrable sin salir de la home)
      var fl = G.filtros && G.filtros.length ? '<div class="nvd-fl" data-nvd-f="' + n + '">' + [{ nombre: G.filtroTodos || 'Todos', url: G.url || '/productos/' }].concat(G.filtros).map(function (f, i) {
        return '<button type="button"' + (i ? '' : ' class="on"') + ' data-u="' + hEsc(f.url) + '">' + hEsc(f.nombre) + '</button>'; }).join('') + '</div>' : '';
      return sec(G.oscuro ? 'nvd-osc' : '', hd(G.etiqueta, G.titulo, { url: G.url, texto: G.verTodo || 'Ver todo' }) + fl + '<div class="' + (G.carrusel ? 'nvd-row' : 'nvd-grid') + '" data-nvd-g="' + n + '"></div>' +
        (G.paso ? '<div class="nvd-mas" data-nvd-m="' + n + '"></div>' : ''));
    };
    if (DE[0]) html += grilla(DE[0], 0);
    // Historia: "cada pedido lo preparamos nosotros", con un video propio que se reproduce al verse
    var HI = D.historia;
    if (HI && (HI.video || HI.foto)) {
      html += sec('', '<div class="nvd-hi"><div>' + hd(HI.etiqueta || '', HI.titulo || '') + (HI.texto ? '<p>' + hEsc(HI.texto) + '</p>' : '') +
        (HI.puntos && HI.puntos.length ? '<ul>' + HI.puntos.map(function (x) { return '<li>' + hEsc(x) + '</li>'; }).join('') + '</ul>' : '') + '</div>' +
        '<div class="v">' + (HI.video ? '<video muted loop playsinline preload="none" poster="' + hEsc(HI.poster || '') + '" data-src="' + hEsc(HI.video) + '"></video>' : '<img src="' + hEsc(HI.foto) + '" alt="" loading="lazy">') + '</div></div>');
    }
    // Comunidad
    var CO = D.comunidad;
    if (CO && CO.fotos && CO.fotos.length && CO.estilo === 'movimiento') {
      // "En movimiento": bloque oscuro con el logo, título grande, link a Instagram y videos 9:16 que pasan solos (todo abre Instagram)
      if (!document.querySelector('#nvx-mv-f')) { var lkm = document.createElement('link'); lkm.id = 'nvx-mv-f'; lkm.rel = 'stylesheet'; lkm.href = 'https://fonts.googleapis.com/css2?family=Archivo:ital,wght@1,800&display=swap'; document.head.appendChild(lkm); }
      hCss('nvx-mv-css',
        '.nvd-mv{background:#0b0d12;color:#fff;padding:56px 0 64px;margin:0}.nvd-mv .in{max-width:1200px;margin:0 auto;padding:0 28px}' +
        '.nvd-mv .lg{display:block;height:44px;width:auto;margin:0 0 14px}.nvd-mv h2{margin:0 0 18px;font:italic 800 clamp(44px,12vw,84px)/.95 Archivo,sans-serif;letter-spacing:-.04em;color:#fff}' +
        '.nvd-mv .ig{display:inline-block;color:#fff!important;text-decoration:none!important;font:600 15px/1 "Space Grotesk",sans-serif;letter-spacing:.2em;text-transform:uppercase;padding-bottom:7px;border-bottom:2px solid #fff}' +
        '.nvd-mv .rw{display:grid;grid-auto-flow:column;grid-auto-columns:min(40vw,210px);gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:30px 28px 4px;scroll-padding:0 28px}.nvd-mv .rw::-webkit-scrollbar{display:none}' +
        '.nvd-mv .rw a{position:relative;display:block;aspect-ratio:9/16;border-radius:18px;overflow:hidden;scroll-snap-align:start;background:#1a1d24}' +
        '.nvd-mv .rw img,.nvd-mv .rw video{width:100%;height:100%;object-fit:cover;display:block}.nvd-mv .rw a:after{content:"";position:absolute;inset:auto 0 0;height:30%;background:linear-gradient(transparent,rgba(0,0,0,.55))}' +
        '.nvd-mv .rw svg{position:absolute;z-index:1;left:10px;bottom:10px;width:20px;height:20px;color:#fff}' +
        '@media(min-width:900px){.nvd-mv .rw{grid-auto-columns:220px;gap:14px;max-width:1200px;margin:0 auto}}');
      var IGI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>';
      var LGB = CO.logo || (NEVUX.cabecera && NEVUX.cabecera.logoBlanco);
      html += '<section class="nvd-mv"><div class="in">' + (LGB ? '<img class="lg" src="' + hEsc(LGB) + '" alt="">' : '') + '<h2>' + hEsc(CO.titulo || 'en movimiento') + '</h2>' +
        '<a class="ig" href="' + hEsc(CO.url || '#') + '" target="_blank" rel="noopener">' + hEsc(CO.boton || 'Ver en Instagram') + '</a></div><div class="rw">' +
        CO.fotos.map(function (f) { return '<a href="' + hEsc(f.url || CO.url || '#') + '" target="_blank" rel="noopener">' + (f.video ? '<video muted loop playsinline preload="none" poster="' + hEsc(f.foto) + '" data-src="' + hEsc(f.video) + '"></video>' : '<img src="' + hEsc(f.foto) + '" alt="" loading="lazy">') + IGI + '</a>'; }).join('') + '</div></section>';
    } else if (CO && CO.fotos && CO.fotos.length) {
      // Como Destino: historias 9:16 en una fila que corre sola (54 s por vuelta), con la barrita de progreso arriba y bordes que se esfuman
      var st = CO.fotos.map(function (f) {
        return '<a class="nvd-st" href="' + hEsc(f.url || CO.url || '#') + '"' + (/^https?:/.test(f.url || CO.url || '') && !f.url ? ' target="_blank" rel="noopener"' : '') + '><img src="' + hEsc(f.foto) + '" alt="" loading="lazy"><span class="p"><i></i></span></a>';
      }).join('');
      html += '<section class="nvd-s nvd-com"><div class="nvd-in">' + hd(CO.etiqueta || 'Comunidad', CO.titulo || '', CO.cuenta ? { url: CO.url || '#', texto: CO.cuenta } : null) +
        '</div><div class="nvd-st-m"><div class="nvd-st-r">' + st + st + (CO.fotos.length < 8 ? st + st : '') + '</div></div></section>';
    }
    // Testimonios: capturas reales de clientes (9:16) en una fila oscura que avanza sola
    var TE = D.testimonios;
    if (TE && TE.fotos && TE.fotos.length) {
      html += '<section class="nvd-te"><div class="in">' + (TE.etiqueta ? '<div class="eb">' + hEsc(TE.etiqueta) + '</div>' : '') + '<h2>' + dsRojo(TE.titulo || '') + '</h2>' + (TE.texto ? '<p>' + hEsc(TE.texto) + '</p>' : '') + '</div>' +
        '<div class="rw">' + TE.fotos.map(function (f) { return '<a href="' + hEsc(TE.url || '#') + '"' + (/^https?:/.test(TE.url || '') ? ' target="_blank" rel="noopener"' : '') + '><img src="' + hEsc(f) + '" alt="Testimonio de un cliente" loading="lazy"></a>'; }).join('') + '</div>' +
        (TE.boton ? '<div class="in"><a class="bt" href="' + hEsc(TE.url || '#') + '"' + (/^https?:/.test(TE.url || '') ? ' target="_blank" rel="noopener"' : '') + '>' + hEsc(TE.boton) + '</a></div>' : '') + '</section>';
    }
    // Arma tu outfit: lo arma home.rotador (initHomePro) en este lugar
    if (H.rotador) html += '<div class="nvd-outfit"></div>';
    // Números que suben
    var NU = D.numeros;
    if (NU && NU.items && NU.items.length) {
      html += sec('', '<div class="nvd-num"><h2>' + dsRojo(NU.titulo || '') + '</h2><i></i><div class="g">' + NU.items.map(function (x, i) {
        return '<div style="--i:' + i + '"><b data-v="' + (+x.valor || 0) + '" data-p="' + hEsc(x.prefijo || '') + '">' + hEsc((x.prefijo || '') + (+x.valor || 0).toLocaleString('es-AR')) + '</b><small>' + hEsc(x.texto) + '</small></div>';
      }).join('') + '</div></div>');
    }
    // Pilares: "por qué elegirnos" en 4 tarjetas numeradas, con la marca de fondo
    var PI = D.pilares;
    if (PI && PI.items && PI.items.length) {
      html += '<section class="nvd-s nvd-pi">' + (PI.marca ? '<div class="wm">' + hEsc(PI.marca) + '</div>' : '') + '<div class="nvd-in"><div class="t">' + (PI.etiqueta ? '<div class="nvd-eb">' + hEsc(PI.etiqueta) + '</div>' : '') + '<h2>' + dsRojo(PI.titulo || '') + '</h2></div>' +
        '<div class="g">' + PI.items.slice(0, 4).map(function (x, i) { return '<div style="--i:' + i + '"><i>0' + (i + 1) + '</i><b>' + hEsc(x.titulo) + '</b>' + (x.texto ? '<small>' + hEsc(x.texto) + '</small>' : '') + '</div>'; }).join('') + '</div></div></section>';
    }
    // Reseñas con puntaje
    var RS = D.resenas;
    if (RS && RS.items && RS.items.length) {
      html += sec('', hd(RS.etiqueta || 'Nuestra comunidad', RS.titulo || 'Lo que dicen *nuestros clientes*') +
        (RS.puntaje ? '<div class="nvd-rsh"><div><b>' + hEsc(RS.calificacion || 'EXCELENTE') + '</b><span>★★★★★</span><small>' + hEsc(String(RS.puntaje).replace('.', ',')) + (RS.cantidad ? ' · ' + hEsc(RS.cantidad) + ' reseñas' : '') + '</small></div>' + (RS.url ? '<a href="' + hEsc(RS.url) + '">' + hEsc(RS.boton || 'Dejá tu reseña') + '</a>' : '') + '</div>' : '') +
        '<div class="nvd-rs"><div class="pista">' + RS.items.map(function (r) {
          var n = Math.max(1, Math.min(5, r.estrellas || 5));
          return '<div><div class="u"><i>' + hEsc((r.nombre || '?').charAt(0)) + '</i><div><b>' + hEsc(r.nombre) + '</b>' + (r.producto ? '<small>' + hEsc(r.producto) + '</small>' : '') + '</div></div><div class="e">' + '★★★★★'.slice(0, n) + '</div><p>' + hEsc(r.texto) + '</p></div>';
        }).join('') + '</div></div>');
    }
    if (DE[1]) html += grilla(DE[1], 1);
    // Preguntas
    if (D.faq && D.faq.length) {
      html += sec('', '<div class="nvd-fq">' + hd('Preguntas frecuentes', D.faqTitulo || 'Antes de comprar') + D.faq.map(function (f) { return '<details><summary>' + hEsc(f.p) + '</summary><div>' + hEsc(f.r) + '</div></details>'; }).join('') + '</div>');
    }
    // Banner
    var BA = D.banner;
    if (BA && BA.foto) {
      html += sec('', '<a class="nvd-ban" href="' + hEsc(BA.url || '/productos/') + '"><img src="' + hEsc(BA.foto) + '" alt="" loading="lazy"><div class="tx"><div>' + (BA.etiqueta ? '<small>' + hEsc(BA.etiqueta) + '</small>' : '') + '<b>' + hEsc(BA.titulo || '') + '</b></div>' + (BA.boton ? '<span>' + hEsc(BA.boton) + '</span>' : '') + '</div></a>');
    }
    // Locales con mapa
    var LO = D.locales;
    if (LO && LO.items && LO.items.length) {
      html += sec('', hd(LO.etiqueta || '', LO.titulo || '¿Querés venir al local?') + (LO.texto ? '<p class="nvd-loc-t">' + hEsc(LO.texto) + '</p>' : '') + '<div class="nvd-loc">' + LO.items.map(function (l) {
        var q = encodeURIComponent(l.direccion || l.nombre || '');
        return '<div><iframe loading="lazy" src="https://maps.google.com/maps?q=' + q + '&z=15&output=embed" title="' + hEsc(l.nombre || 'Mapa') + '"></iframe><div class="d">' + (l.zona ? '<small>' + hEsc(l.zona) + '</small>' : '') + '<b>' + hEsc(l.nombre || '') + '</b><p>' + hEsc(l.direccion || '') + (l.horario ? '<br>' + hEsc(l.horario) : '') + '</p>' +
          '<div class="bs"><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + q + '">Cómo llegar →</a>' + (NEVUX.whatsapp ? '<a target="_blank" rel="noopener" href="https://wa.me/' + NEVUX.whatsapp + '">Consultar</a>' : '') + '</div></div></div>';
      }).join('') + '</div>');
    }
    if (DE[2]) html += grilla(DE[2], 2);
    if (!html) return;
    var hdr = document.querySelector('header.js-head-main, .js-head-main, header');
    var wrap = '<div class="nvd">' + html + '</div>';
    if (hdr && hdr.parentNode) hdr.insertAdjacentHTML('afterend', wrap); else document.body.insertAdjacentHTML('afterbegin', wrap);
    var slp = document.querySelector('[data-store="home-slider"]');
    if (slp && D.reemplazarBanner !== false) slp.style.display = 'none';
    var box = document.querySelector('.nvd');
    // "En movimiento": los videos cargan y se reproducen solos cuando la sección está en pantalla; la fila avanza sola cada 3,5 s
    var mvr = box.querySelector('.nvd-mv .rw');
    if (mvr) {
      var mvv = [].slice.call(mvr.querySelectorAll('video')), mvq = false, mvon = false;
      var mvPlay = function (on) { mvon = on; mvv.forEach(function (v) { if (on) { if (!v.src) v.src = v.getAttribute('data-src'); if (!quieto) v.play().catch(function () {}); } else v.pause(); }); };
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { mvPlay(es[0].isIntersecting); }, { rootMargin: '200px 0px' }).observe(mvr); else mvPlay(true);
      mvr.addEventListener('touchstart', function () { mvq = true; }, { passive: true });
      var mva = [].slice.call(mvr.children);
      if (!quieto && mva.length > 2) setInterval(function () { if (mvq || !mvon) return; var w = mva[0].offsetWidth + 10, fin = mvr.scrollLeft + mvr.clientWidth >= mvr.scrollWidth - 4; mvr.scrollTo({ left: fin ? 0 : mvr.scrollLeft + w, behavior: 'smooth' }); }, 3500);
    }
    // Portada: cortes de clip
    var cl = [].slice.call(box.querySelectorAll('.nvd-hero .m>*')), ci = 0;
    if (cl.length > 1 && !quieto) setInterval(function () {
      var a = cl[ci]; ci = (ci + 1) % cl.length; var b = cl[ci];
      if (b.tagName === 'VIDEO') { b.currentTime = 0; b.play().catch(function () {}); }
      b.classList.add('on'); a.classList.remove('on'); if (a.tagName === 'VIDEO') setTimeout(function () { a.pause(); }, 60);
    }, (P && P.cada) || (cl[0].tagName === 'VIDEO' ? 1600 : 2800));
    // Productos reales: se leen de la tienda (categoría o catálogo)
    var cache = {};
    var traer = function (url) {
      if (!cache[url]) cache[url] = fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
        var dp = new DOMParser().parseFromString(t, 'text/html');
        return [].slice.call(dp.querySelectorAll('.js-item-product')).map(function (c) {
          var a = c.querySelector('a[href*="/productos/"]') || c.querySelector('a[href]'); if (!a) return null;
          var imgs = [].slice.call(c.querySelectorAll('img')).map(function (im) { var ss = im.getAttribute('data-srcset') || im.getAttribute('srcset') || ''; return (ss ? ss.split(',').pop().trim().split(' ')[0] : (im.getAttribute('data-src') || im.getAttribute('src') || '')).replace(/^\/\//, 'https://'); }).filter(function (u) { return u && !/^data:/.test(u); });
          var pr = c.querySelector('.js-price-display'), v = null;
          try { var dv = c.hasAttribute('data-variants') ? c : c.querySelector('[data-variants]'); v = dv ? JSON.parse(dv.getAttribute('data-variants'))[0] : null; } catch (e) {}
          var precio = (v && v.price_number) || (pr ? hNum(pr.textContent) : 0), lista = v && v.compare_at_price_number > precio ? v.compare_at_price_number : 0;
          var nom = ((c.querySelector('.js-item-name, .item-name, [data-store^="product-item-name"]') || {}).textContent || a.getAttribute('title') || '').trim();
          return { url: a.getAttribute('href'), nombre: nom, fotos: imgs, precio: precio, lista: lista };
        }).filter(function (p) { return p && p.nombre && p.fotos.length && p.precio; });
      }).catch(function () { return []; });
      return cache[url];
    };
    var CARRO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6"/></svg>';
    var tarjeta = function (p) {
      var off = p.lista ? Math.round((1 - p.precio / p.lista) * 100) : 0;
      return '<div class="nvd-c"><a class="f" href="' + hEsc(p.url) + '"><img src="' + hEsc(p.fotos[0]) + '" alt="" loading="lazy">' + (p.fotos[1] ? '<img src="' + hEsc(p.fotos[1]) + '" alt="" loading="lazy">' : '') + (off > 0 ? '<em>-' + off + '%</em>' : '') + '</a>' +
        '<a class="n" href="' + hEsc(p.url) + '">' + hEsc(p.nombre) + '</a><div class="p">' + (p.lista ? '<s>' + hMoney(p.lista) + '</s>' : '') + '<b>' + hMoney(p.precio) + '</b></div>' +
        (TR ? '<div class="t">' + hMoney(p.precio * (1 - TR / 100)) + '<span>con transferencia</span></div>' : '') +
        (CU > 1 ? '<div class="q">' + CU + ' cuotas sin interés de ' + hMoney(p.precio / CU) + '</div>' : '') +
        '<div class="a"><a href="' + hEsc(p.url) + '">Ver detalles →</a><a href="' + hEsc(p.url) + '" aria-label="Comprar">' + CARRO + '</a></div></div>';
    };
    if (DE.some(function (G) { return G.filtros || G.paso; })) hCss('nvx-nvd-fl-css',
      '.nvd .nvd-fl{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -16px 16px;padding:2px 16px}.nvd .nvd-fl::-webkit-scrollbar{display:none}' +
      '.nvd .nvd-fl button{flex:none;border:1.5px solid rgba(0,0,0,.14);background:#fff;color:#111;border-radius:999px;padding:10px 16px;font:700 12px/1 inherit;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;transition:background .2s,color .2s}' +
      '.nvd .nvd-fl button.on{background:' + (D.acento || NEVUX.color || '#111') + ';border-color:' + (D.acento || NEVUX.color || '#111') + ';color:#fff}' +
      '.nvd .nvd-mas{text-align:center;margin-top:18px}.nvd .nvd-mas button{border:0;background:#111;color:#fff;border-radius:999px;padding:16px 28px;font:800 12.5px/1 inherit;letter-spacing:.1em;text-transform:uppercase;cursor:pointer}' +
      '.nvd .nvd-grid.carga{opacity:.35;transition:opacity .2s}');
    var pintarGrilla = function (G, n, url) {
      var cont = box.querySelector('[data-nvd-g="' + n + '"]'); if (!cont) return;
      cont.classList.add('carga');
      traer(url).then(function (ps) {
        cont.classList.remove('carga');
        if (NEVUX.excluirProductos) { var EXr = new RegExp(NEVUX.excluirProductos, 'i'); ps = ps.filter(function (p) { return !EXr.test(p.nombre || ''); }); }
        ps = ps.slice(G.desde || 0, (G.desde || 0) + (G.cantidad || (G.carrusel ? 8 : 4)));
        if (!ps.length) { if (!G.filtros) cont.closest('.nvd-s').remove(); else cont.innerHTML = ''; return; }
        // "Ver más": muestra de a G.paso y suma más con el botón
        var vis = G.paso || ps.length, mas = box.querySelector('[data-nvd-m="' + n + '"]');
        var dibujar = function () {
          cont.innerHTML = ps.slice(0, vis).map(tarjeta).join('');
          if (mas) mas.innerHTML = vis < ps.length ? '<button type="button">' + hEsc(G.textoMas || 'Ver más productos') + ' (' + (ps.length - vis) + ')</button>' : '';
          if (!quieto && D.alternar !== false) [].forEach.call(cont.querySelectorAll('.f'), function (f, i) { if (f.querySelectorAll('img').length > 1) setTimeout(function () { setInterval(function () { f.classList.toggle('b'); }, 2600); }, (i % 4) * 650); });
        };
        if (mas) mas.onclick = function (e) { if (e.target.closest('button')) { vis += G.paso; dibujar(); } };
        dibujar();
      });
    };
    DE.forEach(function (G, n) {
      pintarGrilla(G, n, G.url || '/productos/');
      var fb = box.querySelector('[data-nvd-f="' + n + '"]');
      if (fb) fb.addEventListener('click', function (e) {
        var bt = e.target.closest('button'); if (!bt) return;
        [].forEach.call(fb.children, function (x) { x.classList.toggle('on', x === bt); });
        pintarGrilla(G, n, bt.getAttribute('data-u'));
      });
    });
    var PRx = box.querySelector('.nvd-hero .pr');
    if (PRx) traer((P && P.productosUrl) || '/productos/').then(function (ps) {
      PRx.innerHTML = ps.slice(0, 3).map(function (p) { return '<a href="' + hEsc(p.url) + '"><img src="' + hEsc(p.fotos[0]) + '" alt=""><div><b>' + hEsc(p.nombre) + '</b><small>' + hMoney(p.precio) + '</small></div><i>›</i></a>'; }).join('');
      [].forEach.call(PRx.children, function (a, i) { setTimeout(function () { a.classList.add('on'); }, 500 + i * 180); });
    });
    // Entradas al aparecer: íconos que se dibujan, números que suben, banner con zoom
    var contar = function (el) {
      [].forEach.call(el.querySelectorAll('b[data-v]'), function (b) {
        var fin = +b.getAttribute('data-v'), pre = b.getAttribute('data-p') || '', t0 = null;
        if (quieto) return;
        var paso = function (t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / 1600), e = 1 - Math.pow(1 - k, 3); b.textContent = pre + Math.round(fin * e).toLocaleString('es-AR'); if (k < 1) requestAnimationFrame(paso); };
        setTimeout(function () { requestAnimationFrame(paso); }, 350);
      });
    };
    var hiv = box.querySelector('.nvd-hi video');
    if (hiv) {
      var hiPlay = function (on) { if (on) { if (!hiv.src) hiv.src = hiv.getAttribute('data-src'); if (!quieto) hiv.play().catch(function () {}); } else hiv.pause(); };
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { hiPlay(es[0].isIntersecting); }, { rootMargin: '150px 0px' }).observe(hiv); else hiPlay(true);
    }
    var ter = box.querySelector('.nvd-te .rw');
    if (ter && !quieto && ter.children.length > 2) {
      var teq = false; ter.addEventListener('touchstart', function () { teq = true; }, { passive: true });
      setInterval(function () { if (teq) return; var r0 = ter.getBoundingClientRect(); if (r0.bottom < 0 || r0.top > innerHeight) return; var w = ter.children[0].offsetWidth + 12, fin = ter.scrollLeft + ter.clientWidth >= ter.scrollWidth - 4; ter.scrollTo({ left: fin ? 0 : ter.scrollLeft + w, behavior: 'smooth' }); }, 3000);
    }
    var obs = [].slice.call(box.querySelectorAll('.nvd-ben, .nvd-num, .nvd-ban, .nvd-pi'));
    var activar = function (el) { el.classList.add('go'); if (el.classList.contains('nvd-num')) contar(el); };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { activar(e.target); io.unobserve(e.target); } }); }, { threshold: 0.3 });
      obs.forEach(function (o) { io.observe(o); });
    } else obs.forEach(activar);
    // Reseñas: la pista avanza sola de a una tarjeta
    var pista = box.querySelector('.nvd-rs .pista');
    if (pista && pista.children.length > 1 && !quieto) {
      var ri = 0;
      setInterval(function () {
        var visibles = Math.max(1, Math.round(pista.parentElement.offsetWidth / (pista.children[0].offsetWidth + 12)));
        var max = Math.max(0, pista.children.length - visibles);
        ri = ri >= max ? 0 : ri + 1;
        pista.style.transform = 'translateX(' + (-ri * (pista.children[0].offsetWidth + 12)) + 'px)';
      }, 3200);
    }
  }

  // ===== HOME PRO (premium): portada con clips, beneficios tipo historias y categorías que rotan (docs/efectos.md E15–E17) =====
  // home.portadaVideo = { videos: ['...mp4'] o fotos: ['...jpg'], cada: 1100, etiqueta, titulo, texto, boton, url, reemplazarBanner,
  //                       historias: [{ icono: 'camion'|'escudo'|'tarjeta'|'chat'|..., titulo, texto }] }
  // home.rotador = { etiqueta: 'Encontrá lo tuyo', cada: 2200, items: [{ nombre, url, video | foto }] }
  function initHomePro() {
    var H = NEVUX.home;
    if (!H || !window.LS || LS.template !== 'home') return;
    var C = NEVUX.color, CT = NEVUX.colorTexto, PV = H.portadaVideo, RT = H.rotador;
    if (!PV && !RT) return;
    var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    proFuentes();
    hCss('nvx-hp-css',
      '.nvq{position:relative;height:min(86vh,760px);min-height:520px;overflow:hidden;background:#0b0b0b;color:#fff;font-family:Inter,sans-serif}' +
      '.nvq-m{position:absolute;inset:0}.nvq-m>*{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0}.nvq-m>.on{opacity:1}' +
      '.nvq-m img.on{animation:nvq-kb 3.2s ease-out both}@keyframes nvq-kb{from{transform:scale(1.12)}to{transform:scale(1)}}' +
      '.nvq:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.25) 0%,rgba(0,0,0,0) 30%,rgba(0,0,0,.35) 55%,rgba(0,0,0,.88) 100%);pointer-events:none}' +
      '.nvq-in{position:absolute;z-index:2;left:0;right:0;bottom:0;max-width:1100px;margin:0 auto;padding:0 18px 92px}' +
      '.nvq-eb{font:800 11px/1 Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase;opacity:.9;margin-bottom:12px}' +
      '.nvq h1{margin:0;font:italic 900 clamp(38px,11vw,78px)/.92 Archivo,Inter,sans-serif;text-transform:uppercase;letter-spacing:-.02em}' +
      '.nvq p{margin:14px 0 0;max-width:460px;font-size:14.5px;line-height:1.5;opacity:.88}' +
      '.nvq-bt{display:inline-block;margin-top:18px;background:#fff;color:#111!important;border-radius:999px;padding:13px 20px;font:800 12px/1 Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;text-decoration:none!important}' +
      // Beneficios tipo historias: tarjeta que se monta sobre la portada, pasa sola, con rayitas de progreso
      '.nvq-hs{position:relative;z-index:3;max-width:560px;margin:-64px auto 0;padding:0 16px}' +
      '.nvq-hc{position:relative;background:#fff;color:#111;border-radius:22px;box-shadow:0 18px 40px rgba(0,0,0,.18);padding:22px 18px 18px;text-align:center;min-height:142px;overflow:hidden}' +
      '.nvq-hc>div{position:absolute;inset:22px 18px 30px;opacity:0;transform:translateX(24px);transition:opacity .45s ease,transform .45s cubic-bezier(.2,.8,.2,1)}.nvq-hc>div.on{opacity:1;transform:none}' +
      '.nvq-hc i{display:grid;place-items:center;width:42px;height:42px;margin:0 auto 10px;border-radius:50%;background:' + C + '1f;color:' + C + '}.nvq-hc i svg{width:21px;height:21px}' +
      '.nvq-hc b{display:block;font:800 16px/1.2 Inter,sans-serif}.nvq-hc small{display:block;margin-top:5px;font-size:12.5px;color:#666}' +
      '.nvq-pg{position:absolute;left:18px;right:18px;bottom:14px;display:flex;gap:6px}.nvq-pg span{flex:1;height:3px;border-radius:3px;background:#e5e5e5;overflow:hidden}.nvq-pg span i{display:block;height:100%;width:0;background:#111}' +
      '.nvq-pg span.lleno i{width:100%}.nvq-pg span.va i{width:100%;transition:width linear}' +
      // Categorías que rotan solas
      '.nvr{padding:38px 16px 10px;font-family:Inter,sans-serif}.nvr-c{position:relative;max-width:1100px;margin:0 auto;height:min(78vh,640px);min-height:460px;border-radius:24px;overflow:hidden;background:#111;color:#fff}' +
      '.nvr-m>*,.nvr-d>*{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .45s ease}.nvr-m>.on,.nvr-d>.on{opacity:1}' +
      '.nvr-d{display:none}@media(min-width:900px){.nvr.dos .nvr-w{display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:1248px;margin:0 auto}.nvr.dos .nvr-c{max-width:none;margin:0}' +
      '.nvr.dos .nvr-d{display:block;position:relative;height:min(78vh,640px);min-height:460px;border-radius:24px;overflow:hidden;background:#111}}' +
      '.nvr-c:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,0) 30%,rgba(0,0,0,.2) 55%,rgba(0,0,0,.8));pointer-events:none}' +
      '.nvr-eb{position:absolute;z-index:2;left:18px;top:18px;font:800 11px/1 Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase}' +
      '.nvr-n{position:absolute;z-index:2;right:16px;top:16px;display:grid;gap:10px;font:700 11px/1 Inter,sans-serif;text-align:center}.nvr-n span{opacity:.45;transition:opacity .3s}.nvr-n span.on{opacity:1}' +
      '.nvr-l{position:absolute;z-index:2;left:18px;right:18px;bottom:76px;margin:0;padding:0;list-style:none}' +
      '.nvr-l li{font:italic 900 clamp(26px,8vw,44px)/1.08 Archivo,Inter,sans-serif;text-transform:uppercase;letter-spacing:-.01em;color:transparent;-webkit-text-stroke:1px rgba(255,255,255,.55);transition:color .35s ease,-webkit-text-stroke-color .35s ease;cursor:pointer}' +
      '.nvr-l li.on{color:#fff;-webkit-text-stroke-color:#fff}' +
      '.nvr-bt{position:absolute;z-index:2;left:18px;bottom:22px;background:#fff;color:#111!important;border-radius:999px;padding:12px 18px;font:800 11.5px/1 Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;text-decoration:none!important}' +
      '@media (prefers-reduced-motion:reduce){.nvq-m img.on{animation:none}}');
    var hdr = document.querySelector('header.js-head-main, .js-head-main, header');
    var slp = document.querySelector('[data-store="home-slider"]');
    var media = function (lista, esVideo) {
      return lista.map(function (u, i) {
        return esVideo ? '<video src="' + hEsc(u) + '" muted playsinline loop preload="' + (i < 2 ? 'auto' : 'metadata') + '"' + (i ? '' : ' class="on" autoplay') + '></video>'
          : '<img src="' + hEsc(u) + '" alt=""' + (i ? ' loading="lazy"' : ' class="on"') + '>';
      }).join('');
    };
    if (PV && !document.querySelector('.nvq')) {
      var vids = PV.videos || [], fts = PV.fotos || [], esV = vids.length > 0, lista = esV ? vids : fts;
      var hs = PV.historias || [];
      var h = '<section class="nvq"><div class="nvq-m">' + media(lista, esV) + '</div><div class="nvq-in">' +
        (PV.etiqueta ? '<div class="nvq-eb">' + hEsc(PV.etiqueta) + '</div>' : '') + '<h1>' + hEsc(PV.titulo || '') + '</h1>' +
        (PV.texto ? '<p>' + hEsc(PV.texto) + '</p>' : '') + (PV.boton ? '<a class="nvq-bt" href="' + hEsc(PV.url || '/productos/') + '">' + hEsc(PV.boton) + '</a>' : '') + '</div></section>' +
        (hs.length ? '<div class="nvq-hs"><div class="nvq-hc">' + hs.map(function (x, i) {
          return '<div' + (i ? '' : ' class="on"') + '><i>' + (PRO_IC[x.icono] || PRO_IC.estrella) + '</i><b>' + hEsc(x.titulo) + '</b>' + (x.texto ? '<small>' + hEsc(x.texto) + '</small>' : '') + '</div>';
        }).join('') + '<div class="nvq-pg">' + hs.map(function () { return '<span><i></i></span>'; }).join('') + '</div></div></div>' : '');
      if (hdr && hdr.parentNode) hdr.insertAdjacentHTML('afterend', h);
      else if (slp) slp.insertAdjacentHTML('beforebegin', h);
      else document.body.insertAdjacentHTML('afterbegin', h);
      if (slp && PV.reemplazarBanner !== false) slp.style.display = 'none';
      // Cortes de clip: cambia cada "cada" ms (como un video editado)
      var cl = [].slice.call(document.querySelectorAll('.nvq-m>*')), ci = 0;
      if (cl.length > 1 && !quieto) setInterval(function () {
        var a = cl[ci]; ci = (ci + 1) % cl.length; var b = cl[ci];
        if (esV) { b.currentTime = 0; b.play().catch(function () {}); }
        b.classList.add('on'); a.classList.remove('on'); if (esV) setTimeout(function () { a.pause(); }, 50);
      }, PV.cada || (esV ? 1100 : 2600));
      // Historias: una tarjeta por vez con su rayita que se llena
      if (hs.length) {
        var hc = [].slice.call(document.querySelectorAll('.nvq-hc>div:not(.nvq-pg)')), pg = [].slice.call(document.querySelectorAll('.nvq-pg span')), hi = 0, durH = PV.cadaHistoria || 2600;
        var verH = function (n) {
          hc.forEach(function (x, j) { x.classList.toggle('on', j === n); });
          pg.forEach(function (x, j) { x.className = j < n ? 'lleno' : ''; x.firstChild.style.transitionDuration = ''; x.firstChild.style.width = ''; });
          var b = pg[n].firstChild; void b.offsetWidth; pg[n].className = 'va'; b.style.transitionDuration = durH + 'ms';
        };
        verH(0);
        if (!quieto && hs.length > 1) setInterval(function () { hi = (hi + 1) % hs.length; verH(hi); }, durH);
      }
    }
    if (RT && RT.items && RT.items.length && !document.querySelector('.nvr')) {
      var its = RT.items, esVR = its.some(function (x) { return x.video; });
      // Dos columnas en computadora, como Destino: a la derecha, foto2/video2 de cada categoría (o la misma si no hay otra)
      var dos = RT.columnas !== false && (RT.columnas || !!document.querySelector('.nvd-outfit'));
      var medio2 = function (x, i) {
        var v = x.video2 || (!x.foto2 && x.video), f = x.foto2 || x.foto || '';
        return v ? '<video src="' + hEsc(v) + '" muted playsinline loop preload="metadata"' + (i ? '' : ' class="on"') + '></video>' : '<img src="' + hEsc(f) + '" alt="" loading="lazy"' + (i ? '' : ' class="on"') + '>';
      };
      var r = '<section class="nvr' + (dos ? ' dos' : '') + '"><div class="nvr-w"><div class="nvr-c"><div class="nvr-m">' + its.map(function (x, i) {
        return x.video ? '<video src="' + hEsc(x.video) + '" muted playsinline loop preload="metadata"' + (i ? '' : ' class="on" autoplay') + '></video>' : '<img src="' + hEsc(x.foto || '') + '" alt=""' + (i ? ' loading="lazy"' : ' class="on"') + '>';
      }).join('') + '</div><div class="nvr-eb">' + hEsc(RT.etiqueta || 'Encontrá lo tuyo') + '</div><div class="nvr-n">' + its.map(function (x, i) { return '<span' + (i ? '' : ' class="on"') + '>' + (i + 1) + '</span>'; }).join('') + '</div>' +
        '<ul class="nvr-l">' + its.map(function (x, i) { return '<li' + (i ? '' : ' class="on"') + ' data-i="' + i + '">' + hEsc(x.nombre) + '</li>'; }).join('') + '</ul>' +
        '<a class="nvr-bt" href="' + hEsc(its[0].url) + '">Ver ' + hEsc(its[0].nombre) + ' →</a></div>' + (dos ? '<div class="nvr-d">' + its.map(medio2).join('') + '</div>' : '') + '</div></section>';
      var hueco = document.querySelector('.nvd-outfit');
      var dest = hueco || document.querySelector('.nvq-hs') || document.querySelector('.nvq') || document.querySelector('.nvp') || document.querySelector('.nvh-hero');
      if (dest) dest.insertAdjacentHTML('afterend', r);
      else { var nvh = document.querySelector('.nvh'); if (nvh) nvh.insertAdjacentHTML('afterbegin', r); else if (slp) slp.insertAdjacentHTML('afterend', r); else document.body.insertAdjacentHTML('afterbegin', r); }
      var rc = document.querySelector('.nvr-c'), rm = [].slice.call(document.querySelectorAll('.nvr-m>*, .nvr-d>*')), rl = [].slice.call(rc.querySelectorAll('.nvr-l li')), rn = [].slice.call(rc.querySelectorAll('.nvr-n span')), rb = rc.querySelector('.nvr-bt'), ri = 0;
      var verR = function (n) {
        ri = n;
        rm.forEach(function (x, j) { j = j % its.length; x.classList.toggle('on', j === n); if (x.tagName === 'VIDEO') { if (j === n && x.offsetParent) { x.currentTime = 0; x.play().catch(function () {}); } else x.pause(); } });
        rl.forEach(function (x, j) { x.classList.toggle('on', j === n); }); rn.forEach(function (x, j) { x.classList.toggle('on', j === n); });
        rb.href = its[n].url; rb.textContent = 'Ver ' + its[n].nombre + ' →';
      };
      verR(0);
      var sR = document.querySelector('.nvd .nvr');
      if (sR && its.length > 1 && RT.fijo !== false) {
        // Como Destino: el panel queda fijo y la categoría cambia al bajar
        sR.classList.add('pin'); sR.style.height = 'calc(100svh + ' + (its.length * 37) + 'svh + 44px)';
        var porScroll = function () {
          var r = sR.getBoundingClientRect(), largo = sR.offsetHeight - window.innerHeight;
          var k = Math.min(.999, Math.max(0, -r.top / Math.max(1, largo))), n = Math.floor(k * its.length);
          if (n !== ri) verR(n);
        };
        window.addEventListener('scroll', porScroll, { passive: true }); porScroll();
        rl.forEach(function (li) { li.addEventListener('click', function () {
          var n = +li.getAttribute('data-i'), largo = sR.offsetHeight - window.innerHeight;
          window.scrollTo({ top: window.scrollY + sR.getBoundingClientRect().top + (n + .5) / its.length * largo, behavior: 'smooth' });
        }); });
        return;
      }
      var timer = !quieto && setInterval(function () { verR((ri + 1) % its.length); }, RT.cada || 2200);
      rl.forEach(function (li) { li.addEventListener('click', function () { if (timer) clearInterval(timer); verR(+li.getAttribute('data-i')); }); });
    }
  }

  // Foto que alterna sola entre la primera y la segunda imagen en las tarjetas de producto (E18). tarjetas.alternar = true
  function initAlternar() {
    var TJ = NEVUX.tarjetas;
    if (!TJ || !TJ.alternar || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    hCss('nvx-alt-css', '.nvx-alt{position:relative;overflow:hidden}.nvx-alt .nvx-alt-b{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .6s ease}.nvx-alt.b .nvx-alt-b{opacity:1}');
    [].forEach.call(document.querySelectorAll('.js-item-product'), function (card, n) {
      if (card.getAttribute('data-nvx-alt')) return;
      var imgs = [].slice.call(card.querySelectorAll('img')).filter(function (im) { return /\/products\/|\/img\//.test(im.getAttribute('data-srcset') || im.getAttribute('srcset') || im.getAttribute('data-src') || im.src || ''); });
      var a = imgs[0], seg = card.querySelector('.item-image-secondary img, img.item-image-secondary') || imgs[1];
      var src2 = seg ? (seg.getAttribute('data-src') || (seg.getAttribute('data-srcset') || '').split(',').pop().trim().split(' ')[0] || seg.src) : card.getAttribute('data-foto2');
      if (!a || !src2) return;
      card.setAttribute('data-nvx-alt', '1');
      var caja = a.parentElement; caja.classList.add('nvx-alt');
      if (seg && seg.parentElement === caja) { seg.classList.add('nvx-alt-b'); seg.src = src2; }
      else caja.insertAdjacentHTML('beforeend', '<img class="nvx-alt-b" src="' + hEsc(src2) + '" alt="" loading="lazy">');
      setTimeout(function () { setInterval(function () { caja.classList.toggle('b'); }, TJ.alternarCada || 2400); }, (n % 4) * 600);
    });
  }

  // ===== FICHA ESTILO DESTINO (estiloFicha: 'destino') — medidas en docs/referencias/destino.md, "Ficha de producto" =====
  // fichaDestino = { sello: 'Hogar Digital · 30 días de garantía', confianza: [{ icono, titulo, texto }], faq: [{ p, r }], similaresTitulo }
  // Solo datos reales: "Mejor precio" con transferencia real, cuotas sin interés reales, despacho con los datos de envío.
  function fdAcento() { return (NEVUX.home && NEVUX.home.destino && NEVUX.home.destino.acento) || NEVUX.color || '#BD0003'; }
  function fichaDestinoArriba(root, d) {
    // Color de noche de las tarjetas (Hogar Digital: azul #0d1b2a; otras tiendas: marca.noche)
    var NOC = (NEVUX.marca && NEVUX.marca.noche) || '#0d1b2a';
    var FD = NEVUX.fichaDestino || {}, R = fdAcento(), SG = "'Space Grotesk','Helvetica Neue',Arial,sans-serif", DG = "'Dela Gothic One','Archivo Black',Impact,sans-serif";
    if (!document.querySelector('#nvx-fd-f')) {
      var lk = document.createElement('link'); lk.id = 'nvx-fd-f'; lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Space+Grotesk:wght@400;500;600;700&family=Unbounded:wght@400&family=Archivo:wght@400;600&display=swap';
      document.head.appendChild(lk);
    }
    document.body.classList.add('nvx-fd');
    var F = 'body.nvx-fd ';
    hCss('nvx-fd-css',
      F + '#single-product{font-family:' + SG + ';color:#111}' + F + '[data-store="related-products"]{display:none!important}' +
      F + '.breadcrumbs{font:400 11px/1.3 Archivo,' + SG + '!important;letter-spacing:1.54px;color:#4B4B4B;text-transform:uppercase;opacity:1!important;margin-bottom:8px!important}' + F + '.breadcrumbs a,' + F + '.breadcrumbs span{color:#4B4B4B!important;font:inherit!important}' +
      F + '.breadcrumbs .crumb.active,' + F + '.breadcrumbs .separator:last-of-type{display:none}' + F + '.breadcrumbs .separator{font-size:0!important}' + F + '.breadcrumbs .separator:before{content:"/";font-size:11px;margin:0 8px}' +
      F + '.js-product-name{font-family:' + DG + '!important;font-size:22px!important;font-weight:400!important;letter-spacing:-.44px!important;line-height:1.15!important;color:#0B0B0B!important;margin:0 0 14px!important}' +
      F + '.js-product-sku,' + F + 'div:has(>.js-product-sku){display:none!important}' +
      F + '.product-images-slider{position:relative;border-radius:18px;overflow:hidden;background:#f2f2f2}' + F + '.swiper-fractions{display:none}' +
      '.nvx-fd-pill{position:absolute;z-index:5;left:10px;top:10px;background:#fff;border-radius:999px;padding:6px 11px;font:500 10px/1 ' + SG + ';letter-spacing:.14em;text-transform:uppercase;color:#111;box-shadow:0 1px 4px rgba(0,0,0,.08)}.nvx-fd-pill b{color:' + R + ';font-weight:700}' +
      F + '.product-thumb,' + F + '.js-product-thumb{border-radius:10px!important;overflow:hidden;border:1.5px solid transparent!important}' + F + '.js-product-thumb.selected,' + F + '.swiper-slide-thumb-active .js-product-thumb,' + F + '.js-product-thumb.active{border-color:#0B0B0B!important}' +
      // Precio en escalera
      F + '.js-price-container{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important}' +
      '.nvx-fd-ep{margin:0 0 14px;display:grid;gap:10px}.nvx-fd-top{display:flex;align-items:center;gap:10px}.nvx-fd-top s{font:400 15px/1 ' + DG + ';color:rgba(11,11,11,.38)}' +
      '.nvx-fd-off{font:400 11px/1 ' + DG + ';letter-spacing:1.1px;color:' + R + ';border:1px solid rgba(0,0,0,.2);border-radius:999px;padding:7px 12px}' +
      '.nvx-fd-et{display:block;font:400 10px/1.3 ' + SG + ';letter-spacing:1.8px;text-transform:uppercase;color:rgba(11,11,11,.45);margin-bottom:4px}.nvx-fd-n{font:400 40px/1 ' + DG + ';letter-spacing:-1.4px;color:#111}' +
      '.nvx-fd-mp{background:#2b2b2b;border-radius:16px;padding:13px 16px;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:12px}.nvx-fd-mp .nvx-fd-et{color:rgba(255,255,255,.62)}.nvx-fd-mp .nvx-fd-n{font-size:26px;letter-spacing:-.78px;color:#fff}' +
      '.nvx-fd-mp small{display:block;font:400 12.5px/1.3 ' + SG + ';letter-spacing:.25px;color:rgba(255,255,255,.72);margin-top:4px}' +
      '.nvx-fd-cu{display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid rgba(11,11,11,.12);border-radius:14px;padding:12px 16px;font:400 10px/1 ' + SG + ';letter-spacing:.14em;text-transform:uppercase;color:#4B4B4B}.nvx-fd-cu b{font:400 18px/1 ' + DG + ';color:#111;letter-spacing:0}' +
      F + '.js-product-payments-container{font:400 12px ' + SG + ';color:#4B4B4B;margin:0 0 6px!important}' + F + '.js-product-payments-container *{font-family:' + SG + '!important}' +
      // Formulario: variantes en pastilla y botón negro
      F + '.js-insta-variant,' + F + '.btn-variant{border-radius:999px!important;font:500 12px ' + SG + '!important;min-height:28px;border:1px solid rgba(11,11,11,.2)!important;background:#fff!important;color:#111!important}' +
      F + '.js-insta-variant.selected,' + F + '.btn-variant.selected{background:#0B0B0B!important;border-color:#0B0B0B!important;color:#fff!important}' +
      F + '#product_form .js-addtocart,' + F + '#product_form input[type=submit]{background:#0B0B0B!important;border:0!important;border-radius:999px!important;color:#fff!important;font:600 13px/1 ' + SG + '!important;letter-spacing:.14em!important;text-transform:uppercase!important;min-height:52px!important;box-shadow:none!important}' +
      F + '.js-quantity,' + F + '.form-quantity{border-radius:999px!important;overflow:hidden}' + F + '.js-free-shipping-minimum-message{display:none!important}' +
      F + '.js-product-promo-container{margin:0 0 14px!important}' + F + '.js-product-promo-container .label{border-radius:999px!important;font:600 11px ' + SG + '!important;letter-spacing:.1em;text-transform:uppercase}' +
      // Despacho, medios de pago, confianza y WhatsApp
      '.nvx-fd-env{display:flex;align-items:center;gap:10px;background:#e8f6ec;border:1px solid #b9e2c6;border-radius:12px;padding:8px 10px;margin:14px 0 12px;font:400 12px/1.35 ' + SG + ';color:#14532d}.nvx-fd-env i{flex:none;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#1E8E3E;color:#fff}.nvx-fd-env i svg{width:13px;height:13px;fill:#fff}.nvx-fd-env b{font-weight:700}' +
      '.nvx-fd-sale{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 12px;padding:12px 14px;border-radius:12px;background:' + R + ';color:#fff}.nvx-fd-sale b{display:block;font:700 11px/1.2 ' + SG + ';letter-spacing:.12em;text-transform:uppercase}.nvx-fd-sale small{display:block;margin-top:3px;font:400 11px/1.3 ' + SG + ';opacity:.85}.nvx-fd-sale strong{font:600 18px/1 ' + DG + ';white-space:nowrap;letter-spacing:.02em}' +
      F + '.nvx-pay{margin:0 0 12px!important}' +
      '.nvx-fd-tr{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 0 10px}.nvx-fd-tr>div{border:1px solid rgba(11,11,11,.12);border-radius:12px;padding:10px 6px;text-align:center;display:flex;flex-direction:column;gap:3px;align-items:center}' +
      '.nvx-fd-tr svg{width:16px;height:16px;color:' + R + ';margin:0 auto 2px}.nvx-fd-tr b{font:400 11.5px/1.15 Unbounded,' + DG + ';color:#111}.nvx-fd-tr span{font:400 10px/1.25 ' + SG + ';color:#4B4B4B}' +
      '.nvx-fd-pay{display:grid;grid-template-columns:repeat(2,1fr);gap:7px;margin:0 0 12px}.nvx-fd-pay>div{display:flex;align-items:center;gap:7px;border:1px solid rgba(11,11,11,.12);border-radius:10px;padding:9px 10px;font:500 11px/1.2 ' + SG + ';color:#333}.nvx-fd-pay svg{flex:none;width:16px;height:16px;color:' + R + '}.nvx-fd-wa.nvx-fd-transfer{margin:0 0 14px;padding:11px 12px;border:1px solid rgba(52,152,219,.25);border-radius:10px;background:#eef7fd;text-align:left;color:#17324d!important}.nvx-fd-wa.nvx-fd-transfer b{color:#1671a8}' +
      '.nvx-fd-wa{display:block;text-align:center;margin:6px 0 14px;font:400 12px ' + SG + ';letter-spacing:.24px;color:#4B4B4B!important;text-decoration:none!important}.nvx-fd-wa b{color:' + R + ';font-weight:600;text-decoration:underline;text-underline-offset:2px}' +
      // Descripción y preguntas
      F + '[data-store^="product-description"]>.font-weight-bold{font:600 14px ' + SG + '!important;letter-spacing:.06em;text-transform:uppercase}' + F + '.user-content{font:400 13px/1.6 ' + SG + ';color:#333}' +
      '.nvx-fd-fq{max-width:760px;margin:26px auto 0;padding:0 16px}.nvx-fd-fq details{border:1px solid rgba(11,11,11,.14);border-radius:12px;margin:0 0 8px;background:#fff}' +
      '.nvx-fd-fq summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:12px;padding:16px;font:400 12px/1.35 Unbounded,' + DG + ';letter-spacing:.04em;text-transform:uppercase;color:#111}.nvx-fd-fq summary::-webkit-details-marker{display:none}' +
      '.nvx-fd-fq summary svg{flex:none;width:16px;height:16px;color:#111}.nvx-fd-fq summary:after{content:"+";margin-left:auto;font:300 22px/1 ' + SG + ';transition:transform .3s}.nvx-fd-fq details[open] summary:after{transform:rotate(45deg)}' +
      '.nvx-fd-fq details>div{padding:0 16px 16px 44px;font:400 13px/1.55 ' + SG + ';color:#4B4B4B}' +
      // Barra fija como tarjeta de vidrio
      'body.nvx-fd .nvx-bar{left:8px!important;right:8px!important;bottom:8px!important;width:auto!important;border-radius:16px!important;background:rgba(255,255,255,.72)!important;backdrop-filter:blur(20px) saturate(1.8);-webkit-backdrop-filter:blur(20px) saturate(1.8);border:1px solid rgba(255,255,255,.75)!important;box-shadow:0 8px 30px rgba(0,0,0,.12)!important;padding:8px 8px 8px 10px!important}' +
      'body.nvx-fd .nvx-bar img{border-radius:10px!important}body.nvx-fd .nvx-bar-t{font:500 12px/1.2 ' + SG + '!important;text-transform:uppercase;color:#111!important}body.nvx-fd .nvx-bar-p{font:400 15px/1.2 ' + DG + '!important;color:#111!important}' +
      'body.nvx-fd .nvx-bar button{background:#0B0B0B!important;color:#fff!important;border-radius:999px!important;font:600 12px/1 ' + SG + '!important;letter-spacing:.14em!important;padding:0 20px!important;min-height:44px}' +
      // Modo Hogar Digital: precio en tarjetas y recuadro de beneficios (referencia: ficha de tienda de ropa, pasada a la marca)
      '.nvx-hg-chip{display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(11,11,11,.14);border-radius:999px;padding:7px 14px;font:500 13px/1.2 ' + SG + ';color:#111}.nvx-hg-chip i{font-style:normal;color:' + R + ';letter-spacing:1px}' +
      '.nvx-hg-n{font:400 44px/1 ' + DG + ';letter-spacing:-1.6px;color:#0B0B0B}.nvx-hg-top{display:flex;align-items:center;gap:10px;margin-bottom:-4px}.nvx-hg-top s{font:400 15px/1 ' + DG + ';color:rgba(11,11,11,.38)}' +
      '.nvx-hg-dk{display:flex;align-items:center;justify-content:space-between;gap:12px;background:' + NOC + ';border-radius:18px;padding:16px 18px;color:#fff}.nvx-hg-dk small{display:block;font:400 13px/1.2 ' + SG + ';color:rgba(255,255,255,.7);margin-bottom:6px}' +
      '.nvx-hg-dk b{font:400 22px/1.1 ' + DG + ';letter-spacing:-.6px;white-space:nowrap}.nvx-hg-dk em{display:inline-block;white-space:nowrap;font:700 13px/1 ' + SG + ';font-style:normal;background:' + R + ';color:#fff;border-radius:8px;padding:6px 9px}.nvx-hg-dk .r{text-align:right}.nvx-hg-dk .r span{display:block;font:400 12.5px/1.2 ' + SG + ';color:rgba(255,255,255,.7);margin-top:8px}' +
      '.nvx-hg-cu{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#eef1f4;border-radius:16px;padding:14px 18px;font:400 14px/1.2 ' + SG + ';color:#333}.nvx-hg-cu b{font:400 20px/1 ' + DG + ';color:#0B0B0B;letter-spacing:-.4px}' +
      '.nvx-hg-bx{border:1.5px solid ' + NOC + ';margin:14px 0 12px}.nvx-hg-bx>div{display:flex;align-items:center;gap:14px;padding:14px}.nvx-hg-bx>div+div{border-top:1px solid rgba(13,27,42,.14)}' +
      '.nvx-hg-bx>div>div{flex:1;min-width:0}.nvx-hg-fs{display:block;height:5px;border-radius:5px;background:#e3e8ee;margin-top:10px;overflow:hidden}.nvx-hg-fs i{display:block!important;width:0;height:100%!important;background:' + R + '!important;border-radius:5px}' +
      '.nvx-hg-bx i{flex:none;display:grid;place-items:center;width:46px;height:46px;background:' + NOC + ';color:#fff}.nvx-hg-bx svg{width:22px;height:22px}' +
      '.nvx-hg-bx b{display:block;font:700 15px/1.25 ' + SG + ';color:' + NOC + '}.nvx-hg-bx span{display:block;font:400 13.5px/1.35 ' + SG + ';color:#5b6777;margin-top:2px}.nvx-hg-bx span b{display:inline;font-size:13.5px;font-variant-numeric:tabular-nums}' +
      // Computadora: dos columnas
      '@media(min-width:768px){' + F + '.js-product-name{font-size:28px!important}.nvx-fd-n{font-size:44px}' + F + '.product-images-slider{border-radius:20px}}');
    // Celular: migas y título arriba de la foto, como Destino
    var imgs = root.querySelector('.product-images, [data-store^="product-image"]'), crumbs = root.querySelector('.breadcrumbs'), titulo = d.titleEl;
    if (window.innerWidth < 768 && imgs && titulo) {
      var arriba = document.createElement('div'); arriba.className = 'nvx-fd-arriba';
      if (crumbs) arriba.appendChild(crumbs); arriba.appendChild(titulo);
      imgs.parentNode.insertBefore(arriba, imgs);
    }
    // Pastilla sobre la foto
    var sl = root.querySelector('.product-images-slider, .js-swiper-product');
    var sello = FD.sello || ((NEVUX.cabecera && NEVUX.cabecera.nombre) || '') ;
    if (sl && sello) sl.insertAdjacentHTML('afterbegin', '<span class="nvx-fd-pill">' + hEsc(sello).replace(/\*([^*]+)\*/g, '<b>$1</b>') + '</span>');
    // Precio en escalera: se rearma cuando cambia la variante
    var box = d.priceBox; if (!box) return;
    box.insertAdjacentHTML('afterend', '<div class="nvx-fd-ep"></div>');
    var ep = root.querySelector('.nvx-fd-ep');
    var armar = function () {
      var pr = hNum((root.querySelector('#price_display, .js-price-display') || {}).textContent), cmpEl = root.querySelector('#compare_price_display, .js-compare-price-display');
      var lista = cmpEl && cmpEl.offsetParent !== null || (cmpEl && getComputedStyle(cmpEl).display !== 'none') ? hNum(cmpEl.textContent) : 0;
      if (lista <= pr) lista = 0;
      var off = lista ? Math.round((1 - pr / lista) * 100) : 0, h = '';
      if (FD.estilo === 'hogar') {
        // Cuotas: las que muestra la tienda (sin inventar si son con o sin interés)
        var mc = ((root.querySelector('.js-product-payments-container, [data-store="product-installments"]') || {}).textContent || root.textContent || '').replace(/\s+/g, ' ').match(/(\d+) cuotas( sin inter[eé]s)? de \$ ?([\d.]+(?:,\d+)?)/i);
        if (FD.chip) h += '<div><span class="nvx-hg-chip"><i>★</i>' + hEsc(FD.chip) + '</span></div>';
        if (lista) h += '<div class="nvx-hg-top"><s>' + d.money(lista) + '</s>' + (d.transf > 0 ? '<span class="nvx-fd-off">' + off + '% OFF</span>' : '') + '</div>';
        h += '<div class="nvx-hg-n">' + d.money(pr) + '</div>';
        if (d.transf > 0) { var tp = pr * (1 - d.transf / 100); h += '<div class="nvx-hg-dk"><div><small>Pagando con transferencia</small><b>' + d.money(tp) + '</b></div><div class="r"><em>' + d.transf + '% OFF</em><span>Ahorrás ' + d.money(pr - tp) + '</span></div></div>'; }
        else if (lista) h += '<div class="nvx-hg-dk"><div><small>Precio de lista ' + d.money(lista) + '</small><b>Ahorrás ' + d.money(lista - pr) + '</b></div><div class="r"><em>' + off + '% OFF</em></div></div>';
        if (mc) h += '<div class="nvx-hg-cu"><span>' + mc[1] + ' cuotas' + (mc[2] ? ' sin interés' : '') + ' de</span><b>' + d.money(hNum(mc[3])) + '</b></div>';
        ep.innerHTML = h; return;
      }
      if (lista) h += '<div class="nvx-fd-top"><s>' + d.money(lista) + '</s><span class="nvx-fd-off">' + off + '% OFF</span></div>';
      h += '<div><span class="nvx-fd-et">Precio</span><div class="nvx-fd-n">' + d.money(pr) + '</div></div>';
      if (d.transf > 0) { var ct = pr * (1 - d.transf / 100); h += '<div class="nvx-fd-mp"><div><span class="nvx-fd-et">Mejor precio</span><div class="nvx-fd-n">' + d.money(ct) + '</div><small>Por transferencia · ahorrás ' + d.money(pr - ct) + '</small></div></div>'; }
      if (d.cuotasSin > 1) h += '<div class="nvx-fd-cu"><span>' + d.cuotasSin + ' cuotas sin interés</span><b>' + d.money(pr / d.cuotasSin) + '</b></div>';
      ep.innerHTML = h;
    };
    armar();
    if (FD.estilo === 'hogar') setTimeout(armar, 1500);
    var pe = root.querySelector('#price_display, .js-price-display');
    if (pe && 'MutationObserver' in window) new MutationObserver(armar).observe(pe, { childList: true, characterData: true, subtree: true });
    // Debajo del formulario: despacho, medios de pago, confianza y WhatsApp
    var form = d.buyBtn.closest('form'); if (!form) return;
    var abajo = '';
    var E = NEVUX.envio;
    if (E && E.dias) {
      var ar = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' })), txt;
      if (E.dias.indexOf(ar.getDay()) > -1 && ar.getHours() < E.corte) txt = 'Tu pedido sale <b>HOY</b> si comprás antes de las ' + E.corte + ' h';
      else { var dd = new Date(ar), n = 0; do { dd.setDate(dd.getDate() + 1); n++; } while (E.dias.indexOf(dd.getDay()) < 0 && n < 8);
        txt = 'Tu pedido sale <b>' + (n === 1 ? 'MAÑANA' : 'EL ' + ['DOMINGO', 'LUNES', 'MARTES', 'MIÉRCOLES', 'JUEVES', 'VIERNES', 'SÁBADO'][dd.getDay()]) + '</b> a primera hora'; }
      if (FD.estilo !== 'hogar') abajo += '<div class="nvx-fd-env"><i><svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg></i><span>' + txt + '</span></div>';
      else {
        var LC = ((NEVUX.home && NEVUX.home.destino && NEVUX.home.destino.locales && NEVUX.home.destino.locales.items) || [])[0];
        abajo += '<div class="nvx-hg-bx"><div><i>' + dsIcono('reloj') + '</i><div><b>' + txt.replace(/<\/?b>/g, '').replace(/^Tu pedido sale/, 'Sale').replace(/HOY/, 'hoy') + '</b>' + (E.corte ? '<span>Faltan <b class="nvx-fd-sale-clock">--:--:--</b> para el próximo despacho</span>' : '') + '</div></div>' +
          (E.min ? '<div><i>' + dsIcono('envio') + '</i><div><b>' + (NEVUX.envioGratisDesde > 0 ? (d.precio >= NEVUX.envioGratisDesde ? 'Este producto tiene envío gratis' : 'Envío gratis superando ' + d.money(NEVUX.envioGratisDesde)) : 'Envío a todo el país') + '</b><span>' +
            (NEVUX.envioGratisDesde > 0 && d.precio < NEVUX.envioGratisDesde ? 'Te faltan <b>' + d.money(NEVUX.envioGratisDesde - d.precio) + '</b>: sumá otro producto' : 'A todo el país, llega en ' + E.min + (E.max && E.max !== E.min ? ' a ' + E.max : '') + ' días hábiles') + '</span>' +
            (NEVUX.envioGratisDesde > 0 && d.precio < NEVUX.envioGratisDesde ? '<em class="nvx-hg-fs"><i style="width:' + Math.round(d.precio / NEVUX.envioGratisDesde * 100) + '%"></i></em>' : '') + '</div></div>' : '') +
          (LC ? '<div><i>' + dsIcono('local') + '</i><div><b>Local en ' + hEsc((LC.zona || '').split('·')[0].trim() || LC.nombre) + '</b><span>' + hEsc((LC.direccion || '').split(',')[0]) + (LC.horario ? ' · ' + hEsc(LC.horario) : '') + '</span></div></div>' : '') + '</div>';
      }
    }
    // Recuadro estilo Hogar sin datos de despacho (tiendas sin horario de corte): envío gratis y locales, sin cuenta regresiva
    if (FD.estilo === 'hogar' && !(E && E.dias)) {
      var LCs = ((NEVUX.home && NEVUX.home.destino && NEVUX.home.destino.locales && NEVUX.home.destino.locales.items) || []), EG = NEVUX.envioGratisDesde || 0;
      var filas = '';
      if (EG > 0) filas += '<div><i>' + dsIcono('envio') + '</i><div><b>' + (d.precio >= EG ? 'Este producto tiene envío gratis' : 'Envío gratis superando ' + d.money(EG)) + '</b><span>' +
        (d.precio < EG ? 'Te faltan <b>' + d.money(EG - d.precio) + '</b>: sumá otro producto' : (FD.envioTexto || 'Te llega a tu casa')) + '</span>' +
        (d.precio < EG ? '<em class="nvx-hg-fs"><i style="width:' + Math.round(d.precio / EG * 100) + '%"></i></em>' : '') + '</div></div>';
      if (LCs.length) filas += '<div><i>' + dsIcono('local') + '</i><div><b>' + (LCs.length > 1 ? LCs.length + ' locales en ' : 'Local en ') + hEsc((LCs[0].zona || '').split('·')[0].trim() || LCs[0].nombre) + '</b><span>' +
        LCs.map(function (l) { return hEsc((l.direccion || '').split(',')[0]); }).join(' · ') + '</span></div></div>';
      if (filas) abajo += '<div class="nvx-hg-bx">' + filas + '</div>';
    }
    if (E && E.corte && FD.estilo !== 'hogar') abajo += '<div class="nvx-fd-sale"><div><b>Próximo despacho</b><small>Comprá antes de las ' + hEsc(String(E.corte)) + ' h</small></div><strong class="nvx-fd-sale-clock">--:--:--</strong></div>';
    var CF = FD.confianza || [];
    if (CF.length) abajo += '<div class="nvx-fd-tr">' + CF.slice(0, 3).map(function (c) { return '<div>' + dsIcono(c.icono) + '<b>' + hEsc(c.titulo) + '</b>' + (c.texto ? '<span>' + hEsc(c.texto) + '</span>' : '') + '</div>'; }).join('') + '</div>';
    var MP = NEVUX.mediosDePago || [];
    if (MP.length && FD.estilo !== 'hogar') abajo += '<div class="nvx-fd-pay">' + MP.slice(0, 4).map(function (m) { return '<div>' + dsIcono(/mercado/i.test(m) ? 'tarjeta' : 'cuotas') + '<span>' + hEsc(m) + '</span></div>'; }).join('') + '</div>';
    if (NEVUX.whatsapp) abajo += '<a class="nvx-fd-wa" target="_blank" rel="noopener" href="https://wa.me/' + hEsc(NEVUX.whatsapp) + '?text=' + encodeURIComponent('Hola! Tengo una consulta sobre ' + (d.titleEl ? d.titleEl.textContent.trim() : 'un producto') + ' ' + location.href) + '">' + hEsc(FD.whatsappTexto || '¿Dudas con este producto?') + ' <b>Escribinos por WhatsApp</b></a>';
    if (NEVUX.whatsapp) abajo += '<a class="nvx-fd-wa nvx-fd-transfer" target="_blank" rel="noopener" href="https://wa.me/' + hEsc(NEVUX.whatsapp) + '?text=' + encodeURIComponent('Hola! Quiero consultar opciones de pago para ' + (d.titleEl ? d.titleEl.textContent.trim() : 'un producto') + ' ' + location.href) + '">¿Preferís otro medio de pago? <b>Consultanos por WhatsApp</b></a>';
    form.insertAdjacentHTML('afterend', '<div class="nvx-fd-abajo">' + abajo + '</div>');
    var clock = root.querySelector('.nvx-fd-sale-clock');
    if (clock && E && E.corte) {
      var tick = function () {
        var now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' })), target = new Date(now);
        target.setHours(E.corte, 0, 0, 0);
        if (now >= target || !E.dias || E.dias.indexOf(now.getDay()) < 0) {
          do { target.setDate(target.getDate() + 1); } while (E.dias && E.dias.indexOf(target.getDay()) < 0);
          target.setHours(E.corte, 0, 0, 0);
        }
        var left = Math.max(0, target.getTime() - now.getTime()), hh = Math.floor(left / 3600000), mm = Math.floor(left % 3600000 / 60000), ss = Math.floor(left % 60000 / 1000);
        clock.textContent = [hh, mm, ss].map(function (n) { return String(n).padStart(2, '0'); }).join(':');
      };
      tick(); setInterval(tick, 1000);
    }
    var pay = root.querySelector('.nvx-pay'), env = root.querySelector('.nvx-fd-env');
    if (pay && env) env.insertAdjacentElement('afterend', pay);
    // La promo de la tienda ("Llevá más, pagá menos") va debajo del precio: en Destino el título va primero
    var promo = root.querySelector('.js-product-promo-container');
    if (promo) ep.insertAdjacentElement('afterend', promo);
    // La lista de confianza de la plantilla repite lo de las tarjetas (se deja lo que tenga campos, como la calculadora de envío)
    var ab = root.querySelector('.nvx-fd-abajo'), sig = ab && ab.nextElementSibling;
    if (sig && FD.ocultarConfianzaPlantilla !== false) [].forEach.call(sig.children, function (ch) { if (!ch.querySelector('input,select,form,iframe') && /compra protegida|cambios y devoluciones|devoluci|segur/i.test(ch.textContent)) ch.style.display = 'none'; });
  }
  // Ficha (fichaDestino.extras): reseñas, pedidos que ya llegaron (capturas reales) y videos de asesoramiento. Toma lo de la home si no hay propio.
  function fichaExtras(FD) {
    var HD = (NEVUX.home && NEVUX.home.destino) || {}, R = fdAcento(), SG = "'Space Grotesk','Helvetica Neue',Arial,sans-serif";
    var RS = FD.resenas === false ? null : (FD.resenas || HD.resenas), TE = FD.testimonios === false ? null : (FD.testimonios || HD.testimonios);
    var MV = FD.videos === false ? null : (FD.videos || (HD.comunidad && HD.comunidad.estilo === 'movimiento' ? HD.comunidad : null));
    hCss('nvx-fdx-css',
      '.nvx-fdx{margin:26px 0 0;font-family:' + SG + '}.nvx-fdx h3{margin:0 0 4px;font:800 19px/1.15 Inter,sans-serif;color:#111;text-transform:none}.nvx-fdx h3 span{color:' + R + '}.nvx-fdx .s{margin:0 0 12px;font-size:12.5px;color:#666}' +
      '.nvx-fdx-rs .sum{display:flex;align-items:center;gap:12px;background:#0b0b0b;color:#fff;border-radius:16px;padding:14px 16px;margin:10px 0}.nvx-fdx-rs .sum b{font:800 30px/1 Inter,sans-serif}.nvx-fdx-rs .sum span{color:#f5b400;letter-spacing:2px;font-size:14px}.nvx-fdx-rs .sum small{display:block;font-size:11.5px;color:rgba(255,255,255,.7)}' +
      '.nvx-fdx-rs .c{border:1px solid #ececec;border-radius:14px;padding:13px 14px;margin:0 0 8px;background:#fff}.nvx-fdx-rs .c .u{display:flex;justify-content:space-between;gap:8px;font:700 13px/1.2 Inter,sans-serif;color:#111}.nvx-fdx-rs .c .u i{font-style:normal;color:#f5b400;letter-spacing:1px}.nvx-fdx-rs .c small{display:block;font-size:11px;color:#888;margin:2px 0 6px}.nvx-fdx-rs .c p{margin:0;font-size:13px;line-height:1.5;color:#333}' +
      '.nvx-fdx .rw{display:grid;grid-auto-flow:column;grid-auto-columns:44%;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:4px}.nvx-fdx .rw::-webkit-scrollbar{display:none}' +
      '.nvx-fdx .rw>*{scroll-snap-align:start;border-radius:14px;overflow:hidden;aspect-ratio:9/16;background:#111;display:block;border:1px solid #e8e8e8}.nvx-fdx .rw img,.nvx-fdx .rw video{width:100%;height:100%;object-fit:cover;display:block}' +
      '.nvx-fdx-te{background:#0b0b0b;border-radius:18px;padding:18px 14px 14px}.nvx-fdx-te h3{color:#fff}.nvx-fdx-te .s{color:rgba(255,255,255,.65)}.nvx-fdx-te .rw>*{border-color:rgba(255,255,255,.14)}' +
      '.nvx-fdx .bt{display:block;text-align:center;margin:12px 0 0;background:' + R + ';color:#fff!important;border-radius:999px;padding:12px;font:800 11px/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important}');
    var h = '', em = function (t) { return hEsc(t || '').replace(/\*([^*]+)\*/g, '<span>$1</span>'); };
    if (RS && RS.items && RS.items.length) {
      h += '<div class="nvx-fdx nvx-fdx-rs"><h3>' + em(FD.resenasTitulo || 'Lo que dicen *nuestros clientes*') + '</h3>' +
        (RS.puntaje ? '<div class="sum"><b>' + hEsc(String(RS.puntaje).replace('.', ',').replace(/^5$/, '5,0')) + '</b><div><span>★★★★★</span><small>' + (RS.cantidad ? hEsc(RS.cantidad) + ' opiniones verificadas' : 'Opiniones verificadas') + '</small></div></div>' : '') +
        RS.items.slice(0, 3).map(function (x) { return '<div class="c"><div class="u">' + hEsc(x.nombre) + '<i>' + '★★★★★'.slice(0, Math.max(1, Math.min(5, x.estrellas || 5))) + '</i></div>' + (x.producto ? '<small>Compró ' + hEsc(x.producto) + '</small>' : '') + '<p>' + hEsc(x.texto) + '</p></div>'; }).join('') + '</div>';
    }
    if (TE && TE.fotos && TE.fotos.length) {
      var ext = /^https?:/.test(TE.url || '') ? ' target="_blank" rel="noopener"' : '';
      h += '<div class="nvx-fdx nvx-fdx-te"><h3>' + em(FD.testimoniosTitulo || 'Pedidos que *ya llegaron*') + '</h3><p class="s">' + hEsc(FD.testimoniosTexto || 'Fotos reales que nos mandan nuestros clientes.') + '</p><div class="rw">' +
        TE.fotos.map(function (f) { return '<a href="' + hEsc(TE.url || '#') + '"' + ext + '><img src="' + hEsc(f) + '" alt="Pedido de un cliente" loading="lazy"></a>'; }).join('') + '</div></div>';
    }
    if (MV && MV.fotos && MV.fotos.length) {
      h += '<div class="nvx-fdx nvx-fdx-mv"><h3>' + em(FD.videosTitulo || 'Te *asesoramos*') + '</h3><p class="s">' + hEsc(FD.videosTexto || 'Consejos para que elijas lo que necesitás.') + '</p><div class="rw">' +
        MV.fotos.filter(function (f) { return f.video; }).map(function (f) { return '<a href="' + hEsc(f.url || MV.url || '#') + '" target="_blank" rel="noopener"><video muted loop playsinline preload="none" poster="' + hEsc(f.foto) + '" data-src="' + hEsc(f.video) + '"></video></a>'; }).join('') + '</div>' +
        (NEVUX.whatsapp ? '<a class="bt" target="_blank" rel="noopener" href="https://wa.me/' + NEVUX.whatsapp + '">Consultanos por WhatsApp</a>' : '') + '</div>';
    }
    return h;
  }
  function fichaExtrasVivo() {
    var rw = document.querySelector('.nvx-fdx-mv .rw'); if (!rw) return;
    var vs = [].slice.call(rw.querySelectorAll('video')), quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var play = function (on) { vs.forEach(function (v) { if (on) { if (!v.src) v.src = v.getAttribute('data-src'); if (!quieto) v.play().catch(function () {}); } else v.pause(); }); };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { play(es[0].isIntersecting); }, { rootMargin: '150px 0px' }).observe(rw); else play(true);
  }
  function fichaDestinoAbajo(root, d) {
    var FD = NEVUX.fichaDestino || {}, faq = FD.faq || NEVUX.faq || [];
    var ic = function (p) { p = p.toLowerCase(); return dsIcono(/garant|falla|problema/.test(p) ? 'garantia' : /devol|cambi|arrepient/.test(p) ? 'cambios' : /llega|env|tarda|despach/.test(p) ? 'envio' : /pag|cuota|transfer/.test(p) ? 'cuotas' : 'chat'); };
    var desc = root.querySelector('[data-store^="product-description"]') || root.querySelector('.user-content');
    var html = '';
    if (faq.length) html += '<div class="nvx-fd-fq">' + faq.map(function (f) { return '<details><summary>' + ic(f.p) + '<span>' + hEsc(f.p) + '</span></summary><div>' + hEsc(f.r) + '</div></details>'; }).join('') + '</div>';
    if (FD.extras) html += fichaExtras(FD);
    if (html) (desc || root).insertAdjacentHTML('afterend', html);
    if (FD.extras) fichaExtrasVivo();
    // Productos similares: tarjetas como las de la home, de la misma categoría (y el resto del catálogo hasta 8)
    var R = fdAcento(), SG = "'Space Grotesk','Helvetica Neue',Arial,sans-serif", VID = 'background:#f4f4f4;border-radius:18px;';
    hCss('nvx-fdr-css',
      '.nvx-fdr{padding:44px 0 30px;font-family:' + SG + '}.nvx-fdr-in{max-width:1280px;margin:0 auto;padding:0 16px}' +
      '.nvx-fdr-h{display:flex;align-items:flex-end;justify-content:space-between;margin:0 0 18px}.nvx-fdr-h h2{margin:0;font:400 19px/1.1 Unbounded,"Archivo Black",sans-serif;text-transform:uppercase;color:#111}' +
      '.nvx-fdr-h div{display:flex;gap:8px}.nvx-fdr-h button{width:34px;height:34px;border-radius:50%;border:1px solid rgba(11,11,11,.2);background:#fff;font:400 16px/1 ' + SG + ';cursor:pointer;color:#111}' +
      '.nvx-fdr-r{display:grid;grid-auto-flow:column;grid-auto-columns:46%;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;scroll-behavior:smooth}.nvx-fdr-r::-webkit-scrollbar{display:none}' +
      '@media(min-width:900px){.nvx-fdr-r{grid-auto-columns:calc((100% - 36px)/4)}.nvx-fdr-h h2{font-size:25px}}' +
      '.nvx-fdr .c{' + VID + 'padding:4px;display:flex;flex-direction:column;scroll-snap-align:start;min-width:0}.nvx-fdr .f{position:relative;display:block;border-radius:14px;overflow:hidden;background:#eaeaea;aspect-ratio:4/5}.nvx-fdr .f img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}' +
      '.nvx-fdr .f em{position:absolute;left:8px;top:8px;background:' + R + ';color:#fff;font:700 10px/1 ' + SG + ';padding:5px 7px;border-radius:5px;font-style:normal}' +
      '.nvx-fdr .n{display:block;margin:10px 8px 4px;font:400 13px/1.3 ' + SG + ';text-transform:uppercase;color:#111!important;text-decoration:none!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.nvx-fdr .p{margin:0 8px;font:500 12px/1.4 ' + SG + ';color:#555}.nvx-fdr .p s{color:#999;margin-right:6px}.nvx-fdr .p b{color:#111;font-size:14px;font-weight:700}' +
      '.nvx-fdr .a{margin:10px 2px 2px}.nvx-fdr .a a{display:flex;justify-content:center;background:#111;color:#fff!important;border-radius:999px;padding:11px 6px;font:600 10px/1 ' + SG + ';letter-spacing:.06em;text-transform:uppercase;text-decoration:none!important;white-space:nowrap}');
    var crumbs = [].slice.call(document.querySelectorAll('.breadcrumbs a.crumb')), cat = crumbs.length > 1 ? crumbs[crumbs.length - 1].getAttribute('href') : '/productos/';
    var leer = function (url) { return fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var dp = new DOMParser().parseFromString(t, 'text/html');
      return [].slice.call(dp.querySelectorAll('.js-item-product')).map(function (c) {
        var a = c.querySelector('a[href*="/productos/"]'); if (!a) return null;
        var im = c.querySelector('img'), ss = im ? (im.getAttribute('data-srcset') || im.getAttribute('srcset') || '') : '', foto = ss ? ss.split(',').pop().trim().split(' ')[0] : (im ? (im.getAttribute('data-src') || im.src) : '');
        var v = null; try { var dv = c.hasAttribute('data-variants') ? c : c.querySelector('[data-variants]'); v = dv ? JSON.parse(dv.getAttribute('data-variants'))[0] : null; } catch (e) {}
        var precio = (v && v.price_number) || hNum((c.querySelector('.js-price-display') || {}).textContent), lista = v && v.compare_at_price_number > precio ? v.compare_at_price_number : 0;
        var nom = ((c.querySelector('.js-item-name, .item-name') || {}).textContent || a.getAttribute('title') || '').trim();
        return { url: a.getAttribute('href'), nombre: nom, foto: foto.replace(/^\/\//, 'https://'), precio: precio, lista: lista };
      }).filter(function (p) { return p && p.nombre && p.foto && p.precio; });
    }).catch(function () { return []; }); };
    var aca = location.pathname;
    Promise.all([leer(cat), cat !== '/productos/' ? leer('/productos/') : Promise.resolve([])]).then(function (rs) {
      var EXs = NEVUX.excluirProductos ? new RegExp(NEVUX.excluirProductos, 'i') : null;
      var vistos = {}, ps = rs[0].concat(rs[1]).filter(function (p) { if (EXs && EXs.test(p.nombre || '')) return false; var u = p.url.replace(/^https?:\/\/[^/]+/, ''); if (vistos[u] || u === aca) return false; vistos[u] = 1; return true; }).slice(0, 8);
      if (!ps.length) return;
      var h = '<section class="nvx-fdr"><div class="nvx-fdr-in"><div class="nvx-fdr-h"><h2>' + hEsc(FD.similaresTitulo || 'Productos similares') + '</h2><div><button type="button" aria-label="Anterior">‹</button><button type="button" aria-label="Siguiente">›</button></div></div><div class="nvx-fdr-r">' +
        ps.map(function (p) { var off = p.lista ? Math.round((1 - p.precio / p.lista) * 100) : 0;
          return '<div class="c"><a class="f" href="' + hEsc(p.url) + '"><img src="' + hEsc(p.foto) + '" alt="" loading="lazy">' + (off > 0 ? '<em>-' + off + '%</em>' : '') + '</a><a class="n" href="' + hEsc(p.url) + '">' + hEsc(p.nombre) + '</a><div class="p">' + (p.lista ? '<s>' + hMoney(p.lista) + '</s>' : '') + '<b>' + hMoney(p.precio) + '</b></div><div class="a"><a href="' + hEsc(p.url) + '">Ver detalles →</a></div></div>'; }).join('') + '</div></div></section>';
      var donde = document.querySelector('#single-product, .js-product-detail');
      donde.insertAdjacentHTML('afterend', h);
      var rr = document.querySelector('.nvx-fdr-r'), bs = document.querySelectorAll('.nvx-fdr-h button');
      bs[0].addEventListener('click', function () { rr.scrollLeft -= rr.clientWidth * .9; }); bs[1].addEventListener('click', function () { rr.scrollLeft += rr.clientWidth * .9; });
    });
  }

  // ===== CABECERA Y PIE ESTILO DESTINO (premium.tema 'destino') — medidas en docs/referencias/destino.md, "Medidas exactas" =====
  // Cabecera: tarjeta flotante a 8 px de los bordes (radio 16), blanca al 62 % con desenfoque de 20 px. En la home, fija y
  // transparente con logo e íconos blancos mientras está sobre la portada. Lupa roja en círculo y cinta de anuncios adentro.
  // cabecera = { logo: 'logo negro.png', logoClaro: 'logo blanco.png', cinta: ['Envío *gratis*', ...] }
  function dsCintaItems() {
    var K = NEVUX.cabecera || {}, H = NEVUX.home || {}, D = H.destino || {};
    var it = [].concat(K.cinta || D.cinta || (NEVUX.anuncios || []).map(function (a) { return typeof a === 'string' ? a.replace(/^[^\wÁÉÍÓÚáéíóúÑñ¡¿*]+\s*/, '') : a.texto; }));
    var EV = NEVUX.evento || {}, ev = EVENTO === 'durante' ? EV.barra : EVENTO === 'antes' ? EV.barraAntes : '';
    if (ev) it.unshift(ev.replace(/^[^\wÁÉÍÓÚáéíóúÑñ¡¿*]+\s*/, ''));
    return it.filter(Boolean);
  }
  function initCabeceraDestino() {
    var P = NEVUX.premium, K = NEVUX.cabecera || {};
    if (!P || P.tema !== 'destino') return;
    var hd = document.querySelector('header[data-store="head"], header.js-head-main');
    // Ipanema: el header envuelve la barra de anuncios y el bloque [data-store="head"]; la tarjeta es el header entero
    var IP = !hd && document.querySelector('header.js-header [data-store="head"]');
    if (IP) hd = document.querySelector('header.js-header');
    if (!hd || hd.classList.contains('nvx-dh')) return;
    hd.classList.add('nvx-dh');
    if (IP) hd.classList.add('nvx-dh-ip');
    var R = (NEVUX.home && NEVUX.home.destino && NEVUX.home.destino.acento) || K.acento || '#BD0003';
    var SG = "'Space Grotesk','Helvetica Neue',Arial,sans-serif";
    if (!document.querySelector('#nvx-dh-f')) {
      var lk = document.createElement('link'); lk.id = 'nvx-dh-f'; lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Archivo:wght@400;500;700&family=Dela+Gothic+One&display=swap';
      document.head.appendChild(lk);
    }
    var B = 'html.nvx-sobre .nvx-dh';
    var claro = (function (h) { var m = /^#?([0-9a-f]{6})$/i.exec(h || ''); if (!m) return '#ff8a8c'; var n = parseInt(m[1], 16), f = function (v) { return Math.round(v + (255 - v) * 0.5); };
      return 'rgb(' + f(n >> 16 & 255) + ',' + f(n >> 8 & 255) + ',' + f(n & 255) + ')'; })(R);
    hCss('nvx-dh-css',
      '.nvx-dh{margin:8px 8px 0!important;top:8px!important;border-radius:16px;overflow:hidden;background:rgba(255,255,255,.62)!important;backdrop-filter:blur(20px) saturate(1.8);-webkit-backdrop-filter:blur(20px) saturate(1.8);' +
        'border:1px solid rgba(255,255,255,.75);box-shadow:0 1px 0 rgba(255,255,255,.55) inset,0 8px 30px rgba(0,0,0,.06);transition:background .35s ease,border-color .35s ease,box-shadow .35s ease;z-index:1000}' +
      'html.nvx-dh-home .nvx-dh{position:fixed!important;left:0;right:0;top:0!important}' +
      '.nvx-dh .head-row,.nvx-dh .nav-desktop-colors,.nvx-dh .head-logo-row,.nvx-dh .container{background:transparent!important}' +
      '.nvx-dh .head-row{display:flex!important;align-items:center;flex-wrap:wrap;gap:10px;min-height:0!important;height:auto!important;padding:10px 14px!important;max-width:none!important;width:100%!important}' +
      '.nvx-dh .head-row>*{position:static!important;margin:0!important;transform:none!important}' +
      '.nvx-dh .menu-container{order:0;flex:none}.nvx-dh .logo-container{order:1;flex:1 1 auto!important;width:auto!important;max-width:none!important;padding:0!important;text-align:left!important}' +
      '.nvx-dh #logo,.nvx-dh .logo-img-container{width:auto!important;max-width:none!important;margin:0!important;padding:0!important;text-align:left!important}' +
      (K.logo ? '.nvx-dh #logo img:not(.nvx-dh-l),.nvx-dh .logo-text{display:none!important}' : '') +
      '.nvx-dh-lg{display:inline-flex;align-items:center;position:relative}.nvx-dh-l{display:block;height:40px;width:auto;transition:opacity .35s}.nvx-dh-l.b{position:absolute;left:0;top:0;opacity:0}' +
      B + ' .nvx-dh-l.n{opacity:0}' + B + ' .nvx-dh-l.b{opacity:1}' +
      (K.logo ? '' : B + ' #logo img{filter:brightness(0) invert(1)}') +
      '.nvx-dh .utilities-container{order:2;display:flex!important;align-items:center;gap:14px;flex:none;width:auto!important}' +
      '.nvx-dh .search-container{order:3;flex:0 0 100%;display:none!important;width:100%!important;padding:4px 0 0!important}html.nvx-busca .nvx-dh .search-container{display:block!important}' +
      '.nvx-dh .search-input{border-radius:999px!important;background:rgba(255,255,255,.55)!important;border:1px solid rgba(0,0,0,.08)!important;font:400 12px ' + SG + '!important;height:40px!important}' +
      '.nvx-dh .search-submit-btn{background:transparent!important;border:0!important;right:4px!important}.nvx-dh .search-submit-btn svg,.nvx-dh .search-submit-btn *{fill:#111!important;color:#111!important}' +
      '.nvx-dh-lupa{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:' + R + ';border:0;padding:0;cursor:pointer;flex:none}.nvx-dh-lupa svg{width:15px;height:15px;stroke:#fff;fill:none;stroke-width:2.4;stroke-linecap:round}' +
      '.nvx-dh svg.utility-icon,.nvx-dh .utilities-container svg{fill:#111!important;color:#111!important;transition:fill .35s}.nvx-dh .nvx-dh-lupa svg{fill:none!important;color:#fff!important}' +
      '.nvx-dh .badge,.nvx-dh .js-cart-widget-amount{background:' + R + '!important;border-color:' + R + '!important;color:#fff!important}' +
      '@media(max-width:767px){.nvx-dh .utilities-container .js-header-utility-icon-only{display:none!important}}' +
      // Computadora: logo a la izquierda, buscador en pastilla con la lupa roja y el menú abajo
      '@media(min-width:768px){.nvx-dh .head-row{padding:14px 26px!important;gap:18px;flex-wrap:nowrap}.nvx-dh-l{height:45px}' +
        '.nvx-dh .search-container{display:block!important;order:2;flex:0 0 300px;padding:0!important}.nvx-dh .utilities-container{order:3}.nvx-dh-lupa{display:none}' +
        '.nvx-dh .nav-desktop-colors{border-top:1px solid rgba(0,0,0,.07)}.nvx-dh .nav-desktop-grid{min-height:0!important;padding:0 26px!important;max-width:none!important}' +
        '.nvx-dh .nav-desktop-list a,.nvx-dh .nav-item-container,.nvx-dh .nav-desktop-list .nav-list-link{font:500 11px/1 ' + SG + '!important;letter-spacing:.14em!important;text-transform:uppercase!important;color:#111!important}' +
        '.nvx-dh .nav-desktop-list>*{padding-top:12px!important;padding-bottom:12px!important}.nvx-dh .nav-desktop-list svg{fill:#111!important}}' +
      // Cinta adentro de la cabecera (E25)
      '.nvx-dh-c{border-top:1px solid rgba(0,0,0,.07);overflow:hidden;white-space:nowrap;text-transform:uppercase;color:#111;transition:color .35s,border-color .35s}' +
      '.nvx-dh-c>div{display:inline-flex;gap:28px;padding:7px 0;animation:nvx-dh-mq 38s linear infinite}.nvx-dh-c span{font:500 10px/1 ' + SG + ';letter-spacing:.16em}.nvx-dh-c span:before{content:"✦";margin-right:10px}' +
      '.nvx-dh-c b{color:' + R + ';font-weight:700}@keyframes nvx-dh-mq{to{transform:translateX(-50%)}}' +
      // Sobre la portada: transparente, todo en blanco
      B + '{background:rgba(255,255,255,0)!important;border-color:rgba(255,255,255,.18);box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}' +
      B + ' .utilities-container svg,' + B + ' svg.utility-icon,' + B + ' .nav-desktop-list svg{fill:#fff!important;color:#fff!important}' +
      B + ' .nav-desktop-list a,' + B + ' .nav-item-container,' + B + ' .nav-desktop-list .nav-list-link{color:#fff!important}' +
      B + ' .nav-desktop-colors{border-top-color:rgba(255,255,255,.25)}' +
      B + ' .search-input{background:rgba(255,255,255,.14)!important;border-color:rgba(255,255,255,.35)!important;color:#fff!important}' + B + ' .search-input::placeholder{color:rgba(255,255,255,.8)}' +
      B + ' .search-submit-btn svg,' + B + ' .search-submit-btn *{fill:#fff!important}' +
      B + ' .nvx-dh-c{color:#fff;border-top-color:rgba(255,255,255,.28)}' + B + ' .nvx-dh-c b{color:' + (R.toUpperCase() === '#BD0003' ? '#ff8a8c' : claro) + '}' +
      // La cinta de la home y la barra de anuncios de siempre no van: la cinta está en la cabecera
      '.nvx-dh-on .nvd-cinta,.nvx-dh-on .nvx-evbar{display:none!important}' +
      '@media (prefers-reduced-motion:reduce){.nvx-dh-c>div{animation:none}}' +
      // Ipanema: sin la barra de anuncios (la cinta va adentro), íconos y buscador propios de la plantilla
      '.nvx-dh-ip .adbar,.nvx-dh-ip .sticky-header-placeholder{display:none!important}' +
      '.nvx-dh-ip .sticky-header-wrapper{position:static!important;transform:none!important;top:auto!important;background:transparent!important;box-shadow:none!important}' +
      '.nvx-dh-ip .head-main,.nvx-dh-ip .nav-desktop-container{background:transparent!important;border:0!important}' +
      'html:not(.nvx-dh-home) header.nvx-dh-ip{position:sticky!important}' +
      '.nvx-dh-ip .utilities-group{order:2;display:flex!important;align-items:center;gap:16px;flex:none;width:auto!important;position:static!important}' +
      '.nvx-dh-ip .search-container{order:0!important;flex:none!important;display:block!important;width:auto!important;padding:0!important}' +
      '.nvx-dh-ip .logo-img-container a{display:inline-flex!important}' +
      B + '.nvx-dh-ip .header-utility,' + B + '.nvx-dh-ip .menu-container button{filter:brightness(0) invert(1)}' +
      '@media(min-width:768px){.nvx-dh-ip .head-row{padding:14px 26px!important}.nvx-dh-ip .nav-desktop-grid{padding:0 26px!important}}');
    document.documentElement.classList.add('nvx-dh-on');
    // Logo propio (negro y blanco) en lugar del de la plantilla
    var lc = hd.querySelector('#logo a, .logo-img-container a, .js-logo-container a');
    if (K.logo && lc) {
      lc.classList.add('nvx-dh-lg');
      lc.insertAdjacentHTML('beforeend', '<img class="nvx-dh-l n" src="' + hEsc(K.logo) + '" alt="' + hEsc(K.nombre || '') + '">' + (K.logoClaro ? '<img class="nvx-dh-l b" src="' + hEsc(K.logoClaro) + '" alt="">' : ''));
    }
    // Logo en 3D girando sobre sí mismo (cabecera.logo3d): capas apiladas atrás le dan grosor
    if (K.logo3d && lc && !lc.querySelector('.nvx-l3')) {
      hCss('nvx-l3-css', '.nvx-l3{display:inline-block;perspective:520px;vertical-align:middle}.nvx-l3 .r{position:relative;display:inline-block;transform-style:preserve-3d;animation:nvxL3 6s linear infinite}' +
        '.nvx-l3 .ly{display:block;position:relative}.nvx-l3 .z{position:absolute;left:0;top:0;width:100%;height:100%;filter:brightness(.42);pointer-events:none}' +
        '@keyframes nvxL3{to{transform:rotateY(360deg)}}@media (prefers-reduced-motion:reduce){.nvx-l3 .r{animation:none}}');
      var l3 = document.createElement('span'); l3.className = 'nvx-l3';
      var l3r = document.createElement('span'); l3r.className = 'r';
      var ly = document.createElement('span'); ly.className = 'ly';
      while (lc.firstChild) ly.appendChild(lc.firstChild);
      for (var zk = 6; zk >= 1; zk--) { var cp = ly.cloneNode(true); cp.className = 'ly z'; cp.setAttribute('aria-hidden', 'true'); cp.style.transform = 'translateZ(' + (-zk * 0.7).toFixed(1) + 'px)'; [].forEach.call(cp.querySelectorAll('img'), function (im) { im.alt = ''; }); l3r.appendChild(cp); }
      l3r.appendChild(ly); l3.appendChild(l3r); lc.appendChild(l3);
    }
    // Lupa roja (celular): abre el buscador adentro de la tarjeta
    // Toluca: el buscador es una ventana propia (sin campo en la cabecera) y la barra de anuncios va adentro del header:
    // se deja su lupa y se oculta la barra (la cinta de Nevux ya dice lo mismo)
    var TL = !IP && !!hd.querySelector('.js-search-button.js-fullscreen-modal-open');
    if (TL) hCss('nvx-dh-tl-css', '.nvx-dh .js-adbar,.nvx-dh .section-adbar{display:none!important}.nvx-dh .menu-and-banners-row{background:transparent!important}');
    var ut = IP || TL ? null : hd.querySelector('.utilities-container');
    if (ut) {
      ut.insertAdjacentHTML('afterbegin', '<button type="button" class="nvx-dh-lupa" aria-label="Buscar"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.6-4.6"/></svg></button>');
      ut.querySelector('.nvx-dh-lupa').addEventListener('click', function () {
        var on = document.documentElement.classList.toggle('nvx-busca');
        var inp = hd.querySelector('.search-input'); if (on && inp) setTimeout(function () { inp.focus(); }, 50);
      });
    }
    // Cinta adentro de la cabecera, con la palabra clave en rojo
    var it = dsCintaItems();
    if (it.length) {
      var c = it.map(function (t) { return '<span>' + hEsc(t).replace(/\*([^*]+)\*/g, '<b>$1</b>') + '</span>'; }).join('');
      hd.insertAdjacentHTML('beforeend', '<div class="nvx-dh-c"><div>' + c + c + c + c + '</div></div>');
    }
    // Home: cabecera fija y transparente mientras está sobre la portada
    if (window.LS && LS.template === 'home') {
      document.documentElement.classList.add('nvx-dh-home');
      var sobre = function () {
        var hero = document.querySelector('.nvd-hero, .nvq');
        var on = !!hero && window.scrollY < hero.offsetTop + hero.offsetHeight - hd.offsetHeight - 16;
        document.documentElement.classList.toggle('nvx-sobre', on);
      };
      window.addEventListener('scroll', sobre, { passive: true });
      window.addEventListener('resize', sobre);
      sobre(); setTimeout(sobre, 300); setTimeout(sobre, 1500);
    }
  }

  // Pie estilo Destino: negro #0B0B0B, títulos en Dela Gothic One y textos en mayúsculas al 78 %
  function initPieDestino() {
    var P = NEVUX.premium;
    if (!P || P.tema !== 'destino') return;
    var ft = document.querySelector('footer[data-store="footer"], footer.js-footer, [data-store="footer"]');
    if (!ft || ft.classList.contains('nvx-df')) return;
    ft.classList.add('nvx-df');
    var F = '.nvx-df', PF = (NEVUX.marca && NEVUX.marca.pie) || '#0B0B0B';
    hCss('nvx-df-css',
      F + ',' + F + ' .footer-colors,' + F + ' [class*="footer-"]:not(.footer-legal):not(.js-footer-legal){background:' + PF + '!important;background-color:' + PF + '!important;border-color:rgba(255,255,255,.12)!important}' +
      F + '{margin-top:0!important;border-top:0!important;box-shadow:none!important;color:#fff}' + F + ' *{font-family:Archivo,"Helvetica Neue",Arial,sans-serif}' +
      F + ' h2,' + F + ' h3,' + F + ' h4,' + F + ' .h1,' + F + ' .h2,' + F + ' .h3,' + F + ' .h4,' + F + ' .h5,' + F + ' .h6,' + F + ' .footer-title,' + F + ' .font-big{font-family:"Dela Gothic One","Archivo Black",sans-serif!important;font-weight:400!important;letter-spacing:.02em!important;color:#fff!important;text-transform:uppercase}' +
      F + ' a,' + F + ' p,' + F + ' span,' + F + ' li,' + F + ' small{color:rgba(255,255,255,.78)!important;text-transform:uppercase;letter-spacing:.08em;font-size:12px}' + F + ' a:hover{color:#fff!important}' +
      F + ' svg,' + F + ' svg *{fill:#fff!important}' +
      // Íconos de redes en círculo blanco (Toluca): el ícono va oscuro para que se vea
      F + ' .icon-circle{background:#fff!important}' + F + ' .icon-circle svg,' + F + ' .icon-circle svg *{fill:#111!important}' +
      F + ' input[type=email],' + F + ' input[type=text]{background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,255,255,.25)!important;border-radius:999px!important;color:#fff!important}' + F + ' input::placeholder{color:rgba(255,255,255,.6)!important}' +
      F + ' input[type=submit],' + F + ' button{background:transparent!important;border:1px solid rgba(255,255,255,.5)!important;border-radius:999px!important;color:#fff!important}' +
      F + ' .footer-legal,' + F + ' .js-footer-legal{background:linear-gradient(180deg,#0B0B0B 0%,#121212 58%,#1C1C1C 100%)!important;border-top:0!important}' +
      F + ' .footer-legal *,' + F + ' .js-footer-legal *{color:rgba(255,255,255,.82)!important}' + F + ' .footer-legal a,' + F + ' .js-footer-legal a{color:#fff!important;text-decoration:underline!important;text-underline-offset:2px}');
  }

  // ===== CARRITO ESTILO DESTINO (NEVUX.carrito) =====
  // Se suma al carrito lateral de la plantilla (#modal-cart, igual en Recife, Brasilia y las demás):
  // "Tu pedido sale hoy/mañana" (con los datos reales de envío), barra de envío gratis que se llena con el subtotal real
  // y "Ya lo vivieron" con reseñas reales. carrito = { envioGratis: 120000, resenas: [...], acento: '#e3262f' } o true.
  function initCarrito() {
    var CG = NEVUX.carrito;
    var NOC = (NEVUX.marca && NEVUX.marca.noche) || '#0d1b2a';
    if (!CG) return;
    CG = CG === true ? {} : CG;
    // Sugeridos: si todavía no hay productos guardados, se traen del catálogo una sola vez
    if (CG.sugeridos) { try { var c2 = JSON.parse(sessionStorage.getItem('nvx-prods2') || 'null'); if (!(c2 && c2.t > Date.now() - 1800000 && c2.l && c2.l.length)) fetch('/productos/').then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), vistos = {};
      var l = [].slice.call(d.querySelectorAll('.js-item-product, .js-product-container')).map(productoDeTarjeta).filter(function (x) { if (!x || !x.nombre || vistos[x.url]) return false; vistos[x.url] = 1; return true; });
      if (l.length) { sessionStorage.removeItem('nvx-prods'); sessionStorage.setItem('nvx-prods2', JSON.stringify({ t: Date.now(), l: l.slice(0, 40) })); }
    }).catch(function () {}); } catch (e) {} }
    // Niveles (carrito.niveles: [{ monto, texto, corto, listo }]): la barra se llena hasta el último y marca cada meta (compra mínima, envío a sucursal, a domicilio)
    var NIV = (CG.niveles || []).filter(function (n) { return n && n.monto > 0; }).sort(function (a, b) { return a.monto - b.monto; });
    var monto = NIV.length ? NIV[NIV.length - 1].monto : (CG.envioGratis || NEVUX.envioGratisDesde || 0), A = CG.acento || (NEVUX.home && NEVUX.home.destino && NEVUX.home.destino.acento) || '#e3262f';
    var RS = (CG.resenas || (NEVUX.home && NEVUX.home.destino && NEVUX.home.destino.resenas && NEVUX.home.destino.resenas.items) || NEVUX.resenas || []).filter(function (r) { return r && r.texto; });
    var M = ':is(#modal-cart,#ajax-cart-details).nvx-cart-hogar ', HSG = "'Space Grotesk','Helvetica Neue',Arial,sans-serif", HDG = "'Dela Gothic One','Archivo Black',Impact,sans-serif";
    if (CG.estilo === 'hogar' && !document.querySelector('#nvx-fd-f')) {
      var lkc = document.createElement('link'); lkc.id = 'nvx-fd-f'; lkc.rel = 'stylesheet';
      lkc.href = 'https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Space+Grotesk:wght@400;500;600;700&family=Unbounded:wght@400&family=Archivo:wght@400;600&display=swap';
      document.head.appendChild(lkc);
    }
    hCss('nvx-cg-css',
      (CG.estilo === 'hogar' ?
        // Carrito de Hogar Digital: panel azul noche con tarjetas blancas (referencia: carrito en tarjetas de una tienda de ropa, pasado a la marca)
        M + '{background:' + NOC + '!important;color:#fff;font-family:' + HSG + '}' +
        M + '.modal-header{background:' + NOC + '!important;border-bottom:1px solid rgba(255,255,255,.1)!important;padding:18px 20px!important}' +
        M + '.modal-title{font:400 24px/1 ' + HDG + '!important;letter-spacing:-.5px;text-transform:uppercase;color:#fff!important;display:flex;align-items:center;gap:10px}' +
        M + '.nvx-hg-cnt{display:inline-grid;place-items:center;min-width:26px;height:26px;padding:0 6px;border-radius:7px;background:' + A + ';color:#fff;font:700 14px/1 ' + HSG + ';letter-spacing:0}' +
        M + '.modal-close,' + M + '.modal-close svg{color:#fff!important;fill:#fff!important}' +
        M + '.modal-body{background:' + NOC + '!important;padding:14px 16px 24px!important}' +
        // Linkedman (#ajax-cart-details): mismas piezas con otros nombres
        M + '.modal-xs-dialog,' + M + '.modal-content,' + M + '.ajax-cart-body{background:' + NOC + '!important;color:#fff}' + M + '.ajax-cart-body{padding:14px 16px 24px!important}' +
        M + '.modal-xs-header{background:' + NOC + '!important;border-bottom:1px solid rgba(255,255,255,.1)!important;padding:18px 20px!important;text-decoration:none!important}' + M + '.modal-xs-header svg{fill:#fff!important;color:#fff!important}' +
        M + '.modal-xs-header-text,' + M + '.modal-right-header h4{font:400 22px/1 ' + HDG + '!important;letter-spacing:-.5px;text-transform:uppercase;color:#fff!important;text-decoration:none!important;display:inline-flex;align-items:center;gap:10px}' +
        M + '.lg .nvx-lgp{display:inline-grid!important;place-items:center;height:26px;min-width:46px;padding:0 6px!important;background:#fff!important;border-radius:6px}' + M + '.lg .nvx-lgp svg{height:14px;width:auto}' +
        M + '.ajax-cart-table{float:none!important;width:100%!important}' + M + '.ajax-cart-table-header{display:none!important}' +
        M + '.js-ajax-cart-list{padding:0!important;background:transparent!important}' +
        M + '.js-fullscreen-modal-close.btn-link{color:#f3dcb4!important;font:600 13px/1.2 ' + HSG + '!important;letter-spacing:.04em;text-decoration:underline!important;text-underline-offset:4px}' +
        M + '.js-ajax-cart-list .cart-item{display:grid!important;grid-template-columns:92px minmax(0,1fr);gap:14px;margin:0 0 10px!important;padding:12px!important;background:#fff;border-radius:18px;color:' + NOC + '}' +
        M + '.cart-item-image-container,' + M + '.js-ajax-cart-list .cart-item>.col-2{width:92px!important;min-width:92px;max-width:none!important;flex:none!important;padding:0!important;position:relative}' + M + '.cart-item-image-container img,' + M + '.js-ajax-cart-list .cart-item>.col-2 img{width:92px!important;height:92px!important;max-width:none!important;object-fit:cover;border-radius:12px;display:block}' + M + '.js-ajax-cart-list .cart-item>.col-10{max-width:100%!important;flex:none!important;padding:0!important;min-width:0}' +
        M + '.cart-item-info-container{min-width:0;width:auto!important;max-width:100%!important;padding:0!important}' + M + '.js-ajax-cart-list .cart-item>*{min-width:0}' + M + '.cart-item-product-info{position:relative}' +
        M + '.cart-item-name-container{padding-right:52px;margin:0!important}' +
        M + '.cart-item-name{display:block;font:400 14.5px/1.2 ' + HDG + '!important;text-transform:uppercase;color:' + NOC + '!important;letter-spacing:-.2px}' +
        M + '.cart-item-variant{display:inline-block;margin-top:4px;font:600 11.5px/1.3 ' + HSG + ';letter-spacing:.06em;text-transform:uppercase;color:' + NOC + ';border-bottom:1.5px solid ' + NOC + '}' +
        M + '.cart-item-label{margin:6px 0 0!important;font:600 11.5px/1.2 ' + HSG + '!important;color:' + A + '!important}' + M + '.cart-item-label svg{width:15px;height:15px;margin-right:4px}' +
        M + '.cart-item-delete{position:absolute;top:0;right:0}' + M + '.cart-item-delete-button{padding:0!important;font:500 12px ' + HSG + '!important;color:#8a94a3!important;text-decoration:none!important}' +
        M + '.cart-item-totals-container{display:flex!important;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:6px 8px;margin-top:10px}' +
        M + '.cart-item-quantity .js-quantity{margin:0!important;border:0!important;border-bottom:1.5px solid ' + NOC + '!important;border-radius:0!important;width:104px}' +
        M + '.cart-item-quantity .js-quantity>div{display:grid;grid-template-columns:32px 1fr 32px;align-items:center}' +
        M + '.cart-item-quantity .js-cart-quantity-btn{width:32px!important;height:34px!important;padding:0!important;display:grid!important;place-items:center;color:' + NOC + '}' +
        M + '.cart-item-quantity .js-cart-quantity-input{border:0!important;background:transparent!important;text-align:center;font:700 16px ' + HSG + '!important;color:' + NOC + '!important;height:34px}' +
        M + '.cart-item-subtotal{text-align:right;min-width:0;margin-left:auto}' + M + '.cart-item-subtotal .js-cart-item-subtotal{font:400 16px/1.1 ' + HDG + '!important;color:' + NOC + '!important;letter-spacing:-.4px}' +
        M + '.cart-item-subtotal .price-compare,' + M + '.js-cart-item-subtotal-compare-price-container{font-size:12px!important;color:#8a94a3!important}' +
        M + '.js-fulfillment-info.cart-fulfillment-info{margin:14px 0 0!important;padding:14px!important;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:16px}' +
        M + '.js-fulfillment-info .form-label,' + M + '.js-fulfillment-info .font-small,' + M + '.js-fulfillment-info a,' + M + '.js-fulfillment-info span,' + M + '.js-fulfillment-info strong{color:#fff!important}' +
        M + '.form-control-container .form-control,' + M + '.js-coupon-form input{background:#fff!important;color:' + NOC + '!important;border-radius:10px!important}' +
        M + '.btn-inline,' + M + '.js-coupon-form button{border-radius:10px!important;background:' + A + '!important;color:#fff!important;border:0!important}' +
        M + '[data-store="coupon-input"]{padding:14px 2px!important;margin:6px 0 0!important;border-bottom:1px solid rgba(255,255,255,.12)!important}' + M + '[data-store="coupon-input"] *{color:#fff!important}' + M + '[data-store="coupon-input"] input{color:' + NOC + '!important}' + M + '[data-store="coupon-input"] svg{fill:#fff!important;color:#fff!important}' +
        M + '.cart-totals-container{color:#fff!important;border:0!important}' + M + '.cart-totals-container *{color:inherit}' + M + '.cart-subtotals-container{opacity:.7}' +
        M + '.cart-total{margin:14px 0 4px!important;align-items:end}' + M + '.cart-total-label{font:700 13px ' + HSG + '!important;letter-spacing:.2em;text-transform:uppercase}' + M + '.js-cart-total{font:400 32px/1 ' + HDG + '!important;letter-spacing:-1px}' +
        M + '.payment-discount-price-cart-container{display:none!important}' +
        M + '.js-ajax-cart-submit{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important}' +
        M + '.nvx-cg-info,' + M + '.nvx-cg-pay{display:none!important}' +
        // La barra de envío gratis de la plantilla (Ipanema) se reemplaza por la de Nevux
        (monto ? M + '.cart-summary-free-shipping-bar{display:none!important}' : '') +
        M + '.nvx-cg-eg{background:#fff;border-radius:18px;padding:16px 16px 12px;margin:0 0 10px;color:' + NOC + '}' + M + '.nvx-cg-e{font:500 14px/1.35 ' + HSG + '!important;color:' + NOC + '}' + M + '.nvx-cg-e span b{color:' + NOC + '!important;font-weight:700}' + M + '.nvx-cg-e.ok span{color:' + A + '!important;font-weight:700}' + M + '.nvx-cg-e svg{display:none}' +
        M + '.nvx-cg-b{height:5px!important;margin:16px 0 10px!important;background:#e3e8ee!important}' + M + '.nvx-cg-b em{right:auto!important;left:var(--p,0%);margin-left:-15px;width:30px!important;height:22px!important;margin-top:-11px!important;border:0!important;border-radius:6px!important;background:' + A + '!important;color:#fff!important;font:800 10px/1 ' + HSG + '!important;transition:left .7s cubic-bezier(.2,.8,.2,1)}' + M + '.nvx-cg-b em:before{content:"' + hEsc((CG && CG.marcador) || 'HD') + '"}' + M + '.nvx-cg-b em{font-size:0!important}' + M + '.nvx-cg-b em:before{font-size:10px}' + M + '.nvx-cg-b.ok em{background:#16a34a!important}' +
        M + '.nvx-cg-lb{display:flex!important;justify-content:space-between;font:600 10.5px/1 ' + HSG + ';letter-spacing:.12em;text-transform:uppercase;color:#8a94a3}' +
        M + '.nvx-cg-d{background:#fff!important;border:0!important;border-radius:16px!important;padding:12px 14px!important;color:' + NOC + '!important;font:500 13px/1.35 ' + HSG + '!important}' + M + '.nvx-cg-d b{color:' + A + '!important}' + M + '.nvx-cg-d svg{color:' + A + '!important}' +
        M + '.nvx-cg-d em{display:block;font-style:normal;font-size:11.5px;color:#5b6777;margin-top:2px}' + M + '.nvx-cg-d em b{font-variant-numeric:tabular-nums;color:' + NOC + '!important}' +
        '.nvx-hg-tr>small,.nvx-hg-pg>small{display:block;font:700 10.5px/1 ' + HSG + ';letter-spacing:.22em;text-transform:uppercase;color:rgba(255,255,255,.6);margin:16px 2px 9px}' +
        '.nvx-hg-tr .rr{display:grid;grid-auto-flow:column;grid-auto-columns:100%;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;scroll-behavior:smooth}.nvx-hg-tr .rr::-webkit-scrollbar{display:none}' +
        '.nvx-hg-tr .rr>div{scroll-snap-align:start;display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;padding:14px;color:' + NOC + '}' +
        '.nvx-hg-tr .rr i{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:' + NOC + ';color:#fff}.nvx-hg-tr .rr svg{width:20px;height:20px}' +
        '.nvx-hg-tr .rr b{display:block;font:700 14px/1.2 ' + HSG + '}.nvx-hg-tr .rr span{display:block;font:400 13px/1.35 ' + HSG + ';color:#5b6777;margin-top:2px}' +
        '.nvx-hg-tr .dots{display:flex;justify-content:center;gap:6px;margin-top:10px}.nvx-hg-tr .dots i{width:7px;height:7px;border-radius:9px;background:rgba(255,255,255,.3);transition:width .3s,background .3s}.nvx-hg-tr .dots i.on{width:22px;background:' + A + '}' +
        '.nvx-hg-pg{margin-top:6px}.nvx-hg-pg a{display:block;margin:0 0 10px;text-decoration:none!important;border-radius:4px;overflow:hidden}' +
        '.nvx-hg-pg .tp{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:16px 16px 12px}.nvx-hg-pg .tp b{display:block;font:400 17px/1.1 ' + HDG + ';text-transform:uppercase;letter-spacing:-.3px}.nvx-hg-pg .tp span{display:block;font:500 12.5px/1.3 ' + HSG + ';margin-top:4px}' +
        '.nvx-hg-pg .nvx-hg-cu{display:inline-block;margin-top:8px;font:800 11.5px/1 ' + HSG + ';font-style:normal;letter-spacing:.06em;text-transform:uppercase;background:' + NOC + ';color:#fff!important;border-radius:6px;padding:6px 9px}' +
        '.nvx-hg-pg .tp strong{font:400 22px/1 ' + HDG + ';letter-spacing:-.6px;white-space:nowrap}' +
        '.nvx-hg-pg .bt{display:flex;justify-content:space-between;align-items:center;margin:0 16px;padding:13px 0 15px;border-top:1px solid rgba(13,27,42,.14);font:700 12.5px/1 ' + HSG + ';letter-spacing:.2em;text-transform:uppercase}' +
        '.nvx-hg-pg .on{background:#fff;color:' + NOC + '!important}.nvx-hg-pg .on *{color:' + NOC + '}' +
        '.nvx-hg-pg .tr{background:' + A + ';color:#fff!important}.nvx-hg-pg .tr *{color:#fff!important}.nvx-hg-pg .tr .bt{border-color:rgba(255,255,255,.3)}.nvx-hg-pg .tr i{font-style:normal;background:' + NOC + ';border-radius:6px;padding:3px 7px;font:700 13px/1 ' + HSG + ';margin-left:6px;vertical-align:3px}' +
        '.nvx-hg-pg .pp{text-align:right}.nvx-hg-pg .pp s{display:block;font:500 13px/1 ' + HSG + ';opacity:.75;margin-bottom:6px}' +
        '.nvx-hg-pg .wa{background:transparent;border:1.5px solid rgba(255,255,255,.35)!important;color:#fff!important}.nvx-hg-pg .wa *{color:#fff!important}' +
        '.nvx-hg-pg .wa .bt{border-color:rgba(255,255,255,.25)}' +
        '.nvx-hg-pg .lg{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:4px}.nvx-hg-pg .lg span{background:#fff;color:' + NOC + '!important;border-radius:6px;padding:6px 9px;font:700 10.5px/1 ' + HSG + ';letter-spacing:.04em}' +
        'body.nvx-cart-hogar-open .nvx-bar{display:none!important}' +
        '@media(max-width:767px){:is(#modal-cart,#ajax-cart-details).nvx-cart-hogar{width:100%!important;max-width:none!important}}': '') +
      ':is(#modal-cart,#ajax-cart-details).nvx-cart-hogar .nvx-cg-d{background:#eef7fd;border:1px solid rgba(52,152,219,.18);color:#17324d}:is(#modal-cart,#ajax-cart-details).nvx-cart-hogar .nvx-cg-d svg{color:' + A + '}:is(#modal-cart,#ajax-cart-details).nvx-cart-hogar .nvx-cg-d b{color:#1671a8}' +
      '.nvx-cg-d{display:flex;align-items:center;gap:8px;margin:0 0 12px;background:#f4f4f4;border-radius:10px;padding:10px 12px;font:500 12.5px/1.3 Inter,' + FONT + ';color:#333}.nvx-cg-d svg{flex:none;width:17px;height:17px;color:#777}.nvx-cg-d b{color:#15803d;font-weight:700}' +
      '.nvx-cg{margin:12px 0 4px;font-family:Inter,' + FONT + ';color:#111}' +
      '.nvx-cg-info{display:flex;align-items:flex-start;gap:9px;margin:0 0 12px;padding:11px 12px;border:1px solid #e5e7eb;border-radius:10px;background:#fafafa;font:500 12px/1.35 Inter,' + FONT + ';color:#333}.nvx-cg-info svg{flex:none;width:17px;height:17px;color:' + A + '}.nvx-cg-info b{display:block;color:#111;font-size:12.5px}.nvx-cg-info span{display:block;color:#666;font-weight:400;margin-top:2px}' +
      '.nvx-cg-e{display:flex;align-items:center;justify-content:space-between;gap:10px;font:700 13px/1.3 Inter,' + FONT + '}.nvx-cg-e span b{color:' + A + '}.nvx-cg-e.ok span{color:' + A + '}.nvx-cg-e svg{flex:none;width:20px;height:20px;color:' + A + '}' +
      '.nvx-cg-b s{position:absolute;z-index:2;top:-3px;width:2px;height:10px;margin-left:-1px;background:rgba(0,0,0,.28);border-radius:2px;text-decoration:none}' +
      '.nvx-cg-nv{display:flex;justify-content:space-between;gap:6px;margin:2px 0}.nvx-cg-nv span{flex:1;font:600 10.5px/1.25 Inter,' + FONT + ';color:#8a8a8a;text-align:center}.nvx-cg-nv span:first-child{text-align:left}.nvx-cg-nv span:last-child{text-align:right}' +
      '.nvx-cg-nv b{display:block;font-size:12px;color:#555}.nvx-cg-nv span.ok,.nvx-cg-nv span.ok b{color:' + A + '}.nvx-cg-nv span.ok b:before{content:"✓ "}' +
      '.nvx-cg-b{position:relative;height:4px;background:#ececec;border-radius:4px;margin:8px 22px 14px 0}.nvx-cg-b i{position:absolute;left:0;top:0;bottom:0;width:0;background:' + A + ';border-radius:4px;transition:width .7s cubic-bezier(.2,.8,.2,1)}' +
      '.nvx-cg-b em{position:absolute;right:-22px;top:50%;width:18px;height:18px;margin-top:-9px;border-radius:4px;background:#fff;border:1.5px solid #ccc;font-style:normal;display:grid;place-items:center;color:#fff;font-size:11px;transition:background-color .3s,border-color .3s}' +
      '.nvx-cg-b.ok em{background:' + A + ';border-color:' + A + '}' + '.nvx-cg-lb{display:none}' +
      '.nvx-cg-r>small{display:block;font:700 9.5px/1 Inter,' + FONT + ';letter-spacing:.2em;text-transform:uppercase;color:#888;margin:4px 0 8px}' +
      '.nvx-cg-rr{display:grid;grid-auto-flow:column;grid-auto-columns:78%;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:4px}.nvx-cg-rr::-webkit-scrollbar{display:none}' +
      '.nvx-cg-rr>div{scroll-snap-align:start;border:1px solid #eee;border-radius:12px;padding:10px 12px;background:#fff}.nvx-cg-rr .u{display:flex;align-items:center;gap:8px}.nvx-cg-rr .u i{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#111;color:#fff;font:800 11px Inter,sans-serif;font-style:normal}' +
      '.nvx-cg-rr .u b{font:700 12px Inter,sans-serif}.nvx-cg-rr .u small{display:block;font-size:10px;color:#888}.nvx-cg-rr .s{color:#f5a623;font-size:11px;letter-spacing:.08em;margin:6px 0 4px}.nvx-cg-rr p{margin:0;font-size:12px;line-height:1.4;color:#444}' +
      '.nvx-cg-pay{display:grid;gap:7px;margin:14px 0 2px}.nvx-cg-pay a{display:flex;align-items:center;justify-content:center;min-height:44px;border-radius:9px;padding:10px 12px;text-decoration:none!important;font:700 11px/1 Inter,' + FONT + ';letter-spacing:.08em;text-transform:uppercase}.nvx-cg-pay .online{background:' + A + ';color:#fff!important}.nvx-cg-pay .transfer{border:1px solid rgba(52,152,219,.35);background:#eef7fd;color:#1671a8!important}');
    var CAMION = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 5h13v11h-13zM14.5 9h4l3 3.5V16h-7"/><circle cx="5.5" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/></svg>';
    // Cuándo sale el pedido, con los datos reales de envío (NEVUX.envio: corte y días de despacho)
    var despacho = function () {
      var E = NEVUX.envio; if (!E || !E.dias) return '';
      var ar = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' }));
      if (E.dias.indexOf(ar.getDay()) > -1 && ar.getHours() < E.corte) return 'Tu pedido <b>sale hoy</b> si comprás antes de las ' + E.corte + ' h';
      var d = new Date(ar), n = 0; do { d.setDate(d.getDate() + 1); n++; } while (E.dias.indexOf(d.getDay()) < 0 && n < 8);
      var DL = ['el domingo', 'el lunes', 'el martes', 'el miércoles', 'el jueves', 'el viernes', 'el sábado'];
      return 'Tu pedido <b>sale ' + (n === 1 ? 'mañana' : DL[d.getDay()]) + '</b> a primera hora';
    };
    var armar = function (modal) {
      var lista = modal.querySelector('.js-ajax-cart-list');
      if (!lista) return;
      // El carrito que se abre al agregar usa columnas .col-2/.col-10: se les da la estructura de foto e info
      [].forEach.call(lista.querySelectorAll('.cart-item>.col-2'), function (c) { c.classList.add('cart-item-image-container'); });
      [].forEach.call(lista.querySelectorAll('.cart-item>.col-10'), function (c) { c.classList.add('cart-item-info-container'); });
      var sub = modal.querySelector('.js-cart-subtotal, .js-ajax-cart-total');
      var total = sub ? hNum(sub.textContent) : 0;
      var vacio = !total || !lista.querySelector('*');
      var dsp = modal.querySelector('.nvx-cg-d'), box = modal.querySelector('.nvx-cg');
      if (!dsp && CG.despacho !== false) { var t = despacho(); if (t) { lista.insertAdjacentHTML('beforebegin', '<div class="nvx-cg-d">' + CAMION + '<span>' + t + '</span></div>'); dsp = modal.querySelector('.nvx-cg-d'); } }
      if (!box) {
        var infoEnvio = !monto ? '<div class="nvx-cg-info">' + CAMION + '<div><b>Calculá el costo de envío</b><span>Ingresá tu código postal y te mostramos las opciones disponibles para tu zona.</span></div></div>' : '';
        lista.insertAdjacentHTML('afterend', '<div class="nvx-cg">' + infoEnvio + (monto ? '<div class="nvx-cg-eg"><div class="nvx-cg-e"><span></span>' + CAMION + '</div><div class="nvx-cg-b"><i></i><em>✓</em>' + NIV.slice(0, -1).map(function (n) { return '<s style="left:' + (n.monto / monto * 100).toFixed(1) + '%"></s>'; }).join('') + '</div>' +
          (NIV.length ? '<div class="nvx-cg-nv">' + NIV.map(function (n) { return '<span data-m="' + n.monto + '"><b>' + hMoney(n.monto) + '</b>' + hEsc(n.corto || n.texto) + '</span>'; }).join('') + '</div>' : '<div class="nvx-cg-lb"><span>$0</span><span>Envío gratis · ' + hMoney(monto) + '</span></div>') + '</div>' : '') +
          (RS.length ? '<div class="nvx-cg-r"><small>' + hEsc(CG.resenasTitulo || 'Ya lo vivieron') + '</small><div class="nvx-cg-rr">' + RS.slice(0, 8).map(function (r) {
            var n = Math.max(1, Math.min(5, r.estrellas || 5));
            return '<div><div class="u"><i>' + hEsc((r.nombre || '?').charAt(0)) + '</i><div><b>' + hEsc(r.nombre) + '</b><small>' + hEsc(r.verificada ? 'Compra verificada' : (r.producto || '')) + '</small></div></div><div class="s">' + '★★★★★'.slice(0, n) + '</div><p>' + hEsc(r.texto) + '</p></div>';
          }).join('') + '</div></div>' : '') + '</div>');
        box = modal.querySelector('.nvx-cg');
      }
      // Sugeridos: "Sumá y llegá al envío gratis" con productos reales de la tienda (carrito.sugeridos)
      if (CG.sugeridos && !box.querySelector('.nvx-cg-sg')) {
        var SP = []; try { SP = (JSON.parse(sessionStorage.getItem('nvx-prods2') || 'null') || {}).l || []; } catch (e) {}
        var EXc = NEVUX.excluirProductos ? new RegExp(NEVUX.excluirProductos, 'i') : null;
        var enCarro = [].map.call(lista.querySelectorAll('.cart-item-name'), function (x) { return x.textContent.trim().toLowerCase(); });
        SP = SP.filter(function (x) { return x && x.nombre && x.url && x.foto && !(EXc && EXc.test(x.nombre)) && enCarro.indexOf(x.nombre.trim().toLowerCase()) < 0; }).slice(0, 8);
        if (SP.length) {
          hCss('nvx-cg-sg-css', ':is(#modal-cart,#ajax-cart-details) .nvx-cg-sg{margin:0 0 10px}:is(#modal-cart,#ajax-cart-details) .nvx-cg-sg>small{display:block;font:700 11px/1 ' + HSG + ';letter-spacing:.14em;text-transform:uppercase;color:#fff;opacity:.75;margin:6px 2px 10px}' +
            ':is(#modal-cart,#ajax-cart-details) .nvx-cg-sg .rw{display:grid;grid-auto-flow:column;grid-auto-columns:132px;gap:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}:is(#modal-cart,#ajax-cart-details) .nvx-cg-sg .rw::-webkit-scrollbar{display:none}' +
            ':is(#modal-cart,#ajax-cart-details) .nvx-cg-sg a{display:flex;flex-direction:column;background:#fff;border-radius:14px;padding:8px;color:' + NOC + '!important;text-decoration:none!important}:is(#modal-cart,#ajax-cart-details) .nvx-cg-sg img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px;margin-bottom:7px}' +
            ':is(#modal-cart,#ajax-cart-details) .nvx-cg-sg b{font:600 12px/1.25 ' + HSG + ';display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:30px;text-transform:none}:is(#modal-cart,#ajax-cart-details) .nvx-cg-sg span{font:700 14px/1 ' + HSG + ';margin-top:6px}' +
            ':is(#modal-cart,#ajax-cart-details) .nvx-cg-sg em{font:700 11px/1 ' + HSG + ';font-style:normal;letter-spacing:.08em;text-transform:uppercase;color:#fff;background:' + A + ';border-radius:999px;padding:7px 0;text-align:center;margin-top:8px}');
          var eg = box.querySelector('.nvx-cg-eg');
          (eg || box.firstChild).insertAdjacentHTML(eg ? 'afterend' : 'beforebegin', '<div class="nvx-cg-sg"><small>' + hEsc(CG.sugeridosTitulo || 'Sumá y llegá al envío gratis') + '</small><div class="rw">' + SP.map(function (x) {
            return '<a href="' + hEsc(x.url) + '"><img src="' + hEsc(x.foto) + '" alt="" loading="lazy"><b>' + hEsc(x.nombre) + '</b><span>' + hEsc(x.precio) + '</span><em>+ Sumar</em></a>';
          }).join('') + '</div></div>');
        }
      }
      if (!box.querySelector('.nvx-cg-pay') && NEVUX.whatsapp) {
        var nombre = (lista.querySelector('a') || {}).textContent || 'mi pedido';
        box.insertAdjacentHTML('beforeend', '<div class="nvx-cg-pay"><a class="online" href="/comprar/">Iniciar compra online</a><a class="transfer" target="_blank" rel="noopener" href="https://wa.me/' + hEsc(NEVUX.whatsapp) + '?text=' + encodeURIComponent('Hola! Quiero consultar opciones de pago para ' + nombre.trim() + ' ' + location.href) + '">Consultar otro medio de pago</a></div>');
      }
      box.style.display = vacio ? 'none' : ''; if (dsp) dsp.style.display = vacio ? 'none' : '';
      if (monto && !vacio) {
        var falta = monto - total, ok = falta <= 0;
        box.querySelector('.nvx-cg-e').classList.toggle('ok', ok);
        var sgb = box.querySelector('.nvx-cg-sg'); if (sgb) sgb.style.display = ok ? 'none' : '';
        if (NIV.length) {
          var sig = NIV.filter(function (n) { return total < n.monto; })[0], hecho = NIV.filter(function (n) { return total >= n.monto; }).pop();
          box.querySelector('.nvx-cg-e span').innerHTML = sig ? (hecho && hecho.listo ? hEsc(hecho.listo) + ' · ' : '') + 'Te faltan <b>' + hMoney(sig.monto - total) + '</b> para ' + hEsc(sig.texto) : hEsc(NIV[NIV.length - 1].listo || '¡Llegaste!');
          [].forEach.call(box.querySelectorAll('.nvx-cg-nv span'), function (x) { x.classList.toggle('ok', total >= +x.getAttribute('data-m')); });
        } else
        box.querySelector('.nvx-cg-e span').innerHTML = ok ? '¡Genial! Tenés envío gratis' : 'Te faltan <b>' + hMoney(falta) + '</b> para el envío gratis';
        box.querySelector('.nvx-cg-b').classList.toggle('ok', ok);
        box.querySelector('.nvx-cg-b i').style.width = Math.min(100, Math.round(total / monto * 100)) + '%';
        box.querySelector('.nvx-cg-b').style.setProperty('--p', Math.min(100, Math.round(total / monto * 100)) + '%');
      }
      if (CG.estilo === 'hogar') armarHogar(modal, lista, vacio);
    };
    // Carrito de Hogar Digital: título con cantidad, compra tranquila (datos de la ficha) y opciones de pago en tarjetas
    var armarHogar = function (modal, lista, vacio) {
      var TRF = NEVUX.transferencia || 0;
      var tit = modal.querySelector('.modal-title, .js-modal-title, .modal-xs-header-text, h2, h3, h4');
      var cant = [].reduce.call(modal.querySelectorAll('.js-cart-quantity-input'), function (n, i) { return n + (parseInt(i.value, 10) || 0); }, 0);
      if (tit) {
        if (!tit.querySelector('.nvx-hg-cnt')) tit.innerHTML = 'Tu carrito <span class="nvx-hg-cnt"></span>';
        var cn = tit.querySelector('.nvx-hg-cnt'); if (cn.textContent !== String(cant)) cn.textContent = cant; cn.style.display = cant ? '' : 'none';
      }
      var box = modal.querySelector('.nvx-cg'); if (!box) return;
      var CF = (NEVUX.fichaDestino && NEVUX.fichaDestino.confianza) || [];
      if (CF.length && !box.querySelector('.nvx-hg-tr')) {
        box.insertAdjacentHTML('beforeend', '<div class="nvx-hg-tr"><small>' + hEsc(CG.confianzaTitulo || 'Comprá tranquilo') + '</small><div class="rr">' +
          CF.map(function (c) { return '<div><i>' + dsIcono(c.icono) + '</i><div><b>' + hEsc(c.titulo) + '</b>' + (c.texto ? '<span>' + hEsc(c.texto) + '</span>' : '') + '</div></div>'; }).join('') +
          '</div><div class="dots">' + CF.map(function (c, i) { return '<i' + (i ? '' : ' class="on"') + '></i>'; }).join('') + '</div></div>');
        var rr = box.querySelector('.nvx-hg-tr .rr'), dots = box.querySelectorAll('.nvx-hg-tr .dots i'), k = 0;
        var marcar = function () { var i = Math.round(rr.scrollLeft / Math.max(1, rr.clientWidth)); [].forEach.call(dots, function (d, j) { d.classList.toggle('on', j === i); }); };
        rr.addEventListener('scroll', marcar, { passive: true });
        if (CF.length > 1 && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) setInterval(function () { if (!rr.offsetParent) return; k = (Math.round(rr.scrollLeft / Math.max(1, rr.clientWidth)) + 1) % CF.length; rr.scrollTo({ left: k * rr.clientWidth }); }, 3500);
      }
      var tot = modal.querySelector('.js-cart-total-container');
      var pg = modal.querySelector('.nvx-hg-pg');
      if (!pg && tot) {
        var nombre = ((lista.querySelector('.cart-item-name') || {}).textContent || 'mi pedido').trim();
        var MP = NEVUX.mediosDePago || [];
        tot.insertAdjacentHTML('afterend', '<div class="nvx-hg-pg"><small>Iniciá el pago con:</small>' +
          '<a class="on" href="#" data-nvx-hg="comprar"><div class="tp"><div><b>Pago online</b><span>' + hEsc(MP.length ? MP.map(nombrePago).join(', ').replace(/, ([^,]*)$/, ' o $1') : 'Tarjeta o Mercado Pago') + '</span>' + (CG.cuotas > 1 ? '<em class="nvx-hg-cu">' + CG.cuotas + ' cuotas sin interés</em>' : '') + '</div><strong class="nvx-hg-tt"></strong></div><div class="bt">Iniciar compra <span>→</span></div></a>' +
          (TRF > 0 ? '<a class="tr" href="#" data-nvx-hg="comprar"><div class="tp"><div><b>Transferencia <i>-' + TRF + '%</i></b><span class="nvx-hg-ah"></span></div><div class="pp"><s class="nvx-hg-tt"></s><strong class="nvx-hg-tf"></strong></div></div><div class="bt">Iniciar compra <span>→</span></div></a>' : '') +
          (NEVUX.whatsapp ? '<a class="wa" target="_blank" rel="noopener" href="https://wa.me/' + hEsc(NEVUX.whatsapp) + '?text=' + encodeURIComponent('Hola! Quiero consultar otro medio de pago para ' + nombre + ' ' + location.href) + '"><div class="tp"><div><b>Otro medio de pago</b><span>Consultanos por WhatsApp</span></div></div><div class="bt">Consultar <span>→</span></div></a>' : '') +
          (MP.length ? '<div class="lg">' + MP.map(function (m) { var lg = LOGOS_PAGO[String(m).toUpperCase().replace(/\s+/g, '')]; return lg ? '<span class="nvx-lgp" title="' + hEsc(m) + '">' + lg + '</span>' : '<span>' + hEsc(m) + '</span>'; }).join('') + '</div>' : '') + '</div>');
        pg = modal.querySelector('.nvx-hg-pg');
        [].forEach.call(pg.querySelectorAll('[data-nvx-hg="comprar"]'), function (bt) { bt.addEventListener('click', function (e) {
          e.preventDefault();
          var b = modal.querySelector('.js-ajax-cart-submit input[type=submit], .js-ajax-cart-submit button, [name="go_to_checkout"]');
          if (b) b.click(); else location.href = '/comprar/';
        }); });
      }
      if (pg) {
        var te = modal.querySelector('.js-cart-total'), vt = te ? hNum(te.textContent) : 0;
        [].forEach.call(pg.querySelectorAll('.nvx-hg-tt'), function (x) { if (x.textContent !== hMoney(vt)) x.textContent = hMoney(vt); });
        // carrito.cuotas: "6 cuotas sin interés de $X" bien visible en Pago online
        var cu = pg.querySelector('.nvx-hg-cu'), cuT = CG.cuotas + ' cuotas sin interés de ' + hMoney(vt / CG.cuotas);
        if (cu && vt && cu.textContent !== cuT) cu.textContent = cuT;
        var tf = pg.querySelector('.nvx-hg-tf'), ah = pg.querySelector('.nvx-hg-ah');
        if (tf && tf.textContent !== hMoney(vt * (1 - TRF / 100))) { tf.textContent = hMoney(vt * (1 - TRF / 100)); ah.textContent = 'Ahorrás ' + hMoney(vt * TRF / 100) + ' · elegila al pagar'; }
        pg.style.display = vacio ? 'none' : '';
      }
      // Despacho: cuenta regresiva hasta el corte, con los datos reales de envío
      var dsp = modal.querySelector('.nvx-cg-d span'), E = NEVUX.envio;
      if (dsp && E && E.corte && !dsp.querySelector('em') && /sale hoy/i.test(dsp.textContent)) {
        dsp.insertAdjacentHTML('beforeend', '<em>Faltan <b class="nvx-hg-clk">--:--:--</b> para el corte</em>');
        var clk = dsp.querySelector('.nvx-hg-clk');
        var tic = function () { var ar = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' })), f = new Date(ar); f.setHours(E.corte, 0, 0, 0);
          var l = Math.max(0, f - ar); clk.textContent = [l / 36e5 | 0, l % 36e5 / 6e4 | 0, l % 6e4 / 1e3 | 0].map(function (n) { return String(n).padStart(2, '0'); }).join(':'); };
        tic(); setInterval(tic, 1000);
      }
    };
    var conectar = function () {
      var modal = document.querySelector('#modal-cart, .js-modal-cart, .js-ajax-cart-panel');
      if (!modal || modal.getAttribute('data-nvx-cg')) return !!modal;
      modal.setAttribute('data-nvx-cg', '1');
      if (CG.estilo === 'hogar') modal.classList.add('nvx-cart-hogar');
      armar(modal);
      var syncBar = function () {
        if (CG.estilo !== 'hogar') return;
        document.body.classList.toggle('nvx-cart-hogar-open', getComputedStyle(modal).display !== 'none');
      };
      syncBar();
      var t;
      if ('MutationObserver' in window) new MutationObserver(function (ms) {
        syncBar();
        if (ms.every(function (m) { var tg = m.target.nodeType === 1 ? m.target : m.target.parentElement; return tg && tg.closest('.nvx-cg, .nvx-cg-d, .nvx-hg-pg, .nvx-hg-cnt, .cn-cc, .cn-env'); })) return;
        clearTimeout(t); t = setTimeout(function () { armar(modal); }, 150);
      }).observe(modal, { childList: true, subtree: true, characterData: true });
      return true;
    };
    if (!conectar()) { var k = 0, iv = setInterval(function () { if (conectar() || ++k > 20) clearInterval(iv); }, 500); }
  }

  // ===== EFECTO 3D EN LAS FOTOS DE PRODUCTO (efecto3d) =====
  // Las fotos se inclinan hacia donde está el mouse o el dedo (máximo 10°), con un brillo que las sigue.
  // En celulares las tarjetas además flotan suave en 3D para que el efecto se vea sin tocar. Respeta "reducir movimiento".
  function initEfecto3D() {
    var E = NEVUX.efecto3d;
    if (!E) return;
    if (E === true) E = {};
    var TARJ = E.selectores || ['.nvd-c .f', '[data-store^="product-item-image-"]', '.js-item-product .item-image'];
    var FICHA = E.ficha === false ? [] : ['.js-product-slider', '[data-store^="product-image-"]'];
    var flotar = E.flotar !== false;
    hCss('nvx-3d-css',
      '.nvx-3d-p{perspective:900px}' +
      '.nvx-3d{transform-style:preserve-3d;transition:transform .55s cubic-bezier(.2,.8,.2,1),box-shadow .55s;will-change:transform}' +
      '.nvx-3d.on{transition:transform .12s linear,box-shadow .3s;box-shadow:0 22px 40px -18px rgba(0,0,0,.45)}' +
      '.nvx-3d-b{position:absolute;inset:0;z-index:3;pointer-events:none;border-radius:inherit;opacity:0;transition:opacity .4s;' +
        'background:radial-gradient(circle at var(--bx,50%) var(--by,30%),rgba(255,255,255,.32),rgba(255,255,255,0) 55%);mix-blend-mode:soft-light}' +
      '.nvx-3d.on .nvx-3d-b{opacity:1}' +
      '@keyframes nvx3dF{0%,100%{transform:rotateY(-7deg) rotateX(3deg)}50%{transform:rotateY(7deg) rotateX(-3deg)}}' +
      '@media (hover:none){.nvx-3d.fl:not(.on){animation:nvx3dF 6.5s ease-in-out infinite;animation-delay:var(--fd,0s)}.nvx-3d.fl:not(.on) .nvx-3d-b{opacity:.5}}' +
      '@media (prefers-reduced-motion:reduce){.nvx-3d,.nvx-3d.fl{animation:none!important;transform:none!important}.nvx-3d-b{display:none}}');
    var n = 0;
    function preparar(el, esFicha) {
      if (el.classList.contains('nvx-3d') || el.closest('.nvx-3d') || el.querySelector('.nvx-3d')) return;
      el.classList.add('nvx-3d');
      if (el.parentElement) el.parentElement.classList.add('nvx-3d-p');
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      var b = document.createElement('i'); b.className = 'nvx-3d-b'; el.appendChild(b);
      if (flotar && !esFicha) { el.classList.add('fl'); el.style.setProperty('--fd', (-(n++ % 4) * 1.6) + 's'); }
      var max = esFicha ? 6 : 10;
      function mover(x, y) {
        var r = el.getBoundingClientRect(); if (!r.width) return;
        var px = Math.min(1, Math.max(0, (x - r.left) / r.width)), py = Math.min(1, Math.max(0, (y - r.top) / r.height));
        el.classList.add('on');
        el.style.transform = 'rotateY(' + ((px - .5) * 2 * max).toFixed(2) + 'deg) rotateX(' + ((.5 - py) * 2 * max).toFixed(2) + 'deg) scale(' + (esFicha ? 1.01 : 1.03) + ')';
        el.style.setProperty('--bx', (px * 100).toFixed(1) + '%'); el.style.setProperty('--by', (py * 100).toFixed(1) + '%');
      }
      function soltar() { el.classList.remove('on'); el.style.transform = ''; }
      el.addEventListener('pointermove', function (ev) { mover(ev.clientX, ev.clientY); });
      el.addEventListener('pointerleave', soltar);
      el.addEventListener('touchmove', function (ev) { var t = ev.touches[0]; if (t) mover(t.clientX, t.clientY); }, { passive: true });
      el.addEventListener('touchend', soltar, { passive: true });
      el.addEventListener('touchcancel', soltar, { passive: true });
    }
    function buscar() {
      TARJ.forEach(function (q) { [].forEach.call(document.querySelectorAll(q), function (el) { preparar(el, false); }); });
      FICHA.forEach(function (q) { [].forEach.call(document.querySelectorAll(q), function (el) { if (!el.closest('.nvx-3d')) preparar(el, true); }); });
    }
    buscar();
    var k = 0, iv = setInterval(function () { buscar(); if (++k > 24) clearInterval(iv); }, 500);
    if ('MutationObserver' in window) { var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(buscar, 300); }).observe(document.body, { childList: true, subtree: true }); }
  }

  // Crédito del pie (credito: { texto, marca, url }): reemplaza el "Tienda diseñada por ..." de la plantilla
  // Firma Nevux (nevux.ar/firma.js): barra "Diseño y desarrollo · NEVUX" pegada al final del pie. firma: false la apaga.
  function initCredito() {
    var C = NEVUX.credito, F = NEVUX.firma !== false;
    if (F && !document.querySelector('script[src*="nevux.ar/firma.js"]')) {
      var fs = document.createElement('script'); fs.src = 'https://nevux.ar/firma.js'; fs.defer = true;
      if (typeof NEVUX.firma === 'object') window.NEVUX_FIRMA = NEVUX.firma;
      document.head.appendChild(fs);
    }
    if (!C) return;
    var pie = document.querySelector('footer, [data-store="footer"]'); if (!pie) return;
    [].forEach.call(pie.querySelectorAll('p, div, span'), function (el) {
      if (el.children.length > 3 || !/dise(ñ|n)ad[ao] por/i.test(el.textContent || '') || el.querySelector('p, div') || el.closest('.nvx-fm')) return;
      if (F) { el.style.display = 'none'; return; }
      el.innerHTML = hEsc(C.texto || 'Tienda diseñada por') + ' <a href="' + hEsc(C.url || 'https://nevux.ar') + '" target="_blank" rel="noopener" style="font-weight:700;color:inherit!important">' + hEsc(C.marca || 'Nevux') + '</a>';
    });
  }


  // ===== BLOQUES DE FOTO O VIDEO + TEXTO (config.bloques) =====
  // Referencia: tarjeta con la foto o el video de un lado y el texto del otro (etiqueta con línea, título con palabra
  // destacada, párrafo, cita con línea al costado, sello tipo "Desde 2020" sobre la foto y botón). Los videos traen
  // "Escuchar" para prender el sonido. Van alternando el lado solos. Sirven en la home y en la ficha.
  // bloques = [{ pagina: 'home'|'producto'|'todas', despues|antes: 'selector', estilo: 'claro'|'oscuro', lado: 'izq'|'der',
  //   foto | video + poster, sonido: true, sello, etiqueta, titulo, destacado, serif: true, texto, cita, boton, url,
  //   rutas: ['/productos/cama-'] (opcional: solo en las páginas que empiezan así) }]
  function initBloques() {
    var B = NEVUX.bloques;
    if (!B || !B.length || document.querySelector('.nvx-bq')) return;
    var esHome = window.LS && LS.template === 'home', esProd = !!document.querySelector('#single-product, [data-store^="product-detail"], .js-product-detail');
    var ruta = location.pathname;
    var lista = B.filter(function (b) { var pg = b.pagina || 'todas'; if (b.rutas && !b.rutas.some(function (r) { return ruta.indexOf(r) === 0; })) return false; return pg === 'todas' || (pg === 'home' && esHome) || (pg === 'producto' && esProd); });
    if (!lista.length) return;
    var C = NEVUX.color, M = NEVUX.marca || {}, CT = luz(C) > 0.45 ? '#111' : '#fff';
    var OS = M.oscuro || '#111', CL = M.fondo || '#fbf8f2', TX = M.texto || '#1f1f1f', AO = luz(C) < 0.35 ? (M.acentoOscuro || '#f1d79a') : C;
    if (!document.querySelector('#nvx-bq-f')) { var lk = document.createElement('link'); lk.id = 'nvx-bq-f'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;1,500&display=swap'; document.head.appendChild(lk); }
    hCss('nvx-bq-css',
      '.nvx-bq{clear:both;padding:18px 14px;font-family:' + (M.fuente || 'Inter,system-ui,sans-serif') + ';text-align:left}' +
      '.nvx-bq .c{max-width:1080px;margin:0 auto;display:grid;grid-template-columns:42% 1fr;align-items:stretch;border-radius:22px;overflow:hidden;background:' + CL + ';color:' + TX + ';box-shadow:0 18px 40px -24px rgba(0,0,0,.35);border:1px solid rgba(0,0,0,.06)}' +
      '.nvx-bq.der .c{grid-template-columns:1fr 42%}.nvx-bq.der .md{order:2}' +
      '.nvx-bq.os .c{background:' + OS + ';color:#fff;border-color:rgba(255,255,255,.06)}' +
      '.nvx-bq .md{position:relative;min-height:300px;overflow:hidden;background:#111}' +
      '.nvx-bq .md img,.nvx-bq .md video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transform:scale(1.12);transition:transform 2.4s cubic-bezier(.2,.7,.2,1)}' +
      '.nvx-bq.on .md img,.nvx-bq.on .md video{transform:scale(1)}' +
      '.nvx-bq.vd .md{min-height:0;margin:16px;border-radius:16px;aspect-ratio:9/14;align-self:center;box-shadow:12px 12px 0 rgba(0,0,0,.25)}' +
      '.nvx-bq .sl{position:absolute;left:10px;bottom:10px;z-index:2;background:' + OS + ';color:#fff;border:1.5px solid ' + C + ';border-radius:999px;padding:7px 12px;font:800 10.5px/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase}' +
      '.nvx-bq.vd .sl{bottom:auto;top:10px}' +
      '.nvx-bq .es{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);z-index:2;display:inline-flex;align-items:center;gap:7px;background:rgba(0,0,0,.6);backdrop-filter:blur(6px);color:#fff;border:0;border-radius:999px;padding:9px 14px;font:800 11px/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;white-space:nowrap}.nvx-bq .es svg{width:15px;height:15px}' +
      '.nvx-bq .tx{padding:22px 18px;display:flex;flex-direction:column;justify-content:center;opacity:0;transform:translateY(18px);transition:opacity .8s .15s ease,transform .8s .15s cubic-bezier(.2,.8,.2,1)}.nvx-bq.on .tx{opacity:1;transform:none}' +
      '.nvx-bq .eb{display:flex;align-items:center;gap:10px;margin:0 0 10px;font:800 11px/1.2 Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:' + (luz(C) > 0.55 ? OS : C) + '}.nvx-bq.os .eb{color:' + AO + '}' +
      '.nvx-bq .eb:before{content:"";width:22px;height:2px;background:' + C + ';flex:none}.nvx-bq.os .eb:before{background:' + AO + '}' +
      '.nvx-bq h3{margin:0 0 12px;font-weight:800;font-size:clamp(22px,5.6vw,36px);line-height:1.08;letter-spacing:-.02em;color:inherit;text-transform:none}' +
      '.nvx-bq h3 em{font-style:normal;color:' + (luz(C) > 0.55 ? OS : C) + '}.nvx-bq.os h3 em{color:' + AO + '}.nvx-bq.os .ct{border-color:' + AO + '}.nvx-bq.os .sl{border-color:' + AO + '}' +
      '.nvx-bq.sf h3{font:500 clamp(24px,6vw,40px)/1.08 "Playfair Display",Georgia,serif;letter-spacing:-.01em}.nvx-bq.sf h3 em{display:block;font-style:italic;color:inherit}.nvx-bq.sf.os h3 em{color:' + AO + '}' +
      '.nvx-bq p{margin:0 0 14px;font-size:clamp(14px,3.6vw,16px);line-height:1.55;opacity:.78}' +
      '.nvx-bq .ct{margin:2px 0 18px;padding-left:12px;border-left:3px solid ' + C + ';font-weight:800;font-size:clamp(14px,3.6vw,16px);line-height:1.45;opacity:1}' +
      '.nvx-bq .bt{align-self:flex-start;display:inline-flex;align-items:center;gap:10px;background:' + OS + ';color:#fff!important;border-radius:999px;padding:14px 20px;font:800 13px/1 Inter,sans-serif;text-decoration:none!important}' +
      '.nvx-bq.os .bt{background:' + AO + ';color:' + (luz(AO) > 0.45 ? '#111' : '#fff') + '!important}.nvx-bq .bt i{font-style:normal;transition:transform .25s}.nvx-bq .bt:hover i{transform:translateX(4px)}' +
      '@media(max-width:599px){.nvx-bq.ap .c,.nvx-bq.ap.der .c{grid-template-columns:1fr}.nvx-bq.ap .md{order:0;min-height:260px}.nvx-bq.ap.vd .md{width:70%;justify-self:center}' +
      '.nvx-bq:not(.ap) .tx{padding:16px 12px}.nvx-bq:not(.ap) h3{font-size:clamp(19px,5.4vw,24px)}.nvx-bq:not(.ap) p,.nvx-bq:not(.ap) .ct{font-size:13.5px}.nvx-bq:not(.ap) .bt{padding:12px 15px;font-size:12px}.nvx-bq:not(.ap).vd .md{margin:10px}.nvx-bq.vd:not(.ap) .c{grid-template-columns:48% 1fr}.nvx-bq.vd.der:not(.ap) .c{grid-template-columns:1fr 48%}}' +
      '@media(min-width:900px){.nvx-bq{padding:26px 24px}.nvx-bq .tx{padding:40px 44px}.nvx-bq .md{min-height:420px}}' +
      '@media (prefers-reduced-motion: reduce){.nvx-bq .tx,.nvx-bq .md img,.nvx-bq .md video{transition:none;opacity:1;transform:none}}');
    var SON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5 6 9H2v6h4l5 4z"/><path class="x" d="m22 9-6 6M16 9l6 6"/></svg>';
    var colocar = function (b, k) {
      var esV = !!b.video, lado = b.lado || (k % 2 ? 'der' : 'izq');
      var media = esV ? '<video muted loop playsinline preload="none"' + (b.poster ? ' poster="' + hEsc(b.poster) + '"' : '') + ' data-src="' + hEsc(b.video) + '"></video>' + (b.sonido !== false ? '<button type="button" class="es">' + SON + '<span>Escuchar</span></button>' : '')
        : '<img src="' + hEsc(b.foto || '') + '" alt="" loading="lazy">';
      var tit = hEsc(b.titulo || '') + (b.destacado ? ' <em>' + hEsc(b.destacado) + '</em>' : '');
      var html = '<section class="nvx-bq ' + lado + (b.estilo === 'oscuro' ? ' os' : '') + (esV ? ' vd' : '') + (b.serif ? ' sf' : '') + (b.apilar ? ' ap' : '') + '"><div class="c">' +
        '<div class="md">' + media + (b.sello ? '<span class="sl">' + hEsc(b.sello) + '</span>' : '') + '</div><div class="tx">' +
        (b.etiqueta ? '<div class="eb">' + hEsc(b.etiqueta) + '</div>' : '') + '<h3>' + tit + '</h3>' + (b.texto ? '<p>' + hEsc(b.texto) + '</p>' : '') +
        (b.cita ? '<p class="ct">' + hEsc(b.cita) + '</p>' : '') + (b.boton ? '<a class="bt" href="' + hEsc(b.url || '#') + '"' + (/^https?:/.test(b.url || '') ? ' target="_blank" rel="noopener"' : '') + '>' + hEsc(b.boton) + ' <i>→</i></a>' : '') +
        '</div></div></section>';
      var ref = b.despues ? document.querySelector(b.despues) : b.antes ? document.querySelector(b.antes) : null;
      if (!ref) {
        var def = esProd ? document.querySelector('.nvx-pro, .nvx-wd') : document.querySelector('.nvh, .nvd');
        var prev = document.querySelectorAll('.nvx-bq'); prev = prev[prev.length - 1];
        if (prev) { prev.insertAdjacentHTML('afterend', html); return true; }
        if (def) { def.insertAdjacentHTML(esProd ? 'afterend' : 'beforeend', html); return true; }
        var pie = document.querySelector('footer, [data-store="footer"]'); if (!pie) return false;
        pie.insertAdjacentHTML('beforebegin', html); return true;
      }
      ref.insertAdjacentHTML(b.despues ? 'afterend' : 'beforebegin', html); return true;
    };
    var hechos = 0, k = 0;
    var intentar = function () {
      lista.forEach(function (b, i) { if (b._ok) return; if (colocar(b, i)) { b._ok = true; hechos++; } });
      [].forEach.call(document.querySelectorAll('.nvx-bq:not([data-on])'), function (sc) {
        sc.setAttribute('data-on', '1');
        var v = sc.querySelector('video'), es = sc.querySelector('.es');
        if (es && v) es.addEventListener('click', function () { v.muted = !v.muted; es.querySelector('span').textContent = v.muted ? 'Escuchar' : 'Silenciar'; es.querySelector('.x').style.display = v.muted ? '' : 'none'; if (!v.muted) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } });
        var on = function () { sc.classList.add('on'); if (v) { if (v.getAttribute('data-src')) { v.src = v.getAttribute('data-src'); v.removeAttribute('data-src'); } var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } };
        if (!('IntersectionObserver' in window)) return on();
        new IntersectionObserver(function (es2) { es2.forEach(function (e) { if (e.isIntersecting) on(); else if (v && !v.paused) v.pause(); }); }, { threshold: .25 }).observe(sc);
      });
      if (hechos < lista.length && ++k < 20) setTimeout(intentar, 500);
    };
    intentar();
  }


  // ===== ¿LLEGA PARA LA FECHA? (config.llegaA = { fecha: '2026-12-24', nombre: 'Nochebuena' }) =====
  // Con los días reales de despacho y envío (config.envio) calcula el último día para pedir y recibirlo antes de la fecha.
  // Mini calendario (hoy, último día para pedir, cuándo llega y la fecha) y cuenta regresiva hasta ese corte.
  // Pasado el corte lo dice con honestidad; pasada la fecha, desaparece.
  function initLlegaA() {
    var LA = NEVUX.llegaA, E = NEVUX.envio;
    if (!LA || !LA.fecha || !E || !E.dias || document.querySelector('.nvx-la')) return;
    var ancla = document.querySelector('.nvx-ship, .nvx-wship');
    if (!ancla) { initLlegaA.k = (initLlegaA.k || 0) + 1; if (initLlegaA.k < 15) setTimeout(initLlegaA, 600); return; }
    var AR = function () { return new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' })); };
    var meta = new Date(LA.fecha + 'T00:00:00'), ahora = AR();
    if (ahora >= new Date(meta.getTime() + 864e5)) return;
    var hab = function (dd, n) { var r = new Date(dd); while (n > 0) { r.setDate(r.getDate() + 1); if (r.getDay() % 6) n--; } return r; };
    var mismoDia = function (a, b) { return a.toDateString() === b.toDateString(); };
    // Último día de despacho que llega a tiempo (con el plazo máximo)
    var ult = null, d = new Date(meta); d.setHours(0, 0, 0, 0);
    for (var k = 0; k < 40 && !ult; k++) { d.setDate(d.getDate() - 1); if (E.dias.indexOf(d.getDay()) > -1 && hab(d, E.max) < meta) ult = new Date(d); }
    if (!ult) return;
    var corte = new Date(ult); corte.setHours(E.corte, 0, 0, 0);
    var DS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'], DL = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
    var C = NEVUX.color, M = NEVUX.marca || {}, OS = M.oscuro || '#111', RJ = '#c62828';
    hCss('nvx-la-css',
      '.nvx-la{margin:14px 0;border-radius:18px;overflow:hidden;border:1px solid ' + C + '33;background:#fff;font-family:Inter,sans-serif;text-align:left;box-shadow:0 14px 30px -20px rgba(0,0,0,.35)}' +
      '.nvx-la .h{display:flex;align-items:center;gap:10px;padding:13px 14px;background:' + OS + ';color:#fff}.nvx-la .h i{font-style:normal;font-size:22px}' +
      '.nvx-la .h b{display:block;font:800 14.5px/1.2 Inter,sans-serif}.nvx-la .h small{display:block;margin-top:2px;font-size:12px;opacity:.8}' +
      '.nvx-la .cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;padding:12px 12px 4px}' +
      '.nvx-la .cal div{position:relative;text-align:center;border-radius:9px;padding:6px 0 5px;background:#f6f4ef;font:700 13px/1 Inter,sans-serif;color:#555}' +
      '.nvx-la .cal div small{display:block;font:700 9px/1 Inter,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#999;margin-bottom:4px}' +
      '.nvx-la .cal .pa{opacity:.35}.nvx-la .cal .hoy{outline:2px solid ' + OS + '}' +
      '.nvx-la .cal .ok{background:' + C + ';color:#fff}.nvx-la .cal .ok small{color:rgba(255,255,255,.8)}' +
      '.nvx-la .cal .lg{background:' + C + '22;color:' + C + '}.nvx-la .cal .lg small{color:' + C + '}' +
      '.nvx-la .cal .fx{background:' + RJ + ';color:#fff;animation:nvx-la-p 1.6s ease-in-out infinite}.nvx-la .cal .fx small{color:#fff}@keyframes nvx-la-p{50%{transform:scale(1.08)}}' +
      '.nvx-la .ref{display:flex;flex-wrap:wrap;gap:6px 12px;padding:4px 14px 10px;font-size:11px;color:#666}.nvx-la .ref span{display:inline-flex;align-items:center;gap:5px}.nvx-la .ref i{width:10px;height:10px;border-radius:3px;display:inline-block}' +
      '.nvx-la .cd{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 12px 12px;padding:10px 12px;border-radius:12px;background:' + RJ + '10;border:1px dashed ' + RJ + '66}' +
      '.nvx-la .cd span{font:700 12px/1.3 Inter,sans-serif;color:' + RJ + '}.nvx-la .cd b{font:800 18px/1 Inter,sans-serif;color:' + RJ + ';font-variant-numeric:tabular-nums;white-space:nowrap}' +
      '.nvx-la.tarde .cd{background:#fff7e6;border-color:#e0a10066}.nvx-la.tarde .cd span{color:#8a5a00}');
    var html = '<div class="nvx-la"><div class="h"><i>🎄</i><div><b></b><small></small></div></div><div class="cal"></div>' +
      '<div class="ref"><span><i style="background:' + C + '"></i>Último día para pedir</span><span><i style="background:' + C + '33"></i>Llega</span><span><i style="background:' + RJ + '"></i>' + hEsc(LA.nombre || 'La fecha') + '</span></div>' +
      '<div class="cd"><span></span><b></b></div></div>';
    ancla.insertAdjacentHTML('afterend', html);
    var box = document.querySelector('.nvx-la');
    var pintar = function () {
      var n = AR(), aTiempo = n < corte;
      box.classList.toggle('tarde', !aTiempo);
      box.querySelector('.h b').textContent = aTiempo ? '¿Llega antes de ' + (LA.nombre || 'la fecha') + '? ¡Sí!' : 'Ya no llega antes de ' + (LA.nombre || 'la fecha');
      box.querySelector('.h small').textContent = aTiempo ? 'Pedí antes del ' + DL[ult.getDay()] + ' ' + ult.getDate() + ' a las ' + E.corte + ' h' : 'Los envíos que salen ahora pueden llegar después';
      var sg = Math.max(0, Math.floor((corte - n) / 1000)), dd = function (x) { return (x < 10 ? '0' : '') + x; };
      box.querySelector('.cd span').textContent = aTiempo ? 'Para recibirlo a tiempo, pedí en' : 'Escribinos por WhatsApp y vemos opciones';
      box.querySelector('.cd b').textContent = aTiempo ? (Math.floor(sg / 86400) ? Math.floor(sg / 86400) + 'd ' : '') + dd(Math.floor(sg % 86400 / 3600)) + ':' + dd(Math.floor(sg % 3600 / 60)) + ':' + dd(sg % 60) : '';
    };
    // Calendario: desde el lunes de esta semana hasta la semana de la fecha (máx. 3 semanas)
    var lunes = function (x) { var r = new Date(x); r.setHours(0, 0, 0, 0); r.setDate(r.getDate() - ((r.getDay() + 6) % 7)); return r; };
    var ini = lunes(ahora), finCal = lunes(meta); finCal.setDate(finCal.getDate() + 6);
    // Máximo 3 semanas: si la fecha está lejos, arranca en la semana del último día para pedir
    if ((finCal - ini) / 864e5 > 20) ini = lunes(ult);
    var desde = hab(ult, E.min), hasta = hab(ult, E.max), cal = '';
    for (var c = new Date(ini), m = 0; m < 21 && c <= finCal; m++, c.setDate(c.getDate() + 1)) {
      var cl = c < new Date(ahora.toDateString()) ? 'pa' : '';
      if (mismoDia(c, ahora)) cl += ' hoy';
      if (mismoDia(c, ult)) cl += ' ok'; else if (c >= desde && c <= hasta) cl += ' lg';
      if (mismoDia(c, meta)) cl = 'fx';
      cal += '<div class="' + cl + '"><small>' + DS[c.getDay()] + '</small>' + c.getDate() + '</div>';
    }
    box.querySelector('.cal').innerHTML = cal;
    pintar(); setInterval(pintar, 1000);
  }

  // ===== ARMÁ TU EQUIPO (config.armado = { piezas: ['Bolso', ...], texto }) =====
  // Barra que aparece al bajar con las piezas del producto: se van tildando a medida que se recorre la página
  // y al llegar al final dice "¡Equipo completo!" con el botón para agregar al carrito.
  function initArmado() {
    var A = NEVUX.armado;
    if (!A || !A.piezas || !A.piezas.length || document.querySelector('.nvx-ar')) return;
    var btn = document.querySelector('.js-addtocart:not(.nvx-bar *), [data-store="product-buy-button"]');
    if (!btn) { initArmado.k = (initArmado.k || 0) + 1; if (initArmado.k < 15) setTimeout(initArmado, 600); return; }
    var C = NEVUX.color, M = NEVUX.marca || {}, OS = M.oscuro || '#111';
    hCss('nvx-ar-css',
      '.nvx-ar{position:fixed;left:10px;right:10px;top:10px;z-index:9990;max-width:520px;margin:0 auto;background:' + OS + 'f2;color:#fff;border-radius:16px;padding:9px 10px 10px;font-family:Inter,sans-serif;box-shadow:0 14px 30px -12px rgba(0,0,0,.5);transform:translateY(-140%);transition:transform .45s cubic-bezier(.2,.8,.2,1)}' +
      '.nvx-ar.on{transform:none}.nvx-ar .t{display:flex;justify-content:space-between;align-items:center;font:800 10.5px/1 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;margin:0 2px 7px;opacity:.85}' +
      '.nvx-ar .p{display:flex;gap:5px}.nvx-ar .p span{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;font:700 9.5px/1.1 Inter,sans-serif;opacity:.45;transition:opacity .3s}' +
      '.nvx-ar .p span i{width:22px;height:22px;border-radius:50%;border:2px solid rgba(255,255,255,.5);display:grid;place-items:center;font-style:normal;font-size:12px;transition:all .3s}' +
      '.nvx-ar .p span.ok{opacity:1}.nvx-ar .p span.ok i{background:' + C + ';border-color:' + C + ';transform:scale(1.1)}' +
      '.nvx-ar .bar{height:3px;border-radius:3px;background:rgba(255,255,255,.15);margin-top:8px;overflow:hidden}.nvx-ar .bar b{display:block;height:100%;width:0;background:' + C + ';transition:width .3s}' +
      '.nvx-ar .fin{display:none;align-items:center;justify-content:space-between;gap:10px}.nvx-ar.lleno .fin{display:flex}.nvx-ar.lleno .p,.nvx-ar.lleno .bar,.nvx-ar.lleno .t{display:none}' +
      '.nvx-ar .fin b{font:800 15px/1.2 Inter,sans-serif}.nvx-ar .fin button{border:0;border-radius:999px;background:#fff;color:' + OS + ';font:800 12.5px/1 Inter,sans-serif;padding:11px 16px;cursor:pointer;white-space:nowrap}' +
      '@media (prefers-reduced-motion: reduce){.nvx-ar{transition:none}}');
    document.body.insertAdjacentHTML('beforeend', '<div class="nvx-ar" aria-live="polite"><div class="t"><span>' + hEsc(A.texto || 'Armando tu equipo') + '</span><span class="n">0/' + A.piezas.length + '</span></div>' +
      '<div class="p">' + A.piezas.map(function (x) { return '<span><i>✓</i>' + hEsc(x) + '</span>'; }).join('') + '</div><div class="bar"><b></b></div>' +
      '<div class="fin"><b>🎉 ' + hEsc(A.completo || '¡Equipo completo!') + '</b><button type="button">' + hEsc(A.boton || 'Agregar al carrito') + '</button></div></div>');
    var ar = document.querySelector('.nvx-ar'), chips = ar.querySelectorAll('.p span'), n = chips.length;
    ar.querySelector('.fin button').addEventListener('click', function () { var b = document.querySelector('.js-addtocart'); if (b) { b.scrollIntoView({ block: 'center', behavior: 'smooth' }); setTimeout(function () { b.click(); }, 500); } });
    var pend = false, inicio = function () { var r = btn.getBoundingClientRect(); return r.bottom + scrollY; };
    var pintar = function () {
      pend = false;
      var y0 = inicio(), y1 = document.body.scrollHeight - innerHeight * 2.2, y = scrollY;
      var vis = y > y0;
      ar.classList.toggle('on', vis);
      var p = Math.max(0, Math.min(1, (y - y0) / Math.max(1, y1 - y0))), k = Math.round(p * n);
      [].forEach.call(chips, function (c, i) { c.classList.toggle('ok', i < k); });
      ar.querySelector('.n').textContent = k + '/' + n; ar.querySelector('.bar b').style.width = (p * 100) + '%';
      ar.classList.toggle('lleno', k >= n);
    };
    addEventListener('scroll', function () { if (!pend) { pend = true; requestAnimationFrame(pintar); } }, { passive: true });
    pintar();
  }


  // ===== DESCRIPCIÓN DEL PRODUCTO DESDE NEVUX (config.descripcionHtml = { '/productos/<url>/': '<html>' }) =====
  // Reemplaza la descripción que cargó la tienda por la versión diseñada (HTML con estilos en línea, sin scripts),
  // para cuando el editor de Tiendanube no deja pegar código. Solo en la ficha de ese producto.
  function initDescripcion() {
    var D = NEVUX.descripcionHtml;
    if (!D) return;
    var ruta = location.pathname.replace(/\/?$/, '/'), html = null;
    Object.keys(D).forEach(function (k) { if (ruta.indexOf(k) === 0) html = D[k]; });
    if (!html) return;
    var poner = function () {
      var cajas = document.querySelectorAll('[data-store^="product-description"] .user-content, .product-description, .js-product-description');
      [].forEach.call(cajas, function (c) { if (c.getAttribute('data-nvx-desc')) return; c.setAttribute('data-nvx-desc', '1'); c.innerHTML = html; });
      return cajas.length;
    };
    if (!poner()) { var k = 0, iv = setInterval(function () { if (poner() || ++k > 20) clearInterval(iv); }, 500); }
  }

  // ===== ESTILO FÁBRICA (config.fabrica) =====
  // Inicio y ficha con la estructura de badboyindustry.com.ar (ver docs/referencias/badboy-*.md), escritos desde cero:
  // barra de anuncios que rota, portada fija que tapa la sección blanca (cortina), carrusel de beneficios con barra de progreso,
  // categorías que aparecen al bajar, destacados, sección de calidad, números que cuentan, "por qué" oscuro, preguntas y "armá tu pedido".
  // Todo con datos reales de la tienda (productos y precios se leen de sus páginas).
  function initFabrica() {
    var F = NEVUX.fabrica;
    if (!F || !window.LS) return;
    var M = NEVUX.marca || {}, AC = F.acento || NEVUX.color || '#111', NG = F.oscuro || M.oscuro || '#111', SU = F.suave || '#eef2f6';
    var ACT = luz(AC) > 0.45 ? '#111' : '#fff';
    if (!document.querySelector('#nvx-archivo')) {
      var lk = document.createElement('link'); lk.id = 'nvx-archivo'; lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@112..125,700..900&family=Inter:wght@400;500;600;700;800&display=swap';
      document.head.appendChild(lk);
    }
    var TIT = 'Archivo,Inter,system-ui,sans-serif', TXT = 'Inter,system-ui,sans-serif';
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var wa = function (t) { return NEVUX.whatsapp ? 'https://wa.me/' + NEVUX.whatsapp + '?text=' + encodeURIComponent(t || 'Hola! Tengo una consulta') : '#'; };
    var flecha = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    var waIco = '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.2-.2-.5-.3z"/></svg>';

    // Aparecer al bajar: cada elemento .fk-rv se muestra cuando asoma, una sola vez
    var io = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('fk-on'); io.unobserve(e.target); if (e.target._fk) e.target._fk(); } });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' }) : null;
    var revelar = function (root) {
      [].forEach.call((root || document).querySelectorAll('.fk-rv:not(.fk-obs)'), function (el) {
        el.classList.add('fk-obs');
        if (io) io.observe(el); else { el.classList.add('fk-on'); if (el._fk) el._fk(); }
      });
    };

    hCss('nvx-fk-css',
      '.fk,.fk-anu,body.fk-f{--fk-n:' + NG + ';--fk-a:' + AC + ';--fk-s:' + SU + '}' +
      '.fk{font-family:' + TXT + ';color:#111;background:#fff;position:relative}.fk *{box-sizing:border-box}' +
      '.fk a{text-decoration:none!important}' +
      '.fk-t{font-family:' + TIT + ';font-stretch:125%;font-weight:900;text-transform:uppercase;letter-spacing:-.005em;line-height:1.02;margin:0}' +
      '.fk-eb{font:800 11px/1.2 ' + TXT + ';letter-spacing:.2em;text-transform:uppercase;color:#7c7c7c;text-align:center;margin:0 0 8px}' +
      '.fk-sec{padding:44px 18px}.fk-in{max-width:1100px;margin:0 auto}' +
      '.fk-h2{font-size:clamp(19px,5.4vw,30px);margin-bottom:16px}.fk-c{text-align:center}' +
      '.fk-p{font-size:15px;line-height:1.55;color:#555;margin:0 auto 22px;max-width:560px}' +
      // Reveal genérico: sube y aparece; los títulos pasan de gris a negro
      '.fk-rv{opacity:0;transform:translateY(18px);transition:opacity .5s ease,transform .6s cubic-bezier(.2,.8,.2,1),color .6s ease}' +
      '.fk-rv.fk-on{opacity:1;transform:none}.fk-t.fk-rv{color:#bdbdbd}.fk-t.fk-rv.fk-on{color:inherit}' +
      // Barra de anuncios que rota (entra de abajo hacia arriba)
      '.fk-anu{background:var(--fk-n);color:#fff;height:32px;overflow:hidden;text-align:center;font:700 10.5px/32px ' + TXT + ';letter-spacing:.1em;text-transform:uppercase;position:relative;z-index:60}' +
      '.fk-anu span{display:block;animation:fkAnu .5s ease}.fk-anu em{font-style:normal;font-weight:500;opacity:.75;text-transform:none;letter-spacing:.02em}' +
      '@keyframes fkAnu{from{transform:translateY(100%);opacity:0}to{transform:none;opacity:1}}' +
      // Portada fija (cortina)
      '.fk-hero{position:sticky;top:var(--fk-hh,0px);z-index:1;height:min(74vh,640px);min-height:440px;overflow:hidden;background:var(--fk-n);color:#fff;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;text-align:center;padding:0 16px 34px}' +
      '.fk-hero video,.fk-hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}' +
      '.fk-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05) 25%,rgba(0,0,0,.55) 55%,rgba(0,0,0,.9))}' +
      '.fk-hero>div{position:relative;z-index:2}' +
      '.fk-hero h1{font-size:clamp(44px,13.4vw,104px);line-height:.9;color:#fff}.fk-hero h1 small{display:block;font-size:.58em;line-height:.98}' +
      '.fk-hero p{margin:14px 0 18px;font:700 11px/1.4 ' + TXT + ';letter-spacing:.22em;text-transform:uppercase}' +
      '.fk-bw{display:inline-flex;align-items:center;gap:10px;background:#fff;color:#111!important;border-radius:6px;padding:14px 22px;font:800 12px/1 ' + TXT + ';letter-spacing:.14em;text-transform:uppercase}' +
      '.fk-tapa{position:relative;z-index:2;background:#fff;box-shadow:0 -14px 30px rgba(0,0,0,.28)}' +
      // Beneficios: carrusel con barra de progreso
      '.fk-ben{padding:18px 0 4px}' +
      '.fk-pr{position:relative;height:4px;margin:0 18px 14px;background:var(--fk-n);border-radius:2px;overflow:hidden}' +
      '.fk-pr i{position:absolute;top:0;bottom:0;background:var(--fk-a);border-radius:2px;transition:left .55s cubic-bezier(.65,0,.35,1)}' +
      '.fk-br{overflow:hidden}.fk-brr{display:flex;gap:12px;transition:transform .55s cubic-bezier(.65,0,.35,1);padding-left:14%}' +
      '.fk-bc{flex:0 0 72%;min-height:120px;background:var(--fk-n);color:#fff;border-radius:6px;border-top:3px solid var(--fk-a);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:5px;padding:14px}' +
      '.fk-bc svg{width:24px;height:24px;color:var(--fk-a)}.fk-bc b{font:900 15px/1.1 ' + TIT + ';font-stretch:125%;text-transform:uppercase}.fk-bc small{font-size:11.5px;color:rgba(255,255,255,.7)}' +
      '@media(min-width:768px){.fk-bc{flex-basis:30%}.fk-brr{padding-left:35%}}' +
      // Categorías
      '.fk-g2{display:grid;grid-template-columns:1fr 1fr;gap:14px 10px}@media(min-width:768px){.fk-g2{grid-template-columns:repeat(3,1fr)}}' +
      '.fk-cat{display:block;color:#111!important;opacity:0;transform:translateY(22px) scale(.84);transform-origin:50% 60%;transition:opacity .45s ease,transform .6s cubic-bezier(.2,.8,.2,1)}' +
      '.fk-cat:nth-child(2n){transition-delay:.12s}.fk-cat.fk-on{opacity:1;transform:none}' +
      '.fk-cat .f{aspect-ratio:4/5;border-radius:6px;overflow:hidden;background:#ececec}.fk-cat img{width:100%;height:100%;object-fit:cover;display:block}' +
      '.fk-cat .n{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-top:8px;font:900 11px/1.2 ' + TIT + ';font-stretch:112%;letter-spacing:.04em;text-transform:uppercase}' +
      // Tarjeta de producto
      '.fk-pc{display:flex;flex-direction:column;border:1px solid #e6e6e6;border-radius:12px;padding:6px;background:#fff;color:#111!important}' +
      '.fk-pc .f{position:relative;aspect-ratio:4/5;border-radius:8px;overflow:hidden;background:#f1f1f1}.fk-pc img{width:100%;height:100%;object-fit:cover;display:block}' +
      '.fk-pc .off{position:absolute;left:8px;top:8px;background:var(--fk-n);color:#fff;border-radius:4px;padding:4px 7px;font:800 10px/1 ' + TXT + ';letter-spacing:.08em}' +
      '.fk-pc .nm{margin:10px 4px 6px;font:700 12px/1.3 ' + TXT + ';letter-spacing:.04em;text-transform:uppercase;min-height:31px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
      '.fk-pc .pr{margin:0 4px;font:800 16px/1.2 ' + TXT + '}.fk-pc .pr s{font-size:11.5px;font-weight:500;color:#999;margin-left:6px}' +
      '.fk-pc .sb{margin:3px 4px 10px;font:700 9.5px/1.3 ' + TXT + ';letter-spacing:.12em;text-transform:uppercase;color:#777}' +
      '.fk-pc .vd{margin-top:auto;display:flex;align-items:center;justify-content:center;gap:8px;background:var(--fk-n);color:#fff;border-radius:999px;padding:12px 8px;font:800 10.5px/1 ' + TXT + ';letter-spacing:.14em;text-transform:uppercase}' +
      '.fk-g2 .fk-pc{opacity:0;transform:translateY(22px) scale(.9);transition:opacity .45s ease,transform .6s cubic-bezier(.2,.8,.2,1)}.fk-g2 .fk-pc:nth-child(2n){transition-delay:.12s}.fk-g2 .fk-pc.fk-on{opacity:1;transform:none}' +
      // Calidad
      '.fk-cal{background:var(--fk-s)}.fk-cal .md{position:relative;border-radius:14px;overflow:hidden;aspect-ratio:4/5;background:#ddd;max-width:520px}' +
      '.fk-cal .md video,.fk-cal .md img{width:100%;height:100%;object-fit:cover;display:block}' +
      '.fk-cal .md b{position:absolute;left:12px;bottom:10px;color:#fff;font:900 22px/1 ' + TIT + ';font-stretch:125%;text-transform:uppercase;text-shadow:0 2px 12px rgba(0,0,0,.5)}' +
      '.fk-cal .tx{margin-top:22px}.fk-pill{display:inline-block;background:var(--fk-n);color:#fff;border-radius:4px;padding:9px 12px;font:700 11px/1.2 ' + TXT + ';margin-bottom:14px}' +
      '.fk-cal .fk-p{margin:12px 0 20px;text-align:left}' +
      '.fk-it{display:flex;gap:14px;align-items:flex-start;background:#fff;border:1px solid #e3e6ea;border-radius:10px;padding:16px;margin-bottom:12px}' +
      '.fk-it i{flex:none;width:28px;height:28px;border-radius:50%;background:var(--fk-a);color:' + ACT + ';display:flex;align-items:center;justify-content:center}.fk-it i svg{width:15px;height:15px}' +
      '.fk-it b{display:block;font:900 14px/1.15 ' + TIT + ';font-stretch:118%;text-transform:uppercase}.fk-it p{margin:5px 0 0;font-size:13.5px;line-height:1.45;color:#666}' +
      '.fk-it.fk-rv:nth-child(2){transition-delay:.1s}.fk-it.fk-rv:nth-child(3){transition-delay:.2s}' +
      '@media(min-width:900px){.fk-cal .fk-in{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}.fk-cal .tx{margin:0}}' +
      // Números que cuentan
      '.fk-nums{display:grid;grid-template-columns:repeat(var(--n,4),1fr);border-top:1px solid #eee;border-bottom:1px solid #eee;padding:26px 6px}' +
      '.fk-nums div{text-align:center;padding:0 4px;border-left:1px solid #eee}.fk-nums div:first-child{border-left:0}' +
      '.fk-nums b{display:block;font:900 clamp(22px,6.6vw,34px)/1 ' + TIT + ';font-stretch:112%;font-variant-numeric:tabular-nums}.fk-nums b sup{font-size:.45em;margin-left:2px}' +
      '.fk-nums small{display:block;margin-top:7px;font:700 9.5px/1.3 ' + TXT + ';letter-spacing:.12em;text-transform:uppercase;color:#666}' +
      // Por qué (oscuro)
      '.fk-why{background:var(--fk-n);color:#fff}.fk-why .fk-eb{color:var(--fk-a)}.fk-why .fk-p{color:rgba(255,255,255,.75)}.fk-why .fk-t.fk-rv{color:rgba(255,255,255,.3)}.fk-why .fk-t.fk-rv.fk-on{color:#fff}' +
      '.fk-wc{display:grid;grid-template-columns:repeat(var(--n,3),1fr);gap:8px}@media(max-width:380px){.fk-wc{gap:6px}}' +
      '.fk-w{background:#fff;color:#111;border-radius:10px;padding:10px 8px 16px;text-align:center;position:relative;opacity:.25;transform:scale(.94);transition:opacity .5s ease,transform .6s cubic-bezier(.2,.8,.2,1)}' +
      '.fk-w.fk-on{opacity:1;transform:none}.fk-w:nth-child(2){transition-delay:.25s}.fk-w:nth-child(3){transition-delay:.5s}.fk-w:nth-child(4){transition-delay:.75s}' +
      '.fk-w small{position:absolute;left:9px;top:7px;font:700 9px/1 ' + TXT + ';color:#999}' +
      '.fk-w .ic{position:relative;width:44px;height:44px;margin:14px auto 10px;display:flex;align-items:center;justify-content:center}.fk-w .ic svg.i{width:19px;height:19px}' +
      '.fk-w .ic svg.r{position:absolute;inset:0;width:44px;height:44px;transform:rotate(-90deg)}.fk-w .ic circle{fill:none;stroke:#cfcfcf;stroke-width:1.5;stroke-dasharray:132;stroke-dashoffset:132;transition:stroke-dashoffset 1.1s ease .2s}' +
      '.fk-w.fk-on .ic circle{stroke-dashoffset:0}' +
      '.fk-w b{display:block;font:900 11px/1.15 ' + TIT + ';font-stretch:112%;text-transform:uppercase}.fk-w p{margin:6px 0 0;font-size:11px;line-height:1.35;color:#666}' +
      // Reseñas reales de clientes, con la foto que mandaron
      '.fk-rs{background:#fff}.fk-rsr{display:grid;grid-auto-flow:column;grid-auto-columns:min(78vw,320px);gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -18px;padding:4px 18px 8px}.fk-rsr::-webkit-scrollbar{display:none}' +
      '.fk-rc{scroll-snap-align:start;background:var(--fk-s);border-radius:14px;overflow:hidden;display:flex;flex-direction:column;text-align:left}' +
      '.fk-rc .ft{position:relative;aspect-ratio:4/5;background:#ddd;overflow:hidden}.fk-rc .ft img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;opacity:0;transform:scale(1.04);transition:opacity .9s ease,transform 3.2s ease}.fk-rc .ft img.on{opacity:1;transform:none}' +
      '.fk-rc .ft .np{position:absolute;right:10px;top:10px;z-index:2;background:rgba(0,0,0,.55);color:#fff;border-radius:999px;padding:5px 9px;font:700 11px/1 ' + TXT + '}' +
      '.fk-rc .bd{padding:16px 16px 18px;display:flex;flex-direction:column;gap:10px;flex:1}.fk-rc .st{color:var(--fk-a);letter-spacing:2px;font-size:13px;line-height:1}' +
      '.fk-rc p{margin:0;font-size:15px;line-height:1.45;color:#222}.fk-rc .qn{margin-top:auto;display:flex;flex-direction:column;gap:3px}' +
      '.fk-rc .qn b{font:700 13px/1.2 ' + TXT + '}.fk-rc .qn small{font:600 10px/1.2 ' + TXT + ';letter-spacing:.14em;text-transform:uppercase;color:#888}' +
      '.fk-rsd{display:flex;justify-content:center;gap:6px;margin-top:14px}.fk-rsd i{width:6px;height:6px;border-radius:50%;background:#d6d6d6;transition:background .3s,width .3s}.fk-rsd i.on{background:var(--fk-n);width:18px;border-radius:3px}' +
      '@media(min-width:900px){.fk-rsr{grid-auto-columns:300px;justify-content:center}}' +
      '.fk-rc.fk-rv{transform:translateY(22px) scale(.86)}.fk-rc.fk-rv.fk-on{transform:none}.fk-rc.fk-rv:nth-child(2){transition-delay:.12s}' +
      '.fk-rc.sf{background:var(--fk-n);color:#fff}.fk-rc.sf .bd{justify-content:center;padding:28px 22px}.fk-rc.sf .bd:before{content:"\\201C";font:400 90px/.6 Georgia,serif;color:var(--fk-a);height:40px}' +
      '.fk-rc.sf p{color:#fff;font-size:19px}.fk-rc.sf .qn{margin-top:8px}.fk-rc.sf .qn b{color:#fff}.fk-rc.sf .qn small{color:rgba(255,255,255,.6)}' +
      // Preguntas
      '.fk-faq{background:var(--fk-s)}.fk-q{max-width:760px;margin:0 auto}' +
      '.fk-q details{background:#fff;border:1px solid #e3e6ea;border-radius:8px;margin-bottom:10px}' +
      '.fk-q summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:17px 16px;font:600 14.5px/1.35 ' + TXT + '}' +
      '.fk-q summary::-webkit-details-marker{display:none}.fk-q summary i{flex:none;width:28px;height:28px;border-radius:50%;background:#eceff2;display:flex;align-items:center;justify-content:center;font:400 20px/1 ' + TXT + ';font-style:normal;transition:transform .3s}' +
      '.fk-q details[open] summary i{transform:rotate(45deg)}.fk-q details div{padding:0 16px 16px;font-size:14px;line-height:1.55;color:#555}' +
      // Armá tu pedido: carrusel que avanza solo
      '.fk-car{overflow:hidden;margin:0 -18px 22px}.fk-carr{display:flex;gap:12px;padding:0 18px;will-change:transform}' +
      '.fk-carr .fk-pc{flex:0 0 42%;max-width:220px}.fk-carr .fk-pc .vd{display:none}.fk-carr .fk-pc .sb{display:none}' +
      '.fk-bb{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;max-width:520px;margin:0 auto 12px;border-radius:6px;padding:16px;font:800 12.5px/1 ' + TXT + ';letter-spacing:.14em;text-transform:uppercase}' +
      '.fk-bb.n{background:var(--fk-n);color:#fff!important}.fk-bb.w{background:#fff;color:#111!important;border:1.5px solid var(--fk-n)}.fk-bb.w svg{color:#25d366}' +
      // Tarjetas de producto de la tienda (listados y "productos similares")
      'body.fk-f .js-item-product .item-name,body.fk-f .js-item-product .js-item-name{font:700 12px/1.3 ' + TXT + '!important;letter-spacing:.04em;text-transform:uppercase}' +
      'body.fk-f .js-item-product .item-price,body.fk-f .js-item-product .js-price-display{font:800 16px/1.2 ' + TXT + '!important;color:#111!important}' +
      'body.fk-f .js-item-product .item-image,body.fk-f .js-item-product .item-image-container{border-radius:8px;overflow:hidden}' +
      'body.fk-f .fk-vd{display:flex;align-items:center;justify-content:center;gap:8px;margin:10px 0 4px;background:var(--fk-n);color:#fff!important;border-radius:999px;padding:12px 8px;font:800 10.5px/1 ' + TXT + ';letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important}' +
      'body.fk-f .js-item-product{border:1px solid #e6e6e6;border-radius:12px;padding:6px!important;background:#fff}' +
      'body.fk-f h1,body.fk-f h2.h1,body.fk-f .h1{font-family:' + TIT + '!important;font-stretch:125%;font-weight:900!important;text-transform:uppercase;letter-spacing:-.005em}' +
      '@media (prefers-reduced-motion: reduce){.fk-rv,.fk-cat,.fk-pc,.fk-w{opacity:1!important;transform:none!important;transition:none!important}}');
    document.body.classList.add('fk-f');

    // Cabecera oscura con el logo de la marca, menú, buscar (lupa que abre el buscador) y carrito, como en la referencia
    var hdr0 = document.querySelector('header.js-head-main, .js-head-main, header');
    if (F.logo && hdr0) {
      hCss('nvx-fk-hdr-css',
        'body.fk-f .js-head-main,body.fk-f .head-main{background:var(--fk-n)!important;border:0!important;box-shadow:none!important}' +
        'body.fk-f .js-head-main .btn-utility,body.fk-f .js-head-main .btn-utility svg,body.fk-f .js-head-main .cart-summary{color:#fff!important;fill:#fff!important}' +
        'body.fk-f .js-head-main .js-cart-widget-amount,body.fk-f .js-head-main .badge{background:var(--fk-a)!important;color:' + ACT + '!important;border-radius:999px!important;min-width:16px;height:16px;padding:0 4px!important;font:800 10px/16px ' + TXT + '!important;text-align:center;border:0!important}' +
        'body.fk-f .js-head-main .logo-img{height:' + (F.logoAlto || 44) + 'px!important;width:auto!important;max-width:170px;object-fit:contain}' +
        'body.fk-f .js-head-main .head-logo-row{padding-top:8px!important;padding-bottom:8px!important}' +
        '@media(max-width:767px){body.fk-f .js-head-main .js-search-utility{position:absolute!important;left:0;right:0;top:100%;padding:8px 15px;background:var(--fk-n);display:none}' +
        'body.fk-f .js-head-main.fk-bus .js-search-utility{display:block}}' +
        '.fk-lupa{background:none;border:0;padding:0 0 0 14px;color:#fff;line-height:0}@media(min-width:768px){.fk-lupa{display:none}}');
      var lg = hdr0.querySelector('.logo-img, #logo img, .js-logo-container img');
      if (lg) { lg.src = F.logo; lg.removeAttribute('srcset'); lg.removeAttribute('data-srcset'); }
      // Tiendas con logo de texto (sin imagen): se cambia el texto por el logo
      else { var lt = hdr0.querySelector('.logo-text'); if (lt) { lt.innerHTML = '<img class="logo-img" src="' + F.logo + '" alt="' + hEsc((lt.textContent || '').trim()) + '">'; lt.style.lineHeight = '0'; } }
      var lgp = document.querySelector('footer .footer-logo-img'); if (lgp) { lgp.classList.remove('lazyload'); lgp.removeAttribute('data-src'); lgp.src = F.logo; lgp.style.maxHeight = '40px'; lgp.style.width = 'auto'; }
      var cart0 = hdr0.querySelector('#ajax-cart');
      if (cart0 && !hdr0.querySelector('.fk-lupa')) {
        cart0.parentNode.insertAdjacentHTML('beforebegin', '<button type="button" class="fk-lupa" aria-label="Buscar"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>');
        hdr0.querySelector('.fk-lupa').addEventListener('click', function () { hdr0.classList.toggle('fk-bus'); var q = hdr0.querySelector('.js-search-utility input[type=search], .js-search-utility input'); if (q && hdr0.classList.contains('fk-bus')) q.focus(); });
      }
    }

    // Barra de anuncios arriba de la cabecera (en todas las páginas)
    var hoy = Date.now();
    var anuncios = (F.anuncios || []).filter(function (a) {
      return !a.desde && !a.hasta || ((!a.desde || hoy >= Date.parse(a.desde)) && (!a.hasta || hoy <= Date.parse(a.hasta)));
    });
    var hdr = document.querySelector('header.js-head-main, .js-head-main, header');
    if (anuncios.length && hdr && !document.querySelector('.fk-anu')) {
      var txtA = function (a) { return typeof a === 'string' ? hEsc(a) : hEsc(a.texto) + (a.detalle ? ' <em>· ' + hEsc(a.detalle) + '</em>' : ''); };
      hdr.insertAdjacentHTML('beforebegin', '<div class="fk-anu"><span>' + txtA(anuncios[0]) + '</span></div>');
      var bar = document.querySelector('.fk-anu'), ai = 0;
      if (anuncios.length > 1) setInterval(function () { ai = (ai + 1) % anuncios.length; bar.innerHTML = '<span>' + txtA(anuncios[ai]) + '</span>'; }, 3500);
    }

    // Cajas de precio en las tarjetas (como Wess, en los colores de la tienda): precio, transferencia, cuotas sin interés y "Ver más".
    // Solo datos reales: transferencia y cuotas salen de la tienda (o de fabrica.precios); si no hay, esa caja no va.
    var PRC = F.precios ? (F.precios === true ? {} : F.precios) : null;
    var datosVar = function (c) {
      var r = { sin: 0, tr: 0 };
      try {
        var dv = c.hasAttribute('data-variants') ? c : c.querySelector('[data-variants]'), v = dv && JSON.parse(dv.getAttribute('data-variants'))[0];
        if (!v) {
          var pe = c.querySelector('.js-price-display, .item-price'), ce = c.querySelector('.js-compare-price-display, .price-compare');
          r.precio = pe ? hNum(pe.textContent) : 0; r.antes = ce && ce.textContent.trim() ? hNum(ce.textContent) : 0;
          return r;
        }
        r.precio = v.price_number; r.antes = v.compare_at_price_number || 0;
        if (v.price_with_payment_discount_short) { var pd = hNum(v.price_with_payment_discount_short); if (pd && pd < v.price_number) r.tr = Math.round((1 - pd / v.price_number) * 100); }
        var inst = typeof v.installments_data === 'string' ? JSON.parse(v.installments_data) : v.installments_data;
        if (inst && typeof inst === 'object') Object.keys(inst).forEach(function (g) { Object.keys(inst[g] || {}).forEach(function (n) { if (inst[g][n].without_interests && +n > r.sin) r.sin = +n; }); });
      } catch (e) {}
      return r;
    };
    // Etiqueta de descuento propia (reemplaza la de Tiendanube): se calcula con el precio y el precio anterior reales
    var offBadge = function (precio, antes) {
      var o = antes > precio && precio ? Math.round((1 - precio / antes) * 100) : 0;
      return o >= 1 && o <= 90 ? '<span class="fk-off"><i>-' + o + '%</i><em>OFF</em></span>' : '';
    };
    if (PRC) hCss('nvx-fk-cj-css',
      '.fk-cj{display:flex;flex-direction:column;gap:7px;margin:10px 0 2px;font-family:' + TXT + ';text-align:left}' +
      '.fk-cj .bx{position:relative;overflow:hidden;display:flex;align-items:center;gap:10px;border-radius:12px;padding:9px 10px;border:1.5px solid #e4e4e4;background:#fff;opacity:0;transform:translateY(12px) scale(.98);transition:opacity .5s ease,transform .55s cubic-bezier(.2,.8,.2,1)}' +
      '.fk-on .fk-cj .bx,.fk-cj.fk-on .bx{opacity:1;transform:none}.fk-cj .bx:nth-child(2){transition-delay:.09s}.fk-cj .bx:nth-child(3){transition-delay:.18s}' +
      '.fk-cj .bx:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.7),transparent);transform:skewX(-18deg);pointer-events:none}' +
      '.fk-on .fk-cj .bx:after,.fk-cj.fk-on .bx:after{animation:fkSh 1.1s .4s ease forwards}@keyframes fkSh{to{left:130%}}' +
      '.fk-cj .ic{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:9px;background:var(--fk-s);color:var(--fk-n)}.fk-cj .ic svg{width:16px;height:16px}' +
      '.fk-cj .bx>div{min-width:0}.fk-cj small{display:block;font:700 9px/1.25 ' + TXT + ';letter-spacing:.13em;text-transform:uppercase;color:#8a8a8a}' +
      '.fk-cj b{display:block;margin-top:2px;font:900 clamp(16px,4.6vw,20px)/1.05 ' + TIT + ';font-stretch:112%;color:#111;letter-spacing:-.01em;font-variant-numeric:tabular-nums}.fk-cj b{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:5px}.fk-cj s{font:500 11px ' + TXT + ';color:#9a9a9a}' +
      '.fk-cj .tr{border-color:var(--fk-a);background:var(--fk-s)}.fk-cj .tr .ic{background:var(--fk-a);color:' + ACT + '}.fk-cj .tr small{color:#6f5c45}' +
      '.fk-cj .cu{flex-direction:column;align-items:stretch;gap:0;border-color:var(--fk-n);background:var(--fk-n)}.fk-cj .cu .r{display:flex;align-items:center;gap:10px}' +
      '.fk-cj .cu .ic{background:transparent;border:1.5px solid var(--fk-a);color:var(--fk-a)}.fk-cj .cu small{color:var(--fk-a)}.fk-cj .cu b{color:#fff;font-size:clamp(14px,4vw,17px);line-height:1.12}' +
      '.fk-cj .lg{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:9px;padding-top:8px;border-top:1px solid rgba(255,255,255,.14)}' +
      '.fk-cj .lg span{display:grid;place-items:center;height:21px;background:#fff;border-radius:4px}.fk-cj .lg svg{height:12px;width:auto;max-width:90%}' +
      '.fk-cj .vm{display:flex;justify-content:center;align-items:center;gap:8px;margin-top:3px;background:var(--fk-n);color:#fff!important;border-radius:10px;padding:13px 8px;font:800 11px/1 ' + TXT + ';letter-spacing:.14em;text-transform:uppercase;transition:background .25s,color .25s}' +
      '.fk-cj .vm svg{transition:transform .25s}.fk-pc:hover .fk-cj .vm,.fk-cj .vm:hover{background:var(--fk-a);color:' + ACT + '!important}.fk-pc:hover .fk-cj .vm svg,.fk-cj .vm:hover svg{transform:translateX(4px)}' +
      '.fk-pc:has(.fk-cj) .pr,.fk-pc:has(.fk-cj) .vd{display:none}' +
      // Etiqueta de descuento propia
      'body.fk-f [data-store="product-item-offer-label"]{display:none!important}' +
      // Etiqueta de promo por cantidad de Tiendanube ("20% OFF / Comprando 2 o más") con la estética de la tienda; el texto sigue saliendo de Tiendanube
      'body.fk-f [data-store="product-item-promotion-label"]{display:inline-flex!important;flex-direction:column;align-items:flex-start;gap:3px;position:relative;overflow:hidden;background:var(--fk-n)!important;border:0!important;border-radius:7px!important;padding:6px 9px 6px!important;box-shadow:0 6px 14px -6px rgba(0,0,0,.45);text-align:left!important;opacity:1!important}' +
      'body.fk-f [data-store="product-item-promotion-label"] span{display:block;margin:0!important}' +
      'body.fk-f [data-store="product-item-promotion-label"] span:first-of-type{font:900 13.5px/1 ' + TIT + '!important;font-stretch:112%;color:var(--fk-a)!important;letter-spacing:-.01em}' +
      'body.fk-f [data-store="product-item-promotion-label"] span+span{font:800 8px/1.15 ' + TXT + '!important;letter-spacing:.14em;text-transform:uppercase;color:#fff!important}' +
      'body.fk-f [data-store="product-item-promotion-label"]:after{content:"";position:absolute;top:0;bottom:0;left:-70%;width:45%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.3),transparent);transform:skewX(-18deg);animation:fkOf 3.2s 1.4s ease-in-out infinite}' +
      '.fk-off{position:absolute;left:8px;top:8px;z-index:6;display:inline-flex;align-items:baseline;gap:4px;background:var(--fk-n);border-radius:7px;padding:6px 8px 5px;box-shadow:0 6px 14px -6px rgba(0,0,0,.45);overflow:hidden;pointer-events:none}' +
      '.fk-off i{font:900 13.5px/1 ' + TIT + ';font-stretch:112%;font-style:normal;color:var(--fk-a);letter-spacing:-.01em}.fk-off em{font:800 8.5px/1 ' + TXT + ';font-style:normal;letter-spacing:.16em;color:#fff}' +
      '.fk-off:after{content:"";position:absolute;top:0;bottom:0;left:-70%;width:45%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-18deg);animation:fkOf 3.2s 1s ease-in-out infinite}@keyframes fkOf{0%,60%{left:-70%}100%{left:140%}}' +
      'body.fk-f [data-store^="product-image"]{position:relative}body.fk-f [data-store^="product-image"]>.fk-off{left:14px;top:14px;padding:8px 11px 7px}body.fk-f [data-store^="product-image"]>.fk-off i{font-size:17px}' +
      // Tarjetas de la categoría: mismo alto, misma foto 4:5 y cajas abajo
      'body.fk-f .js-item-product{display:flex!important;flex-direction:column}body.fk-f .js-item-product>.js-item-info-container{flex:none}body.fk-f .js-item-product>.fk-cj{flex:1}body.fk-f .js-item-product>.fk-cj>.vm{margin-top:auto}' +
      'body.fk-f .js-item-product .js-item-image-padding{padding-bottom:125%!important}body.fk-f .js-item-product .js-item-image-padding img{position:absolute!important;left:0!important;top:0!important;right:auto!important;bottom:auto!important;transform:none!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;object-fit:cover!important}' +
      'body.fk-f .js-item-product .item-description{padding:10px 4px 4px!important}body.fk-f .js-item-product .js-item-name{min-height:31px;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:6px!important;opacity:1!important;color:#111!important}' +
      '.fk-cj .cs b{font-size:15px}.fk-cj .wq{display:flex;align-items:center;justify-content:center;gap:8px;border:1.5px solid var(--fk-n);background:#fff;color:#111!important;font:800 10px/1.2 ' + TXT + ';letter-spacing:.1em;text-transform:uppercase;text-align:center;padding:13px 8px}.fk-cj .wq svg{flex:none;color:#25d366}' +
      // Carrusel: tarjeta compacta, sin huecos
      '.fk-pc .mn{display:none}.fk-carr .fk-pc .fk-cj,.fk-carr .fk-pc .pr{display:none!important}.fk-carr .fk-pc .mn{display:flex;flex-direction:column;gap:6px;margin:0 4px 4px;flex:1}' +
      '.fk-pc .mn .mp small{display:block;font:700 8.5px/1 ' + TXT + ';letter-spacing:.16em;text-transform:uppercase;color:#8a8a8a}.fk-pc .mn .mp b{font:900 18px/1.2 ' + TIT + ';font-stretch:112%}.fk-pc .mn .mp s{margin-left:6px;font-size:11px;color:#9a9a9a}' +
      '.fk-pc .mn .mt{display:flex;justify-content:space-between;align-items:center;gap:6px;background:var(--fk-s);border:1px solid var(--fk-a);border-radius:8px;padding:7px 8px}.fk-pc .mn .mt span{font:800 8.5px/1.1 ' + TXT + ';letter-spacing:.1em;text-transform:uppercase;color:#6f5c45}.fk-pc .mn .mt b{font:900 14px/1 ' + TIT + ';font-stretch:112%}' +
      '.fk-pc .mn .mc{font:500 11px/1.35 ' + TXT + ';color:#666}.fk-pc .mn .mc b{color:#111}' +
      '.fk-pc .mn .mv{margin-top:auto;display:flex;align-items:center;justify-content:center;gap:6px;background:var(--fk-n);color:#fff;border-radius:8px;padding:11px 6px;font:800 10px/1 ' + TXT + ';letter-spacing:.14em;text-transform:uppercase}' +
      '.fk-carr{align-items:stretch}.fk-carr .fk-pc .nm{min-height:31px}' +
      // Pie de página en los colores del diseño
      'body.fk-f footer.js-footer,body.fk-f footer.js-footer .footer-colors,body.fk-f footer.footer-colors{background:var(--fk-n)!important;color:#d9d4cc!important;border-top:3px solid var(--fk-a)}' +
      'body.fk-f footer.js-footer a,body.fk-f footer.js-footer .footer-menu-link{color:#f1eee9!important;text-decoration:none!important;transition:color .2s}body.fk-f footer.js-footer a:hover{color:var(--fk-a)!important}' +
      'body.fk-f footer.js-footer svg{fill:var(--fk-a)!important;color:var(--fk-a)!important}' +
      'body.fk-f footer.js-footer input[type=email],body.fk-f footer.js-footer input[type=text]{background:transparent!important;border:1.5px solid rgba(203,181,156,.55)!important;border-radius:8px!important;color:#fff!important}' +
      'body.fk-f footer.js-footer input::placeholder{color:#bdb5aa!important}body.fk-f footer.js-footer input[type=submit],body.fk-f footer.js-footer .btn-link{color:var(--fk-a)!important;font-weight:800!important}' +
      'body.fk-f footer.js-footer .footer-legal,body.fk-f footer.js-footer .js-footer-legal{background:#0b0b0b!important;color:#9a948b!important}body.fk-f footer.js-footer .footer-legal a{color:#d9d4cc!important}' +
      'body.fk-f footer.js-footer .powered-by-logo svg,body.fk-f footer.js-footer .footer-legal svg{fill:#d9d4cc!important}' +
      '.js-item-product:has(.fk-cj) .item-price-container,.js-item-product:has(.fk-cj) .js-price-display,.js-item-product:has(.fk-cj) .js-compare-price-display,.js-item-product:has(.fk-cj) .fk-vd{display:none!important}' +
      '@media (prefers-reduced-motion:reduce){.fk-cj .bx{opacity:1;transform:none;transition:none}.fk-cj .bx:after{animation:none!important}}');
    var cajas = function (p, href) {
      if (!PRC || !p.precio) return '';
      var IC_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="8" cy="8" r="1.5"/></svg>';
      var IC_T = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/></svg>';
      var IC_C = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></svg>';
      var tr = PRC.transferencia || p.tr || 0, sin = PRC.cuotas || p.sin || 0, MP = NEVUX.mediosDePago || [];
      var h = '<div class="bx ls"><span class="ic">' + IC_L + '</span><div><small>' + hEsc(PRC.etiquetaPrecio || 'Precio') + '</small><b>' + hMoney(p.precio) + (p.antes > p.precio ? '<s>' + hMoney(p.antes) + '</s>' : '') + '</b></div></div>';
      if (tr > 0) h += '<div class="bx tr"><span class="ic">' + IC_T + '</span><div><small>Transferencia · ' + tr + '% OFF</small><b>' + hMoney(Math.round(p.precio * (1 - tr / 100))) + '</b></div></div>';
      var logos = MP.length ? '<div class="lg">' + MP.slice(0, 6).map(function (m) { return '<span title="' + hEsc(nombrePago(m)) + '">' + (LOGOS_PAGO[String(m).toUpperCase().replace(/\s+/g, '')] || hEsc(m)) + '</span>'; }).join('') + '</div>' : '';
      if (sin > 1) h += '<div class="bx cu"><div class="r"><span class="ic">' + IC_C + '</span><div><small>' + sin + ' cuotas sin interés</small><b>' + hMoney(Math.round(p.precio / sin)) + '</b></div></div>' + logos + '</div>';
      else if (PRC.pagoTexto) h += '<div class="bx cu"><div class="r"><span class="ic">' + IC_C + '</span><div><small>' + hEsc(PRC.pagoEtiqueta || 'Medios de pago') + '</small><b style="font-size:13.5px;line-height:1.2">' + hEsc(PRC.pagoTexto) + '</b></div></div>' + logos + '</div>';
      var bt = hEsc(PRC.boton || 'Ver más') + ' ' + flecha;
      return '<div class="fk-cj">' + h + (href ? '<a class="vm" href="' + hEsc(href) + '">' + bt + '</a>' : '<span class="vm">' + bt + '</span>') + '</div>';
    };
    // Tarjetas de la tienda (listados, similares): botón "Ver detalles"
    var verDet = function () {
      [].forEach.call(document.querySelectorAll('.js-item-product:not(.fk-vdo)'), function (c) {
        if (c.closest('.fk')) return;
        c.classList.add('fk-vdo');
        var a = c.querySelector('a[href*="/productos/"]');
        var dv0 = datosVar(c), imc = c.querySelector('.item-image, .js-product-item-image-container-private');
        if (imc) imc.insertAdjacentHTML('beforeend', offBadge(dv0.precio, dv0.antes));
        if (a && PRC && !dv0.precio) {
          var nm0 = c.querySelector('.js-item-name');
          c.insertAdjacentHTML('beforeend', '<div class="fk-cj fk-rv"><div class="bx ls cs"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 5h16v11H9l-5 4z"/></svg></span><div><small>Precio</small><b>A consultar</b></div></div>' +
            (NEVUX.whatsapp ? '<a class="bx wq" target="_blank" rel="noopener" href="' + wa('Hola! Quería consultar el precio de ' + (nm0 ? nm0.textContent.trim() : 'una camiseta')) + '">' + waIco + '<span>Consultar por WhatsApp</span></a>' : '') +
            '<a class="vm" href="' + hEsc(a.getAttribute('href')) + '">' + hEsc(PRC.boton || 'Ver más') + ' ' + flecha + '</a></div>');
          revelar(c); return;
        }
        if (a && PRC) { var dvp = dv0; if (dvp.precio) { c.insertAdjacentHTML('beforeend', cajas(dvp, a.getAttribute('href'))); var cj = c.querySelector('.fk-cj'); cj.classList.add('fk-rv'); revelar(c); return; } }
        if (a) c.insertAdjacentHTML('beforeend', '<a class="fk-vd" href="' + a.getAttribute('href') + '">' + hEsc(F.verDetalles || 'Ver detalles') + ' ' + flecha + '</a>');
      });
    };
    verDet();
    if ('MutationObserver' in window) { var tv; new MutationObserver(function () { clearTimeout(tv); tv = setTimeout(verDet, 300); }).observe(document.body, { childList: true, subtree: true }); }

    // Productos reales de una página de categoría de la tienda
    var leerProductos = function (url, cant) {
      return fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (txt) {
        var doc = new DOMParser().parseFromString(txt, 'text/html');
        return [].slice.call(doc.querySelectorAll('.js-item-product')).slice(0, cant || 6).map(function (c) {
          var a = c.querySelector('a[href*="/productos/"]'), im = c.querySelector('img');
          var ss = im && (im.getAttribute('data-srcset') || im.getAttribute('srcset') || '');
          var foto = im ? (ss ? ss.split(',').pop().trim().split(' ')[0] : im.getAttribute('data-src') || im.getAttribute('src')) : '';
          var nm = c.querySelector('.js-item-name, .item-name');
          var pr = c.querySelector('.js-price-display, .item-price'), cp = c.querySelector('.js-compare-price-display, .price-compare');
          var dv = datosVar(c);
          return { url: a ? a.getAttribute('href') : '#', foto: (foto || '').replace(/^\/\//, 'https://'), nombre: nm ? nm.textContent.trim() : (a && a.getAttribute('title')) || '',
            precio: pr ? hNum(pr.textContent) : 0, antes: cp && cp.textContent.trim() ? hNum(cp.textContent) : 0, sin: dv.sin, tr: dv.tr };
        }).filter(function (p) { return p.nombre && p.precio; });
      });
    };
    // Versión compacta de las cajas para tarjetas angostas (carrusel): precio, transferencia y cuotas
    var mini = function (p) {
      if (!PRC || !p.precio) return '';
      var tr = PRC.transferencia || p.tr || 0, sin = PRC.cuotas || p.sin || 0;
      return '<div class="mn"><div class="mp"><small>' + hEsc(PRC.etiquetaPrecio || 'Precio') + '</small><b>' + hMoney(p.precio) + '</b>' + (p.antes > p.precio ? '<s>' + hMoney(p.antes) + '</s>' : '') + '</div>' +
        (tr > 0 ? '<div class="mt"><span>Transferencia</span><b>' + hMoney(Math.round(p.precio * (1 - tr / 100))) + '</b></div>' : '') +
        (sin > 1 ? '<div class="mc">' + sin + ' cuotas sin interés de <b>' + hMoney(Math.round(p.precio / sin)) + '</b></div>' : '') +
        '<span class="mv">' + hEsc(PRC.boton || 'Ver más') + ' ' + flecha + '</span></div>';
    };
    var tarjeta = function (p, sub) {
      var off = p.antes > p.precio ? Math.round((1 - p.precio / p.antes) * 100) : 0;
      return '<a class="fk-pc" href="' + hEsc(p.url) + '"><div class="f"><img src="' + hEsc(p.foto) + '" alt="' + hEsc(p.nombre) + '" loading="lazy">' +
        offBadge(p.precio, p.antes) + '</div><div class="nm">' + hEsc(p.nombre) + '</div>' +
        '<div class="pr">' + hMoney(p.precio) + (off ? '<s>' + hMoney(p.antes) + '</s>' : '') + '</div>' + mini(p) + (sub ? '<div class="sb">' + hEsc(sub) + '</div>' : '') + cajas(p) +
        '<span class="vd">' + hEsc(F.verDetalles || 'Ver detalles') + ' ' + flecha + '</span></a>';
    };

    // Probador de talle en 5 pasos (como el "Tu talle en 20 segundos" de Wess), en los colores de la tienda.
    // Para quién, versión, altura, peso y calce. Busca el talle en la tabla real de la tienda por altura y peso
    // (versiones[].tabla; nino.tabla se elige solo por altura). Sin tabla real no se muestra.
    var PB_GLOBOS = ['¡Hola! ¿Para quién buscamos?', '¿Qué versión te gusta?', 'Mové la barra y crezco.', 'Ahora te doy tu forma.', 'Mirá cómo me queda con cada calce.', '¡Listo! Ya sé tu talle.'];
    var probadorHtml = function (PB) {
      hCss('nvx-fk-pb-css',
        '.fk-pb{background:var(--fk-s)}.fk-pb .tp{text-align:center;margin-bottom:16px}' +
        '.fk-pb .pl{display:inline-flex;align-items:center;gap:8px;background:var(--fk-n);color:#fff;border-radius:999px;padding:8px 15px;font:800 10.5px/1 ' + TXT + ';letter-spacing:.14em;text-transform:uppercase}' +
        '.fk-pb .pl i{width:8px;height:8px;border-radius:50%;background:var(--fk-a);animation:fkBl 1.2s ease-in-out infinite}@keyframes fkBl{50%{opacity:.25;transform:scale(.7)}}' +
        '.fk-pb h2{margin:12px 0 0;font-size:clamp(22px,6.4vw,38px)}.fk-pb h2 em{font-style:normal;background:linear-gradient(transparent 58%,var(--fk-a) 58%);padding:0 3px}' +
        '.fk-pb .tp p{margin:10px auto 0;max-width:460px;font-size:13.5px;line-height:1.5;color:#666}' +
        '.fk-pb .gr{display:grid;grid-template-columns:44% 1fr;gap:10px;align-items:stretch;max-width:880px;margin:0 auto}' +
        '.fk-pb .vz{position:relative;min-height:390px;border-radius:18px;overflow:hidden;background:#e9e6e1;isolation:isolate}' +
        '.fk-pb .vz video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;filter:grayscale(.3) blur(1.5px)}.fk-pb .vz:before{content:"";position:absolute;inset:0;z-index:-1;background:rgba(241,238,233,.72)}' +
        '.fk-pb .gl{position:absolute;left:8px;right:8px;top:8px;z-index:3;background:#fff;border-radius:12px;padding:8px 10px;font:700 12px/1.3 ' + TXT + ';box-shadow:0 6px 16px rgba(0,0,0,.08)}' +
        '.fk-pb .gl.in{animation:fkGl .5s cubic-bezier(.2,1.4,.4,1) both}@keyframes fkGl{from{opacity:0;transform:translateY(-6px) scale(.9)}}' +
        '.fk-pb svg.fg{position:absolute;left:0;right:0;bottom:118px;margin:auto;height:calc(100% - 170px);width:100%;overflow:visible}' +
        '.fk-pb .fg .bd,.fk-pb .fg .hd,.fk-pb .fg .cm{transform-box:view-box;transition:transform .55s cubic-bezier(.2,.8,.2,1)}' +
        '.fk-pb .fg .bd{transform-origin:100px 396px}.fk-pb .fg .cm{transform-origin:100px 150px}.fk-pb .fg.fs{animation:fkFs 1s ease}@keyframes fkFs{30%{transform:translateY(-14px)}60%{transform:none}75%{transform:translateY(-6px)}}' +
        '.fk-pb .hud{position:absolute;left:8px;right:8px;bottom:8px;display:grid;grid-template-columns:1fr 1fr;gap:6px}' +
        '.fk-pb .hud div{background:#fff;border-radius:10px;padding:7px 8px;text-align:center;border:1.5px solid transparent;transition:border-color .3s}.fk-pb .hud div.on{border-color:var(--fk-a)}' +
        '.fk-pb .hud small{display:block;font:800 8.5px/1 ' + TXT + ';letter-spacing:.14em;text-transform:uppercase;color:#8a8a8a}' +
        '.fk-pb .hud b{display:block;margin-top:4px;font:900 17px/1 ' + TIT + ';font-stretch:112%;font-variant-numeric:tabular-nums}.fk-pb .hud b i{font:600 10px ' + TXT + ';color:#8a8a8a;margin-left:2px;font-style:normal}' +
        '.fk-pb .qz{background:#fff;border-radius:18px;padding:12px;display:flex;flex-direction:column;min-width:0;box-shadow:0 14px 30px -22px rgba(0,0,0,.35)}' +
        '.fk-pb .br{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}.fk-pb .br i{height:4px;border-radius:4px;background:#e7e4df;transition:background .35s}.fk-pb .br i.on{background:var(--fk-n)}' +
        '.fk-pb .ps{margin-top:11px;font:800 9.5px/1 ' + TXT + ';letter-spacing:.16em;text-transform:uppercase;color:#6f5c45}' +
        '.fk-pb h3{margin:6px 0 4px;font:900 clamp(16px,4.4vw,22px)/1.08 ' + TIT + ';font-stretch:112%;text-transform:uppercase;color:#111}' +
        '.fk-pb .qz>p{margin:0 0 12px;font-size:12px;line-height:1.4;color:#777}' +
        '.fk-pb .op{display:grid;grid-template-columns:1fr;gap:7px}.fk-pb .op.d2{grid-template-columns:1fr 1fr}' +
        '.fk-pb .op button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border:1.5px solid #e4e1dc;background:#fff;border-radius:12px;padding:11px 6px;font:800 13px/1.15 ' + TXT + ';color:#111;cursor:pointer;transition:border-color .2s,background .2s,transform .15s}' +
        '.fk-pb .op button:active{transform:scale(.97)}.fk-pb .op button small{font:500 10.5px/1.25 ' + TXT + ';color:#888}' +
        '.fk-pb .op button.on{border-color:var(--fk-n);background:var(--fk-s)}' +
        '.fk-pb .rg{text-align:center;padding:4px 0}.fk-pb .rg b{display:block;font:900 clamp(34px,10vw,48px)/1 ' + TIT + ';font-stretch:112%;font-variant-numeric:tabular-nums}.fk-pb .rg b i{font:700 14px ' + TXT + ';font-style:normal;color:#888;margin-left:3px}' +
        '.fk-pb .rg input{width:100%;margin-top:16px;accent-color:' + NG + '}.fk-pb .rg .ll{display:flex;justify-content:space-between;font:600 10.5px/1 ' + TXT + ';color:#9a9a9a;margin-top:5px}' +
        '.fk-pb .rs{text-align:center}.fk-pb .ar{position:relative;width:118px;height:118px;margin:2px auto 8px}.fk-pb .ar svg{width:100%;height:100%;transform:rotate(-90deg)}' +
        '.fk-pb .ar circle{fill:none;stroke-width:9;stroke-linecap:round}.fk-pb .ar .b{stroke:#eee}.fk-pb .ar .f{stroke:var(--fk-a);stroke-dasharray:346;stroke-dashoffset:346;transition:stroke-dashoffset 1.2s cubic-bezier(.2,.8,.2,1)}' +
        '.fk-pb .ar b{position:absolute;inset:0;display:grid;place-items:center;font:900 40px/1 ' + TIT + ';font-stretch:118%}' +
        '.fk-pb .rs h4{margin:0;font:900 16px/1.15 ' + TIT + ';font-stretch:112%;text-transform:uppercase}.fk-pb .rs p{margin:6px 0 12px;font-size:12px;line-height:1.45;color:#666}' +
        '.fk-pb .rs a{display:flex;align-items:center;justify-content:center;gap:8px;border-radius:10px;padding:12px 8px;font:800 11px/1.1 ' + TXT + ';letter-spacing:.1em;text-transform:uppercase;margin-top:7px}' +
        '.fk-pb .rs .go{background:var(--fk-n);color:#fff!important}.fk-pb .rs .wa{border:1.5px solid var(--fk-n);color:#111!important}' +
        '.fk-pb .rs .nt{display:block;margin-top:9px;font-size:10.5px;color:#999}' +
        '.fk-pb .nv{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:auto;padding-top:14px}' +
        '.fk-pb .nv button{border:0;background:#f3f1ee;border-radius:12px;padding:13px 16px;font:700 13px/1 ' + TXT + ';color:#9a9a9a;cursor:pointer}.fk-pb .nv button:disabled{opacity:.5;cursor:default}' +
        '.fk-pb .nv .sg{flex:1;background:var(--fk-n);color:#fff;font-weight:800;box-shadow:0 10px 20px -10px rgba(0,0,0,.5)}' +
        '.fk-pb .cf{position:absolute;z-index:6;width:8px;height:12px;border-radius:2px;top:16%;animation:fkCf 2s ease-in forwards}@keyframes fkCf{to{transform:translate(var(--dx),330px) rotate(var(--rt));opacity:0}}' +
        '@media(max-width:380px){.fk-pb .gr{grid-template-columns:1fr}.fk-pb .vz{min-height:340px}}' +
        '@media(min-width:768px){.fk-pb .gr{gap:16px}.fk-pb .qz{padding:22px}.fk-pb .vz{min-height:460px}}' +
        '@media (prefers-reduced-motion:reduce){.fk-pb .pl i{animation:none}.fk-pb .fg .bd,.fk-pb .fg .hd,.fk-pb .fg .cm{transition:none}}');
      var piel = '#d9a57c', cam = NG, det = AC;
      var fig = '<svg class="fg" viewBox="0 0 200 400" preserveAspectRatio="xMidYMax meet" aria-hidden="true">' +
        '<ellipse cx="100" cy="396" rx="46" ry="5" fill="rgba(0,0,0,.12)"/>' +
        '<g class="bd">' +
          // piernas, medias y botines
          '<path d="M78 262h19l-2 110H82z" fill="' + piel + '"/><path d="M103 262h19l-4 110h-13z" fill="' + piel + '"/>' +
          '<path d="M81 330h15l-1 42H82z" fill="#fff"/><path d="M104 330h15l-1 42h-13z" fill="#fff"/><path d="M81 336h15v5H81zM104 336h15v5h-15z" fill="' + det + '"/>' +
          '<path d="M80 372h17v10H70c0-6 4-10 10-10z" fill="#111"/><path d="M103 372h17c6 0 10 4 10 10h-27z" fill="#111"/>' +
          // short
          '<path d="M72 236h56l5 52H105l-5-26-5 26H67z" fill="#111"/><path d="M72 236h56v6H72z" fill="' + det + '"/>' +
          // brazos
          '<path d="M52 150l-12 70c-1 6 8 8 10 2l14-62z" fill="' + piel + '"/><path d="M148 150l12 70c1 6-8 8-10 2l-14-62z" fill="' + piel + '"/>' +
          // camiseta
          '<g class="cm"><path d="M76 120l-26 12-10 34 16 6 10-20 1 92h66l1-92 10 20 16-6-10-34-26-12c-4 8-12 13-24 13s-20-5-24-13z" fill="' + cam + '"/>' +
          '<path d="M76 120c4 8 12 13 24 13s20-5 24-13l-5-2c-4 6-10 9-19 9s-15-3-19-9z" fill="' + det + '"/>' +
          '<path d="M40 166l16 6 2-5-16-6zM160 166l-16 6-2-5 16-6z" fill="' + det + '"/>' +
          '<text x="100" y="196" text-anchor="middle" font-family="Archivo,Arial Black,sans-serif" font-weight="900" font-size="38" fill="' + det + '">10</text></g>' +
        '</g>' +
        '<g class="hd"><path d="M93 104h14v18H93z" fill="' + piel + '"/><circle cx="100" cy="86" r="22" fill="' + piel + '"/>' +
          '<path d="M78 84c0-16 10-24 22-24s22 8 22 22c-6-6-14-8-22-8s-16 3-22 10z" fill="#2b2522"/>' +
          '<circle cx="92" cy="88" r="2.4" fill="#2b2522"/><circle cx="108" cy="88" r="2.4" fill="#2b2522"/><path d="M93 97c4 3 10 3 14 0" stroke="#2b2522" stroke-width="2" fill="none" stroke-linecap="round"/></g>' +
        '</svg>';
      var chip = function (k, l, u) { return '<div data-c="' + k + '"><small>' + l + '</small><b><span>—</span>' + (u ? '<i>' + u + '</i>' : '') + '</b></div>'; };
      return '<section class="fk-sec fk-pb" id="probador"><div class="fk-in"><div class="tp fk-rv"><span class="pl"><i></i>' + hEsc(PB.etiqueta || 'Tu talle en 20 segundos') + '</span>' +
        '<h2 class="fk-t">' + hEsc(PB.titulo || 'Probate la camiseta') + ' <em>' + hEsc(PB.destacado || 'sin salir de casa') + '</em></h2>' + (PB.texto ? '<p>' + hEsc(PB.texto) + '</p>' : '') + '</div>' +
        '<div class="gr fk-rv"><div class="vz">' + (PB.video ? '<video data-src="' + hEsc(PB.video) + '" muted loop playsinline></video>' : '') + '<div class="gl"></div>' + fig +
        '<div class="hud">' + chip('alt', 'Altura', 'cm') + chip('pes', 'Peso', 'kg') + chip('pec', 'Pecho camiseta', 'cm') + chip('tal', 'Talle') + '</div></div>' +
        '<div class="qz"><div class="br"><i></i><i></i><i></i><i></i><i></i></div><div class="ps"></div><h3></h3><p></p><div class="cn"></div>' +
        '<div class="nv"><button type="button" class="at">Atrás</button><button type="button" class="sg">Siguiente</button></div></div></div></div></section>';
    };
    var initProbador = function (box, PB) {
      if (!box) return;
      // Tabla real de la tienda: versiones[].tabla y nino.tabla = [{ talle, pecho, largo, alt: [min, max], peso: [min, max] }]
      var VS = PB.versiones || [], NI = PB.nino, $ = function (q) { return box.querySelector(q); };
      var PARA = (PB.para || [{ n: 'Hombre' }, { n: 'Mujer' }]).concat(NI ? [{ n: NI.nombre || 'Niño', s: NI.texto || '' }] : []);
      var R = { para: '', ver: VS.length === 1 ? VS[0].nombre : '', alt: 175, pes: 72, fit: null }, paso = 0;
      var esNino = function () { return !!NI && R.para === (NI.nombre || 'Niño'); };
      var PASOS, NP;
      var armar = function () {
        var n = esNino();
        PASOS = [{ k: 'para', q: '¿Para quién buscamos?', t: 'Cambia la tabla de talles y el tamaño del personaje.', o: PARA }];
        if (!n && VS.length > 1) PASOS.push({ k: 'ver', q: PB.versionPregunta || '¿Qué versión buscás?', t: PB.versionTexto || '', o: VS.map(function (v) { return { n: v.nombre, s: v.texto }; }) });
        PASOS.push(n ? { k: 'alt', q: '¿Cuánto mide?', t: 'En los talles de niño, el talle se elige por altura.', min: 90, max: 170, u: 'cm' } : { k: 'alt', q: '¿Cuánto medís?', t: 'Mové la barra hasta tu altura.', min: 148, max: 205, u: 'cm' });
        if (!n) {
          PASOS.push({ k: 'pes', q: '¿Cuánto pesás?', t: 'La tabla de talles usa altura y peso.', min: 45, max: 130, u: 'kg' });
          PASOS.push({ k: 'fit', q: '¿Cómo te gusta que quede?', t: '', o: [{ n: 'Ajustada', s: 'Un talle menos', v: -1 }, { n: 'Normal', s: 'El de la tabla', v: 0 }, { n: 'Suelta', s: 'Un talle más', v: 1 }] });
        }
        NP = PASOS.length;
        var br = $('.br'); if (br.children.length !== NP) { br.innerHTML = new Array(NP + 1).join('<i></i>'); br.style.gridTemplateColumns = 'repeat(' + NP + ',1fr)'; }
      };
      var version = function () { for (var i = 0; i < VS.length; i++) if (VS[i].nombre === R.ver) return VS[i]; return VS[0]; };
      var talle = function () {
        var n = esNino(), V = n ? NI : version(), C = V.tabla, pos = function (val, k) { for (var j = 0; j < C.length; j++) if (C[j][k] && val <= C[j][k][1]) return j; return C.length - 1; };
        var i = pos(R.alt, 'alt');
        if (!n && C[0].peso) i = Math.max(i, pos(R.pes, 'peso'));
        if (!n && R.fit) i = Math.max(0, Math.min(C.length - 1, i + R.fit));
        return { r: C[i], t: C[i].talle, i: i, n: C.length, V: V };
      };
      var fg = $('.fg'), bd = $('.fg .bd'), hd = $('.fg .hd'), cm = $('.fg .cm');
      hd.style.transformOrigin = '100px 120px';
      var dibujar = function () {
        var n = esNino(), sy = n ? Math.max(.5, Math.min(.96, R.alt / 178)) : Math.max(.84, Math.min(1.1, R.alt / 178));
        var k = n ? 1 : Math.max(.8, Math.min(1.5, Math.pow(R.pes / (.92 * (R.alt - 100)), .62)));
        var sx = (n ? sy * 1.05 : Math.max(.82, Math.min(1.45, .55 + .45 * k))) * (R.para === 'Mujer' ? .93 : 1);
        bd.style.transform = 'scale(' + sx.toFixed(3) + ',' + sy.toFixed(3) + ')';
        hd.style.transform = 'translateY(' + ((396 - 120) * (1 - sy)).toFixed(1) + 'px)' + (n ? ' scale(' + Math.max(.72, sy * 1.15).toFixed(3) + ')' : '');
        var f = R.fit == null || n ? 1 : R.fit < 0 ? .985 : R.fit > 0 ? 1.03 : 1;
        cm.style.transform = 'scale(' + f + ',1)';
        var set = function (c, v) { var el = box.querySelector('[data-c="' + c + '"] span'); if (el) el.textContent = v; };
        var T = R.para ? talle() : null, fin = paso >= NP;
        set('alt', R.alt); set('pes', n ? '—' : R.pes);
        set('pec', fin && T ? T.r.pecho : '—'); set('tal', fin && T ? T.t : '—');
      };
      var globo = function (t) { var g = $('.gl'); g.textContent = t; g.classList.remove('in'); void g.offsetWidth; g.classList.add('in'); };
      var pintar = function () {
        armar();
        var fin = paso >= NP, P = PASOS[paso];
        [].forEach.call(box.querySelectorAll('.br i'), function (i, n) { i.classList.toggle('on', n <= paso); });
        globo(PB_GLOBOS[fin ? 5 : ['para', 'ver', 'alt', 'pes', 'fit'].indexOf(P.k)]);
        [].forEach.call(box.querySelectorAll('.hud div'), function (d) { var c = d.getAttribute('data-c'); d.classList.toggle('on', fin ? (c === 'tal' || c === 'pec') : (P.k === c)); });
        $('.ps').textContent = fin ? 'Resultado' : 'Paso ' + (paso + 1) + ' de ' + NP;
        $('h3').textContent = fin ? '' : P.q; $('h3').style.display = fin ? 'none' : '';
        var pp = box.querySelector('.qz>p'); pp.textContent = fin ? '' : P.t; pp.style.display = !fin && P.t ? '' : 'none';
        var c = $('.cn'), nv = $('.nv');
        nv.style.display = fin ? 'none' : 'flex';
        if (fin) {
          var T = talle(), V = T.V, n = esNino(), calce = R.fit < 0 ? 'ajustada' : R.fit > 0 ? 'suelta' : 'con calce normal';
          var url = V.url || PB.url || '/productos/', ver = n ? (NI.nombre || 'niño').toLowerCase() : (R.ver || '').toLowerCase();
          var msg = (PB.whatsappTexto || 'Hola! Usé el probador de talle y me dio') + ' talle ' + T.t + (ver ? ' (versión ' + ver + ')' : '') + '. ' + (n ? 'Mide ' + R.alt + ' cm' : 'Mido ' + R.alt + ' cm y peso ' + R.pes + ' kg') + '. ¿Me confirman?';
          c.innerHTML = '<div class="rs"><div class="ar"><svg viewBox="0 0 120 120"><circle class="b" cx="60" cy="60" r="55"/><circle class="f" cx="60" cy="60" r="55"/></svg><b>' + hEsc(T.t) + '</b></div>' +
            '<h4>¡Listo! ' + (n ? 'Es' : 'Sos') + ' talle ' + hEsc(T.t) + '</h4><p>' + (n ? 'Con ' + R.alt + ' cm, versión ' + hEsc(ver) + '.' : 'Con ' + R.alt + ' cm y ' + R.pes + ' kg' + (ver ? ', versión ' + hEsc(ver) : '') + ' y porque te gusta ' + calce + '.') +
            (T.r.pecho ? ' La camiseta mide ' + T.r.pecho + ' cm de contorno de pecho' + (T.r.largo ? ' y ' + T.r.largo + ' cm de largo' : '') + '.' : '') + '</p>' +
            '<a class="go" href="' + hEsc(url) + '">' + hEsc(V.boton || PB.boton || 'Ver camisetas') + ' ' + flecha + '</a>' +
            (NEVUX.whatsapp ? '<a class="wa" target="_blank" rel="noopener" href="' + wa(msg) + '">' + waIco + ' Confirmar por WhatsApp</a>' : '') +
            '<button type="button" class="nt" style="border:0;background:none;cursor:pointer;width:100%">↺ Volver a empezar</button><span class="nt">' + hEsc(PB.aviso || 'Tabla de talles de la tienda, a modo de referencia.') + '</span></div>';
          c.querySelector('button.nt').addEventListener('click', function () { paso = 0; R.fit = null; pintar(); });
          setTimeout(function () { var a = c.querySelector('.ar .f'); if (a) a.style.strokeDashoffset = 346 - 346 * (.35 + .65 * (T.i + 1) / T.n); }, 80);
          if (!reduce) {
            fg.classList.remove('fs'); void fg.getBoundingClientRect(); fg.classList.add('fs');
            var vz = $('.vz'), cols = [NG, AC, '#fff', AC, NG];
            for (var q = 0; q < 22; q++) (function (q) {
              var d = document.createElement('i'); d.className = 'cf';
              d.style.cssText = 'left:' + (30 + 40 * Math.random()) + '%;background:' + cols[q % 5] + ';--dx:' + Math.round(180 * (Math.random() - .5)) + 'px;--rt:' + Math.round(900 * Math.random() - 450) + 'deg;animation-duration:' + (1.4 + Math.random()).toFixed(2) + 's;animation-delay:' + (.3 * Math.random()).toFixed(2) + 's';
              vz.appendChild(d); setTimeout(function () { d.remove(); }, 3200);
            })(q);
          }
        } else if (P.o) {
          c.innerHTML = '<div class="op' + (P.o.length === 2 || P.o.length === 4 ? ' d2' : '') + '">' + P.o.map(function (o, i) {
            var v = 'v' in o ? o.v : o.n; return '<button type="button" data-i="' + i + '"' + (R[P.k] === v ? ' class="on"' : '') + '>' + hEsc(o.n) + (o.s ? '<small>' + hEsc(o.s) + '</small>' : '') + '</button>';
          }).join('') + '</div>';
          [].forEach.call(c.querySelectorAll('button'), function (b) {
            b.addEventListener('click', function () {
              var o = P.o[+b.getAttribute('data-i')], antes = esNino(); R[P.k] = 'v' in o ? o.v : o.n;
              if (P.k === 'para' && esNino() !== antes) R.alt = esNino() ? 125 : 175;
              pintar();
            });
          });
        } else {
          if (R[P.k] < P.min || R[P.k] > P.max) R[P.k] = Math.round((P.min + P.max) / 2);
          c.innerHTML = '<div class="rg"><b><span>' + R[P.k] + '</span><i>' + P.u + '</i></b><input type="range" min="' + P.min + '" max="' + P.max + '" value="' + R[P.k] + '" aria-label="' + hEsc(P.q) + '"><div class="ll"><span>' + P.min + ' ' + P.u + '</span><span>' + P.max + ' ' + P.u + '</span></div></div>';
          var inp = c.querySelector('input');
          inp.addEventListener('input', function () { R[P.k] = +inp.value; c.querySelector('.rg span').textContent = R[P.k]; dibujar(); });
        }
        var sg = $('.sg'), at = $('.at');
        if (!fin) { at.disabled = !paso; sg.textContent = paso === NP - 1 ? 'Ver mi talle' : 'Siguiente'; sg.disabled = !!(P.o && (R[P.k] == null || R[P.k] === '')); }
        dibujar();
      };
      $('.sg').addEventListener('click', function () { if (paso < NP) { paso++; pintar(); } });
      $('.at').addEventListener('click', function () { if (paso) { paso--; pintar(); } });
      var vd = $('.vz video');
      if (vd) box.querySelector('.gr')._fk = function () { vd.src = vd.getAttribute('data-src'); var pr = vd.play(); if (pr && pr.catch) pr.catch(function () {}); };
      pintar();
    };

    if (LS.template === 'home' && !document.querySelector('.fk')) homeFabrica();
    if (LS.template === 'product') fichaFabrica();

    function homeFabrica() {
      var H = F.home || {};
      // La home de la plantilla se reemplaza entera
      hCss('nvx-fk-home-css', '[data-store^="home-"]{display:none!important}');
      var h = '';
      var PO = H.portada || {};
      h += '<section class="fk-hero">' + (PO.video ? '<video src="' + hEsc(PO.video) + '"' + (PO.poster ? ' poster="' + hEsc(PO.poster) + '"' : '') + ' autoplay muted loop playsinline></video>' :
        PO.foto ? '<img src="' + hEsc(PO.foto) + '" alt="">' : '') +
        '<div><h1 class="fk-t">' + hEsc(PO.titulo || '') + (PO.titulo2 ? '<small>' + hEsc(PO.titulo2) + '</small>' : '') + '</h1>' +
        (PO.texto ? '<p>' + hEsc(PO.texto) + '</p>' : '') + (PO.boton ? '<a class="fk-bw" href="' + hEsc(PO.url || '/productos/') + '">' + hEsc(PO.boton) + ' ' + flecha + '</a>' : '') + '</div></section>';
      h += '<div class="fk-tapa">';
      if (H.beneficios && H.beneficios.length) {
        h += '<div class="fk-ben"><div class="fk-pr"><i></i></div><div class="fk-br"><div class="fk-brr">' + H.beneficios.map(function (b) {
          return '<div class="fk-bc">' + icono(b.icono) + '<b>' + hEsc(b.titulo) + '</b>' + (b.texto ? '<small>' + hEsc(b.texto) + '</small>' : '') + '</div>';
        }).join('') + '</div></div></div>';
      }
      if (H.categorias && H.categorias.length) {
        h += '<section class="fk-sec"><div class="fk-in"><h2 class="fk-t fk-h2 fk-rv">' + hEsc(H.categoriasTitulo || 'Categorías') + '</h2><div class="fk-g2">' +
          H.categorias.map(function (c) {
            return '<a class="fk-cat fk-rv" href="' + hEsc(c.url) + '"><div class="f"><img src="' + hEsc(c.foto) + '" alt="' + hEsc(c.nombre) + '" loading="lazy"></div><div class="n">' + hEsc(c.nombre) + flecha + '</div></a>';
          }).join('') + '</div></div></section>';
      }
      if (H.destacados && H.destacados.url) h += '<section class="fk-sec fk-dst" style="padding-top:8px"><div class="fk-in"><h2 class="fk-t fk-h2 fk-rv">' + hEsc(H.destacados.titulo || 'Productos destacados') + '</h2><div class="fk-g2"></div></div></section>';
      var PB = H.probador, conPB = PB && (PB.versiones || []).length && PB.versiones.every(function (v) { return v.tabla && v.tabla.length; });
      if (conPB) h += probadorHtml(PB);
      var CL = H.calidad;
      if (CL) {
        h += '<section class="fk-sec fk-cal"><div class="fk-in"><div class="md fk-rv">' + (CL.video ? '<video data-src="' + hEsc(CL.video) + '"' + (CL.poster ? ' poster="' + hEsc(CL.poster) + '"' : '') + ' muted loop playsinline></video>' : '<img src="' + hEsc(CL.foto) + '" alt="" loading="lazy">') +
          (CL.rotulo ? '<b>' + hEsc(CL.rotulo) + '</b>' : '') + '</div><div class="tx">' + (CL.pregunta ? '<span class="fk-pill fk-rv">«' + hEsc(CL.pregunta) + '»</span>' : '') +
          '<h2 class="fk-t fk-h2 fk-rv" style="margin-bottom:0">' + hEsc(CL.titulo || '') + '</h2>' + (CL.texto ? '<p class="fk-p fk-rv">' + hEsc(CL.texto) + '</p>' : '') +
          (CL.items || []).map(function (it) { return '<div class="fk-it fk-rv"><i>' + icono('check') + '</i><div><b>' + hEsc(it.titulo) + '</b>' + (it.texto ? '<p>' + hEsc(it.texto) + '</p>' : '') + '</div></div>'; }).join('') +
          '</div></div></section>';
      }
      if (H.numeros && H.numeros.length) {
        h += '<section class="fk-sec" style="padding-top:26px;padding-bottom:26px"><div class="fk-in"><div class="fk-nums fk-rv" style="--n:' + H.numeros.length + '">' + H.numeros.map(function (n) {
          return '<div><b data-v="' + (n.valor || 0) + '"' + (n.contar ? ' data-contar="' + hEsc(n.contar) + '"' : '') + (n.mas ? ' data-mas="1"' : '') + (n.fijo ? ' data-fijo="1"' : '') + '>' + (n.fijo ? hEsc(n.valor) : '0') + '</b><small>' + hEsc(n.texto) + '</small></div>';
        }).join('') + '</div></div></section>';
      }
      var W = H.porQue;
      if (W && W.items && W.items.length) {
        h += '<section class="fk-sec fk-why"><div class="fk-in fk-c">' + (W.etiqueta ? '<div class="fk-eb">' + hEsc(W.etiqueta) + '</div>' : '') +
          '<h2 class="fk-t fk-h2 fk-rv">' + hEsc(W.titulo || '') + '</h2>' + (W.texto ? '<p class="fk-p">' + hEsc(W.texto) + '</p>' : '') +
          '<div class="fk-wc" style="--n:' + Math.min(W.items.length, 4) + '">' + W.items.map(function (it, i) {
            return '<div class="fk-w fk-rv"><small>0' + (i + 1) + '</small><div class="ic"><svg class="r" viewBox="0 0 44 44"><circle cx="22" cy="22" r="21"/></svg><span class="i">' + icono(it.icono).replace('<svg', '<svg class="i"') + '</span></div><b>' + hEsc(it.titulo) + '</b>' + (it.texto ? '<p>' + hEsc(it.texto) + '</p>' : '') + '</div>';
          }).join('') + '</div></div></section>';
      }
      // Reseñas: solo reales (texto tal cual lo mandó el cliente). resenas = { etiqueta, titulo, texto, items: [{ nombre, detalle, foto, texto }] }
      var RZ = H.resenas, RI = RZ && (RZ.items || []).filter(function (r) { return r && r.texto; });
      if (RI && RI.length) {
        h += '<section class="fk-sec fk-rs"><div class="fk-in fk-c">' + (RZ.etiqueta ? '<div class="fk-eb">' + hEsc(RZ.etiqueta) + '</div>' : '') +
          '<h2 class="fk-t fk-h2 fk-rv">' + hEsc(RZ.titulo || 'Lo que dicen nuestros clientes') + '</h2>' + (RZ.texto ? '<p class="fk-p">' + hEsc(RZ.texto) + '</p>' : '') +
          '<div class="fk-rsr">' + RI.map(function (r) {
            var FT = (r.fotos || []).concat(r.foto ? [r.foto] : []).filter(Boolean);
            return '<div class="fk-rc fk-rv' + (FT.length ? '' : ' sf') + '">' + (FT.length ? '<div class="ft">' + FT.map(function (u, i) { return '<img' + (i ? '' : ' class="on"') + ' src="' + hEsc(u) + '" alt="" loading="lazy">'; }).join('') + (FT.length > 1 ? '<span class="np">1/' + FT.length + '</span>' : '') + '</div>' : '') +
              '<div class="bd">' + (r.estrellas ? '<div class="st">' + '★★★★★'.slice(0, r.estrellas) + '</div>' : '') + '<p>“' + hEsc(r.texto) + '”</p><div class="qn">' + (r.nombre ? '<b>' + hEsc(r.nombre) + '</b>' : '') + (r.detalle ? '<small>' + hEsc(r.detalle) + '</small>' : '') + '</div></div></div>';
          }).join('') + '</div>' + (RI.length > 1 ? '<div class="fk-rsd">' + RI.map(function (r, i) { return '<i' + (i ? '' : ' class="on"') + '></i>'; }).join('') + '</div>' : '') + '</div></section>';
      }
      var FQ = H.faq || NEVUX.faq;
      if (FQ && FQ.length) {
        h += '<section class="fk-sec fk-faq"><div class="fk-in"><div class="fk-eb">' + hEsc(H.faqEtiqueta || 'Ayuda') + '</div><h2 class="fk-t fk-h2 fk-c fk-rv">' + hEsc(H.faqTitulo || 'Preguntas frecuentes') + '</h2><div class="fk-q">' +
          FQ.map(function (f) { return '<details class="fk-rv"><summary>' + hEsc(f.p) + '<i>+</i></summary><div>' + hEsc(f.r) + '</div></details>'; }).join('') + '</div></div></section>';
      }
      var PE = H.pedido;
      if (PE) {
        h += '<section class="fk-sec fk-ped"><div class="fk-in fk-c">' + (PE.etiqueta ? '<div class="fk-eb">' + hEsc(PE.etiqueta) + '</div>' : '') +
          '<h2 class="fk-t fk-h2 fk-rv" style="margin-bottom:10px">' + hEsc(PE.titulo || '') + '</h2>' + (PE.texto ? '<p class="fk-p">' + hEsc(PE.texto) + '</p>' : '') +
          '<div class="fk-car"><div class="fk-carr"></div></div>' +
          '<a class="fk-bb n" href="' + hEsc(PE.urlTodos || '/productos/') + '">' + hEsc(PE.botonTodos || 'Ver todos los productos') + '</a>' +
          (NEVUX.whatsapp ? '<a class="fk-bb w" target="_blank" rel="noopener" href="' + wa(PE.whatsappTexto) + '">' + waIco + ' ' + hEsc(PE.botonWhatsapp || 'Consultar por WhatsApp') + '</a>' : '') +
          '</div></section>';
      }
      h += '</div>';
      var wrap = document.createElement('div'); wrap.className = 'fk'; wrap.innerHTML = h;
      if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(wrap, hdr.nextSibling); else document.body.insertBefore(wrap, document.body.firstChild);
      // La portada queda pegada justo debajo de la cabecera (si la cabecera es fija)
      var ajHdr = function () {
        var cs = hdr && getComputedStyle(hdr), fija = cs && (cs.position === 'fixed' || cs.position === 'sticky');
        wrap.style.setProperty('--fk-hh', (fija ? hdr.getBoundingClientRect().height : 0) + 'px');
      };
      ajHdr(); addEventListener('resize', ajHdr);

      // Carrusel de beneficios: pasa solo cada 4 s (y con el dedo); la barra marca en cuál vas
      var brr = wrap.querySelector('.fk-brr');
      if (brr) {
        var pi = wrap.querySelector('.fk-pr i'), nb = brr.children.length, kb = 0, tb;
        var irB = function (i) {
          kb = (i + nb) % nb; var w = brr.children[0].getBoundingClientRect().width + 12;
          brr.style.transform = 'translateX(' + (-kb * w) + 'px)'; pi.style.width = (100 / nb) + '%'; pi.style.left = (kb * 100 / nb) + '%';
        };
        var autoB = function () { clearInterval(tb); if (!reduce) tb = setInterval(function () { irB(kb + 1); }, 4000); };
        irB(0); autoB(); addEventListener('resize', function () { irB(kb); });
        var x0 = null;
        brr.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
        brr.addEventListener('touchend', function (e) { if (x0 == null) return; var d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) { irB(kb + (d < 0 ? 1 : -1)); autoB(); } x0 = null; });
      }
      // Video de la sección de calidad: se carga y reproduce cuando aparece
      var rr = wrap.querySelector('.fk-rsr'), rd = wrap.querySelectorAll('.fk-rsd i');
      // Reseñas con varias fotos: pasan solas dentro de la tarjeta cada 2,6 s
      [].forEach.call(wrap.querySelectorAll('.fk-rc .ft'), function (ft) { var im = ft.querySelectorAll('img'), np = ft.querySelector('.np'), k = 0; if (im.length < 2) return;
        setInterval(function () { im[k].classList.remove('on'); k = (k + 1) % im.length; im[k].classList.add('on'); if (np) np.textContent = (k + 1) + '/' + im.length; }, 2600); });
      if (rr && rd.length) {
        var rk = function () { var c = rr.firstChild, w = c ? c.offsetWidth + 12 : 1; return rr.scrollLeft >= rr.scrollWidth - rr.clientWidth - 4 ? rd.length - 1 : Math.min(rd.length - 1, Math.round(rr.scrollLeft / w)); };
        rr.addEventListener('scroll', function () { var k = rk(); [].forEach.call(rd, function (d, i) { d.className = i === k ? 'on' : ''; }); }, { passive: true });
        // Pasan solas cada 4 s mientras se ven (como los beneficios); si la persona las toca, esperan 8 s
        var rq = 0; ['touchstart', 'pointerdown', 'wheel'].forEach(function (e) { rr.addEventListener(e, function () { rq = Date.now() + 8000; }, { passive: true }); });
        setInterval(function () { var b = rr.getBoundingClientRect(); if (Date.now() < rq || b.bottom < 80 || b.top > innerHeight - 80) return; var n = (rk() + 1) % rd.length; rr.scrollTo({ left: rr.children[n].offsetLeft - rr.children[0].offsetLeft, behavior: 'smooth' }); }, 4000);
      }
      var cv = wrap.querySelector('.fk-cal video');
      if (cv) cv.parentNode._fk = function () { cv.src = cv.getAttribute('data-src'); var pr = cv.play(); if (pr && pr.catch) pr.catch(function () {}); };
      // Números: cuentan desde 0 cuando aparecen; "contar" = cantidad real de productos de esa página de la tienda
      var nums = wrap.querySelector('.fk-nums');
      if (nums) nums._fk = function () {
        [].forEach.call(nums.querySelectorAll('b[data-v]'), function (b) {
          var animar = function (fin) {
            var t0 = performance.now(), dur = 1600, mas = b.getAttribute('data-mas') ? '+' : '', fmt = fin >= 10000 ? function (n) { return hMoney(n).slice(1); } : function (n) { return String(n); };
            var paso = function (t) { var q = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - q, 3); b.textContent = fmt(Math.round(fin * e)) + (q === 1 ? mas : ''); if (q < 1) requestAnimationFrame(paso); };
            requestAnimationFrame(paso);
          };
          var url = b.getAttribute('data-contar');
          if (b.getAttribute('data-fijo')) { b.textContent = b.getAttribute('data-v'); return; }
          if (!url) return animar(+b.getAttribute('data-v'));
          var total = 0, pag = 1;
          var sig = function () {
            fetch(url + (url.indexOf('?') < 0 ? '?' : '&') + 'page=' + pag, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (txt) {
              var n = new DOMParser().parseFromString(txt, 'text/html').querySelectorAll('.js-item-product').length; total += n;
              if (n >= 12 && pag < 15) { pag++; sig(); } else animar(total);
            }).catch(function () { animar(total); });
          };
          sig();
        });
      };
      if (conPB) initProbador(wrap.querySelector('.fk-pb'), PB);
      revelar(wrap);
      // Destacados y "Armá tu pedido" con productos reales
      var DS = H.destacados;
      if (DS && DS.url) leerProductos(DS.url, DS.cantidad || 6).then(function (ps) {
        var g = wrap.querySelector('.fk-dst .fk-g2');
        if (!ps.length) { g.closest('section').remove(); return; }
        g.innerHTML = ps.map(function (p) { return tarjeta(p, DS.sub); }).join('');
        [].forEach.call(g.children, function (c) { c.classList.add('fk-rv'); }); revelar(g);
      }).catch(function () {});
      if (PE && PE.url) leerProductos(PE.url, PE.cantidad || 10).then(function (ps) {
        var r = wrap.querySelector('.fk-carr');
        if (!ps.length) { r.closest('.fk-car').remove(); return; }
        r.innerHTML = ps.concat(ps).map(function (p) { return tarjeta(p); }).join('');
        if (reduce) return;
        // Avanza solo, de a una tarjeta, y vuelve a empezar sin salto
        var k = 0, n = ps.length;
        setInterval(function () {
          var w = r.children[0].getBoundingClientRect().width + 12; k++;
          r.style.transition = 'transform .7s cubic-bezier(.65,0,.35,1)'; r.style.transform = 'translateX(' + (-k * w) + 'px)';
          if (k === n) setTimeout(function () { r.style.transition = 'none'; k = 0; r.style.transform = 'translateX(0)'; }, 750);
        }, 2600);
      }).catch(function () {});
    }

    function fichaFabrica() {
      var FI = F.ficha || {};
      hCss('nvx-fk-ficha-css',
        'body.fk-f{background:#fff!important}@media(max-width:767px){body.fk-f.template-product .container.mt-4.mt-md-0{margin-top:0!important}}' +
        'body.fk-f [data-store^="product-image"] .js-swiper-product{border-radius:0}' +
        '@media(max-width:767px){body.fk-f .js-swiper-product{width:100vw!important;max-width:100vw!important;margin-left:calc(50% - 50vw)!important}' +
        '}' +
        // Galería a todo el ancho, foto vertical 4:5 que llena el cuadro (sin franjas vacías)
        'body.fk-f .js-swiper-product .swiper-wrapper{height:auto!important;align-items:flex-start}body.fk-f .js-swiper-product .swiper-slide{height:auto!important}' +
        'body.fk-f .js-product-slide-link{padding-bottom:125%!important;overflow:hidden;background:#f1f1f1}' +
        'body.fk-f .js-product-slide-link img{position:absolute!important;inset:0!important;left:0!important;top:0!important;transform:none!important;width:100%!important;height:100%!important;object-fit:cover!important;max-height:none!important;max-width:none!important}' +
        'body.fk-f .js-swiper-product-prev,body.fk-f .js-swiper-product-next{display:none!important}body.fk-f .js-swiper-product-pagination{font:700 11px/1 ' + TXT + ';letter-spacing:.14em;color:#777}' +
        'body.fk-f .section-title,body.fk-f .products-section-title{font:900 clamp(20px,5.6vw,28px)/1.05 ' + TIT + '!important;font-stretch:125%!important;text-transform:uppercase;letter-spacing:-.005em;color:#111}' +
        'body.fk-f [data-store^="product-info"] .page-header{text-align:left!important}' +
        'body.fk-f [data-store^="product-info"] .breadcrumbs{font-size:11px;opacity:.6;text-align:left}' +
        'body.fk-f .js-product-name{font:900 clamp(24px,7vw,36px)/1.04 ' + TIT + '!important;font-stretch:125%!important;text-transform:uppercase;letter-spacing:-.005em;text-align:left;margin:8px 0 12px!important;color:#111}' +
        '.fk-chip{display:inline-block;border:1px solid #d5d5d5;border-radius:999px;padding:8px 14px;font:800 10.5px/1 ' + TXT + ';letter-spacing:.18em;text-transform:uppercase;color:#333;margin:0 0 18px}' +
        'body.fk-f [data-store^="product-price"]{text-align:left!important}' +
        '.fk-plab{font:800 10.5px/1 ' + TXT + ';letter-spacing:.2em;text-transform:uppercase;color:#777;margin-bottom:6px}' +
        'body.fk-f #price_display{font:900 clamp(32px,9vw,44px)/1 ' + TIT + '!important;font-stretch:112%!important;color:#111!important}' +
        'body.fk-f #compare_price_display{font-size:15px!important;color:#999!important;margin-left:8px}' +
        'body.fk-f .js-price-container{display:flex;flex-wrap:wrap;align-items:baseline;margin-bottom:16px!important}' +
        '.fk-caja{background:var(--fk-s);border:1px solid #dde3ea;border-radius:12px;padding:14px 16px;margin:0 0 18px;position:relative}' +
        '.fk-caja small{display:block;font:800 10px/1.2 ' + TXT + ';letter-spacing:.18em;text-transform:uppercase;color:#555}' +
        '.fk-caja b{display:block;font:900 22px/1.15 ' + TIT + ';font-stretch:112%;margin:6px 0 2px;color:#111}.fk-caja p{margin:0;font-size:13px;color:#555}' +
        '.fk-caja .tg{position:absolute;right:12px;top:12px;background:var(--fk-n);color:#fff;border-radius:4px;padding:5px 8px;font:800 10px/1 ' + TXT + ';letter-spacing:.06em}' +
        'body.fk-f .js-product-variants-group{text-align:left!important}' +
        'body.fk-f .js-product-variants .form-label{display:block;text-align:left!important;font:800 11px/1 ' + TXT + '!important;letter-spacing:.16em;text-transform:uppercase;margin-bottom:10px!important;color:#111}' +
        'body.fk-f .btn-variant{min-width:62px;height:52px;margin:0 6px 8px 0!important;border:1.5px solid #cfcfcf!important;border-radius:10px!important;background:#fff!important;color:#111!important;font:800 15px/1 ' + TXT + '!important;display:inline-flex!important;align-items:center;justify-content:center}' +
        'body.fk-f .btn-variant.selected{border-color:#111!important;background:var(--fk-n)!important;color:#fff!important}' +
        'body.fk-f .btn-variant.btn-variant-no-stock,body.fk-f .btn-variant[data-option-stock="false"]{background:#f2f2f2!important;color:#aaa!important;text-decoration:line-through}' +
        'body.fk-f .js-addtocart,body.fk-f .btn-add-to-cart{height:56px!important;border-radius:10px!important;background:var(--fk-n)!important;border:0!important;color:#fff!important;font:800 14px/1 ' + TXT + '!important;letter-spacing:.16em!important;text-transform:uppercase!important;width:100%}' +
        'body.fk-f .js-quantity .form-control,body.fk-f .js-quantity{border-radius:10px!important}' +
        '.fk-conf{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:4px 0 16px}' +
        '.fk-conf div{border:1px solid #e3e3e3;border-radius:12px;padding:14px 6px;text-align:center}.fk-conf svg{width:20px;height:20px;color:#111}' +
        '.fk-conf b{display:block;font:900 12px/1.15 ' + TIT + ';font-stretch:100%;margin:6px 0 4px;color:#111}.fk-conf p{margin:0;font-size:10.5px;line-height:1.3;color:#777}' +
        '.fk-wa{display:block;text-align:center;margin:0 0 20px;font:700 15px/1.35 ' + TIT + ';color:#555}.fk-wa a{color:#111!important;text-decoration:underline!important}' +
        '.fk-ac{border-top:1px solid #e5e5e5;margin-top:10px}.fk-ac details{border-bottom:1px solid #e5e5e5}' +
        '.fk-ac summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;padding:20px 2px;font:900 14px/1.1 ' + TIT + ';font-stretch:118%;text-transform:uppercase;color:#111}' +
        '.fk-ac summary::-webkit-details-marker{display:none}.fk-ac summary i{font:400 24px/1 ' + TXT + ';font-style:normal;transition:transform .3s}.fk-ac details[open] summary i{transform:rotate(45deg)}' +
        '.fk-ac .cn{padding:0 2px 18px;font-size:14px;line-height:1.6;color:#444;text-align:left}' +
        'body.fk-f [data-store^="product-description"]{text-align:left!important;margin-top:0!important}' +
        '.fk-sbar{position:fixed;left:0;right:0;bottom:0;z-index:80;background:#fff;border-top:1px solid #e5e5e5;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));transform:translateY(110%);transition:transform .35s ease;font-family:' + TXT + '}' +
        '.fk-sbar.on{transform:none}.fk-sbar small{display:block;font:800 9.5px/1 ' + TXT + ';letter-spacing:.18em;text-transform:uppercase;color:#777}.fk-sbar b{font:900 20px/1.1 ' + TIT + ';font-stretch:112%}' +
        '.fk-sbar button{border:0;background:var(--fk-n);color:#fff;border-radius:8px;padding:15px 20px;font:800 12px/1 ' + TXT + ';letter-spacing:.14em;text-transform:uppercase}');
      var info = document.querySelector('[data-store^="product-info"]');
      if (!info || info.getAttribute('data-fk')) return;
      info.setAttribute('data-fk', '1');
      var nombre = document.querySelector('.js-product-name');
      if (nombre && FI.chip) nombre.insertAdjacentHTML('afterend', '<div class="fk-chip">' + hEsc(FI.chip) + '</div>');
      var pc = document.querySelector('[data-store^="product-price"]');
      if (pc) {
        pc.insertAdjacentHTML('afterbegin', '<div class="fk-plab">' + hEsc(FI.precioTexto || 'Precio') + '</div>');
        if (FI.caja) {
          var pv = hNum((document.querySelector('#price_display') || {}).textContent), cpv = hNum((document.querySelector('#compare_price_display') || {}).textContent);
          var offF = cpv > pv && pv ? Math.round((1 - pv / cpv) * 100) : 0;
          var trF = PRC && PRC.transferencia, cuF = PRC && PRC.cuotas > 1 ? PRC.cuotas : 0;
          // Con transferencia y cuotas reales (fabrica.precios): la caja muestra el precio pagando por transferencia y el valor de cada cuota
          if (trF && pv) pc.insertAdjacentHTML('afterend', '<div class="fk-caja"><span class="tg">' + trF + '% OFF</span><small>Pagando por transferencia</small><b>' + hMoney(Math.round(pv * (1 - trF / 100))) + '</b>' +
            (cuF ? '<p>O ' + cuF + ' cuotas sin interés de <strong>' + hMoney(Math.round(pv / cuF)) + '</strong> con tarjeta de crédito.</p>' : '') + '</div>');
          else pc.insertAdjacentHTML('afterend', '<div class="fk-caja">' + (offF ? '<span class="tg">' + offF + '% OFF</span>' : '') + '<small>' + hEsc(FI.caja.etiqueta || '') + '</small><b>' + hEsc(FI.caja.titulo || '') + '</b>' + (FI.caja.texto ? '<p>' + hEsc(FI.caja.texto) + '</p>' : '') + '</div>');
        }
      }
      var gal = document.querySelector('[data-store^="product-image"]');
      var ponOff = function () {
        if (!gal) return; var v = gal.querySelector(':scope>.fk-off'); if (v) v.remove();
        var a1 = hNum((document.querySelector('#price_display') || {}).textContent), a0 = hNum((document.querySelector('#compare_price_display') || {}).textContent);
        var ce = document.querySelector('#compare_price_display'); if (ce && getComputedStyle(ce).display === 'none') a0 = 0;
        gal.insertAdjacentHTML('beforeend', offBadge(a1, a0));
      };
      ponOff();
      var pdE = document.querySelector('#price_display');
      if (pdE && 'MutationObserver' in window) new MutationObserver(function () { setTimeout(ponOff, 50); }).observe(pdE, { childList: true, characterData: true, subtree: true });
      var lab = document.querySelector('.js-product-variants .form-label');
      if (lab) lab.textContent = lab.textContent.replace(/:?\s*$/, '');
      var form = document.querySelector('#product_form, .js-product-form');
      var conf = FI.confianza || (NEVUX.ficha && NEVUX.ficha.confianza) || [];
      if (form) {
        var extra = '';
        if (conf.length) extra += '<div class="fk-conf">' + conf.slice(0, 3).map(function (c) { return '<div>' + icono(c.icono) + '<b>' + hEsc(c.titulo) + '</b>' + (c.texto ? '<p>' + hEsc(c.texto) + '</p>' : '') + '</div>'; }).join('') + '</div>';
        if (NEVUX.whatsapp && FI.whatsappTexto) extra += '<div class="fk-wa">' + hEsc(FI.whatsappTexto) + '<br><a target="_blank" rel="noopener" href="' + wa('Hola! Tengo una consulta por ' + (nombre ? nombre.textContent.trim() : 'un producto')) + '">Escribinos por WhatsApp</a></div>';
        var bc = form.querySelector('.js-buy-button-container');
        var fila = bc && bc.parentNode;
        if (fila) fila.insertAdjacentHTML('afterend', extra); else form.insertAdjacentHTML('beforeend', extra);
      }
      // Descripción y datos en acordeón
      var desc = document.querySelector('[data-store^="product-description"]');
      var secs = [];
      if (desc && desc.textContent.trim()) secs.push({ t: FI.descripcionTitulo || 'Descripción', html: null });
      (FI.acordeon || []).forEach(function (a) { secs.push({ t: a.titulo, html: '<p>' + hEsc(a.texto) + '</p>' }); });
      if (secs.length && desc) {
        var ac = document.createElement('div'); ac.className = 'fk-ac';
        secs.forEach(function (s, i) {
          var d = document.createElement('details'); if (i === 0 && FI.descripcionAbierta) d.open = true;
          d.innerHTML = '<summary>' + hEsc(s.t) + '<i>+</i></summary><div class="cn"></div>';
          if (s.html) d.querySelector('.cn').innerHTML = s.html; else { var uc = desc.querySelector('.user-content') || desc; d.querySelector('.cn').appendChild(uc); }
          ac.appendChild(d);
        });
        desc.appendChild(ac);
      }
      // Barra fija abajo con el precio cuando el botón de compra queda fuera de pantalla
      var btn = document.querySelector('.js-addtocart');
      if (btn && 'IntersectionObserver' in window) {
        var pr0 = document.querySelector('#price_display');
        document.body.insertAdjacentHTML('beforeend', '<div class="fk-sbar"><div><small>' + hEsc(FI.barraTexto || 'Tu camiseta') + '</small><b class="p"></b></div><button type="button">' + hEsc(FI.barraBoton || 'Comprar') + '</button></div>');
        var sb = document.querySelector('.fk-sbar'), visto = false;
        var precioB = function () { sb.querySelector('.p').textContent = pr0 ? pr0.textContent.trim().replace(/,00$/, '') : ''; };
        precioB(); if (pr0 && 'MutationObserver' in window) new MutationObserver(precioB).observe(pr0, { childList: true, characterData: true, subtree: true });
        new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) visto = true; sb.classList.toggle('on', visto && !e.isIntersecting && e.boundingClientRect.top < 0); }); }).observe(btn);
        sb.querySelector('button').addEventListener('click', function () { btn.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
      }
    }
  }

  // ===== ESTILO PERFUMERÍA (config.perfumeria) =====
  // Movimientos medidos de una perfumería de referencia (docs/referencias/altessa.md), hechos con código propio:
  // portada con 4 fotos en franjas, cabecera fija con buscador y marcas, "Destacado" que pasa solo y catálogo oscuro.
  // Todo con datos reales de la tienda: productos, precios, stock y carrito de Tiendanube.
  function initPerfumeria() {
    var P = NEVUX.perfumeria;
    if (!P || !window.LS || document.querySelector('.px-top')) return;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var esHome = LS.template === 'home';
    if (!document.querySelector('#nvx-px-f')) {
      var lk = document.createElement('link'); lk.id = 'nvx-px-f'; lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700&family=Cormorant+Garamond:wght@500;600&display=swap';
      document.head.appendChild(lk);
    }
    var D = "'Cormorant Garamond',Georgia,serif", B = "'Hanken Grotesk',system-ui,sans-serif";
    var marcas = P.marcas || [];
    var lupa = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
    var bolsa = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 13H5z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>';

    hCss('nvx-px-css',
      'body.px-on{background-image:url("' + (P.fondo || 'https://nevux.ar/media/perfumeria/marmol.webp') + '")!important;background-size:900px auto!important;background-repeat:repeat!important}' +
      'body.px-on{--pa:#171717;--cd:#201F1D;--ink:#F2EDE3;--soft:#A8A296;--ln:#3A3732;--au:#C5A04B;--au2:#D6B766;--ch:#B69A6A;--br:#E9D79B;background-color:#171717!important;color:#F2EDE3}' +
      '.px *{box-sizing:border-box}.px{font-family:' + B + ';color:var(--ink);-webkit-font-smoothing:antialiased}.px a{text-decoration:none!important}' +
      '.px button{font-family:inherit;cursor:pointer;text-transform:none;letter-spacing:0}' +
      // La cabecera de la plantilla se reemplaza por la propia (el carrito de la plantilla sigue funcionando)
      'body.px-on header[data-store="head"],body.px-on header.js-head-main,body.px-on .js-head-main{display:none!important}' +
      (esHome ? 'body.px-on [data-store^="home-"]{display:none!important}' : '') +
      // ---------- Portada en franjas ----------
      '.px-h{position:relative;height:100vh;min-height:540px;overflow:hidden;background:var(--pa)}' +
      '.px-st,.px-f{position:absolute;inset:0}' +
      '.px-s{--from:100%;position:absolute;top:0;bottom:0;left:calc(var(--i) * 100% / var(--n));width:calc(100% / var(--n) + 1px);overflow:hidden;transform:translateY(var(--from));transition:transform .75s cubic-bezier(.76,0,.2,1);transition-delay:calc(var(--i) * 45ms)}' +
      '.px-s:nth-child(even){--from:-100%}' +
      '.px-s i{position:absolute;top:0;bottom:0;left:calc(var(--i) * (1px - 100%));width:calc(var(--n) * (100% - 1px));background:var(--im) 50% 40% / cover no-repeat}' +
      '.px-f.on .px-s{transform:none}' +
      '.px-sh{position:absolute;inset:0;z-index:1;pointer-events:none;opacity:0;transition:opacity 1.1s ease;background:linear-gradient(to top,#171717 0%,rgba(23,23,23,.94) 31%,rgba(23,23,23,0) 62%),linear-gradient(to bottom,rgba(23,23,23,.78),rgba(23,23,23,0) 26%)}' +
      '.px-h.fin .px-sh{opacity:1}' +
      '.px-ld{position:absolute;z-index:2;left:50%;top:46%;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;object-fit:cover;animation:pxLoad 1.4s ease-in-out infinite;transition:opacity .3s}' +
      '.px-h.go .px-ld{opacity:0;animation:none}' +
      '@keyframes pxLoad{0%,100%{transform:scale(.94);opacity:.45}50%{transform:scale(1);opacity:.95}}' +
      '.px-br{position:absolute;z-index:3;top:20px;left:0;right:0;text-align:center;opacity:0;transition:opacity .9s ease .15s}.px-h.fin .px-br{opacity:1}' +
      '.px-br img{width:56px;height:56px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 6px}' +
      '.px-w{margin:0;font:600 clamp(26px,7.4vw,34px)/1.1 ' + D + ';letter-spacing:.2em;padding-left:.2em;background:linear-gradient(100deg,#B69A6A 0%,#E9D79B 22%,#C5A04B 42%,#F2EDE3 52%,#C5A04B 62%,#B69A6A 100%);background-size:250% 100%;background-position:100% 0;-webkit-background-clip:text;background-clip:text;color:transparent}' +
      '.px-h.fin .px-w{animation:pxWord 1.5s cubic-bezier(.2,.7,.2,1) .15s both,pxShine 3.6s ease-in-out 1.6s infinite}' +
      '@keyframes pxWord{from{letter-spacing:.7em;opacity:0}to{letter-spacing:.2em;opacity:1}}' +
      '@keyframes pxShine{from{background-position:100% 0}to{background-position:0 0}}' +
      '.px-cp{position:absolute;z-index:3;left:0;right:0;bottom:0;padding:0 20px max(26px,4vh);text-align:center}' +
      '.px-cp>*{opacity:0;transform:translateY(18px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}' +
      '.px-h.fin .px-cp>*{opacity:1;transform:none}' +
      '.px-h.fin .px-hk{transition-delay:.25s}.px-h.fin .px-sb{transition-delay:.5s}.px-h.fin .px-cta{transition-delay:.75s}.px-h.fin .px-tr{transition-delay:.95s}' +
      '.px-hk{margin:0 0 10px;font:500 clamp(26px,8.6vw,42px)/1.06 ' + D + ';letter-spacing:-.01em;text-wrap:balance;color:var(--ink)}' +
      '.px-sb{margin:0 0 18px;font-size:16.5px;color:rgba(242,237,227,.92)}' +
      '.px-cta{position:relative;display:block;width:100%;max-width:380px;height:58px;margin:0 auto;border:0;border-radius:14px;background:var(--au);color:#171717;font-weight:700;font-size:18px}' +
      '.px-cta::after{content:"";position:absolute;inset:0;border-radius:inherit;border:2px solid rgba(233,215,155,.85);opacity:0;pointer-events:none}' +
      '.px-h.fin .px-cta::after{animation:pxRing 2.2s ease-out 1.8s infinite}' +
      '@keyframes pxRing{0%{opacity:.9;transform:scale(1)}70%,100%{opacity:0;transform:scale(1.1,1.34)}}' +
      '.px-tr{margin:14px 0 0;font-size:13px;color:var(--soft)}' +
      '.px-sp{position:absolute;inset:0;z-index:2;pointer-events:none;opacity:0;transition:opacity 1.2s ease .6s}.px-h.fin .px-sp{opacity:1}' +
      '.px-sp i{position:absolute;width:4px;height:4px;border-radius:50%;background:var(--br);box-shadow:0 0 8px 2px rgba(233,215,155,.7);opacity:0;animation:pxTw 4.2s ease-in-out infinite}' +
      '@keyframes pxTw{0%,100%{opacity:0;transform:translateY(0) scale(.6)}45%{opacity:.95;transform:translateY(-14px) scale(1)}70%{opacity:0}}' +
      // ---------- Cabecera fija y marcas ----------
      '.px-top{position:sticky;top:0;z-index:1000;background:rgba(23,23,23,.9);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid transparent;border-image:linear-gradient(90deg,transparent,var(--ch) 25%,var(--au) 50%,var(--ch) 75%,transparent) 1}' +
      '.px-ti{display:flex;align-items:center;gap:12px;padding:12px 16px;max-width:1200px;margin:0 auto}' +
      '.px-ti>a img{width:40px;height:40px;border-radius:50%;object-fit:cover;display:block}' +
      '.px-q{flex:1;min-width:0;position:relative;margin:0}.px-q svg{position:absolute;left:14px;top:12px;color:var(--soft)}' +
      '.px-q input{width:100%;height:42px;padding:0 16px 0 40px;border:1px solid var(--ln);border-radius:999px;background:var(--cd);color:var(--ink);font:15px ' + B + ';outline:0;-webkit-appearance:none}' +
      '.px-q input::placeholder{color:var(--soft)}.px-q input:focus{border-color:var(--ch)}' +
      '.px-cart{position:relative;width:42px;height:42px;border:0;background:none;color:var(--ink);padding:0;display:grid;place-items:center}' +
      '.px-cart b{position:absolute;top:2px;right:-2px;min-width:18px;height:18px;padding:0 4px;border-radius:9px;background:var(--au);color:#171717;font:700 11px/18px ' + B + ';text-align:center}' +
      '.px-cart b.bump{animation:pxBump .3s ease}@keyframes pxBump{50%{transform:scale(1.25)}}' +
      '.px-tabs{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:0 16px 10px;max-width:1200px;margin:0 auto}.px-tabs::-webkit-scrollbar{display:none}' +
      '.px-tabs a{flex:none;height:36px;padding:0 14px;border-radius:999px;border:1px solid var(--ln);background:var(--cd);color:var(--ink)!important;font-size:14px;font-weight:500;display:flex;align-items:center;transition:background .2s,border-color .2s,color .2s}' +
      '.px-tabs a.on{background:var(--au);border-color:var(--au);color:#171717!important}' +
      // ---------- Destacado ----------
      '.px-d{padding:14px 16px 24px;overflow:hidden;--d:1;max-width:560px;margin:0 auto}.px-d[data-dir="-1"]{--d:-1}' +
      '.px-di{transition:opacity .26s ease,transform .26s ease}' +
      '.px-d.sal .px-di{opacity:0;transform:translateX(calc(var(--d) * -24px))}' +
      '.px-da{position:relative;width:80vw;max-width:420px;margin:8px auto 0}' +
      '.px-da .a{display:block;aspect-ratio:1/1;border-radius:16px;overflow:hidden;border:1px solid var(--ch);outline:1px solid rgba(197,160,75,.6);outline-offset:6px;box-shadow:0 0 60px rgba(197,160,75,.10);background:var(--cd)}' +
      '.px-da img{width:100%;height:100%;object-fit:cover;display:block}' +
      '.px-tag{position:absolute;z-index:2;top:12px;left:12px;height:34px;line-height:34px;padding:0 14px;font-size:18px;font-weight:700;color:var(--au);border-radius:999px;background:rgba(23,23,23,.36);border:1px solid rgba(197,160,75,.35);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}' +
      '.px-ar{position:absolute;z-index:2;top:calc(50% - 20px);width:40px;height:40px;border-radius:50%;border:1px solid rgba(197,160,75,.45);color:var(--au);background:rgba(23,23,23,.3);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);display:grid;place-items:center;padding:0;font-size:22px;line-height:1}' +
      '.px-ar.p{left:8px}.px-ar.n{right:8px}' +
      '.px-nm{margin:18px 0 0;font:500 clamp(30px,10.1vw,46px)/1.02 ' + D + ';letter-spacing:-.02em;color:var(--ink)}' +
      '.px-mr{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-top:4px}' +
      '.px-mr b{font-size:22px;font-weight:600;color:var(--ch)}.px-mr span{font-size:15px;color:var(--soft)}' +
      '.px-pr{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px;margin-top:8px}' +
      '.px-pr b{font-size:26px;font-weight:700;color:var(--au)}.px-pr s{font-size:16px;color:var(--soft)}.px-pr em{font-style:normal;font-size:13px;font-weight:700;color:#171717;background:var(--au);border-radius:6px;padding:2px 7px}' +
      '.px-ad{display:grid;place-items:center;width:100%;height:58px;margin-top:14px;border:0;border-radius:12px;background:var(--au);color:#171717!important;font-weight:700;font-size:16px}' +
      '.px-d.entra .px-tx>*{animation:pxTxt .75s cubic-bezier(.2,.7,.2,1) both}' +
      '.px-d.entra .px-tx>*:nth-child(2){animation-delay:.05s}.px-d.entra .px-tx>*:nth-child(3){animation-delay:.1s}.px-d.entra .px-tx>*:nth-child(4){animation-delay:.15s}' +
      '.px-d.entra .px-da{animation:pxArt .95s cubic-bezier(.2,.7,.2,1) both}' +
      '@keyframes pxTxt{from{opacity:0;transform:translateX(calc(var(--d) * 32px))}to{opacity:1;transform:none}}' +
      '@keyframes pxArt{from{opacity:0;transform:translateX(calc(var(--d) * 40px))}to{opacity:1;transform:none}}' +
      // ---------- Catálogo ----------
      '.px-cat{padding:8px 16px 40px;max-width:1200px;margin:0 auto}' +
      '.px-dv{display:flex;align-items:center;justify-content:center;gap:12px;margin:12px auto 22px;max-width:260px}.px-dv:before,.px-dv:after{content:"";flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--ch))}.px-dv:after{background:linear-gradient(90deg,var(--ch),transparent)}.px-dv i{width:8px;height:8px;background:var(--au);transform:rotate(45deg)}' +
      '.px-cat .px-dv{margin:8px 0 14px;max-width:none;width:70%}' +
      '.px-cat h2{margin:10px 0 4px;font:500 34px/1.1 ' + D + ';color:var(--ink)}.px-cat>p{margin:0 0 16px;color:var(--soft);font-size:15px}' +
      '.px-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}' +
      '@media(min-width:700px){.px-g{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(min-width:1000px){.px-g{grid-template-columns:repeat(4,minmax(0,1fr))}}' +
      '.px-c{position:relative;background:linear-gradient(155deg,rgba(242,237,227,.07),rgba(242,237,227,0) 45%),rgba(30,29,27,.92);border:1px solid rgba(182,154,106,.28);border-radius:14px;overflow:hidden;display:flex;flex-direction:column;color:var(--ink)!important}' +
      '.px-c .a{position:relative;aspect-ratio:1/1;border-bottom:1px solid rgba(182,154,106,.4);background:var(--cd)}.px-c img{width:100%;height:100%;object-fit:cover;display:block}' +
      '.px-c .off{position:absolute;top:8px;left:8px;background:var(--au);color:#171717;border-radius:6px;padding:3px 7px;font-size:12px;font-weight:700}' +
      '.px-c .t{padding:10px 12px 12px;display:flex;flex-direction:column;gap:2px;flex:1}' +
      '.px-c small{color:var(--ch);font-weight:600;font-size:13px}.px-c h3{margin:0;font:500 20px/1.08 ' + D + ';color:var(--ink)}' +
      '.px-c .pp{margin:6px 0 10px;font-size:16px;font-weight:700;color:var(--au)}.px-c .pp s{font-size:12.5px;font-weight:400;color:var(--soft);margin-left:6px}' +
      '.px-c .bt{margin-top:auto;height:42px;border-radius:10px;background:var(--au);color:#171717;font-weight:700;display:grid;place-items:center;font-size:15px}' +
      '.px-c.sin img{filter:grayscale(1);opacity:.6}.px-c.sin .bt{background:var(--ln);color:var(--soft)}' +
      '.px-c:active .bt,.px-ad:active,.px-cta:active{background:var(--au2)}' +
      '.px-c.oc{display:none}.px-vac{grid-column:1/-1;text-align:center;color:var(--soft);padding:30px 0}' +
      '.px-mas{display:grid;place-items:center;height:50px;margin:18px auto 0;max-width:380px;border:1px solid var(--ch);border-radius:12px;color:var(--ink)!important;font-weight:600}' +
      // ---------- Brillo dorado: botones con degradé y reflejo que pasa, marcos con halo ----------
      '@keyframes pxGl{0%{transform:translateX(-160%) skewX(-20deg)}55%,100%{transform:translateX(420%) skewX(-20deg)}}' +
      '@keyframes pxHalo{0%,100%{box-shadow:0 0 34px rgba(197,160,75,.12),0 0 0 rgba(197,160,75,0)}50%{box-shadow:0 0 70px rgba(197,160,75,.34),0 0 18px rgba(233,215,155,.18)}}' +
      '.px-ad,.px-c .bt,.px-bar,.px-cta,.px-sb2 button{background:linear-gradient(180deg,#E2C46E 0%,#C5A04B 52%,#A9852F 100%)!important;box-shadow:inset 0 1px 0 rgba(255,244,205,.55),0 10px 28px -10px rgba(197,160,75,.75)}' +
      '.px-ad,.px-c .bt,.px-bar,.px-sb2 button{position:relative;overflow:hidden}' +
      '.px-ad::before,.px-c .bt::before,.px-bar::before,.px-sb2 button::before,.px-da .a::after,.px-c .a::after{content:"";position:absolute;top:0;bottom:0;left:0;width:34%;pointer-events:none;background:linear-gradient(90deg,rgba(255,248,220,0),rgba(255,248,220,.55),rgba(255,248,220,0));animation:pxGl 3.6s ease-in-out infinite}' +
      '.px-da .a::after,.px-c .a::after{background:linear-gradient(90deg,rgba(255,248,220,0),rgba(255,248,220,.16),rgba(255,248,220,0));animation-duration:5.5s}' +
      '.px-c .a{overflow:hidden}.px-c:nth-child(2n) .a::after,.px-c:nth-child(2n) .bt::before{animation-delay:1.3s}.px-c:nth-child(3n) .a::after,.px-c:nth-child(3n) .bt::before{animation-delay:2.4s}' +
      '.px-da .a{position:relative;animation:pxHalo 3.4s ease-in-out infinite}' +
      '.px-c{box-shadow:0 16px 34px -20px rgba(197,160,75,.55),inset 0 1px 0 rgba(233,215,155,.14)}' +
      '.px-cat h2,.px-fd h2.tt,.px-rel h2{text-shadow:0 0 26px rgba(197,160,75,.28)}' +
      '.px-dv i{box-shadow:0 0 12px rgba(233,215,155,.8)}' +
      '.px-tabs a.on{background:linear-gradient(180deg,#E2C46E,#C5A04B 55%,#A9852F)!important;box-shadow:0 0 16px rgba(197,160,75,.45)}' +
      '.px-cart b{box-shadow:0 0 10px rgba(197,160,75,.7)}' +
      // ---------- Carrito lateral de la plantilla en la misma paleta ----------
      'body.px-on #modal-cart,body.px-on .js-modal-cart{background:#191817 url("' + (P.fondo || 'https://nevux.ar/media/perfumeria/marmol.webp') + '") 0 0/900px auto!important;color:var(--ink)!important;border-left:1px solid var(--ch)!important;box-shadow:-20px 0 60px rgba(0,0,0,.55),-1px 0 24px rgba(197,160,75,.18)!important;font-family:' + B + '}' +
      'body.px-on #modal-cart .modal-header,body.px-on #modal-cart .modal-head{border-bottom:1px solid transparent!important;border-image:linear-gradient(90deg,transparent,var(--ch),var(--au),var(--ch),transparent) 1!important;background:rgba(23,23,23,.8)!important}' +
      'body.px-on #modal-cart .modal-header *,body.px-on #modal-cart h2,body.px-on #modal-cart h3,body.px-on #modal-cart .h4{color:var(--ink)!important}' +
      'body.px-on #modal-cart .js-cart-item,body.px-on #modal-cart .cart-item{background:linear-gradient(155deg,rgba(242,237,227,.07),rgba(242,237,227,0) 45%),rgba(30,29,27,.94)!important;border:1px solid rgba(182,154,106,.32)!important;border-radius:14px!important;padding:10px!important;margin:0 0 10px!important;box-shadow:0 12px 26px -18px rgba(197,160,75,.6)}' +
      'body.px-on #modal-cart .js-cart-item img,body.px-on #modal-cart .cart-item img{border-radius:10px!important;border:1px solid rgba(182,154,106,.45)!important;background:var(--cd)}' +
      'body.px-on #modal-cart .js-cart-item *,body.px-on #modal-cart .cart-item *{color:var(--ink)}body.px-on #modal-cart .js-cart-item small,body.px-on #modal-cart .cart-item small{color:var(--soft)!important}' +
      'body.px-on #modal-cart .js-cart-item .js-cart-item-name,body.px-on #modal-cart .cart-item-name{font:500 19px/1.1 ' + D + '!important;color:var(--ink)!important}' +
      'body.px-on #modal-cart .js-cart-quantity-btn,body.px-on #modal-cart .form-quantity button,body.px-on #modal-cart .js-cart-quantity-input{background:var(--cd)!important;color:var(--au)!important;border-color:rgba(197,160,75,.45)!important}' +
      'body.px-on #modal-cart .js-cart-subtotal,body.px-on #modal-cart .js-ajax-cart-total,body.px-on #modal-cart .js-cart-total{color:var(--au)!important;font-weight:700!important}' +
      'body.px-on #modal-cart .js-ajax-cart-submit,body.px-on #modal-cart .btn-primary,body.px-on #modal-cart [type=submit]{height:56px!important;border:0!important;border-radius:12px!important;background:linear-gradient(180deg,#E2C46E,#C5A04B 52%,#A9852F)!important;color:#171717!important;font:700 17px ' + B + '!important;box-shadow:inset 0 1px 0 rgba(255,244,205,.55),0 10px 28px -10px rgba(197,160,75,.8)!important}' +
      'body.px-on #modal-cart .modal-footer,body.px-on #modal-cart .js-cart-footer{background:rgba(23,23,23,.88)!important;border-top:1px solid rgba(182,154,106,.3)!important}' +
      'body.px-on #modal-cart a:not(.btn){color:var(--au)!important}' +
      // ---------- Barra del carrito ----------
      '.px-bar{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:999;height:54px;border:0;border-radius:14px;background:var(--au);color:#171717;font:700 16px ' + B + ';box-shadow:0 10px 30px rgba(0,0,0,.45);transform:translateY(140%);transition:transform .3s ease;max-width:520px;margin:0 auto}' +
      '.px-bar.on{transform:none}' +
      '@media (prefers-reduced-motion:reduce){.px *,.px-bar{animation:none!important;transition:none!important}}' +
      // ---------- Páginas de la plantilla (categorías, producto, búsqueda) en la misma paleta ----------
      'body.px-on h1,body.px-on h2,body.px-on h3,body.px-on h4,body.px-on .h1,body.px-on .h2,body.px-on .h3,body.px-on .h4,body.px-on .js-product-name{color:var(--ink)!important;font-family:' + D + '!important;font-weight:500!important;letter-spacing:0!important;text-transform:none!important}' +
      'body.px-on p,body.px-on li,body.px-on label,body.px-on .font-small,body.px-on .breadcrumb,body.px-on .breadcrumb a,body.px-on .breadcrumb span,body.px-on .user-content,body.px-on .product-description,body.px-on .item-name,body.px-on .js-item-name,body.px-on .js-installments,body.px-on .item-installments,body.px-on .text-accent{color:var(--soft)!important}' +
      'body.px-on .js-item-name,body.px-on .item-name{font-family:' + D + '!important;font-size:19px!important;line-height:1.1!important;color:var(--ink)!important}' +
      'body.px-on .js-price-display,body.px-on .item-price,body.px-on .price,body.px-on #price_display{color:var(--au)!important;font-weight:700!important}' +
      'body.px-on .js-compare-price-display,body.px-on .price-compare,body.px-on #compare_price_display{color:var(--soft)!important}' +
      'body.px-on .js-item-product .item{background:linear-gradient(155deg,rgba(242,237,227,.07),rgba(242,237,227,0) 45%),rgba(30,29,27,.92);border:1px solid rgba(182,154,106,.28);border-radius:14px;overflow:hidden;padding-bottom:10px}' +
      'body.px-on .js-item-product .item a:not(.btn),body.px-on .js-item-product .btn-link{color:var(--au)!important}body.px-on .js-item-product .btn,body.px-on .js-item-product .btn *{color:#171717!important}' +
      'body.px-on .btn-primary,body.px-on .js-addtocart,body.px-on input.js-addtocart{background:var(--au)!important;border-color:var(--au)!important;color:#171717!important;font-family:' + B + '!important;font-weight:700!important;border-radius:12px!important}' +
      'body.px-on .btn-secondary,body.px-on .btn-default{background:transparent!important;border:1px solid var(--ch)!important;color:var(--ink)!important}' +
      'body.px-on .form-control,body.px-on select,body.px-on input[type=number],body.px-on input[type=text],body.px-on input[type=email],body.px-on textarea,body.px-on .js-quantity,body.px-on .form-quantity{background:var(--cd)!important;color:var(--ink)!important;border-color:var(--ln)!important}' +
      'body.px-on .btn-variant,body.px-on .js-insta-variant{background:var(--cd)!important;color:var(--ink)!important;border-color:var(--ln)!important}body.px-on .btn-variant.selected,body.px-on .js-insta-variant.selected{border-color:var(--au)!important;color:var(--au)!important}' +
      'body.px-on .category-controls,body.px-on .js-category-controls,body.px-on .filters-container,body.px-on .bg-white,body.px-on .js-category-controls-prev+div{background:var(--pa)!important;color:var(--ink)!important}' +
      'body.px-on .category-controls a,body.px-on .js-category-controls a,body.px-on .category-controls .btn-link{color:var(--ink)!important}' +
      'body.px-on hr,body.px-on .divider,body.px-on .border-top,body.px-on .border-bottom{border-color:var(--ln)!important}' +
      'body.px-on footer,body.px-on .js-footer{background:#121212!important;color:var(--soft)!important}body.px-on footer a{color:var(--ink)!important}' +
      'body.px-on .modal,body.px-on .modal-content,body.px-on .js-modal{background:var(--pa)!important;color:var(--ink)!important}body.px-on .modal a{color:var(--ink)}'
    );
    document.body.classList.add('px-on');

    // ---------- Cabecera propia (todas las páginas) ----------
    var logo = P.logo || '';
    var top = document.createElement('header');
    top.className = 'px px-top';
    var aqui = location.pathname;
    top.innerHTML = '<div class="px-ti"><a href="/" aria-label="Inicio">' + (logo ? '<img src="' + hEsc(logo) + '" alt="' + hEsc(P.nombre || '') + '">' : '') + '</a>' +
      '<form class="px-q" action="/search/" method="get" role="search">' + lupa + '<input type="search" name="q" placeholder="' + hEsc(P.buscador || 'Buscar perfume o marca') + '" autocomplete="off"></form>' +
      '<button type="button" class="px-cart" aria-label="Carrito">' + bolsa + '<b>0</b></button></div>' +
      (marcas.length ? '<nav class="px-tabs"><a href="' + hEsc((P.catalogo && P.catalogo.url) || '/productos/') + '" data-m=""' + (esHome || aqui === '/productos/' ? ' class="on"' : '') + '>Todas</a>' +
        marcas.map(function (m) { return '<a href="' + hEsc(m.url) + '" data-m="' + hEsc(m.nombre) + '"' + (m.url && aqui.indexOf(m.url) === 0 ? ' class="on"' : '') + '>' + hEsc(m.nombre) + '</a>'; }).join('') + '</nav>' : '');
    var hd = document.querySelector('header[data-store="head"], header.js-head-main');
    if (hd) hd.parentNode.insertBefore(top, hd); else document.body.insertBefore(top, document.body.firstChild);

    // Carrito: el contador y el panel son los de la plantilla
    var abrirCarrito = function () {
      var t = document.querySelector('.js-modal-open[data-toggle="#modal-cart"]:not(.btn-big)') || document.querySelector('[data-toggle="#modal-cart"]');
      if (t) t.click(); else location.href = '/comprar/';
    };
    var cc = top.querySelector('.px-cart b');
    top.querySelector('.px-cart').addEventListener('click', abrirCarrito);
    var bar = document.createElement('button');
    bar.type = 'button'; bar.className = 'px px-bar'; bar.addEventListener('click', abrirCarrito);
    document.body.appendChild(bar);
    var cant0 = -1;
    var leerCant = function () {
      var n = 0;
      [].some.call(document.querySelectorAll('.js-cart-widget-amount'), function (e) { n = parseInt(e.textContent, 10) || 0; return n > 0; });
      if (n === cant0) return;
      if (cant0 >= 0 && n > cant0) { cc.classList.remove('bump'); void cc.offsetWidth; cc.classList.add('bump'); }
      cant0 = n; cc.textContent = n;
      var tot = document.querySelector('.js-ajax-cart-total, .js-cart-total');
      bar.textContent = (P.barra || 'Ver mi carrito') + (n ? ' · ' + n + (n === 1 ? ' perfume' : ' perfumes') : '') + (tot && hNum(tot.textContent) ? ' · ' + hMoney(hNum(tot.textContent)) : '');
      bar.classList.toggle('on', n > 0 && LS.template !== 'cart');
    };
    leerCant();
    if ('MutationObserver' in window) [].forEach.call(document.querySelectorAll('.js-cart-widget-amount'), function (e) { new MutationObserver(leerCant).observe(e, { childList: true, characterData: true, subtree: true }); });
    setInterval(leerCant, 1500);

    // Marca del perfume: se reconoce por el nombre (+ claves de la config)
    var marcaDe = function (nombre) {
      var n = (nombre || '').toLowerCase();
      for (var i = 0; i < marcas.length; i++) {
        var cl = [marcas[i].nombre].concat(marcas[i].claves || []);
        if (cl.some(function (k) { return n.indexOf(String(k).toLowerCase()) > -1; })) return marcas[i].nombre;
      }
      return '';
    };
    var relacionados = null;
    // ---------- Ficha del perfume ----------
    if (LS.template === 'product') {
      var FP = P.ficha || {};
      var root = document.querySelector('#single-product, .js-product-detail');
      hCss('nvx-px-ficha',
        // Foto con marco dorado separado y halo, como el destacado
        'body.px-on [data-store^="product-image"]{border-radius:16px}' +
        'body.px-on [data-store^="product-image"] .js-swiper-product,body.px-on [data-store^="product-image"] .swiper-container,body.px-on [data-store^="product-image"]>div:first-child{border-radius:16px;border:1px solid var(--ch);outline:1px solid rgba(197,160,75,.6);outline-offset:6px;box-shadow:0 0 60px rgba(197,160,75,.10);overflow:hidden;background:var(--cd)}' +
        'body.px-on [data-store^="product-image"] img{background:var(--cd)}' +
        'body.px-on [data-store^="product-image"]{padding:8px}' +
        '.px-fb{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:18px 0 0;font-family:' + B + '}.px-fb b{font-size:20px;font-weight:600;color:var(--ch)}.px-fb span{font-size:14px;color:var(--soft)}' +
        'body.px-on .js-product-name,body.px-on [data-store^="product-name"]{font-size:clamp(32px,9.4vw,44px)!important;line-height:1.02!important;letter-spacing:-.015em!important;text-align:left!important;margin:6px 0 10px!important}' +
        'body.px-on [data-store^="product-price"]{text-align:left!important}body.px-on #price_display{font-size:30px!important}' +
        '.px-off{display:inline-block;margin-left:8px;background:var(--au);color:#171717;border-radius:6px;padding:2px 7px;font:700 13px ' + B + ';vertical-align:middle}' +
        'body.px-on [data-store="product-buy-button"] .js-addtocart,body.px-on .js-addtocart.js-prod-submit-form{height:58px!important;font-size:17px!important;text-transform:none!important;letter-spacing:0!important;box-shadow:0 10px 26px -12px rgba(197,160,75,.7)}' +
        'body.px-on #single-product .page-header,body.px-on #single-product [data-store="page-title"]{text-align:left!important}' +
        // Confianza y WhatsApp
        '.px-cf{display:grid;grid-template-columns:repeat(var(--n,3),1fr);gap:8px;margin:18px 0 4px;font-family:' + B + '}' +
        '.px-cf div{background:rgba(32,31,29,.86);border:1px solid rgba(182,154,106,.28);border-radius:12px;padding:12px 8px;text-align:center}' +
        '.px-cf i{display:block;font-style:normal;color:var(--au);margin-bottom:6px}.px-cf i svg{width:22px;height:22px}' +
        '.px-cf b{display:block;font-size:12.5px;line-height:1.2;color:var(--ink)}.px-cf small{display:block;margin-top:3px;font-size:11.5px;line-height:1.3;color:var(--soft)}' +
        '.px-wa{display:flex;align-items:center;justify-content:center;gap:8px;height:50px;margin:12px 0 0;border:1px solid var(--ch);border-radius:12px;color:var(--ink)!important;font:600 15px ' + B + '}.px-wa svg{color:var(--au)}' +
        // Descripción rediseñada
        '.px-fd{margin:30px 0 10px;font-family:' + B + ';text-align:left;color:var(--ink)}' +
        '.px-fd .ey{display:block;font-size:12px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--ch);text-align:center}' +
        '.px-fd h2.tt{margin:6px 0 0!important;font:500 34px/1.05 ' + D + '!important;text-align:center!important;color:var(--ink)!important}' +
        '.px-fd .in{margin:0 0 22px;font:500 21px/1.35 ' + D + ';color:rgba(242,237,227,.92)!important;text-align:center}' +
        '.px-fd .bk{background:linear-gradient(155deg,rgba(242,237,227,.06),rgba(242,237,227,0) 45%),rgba(30,29,27,.9);border:1px solid rgba(182,154,106,.28);border-radius:16px;padding:18px 16px;margin:0 0 14px}' +
        '.px-fd .bk>small{display:block;font-size:11.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--ch);margin:0 0 12px}' +
        '.px-ac{display:flex;flex-wrap:wrap;gap:8px}.px-ac span{border:1px solid rgba(197,160,75,.45);border-radius:999px;padding:7px 13px;font-size:14px;color:var(--ink);background:rgba(197,160,75,.08)}' +
        '.px-pi{position:relative;padding-left:22px}.px-pi:before{content:"";position:absolute;left:5px;top:8px;bottom:8px;width:1px;background:linear-gradient(var(--au),var(--ch),transparent)}' +
        '.px-pi>div{position:relative;padding:0 0 14px}.px-pi>div:last-child{padding:0}.px-pi>div:before{content:"";position:absolute;left:-21px;top:6px;width:9px;height:9px;border-radius:50%;background:var(--au);box-shadow:0 0 10px rgba(197,160,75,.7)}' +
        '.px-pi b{display:block;font:500 20px/1.1 ' + D + ';color:var(--ink)}.px-pi p{margin:3px 0 0!important;font-size:14.5px!important;line-height:1.45!important;color:var(--soft)!important}' +
        '.px-sp2{display:grid;gap:0}.px-sp2>div{display:grid;grid-template-columns:38% 1fr;gap:12px;padding:12px 0;border-top:1px solid rgba(182,154,106,.18)}.px-sp2>div:first-child{border-top:0;padding-top:0}.px-sp2>div:last-child{padding-bottom:0}' +
        '.px-sp2 span{font-size:13px;font-weight:600;letter-spacing:.04em;color:var(--ch)}.px-sp2 p{margin:0!important;font-size:14.5px!important;line-height:1.45!important;color:var(--ink)!important}' +
        '.px-fd .tx p{margin:0 0 10px!important;font-size:15px!important;line-height:1.55!important;color:var(--soft)!important}.px-fd .tx p:last-child{margin:0!important}' +
        '.px-rv{opacity:0;transform:translateY(18px);transition:opacity .7s ease,transform .8s cubic-bezier(.2,.7,.2,1)}.px-rv.on{opacity:1;transform:none}' +
        '@media (prefers-reduced-motion:reduce){.px-rv{opacity:1;transform:none;transition:none}}'
      );
      var io2 = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io2.unobserve(e.target); } }); }, { threshold: .15 }) : null;
      var mostrar = function (sc) { [].forEach.call(sc.querySelectorAll('.px-rv'), function (el) { if (io2) io2.observe(el); else el.classList.add('on'); }); };
      var nmEl = document.querySelector('.js-product-name, [data-store^="product-name"]');
      var nombreP = nmEl ? nmEl.textContent.trim() : (LS.product && LS.product.name) || '';
      // Marca (por el nombre) y presentación arriba del nombre
      var mrc = marcaDe(nombreP), ml = (nombreP.match(/(\d{2,3})\s?ml/i) || [])[1];
      if (nmEl && (mrc || ml) && !document.querySelector('.px-fb')) nmEl.insertAdjacentHTML('beforebegin', '<div class="px-fb"><b>' + hEsc(mrc) + '</b><span>' + (ml ? ml + ' ml' : '') + '</span></div>');
      // −X % solo si la tienda tiene precio anterior
      var v0 = window.LS && LS.variants && LS.variants[0];
      var cmpE = document.querySelector('#compare_price_display'), prE = document.querySelector('#price_display');
      if (prE && cmpE && !document.querySelector('.px-off')) {
        var pv = hNum(prE.textContent), cv = hNum(cmpE.textContent);
        if (cv > pv && pv && getComputedStyle(cmpE).display !== 'none') prE.insertAdjacentHTML('afterend', '<span class="px-off">−' + Math.round((1 - pv / cv) * 100) + ' %</span>');
      }
      // Confianza (solo datos reales, desde la config) y WhatsApp
      var bb = document.querySelector('[data-store="product-buy-button"]') || document.querySelector('.js-addtocart');
      var ancB = bb && (bb.closest('form') || bb.parentNode);
      var iconos = {
        envio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/></svg>',
        caja: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/></svg>',
        chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
        pago: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/></svg>'
      };
      if (ancB && !document.querySelector('.px-cf')) {
        var CF = FP.confianza || [];
        var waN = NEVUX.whatsapp;
        ancB.insertAdjacentHTML('afterend', (CF.length ? '<div class="px-cf" style="--n:' + CF.length + '">' + CF.map(function (c) { return '<div><i>' + (iconos[c.icono] || iconos.caja) + '</i><b>' + hEsc(c.titulo) + '</b>' + (c.texto ? '<small>' + hEsc(c.texto) + '</small>' : '') + '</div>'; }).join('') + '</div>' : '') +
          (waN ? '<a class="px-wa" href="https://wa.me/' + waN + '?text=' + encodeURIComponent('Hola! Tengo una consulta por ' + nombreP) + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>' + hEsc(FP.whatsappTexto || '¿Dudas? Te asesoramos por WhatsApp') + '</a>' : ''));
      }
      // Galería propia: las fotos que la tienda tiene cargadas + el video del perfume (config ficha.medios), dentro del marco dorado
      var imgBox = document.querySelector('[data-store^="product-image"]');
      var gImg = [], gVis = {};
      var clave = function (u) { return u.replace(/^https?:/, '').replace(/-\d+-\d+(\.\w+)$/, '$1').replace(/\?.*$/, ''); };
      if (imgBox) [].forEach.call(imgBox.querySelectorAll('img'), function (im) {
        var ss = im.getAttribute('data-srcset') || im.getAttribute('srcset') || '';
        var u = ss ? ss.split(',').pop().trim().split(' ')[0] : (im.getAttribute('data-src') || im.getAttribute('src') || '');
        if (!u || /data:image|empty-placeholder/.test(u)) return;
        u = u.replace(/^\/\//, 'https://');
        if (gVis[clave(u)]) return; gVis[clave(u)] = 1; gImg.push(u);
      });
      var nmLow = nombreP.toLowerCase();
      var MD = (FP.medios || []).filter(function (m) { return (m.claves || []).some(function (k) { return nmLow.indexOf(String(k).toLowerCase()) > -1; }); })[0] || {};
      (MD.fotos || []).forEach(function (u) { if (!gVis[clave(u)]) { gVis[clave(u)] = 1; gImg.push(u); } });
      var SL = gImg.map(function (u) { return { v: 0, u: u }; });
      if (MD.video) SL.splice(Math.min(1, SL.length), 0, { v: 1, u: MD.video, p: MD.poster || '' });
      if (imgBox && SL.length && !document.querySelector('.px-gal')) {
        hCss('nvx-px-gal',
          '.px-gh>*:not(.px-gal){display:none!important}body.px-on .px-gh{padding:8px!important}' +
          '.px-gal{font-family:' + B + '}' +
          '.px-gal .st{position:relative;aspect-ratio:4/5;border-radius:16px;overflow:hidden;border:1px solid var(--ch);outline:1px solid rgba(197,160,75,.65);outline-offset:6px;background:var(--cd);animation:pxHalo 3.4s ease-in-out infinite;touch-action:pan-y}' +
          '.px-gal .st::after{content:"";position:absolute;top:0;bottom:0;left:0;width:30%;z-index:3;pointer-events:none;background:linear-gradient(90deg,rgba(255,248,220,0),rgba(255,248,220,.14),rgba(255,248,220,0));animation:pxGl 5.5s ease-in-out infinite}' +
          '.px-gal .tr{display:flex;height:100%;transition:transform .6s cubic-bezier(.2,.7,.2,1)}' +
          '.px-gal .sl{flex:0 0 100%;height:100%;position:relative}.px-gal .sl img,.px-gal .sl video{width:100%;height:100%;object-fit:cover;display:block;background:var(--cd)}' +
          '.px-gal .ct{position:absolute;z-index:4;right:12px;bottom:12px;padding:5px 11px;border-radius:999px;background:rgba(23,23,23,.55);border:1px solid rgba(197,160,75,.4);color:var(--br);font-size:13px;font-weight:600;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}' +
          '.px-gal .vb{position:absolute;z-index:4;left:12px;top:12px;padding:6px 12px;border-radius:999px;background:rgba(23,23,23,.55);border:1px solid rgba(197,160,75,.45);color:var(--au);font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;opacity:0;transition:opacity .3s}.px-gal .st.vid .vb{opacity:1}' +
          '.px-gal .snd{position:absolute;z-index:4;left:12px;bottom:12px;width:40px;height:40px;border-radius:50%;border:1px solid rgba(197,160,75,.5);background:rgba(23,23,23,.55);color:var(--au);display:none;place-items:center;padding:0}.px-gal .st.vid .snd{display:grid}' +
          '.px-gal .ar{position:absolute;z-index:4;top:calc(50% - 20px);width:40px;height:40px;border-radius:50%;border:1px solid rgba(197,160,75,.45);color:var(--au);background:rgba(23,23,23,.35);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);display:grid;place-items:center;padding:0;font-size:26px;line-height:1}.px-gal .ar.p{left:10px}.px-gal .ar.n{right:10px}' +
          '.px-gal .th{display:flex;gap:8px;margin:18px 0 0;overflow-x:auto;scrollbar-width:none;padding:2px}.px-gal .th::-webkit-scrollbar{display:none}' +
          '.px-gal .th button{position:relative;flex:none;width:62px;height:62px;padding:0;border-radius:10px;overflow:hidden;border:1px solid var(--ln);background:var(--cd);opacity:.55;transition:opacity .25s,border-color .25s,box-shadow .25s}' +
          '.px-gal .th button.on{opacity:1;border-color:var(--au);box-shadow:0 0 14px rgba(197,160,75,.55)}.px-gal .th img{width:100%;height:100%;object-fit:cover;display:block}' +
          '.px-gal .th i{position:absolute;inset:0;display:grid;place-items:center;color:#fff;background:rgba(0,0,0,.25);font-style:normal}'
        );
        var ply = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
        var sOff = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="m17 9 4 6m0-6-4 6"/></svg>';
        var sOn = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12"/></svg>';
        var g = document.createElement('div'); g.className = 'px px-gal';
        g.innerHTML = '<div class="st"><div class="tr">' + SL.map(function (x, i) {
            return '<div class="sl">' + (x.v ? '<video src="' + hEsc(x.u) + '"' + (x.p ? ' poster="' + hEsc(x.p) + '"' : '') + ' muted playsinline loop preload="metadata"></video>' : '<img src="' + hEsc(x.u) + '" alt="' + hEsc(nombreP) + '"' + (i ? ' loading="lazy"' : '') + '>') + '</div>';
          }).join('') + '</div>' +
          (MD.video ? '<span class="vb">Video</span><button type="button" class="snd" aria-label="Sonido">' + sOff + '</button>' : '') +
          (SL.length > 1 ? '<button type="button" class="ar p" aria-label="Anterior">‹</button><button type="button" class="ar n" aria-label="Siguiente">›</button><span class="ct">1 / ' + SL.length + '</span>' : '') + '</div>' +
          (SL.length > 1 ? '<div class="th">' + SL.map(function (x, i) { return '<button type="button" data-i="' + i + '"' + (i ? '' : ' class="on"') + '><img src="' + hEsc(x.v ? (x.p || gImg[0] || '') : x.u) + '" alt="">' + (x.v ? '<i>' + ply + '</i>' : '') + '</button>'; }).join('') + '</div>' : '');
        imgBox.appendChild(g); imgBox.classList.add('px-gh');
        var gst = g.querySelector('.st'), gtr = g.querySelector('.tr'), gi = 0, sonido = false;
        var vids = [].slice.call(g.querySelectorAll('video'));
        var ir2 = function (n) {
          gi = (n + SL.length) % SL.length;
          gtr.style.transform = 'translateX(' + (-100 * gi) + '%)';
          var ct = g.querySelector('.ct'); if (ct) ct.textContent = (gi + 1) + ' / ' + SL.length;
          [].forEach.call(g.querySelectorAll('.th button'), function (b, i) { b.classList.toggle('on', i === gi); if (i === gi && b.scrollIntoView) b.parentNode.scrollTo({ left: b.offsetLeft - 60, behavior: 'smooth' }); });
          var es = SL[gi].v; gst.classList.toggle('vid', !!es);
          vids.forEach(function (v) { if (es && v === gtr.children[gi].querySelector('video')) { v.muted = !sonido; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } else v.pause(); });
        };
        g.addEventListener('click', function (e) {
          var t = e.target.closest('button'); if (!t) return;
          if (t.classList.contains('p')) ir2(gi - 1); else if (t.classList.contains('n')) ir2(gi + 1);
          else if (t.classList.contains('snd')) { sonido = !sonido; t.innerHTML = sonido ? sOn : sOff; vids.forEach(function (v) { v.muted = !sonido; }); }
          else if (t.hasAttribute('data-i')) ir2(+t.getAttribute('data-i'));
        });
        var x0 = null;
        gst.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
        gst.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) ir2(gi + (dx < 0 ? 1 : -1)); }, { passive: true });
        window.pxGal = ir2;
      }
      // Barra de compra abajo cuando el botón queda fuera de la pantalla (toca el botón real de la tienda)
      if (bb && !document.querySelector('.px-sb2') && 'IntersectionObserver' in window) {
        hCss('nvx-px-sb2', '.px-sb2{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:998;display:flex;align-items:center;gap:10px;padding:8px 8px 8px 10px;border-radius:16px;background:rgba(23,23,23,.92);border:1px solid rgba(197,160,75,.45);box-shadow:0 12px 34px rgba(0,0,0,.5),0 0 22px rgba(197,160,75,.15);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transform:translateY(160%);transition:transform .35s cubic-bezier(.2,.7,.2,1);max-width:540px;margin:0 auto;font-family:' + B + '}' +
          '.px-sb2.on{transform:none}.px-sb2 img{width:42px;height:42px;border-radius:9px;object-fit:cover;border:1px solid rgba(182,154,106,.5)}.px-sb2 b{flex:1;min-width:0;font:500 17px/1.1 ' + D + ';color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
          '.px-sb2 button{flex:none;height:46px;padding:0 18px;border:0;border-radius:12px;color:#171717;font:700 15px ' + B + '}');
        var sb2 = document.createElement('div'); sb2.className = 'px px-sb2';
        sb2.innerHTML = (gImg[0] ? '<img src="' + hEsc(gImg[0]) + '" alt="">' : '') + '<b>' + hEsc(nombreP.replace(/\s*\d{2,3}\s?ml\b/i, '')) + '</b><button type="button">' + hEsc(FP.botonBarra || 'Agregar al carrito') + '</button>';
        document.body.appendChild(sb2);
        var btnReal = bb.querySelector ? (bb.querySelector('.js-addtocart') || bb) : bb;
        sb2.querySelector('button').addEventListener('click', function () { btnReal.click(); });
        var fuera = false;
        new IntersectionObserver(function (es) { fuera = !es[0].isIntersecting && es[0].boundingClientRect.top < 0; sb2.classList.toggle('on', fuera && !bar.classList.contains('on')); }).observe(bb);
        setInterval(function () { sb2.classList.toggle('on', fuera && !bar.classList.contains('on')); }, 500);
      }
      // Otros perfumes de la tienda (misma marca primero): se arma con el catálogo real, abajo de la descripción
      relacionados = function () {
        var CTr = P.catalogo || {};
        traer(CTr.url || '/productos/', 40).then(function (lst) {
          var aca = location.pathname.replace(/\/$/, '');
          lst = lst.filter(function (p) { return p.url.replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, '') !== aca && !p.sin; });
          lst.sort(function (a, b) { return (b.marca === mrc) - (a.marca === mrc); });
          lst = lst.slice(0, 8);
          if (!lst.length || document.querySelector('.px-rel')) return;
          hCss('nvx-px-rel', '.px-rel{margin:30px -18px 10px;padding:0 0 6px;font-family:' + B + '}.px-rel h2{margin:0 18px!important;font:500 30px/1.1 ' + D + '!important;color:var(--ink)!important;text-align:left!important}.px-rel .px-dv{margin:8px 18px 16px;max-width:none;width:60%}' +
            '.px-rel .rw{display:grid;grid-auto-flow:column;grid-auto-columns:46%;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:0 18px 4px}.px-rel .rw::-webkit-scrollbar{display:none}.px-rel .px-c{scroll-snap-align:start}');
          var sec = document.createElement('section'); sec.className = 'px px-rel';
          sec.innerHTML = '<h2>' + hEsc(FP.relacionados || 'Te puede interesar') + '</h2><div class="px-dv"><i></i></div><div class="rw">' + lst.map(function (p) {
            return '<a class="px-c" href="' + hEsc(p.url) + '"><div class="a"><img src="' + hEsc(p.foto) + '" alt="' + hEsc(p.nombre) + '" loading="lazy"></div><div class="t">' + (p.marca ? '<small>' + hEsc(p.marca) + '</small>' : '') + '<h3>' + hEsc(p.nombre) + '</h3>' + precioHtml(p) + '<span class="bt">' + hEsc(CTr.botonTarjeta || 'Ver') + '</span></div></a>';
          }).join('') + '</div>';
          var ref = document.querySelector('.px-fd') || dsc || root;
          if (ref) (ref.closest('[data-store^="product-description"]') || ref).insertAdjacentElement('afterend', sec);
        });
      };
      // Descripción: se lee la de la tienda y se arma por bloques (acordes, notas, ficha y texto). Nada inventado.
      var dsc = document.querySelector('[data-store^="product-description"] .user-content, [data-store^="product-description"], .product-description, .js-product-description');
      if (dsc && !document.querySelector('.px-fd') && dsc.textContent.trim().length > 20) {
        var html = dsc.innerHTML.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|li|div|h\d)>/gi, '\n');
        var tmp = document.createElement('div'); tmp.innerHTML = html;
        var lineas = tmp.textContent.split('\n').map(function (l) { return l.replace(/^[\s•·\-–—*✓✔►▪●]+/, '').replace(/\s+/g, ' ').trim(); }).filter(Boolean);
        var acordes = [], notas = [], specs = [], textos = [];
        var NOTAS = [[/salida|cabeza|top/i, 'Salida'], [/coraz[oó]n|medio/i, 'Corazón'], [/fondo|base/i, 'Fondo']];
        lineas.forEach(function (l) {
          var m = l.match(/^([A-Za-zÁÉÍÓÚáéíóúÑñ][A-Za-zÁÉÍÓÚáéíóúÑñ ./()]{1,34})\s*:\s*(.+)$/);
          if (!m) { if (l.length > 2) textos.push(l); return; }
          var et = m[1].trim(), va = m[2].trim();
          if (/^(acordes?|familia( olfativa)?)/i.test(et)) { acordes = acordes.concat(va.replace(/\.$/, '').split(/\s*[,;\/]\s*|\s+y\s+/).filter(Boolean)); return; }
          if (/^descripci[oó]n|^sobre|^rese[nñ]a/i.test(et)) { textos.push(va); return; }
          if (/nota/i.test(et) || /^(salida|coraz[oó]n|fondo|base|cabeza)$/i.test(et)) {
            for (var i = 0; i < NOTAS.length; i++) if (NOTAS[i][0].test(et)) { notas.push([NOTAS[i][1], va]); return; }
          }
          specs.push([et.charAt(0).toUpperCase() + et.slice(1), va]);
        });
        if (acordes.length || notas.length || specs.length) {
          // Primera oración grande (con serifa); el resto del texto va en su tarjeta, sin repetir
          var intro = textos.length ? textos[0] : '', resto = textos.slice(1);
          if (intro.length > 220) { var corte = intro.search(/\.\s/); if (corte > 40) { resto.unshift(intro.slice(corte + 2)); intro = intro.slice(0, corte + 1); } else { resto.unshift(intro); intro = ''; } }
          var out = '<section class="px-fd"><span class="ey px-rv">' + hEsc(FP.etiqueta || 'Sobre el perfume') + '</span><h2 class="tt px-rv">' + hEsc(nombreP.replace(/\s*\d{2,3}\s?ml\b/i, '')) + '</h2><div class="px-dv px-rv"><i></i></div>' +
            (intro ? '<p class="in px-rv">' + hEsc(intro) + '</p>' : '') +
            (acordes.length ? '<div class="bk px-rv"><small>Acordes</small><div class="px-ac">' + acordes.map(function (a) { return '<span>' + hEsc(a.charAt(0).toUpperCase() + a.slice(1)) + '</span>'; }).join('') + '</div></div>' : '') +
            (notas.length ? '<div class="bk px-rv"><small>Notas</small><div class="px-pi">' + notas.map(function (n) { return '<div><b>' + n[0] + '</b><p>' + hEsc(n[1]) + '</p></div>'; }).join('') + '</div></div>' : '') +
            (specs.length ? '<div class="bk px-rv"><small>' + hEsc(FP.fichaTitulo || 'Ficha') + '</small><div class="px-sp2">' + specs.map(function (s) { return '<div><span>' + hEsc(s[0]) + '</span><p>' + hEsc(s[1]) + '</p></div>'; }).join('') + '</div></div>' : '');
          if (resto.length) out += '<div class="bk px-rv"><small>' + hEsc(FP.textoTitulo || 'Descripción') + '</small><div class="tx">' + resto.map(function (t) { return '<p>' + hEsc(t) + '</p>'; }).join('') + '</div></div>';
          out += '</section>';
          dsc.style.display = 'none';
          dsc.insertAdjacentHTML('afterend', out);
          mostrar(dsc.parentNode);
        } else {
          // Sin datos para separar: la misma descripción, con la tipografía y la tarjeta del estilo
          dsc.classList.add('px-dsc-l');
          hCss('nvx-px-dl', '.px-dsc-l{background:rgba(30,29,27,.9);border:1px solid rgba(182,154,106,.28);border-radius:16px;padding:18px 16px;text-align:left}.px-dsc-l *{color:var(--soft)!important;font:15px/1.55 ' + B + '!important}.px-dsc-l strong,.px-dsc-l b{color:var(--ink)!important;font-weight:700!important}');
        }
      }
    }


    // ---------- Productos reales de la tienda ----------
    var leer = function (doc) {
      return [].slice.call(doc.querySelectorAll('.js-item-product')).map(function (c) {
        var a = c.querySelector('a[href*="/productos/"]'), nm = c.querySelector('.js-item-name, .item-name');
        var dvn = c.querySelector('[data-variants]'), vs = [];
        try { vs = dvn ? JSON.parse(dvn.getAttribute('data-variants')) || [] : []; } catch (e) { vs = []; }
        var v = vs.filter(function (x) { return x.available; })[0] || vs[0] || {};
        var im = c.querySelector('img'), ss = im && (im.getAttribute('data-srcset') || im.getAttribute('srcset') || '');
        var foto = ss ? ss.split(',').pop().trim().split(' ')[0] : im ? (im.getAttribute('data-src') || im.getAttribute('src') || '') : '';
        if (!foto || /empty-placeholder|data:image/.test(foto)) foto = v.image_url || '';
        var pr = v.price_number || hNum((c.querySelector('.js-price-display') || {}).textContent);
        var an = v.compare_at_price_number || hNum((c.querySelector('.js-compare-price-display') || {}).textContent);
        var nombre = nm ? nm.textContent.trim() : (a && a.getAttribute('title')) || '';
        return { url: a ? a.getAttribute('href') : '#', nombre: nombre, foto: String(foto).replace(/\\\//g, '/').replace(/^\/\//, 'https://'),
          precio: pr || 0, antes: an && an > pr ? an : 0, sin: vs.length ? !vs.some(function (x) { return x.available; }) : !!c.querySelector('.js-item-no-stock, .label-no-stock'),
          consultar: vs.length ? vs.every(function (x) { return x.contact; }) : false, marca: marcaDe(nombre) };
      }).filter(function (p) { return p.nombre && p.url !== '#'; });
    };
    var CT = P.catalogo || {}, tope = CT.cantidad || 60;
    var traer = function (url, max) {
      var res = [], vistos = {};
      var pagina = function (n) {
        var u = n === 1 ? url : url.replace(/\/?$/, '/') + 'page/' + n + '/';
        return fetch(u, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (txt) {
          var lst = txt ? leer(new DOMParser().parseFromString(txt, 'text/html')) : [], nuevos = 0;
          lst.forEach(function (p) { if (!vistos[p.url] && res.length < max) { vistos[p.url] = 1; res.push(p); nuevos++; } });
          return nuevos && res.length < max && n < 8 ? pagina(n + 1) : res;
        }).catch(function () { return res; });
      };
      return pagina(1);
    };
    var precioHtml = function (p, cls) {
      if (p.consultar || !p.precio) return '';
      var off = p.antes ? Math.round((1 - p.precio / p.antes) * 100) : 0;
      return cls === 'd' ? '<div class="px-pr"><b>' + hMoney(p.precio) + '</b>' + (p.antes ? '<s>' + hMoney(p.antes) + '</s>' + (off > 0 ? '<em>−' + off + ' %</em>' : '') : '') + '</div>'
        : '<div class="pp">' + hMoney(p.precio) + (p.antes ? '<s>' + hMoney(p.antes) + '</s>' : '') + '</div>';
    };

    if (relacionados) relacionados();
    if (!esHome) return;

    // ---------- Portada ----------
    var fotos = (P.fotos || []).slice(0, 4), N = P.franjas || 7;
    var main = document.createElement('div');
    main.className = 'px';
    var chispas = [[12, 30, .2, 4], [82, 24, 1.1, 3], [24, 48, 2.3, 3], [90, 44, .7, 4], [8, 62, 3, 5], [70, 36, 1.8, 3], [40, 20, 2.7, 3], [94, 60, .4, 3], [55, 52, 3.4, 3], [18, 18, 1.5, 3], [76, 56, 2.1, 5], [32, 36, 3.8, 3]];
    main.innerHTML = (fotos.length ? '<section class="px-h"><div class="px-st"></div><div class="px-sh"></div>' + (logo ? '<img class="px-ld" src="' + hEsc(logo) + '" alt="">' : '') +
      '<div class="px-sp">' + chispas.map(function (c) { return '<i style="left:' + c[0] + '%;top:' + c[1] + '%;animation-delay:' + c[2] + 's;width:' + c[3] + 'px;height:' + c[3] + 'px"></i>'; }).join('') + '</div>' +
      '<div class="px-br">' + (logo ? '<img src="' + hEsc(logo) + '" alt="">' : '') + '<p class="px-w">' + hEsc(P.nombre || '') + '</p></div>' +
      '<div class="px-cp">' + (P.frase ? '<h1 class="px-hk">' + hEsc(P.frase) + '</h1>' : '') + (P.bajada ? '<p class="px-sb">' + hEsc(P.bajada) + '</p>' : '') +
      '<button type="button" class="px-cta">' + hEsc(P.boton || 'Ver catálogo') + '</button>' + (P.confianza ? '<p class="px-tr">' + hEsc(P.confianza) + '</p>' : '') + '</div></section>' : '') +
      '<section class="px-d" hidden></section>' +
      '<section class="px-cat" id="catalogo"><h2>' + hEsc(CT.titulo || 'Catálogo') + '</h2><div class="px-dv"><i></i></div>' + (CT.texto ? '<p>' + hEsc(CT.texto) + '</p>' : '') + '<div class="px-g"></div>' +
      '<a class="px-mas" href="' + hEsc(CT.url || '/productos/') + '">' + hEsc(CT.boton || 'Ver todo el catálogo') + '</a></section>';
    var ancla = document.querySelector('[data-store^="home-"]');
    // La portada va arriba de la cabecera fija: la cabecera aparece al bajar, como en la referencia
    var hero = main.querySelector('.px-h');
    if (hero) { var hw = document.createElement('div'); hw.className = 'px'; hw.appendChild(hero); top.parentNode.insertBefore(hw, top); }
    if (ancla) ancla.parentNode.insertBefore(main, ancla); else top.parentNode.insertBefore(main, top.nextSibling);

    if (hero) {
      var st = hero.querySelector('.px-st'), frs = [];
      var alto = function () { if (scrollY > 40) return; var v = window.visualViewport, x = Math.round((v && v.height) || innerHeight); if (x > 300) hero.style.height = Math.max(x, 540) + 'px'; };
      alto(); addEventListener('resize', alto); [300, 900, 2000, 4000].forEach(function (t) { setTimeout(alto, t); });
      hero.querySelector('.px-cta').addEventListener('click', function () { top.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); });
      fotos.forEach(function (src) {
        var f = document.createElement('div'); f.className = 'px-f'; f.style.setProperty('--im', 'url("' + src + '")');
        for (var i = 0; i < N; i++) { var s = document.createElement('div'); s.className = 'px-s'; s.style.cssText = '--i:' + i + ';--n:' + N; var e = document.createElement('i'); e.style.cssText = '--i:' + i + ';--n:' + N; s.appendChild(e); f.appendChild(s); }
        st.appendChild(f); frs.push(f);
      });
      var ya = false;
      var go = function () {
        if (ya) return; ya = true; hero.classList.add('go');
        if (reduce) { frs.forEach(function (f) { f.classList.add('on'); }); hero.classList.add('fin'); return; }
        var T = [150, 1050, 1950, 2850];
        frs.forEach(function (f, n) { setTimeout(function () { f.classList.add('on'); }, T[n]); });
        setTimeout(function () { hero.classList.add('fin'); }, 4100);
        setTimeout(function () { frs.slice(0, -1).forEach(function (f) { f.remove(); }); }, 4600);
      };
      var pend = fotos.length;
      var una = function () { if (--pend === 0) go(); };
      fotos.forEach(function (src) { var im = new Image(); im.src = src; if (im.decode) im.decode().then(una, una); else im.onload = im.onerror = una; });
      setTimeout(go, 4000);
    }

    // ---------- Destacado y catálogo ----------
    var box = main.querySelector('.px-d'), grid = main.querySelector('.px-g');
    var DS = P.destacados || {};
    var pintarGrid = function (lst) {
      grid.innerHTML = lst.map(function (p) {
        var off = p.antes && p.precio ? Math.round((1 - p.precio / p.antes) * 100) : 0;
        return '<a class="px-c' + (p.sin ? ' sin' : '') + '" href="' + hEsc(p.url) + '" data-m="' + hEsc(p.marca) + '" data-n="' + hEsc(p.nombre.toLowerCase()) + '"><div class="a"><img src="' + hEsc(p.foto) + '" alt="' + hEsc(p.nombre) + '" loading="lazy">' +
          (off > 0 && !p.sin ? '<span class="off">−' + off + ' %</span>' : '') + '</div><div class="t">' + (p.marca ? '<small>' + hEsc(p.marca) + '</small>' : '') + '<h3>' + hEsc(p.nombre) + '</h3>' +
          (p.sin ? '<div class="pp" style="color:var(--soft)">Sin stock</div>' : precioHtml(p)) + '<span class="bt">' + hEsc(p.sin ? 'Ver' : (CT.botonTarjeta || 'Comprar')) + '</span></div></a>';
      }).join('') + '<div class="px-vac" hidden>No hay perfumes con esa búsqueda.</div>';
    };
    var filtroM = '', filtroQ = '';
    var filtrar = function () {
      var vis = 0;
      [].forEach.call(grid.querySelectorAll('.px-c'), function (c) {
        var ok = (!filtroM || c.getAttribute('data-m') === filtroM) && (!filtroQ || (c.getAttribute('data-n') + ' ' + c.getAttribute('data-m').toLowerCase()).indexOf(filtroQ) > -1);
        c.classList.toggle('oc', !ok); if (ok) vis++;
      });
      var v = grid.querySelector('.px-vac'); if (v) v.hidden = vis > 0;
    };
    // En la home las marcas y el buscador filtran el catálogo en el lugar (Enter busca en toda la tienda)
    [].forEach.call(top.querySelectorAll('.px-tabs a'), function (a) {
      a.addEventListener('click', function (e) {
        var m = a.getAttribute('data-m');
        if (m && !grid.querySelector('.px-c[data-m="' + m.replace(/"/g, '') + '"]')) return; // sin productos reconocidos: va a la categoría
        e.preventDefault(); filtroM = m;
        [].forEach.call(top.querySelectorAll('.px-tabs a'), function (x) { x.classList.toggle('on', x === a); });
        filtrar();
        var y = main.querySelector('.px-cat').getBoundingClientRect().top + scrollY - top.offsetHeight - 6;
        if (scrollY > y || Math.abs(scrollY - y) > 40) scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
      });
    });
    var qi = top.querySelector('.px-q input');
    qi.addEventListener('input', function () { filtroQ = qi.value.trim().toLowerCase(); filtrar(); });

    traer(CT.url || '/productos/', tope).then(function (lst) {
      if (!lst.length) return;
      pintarGrid(lst);
      var dl = (DS.url ? null : lst.filter(function (p) { return !p.sin; }).slice(0, DS.cantidad || 6));
      return (dl ? Promise.resolve(dl) : traer(DS.url, DS.cantidad || 6).then(function (x) { return x.filter(function (p) { return !p.sin; }); })).then(function (dst) {
        if (!dst.length) return;
        box.hidden = false;
        var di = 0, dT = null;
        var pintar = function (anim) {
          var p = dst[(di % dst.length + dst.length) % dst.length];
          box.innerHTML = '<div class="px-di"><div class="px-da"><a class="a" href="' + hEsc(p.url) + '"><img src="' + hEsc(p.foto) + '" alt="' + hEsc(p.nombre) + '"></a><span class="px-tag">' + hEsc(DS.etiqueta || 'Destacado') + '</span>' +
            (dst.length > 1 ? '<button type="button" class="px-ar p" data-d="-1" aria-label="Anterior">‹</button><button type="button" class="px-ar n" data-d="1" aria-label="Siguiente">›</button>' : '') + '</div>' +
            '<div class="px-tx"><h2 class="px-nm">' + hEsc(p.nombre) + '</h2>' + (p.marca ? '<div class="px-mr"><b>' + hEsc(p.marca) + '</b></div>' : '') + precioHtml(p, 'd') +
            '<a class="px-ad" href="' + hEsc(p.url) + '">' + hEsc(DS.boton || 'Ver el perfume') + '</a></div></div>';
          if (anim) { box.classList.add('entra'); setTimeout(function () { box.classList.remove('entra'); }, 1100); }
        };
        var ir = function (dir) {
          box.setAttribute('data-dir', dir);
          if (reduce) { di += dir; pintar(); return; }
          if (box.classList.contains('sal')) return;
          box.classList.add('sal');
          setTimeout(function () { di += dir; box.classList.remove('sal'); pintar(true); }, 260);
        };
        var reloj = function () { clearTimeout(dT); if (reduce || dst.length < 2) return; dT = setTimeout(function () { if (!document.hidden) ir(1); reloj(); }, 5000); };
        box.addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (b) { ir(+b.getAttribute('data-d')); reloj(); } });
        pintar(); reloj();
      });
    });
  }

  function arrancar() {
    // Secciones de la plantilla que el cliente no quiere ver (ej: el newsletter de la home)
    if (NEVUX.ocultar && NEVUX.ocultar.length) hCss('nvx-ocultar-css', NEVUX.ocultar.join(',') + '{display:none!important}');
    detectarMarca();
    initPie();
    initCabecera();
    initCabeceraDestino();
    initPieDestino();
    initBarra();
    initVentas();
    initHome();
    initFabrica();
    initPerfumeria();
    initDestino();
    initHomePro();
    initTarjetas();
    initAlternar();
    initCarrito();
    init();
    initCmpAnim();
    initPremium();
    initEfecto3D();
    initCredito();
    initBloques();
    initDescripcion();
    setTimeout(initLlegaA, 800);
    setTimeout(initArmado, 800);
    // Las tarjetas que la plantilla carga después (carruseles, scroll infinito) también se completan
    if (NEVUX.tarjetas && 'MutationObserver' in window) {
      var t;
      new MutationObserver(function () { clearTimeout(t); t = setTimeout(initTarjetas, 300); })
        .observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar);
  else arrancar();
})();

;
/* Nevux · estilo "calle" (vista previa). Inicio y ficha con la estructura y el movimiento pedidos por el cliente
   como referencia, escrito desde cero. Lee window.NEVUX_CFG.calle. Productos y precios salen de la propia tienda. */
(function () {
  var CFG = window.NEVUX_CFG || {}, C = CFG.calle;
  if (!C || window.__nvxCalle) return; window.__nvxCalle = 1;
  var LS = window.LS || {}, TPL = LS.template || (document.body.className.match(/template-(\w+)/) || [])[1];
  var AC = C.acento || '#c8a27c', ACS = C.acentoSuave || '#ecdcc9', NG = '#0d0d0d';
  var TR = CFG.transferencia || 0, CU = C.cuotas || 6, EG = CFG.envioGratisDesde || 0;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var $m = function (n) { return '$' + Math.round(n).toLocaleString('es-AR'); };
  var css = function (id, t) { if (document.getElementById(id)) return; var s = document.createElement('style'); s.id = id; s.textContent = t; document.head.appendChild(s); };
  var EASE = 'cubic-bezier(.2,.7,.2,1)';
  var IC = {
    flecha: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    camion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    tarjeta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/></svg>',
    flechas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h14l-3-3M20 16H6l3 3"/></svg>',
    cambio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5"/></svg>',
    escudo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
    regla: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/></svg>',
    ig: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>'
  };

  // Fuentes: títulos en Archivo negra itálica, texto en Inter
  if (!document.getElementById('cl-fuentes')) {
    var lk = document.createElement('link'); lk.id = 'cl-fuentes'; lk.rel = 'stylesheet';
    lk.href = 'https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,600;0,800;1,800;1,900&family=Inter:wght@400;500;600;700&display=swap';
    document.head.appendChild(lk);
  }
  var TIT = 'Archivo,Inter,system-ui,sans-serif', TXT = 'Inter,system-ui,sans-serif';

  // Aparecer al bajar (una vez). Los hijos con --i entran escalonados.
  var io = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('cl-on'); io.unobserve(e.target); if (e.target._cl) e.target._cl(); } });
  }, { threshold: .15, rootMargin: '0px 0px -8% 0px' }) : null;
  var revelar = function (root) {
    [].forEach.call(root.querySelectorAll('.cl-rv:not(.cl-ob)'), function (el) { el.classList.add('cl-ob'); if (io) io.observe(el); else { el.classList.add('cl-on'); if (el._cl) el._cl(); } });
  };

  css('cl-base',
    'body.cl{--cl-a:' + AC + ';--cl-as:' + ACS + ';--cl-n:' + NG + '}' +
    '.cl-w{font-family:' + TXT + ';color:#111;background:#fff;overflow-x:clip}.cl-w *{box-sizing:border-box}.cl-w a{text-decoration:none!important}' +
    '.cl-t{font-family:' + TIT + ';font-style:italic;font-weight:900;text-transform:uppercase;letter-spacing:-.025em;line-height:.92;margin:0}' +
    '.cl-eb{font:600 10px/1.2 ' + TXT + ';letter-spacing:.22em;text-transform:uppercase;color:#777;margin:0 0 6px}' +
    '.cl-rv{opacity:0;transform:translateY(26px);transition:opacity .7s ' + EASE + ',transform .9s ' + EASE + ';transition-delay:calc(var(--i,0)*90ms)}' +
    '.cl-rv.cl-on{opacity:1;transform:none}' +
    // Marquesina
    '.cl-mq{background:#000;color:#fff;height:30px;overflow:hidden;display:flex;align-items:center;white-space:nowrap;position:relative;z-index:5}' +
    '.cl-mq>div{display:flex;flex:none;animation:clMq 60s linear infinite}.cl-mq span{font:700 10.5px/1 ' + TXT + ';letter-spacing:.12em;text-transform:uppercase;padding:0 18px}' +
    '.cl-mq span i{display:inline-block;width:5px;height:5px;border-radius:50%;background:var(--cl-a);margin-left:36px;vertical-align:middle}' +
    '@keyframes clMq{to{transform:translateX(-50%)}}' +
    // Botones
    '.cl-bt{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:999px;padding:13px 20px;font:700 10.5px/1 ' + TXT + ';letter-spacing:.16em;text-transform:uppercase;transition:transform .3s ' + EASE + ',background .3s}' +
    '.cl-bt:active{transform:scale(.96)}.cl-bt.b{background:#fff;color:#111!important}.cl-bt.o{border:1.5px solid rgba(255,255,255,.75);color:#fff!important}.cl-bt.n{background:#111;color:#fff!important}' +
    '.cl-ln{font:700 10.5px/1 ' + TXT + ';letter-spacing:.16em;text-transform:uppercase;color:#111!important;border-bottom:2px solid currentColor;padding-bottom:5px;white-space:nowrap}'
  );
  document.body.classList.add('cl');

  // Marquesina arriba de la cabecera, en todas las páginas
  var hdr = document.querySelector('[data-store="head"]');
  if (C.marquesina && C.marquesina.length && hdr && !document.querySelector('.cl-mq')) {
    var one = C.marquesina.map(function (t) { return '<span>' + esc(t) + '<i></i></span>'; }).join('');
    hdr.insertAdjacentHTML('afterbegin', '<div class="cl-mq"><div>' + one + one + one + one + '</div></div>');
    if (C.marquesinaFondo) css('cl-mq-color', '.cl-mq,.cl-gl{background:' + C.marquesinaFondo + '!important}.cl-mq{color:#fff!important}.cl-mq span i{background:#fff!important}');
  }
  var altoHdr = function () { return hdr ? hdr.getBoundingClientRect().height : 0; };

  // ---------- Productos reales desde una página de categoría ----------
  var num = function (s) { return parseFloat(String(s || '').replace(/[^\d,]/g, '').replace(',', '.')) || 0; };
  // sel: leer solo dentro de esa sección de la página (ej. los destacados que la tienda marca en Tiendanube)
  var leer = function (url, cant, sel) {
    return fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var d = new DOMParser().parseFromString(t, 'text/html'), z = sel ? d.querySelector(sel) : d;
      var vistos = {};
      return [].slice.call(z ? z.querySelectorAll('.js-item-product') : []).filter(function (c) { var id = c.getAttribute('data-product-id') || ''; if (id && vistos[id]) return false; vistos[id] = 1; return true; }).map(function (c) {
        var a = c.querySelector('a[href*="/productos/"]'), nm = c.querySelector('.js-item-name');
        var vs = [], dvE = c.hasAttribute('data-variants') ? c : c.querySelector('[data-variants]'); try { vs = JSON.parse(dvE ? dvE.getAttribute('data-variants') : '[]'); } catch (e) {}
        var v0 = vs[0] || {}, im = c.querySelector('img'), ss = im && (im.getAttribute('data-srcset') || im.getAttribute('srcset') || '');
        var foto = v0.image_url || (im ? (ss ? ss.split(',').pop().trim().split(' ')[0] : im.getAttribute('data-src') || im.getAttribute('src')) : '');
        var fotos = []; [].forEach.call(c.querySelectorAll('img'), function (i) { var s2 = i.getAttribute('data-srcset') || i.getAttribute('srcset'); var u = s2 ? s2.split(',').pop().trim().split(' ')[0] : i.getAttribute('data-src'); if (u && fotos.indexOf(u) < 0) fotos.push(u); });
        var precio = v0.price_number || num((c.querySelector('.js-price-display') || {}).textContent);
        var ops = [[], [], []];
        vs.forEach(function (v) { [0, 1, 2].forEach(function (j) { var x = v['option' + j]; if (x && ops[j].indexOf(x) < 0) ops[j].push(x); }); });
        var esT = function (L) { return L.length && L.every(function (x) { return /^(talle|[uú]nico|t\.?\s?u|[xs]?[sml]|x{0,3}l|\d{1,2}(\s*al\s*\d+)?)\b/i.test(String(x).trim()); }); };
        var jt = esT(ops[0]) ? 0 : esT(ops[1]) ? 1 : esT(ops[2]) ? 2 : -1, jc = [0, 1, 2].filter(function (j) { return j !== jt && ops[j].length; })[0];
        var talles = jt < 0 ? [] : ops[jt], colores = jc == null ? [] : ops[jc].filter(function (x) { return !/^[uú]nico$/i.test(x); });
        var dispo = {}; vs.forEach(function (v) { if (v.available && jt >= 0) dispo[v['option' + jt]] = 1; });
        return {
          url: a ? a.getAttribute('href') : '#', nombre: nm ? nm.textContent.trim() : '', precio: precio, antes: v0.compare_at_price_number || 0,
          foto: String(foto || '').replace(/^\/\//, 'https://'), fotos: fotos.map(function (u) { return u.replace(/^\/\//, 'https://'); }),
          talles: talles, dispo: dispo, colores: colores
        };
      }).filter(function (p) { return p.nombre && p.precio; }).slice(0, cant || 8);
    });
  };
  var trf = function (p) { return Math.floor(p * (1 - TR / 100)); };
  // calle.cajas: precio en dos cuadros (transferencia y cuotas con las tarjetas), con el color de calle.cajasColor
  var CJ = C.cajas, CJC = C.cajasColor || '#b3121b';
  var LG = {
    VISA: '<svg viewBox="0 0 60 20"><text x="30" y="15.5" text-anchor="middle" font-family="Arial Black,Arial" font-style="italic" font-weight="900" font-size="15" fill="#1a1f71">VISA</text></svg>',
    MASTER: '<svg viewBox="0 0 34 20"><circle cx="12" cy="10" r="8.5" fill="#eb001b"/><circle cx="22" cy="10" r="8.5" fill="#f79e1b"/><path d="M17 3.2a8.5 8.5 0 0 1 0 13.6 8.5 8.5 0 0 1 0-13.6z" fill="#ff5f00"/></svg>',
    AMEX: '<svg viewBox="0 0 44 20"><rect width="44" height="20" rx="3" fill="#2e77bc"/><text x="22" y="14" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="10" fill="#fff" letter-spacing=".5">AMEX</text></svg>',
    NARANJA: '<svg viewBox="0 0 64 20"><circle cx="9" cy="10" r="7.5" fill="#fe5000"/><path d="M9 2.5c2 1 3 3 3 4" stroke="#3a9b35" stroke-width="2" fill="none"/><text x="38" y="14" text-anchor="middle" font-family="Arial" font-weight="800" font-size="11" fill="#fe5000">naranja</text></svg>'
  };
  var MPG = (CFG.mediosDePago || []).filter(function (k) { return LG[k]; }).map(function (k) { return '<i>' + LG[k] + '</i>'; }).join('');
  var IC_TR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/></svg>';
  var cajas = function (p) {
    return (TR ? '<div class="cj tr"><span class="ic">' + IC_TR + '</span><div><small>Transferencia · ' + TR + '% OFF</small><b>' + $m(trf(p.precio)) + '</b><s>' + $m(p.precio) + '</s></div></div>' : '') +
      '<div class="cj cu2"><div class="r"><span class="ic">' + IC.tarjeta + '</span><div><small>' + CU + ' cuotas sin interés</small><b>' + $m(p.precio / CU) + '</b></div></div>' + (MPG ? '<div class="lg">' + MPG + '</div>' : '') + '</div>';
  };
  var tarjeta = function (p, i) {
    var off = p.antes > p.precio ? Math.round((1 - p.precio / p.antes) * 100) : 0;
    if (CJ) return '<a class="cl-pc cl-cj cl-rv" style="--i:' + (i % 2) + '" href="' + esc(p.url) + '"><div class="f"><img src="' + esc(p.foto) + '" alt="' + esc(p.nombre) + '" loading="lazy">' +
      (off ? '<span class="bg">' + off + '% OFF</span>' : '') + '</div><div class="nm">' + esc(p.nombre) + '</div>' + cajas(p) +
      '<span class="cl-bt n vp">Ver producto ' + IC.flecha + '</span></a>';
    return '<a class="cl-pc cl-rv" style="--i:' + (i % 2) + '" href="' + esc(p.url) + '"><div class="f"><img src="' + esc(p.foto) + '" alt="' + esc(p.nombre) + '" loading="lazy">' +
      (off ? '<span class="bg">' + off + '% OFF</span>' : '') + '</div><div class="nm">' + esc(p.nombre) + '</div>' +
      (TR ? '<div class="pr">' + $m(trf(p.precio)) + '</div><div class="ct">Con transferencia</div><div class="tj">' + $m(p.precio) + ' con tarjeta</div>' : '<div class="pr">' + $m(p.precio) + '</div>') +
      '<div class="cu">' + IC.tarjeta + '<span>' + CU + ' cuotas sin interés<br>de ' + $m(p.precio / CU) + '</span></div>' +
      '<span class="cl-bt n vp">Ver producto ' + IC.flecha + '</span></a>';
  };
  css('cl-pc',
    '.cl-pc{display:flex;flex-direction:column;background:#fff;border:1px solid #ececec;border-radius:16px;padding:6px 6px 10px;color:#111!important}' +
    '.cl-pc .f{position:relative;aspect-ratio:3/4;border-radius:12px;overflow:hidden;background:#f1efec}.cl-pc img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.2s ' + EASE + '}' +
    '.cl-pc:hover img{transform:scale(1.05)}' +
    '.cl-pc .bg{position:absolute;left:8px;top:8px;background:#111;color:#fff;border-radius:999px;padding:5px 9px;font:700 9.5px/1 ' + TXT + ';letter-spacing:.06em}' +
    '.cl-pc .nm{margin:11px 6px 6px;font:700 11px/1.3 ' + TXT + ';letter-spacing:.08em;text-transform:uppercase;min-height:29px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
    '.cl-pc .pr{margin:0 6px;font:italic 900 21px/1 ' + TIT + ';letter-spacing:-.02em}' +
    '.cl-pc .ct{margin:4px 6px 0;font:700 9px/1.2 ' + TXT + ';letter-spacing:.14em;text-transform:uppercase}' +
    '.cl-pc .tj{margin:4px 6px 0;font:400 11px/1.2 ' + TXT + ';color:#888}' +
    '.cl-pc .cu{display:flex;gap:7px;align-items:center;margin:10px 6px 12px;background:var(--cl-as);border-radius:8px;padding:8px 9px;font:600 10px/1.25 ' + TXT + '}' +
    '.cl-pc .cu svg{width:15px;height:15px;flex:none}' +
    '.cl-pc .vp{margin:auto 6px 0;padding:12px 10px;font-size:9.5px}' +
    '.cl-cj .cj{margin:0 4px 7px;border-radius:12px;padding:9px 9px}.cl-cj .cj .ic{width:28px;height:28px;flex:none;border-radius:8px;display:grid;place-items:center}.cl-cj .cj .ic svg{width:16px;height:16px}' +
    '.cl-cj .cj small{display:block;font:700 8.5px/1.2 ' + TXT + ';letter-spacing:.1em;text-transform:uppercase}.cl-cj .cj b{display:block;font:italic 900 18px/1.05 ' + TIT + ';letter-spacing:-.02em;margin-top:3px}' +
    '.cl-cj .tr{display:flex;gap:8px;align-items:center;background:#fff;border:1.5px solid ' + CJC + ';color:#111}.cl-cj .tr .ic{background:' + CJC + '1a;color:' + CJC + '}.cl-cj .tr small{color:' + CJC + '}.cl-cj .tr s{display:block;font:400 10px/1.2 ' + TXT + ';color:#888;margin-top:2px}' +
    '.cl-cj .cu2{background:' + CJC + ';color:#fff}.cl-cj .cu2 .r{display:flex;gap:8px;align-items:center}.cl-cj .cu2 .ic{background:rgba(255,255,255,.16);color:#fff}.cl-cj .cu2 small{color:rgba(255,255,255,.9)}.cl-cj .cu2 b{color:#fff}' +
    '.cl-cj .lg{display:flex;flex-wrap:wrap;gap:4px;margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,.22)}.cl-cj .lg i{background:#fff;border-radius:5px;height:20px;padding:3px 5px;display:flex;align-items:center}.cl-cj .lg svg{height:13px;width:auto;display:block}' +
    '.cl-cj .nm{margin-bottom:8px}' +
    // foto más grande y cuadros más compactos (pedido de la clienta 19/12)
    '.cl-pc.cl-cj{padding:4px 4px 8px}.cl-cj .f{aspect-ratio:2/3}.cl-cj .nm{margin:9px 5px 7px}' +
    '.cl-cj .cj{margin:0 2px 5px;padding:6px 7px;border-radius:10px}.cl-cj .cj .ic{width:22px;height:22px;border-radius:6px}.cl-cj .cj .ic svg{width:13px;height:13px}' +
    '.cl-cj .cj small{font-size:7.5px;letter-spacing:.06em}.cl-cj .cj b{font-size:15px;margin-top:2px}.cl-cj .tr s{font-size:9px;margin-top:1px}' +
    '.cl-cj .lg{flex-wrap:nowrap;gap:3px;margin-top:6px;padding-top:6px}.cl-cj .lg i{height:16px;padding:2px 3px;border-radius:4px;flex:1;justify-content:center;min-width:0}.cl-cj .lg svg{height:10px;max-width:100%}' +
    '.cl-cj .vp{margin:2px 2px 0;padding:11px 8px}' +
    '.cl-hs{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 12px 6px;scrollbar-width:none}.cl-hs::-webkit-scrollbar{display:none}.cl-hs .cl-pc{flex:0 0 46%;scroll-snap-align:start}'
  );

  // ---------- Evento navideño (config.calle.navidad, solo entre desde y hasta) ----------
  var NV = C.navidad, ahora = Date.now();
  if (NV && (NV.desde && ahora < Date.parse(NV.desde) || NV.hasta && ahora > Date.parse(NV.hasta))) NV = null;
  var FIN = NV && NV.fin ? Date.parse(NV.fin) : 0;
  var resta = function () { var d = Math.max(0, FIN - Date.now()), s = Math.floor(d / 1000); return { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 }; };
  var dos = function (n) { return (n < 10 ? '0' : '') + n; };
  // Nieve fina: copos blancos y algunos destellos dorados, sobre un canvas que no tapa los clics
  var nieve = function (cont, cant) {
    if (reduce || !cont) return;
    var cv = document.createElement('canvas'); cv.className = 'cl-nieve'; cont.appendChild(cv);
    var cx = cv.getContext('2d'), W, Hh, dpr = Math.min(2, devicePixelRatio || 1), P = [], vis = true;
    var med = function () { W = cont.clientWidth; Hh = cont.clientHeight; cv.width = W * dpr; cv.height = Hh * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    med(); addEventListener('resize', med);
    for (var i = 0; i < cant; i++) P.push({ x: Math.random() * W, y: Math.random() * Hh, r: .6 + Math.random() * 2, v: .25 + Math.random() * .7, o: Math.random() * 6.28, a: .35 + Math.random() * .6, oro: Math.random() < .22 });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }).observe(cont);
    (function loop(t) {
      requestAnimationFrame(loop); if (!vis) return;
      cx.clearRect(0, 0, W, Hh);
      P.forEach(function (p) {
        p.y += p.v; p.x += Math.sin(t / 1400 + p.o) * .35; if (p.y > Hh + 4) { p.y = -4; p.x = Math.random() * W; }
        var tw = p.oro ? .55 + .45 * Math.sin(t / 380 + p.o * 3) : 1;
        cx.globalAlpha = p.a * tw; cx.fillStyle = p.oro ? '#f3dcb4' : '#fff';
        cx.beginPath(); cx.arc(p.x, p.y, p.oro ? p.r * .8 : p.r, 0, 6.283); cx.fill();
        if (p.oro && tw > .9) { cx.globalAlpha = .35 * tw; cx.fillRect(p.x - p.r * 2.2, p.y - .4, p.r * 4.4, .8); cx.fillRect(p.x - .4, p.y - p.r * 2.2, .8, p.r * 4.4); }
      });
    })(0);
  };
  if (NV) {
    css('cl-nv-base',
      '.cl-nieve{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}' +
      // Guirnalda de luces finas debajo de la marquesina
      '.cl-gl{position:relative;height:16px;background:#000;overflow:hidden;display:flex;justify-content:space-around;align-items:flex-start;z-index:5}' +
      '.cl-gl:before{content:"";position:absolute;left:-2%;right:-2%;top:-9px;height:14px;border-bottom:1px solid rgba(255,255,255,.28);border-radius:0 0 50% 50%/0 0 100% 100%}' +
      '.cl-gl i{position:relative;top:4px;width:5px;height:8px;border-radius:50% 50% 45% 45%;background:var(--c);box-shadow:0 0 6px 1px var(--c);animation:clLuz 1.8s ease-in-out infinite;animation-delay:var(--d)}' +
      '.cl-gl i:before{content:"";position:absolute;top:-2px;left:1px;width:3px;height:3px;background:#555;border-radius:1px}' +
      '@keyframes clLuz{50%{opacity:.25;box-shadow:none}}' +
      // Sello en la ficha
      '.cl-sello{display:inline-flex;align-items:center;gap:8px;background:#111;color:#fff;border-radius:999px;padding:7px 12px 7px 9px;font:600 11px/1 ' + TXT + ';margin:0 0 12px}' +
      '.cl-sello b{font-weight:800;color:var(--cl-a)}.cl-sello svg{width:14px;height:14px;color:var(--cl-a);animation:clGiro 6s linear infinite}@keyframes clGiro{to{transform:rotate(360deg)}}'
    );
    var mq = document.querySelector('.cl-mq');
    if (mq && !document.querySelector('.cl-gl')) {
      var cols = ['#f3dcb4', AC, '#fff6e6', '#e7b86a'], gl = '';
      for (var gi = 0; gi < 22; gi++) gl += '<i style="--c:' + cols[gi % 4] + ';--d:' + (gi % 5 * .35) + 's"></i>';
      mq.insertAdjacentHTML('afterend', '<div class="cl-gl">' + gl + '</div>');
    }
  }
  var ESTRELLA = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/><circle cx="19" cy="4" r="1.3"/><circle cx="5" cy="19" r="1"/></svg>';

  if (TPL === 'home') home();
  if (TPL === 'product') ficha();

  // ======================= INICIO =======================
  function home() {
    var H = C.home || {};
    if (H.portada && H.portada.tituloChico) css('cl-hero-chico', '.cl-hero h1{font-size:clamp(30px,8.6vw,74px)!important}');
    css('cl-home',
      '[data-store^="home-"]{display:none!important}' +
      // Portada
      '.cl-hero{position:relative;height:calc(100svh - var(--cl-hh,120px));min-height:520px;overflow:hidden;background:#000;color:#fff;display:flex;flex-direction:column;justify-content:flex-end;padding:0 16px 30px}' +
      '.cl-hero video,.cl-hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.12);transition:transform 2.6s cubic-bezier(.2,.8,.2,1)}' +
      '.cl-hero.cl-in video{transform:scale(1)}' +
      '.cl-hero>img.hf{opacity:0;transform:scale(1.14);transition:opacity 1.2s ease,transform 6s linear}.cl-hero>img.hf.on{opacity:1;transform:scale(1)}' +
      '.cl-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 35%,rgba(0,0,0,.35) 60%,rgba(0,0,0,.82))}' +
      '.cl-hero>div{position:relative;z-index:2}' +
      '.cl-hero .cl-eb{color:rgba(255,255,255,.85);opacity:0;transform:translateY(10px);transition:all .8s ' + EASE + ' .2s}' +
      '.cl-hero h1{font-size:clamp(44px,12.6vw,110px);color:#fff}.cl-hero h1 .l{display:block;overflow:hidden;padding:.02em .06em .04em 0;margin-bottom:-.06em}' +
      '.cl-hero h1 .l>span{display:block;transform:translateY(110%) skewY(6deg);transition:transform 1.1s cubic-bezier(.16,1,.3,1)}' +
      '.cl-hero h1 .l:nth-child(2)>span{transition-delay:.12s}.cl-hero h1 .l:nth-child(3)>span{transition-delay:.24s}' +
      '.cl-hero p{margin:14px 0 20px;max-width:330px;font:400 13px/1.5 ' + TXT + ';color:rgba(255,255,255,.88);opacity:0;transform:translateY(12px);transition:all .8s ' + EASE + ' .55s}' +
      '.cl-hero .bts{display:flex;gap:10px;opacity:0;transform:translateY(14px);transition:all .8s ' + EASE + ' .7s}' +
      '.cl-hero.cl-in .cl-eb,.cl-hero.cl-in p,.cl-hero.cl-in .bts{opacity:1;transform:none}.cl-hero.cl-in h1 .l>span{transform:none}' +
      // Beneficios
      '.cl-fo{background:#000;color:#fff;padding:6px 12px 30px;text-align:center}.cl-fo .cl-eb{color:#c8a27c}.cl-fo h2.cl-t{color:#fff;margin:0 0 14px}' +
      '.cl-fo .ft{display:block;position:relative;border-radius:20px;overflow:hidden;background:#1a1a1a}' +
      '.cl-fo .tr{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;aspect-ratio:3/4}.cl-fo .tr::-webkit-scrollbar{display:none}' +
      '.cl-fo .tr img{flex:0 0 100%;width:100%;height:100%;object-fit:cover;scroll-snap-align:center;display:block}' +
      '.cl-fo .pt{position:absolute;left:0;right:0;bottom:12px;display:flex;justify-content:center;gap:6px}.cl-fo .pt i{width:7px;height:7px;border-radius:9px;background:rgba(255,255,255,.55);transition:width .3s,background .3s}.cl-fo .pt i.on{width:22px;background:#fff}' +
      '.cl-fo .if{padding:16px 4px 0}.cl-fo .nm{font:800 15px/1.2 ' + TXT + ';letter-spacing:.06em;text-transform:uppercase;color:#fff}' +
      '.cl-fo .pr{font:italic 900 30px/1.1 ' + TIT + ';margin:8px 0 2px;color:#fff}.cl-fo .pr small{font:600 11px/1 ' + TXT + ';letter-spacing:.12em;text-transform:uppercase;color:#c8a27c;font-style:normal}' +
      '.cl-fo .ct{font:500 12.5px/1.4 ' + TXT + ';color:#bbb;margin-bottom:16px}.cl-fo .bt{width:100%;padding:17px 20px;font-size:12px;background:#fff;color:#111!important}' +
      '.cl-ben{background:#000;padding:16px 12px}.cl-ben .g{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
      '.cl-ben .c{background:#fff;border-radius:16px;padding:16px 13px 15px;min-height:118px;transform-origin:50% 80%}' +
      '.cl-ben .c.cl-rv{transform:translateY(20px) scale(.94)}.cl-ben .c.cl-rv.cl-on{transform:none}' +
      '.cl-ben .ic{width:34px;height:34px;border-radius:50%;background:var(--cl-as);color:#111;display:flex;align-items:center;justify-content:center;margin-bottom:14px}.cl-ben .ic svg{width:17px;height:17px}' +
      '.cl-ben b{display:block;font:800 11.5px/1.2 ' + TXT + ';letter-spacing:.04em;text-transform:uppercase}.cl-ben small{display:block;margin-top:5px;font:400 10.5px/1.35 ' + TXT + ';color:#777}' +
      // Encontrá lo tuyo (tarjeta fija mientras bajás)
      '.cl-enc{position:relative;padding:0 12px}.cl-enc .st{position:sticky;top:calc(var(--cl-hh,120px) + 10px);height:calc(100svh - var(--cl-hh,120px) - 20px);max-height:720px;border-radius:18px;overflow:hidden;background:#0b0b0b;color:#fff}' +
      '.cl-enc .bgs img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.1);transition:opacity .8s ease,transform 1.6s cubic-bezier(.2,.8,.2,1)}' +
      '.cl-enc .bgs img.on{opacity:1;transform:scale(1)}' +
      '.cl-enc .st:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.45),rgba(0,0,0,0) 26%,rgba(0,0,0,0) 46%,rgba(0,0,0,.78));pointer-events:none}' +
      '.cl-enc .top{position:absolute;left:16px;right:14px;top:16px;z-index:2;display:flex;justify-content:space-between}' +
      '.cl-enc .top .cl-eb{color:#fff;margin:0}.cl-enc .ix{display:flex;flex-direction:column;gap:9px;border-left:1px solid rgba(255,255,255,.25);padding-left:10px}' +
      '.cl-enc .ix span{font:700 9.5px/1 ' + TXT + ';color:rgba(255,255,255,.35);transition:color .4s,transform .4s ' + EASE + '}.cl-enc .ix span.on{color:#fff;transform:translateX(-3px)}' +
      '.cl-enc .bot{position:absolute;left:16px;right:16px;bottom:18px;z-index:2}' +
      '.cl-enc .ls a{display:block;border-top:1px solid rgba(255,255,255,.22);padding:7px 0 5px;font:italic 900 clamp(22px,6.6vw,34px)/1 ' + TIT + ';letter-spacing:-.02em;text-transform:uppercase;color:rgba(255,255,255,.32)!important;transition:color .45s,transform .5s ' + EASE + '}' +
      '.cl-enc .ls a.on{color:#fff!important;transform:translateX(6px)}.cl-enc .ls a:last-child{border-bottom:1px solid rgba(255,255,255,.22)}' +
      '.cl-enc .cl-bt{margin-top:16px;min-width:140px}.cl-enc .cl-bt span{display:inline-block;transition:transform .35s ' + EASE + ',opacity .35s}.cl-enc .cl-bt.sw span{transform:translateY(-120%);opacity:0}' +
      // Encabezado de sección
      '.cl-sec{padding:46px 12px 10px}.cl-hd{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin:0 2px 18px}' +
      '.cl-hd h2{font-size:clamp(28px,8.4vw,46px)}' +
      '.cl-g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
      // Elegí tu look
      '.cl-look{padding:48px 0 12px}.cl-look .cl-hd{padding:0 14px}' +
      '.cl-look .stg{position:relative;height:118vw;max-height:560px;overflow:hidden}' +
      '.cl-look .sl{position:absolute;top:0;left:50%;width:64%;height:100%;margin-left:-32%;transition:transform .8s cubic-bezier(.65,0,.35,1),filter .8s,opacity .8s}' +
      '.cl-look .sl img{width:100%;height:100%;object-fit:cover;border-radius:16px;display:block}' +
      '.cl-look .nav{display:flex;align-items:center;justify-content:center;gap:16px;margin:16px 0 18px}' +
      '.cl-look .nav button{width:36px;height:36px;border-radius:50%;border:1.5px solid #111;background:#fff;color:#111;font:700 15px/1 ' + TXT + ';display:flex;align-items:center;justify-content:center;padding:0}' +
      '.cl-look .nav b{font:700 11px/1 ' + TXT + ';letter-spacing:.14em;min-width:56px;text-align:center}' +
      '.cl-look .cd{margin:0 12px;background:#f4f2ef;border-radius:18px;padding:18px 14px 16px}' +
      '.cl-look .cd h3{font-size:24px}.cl-look .cd .sub{font:400 12px/1.3 ' + TXT + ';color:#777;margin:5px 0 14px}' +
      '.cl-look .it{display:flex;gap:12px;background:#fff;border-radius:14px;padding:10px;animation:clIt .6s ' + EASE + '}' +
      '@keyframes clIt{from{opacity:0;transform:translateY(10px)}}' +
      '.cl-look .it img{width:64px;height:84px;object-fit:cover;border-radius:8px;flex:none}' +
      '.cl-look .it small{font:700 8.5px/1 ' + TXT + ';letter-spacing:.16em;text-transform:uppercase;color:' + shade(AC) + '}' +
      '.cl-look .it .n{font:700 12px/1.25 ' + TXT + ';text-transform:uppercase;margin:4px 0 3px}.cl-look .it .c{font:400 11px/1.2 ' + TXT + ';color:#777}' +
      '.cl-look .it .p{margin:6px 0 8px;font:400 11px/1 ' + TXT + '}.cl-look .it .p b{font:italic 900 17px/1 ' + TIT + ';margin-right:4px}' +
      '.cl-look .tl{display:flex;flex-wrap:wrap;gap:5px}.cl-look .tl span{min-width:30px;height:30px;padding:0 7px;border-radius:999px;border:1px solid #ddd;display:flex;align-items:center;justify-content:center;font:600 10.5px/1 ' + TXT + '}' +
      '.cl-look .tl span.on{background:#111;color:#fff;border-color:#111}.cl-look .tl span.x{opacity:.35;text-decoration:line-through}' +
      '.cl-look .tot{border-top:1px solid #e2ded8;margin-top:16px;padding-top:12px}.cl-look .tot b{display:block;font:italic 900 30px/1 ' + TIT + ';margin:4px 0}.cl-look .tot span{font:400 11px/1.3 ' + TXT + ';color:#777}' +
      '.cl-look .cd .cl-bt{width:100%;margin-top:14px;padding:15px}' +
      // Combo / pack
      '.cl-pk{padding:40px 12px 6px}.cl-pk .md{position:relative;border-radius:18px 18px 0 0;overflow:hidden;aspect-ratio:1/1;background:#eee}.cl-pk .md video,.cl-pk .md img{width:100%;height:100%;object-fit:cover;display:block}' +
      '.cl-pk .tag{position:absolute;left:14px;right:14px;bottom:14px;text-align:center}' +
      '.cl-pk .tag b{display:inline-block;background:#111;color:#fff;font:italic 900 clamp(34px,11vw,60px)/1 ' + TIT + ';letter-spacing:-.03em;text-transform:uppercase;padding:8px 14px 10px;transform:rotate(-2deg)}' +
      '.cl-pk .tag b em{font-style:inherit;color:var(--cl-a)}' +
      '.cl-pk .bx{background:#111;color:#fff;border-radius:0 0 18px 18px;padding:20px 16px 20px}.cl-pk .bx .cl-eb{color:rgba(255,255,255,.6)}' +
      '.cl-pk .bx h3{font-size:clamp(28px,8.6vw,44px);color:#fff}.cl-pk .bx p{margin:10px 0 16px;font:400 13px/1.55 ' + TXT + ';color:rgba(255,255,255,.75)}' +
      // Carrusel horizontal de productos
      // Opiniones
      '.cl-op{background:#0b0b0b;color:#fff;padding:48px 0 44px;margin-top:40px}.cl-op .cl-hd{padding:0 14px}.cl-op .cl-eb{color:rgba(255,255,255,.55)}.cl-op h2{color:#fff}' +
      '.cl-op .tr{display:flex;gap:10px;width:max-content;animation:clMq 60s linear infinite;padding-left:12px}' +
      '.cl-op .c{width:250px;background:#1a1a1a;border:1px solid #262626;border-radius:16px;padding:16px;flex:none}' +
      '.cl-op .c .q{display:flex;gap:10px;align-items:center;margin-bottom:12px}.cl-op .c .av{width:34px;height:34px;border-radius:50%;background:var(--cl-a);color:#111;display:flex;align-items:center;justify-content:center;font:800 13px/1 ' + TXT + ';overflow:hidden;flex:none}' +
      '.cl-op .c .av img{width:100%;height:100%;object-fit:cover}.cl-op .c b{display:block;font:700 13px/1.2 ' + TXT + '}.cl-op .c small{font:400 10.5px/1.2 ' + TXT + ';color:#8a8a8a}' +
      '.cl-op .c p{margin:0;font:400 12.5px/1.5 ' + TXT + ';color:#d7d7d7}' +
      // En movimiento
      '.cl-mv{background:#0b0b0b;color:#fff;padding:6px 0 46px}.cl-mv .hd{display:flex;align-items:center;gap:12px;padding:0 14px}.cl-mv .hd img{height:40px;width:auto}' +
      '.cl-mv h2{font-size:clamp(28px,8.6vw,46px);color:#fff;text-transform:none}.cl-mv .cl-ln{color:#fff!important;display:inline-block;margin:14px 14px 18px}' +
      '.cl-mv .tr{display:flex;gap:10px;width:max-content;animation:clMq 40s linear infinite;padding-left:12px}' +
      '.cl-mv video{width:150px;height:266px;object-fit:cover;border-radius:16px;background:#222;flex:none;display:block}' +
      // Marca gigante
      '.cl-wa{padding:30px 12px 34px;background:#0b0b0b}.cl-wa .cj{position:relative;border-radius:22px;overflow:hidden;background:radial-gradient(120% 90% at 50% 0%,#24553b,#123222 60%,#0c2417);box-shadow:0 0 0 1.5px #d9b779 inset,0 20px 50px -20px rgba(0,0,0,.7)}' +
      '.cl-wa .rb{position:absolute;inset:0;pointer-events:none}.cl-wa .rb:before{content:"";position:absolute;top:0;bottom:0;left:50%;width:16px;margin-left:-8px;background:linear-gradient(90deg,#7a1f1f,#b23a3a 50%,#7a1f1f);opacity:.92}' +
      '.cl-wa .in{position:relative;z-index:3;padding:34px 20px 30px;text-align:center}.cl-wa .in:before{content:"";position:absolute;inset:18px 14px;border-radius:16px;background:rgba(10,24,16,.78);z-index:-1}' +
      '.cl-wa .cl-eb{color:#f3dcb4;justify-content:center}.cl-wa h2{color:#fff;font-size:clamp(32px,10vw,54px);margin-top:8px}.cl-wa p{margin:12px auto 20px;max-width:320px;font:400 14px/1.55 ' + TXT + ';color:rgba(255,255,255,.88)}' +
      '.cl-wa .go{display:flex;align-items:center;justify-content:center;gap:10px;min-height:58px;border-radius:999px;background:#25d366;color:#0b2d17!important;font:800 14px/1 ' + TXT + ';letter-spacing:.06em;text-transform:uppercase;text-decoration:none!important;box-shadow:0 10px 26px -8px rgba(37,211,102,.7);animation:clWa 2.4s ease-in-out infinite}' +
      '.cl-wa .go svg{width:24px;height:24px}@keyframes clWa{0%,100%{transform:none}50%{transform:scale(1.03)}}.cl-wa small{display:block;margin-top:12px;font:500 11.5px/1.3 ' + TXT + ';color:rgba(255,255,255,.7)}' +
      '.cl-wm{padding:34px 8px 30px;text-align:center;background:#fff}.cl-wm b{display:block;font:italic 900 17vw/.8 ' + TIT + ';letter-spacing:-.05em;color:#111;text-transform:uppercase;white-space:nowrap}' +
      '.cl-wm b span{display:inline-block;transform:translateY(40%);opacity:0;transition:transform 1s cubic-bezier(.16,1,.3,1),opacity .8s}.cl-wm.cl-on b span{transform:none;opacity:1}'
    );
    var h = '';
    var P = H.portada || {};
    h += '<section class="cl-hero">' + (P.video ? '<video src="' + esc(P.video) + '" poster="' + esc(P.poster || '') + '" autoplay muted loop playsinline></video>' :
      (P.fotos || [P.foto]).map(function (u, i) { return '<img class="hf' + (i ? '' : ' on') + '" src="' + esc(u) + '" alt=""' + (i ? ' loading="lazy"' : '') + '>'; }).join('')) +
      '<div><div class="cl-eb">' + esc(P.etiqueta || '') + '</div><h1 class="cl-t">' + (P.titulo || []).map(function (l) { return '<span class="l"><span>' + esc(l) + '</span></span>'; }).join('') + '</h1>' +
      (P.texto ? '<p>' + esc(P.texto) + '</p>' : '') + '<div class="bts">' + (P.botones || []).map(function (b, i) { return '<a class="cl-bt ' + (i ? 'o' : 'b') + '" href="' + esc(b.url) + '">' + esc(b.texto) + '</a>'; }).join('') + '</div></div></section>';
    if (H.beneficios) h += '<section class="cl-ben"><div class="g">' + H.beneficios.map(function (b, i) {
      return '<div class="c cl-rv" style="--i:' + i + '"><span class="ic">' + (IC[b.icono] || IC.escudo) + '</span><b>' + esc(b.titulo) + '</b><small>' + esc(b.texto) + '</small></div>';
    }).join('') + '</div></section>';
    // home.foco: un producto solo, grande, con todas sus fotos (la malla más vendida), entre beneficios y destacados
    var FO = H.foco;
    if (FO && FO.url) h += '<section class="cl-fo"><div class="cl-eb cl-rv">' + esc(FO.etiqueta || '') + '</div><h2 class="cl-t cl-rv">' + esc(FO.titulo || '') + '</h2>' +
      '<a class="ft cl-rv" href="' + esc(FO.url) + '"><div class="tr"></div><div class="pt"></div></a><div class="if cl-rv"><div class="nm"></div><div class="pr"></div><div class="ct"></div>' +
      '<a class="cl-bt n bt" href="' + esc(FO.url) + '">' + esc(FO.boton || 'Comprar ahora') + ' ' + IC.flecha + '</a></div></section>';
    var h0 = h; h = '';
    if (NV && NV.seccion) {
      var SN = NV.seccion, moño = '<svg class="mo" viewBox="0 0 120 70"><path d="M60 38C44 14 14 8 10 22s22 20 50 16zM60 38c16-24 46-30 50-16S88 42 60 38z" style="fill:#7a1f1f"/><path d="M60 38c-8 10-16 22-26 30l10-2 4 6c4-12 8-22 12-34zm0 0c8 10 16 22 26 30l-10-2-4 6c-4-12-8-22-12-34z" style="fill:#5e1616"/><circle cx="60" cy="37" r="8" style="fill:#8e2626"/></svg>';
      h += '<section class="cl-nv"><div class="cj"><div class="in"><div class="cl-eb">' + esc(SN.etiqueta || '') + '</div><h2 class="cl-t">' + (SN.titulo || []).map(esc).join('<br>') + '</h2>' +
        (SN.texto ? '<p>' + esc(SN.texto) + '</p>' : '') + (FIN ? '<div class="cl-eb" style="margin:18px 0 8px">' + esc(SN.cuentaTexto || 'Termina en') + '</div><div class="cd"><div><b data-k="d">00</b><small>días</small></div><div><b data-k="h">00</b><small>horas</small></div><div><b data-k="m">00</b><small>min</small></div><div><b data-k="s">00</b><small>seg</small></div></div>' : '') +
        '<a class="cl-bt b" href="' + esc(SN.url || '/navidad/') + '">' + esc(SN.boton || 'Ver Navidad') + ' ' + IC.flecha + '</a></div>' +
        '</div></section>';
      // navidad.seccion.arriba: la cuenta regresiva va pegada a la portada, antes de los beneficios
      if (SN.arriba) { var iB = h0.indexOf('<section class="cl-ben"'); if (iB < 0) iB = h0.length; h0 = h0.slice(0, iB) + h + h0.slice(iB); h = ''; }
    }
    var EN = H.encontra;
    if (EN && EN.items) {
      h += '<section class="cl-enc" style="height:' + (100 + EN.items.length * 55) + 'svh"><div class="st"><div class="bgs">' + EN.items.map(function (c, i) { return '<img' + (i ? '' : ' class="on"') + ' src="' + esc(c.foto) + '" alt="">'; }).join('') + '</div>' +
        '<div class="top"><div class="cl-eb">' + esc(EN.titulo || 'Encontrá lo tuyo') + '</div><div class="ix">' + EN.items.map(function (c, i) { return '<span' + (i ? '' : ' class="on"') + '>' + (i + 1) + '</span>'; }).join('') + '</div></div>' +
        '<div class="bot"><div class="ls">' + EN.items.map(function (c, i) { return '<a href="' + esc(c.url) + '"' + (i ? '' : ' class="on"') + '>' + esc(c.nombre) + '</a>'; }).join('') + '</div>' +
        '<a class="cl-bt b vb" href="' + esc(EN.items[0].url) + '"><span>Ver ' + esc(EN.items[0].nombre.toLowerCase()) + '</span></a></div></div></section>';
    }
    var hMid = h; h = h0;
    var DS = H.destacados;
    if (DS) h += '<section class="cl-sec cl-dst"><div class="cl-hd"><div><div class="cl-eb cl-rv">' + esc(DS.etiqueta || '') + '</div><h2 class="cl-t cl-rv">' + esc(DS.titulo) + '</h2></div><a class="cl-ln cl-rv" href="' + esc(DS.url) + '">Ver todos</a></div><div class="cl-g2"></div></section>';
    var LK = H.look;
    if (LK) h += '<section class="cl-look"><div class="cl-hd"><div><div class="cl-eb cl-rv">' + esc(LK.etiqueta || '') + '</div><h2 class="cl-t cl-rv">' + esc(LK.titulo) + '</h2></div><span class="cl-ln cn cl-rv">01 / 01</span></div>' +
      '<div class="stg"></div><div class="nav"><button class="pv" aria-label="Anterior">‹</button><b class="cn">01 / 01</b><button class="nx" aria-label="Siguiente">›</button></div><div class="cd cl-rv"></div></section>';
    h += hMid;
    var DS3 = H.tercera;
    if (DS3) h += '<section class="cl-sec cl-s3" style="padding-left:0;padding-right:0"><div class="cl-hd" style="padding:0 12px"><div><div class="cl-eb cl-rv">' + esc(DS3.etiqueta || '') + '</div><h2 class="cl-t cl-rv">' + esc(DS3.titulo) + '</h2></div><a class="cl-ln cl-rv" href="' + esc(DS3.url || DS3.urls[0]) + '">Ver todo</a></div><div class="cl-hs"></div></section>';
    (H.packs || (H.pack ? [H.pack] : [])).forEach(function (PK) {
    if (PK) h += '<section class="cl-pk"><div class="md cl-rv">' + (PK.video ? '<video data-src="' + esc(PK.video) + '" poster="' + esc(PK.poster || '') + '" muted loop playsinline></video>' : '<img src="' + esc(PK.foto) + '" alt="">') +
      '<div class="tag"><b>' + PK.cartel + '</b></div></div><div class="bx cl-rv"><div class="cl-eb">' + esc(PK.etiqueta || '') + '</div><h3 class="cl-t">' + esc(PK.titulo) + '</h3><p>' + esc(PK.texto) + '</p><a class="cl-bt b" href="' + esc(PK.url) + '">' + esc(PK.boton) + ' ' + IC.flecha + '</a></div></section>';
    });
    var S2 = H.segunda;
    if (S2) h += '<section class="cl-sec cl-s2" style="padding-left:0;padding-right:0"><div class="cl-hd" style="padding:0 12px"><div><div class="cl-eb cl-rv">' + esc(S2.etiqueta || '') + '</div><h2 class="cl-t cl-rv">' + esc(S2.titulo) + '</h2></div><a class="cl-ln cl-rv" href="' + esc(S2.url) + '">Ver todo</a></div><div class="cl-hs"></div></section>';
    var OP = H.opiniones;
    if (OP && OP.items) {
      var cards = OP.items.map(function (r) {
        return '<div class="c"><div class="q"><span class="av">' + (r.foto ? '<img src="' + esc(r.foto) + '" alt="">' : esc((r.nombre || '?').charAt(0))) + '</span><div><b>' + esc(r.nombre) + '</b>' + (r.detalle ? '<small>' + esc(r.detalle) + '</small>' : '') + '</div></div><p>“' + esc(r.texto) + '”</p></div>';
      }).join('');
      h += '<section class="cl-op"><div class="cl-hd"><div><div class="cl-eb cl-rv">' + esc(OP.etiqueta || '') + '</div><h2 class="cl-t cl-rv">' + esc(OP.titulo) + '</h2></div></div><div class="tr">' + cards + cards + '</div></section>';
    }
    var MV = H.movimiento;
    if (MV && MV.videos) {
      var vids = MV.videos.map(function (v) { return '<video data-src="' + esc(v.video) + '" poster="' + esc(v.poster) + '" muted loop playsinline></video>'; }).join('');
      h += '<section class="cl-mv"><div class="hd cl-rv">' + (MV.logo ? '<img src="' + esc(MV.logo) + '" alt="">' : '') + '<h2 class="cl-t">' + esc(MV.titulo || 'en movimiento') + '</h2></div>' +
        '<a class="cl-ln" target="_blank" rel="noopener" href="' + esc(MV.instagram) + '">Ver en Instagram</a><div class="tr">' + vids + vids + '</div></section>';
    }
    var WAH = H.whatsapp;
    if (WAH && CFG.whatsapp) h += '<section class="cl-wa"><div class="cj cl-rv"><div class="rb" aria-hidden="true"></div><div class="in"><div class="cl-eb">' + esc(WAH.etiqueta || '') + '</div><h2 class="cl-t">' + esc(WAH.titulo) + '</h2>' +
      (WAH.texto ? '<p>' + esc(WAH.texto) + '</p>' : '') + '<a class="go" target="_blank" rel="noopener" href="https://wa.me/' + esc(CFG.whatsapp) + '?text=' + encodeURIComponent(WAH.mensaje || 'Hola! Tengo una consulta') + '">' +
      '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 .9c.3.2.5.2.6.4.1.1.1.7-.1 1.3z"/></svg>' +
      esc(WAH.boton || 'Escribinos por WhatsApp') + '</a>' + (WAH.nota ? '<small>' + esc(WAH.nota) + '</small>' : '') + '</div></div></section>';
    if (H.marca) h += '<section class="cl-wm cl-rv"><b>' + esc(H.marca).split('').map(function (ch, i) { return '<span style="transition-delay:' + (i * 45) + 'ms">' + (ch === ' ' ? '&nbsp;' : ch) + '</span>'; }).join('') + '</b></section>';

    if (NV) css('cl-nv-home',
      '.cl-nv{padding:14px 12px 4px;background:#000}.cl-nv .cj{position:relative;border-radius:20px;overflow:hidden;perspective:1200px;opacity:1;transform:none}' +
      '.cl-nv .in{position:relative;background:radial-gradient(120% 80% at 50% 0%,#2a1d12,#0b0b0b 70%);color:#fff;padding:30px 18px 26px;text-align:center;min-height:380px}' +
      '.cl-nv .in>*:not(canvas){position:relative;z-index:4}.cl-nv .cl-eb{color:var(--cl-a)}.cl-nv h2{font-size:clamp(34px,10.5vw,58px);color:#fff}' +
      '.cl-nv p{margin:12px auto 0;max-width:300px;font:400 13px/1.5 ' + TXT + ';color:rgba(255,255,255,.75)}' +
      '.cl-nv .cd{display:flex;justify-content:center;gap:8px;margin-bottom:20px}.cl-nv .cd div{width:62px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:10px 0 8px}' +
      '.cl-nv .cd b{display:block;font:italic 900 26px/1 ' + TIT + ';font-variant-numeric:tabular-nums}.cl-nv .cd b.tk{animation:clTk .45s ' + EASE + '}@keyframes clTk{from{transform:translateY(-35%);opacity:.2}}' +
      '.cl-nv .cd small{display:block;margin-top:5px;font:600 8.5px/1 ' + TXT + ';letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.55)}' +
      '.cl-nv .cj.cl-on .in>*:not(canvas):not(.cn-esf){animation:clUp .6s ' + EASE + ' both}.cl-nv .cj.cl-on .in>*:nth-child(2){animation-delay:.08s}.cl-nv .cj.cl-on .in>*:nth-child(n+3){animation-delay:.16s}' +
      '@keyframes clUp{from{opacity:0;transform:translateY(18px)}}'
    );
    var w = document.createElement('div'); w.className = 'cl-w'; w.innerHTML = h;
    if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(w, hdr.nextSibling); else document.body.insertBefore(w, document.body.firstChild);
    var ajusta = function () { w.style.setProperty('--cl-hh', altoHdr() + 'px'); };
    ajusta(); addEventListener('resize', ajusta);
    var hero = w.querySelector('.cl-hero');
    if (NV) {
      nieve(hero, 70);
      var nv = w.querySelector('.cl-nv');
      if (nv) {
        nieve(nv.querySelector('.in'), 45);
        var cj = nv.querySelector('.cj');
        if ('IntersectionObserver' in window && !reduce) { var oc = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { cj.classList.add('cl-on'); oc.disconnect(); } }, { threshold: [.15] }); oc.observe(cj); } else cj.classList.add('cl-on');
        var cdb = nv.querySelectorAll('.cd b'), prev = {};
        var pintaCd = function () { var r = resta(); [].forEach.call(cdb, function (b) { var k = b.getAttribute('data-k'), v = dos(r[k]); if (prev[k] !== v) { b.textContent = v; b.classList.remove('tk'); void b.offsetWidth; b.classList.add('tk'); prev[k] = v; } }); };
        if (cdb.length) { pintaCd(); setInterval(pintaCd, 1000); }
      }
    }
    requestAnimationFrame(function () { setTimeout(function () { hero.classList.add('cl-in'); }, 120); });
    var hfs = hero.querySelectorAll('img.hf'), hk = 0;
    if (hfs.length > 1 && !reduce) setInterval(function () { hfs[hk].classList.remove('on'); hk = (hk + 1) % hfs.length; hfs[hk].classList.add('on'); }, 3600);

    // Videos que arrancan cuando asoman
    [].forEach.call(w.querySelectorAll('video[data-src]'), function (v) {
      var on = function () { if (!v.src) v.src = v.getAttribute('data-src'); var p = v.play(); if (p && p.catch) p.catch(function () {}); };
      if (io) { var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { on(); o.disconnect(); } }, { rootMargin: '200px' }); o.observe(v); } else on();
    });

    // Encontrá lo tuyo: la categoría activa depende de cuánto bajaste dentro de la sección
    var enc = w.querySelector('.cl-enc');
    if (enc) {
      var imgs = enc.querySelectorAll('.bgs img'), nums = enc.querySelectorAll('.ix span'), ls = enc.querySelectorAll('.ls a'), vb = enc.querySelector('.vb'), act = 0;
      var pinta = function (k) {
        if (k === act) return; act = k;
        [imgs, nums, ls].forEach(function (L) { [].forEach.call(L, function (el, i) { el.classList.toggle('on', i === k); }); });
        vb.classList.add('sw');
        setTimeout(function () { vb.querySelector('span').textContent = 'Ver ' + EN.items[k].nombre.toLowerCase(); vb.setAttribute('href', EN.items[k].url); vb.classList.remove('sw'); }, 300);
      };
      var tick = function () {
        var r = enc.getBoundingClientRect(), tot = r.height - innerHeight + altoHdr();
        var pr = Math.min(.999, Math.max(0, (altoHdr() + 10 - r.top) / Math.max(1, tot)));
        pinta(Math.floor(pr * EN.items.length));
      };
      addEventListener('scroll', tick, { passive: true }); tick();
    }

    revelar(w);

    // destacados.primero: palabras del nombre de los productos que van adelante, en ese orden (ej. ["bali", "irene"])
    var primero = function (ps, L, cant) {
      if (!L || !L.length) return ps.slice(0, cant);
      var sin = function (x) { return String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
      var top = [], resto = ps.slice();
      L.forEach(function (k) { var i = -1; resto.some(function (p, j) { if (sin(p.nombre).indexOf(sin(k)) >= 0) { i = j; return true; } }); if (i >= 0) top.push(resto.splice(i, 1)[0]); });
      return top.concat(resto).slice(0, cant);
    };
    // destacados.nativo: los productos que la tienda marca como destacados en Tiendanube, en su orden; si no hay, la categoría de url
    var leerDS = function () {
      if (!DS.nativo) return leer(DS.url, DS.primero ? 60 : DS.cantidad || 6);
      var cant = DS.cantidad || 8;
      return leer('/', cant, '[data-store="home-products-featured"]').catch(function () { return []; }).then(function (ps) {
        if (ps.length >= cant) return ps;
        // si la tienda marca menos destacados que los pedidos, se completan con los productos de url (sin repetir)
        return leer(DS.url, cant * 2).catch(function () { return []; }).then(function (mas) {
          var ya = {}; ps.forEach(function (p) { ya[p.url] = 1; });
          return ps.concat(mas.filter(function (p) { return !ya[p.url]; })).slice(0, cant);
        });
      });
    };
    if (DS) leerDS().then(function (ps) {
      ps = primero(ps, DS.primero, DS.cantidad || 6);
      var g = w.querySelector('.cl-dst .cl-g2'); g.innerHTML = ps.map(tarjeta).join(''); revelar(g);
    });
    if (S2) leer(S2.url, S2.cantidad || 8).then(function (ps) {
      var g = w.querySelector('.cl-s2 .cl-hs'); g.innerHTML = ps.map(tarjeta).join(''); [].forEach.call(g.children, function (c) { c.style.setProperty('--i', 0); }); revelar(g);
    });
    if (DS3) Promise.all((DS3.urls || [DS3.url]).map(function (u) { return leer(u, 40).catch(function () { return []; }); })).then(function (ls) {
      var vistos = {}, F = (DS3.filtro || []).map(function (x) { return String(x).toLowerCase(); });
      var ps = [].concat.apply([], ls).filter(function (p) { var n = p.nombre.toLowerCase(); if (vistos[p.url] || (F.length && !F.some(function (k) { return n.indexOf(k) >= 0; }))) return false; vistos[p.url] = 1; return true; }).slice(0, DS3.cantidad || 10);
      var g = w.querySelector('.cl-s3 .cl-hs'); if (!ps.length) { g.parentNode.remove(); return; } g.innerHTML = ps.map(tarjeta).join(''); [].forEach.call(g.children, function (c) { c.style.setProperty('--i', 0); }); revelar(g);
    });
    if (LK) leer(LK.url, LK.cantidad || 8).then(function (ps) { look(w.querySelector('.cl-look'), ps, LK); });
    if (FO && FO.url) fetch(FO.url, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var d = new DOMParser().parseFromString(t, 'text/html'), sec = w.querySelector('.cl-fo');
      var fotos = [];
      [].forEach.call(d.querySelectorAll('.js-product-slide img, [data-store^="product-image"] img'), function (i) {
        var ss = i.getAttribute('data-srcset') || i.getAttribute('srcset'), u = ss ? ss.split(',').pop().trim().split(' ')[0] : (i.getAttribute('data-src') || i.getAttribute('src'));
        if (u && !/^data:/.test(u)) { u = u.replace(/^\/\//, 'https://'); if (fotos.indexOf(u) < 0) fotos.push(u); }
      });
      var vs = []; try { vs = JSON.parse((d.querySelector('[data-variants]') || { getAttribute: function () { return '[]'; } }).getAttribute('data-variants')); } catch (e) {}
      var v0 = vs[0] || {}, nm = d.querySelector('.js-product-name'), precio = v0.price_number || 0;
      if (!fotos.length || !precio) { sec.remove(); return; }
      fotos = fotos.slice(0, FO.fotos || 8);
      var tr = sec.querySelector('.tr'), pt = sec.querySelector('.pt');
      tr.innerHTML = fotos.map(function (u, i) { return '<img src="' + esc(u) + '" alt=""' + (i ? ' loading="lazy"' : '') + '>'; }).join('');
      pt.innerHTML = fotos.map(function (u, i) { return '<i' + (i ? '' : ' class="on"') + '></i>'; }).join('');
      sec.querySelector('.nm').textContent = nm ? nm.textContent.trim() : '';
      sec.querySelector('.pr').innerHTML = TR ? $m(trf(precio)) + ' <small>con transferencia</small>' : $m(precio);
      sec.querySelector('.ct').innerHTML = (TR ? $m(precio) + ' con tarjeta · ' : '') + CU + ' cuotas sin interés de ' + $m(precio / CU);
      var k = 0, n = fotos.length, toc = 0;
      var marca = function () { k = Math.round(tr.scrollLeft / tr.clientWidth); [].forEach.call(pt.children, function (x, i) { x.classList.toggle('on', i === k); }); };
      tr.addEventListener('scroll', function () { marca(); }, { passive: true });
      tr.addEventListener('touchstart', function () { toc = Date.now(); }, { passive: true });
      if (n > 1 && !reduce) setInterval(function () { if (Date.now() - toc < 8000) return; var r = tr.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; tr.scrollTo({ left: ((k + 1) % n) * tr.clientWidth, behavior: 'smooth' }); }, 3200);
    }).catch(function () { var s2 = w.querySelector('.cl-fo'); if (s2) s2.remove(); });
  }

  // Carrusel "Elegí tu look": la foto del centro nítida, las de los costados chicas y desenfocadas
  function look(sec, ps, LK) {
    if (!ps.length) { sec.remove(); return; }
    var stg = sec.querySelector('.stg'), cd = sec.querySelector('.cd'), n = ps.length, k = 0, t;
    stg.innerHTML = ps.map(function (p) { return '<div class="sl"><img src="' + esc(p.foto) + '" alt="' + esc(p.nombre) + '"></div>'; }).join('');
    var sls = stg.children, dd = function (x) { return (x < 9 ? '0' : '') + x; };
    var pinta = function () {
      [].forEach.call(sls, function (s, i) {
        var d = ((i - k) % n + n) % n; if (d > n / 2) d -= n;
        var ad = Math.abs(d);
        s.style.transform = 'translateX(' + (d * 78) + '%) scale(' + (ad ? .82 : 1) + ')';
        s.style.filter = ad ? 'blur(5px)' : 'none'; s.style.opacity = ad > 1 ? 0 : ad ? .55 : 1; s.style.zIndex = 10 - ad;
      });
      [].forEach.call(sec.querySelectorAll('.cn'), function (c) { c.textContent = dd(k + 1) + ' / ' + dd(n); });
      var p = ps[k], sel = p.talles.filter(function (x) { return p.dispo[x]; })[Math.min(1, p.talles.length - 1)] || p.talles[0];
      cd.innerHTML = '<h3 class="cl-t">' + esc(LK.cardTitulo || 'En este look') + '</h3><div class="sub">' + esc(p.colores.length ? p.colores.length + (p.colores.length > 1 ? ' colores: ' : ' color: ') + p.colores.join(', ') : '') + '</div>' +
        '<div class="it"><img src="' + esc(p.fotos[1] || p.foto) + '" alt=""><div><small>Lo tiene puesto</small><div class="n">' + esc(p.nombre) + '</div>' +
        '<div class="p"><b>' + $m(TR ? trf(p.precio) : p.precio) + '</b>' + (TR ? 'con transferencia' : '') + '</div><div class="tl">' +
        p.talles.map(function (x) { return '<span class="' + (x === sel ? 'on' : '') + (p.dispo[x] ? '' : ' x') + '">' + esc(x.replace(/^TALLE\s+/i, '')) + '</span>'; }).join('') + '</div></div></div>' +
        '<div class="tot"><div class="cl-eb" style="margin:0">Precio</div><b>' + $m(TR ? trf(p.precio) : p.precio) + '</b><span>con transferencia · o ' + CU + ' cuotas sin interés de ' + $m(p.precio / CU) + '</span></div>' +
        '<a class="cl-bt n" href="' + esc(p.url) + '">Ver este look ' + IC.flecha + '</a>';
    };
    var ir = function (d) { k = (k + d + n) % n; pinta(); auto(); };
    var auto = function () { clearInterval(t); if (!reduce) t = setInterval(function () { k = (k + 1) % n; pinta(); }, 3800); };
    sec.querySelector('.pv').onclick = function () { ir(-1); }; sec.querySelector('.nx').onclick = function () { ir(1); };
    var x0 = null; stg.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    stg.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) ir(dx < 0 ? 1 : -1); x0 = null; });
    pinta(); auto(); revelar(sec);
  }

  // ======================= FICHA =======================
  function ficha() {
    var info = document.querySelector('[data-store^="product-info-"]'), pc = document.querySelector('.js-price-container');
    if (!info || !pc) return;
    css('cl-ficha',
      'body.cl.template-product{background:#fff}' +
      'body.cl .js-product-name{font:800 22px/1.15 ' + TXT + '!important;letter-spacing:-.01em;text-transform:uppercase;margin:4px 0 0!important}' +
      'body.cl .breadcrumbs{font:600 10px/1.2 ' + TXT + ';letter-spacing:.16em;text-transform:uppercase}' +
      'body.cl [data-store^="product-image"] img{border-radius:16px}' +
      'body.cl .js-price-container,body.cl .nvx-best,body.cl .nvx-pay,body.cl .nvx-urg,body.cl .nvx-ship,body.cl .nvx-trust,body.cl [data-store="related-products"]{display:none!important}' +
      'body.cl [data-store^="product-image"] .js-swiper-product{border-radius:16px;overflow:hidden;margin:6px 12px 0!important;width:auto!important}' +
      '.cl-sim{padding:34px 0 20px;font-family:' + TXT + '}.cl-sim h2{font:800 20px/1.1 ' + TXT + ';margin:0 12px 16px;letter-spacing:-.01em}' +
      '.cl-pf{margin:8px 0 18px;font-family:' + TXT + '}' +
      '.cl-pf .rt{display:inline-flex;align-items:center;gap:6px;border:1px solid #e6e6e6;border-radius:999px;padding:6px 11px;font:500 11.5px/1 ' + TXT + ';margin-bottom:12px}.cl-pf .rt i{color:' + shade(AC) + ';font-style:normal;letter-spacing:1px}' +
      '.cl-pf .big{display:flex;align-items:baseline;gap:10px}.cl-pf .big b{font:italic 900 38px/1 ' + TIT + ';letter-spacing:-.03em}.cl-pf .big s{font:400 14px/1 ' + TXT + ';color:#999}' +
      '.cl-pf .off{display:inline-block;background:#111;color:#fff;border-radius:999px;padding:4px 8px;font:700 10px/1 ' + TXT + ';letter-spacing:.06em;margin-left:2px;vertical-align:middle}' +
      '.cl-pf .trb{margin-top:12px;background:#111;color:#fff;border-radius:14px;padding:12px 14px}' +
      '.cl-pf .trb .r1{display:flex;justify-content:space-between;align-items:center;font:500 12px/1 ' + TXT + '}.cl-pf .trb .r1 em{font-style:normal;background:var(--cl-a);color:#111;border-radius:6px;padding:4px 7px;font:800 10px/1 ' + TXT + '}' +
      '.cl-pf .trb .r2{display:flex;justify-content:space-between;align-items:baseline;margin-top:8px}.cl-pf .trb .r2 b{font:italic 900 28px/1 ' + TIT + '}.cl-pf .trb .r2 small{font:400 11.5px/1 ' + TXT + ';color:rgba(255,255,255,.7)}' +
      '.cl-pf .cub{margin-top:8px;background:#f2f0ed;border-radius:12px;padding:12px 14px;display:flex;justify-content:space-between;align-items:center;font:500 12.5px/1 ' + TXT + '}.cl-pf .cub b{font:italic 900 20px/1 ' + TIT + '}' +
      '.cl-pf .box{margin-top:14px;border:1.5px solid #111;border-radius:14px;overflow:hidden}' +
      '.cl-pf .box .f{display:flex;gap:12px;align-items:flex-start;padding:13px 14px}.cl-pf .box .f+.f{border-top:1px solid #e6e6e6}' +
      '.cl-pf .box .ic{width:34px;height:34px;flex:none;border-radius:8px;background:#111;color:#fff;display:flex;align-items:center;justify-content:center}.cl-pf .box .ic svg{width:17px;height:17px}' +
      '.cl-pf .box b{display:block;font:700 13px/1.25 ' + TXT + '}.cl-pf .box small{display:block;margin-top:3px;font:400 11.5px/1.4 ' + TXT + ';color:#777}' +
      '.cl-pf .bar{height:5px;border-radius:9px;background:#ece8e3;margin-top:9px;position:relative}.cl-pf .bar i{position:absolute;left:0;top:0;bottom:0;border-radius:9px;background:var(--cl-a);width:0;transition:width 1.4s ' + EASE + '}' +
      '.cl-pf .bar i:after{content:"";position:absolute;right:-5px;top:-3.5px;width:12px;height:12px;border-radius:50%;background:#111;border:2px solid #fff;box-shadow:0 0 0 1px #111}' +
      // Talles como pestañas, botón negro
      'body.cl .js-product-variants .form-label{font:700 10.5px/1 ' + TXT + '!important;letter-spacing:.16em;text-transform:uppercase}' +
      'body.cl .js-insta-variant.btn-variant:not(.btn-variant-color){border:0!important;border-bottom:2px solid transparent!important;border-radius:0!important;background:transparent!important;min-width:40px;padding:8px 6px!important;margin:0 2px 4px 0!important;font:600 13px/1 ' + TXT + '!important;color:#999!important;transition:color .3s,border-color .3s}' +
      'body.cl .js-insta-variant.btn-variant.selected:not(.btn-variant-color){color:#111!important;border-bottom-color:#111!important}' +
      'body.cl .js-addtocart,body.cl .js-prod-submit-form{background:#111!important;border-color:#111!important;color:#fff!important;border-radius:0!important;font:700 12px/1 ' + TXT + '!important;letter-spacing:.14em!important;text-transform:uppercase!important;min-height:52px}' +
      '.cl-tc{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:18px 0 6px;font-family:' + TXT + '}' +
      '.cl-tc div{border:1px solid #e3e3e3;border-radius:14px;padding:14px 6px;text-align:center}.cl-tc svg{width:20px;height:20px}' +
      '.cl-tc b{display:block;font:700 12px/1.2 ' + TXT + ';margin-top:6px}.cl-tc small{display:block;font:400 10px/1.35 ' + TXT + ';color:#888;margin-top:4px}'
    );
    var vs = []; try { vs = JSON.parse((document.querySelector('[data-variants]') || {}).getAttribute('data-variants') || '[]'); } catch (e) {}
    var pEl = document.querySelector('#price_display'), cEl = document.querySelector('#compare_price_display');
    var precio = num(pEl && pEl.textContent) || (vs[0] || {}).price_number || 0, antes = cEl && cEl.offsetParent !== null || (cEl && cEl.style.display !== 'none') ? num(cEl.textContent) : 0;
    if (!precio) return;
    var off = antes > precio ? Math.round((1 - precio / antes) * 100) : 0, tp = trf(precio), falta = EG ? Math.max(0, EG - tp) : 0;
    var F = C.ficha || {};
    var rr = FIN ? resta() : null;
    var h = '<div class="cl-pf">' + (NV && NV.sello ? '<div class="cl-sello">' + ESTRELLA + esc(NV.sello) + (rr && (rr.d || rr.h) ? ' · <b>faltan ' + (rr.d ? rr.d + 'd ' : '') + dos(rr.h) + 'h para Nochebuena</b>' : '') + '</div>' : '') + (F.opiniones ? '<div class="rt"><i>★★★★★</i>' + esc(F.opiniones) + '</div>' : '') +
      '<div class="big"><b class="pp">' + $m(precio) + '</b>' + (off ? '<s>' + $m(antes) + '</s><span class="off">' + off + '% OFF</span>' : '') + '</div>' +
      (TR ? '<div class="trb"><div class="r1"><span>Pagando con transferencia</span><em>' + TR + '% OFF</em></div><div class="r2"><b class="pt">' + $m(tp) + '</b><small class="ah">Ahorrás ' + $m(precio - tp) + '</small></div></div>' : '') +
      '<div class="cub"><span>' + CU + ' cuotas sin interés de</span><b class="pc">' + $m(precio / CU) + '</b></div>' +
      '<div class="box">' + (EG ? '<div class="f"><span class="ic">' + IC.camion + '</span><div style="flex:1"><b>' + (falta ? 'Envío gratis sumando otra prenda' : '¡Tenés envío gratis!') + '</b><small>' + (falta ? 'Te faltan <strong>' + $m(falta) + '</strong> para el envío gratis a todo el país' : 'Tu compra supera ' + $m(EG)) + '</small><div class="bar"><i data-w="' + Math.min(100, Math.round(tp / EG * 100)) + '"></i></div></div></div>' : '') +
      (F.cajas || []).map(function (b) { return '<div class="f"><span class="ic">' + (IC[b.icono] || IC.escudo) + '</span><div><b>' + esc(b.titulo) + '</b><small>' + esc(b.texto) + '</small></div></div>'; }).join('') + '</div></div>';
    pc.insertAdjacentHTML('afterend', h);
    var bar = document.querySelector('.cl-pf .bar i');
    if (bar) setTimeout(function () { bar.style.width = bar.getAttribute('data-w') + '%'; }, 600);
    // Si cambia la variante y cambia el precio, se actualiza todo
    if (pEl && 'MutationObserver' in window) new MutationObserver(function () {
      var np = num(pEl.textContent); if (!np || np === precio) return; precio = np; tp = trf(np);
      var q = function (s) { return document.querySelector('.cl-pf ' + s); };
      q('.pp').textContent = $m(np); if (q('.pt')) { q('.pt').textContent = $m(tp); q('.ah').textContent = 'Ahorrás ' + $m(np - tp); } q('.pc').textContent = $m(np / CU);
    }).observe(pEl, { childList: true, characterData: true, subtree: true });
    // Productos similares de la misma categoría, con la tarjeta del inicio
    var cr = document.querySelectorAll('.breadcrumbs a.crumb'), cu = cr.length > 1 ? cr[cr.length - 1].getAttribute('href') : '/productos/';
    var rel = document.querySelector('[data-store="related-products"]');
    leer(cu, 10).then(function (ps) {
      ps = ps.filter(function (p) { return location.pathname.indexOf(p.url.replace(/^https?:\/\/[^/]+/, '')) !== 0; }).slice(0, 8);
      if (!ps.length) return;
      var sc = document.createElement('section'); sc.className = 'cl-sim cl-w'; sc.innerHTML = '<h2>Productos similares</h2><div class="cl-hs">' + ps.map(tarjeta).join('') + '</div>';
      var ref = rel || document.querySelector('[data-store="product-detail"]');
      if (ref) ref.parentNode.insertBefore(sc, rel ? rel : ref.nextSibling); revelar(sc);
    });
    var form = document.querySelector('.js-product-form');
    if (form && F.tarjetas) form.insertAdjacentHTML('afterend', '<div class="cl-tc">' + F.tarjetas.map(function (b) { return '<div>' + (IC[b.icono] || IC.escudo) + '<b>' + esc(b.titulo) + '</b><small>' + esc(b.texto) + '</small></div>'; }).join('') + '</div>');
  }

  function shade(hex) {
    var n = parseInt(hex.slice(1), 16), f = .62;
    return 'rgb(' + Math.round((n >> 16) * f) + ',' + Math.round(((n >> 8) & 255) * f) + ',' + Math.round((n & 255) * f) + ')';
  }
})();

;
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
      '.cl-nv .in>.cn-esf{position:absolute;z-index:3}.cl-nv .in.cn-col{padding-top:96px;min-height:0}' +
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
    // Tarjeta Navidad: esferas que cuelgan arriba (rojo, verde y dorado) y destellos cuando aparece
    var cj = w.querySelector('.cl-nv .cj');
    if (cj) {
      var inn = cj.querySelector('.in'); inn.classList.add('cn-col');
      [[8, BO2, 30], [22, '#2a4d38', 54], [78, '#b88f47', 40], [92, BO, 62]].forEach(function (e, n) { inn.insertAdjacentHTML('beforeend', esfera(e[1], n === 1 ? 'MM' : '', e[2]).replace('class="cn-esf"', 'class="cn-esf" style="left:' + e[0] + '%;top:0;margin-left:-17px;animation-delay:-' + n * .9 + 's"').replace('" style="--l', ';--l')); });
      if ('MutationObserver' in window) {
        var mo = new MutationObserver(function () { if (cj.classList.contains('cl-on')) { mo.disconnect(); var r = cj.getBoundingClientRect(); estallido(r.left + r.width / 2, r.top + r.height * .3, 18); } });
        mo.observe(cj, { attributes: true, attributeFilter: ['class'] });
      }
    }
    var wab = w.querySelector('.cl-wa .cj'); if (wab) lluvia(wab, 28, 'nieve');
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
    var tic = function () { var v = m.querySelector('.cn-ccv'); if (v) { var r = resta(), x = r.d + 'd ' + dos(r.h) + 'h ' + dos(r.m) + 'm ' + dos(r.s) + 's'; if (v.textContent !== x) v.textContent = x; } };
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
      '.cl-wm+footer.cn-pie,.cl-wm~footer.cn-pie{margin-top:0!important}' +
      '.cn-pie .cn-wm{text-align:center;margin:-6px 0 26px;overflow:hidden}.cn-pie .cn-wm b{display:inline-block;white-space:nowrap;font:italic 900 100px/.86 ' + TIT + ';letter-spacing:-.05em;text-transform:uppercase;padding:0 .06em;' +
      'background:linear-gradient(100deg,#a8823f 0%,' + OR2 + ' 22%,#b88f47 40%,#fff3da 52%,#b88f47 64%,' + OR + ' 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent;animation:cnOroP 5s linear infinite}' +
      '@keyframes cnOroP{to{background-position:-220% 0}}.cn-pie .cn-wm small{display:block;margin-top:12px;font:600 10.5px/1.4 ' + TXT + ';letter-spacing:.2em;text-transform:uppercase;color:#d8cbb4}'
    );
    var lema = ((CFG.pie || {}).texto || '');
    ft.insertAdjacentHTML('afterbegin', '<div class="cn-pl" aria-hidden="true">' + luz + '</div><div class="cn-pt"><span>Felices Fiestas</span><small>' + ACEBO + 'Gracias por elegirnos' + ACEBO + '</small></div>' +
      '<div class="cn-wm"><b>' + esc(C.marca || 'Moda Mía') + '</b>' + (lema ? '<small>' + esc(lema) + '</small>' : '') + '</div>');
    var wmb = ft.querySelector('.cn-wm b'), fit = function () { if (!wmb || !wmb.parentNode.clientWidth) return; wmb.style.fontSize = '100px'; wmb.style.fontSize = Math.min(220, 100 * (wmb.parentNode.clientWidth - 8) / wmb.scrollWidth) + 'px'; };
    fit(); addEventListener('resize', fit); if (document.fonts) document.fonts.ready.then(fit); var nf = 0, itf = setInterval(function () { fit(); if (++nf > 12) clearInterval(itf); }, 500);
    lluvia(ft, 26, 'nieve');
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pie); else pie();
  setTimeout(pie, 1500);
})();

/* Probador de talle de mallas (estilo del probador de Gema Sport, pasado a Moda Mía: negro, crema y dorado).
   Botón pegado a la elección de talle → hoja con 2 pasos (talle de corpiño y de pantalón) → talle según la tabla real
   de la tienda, con el tiro medido. Pestaña con la tabla completa. Lee window.NEVUX_CFG.guiaTalles =
   { filtro: ['malla'], tabla: [{ talle, corpino: [a, b, c], pantalon: [a, b], tiro }], ocultar: 'parte del src de la imagen vieja', whatsapp }. */
(function () {
  var CFG = window.NEVUX_CFG || {}, G = CFG.guiaTalles;
  if (!G || !G.tabla || !G.tabla.length || !/\/productos?\//.test(location.pathname)) return;
  var T = G.tabla, WA = G.whatsapp || CFG.whatsapp;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sin = function (x) { return String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  var NG = '#111', CR = '#f3eee8', OR = '#c8a27c', TXT = 'Inter,system-ui,sans-serif', TIT = 'Archivo,Inter,system-ui,sans-serif';
  var corps = [], pants = [];
  T.forEach(function (r) { r.corpino.forEach(function (v) { if (corps.indexOf(v) < 0) corps.push(v); }); });
  for (var v = T[0].pantalon[0]; v <= T[T.length - 1].pantalon[T[T.length - 1].pantalon.length - 1]; v += 2) pants.push(v);
  // corpiño: la fila donde ese número es el del medio (o la primera que lo tiene); pantalón: la primera fila que lo incluye
  var filaC = function (n) { for (var i = 0; i < T.length; i++) if (T[i].corpino[1] === n) return i; for (i = 0; i < T.length; i++) if (T[i].corpino.indexOf(n) >= 0) return i; return n < T[0].corpino[0] ? 0 : T.length - 1; };
  var filaP = function (n) { for (var i = 0; i < T.length; i++) { var a = T[i].pantalon; if (n >= a[0] && n <= a[a.length - 1]) return i; } return n < T[0].pantalon[0] ? 0 : T.length - 1; };

  var css = function () {
    if (document.getElementById('nvx-pm-css')) return;
    var st = document.createElement('style'); st.id = 'nvx-pm-css';
    st.textContent =
      '.nvx-pmb{display:flex;align-items:center;gap:12px;width:100%;margin:4px 0 16px;padding:12px 14px;border:0;border-radius:14px;background:' + NG + ';color:#fff;text-align:left;cursor:pointer;position:relative;overflow:hidden}' +
      '.nvx-pmb:after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(200,162,124,.35) 50%,transparent 65%);background-size:250% 100%;animation:nvxPmB 3.2s ease-in-out infinite}@keyframes nvxPmB{from{background-position:120% 0}to{background-position:-120% 0}}' +
      '.nvx-pmb .ic{width:40px;height:40px;flex:none;border-radius:50%;background:' + OR + ';display:grid;place-items:center}.nvx-pmb .ic svg{width:22px;height:22px}' +
      '.nvx-pmb b{display:block;font:800 13px/1.15 ' + TXT + ';letter-spacing:.1em;text-transform:uppercase;color:#fff}.nvx-pmb small{display:block;font:500 12px/1.3 ' + TXT + ';color:#d9cbb8;margin-top:3px}.nvx-pmb .fl{margin-left:auto;font:400 22px/1 ' + TXT + ';color:' + OR + '}' +
      '.nvx-pm{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;opacity:0;pointer-events:none;transition:opacity .3s}.nvx-pm.on{opacity:1;pointer-events:auto}' +
      '.nvx-pm .sh{background:' + CR + ';width:100%;max-width:560px;max-height:94vh;overflow-y:auto;border-radius:24px 24px 0 0;padding:14px 16px 22px;transform:translateY(100%);transition:transform .45s cubic-bezier(.16,1,.3,1)}.nvx-pm.on .sh{transform:none}' +
      '.nvx-pm .hn{width:44px;height:5px;border-radius:9px;background:rgba(0,0,0,.18);margin:0 auto 12px}' +
      '.nvx-pm .hd{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}.nvx-pm .pl{display:inline-flex;align-items:center;gap:7px;font:700 10px/1 ' + TXT + ';letter-spacing:.2em;text-transform:uppercase;color:#7a6550}.nvx-pm .pl i{width:7px;height:7px;border-radius:50%;background:' + OR + ';animation:nvxPmP 1.4s infinite}@keyframes nvxPmP{50%{opacity:.3}}' +
      '.nvx-pm h2{margin:8px 0 0;font:italic 900 28px/.95 ' + TIT + ';text-transform:uppercase;letter-spacing:-.02em;color:' + NG + '}.nvx-pm h2 em{font-style:italic;color:' + OR + '}' +
      '.nvx-pm .x{width:38px;height:38px;flex:none;border-radius:50%;border:0;background:' + NG + ';color:#fff;font:400 22px/38px ' + TXT + ';cursor:pointer}' +
      '.nvx-pm .tb{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:rgba(0,0,0,.06);border-radius:12px;padding:4px;margin:14px 0}.nvx-pm .tb button{border:0;border-radius:9px;padding:11px;font:700 11px/1 ' + TXT + ';letter-spacing:.14em;text-transform:uppercase;background:transparent;color:#555;cursor:pointer}.nvx-pm .tb button.on{background:' + NG + ';color:#fff}' +
      '.nvx-pm .vz{position:relative;background:' + NG + ';border-radius:18px;height:250px;overflow:hidden}' +
      '.nvx-pm .vz:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 30%,rgba(200,162,124,.35),transparent 60%)}' +
      '.nvx-pm .fg{position:absolute;left:50%;bottom:8px;height:228px;transform:translateX(-58%)}.nvx-pm .fg .bd{transform-origin:100px 396px;transition:transform .6s cubic-bezier(.34,1.56,.64,1)}' +
      '.nvx-pm .fg.fs{animation:nvxPmF .7s ease}@keyframes nvxPmF{30%{transform:translateX(-58%) translateY(-10px)}}' +
      '.nvx-pm .hud{position:absolute;right:10px;top:10px;bottom:10px;display:flex;flex-direction:column;justify-content:space-between;width:42%}' +
      '.nvx-pm .hud div{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:8px 10px;transition:background .3s,border-color .3s,transform .3s}.nvx-pm .hud div.on{background:' + OR + ';border-color:' + OR + ';transform:scale(1.04)}' +
      '.nvx-pm .hud small{display:block;font:600 9px/1 ' + TXT + ';letter-spacing:.16em;text-transform:uppercase;color:#cdbfae}.nvx-pm .hud div.on small{color:' + NG + '}' +
      '.nvx-pm .hud b{display:block;font:italic 900 20px/1.1 ' + TIT + ';color:#fff;margin-top:4px}.nvx-pm .hud div.on b{color:' + NG + '}.nvx-pm .hud i{font:600 10px/1 ' + TXT + ';font-style:normal;margin-left:3px;opacity:.75}' +
      '.nvx-pm .gl{position:absolute;left:12px;top:12px;max-width:50%;background:#fff;color:' + NG + ';border-radius:14px 14px 14px 4px;padding:8px 10px;font:600 11.5px/1.3 ' + TXT + ';opacity:0;transform:translateY(6px) scale(.95)}.nvx-pm .gl.in{animation:nvxPmG .5s forwards}@keyframes nvxPmG{to{opacity:1;transform:none}}' +
      '.nvx-pm .br{display:grid;gap:5px;margin:16px 0 10px}.nvx-pm .br i{height:4px;border-radius:9px;background:rgba(0,0,0,.12);transition:background .4s}.nvx-pm .br i.on{background:' + NG + '}' +
      '.nvx-pm .ps{font:700 10px/1 ' + TXT + ';letter-spacing:.2em;text-transform:uppercase;color:#7a6550}.nvx-pm h3{margin:8px 0 4px;font:800 19px/1.15 ' + TXT + ';color:' + NG + '}.nvx-pm .qz>p{margin:0 0 12px;font:500 13px/1.4 ' + TXT + ';color:#5b5047}' +
      '.nvx-pm .op{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.nvx-pm .op button{border:1.5px solid rgba(0,0,0,.12);background:#fff;border-radius:12px;padding:13px 4px;font:800 15px/1 ' + TXT + ';color:' + NG + ';cursor:pointer;transition:transform .2s,background .2s}' +
      '.nvx-pm .op button.on{background:' + NG + ';border-color:' + NG + ';color:#fff;transform:scale(1.05)}' +
      '.nvx-pm .nv{display:flex;gap:8px;margin-top:14px}.nvx-pm .nv button{flex:1;border:0;border-radius:12px;padding:15px;font:800 12px/1 ' + TXT + ';letter-spacing:.16em;text-transform:uppercase;cursor:pointer}.nvx-pm .nv .at{background:rgba(0,0,0,.07);color:' + NG + '}.nvx-pm .nv .sg{background:' + NG + ';color:#fff}.nvx-pm .nv .sg:disabled{opacity:.35}' +
      '.nvx-pm .rs{text-align:center;padding-top:4px}.nvx-pm .ar{position:relative;width:118px;height:118px;margin:4px auto 10px}.nvx-pm .ar svg{width:100%;height:100%;transform:rotate(-90deg)}.nvx-pm .ar circle{fill:none;stroke-width:9}.nvx-pm .ar .b{stroke:rgba(0,0,0,.08)}.nvx-pm .ar .f{stroke:' + OR + ';stroke-linecap:round;stroke-dasharray:346;stroke-dashoffset:346;transition:stroke-dashoffset 1.2s cubic-bezier(.16,1,.3,1)}' +
      '.nvx-pm .ar b{position:absolute;inset:0;display:grid;place-items:center;font:italic 900 40px/1 ' + TIT + ';color:' + NG + '}' +
      '.nvx-pm .rs h4{margin:0 0 6px;font:italic 900 24px/1 ' + TIT + ';text-transform:uppercase;color:' + NG + '}.nvx-pm .rs p{margin:0 0 14px;font:500 13.5px/1.45 ' + TXT + ';color:#4a4038}' +
      '.nvx-pm .rs .go{display:block;width:100%;border:0;border-radius:12px;padding:16px;background:' + NG + ';color:#fff;font:800 12px/1 ' + TXT + ';letter-spacing:.16em;text-transform:uppercase;cursor:pointer;margin-bottom:8px}' +
      '.nvx-pm .rs .wa{display:flex;align-items:center;justify-content:center;gap:8px;border-radius:12px;padding:14px;background:#25d366;color:#fff!important;font:800 12px/1 ' + TXT + ';letter-spacing:.12em;text-transform:uppercase;text-decoration:none!important}' +
      '.nvx-pm .rs .nt{display:block;margin-top:12px;font:500 11.5px/1.4 ' + TXT + ';color:#7a6e63;background:none;border:0;width:100%;cursor:pointer}' +
      '.nvx-pm .tt{width:100%;border-collapse:separate;border-spacing:0;background:#fff;border-radius:14px;overflow:hidden;font:600 13px/1 ' + TXT + ';color:' + NG + '}' +
      '.nvx-pm .tt th{background:' + NG + ';color:#fff;font:700 9.5px/1.25 ' + TXT + ';letter-spacing:.08em;text-transform:uppercase;padding:11px 5px}.nvx-pm .tt td{padding:11px 5px;text-align:center;border-top:1px solid #eee3d6}.nvx-pm .tt td:first-child{font:italic 900 16px/1 ' + TIT + '}' +
      '.nvx-pm .tt tr:nth-child(even) td{background:#faf6f1}.nvx-pm .tt tr.on td{background:' + OR + '!important;color:' + NG + '}' +
      '.nvx-pm .tn{margin:12px 2px 0;font:500 12px/1.45 ' + TXT + ';color:#6b5f55}' +
      '.nvx-pm .cf{position:absolute;top:40%;width:8px;height:12px;border-radius:2px;animation:nvxPmC 1.8s ease-out forwards}@keyframes nvxPmC{from{transform:translate(0,0) rotate(0);opacity:1}to{transform:translate(var(--dx),-150px) rotate(var(--rt));opacity:0}}';
    document.head.appendChild(st);
  };

  // Figura: mujer con malla enteriza negra y detalle dorado (dibujada acá, sin fotos de terceros)
  var piel = '#d9a57c';
  var FIG = '<svg class="fg" viewBox="0 0 200 400" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><ellipse cx="100" cy="396" rx="42" ry="5" fill="rgba(255,255,255,.12)"/><g class="bd">' +
    '<path d="M80 250c-2 40 0 80 2 128h12l4-120zM120 250c2 40 0 80-2 128h-12l-4-120z" fill="' + piel + '"/>' +
    '<path d="M78 380h17v8H72c0-5 3-8 6-8zM105 380h17c3 0 6 3 6 8h-23z" fill="' + OR + '"/>' +
    '<path d="M60 146c-8 22-14 50-16 76-1 6 7 7 9 2 4-22 10-46 18-66zM140 146c8 22 14 50 16 76 1 6-7 7-9 2-4-22-10-46-18-66z" fill="' + piel + '"/>' +
    '<g class="ml"><path d="M72 130c-8 4-12 10-12 18 0 20 8 36 10 56 2 18-2 30-4 46 10 8 22 12 34 12s24-4 34-12c-2-16-6-28-4-46 2-20 10-36 10-56 0-8-4-14-12-18-6 8-16 14-28 14s-22-6-28-14z" fill="' + NG + '"/>' +
    '<path d="M86 150l14 22 14-22" stroke="' + OR + '" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="100" cy="174" r="4" fill="' + OR + '"/>' +
    '<path d="M68 250c10 8 20 12 32 12s22-4 32-12" stroke="' + OR + '" stroke-width="2" fill="none" opacity=".6"/></g></g>' +
    '<g class="hd"><path d="M93 104h14v20H93z" fill="' + piel + '"/><ellipse cx="100" cy="84" rx="20" ry="23" fill="' + piel + '"/>' +
    '<path d="M78 90c-6-26 8-40 24-40s30 12 24 40c-2-14-8-22-24-24-12 0-20 8-24 24zM76 92c-4 20-2 40 6 52l6-30zM124 92c4 20 2 40-6 52l-6-30z" fill="#3a2a22"/>' +
    '<circle cx="92" cy="86" r="2.2" fill="#2b2522"/><circle cx="108" cy="86" r="2.2" fill="#2b2522"/><path d="M93 96c4 3 10 3 14 0" stroke="#a5523e" stroke-width="2" fill="none" stroke-linecap="round"/></g></svg>';
  var GLOBOS = ['Contame qué corpiño usás', 'Ahora el pantalón', '¡Listo, ya tenés tu talle!'];
  var wa = function (t) { return 'https://wa.me/' + String(WA).replace(/\D/g, '') + '?text=' + encodeURIComponent(t + ' ' + location.href); };
  var waIco = '<svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.5 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>';

  var abrir, armado = false, box;
  var construir = function () {
    if (armado) return; armado = true; css();
    box = document.createElement('div'); box.className = 'nvx-pm';
    box.innerHTML = '<div class="sh"><div class="hn"></div><div class="hd"><div><span class="pl"><i></i>Tu talle en 10 segundos</span><h2>Encontrá tu <em>talle de malla</em></h2></div><button type="button" class="x" aria-label="Cerrar">×</button></div>' +
      '<div class="tb"><button type="button" class="on" data-t="p">Calcular mi talle</button><button type="button" data-t="t">Tabla completa</button></div>' +
      '<div class="pp"><div class="vz"><div class="gl"></div>' + FIG + '<div class="hud"><div data-c="c"><small>Corpiño</small><b><span>—</span></b></div><div data-c="p"><small>Pantalón</small><b><span>—</span></b></div><div data-c="r"><small>Tiro medido</small><b><span>—</span><i>cm</i></b></div><div data-c="t"><small>Tu talle</small><b><span>—</span></b></div></div></div>' +
      '<div class="qz"><div class="br" style="grid-template-columns:1fr 1fr 1fr"><i></i><i></i><i></i></div><div class="ps"></div><h3></h3><p></p><div class="cn"></div><div class="nv"><button type="button" class="at">Atrás</button><button type="button" class="sg">Siguiente</button></div></div></div>' +
      '<div class="pt" style="display:none"><table class="tt"><thead><tr><th>Talle</th><th>Corpiño</th><th>Pantalón</th><th>Tiro medido</th></tr></thead><tbody>' +
      T.map(function (r, i) { return '<tr data-i="' + i + '"><td>' + esc(r.talle) + '</td><td>' + r.corpino.join(' · ') + '</td><td>' + r.pantalon.join(' · ') + '</td><td>' + esc(r.tiro) + ' cm</td></tr>'; }).join('') +
      '</tbody></table><p class="tn">' + esc(G.nota || 'Tabla de talles de las mallas de Moda Mía.') + '</p></div></div>';
    document.body.appendChild(box);
    var $ = function (q) { return box.querySelector(q); };
    var R = { c: null, p: null }, paso = 0;
    var cerrar = function () { box.classList.remove('on'); document.documentElement.style.overflow = ''; };
    box.addEventListener('click', function (e) { if (e.target === box || e.target.classList.contains('x')) cerrar(); });
    [].forEach.call(box.querySelectorAll('.tb button'), function (b) { b.addEventListener('click', function () {
      [].forEach.call(box.querySelectorAll('.tb button'), function (x) { x.classList.toggle('on', x === b); });
      var t = b.getAttribute('data-t'); $('.pp').style.display = t === 'p' ? '' : 'none'; $('.pt').style.display = t === 't' ? '' : 'none';
    }); });
    var res = function () { var i = Math.max(filaC(R.c), filaP(R.p)); return { i: i, r: T[i] }; };
    var set = function (c, v) { $('[data-c="' + c + '"] span').textContent = v; };
    var dibujar = function () {
      var i = R.c != null || R.p != null ? Math.max(R.c != null ? filaC(R.c) : 0, R.p != null ? filaP(R.p) : 0) : 2;
      var sx = (.86 + .05 * i).toFixed(3);
      $('.fg .bd').style.transform = 'scale(' + sx + ',1)';
      set('c', R.c == null ? '—' : R.c); set('p', R.p == null ? '—' : R.p);
      var fin = paso >= 2, X = fin ? res() : null; set('r', X ? X.r.tiro : '—'); set('t', X ? X.r.talle : '—');
    };
    var globo = function (t) { var g = $('.gl'); g.textContent = t; g.classList.remove('in'); void g.offsetWidth; g.classList.add('in'); };
    var pintar = function () {
      var fin = paso >= 2, P = [{ k: 'c', q: '¿Qué talle de corpiño usás?', t: 'El número de tu corpiño de todos los días.', o: corps }, { k: 'p', q: '¿Y qué talle de pantalón?', t: 'El de tu jean o pantalón habitual.', o: pants }][paso];
      [].forEach.call(box.querySelectorAll('.br i'), function (x, n) { x.classList.toggle('on', n <= paso); });
      globo(GLOBOS[Math.min(paso, 2)]);
      [].forEach.call(box.querySelectorAll('.hud div'), function (d) { var c = d.getAttribute('data-c'); d.classList.toggle('on', fin ? (c === 't' || c === 'r') : c === P.k); });
      $('.ps').textContent = fin ? 'Resultado' : 'Paso ' + (paso + 1) + ' de 2';
      $('h3').style.display = fin ? 'none' : ''; $('h3').textContent = fin ? '' : P.q;
      var pp = box.querySelector('.qz>p'); pp.style.display = fin ? 'none' : ''; pp.textContent = fin ? '' : P.t;
      var c = $('.cn'); $('.nv').style.display = fin ? 'none' : 'flex';
      if (fin) {
        var X = res();
        [].forEach.call(box.querySelectorAll('.tt tr[data-i]'), function (tr) { tr.classList.toggle('on', +tr.getAttribute('data-i') === X.i); });
        var nm = (document.querySelector('.js-product-name') || {}).textContent || '';
        c.innerHTML = '<div class="rs"><div class="ar"><svg viewBox="0 0 120 120"><circle class="b" cx="60" cy="60" r="55"/><circle class="f" cx="60" cy="60" r="55"/></svg><b>' + esc(X.r.talle) + '</b></div>' +
          '<h4>¡Sos talle ' + esc(X.r.talle) + '!</h4><p>Con corpiño ' + R.c + ' y pantalón ' + R.p + ', según nuestra tabla te va el talle <b>' + esc(X.r.talle) + '</b> (tiro medido ' + esc(X.r.tiro) + ' cm).</p>' +
          '<button type="button" class="go">Elegir talle ' + esc(X.r.talle) + '</button>' +
          (WA ? '<a class="wa" target="_blank" rel="noopener" href="' + wa('Hola! Usé el calculador de talle: corpiño ' + R.c + ' y pantalón ' + R.p + ', me dio talle ' + X.r.talle + (nm ? ' para ' + nm.trim() : '') + '. ¿Me confirman?') + '">' + waIco + ' Confirmar por WhatsApp</a>' : '') +
          '<button type="button" class="nt">↺ Volver a empezar</button></div>';
        c.querySelector('.nt').addEventListener('click', function () { paso = 0; R.c = R.p = null; pintar(); });
        c.querySelector('.go').addEventListener('click', function () {
          var t = String(X.r.talle).toLowerCase(), hit = [].filter.call(document.querySelectorAll('.js-insta-variant, [data-option], .js-variation-option, .btn-variant'), function (b) { return (b.textContent || b.getAttribute('data-option') || '').trim().toLowerCase().replace(/^talle\s+/, '') === t; })[0];
          if (hit) hit.click();
          else [].forEach.call(document.querySelectorAll('select.js-variation-option, .js-product-variants select'), function (s) { [].forEach.call(s.options, function (o) { if (o.text.trim().toLowerCase().replace(/^talle\s+/, '') === t) { s.value = o.value; s.dispatchEvent(new Event('change', { bubbles: true })); } }); });
          cerrar();
        });
        setTimeout(function () { var a = c.querySelector('.ar .f'); if (a) a.style.strokeDashoffset = 346 - 346 * (.3 + .7 * (X.i + 1) / T.length); }, 80);
        if (!reduce) {
          var fg = $('.fg'); fg.classList.remove('fs'); void fg.getBoundingClientRect(); fg.classList.add('fs');
          var vz = $('.vz'), cols = [OR, '#fff', '#e7d3bd', OR, '#fff'];
          for (var q = 0; q < 22; q++) (function (q) { var d = document.createElement('i'); d.className = 'cf'; d.style.cssText = 'left:' + (20 + 40 * Math.random()) + '%;background:' + cols[q % 5] + ';--dx:' + Math.round(180 * (Math.random() - .5)) + 'px;--rt:' + Math.round(900 * Math.random() - 450) + 'deg;animation-duration:' + (1.4 + Math.random()).toFixed(2) + 's;animation-delay:' + (.3 * Math.random()).toFixed(2) + 's'; vz.appendChild(d); setTimeout(function () { d.remove(); }, 3200); })(q);
        }
      } else {
        c.innerHTML = '<div class="op">' + P.o.map(function (n) { return '<button type="button"' + (R[P.k] === n ? ' class="on"' : '') + '>' + n + '</button>'; }).join('') + '</div>';
        [].forEach.call(c.querySelectorAll('button'), function (b) { b.addEventListener('click', function () { R[P.k] = +b.textContent; pintar(); }); });
        $('.sg').disabled = R[P.k] == null; $('.at').style.visibility = paso ? 'visible' : 'hidden';
      }
      dibujar();
    };
    $('.sg').addEventListener('click', function () { if (paso < 2 && R[['c', 'p'][paso]] != null) { paso++; pintar(); } });
    $('.at').addEventListener('click', function () { if (paso > 0) { paso--; pintar(); } });
    abrir = function () { box.classList.add('on'); document.documentElement.style.overflow = 'hidden'; };
    pintar();
  };

  var poner = function () {
    if (document.querySelector('.nvx-pmb')) return true;
    var nm = document.querySelector('.js-product-name'); if (!nm) return false;
    var F = G.filtro || [];
    if (F.length && !F.some(function (k) { return sin(nm.textContent).indexOf(sin(k)) >= 0; })) return true;
    var grupos = [].slice.call(document.querySelectorAll('.js-product-variants-group'));
    var g = grupos.filter(function (x) { return /talle/i.test(x.textContent); })[0] || grupos[grupos.length - 1];
    var ancla = g || document.querySelector('.js-product-variants') || document.querySelector('.js-addtocart:not(.js-addtocart-placeholder)');
    if (!ancla) return false;
    css();
    // la tabla vieja (imagen en la descripción) se saca: ahora vive en el calculador
    if (G.ocultar) [].forEach.call(document.querySelectorAll('.product-description img'), function (im) { if ((im.getAttribute('src') || '').indexOf(G.ocultar) >= 0 || decodeURIComponent(im.getAttribute('src') || '').indexOf(G.ocultar) >= 0) im.style.display = 'none'; });
    ancla.insertAdjacentHTML('afterend', '<button type="button" class="nvx-pmb"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.9" stroke-linecap="round"><rect x="2" y="7" width="20" height="10" rx="2"/><path d="M6 7v4M10 7v3M14 7v4M18 7v3"/></svg></span><span><b>¿Cuál es mi talle?</b><small>Calculalo en 10 segundos con nuestra tabla</small></span><span class="fl">›</span></button>');
    document.querySelector('.nvx-pmb').addEventListener('click', function (e) { e.preventDefault(); construir(); requestAnimationFrame(function () { abrir(); }); });
    return true;
  };
  var n = 0, iv = setInterval(function () { if (poner() || ++n > 40) clearInterval(iv); }, 250);
})();

/* ===== Nevux · Funciones de venta (cuenta regresiva, etiquetas en fotos, combo "Armá tu look",
   agregar con un toque y carrito completo). Hecho desde cero, sin apps de terceros.
   Lee window.NEVUX_CFG.apps. Productos, precios, talles y stock salen de la propia tienda. ===== */
(function () {
  'use strict';
  var CFG = window.NEVUX_CFG || {}, A = CFG.apps;
  if (!A || window.__nvxApps) return;
  window.__nvxApps = true;
  var C = CFG.calle || {}, TR = +CFG.transferencia || 0, CU = +(C.cuotas || (CFG.carrito || {}).cuotas || 0), EG = +CFG.envioGratisDesde || 0;
  var ROJO = C.cajasColor || '#c8102e', AC = C.acento || '#c8a27c';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var plata = function (n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  var num = function (t) { var m = String(t || '').replace(/\s/g, '').match(/\$?([\d.]+)(,\d+)?/); return m ? +m[1].replace(/\./g, '') + (m[2] ? +('0.' + m[2].slice(1)) : 0) : 0; };
  var path = location.pathname, esFicha = /^\/productos\/[^/]+/.test(path), esCarrito = /^\/comprar\/?$/.test(path);
  var IC = {
    tr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/></svg>',
    cu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/></svg>',
    ca: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 3h3l1 4m0 0 2 9h11l3-9H5z"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    mas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    en: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13v10H1zM14 9h4l3 3v4h-7"/><circle cx="5.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>',
    lo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    ci: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>'
  };

  var css = function () {
    if ($('#nvx-ap-css')) return;
    var s = document.createElement('style'); s.id = 'nvx-ap-css';
    s.textContent =
      // cuenta regresiva
      '.ap-cd{background:#111;color:#fff;display:flex;align-items:center;justify-content:center;gap:10px;padding:8px 12px;font:600 12px/1.2 inherit;letter-spacing:.02em;position:relative;z-index:3}' +
      '.ap-cd b{font-weight:800;text-transform:uppercase;letter-spacing:.06em}.ap-cd .t{display:flex;gap:4px}' +
      '.ap-cd .t span{background:' + ROJO + ';color:#fff;border-radius:6px;min-width:30px;padding:4px 4px 3px;text-align:center;font:800 14px/1 inherit;font-variant-numeric:tabular-nums}' +
      '.ap-cd .t small{display:block;font:600 7px/1 inherit;letter-spacing:.08em;opacity:.8;margin-top:2px}' +
      // etiquetas en fotos
      '.ap-bd{position:absolute;left:6px;top:6px;z-index:2;display:flex;flex-direction:column;align-items:flex-start;gap:4px;pointer-events:none}' +
      '.ap-bd i{font:800 9.5px/1 inherit;font-style:normal;letter-spacing:.04em;text-transform:uppercase;padding:5px 7px;border-radius:999px;background:' + ROJO + ';color:#fff;box-shadow:0 2px 6px rgba(0,0,0,.18)}' +
      '.ap-bd i.n{background:#111}.ap-bd i.c{background:#fff;color:#111}' +
      // botón agregar rápido en tarjetas
      '.ap-qa{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin:8px 0 0;padding:9px 8px;border:0;border-radius:10px;background:#111;color:#fff;font:700 11px/1 inherit;letter-spacing:.06em;text-transform:uppercase;cursor:pointer}' +
      '.ap-qa svg{width:14px;height:14px}' +
      // hoja para elegir talle
      '.ap-sh{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,0);transition:background .25s;pointer-events:none}' +
      '.ap-sh.on{background:rgba(0,0,0,.45);pointer-events:auto}.ap-sh .in{width:100%;max-width:520px;background:#fff;border-radius:20px 20px 0 0;padding:16px 16px 22px;transform:translateY(100%);transition:transform .3s cubic-bezier(.2,.8,.2,1);max-height:86vh;overflow:auto}' +
      '.ap-sh.on .in{transform:none}.ap-sh .hd{display:flex;gap:12px;align-items:center}.ap-sh .hd img{width:74px;height:92px;object-fit:cover;border-radius:10px;background:#f3eee8}' +
      '.ap-sh .hd h4{margin:0 0 4px;font:800 15px/1.2 inherit;text-transform:uppercase}.ap-sh .hd .p{font:800 18px/1 inherit}.ap-sh .hd .tf{color:' + ROJO + ';font:700 12.5px/1.3 inherit;margin-top:4px}' +
      '.ap-sh .x{margin-left:auto;align-self:flex-start;border:0;background:#f3eee8;width:32px;height:32px;border-radius:50%;font:400 20px/1 inherit;cursor:pointer}' +
      '.ap-sh .lb{margin:16px 0 8px;font:700 11px/1 inherit;letter-spacing:.1em;text-transform:uppercase;color:#6b6b6b}' +
      '.ap-sh .op{display:flex;flex-wrap:wrap;gap:8px}.ap-sh .op button{min-width:48px;padding:10px 12px;border:1.5px solid #ddd;background:#fff;border-radius:10px;font:700 13px/1 inherit;cursor:pointer}' +
      '.ap-sh .op button.on{border-color:#111;background:#111;color:#fff}.ap-sh .op button:disabled{opacity:.35;text-decoration:line-through}' +
      '.ap-sh .go{margin-top:16px;width:100%;padding:15px;border:0;border-radius:12px;background:' + ROJO + ';color:#fff;font:800 13px/1 inherit;letter-spacing:.08em;text-transform:uppercase;cursor:pointer}.ap-sh .go:disabled{opacity:.5}' +
      '.ap-sh .vm{display:block;text-align:center;margin-top:12px;color:#111;font:600 12.5px/1 inherit;text-decoration:underline}' +
      // aviso
      '.ap-to{position:fixed;left:50%;bottom:86px;z-index:2147483001;transform:translate(-50%,20px);opacity:0;transition:.3s;background:#111;color:#fff;border-radius:14px;padding:12px 14px;display:flex;align-items:center;gap:10px;font:600 13px/1.3 inherit;box-shadow:0 10px 30px rgba(0,0,0,.25);width:max-content;max-width:92vw}' +
      '.ap-to.on{opacity:1;transform:translate(-50%,0)}.ap-to svg{width:18px;height:18px;color:#7ee2a8;flex:none}.ap-to a{color:#fff;font-weight:800;text-decoration:underline;margin-left:4px;white-space:nowrap}' +
      // combo Armá tu look
      '.ap-cb{margin:22px 0 6px;border:1.5px solid #111;border-radius:18px;overflow:hidden;background:#fff}' +
      '.ap-cb .hd{background:#111;color:#fff;padding:13px 16px;display:flex;align-items:center;justify-content:space-between;gap:8px}.ap-cb .hd b{font:800 15px/1.1 inherit;text-transform:uppercase;letter-spacing:.02em}.ap-cb .hd small{font:600 11px/1.2 inherit;color:' + AC + ';text-align:right}' +
      '.ap-cb .it{display:flex;gap:10px;align-items:center;padding:12px 14px;border-bottom:1px solid #eee}.ap-cb .it img{width:58px;height:72px;object-fit:cover;border-radius:9px;background:#f3eee8;flex:none}' +
      '.ap-cb .it .d{flex:1;min-width:0}.ap-cb .it .n{font:700 12.5px/1.25 inherit;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ap-cb .it .p{font:800 14px/1 inherit;margin-top:5px}' +
      '.ap-cb .it select{margin-top:6px;max-width:100%;border:1px solid #ddd;border-radius:8px;padding:6px 8px;font:600 12px/1 inherit;background:#fff}' +
      '.ap-cb .ck{width:24px;height:24px;border-radius:7px;border:2px solid #111;display:grid;place-items:center;flex:none;cursor:pointer;background:#111;color:#fff}.ap-cb .ck svg{width:14px;height:14px}.ap-cb .it.off .ck{background:#fff;color:transparent}.ap-cb .it.off{opacity:.55}' +
      '.ap-cb .mas{text-align:center;font:900 16px/1 inherit;color:#bbb;margin:-9px 0;position:relative;z-index:1}.ap-cb .mas span{background:#fff;padding:0 8px}' +
      '.ap-cb .ft{padding:14px 16px;background:#f3eee8}.ap-cb .tt{display:flex;justify-content:space-between;align-items:baseline;font:800 17px/1 inherit}.ap-cb .tt small{font:600 12px/1 inherit;color:#555}' +
      '.ap-cb .tf{display:flex;justify-content:space-between;margin-top:7px;color:' + ROJO + ';font:800 13px/1.2 inherit}.ap-cb .cu{margin-top:5px;font:600 12px/1.2 inherit;color:#444}' +
      '.ap-cb .go{margin-top:12px;width:100%;padding:14px;border:0;border-radius:12px;background:' + ROJO + ';color:#fff;font:800 12.5px/1 inherit;letter-spacing:.08em;text-transform:uppercase;cursor:pointer}.ap-cb .go:disabled{opacity:.6}' +
      // carrito
      '.ap-ct{margin:16px 0}.ap-eg{border:1.5px solid #111;border-radius:14px;padding:12px 14px;background:#fff}.ap-eg p{margin:0 0 8px;font:600 13px/1.35 inherit}.ap-eg p b{font-weight:800}' +
      '.ap-eg .br{height:8px;border-radius:9px;background:#eee;overflow:hidden}.ap-eg .br i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,' + ROJO + ',#ff7a59);transition:width .8s}' +
      '.ap-eg.ok{border-color:#1f8a4c;background:#effaf3}.ap-eg.ok .br i{background:#1f8a4c}' +
      '.ap-ah{margin-top:10px;display:flex;gap:10px;align-items:center;border-radius:14px;padding:12px 14px;background:#fff3f1;color:#7a1020;font:600 13px/1.35 inherit}.ap-ah svg{width:22px;height:22px;flex:none;color:' + ROJO + '}.ap-ah b{font-weight:800}' +
      '.ap-sg{margin:18px 0 6px}.ap-sg h3{margin:0 0 10px;font:800 16px/1.1 inherit;text-transform:uppercase}.ap-sg .rw{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;-webkit-overflow-scrolling:touch}' +
      '.ap-sg .rw::-webkit-scrollbar{display:none}.ap-sg .c{flex:0 0 42%;max-width:180px;scroll-snap-align:start;background:#fff;border:1px solid #eee;border-radius:14px;padding:8px}' +
      '.ap-sg .c .f{position:relative;border-radius:10px;overflow:hidden;aspect-ratio:4/5;background:#f3eee8}.ap-sg .c .f img{width:100%;height:100%;object-fit:cover;display:block}' +
      '.ap-sg .c .n{margin-top:7px;font:700 11.5px/1.25 inherit;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ap-sg .c .p{font:800 14px/1 inherit;margin-top:4px}.ap-sg .c .t{color:' + ROJO + ';font:700 11px/1.2 inherit;margin-top:3px}' +
      '.ap-cf{margin:18px 0;display:grid;grid-template-columns:1fr 1fr;gap:8px}.ap-cf div{display:flex;gap:8px;align-items:center;background:#f7f5f2;border-radius:12px;padding:10px;font:600 11.5px/1.25 inherit;color:#222}' +
      '.ap-cf svg{width:20px;height:20px;flex:none;color:#111}.ap-cf b{display:block;font-weight:800;font-size:12px}' +
      '.ap-wa{display:flex;align-items:center;justify-content:center;gap:8px;margin:4px 0 10px;padding:12px;border-radius:12px;background:#25d366;color:#fff!important;font:800 12.5px/1 inherit;letter-spacing:.04em;text-transform:uppercase;text-decoration:none}.ap-wa svg{width:18px;height:18px}';
    document.head.appendChild(s);
  };

  // ===== Productos reales de la tienda (del listado: nombre, foto, precio, talles y stock) =====
  var leerItems = function (doc) {
    return $$('.js-item-product', doc).map(function (it) {
      var vs = [], vEl = it.querySelector('[data-variants]') || it;
      try { vs = JSON.parse(vEl.getAttribute('data-variants') || '[]'); } catch (e) { }
      var a = it.querySelector('a[href*="/productos/"]'), img = it.querySelector('img');
      var src = img && (img.getAttribute('data-srcset') || img.getAttribute('srcset') || img.getAttribute('data-src') || img.getAttribute('src') || '');
      if (src.indexOf(',') > 0) { var ps = src.split(','); src = ps[Math.min(1, ps.length - 1)].trim().split(' ')[0]; } else src = src.split(' ')[0];
      var nm = it.querySelector('.js-item-name, .item-name, [data-store^="product-item-name"]');
      var v0 = vs[0] || {};
      return {
        id: v0.product_id || +(it.getAttribute('data-product-id') || 0), n: (nm ? nm.textContent : (img && img.alt) || '').trim(),
        u: a ? a.href.split('?')[0] : '', f: src && src.indexOf('//') === 0 ? 'https:' + src : src,
        p: v0.price_number || 0, cp: v0.compare_at_price_number || 0,
        v: vs.filter(function (v) { return v.available && v.is_visible !== false && (v.stock == null || v.stock > 0); }).map(function (v) {
          return { o: [v.option0, v.option1, v.option2].filter(function (x) { return x != null && x !== ''; }), p: v.price_number, f: v.image_url ? 'https:' + v.image_url.replace(/^https?:/, '') : '' };
        })
      };
    }).filter(function (x) { return x.id && x.u && x.p > 0 && x.v.length && !/pack/i.test(x.n); });
  };
  var cacheProds = null;
  var productos = function () {
    if (cacheProds) return cacheProds;
    try { var c = JSON.parse(sessionStorage.getItem('nvx-ap-p') || 'null'); if (c && c.t > Date.now() - 1800000 && c.l.length) return (cacheProds = Promise.resolve(c.l)); } catch (e) { }
    var pg = function (n) { return fetch('/productos/' + (n > 1 ? 'page/' + n + '/' : ''), { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) { return leerItems(new DOMParser().parseFromString(h, 'text/html')); }).catch(function () { return []; }); };
    cacheProds = Promise.all([pg(1), pg(2)]).then(function (r) {
      var vis = {}, l = r[0].concat(r[1]).filter(function (x) { return vis[x.id] ? false : (vis[x.id] = 1); });
      try { sessionStorage.setItem('nvx-ap-p', JSON.stringify({ t: Date.now(), l: l })); } catch (e) { }
      return l;
    });
    return cacheProds;
  };
  // Tipo de prenda por el nombre, para sugerir otra cosa que combine (no lo mismo)
  var tipo = function (n) { var m = String(n).toLowerCase().match(/vestido|remer[oó]n|remera|malla|enterito|camisa|pantal[oó]n|short|pollera|blusa|musculosa|top|kimono|sweater|buzo|campera|bermuda|bikini|tazas?|plato|mantel/); return m ? m[0].replace('ó', 'o') : 'otro'; };
  var hogar = /taza|plato|mantel|bowl|vaso|copa|navide|deco|jarr|fuente|bandeja/i;

  // ===== Agregar al carrito (mismo pedido que hace el botón de la tienda) =====
  var agregar = function (id, opciones, cant) {
    var b = new URLSearchParams(); b.append('add_to_cart', id); b.append('quantity', cant || 1);
    (opciones || []).forEach(function (o, i) { b.append('variation[' + i + ']', o); });
    return fetch('/comprar/', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-Requested-With': 'XMLHttpRequest' }, body: b.toString() })
      .then(function (r) { if (!r.ok) throw new Error('carrito ' + r.status); return r; });
  };
  var contarCarrito = function (n) {
    $$('.js-cart-widget-amount, .js-cart-qty, .cart-widget-amount').forEach(function (e) { var v = parseInt(e.textContent, 10) || 0; e.textContent = v + (n || 1); e.classList.remove('d-none'); });
  };
  var aviso = function (txt, link) {
    css(); var t = $('.ap-to'); if (!t) { t = document.createElement('div'); t.className = 'ap-to'; document.body.appendChild(t); }
    t.innerHTML = IC.ok + '<span>' + esc(txt) + (link ? '<a href="/comprar/">Ver carrito</a>' : '') + '</span>';
    requestAnimationFrame(function () { t.classList.add('on'); });
    clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('on'); }, 3800);
  };

  // ===== Hoja para elegir talle y agregar con un toque =====
  var hoja = function (p, alAgregar) {
    css(); var sh = $('.ap-sh');
    if (!sh) { sh = document.createElement('div'); sh.className = 'ap-sh'; document.body.appendChild(sh); sh.addEventListener('click', function (e) { if (e.target === sh || e.target.closest('.x')) cerrar(); }); }
    var cerrar = function () { sh.classList.remove('on'); };
    var unico = p.v.length === 1 && !p.v[0].o.length, sel = unico ? p.v[0] : null;
    var tf = TR ? '<div class="tf">' + plata(p.p * (1 - TR / 100)) + ' con transferencia</div>' : '';
    sh.innerHTML = '<div class="in"><div class="hd"><img src="' + esc(p.f) + '" alt=""><div><h4>' + esc(p.n) + '</h4><div class="p">' + plata(p.p) + '</div>' + tf + '</div><button class="x" type="button" aria-label="Cerrar">×</button></div>' +
      (unico ? '' : '<div class="lb">Elegí tu opción</div><div class="op">' + p.v.map(function (v, i) { return '<button type="button" data-i="' + i + '">' + esc(v.o.join(' · ')) + '</button>'; }).join('') + '</div>') +
      '<button class="go" type="button"' + (unico ? '' : ' disabled') + '>' + (unico ? 'Agregar al carrito' : 'Elegí una opción') + '</button><a class="vm" href="' + esc(p.u) + '">Ver detalles del producto</a></div>';
    var go = $('.go', sh);
    $$('.op button', sh).forEach(function (b) {
      b.addEventListener('click', function () { $$('.op button', sh).forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); sel = p.v[+b.getAttribute('data-i')]; go.disabled = false; go.textContent = 'Agregar al carrito'; if (sel.f) $('.hd img', sh).src = sel.f; });
    });
    go.addEventListener('click', function () {
      if (!sel) return; go.disabled = true; go.textContent = 'Agregando…';
      agregar(p.id, sel.o).then(function () { cerrar(); contarCarrito(1); if (alAgregar) alAgregar(); else aviso(p.n + ' en tu carrito', true); })
        .catch(function () { location.href = p.u; });
    });
    requestAnimationFrame(function () { requestAnimationFrame(function () { sh.classList.add('on'); }); });
  };

  // ===== 1) Cuenta regresiva arriba de todo (solo con una fecha real configurada) =====
  var cuenta = function () {
    var K = A.cuenta; if (!K || !K.hasta || $('.ap-cd')) return;
    var fin = new Date(K.hasta).getTime(), ini = K.desde ? new Date(K.desde).getTime() : 0;
    if (!(fin > Date.now()) || Date.now() < ini) return;
    css(); var d = document.createElement('div'); d.className = 'ap-cd';
    d.innerHTML = '<b>' + esc(K.texto || 'Termina en') + '</b><div class="t"></div>';
    var mq = $('.cl-mq'); if (mq) mq.parentNode.insertBefore(d, mq); else document.body.insertBefore(d, document.body.firstChild);
    var t = $('.t', d), dos = function (n) { return (n < 10 ? '0' : '') + n; };
    var tic = function () {
      var r = Math.max(0, fin - Date.now()); if (!r) { d.remove(); clearInterval(iv); return; }
      var dd = Math.floor(r / 864e5), h = Math.floor(r / 36e5) % 24, m = Math.floor(r / 6e4) % 60, s = Math.floor(r / 1e3) % 60;
      t.innerHTML = (dd ? '<span>' + dd + '<small>DÍAS</small></span>' : '') + '<span>' + dos(h) + '<small>HS</small></span><span>' + dos(m) + '<small>MIN</small></span><span>' + dos(s) + '<small>SEG</small></span>';
    };
    tic(); var iv = setInterval(tic, 1000);
  };

  // ===== 2) Etiquetas sobre las fotos de las tarjetas =====
  var etiquetas = function () {
    if (A.etiquetas === false) return;
    css();
    var poner = function (caja, cp, p, pocas) {
      if (!caja || caja.querySelector('.ap-bd')) return;
      if (getComputedStyle(caja).position === 'static') caja.style.position = 'relative';
      var h = '';
      if (cp > p && p > 0) h += '<i>-' + Math.round((1 - p / cp) * 100) + '% OFF</i>';
      if (TR) h += '<i' + (h ? ' class="n"' : '') + '>' + TR + '% OFF transf.</i>';
      if (pocas) h += '<i class="n">Últimas unidades</i>';
      if (h) caja.insertAdjacentHTML('afterbegin', '<div class="ap-bd">' + h + '</div>');
    };
    // tarjetas del tema (listados, buscador, categorías)
    $$('.js-item-product').forEach(function (it) {
      var vs = []; try { vs = JSON.parse((it.querySelector('[data-variants]') || it).getAttribute('data-variants') || '[]'); } catch (e) { }
      var v0 = vs[0] || {}, st = vs.reduce(function (a, v) { return a + (v.stock == null ? 99 : Math.max(0, v.stock)); }, 0);
      var img = it.querySelector('.js-item-image, .item-image, [data-store^="product-item-image"]') || (it.querySelector('img') || {}).parentNode;
      poner(img, v0.compare_at_price_number, v0.price_number, vs.length && st > 0 && st <= 3);
    });
    // tarjetas del diseño (portada, similares)
    $$('.cl-pc').forEach(function (pc) { var f = pc.querySelector('.f'); if (!f || f.querySelector('.ap-bd')) return; var s = pc.querySelector('.cj.tr s'), b = pc.querySelector('.cj.tr b'); poner(f, 0, 0, false); });
  };

  // ===== 3) "Agregar" con un toque en las tarjetas de Productos similares =====
  var rapidos = function () {
    if (A.rapido === false) return;
    var cards = $$('.cl-sim .cl-pc').filter(function (c) { return !c.querySelector('.ap-qa') && !c.closest('.ap-sg'); });
    if (!cards.length) return;
    productos().then(function (l) {
      var porUrl = {}; l.forEach(function (p) { porUrl[p.u.replace(/\/$/, '')] = p; });
      cards.forEach(function (c) {
        if (c.querySelector('.ap-qa')) return;
        var p = porUrl[(c.getAttribute('href') || '').split('?')[0].replace(/\/$/, '')]; if (!p) return;
        c.insertAdjacentHTML('beforeend', '<button type="button" class="ap-qa">' + IC.mas + 'Agregar</button>');
        c.querySelector('.ap-qa').addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); hoja(p); });
      });
    });
  };

  // ===== 4) Combo "Armá tu look" en la ficha =====
  var combo = function () {
    if (A.combo === false || $('.ap-cb')) return;
    var form = $('#product_form') || $('.js-product-form'); if (!form) return;
    var info = $('[data-store^="product-info-"]'), pid = info ? +info.getAttribute('data-store').replace(/\D/g, '') : 0;
    var nmEl = $('[data-store^="product-name-"]') || $('h1'), nombre = nmEl ? nmEl.textContent.trim() : '';
    if (!pid || hogar.test(nombre)) return;
    var vs = [], vEl = form.hasAttribute('data-variants') ? form : ($('[data-variants]', form.parentNode) || $('[data-variants]')); try { vs = JSON.parse((vEl && vEl.getAttribute('data-variants')) || '[]'); } catch (e) { }
    var precioActual = function () { var el = $('#price_display') || $('.js-price-display'); return num(el && el.textContent) || (vs[0] || {}).price_number || 0; };
    var og = $('meta[property="og:image"]'), fotoEl = $('.js-product-slide-img, [data-store^="product-image-"] img'), foto = (og && og.content) || (fotoEl ? (fotoEl.currentSrc || fotoEl.getAttribute('data-src') || fotoEl.src) : '');
    if (foto.indexOf('//') === 0) foto = 'https:' + foto;
    productos().then(function (l) {
      var t0 = tipo(nombre), vis = {};
      var otros = l.filter(function (p) { return p.id !== pid && !hogar.test(p.n); });
      var distintos = otros.filter(function (p) { var t = tipo(p.n); if (t === t0 || vis[t]) return false; vis[t] = 1; return true; });
      var el = distintos.concat(otros.filter(function (p) { return distintos.indexOf(p) < 0; })).slice(0, 2);
      if (el.length < 2 || $('.ap-cb')) return;
      css();
      var opts = function (p) { if (p.v.length === 1 && !p.v[0].o.length) return ''; return '<select>' + p.v.map(function (v, i) { return '<option value="' + i + '">' + esc(v.o.join(' · ')) + '</option>'; }).join('') + '</select>'; };
      var item = function (p, yo) {
        return '<div class="it' + (yo ? ' yo' : '') + '" data-id="' + (yo ? pid : p.id) + '"><span class="ck">' + IC.ok + '</span><img src="' + esc(yo ? foto : p.f) + '" alt=""><div class="d"><div class="n">' + (yo ? 'Este producto: ' : '') + esc(yo ? nombre : p.n) + '</div><div class="p" data-p="' + (yo ? precioActual() : p.p) + '">' + plata(yo ? precioActual() : p.p) + '</div>' + (yo ? '<small style="font:600 11px/1.3 inherit;color:#666">Con el talle que elegiste arriba</small>' : opts(p)) + '</div></div>';
      };
      var box = document.createElement('div'); box.className = 'ap-cb';
      box.innerHTML = '<div class="hd"><b>Armá tu look</b><small>Sumalos con un toque<br>y llegá al envío gratis</small></div>' + item(null, true) + '<div class="mas"><span>+</span></div>' + item(el[0]) + '<div class="mas"><span>+</span></div>' + item(el[1]) +
        '<div class="ft"><div class="tt"><small>Total del look</small><span class="v"></span></div>' + (TR ? '<div class="tf"><span>Con transferencia (' + TR + '% OFF)</span><span class="w"></span></div>' : '') + (CU ? '<div class="cu">o en ' + CU + ' cuotas sin interés de <b class="z"></b></div>' : '') +
        '<button class="go" type="button">Agregar el look al carrito</button></div>';
      var ancla = $('.nvx-trust') || $('.nvx-ship') || form;
      ancla.parentNode.insertBefore(box, ancla.nextSibling);
      var calc = function () {
        var tot = 0, n = 0;
        $$('.it', box).forEach(function (it) { if (it.classList.contains('off')) return; n++; tot += it.classList.contains('yo') ? precioActual() : +$('.p', it).getAttribute('data-p'); });
        $('.yo .p', box).textContent = plata(precioActual());
        $('.v', box).textContent = plata(tot); if ($('.w', box)) $('.w', box).textContent = plata(tot * (1 - TR / 100)); if ($('.z', box)) $('.z', box).textContent = plata(tot / CU);
        var go = $('.go', box); go.disabled = !n; go.textContent = n === 3 ? 'Agregar el look al carrito' : n ? 'Agregar ' + n + (n === 1 ? ' producto' : ' productos') : 'Elegí al menos uno';
      };
      $$('.it', box).forEach(function (it) { $('.ck', it).addEventListener('click', function () { it.classList.toggle('off'); calc(); }); });
      form.addEventListener('change', function () { setTimeout(calc, 50); });
      calc();
      $('.go', box).addEventListener('click', function () {
        var go = this; go.disabled = true; go.textContent = 'Agregando…';
        var tareas = [];
        $$('.it', box).forEach(function (it) {
          if (it.classList.contains('off')) return;
          if (it.classList.contains('yo')) {
            var fd = new FormData(form), b = new URLSearchParams(); fd.forEach(function (v, k) { b.append(k, v); });
            if (!b.get('add_to_cart')) b.set('add_to_cart', pid); if (!b.get('quantity')) b.set('quantity', 1);
            tareas.push(function () { return fetch('/comprar/', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-Requested-With': 'XMLHttpRequest' }, body: b.toString() }); });
          } else {
            var p = el[0].id === +it.getAttribute('data-id') ? el[0] : el[1], s = $('select', it), v = p.v[s ? +s.value : 0];
            tareas.push(function () { return agregar(p.id, v.o); });
          }
        });
        tareas.reduce(function (pr, f) { return pr.then(f); }, Promise.resolve()).then(function () { location.href = '/comprar/'; })
          .catch(function () { go.disabled = false; go.textContent = 'Probá de nuevo'; });
      });
    });
  };

  // ===== 5) Carrito completo: envío gratis, ahorro, sugeridos con agregar y confianza =====
  var carrito = function () {
    if (A.carrito === false || $('.ap-ct')) return;
    var totEl = $('.js-cart-total'), cont = $('#shoppingCartPage'); if (!totEl || !cont) return;
    var vacio = !$('.js-cart-item, [data-store^="cart-item"], .cart-item', cont) && /vac[ií]o/i.test(cont.textContent); if (vacio) return;
    css();
    var tot = num(totEl.textContent), sub = num(($('[data-store="cart-subtotal"] .js-cart-subtotal, .js-cart-subtotal') || totEl).textContent) || tot;
    var w = document.createElement('div'); w.className = 'ap-ct';
    var h = '';
    if (EG) {
      var falta = Math.max(0, EG - sub), pc = Math.min(100, sub / EG * 100);
      h += '<div class="ap-eg' + (falta ? '' : ' ok') + '"><p>' + (falta ? 'Te faltan <b>' + plata(falta) + '</b> para tener <b>envío gratis</b> 🚚' : '¡Listo! Tu pedido tiene <b>envío gratis</b> 🎉') + '</p><div class="br"><i style="width:0"></i></div></div>';
      setTimeout(function () { var i = $('.ap-eg .br i'); if (i) i.style.width = pc + '%'; }, 120);
    }
    if (TR && tot) h += '<div class="ap-ah">' + IC.tr + '<span>Pagando con <b>transferencia</b> ahorrás <b>' + plata(tot * TR / 100) + '</b> y te queda en <b>' + plata(tot * (1 - TR / 100)) + '</b></span></div>';
    w.innerHTML = h;
    var totales = $('.js-cart-total-container') || totEl.closest('.cart-totals-container') || cont;
    totales.parentNode.insertBefore(w, totales);
    // sugeridos con "Agregar" (otras prendas, no las que ya están en el carrito)
    var enCarro = $$('[data-store^="product-item-name"], .js-cart-item-name, .cart-item-name', cont).map(function (e) { return e.textContent.trim().toLowerCase(); });
    productos().then(function (l) {
      var tipos = {}; enCarro.forEach(function (n) { tipos[tipo(n)] = 1; });
      var sg = l.filter(function (p) { return enCarro.indexOf(p.n.toLowerCase()) < 0 && !hogar.test(p.n); });
      sg = sg.filter(function (p) { return !tipos[tipo(p.n)]; }).concat(sg.filter(function (p) { return tipos[tipo(p.n)]; })).slice(0, 8);
      if (!sg.length) return;
      var s = document.createElement('div'); s.className = 'ap-sg';
      s.innerHTML = '<h3>' + esc(A.sugeridosTitulo || (CFG.carrito || {}).sugeridosTitulo || 'Completá tu look') + '</h3><div class="rw">' + sg.map(function (p, i) {
        return '<div class="c"><a class="f" href="' + esc(p.u) + '"><img src="' + esc(p.f) + '" alt="" loading="lazy"></a><div class="n">' + esc(p.n) + '</div><div class="p">' + plata(p.p) + '</div>' + (TR ? '<div class="t">' + plata(p.p * (1 - TR / 100)) + ' transf.</div>' : '') + '<button type="button" class="ap-qa" data-i="' + i + '">' + IC.mas + 'Agregar</button></div>';
      }).join('') + '</div>';
      var tb = $('.js-cart-total-container') || totales; tb.parentNode.insertBefore(s, tb.nextSibling); etiquetasEn(s);
      $$('.ap-qa', s).forEach(function (b) { b.addEventListener('click', function () { hoja(sg[+b.getAttribute('data-i')], function () { aviso('Agregado. Actualizando tu carrito…'); setTimeout(function () { location.reload(); }, 700); }); }); });
    });
    // confianza + WhatsApp debajo del botón de compra
    var cf = document.createElement('div');
    cf.innerHTML = '<div class="ap-cf">' +
      '<div>' + IC.lo + '<span><b>Compra segura</b>Pagás dentro de Tiendanube</span></div>' +
      (CU ? '<div>' + IC.cu + '<span><b>' + CU + ' cuotas sin interés</b>Con tarjeta de crédito</span></div>' : '') +
      '<div>' + IC.en + '<span><b>Envíos a todo el país</b>' + (EG ? 'Gratis desde ' + plata(EG) : 'Por Correo Argentino') + '</span></div>' +
      (A.cambios ? '<div>' + IC.ci + '<span><b>' + esc(A.cambios) + '</b>Te ayudamos por WhatsApp</span></div>' : '') +
      '</div>' + (CFG.whatsapp ? '<a class="ap-wa" target="_blank" rel="noopener" href="https://wa.me/' + esc(CFG.whatsapp) + '?text=' + encodeURIComponent('Hola! Tengo una consulta sobre mi compra') + '">' + IC.wa + '¿Dudas? Escribinos por WhatsApp</a>' : '');
    var btn = $('.js-go-checkout-btn, [data-store="cart-form"] input[type=submit], #shoppingCartPage .btn-primary');
    var dest = btn ? (btn.closest('.cart-totals-container, .js-cart-total-container, div') || btn.parentNode) : totales;
    dest.parentNode.insertBefore(cf, dest.nextSibling);
  };
  var etiquetasEn = function (root) { if (A.etiquetas === false) return; $$('.c .f', root).forEach(function (f) { if (f.querySelector('.ap-bd')) return; f.insertAdjacentHTML('afterbegin', '<div class="ap-bd">' + (TR ? '<i>' + TR + '% OFF transf.</i>' : '') + '</div>'); }); };

  // ===== Arranque: el diseño arma la página en partes, así que se revisa un rato =====
  var vueltas = 0;
  var paso = function () {
    try { cuenta(); } catch (e) { }
    try { etiquetas(); } catch (e) { }
    try { rapidos(); } catch (e) { }
    try { if (esFicha) combo(); } catch (e) { }
    try { if (esCarrito) carrito(); } catch (e) { }
    if (++vueltas < 24) setTimeout(paso, vueltas < 8 ? 500 : 1500);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(paso, 300); }); else setTimeout(paso, 300);
})();

/* Moda Mía · logo sin decoración navideña (pedido de la clienta 27/12). Reemplaza el logo de la cabecera de Tiendanube. */
(function () {
  if (window.__mmLogo) return; window.__mmLogo = 1;
  var LG = 'https://nevux.ar/media/moda-mia/logo-mujer.png';
  var fix = function () {
    [].forEach.call(document.querySelectorAll('#logo img, .logo-img-container img, img.logo-img'), function (im) {
      if (im.getAttribute('src') === LG) return;
      im.removeAttribute('srcset'); im.removeAttribute('data-srcset'); im.removeAttribute('sizes');
      im.setAttribute('src', LG); im.style.objectFit = 'contain'; im.style.maxHeight = '52px'; im.style.width = 'auto'; im.style.maxWidth = '210px';
    });
  };
  fix();
  document.addEventListener('DOMContentLoaded', fix);
  var n = 0, t = setInterval(function () { fix(); if (++n > 40) clearInterval(t); }, 500);
})();

/* Nevux · estilo "calle" · Verano (config.calle.verano, solo entre desde y hasta).
   Sol que respira, destellos de sol, olas y sellos de temporada en los colores de la marca
   (negro, crema y camel) con arena y un turquesa suave de pileta. Inicio, ficha y carrito. */
(function () {
  var CFG = window.NEVUX_CFG || {}, C = CFG.calle, VR = C && C.verano;
  if (!VR || window.__nvxCalleVer) return;
  var now = Date.now();
  if (VR.desde && now < Date.parse(VR.desde) || VR.hasta && now > Date.parse(VR.hasta)) return;
  window.__nvxCalleVer = 1;
  var TPL = (window.LS && LS.template) || (document.body.className.match(/template-(\w+)/) || [])[1];
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SOL = '#ffcf7a', SOL2 = '#ffe8b8', ARENA = '#ecdcc9', AGUA = '#7fc8c2', AC = C.acento || '#c8a27c';
  var FRASE = VR.frase || 'Verano', SELLO = VR.sello || 'Verano 2027';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var css = function (id, t) { if (document.getElementById(id)) return; var s = document.createElement('style'); s.id = id; s.textContent = t; document.head.appendChild(s); };
  if (!document.getElementById('cl-ver-f')) { var lk = document.createElement('link'); lk.id = 'cl-ver-f'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Pinyon+Script&display=swap'; document.head.appendChild(lk); }
  var SCR = '"Pinyon Script",cursive', TIT = 'Archivo,Inter,system-ui,sans-serif';
  var SOLICO = '<svg class="cv-solico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.6" fill="currentColor"/><g stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 1.8v2.6M12 19.6v2.6M1.8 12h2.6M19.6 12h2.6M4.8 4.8l1.8 1.8M17.4 17.4l1.8 1.8M4.8 19.2l1.8-1.8M17.4 6.6l1.8-1.8"/></g></svg>';
  var OLAS = function (col, op) {
    return '<svg class="cv-olas" viewBox="0 0 1200 60" preserveAspectRatio="none"><g fill="' + col + '">' +
      '<path opacity="' + (op * .5) + '" d="M0 30 Q 75 10 150 30 T 300 30 T 450 30 T 600 30 T 750 30 T 900 30 T 1050 30 T 1200 30 T 1350 30 T 1500 30 V60 H0z"/>' +
      '<path opacity="' + op + '" d="M0 40 Q 75 24 150 40 T 300 40 T 450 40 T 600 40 T 750 40 T 900 40 T 1050 40 T 1200 40 T 1350 40 T 1500 40 V60 H0z"/></g></svg>';
  };
  // Destellos de sol que suben lento (como reflejos en el agua). Se frenan si no se ven.
  var reflejos = function (cont, cant, fijo) {
    if (reduce || !cont) return;
    var cv = document.createElement('canvas'); cv.className = 'cv-ref' + (fijo ? ' fijo' : ''); (fijo ? document.body : cont).appendChild(cv);
    var cx = cv.getContext('2d'), W, H, dpr = Math.min(2, devicePixelRatio || 1), P = [], vis = true;
    var med = function () { W = fijo ? innerWidth : cont.clientWidth; H = fijo ? innerHeight : cont.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    med(); addEventListener('resize', med); if (!fijo && 'ResizeObserver' in window) new ResizeObserver(med).observe(cont);
    for (var i = 0; i < cant; i++) P.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.6, v: .15 + Math.random() * .35, o: Math.random() * 6.28, a: .35 + Math.random() * .5 });
    if (!fijo && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }).observe(cont);
    (function loop(t) {
      requestAnimationFrame(loop); if (!vis || document.hidden) return;
      cx.clearRect(0, 0, W, H);
      P.forEach(function (p) {
        p.y -= p.v; p.x += Math.sin(t / 1800 + p.o) * .25; if (p.y < -8) { p.y = H + 8; p.x = Math.random() * W; }
        var a = p.a * (.45 + .55 * Math.sin(t / 520 + p.o * 3));
        var g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2);
        g.addColorStop(0, 'rgba(255,244,214,' + a + ')'); g.addColorStop(.4, 'rgba(255,207,122,' + a * .55 + ')'); g.addColorStop(1, 'rgba(255,207,122,0)');
        cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, p.r * 3.2, 0, 6.283); cx.fill();
      });
    })(0);
  };
  var rayito = function (x, y) {
    if (reduce) return;
    for (var i = 0; i < 14; i++) {
      var e = document.createElement('i'), a = Math.random() * 6.283, d = 40 + Math.random() * 80;
      e.className = 'cv-chis'; e.style.cssText = 'left:' + x + 'px;top:' + y + 'px;--x:' + (Math.cos(a) * d).toFixed(0) + 'px;--y:' + (Math.sin(a) * d - 20).toFixed(0) + 'px;animation-delay:' + (Math.random() * .12).toFixed(2) + 's;background:' + (Math.random() < .5 ? SOL : SOL2);
      document.body.appendChild(e); setTimeout(function (el) { el.remove(); }.bind(null, e), 1300);
    }
  };

  css('cv-base',
    '.cv-ref{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}.cv-ref.fijo{position:fixed;z-index:40}' +
    '.cv-solico{width:13px;height:13px;vertical-align:-2px;margin-right:6px;color:' + AC + ';animation:cvGira 14s linear infinite}' +
    '@keyframes cvGira{to{transform:rotate(360deg)}}' +
    '.cv-olas{position:absolute;left:0;right:0;bottom:-1px;width:100%;height:34px;z-index:4;pointer-events:none}' +
    '.cv-olas g{animation:cvOla 9s linear infinite}@keyframes cvOla{to{transform:translateX(-300px)}}' +
    '.cv-chis{position:fixed;z-index:99999;width:7px;height:7px;margin:-3px 0 0 -3px;border-radius:50%;pointer-events:none;box-shadow:0 0 10px 2px rgba(255,207,122,.7);animation:cvChis 1.1s cubic-bezier(.2,.7,.3,1) both}' +
    '@keyframes cvChis{0%{transform:translate(0,0) scale(.3);opacity:1}100%{transform:translate(var(--x),var(--y)) scale(1);opacity:0}}' +
    '.cv-sello{position:absolute;z-index:6;pointer-events:none;display:inline-flex;align-items:center;gap:6px;padding:7px 12px 7px 10px;border-radius:999px;background:rgba(17,17,17,.82);color:' + SOL2 + ';font:600 10px/1 ' + TIT + ';letter-spacing:.18em;text-transform:uppercase;backdrop-filter:blur(4px)}' +
    '.cv-sello .cv-solico{color:' + SOL + ';margin:0;width:14px;height:14px}' +
    '@media(prefers-reduced-motion:reduce){.cv-solico,.cv-olas g,.cv-sol{animation:none!important}}'
  );

  if (TPL === 'home') home();
  if (TPL === 'product') ficha();
  if (TPL === 'category' || TPL === 'search') lista();
  carrito();

  // ======================= INICIO: "Sol de verano" =======================
  function home() {
    var w = document.querySelector('.cl-w'); if (!w) { setTimeout(home, 400); return; }
    if (w.querySelector('.cv-sol')) return;
    var hero = w.querySelector('.cl-hero');
    css('cv-home',
      '.cv-sol{position:absolute;right:-18%;top:-14%;width:78vw;max-width:520px;aspect-ratio:1;border-radius:50%;z-index:1;pointer-events:none;background:radial-gradient(circle,rgba(255,232,184,.55) 0,rgba(255,207,122,.32) 28%,rgba(255,180,90,.12) 50%,transparent 70%);mix-blend-mode:screen;animation:cvResp 6s ease-in-out infinite}' +
      '.cv-sol:before{content:"";position:absolute;inset:-30%;background:repeating-conic-gradient(from 0deg,rgba(255,232,184,.14) 0 4deg,transparent 4deg 18deg);border-radius:50%;-webkit-mask:radial-gradient(circle,#000 20%,transparent 68%);mask:radial-gradient(circle,#000 20%,transparent 68%);animation:cvGira 60s linear infinite}' +
      '@keyframes cvResp{0%,100%{transform:scale(.94);opacity:.85}50%{transform:scale(1.05);opacity:1}}' +
      '.cv-fr{display:block;font:400 clamp(44px,13vw,70px)/1 ' + SCR + ';color:' + SOL2 + ';text-shadow:0 2px 18px rgba(0,0,0,.4);margin:0 0 4px -2px;clip-path:inset(0 100% 0 0);transition:clip-path 2s cubic-bezier(.6,0,.2,1) .4s}' +
      '.cl-hero.cl-in .cv-fr,.cv-fr.on{clip-path:inset(0 -10% 0 0)}' +
      '.cl-wm .cv-fr2{display:block;font:400 clamp(34px,10vw,54px)/1 ' + SCR + ';color:' + AC + ';margin-bottom:6px}' +
      '.cv-onda{position:relative;overflow:hidden}' +
      // La caja de WhatsApp tenía el regalo navideño (verde con cinta roja): pasa a atardecer de playa
      '.cl-wa .cj{background:radial-gradient(120% 90% at 50% 0%,#f6cf8c,#d9a86a 38%,#8a5a34 75%,#3b2616)!important;box-shadow:0 0 0 1.5px #ffe8b8 inset,0 20px 50px -20px rgba(0,0,0,.7)!important}' +
      '.cl-wa .rb{display:none!important}.cl-wa .in:before{background:rgba(20,12,6,.55)!important}'
    );
    if (hero) {
      if (getComputedStyle(hero).position === 'static') hero.style.position = 'relative';
      hero.insertAdjacentHTML('afterbegin', '<span class="cv-sol"></span>');
      hero.insertAdjacentHTML('beforeend', OLAS('#ffffff', .9));
      reflejos(hero, 34);
      var eb = hero.querySelector('.cl-eb');
      if (eb) { eb.insertAdjacentHTML('beforebegin', '<span class="cv-fr">' + esc(FRASE) + '</span>'); eb.insertAdjacentHTML('afterbegin', SOLICO); }
      setTimeout(function () { var f = hero.querySelector('.cv-fr'); if (f) f.classList.add('on'); }, 900);
    }
    // Sol en las etiquetas de cada sección
    [].forEach.call(w.querySelectorAll('.cl-hd .cl-eb'), function (e) { if (e.textContent.trim() && !e.querySelector('.cv-solico')) e.insertAdjacentHTML('afterbegin', SOLICO); });
    // Reflejos en los bloques oscuros (packs, WhatsApp, marca)
    [].forEach.call(w.querySelectorAll('.cl-wa .cj, .cl-wm'), function (b) { if (getComputedStyle(b).position === 'static') b.style.position = 'relative'; reflejos(b, 22); });
    var wm = w.querySelector('.cl-wm'); if (wm && !wm.querySelector('.cv-fr2')) wm.insertAdjacentHTML('afterbegin', '<span class="cv-fr2">' + esc(FRASE) + '</span>');
    // Sello de temporada sobre las fotos de las tarjetas que vayan llegando
    var sellar = function () {
      [].forEach.call(w.querySelectorAll('.cl-pc .f:not(.cv-ok)'), function (f, i) {
        f.classList.add('cv-ok'); if (i % 3) return;
        if (getComputedStyle(f).position === 'static') f.style.position = 'relative';
        f.insertAdjacentHTML('beforeend', '<span class="cv-sello" style="left:8px;bottom:8px;padding:5px 9px 5px 7px;font-size:8.5px">' + SOLICO + esc(SELLO) + '</span>');
      });
    };
    sellar(); setInterval(sellar, 1500);
  }

  // ======================= LISTAS: olas bajo el título =======================
  function lista() {
    var h = document.querySelector('h1'); if (!h || h.querySelector('.cv-solico')) return;
    h.insertAdjacentHTML('afterbegin', SOLICO.replace('class="cv-solico"', 'class="cv-solico" style="width:22px;height:22px;margin-right:10px;vertical-align:-1px"'));
  }

  // ======================= FICHA: sello y reflejos =======================
  function ficha() {
    var gal = document.querySelector('[data-store^="product-image"]');
    if (gal && !gal.querySelector('.cv-sello')) {
      if (getComputedStyle(gal).position === 'static') gal.style.position = 'relative';
      gal.insertAdjacentHTML('beforeend', '<span class="cv-sello" style="left:12px;top:12px">' + SOLICO + esc(SELLO) + '</span>');
    }
    var bt = document.querySelector('.js-addtocart');
    if (bt && !bt.__cv) { bt.__cv = 1; bt.addEventListener('click', function (e) { var r = bt.getBoundingClientRect(); rayito(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2); }); }
  }

  // ======================= CARRITO: "Tu bolsa de verano" =======================
  function carrito() {
    var m = document.querySelector('#modal-cart'); if (!m) return;
    css('cv-cart',
      '#modal-cart .cv-ch{display:block;font:400 30px/1 ' + SCR + ';color:' + AC + ';margin:0 0 2px}' +
      '#modal-cart .cv-cb{position:relative;display:flex;align-items:center;gap:10px;margin:10px 0;padding:12px 14px;border-radius:14px;background:linear-gradient(120deg,' + ARENA + ',#fff7ea);color:#111;font:500 13px/1.4 Inter,system-ui,sans-serif;overflow:hidden}' +
      '#modal-cart .cv-cb .cv-solico{width:22px;height:22px;margin:0;color:#e0a04a}' +
      '#modal-cart .cv-cb b{font-weight:700}'
    );
    var poner = function () {
      var hd = m.querySelector('.modal-header .text-center') || m.querySelector('.modal-header');
      if (hd && !m.querySelector('.cv-ch')) hd.insertAdjacentHTML('afterbegin', '<span class="cv-ch">' + esc(FRASE) + '</span>');
      var tc = m.querySelector('.js-cart-total-container');
      if (tc && VR.carrito !== false && !m.querySelector('.cv-cb')) tc.insertAdjacentHTML('beforebegin', '<div class="cv-cb">' + SOLICO + '<span>' + (VR.carritoTexto || '<b>Tu look de verano</b> sale con envío a todo el país') + '</span></div>');
    };
    poner(); setInterval(poner, 1500);
  }
})();
