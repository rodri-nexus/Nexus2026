# Estilo fábrica (`config.fabrica`)

Inicio y ficha con la estructura de badboyindustry.com.ar (referencias: `docs/referencias/badboy-*.md`), escritos desde cero en `public/nevux.js` (`initFabrica`). Primer cliente: Gema Sport.

Con `fabrica.ficha` la ficha clásica de Nevux (`init()`: packs, urgencia, etc.) **no se arma**. El carrito sigue siendo el de `config.carrito`.

```js
fabrica: {
  acento, oscuro, suave,          // colores (acento = barra de progreso, tildes; oscuro = tarjetas, botones, cabecera; suave = fondos claros)
  logo, logoAlto,                 // cabecera oscura con este logo + lupa que abre el buscador
  anuncios: [{ texto, detalle, desde, hasta }],   // barra que rota arriba (desde/hasta opcionales)
  verDetalles: 'Ver detalles',    // botón de las tarjetas
  home: {
    portada: { video|foto, poster, titulo, titulo2, texto, boton, url },      // queda fija y la tapa la sección blanca (cortina)
    beneficios: [{ icono, titulo, texto }],                                    // carrusel con barra de progreso, cada 4 s
    categoriasTitulo, categorias: [{ nombre, url, foto }],                    // aparecen al bajar, la derecha 0,12 s después
    destacados: { titulo, url, cantidad, sub },                               // productos reales de esa página de la tienda
    calidad: { video|foto, poster, rotulo, pregunta, titulo, texto, items: [{ titulo, texto }] },
    numeros: [{ valor, texto, contar: '/productos/', mas: true }],            // cuentan desde 0; contar = cantidad real de productos
    porQue: { etiqueta, titulo, texto, items: [{ icono, titulo, texto }] },   // oscuro, tarjetas que entran de a una, círculo que se dibuja
    faqEtiqueta, faqTitulo, faq,                                              // si no hay faq, usa config.faq
    navidad: { desde, hasta, sello, titulo, titulo2, texto, fecha, marcador, boton, botonWhatsapp, whatsappTexto,   // cancha de noche con reflectores, papelitos y marcador con cuenta regresiva
               regalos: { etiqueta, titulo, grupos: [{ nombre, url, sub, cantidad }], ayuda: { titulo, texto, boton, whatsappTexto } } },  // pestañas con productos reales
    pedido: { etiqueta, titulo, texto, url, cantidad, botonTodos, urlTodos, botonWhatsapp, whatsappTexto }  // carrusel que avanza solo
  },
  ficha: { chip, precioTexto, caja: { etiqueta, titulo, texto }, confianza: [...], whatsappTexto,
           descripcionTitulo, descripcionAbierta, acordeon: [{ titulo, texto }], barraTexto, barraBoton }
}
```

Íconos: los de `ICONOS` (envio, cuotas, garantia, check, chat, remera, local, regalo, caja, factura, descuento, original, pedido).
Solo datos reales: productos y precios se leen de la tienda; números y textos tienen que ser verificables.
