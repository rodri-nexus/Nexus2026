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
      html += '<section class="nvh-sec nvh-gw-s"' + (n ? '' : ' id="nvx-grilla"') + '><div class="nvh-in">' + (G.titulo ? '<h2 class="nvh-gw-h">' + hEsc(G.titulo) + '</h2>' : '') +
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
        M + '.js-ajax-cart-list .cart-item{display:grid!important;grid-template-columns:92px minmax(0,1fr);gap:14px;margin:0 0 10px!important;padding:12px!important;background:#fff;border-radius:18px;color:' + NOC + '}' +
        M + '.cart-item-image-container{width:92px!important;min-width:92px}' + M + '.cart-item-image-container img{width:92px!important;height:92px!important;object-fit:cover;border-radius:12px}' +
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
          '<a class="on" href="#" data-nvx-hg="comprar"><div class="tp"><div><b>Pago online</b><span>' + hEsc(MP.length ? MP.map(nombrePago).join(', ').replace(/, ([^,]*)$/, ' o $1') : 'Tarjeta o Mercado Pago') + '</span></div><strong class="nvx-hg-tt"></strong></div><div class="bt">Iniciar compra <span>→</span></div></a>' +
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
        if (ms.every(function (m) { return m.target.closest && m.target.closest('.nvx-cg, .nvx-cg-d, .nvx-hg-pg, .nvx-hg-cnt'); })) return;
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
  //   foto | video + poster, sonido: true, sello, etiqueta, titulo, destacado, serif: true, texto, cita, boton, url }]
  function initBloques() {
    var B = NEVUX.bloques;
    if (!B || !B.length || document.querySelector('.nvx-bq')) return;
    var esHome = window.LS && LS.template === 'home', esProd = !!document.querySelector('#single-product, [data-store^="product-detail"], .js-product-detail');
    var lista = B.filter(function (b) { var pg = b.pagina || 'todas'; return pg === 'todas' || (pg === 'home' && esHome) || (pg === 'producto' && esProd); });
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

;/* Nevux · Nazarena Accesorios — capa propia de la tienda (lee NEVUX_CFG.nazarena)
   1) Identidad: cabecera celeste con tinta oscura, títulos Domine, contraste cuidado.
   2) Ficha mayorista: material, cuidados, cuánto podés ganar, cómo comprar por mayor, fallas y clientas.
   3) Edición Fiestas (solo entre navidad.desde y navidad.hasta): estética de joyería, con destellos,
      reflejo de luz sobre las fotos, estuche con lo más vendido y cuenta regresiva a Nochebuena. */
(function () {
  var N = (window.NEVUX_CFG || {}).nazarena; if (!N || window.__nzOk) return; window.__nzOk = 1;
  var TINTA = N.tinta || '#0b2a3c', CIRUELA = N.ciruela || '#0077b3', FUCSIA = N.acento || '#ff009b', CELESTE = N.cabecera || '#00c1ff',
    AGUA = N.fondo || '#eef9fa', ORO = '#e2c27a', ORO2 = '#b8923f';
  var TF = '"' + (N.titulos || 'Domine') + '",Georgia,serif', BF = '"' + (N.texto || 'Roboto') + '",Arial,sans-serif';
  var nav = N.navidad, ahora = Date.now();
  var esNav = !!nav && (!nav.desde || ahora >= new Date(nav.desde).getTime()) && (!nav.hasta || ahora <= new Date(nav.hasta).getTime());
  var esProd = /\/productos\/[^/]+/.test(location.pathname), esHome = /^\/?$/.test(location.pathname);
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var plata = function (n) { return '$' + Math.round(n).toLocaleString('es-AR'); };
  function css(id, s) { if (document.getElementById(id)) return; var e = document.createElement('style'); e.id = id; e.textContent = s; document.head.appendChild(e); }
  var f = document.createElement('link'); f.rel = 'stylesheet';
  f.href = 'https://fonts.googleapis.com/css2?family=Domine:wght@400;500;700&family=Roboto:wght@400;500;700&display=swap'; document.head.appendChild(f);

  /* ---------- 1) Identidad ---------- */
  css('nz-base',
    'header.nvx-hd,header.nvx-hd .head-main{background:' + CELESTE + '!important}' +
    'header.nvx-hd a,header.nvx-hd .nav-list-link,header.nvx-hd svg,header.nvx-hd .nvx-hd-n{color:' + TINTA + '!important;fill:' + TINTA + '!important}' +
    'body,.nvh-p,.nvh-faq-s details div{font-family:' + BF + '}' +
    '.nvh summary{font-family:' + BF + '!important;text-transform:none!important;font-weight:600!important;letter-spacing:0!important;font-size:16px!important}' +
    '.nvp h1,.nvh-hero h1{font-size:clamp(42px,12vw,64px)!important;line-height:1.02!important}.nvp .nz-ed{color:' + ORO + '}.nvp .nz-ed:before,.nvp .nz-ed:after{background:linear-gradient(90deg,transparent,' + ORO + ')}' +
    '.nvh-cats-t b{font-family:' + TF + '!important;text-transform:none!important;font-size:20px!important;letter-spacing:0!important}.nvh-cats-t small,.nvh-cats-t span{color:rgba(255,255,255,.88)!important}' +
    '.nvh-cats-t{display:grid!important;grid-template-columns:1fr 1fr!important;gap:12px!important}.nvh-cats-t>a{width:auto!important;aspect-ratio:4/5}' +
    // Detalles del collar: la línea y los puntos en el color de acento, sobre fondo claro
    'html body .nvh-ben,html body .nv-rp,html body .nvh-sec.nvh-gw-s,html body .nvh-sec.nvh-pw-s,html body .nvh-sec.nvh-cg-s,html body .nvx-rel{background-color:' + AGUA + '!important}.nvh-pw-i b{font-family:' + TF + '!important;text-transform:none!important;font-size:18px!important}');
  function letra() {
    $$('h1,h2').forEach(function (h) { h.style.setProperty('font-family', TF, 'important'); h.style.setProperty('text-transform', 'none', 'important'); h.style.setProperty('letter-spacing', '-.01em', 'important'); h.style.setProperty('font-weight', '700', 'important'); });
  }

  // Detalles de la pieza: pines numerados sobre la foto y leyenda debajo (sin líneas que crucen la foto)
  function detalles() {
    var box = $('.nvh-pw'); if (!box || box.getAttribute('data-nz')) return;
    var items = $$('.nvh-pw-i', box).filter(function (x) { return x.querySelector('b'); }); if (!items.length) return;
    box.setAttribute('data-nz', '1');
    var leg = document.createElement('ol'); leg.className = 'nz-leg';
    items.sort(function (a, b) { return +a.getAttribute('data-i') - +b.getAttribute('data-i'); }).forEach(function (it, k) {
      var i = it.getAttribute('data-i'), pin = box.querySelector('.nvh-pw-p[data-i="' + i + '"]'); if (pin) pin.setAttribute('data-n', k + 1);
      var li = document.createElement('li'); li.setAttribute('data-n', k + 1); li.innerHTML = '<b>' + esc(it.querySelector('b').textContent) + '</b><span>' + esc((it.querySelector('p') || {}).textContent || '') + '</span>'; leg.appendChild(li);
    });
    $$('.nvh-pw-r', box).forEach(function (r) { r.style.display = 'none'; });
    box.appendChild(leg); box.classList.add('nz-pw');
  }
  css('nz-pw',
    '.nz-pw>svg{display:none!important}.nz-pw .nvh-pw-f{margin:18px 0 0;border-radius:20px;overflow:hidden;box-shadow:0 20px 40px -26px rgba(11,42,60,.6)}' +
    '.nz-pw .nvh-pw-p{width:30px;height:30px;margin:-15px 0 0 -15px;background:' + CIRUELA + ';border:2px solid #fff;display:grid;place-items:center}' +
    '.nz-pw .nvh-pw-p:after{content:attr(data-n);position:static;width:auto;height:auto;margin:0;background:none;color:#fff;font:700 13px/1 ' + TF + '}' +
    '.nz-leg{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:10px}' +
    '.nz-leg li{display:grid;grid-template-columns:30px 1fr;column-gap:12px;align-items:start;padding:12px 14px;border-radius:14px;background:#fff}' +
    '.nz-leg li:before{content:attr(data-n);grid-row:span 2;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:' + CIRUELA + ';color:#fff;font:700 13px/1 ' + TF + '}' +
    '.nz-leg b{font:700 17px/1.2 ' + TF + ';color:' + TINTA + '}.nz-leg span{font:400 13.5px/1.4 ' + BF + ';color:#4f6672}' +
    '@media (min-width:768px){.nz-leg{grid-template-columns:repeat(3,1fr)}}');

  /* ---------- 2) Ficha mayorista ---------- */
  var IC = {
    capa: '<svg viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
    gota: '<svg viewBox="0 0 24 24"><path d="M12 3s6 7 6 11a6 6 0 01-12 0c0-4 6-11 6-11z"/><path d="M4 4l16 16"/></svg>',
    brillo: '<svg viewBox="0 0 24 24"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>',
    bolsa: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>',
    meta: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
    camion: '<svg viewBox="0 0 24 24"><path d="M2 6h12v10H2z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
    camara: '<svg viewBox="0 0 24 24"><path d="M4 7h4l2-2h4l2 2h4v12H4z"/><circle cx="12" cy="13" r="4"/></svg>',
    cambio: '<svg viewBox="0 0 24 24"><path d="M4 9h13l-3-3M20 15H7l3 3"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>'
  };
  function precio() {
    var e = $('.js-price-display, [data-store^="product-price"] .js-price-display, #price_display');
    var t = e ? e.textContent : ''; var n = parseFloat(t.replace(/[^\d,]/g, '').replace(',', '.'));
    return isFinite(n) && n > 0 ? n : 0;
  }
  function ficha() {
    if (!esProd || $('.nz-fi')) return;
    var desc = $('[data-store^="product-description"] .user-content, [data-store^="product-description"], .js-product-description');
    // Sin descripción cargada en Tiendanube igual se arma la ficha completa (debajo del formulario)
    if (!desc && !$('.nz-ff, .js-product-form, form[data-store^="product-form"]')) return;
    var texto = desc ? desc.textContent || '' : '', titulo = ($('h1') || {}).textContent || '';
    var mm = texto.match(/Material\s*:\s*([^\n\r]+?)(?:\s{2,}|¿|$)/i); var material = mm ? mm[1].trim() : '';
    var fuente = (material + ' ' + titulo + ' ' + texto.slice(0, 200)).toLowerCase();
    var tipo = /blanco|plata|plateado/.test(fuente) ? 'blanco' : /dorado|oro/.test(fuente) ? 'dorado' : /acero/.test(fuente) ? 'acero' : '';
    var M = N.ficha || {};
    var matTxt = tipo === 'dorado' ? 'Acero quirúrgico bañado en una capa de oro.' : tipo === 'blanco' ? 'Acero quirúrgico bañado en plata.' : 'El material de todas nuestras piezas: firme y pensado para el uso de todos los días.';
    var p = precio(), fotos = (M.clientas || []);
    var h = '<div class="nz-fi">';
    // La pieza: qué es, cómo se vende y sus fotos de cerca (las mismas de la tienda, más grandes)
    var fte = (titulo + ' ' + $$('.breadcrumbs a, .breadcrumb a, [data-store^="breadcrumb"] a').map(function (a) { return a.textContent; }).join(' ')).toLowerCase();
    var PZ = [
      [/conjunto|set\b/, 'Conjunto', 'Un conjunto listo para regalar', 'Viene combinado: tu clienta se lleva el look completo sin tener que elegir. Es de lo más fácil de vender en fechas especiales.'],
      [/tobiller/, 'Tobillera', 'El accesorio del verano', 'Se usa con sandalias, en la playa y en la pileta. Es una pieza que se vende sola en temporada.'],
      [/anillo/, 'Anillo', 'Un anillo para combinar', 'Se usa solo o en capas con otros anillos. Ideal para armar combos en tu vidriera.'],
      [/aro|argolla|abridor|colgante/, 'Aros', 'Los aros que completan el look', 'Un detalle que se nota y se regala fácil. Sumalos a tu pedido para ofrecer variedad a tus clientas.'],
      [/pulsera|esclava|brazalete/, 'Pulsera', 'Una pulsera para usar todos los días', 'Va sola o en capas con otras pulseras. Es de las piezas que más se combinan.'],
      [/dije/, 'Dije', 'Un dije con significado', 'Se suma a una cadena y queda listo para regalar. Ideal para tus clientas que buscan algo personal.'],
      [/cadena/, 'Cadena', 'La base de cualquier look', 'Se usa sola o con un dije. Es un clásico que siempre tiene salida.'],
      [/collar|gargantilla|choker/, 'Collar', 'Un collar que se luce', 'Se usa solo o en capas con otras cadenas. Es la pieza que más se ve, y la que más se regala.']
    ];
    var pz = null; for (var q = 0; q < PZ.length; q++) if (PZ[q][0].test(fte)) { pz = PZ[q]; break; }
    var vistas = {}, fotosP = [];
    $$('.js-product-slide img, [data-store^="product-image"] img').forEach(function (im) {
      var ss = (im.getAttribute('data-srcset') || im.getAttribute('srcset') || '').split(',').map(function (x) { return x.trim().split(' ')[0]; }).filter(Boolean);
      var u = ss.length ? ss[ss.length - 1] : (im.getAttribute('data-src') || im.getAttribute('src') || '');
      if (!u || !/\/products\//.test(u)) return; if (u.indexOf('//') === 0) u = 'https:' + u;
      var k = u.replace(/-\d+-\d+\.(webp|jpe?g|png)$/i, ''); if (vistas[k]) return; vistas[k] = 1; fotosP.push(u);
    });
    if (pz || fotosP.length > 1) {
      h += '<section class="nz-b nz-cl nz-pz"><div class="nz-eb">' + esc(pz ? 'La pieza · ' + pz[1] : 'La pieza') + '</div><h3>' + esc(pz ? pz[2] : 'Mirala de cerca') + '</h3>' +
        (pz ? '<p class="nz-l">' + esc(pz[3]) + '</p>' : '') +
        (fotosP.length > 1 ? '<div class="nz-pz-g">' + fotosP.slice(0, 4).map(function (u, i) { return '<img src="' + esc(u) + '" alt="' + esc(titulo.trim()) + ' · foto ' + (i + 1) + '" loading="lazy">'; }).join('') + '</div>' : '') +
        '<div class="nz-pz-t"><span>' + IC.brillo + 'Acero quirúrgico</span><span>' + IC.camion + 'Envíos a todo el país</span></div></section>';
    }
    // Material + cuidados
    h += '<section class="nz-b nz-cl"><div class="nz-eb">El material</div><h3>' + esc(material || (tipo === 'blanco' ? 'Acero blanco' : tipo === 'dorado' ? 'Acero dorado' : 'Acero quirúrgico')) + '</h3><p class="nz-l">' + esc(matTxt) + '</p>' +
      '<div class="nz-g3">' +
      '<div class="nz-c"><i>' + IC.brillo + '</i><b>No se oxida</b><span>Pero necesita cuidados para que no pierda el baño.</span></div>' +
      '<div class="nz-c"><i>' + IC.gota + '</i><b>Lejos del agua</b><span>No lo expongas a químicos, agua, jabón ni perfumes.</span></div>' +
      '<div class="nz-c"><i>' + IC.capa + '</i><b>Dorado y blanco</b><span>Dorado: baño de oro. Blanco: baño de plata.</span></div>' +
      '</div></section>';
    // Cuánto podés ganar (sugerencia de precios de la tienda: margen de 100% a 300%)
    if (p) h += '<section class="nz-b nz-os"><div class="nz-eb">Sugerencia de precios</div><h3>Cuánto podés <em>ganar</em> revendiéndolo</h3>' +
      '<div class="nz-gan"><div><small>Lo comprás a</small><b>' + plata(p) + '</b></div><span class="nz-fl">→</span><div><small>Lo podés vender entre</small><b>' + plata(p * 2) + ' <em>y</em> ' + plata(p * 4) + '</b></div></div>' +
      '<div class="nz-bar"><i style="width:100%"></i><span>100%</span><span>300%</span></div>' +
      '<ul><li>Con un margen de 100% a 300%, según tu objetivo de ventas, tu público y la rotación de tus productos.</li><li>Cuanto más exclusivo es el producto, mayor ganancia podés hacer.</li></ul></section>';
    // Cómo comprar por mayor
    h += '<section class="nz-b nz-cl"><div class="nz-eb">Comprar por mayor</div><h3>Así de simple es armar tu pedido</h3><ol class="nz-pasos">' +
      '<li><i>' + IC.bolsa + '</i><div><b>Elegí y combiná</b><span>Mezclá collares, aros, pulseras y anillos como quieras.</span></div></li>' +
      '<li><i>' + IC.meta + '</i><div><b>Llegá a la compra mínima</b><span>' + esc(M.minimo || '$20.000') + ' en total, combinando productos.</span></div></li>' +
      '<li><i>' + IC.camion + '</i><div><b>Lo recibís en todo el país</b><span>' + esc(M.envio || 'Envío gratis a sucursal desde $80.000 y a domicilio desde $110.000.') + '</span></div></li></ol></section>';
    // Si llega con falla
    h += '<section class="nz-b nz-fa"><div class="nz-fa-i">' + IC.cambio + '</div><div><div class="nz-eb">Si algo llega con falla</div><h3>Te lo cambiamos</h3>' +
      '<p>Dentro de los 10 días de hecho el pedido podés reclamar lo que vino fallado de fábrica. Solo te pedimos una foto para hacer el cambio.</p></div></section>';
    // Lo que dicen las clientas (capturas reales que publica la tienda)
    if (fotos.length) h += '<section class="nz-b nz-cl"><div class="nz-eb">Clientas reales</div><h3>Lo que dicen de nosotras</h3><div class="nz-sw">' +
      fotos.map(function (u) { return '<img src="' + esc(u) + '" alt="Mensaje de una clienta" loading="lazy">'; }).join('') + '</div>' +
      (M.instagram ? '<a class="nz-ig" href="' + esc(M.instagram) + '" target="_blank" rel="noopener">' + IC.ig + 'Conocenos en Instagram</a>' : '') + '</section>';
    h += '</div>';
    var caja = document.createElement('div'); caja.innerHTML = h; var nodo = caja.firstChild;
    // La descripción original (texto en imagen y capturas sueltas) queda reemplazada por la versión diseñada
    if (desc) desc.style.display = 'none';
    var tras = $('.nz-ff') || $('.js-product-form, form[data-store^="product-form"]');
    if (tras && tras.parentNode) tras.parentNode.insertBefore(nodo, tras.nextSibling); else if (desc) desc.parentNode.insertBefore(nodo, desc.nextSibling);
    var obs = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('nz-on'); obs.unobserve(e.target); } }); }, { threshold: .2 });
    $$('.nz-b', nodo).forEach(function (b) { obs.observe(b); });
  }
  css('nz-ficha',
    '.nz-fi{margin:18px 0 8px;display:grid;gap:14px;text-align:left;font-family:' + BF + '}' +
    '.nz-b{border-radius:20px;padding:22px 18px;opacity:0;transform:translateY(16px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.8,.2,1)}.nz-b.nz-on{opacity:1;transform:none}' +
    '.nz-cl{background:#fff;color:' + TINTA + ';border:1px solid rgba(11,42,60,.08);box-shadow:0 14px 30px -22px rgba(11,42,60,.35)}' +
    '.nz-os{background:radial-gradient(120% 90% at 100% 0%,#00a6e6 0%,' + CIRUELA + ' 60%);color:#fff}' +
    '.nz-eb{display:flex;align-items:center;gap:10px;margin:0 0 8px;font:700 11px/1 ' + BF + ';letter-spacing:.22em;text-transform:uppercase;color:' + FUCSIA + '}.nz-eb:before{content:"";width:22px;height:1.5px;background:currentColor}' +
    '.nz-os .nz-eb{color:' + CELESTE + '}' +
    '.nz-b h3{margin:0 0 8px;font:700 24px/1.15 ' + TF + ';letter-spacing:-.01em;color:inherit}.nz-b h3 em{font-style:italic;color:' + FUCSIA + '}.nz-os h3 em{color:' + ORO + '}' +
    '.nz-l{margin:0 0 14px;color:#4f6672;font-size:15px}' +
    '.nz-g3{display:grid;gap:10px}.nz-c{display:grid;grid-template-columns:40px 1fr;column-gap:12px;align-items:center;padding:12px;border-radius:14px;background:' + AGUA + '}' +
    '.nz-c i,.nz-pasos i{grid-row:span 2;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:#fff;color:' + FUCSIA + ';box-shadow:0 4px 12px -6px rgba(214,90,146,.5)}' +
    '.nz-fi svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}' +
    '.nz-c b,.nz-pasos b{font-size:15px;color:' + TINTA + '}.nz-c span,.nz-pasos span{font-size:13.5px;color:#4f6672;line-height:1.4}' +
    '.nz-gan{display:grid;grid-template-columns:1fr auto 1.5fr;align-items:center;gap:8px;margin:14px 0 12px}.nz-gan small{display:block;font-size:11.5px;letter-spacing:.06em;color:rgba(255,255,255,.7);margin-bottom:4px}' +
    '.nz-gan b{font:700 22px/1.1 ' + TF + ';color:#fff}.nz-gan b em{font:italic 400 15px ' + TF + ';color:rgba(255,255,255,.7)}.nz-gan>div:last-child b{color:' + ORO + '}.nz-fl{color:' + CELESTE + ';font-size:20px}' +
    '.nz-bar{position:relative;height:6px;border-radius:9px;background:rgba(255,255,255,.12);margin:4px 0 22px}.nz-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:9px;background:linear-gradient(90deg,' + CELESTE + ',' + FUCSIA + ',' + ORO + ');transform-origin:left;transform:scaleX(0);transition:transform 1.4s .3s cubic-bezier(.2,.8,.2,1)}.nz-on .nz-bar i{transform:scaleX(1)}' +
    '.nz-bar span{position:absolute;top:11px;font-size:11px;color:rgba(255,255,255,.65)}.nz-bar span:first-of-type{left:0}.nz-bar span:last-of-type{right:0}' +
    '.nz-os ul{margin:0;padding:0 0 0 18px;color:rgba(255,255,255,.85);font-size:14px;line-height:1.5}.nz-os li{margin:0 0 6px}.nz-os li::marker{color:' + FUCSIA + '}' +
    '.nz-pasos{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:12px;counter-reset:p}.nz-pasos li{display:grid;grid-template-columns:40px 1fr;gap:12px;align-items:center}' +
    '.nz-pasos div{display:flex;flex-direction:column;gap:2px}' +
    '.nz-fa{display:grid;grid-template-columns:52px 1fr;gap:14px;align-items:start;background:' + FUCSIA + ';color:#fff}.nz-fa .nz-eb{color:#fff}.nz-fa p{margin:0;font-size:14.5px;line-height:1.45;color:rgba(255,255,255,.92)}' +
    '.nz-fa-i{display:grid;place-items:center;width:52px;height:52px;border-radius:16px;background:rgba(255,255,255,.18)}.nz-fa-i svg{width:26px;height:26px;fill:none;stroke:#fff;stroke-width:1.8}' +
    '.nz-sw{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;margin:8px -18px 0;padding:4px 18px 10px;scrollbar-width:none}.nz-sw::-webkit-scrollbar{display:none}' +
    '.nz-sw img{flex:none;width:72%;max-width:300px;border-radius:14px;scroll-snap-align:start;box-shadow:0 10px 24px -14px rgba(11,42,60,.5);background:' + AGUA + '}' +
    '.nz-pz-g{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:4px 0 12px}.nz-pz-g img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px;background:' + AGUA + '}' +
    '.nz-pz-g img:first-child:nth-last-child(odd),.nz-pz-g img:first-child:nth-last-child(3){grid-column:1/-1;aspect-ratio:4/3}' +
    '.nz-pz-t{display:flex;flex-wrap:wrap;gap:8px}.nz-pz-t span{display:inline-flex;align-items:center;gap:6px;padding:7px 11px;border-radius:999px;background:' + AGUA + ';color:' + TINTA + ';font:600 12.5px ' + BF + '}.nz-pz-t svg{width:15px;height:15px;color:' + FUCSIA + '}' +
    '.nz-ig{display:inline-flex;align-items:center;gap:8px;margin-top:10px;padding:11px 16px;border-radius:999px;background:' + TINTA + ';color:#fff!important;font:600 13.5px ' + BF + ';text-decoration:none!important}.nz-ig svg{stroke:#fff}' +
    '@media (min-width:768px){.nz-g3{grid-template-columns:repeat(3,1fr)}.nz-c{grid-template-columns:1fr}.nz-c i{grid-row:auto;margin-bottom:6px}}' +
    '@media (prefers-reduced-motion:reduce){.nz-b{opacity:1;transform:none;transition:none}.nz-bar i{transform:none}}');

  /* ---------- 3) Edición Fiestas ---------- */
  var ESTRELLA = function (c) { return '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0c.6 5.2 4.2 8.8 10 10-5.8 1.2-9.4 4.8-10 10-.6-5.2-4.2-8.8-10-10C5.8 8.8 9.4 5.2 10 0z" fill="' + c + '"/></svg>'; };
  if (esNav) css('nz-fiestas',
    // Hilo bajo la cabecera: línea fina celeste → fucsia → oro con un destello que la recorre
    '.nz-hilo{position:relative;height:3px;background:linear-gradient(90deg,' + CELESTE + ',' + FUCSIA + ' 50%,' + ORO + ');overflow:hidden;z-index:30}' +
    '.nz-hilo:after{content:"";position:absolute;top:0;bottom:0;width:90px;left:-90px;background:linear-gradient(90deg,transparent,#fff,transparent);animation:nzHilo 4.5s ease-in-out infinite}' +
    '@keyframes nzHilo{0%{left:-90px}60%,100%{left:100%}}' +
    // Sello de la portada
    '.nz-ed{display:flex;align-items:center;gap:10px;margin:0 0 14px;color:' + ORO2 + ';font:italic 500 15px/1 ' + TF + '}.nz-ed:before,.nz-ed:after{content:"";height:1px;width:26px;background:linear-gradient(90deg,transparent,' + ORO2 + ')}.nz-ed:after{transform:scaleX(-1)}' +
    '.nz-ed svg{width:12px;height:12px}' +
    '.nz-dst{position:absolute;inset:0;pointer-events:none;z-index:2;overflow:hidden}.nz-dst i{position:absolute;width:var(--s);height:var(--s);opacity:0;animation:nzTw var(--d) ease-in-out infinite;animation-delay:var(--r)}.nz-dst svg{width:100%;height:100%;display:block}' +
    '@keyframes nzTw{0%,100%{opacity:0;transform:scale(.3) rotate(0)}45%{opacity:1;transform:scale(1) rotate(45deg)}70%{opacity:.2}}' +
    // Reflejo de luz sobre las fotos de producto, como en una vidriera de joyería
    '.nz-rf{position:relative;overflow:hidden}.nz-rf:after{content:"";position:absolute;inset:-20%;pointer-events:none;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.55) 50%,transparent 60%);transform:translateX(-120%);animation:nzRf 7s ease-in-out infinite;animation-delay:var(--r,0s)}' +
    '@keyframes nzRf{0%,72%{transform:translateX(-120%)}86%,100%{transform:translateX(120%)}}' +
    // Estuche de fiestas
    '.nz-es{position:relative;overflow:hidden;padding:46px 18px 40px;background:radial-gradient(90% 60% at 50% 0%,#00a6e6 0%,' + CIRUELA + ' 55%,#005a88 100%);color:#fff;text-align:center}' +
    '.nz-es:before{content:"";position:absolute;inset:12px;border:1px solid rgba(226,194,122,.35);border-radius:24px;pointer-events:none}' +
    '.nz-es .nz-ed{justify-content:center;color:' + ORO + '}.nz-es .nz-ed:before,.nz-es .nz-ed:after{background:linear-gradient(90deg,transparent,' + ORO + ')}' +
    '.nz-es h2{margin:0 auto 10px;max-width:520px;font:700 clamp(30px,8.4vw,48px)/1.06 ' + TF + ';color:#fff}.nz-es h2 em{color:' + ORO + ';font-style:italic}' +
    '.nz-es p{margin:0 auto 22px;max-width:460px;color:rgba(255,255,255,.78);font:400 15px/1.5 ' + BF + '}' +
    '.nz-caja{position:relative;width:min(320px,86%);margin:0 auto 26px;perspective:900px}' +
    '.nz-tapa{position:relative;z-index:3;height:46px;border-radius:14px 14px 6px 6px;background:linear-gradient(180deg,#f28dbb,' + FUCSIA + ' 60%,#b23f74);box-shadow:0 10px 22px -10px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.35);transform-origin:50% 100%;transition:transform 1.3s cubic-bezier(.5,0,.2,1)}' +
    '.nz-tapa:before{content:"";position:absolute;left:50%;top:0;bottom:0;width:16px;margin-left:-8px;background:linear-gradient(90deg,' + ORO2 + ',' + ORO + ',' + ORO2 + ')}' +
    '.nz-mo{position:absolute;left:50%;top:-24px;width:70px;height:34px;margin-left:-35px}.nz-mo svg{width:100%;height:100%}' +
    '.nz-es.nz-on .nz-tapa{transform:translateY(-30px) rotate(-7deg)}' +
    '.nz-fondo{position:relative;z-index:2;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:12px;border-radius:6px 6px 16px 16px;background:linear-gradient(180deg,#0088c7,#2a1442);box-shadow:inset 0 2px 14px rgba(0,0,0,.5),0 24px 40px -20px rgba(0,0,0,.7);border:1px solid rgba(226,194,122,.35)}' +
    '.nz-fondo a{display:block;aspect-ratio:1;border-radius:10px;overflow:hidden;background:#fff;opacity:0;transform:translateY(14px) scale(.9);transition:opacity .6s ease,transform .8s cubic-bezier(.2,.8,.2,1)}' +
    '.nz-es.nz-on .nz-fondo a{opacity:1;transform:none}.nz-es.nz-on .nz-fondo a:nth-child(1){transition-delay:.7s}.nz-es.nz-on .nz-fondo a:nth-child(2){transition-delay:.85s}.nz-es.nz-on .nz-fondo a:nth-child(3){transition-delay:1s}' +
    '.nz-fondo img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.nz-cr{display:flex;justify-content:center;gap:8px;margin:0 0 8px}.nz-cr span{min-width:66px;padding:10px 4px 8px;border-radius:12px;border:1px solid rgba(226,194,122,.4);background:rgba(255,255,255,.05)}' +
    '.nz-cr b{display:block;font:700 26px/1 ' + TF + ';color:#fff;font-variant-numeric:tabular-nums}.nz-cr small{font:500 10px/1 ' + BF + ';letter-spacing:.16em;text-transform:uppercase;color:' + ORO + '}' +
    '.nz-crt{margin:0 0 20px;font:500 11px/1 ' + BF + ';letter-spacing:.22em;text-transform:uppercase;color:rgba(255,255,255,.6)}' +
    '.nz-bt{display:inline-flex;align-items:center;gap:10px;padding:16px 26px;border-radius:999px;background:' + FUCSIA + ';color:#fff!important;font:700 14px/1 ' + BF + ';letter-spacing:.04em;text-decoration:none!important;box-shadow:0 12px 28px -10px rgba(214,90,146,.7)}' +
    '.nz-dat{margin:16px 0 0;font:400 12.5px/1.5 ' + BF + ';color:rgba(255,255,255,.62)}' +
    // Pie
    '.nz-pf{position:relative;padding:34px 18px 26px;text-align:center;background:' + CIRUELA + ';color:#fff;border-bottom:1px solid rgba(226,194,122,.25)}' +
    '.nz-pf b{display:block;font:italic 700 30px/1.1 ' + TF + ';color:#fff}.nz-pf span{display:block;margin-top:8px;font:400 13.5px/1.5 ' + BF + ';color:rgba(255,255,255,.72)}' +
    '.nz-pf .nz-ln{display:flex;align-items:center;justify-content:center;gap:12px;margin:0 0 12px}.nz-pf .nz-ln:before,.nz-pf .nz-ln:after{content:"";width:60px;height:1px;background:linear-gradient(90deg,transparent,' + ORO + ')}.nz-pf .nz-ln:after{transform:scaleX(-1)}.nz-pf .nz-ln svg{width:16px;height:16px}' +
    // Ficha: franja de la edición
    '.nz-ff{display:flex;align-items:center;gap:12px;margin:14px 0;padding:12px 14px;border-radius:14px;background:' + CIRUELA + ';color:#fff;font:400 13.5px/1.35 ' + BF + '}.nz-ff svg{flex:none;width:18px;height:18px}.nz-ff b{color:' + ORO + ';font-family:' + TF + '}' +
    '@media (prefers-reduced-motion:reduce){.nz-hilo:after,.nz-dst i,.nz-rf:after{animation:none}.nz-tapa{transition:none}}');

  function destellos(box, n) {
    if (!box || box.querySelector('.nz-dst')) return;
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    var d = document.createElement('div'); d.className = 'nz-dst'; var h = '';
    for (var i = 0; i < n; i++) {
      var s = 8 + Math.round(Math.random() * 12), c = i % 3 ? ORO : '#ffffff';
      h += '<i style="left:' + (4 + Math.random() * 92).toFixed(1) + '%;top:' + (4 + Math.random() * 86).toFixed(1) + '%;--s:' + s + 'px;--d:' + (3 + Math.random() * 3).toFixed(1) + 's;--r:' + (Math.random() * 5).toFixed(1) + 's">' + ESTRELLA(c) + '</i>';
    }
    d.innerHTML = h; box.appendChild(d);
  }
  function cuenta(el) {
    var fin = new Date(nav.fecha || '2026-12-24T00:00:00-03:00').getTime();
    var b = el.querySelectorAll('b');
    (function tic() { var r = Math.max(0, fin - Date.now()); var d = Math.floor(r / 864e5), hh = Math.floor(r / 36e5) % 24, mi = Math.floor(r / 6e4) % 60;
      if (b[0]) { b[0].textContent = d; b[1].textContent = ('0' + hh).slice(-2); b[2].textContent = ('0' + mi).slice(-2); } setTimeout(tic, 15000); })();
  }
  var MONO = '<svg viewBox="0 0 70 34" aria-hidden="true"><path d="M35 26C26 10 8 4 8 16c0 8 16 10 27 10zm0 0C44 10 62 4 62 16c0 8-16 10-27 10z" fill="none" stroke="' + ORO + '" stroke-width="3"/><circle cx="35" cy="26" r="5" fill="' + ORO + '"/></svg>';
  function estuche() {
    if ($('.nz-es') || !esHome) return;
    var ancla = $('.nvh-cat-s') || $('.nvh-sec:nth-of-type(3)');
    if (!ancla) return;
    var E = nav.estuche || {};
    var fotos = [], vistas = {};
    $$('.nvh-vit a[href*="/productos/"], .nvh-sec a[href*="/productos/"]').forEach(function (a) {
      var im = a.querySelector('img'); if (!im || fotos.length >= 3 || vistas[a.href]) return;
      var src = im.currentSrc || im.src; if (!src || /placeholder|data:/.test(src)) return; vistas[a.href] = 1; fotos.push([a.href, src]);
    });
    if (fotos.length < 3) return;
    var s = document.createElement('section'); s.className = 'nz-es';
    s.innerHTML = '<div class="nz-ed">' + ESTRELLA(ORO) + esc(E.etiqueta || 'Edición Fiestas') + ESTRELLA(ORO) + '</div>' +
      '<h2>' + esc(E.titulo || 'Las fiestas se venden') + ' <em>' + esc(E.destacado || 'con brillo.') + '</em></h2>' +
      '<p>' + esc(E.texto || 'Tus clientas ya están buscando qué regalar. Sumá a tu pedido lo más vendido de la temporada y llegá a Nochebuena con tu vidriera lista.') + '</p>' +
      '<div class="nz-caja"><div class="nz-tapa"><div class="nz-mo">' + MONO + '</div></div><div class="nz-fondo">' +
      fotos.map(function (x) { return '<a href="' + esc(x[0]) + '"><img src="' + esc(x[1]) + '" alt="" loading="lazy"></a>'; }).join('') + '</div></div>' +
      '<div class="nz-cr"><span><b>0</b><small>días</small></span><span><b>00</b><small>horas</small></span><span><b>00</b><small>min</small></span></div>' +
      '<div class="nz-crt">' + esc(nav.cuentaTexto || 'Faltan para Nochebuena') + '</div>' +
      '<a class="nz-bt" href="' + esc(E.url || '/bijouterie-y-accesorios/lo-mas-vendido/') + '">' + esc(E.boton || 'Armar mi pedido de fiestas') + ' →</a>' +
      (E.datos ? '<div class="nz-dat">' + esc(E.datos) + '</div>' : '');
    ancla.parentNode.insertBefore(s, ancla);
    destellos(s, 14); cuenta(s.querySelector('.nz-cr'));
    var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { setTimeout(function () { s.classList.add('nz-on'); }, 350); o.disconnect(); } }, { threshold: .45 }); o.observe(s.querySelector('.nz-caja'));
  }
  function fiestas() {
    var hd = $('header.nvx-hd, header[data-store="head"], header.js-head-main');
    if (hd && !$('.nz-hilo')) { var l = document.createElement('div'); l.className = 'nz-hilo'; hd.parentNode.insertBefore(l, hd.nextSibling); }
    var hero = $('.nvp, .nvh-hero');
    if (hero) { destellos(hero, 16); var h1 = hero.querySelector('h1'); if (h1 && !hero.querySelector('.nz-ed')) { var e = document.createElement('div'); e.className = 'nz-ed'; e.innerHTML = ESTRELLA(ORO) + esc(nav.sello || 'Edición Fiestas 2026'); var pr = h1.parentNode.firstElementChild; h1.parentNode.insertBefore(e, pr || h1); } }
    $$('a[href*="/productos/"] img, .js-product-slide img').forEach(function (im, i) { var k = im.parentElement; if (!k || k.classList.contains('nz-rf') || k.offsetWidth < 90) return; k.classList.add('nz-rf'); k.style.setProperty('--r', (i % 6) * 1.1 + 's'); });
    estuche();
    var ft = $('footer.nvx-ft, footer.js-footer');
    if (ft && !ft.querySelector('.nz-pf')) { var p = document.createElement('div'); p.className = 'nz-pf'; p.innerHTML = '<div class="nz-ln">' + ESTRELLA(ORO) + '</div><b>' + esc(nav.frase || 'Felices Fiestas') + '</b><span>' + esc(nav.firma || 'Gracias por emprender con nosotras este año.') + '</span>'; ft.insertBefore(p, ft.firstChild); }
    if (esProd && !$('.nz-ff')) {
      var form = $('.js-product-form, form[data-store^="product-form"]');
      if (form) { var dd = Math.floor(Math.max(0, new Date(nav.fecha || '2026-12-24T00:00:00-03:00').getTime() - Date.now()) / 864e5);
        var ff = document.createElement('div'); ff.className = 'nz-ff'; ff.innerHTML = ESTRELLA(ORO) + '<div><b>Edición Fiestas.</b> ' + (dd > 1 ? 'Faltan ' + dd + ' días para Nochebuena: armá tu pedido para regalar.' : dd === 1 ? 'Falta 1 día para Nochebuena.' : 'Felices Fiestas de parte de Nazarena.') + '</div>';
        form.parentNode.insertBefore(ff, form.nextSibling); }
    }
  }
  var n = 0, iv = setInterval(function () { letra(); detalles(); if (esNav) fiestas(); ficha(); if (++n > 24) clearInterval(iv); }, 500);
})();

