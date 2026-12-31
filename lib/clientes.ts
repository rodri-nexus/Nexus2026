// Clientes de Nevux: cada uno con su interruptor, su forma de cobro, sus dominios y su configuración.
// La línea que pega cada tienda (https://nevux.ar/c/<id>.js) se arma con estos datos en app/c/[archivo]/route.ts.

export type Cobro =
  | { tipo: "manual" }
  | {
      // Pago por transferencia al alias de Nevux (sin comisión). La página nevux.ar/pagar/<id> muestra el alias y el precio.
      // Cuando llega el comprobante se corre `pagadoHasta` un mes (AAAA-MM-DD): la tienda queda prendida hasta esa fecha
      // más la gracia, y se apaga sola si no renueva. Sin `pagadoHasta` = todavía no pagó (apagada).
      tipo: "transferencia";
      alias: string;
      precio: number;
      // Precio tachado al lado del que paga (opcional). Sin esto se tacha el precio de lista del plan si paga menos.
      antes?: number;
      pagadoHasta?: string;
      gracia?: number;
    }
  | {
      tipo: "mercadopago";
      // ID de la suscripción en Mercado Pago (preferido) o email con el que se suscribió
      suscripcion?: string;
      email?: string;
      // ID del plan de Mercado Pago (preapproval_plan_id): sirve cuando el cliente todavía no se suscribió y no sabemos su email.
      // Toma la suscripción más reciente de ese plan, así que solo vale mientras el plan tenga un único cliente.
      planMp?: string;
      // Plan propio de Mercado Pago para este cliente (recomendado): se crea solo en nevux.ar/suscribirme?c=<id>
      // y la tienda se prende sola cuando paga. No hace falta email ni planMp. Ver lib/planesMp.ts.
      planPropio?: boolean;
      // Días de tolerancia después del vencimiento antes de apagar la tienda
      gracia?: number;
    };

export type Cliente = {
  nombre: string;
  activo: boolean;
  cobro: Cobro;
  dominios: string[];
  // Plan de suscripción (lib/planes.ts). Sin plan = básico
  plan?: "basico" | "premium";
  // "sitio": cliente de sitio web (no Tiendanube). Su página de pago muestra el plan Sitio web (SITIO_WEB en lib/planes.ts)
  servicio?: "sitio";
  // Precio Navidad: paga $54.000 (PROMO en lib/planes.ts) si se suscribe antes de Nochebuena
  promo?: boolean;
  // Motor propio (URL). Sin esto carga https://nevux.ar/nevux.js. Lo usan tiendas con un diseño a medida.
  motor?: string;
  config: Record<string, unknown>;
};

