// Destacadas nuevas de @nevux.app (pedido de Rodrigo, 19/12): Tiendas, Webs, Cómo funciona, Precios y Preguntas.
// Casos: los 4 que están en nevux.ar (Hogar Digital, Perfumez, Power Gym, Cherry), con sus recorridos reales.
// Las historias "video" se arman después con destacadas-2-video.py (el recorrido adentro del celular).
// Precios y respuestas: los de nevux.ar (lib/planes.ts, Inicio.tsx, SitiosWeb.tsx). Nada inventado.
// Uso: node scripts/instagram/generar.js destacadas-2 && python3 scripts/instagram/destacadas-2-video.py
const C = "../../public/casos/";
const video = (archivo, etiqueta, titulo, caso) => ({ archivo, tipo: "foto", clase: "despues", etiqueta, titulo, img: `${C}${caso}/recorrido.jpg`, video: `${C}${caso}/recorrido.mp4` });
const foto = (archivo, etiqueta, titulo, img) => ({ archivo, tipo: "foto", clase: "despues", etiqueta, titulo, img });
const faq = (archivo, pregunta, respuesta) => ({ archivo, tipo: "punto", num: "PREGUNTA FRECUENTE", titulo: pregunta, texto: respuesta });
const ctaAnalisis = (archivo) => ({
  archivo, tipo: "cta", eyebrow: "Empezá acá",
  titulo: '¿Querés tu <span class="verde">análisis gratis</span>?',
  texto: "Mandame el link de tu tienda o contame tu negocio, y te digo qué le falta para vender más.",
  boton: "Escribime por mensaje",
});

const historias = [
  // ── Tiendas ──
  { archivo: "d2-tiendas-1", tipo: "portada", eyebrow: "Tiendas reales",
    titulo: 'Así quedan las <span class="verde">Tiendanube</span> que rediseño',
    sub: "Recorridos reales, en celular. Tocá para ver →" },
  video("d2-tiendas-2", "MARCELO · HOGAR DIGITAL · TIENDANUBE", "Equipos materos", "hogar-digital"),
  foto("d2-tiendas-3", "HOGAR DIGITAL · LA FICHA", "Precio, cuotas y entrega a la vista", `${C}hogar-digital/ficha.jpg`),
  foto("d2-tiendas-4", "HOGAR DIGITAL · COMPARATIVA", "Por qué cuesta lo que cuesta", `${C}hogar-digital/comparativa.jpg`),
  video("d2-tiendas-5", "LORENZO · PERFUMEZ · TIENDANUBE", "Perfumes árabes", "perfumez"),
  { archivo: "d2-tiendas-6", tipo: "cta", eyebrow: "Tu tienda puede ser la próxima",
    titulo: '¿Querés que tu tienda <span class="verde">quede así</span>?',
    texto: "Sobre tu misma Tiendanube, sin apps y sin cambiar de plantilla. Primero te hago un análisis gratis.",
    boton: "Escribime por mensaje" },

  // ── Webs ──
  { archivo: "d2-webs-1", tipo: "portada", eyebrow: "Páginas web para negocios",
    titulo: 'Tu página propia, <span class="verde">con tu marca</span>',
    sub: "Servicios, trabajos, horarios y pedidos o turnos directo a tu WhatsApp. Tocá para ver →" },
  video("d2-webs-2", "LEILA · POWER GYM · PÁGINA WEB", "Gimnasio en Diamante", "power-gym"),
  video("d2-webs-3", "CHERRY · ROPA · PÁGINA WEB", "Catálogo y pedido por WhatsApp", "cherry"),
  { archivo: "d2-webs-4", tipo: "cta", eyebrow: "Muestra sin cargo",
    titulo: '¿La próxima es <span class="verde">la tuya</span>?',
    texto: "Te armo una muestra gratis con tu marca, tus fotos y tus videos. La ves, y si no te gusta, no pasa nada.",
    boton: "Pedime tu muestra" },

  // ── Cómo funciona ──
  { archivo: "d2-como-1", tipo: "portada", eyebrow: "Cómo trabajo",
    titulo: 'De la idea a tu página, <span class="verde">en 4 pasos</span>',
    sub: "Tiendanube o página web: el camino es el mismo. Tocá para ver →" },
  { archivo: "d2-como-2", tipo: "punto", num: "PASO A PASO",
    titulo: 'Así <span class="verde">arrancamos</span>',
    lista: ["1. Me contás tu idea por WhatsApp", "2. Te armo una muestra, sin pagar nada", "3. La ajustamos juntos hasta que te guste", "4. La publicamos y me encargo de todo, todos los meses"] },
  { archivo: "d2-como-3", tipo: "punto", num: "VOS, A VENDER",
    titulo: 'Vos <span class="verde">no tocás nada</span>',
    texto: "Yo me encargo del diseño, la publicación y el mantenimiento.",
    lista: ["Cambios por WhatsApp, incluidos", "En Tiendanube: sin apps y sin cambiar de plantilla", "Sin permanencia: la das de baja cuando quieras"] },
  ctaAnalisis("d2-como-4"),

  // ── Precios ──
  { archivo: "d2-precio-1", tipo: "punto", num: "TIENDANUBE",
    titulo: 'Tu tienda, <span class="verde">rediseñada</span>',
    lista: ["Rediseño Esencial · $49.900/mes<br><small>Ficha de producto que vende y home con confianza</small>", "Rediseño Integral · $69.900/mes<br><small>Toda la tienda: inicio, productos y carrito</small>"],
    texto: "Sin costo de creación." },
  { archivo: "d2-precio-2", tipo: "punto", num: "PÁGINAS WEB",
    titulo: 'Tu página <span class="verde">para la bio</span>',
    lista: ["Básico · $38.900/mes", "Premium · $59.900/mes"],
    texto: "Sin costo de creación. Pedidos y turnos directo a tu WhatsApp." },
  { archivo: "d2-precio-3", tipo: "punto", num: "SIN SORPRESAS",
    titulo: '¿Por qué <span class="verde">no cobro la creación</span>?',
    texto: "Porque prefiero acompañarte mes a mes. Pagás un monto mensual y tu página o tu tienda está siempre actualizada, rápida y funcionando.<br><br><b>Sin permanencia: la das de baja cuando quieras.</b>" },
  ctaAnalisis("d2-precio-4"),

  // ── Preguntas ──
  { archivo: "d2-faq-1", tipo: "portada", eyebrow: "Preguntas frecuentes",
    titulo: 'Lo que <span class="verde">más me preguntan</span>', sub: "Tocá para ver →" },
  faq("d2-faq-2", "¿Tengo que saber algo de páginas web?", "No. Vos me pasás la información y yo me encargo del diseño, la publicación y el mantenimiento."),
  faq("d2-faq-3", "¿Qué pasa si quiero cambiar algo?", "Me escribís por WhatsApp y lo cambio: precios, productos, fotos, horarios o promos. Está incluido."),
  faq("d2-faq-4", "¿Puedo cancelar cuando quiera?", "Sí. No hay permanencia: lo das de baja cuando quieras, sin multa."),
  faq("d2-faq-5", "¿Puedo tener mi propio dominio?", "Sí. Arranca con un link gratuito y, si querés, se conecta un dominio propio (tumarca.com.ar). El dominio se paga aparte, una vez por año."),
  faq("d2-faq-6", "¿Trabajás con gente de cualquier lugar?", "Sí. Trabajo con marcas y tiendas de distintas provincias: todo se hace online."),
  ctaAnalisis("d2-faq-7"),
];

module.exports = { historias };