/* ===================== NAVIDAD NAZARENA =====================
   Lo navideño va en los colores de la Navidad (rojo, verde y blanco) para que resalte sobre la marca.
   Solo entre navidad.desde y navidad.hasta. Nada inventado: precios y fotos salen de la propia tienda. */
(function () {
  var C = window.NEVUX_CFG || window.NEVUX || {}, NZ = C.nazarena || {}, NV = NZ.navidad || {};
  var t = Date.now(); if (!NV.desde || t < new Date(NV.desde).getTime() || t > new Date(NV.hasta || '2099-01-01').getTime()) return;
  var RJ = '#d0182f', RJ2 = '#8f0f1f', VD = '#1d6b3c', VD2 = '#0e3b21', BL = '#ffffff', TF = "'Domine',Georgia,serif", BF = "'Roboto',system-ui,sans-serif";
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var P = location.pathname, esHome = P === '/' || P === '', esProd = /\/productos\//.test(P);
  var rel = function (e) { if (getComputedStyle(e).position === 'static') e.style.position = 'relative'; };
  var uid = 0;
  if (!document.getElementById('nv-fuente')) { var lk = document.createElement('link'); lk.id = 'nv-fuente'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap'; document.head.appendChild(lk); }

  /* ---- Piezas SVG ---- */
  function acebo(w) { // dos hojas de acebo y tres bayas
    return '<svg class="nv-acebo" width="' + (w || 26) + '" viewBox="0 0 40 26" aria-hidden="true">' +
      '<path d="M20 15C16 9 10 6 2 8c2 2 1 4 0 5 3 0 4 2 3 4 3-1 5 0 6 2 1-2 3-3 5-2-1-2 0-3 4-2z" fill="' + VD + '"/>' +
      '<path d="M20 15c4-6 10-9 18-7-2 2-1 4 0 5-3 0-4 2-3 4-3-1-5 0-6 2-1-2-3-3-5-2 1-2 0-3-4-2z" fill="#2a8a50"/>' +
      '<path d="M20 15C15 11 9 9 4 9M20 15c5-4 11-6 16-6" stroke="' + VD2 + '" stroke-width=".8" fill="none"/>' +
      '<circle cx="17" cy="15" r="3.4" fill="' + RJ + '"/><circle cx="23" cy="15" r="3.4" fill="' + RJ + '"/><circle cx="20" cy="19.5" r="3.4" fill="' + RJ2 + '"/>' +
      '<circle cx="16" cy="14" r="1" fill="#fff" opacity=".7"/><circle cx="22" cy="14" r="1" fill="#fff" opacity=".7"/></svg>';
  }
  function bola(c, raya) { // esfera navideña con brillo
    var id = 'nvg' + (++uid), c2 = c === BL ? '#d9e2e8' : c === RJ ? RJ2 : VD2;
    return '<svg viewBox="0 0 40 50" aria-hidden="true"><defs><radialGradient id="' + id + '" cx="35%" cy="32%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".18" stop-color="' + c + '"/><stop offset="1" stop-color="' + c2 + '"/></radialGradient></defs>' +
      '<rect x="15" y="4" width="10" height="7" rx="1.5" fill="#cfd6dc"/><rect x="15" y="8" width="10" height="1.4" fill="#9aa5ae"/><path d="M20 4c-3-4 3-4 0 0" stroke="#9aa5ae" fill="none"/>' +
      '<circle cx="20" cy="29" r="18" fill="url(#' + id + ')"/>' +
      (raya ? '<path d="M3.5 26c10 5 23 5 33 0v5c-10 5-23 5-33 0z" fill="' + (c === BL ? RJ : BL) + '" opacity=".92"/>' : '') +
      '<ellipse cx="13" cy="21" rx="4" ry="2.4" fill="#fff" opacity=".55" transform="rotate(-35 13 21)"/></svg>';
  }
  var GORRO = '<svg viewBox="0 0 64 52" aria-hidden="true"><path d="M8 40C10 22 22 6 40 6c10 0 16 8 17 17-3-5-8-7-12-5 4 6 6 13 6 22z" fill="' + RJ + '"/>' +
    '<path d="M40 6c10 0 16 8 17 17-3-5-8-7-12-5C42 12 38 9 40 6z" fill="' + RJ2 + '" opacity=".55"/>' +
    '<rect x="3" y="36" width="52" height="13" rx="6.5" fill="#fff"/><rect x="3" y="44" width="52" height="5" rx="2.5" fill="#e3e9ee"/>' +
    '<circle cx="56" cy="25" r="7" fill="#fff"/><circle cx="58" cy="27" r="3" fill="#e3e9ee"/></svg>';
  var REGALO = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="9" width="18" height="12" rx="1.5" fill="' + RJ + '"/><rect x="2" y="7" width="20" height="4" rx="1" fill="#e8283f"/><rect x="10.5" y="7" width="3" height="14" fill="#fff"/><path d="M12 7c-2-4-7-4-6-1 1 2 6 1 6 1zm0 0c2-4 7-4 6-1-1 2-6 1-6 1z" fill="none" stroke="#fff" stroke-width="1.6"/></svg>';
  var MOÑO = '<svg viewBox="0 0 60 46" aria-hidden="true"><path d="M30 20C20 4 4 2 5 14c1 9 15 8 25 6z" fill="' + RJ + '"/><path d="M30 20C40 4 56 2 55 14c-1 9-15 8-25 6z" fill="' + RJ + '"/>' +
    '<path d="M30 20c-8-9-17-11-19-6M30 20c8-9 17-11 19-6" stroke="' + RJ2 + '" stroke-width="1.5" fill="none"/>' +
    '<path d="M27 22l-9 22 6-3 4 5 2-24zM33 22l9 22-6-3-4 5-2-24z" fill="' + RJ2 + '"/><circle cx="30" cy="20" r="5.5" fill="#e8283f"/><circle cx="28.5" cy="18.5" r="1.6" fill="#fff" opacity=".5"/></svg>';
  var ARBOL = '<svg viewBox="0 0 40 48" aria-hidden="true"><path d="M20 2l7 10h-4l8 10h-5l9 12H5l9-12H9l8-10h-4z" fill="' + VD + '"/><rect x="17" y="34" width="6" height="8" fill="#7a4a24"/><path d="M20 0l1.4 3h3l-2.4 2 1 3-3-1.8L17 8l1-3-2.4-2h3z" fill="#f2c94c"/>' +
    '<circle cx="15" cy="18" r="1.8" fill="' + RJ + '"/><circle cx="25" cy="26" r="1.8" fill="#fff"/><circle cx="13" cy="30" r="1.8" fill="' + RJ + '"/><circle cx="27" cy="31" r="1.8" fill="' + RJ + '"/><circle cx="22" cy="15" r="1.5" fill="#fff"/></svg>';

  function luces(w, alto) { // cable con lamparitas rojas, verdes y blancas
    var n = Math.max(6, Math.round(w / 34)), h = '', cab = 'M0 4';
    for (var i = 0; i < n; i++) { var x0 = (i / n) * w, x1 = ((i + 1) / n) * w; cab += ' Q' + ((x0 + x1) / 2).toFixed(1) + ' ' + (alto - 8) + ' ' + x1.toFixed(1) + ' 4'; }
    var bs = ''; var cols = ['r', 'v', 'b'];
    for (var j = 0; j < n; j++) { var x = ((j + .5) / n) * w, y = (4 + (alto - 8)) / 2 + 2; bs += '<i class="nv-l nv-' + cols[j % 3] + '" style="left:' + x.toFixed(1) + 'px;top:' + y.toFixed(1) + 'px;animation-delay:' + ((j % 3) * .55).toFixed(2) + 's"></i>'; }
    return '<svg width="' + w + '" height="' + alto + '"><path d="' + cab + '" stroke="#24331f" stroke-width="1.4" fill="none"/></svg>' + bs;
  }
  function guirnalda(w) { // guirnalda de pino con ondas, bayas, lucecitas y bolas colgando
    var H = 64, nSw = Math.max(2, Math.round(w / 190)), sw = w / nSw, lineas = '', extra = '', colg = '';
    var verdes = ['#0e3b21', '#1d6b3c', '#2a8a50', '#155230', '#246b3f'];
    for (var s = 0; s < nSw; s++) {
      var x0 = s * sw, x1 = x0 + sw, cy = 40;
      for (var k = 0; k <= 1; k += 0.006) {
        var x = (1 - k) * (1 - k) * x0 + 2 * (1 - k) * k * (x0 + sw / 2) + k * k * x1, y = (1 - k) * (1 - k) * 6 + 2 * (1 - k) * k * cy + k * k * 6;
        for (var q = 0; q < 3; q++) { var a = Math.random() * Math.PI * 2, L = 6 + Math.random() * 8; lineas += '<line x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + (x + Math.cos(a) * L).toFixed(1) + '" y2="' + (y + Math.sin(a) * L * .75).toFixed(1) + '" stroke="' + verdes[(Math.random() * 5) | 0] + '"/>'; }
        if (Math.random() < .05) extra += '<circle class="nv-gl" cx="' + (x + (Math.random() * 10 - 5)).toFixed(1) + '" cy="' + (y + (Math.random() * 8 - 4)).toFixed(1) + '" r="1.7" fill="#fffbe6" style="animation-delay:' + (Math.random() * 2).toFixed(2) + 's"/>';
        if (Math.random() < .035) { var bx = x + (Math.random() * 8 - 4), by = y + (Math.random() * 6 - 3); extra += '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="2.6" fill="' + RJ + '"/><circle cx="' + (bx + 3.6).toFixed(1) + '" cy="' + (by + 1.5).toFixed(1) + '" r="2.4" fill="' + RJ2 + '"/>'; }
      }
      var cols = [RJ, BL, VD], c = cols[s % 3], largo = 18 + (s % 2) * 16;
      colg += '<div class="nv-cb" style="left:' + ((x0 + sw / 2) / w * 100).toFixed(2) + '%;--l:' + largo + 'px;animation-delay:-' + (s * .7).toFixed(1) + 's"><span></span>' + bola(c, s % 2 === 0) + '</div>';
      if (s > 0) colg += '<div class="nv-gm" style="left:' + (x0 / w * 100).toFixed(2) + '%">' + MOÑO + '</div>';
    }
    return '<svg class="nv-pino" width="' + w + '" height="' + H + '" viewBox="0 0 ' + w + ' ' + H + '"><g stroke-width="2" stroke-linecap="round">' + lineas + '</g>' + extra + '</svg>' + colg;
  }

  /* ---- Estilos ---- */
  var st = document.createElement('style'); st.id = 'nv-css'; st.textContent =
    '.nz-hilo{display:none!important}' +
    // Lamparitas
    '.nv-luces{display:none!important}.nv-luces svg{position:absolute;left:0;top:0}' +
    '.nv-l{position:absolute;width:8px;height:12px;margin:-1px 0 0 -4px;border-radius:50% 50% 45% 45%/60% 60% 40% 40%;animation:nvBr 1.8s ease-in-out infinite}' +
    '.nv-l:before{content:"";position:absolute;left:2px;top:-3px;width:4px;height:4px;border-radius:1px;background:#3b4a35}' +
    '.nv-r{background:#ff3347;box-shadow:0 0 8px 2px rgba(255,40,60,.75)}.nv-v{background:#2ee27a;box-shadow:0 0 8px 2px rgba(40,220,110,.7)}.nv-b{background:#fffbe9;box-shadow:0 0 9px 3px rgba(255,250,220,.85)}' +
    '@keyframes nvBr{0%,100%{opacity:1;filter:brightness(1.1)}50%{opacity:.45;filter:brightness(.7);box-shadow:none}}' +
    // Guirnalda de la portada
    '.nv-guir{position:absolute;left:0;right:0;top:0;height:64px;pointer-events:none;z-index:6}.nv-pino{position:absolute;left:0;top:-6px;filter:drop-shadow(0 4px 4px rgba(0,0,0,.35))}' +
    '.nv-gl{animation:nvBr 1.6s ease-in-out infinite}' +
    '.nv-cb{position:absolute;top:30px;width:34px;margin-left:-17px;transform-origin:50% 0;animation:nvSw 3.6s ease-in-out infinite}.nv-cb span{display:block;width:1px;height:var(--l);margin:0 auto;background:rgba(255,255,255,.55)}.nv-cb svg{display:block;width:34px;height:42px;margin-top:-3px;filter:drop-shadow(0 6px 8px rgba(0,0,0,.35))}' +
    '@keyframes nvSw{0%,100%{transform:rotate(5deg)}50%{transform:rotate(-5deg)}}' +
    '.nv-gm{position:absolute;top:-4px;width:46px;margin-left:-23px}.nv-gm svg{width:46px;height:36px;display:block;filter:drop-shadow(0 3px 3px rgba(0,0,0,.3))}' +
    // Gorro en el logo y en WhatsApp
    '.nv-gorro{position:absolute;z-index:3;pointer-events:none;width:34px;height:28px;left:-12px;top:-13px;transform:rotate(-24deg)}.nv-gorro svg{width:100%;height:100%;display:block;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}' +
    '.btn-whatsapp .nv-gorro{width:46px;height:38px;left:-12px;top:-24px;z-index:20}' +
    // Acebo en etiquetas y títulos
    '.nv-acebo{display:inline-block;vertical-align:middle;height:auto;margin:-4px 8px 0 0}.nv-tit{display:block;margin:0 0 6px}.nvh-dark .nv-tit,.nvh-cierre .nv-tit{margin-bottom:8px}' +
    // Nieve acumulada arriba de las secciones oscuras y de las categorías
    '.nv-borde{position:absolute;left:0;right:0;top:-1px;height:16px;pointer-events:none;z-index:4}.nv-borde svg{width:100%;height:100%;display:block}' +
    // Moño en las tarjetas de producto
    '.nv-mn{position:absolute;z-index:4;right:6px;top:4px;width:40px;height:31px;pointer-events:none;filter:drop-shadow(0 3px 3px rgba(0,0,0,.28));transform-origin:50% 40%;animation:nvMn 5s ease-in-out infinite}.nv-mn svg{width:100%;height:100%;display:block}' +
    '@keyframes nvMn{0%,86%,100%{transform:none}90%{transform:rotate(-8deg) scale(1.06)}95%{transform:rotate(6deg)}}' +
    // Nieve en los botones principales
    '.nv-cap{position:relative!important;overflow:visible!important}.nv-cap:before{content:"";position:absolute;left:6px;right:6px;top:-7px;height:14px;pointer-events:none;z-index:2;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 200 14%27 preserveAspectRatio=%27none%27%3E%3Cpath d=%27M0 9C3 3 10 2 16 5s9-4 18-3 10 6 18 5 9-6 19-5 11 5 19 4 10-6 20-5 9 5 18 5 10-6 19-5 11 5 18 4 10-5 17-3 8 4 18 3V14H0z%27 fill=%27white%27/%3E%3C/svg%3E") 0 0/100% 100% no-repeat;filter:drop-shadow(0 1px 1px rgba(0,30,50,.25))}' +
    // Regalos por precio
    '.nv-rp{position:relative;padding:54px 0 44px;background:#fff;overflow:hidden}' +
    '.nv-rp:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(208,24,47,.05) 0 14px,transparent 14px 28px);pointer-events:none}' +
    '.nv-rp .nv-in{position:relative;padding:0 18px;text-align:center}.nv-rp .nv-eb{display:inline-flex;align-items:center;gap:8px;font:700 11px/1 ' + BF + ';letter-spacing:.22em;text-transform:uppercase;color:' + RJ + '}.nv-rp .nv-eb svg{width:22px;height:26px}' +
    '.nv-rp h2{margin:10px 0 6px;font:700 clamp(28px,8vw,44px)/1.08 ' + TF + ';color:#14231a}.nv-rp h2 em{font:400 1.25em/1 "Great Vibes",cursive;color:' + RJ + '}' +
    '.nv-rp p{margin:0 auto 18px;max-width:440px;font:400 14.5px/1.5 ' + BF + ';color:#3d4a42}' +
    '.nv-tabs{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:0 0 18px}.nv-tabs button{border:1.5px solid ' + VD + ';background:#fff;color:' + VD + ';border-radius:999px;padding:10px 15px;font:700 13px/1 ' + BF + ';cursor:pointer}.nv-tabs button.on{background:' + VD + ';color:#fff;box-shadow:0 8px 18px -8px rgba(29,107,60,.8)}' +
    '.nv-fila{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:12px 18px 8px;scrollbar-width:none}.nv-fila::-webkit-scrollbar{display:none}' +
    '.nv-it{flex:0 0 44%;max-width:210px;scroll-snap-align:start;text-decoration:none!important;color:#14231a!important;text-align:left;animation:nvIn .5s ease both}@keyframes nvIn{from{opacity:0;transform:translateY(10px)}}' +
    '.nv-it .im{position:relative;aspect-ratio:1;border-radius:16px;overflow:hidden;background:#f3f5f4;box-shadow:0 12px 26px -16px rgba(0,0,0,.45)}.nv-it img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.nv-tag{position:absolute;left:8px;bottom:8px;display:flex;align-items:center;gap:5px;padding:6px 10px 6px 14px;background:' + RJ + ';color:#fff;font:800 13px/1 ' + BF + ';clip-path:polygon(8px 0,100% 0,100% 100%,8px 100%,0 50%);border-radius:0 6px 6px 0}' +
    '.nv-tag:before{content:"";width:4px;height:4px;border-radius:50%;background:#fff;margin-right:2px}' +
    '.nv-it b{display:block;margin:9px 2px 0;font:500 13px/1.3 ' + BF + ';display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
    '.nv-rp .nv-bt{display:inline-flex;margin-top:18px;padding:15px 24px;border-radius:999px;background:' + RJ + ';color:#fff!important;font:700 14px/1 ' + BF + ';text-decoration:none!important;box-shadow:0 12px 24px -10px rgba(208,24,47,.8)}' +
    // Escena "Felices Fiestas" del pie
    '.nz-pf{background:linear-gradient(180deg,#071a10 0%,' + VD2 + ' 55%,#145a33 100%)!important;padding:44px 18px 120px!important;overflow:hidden;border:0!important}' +
    '.nz-pf b{font:400 54px/1 "Great Vibes",cursive!important;color:#fff!important;text-shadow:0 4px 18px rgba(0,0,0,.4)}.nz-pf span{color:rgba(255,255,255,.85)!important;position:relative;z-index:2}.nz-pf .nz-ln{display:none!important}' +
    '.nv-esc{position:absolute;left:0;right:0;bottom:0;height:120px;pointer-events:none}.nv-esc svg{width:100%;height:100%;display:block}' +
    '.nv-est{position:absolute;inset:0 0 120px;pointer-events:none}.nv-est i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;animation:nvBr 2.4s ease-in-out infinite}' +
    '.nz-pf .nv-arb{display:block;width:44px;height:52px;margin:0 auto 8px}' +
    '.nz-pf .nv-cinta{display:inline-flex!important;margin-top:16px!important;width:auto;align-items:center;gap:8px;margin-top:16px;padding:9px 16px;border-radius:999px;background:' + RJ + ';color:#fff;font:700 12px/1 ' + BF + ';letter-spacing:.12em;text-transform:uppercase;position:relative;z-index:2}.nz-pf .nv-cinta svg{width:16px;height:16px;flex:none;display:block}' +
    // Ficha
    '.nv-sello{position:absolute;z-index:6;left:10px;top:10px;display:flex;align-items:center;gap:7px;padding:8px 13px 8px 9px;border-radius:999px;background:' + RJ + ';color:#fff;font:800 11px/1 ' + BF + ';letter-spacing:.1em;text-transform:uppercase;box-shadow:0 8px 18px -8px rgba(143,15,31,.9)}.nv-sello svg{width:18px;height:18px}' +
    '.nz-ff{background:linear-gradient(120deg,' + VD2 + ',' + VD + ')!important;border:1px solid rgba(255,255,255,.12);position:relative;overflow:hidden}.nz-ff>svg{display:none}.nz-ff b{color:#fff!important;background:' + RJ + ';padding:3px 8px;border-radius:6px;font-family:' + BF + '!important;font-size:12px;letter-spacing:.04em}.nz-ff .nv-acebo{flex:none;margin:0}' +
    '.nz-eb .nv-acebo{margin:-3px 6px 0 0}' +
    // Carrito
    '.nv-cart{position:relative;margin:16px 0 14px;padding:14px 14px 14px 12px;border-radius:14px;background:linear-gradient(120deg,' + VD2 + ',' + VD + ');color:#fff;display:flex;gap:10px;align-items:center;font:400 13px/1.35 ' + BF + ';overflow:visible}' +
    '.nv-cart b{font-weight:700;color:#fff}.nv-cart .nv-acebo{flex:none;margin:0}.nv-cart .nv-luces{top:-10px;height:22px}' +
    '.nvx-la{border-color:rgba(29,107,60,.35)!important;position:relative}.nvx-la .h{background:linear-gradient(120deg,' + VD2 + ',' + VD + ')!important;color:#fff!important}' +
    '.nvx-la .cal .hoy{outline-color:' + VD + '!important}.nvx-la .cal .ok{background:' + VD + '!important;color:#fff!important}.nvx-la .cal .ok small{color:rgba(255,255,255,.8)!important}' +
    '.nvx-la .cal .lg{background:#dff0e5!important;color:' + VD2 + '!important}.nvx-la .cal .lg small{color:' + VD + '!important}.nvx-la .cal .fx{background:' + RJ + '!important;color:#fff!important}.nvx-la .cal .fx small{color:rgba(255,255,255,.85)!important}' +
    '.nvx-la .ref span:nth-child(1) i{background:' + VD + '!important}.nvx-la .ref span:nth-child(2) i{background:#dff0e5!important}.nvx-la .ref span:nth-child(3) i{background:' + RJ + '!important}' +
    '.nvx-la .cd{background:#fff1f2!important;border-color:rgba(208,24,47,.35)!important}.nvx-la .cd span{color:' + RJ2 + '!important}.nvx-la .cd b{color:' + RJ + '!important}' +
    '.nv-cv{position:fixed;inset:0;z-index:9990;pointer-events:none}' +
    '@media (prefers-reduced-motion:reduce){.nv-l,.nv-gl,.nv-cb,.nv-mn,.nv-est i{animation:none}}';
  document.head.appendChild(st);

  var BORDE = '<svg viewBox="0 0 400 16" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h400v6c-8 0-10 5-18 5s-9-6-19-6-12 8-22 8-10-6-19-6-11 4-20 4-10-6-20-6-12 9-23 9-10-7-19-7-11 5-21 5-9-5-18-5-12 8-22 8-11-7-20-7-10 4-19 4-11-6-21-6-12 8-22 8-9-5-18-5-11 6-21 6-10-6-19-6-12 7-22 7-9-4-18-4-10 5-20 5-9-5-18-5V0z" fill="#fff"/><path d="M58 10v4M141 11v3M236 13v3M311 12v4" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>';
  var pinoS = function (x, y, h, c) { var w = h * .62, t = ''; for (var k = 0; k < 3; k++) { var ty = y - h + k * h * .28, bw = w * (.5 + k * .25), by = ty + h * .42; t += '<path d="M' + x + ' ' + ty.toFixed(1) + 'L' + (x + bw / 2).toFixed(1) + ' ' + by.toFixed(1) + 'H' + (x - bw / 2).toFixed(1) + 'z" fill="' + c + '"/><path d="M' + (x - bw * .2).toFixed(1) + ' ' + (ty + h * .17).toFixed(1) + 'L' + x + ' ' + ty.toFixed(1) + 'L' + (x + bw * .2).toFixed(1) + ' ' + (ty + h * .17).toFixed(1) + 'Q' + x + ' ' + (ty + h * .1).toFixed(1) + ' ' + (x - bw * .2).toFixed(1) + ' ' + (ty + h * .17).toFixed(1) + 'z" fill="#fff" opacity=".9"/>'; } return t; };
  var ESCENA = '<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + pinoS(30, 92, 54, '#0a2e19') + pinoS(66, 96, 38, '#114227') + pinoS(322, 88, 60, '#0a2e19') + pinoS(360, 94, 42, '#114227') + pinoS(290, 98, 30, '#155230') + pinoS(104, 100, 26, '#155230') +
    '<path d="M0 86c60-24 120-22 190-6s140 10 210-12v52H0z" fill="#e6eef3"/><path d="M0 100c80-18 160-12 230 0s120 6 170-6v26H0z" fill="#fff"/></svg>';

  /* ---- Piezas que se colocan ---- */
  function cabecera() {
    var hd = $('header.nvx-hd') || $('header.js-head-main'); if (!hd || hd.querySelector('.nv-luces')) return;
    if (getComputedStyle(hd).position === 'static') hd.style.position = 'relative';
    var d = document.createElement('div'); d.className = 'nv-luces'; d.innerHTML = luces(hd.offsetWidth || innerWidth, 26); hd.appendChild(d);
  }
  function gorros() {
    var logo = $$('header img').filter(function (i) { var r = i.getBoundingClientRect(); return r.width >= 36 && r.height >= 30 && r.top >= 0 && r.top < 160 && r.left >= 0 && r.right <= innerWidth && getComputedStyle(i).visibility !== 'hidden' && /logo/i.test((i.currentSrc || i.src) + ' ' + i.className); }).sort(function (a, b) { var ca = Math.abs(a.getBoundingClientRect().left + a.offsetWidth / 2 - innerWidth / 2), cb = Math.abs(b.getBoundingClientRect().left + b.offsetWidth / 2 - innerWidth / 2); return ca - cb; })[0];
    if (logo) { var g = logo.parentElement.querySelector('.nv-gorro'); if (!g) { rel(logo.parentElement); g = document.createElement('span'); g.className = 'nv-gorro'; g.innerHTML = GORRO; logo.parentElement.appendChild(g); } var lr = logo.getBoundingClientRect(), pr = logo.parentElement.getBoundingClientRect(); g.style.left = (lr.left - pr.left - 12) + 'px'; g.style.top = (lr.top - pr.top - 13) + 'px'; }
    var wa = $$('.btn-whatsapp, .nvx-wa, a[href*="wa.me"]').filter(function (e) { for (var x = e; x && x !== document.body; x = x.parentElement) if (getComputedStyle(x).position === 'fixed') return e.offsetWidth > 30; return false; })[0]; if (wa && !wa.querySelector('.nv-gorro')) { wa.style.overflow = 'visible'; var g2 = document.createElement('span'); g2.className = 'nv-gorro'; g2.innerHTML = GORRO; wa.appendChild(g2); }
  }
  function portada() {
    var hero = $('.nvp, .nvh-hero'); if (!hero || hero.querySelector('.nv-guir')) return; rel(hero);
    var g = document.createElement('div'); g.className = 'nv-guir'; var fr = hero.querySelector('.nvp-fr'); if (fr) fr.style.setProperty('padding-top', ((parseFloat(getComputedStyle(fr).paddingTop) || 0) + 16) + 'px', 'important'); if (fr) g.style.top = (fr.offsetHeight + 2) + 'px'; var inn = hero.querySelector('.nvp-in'); if (inn) inn.style.setProperty('padding-top', ((parseFloat(getComputedStyle(inn).paddingTop) || 0) + 70) + 'px', 'important'); g.innerHTML = guirnalda(hero.offsetWidth || innerWidth); hero.appendChild(g);
    var cont = hero.querySelector('h1'); if (cont) { var pc = cont.parentElement; var pt = parseFloat(getComputedStyle(pc).paddingTop) || 0;  }
  }
  function titulos() {
    $$('.nvh-eb, .nvh-vit .p, .nz-eb').forEach(function (e) { if (e.querySelector('.nv-acebo') || !e.textContent.trim()) return; e.insertAdjacentHTML('afterbegin', acebo(e.classList.contains('nz-eb') ? 20 : 24)); });
    $$('.nvh-sec h2, .nz-b h3').forEach(function (h) { var p = h.previousElementSibling; if (p && (p.querySelector && p.querySelector('.nv-acebo') || p.classList.contains('nv-tit'))) return; if (h.closest('.nz-es') || h.closest('.nv-rp')) return; var s = document.createElement('span'); s.className = 'nv-tit'; s.style.textAlign = getComputedStyle(h).textAlign; s.innerHTML = acebo(30); h.parentNode.insertBefore(s, h); });
  }
  function bordes() {
    $$('.nvh-dark, .nvh-cat-s .nvh-cats-t > a, .nz-es, .nz-os').forEach(function (s, i) {
      if (s.querySelector(':scope > .nv-borde')) return; if (s.classList.contains('nvh-dark') && s.previousElementSibling && s.previousElementSibling.classList.contains('nvh-dark')) return;
      rel(s); var b = document.createElement('div'); b.className = 'nv-borde'; b.innerHTML = BORDE; if (s.tagName === 'A') { b.style.height = '12px'; b.style.zIndex = 3; s.style.overflow = 'visible'; } s.insertBefore(b, s.firstChild);
    });
  }
  function moños() {
    $$('.nvh-gw-c > a.f, .nvh-vw, .js-item-product .js-item-image-padding, .js-product-item-image-container').forEach(function (a) {
      var box = a.classList.contains('nvh-vw') ? (a.querySelector('img') || {}).parentElement : a; if (!box || box.querySelector('.nv-mn') || box.closest('.nz-fondo') || box.offsetWidth < 90) return;
      rel(box); var m = document.createElement('span'); m.className = 'nv-mn'; m.innerHTML = MOÑO; m.style.animationDelay = (Math.random() * 4).toFixed(1) + 's'; box.appendChild(m);
    });
  }
  function nieveBotones() {
    $$('.js-addtocart:not(.js-addtocart-placeholder), .nz-bt, .nvp a.bt, .nvp .nvh-bt, .js-fulfillment-info ~ * .btn-primary, #ajax-cart-submit-div .btn, .js-ajax-cart-submit, .nvh-cierre a').forEach(function (b) { if (b.offsetWidth > 60) b.classList.add('nv-cap'); });
  }
  function regalosPorPrecio() {
    if (!esHome || $('.nv-rp')) return; var ancla = $('.nvh-vit'); if (!ancla) return;
    var vistos = {}, items = [];
    $$('.nvh-gw-c, .nvh-vw').forEach(function (c) {
      var a = c.tagName === 'A' ? c : c.querySelector('a[href*="/productos/"]'), im = c.querySelector('img'); if (!a || !im || vistos[a.href]) return;
      var m = (c.innerText || '').match(/\$\s?([\d.]+)/); if (!m) return; var pr = +m[1].replace(/\./g, ''); if (!pr) return;
      var nom = ($$('*', c).filter(function (e) { var t = (e.textContent || '').trim(); return !e.children.length && t.length > 10 && !/\$|precio|tarjeta|pago|ver m/i.test(t); })[0] || {}).textContent || im.alt || '';
      var src = im.currentSrc || im.src; if (!src || /data:/.test(src)) return; vistos[a.href] = 1; items.push({ u: a.href, i: src, p: pr, n: nom.trim() });
    });
    if (items.length < 6) return;
    items.sort(function (a, b) { return a.p - b.p; });
    var r1 = Math.ceil(items[Math.floor(items.length / 3)].p / 1000) * 1000, r2 = Math.ceil(items[Math.floor(items.length * 2 / 3)].p / 1000) * 1000;
    if (r2 <= r1) r2 = r1 + 2000;
    var plata = function (n) { return '$' + n.toLocaleString('es-AR'); };
    var grupos = [['Hasta ' + plata(r1), function (p) { return p <= r1; }], [plata(r1) + ' a ' + plata(r2), function (p) { return p > r1 && p <= r2; }], ['Más de ' + plata(r2), function (p) { return p > r2; }]];
    var s = document.createElement('section'); s.className = 'nv-rp';
    s.innerHTML = '<div class="nv-in"><div class="nv-eb">' + ARBOL + 'Guía de regalos</div><h2>Regalitos para tu vitrina <em>de Fiestas</em></h2><p>Lo que tus clientas van a buscar para regalar, ordenado por precio para que armes tu pedido a medida.</p>' +
      '<div class="nv-tabs">' + grupos.map(function (g, i) { return '<button type="button" data-g="' + i + '"' + (i ? '' : ' class="on"') + '>' + esc(g[0]) + '</button>'; }).join('') + '</div></div><div class="nv-fila"></div>' +
      '<div class="nv-in"><a class="nv-bt nv-cap" href="' + esc((NV.estuche || {}).url || '/bijouterie-y-accesorios/lo-mas-vendido/') + '">Ver todo para regalar →</a></div>';
    var fila = s.querySelector('.nv-fila');
    var pintar = function (i) { fila.innerHTML = items.filter(function (x) { return grupos[i][1](x.p); }).slice(0, 10).map(function (x, k) { return '<a class="nv-it" style="animation-delay:' + (k * .06) + 's" href="' + esc(x.u) + '"><div class="im"><img src="' + esc(x.i) + '" alt="" loading="lazy"><span class="nv-tag">' + plata(x.p) + '</span><span class="nv-mn">' + MOÑO + '</span></div><b>' + esc(x.n) + '</b></a>'; }).join(''); fila.scrollLeft = 0; };
    s.querySelector('.nv-tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; $$('button', this).forEach(function (x) { x.classList.toggle('on', x === b); }); pintar(+b.getAttribute('data-g')); });
    pintar(0); ancla.parentNode.insertBefore(s, ancla.nextSibling);
  }
  function pie() {
    var p = $('.nz-pf'); if (!p || p.querySelector('.nv-esc')) return;
    var est = ''; for (var i = 0; i < 26; i++) est += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 90).toFixed(1) + '%;animation-delay:' + (Math.random() * 2.4).toFixed(2) + 's;opacity:' + (.4 + Math.random() * .6).toFixed(2) + '"></i>';
    p.insertAdjacentHTML('afterbegin', '<div class="nv-est">' + est + '</div><div class="nv-luces" style="top:0">' + luces(p.offsetWidth || innerWidth, 24) + '</div>');
    var b = p.querySelector('b'); if (b) b.insertAdjacentHTML('beforebegin', '<span class="nv-arb">' + ARBOL + '</span>');
    p.insertAdjacentHTML('beforeend', '<div><span class="nv-cinta">' + REGALO + 'Nazarena · Navidad 2026</span></div><div class="nv-esc">' + ESCENA + '</div>');
  }
  function ficha() {
    if (!esProd) return;
    var gal = $('.js-swiper-product, [data-store^="product-image"]');
    if (gal && !$('.nv-sello')) { var gp = gal.parentElement; rel(gp); gp.insertAdjacentHTML('beforeend', '<div class="nv-sello">' + REGALO + 'Ideal para regalar</div>'); }
    var ff = $('.nz-ff'); if (ff && !ff.querySelector('.nv-acebo')) ff.insertAdjacentHTML('afterbegin', acebo(34));
  }
  function carrito() {
    var cont = $('.js-ajax-cart-list') || $('#modal-cart .modal-body') || $('.js-modal-cart .modal-body'); if (!cont) return;
    var cuerpo = cont.closest('.modal-body') || cont.parentElement; if (!cuerpo) return; if (cuerpo.querySelector('.nv-cart')) { if (!cuerpo.querySelector('.nv-mn')) { var d0 = cuerpo.querySelector('.nv-cart'); d0.parentNode.removeChild(d0); } else return; }
    var dd = Math.floor(Math.max(0, new Date(NV.fecha || '2026-12-24T00:00:00-03:00').getTime() - Date.now()) / 864e5);
    var d = document.createElement('div'); d.className = 'nv-cart';
    d.innerHTML = '<div class="nv-luces">' + luces((cuerpo.offsetWidth || 340) - 24, 22) + '</div>' + acebo(34) + '<div><b>Tu pedido de Fiestas.</b> ' + (dd > 1 ? 'Faltan ' + dd + ' días para Nochebuena: sumá lo que vas a vender para regalar.' : 'Felices Fiestas de parte de Nazarena.') + '</div>';
    var lista = cuerpo.querySelector('.js-ajax-cart-list'); if (lista && lista.nextSibling) cuerpo.insertBefore(d, lista.nextSibling); else cuerpo.insertBefore(d, cuerpo.firstChild);
    var mh = $('.modal-cart .modal-header'); if (mh && !mh.querySelector('.nv-luces')) { rel(mh); mh.style.overflow = 'visible'; var lz = document.createElement('div'); lz.className = 'nv-luces'; lz.style.top = 'calc(100% - 6px)'; lz.innerHTML = luces(mh.offsetWidth || 390, 24); mh.appendChild(lz);
      var tt = [].slice.call(mh.querySelectorAll('*')).filter(function (e) { return !e.children.length && /carrito/i.test(e.textContent); })[0]; if (tt) tt.insertAdjacentHTML('afterbegin', acebo(28)); }
    $$('.modal-cart .js-cart-item img, .modal-cart .nvx-cg img').forEach(function (im) { var bx = im.parentElement; if (!bx || bx.querySelector('.nv-mn')) return; rel(bx); var m = document.createElement('span'); m.className = 'nv-mn'; m.innerHTML = MOÑO; m.style.width = '30px'; m.style.height = '23px'; bx.appendChild(m); });
    $$('.modal-cart .btn-primary, .modal-cart [type=submit]').forEach(function (b) { if (b.offsetWidth > 120) b.classList.add('nv-cap'); });
  }
  function nieve() {
    // Nicol la quiere también en la compu, aunque tenga las animaciones reducidas
    if ($('.nv-cv')) return;
    var cv = document.createElement('canvas'); cv.className = 'nv-cv'; document.body.appendChild(cv);
    var x = cv.getContext('2d'), W, H, dpr = Math.min(2, devicePixelRatio || 1), cs = [];
    var med = function () { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
    med(); addEventListener('resize', med);
    var n = W < 700 ? 46 : 90;
    for (var i = 0; i < n; i++) cs.push({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2.6, v: .25 + Math.random() * .7, f: Math.random() * 6.28, cr: Math.random() < .22 });
    (function loop() {
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < cs.length; i++) {
        var c = cs[i]; c.y += c.v; c.f += .012; c.x += Math.sin(c.f) * .35; if (c.y > H + 6) { c.y = -6; c.x = Math.random() * W; }
        x.shadowColor = 'rgba(20,50,70,.35)'; x.shadowBlur = 2; x.fillStyle = 'rgba(255,255,255,.95)'; x.strokeStyle = 'rgba(255,255,255,.95)';
        if (c.cr && c.r > 2) { x.lineWidth = 1; x.beginPath(); for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3 + c.f * .3; x.moveTo(c.x, c.y); x.lineTo(c.x + Math.cos(a) * c.r * 2.2, c.y + Math.sin(a) * c.r * 2.2); } x.stroke(); }
        else { x.beginPath(); x.arc(c.x, c.y, c.r, 0, 6.283); x.fill(); }
      }
      requestAnimationFrame(loop);
    })();
  }
  var n = 0, iv = setInterval(function () {
    try { cabecera(); gorros(); portada(); regalosPorPrecio(); titulos(); bordes(); moños(); nieveBotones(); pie(); ficha(); carrito(); nieve(); } catch (e) { console.log('nv', e); }
    if (++n > 30) { clearInterval(iv); setInterval(function () { try { carrito(); moños(); gorros(); } catch (e) {} }, 1200); }
  }, 500);
})();

/* Contraste sobre el celeste profundo: el fucsia pasa a blanco donde el fondo es celeste */
(function () {
  if (!(window.NEVUX_CFG || {}).nazarena || window.__nzCel) return; window.__nzCel = 1;
  var CEL = /(0, 119, 179|0, 102, 154|0, 166, 230|0, 90, 136|0, 136, 199|0, 193, 255)/, FUC = /(214, 90, 146|242, 141, 187|178, 63, 116|255, 0, 155|209, 0, 127)/;
  var fondo = function (e) { while (e && e !== document.body) { var cs = getComputedStyle(e); var bc = cs.backgroundColor, al = bc.match(/rgba\([^)]*,\s*([\d.]+)\)/); if (bc !== 'rgba(0, 0, 0, 0)' && !(al && +al[1] < .5)) return bc; if (cs.backgroundImage !== 'none' && !/url\(/.test(cs.backgroundImage) && !(cs.webkitBackgroundClip === 'text')) return cs.backgroundImage; e = e.parentElement; } return ''; };
  function pasar() {
    [].forEach.call(document.querySelectorAll('body *:not(script):not(style):not(svg *)'), function (e) {
      if (e.__nzc || !e.offsetParent || e.closest('#modal-cart,.nv-nav,.nz-ff,[class*="nv-nieve"]')) return;
      var txt = [].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); }); if (!txt) return;
      var cs = getComputedStyle(e), clip = cs.webkitBackgroundClip === 'text' || cs.backgroundClip === 'text';
      if (!(FUC.test(cs.color) || (clip && FUC.test(cs.backgroundImage)))) return;
      var f = fondo(clip ? e.parentElement : e); if (!CEL.test(f)) return;
      e.__nzc = 1; e.style.setProperty('color', '#fff', 'important');
      if (clip) { e.style.setProperty('-webkit-text-fill-color', '#fff', 'important'); e.style.setProperty('background', 'none', 'important'); }
    });
  }
  var k = 0, iv = setInterval(function () { pasar(); if (++k > 12) clearInterval(iv); }, 900);
  addEventListener('scroll', function () { if (k > 12) pasar(); }, { passive: true });
})();