export const CLIENTES: Record<string, Cliente> = {
  "nazarena": {
    nombre: "Nazarena Accesorios",
    activo: true,
    // Nicole: paga por transferencia ($54.000 por mes), vence el 17. Pagó diciembre el 19/12 ($54.000 por Mercado Pago) → pagadoHasta 17/01
    cobro: { tipo: "transferencia", alias: "nevux.ar", precio: 54000, pagadoHasta: "2027-01-17", gracia: 3 },
    dominios: ["nazarenaaccesoriosmayorista.com", "nazarenaaccesoriosmayoris.mitiendanube.com"],
    motor: "https://nevux.ar/clientes/nazarena/nevux.js",
    config: {
      "color": "#ff009b",
      "marca": {
        "oscuro": "#daf2f4",
        "noche": "#c8eaee",
        "pie": "#daf2f4",
        "fondo": "#eef9fa"
      },
      "premium": {
        "titulos": "Domine",
        "texto": "Roboto",
        "animar": true,
        "tema": "wess"
      },
      "whatsapp": "5491131519834",
      "pie": {
        "logo": "https://acdn-us.mitiendanube.com/stores/005/861/943/themes/common/logo-3192528540338304754-1770050021-efc8f2da97fe0ddd021f2aec4a4bcd971770050021-640-0.webp",
        "titulo": "Nazarena Accesorios",
        "texto": "Accesorios por mayor para tu emprendimiento",
        "instagram": "https://www.instagram.com/nazarena.accesorios.mayorista/",
        "newsletter": "Registrate y enterate primero de los nuevos ingresos."
      },
      "credito": {
        "texto": "Tienda diseñada por",
        "marca": "Nevux",
        "url": "https://nevux.ar"
      },
      "estiloFicha": "wess",
      "envio": {
        "corte": 14,
        "dias": [
          1,
          2,
          3,
          4,
          5
        ],
        "min": 3,
        "max": 6,
        "zona": "a todo el país"
      },
      "precios": true,
      // Nicol pidió tarjetas simples: foto, nombre, precio y "Agregar al carrito" (sin cuotas, medios de pago ni "quedan")
      "packs": [],
      "ventas": false,
      "efecto3d": true,
      "carrito": {
        "estilo": "hogar",
        "acento": "#ff009b",
        // Nicol (18/12): carrito lo más simple posible, sin sugeridos ni bloques extra, "Iniciar compra" en rosa fuerte
        "simple": true,
        "sugeridos": false,
        "sugeridosTitulo": "Sumá y llegá a tu próxima meta",
        // Sin el punto de $20.000 (la compra mínima la sigue avisando la tienda)
        "niveles": [
          {
            "monto": 80000,
            "texto": "el envío gratis",
            "corto": "Gratis a sucursal",
            "listo": "Envío gratis a sucursal"
          },
          {
            "monto": 110000,
            "texto": "el envío gratis a domicilio",
            "corto": "Gratis a domicilio",
            "listo": "¡Tenés envío gratis a domicilio!"
          }
        ],
        "marcador": "NZ",
        "despacho": false
      },
      // La barra de arriba es la de su plantilla (fija en la cabecera, sin rotar), como la tenía antes.
      // Su texto lo pisa el motor con este (Nicol 18/12: sin "a domicilio desde $110.000")
      "adbar": "📦 COMPRA MÍNIMA $20.000 • 🚚 ENVÍO GRATIS A PARTIR DE $80.000 • ABONÁ EN UNA CUOTA SIN INTERÉS 💳",
      "anuncios": [],
      "cinta": [
        "Compra mínima $20.000",
        "Envío gratis a sucursal desde $80.000",
        "Envío gratis a domicilio desde $110.000",
        "Acero quirúrgico, dorado y blanco",
        "+2000 revendedoras"
      ],
      "ocultar": [
        "[data-store=\"home-products-featured\"]",
        "[data-store=\"home-banner-news\"]",
        "[data-store=\"home-product-main\"]",
        "[data-store=\"home-banner-categories\"]",
        "[data-store=\"home-products-sale\"]",
        "[data-store=\"home-banner-promotional\"]",
        "[data-store=\"home-products-new\"]",
        "[data-store=\"banner-services\"]",
        "[data-store=\"home-categories-featured\"]",
        "[data-store=\"home-testimonials\"]",
        "[data-store=\"home-newsletter\"]",
        "[data-store=\"home-welcome-message\"]",
        "[data-store=\"home-institutional-message\"]",
        "[data-store=\"home-instagram-feed\"]"
      ],
      "faq": [
        {
          "p": "¿Cuál es la compra mínima?",
          "r": "$20.000. Podés combinar los productos que quieras."
        },
        {
          "p": "¿Cuándo es gratis el envío?",
          "r": "Envío gratis a sucursal desde $80.000 y a domicilio desde $110.000."
        },
        {
          "p": "¿Cómo envían?",
          "r": "A todo el país por Andreani y Correo Argentino."
        },
        {
          "p": "¿Y si algo llega con falla?",
          "r": "Nos mandás la foto del producto por WhatsApp y te lo cambiamos."
        }
      ],
      "home": {
        "portada": {
          "marca": "Nazarena",
          "franja": "Accesorios por mayor · Envíos a todo el país",
          "reloj": false,
          "etiqueta": "Acero quirúrgico · Dorado · Blanco",
          "titulo": "Tu brillo,",
          "titulo2": "por mayor.",
          "texto": "Collares, aros, pulseras y anillos para tu emprendimiento. Compra mínima $20.000 y envío a todo el país.",
          "boton": "Ver catálogo",
          "url": "/bijouterie-y-accesorios/",
          "reemplazarBanner": true,
          "video": "https://nevux.ar/media/nazarena/portada.mp4",
          "poster": "https://nevux.ar/media/nazarena/portada.jpg"
        },
        "beneficios": [
          {
            "icono": "cuotas",
            "titulo": "Compra mínima $20.000",
            "texto": "Combiná los productos que quieras."
          },
          {
            "icono": "envio",
            "titulo": "Envío a todo el país",
            "texto": "Gratis a sucursal desde $80.000 y a domicilio desde $110.000."
          },
          {
            "icono": "original",
            "titulo": "Cambios por falla",
            "texto": "Nos mandás la foto y te lo cambiamos."
          },
          {
            "icono": "regalo",
            "titulo": "+2000 revendedoras",
            "texto": "Ya emprenden con nosotros."
          }
        ],
        "categorias": [
          {
            "nombre": "Collares",
            "url": "/bijouterie-y-accesorios/collares/",
            "foto": "https://acdn-us.mitiendanube.com/stores/005/861/943/products/img_8028-ff5c7e55384267d63917960027478040-1024-1024.webp",
            "texto": "Acero quirúrgico y dorado"
          },
          {
            "nombre": "Aros",
            "url": "/bijouterie-y-accesorios/aros/",
            "foto": "https://acdn-us.mitiendanube.com/stores/005/861/943/products/img_8050-495d0969b1da69c89c17960036375867-1024-1024.webp",
            "texto": "Colgantes, argollas y más"
          },
          {
            "nombre": "Pulseras",
            "url": "/bijouterie-y-accesorios/pulseras/",
            "foto": "https://acdn-us.mitiendanube.com/stores/005/861/943/products/img_8089-d90b55b61035a0810f17960050495011-1024-1024.webp",
            "texto": "Tobilleras y brazaletes"
          },
          {
            "nombre": "Todo en cerezas",
            "url": "/bijouterie-y-accesorios/todo-en-cerezas/",
            "foto": "https://acdn-us.mitiendanube.com/stores/005/861/943/products/img_8127-4004bb250d8865cab317960024521153-1024-1024.webp",
            "texto": "La tendencia del verano"
          }
        ],
        "categoriasEtiqueta": "Elegí por categoría",
        "categoriasTitulo": "Encontrá lo que más se vende",
        "categoriasEstilo": "tarjetas",
        "categoriasArriba": true,
        "vitrinas": [
          {
            "estilo": "wess",
            "etiqueta": "Selección Nazarena",
            "titulo": "Lo más vendido",
            "pill": "Mayorista",
            "url": "/bijouterie-y-accesorios/lo-mas-vendido/",
            "boton": "Ver lo más vendido"
          }
        ],
        "grilla": [
          {
            "titulo": "Temporada Verano 2026",
            "url": "/bijouterie-y-accesorios/temporada-verano-2026/",
            "cantidad": 8,
            "pill": "Nuevo",
            "quedan": 5,
            "boton": "Ver toda la temporada"
          },
          {
            "titulo": "Collares",
            "url": "/bijouterie-y-accesorios/collares/",
            "cantidad": 8,
            "pill": "Acero",
            "quedan": 5,
            "boton": "Ver todos los collares"
          }
        ],
        "puntos": {
          "estilo": "wess",
          "titulo": "Cada detalle, pensado para revender.",
          "url": "/productos/collar-girasol-giratorio-acero-dorado-rdwfm/",
          "boton": "Ver el collar girasol",
          "foto": "https://acdn-us.mitiendanube.com/stores/005/861/943/products/untitled-design-854f0f7f447d1b13b317706155923783-1024-1024.webp",
          "items": [
            {
              "titulo": "Acero dorado",
              "texto": "Acero quirúrgico bañado en oro.",
              "x": 45.5,
              "y": 22
            },
            {
              "titulo": "Dije girasol",
              "texto": "Giratorio, se mueve con vos.",
              "x": 58,
              "y": 46
            },
            {
              "titulo": "Hojas verdes",
              "texto": "El detalle de color del dije.",
              "x": 56,
              "y": 63
            }
          ]
        },
        "colgado": {
          "etiqueta": "Ofertas · Stock limitado",
          "titulo": "Colgado",
          "titulo2": "por poco tiempo.",
          "url": "/bijouterie-y-accesorios/ofertas/",
          "boton": "Ver ofertas",
          "mas": [
            "/bijouterie-y-accesorios/paquetes-ofertas/"
          ],
          "completo": true,
          "cantidad": 8,
          "botonItem": "Ver"
        },
        "porQue": {
          "etiqueta": "Somos tu mayorista de confianza",
          "titulo": "Por qué Nazarena",
          "items": [
            {
              "destacado": "+2000",
              "titulo": "Revendedoras",
              "texto": "Ya emprenden con nuestros accesorios.",
              "pie": "Mayorista"
            },
            {
              "destacado": "$20.000",
              "titulo": "Compra mínima",
              "texto": "Combinable entre todos los productos.",
              "pie": "Para empezar"
            },
            {
              "destacado": "Envíos",
              "titulo": "A todo el país",
              "texto": "Por Andreani y Correo Argentino.",
              "pie": "Gratis desde $80.000"
            },
            {
              "destacado": "Cambios",
              "titulo": "Por falla",
              "texto": "Nos mandás la foto del producto y listo.",
              "pie": "Sin vueltas"
            }
          ]
        },
        "faqTitulo": "Lo que siempre nos preguntan",
        "faqLink": {
          "texto": "Consultanos por WhatsApp",
          "url": "https://wa.me/5491131519834?text=Hola!%20Quiero%20hacer%20una%20consulta"
        },
        "faq": [
          {
            "p": "¿Cuál es la compra mínima?",
            "r": "$20.000. Podés combinar los productos que quieras."
          },
          {
            "p": "¿Cuándo es gratis el envío?",
            "r": "Envío gratis a sucursal desde $80.000 y a domicilio desde $110.000."
          },
          {
            "p": "¿Cómo envían?",
            "r": "A todo el país por Andreani y Correo Argentino."
          },
          {
            "p": "¿Y si algo llega con falla?",
            "r": "Nos mandás la foto del producto por WhatsApp y te lo cambiamos."
          }
        ],
        "cierre": {
          "etiqueta": "Nazarena Accesorios",
          "titulo": "Esto fue una selección",
          "texto": "Lo que viste es una parte. El catálogo completo tiene todo lo que entró esta temporada.",
          "boton": "Ver el catálogo completo",
          "url": "/bijouterie-y-accesorios/"
        },
        "videoSec": {
          "etiqueta": "Detrás de cada pedido",
          "titulo": "Lo armamos a mano, uno por uno",
          "texto": "Así preparamos cada pedido antes de que salga para tu casa.",
          "puntos": [
            "Armado y control de cada pedido",
            "Empaque cuidado y etiqueta de envío",
            "Reposición y nuevos ingresos cada semana"
          ],
          "video": "https://nevux.ar/media/nazarena/pedidos.mp4",
          "poster": "https://nevux.ar/media/nazarena/pedidos.jpg",
          "sello": "Así trabajamos",
          "boton": "Armá tu pedido",
          "url": "/bijouterie-y-accesorios/"
        },
        "numerosTitulo": "Ya emprenden con Nazarena",
        "numeros": [
          {
            "valor": "+8000",
            "texto": "pedidos entregados"
          },
          {
            "valor": "+38 mil",
            "texto": "seguidoras en Instagram"
          }
        ]
      },
      "mediosDePago": [
        "VISA",
        "MASTER",
        "AMEX",
        "NARANJA",
        "CABAL",
        "MP"
      ],
      "transferencia": 0,
      "css": ":root{--main-background:#eef9fa!important;--main-foreground:#0b2a3c!important;--accent-color:#ff009b!important;--button-background:#0b2a3c!important;--button-foreground:#ffffff!important;--label-background:#ffffff!important;--label-foreground:#c4129a!important;--header-background:#00c1ff!important;--header-foreground:#0b2a3c!important;--adbar-background:#ff009b!important;--adbar-foreground:#ffffff!important;--footer-background:#daf2f4!important;--footer-foreground:#0b2a3c!important;--newsletter-background:#ff009b!important;--newsletter-foreground:#ffffff!important;--services-background:#eef9fa!important;--services-foreground:#0b2a3c!important}",
      "cabecera": {
        "imagen": "https://acdn-us.mitiendanube.com/stores/005/861/943/themes/common/logo-3192528540338304754-1770050021-efc8f2da97fe0ddd021f2aec4a4bcd971770050021-640-0.webp",
        "nombre": "NAZARENA",
        "tamano": 50,
        "vuelta": 5,
        "redondeo": 10
      },
      "fichaVideos": [
        {
          "mp4": "https://nevux.ar/media/nazarena/pedidos.mp4",
          "poster": "https://nevux.ar/media/nazarena/pedidos.jpg"
        },
        {
          "mp4": "https://nevux.ar/media/nazarena/portada.mp4",
          "poster": "https://nevux.ar/media/nazarena/portada.jpg"
        }
      ],
      "ficha": {
        "detallesEtiqueta": "Así trabajamos",
        "detallesTitulo": "Mirá cómo armamos tu pedido"
      },
      "nazarena": {
        "tinta": "#0b2a3c",
        "ciruela": "#daf2f4",
        "acento": "#ff009b",
        "cabecera": "#00c1ff",
        "fondo": "#eef9fa",
        "titulos": "Domine",
        "texto": "Roboto",
        "ficha": {
          "minimo": "$20.000",
          "envio": "Envío gratis a sucursal desde $80.000 y a domicilio desde $110.000.",
          "instagram": "https://www.instagram.com/nazarena.accesorios.mayorista/",
          "clientas": [
            "https://d1a9qnv764bsoo.cloudfront.net/stores/005/861/943/rte/Beige%20Minimalist%20Collage%20Instagram%20Post%20(2).jpg",
            "https://d1a9qnv764bsoo.cloudfront.net/stores/005/861/943/rte/Beige%20Minimalist%20Collage%20Instagram%20Post%20(1)%20(1).jpg"
          ]
        },
        "navidad": {
          "desde": "2026-12-01T00:00:00-03:00",
          "hasta": "2026-12-26T23:59:59-03:00",
          "fecha": "2026-12-24T00:00:00-03:00",
          "sello": "Edición Fiestas 2026",
          "frase": "Felices Fiestas",
          "firma": "Gracias por emprender con nosotras este año.",
          "cuentaTexto": "Faltan para Nochebuena",
          "estuche": {
            "etiqueta": "Edición Fiestas",
            "titulo": "Las fiestas se venden",
            "destacado": "con brillo.",
            "boton": "Armar mi pedido de fiestas",
            "url": "/bijouterie-y-accesorios/lo-mas-vendido/",
            "datos": "Compra mínima $20.000 · Envío gratis a sucursal desde $80.000"
          }
        },
        // Pedido de Nicol (30/12): diseño de Año Nuevo. Fuegos en la portada, brindis con cuenta regresiva a las 00 y saludo en el pie.
        "anioNuevo": {
          "desde": "2026-12-30T00:00:00-03:00",
          "hasta": "2027-01-06T23:59:59-03:00",
          "fecha": "2027-01-01T00:00:00-03:00",
          "anio": "2027",
          "sello": "Edición Año Nuevo 2027",
          "firma": "Gracias por emprender con nosotras este año.",
          "url": "/bijouterie-y-accesorios/lo-mas-vendido/",
          "boton": "Ver lo más vendido",
          "datos": "Compra mínima $20.000 · Envío gratis a sucursal desde $80.000"
        }
      }
    },
  },
  "moda-mia": {
    nombre: "Moda Mía",
    activo: true,
    plan: "premium",
    // Paga por transferencia al alias nevux.ar: $30.000 por mes como precio de arranque (diciembre y enero), después pasa a $54.000.
    // Pagó el primer mes ($30.000) el 19/12/2026 → pagadoHasta 19/01. El próximo mes también a $30.000; después $54.000.
    cobro: { tipo: "transferencia", alias: "nevux.ar", precio: 30000, antes: 54000, pagadoHasta: "2027-01-19", gracia: 3 },
    dominios: ["modamia.ar", "modachic19.mitiendanube.com"],
    motor: "https://nevux.ar/clientes/moda-mia/nevux.js",
    config: {
      "color": "#111111",
      "marca": {
        "oscuro": "#111111",
        "noche": "#1a1a1a",
        "pie": "#111111",
        "fondo": "#f3eee8"
      },
      "whatsapp": "5491134842967",
      "pie": {
        "logo": "https://nevux.ar/media/moda-mia/logo-blanco.png",
        "titulo": "Moda Mía",
        "texto": "Ropa de mujer · Talles reales del S al 10 · Envíos a todo el país",
        "instagram": "https://www.instagram.com/moda_mia_arg/",
        "newsletter": "Registrate y enterate primero de la nueva colección."
      },
      "credito": {
        "texto": "Tienda diseñada por",
        "marca": "Nevux",
        "url": "https://nevux.ar"
      },
      "carrito": {
        "estilo": "hogar",
        "acento": "#c8a27c",
        "sugeridos": true,
        "sugeridosTitulo": "Completá tu look",
        "cuotas": 6,
        "marcador": "MM",
        "despacho": false
      },
      // Calculador de talle de las mallas (estilo del probador de Gema Sport). Tabla real de la tienda (imagen de la descripción de sus mallas);
      // "ocultar" saca esa imagen vieja de la descripción.
      "guiaTalles": {
        "filtro": ["malla"],
        "ocultar": "WhatsApp Image 2020-08-28 at 2.24.31 PM2",
        "tabla": [
          { "talle": "S", "corpino": [80, 85, 90], "pantalon": [34, 36], "tiro": 52 },
          { "talle": "M", "corpino": [85, 90, 95], "pantalon": [36, 38, 40], "tiro": 54 },
          { "talle": "L", "corpino": [90, 95, 100], "pantalon": [40, 42], "tiro": 56 },
          { "talle": "XL", "corpino": [95, 100, 105], "pantalon": [44, 46], "tiro": 58 },
          { "talle": "XXL", "corpino": [100, 105, 110], "pantalon": [48, 50], "tiro": 60 },
          { "talle": "6", "corpino": [105, 110, 115], "pantalon": [50, 52], "tiro": 62 },
          { "talle": "7", "corpino": [110, 115, 120], "pantalon": [52, 54], "tiro": 64 },
          { "talle": "8", "corpino": [115, 120, 125], "pantalon": [54, 56], "tiro": 66 },
          { "talle": "9", "corpino": [120, 125, 130], "pantalon": [56, 58], "tiro": 68 },
          { "talle": "10", "corpino": [125, 130, 135], "pantalon": [58, 60], "tiro": 70 }
        ]
      },
      "envioGratisDesde": 94999,
      "ocultar": [
        "[data-store=\"home-slider\"]",
        "[data-store=\"home-products-featured\"]",
        "[data-store=\"home-products-sale\"]",
        "[data-store=\"home-banner-horizontal\"]",
        "[data-store=\"home-banner-promotional\"]",
        "[data-store=\"banner-services\"]",
        "[data-store=\"home-welcome-message\"]",
        "[data-store=\"home-video\"]",
        "[data-store=\"home-facebook-page\"]",
        "[data-store=\"home-instagram-feed\"]",
        ".js-addbar",
        ".section-adbar",
        "#nube-sdk-slot-before_product_detail_name",
        "#nube-sdk-slot-before_main_content",
        "#nube-sdk-slot-before_line_items",
        "#nube-sdk-slot-after_cart_summary",
        ".p-layer",
        "#nube-sdk-slot-after_product_detail_price",
        "#nube-sdk-slot-after_product_detail_shipping_options",
        "#nube-sdk-slot-before_product_detail_related_products",
        ".social-widgets-mobile",
        ".js-pinterest-share",
        "#ajax-cart-minumum-div",
        "[data-store=\"home-newsletter\"]"
      ],
      "faq": [
        {
          "p": "¿Hacen envíos?",
          "r": "Sí, a todo el país por Correo Argentino. Elegís si lo recibís en tu domicilio o en la sucursal más cercana. Envío gratis en compras desde $94.999."
        },
        {
          "p": "¿Cómo puedo pagar?",
          "r": "Con tarjeta de crédito en 6 cuotas sin interés, con débito, en efectivo por Rapipago o Pago Fácil, o por transferencia con 15% OFF."
        },
        {
          "p": "¿Qué talles tienen?",
          "r": "Talles reales: las mallas van del S al 10 (S, M, L, XL, XXL y del 6 al 10). Muchos vestidos y remerones son talle único y abarcan hasta XXL. Cada producto tiene sus medidas."
        },
        {
          "p": "¿Puedo cambiar una prenda?",
          "r": "Dentro de los 5 días de recibida, sin uso y en condiciones. Por falla o si te llegó otro talle, lo resolvemos nosotros; por cambio de talle o color, el envío corre por tu cuenta. Te damos un cupón de crédito por el valor de la prenda. Algunos productos no tienen cambio por talle: está aclarado en su ficha."
        },
        {
          "p": "¿Venden cosas para la casa?",
          "r": "Sí: Mía Deco Home y Mía Navidad, con vajilla y decoración para tu casa, con las mismas cuotas y envíos."
        }
      ],
      "mediosDePago": [
        "VISA",
        "MASTER",
        "AMEX",
        "NARANJA"
      ],
      "transferencia": 15,
      "css": ":is([data-store^=\"product-description\"] .user-content,.product-description,.js-product-description) h2{font-family:Archivo,Inter,sans-serif!important;font-stretch:118%;text-transform:uppercase;letter-spacing:-.01em}:is([data-store^=\"product-description\"] .user-content,.product-description,.js-product-description) h2 em{font-style:normal}",
      "descripcionHtml": {
        "/productos/malla-bali-6klw7/": "<div style=\"text-align:left;color:#1a1a1a;line-height:1.55;font-size:15px;\"><div style=\"background:#111111;color:#fff;border-radius:18px;padding:22px 16px;margin:0 0 20px 0;\"><p style=\"margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#c8a27c;\">— Nueva colección · Verano 2026</p><h2 style=\"margin:0 0 8px 0;font-size:28px;line-height:1.1;color:#fff;\">La malla que vas a querer <em style=\"color:#c8a27c;\">llevarte a todas partes</em></h2><p style=\"margin:0;color:#d6d0ca;\">Malla vedetina negra con detalle metálico en el escote. Máxima calidad que evita transparencias y un calce increíble.</p></div><div style=\"padding:0 0 20px 0;\"><p style=\"margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#9a7551;\">— Lo que tenés que saber</p><ul style=\"margin:0;padding:0 0 0 18px;\"><li style=\"margin:0 0 10px 0;\"><strong>Talles reales del S al 10.</strong> <span style=\"color:#5b5b5b;\">S, M, L, XL, XXL y del 6 al 10. Todos los talles en stock.</span></li><li style=\"margin:0 0 10px 0;\"><strong>Sin transparencias.</strong> <span style=\"color:#5b5b5b;\">Tela de máxima calidad, pensada para la playa y la pileta.</span></li><li style=\"margin:0 0 10px 0;\"><strong>Revisada antes de salir.</strong> <span style=\"color:#5b5b5b;\">Cada prenda pasa por inspectores de calidad antes de enviarse.</span></li><li style=\"margin:0 0 10px 0;\"><strong>Envíos a todo el país.</strong> <span style=\"color:#5b5b5b;\">Por Correo Argentino, a tu domicilio o a la sucursal más cercana. Gratis en compras desde $94.999.</span></li><li style=\"margin:0 0 10px 0;\"><strong>Como quieras pagar.</strong> <span style=\"color:#5b5b5b;\">6 cuotas sin interés con tarjeta de crédito, débito, efectivo en Rapipago o Pago Fácil, o 15% OFF por transferencia.</span></li></ul></div><div style=\"padding:0 0 20px 0;\"><p style=\"margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#9a7551;\">— Preguntas</p><p style=\"margin:0 0 4px 0;\"><strong>¿Qué talle pido?</strong></p><p style=\"margin:0 0 14px 0;color:#5b5b5b;\">Verificá la tabla de talles antes de comprar: en esta malla no se realizan cambios por talle. Si tenés dudas, escribinos por WhatsApp y te asesoramos.</p><p style=\"margin:0 0 4px 0;\"><strong>¿Cuándo me llega?</strong></p><p style=\"margin:0 0 14px 0;color:#5b5b5b;\">Despachamos por Correo Argentino. Elegís envío a domicilio o retiro en sucursal, y el costo se calcula con tu código postal.</p></div><div style=\"background:#f3eee8;border-radius:18px;padding:20px 16px;text-align:center;\"><h2 style=\"margin:0 0 6px 0;font-size:24px;line-height:1.1;color:#111111;\">Tu malla del verano</h2><p style=\"margin:0;color:#3a3a3a;\">6 cuotas sin interés · 15% OFF por transferencia · Envío gratis desde $94.999</p></div></div>",
        "/productos/vestido-ivy-1xfga/": "<div style=\"text-align:left;color:#1a1a1a;line-height:1.55;font-size:15px;\"><div style=\"background:#111111;color:#fff;border-radius:18px;padding:22px 16px;margin:0 0 20px 0;\"><p style=\"margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#c8a27c;\">— Verano 2026</p><h2 style=\"margin:0 0 8px 0;font-size:28px;line-height:1.1;color:#fff;\">Vestido <em style=\"color:#c8a27c;\">Ivy</em></h2><p style=\"margin:0;color:#d6d0ca;\">Un diseño versátil y moderno en morley rayado, con calce oversize y bolsillos. Cómodo para el día y lindo para la noche.</p></div><div style=\"padding:0 0 20px 0;\"><p style=\"margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#9a7551;\">— Lo que tenés que saber</p><ul style=\"margin:0;padding:0 0 0 18px;\"><li style=\"margin:0 0 10px 0;\"><strong>Talle único: abarca hasta XXL.</strong> <span style=\"color:#5b5b5b;\">Ancho de sisa 46 cm (contorno 92 cm) y largo 89 cm.</span></li><li style=\"margin:0 0 10px 0;\"><strong>Modelo oversize con bolsillos.</strong> <span style=\"color:#5b5b5b;\">Libertad de movimiento y un detalle práctico.</span></li><li style=\"margin:0 0 10px 0;\"><strong>Tela morley rayado.</strong> <span style=\"color:#5b5b5b;\">Textura suave y caída liviana.</span></li><li style=\"margin:0 0 10px 0;\"><strong>Envíos a todo el país.</strong> <span style=\"color:#5b5b5b;\">Por Correo Argentino, a tu domicilio o a la sucursal más cercana. Gratis en compras desde $94.999.</span></li><li style=\"margin:0 0 10px 0;\"><strong>Como quieras pagar.</strong> <span style=\"color:#5b5b5b;\">6 cuotas sin interés con tarjeta de crédito, débito, efectivo en Rapipago o Pago Fácil, o 15% OFF por transferencia.</span></li></ul></div><div style=\"padding:0 0 20px 0;\"><p style=\"margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#9a7551;\">— Preguntas</p><p style=\"margin:0 0 4px 0;\"><strong>¿Me va a quedar?</strong></p><p style=\"margin:0 0 14px 0;color:#5b5b5b;\">Revisá las medidas antes de comprar, porque no se realizan cambios por talle. Ante la duda, escribinos por WhatsApp.</p><p style=\"margin:0 0 4px 0;\"><strong>¿Lo puedo combinar en el pack?</strong></p><p style=\"margin:0 0 14px 0;color:#5b5b5b;\">Sumalo al Pack 3x2 de vestidos y uno te sale gratis.</p></div><div style=\"background:#f3eee8;border-radius:18px;padding:20px 16px;text-align:center;\"><h2 style=\"margin:0 0 6px 0;font-size:24px;line-height:1.1;color:#111111;\">Fresco, liviano y con onda</h2><p style=\"margin:0;color:#3a3a3a;\">6 cuotas sin interés · 15% OFF por transferencia · Envío gratis desde $94.999</p></div></div>",
        "/productos/remeron-gia-kl18g/": "<div style=\"text-align:left;color:#1a1a1a;line-height:1.55;font-size:15px;\"><div style=\"background:#111111;color:#fff;border-radius:18px;padding:22px 16px;margin:0 0 20px 0;\"><p style=\"margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#c8a27c;\">— Remerones</p><h2 style=\"margin:0 0 8px 0;font-size:28px;line-height:1.1;color:#fff;\">Remerón <em style=\"color:#c8a27c;\">Gia</em></h2><p style=\"margin:0;color:#d6d0ca;\">Remerón de morley estampado animal print, con cuello en V, manga corta y tajos a los costados.</p></div><div style=\"padding:0 0 20px 0;\"><p style=\"margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#9a7551;\">— Lo que tenés que saber</p><ul style=\"margin:0;padding:0 0 0 18px;\"><li style=\"margin:0 0 10px 0;\"><strong>Talle único: abarca hasta XXL.</strong> <span style=\"color:#5b5b5b;\">Ancho de sisa 73 cm (contorno 146 cm) y largo 72 cm.</span></li><li style=\"margin:0 0 10px 0;\"><strong>Morley estampado.</strong> <span style=\"color:#5b5b5b;\">Animal print, cómodo para todos los días.</span></li><li style=\"margin:0 0 10px 0;\"><strong>Cuello V y tajos costados.</strong> <span style=\"color:#5b5b5b;\">Cae suelto y estiliza.</span></li><li style=\"margin:0 0 10px 0;\"><strong>Envíos a todo el país.</strong> <span style=\"color:#5b5b5b;\">Por Correo Argentino, a tu domicilio o a la sucursal más cercana. Gratis en compras desde $94.999.</span></li><li style=\"margin:0 0 10px 0;\"><strong>Como quieras pagar.</strong> <span style=\"color:#5b5b5b;\">6 cuotas sin interés con tarjeta de crédito, débito, efectivo en Rapipago o Pago Fácil, o 15% OFF por transferencia.</span></li></ul></div><div style=\"padding:0 0 20px 0;\"><p style=\"margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#9a7551;\">— Preguntas</p><p style=\"margin:0 0 4px 0;\"><strong>¿Qué talle es?</strong></p><p style=\"margin:0 0 14px 0;color:#5b5b5b;\">Es talle único y abarca hasta XXL. Revisá las medidas antes de comprar.</p><p style=\"margin:0 0 4px 0;\"><strong>¿Hay promos en remerones?</strong></p><p style=\"margin:0 0 14px 0;color:#5b5b5b;\">Mirá los packs de la tienda: se arman con tus favoritos.</p></div><div style=\"background:#f3eee8;border-radius:18px;padding:20px 16px;text-align:center;\"><h2 style=\"margin:0 0 6px 0;font-size:24px;line-height:1.1;color:#111111;\">Tu básico con estilo</h2><p style=\"margin:0;color:#3a3a3a;\">6 cuotas sin interés · 15% OFF por transferencia · Envío gratis desde $94.999</p></div></div>"
      },
      // Funciones de venta propias (como las apps que usa la competencia): cuenta regresiva, etiquetas en fotos,
      // combo "Armá tu look" en la ficha, "Agregar" con un toque en similares y carrito con envío gratis, ahorro y sugeridos.
      // La cuenta regresiva solo con una fecha real; al pasar la fecha se oculta sola.
      "apps": {
        "cuenta": { "texto": "Faltan para Nochebuena", "hasta": "2026-12-24T00:00:00-03:00" },
        "cambios": "Cambios dentro de los 5 días",
        "sugeridosTitulo": "Completá tu look"
      },
      "ventas": false,
      "packs": [],
      "calle": {
        "acento": "#c8a27c",
        "acentoSuave": "#ecdcc9",
        "cuotas": 6,
        // Pedido de la clienta (19/12): cinta roja con letras blancas como tenía antes, y precios en dos cuadros (transferencia y 6 cuotas) en rojo
        "marquesinaFondo": "#e74c3c",
        "cajas": true,
        "cajasColor": "#c8102e",
        "marquesina": [
          "Pack vestidos 3x2 · Super oferta",
          "Temporada de verano ☀",
          "Pack remerones 4x3",
          "6 cuotas sin interés",
          "15% OFF por transferencia",
          "Envío gratis desde $94.999",
          "Talles reales del S al 10"
        ],
        "home": {
          "portada": {
            "etiqueta": "Verano 2027 · Talles del S al 10",
            "tituloChico": true,
            "titulo": [
              "Este verano",
              "tu talle",
              "existe"
            ],
            "texto": "Mallas, vestidos y remerones en talles reales. Envíos a todo el país por Correo Argentino.",
            "botones": [
              {
                "texto": "Ver mallas",
                "url": "/mallas/"
              },
              {
                "texto": "Pack vestidos 3x2",
                "url": "/pack-vestido-3-x-2-qq6p1/"
              }
            ],
            "fotos": [
              "https://acdn-us.mitiendanube.com/stores/001/083/935/products/malla-bali10-567c3566f6ef2136b217858769383490-1024-1024.webp",
              "https://acdn-us.mitiendanube.com/stores/001/083/935/products/a4b0c324-b7cd-4c6e-a45e-6c75030b5afa-5dab1f836ee8dcea4517918977700542-1024-1024.webp",
              "https://acdn-us.mitiendanube.com/stores/001/083/935/products/1-90efe7922fa08ca09f17952066045922-1024-1024.webp",
              "https://acdn-us.mitiendanube.com/stores/001/083/935/products/paisana4-f0bc84dc90847e8bf017858767674113-1024-1024.webp",
              "https://acdn-us.mitiendanube.com/stores/001/083/935/products/dd043de7-120c-4121-8064-89954e31ff26-1a1938918a8a51648c17897368414994-1024-1024.webp",
              "https://acdn-us.mitiendanube.com/stores/001/083/935/products/sol9-0b29a8ecc74129cf3917858771129950-1024-1024.webp"
            ]
          },
          "beneficios": [
            {
              "icono": "camion",
              "titulo": "Envío gratis",
              "texto": "En compras desde $94.999"
            },
            {
              "icono": "tarjeta",
              "titulo": "6 cuotas sin interés",
              "texto": "Con tarjeta de crédito"
            },
            {
              "icono": "flechas",
              "titulo": "15% OFF",
              "texto": "Pagando con transferencia"
            },
            {
              "icono": "cambio",
              "titulo": "Cambios",
              "texto": "Dentro de los 5 días"
            }
          ],
          "foco": {
            "etiqueta": "La favorita de nuestras clientas",
            "titulo": "Malla Bali",
            "url": "/productos/malla-bali-6klw7/",
            "boton": "Comprar ahora"
          },
          "destacados": {
            "etiqueta": "Elegidos para vos",
            "titulo": "Destacados",
            "nativo": true,
            "url": "/productos/",
            "cantidad": 16
          },
          "tercera": {
            "etiqueta": "Frescos para el verano",
            "titulo": "Camisas y vestidos",
            "url": "/vestido/",
            "urls": ["/search/?q=camisa", "/vestido/"],
            "filtro": ["camisa", "vestido"],
            "cantidad": 12
          },
          "packs": [{
            "video": "https://nevux.ar/media/moda-mia/r2.mp4",
            "poster": "https://nevux.ar/media/moda-mia/r2.jpg",
            "cartel": "Vestidos <em>3x2</em>",
            "etiqueta": "Super oferta",
            "titulo": "Pack vestidos 3x2",
            "texto": "Elegí 3 vestidos del pack y pagás 2. Combiná modelos y colores como quieras.",
            "boton": "Armá tu pack",
            "url": "/pack-vestido-3-x-2-qq6p1/"
          }, {
            "video": "https://nevux.ar/media/moda-mia/r5.mp4",
            "poster": "https://nevux.ar/media/moda-mia/r5.jpg",
            "cartel": "Remerones <em>4x3</em>",
            "etiqueta": "Promo",
            "titulo": "Pack remerones 4x3",
            "texto": "Comprás 3 y te llevás 4, con envío gratis a todo el país. Después de la compra elegís modelos y colores.",
            "boton": "Quiero el pack",
            "url": "/productos/pack-3-1-gratis-te-hacen-ver-mejor-al-instante-1stnj/"
          }],
          // Pedido de la clienta (27/12): sacar Navidad; sección destacada con todos los vestidos del Pack 3x2 (super oferta)
          "segunda": {
            "etiqueta": "Super oferta",
            "titulo": "Pack vestidos 3x2",
            "url": "/pack-vestido-3-x-2-qq6p1/",
            "cantidad": 16
          },
          "opiniones": {
            "etiqueta": "Clientas felices",
            "titulo": "Lo que dicen",
            "items": [
              {
                "nombre": "Silvia L.",
                "detalle": "Malla enteriza",
                "foto": "https://nevux.ar/media/moda-mia/c-silvia-malla.jpg",
                "texto": "Genial!!! Excelente calidad y talles reales. Llegó todo bien, en tiempo y forma. Precio y calidad, excelente!!!"
              },
              {
                "nombre": "Mónica O.",
                "detalle": "Villa Carlos Paz",
                "foto": "https://nevux.ar/media/moda-mia/c-monica.jpg",
                "texto": "Abrigadito con mi tapado… Gracias!! Llegó perfecto."
              },
              {
                "nombre": "Luján E.",
                "detalle": "Enterito",
                "foto": "https://nevux.ar/media/moda-mia/c-lujan.jpg",
                "texto": "Totalmente enamorada"
              },
              {
                "nombre": "Andrea P.",
                "detalle": "Córdoba",
                "foto": "",
                "texto": "Llegó mi malla! Me quedó genial! Soy de Córdoba y llegó en un par de días, rapidísimo! Muchas gracias! Súper recomendable!"
              },
              {
                "nombre": "Julieta R.",
                "detalle": "Vestido",
                "foto": "https://nevux.ar/media/moda-mia/c-julieta.jpg",
                "texto": "Clienta feliz ❤️"
              },
              {
                "nombre": "Lucía M.",
                "detalle": "Buzo",
                "foto": "",
                "texto": "Recién llegó mi buzo, es muy lindo, perfecto el talle, buena tela y confección... seguiré comprando 😀"
              },
              {
                "nombre": "Paula J.",
                "detalle": "",
                "foto": "",
                "texto": "Me llegó en tiempo y forma! Muy linda!! Tal cual como en la foto! Muy conforme!!!. Gracias!!"
              },
              {
                "nombre": "Valeria A.",
                "detalle": "Resistencia, Chaco",
                "foto": "",
                "texto": "Excelente calidad y responsabilidad"
              }
            ]
          },
          "movimiento": {
            "logo": "https://nevux.ar/media/moda-mia/logo-blanco.png",
            "titulo": "en movimiento",
            "instagram": "https://www.instagram.com/moda_mia_arg/",
            "videos": [
              {
                "video": "https://nevux.ar/media/moda-mia/r1.mp4",
                "poster": "https://nevux.ar/media/moda-mia/r1.jpg"
              },
              {
                "video": "https://nevux.ar/media/moda-mia/r3.mp4",
                "poster": "https://nevux.ar/media/moda-mia/r3.jpg"
              },
              {
                "video": "https://nevux.ar/media/moda-mia/r4.mp4",
                "poster": "https://nevux.ar/media/moda-mia/r4.jpg"
              },
              {
                "video": "https://nevux.ar/media/moda-mia/r5.mp4",
                "poster": "https://nevux.ar/media/moda-mia/r5.jpg"
              },
              {
                "video": "https://nevux.ar/media/moda-mia/r2.mp4",
                "poster": "https://nevux.ar/media/moda-mia/r2.jpg"
              }
            ]
          },
          "whatsapp": {
            "etiqueta": "Looks de verano",
            "titulo": "¿Te ayudamos a elegir?",
            "texto": "Escribinos por WhatsApp y te asesoramos con talles, modelos y envíos.",
            "boton": "Escribinos por WhatsApp",
            "mensaje": "Hola Moda Mía! Quiero consultar por un look de verano"
          }
        },
        "ficha": {
          "cajas": [
            {
              "icono": "tarjeta",
              "titulo": "6 cuotas sin interés",
              "texto": "Con tarjeta de crédito"
            },
            {
              "icono": "cambio",
              "titulo": "Cambios dentro de los 5 días",
              "texto": "Con cupón de crédito para tu próxima compra"
            }
          ],
          "tarjetas": [
            {
              "icono": "camion",
              "titulo": "Envío gratis",
              "texto": "Desde $94.999 a todo el país"
            },
            {
              "icono": "escudo",
              "titulo": "Compra segura",
              "texto": "Tarjeta o transferencia"
            },
            {
              "icono": "regla",
              "titulo": "Talles reales",
              "texto": "Del S al 10"
            }
          ]
        },
        "navidad": {
          "desde": "2026-12-01T00:00:00-03:00",
          "hasta": "2026-12-25T23:59:59-03:00",
          "fin": "2026-12-24T00:00:00-03:00",
          "sello": "Especial Navidad"
          // Sacó la sección de cuenta regresiva (19/12): las clientas tenían que bajar mucho para ver productos
        },
        // Pedido de la clienta (28/12): "más verano" en la tienda. Sol, reflejos, olas y sello de temporada.
        "verano": {
          "desde": "2026-12-26T00:00:00-03:00",
          "hasta": "2027-03-21T00:00:00-03:00",
          "frase": "Verano",
          "sello": "Verano 2027"
        }
      }
    },
  },
  "gema-sport": {
    nombre: "Gema Sport (Gema)",
    activo: true,
    // Paga por transferencia al alias nevux.ar: $54.000 fijo (Precio Navidad). Al llegar el comprobante, cargar pagadoHasta
    cobro: { tipo: "transferencia", alias: "nevux.ar", precio: 54000, pagadoHasta: "2027-01-04", gracia: 3 },
    dominios: ["gemasport90.mitiendanube.com"],
    plan: "premium",
    promo: true,
    config: {
      "color": "#111111",
      "marca": {
        "oscuro": "#111111",
        "noche": "#1a1a1a",
        "pie": "#111111",
        "fondo": "#f1eee9"
      },
      "whatsapp": "5493434560778",
      "pie": {
        "logo": "https://nevux.ar/media/gema-sport/logo-sport.png",
        "titulo": "Gema Sport",
        "texto": "Indumentaria deportiva importada · Diamante, Paraná y zona",
        "instagram": "https://www.instagram.com/gemasport90/",
        "newsletter": "Registrate y enterate primero de las camisetas nuevas."
      },
      "credito": {
        "texto": "Tienda diseñada por",
        "marca": "Nevux",
        "url": "https://nevux.ar"
      },
      "carrito": {
        "estilo": "hogar",
        "acento": "#cbb59c",
        "sugeridos": true,
        "sugeridosTitulo": "Completá tu equipo",
        "marcador": "GS",
        "despacho": false
      },
      "ocultar": [
        "[data-store=\"home-slider\"]",
        "[data-store=\"home-products-featured\"]",
        "[data-store=\"home-products-sale\"]",
        "[data-store=\"home-banner-horizontal\"]",
        "[data-store=\"home-banner-promotional\"]",
        "[data-store=\"banner-services\"]",
        "[data-store=\"home-welcome-message\"]",
        "[data-store=\"home-video\"]",
        "[data-store=\"home-facebook-page\"]",
        "[data-store=\"home-instagram-feed\"]",
        ".js-addbar",
        ".social-widgets-mobile",
        ".js-pinterest-share",
        "#ajax-cart-minumum-div",
        "[data-store=\"home-newsletter\"]"
      ],
      "faq": [
        {
          "p": "¿Hacen envíos?",
          "r": "Sí. Envío sin cargo en Diamante, y al resto del país por Correo Argentino y Vía Cargo."
        },
        {
          "p": "¿Cómo puedo pagar?",
          "r": "Pagando por transferencia tenés 20% de descuento. Con tarjeta de crédito, hasta 3 cuotas sin interés."
        },
        {
          "p": "¿Qué talles tienen?",
          "r": "Versión jugador del S al XXL, versión fan del S al 3XL y niños del 16 al 28. Probá el buscador de talle del inicio o escribinos por WhatsApp y te asesoramos."
        },
        {
          "p": "¿Me pueden conseguir una camiseta que no está en la tienda?",
          "r": "Sí. Traemos la camiseta que elijas, esa que siempre quisiste. Escribinos por WhatsApp."
        },
        {
          "p": "¿Puedo cambiarla si no me queda?",
          "r": "Sí, revisá la política de devolución en el menú de la tienda o escribinos por WhatsApp."
        }
      ],
      "mediosDePago": [
        "VISA",
        "MASTER",
        "AMEX",
        "NARANJA"
      ],
      "transferencia": 20,
      "css": ":is([data-store^=\"product-description\"] .user-content,.product-description,.js-product-description) h2{font-family:Archivo,Inter,sans-serif!important;font-stretch:118%;text-transform:uppercase;letter-spacing:-.01em}:is([data-store^=\"product-description\"] .user-content,.product-description,.js-product-description) h2 em{font-style:normal}",
      "descripcionHtml": {
        "/productos/argentina-mundial-2026/": "<div style=\"text-align:left;color:#1a1d22;line-height:1.55;font-size:15px;\">\n<div style=\"background:#0b0d10;color:#fff;border-radius:18px;padding:22px 16px;margin:0 0 20px 0;\">\n<p style=\"margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#75aadb;\">— Versión jugador</p>\n<h2 style=\"margin:0 0 8px 0;font-size:28px;line-height:1.1;color:#fff;\">La camiseta del <em style=\"color:#75aadb;\">Mundial 2026</em></h2>\n<p style=\"margin:0;color:#c9ced6;\">Camiseta importada, versión jugador, con tecnología HEAT.RDY: la tela pensada para la cancha, liviana y ajustada al cuerpo.</p>\n</div>\n<div style=\"padding:0 0 20px 0;\">\n<p style=\"margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#2f6fa8;\">— Lo que tenés que saber</p>\n<ul style=\"margin:0;padding:0 0 0 18px;\">\n<li style=\"margin:0 0 10px 0;\"><strong>Talles del S al XXL.</strong> <span style=\"color:#5b6470;\">La versión jugador calza más ajustada: si te gusta holgada, pedí un talle más.</span></li>\n<li style=\"margin:0 0 10px 0;\"><strong>Envíos a todo el país.</strong> <span style=\"color:#5b6470;\">Por Correo Argentino. El costo se calcula con tu código postal antes de pagar.</span></li>\n<li style=\"margin:0;\"><strong>Todos los medios de pago.</strong> <span style=\"color:#5b6470;\">Tarjeta de crédito o débito con Pago Nube.</span></li>\n</ul>\n</div>\n<div style=\"padding:0 0 20px 0;\">\n<p style=\"margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#2f6fa8;\">— Preguntas</p>\n<p style=\"margin:0 0 4px 0;\"><strong>¿Qué diferencia hay entre jugador e hincha?</strong></p>\n<p style=\"margin:0 0 14px 0;color:#5b6470;\">La de jugador es la que se usa en la cancha: tela más liviana y calce ajustado. La de hincha es más holgada, para usar todos los días.</p>\n<p style=\"margin:0 0 4px 0;\"><strong>¿Me ayudan con el talle?</strong></p>\n<p style=\"margin:0;color:#5b6470;\">Sí, escribinos por WhatsApp con tu altura y cómo te gusta que te quede y te recomendamos el talle.</p>\n</div>\n<div style=\"background:#75aadb;border-radius:18px;padding:20px 16px;text-align:center;\">\n<h2 style=\"margin:0 0 6px 0;font-size:24px;line-height:1.1;color:#0b0d10;\">Regalá la camiseta de su equipo</h2>\n<p style=\"margin:0;color:#0b0d10;\">Envíos a todo el país · Todos los medios de pago</p>\n</div>\n</div>"
      },
      "fabrica": {
        "acento": "#cbb59c",
        "oscuro": "#111111",
        "suave": "#f1eee9",
        "anuncios": [
          {
            "texto": "Regalá la camiseta de su equipo",
            "detalle": "Navidad 2026",
            "desde": "2026-12-01T00:00:00-03:00",
            "hasta": "2026-12-24T23:59:59-03:00"
          },
          {
            "texto": "20% OFF",
            "detalle": "pagando por transferencia"
          },
          {
            "texto": "3 cuotas sin interés",
            "detalle": "con tarjeta"
          },
          {
            "texto": "Envío sin cargo en Diamante",
            "detalle": "al resto del país por Correo Argentino y Vía Cargo"
          }
        ],
        "verDetalles": "Ver detalles",
        "home": {
          "portada": {
            "video": "https://nevux.ar/media/gema-sport/brasil.mp4",
            "poster": "https://nevux.ar/media/gema-sport/brasil.jpg",
            "titulo": "Vestí la",
            "titulo2": "camiseta",
            "texto": "Camisetas importadas · Talles S a 3XL",
            "boton": "Explorá la colección",
            "url": "/futbol/camisetas-player/"
          },
          "beneficios": [
            {
              "icono": "garantia",
              "titulo": "Versión jugador",
              "texto": "La que se usa en la cancha"
            },
            {
              "icono": "descuento",
              "titulo": "20% OFF por transferencia",
              "texto": "Se descuenta al pagar"
            },
            {
              "icono": "cuotas",
              "titulo": "3 cuotas sin interés",
              "texto": "Con tarjeta de crédito"
            },
            {
              "icono": "envio",
              "titulo": "Envío sin cargo en Diamante",
              "texto": "Al resto del país por Correo Argentino y Vía Cargo"
            }
          ],
          "navidad": {
            "desde": "2026-12-01T00:00:00-03:00",
            "hasta": "2026-12-25T23:59:59-03:00",
            "sello": "Navidad en Gema Sport",
            "titulo": "Este 24, regalale",
            "titulo2": "la camiseta de su equipo",
            "texto": "Versión jugador, de hincha y para los chicos. Y si la que buscás no está, escribinos y te la traemos.",
            "fecha": "2026-12-24T21:00:00-03:00",
            "marcador": "Para Nochebuena",
            "boton": "Ver regalos",
            "botonWhatsapp": "Te ayudamos a elegir",
            "whatsappTexto": "Hola Gema Sport! Quiero regalar una camiseta para Navidad",
            "regalos": {
              "etiqueta": "Regalos de Navidad",
              "titulo": "¿Para quién es?",
              "grupos": [
                { "nombre": "El que juega", "url": "/futbol/camisetas-player/", "sub": "Versión jugador · S a XXL", "cantidad": 8 },
                { "nombre": "El hincha", "url": "/futbol/camisetas-fan/", "sub": "Versión fan · S a 3XL", "cantidad": 8 },
                { "nombre": "Los chicos", "url": "/futbol/nino/", "sub": "Niños · talles 16 a 28", "cantidad": 8 },
                { "nombre": "Básquet", "url": "/indumentaria/basquet/", "cantidad": 8 },
                { "nombre": "Buzos y camperas", "url": "/futbol/buzos-y-camperas/", "cantidad": 8 }
              ],
              "ayuda": {
                "titulo": "¿No sabés el talle?",
                "texto": "Contanos su altura y cómo le gusta que le quede, y te decimos cuál pedir.",
                "boton": "Consultar",
                "whatsappTexto": "Hola Gema Sport! Quiero regalar una camiseta y no sé qué talle pedir"
              }
            }
          },
          "categoriasTitulo": "Categorías",
          "categorias": [
            {
              "nombre": "Camisetas Player",
              "url": "/futbol/camisetas-player/",
              "foto": "https://dcdn-us.mitiendanube.com/stores/005/956/782/products/e2d32c4a-39ff14df19226882e717737513274893-1024-1024.webp"
            },
            {
              "nombre": "Camisetas Fan",
              "url": "/futbol/camisetas-fan/",
              "foto": "https://dcdn-us.mitiendanube.com/stores/005/956/782/products/394eb806-0bd9-4593-bb53-425eee5000bb-15ee50eaa94639345317811313379829-1024-1024.webp"
            },
            {
              "nombre": "Básquet",
              "url": "/indumentaria/basquet/",
              "foto": "https://dcdn-us.mitiendanube.com/stores/005/956/782/products/img-20250313-wa0144_original-d0fc47bae4031d788817811286300858-1024-1024.webp"
            },
            {
              "nombre": "Buzos y camperas",
              "url": "/futbol/buzos-y-camperas/",
              "foto": "https://dcdn-us.mitiendanube.com/stores/005/956/782/products/img_2213-9986c198da83a0769a17805874019094-1024-1024.webp"
            },
            {
              "nombre": "Shorts",
              "url": "/futbol/short/",
              "foto": "https://dcdn-us.mitiendanube.com/stores/005/956/782/products/img_2886-61bf9b6f8460b7516017806017894909-1024-1024.webp"
            },
            {
              "nombre": "Niños",
              "url": "/futbol/nino/",
              "foto": "https://dcdn-us.mitiendanube.com/stores/005/956/782/products/293b8d91-5e58-4073-b235-19633d0d7f8c-13449e1b3093faa9f517812066769870-1024-1024.webp"
            }
          ],
          "destacados": {
            "titulo": "Productos destacados",
            "url": "/futbol/camisetas-player/",
            "cantidad": 6,
            "sub": "Versión jugador · S a XXL"
          },
          "probador": {
            "etiqueta": "Tu talle en 20 segundos",
            "titulo": "Probate la camiseta",
            "destacado": "sin salir de casa",
            "texto": "Contanos cómo sos y te decimos qué talle pedir, con la tabla de talles de Gema Sport.",
            "video": "https://nevux.ar/media/gema-sport/brasil.mp4",
            "versiones": [
              {
                "nombre": "Jugador",
                "texto": "Calce más ajustado",
                "url": "/futbol/camisetas-player/",
                "tabla": [
                  {
                    "talle": "S",
                    "pecho": 96,
                    "largo": 70,
                    "alt": [
                      160,
                      170
                    ],
                    "peso": [
                      50,
                      60
                    ]
                  },
                  {
                    "talle": "M",
                    "pecho": 100,
                    "largo": 72,
                    "alt": [
                      170,
                      175
                    ],
                    "peso": [
                      60,
                      65
                    ]
                  },
                  {
                    "talle": "L",
                    "pecho": 104,
                    "largo": 74,
                    "alt": [
                      175,
                      180
                    ],
                    "peso": [
                      70,
                      75
                    ]
                  },
                  {
                    "talle": "XL",
                    "pecho": 108,
                    "largo": 76,
                    "alt": [
                      180,
                      185
                    ],
                    "peso": [
                      80,
                      85
                    ]
                  },
                  {
                    "talle": "XXL",
                    "pecho": 112,
                    "largo": 78,
                    "alt": [
                      180,
                      195
                    ],
                    "peso": [
                      85,
                      95
                    ]
                  }
                ]
              },
              {
                "nombre": "Fan",
                "texto": "Calce clásico",
                "url": "/futbol/camisetas-fan/",
                "tabla": [
                  {
                    "talle": "S",
                    "pecho": 102,
                    "largo": 70,
                    "alt": [
                      160,
                      175
                    ],
                    "peso": [
                      50,
                      60
                    ]
                  },
                  {
                    "talle": "M",
                    "pecho": 105,
                    "largo": 72,
                    "alt": [
                      175,
                      180
                    ],
                    "peso": [
                      60,
                      65
                    ]
                  },
                  {
                    "talle": "L",
                    "pecho": 108,
                    "largo": 74,
                    "alt": [
                      180,
                      185
                    ],
                    "peso": [
                      70,
                      75
                    ]
                  },
                  {
                    "talle": "XL",
                    "pecho": 112,
                    "largo": 76,
                    "alt": [
                      185,
                      190
                    ],
                    "peso": [
                      80,
                      85
                    ]
                  },
                  {
                    "talle": "XXL",
                    "pecho": 116,
                    "largo": 78,
                    "alt": [
                      190,
                      195
                    ],
                    "peso": [
                      85,
                      95
                    ]
                  },
                  {
                    "talle": "3XL",
                    "pecho": 122,
                    "largo": 80,
                    "alt": [
                      195,
                      200
                    ],
                    "peso": [
                      95,
                      100
                    ]
                  }
                ]
              }
            ],
            "boton": "Ver camisetas",
            "aviso": "Según la tabla de talles de Gema Sport, a modo de referencia. Ante la duda, te asesoramos por WhatsApp.",
            "nino": {
              "nombre": "Niño",
              "texto": "Talles 16 a 28",
              "url": "/futbol/nino/",
              "boton": "Ver camisetas de niño",
              "tabla": [
                {
                  "talle": "16",
                  "pecho": 64,
                  "largo": 43,
                  "alt": [
                    95,
                    105
                  ]
                },
                {
                  "talle": "18",
                  "pecho": 68,
                  "largo": 47,
                  "alt": [
                    105,
                    115
                  ]
                },
                {
                  "talle": "20",
                  "pecho": 72,
                  "largo": 50,
                  "alt": [
                    115,
                    125
                  ]
                },
                {
                  "talle": "22",
                  "pecho": 76,
                  "largo": 53,
                  "alt": [
                    125,
                    135
                  ]
                },
                {
                  "talle": "24",
                  "pecho": 80,
                  "largo": 56,
                  "alt": [
                    135,
                    145
                  ]
                },
                {
                  "talle": "26",
                  "pecho": 84,
                  "largo": 58,
                  "alt": [
                    145,
                    155
                  ]
                },
                {
                  "talle": "28",
                  "pecho": 88,
                  "largo": 61,
                  "alt": [
                    155,
                    165
                  ]
                }
              ]
            }
          },
          "calidad": {
            "video": "https://nevux.ar/media/gema-sport/river.mp4",
            "poster": "https://nevux.ar/media/gema-sport/river.jpg",
            "rotulo": "Así llegan",
            "pregunta": "¿La camiseta es como la de la foto?",
            "titulo": "Sí. Cada detalle, como en la cancha.",
            "texto": "Escudos y detalles de la versión jugador. Si tenés dudas con el talle, te asesoramos por WhatsApp.",
            "items": [
              {
                "titulo": "Versión jugador",
                "texto": "La misma tela liviana y el calce ajustado que usan los profesionales."
              },
              {
                "titulo": "Talles S a 3XL",
                "texto": "Jugador del S al XXL y fan del S al 3XL. La de jugador calza más ajustada: si te gusta holgada, pedí un talle más."
              },
              {
                "titulo": "La traemos",
                "texto": "Si la que buscás no está en la tienda, la conseguimos."
              }
            ]
          },
          "numeros": [
            {
              "valor": 2024,
              "texto": "Vendiendo desde",
              "fijo": true
            },
            {
              "valor": 0,
              "contar": "/productos/",
              "texto": "Productos en la tienda"
            },
            {
              "valor": 6,
              "texto": "Talles, de S a 3XL"
            }
          ],
          "porQue": {
            "etiqueta": "Por qué Gema Sport",
            "titulo": "La camiseta que querés, sin vueltas.",
            "texto": "Indumentaria deportiva importada, con envío sin cargo en Diamante, envíos a todo el país y atención directa por WhatsApp.",
            "items": [
              {
                "icono": "remera",
                "titulo": "Importada",
                "texto": "Precio y calidad"
              },
              {
                "icono": "envio",
                "titulo": "Envíos",
                "texto": "A todo el país"
              },
              {
                "icono": "chat",
                "titulo": "A pedido",
                "texto": "Traemos la que quieras"
              }
            ]
          },
          "faqEtiqueta": "Ayuda",
          "faqTitulo": "Preguntas frecuentes",
          "pedido": {
            "etiqueta": "Para regalar",
            "titulo": "La camiseta de su equipo.",
            "texto": "Fútbol, básquet y ropa urbana. Si no la encontrás, escribinos y la traemos.",
            "url": "/futbol/camisetas-fan/",
            "cantidad": 10,
            "botonTodos": "Ver todos los productos",
            "urlTodos": "/productos/",
            "botonWhatsapp": "Pedí la tuya por WhatsApp",
            "whatsappTexto": "Hola Gema Sport! Busco una camiseta"
          }
        },
        "ficha": {
          "chip": "Camiseta importada",
          "precioTexto": "Precio",
          "caja": {
            "etiqueta": "Transferencia",
            "titulo": "20% OFF pagando por transferencia",
            "texto": "Y 3 cuotas sin interés con tarjeta de crédito."
          },
          "confianza": [
            {
              "icono": "envio",
              "titulo": "Envío sin cargo en Diamante",
              "texto": "Resto del país: Correo Argentino y Vía Cargo"
            },
            {
              "icono": "cuotas",
              "titulo": "3 cuotas sin interés",
              "texto": "Y 20% OFF por transferencia"
            },
            {
              "icono": "chat",
              "titulo": "Atención directa",
              "texto": "Te asesoramos por WhatsApp"
            }
          ],
          "whatsappTexto": "¿Dudas con el talle?",
          "descripcionTitulo": "Descripción",
          "descripcionAbierta": true,
          "acordeon": [
            {
              "titulo": "Talles",
              "texto": "Versión jugador del S al XXL y versión fan del S al 3XL. La versión jugador calza más ajustada: si te gusta holgada, pedí un talle más. Niños: talles 16 a 28 (se eligen por altura). Usá el probador de talle del inicio o escribinos por WhatsApp."
            },
            {
              "titulo": "Envíos y pagos",
              "texto": "Envío sin cargo en Diamante. Al resto del país enviamos por Correo Argentino y Vía Cargo. Pagando por transferencia tenés 20% OFF, y con tarjeta de crédito hasta 3 cuotas sin interés."
            }
          ],
          "barraTexto": "Tu camiseta",
          "barraBoton": "Comprar"
        },
        "logo": "https://nevux.ar/media/gema-sport/logo-sport.png",
        "logoAlto": 40,
        "precios": {
          "transferencia": 20,
          "cuotas": 3,
          "etiquetaPrecio": "Precio",
          "boton": "Ver más"
        }
      },
      "ventas": false,
      "packs": []
    },
  },
  "hogar-digital": {
    nombre: "Hogar Digital (Marcelo)",
    activo: true,
    // Marcelo: Mercado Pago cobró el 04/12. Paga por transferencia al alias nevux.ar el 20 de cada mes, junto con el manejo de Instagram ($85.000, aparte).
    // Pagó $155.000 el 20/12/2026 (diseño + Instagram) → hasta 20/01
    cobro: { tipo: "transferencia", alias: "nevux.ar", precio: 69900, pagadoHasta: "2027-01-20", gracia: 3 },
    dominios: ['hogardigital.com.ar'],
    plan: 'premium',
    config: {
      "descripcionHtml": { "/productos/equipo-matero-completo/": "<div style=\"color:#2a1c10;line-height:1.55;font-size:15px;max-width:100%;\">\n\n<div style=\"padding:8px 0 22px 0;\">\n<p style=\"margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#7a4d2b;\">— Por qué lo vas a disfrutar</p>\n<h2 style=\"margin:0 0 8px 0;font-size:28px;line-height:1.1;color:#1b3112;\">Menos lío, <em style=\"color:#7a4d2b;\">más mateadas</em></h2>\n<p style=\"margin:0 0 18px 0;color:#6b5f55;\">Lo que cambia cuando tenés todo tu equipo en un solo lugar.</p>\n\n<div style=\"background:#ffffff;border:1px solid #e4d6bb;border-radius:16px;padding:16px;margin:0 0 10px 0;\">\n<p style=\"margin:0 0 6px 0;font-size:12px;font-weight:700;color:#7a4d2b;\">01</p>\n<h3 style=\"margin:0 0 6px 0;font-size:20px;line-height:1.15;color:#1b3112;\">Salís de casa en un minuto</h3>\n<p style=\"margin:0;color:#6b5f55;\">Todo entra en el bolso. Lo cargás, te lo colgás al hombro y vas a la plaza, al trabajo o de viaje sin olvidarte nada.</p>\n</div>\n<div style=\"background:#ffffff;border:1px solid #e4d6bb;border-radius:16px;padding:16px;margin:0 0 10px 0;\">\n<p style=\"margin:0 0 6px 0;font-size:12px;font-weight:700;color:#7a4d2b;\">02</p>\n<h3 style=\"margin:0 0 6px 0;font-size:20px;line-height:1.15;color:#1b3112;\">Un equipo que da gusto mostrar</h3>\n<p style=\"margin:0;color:#6b5f55;\">Cada pieza combina con la otra en el mismo estilo negro. Nada de termos y mates de distintos colores.</p>\n</div>\n<div style=\"background:#ffffff;border:1px solid #e4d6bb;border-radius:16px;padding:16px;margin:0;\">\n<p style=\"margin:0 0 6px 0;font-size:12px;font-weight:700;color:#7a4d2b;\">03</p>\n<h3 style=\"margin:0 0 6px 0;font-size:20px;line-height:1.15;color:#1b3112;\">El regalo, resuelto</h3>\n<p style=\"margin:0;color:#6b5f55;\">Llega completo y listo para usar. Es de esos regalos que se usan todos los días y se comparten en cada ronda.</p>\n</div>\n</div>\n\n<div style=\"margin:0 0 22px 0;\">\n<img src=\"https://dcdn-us.mitiendanube.com/stores/007/275/409/products/1000080872-d2dd4499475e94c5e717961699678005-1024-1024.webp\" alt=\"Equipo matero completo con bolso\" style=\"width:100%;height:auto;border-radius:16px;display:block;\">\n</div>\n\n<div style=\"background:#1b3112;color:#fbf6ec;border-radius:18px;padding:22px 16px;margin:0 0 22px 0;\">\n<p style=\"margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#c9a227;\">— Qué trae</p>\n<h2 style=\"margin:0 0 8px 0;font-size:28px;line-height:1.1;color:#fbf6ec;\">Seis piezas, <em style=\"color:#c9a227;\">un solo equipo</em></h2>\n<p style=\"margin:0 0 16px 0;color:#e4d6bb;\">Todo lo que necesitás para matear. Solo falta la yerba.</p>\n<ul style=\"margin:0;padding:0 0 0 18px;\">\n<li style=\"margin:0 0 12px 0;\"><strong style=\"color:#fbf6ec;\">Bolso matero de eco cuero.</strong> <span style=\"color:#e4d6bb;\">Negro con costura blanca, solapa con remaches y correa de tela. 33 × 24 × 11 cm.</span></li>\n<li style=\"margin:0 0 12px 0;\"><strong style=\"color:#fbf6ec;\">Termo de 1 litro.</strong> <span style=\"color:#e4d6bb;\">Negro mate, con manija, tapa de acero y pico cebador.</span></li>\n<li style=\"margin:0 0 12px 0;\"><strong style=\"color:#fbf6ec;\">Mate imperial.</strong> <span style=\"color:#e4d6bb;\">De calabaza, forrado en cuero, con pie y virola cincelada. Es artesanal: el dibujo puede variar levemente.</span></li>\n<li style=\"margin:0 0 12px 0;\"><strong style=\"color:#fbf6ec;\">Bombilla de alpaca cincelada.</strong> <span style=\"color:#e4d6bb;\">Tamaño mediano, con cuchara para que no se tape.</span></li>\n<li style=\"margin:0;\"><strong style=\"color:#fbf6ec;\">Yerbera y azucarera.</strong> <span style=\"color:#e4d6bb;\">Forradas en eco cuero, con tapa de acero y dosificador.</span></li>\n</ul>\n</div>\n\n<div style=\"margin:0 0 22px 0;\">\n<table style=\"width:100%;border-collapse:collapse;\">\n<tbody>\n<tr>\n<td style=\"width:50%;padding:0 4px 0 0;vertical-align:top;\"><img src=\"https://dcdn-us.mitiendanube.com/stores/007/275/409/products/1000080881-a0db79455f7efda01a17961699660530-1024-1024.webp\" alt=\"Mate imperial forrado en cuero\" style=\"width:100%;height:auto;border-radius:12px;display:block;\"></td>\n<td style=\"width:50%;padding:0 0 0 4px;vertical-align:top;\"><img src=\"https://dcdn-us.mitiendanube.com/stores/007/275/409/products/1000080879-63d65517d1eac32cd017961699650656-1024-1024.webp\" alt=\"Termo de 1 litro con manija\" style=\"width:100%;height:auto;border-radius:12px;display:block;\"></td>\n</tr>\n</tbody>\n</table>\n</div>\n\n<div style=\"padding:0 0 22px 0;\">\n<p style=\"margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#7a4d2b;\">— Cómo funciona</p>\n<h2 style=\"margin:0 0 14px 0;font-size:26px;line-height:1.1;color:#1b3112;\">De tu compra a tu <em style=\"color:#7a4d2b;\">primera ronda</em></h2>\n<ol style=\"margin:0;padding:0 0 0 20px;\">\n<li style=\"margin:0 0 10px 0;\"><strong style=\"color:#1b3112;\">Pedís hoy.</strong> Si comprás antes de las 18 h, sale ese mismo día.</li>\n<li style=\"margin:0 0 10px 0;\"><strong style=\"color:#1b3112;\">Lo recibís en 5 a 6 días hábiles.</strong> Por Correo Argentino, con número de seguimiento.</li>\n<li style=\"margin:0;\"><strong style=\"color:#1b3112;\">Curás el mate y a disfrutar.</strong> Te dejamos el paso a paso en las preguntas de abajo.</li>\n</ol>\n</div>\n\n<div style=\"padding:0 0 22px 0;\">\n<p style=\"margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#7a4d2b;\">— Comparativa</p>\n<h2 style=\"margin:0 0 8px 0;font-size:26px;line-height:1.1;color:#1b3112;\">Este equipo vs. <em style=\"color:#7a4d2b;\">armarlo barato</em></h2>\n<p style=\"margin:0 0 14px 0;color:#6b5f55;\">Lo barato sale caro cuando hay que comprarlo dos veces.</p>\n<table style=\"width:100%;border-collapse:collapse;font-size:13px;background:#ffffff;\">\n<thead>\n<tr>\n<th style=\"width:24%;padding:10px 6px;text-align:left;background:#f4ecdc;border:1px solid #e4d6bb;\"></th>\n<th style=\"width:38%;padding:10px 6px;text-align:left;background:#2f5122;color:#fbf6ec;border:1px solid #2f5122;\">Este equipo</th>\n<th style=\"width:38%;padding:10px 6px;text-align:left;background:#f4ecdc;color:#6b5f55;border:1px solid #e4d6bb;\">Genérico</th>\n</tr>\n</thead>\n<tbody>\n<tr><td style=\"padding:10px 6px;border:1px solid #e4d6bb;color:#6b5f55;\">Estilo</td><td style=\"padding:10px 6px;border:1px solid #e4d6bb;\"><b style=\"color:#2f5122;\">✓</b> Todo combina en negro</td><td style=\"padding:10px 6px;border:1px solid #e4d6bb;color:#6b5f55;\"><span style=\"color:#7a4d2b;\">✕</span> Piezas sueltas de distintos colores</td></tr>\n<tr><td style=\"padding:10px 6px;border:1px solid #e4d6bb;color:#6b5f55;\">Mate</td><td style=\"padding:10px 6px;border:1px solid #e4d6bb;\"><b style=\"color:#2f5122;\">✓</b> Calabaza forrada en cuero</td><td style=\"padding:10px 6px;border:1px solid #e4d6bb;color:#6b5f55;\"><span style=\"color:#7a4d2b;\">✕</span> Plástico o vidrio</td></tr>\n<tr><td style=\"padding:10px 6px;border:1px solid #e4d6bb;color:#6b5f55;\">Bombilla</td><td style=\"padding:10px 6px;border:1px solid #e4d6bb;\"><b style=\"color:#2f5122;\">✓</b> Alpaca cincelada</td><td style=\"padding:10px 6px;border:1px solid #e4d6bb;color:#6b5f55;\"><span style=\"color:#7a4d2b;\">✕</span> Metal común que se tapa</td></tr>\n<tr><td style=\"padding:10px 6px;border:1px solid #e4d6bb;color:#6b5f55;\">Para llevarlo</td><td style=\"padding:10px 6px;border:1px solid #e4d6bb;\"><b style=\"color:#2f5122;\">✓</b> Bolso con lugar para todo</td><td style=\"padding:10px 6px;border:1px solid #e4d6bb;color:#6b5f55;\"><span style=\"color:#7a4d2b;\">✕</span> Todo suelto en la mochila</td></tr>\n<tr><td style=\"padding:10px 6px;border:1px solid #e4d6bb;color:#6b5f55;\">Compra</td><td style=\"padding:10px 6px;border:1px solid #e4d6bb;\"><b style=\"color:#2f5122;\">✓</b> Un pedido, una entrega</td><td style=\"padding:10px 6px;border:1px solid #e4d6bb;color:#6b5f55;\"><span style=\"color:#7a4d2b;\">✕</span> Varias compras y envíos</td></tr>\n</tbody>\n</table>\n</div>\n\n<div style=\"margin:0 0 22px 0;\">\n<img src=\"https://dcdn-us.mitiendanube.com/stores/007/275/409/products/1000080878-a96f8661c769a9a4a017961699636197-1024-1024.webp\" alt=\"Bolso matero de eco cuero\" style=\"width:100%;height:auto;border-radius:16px;display:block;\">\n</div>\n\n<div style=\"padding:0 0 22px 0;\">\n<p style=\"margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#7a4d2b;\">— Preguntas</p>\n<h2 style=\"margin:0 0 14px 0;font-size:26px;line-height:1.1;color:#1b3112;\">Antes de <em style=\"color:#7a4d2b;\">comprar</em></h2>\n<p style=\"margin:0 0 4px 0;\"><strong style=\"color:#1b3112;\">¿Por qué cuesta más que un equipo armado por separado?</strong></p>\n<p style=\"margin:0 0 14px 0;color:#6b5f55;\">Porque no es lo mismo: el mate es de calabaza forrado en cuero, la bombilla es de alpaca cincelada y todo viene en un bolso de eco cuero, combinado en el mismo estilo. Además, pagando por transferencia tenés 10% OFF.</p>\n<p style=\"margin:0 0 4px 0;\"><strong style=\"color:#1b3112;\">¿Cuánto sale el envío y cuánto tarda?</strong></p>\n<p style=\"margin:0 0 14px 0;color:#6b5f55;\">Enviamos a todo el país por Correo Argentino. El costo se calcula en el carrito con tu código postal. Si comprás antes de las 18 h sale ese mismo día, y llega en 5 a 6 días hábiles.</p>\n<p style=\"margin:0 0 4px 0;\"><strong style=\"color:#1b3112;\">¿Tiene garantía?</strong></p>\n<p style=\"margin:0 0 14px 0;color:#6b5f55;\">Sí, 30 días desde que lo recibís por falla de fabricación, producto dañado o error en el envío. En esos casos la devolución es gratis.</p>\n<p style=\"margin:0 0 4px 0;\"><strong style=\"color:#1b3112;\">¿Puedo devolverlo si me arrepiento?</strong></p>\n<p style=\"margin:0 0 14px 0;color:#6b5f55;\">Sí, dentro de los 10 días corridos desde que lo recibís, sin uso y con su embalaje original.</p>\n<p style=\"margin:0 0 4px 0;\"><strong style=\"color:#1b3112;\">¿Cómo curo el mate?</strong></p>\n<p style=\"margin:0 0 14px 0;color:#6b5f55;\">Llenalo con yerba usada y agua caliente (no hirviendo) sin pasar la virola, dejalo 24 horas, raspá suave el interior y repetí una vez más. Después ya está listo.</p>\n<p style=\"margin:0 0 4px 0;\"><strong style=\"color:#1b3112;\">¿El mate es igual al de la foto?</strong></p>\n<p style=\"margin:0 0 14px 0;color:#6b5f55;\">Es artesanal: no hay dos iguales y el dibujo de la virola puede variar levemente.</p>\n<p style=\"margin:0 0 4px 0;\"><strong style=\"color:#1b3112;\">¿Trae yerba?</strong></p>\n<p style=\"margin:0;color:#6b5f55;\">No. Trae bolso, termo, mate, bombilla, yerbera y azucarera.</p>\n</div>\n\n<div style=\"background:#ffffff;border:2px solid #c9a227;border-radius:20px;padding:20px 16px;margin:0 0 22px 0;text-align:center;\">\n<p style=\"margin:0 0 6px 0;font-size:34px;line-height:1;color:#2f5122;\">🛡️</p>\n<h2 style=\"margin:0 0 6px 0;font-size:26px;line-height:1.1;color:#1b3112;\">Comprá tranquilo</h2>\n<p style=\"margin:0 0 12px 0;color:#6b5f55;\">Si algo no está bien, lo resolvemos.</p>\n<ul style=\"margin:0;padding:0 0 0 18px;text-align:left;\">\n<li style=\"margin:0 0 6px 0;\">30 días de garantía por falla de fabricación o daño en el envío</li>\n<li style=\"margin:0 0 6px 0;\">10 días para arrepentirte, sin uso y con el embalaje original</li>\n<li style=\"margin:0;\">Atención directa por WhatsApp antes y después de comprar</li>\n</ul>\n</div>\n\n<div style=\"background:#1b3112;border-radius:18px;padding:24px 16px;text-align:center;\">\n<p style=\"margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#c9a227;\">Tu próxima ronda empieza acá</p>\n<h2 style=\"margin:0 0 8px 0;font-size:28px;line-height:1.1;color:#fbf6ec;\">Todo tu mate, <em style=\"color:#c9a227;\">en un solo bolso</em></h2>\n<p style=\"margin:0;color:#e4d6bb;\">Envíos a todo el país · 30 días de garantía · Pago seguro</p>\n</div>\n\n</div>" },
      "llegaA": { "fecha": "2026-12-24", "nombre": "Nochebuena" },
      "armado": { "piezas": ["Bolso", "Termo", "Mate", "Bombilla", "Yerbera", "Azucarera"], "texto": "Armando tu equipo", "completo": "¡Equipo completo!", "boton": "Lo quiero" },
      "bloques": [
        {
          "pagina": "producto",
          "estilo": "claro",
          "video": "https://nevux.ar/media/hogar-digital/combo2/combo-video.mp4",
          "poster": "https://nevux.ar/media/hogar-digital/combo2/combo-video.jpg",
          "sonido": false,
          "sello": "Nuevo combo",
          "etiqueta": "Pieza por pieza",
          "titulo": "Todo lo que necesitás,",
          "destacado": "en un solo bolso",
          "serif": true,
          "texto": "Bolso matero, termo, mate imperial, bombilla, yerbera y azucarera. Mirá cada pieza antes de elegirlo.",
          "cita": "Un equipo completo para tu mateada o para regalar.",
          "boton": "Lo quiero",
          "url": "#",
          "lado": "izq"
        },
        {
          "pagina": "producto",
          "estilo": "oscuro",
          "foto": "https://nevux.ar/media/hogar-digital/combo2/combo.jpg",
          "sello": "Foto real",
          "etiqueta": "Así llega a tu casa",
          "titulo": "Lo que ves",
          "destacado": "es lo que recibís",
          "serif": true,
          "texto": "Esta es la foto del combo tal cual lo enviamos, con cada pieza que trae.",
          "cita": "Sin sorpresas: el mismo equipo, en tu puerta.",
          "boton": "Comprar el combo",
          "url": "#",
          "lado": "der"
        },
        {
          "pagina": "producto",
          "estilo": "claro",
          "foto": "https://nevux.ar/media/hogar-digital/combo2/bolso-foto.jpg",
          "sello": "El bolso",
          "etiqueta": "Llevá todo junto",
          "titulo": "Bolso matero",
          "destacado": "de eco cuero",
          "serif": true,
          "texto": "Rígido, con costura blanca, solapa con remaches y correa de tela para llevarlo al hombro. 33 × 24 × 11 cm.",
          "cita": "Adentro va todo el equipo: termo, mate, bombilla y latas.",
          "boton": "Lo quiero",
          "url": "#",
          "lado": "izq"
        },
        {
          "pagina": "producto",
          "estilo": "oscuro",
          "lado": "der",
          "video": "https://nevux.ar/media/hogar-digital/combo2/termo-video.mp4",
          "poster": "https://nevux.ar/media/hogar-digital/combo2/termo-video.jpg",
          "sonido": false,
          "sello": "El termo",
          "etiqueta": "Mirá el termo",
          "titulo": "Con manija",
          "destacado": "y pico cebador",
          "serif": true,
          "texto": "Negro mate con tapa de acero. Sacás la tapa y cebás directo desde el pico, sin derramar.",
          "cita": "El mismo termo que viene en tu combo.",
          "boton": "Lo quiero",
          "url": "#"
        },
        {
          "pagina": "producto",
          "estilo": "claro",
          "foto": "https://nevux.ar/media/hogar-digital/combo2/termo-exterior.jpg",
          "sello": "Termo",
          "etiqueta": "Para llevar a todos lados",
          "titulo": "En casa,",
          "destacado": "en la plaza o de viaje",
          "serif": true,
          "texto": "Negro mate con tapa y base de acero, y manija para llevarlo cómodo.",
          "boton": "Lo quiero",
          "url": "#",
          "lado": "izq"
        },
        {
          "pagina": "producto",
          "estilo": "oscuro",
          "video": "https://nevux.ar/media/hogar-digital/combo2/mate-video.mp4",
          "poster": "https://nevux.ar/media/hogar-digital/combo2/mate-video.jpg",
          "sonido": true,
          "sello": "El mate",
          "etiqueta": "Miralo de cerca",
          "titulo": "Mate imperial",
          "destacado": "forrado en cuero",
          "serif": true,
          "texto": "Calabaza forrada en cuero negro, con virola de alpaca, fleje cincelado y base con patas reforzadas.",
          "cita": "Es artesanal: el dibujo del fleje puede variar levemente.",
          "boton": "Lo quiero",
          "url": "#",
          "lado": "der"
        },
        {
          "pagina": "producto",
          "estilo": "claro",
          "foto": "https://nevux.ar/media/hogar-digital/combo2/mate-mano.jpg",
          "sello": "Hecho a mano",
          "etiqueta": "Detalle",
          "titulo": "Cada mate,",
          "destacado": "trabajado a mano",
          "serif": true,
          "texto": "Interior de calabaza y fleje cincelado. Se siente firme en la mano y se apoya derecho sobre sus patas.",
          "boton": "Lo quiero",
          "url": "#",
          "lado": "izq"
        },
        {
          "pagina": "producto",
          "foto": "https://nevux.ar/media/hogar-digital/combo2/bombilla-foto.jpg",
          "sello": "La bombilla",
          "etiqueta": "El detalle que importa",
          "titulo": "Bombilla",
          "destacado": "de alpaca",
          "serif": true,
          "texto": "Alpaca cincelada, tamaño mediano, con cuchara con filtro para que la yerba no se tape.",
          "boton": "Lo quiero",
          "url": "#",
          "lado": "der",
          "estilo": "oscuro"
        },
        {
          "pagina": "producto",
          "estilo": "claro",
          "foto": "https://nevux.ar/media/hogar-digital/combo2/latas-foto.jpg",
          "sello": "Yerbera y azucarera",
          "etiqueta": "Todo en orden",
          "titulo": "Yerbera y azucarera,",
          "destacado": "haciendo juego",
          "serif": true,
          "texto": "Forradas en eco cuero negro, con tapa de acero y dosificador. Una grande para la yerba y una más chica para el azúcar.",
          "boton": "Lo quiero",
          "url": "#",
          "lado": "izq"
        }
      ],
      "color": "#2f5122",
      "marca": {
        "oscuro": "#1b3112",
        "fondo": "#fbf6ec",
        "borde": "#e4d6bb",
        "texto": "#2a1c10",
        "secundario": "#7a4d2b",
        "noche": "#1b3112",
        "pie": "#1b3112"
      },
      "anuncios": [
        "🚚 Envíos a todo el país",
        "💸 10% OFF pagando por transferencia",
        "💬 Atención personalizada por WhatsApp"
      ],
      "mediosDePago": [
        "Visa",
        "Mastercard",
        "Débito",
        "Mercado Pago"
      ],
      "estiloFicha": "pro",
      "envio": {
        "corte": 18,
        "dias": [
          1,
          2,
          3,
          4,
          5
        ],
        "min": 5,
        "max": 6,
        "zona": ""
      },
      "envioGratisDesde": 0,
      "transferencia": 10,
      "whatsapp": "5493489520436",
      "tarjetas": {
        "quedan": 5,
        "estilo": "destacado"
      },
      "ocultar": [
        "[data-store=\"home-products-featured\"]",
        "[data-store=\"home-banner-news\"]",
        "[data-store=\"home-product-main\"]",
        "[data-store=\"home-banner-categories\"]",
        "[data-store=\"home-products-sale\"]",
        "[data-store=\"home-banner-promotional\"]",
        "[data-store=\"home-products-new\"]",
        "[data-store=\"banner-services\"]",
        "#related-products",
        "[data-store=\"related-products\"]"
      ],
      "ventas": false,
      "carrito": {
        "estilo": "hogar",
        "acento": "#7a4d2b"
      },
      "home": {
        "destino": {
          "acento": "#2f5122",
          "modo": "editorial",
          "cinta": [
            "🎄 *Navidad* matera",
            "Envíos a *todo el país*",
            "*10% OFF* por transferencia",
            "Atención por *WhatsApp*"
          ],
          "portada": {
            "fotos": [
              "https://dcdn-us.mitiendanube.com/stores/007/275/409/products/aa21b036-c4fc-4cef-ba61-c371cc90d542-0530aaf0-4cc2707e7abbf2c1f317934564759826-1024-1024.webp",
              "https://dcdn-us.mitiendanube.com/stores/007/275/409/products/0ac01ee3-19dc-4154-8351-c21fd5eb0e6c-cba3b0eb-12b78b996cf5c82b0417934072828698-1024-1024.webp",
              "https://dcdn-us.mitiendanube.com/stores/007/275/409/products/1000056700-b80630798d70727f1917901024718719-1024-1024.webp"
            ],
            "etiqueta": "Hogar Digital · Desde los años 80",
            "titulo": "Lo que tu casa necesita.",
            "texto": "Humidificadores, audio, smartwatches y más.",
            "boton": "Ver productos",
            "url": "/productos/",
            "boton2": "Humidificadores",
            "url2": "/humidificadores-19h94/",
            "productosUrl": "/humidificadores-19h94/"
          },
          "beneficios": [
            {
              "icono": "envio",
              "titulo": "Envíos a todo el país",
              "texto": "Llega en 5 a 6 días hábiles"
            },
            {
              "icono": "garantia",
              "titulo": "30 días de garantía",
              "texto": "Por falla, daño o error"
            },
            {
              "icono": "chat",
              "titulo": "Atención por WhatsApp",
              "texto": "Te ayudamos a elegir"
            },
            {
              "icono": "cambios",
              "titulo": "Devolución gratis",
              "texto": "Si hay una falla"
            }
          ],
          "tira": {
            "items": [
              {
                "nombre": "Humidificadores",
                "url": "/humidificadores-19h94/",
                "foto": "https://dcdn-us.mitiendanube.com/stores/007/275/409/products/1000056709-eba39cf6e5e33054c317901025394499-1024-1024.webp"
              },
              {
                "nombre": "Audio",
                "url": "/audio-auriculares/",
                "foto": "https://dcdn-us.mitiendanube.com/stores/007/275/409/products/1000064948-1b2cdbc0b81707d0f817924511811491-1024-1024.webp"
              },
              {
                "nombre": "Auriculares",
                "url": "/audio-auriculares/",
                "foto": "https://dcdn-us.mitiendanube.com/stores/007/275/409/products/1000056695-5a06631053060d23e217901024050439-1024-1024.webp"
              },
              {
                "nombre": "Smartwatches",
                "url": "/smartwatches-1jb09/",
                "foto": "https://dcdn-us.mitiendanube.com/stores/007/275/409/products/1000056623-7322be0751a7f8955e17901015253577-1024-1024.webp"
              },
              {
                "nombre": "Fitness",
                "url": "/fitness-y-bienestar-1v0hm/",
                "foto": "https://dcdn-us.mitiendanube.com/stores/007/275/409/products/1000059933-1564b3879882d329b217909447522683-1024-1024.webp"
              },
              {
                "nombre": "Relax",
                "url": "/humidificadores-19h94/",
                "foto": "https://dcdn-us.mitiendanube.com/stores/007/275/409/products/0ac01ee3-19dc-4154-8351-c21fd5eb0e6c-cba3b0eb-12b78b996cf5c82b0417934072828698-1024-1024.webp"
              }
            ]
          },
          "destacados": [
            {
              "etiqueta": "Lo más elegido",
              "titulo": "Los *más vendidos*",
              "url": "/humidificadores-19h94/",
              "cantidad": 4
            },
            {
              "etiqueta": "Sonido",
              "titulo": "Audio y *auriculares*",
              "url": "/audio-auriculares/",
              "carrusel": true,
              "cantidad": 8
            },
            {
              "etiqueta": "Todo el catálogo",
              "titulo": "Encontrá *lo que buscás*",
              "url": "/productos/",
              "cantidad": 60,
              "paso": 12,
              "textoMas": "Ver más productos",
              "filtroTodos": "Todos",
              "filtros": [
                {
                  "nombre": "Humidificadores",
                  "url": "/humidificadores-19h94/"
                },
                {
                  "nombre": "Audio",
                  "url": "/audio-auriculares/"
                },
                {
                  "nombre": "Smartwatches",
                  "url": "/smartwatches-1jb09/"
                },
                {
                  "nombre": "Tecnología",
                  "url": "/tecnologia-y-accesorios-k82dt/"
                },
                {
                  "nombre": "Hogar",
                  "url": "/hogar-17ycd/"
                },
                {
                  "nombre": "Fitness",
                  "url": "/fitness-y-bienestar-1v0hm/"
                },
                {
                  "nombre": "Belleza",
                  "url": "/belleza/"
                }
              ]
            }
          ],
          "faqTitulo": "Antes de comprar",
          "faq": [
            {
              "p": "¿Cuánto tarda en llegar?",
              "r": "Despachamos de lunes a viernes: si comprás antes de las 18 h, sale ese mismo día. Llega en 5 a 6 días hábiles a todo el país."
            },
            {
              "p": "¿Tiene garantía?",
              "r": "Sí, 30 días desde que lo recibís por falla de fabricación, producto dañado o error en el envío. En esos casos la devolución es gratis."
            },
            {
              "p": "¿Puedo devolverlo si me arrepiento?",
              "r": "Sí, dentro de los 10 días corridos desde que lo recibís, sin uso y con su embalaje original."
            },
            {
              "p": "¿Cómo puedo pagar?",
              "r": "Con tarjeta de crédito o débito y con Mercado Pago."
            }
          ],
          "banner": {
            "etiqueta": "[ Hogar Digital ]",
            "titulo": "Tu rincón relax.",
            "foto": "https://dcdn-us.mitiendanube.com/stores/007/275/409/products/1000056700-b80630798d70727f1917901024718719-1024-1024.webp",
            "boton": "Ver humidificadores",
            "url": "/humidificadores-19h94/"
          },
          "comunidad": {
            "estilo": "movimiento",
            "titulo": "en movimiento",
            "boton": "Ver en Instagram",
            "etiqueta": "Detrás de escena",
            "cuenta": "Así trabajamos día a día",
            "url": "https://instagram.com/hogardigitaltiendaonline",
            "fotos": [
              {
                "foto": "https://nevux.ar/clientes/hogar-digital/comunidad/aro-de-luz.jpg",
                "video": "https://nevux.ar/clientes/hogar-digital/comunidad/aro-de-luz.mp4",
                "url": "https://www.instagram.com/reel/Dc5-mW-xr5o/"
              },
              {
                "foto": "https://nevux.ar/clientes/hogar-digital/comunidad/marcelo-compatibilidad.jpg",
                "video": "https://nevux.ar/clientes/hogar-digital/comunidad/marcelo-compatibilidad.mp4",
                "url": "https://www.instagram.com/reel/Dc3gtpxxr5z/"
              },
              {
                "foto": "https://nevux.ar/clientes/hogar-digital/comunidad/parlante-rgb.jpg",
                "video": "https://nevux.ar/clientes/hogar-digital/comunidad/parlante-rgb.mp4",
                "url": "https://www.instagram.com/reel/DcRbx7esRZI/"
              },
              {
                "foto": "https://nevux.ar/clientes/hogar-digital/comunidad/marcelo-smartwatch.jpg",
                "video": "https://nevux.ar/clientes/hogar-digital/comunidad/marcelo-smartwatch.mp4",
                "url": "https://www.instagram.com/reel/Dcd-1K5xvjq/"
              },
              {
                "foto": "https://nevux.ar/clientes/hogar-digital/comunidad/empaquetando.jpg"
              },
              {
                "foto": "https://nevux.ar/clientes/hogar-digital/comunidad/marcelo-consejos.jpg",
                "video": "https://nevux.ar/clientes/hogar-digital/comunidad/marcelo-consejos.mp4",
                "url": "https://www.instagram.com/reel/DcbUqMARi4y/"
              }
            ]
          },
          "locales": {
            "etiqueta": "Hogar Digital / Campana",
            "titulo": "¿Querés *conocer el local*?",
            "texto": "Vení a ver los productos en persona y te asesoramos. También te atendemos por WhatsApp.",
            "items": [
              {
                "zona": "Campana · Buenos Aires",
                "nombre": "Hogar Digital",
                "direccion": "Belgrano 276, Campana (2804), Buenos Aires",
                "horario": "Lunes a sábado de 8 a 21 h"
              }
            ]
          },
          "numeros": {
            "titulo": "Hogar Digital *en números*",
            "items": [
              {
                "valor": 35,
                "prefijo": "+",
                "texto": "Años de trayectoria"
              },
              {
                "valor": 300,
                "prefijo": "+",
                "texto": "Ventas en 2026"
              },
              {
                "valor": 800,
                "prefijo": "+",
                "texto": "Calificaciones en Mercado Libre"
              },
              {
                "valor": 1,
                "texto": "Local en Campana"
              }
            ]
          }
        },
        "rotador": {
          "etiqueta": "Encontrá lo tuyo",
          "items": [
            {
              "nombre": "Humidificadores",
              "url": "/humidificadores-19h94/",
              "foto": "https://dcdn-us.mitiendanube.com/stores/007/275/409/products/1000056709-eba39cf6e5e33054c317901025394499-1024-1024.webp",
              "foto2": "https://dcdn-us.mitiendanube.com/stores/007/275/409/products/aa21b036-c4fc-4cef-ba61-c371cc90d542-0530aaf0-4cc2707e7abbf2c1f317934564759826-1024-1024.webp"
            },
            {
              "nombre": "Audio",
              "url": "/audio-auriculares/",
              "video": "https://nevux.ar/clientes/hogar-digital/parlante-rgb.mp4",
              "foto2": "https://dcdn-us.mitiendanube.com/stores/007/275/409/products/1000056644-af25d4fda55df67c7817901018261560-1024-1024.webp"
            },
            {
              "nombre": "Smartwatches",
              "url": "/smartwatches-1jb09/",
              "foto": "https://dcdn-us.mitiendanube.com/stores/007/275/409/products/1000056623-7322be0751a7f8955e17901015253577-1024-1024.webp"
            },
            {
              "nombre": "Fitness",
              "url": "/fitness-y-bienestar-1v0hm/",
              "foto": "https://dcdn-us.mitiendanube.com/stores/007/275/409/products/1000059933-1564b3879882d329b217909447522683-1024-1024.webp",
              "foto2": "https://dcdn-us.mitiendanube.com/stores/007/275/409/products/1000056639-27c93a9b66ee9dee8c17901017599283-1024-1024.webp"
            }
          ]
        }
      },
      "premium": {
        "tema": "destino"
      },
      "cabecera": {
        "logo": "https://nevux.ar/clientes/hogar-digital/logo-mate.png",
        "logoBlanco": "https://nevux.ar/clientes/hogar-digital/logo-mate-blanco.png"
      },
      "fichaDestino": {
        "sello": "Hogar Digital · *Envíos* a todo el país",
        "estilo": "hogar",
        "chip": "",
        "confianza": [
          {
            "icono": "cambios",
            "titulo": "Cambios y devoluciones",
            "texto": "10 días para arrepentirte"
          },
          {
            "icono": "chat",
            "titulo": "Atención personalizada",
            "texto": "Te respondemos por WhatsApp"
          },
          {
            "icono": "camion",
            "titulo": "Envíos a todo el país",
            "texto": "A todo el país"
          }
        ],
        "faq": [
          {
            "p": "¿Cuánto sale el envío?",
            "r": "Enviamos a todo el país por Correo Argentino. El costo se calcula en el carrito con tu código postal."
          },
          {
            "p": "¿Cuánto tarda en llegar?",
            "r": "Llega en 5 a 6 días hábiles."
          },
          {
            "p": "¿Trae yerba?",
            "r": "No, el combo no incluye yerba. Trae bolso, termo, mate, bombilla, yerbera y azucarera."
          },
          {
            "p": "¿Hay que curar el mate?",
            "r": "Sí, por dentro es de calabaza natural. Llenalo con yerba usada y agua caliente (no hirviendo) sin pasar la virola, dejalo 24 horas, raspá suave el interior con una cuchara y repetilo 2 o 3 días."
          },
          {
            "p": "¿El mate es igual al de la foto?",
            "r": "Es artesanal: no hay dos iguales y las guardas de la virola pueden variar según disponibilidad."
          },
          {
            "p": "¿Cómo puedo pagar?",
            "r": "Con tarjeta, Mercado Pago o transferencia con 10% de descuento."
          },
          {
            "p": "¿Sirve para regalar?",
            "r": "Sí: llega en su bolso, listo para usar. Para Navidad, cumpleaños, Día del Padre o egresados."
          }
        ]
      },
      "packs": [],
      "pro": {
        "tema": "claro",
        "fondo": "#fbf6ec",
        "fuenteTitulo": "Cormorant Garamond",
        "pesoTitulo": 700,
        "sello": "Hogar Digital · Equipos materos",
        "paso1": "Elegí tu equipo",
        "paso1Icono": "corazon",
        "presentacion": {
          "etiqueta": "Equipo matero completo",
          "titulo": "El mate se comparte. Tu equipo, también.",
          "resumen": "Bolso · Termo 1 L · Mate · Bombilla · Latas",
          "texto": "Todo lo que necesitás para matear en casa, en el trabajo o de viaje, guardado en un bolso para llevarlo a donde vayas.",
          "puntos": [
            "Termo de 1 litro con manija y tapa de acero",
            "Mate imperial forrado en cuero",
            "Bolso de eco cuero con correa",
            "Envíos a todo el país"
          ],
          "boton": "Lo quiero"
        },
        "problema": {
          "etiqueta": "Lo que pasa siempre",
          "titulo": "Armar tu equipo no debería ser un lío",
          "bajada": "Y por qué con este combo se resuelve.",
          "items": [
            {
              "titulo": "Comprás todo por separado",
              "texto": "El termo por un lado, el mate por otro, y nada combina."
            },
            {
              "titulo": "Llevar el mate es incómodo",
              "texto": "El termo, la yerba y el mate sueltos en la mochila."
            },
            {
              "titulo": "No sabés qué regalar",
              "texto": "Y querés algo que se use todos los días."
            }
          ],
          "solucion": {
            "etiqueta": "La solución",
            "titulo": "Con el Equipo Matero Completo",
            "items": [
              "Todo combina: el mismo estilo negro en cada pieza.",
              "Un bolso de eco cuero para llevar todo junto.",
              "Listo para regalar, con envío a todo el país."
            ]
          }
        },
        "porque": {
          "etiqueta": "Qué trae",
          "titulo": "Seis piezas, un solo equipo",
          "bajada": "Pensado para matear donde quieras.",
          "items": [
            {
              "titulo": "Bolso matero",
              "texto": "Eco cuero negro con costura blanca, solapa con remaches y correa de tela. 33 × 24 × 11 cm."
            },
            {
              "titulo": "Termo de 1 litro",
              "texto": "Negro mate, con manija, tapa de acero y pico cebador."
            },
            {
              "titulo": "Mate imperial",
              "texto": "De calabaza, forrado en cuero, con pie y virola cincelada."
            },
            {
              "titulo": "Bombilla",
              "texto": "De alpaca cincelada, tamaño mediano, con cuchara para que no se tape."
            },
            {
              "titulo": "Yerbera y azucarera",
              "texto": "Forradas en eco cuero, con tapa dosificadora."
            }
          ]
        },
        "dorado": "#c9a227",
        "galeria": {
          "etiqueta": "Miralo de cerca",
          "titulo": "Cada pieza, en detalle",
          "bajada": "Tocá para ver cada parte del equipo.",
          "items": [
            {
              "tab": "Todo",
              "titulo": "El equipo completo",
              "texto": "Bolso, termo, mate, bombilla, yerbera y azucarera, en el mismo estilo negro."
            },
            {
              "tab": "Bolso",
              "titulo": "Bolso matero",
              "texto": "Eco cuero negro con costura blanca y correa de tela. 33 × 24 × 11 cm."
            },
            {
              "tab": "Termo",
              "titulo": "Termo con manija",
              "texto": "Negro mate, con tapa de acero."
            },
            {
              "tab": "Pico",
              "titulo": "Pico cebador",
              "texto": "Sacás la tapa y cebás directo, sin derramar."
            },
            {
              "tab": "Mate",
              "titulo": "Mate imperial",
              "texto": "Forrado en cuero, con pie y virola cincelada (el dibujo puede variar levemente)."
            },
            {
              "tab": "Bombilla",
              "titulo": "Bombilla",
              "texto": "De alpaca cincelada, tamaño mediano, con cuchara para que no se tape."
            },
            {
              "tab": "Latas",
              "titulo": "Yerbera y azucarera",
              "texto": "Forradas en eco cuero, con tapa dosificadora."
            }
          ]
        },
        "oferta": {
          "etiqueta": "Último paso",
          "titulo": "Tu próxima ronda empieza acá",
          "boton": "Agregar al carrito",
          "garantias": [
            "Envíos a todo el país",
            "Compra protegida",
            "10 días para arrepentirte"
          ]
        },
        "envios": "Envíos a todo el país"
      },
      "comparativa": {
        "etiqueta": "Comparativa",
        "titulo": "Este combo vs. armarlo por separado",
        "bajada": "Lo mismo, sin vueltas.",
        "marca": "Este combo",
        "otro": "Por separado",
        "filas": [
          "Todo combina en el mismo estilo",
          "Bolso de eco cuero para llevarlo",
          "Listo para regalar",
          "Un solo pedido, una sola entrega"
        ]
      },
      "faq": [
        {
          "p": "¿Cuánto sale el envío?",
          "r": "Enviamos a todo el país por Correo Argentino. El costo se calcula en el carrito con tu código postal."
        },
        {
          "p": "¿Cuánto tarda en llegar?",
          "r": "Llega en 5 a 6 días hábiles."
        },
        {
          "p": "¿Trae yerba?",
          "r": "No, el combo no incluye yerba. Trae bolso, termo, mate, bombilla, yerbera y azucarera."
        },
        {
          "p": "¿Hay que curar el mate?",
          "r": "Sí, por dentro es de calabaza natural. Llenalo con yerba usada y agua caliente (no hirviendo) sin pasar la virola, dejalo 24 horas, raspá suave el interior con una cuchara y repetilo 2 o 3 días."
        },
        {
          "p": "¿El mate es igual al de la foto?",
          "r": "Es artesanal: no hay dos iguales y las guardas de la virola pueden variar según disponibilidad."
        },
        {
          "p": "¿Cómo puedo pagar?",
          "r": "Con tarjeta, Mercado Pago o transferencia con 10% de descuento."
        },
        {
          "p": "¿Sirve para regalar?",
          "r": "Sí: llega en su bolso, listo para usar. Para Navidad, cumpleaños, Día del Padre o egresados."
        }
      ],
      "inicioAProducto": "/productos/equipo-matero-completo/",
      "css": ":root{--main-background:#fbf6ec!important;--main-foreground:#2a1c10!important;--accent-color:#2f5122!important;--button-background:#2f5122!important;--button-foreground:#fbf6ec!important;--label-background:#7a4d2b!important;--label-foreground:#fbf6ec!important;--label-shipping-background:#2f5122!important;--label-shipping-foreground:#fbf6ec!important;--stock-color:#2f5122!important;--header-background:#fbf6ec!important;--header-foreground:#2f5122!important;--header-badge-background:#7a4d2b!important;--header-badge-foreground:#fbf6ec!important;--header-search-btn-background:#2f5122!important;--header-search-btn-foreground:#fbf6ec!important;--header-desktop-utilities-background:#7a4d2b!important;--header-desktop-utilities-foreground:#fbf6ec!important;--header-desktop-nav-background:#2f5122!important;--header-desktop-nav-foreground:#fbf6ec!important;--header-featured-link-foreground:#7a4d2b!important;--primary-adbar-background:#2f5122!important;--primary-adbar-foreground:#fbf6ec!important;--secondary-adbar-background:#fbf6ec!important;--secondary-adbar-foreground:#2f5122!important;--footer-background:#1b3112!important;--footer-foreground:#f1e4c8!important;--banner-services-background:#2f5122!important;--banner-services-foreground:#fbf6ec!important;--institutional-background:#1b3112!important;--institutional-foreground:#f1e4c8!important;--newsletter-background:#7a4d2b!important;--newsletter-foreground:#fbf6ec!important;--label-shipping-background-80:#2f5122CC!important;--footer-foreground-opacity-40:#f1e4c866!important;--footer-foreground-opacity-60:#f1e4c899!important;--header-foreground-opacity-10:#2f51221A!important;--header-foreground-opacity-20:#2f512233!important;--header-foreground-opacity-30:#2f51224D!important;--header-foreground-opacity-50:#2f512280!important;--main-foreground-opacity-03:#2a1c1008!important;--main-foreground-opacity-05:#2a1c100D!important;--main-foreground-opacity-10:#2a1c101A!important;--main-foreground-opacity-20:#2a1c1033!important;--main-foreground-opacity-30:#2a1c104D!important;--main-foreground-opacity-40:#2a1c1066!important;--main-foreground-opacity-50:#2a1c1080!important;--main-foreground-opacity-60:#2a1c1099!important}a{color:#2f5122}.text-accent,.btn-link{color:#2f5122!important}body{background:#fbf6ec!important}footer,footer .container-fluid,.js-footer,.footer{background:#1b3112!important;color:#f1e4c8!important}footer a,footer h4,footer .h6{color:#f1e4c8!important}",
      "festivo": {
        "desde": "2026-11-28T00:00:00-03:00",
        "hasta": "2026-12-25T23:59:59-03:00",
        "fecha": "2026-12-24T00:00:00-03:00",
        "nieve": true,
        "guirnalda": true,
        "sello": "Regalo ideal para Navidad",
        "seccion": {
          "etiqueta": "Navidad 2026",
          "titulo": "Este año, regalá un equipo matero",
          "texto": "Un regalo que se usa todos los días y que se comparte en cada ronda. Llega en su bolso, listo para usar.",
          "boton": "Quiero regalarlo",
          "cuentaTexto": "Faltan para Nochebuena"
        }
      }
    }
  },
  "perfumez": {
    nombre: "Saffrah (Lorenzo)",
    activo: true,
    // Paga por transferencia al alias nevux.ar ($69.900 por mes). Pagó $70.000 el 19/12/2026 → pagadoHasta 19/01
    cobro: { tipo: "transferencia", alias: "nevux.ar", precio: 69900, pagadoHasta: "2027-01-19", gracia: 3 },
    // Tienda nueva: Saffrah (la vieja perfumes405 se dio de baja el 14/12)
    dominios: ["saffrah.mitiendanube.com", "perfumes405.mitiendanube.com"],
    motor: "https://nevux.ar/clientes/perfumez/nevux.js",
    plan: "premium",
    config: {
      // Cierre del pie con la marca grande
      "marcaPie": { "nombre": "SAFFRAH", "texto": "Perfumes árabes · Envíos a todo el país" },
      // Intro a pantalla completa en la home: un mundo por perfume
      "intro": {
        "marca": "Saffrah",
        "ocultar": ["[data-store=\"home-slider\"]", "[data-store=\"home-welcome-message\"]"],
        "duracion": 5600,
        "perfumes": [
          {
            "url": "/productos/lattafa-khamrah-qahwa-100ml/",
            "nombre": "Khamrah Qahwa",
            "corto": "Khamrah Qahwa",
            "marca": "Lattafa",
            "genero": "Unisex",
            "linea": "Café, canela y vainilla",
            "notas": {
              "salida": [
                "Canela",
                "Cardamomo",
                "Jengibre"
              ],
              "corazon": [
                "Praliné",
                "Frutas confitadas",
                "Flores blancas"
              ],
              "fondo": [
                "Vainilla",
                "Café",
                "Haba tonka",
                "Benjuí",
                "Almizcle"
              ]
            },
            "color": "#2a1408",
            "color2": "#7a4316",
            "acento": "#e6b872",
            "frasco": "https://nevux.ar/clientes/saffrah/khamrah-qahwa.webp",
            "fondo": "https://nevux.ar/clientes/saffrah/fondo-khamrah-qahwa.webp",
            "fondoMovil": "https://nevux.ar/clientes/saffrah/fondo-khamrah-qahwa-m.webp"
          },
          {
            "url": "/productos/armaf-odyssey-pink-pop-100ml/",
            "nombre": "Odyssey Pink Pop",
            "corto": "Pink Pop",
            "marca": "Armaf",
            "genero": "Mujer",
            "linea": "Frutilla, durazno y vainilla",
            "notas": {
              "salida": [
                "Durazno",
                "Frutilla",
                "Mandarina",
                "Manzana",
                "Ananá",
                "Frambuesa"
              ],
              "corazon": [
                "Azahar",
                "Magnolia",
                "Jazmín",
                "Rosa",
                "Coco",
                "Ámbar"
              ],
              "fondo": [
                "Almizcle",
                "Sándalo",
                "Ámbar",
                "Vainilla"
              ]
            },
            "color": "#4a0f2c",
            "color2": "#c2347a",
            "acento": "#ffb8d6",
            "frasco": "https://nevux.ar/clientes/saffrah/odyssey-pink-pop.webp",
            "fondo": "https://nevux.ar/clientes/saffrah/fondo-odyssey-pink-pop.webp",
            "fondoMovil": "https://nevux.ar/clientes/saffrah/fondo-odyssey-pink-pop-m.webp"
          },
          {
            "url": "/productos/armaf-odyssey-spectra-100ml/",
            "nombre": "Odyssey Spectra",
            "corto": "Spectra",
            "marca": "Armaf",
            "genero": "Unisex",
            "linea": "Canela, lavanda y tabaco",
            "notas": {
              "salida": [
                "Canela",
                "Manzana",
                "Bergamota"
              ],
              "corazon": [
                "Lavanda",
                "Canela",
                "Azahar",
                "Lirio del valle"
              ],
              "fondo": [
                "Vainilla",
                "Ámbar",
                "Tabaco",
                "Haba tonka",
                "Pachulí"
              ]
            },
            "color": "#1b1033",
            "color2": "#6a2d6e",
            "acento": "#f2b45c",
            "frasco": "https://nevux.ar/clientes/saffrah/odyssey-spectra.webp",
            "fondo": "https://nevux.ar/clientes/saffrah/fondo-odyssey-spectra.webp",
            "fondoMovil": "https://nevux.ar/clientes/saffrah/fondo-odyssey-spectra-m.webp"
          },
          {
            "url": "/productos/armaf-odyssey-mandarin-sky-100ml/",
            "nombre": "Odyssey Mandarin Sky",
            "corto": "Mandarin Sky",
            "marca": "Armaf",
            "genero": "Hombre",
            "linea": "Mandarina, caramelo y haba tonka",
            "notas": {
              "salida": [
                "Mandarina",
                "Naranja",
                "Azafrán",
                "Salvia"
              ],
              "corazon": [
                "Caramelo",
                "Haba tonka",
                "Caléndula"
              ],
              "fondo": [
                "Ambroxan",
                "Cedro",
                "Vetiver"
              ]
            },
            "color": "#3a1606",
            "color2": "#d0621b",
            "acento": "#ffbd7a",
            "frasco": "https://nevux.ar/clientes/saffrah/odyssey-mandarin-sky.webp",
            "fondo": "https://nevux.ar/clientes/saffrah/fondo-odyssey-mandarin-sky.webp",
            "fondoMovil": "https://nevux.ar/clientes/saffrah/fondo-odyssey-mandarin-sky-m.webp"
          },
          {
            "url": "/productos/armaf-club-de-nuit-untold-100ml/",
            "nombre": "Club de Nuit Untold",
            "corto": "Untold",
            "marca": "Armaf",
            "genero": "Unisex",
            "linea": "Azafrán, jazmín y ámbar gris",
            "notas": {
              "salida": [
                "Azafrán",
                "Jazmín"
              ],
              "corazon": [
                "Amberwood",
                "Ámbar gris"
              ],
              "fondo": [
                "Resina de abeto",
                "Cedro"
              ]
            },
            "color": "#2b0f2a",
            "color2": "#a0326e",
            "acento": "#f4c27a",
            "frasco": "https://nevux.ar/clientes/saffrah/club-de-nuit-untold.webp",
            "fondo": "https://nevux.ar/clientes/saffrah/fondo-club-de-nuit-untold.webp",
            "fondoMovil": "https://nevux.ar/clientes/saffrah/fondo-club-de-nuit-untold-m.webp"
          },
          {
            "url": "/productos/afnan-9pm-rebel-100ml/",
            "nombre": "9PM Rebel",
            "corto": "9PM Rebel",
            "marca": "Afnan",
            "genero": "Unisex",
            "linea": "Ananá, manzana verde y caramelo",
            "notas": {
              "salida": [
                "Ananá",
                "Manzana verde",
                "Mandarina"
              ],
              "corazon": [
                "Musgo de roble",
                "Cedro",
                "Vainilla"
              ],
              "fondo": [
                "Madera seca",
                "Ámbar gris",
                "Caramelo",
                "Almizcle"
              ]
            },
            "color": "#1d0a0c",
            "color2": "#7a1c22",
            "acento": "#f0b4a4",
            "frasco": "https://nevux.ar/clientes/saffrah/9pm-rebel.webp",
            "fondo": "https://nevux.ar/clientes/saffrah/fondo-9pm-rebel.webp",
            "fondoMovil": "https://nevux.ar/clientes/saffrah/fondo-9pm-rebel-m.webp"
          },
          {
            "url": "/productos/armaf-club-de-nuit-urban-man-elixir-100ml/",
            "nombre": "Club de Nuit Urban Man Elixir",
            "corto": "Urban Man Elixir",
            "marca": "Armaf",
            "genero": "Hombre",
            "linea": "Bergamota, lavanda y cedro",
            "notas": {
              "salida": [
                "Bergamota",
                "Pimienta rosa",
                "Azahar",
                "Jazmín"
              ],
              "corazon": [
                "Lavanda",
                "Elemí",
                "Geranio",
                "Vetiver",
                "Azafrán",
                "Caléndula"
              ],
              "fondo": [
                "Ambroxan",
                "Ámbar",
                "Cedro",
                "Pachulí",
                "Láudano"
              ]
            },
            "color": "#0e1216",
            "color2": "#34424e",
            "acento": "#cfd8e0",
            "frasco": "https://nevux.ar/clientes/saffrah/club-de-nuit-urban-man-elixir.webp",
            "fondo": "https://nevux.ar/clientes/saffrah/fondo-club-de-nuit-urban-man-elixir.webp",
            "fondoMovil": "https://nevux.ar/clientes/saffrah/fondo-club-de-nuit-urban-man-elixir-m.webp"
          },
          {
            "url": "/productos/lattafa-badee-al-oud-sublime-100ml/",
            "nombre": "Badee Al Oud Sublime",
            "corto": "Badee Al Oud Sublime",
            "marca": "Lattafa",
            "genero": "Unisex",
            "linea": "Manzana, ciruela y vainilla",
            "notas": {
              "salida": [
                "Manzana",
                "Lichi",
                "Rosa"
              ],
              "corazon": [
                "Ciruela",
                "Jazmín"
              ],
              "fondo": [
                "Musgo",
                "Vainilla",
                "Pachulí"
              ]
            },
            "color": "#2a0b0b",
            "color2": "#7c1d1d",
            "acento": "#e6c08a",
            "frasco": "https://nevux.ar/clientes/saffrah/badee-al-oud-sublime.webp",
            "fondo": "https://nevux.ar/clientes/saffrah/fondo-badee-al-oud-sublime.webp",
            "fondoMovil": "https://nevux.ar/clientes/saffrah/fondo-badee-al-oud-sublime-m.webp"
          }
        ]
      },
      "color": "#d4a84f",
      "marca": {
        "oscuro": "#0a0907",
      "noche": "#0a0907"
      },
      "premium": {
        "titulos": "Oswald",
        "texto": "Inter",
        "animar": true,
        "tema": "wess"
      },
      "whatsapp": "5493492324502",
      "cabecera": {
        "nombre": "SAFFRAH",
        "tamano": 58,
        "vuelta": 7
      },
      "pie": {
        "titulo": "Saffrah",
        "texto": "Perfumes árabes de 100 ml",
        "instagram": "https://www.instagram.com/perfumez_2026/",
        "newsletter": "Registrate y enterate primero de los nuevos ingresos."
      },
      "credito": {
        "texto": "Tienda diseñada por",
        "marca": "@nevux.app",
        "url": "https://www.instagram.com/nevux.app/"
      },
      "estiloFicha": "wess",
      "envio": {
        "corte": 14,
        "dias": [
          1,
          2,
          3,
          4,
          5
        ],
        "min": 3,
        "max": 6,
        "zona": "a todo el país"
      },
      "precios": true,
      "tarjetas": {
        "estilo": "wess"
      },
      "packs": [],
      // Sin compras inventadas: solo stock bajo o descuentos reales
      "ventas": {
        "estilo": "chico",
        "modo": "real"
      },
      "efecto3d": true,
      "carrito": {
        "estilo": "hogar",
        "acento": "#d4a84f",
        "marcador": "S",
        "sugeridos": true,
        "sugeridosTitulo": "Sumá otra fragancia"
      },
      "anuncios": [
        "✨ Perfumes árabes de 100 ml · Armaf, Afnan y Lattafa",
        "🚚 Envíos a todo el país por Correo Argentino",
        "💬 Te asesoramos por WhatsApp"
      ],
      "cinta": [
        "Perfumes árabes",
        "Frascos de 100 ml",
        "Envíos a todo el país",
        "Armaf · Afnan · Lattafa",
        "Te asesoramos"
      ],
      "ocultar": [
        "[data-store=\"home-products-featured\"]",
        "[data-store=\"home-banner-news\"]",
        "[data-store=\"home-product-main\"]",
        "[data-store=\"home-banner-categories\"]",
        "[data-store=\"home-products-sale\"]",
        "[data-store=\"home-banner-promotional\"]",
        "[data-store=\"home-products-new\"]",
        "[data-store=\"banner-services\"]",
        "[data-store=\"home-categories-featured\"]",
        "[data-store=\"home-testimonials\"]",
        "[data-store=\"home-newsletter\"]"
      ],
      "incluye": {
        "titulo": "Qué incluye tu perfume",
        "items": [
          {
            "icono": "🧴",
            "titulo": "Frasco de 100 ml",
            "texto": "Eau de parfum."
          },
          {
            "icono": "📦",
            "titulo": "En su caja",
            "texto": "Como sale de la marca."
          },
          {
            "icono": "🚚",
            "titulo": "Envío protegido",
            "texto": "Por Correo Argentino."
          },
          {
            "icono": "💬",
            "titulo": "Asesoramiento",
            "texto": "Antes y después de comprar."
          }
        ]
      },
      "regalo": {
        "titulo": "¿Es para regalar?",
        "texto": "Avisanos por WhatsApp y te ayudamos a elegir la fragancia ideal."
      },
      "comparativa": {
        "titulo": "Saffrah vs. comprar en cualquier lado",
        "marca": "Saffrah",
        "otro": "Otros",
        "filas": [
          "Marcas árabes con línea propia",
          "Frasco y caja de la marca",
          "Fragancias de larga duración",
          "Asesoramiento por WhatsApp",
          "Envío protegido a todo el país"
        ]
      },
      "faq": [
        {
          "p": "¿Qué marcas tienen?",
          "r": "Armaf, Afnan y Lattafa, tres de las marcas árabes más conocidas. Todos los frascos son de 100 ml."
        },
        {
          "p": "¿Cuánto dura en la piel?",
          "r": "Los perfumes árabes se destacan por su intensidad y su duración. Depende de cada fragancia y de tu piel: escribinos y te recomendamos."
        },
        {
          "p": "¿Hacen envíos?",
          "r": "Sí, a todo el país por Correo Argentino. El costo se calcula al finalizar la compra con tu código postal."
        },
        {
          "p": "¿Puedo probarlo antes?",
          "r": "Si nos vemos en persona, tenemos decants para que pruebes cada fragancia antes de llevarte el frasco."
        }
      ],
      "ficha": {
        "pill": "Perfume árabe",
        "regaloLinea": "Llega en su caja, listo para estrenar o para regalar.",
        "calidad": "Selección Saffrah",
        "whatsappTexto": "¿No sabés si es para vos?",
        "confianza": [
          {
            "icono": "original",
            "titulo": "Marca árabe",
            "texto": "Armaf, Afnan y Lattafa"
          },
          {
            "icono": "envio",
            "titulo": "Envío protegido",
            "texto": "Por Correo Argentino a todo el país"
          },
          {
            "icono": "garantia",
            "titulo": "Compra segura",
            "texto": "Te acompañamos antes y después"
          }
        ],
        "detallesEtiqueta": "Saffrah",
        "detallesTitulo": "Miralo de cerca",
        "detalles": [
          {
            "etiqueta": "Frasco",
            "titulo": "Tal cual llega",
            "texto": "Fotos del frasco original"
          },
          {
            "etiqueta": "Notas",
            "titulo": "Salida, corazón y fondo",
            "texto": "Su pirámide olfativa"
          },
          {
            "etiqueta": "Ficha",
            "titulo": "Para quién y cuándo",
            "texto": "Estilo y ocasión ideal"
          },
          {
            "etiqueta": "Presentación",
            "titulo": "100 ml",
            "texto": "Eau de parfum"
          }
        ],
        "historia": {
          "etiqueta": "Saffrah · Perfumes árabes",
          "titulo": "La fragancia que",
          "destacado": "no pasa desapercibida",
          "texto": "Perfumes intensos, de los que dejan estela y duran en la piel. Te lo mandamos listo para estrenar.",
          "puntos": [
            "Frasco de 100 ml, en su caja",
            "Te asesoramos por WhatsApp",
            "Envío protegido a todo el país",
            "Listo para regalar"
          ],
          "boton": "Lo quiero"
        },
        "cerca": {
          "etiqueta": "Cómo es",
          "titulo": "Una fragancia en tres tiempos",
          "items": [
            {
              "titulo": "Salida",
              "texto": "Lo primero que sentís al aplicarlo."
            },
            {
              "titulo": "Corazón",
              "texto": "Aparece a los minutos y define su carácter."
            },
            {
              "titulo": "Fondo",
              "texto": "Lo que queda en tu piel durante horas."
            },
            {
              "titulo": "Estela",
              "texto": "Lo que perciben los demás cuando pasás."
            }
          ]
        },
        "regalo": {
          "etiqueta": "Para regalar",
          "titulo": "Viene listo para regalar",
          "card": "En su caja",
          "texto": "Llega en la caja original de la marca. Si es para vos, lo estrenás; si es para alguien más, no tenés que envolver nada."
        },
        "tranquilo": {
          "etiqueta": "Comprá tranquilo",
          "titulo": "Saffrah",
          "items": [
            {
              "titulo": "Marcas árabes",
              "texto": "Armaf, Afnan y Lattafa."
            },
            {
              "titulo": "Envío protegido",
              "texto": "Por Correo Argentino."
            },
            {
              "titulo": "Atención personal",
              "texto": "Te asesoramos por WhatsApp."
            },
            {
              "titulo": "Listo para regalar",
              "texto": "En su caja original."
            },
            {
              "titulo": "Te ayudamos a elegir",
              "texto": "Según lo que te gusta."
            },
            {
              "titulo": "Pago seguro",
              "texto": "Con los medios de la tienda."
            }
          ]
        },
        "faqTitulo": "Lo que nos preguntan",
        "cta": {
          "etiqueta": "Saffrah",
          "titulo": "Elegí el tuyo",
          "boton": "Comprar ahora"
        },
        "similaresTitulo": "También te puede gustar",
        "similaresPill": "Perfume árabe",
        "similaresCantidad": 8
      },
      "home": {
        "portada": {
          "marca": "Saffrah",
          "franja": "Perfumes árabes · Envíos a todo el país",
          "reloj": false,
          "etiqueta": "Armaf · Afnan · Lattafa",
          "titulo": "Perfumes",
          "titulo2": "árabes",
          "texto": "Fragancias intensas de 100 ml, de las que se notan. Elegí la tuya y te la mandamos a todo el país.",
          "boton": "Ver perfumes",
          "url": "#nvx-grilla",
          "foto": "https://nevux.ar/clientes/perfumez/portada-frascos.webp",
          "reemplazarBanner": true
        },
        "beneficios": [
          {
            "icono": "original",
            "titulo": "Marcas árabes",
            "texto": "Armaf, Afnan y Lattafa, con su frasco y su caja."
          },
          {
            "icono": "envio",
            "titulo": "Envío a todo el país",
            "texto": "Por Correo Argentino, con seguimiento."
          },
          {
            "icono": "cuotas",
            "titulo": "Pagá como quieras",
            "texto": "Con los medios de pago de la tienda."
          },
          {
            "icono": "regalo",
            "titulo": "Listos para regalar",
            "texto": "En su caja original."
          }
        ],
        "vitrinas": [
          {
            "estilo": "wess",
            "etiqueta": "Selección Saffrah",
            "titulo": "Más vendidos",
            "pill": "Perfume árabe",
            "url": "/productos/",
            "boton": "Ver todos los perfumes"
          }
        ],
        "grilla": [
          {
            "titulo": "Últimos ingresos",
            "url": "/productos/",
            "cantidad": 8,
            "pill": "100 ml",
            "quedan": 2,
            "boton": "Ver todos los perfumes"
          }
        ],
        "puntos": {
          "estilo": "wess",
          "titulo": "Un perfume en tres tiempos.",
          "url": "/productos/lattafa-khamrah-qahwa-100ml/",
          "boton": "Ver el Khamrah Qahwa",
          "foto": "https://nevux.ar/clientes/perfumez/p-khamrah-qahwa.jpg",
          "items": [
            {
              "titulo": "Salida",
              "texto": "Canela, cardamomo y jengibre.",
              "x": 42,
              "y": 30
            },
            {
              "titulo": "Corazón",
              "texto": "Praliné, frutas confitadas y flores blancas.",
              "x": 58,
              "y": 50
            },
            {
              "titulo": "Fondo",
              "texto": "Café, vainilla, haba tonka y almizcle.",
              "x": 45,
              "y": 72
            },
            {
              "titulo": "Frasco",
              "texto": "Vidrio tallado de 100 ml.",
              "x": 66,
              "y": 28
            }
          ]
        },
        "colgado": {
          "etiqueta": "Saffrah · Stock limitado",
          "titulo": "Quedan",
          "titulo2": "pocas unidades.",
          "url": "/productos/",
          "boton": "Ver perfumes"
        },
        "porQue": {
          "etiqueta": "Confianza premium",
          "titulo": "Fragancias árabes, entregadas en todo el país.",
          "items": [
            {
              "destacado": "Marcas",
              "titulo": "Árabes reales",
              "texto": "Armaf, Afnan y Lattafa, con su caja.",
              "pie": "Selección Saffrah"
            },
            {
              "destacado": "100 ml",
              "titulo": "Eau de parfum",
              "texto": "Fragancias intensas y duraderas.",
              "pie": "Larga duración"
            },
            {
              "destacado": "Envío",
              "titulo": "A todo el país",
              "texto": "Por Correo Argentino, con seguimiento.",
              "pie": "Envío protegido"
            },
            {
              "destacado": "Asesoramiento",
              "titulo": "Por WhatsApp",
              "texto": "Te ayudamos a elegir según lo que te gusta.",
              "pie": "Atención personal"
            }
          ]
        },
        "faqTitulo": "Resolvé tus dudas",
        "faqLink": {
          "texto": "Quiero asesoramiento por WhatsApp",
          "url": "https://wa.me/5493492324502?text=Hola!%20Quiero%20que%20me%20asesores%20para%20elegir%20un%20perfume"
        },
        "faq": [
          {
            "p": "¿Qué marcas tienen?",
            "r": "Armaf, Afnan y Lattafa, tres de las marcas árabes más conocidas. Todos los frascos son de 100 ml."
          },
          {
            "p": "¿Qué diferencia hay entre perfumes árabes y de diseñador?",
            "r": "Los árabes se destacan por su intensidad, su duración y su relación precio-calidad. Los de diseñador son las marcas internacionales más conocidas."
          },
          {
            "p": "¿Qué perfume me recomiendan para recibir cumplidos?",
            "r": "Escribinos y te recomendamos fragancias con buena proyección y duración, según si es para salir, trabajar o todos los días."
          },
          {
            "p": "¿Mi perfume llega seguro?",
            "r": "Sí. Preparamos cada fragancia para que viaje protegida y llegue en perfectas condiciones."
          },
          {
            "p": "¿Cuánto tarda en llegar?",
            "r": "Depende de tu ciudad. Una vez despachado, te pasamos el seguimiento de Correo Argentino."
          },
          {
            "p": "¿Puedo probarlos antes?",
            "r": "Sí. Si nos vemos en persona, tenemos decants de cada fragancia para que la pruebes."
          }
        ],
        "cierre": {
          "etiqueta": "Saffrah",
          "titulo": "Encontrá tu fragancia",
          "texto": "Perfumes árabes de 100 ml con envío a todo el país.",
          "boton": "Ver todos los perfumes",
          "url": "/productos/"
        },
        "categorias": [
          {
            "nombre": "Hombre",
            "url": "/hombre/",
            "foto": "https://nevux.ar/clientes/perfumez/cat-hombre.jpg",
            "texto": "Intensos y elegantes"
          },
          {
            "nombre": "Mujer",
            "url": "/mujer/",
            "foto": "https://nevux.ar/clientes/perfumez/cat-mujer.jpg",
            "texto": "Dulces y sofisticados"
          },
          {
            "nombre": "Unisex",
            "url": "/unisex/",
            "foto": "https://nevux.ar/clientes/perfumez/cat-unisex.jpg",
            "texto": "Para compartir"
          }
        ],
        "categoriasEtiqueta": "Elegí por estilo",
        "categoriasTitulo": "Encontrá tu próxima fragancia",
        "categoriasEstilo": "tarjetas",
        "categoriasArriba": true
      }
    }
  },
  "valmont": {
    nombre: "Valmont Relojes (Wess)",
    // 20/12: vuelve su diseño estilo Wess (reloj gigante con segundero, relojes dibujados, vitrina colgante). Había quedado otro estilo
    activo: true,
    // Miguel: Mercado Pago cubre hasta el 12/12. Desde ahí paga por transferencia al alias nevux.ar. Pagó el 14/12/2026 → hasta 14/01
    cobro: { tipo: "transferencia", alias: "nevux.ar", precio: 69900, pagadoHasta: "2027-01-14", gracia: 3 },
    dominios: ["valmontrelojes.mitiendanube.com", "valmontrelojes.com.ar"],
    plan: "premium",
    // Motor propio: el general + intro por estilos con relojes dibujados que marcan la hora, firma VALMONT al final y efectos de movimiento
    motor: "https://nevux.ar/clientes/valmont/nevux.js",
    config: {
      color: '#c9a961',
      marca: { oscuro: '#0c0b0a' },
      // 20/12: intro por ESTILO (sin marcas). Cuando Miguel cargue los relojes originales, se pasa a una por modelo, como la de Saffrah
      introRelojes: {
        etiqueta: 'Valmont & Co. · Estilos',
        titulo: 'Elegí tu estilo',
        duracion: 6200,
        estilos: [
          { tipo: 'deportivo', nombre: 'Deportivos', corto: 'Deportivo', sub: 'Para todo uso', linea: 'Resistentes y livianos, para el día a día, el entrenamiento y el aire libre.', datos: [['Uso', 'Diario'], ['Caja', 'Robusta'], ['Malla', 'Resina']], url: '/productos/valmontco-com/', boton: 'Ver el G-Shock', precio: true, color: '#0f1612', color2: '#24402f', acento: '#8fd6a6' },
          { tipo: 'buceo', nombre: 'De buceo', corto: 'Buceo', sub: 'Bisel giratorio', linea: 'Bisel giratorio, índices bien visibles y una presencia que se nota en la muñeca.', datos: [['Bisel', 'Giratorio'], ['Esfera', 'Azul o negra'], ['Malla', 'Acero']], url: '/productos/', boton: 'Ver relojes', color: '#06101f', color2: '#163a66', acento: '#7fb6ff' },
          { tipo: 'crono', nombre: 'Cronógrafos', corto: 'Crono', sub: 'Subesferas', linea: 'Subesferas, pulsadores y escala en el bisel. El reloj con más detalle para mirar.', datos: [['Funciones', 'Cronógrafo'], ['Esfera', 'Subesferas'], ['Malla', 'Acero']], url: '/productos/', boton: 'Ver relojes', color: '#101012', color2: '#3a3b40', acento: '#e9e4d8' },
          { tipo: 'clasico', nombre: 'Clásicos', corto: 'Clásico', sub: 'De vestir', linea: 'Líneas finas y tonos dorados. Para una cena, un evento o para regalar.', datos: [['Estilo', 'De vestir'], ['Tono', 'Dorado'], ['Ocasión', 'Eventos']], url: '/productos/', boton: 'Ver relojes', color: '#140f08', color2: '#4a3716', acento: '#e3c27a' }
        ]
      },
      // Firma de la marca grande al final del pie (home y productos)
      marcaPie: { nombre: 'VALMONT', texto: 'Relojería premium · Envíos a todo el país', logo: 'https://nevux.ar/clientes/valmont/logo-dorado.png' },
      efectos: { color: '#c9a961' },
      premium: { titulos: 'Oswald', texto: 'Inter', animar: true, tema: 'wess' },
      // Ficha estilo Wess pasada a relojes (ver docs/valmont.md). Envíos: valores provisorios hasta confirmar con el cliente.
      // WhatsApp del cliente (+54 2954 688637), con el 9 que pide WhatsApp para celulares de Argentina
      whatsapp: '5492954688637',
      // Secciones de Morelia que no van (el newsletter gris de la home; el del pie queda como franja dorada)
      ocultar: ['[data-store="home-newsletter"]'],
      // Cabecera negra con la V en 3D girando (como el logo animado de Wess) en lugar del nombre de texto
      cabecera: { inicial: 'V', nombre: 'VALMONT' },
      pie: { logo: 'https://nevux.ar/clientes/valmont/logo-dorado.png', titulo: 'Valmont & Co.', texto: 'Relojería premium', instagram: 'https://www.instagram.com/valmont.relojes/', newsletter: 'Registrate y recibí nuestras novedades.' },
      // Videos por producto (en "Miralo de cerca" de la ficha). Solo el G-Shock (23/11: fuera los videos de réplicas)
      porProducto: {
        '/productos/valmontco-com/': {
          fichaVideos: [{ mp4: 'https://nevux.ar/clientes/valmont/video-gshock-gst-b400.mp4', poster: 'https://nevux.ar/clientes/valmont/video-gshock-gst-b400.jpg' }]
        }
      },
      estiloFicha: 'wess',
      envio: { corte: 14, dias: [1, 2, 3, 4, 5], min: 3, max: 6, zona: 'a todo el país' },
      ficha: {
        pill: 'Premium',
        regaloLinea: 'Llega en su caja, con papeles y accesorios. Listo para regalar.',
        calidad: 'Calidad Valmont',
        whatsappTexto: '¿Dudas con el tamaño?',
        confianza: [
          { icono: 'envio', titulo: 'Envío a todo el país', texto: 'Con seguimiento desde que sale' },
          { icono: 'caja', titulo: 'Caja, papeles y accesorios', texto: 'Cada reloj llega completo' },
          { icono: 'garantia', titulo: 'Compra protegida', texto: 'Te acompañamos antes y después de comprar' }
        ],
        detallesEtiqueta: 'Valmont & Co.',
        detallesTitulo: 'Miralo de cerca',
        detalles: [
          { etiqueta: 'Detalle', titulo: 'Tal cual llega', texto: 'Fotos reales del reloj' },
          { etiqueta: 'Terminación', titulo: 'Cada detalle', texto: 'Caja, esfera y malla' },
          { etiqueta: 'Presencia', titulo: 'Se nota', texto: 'De día y de noche' },
          { etiqueta: 'Presentación', titulo: 'Completo', texto: 'Con su caja y sus papeles' }
        ],
        historia: {
          etiqueta: 'Valmont & Co. · Relojería',
          titulo: 'El reloj que',
          destacado: 'va con todo',
          texto: 'Una pieza para usar todos los días y que se note en cada detalle. Te la mandamos lista para estrenar.',
          puntos: ['Llega con su caja, papeles y accesorios', 'Te ayudamos a elegir el tamaño ideal', 'Envío con seguimiento a todo el país', 'Listo para regalar, sin envolver nada'],
          boton: 'Lo quiero'
        },
        cerca: {
          etiqueta: 'De cerca',
          titulo: 'Hecho para usarlo todos los días',
          items: [
            { titulo: 'Esfera', texto: 'Índices y agujas nítidos.' },
            { titulo: 'Caja', texto: 'Terminación pareja en cada borde.' },
            { titulo: 'Malla', texto: 'Ajuste firme y cómodo.' },
            { titulo: 'Presentación', texto: 'Con su caja y sus papeles.' }
          ]
        },
        regalo: { etiqueta: 'Para regalar', titulo: 'Viene listo para regalar', card: 'Caja y papeles', texto: 'Llega en su caja con papeles y accesorios. Si es para vos, lo estrenás; si es para alguien más, no tenés que envolver nada.' },
        calce: { etiqueta: 'Calce', titulo: 'Elegí tu tamaño sin dudar', url: '/#medidor', boton: 'Medí tu muñeca' },
        tranquilo: {
          etiqueta: 'Comprá tranquilo',
          titulo: 'Valmont & Co.',
          items: [
            { titulo: 'Caja y papeles', texto: 'Cada reloj llega completo.' },
            { titulo: 'Envío protegido', texto: 'Con seguimiento a todo el país.' },
            { titulo: 'Atención personal', texto: 'Te asesoramos por WhatsApp.' },
            { titulo: 'Listo para regalar', texto: 'No tenés que envolver nada.' },
            { titulo: 'Te ayudamos a elegir', texto: 'Tamaño, estilo y uso.' },
            { titulo: 'Pago seguro', texto: 'Con los medios de pago de la tienda.' }
          ]
        },
        faqTitulo: 'Lo que nos preguntan',
        cta: { etiqueta: 'Valmont & Co.', titulo: 'Elegí el tuyo', boton: 'Comprar ahora' },
        similaresTitulo: 'Productos similares',
        similaresPill: 'Premium'
      },
      precios: true,
      tarjetas: { estilo: 'wess' },
      packs: [],
      ventas: false,
      anuncios: ['⌚ Relojería premium · Caja y papeles', '🚚 Envíos a todo el país', '🎁 Listos para regalar'],
      cinta: ['Premium', 'Caja y papeles', 'Envíos a todo el país', 'Listos para regalar'],
      incluye: {
        titulo: 'Qué incluye tu reloj',
        items: [
          { icono: '⌚', titulo: 'Reloj premium', texto: 'Nuevo, en su caja.' },
          { icono: '📦', titulo: 'Caja y papeles', texto: 'Cada reloj llega completo.' },
          { icono: '💬', titulo: 'Atención personal', texto: 'Te asesoramos por WhatsApp.' },
          { icono: '🚚', titulo: 'Envío protegido', texto: 'Con seguimiento.' }
        ]
      },
      regalo: { titulo: '¿Es para regalar?', texto: 'Avisanos por WhatsApp y lo preparamos para regalo.' },
      problemaSolucion: {
        etiqueta: 'El problema que todos conocen',
        titulo: 'Antes vs. con Valmont',
        antesTitulo: 'Comprando en cualquier lado',
        antes: ['No sabés qué te llega', 'Nadie te asesora', 'Si tenés una duda, nadie responde', 'Te llega sin caja ni papeles'],
        despuesTitulo: 'Con Valmont',
        despues: ['Relojes premium seleccionados', 'Te ayudamos a elegir', 'Atención personalizada', 'Llega en su caja con papeles']
      },
      comparativa: {
        titulo: 'Valmont vs. comprar en cualquier lado',
        marca: 'Valmont',
        otro: 'Otros',
        filas: ['Relojes premium seleccionados', 'Caja y papeles', 'Atención personalizada', 'Te ayudamos con el tamaño', 'Envío con seguimiento']
      },
      faq: [
        { p: '¿Cómo llega el reloj?', r: 'En su caja, con papeles y accesorios. Listo para usar o para regalar.' },
        { p: '¿Cuánto tarda el envío?', r: 'Enviamos a todo el país. Te pasamos el seguimiento apenas sale.' },
        { p: '¿Viene en su caja?', r: 'Sí, cada reloj llega en su caja con sus papeles.' },
        { p: '¿Cómo elijo el tamaño?', r: 'En cada reloj te dejamos el diámetro de la caja y un medidor para ver cómo te queda en la muñeca.' }
      ],
      home: {
        portada: {
          marca: 'Valmont & Co.',
          franja: 'Hora oficial',
          logo: 'https://nevux.ar/clientes/valmont/logo-dorado.png',
          etiqueta: 'Relojería premium',
          titulo: 'Valmont',
          titulo2: 'Relojería',
          texto: 'Relojes seleccionados, en su caja y listos para regalar. Envíos a todo el país.',
          boton: 'Tocá acá y mirá los relojes',
          url: '/productos/',
          reemplazarBanner: true
        },
        beneficios: [
          { icono: 'original', titulo: 'Relojes premium', texto: 'Piezas seleccionadas, con caja y papeles.' },
          { icono: 'chat', titulo: 'Asesoramiento personalizado', texto: 'Te ayudamos a elegir el reloj y el tamaño.' },
          { icono: 'envio', titulo: 'Envío a todo el país', texto: 'Con seguimiento desde que sale hasta tu casa.' }
        ],
        vitrinas: [
          { estilo: 'wess', logo: 'https://nevux.ar/clientes/valmont/logo-dorado.png', etiqueta: 'Selección Valmont', titulo: 'Más vendidos', pill: 'Premium', url: '/productos/', boton: 'Ver todos los relojes' }
        ],
        // Parte 3: grilla de productos ("Promociones limitadas" en Wess) y categorías con relojes que giran.
        // Categorías por marca: buscan en la tienda hasta que haya categorías propias. Los dibujos son relojes genéricos, sin logos.
        grilla: {
          titulo: 'Relojes destacados',
          url: '/productos/',
          cantidad: 6,
          pill: 'Premium',
          quedan: 3,
          boton: 'Ver todos los relojes',
          categorias: [
            { nombre: 'Casio', url: '/search/?q=casio', foto: 'https://nevux.ar/clientes/valmont/cat-digitales.svg' },
            { nombre: 'G-Shock', url: '/search/?q=g-shock', foto: 'https://nevux.ar/clientes/valmont/cat-deportivos.svg' },
            { nombre: 'Mistral', url: '/search/?q=mistral', foto: 'https://nevux.ar/clientes/valmont/cat-analogicos.svg' },
            { nombre: 'Tressa', url: '/search/?q=tressa', foto: 'https://nevux.ar/clientes/valmont/cat-smartwatches.svg' }
          ]
        },
        // Parte 4: foto con puntos estilo Wess ("Buscá el jean que no pase desapercibido"), con el Speedmaster recortado de la foto que pasó Rodrigo.
        puntos: {
          estilo: 'wess',
          titulo: 'Buscá el reloj que no pase desapercibido.',
          url: '/productos/omega-speedmaster-professional-anniversary-series-silver-snoopy-award-1qvrw/',
          boton: 'Ver el Speedmaster',
          foto: 'https://nevux.ar/clientes/valmont/detalle-reloj.webp',
          items: [
            { titulo: 'Esfera con detalle', texto: 'Subesferas y agujas bien terminadas.', x: 60.9, y: 51.6 },
            { titulo: 'Corona y pulsadores', texto: 'Firmes, con giro y clic precisos.', x: 68, y: 19.5 },
            { titulo: 'Bisel taquimétrico', texto: 'Escala grabada, nítida y pareja.', x: 39, y: 68.4 },
            { titulo: 'Malla de acero', texto: 'Eslabones macizos y cierre firme.', x: 80.6, y: 72.1 }
          ]
        },
        // Parte 5: medidor de reloj en pasos ("Tu talle en 20 segundos" de Wess) y "Colgado por poco tiempo"
        medidor: {
          etiqueta: 'Tu reloj en 20 segundos',
          titulo: 'Probate el reloj',
          destacado: 'sin salir de casa',
          foto: 'https://nevux.ar/clientes/valmont/detalle-reloj.webp',
          url: '/productos/',
          boton: 'Ver relojes'
        },
        colgado: { etiqueta: 'Valmont · Selección', titulo: 'Colgado por', titulo2: 'poco tiempo.', url: '/productos/', boton: 'Ver relojes' },
        porQue: {
          etiqueta: 'Valmont & Co.',
          titulo: 'Por qué Valmont',
          items: [
            { destacado: 'Premium', titulo: 'Selección cuidada', texto: 'Cada reloj está elegido pieza por pieza.', pie: 'Selección Valmont' },
            { destacado: 'Caja', titulo: 'Y papeles', texto: 'Cada reloj llega completo, listo para regalar.', pie: 'Compra segura' },
            { destacado: 'Atención', titulo: 'Personalizada', texto: 'Te ayudamos a elegir el reloj y el tamaño.', pie: 'Relojería' },
            { destacado: 'Envío', titulo: 'A todo el país', texto: 'Con seguimiento desde que sale hasta tu casa.', pie: 'Envío protegido' }
          ]
        },
        faqTitulo: 'Lo que siempre nos preguntan',
        faqLink: { texto: 'Medí tu muñeca en 20 segundos', url: '#medidor' },
        faq: [
          { p: '¿Cómo llega el reloj?', r: 'En su caja, con papeles y accesorios.' },
          { p: '¿Hacen envíos?', r: 'Sí, a todo el país, con seguimiento.' }
        ],
        cierre: { etiqueta: 'Valmont & Co.', titulo: 'Esto fue una selección', texto: 'Todos los relojes, en su caja y listos para regalar.', boton: 'Ver el catálogo completo', url: '/productos/' }
      }
    }
  },
  "power-gym": {
    nombre: "Power Gym (Leila)",
    activo: true,
    // Sitio web powergym.net.ar (no es Tiendanube: no usa el script). Paga por transferencia al alias nevux.ar, $47.900 por mes.
    // Link de pago: nevux.ar/pagar/power-gym. Primer mes cumplido el 13/12/2026. Pagó $50.000 el 14/12/2026 → hasta 14/01.
    cobro: { tipo: "transferencia", alias: "nevux.ar", precio: 47900, pagadoHasta: "2027-01-14", gracia: 3 },
    dominios: [],
    servicio: "sitio",
    config: {}
  },
  "occo": {
    nombre: "OCCO",
    activo: true,
    // Tiendanube 7815895 (occo.com.ar). Diseño propio: nevux.ar/clientes/tn/7815895.js (pegado en Sellos personalizados).
    // Prendida a mano mientras lo prueba. Cuando confirme, cargar el cobro por transferencia. Para apagarlo: activo: false.
    cobro: { tipo: "manual" },
    dominios: ["occo.com.ar", "occo4.mitiendanube.com"],
    motor: "https://nevux.ar/clientes/tn/7815895.js",
    config: {}
  },
  "galpon": {
    nombre: "Galpón Mates (Bruno)",
    activo: true,
    // Tiendanube 8675103 (galponmates2.mitiendanube.com). Diseño propio: nevux.ar/clientes/tn/8675103.js (pegado en Sellos personalizados).
    // Link de pago: nevux.ar/pagar/galpon, $75.000 por transferencia al alias nevux.ar. Pagó el primer mes el 29/12 ($75.000) → pagadoHasta 29/01
    cobro: { tipo: "transferencia", alias: "nevux.ar", precio: 75000, pagadoHasta: "2027-01-29", gracia: 3 },
    dominios: ["galponmates2.mitiendanube.com"],
    plan: "premium",
    motor: "https://nevux.ar/clientes/tn/8675103.js",
    config: {}
  }
};
