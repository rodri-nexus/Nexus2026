// Carrusel del sábado 5/12 (@nevux.app): ¿tienda online o página web? Para decidir según cómo vende cada negocio. Estilo navideño.
// Sin clientes (Leila todavía no dio permiso). Precios de hoy: lib/planes.ts (Tiendanube) y app/components/inicio/comun.tsx (sitios web).
// Uso: node scripts/instagram/generar.js tienda-o-web
const HASHTAGS = "#tiendanube #paginaweb #emprendedoresargentinos #tiendaonline #emprender #navidad";
const N = { navidad: true };

module.exports = [
  {
    carpeta: "22-tienda-o-web",
    nombre: "¿Tienda online o página web?",
    placas: [
      { ...N, tipo: "portada", eyebrow: "Antes de arrancar 2027 🎄",
        titulo: '¿Tienda online o <span class="oro">página web</span>?',
        sub: "Depende de cómo vendés. Deslizá y fijate cuál necesita tu negocio." },
      { ...N, tipo: "punto", num: "SI VENDÉS PRODUCTOS", titulo: 'Necesitás una <span class="oro">tienda online</span>',
        lista: ["Catálogo con carrito", "El cliente paga online", "Envíos a todo el país", "Ej.: ropa, tecnología, perfumes, deco"] },
      { ...N, tipo: "punto", num: "SI VENDÉS SERVICIOS O TURNOS", titulo: 'Necesitás una <span class="oro">página web</span>',
        lista: ["Tus servicios, precios y horarios", "Tu equipo, uno por uno", "El cliente elige y te llega el turno armado a tu WhatsApp", "Ej.: gimnasios, barberías, estética"] },
      { ...N, tipo: "punto", num: "SI VENDÉS POR INSTAGRAM Y WHATSAPP", titulo: 'Te sirve una <span class="oro">página web</span> con catálogo',
        lista: ["Tus productos con fotos y precios", "Un link prolijo para tu bio", "El pedido te llega armado a tu WhatsApp, y ahí coordinás el pago"] },
      { ...N, tipo: "punto", num: "SI YA TENÉS TIENDANUBE Y NO VENDE", titulo: 'No necesitás <span class="oro">otra tienda</span>',
        texto: "Se mejora la tuya: la ficha, el carrito y la home.<br><br><b>Sin apps y sin cambiar de plantilla.</b> Mismos productos, más ventas." },
      { ...N, tipo: "punto", num: "PRECIOS DE NEVUX", titulo: 'Por mes, <span class="oro">sin costo de creación</span>',
        lista: ["Página web Básico: $38.900", "Página web Premium: $47.900", "Tiendanube Básico: $49.900", "Tiendanube Premium: $69.900"] },
      { ...N, tipo: "cta", ultima: true, eyebrow: "¿No sabés cuál te sirve?",
        titulo: 'Te digo cuál <span class="oro">conviene</span>',
        texto: 'Contame qué vendés y cómo vendés hoy.<br><br>Comentá <span class="palabra">WEB</span> o <span class="palabra">TIENDA</span> y te escribo.' },
    ],
    caption: `🎄 ¿Tienda online o página web? Depende de cómo vendés (guardalo 📌)

🛒 Si vendés productos y querés cobrar online → tienda online (Tiendanube): catálogo, carrito, pago y envíos.

💈 Si vendés servicios o turnos → página web: tus servicios, tu equipo y horarios. El cliente elige y te llega el turno armado a tu WhatsApp.

📲 Si vendés por Instagram y WhatsApp → página web con catálogo: un link prolijo para tu bio y el pedido armado a tu WhatsApp.

🔧 Si ya tenés Tiendanube y no vende → no necesitás otra tienda: se mejora la tuya, sin apps y sin cambiar de plantilla.

💲 Precios de Nevux, por mes y sin costo de creación:
Página web Básico $38.900 · Premium $47.900
Tiendanube Básico $49.900 · Premium $69.900

¿No sabés cuál te sirve? 👇
Comentá WEB o TIENDA y te escribo.

${HASHTAGS}`,
  },
];