/* Rosa de la marca: cualquier fucsia intenso que quede (apps de la tienda incluidas) pasa al rosa suave */
(function () {
  if (!(window.NEVUX_CFG || {}).nazarena || window.__nzRosa) return; window.__nzRosa = 1;
  var fuerte = function (c) { var m = String(c).match(/rgba?\((\d+), (\d+), (\d+)/); return m && +m[1] > 200 && +m[2] < 60 && +m[3] > 140; };
  function pasar() {
    [].forEach.call(document.querySelectorAll('body *'), function (e) {
      if (e.__nzr || e.closest('svg')) return; var cs = getComputedStyle(e), k = 0;
      if (fuerte(cs.backgroundColor)) { e.style.setProperty('background-color', '#ff009b', 'important'); k = 1; }
      if (/gradient/.test(cs.backgroundImage) && /rgb\(2[0-5]\d, [0-5]?\d, (1[4-9]\d|2\d\d)\)/.test(cs.backgroundImage)) { e.style.setProperty('background-image', cs.backgroundImage.replace(/rgb\(2[0-5]\d, [0-5]?\d, (1[4-9]\d|2\d\d)\)/g, 'rgb(255, 0, 155)'), 'important'); k = 1; }
      if (fuerte(cs.color)) { e.style.setProperty('color', '#d1007f', 'important'); k = 1; }
      if (fuerte(cs.borderTopColor) && cs.borderTopWidth !== '0px') { e.style.setProperty('border-color', '#ff009b', 'important'); k = 1; }
      if (k) e.__nzr = 1;
    });
  }
  var k = 0, iv = setInterval(function () { pasar(); if (++k > 15) clearInterval(iv); }, 800);
  new MutationObserver(function () { clearTimeout(pasar.t); pasar.t = setTimeout(pasar, 300); }).observe(document.documentElement, { childList: true, subtree: true });
})();

/* Nazarena · "El viaje del trineo": barra de compra mínima y envío gratis integrada al diseño.
   Reemplaza la barra de Nuby (que se oculta) con las mismas metas reales de la tienda (carrito.niveles).
   El trineo de Papá Noel avanza según el subtotal real del carrito; en Fiestas vuela con sus renos. */
(function () {
  var CF = window.NEVUX_CFG || {}, N = CF.nazarena; if (!N || window.__nzTr) return; window.__nzTr = 1;
  var NIV = ((CF.carrito || {}).niveles || []).filter(function (n) { return n && n.monto > 0; }).sort(function (a, b) { return a.monto - b.monto; });
  if (!NIV.length) return;
  var nav = N.navidad, ahora = Date.now();
  var esNav = !!nav && (!nav.desde || ahora >= new Date(nav.desde).getTime()) && (!nav.hasta || ahora <= new Date(nav.hasta).getTime());
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var plata = function (n) { return '$' + Math.round(n).toLocaleString('es-AR'); };
  var num = function (t) { t = String(t || '').replace(/[^\d,.]/g, ''); if (/,\d{1,2}$/.test(t)) t = t.replace(/,\d{1,2}$/, ''); return +t.replace(/[.,]/g, '') || 0; };
  var ROSA = '#ff009b', CEL = '#00c1ff', OSC = '#0b2a3c', RJ = '#d0182f', VD = '#1d6b3c', ORO = '#e2c27a';
  var BF = '"Roboto",Arial,sans-serif', TF = '"Domine",Georgia,serif';

  /* Trineo con Papá Noel y dos renos (dibujo propio, SVG) */
  var RENO = function (x, nariz) {
    return '<g transform="translate(' + x + ',0)">' +
      '<g class="pb"><path d="M6 33 l-5 9 M10 34 l-2 10" stroke="#5e3a22" stroke-width="2.6" stroke-linecap="round"/></g>' +
      '<g class="pf"><path d="M25 33 l6 8 M29 32 l8 6" stroke="#5e3a22" stroke-width="2.6" stroke-linecap="round"/></g>' +
      '<ellipse cx="17" cy="29" rx="14" ry="7.5" fill="#8a5a3b"/><ellipse cx="16" cy="32" rx="9" ry="3.6" fill="#c89a72"/>' +
      '<path d="M3 26 q-4 -1 -4 2 q3 1 5 -0.5z" fill="#f6efe6"/>' +
      '<path d="M27 26 q4 -8 6 -12 l5 3 q-3 6 -8 12z" fill="#8a5a3b"/>' +
      '<ellipse cx="39" cy="15" rx="6.5" ry="4.6" fill="#8a5a3b" transform="rotate(-18 39 15)"/>' +
      '<path d="M35 11 l-3 -7 m1.6 3.4 l-4 -1 M38 10 l1 -8 m-.5 4 l3.5 -3" stroke="#c8a27a" stroke-width="1.7" stroke-linecap="round" fill="none"/>' +
      '<circle cx="40" cy="13.4" r="1.1" fill="#1b120c"/><ellipse cx="35" cy="11.5" rx="2.4" ry="1.2" fill="#6e4329" transform="rotate(-40 35 11.5)"/>' +
      (nariz ? '<circle class="nr" cx="45.4" cy="16.6" r="2.4" fill="#ff3347"/>' : '<circle cx="45.2" cy="16.6" r="1.7" fill="#3a2416"/>') +
      '<path d="M28.5 21.5 q4 3 8 1" stroke="' + RJ + '" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="32.5" cy="24.6" r="1.8" fill="' + ORO + '"/>' +
      '</g>';
  };
  var TRINEO = '<svg class="nz-sv" viewBox="0 0 156 52" aria-hidden="true">' +
    '<path class="rn" d="M54 16 Q80 26 96 22 M54 16 Q100 30 134 22" stroke="' + ORO + '" stroke-width="1.1" fill="none"/>' +
    '<g class="r2">' + RENO(66, false) + '</g><g class="r1">' + RENO(104, true) + '</g>' +
    // bolsa de regalos
    '<path d="M6 22 q-3 -12 8 -14 q11 2 8 14z" fill="#7a4a24"/><path d="M8 11 q6 -3 12 0" stroke="#5a3418" stroke-width="2" fill="none"/>' +
    '<rect x="10" y="3.5" width="6" height="6" rx="1" fill="' + VD + '"/><rect x="12.4" y="3.5" width="1.2" height="6" fill="#fff"/><rect x="16" y="5.5" width="5" height="5" rx="1" fill="' + RJ + '"/><rect x="18" y="5.5" width="1" height="5" fill="#fff"/>' +
    // Papá Noel
    '<circle cx="36" cy="18" r="9" fill="' + RJ + '"/><rect x="28" y="19" width="16" height="3" fill="#1b120c"/><rect x="34.5" y="18.6" width="3.6" height="3.8" rx=".6" fill="' + ORO + '"/>' +
    '<path d="M40 16 q9 0 14 0" stroke="' + RJ + '" stroke-width="4.4" stroke-linecap="round"/><circle cx="54.6" cy="16" r="2.3" fill="#1b120c"/>' +
    '<circle cx="38" cy="7.6" r="4.6" fill="#f2c7a5"/><path d="M34.2 8.2 q4 9 8.6 0 q-1 -1.4 -4.3 -1 q-3.3 -.4 -4.3 1z" fill="#fff"/><circle cx="39.6" cy="6.6" r=".8" fill="#1b120c"/>' +
    '<path d="M33.4 5.2 q4.6 -9 11 -3 l1.2 4 q-6 -4 -12.2 -1z" fill="' + RJ + '"/><path d="M33 5.6 q6 -2 12.6 .6" stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="46.4" cy="6.6" r="2" fill="#fff"/>' +
    // trineo
    '<path d="M4 22 h44 q8 0 10 9 l-1.5 6 H14 q-10 0 -10 -9z" fill="' + RJ + '"/><path d="M4 22 h44 q8 0 10 9" stroke="' + ORO + '" stroke-width="1.8" fill="none"/>' +
    '<path d="M10 28 q6 4 12 0 q6 4 12 0 q6 4 12 0" stroke="' + ORO + '" stroke-width="1.1" fill="none" opacity=".8"/>' +
    '<path d="M16 37 v6 M46 37 v6" stroke="' + ORO + '" stroke-width="1.8"/><path d="M4 43 H54 q8 0 8 -6 q0 -3 -3 -3" stroke="' + ORO + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
    '</svg>';
  var BOLSA = '<svg class="nz-sv nz-bo" viewBox="0 0 40 40" aria-hidden="true"><path d="M8 14h24l-2 20H10z" fill="' + ROSA + '"/><path d="M14 14v-3a6 6 0 0 1 12 0v3" stroke="' + OSC + '" stroke-width="2.2" fill="none"/></svg>';
  var REGALO = function (c) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="9" width="18" height="12" rx="2" fill="' + c + '"/><rect x="2" y="6.5" width="20" height="4" rx="1.5" fill="' + c + '"/><rect x="10.8" y="6.5" width="2.4" height="14.5" fill="#fff"/><path d="M12 6.5c-2-4-6-4-5.5-1.2.4 2 3.7 1.2 5.5 1.2zm0 0c2-4 6-4 5.5-1.2-.4 2-3.7 1.2-5.5 1.2z" fill="#fff"/></svg>'; };
  var COLS = [VD, RJ, ROSA];

  var K = '.nz-tr';
  var css = document.createElement('style'); css.id = 'nz-tr-css';
  css.textContent =
    K + '{position:relative;overflow:hidden;border-radius:18px;padding:12px 14px 10px;color:#fff;font-family:' + BF + ';background:linear-gradient(160deg,#ff009b 0%,#e6008c 55%,#c80078 100%);box-shadow:0 18px 36px -14px rgba(200,0,120,.55),inset 0 0 0 1px rgba(255,255,255,.08)}' +
    '.nz-trf{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:9990;transition:transform .45s cubic-bezier(.2,.8,.2,1),opacity .3s}' +
    '.nz-trf.min{transform:translateY(calc(100% + 30px));opacity:0;pointer-events:none}' +
    '.nz-tr-chip{position:fixed;left:12px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:9990;display:none;align-items:center;gap:8px;height:44px;padding:0 14px 0 8px;border:0;border-radius:999px;background:' + OSC + ';color:#fff;font:700 12px/1 ' + BF + ';box-shadow:0 10px 24px -8px rgba(6,30,45,.6)}' +
    '.nz-tr-chip.on{display:inline-flex}.nz-tr-chip .nz-sv{width:24px;height:24px}' +
    '@media(min-width:768px){.nz-trf{left:auto;right:18px;width:420px}}' +
    // cielo: estrellas y nieve
    K + ' .st{position:absolute;inset:0;pointer-events:none}' + K + ' .st i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;opacity:.2;animation:nzTw 2.6s ease-in-out infinite}' +
    '@keyframes nzTw{50%{opacity:.95;transform:scale(1.4)}}' +
    K + ' .lu{position:absolute;left:0;right:0;top:0;height:12px;pointer-events:none}' + K + ' .lu svg{display:block;width:100%;height:12px}' +
    K + ' .lu circle{animation:nzLu 1.6s ease-in-out infinite}' + K + ' .lu circle:nth-child(3n){animation-delay:.5s}' + K + ' .lu circle:nth-child(3n+1){animation-delay:1s}@keyframes nzLu{50%{opacity:.35}}' +
    K + ' .hd{position:relative;display:flex;align-items:flex-start;gap:10px;margin-top:6px}' +
    K + ' .tx{flex:1;font:500 13.5px/1.3 ' + BF + ';letter-spacing:.01em}' + K + ' .tx b{font-weight:800;color:#fff;background:linear-gradient(90deg,' + ROSA + ',#f08bbd);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}' +
    K + ' .tx small{display:block;margin-top:2px;font:600 10px/1 ' + BF + ';letter-spacing:.18em;text-transform:uppercase;color:' + CEL + '}' +
    K + ' .x{flex:none;width:26px;height:26px;border:0;border-radius:50%;background:rgba(255,255,255,.12);color:#fff;font:400 16px/26px ' + BF + ';text-align:center;padding:0;cursor:pointer}' +
    // recorrido
    K + ' .rc{position:relative;height:104px;margin:4px 6px 0}' +
    K + ' .ln{position:absolute;left:0;right:0;top:66px;height:3px;border-radius:3px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.35) 0 6px,transparent 6px 11px)}' +
    K + ' .ll{position:absolute;left:0;top:66px;height:3px;width:0;border-radius:3px;background:linear-gradient(90deg,' + ORO + ',#fff6d6,' + ROSA + ');box-shadow:0 0 10px rgba(255,236,170,.8);transition:width 1.3s cubic-bezier(.3,.9,.3,1)}' +
    K + ' .pt{position:absolute;top:54px;width:0}' + K + ' .pt .gf{position:absolute;left:-13px;top:0;width:26px;height:26px;padding:3px;border-radius:50%;background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1px rgba(255,255,255,.25);transition:transform .4s,background .4s}' +
    K + ' .pt .gf svg{display:block;width:100%;height:100%;filter:grayscale(.6) brightness(.9);transition:filter .4s}' +
    K + ' .pt.ok .gf{background:#fff;transform:scale(1.08)}' + K + ' .pt.ok .gf svg{filter:none}' +
    K + ' .pt.ok .gf:after{content:"✓";position:absolute;right:-5px;top:-5px;width:14px;height:14px;border-radius:50%;background:#2a8a50;color:#fff;font:700 9px/14px ' + BF + ';text-align:center}' +
    K + ' .pt span{position:absolute;top:29px;left:50%;transform:translateX(-50%);white-space:nowrap;text-align:center;font:500 9.5px/1.15 ' + BF + ';color:rgba(255,255,255,.72)}' + K + ' .pt span b{display:block;font:700 11px/1.1 ' + BF + ';color:#fff}' +
    K + ' .pt:first-of-type span{left:0;transform:none;text-align:left}' + K + ' .pt.u span{left:auto;right:0;transform:none;text-align:right}' +
    K + ' .pt.u .gf{left:-26px}' +
    K + ' .pt.pop .gf{animation:nzPop .7s cubic-bezier(.3,1.6,.5,1)}@keyframes nzPop{40%{transform:scale(1.45)}}' +
    // trineo volando
    K + ' .sl{position:absolute;left:0;top:4px;width:150px;height:52px;transition:transform 1.3s cubic-bezier(.3,.9,.3,1);will-change:transform}' +
    K + ' .sl .fl{position:absolute;inset:0;animation:nzVu 2.2s ease-in-out infinite}' +
    K + ' .sl .nz-sv{position:absolute;left:0;top:0;width:150px;height:50px;overflow:visible;filter:drop-shadow(0 6px 6px rgba(0,0,0,.35))}' +
    '@keyframes nzVu{0%,100%{transform:translateY(1px) rotate(-1.5deg)}50%{transform:translateY(-5px) rotate(1.5deg)}}' +
    K + ' .sl .pf{transform-origin:28px 32px;animation:nzPa .42s ease-in-out infinite alternate}' + K + ' .sl .pb{transform-origin:8px 32px;animation:nzPa .42s ease-in-out infinite alternate-reverse}' +
    '@keyframes nzPa{from{transform:rotate(-14deg)}to{transform:rotate(12deg)}}' +
    K + ' .sl .r2{animation:nzR2 2.2s ease-in-out infinite}@keyframes nzR2{50%{transform:translateY(-2px)}}' +
    K + ' .sl .r1{animation:nzR1 2.2s ease-in-out infinite .25s}@keyframes nzR1{50%{transform:translateY(-3px)}}' +
    K + ' .sl .nr{animation:nzNr 1.2s ease-in-out infinite}@keyframes nzNr{50%{filter:drop-shadow(0 0 4px #ff6070)}}' +
    K + ' .sl .es{position:absolute;right:92%;top:30px;width:70px;height:16px;pointer-events:none}' +
    K + ' .sl .es i{position:absolute;top:0;width:4px;height:4px;border-radius:50%;background:#fff6d6;box-shadow:0 0 6px #ffe9a8;opacity:0;animation:nzEs 1.4s linear infinite}' +
    '@keyframes nzEs{0%{opacity:.95;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(-26px,8px) scale(.2)}}' +
    K + '.mv .sl .es i{animation-duration:.8s}' +
    K + ' .sl .nz-bo{width:40px;height:40px;left:56px;top:6px}' +
    K + '.fin .tx b{-webkit-text-fill-color:#fff}' +
    // versión dentro del carrito
    '.nz-trc{margin:12px 0 4px}' + '.nz-trc' + ' .x{display:none}' +
    '#modal-cart .nvx-cg-eg{display:none!important}' +
    '.nz-tr-oc{display:none!important}' +
    // Nicol: la barra flotante va más chica, sin el trineo ni las luces, para que se vea más la página
    K + ' .lu{display:none!important}' +
    '.nz-trf{padding:10px 14px 8px}.nz-trf .sl{display:none}.nz-trf .rc{height:50px;margin-top:2px}.nz-trf .ln,.nz-trf .ll{top:13px}.nz-trf .pt{top:1px}' +
    '.nz-trf .hd{margin-top:0}.nz-trf .tx small{display:none}' +
    '@media(prefers-reduced-motion:reduce){' + K + ' *{animation:none!important;transition:none!important}}';
  document.head.appendChild(css);

  var pos = function (t) { // posición 0..1 en el recorrido (cada meta tiene su tramo)
    var tramos = NIV.length, i, ant = 0;
    for (i = 0; i < tramos; i++) { var m = NIV[i].monto; if (t < m) return (i + (t - ant) / (m - ant)) / tramos; ant = m; }
    return 1;
  };
  function luces() { var s = '<svg viewBox="0 0 300 12" preserveAspectRatio="none"><path d="M0 2 Q15 9 30 2 T60 2 T90 2 T120 2 T150 2 T180 2 T210 2 T240 2 T270 2 T300 2" stroke="rgba(255,255,255,.35)" stroke-width=".8" fill="none"/>'; var c = [RJ, VD, '#fff']; for (var i = 0; i < 10; i++) s += '<circle cx="' + (15 + i * 30) + '" cy="6.8" r="2.6" fill="' + c[i % 3] + '"/>'; return s + '</svg>'; }
  function estrellas(n) { var s = ''; for (var i = 0; i < n; i++) s += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 100).toFixed(1) + '%;animation-delay:' + (Math.random() * 2.6).toFixed(2) + 's"></i>'; return s; }
  function html(cl) {
    return '<div class="nz-tr ' + cl + '" role="status" aria-live="polite"><div class="st">' + estrellas(18) + '</div>' + (esNav ? '<div class="lu">' + luces() + '</div>' : '') +
      '<div class="hd"><div class="tx"></div><button type="button" class="x" aria-label="Minimizar">×</button></div>' +
      '<div class="rc"><div class="ln"></div><div class="ll"></div>' +
      NIV.map(function (n, i) { return '<div class="pt' + (i === NIV.length - 1 ? ' u' : '') + '" style="left:' + ((i + 1) / NIV.length * 100) + '%"><div class="gf">' + REGALO(COLS[i % 3]) + '</div><span><b>' + plata(n.monto) + '</b>' + corto(n) + '</span></div>'; }).join('') +
      '<div class="sl"><div class="fl"><div class="es">' + [0, 1, 2, 3, 4].map(function (k) { return '<i style="left:' + (60 - k * 13) + 'px;animation-delay:' + (k * .25) + 's"></i>'; }).join('') + '</div>' + (esNav ? TRINEO : BOLSA) + '</div></div></div></div>';
  }
  function corto(n) { if ((CF.carrito || {}).simple && n.corto) return n.corto; var t = String(n.corto || n.texto || ''); return /m[ií]nima/i.test(t) ? 'Mínima' : (/sucursal/i.test(t) ? 'Envío sucursal' : (/domicilio/i.test(t) ? 'Envío domicilio' : t)); }
  var ultimo = -1;
  function pintar(box, t) {
    if (!box) return;
    var sig = NIV.filter(function (n) { return t < n.monto; })[0], hecho = NIV.filter(function (n) { return t >= n.monto; }).pop();
    var tx = box.querySelector('.tx');
    var txt = sig ? 'Te faltan <b>' + plata(sig.monto - t) + '</b> para ' + sig.texto + '<small>' + (hecho ? (hecho.listo || '') : (esNav ? 'Papá Noel ya está en camino' : 'Tu pedido mayorista')) + '</small>'
      : '<b>' + (NIV[NIV.length - 1].listo || '¡Llegaste!') + '</b><small>' + (esNav ? 'Papá Noel llegó a destino' : 'Meta cumplida') + '</small>';
    if (tx.innerHTML !== txt) tx.innerHTML = txt;
    box.classList.toggle('fin', !sig);
    var p = pos(t), rc = box.querySelector('.rc'), sl = box.querySelector('.sl'), W = rc.offsetWidth || 300, sw = sl.offsetWidth || 150;
    sl.style.transform = 'translateX(' + Math.max(0, Math.min(W - sw, p * W - sw * .62)) + 'px)';
    box.querySelector('.ll').style.width = (p * 100) + '%';
    $$('.pt', box).forEach(function (pt, i) { var ok = t >= NIV[i].monto; if (ok && !pt.classList.contains('ok') && box.__t != null) { pt.classList.add('pop'); setTimeout(function () { pt.classList.remove('pop'); }, 800); } pt.classList.toggle('ok', ok); });
    if (box.__t != null && box.__t !== t) { box.classList.add('mv'); clearTimeout(box.__m); box.__m = setTimeout(function () { box.classList.remove('mv'); }, 1400); }
    box.__t = t;
  }
  // Toma el mayor de los subtotales que muestra la plantilla (algunos vienen vacíos); si no hay ninguno, el del carrito guardado
  function subtotal() {
    var m = 0; $$('.js-cart-subtotal, .js-ajax-cart-total').forEach(function (e) { var v = num(e.textContent); if (v > m) m = v; });
    if (!m) { try { if (window.LS && LS.cart && LS.cart.items && LS.cart.items.length) m = Math.round((+LS.cart.subtotal || 0) / 100); } catch (e) {} }
    return m;
  }

  // barra flotante (inicio, listas y ficha)
  var flot, chip;
  function flotante() {
    if (flot || !document.body) return;
    var w = document.createElement('div'); w.innerHTML = html('nz-trf'); flot = w.firstChild; document.body.appendChild(flot);
    chip = document.createElement('button'); chip.type = 'button'; chip.className = 'nz-tr-chip'; chip.innerHTML = BOLSA + '<span></span>'; document.body.appendChild(chip);
    var cerrado = false; try { cerrado = sessionStorage.getItem('nzTr') === '0'; } catch (e) {}
    var set = function (v) { cerrado = v; flot.classList.toggle('min', v); chip.classList.toggle('on', v); try { sessionStorage.setItem('nzTr', v ? '0' : '1'); } catch (e) {} };
    flot.querySelector('.x').addEventListener('click', function () { set(true); });
    chip.addEventListener('click', function () { set(false); });
    set(cerrado);
  }
  // en el carrito, en el lugar de la barra del motor
  function enCarrito() {
    var m = $('#modal-cart'); if (!m) return null; var c = m.querySelector('.nz-trc'); if (c) return c;
    var ref = m.querySelector('.nvx-cg-eg') || m.querySelector('.nvx-cg'); if (!ref) return null;
    var w = document.createElement('div'); w.innerHTML = html('nz-trc'); c = w.firstChild;
    if (ref.classList.contains('nvx-cg')) ref.insertBefore(c, ref.firstChild); else ref.parentNode.insertBefore(c, ref);
    return c;
  }
  // la barra de Nuby queda oculta: esta cumple la misma función
  function nuby() {
    $$('body div').forEach(function (d) {
      if (d.classList.contains('nz-tr-oc')) { if (d.style.display !== 'none') d.style.setProperty('display', 'none', 'important'); return; } if (d.__nzn || d.closest('.nz-tr,.nvx-cg,.nz-tr-chip')) return; var t = d.textContent || '';
      if (t.length > 400 || !/Te faltan\s*\$/.test(t) || !/(compra m[ií]nima|env[ií]o gratis)/i.test(t)) return;
      if (d.querySelector('.nz-tr,.nvx-cg,.js-ajax-cart-list')) return;
      var x = d; while (x.parentElement && x.parentElement !== document.body && (x.parentElement.textContent || '').length < t.length * 1.25 && !x.parentElement.querySelector('.js-ajax-cart-list,.nvx-cg')) x = x.parentElement;
      x.classList.add('nz-tr-oc'); x.style.setProperty('display', 'none', 'important'); d.__nzn = 1;
    });
  }
  // el botón de WhatsApp flotante sube para no quedar tapado
  function subirWa() {
    if (!flot) return; var h = flot.classList.contains('min') ? 0 : flot.offsetHeight + 10;
    $$('a[href*="wa.me"],a[href*="whatsapp"]').forEach(function (a) { var e = a; for (var i = 0; i < 3 && e; i++) { if (getComputedStyle(e).position === 'fixed') break; e = e.parentElement; } if (!e || getComputedStyle(e).position !== 'fixed' || e.closest('.nz-tr')) return; if (e.__nzb == null) e.__nzb = parseFloat(getComputedStyle(e).bottom) || 16; e.style.setProperty('bottom', (e.__nzb + h) + 'px', 'important'); e.style.transition = 'bottom .4s'; });
    // en la ficha, si está la barra fija de compra, la barra flota encima
    var sb = $$('body > *').filter(function (e) { if (e === flot || e === chip) return false; var cs = getComputedStyle(e); return cs.position === 'fixed' && cs.bottom === '0px' && e.offsetHeight > 40 && e.offsetHeight < 140 && e.offsetWidth > innerWidth * .8 && cs.display !== 'none' && cs.visibility !== 'hidden'; })[0];
    flot.style.bottom = sb ? (sb.offsetHeight + 8) + 'px' : '';
  }
  function tick() {
    nuby(); flotante(); var t = subtotal();
    pintar(flot, t); var c = enCarrito(); if (c) pintar(c, t);
    if (chip) chip.querySelector('span').textContent = NIV.filter(function (n) { return t < n.monto; })[0] ? 'Faltan ' + plata(NIV.filter(function (n) { return t < n.monto; })[0].monto - t) : '¡Llegaste!';
    var abierto = $('#modal-cart.modal-show, #modal-cart.show, .modal-cart.modal-show'); if (flot) flot.style.visibility = abierto ? 'hidden' : '';
    subirWa();
  }
  var go = function () { tick(); setInterval(tick, 700); var mo = new MutationObserver(function () { clearTimeout(go.t); go.t = setTimeout(nuby, 60); }); mo.observe(document.body, { childList: true, subtree: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(go, 600); }); else setTimeout(go, 600);
})();

/* Nazarena · pedidos de Nicol (16/12): barra de arriba de la plantilla fija y sin rotar, y tarjetas con
   solo precio y "Agregar al carrito" (el botón de compra rápida de su plantilla, con el estilo de la marca). */
(function () {
  if (window.__nzTj) return; window.__nzTj = 1;
  var ROSA = '#ff009b', AZ = '#0077b3';
  var st = document.createElement('style'); st.id = 'nz-tj-css';
  st.textContent =
    '.section-adbar{display:block!important;background:' + ROSA + '!important;color:#fff!important;padding:8px 10px!important;text-align:center}' +
    '.section-adbar .swiper-slide{font:700 11px/1.35 Roboto,Arial,sans-serif!important;letter-spacing:.04em;text-transform:uppercase;color:#fff!important;white-space:normal!important}' +
    '.section-adbar .swiper-wrapper{transform:none!important}' +
    // la plantilla esconde la barra al bajar (sube la cabecera): queda siempre a la vista
    'header.js-head-main.adbar-hidden{top:0!important}' +
    '#nvx-grilla{scroll-margin-top:190px}' +
    '.js-item-product .item-actions{margin-top:10px!important;padding-top:0!important}' +
    '.js-item-product .item-submit-container{display:block!important}' +
    '.js-item-product input.btn-small-quickshop{display:block!important;width:100%!important;margin:0!important;padding:11px 8px!important;border:0!important;border-radius:999px!important;background:' + ROSA + '!important;color:#fff!important;' +
      'font:800 11px/1.1 Roboto,Arial,sans-serif!important;letter-spacing:.08em!important;text-transform:uppercase!important;text-decoration:none!important;cursor:pointer;box-shadow:0 8px 18px -10px ' + ROSA + '}' +
    '.js-item-product input.btn-small-quickshop:hover{background:' + AZ + '!important}' +
    '.js-item-product .item-quickshop-icon{display:none!important}' +
    '.js-item-product .js-addtocart-placeholder{width:100%;padding:11px 8px;border-radius:999px;background:' + ROSA + ';color:#fff;font:800 11px/1.1 Roboto,Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase}' +
    '.js-item-product .js-addtocart-placeholder .btn-link{color:#fff!important;text-decoration:none!important}' +
    '.js-item-product .item-price{font-weight:800!important;font-size:16px!important;color:#0b2a3c!important}';
  document.head.appendChild(st);
  var TXT = 'Agregar al carrito';
  function poner() {
    [].forEach.call(document.querySelectorAll('.js-item-product input.btn-small-quickshop'), function (b) { if (b.value !== TXT) { b.value = TXT; b.setAttribute('alt', TXT); } });
    [].forEach.call(document.querySelectorAll('.js-item-product .js-addtocart-placeholder .btn-link'), function (e) { if (e.textContent.trim() !== TXT) e.textContent = TXT; });
  }
  var go = function () { poner(); setInterval(poner, 1200); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

;/* Nazarena · buscador del encabezado: en el celular la lupa abre una barra para escribir
   (antes el campo quedaba tapado por la lupa y se buscaba vacío). Con texto, busca normal. */
(function () {
  if (window.__nzBus) return; window.__nzBus = 1;
  var st = document.createElement('style'); st.id = 'nz-bus-css';
  st.textContent = '@media (max-width:767px){' +
    'html.nz-bus header.js-head-main .js-search-utility{position:absolute!important;left:0!important;right:0!important;top:100%!important;width:100%!important;max-width:100%!important;flex:none!important;padding:10px 14px 12px!important;background:#00c1ff!important;z-index:60!important;box-shadow:0 10px 20px -12px rgba(11,42,60,.45)}' +
    'html.nz-bus header.js-head-main .js-search-utility .js-search-form,html.nz-bus header.js-head-main .js-search-utility span.position-relative,html.nz-bus header.js-head-main .js-search-utility .form-group{display:block!important;width:100%!important;position:relative!important}html.nz-bus header.js-head-main .js-search-utility .utilities-container{display:none!important}' +
    'html.nz-bus header.js-head-main .js-search-input{display:block!important;width:100%!important;height:44px!important;padding:0 48px 0 16px!important;border-radius:999px!important;background:#fff!important;border:2px solid #ff009b!important;color:#0b2a3c!important;font-size:16px!important}' +
    'html.nz-bus header.js-head-main .js-search-input::placeholder{color:#7a8f99!important}' +
    'html.nz-bus header.js-head-main .js-search-input-submit{position:absolute!important;right:8px!important;top:50%!important;transform:translateY(-50%)!important;width:40px!important;height:40px!important;margin:0!important;padding:0!important;display:flex!important;align-items:center!important;justify-content:center!important}html.nz-bus header.js-head-main .js-search-input-submit svg{position:static!important;margin:0!important;width:20px!important;height:20px!important;stroke:#ff009b!important}' +
    'html.nz-bus header.js-head-main .js-search-input-submit svg,html.nz-bus header.js-head-main .js-search-input-submit *{fill:#ff009b!important;color:#ff009b!important}}';
  (document.head || document.documentElement).appendChild(st);
  var movil = function () { return window.innerWidth < 768; };
  var inp = function () { return document.querySelector('header.js-head-main .js-search-input'); };
  document.addEventListener('click', function (e) {
    if (!movil()) return;
    var bt = e.target.closest && e.target.closest('header.js-head-main .js-search-input-submit, header.js-head-main .js-search-input');
    var h = document.documentElement;
    if (bt) {
      var i = inp(); if (!i) return;
      if (!h.classList.contains('nz-bus') || !i.value.trim()) {
        if (bt.classList.contains('js-search-input-submit') || !h.classList.contains('nz-bus')) { e.preventDefault(); e.stopPropagation(); }
        h.classList.add('nz-bus'); setTimeout(function () { i.focus(); }, 30);
      }
      return;
    }
    // Tocar fuera del buscador lo cierra
    if (h.classList.contains('nz-bus') && !(e.target.closest && e.target.closest('header.js-head-main .js-search-utility'))) h.classList.remove('nz-bus');
  }, true);
  // Enter con el campo vacío no manda una búsqueda vacía
  document.addEventListener('submit', function (e) {
    var f = e.target; if (!f || !f.classList || !f.classList.contains('js-search-form')) return;
    var i = f.querySelector('.js-search-input'); if (i && !i.value.trim()) { e.preventDefault(); i.focus(); }
  }, true);
})();

;/* Nazarena · paleta clara (pedido de Nicol): el azul oscuro pasa al celeste clarito #daf2f4 y el rosa es #ff009b.
   Donde un texto claro queda sobre fondo claro pasa a tinta oscura; los botones que eran azules pasan a rosa. */
(function () {
  if (!(window.NEVUX_CFG || {}).nazarena || window.__nzClaro) return; window.__nzClaro = 1;
  var TINTA = '#0b2a3c', SUAVE = '#3d5866', ROSA = '#ff009b', ORO = '#8a6a1f', CLARO = '#daf2f4', CLARO2 = '#c8eaee';
  var st = document.createElement('style'); st.id = 'nz-claro-css';
  st.textContent =
    // Barra de compra mínima: rosa con textos blancos legibles
    '.nz-tr .tx b{background:none!important;-webkit-text-fill-color:#fff!important;color:#fff!important;text-decoration:underline;text-underline-offset:3px}' +
    '.nz-tr .tx small{color:#ffe3f2!important}.nz-tr .pt span{color:rgba(255,255,255,.9)!important}.nz-tr .ln{background:repeating-linear-gradient(90deg,rgba(255,255,255,.55) 0 6px,transparent 6px 11px)!important}' +
    '.nz-tr .ll{background:linear-gradient(90deg,#fff6d6,#fff)!important}.nz-tr-chip{background:' + ROSA + '!important}' +
    // "Quedan": etiqueta dorada clara (no rosa)
    '.qd{background:#fbefd0!important;color:#6b4e12!important}' +
    // Footer y secciones claras: separadores visibles
    'footer.js-footer .footer-menu-link,footer.js-footer a:not(.nvx-ft-lg a){color:' + TINTA + '!important}footer.js-footer .nvx-ft-lg a{color:#fff!important}footer.js-footer .social-icon svg,footer.js-footer .social-icon svg *{fill:' + TINTA + '!important;color:' + TINTA + '!important}a[href*="/bijouterie-y-accesorios/"] em{color:#ffd1ec!important;-webkit-text-fill-color:#ffd1ec!important}footer.js-footer{color:' + TINTA + '}' +
    'footer.js-footer [class*="nvx-ft"] *{border-color:rgba(11,42,60,.12)}';
  (document.head || document.documentElement).appendChild(st);
  var rgb = function (s) { var m = String(s).match(/[\d.]+/g); return m ? m.map(Number) : null; };
  var lum = function (c) { var f = function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
  var AZUL = /rgb\((0, 166, 230|0, 119, 179|0, 90, 136|10, 63, 92|0, 136, 199|0, 102, 154)\)/g;
  var fondo = function (e) {
    for (var x = e; x && x.nodeType === 1; x = x.parentElement) {
      var cs = getComputedStyle(x);
      if (/url\(/.test(cs.backgroundImage) || x.tagName === 'IMG' || x.tagName === 'VIDEO') return null;
      if (cs.backgroundImage !== 'none') { var m = cs.backgroundImage.match(/rgba?\([^)]+\)/); if (m) return rgb(m[0]); }
      var c = rgb(cs.backgroundColor); if (c && (c[3] === undefined || c[3] > .5)) return c;
    }
    return [238, 249, 250];
  };
  function pasar() {
    [].forEach.call(document.querySelectorAll('body *:not(script):not(style):not(svg):not(svg *):not(img):not(video):not(source):not(picture):not(br)'), function (e) {
      if (e.__nzk || e.__nzv) return;
      // Filtro barato antes de leer estilos: solo textos, botones y secciones del diseño
      var conTexto = false; for (var q = e.firstChild; q; q = q.nextSibling) if (q.nodeType === 3 && q.textContent.trim()) { conTexto = true; break; }
      var cn = typeof e.className === 'string' ? e.className : '';
      if (!conTexto && !/^(A|BUTTON|INPUT)$/.test(e.tagName) && !/(^|\s)(nv|nz)/.test(cn)) { if (listo) e.__nzv = 1; return; }
      if (listo) e.__nzv = 1;
      if (e.closest('#modal-cart,.nz-tr,.nz-trf,[id^="nubea"],.js-nubesdk-slot,#homepage-reviews-container')) return;
      var cs = getComputedStyle(e);
      // Degradés azules → celeste clarito
      if (cs.backgroundImage !== 'none' && !/url\(/.test(cs.backgroundImage) && AZUL.test(cs.backgroundImage)) {
        AZUL.lastIndex = 0; e.style.setProperty('background-image', cs.backgroundImage.replace(AZUL, function (m, k) { return k === '0, 166, 230' || k === '0, 136, 199' ? 'rgb(200, 234, 238)' : 'rgb(218, 242, 244)'; }), 'important');
      }
      AZUL.lastIndex = 0;
      var bc = rgb(cs.backgroundColor);
      // Botones que eran azules (ahora celeste clarito con texto blanco) → rosa
      if (bc && bc[0] === 218 && bc[1] === 242 && bc[2] === 244 && /^(A|BUTTON|SPAN|INPUT)$/.test(e.tagName) && e.getBoundingClientRect().height < 80) {
        var tc = rgb(cs.color); if (tc && lum(tc) > .6) { e.style.setProperty('background-color', ROSA, 'important'); e.style.setProperty('color', '#fff', 'important'); e.__nzk = 1; return; }
      }
      var txt = [].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); });
      if (!txt) return;
      var col = rgb(cs.webkitTextFillColor && cs.webkitTextFillColor !== cs.color ? cs.webkitTextFillColor : cs.color); if (!col) return;
      var f = fondo(e); if (!f || lum(f) < .55) return;
      var L = lum(col), bajo = (Math.max(L, lum(f)) + .05) / (Math.min(L, lum(f)) + .05) < 3;
      if (!bajo) return;
      var dorado = col[0] > 180 && col[1] > 150 && col[2] < 150 && col[0] - col[2] > 60;
      var tenue = (col[3] !== undefined && col[3] < .9) || /^(SMALL|P|LI|SPAN)$/.test(e.tagName) && parseFloat(cs.fontSize) < 15;
      var nuevo = dorado ? ORO : tenue ? SUAVE : TINTA;
      e.style.setProperty('color', nuevo, 'important');
      if (cs.webkitBackgroundClip === 'text' || cs.backgroundClip === 'text') { e.style.setProperty('-webkit-text-fill-color', nuevo, 'important'); e.style.setProperty('background', 'none', 'important'); }
      else if (cs.webkitTextFillColor && cs.webkitTextFillColor !== cs.color) e.style.setProperty('-webkit-text-fill-color', nuevo, 'important');
      e.__nzk = 1;
    });
  }
  // Arranca enseguida (para que no se vea texto claro sobre claro) y después repasa unos segundos
  var listo = false, k = 0, paso = function () { pasar(); if (++k > 14) { listo = true; return; } setTimeout(paso, k < 6 ? 200 : 900); };
  setTimeout(paso, 60);
  new MutationObserver(function () { clearTimeout(pasar.t); pasar.t = setTimeout(pasar, 250); }).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('scroll', function () { clearTimeout(pasar.s); pasar.s = setTimeout(pasar, 200); }, { passive: true });
})();

;/* Nazarena · en la compu: barra de búsqueda visible (no solo la lupa) y el logo gira siempre,
   aunque la compu tenga las animaciones reducidas (Nicol lo ve quieto en la PC y girando en el celu). */
(function () {
  if (!(window.NEVUX_CFG || {}).nazarena || window.__nzPc) return; window.__nzPc = 1;
  var st = document.createElement('style'); st.id = 'nz-pc-css';
  st.textContent =
    '@media (prefers-reduced-motion:reduce){html body .nvx-lg .r{animation:nvx-lgr 2.6s linear infinite!important}}' +
    '@media (min-width:768px){' +
            'header.js-head-main .js-search-utility .form-group{position:relative!important}' +
      'html body header.js-head-main .js-search-input{width:100%!important;min-width:220px;height:40px!important;padding:0 44px 0 16px!important;border-radius:999px!important;background:#fff!important;border:2px solid #ff009b!important;color:#0b2a3c!important;font-size:14px!important;box-shadow:0 6px 16px -10px rgba(11,42,60,.45)!important}' +
      'html body header.js-head-main .js-search-input::placeholder{color:#7a8f99!important}' +
      'header.js-head-main .js-search-input-submit{position:absolute!important;right:6px!important;top:50%!important;transform:translateY(-50%)!important;width:32px!important;height:32px!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important;margin:0!important}' +
      'header.js-head-main .js-search-input-submit svg{position:static!important;margin:0!important;width:18px!important;height:18px!important}' +
      'html body header.js-head-main .js-search-input-submit svg,html body header.js-head-main .js-search-input-submit svg *{fill:#ff009b!important;color:#ff009b!important}}';
  (document.head || document.documentElement).appendChild(st);
})();

/* Nazarena · compu: reseñas sin huecos y foto del producto que acompaña el scroll */
(function () {
  if (window.__nzPc2) return;
  window.__nzPc2 = true;
  var st = document.createElement('style');
  st.id = 'nz-pc2-css';
  st.textContent =
    '@media (min-width:768px){' +
      '#homepage-reviews-container>div>div[style*="grid-template-columns"]{display:block!important;column-count:3;column-gap:16px}' +
      '#homepage-reviews-container>div>div[style*="grid-template-columns"]>*{display:block!important;width:100%!important;margin:0 0 16px!important;break-inside:avoid;-webkit-column-break-inside:avoid}' +
      '.template-product .col-md-7.nvx-3d-p>.row.nvx-3d{position:sticky!important;top:var(--nz-gt,190px);align-self:flex-start}' +
    '}';
  (document.head || document.documentElement).appendChild(st);
  var ajustar = function () {
    var g = document.querySelector('.template-product .col-md-7.nvx-3d-p>.row.nvx-3d');
    if (!g) return;
    var h = document.querySelector('header.js-head-main');
    var hh = h ? Math.max(0, h.getBoundingClientRect().bottom) : 0;
    var top = Math.min(hh + 12, window.innerHeight - g.offsetHeight - 12);
    document.documentElement.style.setProperty('--nz-gt', Math.round(top) + 'px');
  };
  var n = 0;
  var iv = setInterval(function () { ajustar(); if (++n > 20) clearInterval(iv); }, 500);
  window.addEventListener('resize', ajustar);
  window.addEventListener('load', ajustar);
})();

/* Nazarena · sin la caja de despacho/llegada en el producto (pedido de Rodrigo) */
(function () {
  if (window.__nzEnvio) return;
  window.__nzEnvio = true;
  var st = document.createElement('style');
  st.id = 'nz-envio-css';
  st.textContent = 'html body .nvx-wship{display:none!important}';
  (document.head || document.documentElement).appendChild(st);
})();

/* Nazarena · Carrito simple (pedido de Nicol, 18/12): que el cliente compre sin interrupciones.
   Fondo celeste clarito (#daf2f4, pedido de Nicol), productos chicos con su foto, la barra de envío gratis compacta (sin trineo) y un solo botón
   "Iniciar compra" en rosa fuerte (el de la plantilla, que respeta la compra mínima). Sin sugeridos, sin bloque
   de Fiestas, sin moños ni luces. Además pisa el texto de la barra de anuncios de la plantilla (config.adbar). */
(function () {
  var CF = window.NEVUX_CFG || {}; if (!CF.nazarena || window.__nzSimple) return; window.__nzSimple = 1;
  if (CF.adbar) {
    var adbar = function () { [].forEach.call(document.querySelectorAll('.js-adbar .swiper-slide'), function (e) { if (e.textContent.trim() !== CF.adbar) e.textContent = CF.adbar; }); };
    adbar(); document.addEventListener('DOMContentLoaded', adbar); setTimeout(adbar, 1200); setTimeout(adbar, 4000);
  }
  // Toda la frase de la barra de envío gratis en mayúsculas (flotante y en el carrito)
  var st = document.createElement('style'); st.id = 'nz-simple-css';
  st.textContent = '.nz-tr .tx{text-transform:uppercase;font-weight:700;letter-spacing:.02em}.nz-tr .tx b{-webkit-text-fill-color:#fff;color:#fff;background:none}';
  if (!(CF.carrito || {}).simple) { document.head.appendChild(st); return; }
  var P = 'html body #modal-cart.nvx-cart-hogar', ROSA = '#ff009b', OSC = '#0b2a3c', BF = '"Roboto",Arial,sans-serif';
  st.textContent +=
    P + ',' + P + ' .modal-header,' + P + ' .modal-body,' + P + ' .modal-content{background:#daf2f4!important;color:' + OSC + '!important}' +
    P + ' .modal-header{border-bottom:1px solid #b9e3e7!important;padding:14px 16px!important}' +
    P + ' .modal-title,' + P + ' .modal-header *{color:' + OSC + '!important;font-family:' + BF + '!important}' + P + ' .modal-title{font-weight:800!important;font-size:17px!important;letter-spacing:.06em;text-transform:uppercase}' +
    P + ' .modal-close svg,' + P + ' .modal-header svg{fill:' + OSC + '!important;color:' + OSC + '!important}' +
    P + ' .modal-body{padding:12px 14px 20px!important}' +
    // Lo que sobra
    P + ' .nv-cart,' + P + ' .nv-luces,' + P + ' .nv-mn,' + P + ' .cn-acebo,' + P + ' .nv-acebo,' + P + ' .nvx-cg-sg,' + P + ' .nvx-hg-tr,' + P + ' .nvx-hg-pg,' + P + ' .nvx-cg-d,' + P + ' .nvx-cg-r,' + P + ' .nvx-cg-info,' + P + ' .nvx-cg-pay{display:none!important}' +
    P + ' .modal-header svg.nv-acebo,' + P + ' .modal-header .nv-acebo{display:none!important}' +
    // Productos chicos, con foto
    P + ' .js-ajax-cart-list .cart-item{display:flex!important;flex-wrap:nowrap!important;align-items:center;gap:10px;margin:0 0 8px!important;padding:8px 10px 8px 8px!important;background:transparent!important;border:1px solid #f3a6d4!important;border-radius:12px!important;box-shadow:none!important;color:' + OSC + '}' +
    P + ' .js-ajax-cart-list .cart-item>.col-auto:first-child{flex:0 0 62px!important;width:62px!important;max-width:62px!important;padding:0!important}' +
    P + ' .js-ajax-cart-list .cart-item>.col-auto:first-child>a{display:block!important;height:62px!important;padding:0!important;position:static!important}' +
    P + ' .js-ajax-cart-list .cart-item>.col{flex:1 1 0!important;width:auto!important;max-width:none!important}' +
    P + ' .js-ajax-cart-list .cart-item img{position:static!important;display:block!important;width:62px!important;height:62px!important;object-fit:cover;border-radius:8px;opacity:1!important;visibility:visible!important;filter:none!important}' +
    P + ' .js-ajax-cart-list .cart-item>.col{flex:1 1 auto!important;min-width:0;margin:0!important;padding-left:0!important}' +
    P + ' .js-ajax-cart-list .cart-item [data-component="line-item.name"],' + P + ' .js-ajax-cart-list .cart-item [data-component="line-item.name"] a{font:600 12px/1.3 ' + BF + '!important;color:' + OSC + '!important;text-transform:uppercase;margin:0 0 4px!important}' +
    P + ' .js-ajax-cart-list .js-cart-item-subtotal{font:800 14px/1 ' + BF + '!important;color:' + OSC + '!important}' +
    P + ' .js-ajax-cart-list .js-cart-item-subtotal-compare-price-container{display:none!important}' +
    P + ' .js-ajax-cart-list [data-store="cart-item-labels"]{margin:0!important}' +
    P + ' .js-ajax-cart-list .btn-link{color:#8a94a3!important;font-size:11.5px!important;margin:0 0 4px!important;padding:0!important}' +
    P + ' .js-ajax-cart-list .form-quantity{margin:0!important}' + P + ' .js-ajax-cart-list .form-quantity .form-row{border:1px solid #e4c3d8;border-radius:8px;flex-wrap:nowrap}' +
    P + ' .js-ajax-cart-list .js-cart-quantity-btn{width:28px!important;height:30px!important;line-height:30px!important;color:' + OSC + '!important}' + P + ' .js-ajax-cart-list .js-cart-quantity-btn svg{fill:' + OSC + '!important}' +
    P + ' .js-ajax-cart-list .js-cart-quantity-input{height:30px!important;width:30px!important;padding:0!important;color:' + OSC + '!important;font:700 14px ' + BF + '!important;background:transparent!important;border:0!important}' +
    // Barra de envío gratis compacta, sin trineo
    P + ' .nz-trc{margin:6px 0 10px!important;padding:10px 14px 8px!important}' + P + ' .nz-trc .sl,' + P + ' .nz-trc .st{display:none!important}' +
    P + ' .nz-trc .rc{height:50px!important;margin-top:2px!important}' + P + ' .nz-trc .ln,' + P + ' .nz-trc .ll{top:13px!important}' + P + ' .nz-trc .pt{top:1px!important}' + P + ' .nz-trc .hd{margin-top:0!important}' + P + ' .nz-trc .tx small{display:none!important}' +
    // Nicol: sin el cuadro de medios de envío ni la fila "Envío: Calculalo" (el envío se elige al finalizar la compra)
    P + ' .js-fulfillment-info.cart-fulfillment-info,' + P + ' .js-shipping-calculator-head,' + P + ' .js-shipping-cost-table{display:none!important}' +
    // Envío, cupón y totales legibles
    P + ' .js-fulfillment-info,' + P + ' .js-fulfillment-info.cart-fulfillment-info{background:#fff!important;border:1px solid #f3d3e7!important;border-radius:12px!important}' +
    P + ' .js-shipping-calculator-head *,' + P + ' .js-fulfillment-info *,' + P + ' [data-store="coupon-input"] *,' + P + ' .cart-totals-container,' + P + ' .cart-totals-container *{color:' + OSC + '!important}' +
    P + ' .js-fulfillment-info .form-label,' + P + ' .js-fulfillment-info .font-small,' + P + ' .js-fulfillment-info span,' + P + ' .js-fulfillment-info strong{color:' + OSC + '!important}' + P + ' .js-fulfillment-info a.btn-link,' + P + ' .js-shipping-calculator-head a.btn-link{color:' + ROSA + '!important}' +
    P + ' .js-fulfillment-info a,' + P + ' .js-shipping-calculator-head a{color:' + ROSA + '!important}' + P + ' .js-shipping-cost-table{background:none!important;border:0!important}' + P + ' [data-store="coupon-input"]{border-color:#f3d3e7!important}' + P + ' [data-store="coupon-input"] svg{fill:' + OSC + '!important}' +
    P + ' .cart-subtotals-container,' + P + ' .cart-subtotals-container *,' + P + ' .cart-totals-container .row *{font-family:' + BF + '!important;font-size:14px!important;font-weight:600!important}' + P + ' .cart-subtotals-container{opacity:1!important}' + P + ' .js-visible-on-cart-filled.cart-row *{color:' + OSC + '!important}' + P + ' .js-cart-total{font:800 26px/1 ' + BF + '!important;letter-spacing:0!important}' +
    P + ' .cart-total-label{font:800 13px ' + BF + '!important;letter-spacing:.14em!important}' +
    // Un solo botón: Iniciar compra, rosa fuerte
    P + ' .js-ajax-cart-submit{position:static!important;width:auto!important;height:auto!important;overflow:visible!important;clip:auto!important;margin:14px 0 6px!important}' +
    // Compra mínima: si la tienda esconde el botón (no llega a $20.000), queda escondido y se ve su aviso
    P + ' .js-ajax-cart-submit[style*="none"]{display:none!important}' +
    P + ' .js-ajax-cart-minimum{background:#fff!important;border:1.5px solid ' + ROSA + '!important;border-radius:12px!important;color:' + OSC + '!important;font:700 13px/1.4 ' + BF + '!important;padding:12px 14px!important;margin:14px 0 6px!important}' +
    P + ' .js-ajax-cart-submit input[type=submit],' + P + ' .js-ajax-cart-submit button,' + P + ' .js-ajax-cart-submit .btn{display:block!important;width:100%!important;min-height:56px!important;background:' + ROSA + '!important;border:0!important;border-radius:14px!important;color:#fff!important;font:800 16px/1 ' + BF + '!important;letter-spacing:.12em!important;text-transform:uppercase!important;opacity:1!important;box-shadow:0 12px 26px -10px rgba(255,0,155,.65)!important}';
  document.head.appendChild(st);
})();

/* ===================== AÑO NUEVO NAZARENA =====================
   Pedido de Nicol (30/12): diseño de Año Nuevo. Dorado, champagne y los colores de la marca.
   Fuegos artificiales en la portada, brindis con cuenta regresiva a las 00 y saludo en el pie.
   Solo entre anioNuevo.desde y anioNuevo.hasta (config nazarena.anioNuevo). */
(function () {
  var C = window.NEVUX_CFG || window.NEVUX || {}, NZ = C.nazarena; if (!NZ || window.__nzAn) return;
  var AN = NZ.anioNuevo || { desde: '2026-12-30T00:00:00-03:00', hasta: '2027-01-06T23:59:59-03:00' };
  var t = Date.now(); if (t < new Date(AN.desde).getTime() || t > new Date(AN.hasta).getTime()) return;
  window.__nzAn = 1;
  var ANIO = AN.anio || '2027', FIN = new Date(AN.fecha || '2027-01-01T00:00:00-03:00').getTime();
  var ORO = '#e2c27a', ORO2 = '#b8923f', ROSA = '#ff009b', CEL = '#00c1ff', TINTA = '#0b2a3c', NOCHE = '#0b2a3c';
  var TF = "'Domine',Georgia,serif", BF = "'Roboto',system-ui,sans-serif";
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var P = location.pathname, esHome = P === '/' || P === '', esProd = /\/productos\//.test(P);
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var COPAS = '<svg class="an-copas" viewBox="0 0 120 90" aria-hidden="true"><defs><linearGradient id="anCh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="' + ORO + '"/></linearGradient></defs>' +
    '<g class="an-c1"><path d="M30 10h22l-3 26a8 8 0 0 1-16 0z" fill="rgba(255,255,255,.22)" stroke="#fff" stroke-width="1.8"/><path d="M32.4 18h17.2l-2 18a6.6 6.6 0 0 1-13.2 0z" fill="url(#anCh)"/><path d="M41 44v26M33 72h16" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>' +
    '<circle class="an-bu" cx="38" cy="30" r="1.1" fill="#fff"/><circle class="an-bu" cx="43" cy="24" r=".9" fill="#fff" style="animation-delay:.6s"/></g>' +
    '<g class="an-c2"><path d="M68 10h22l-3 26a8 8 0 0 1-16 0z" fill="rgba(255,255,255,.22)" stroke="#fff" stroke-width="1.8"/><path d="M70.4 18h17.2l-2 18a6.6 6.6 0 0 1-13.2 0z" fill="url(#anCh)"/><path d="M79 44v26M71 72h16" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>' +
    '<circle class="an-bu" cx="76" cy="31" r="1" fill="#fff" style="animation-delay:.3s"/><circle class="an-bu" cx="82" cy="25" r="1.1" fill="#fff" style="animation-delay:.9s"/></g>' +
    '<g class="an-ch" fill="' + ORO + '"><path d="M60 2l1.6 4.4L66 8l-4.4 1.6L60 14l-1.6-4.4L54 8l4.4-1.6z"/><circle cx="50" cy="4" r="1.4"/><circle cx="70" cy="5" r="1.2"/></g></svg>';
  var CHISPA = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0l2.2 7.8L20 10l-7.8 2.2L10 20l-2.2-7.8L0 10l7.8-2.2z" fill="currentColor"/></svg>';

  var st = document.createElement('style'); st.id = 'an-css';
  st.textContent =
    '.an-sello{display:inline-flex;align-items:center;gap:8px;margin:0 0 12px;padding:7px 14px;border-radius:999px;background:rgba(11,42,60,.82);color:' + ORO + ';font:600 11.5px/1 ' + BF + ';letter-spacing:.16em;text-transform:uppercase;box-shadow:0 0 0 1px rgba(226,194,122,.55)}' +
    '.an-sello svg{width:12px;height:12px;color:' + ORO + '}' +
    '.an-fw{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5}' +
    '.an-br{position:relative;overflow:hidden;margin:26px 14px;border-radius:22px;padding:26px 20px 22px;text-align:center;color:#fff;background:radial-gradient(120% 90% at 50% 0%,#164a66 0%,' + NOCHE + ' 62%,#061823 100%);box-shadow:0 18px 40px -20px rgba(11,42,60,.6)}' +
    '.an-br:before{content:"";position:absolute;inset:0;background:radial-gradient(2px 2px at 12% 20%,#fff,transparent),radial-gradient(1.5px 1.5px at 80% 14%,#fff,transparent),radial-gradient(1.5px 1.5px at 66% 70%,#fff,transparent),radial-gradient(2px 2px at 24% 78%,' + ORO + ',transparent),radial-gradient(1.5px 1.5px at 90% 52%,' + ORO + ',transparent);opacity:.8}' +
    '.an-br>*{position:relative;z-index:3}' +
    '.an-br .an-copas{width:118px;height:88px;display:block;margin:0 auto 4px}' +
    '.an-c1{transform-origin:41px 72px;animation:anC1 2.6s ease-in-out infinite}.an-c2{transform-origin:79px 72px;animation:anC2 2.6s ease-in-out infinite}' +
    '@keyframes anC1{0%,60%,100%{transform:rotate(0)}75%{transform:rotate(12deg)}}@keyframes anC2{0%,60%,100%{transform:rotate(0)}75%{transform:rotate(-12deg)}}' +
    '.an-ch{opacity:0;transform-origin:60px 8px;animation:anCh 2.6s ease-in-out infinite}@keyframes anCh{0%,70%{opacity:0;transform:scale(.4)}80%{opacity:1;transform:scale(1.15)}100%{opacity:0;transform:scale(1)}}' +
    '.an-bu{animation:anBu 1.8s ease-in infinite}@keyframes anBu{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(-14px);opacity:0}}' +
    '.an-br .an-et{display:block;font:600 11px/1 ' + BF + ';letter-spacing:.22em;text-transform:uppercase;color:' + ORO + ';margin-bottom:10px}' +
    '.an-br h2{margin:0 0 8px;font:700 25px/1.2 ' + TF + ';color:#fff}.an-br h2 em{font-style:normal;background:linear-gradient(90deg,#fff3c4,' + ORO + ',' + ORO2 + ',#fff3c4);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:anOro 4s linear infinite}' +
    '@keyframes anOro{to{background-position:-200% 0}}' +
    '.an-br p{margin:0 auto 16px;max-width:380px;font:400 14.5px/1.5 ' + BF + ';color:#d6e6ee}' +
    '.an-cr{display:flex;justify-content:center;gap:8px;margin:0 0 16px}.an-cr span{min-width:62px;padding:10px 6px 8px;border-radius:12px;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(226,194,122,.4)}' +
    '.an-cr b{display:block;font:700 24px/1 ' + TF + ';color:' + ORO + '}.an-cr small{display:block;margin-top:5px;font:500 10px/1 ' + BF + ';letter-spacing:.12em;text-transform:uppercase;color:#bcd3de}' +
    '.an-ya{font:700 40px/1 ' + TF + ';margin:4px 0 14px;background:linear-gradient(90deg,#fff3c4,' + ORO + ',#fff,' + ORO + ');background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:anOro 3s linear infinite}' +
    '.an-bt{display:inline-flex;align-items:center;gap:8px;padding:14px 22px;border-radius:999px;background:' + ROSA + ';color:#fff!important;font:600 14px/1 ' + BF + ';text-decoration:none!important;box-shadow:0 10px 24px -10px ' + ROSA + '}' +
    '.an-dat{margin-top:12px;font:400 12px/1.4 ' + BF + ';color:#9fbccb}' +
    '.an-br canvas{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none}' +
    '.an-pie{text-align:center;padding:22px 16px 8px}.an-pie b{display:block;font:700 26px/1.2 ' + TF + ';color:' + ORO2 + '}.an-pie span{font:400 13.5px/1.5 ' + BF + ';color:' + TINTA + '}' +
    '.an-pie i{display:inline-flex;gap:6px;color:' + ORO + ';margin-bottom:6px}.an-pie i svg{width:12px;height:12px}' +
    '.an-ff{display:flex;align-items:center;gap:10px;margin:12px 0;padding:11px 14px;border-radius:14px;background:' + NOCHE + ';color:#fff;font:400 13.5px/1.35 ' + BF + '}.an-ff b{color:' + ORO + '}.an-ff svg{width:16px;height:16px;flex:none;color:' + ORO + '}' +
    '.an-cf{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147480000}' +
    '@media (prefers-reduced-motion:reduce){.an-c1,.an-c2,.an-ch,.an-bu,.an-br h2 em,.an-ya{animation:none}}';
  document.head.appendChild(st);

  /* ---- Fuegos artificiales en canvas (liviano: se pausa fuera de pantalla) ---- */
  function fuegos(box, cada) {
    if (quieto || box.querySelector('canvas.an-fw, canvas.an-fwi')) return;
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    var cv = document.createElement('canvas'); cv.className = box.classList.contains('an-br') ? 'an-fwi' : 'an-fw'; box.insertBefore(cv, box.firstChild);
    var cx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(2, devicePixelRatio || 1), parts = [], cohetes = [], visible = true, prox = 0;
    var claro = cv.className === 'an-fw', COL = claro ? [ORO2, ROSA, '#0098d4', '#d4a63c'] : [ORO, '#fff3c4', ROSA, CEL, '#ffffff'];
    function medir() { W = box.offsetWidth; H = box.offsetHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    medir(); addEventListener('resize', medir);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) requestAnimationFrame(paso); }).observe(box);
    function lanzar() { cohetes.push({ x: claro ? (Math.random() < .5 ? W * (.06 + Math.random() * .2) : W * (.74 + Math.random() * .2)) : W * (.15 + Math.random() * .7), y: H, vy: -(H * .011 + Math.random() * H * .004), alto: claro ? H * (.14 + Math.random() * .14) : H * (.18 + Math.random() * .3), c: COL[Math.floor(Math.random() * COL.length)] }); }
    function explotar(x, y, c) { var n = claro ? 34 + Math.floor(Math.random() * 12) : 46 + Math.floor(Math.random() * 20); for (var i = 0; i < n; i++) { var a = Math.PI * 2 * i / n, v = 1.2 + Math.random() * 2.4; parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, v: 1, c: Math.random() < .25 ? (claro ? ORO : '#fff') : c }); } }
    function paso(ts) {
      if (!visible || !cv.isConnected) return;
      if (!W) medir();
      cx.globalCompositeOperation = 'destination-out'; cx.fillStyle = claro ? 'rgba(0,0,0,.12)' : 'rgba(0,0,0,.22)'; cx.fillRect(0, 0, W, H); cx.globalCompositeOperation = claro ? 'source-over' : 'lighter';
      if (ts > prox) { lanzar(); prox = ts + cada * (.6 + Math.random() * .8); }
      for (var i = cohetes.length - 1; i >= 0; i--) { var r = cohetes[i]; r.y += r.vy; cx.fillStyle = r.c; cx.fillRect(r.x, r.y, 2, 6); if (r.y <= r.alto) { explotar(r.x, r.y, r.c); cohetes.splice(i, 1); } }
      for (var j = parts.length - 1; j >= 0; j--) { var p = parts[j]; p.x += p.vx; p.y += p.vy; p.vy += .035; p.vx *= .985; p.vy *= .985; p.v -= claro ? .009 : .012; if (p.v <= 0) { parts.splice(j, 1); continue; } cx.globalAlpha = p.v; cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, claro ? 2.7 : 1.7, 0, 6.3); cx.fill(); }
      cx.globalAlpha = 1; requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
  }

  /* ---- Papelitos dorados al entrar (una vez por visita, 3 segundos) ---- */
  function papelitos() {
    if (quieto || !esHome) return;
    try { if (sessionStorage.getItem('anCf')) return; sessionStorage.setItem('anCf', '1'); } catch (e) {}
    var cv = document.createElement('canvas'); cv.className = 'an-cf'; document.body.appendChild(cv);
    var cx = cv.getContext('2d'), W = cv.width = innerWidth, H = cv.height = innerHeight, ps = [], COL = [ORO, '#fff3c4', ROSA, CEL, ORO2], t0 = performance.now();
    for (var i = 0; i < 110; i++) ps.push({ x: Math.random() * W, y: -20 - Math.random() * H * .6, w: 5 + Math.random() * 5, h: 8 + Math.random() * 6, vy: 2 + Math.random() * 2.6, vx: -1 + Math.random() * 2, r: Math.random() * 6, vr: -.15 + Math.random() * .3, c: COL[i % COL.length] });
    (function f(ts) {
      var e = ts - t0; cx.clearRect(0, 0, W, H); cx.globalAlpha = e > 2600 ? Math.max(0, 1 - (e - 2600) / 900) : 1;
      ps.forEach(function (p) { p.y += p.vy; p.x += p.vx + Math.sin((p.y + p.r * 40) / 40) * .6; p.r += p.vr; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r))); cx.restore(); });
      if (e < 3500) requestAnimationFrame(f); else cv.remove();
    })(t0);
  }

  function cuenta(box) {
    var cr = box.querySelector('.an-cr'), b = cr.querySelectorAll('b');
    (function tic() {
      var r = FIN - Date.now();
      if (r <= 0) { cr.outerHTML = '<div class="an-ya">¡Feliz ' + ANIO + '!</div>'; var tt = box.querySelector('.an-crt'); if (tt) tt.remove(); var p = box.querySelector('p'); if (p) p.textContent = AN.textoDespues || 'Arrancá el año con la vidriera renovada: lo más vendido te espera para tu primer pedido del ' + ANIO + '.'; return; }
      var hh = Math.floor(r / 36e5), mi = Math.floor(r / 6e4) % 60, se = Math.floor(r / 1e3) % 60;
      b[0].textContent = hh; b[1].textContent = ('0' + mi).slice(-2); b[2].textContent = ('0' + se).slice(-2);
      setTimeout(tic, 1000);
    })();
  }

  function brindis() {
    if (!esHome || $('.an-br')) return;
    var ancla = $('.nvh-cat-s') || $('.nvh-sec:nth-of-type(2)') || $('.nvh-sec'); if (!ancla) return;
    var antes = Date.now() < FIN;
    var s = document.createElement('section'); s.className = 'an-br';
    s.innerHTML = COPAS + '<span class="an-et">Edición Año Nuevo</span>' +
      '<h2>Brindemos por un <em>' + ANIO + '</em> lleno de ventas</h2>' +
      '<p>' + esc(antes ? (AN.texto || 'Gracias por emprender con nosotras este año. Que el próximo venga con más pedidos, más clientas y mucho brillo.') : (AN.textoDespues || 'Arrancá el año con la vidriera renovada: lo más vendido te espera para tu primer pedido del ' + ANIO + '.')) + '</p>' +
      (antes ? '<div class="an-cr"><span><b>0</b><small>horas</small></span><span><b>00</b><small>min</small></span><span><b>00</b><small>seg</small></span></div>' : '<div class="an-ya">¡Feliz ' + ANIO + '!</div>') +
      '<a class="an-bt" href="' + esc(AN.url || '/bijouterie-y-accesorios/lo-mas-vendido/') + '">' + esc(AN.boton || 'Ver lo más vendido') + ' →</a>' +
      '<div class="an-dat">' + esc(AN.datos || 'Compra mínima $20.000 · Envío gratis a sucursal desde $80.000') + '</div>';
    ancla.parentNode.insertBefore(s, ancla);
    if (antes) cuenta(s);
    fuegos(s, 1500);
  }

  function pasar() {
    var hero = $('.nvp, .nvh-hero');
    if (hero) {
      fuegos(hero, 1100);
      var h1 = hero.querySelector('h1');
      if (h1 && !hero.querySelector('.an-sello')) { var old = hero.querySelector('.nz-ed'); if (old) old.remove(); var e = document.createElement('div'); e.className = 'an-sello'; e.innerHTML = CHISPA + esc(AN.sello || 'Edición Año Nuevo ' + ANIO) + CHISPA; h1.parentNode.insertBefore(e, h1.parentNode.firstElementChild || h1); }
    }
    brindis();
    var ft = $('footer.nvx-ft, footer.js-footer');
    if (ft && !ft.querySelector('.an-pie')) { var old2 = ft.querySelector('.nz-pf'); if (old2) old2.remove(); var p = document.createElement('div'); p.className = 'an-pie'; p.innerHTML = '<i>' + CHISPA + CHISPA + CHISPA + '</i><b>Feliz ' + ANIO + '</b><span>' + esc(AN.firma || 'Gracias por emprender con nosotras este año.') + '</span>'; ft.insertBefore(p, ft.firstChild); }
    if (esProd && !$('.an-ff')) {
      var form = $('.js-product-form, form[data-store^="product-form"]');
      if (form) { var ff = document.createElement('div'); ff.className = 'an-ff'; ff.innerHTML = CHISPA + '<div><b>Edición Año Nuevo.</b> ' + esc(AN.franja || 'Arrancá el ' + ANIO + ' con tu vidriera renovada.') + '</div>'; form.parentNode.insertBefore(ff, form.nextSibling); }
    }
  }
  var k = 0, iv = setInterval(function () { pasar(); if (++k > 15) clearInterval(iv); }, 700);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(papelitos, 900); }); else setTimeout(papelitos, 900);
})();
