// Planes de suscripción de Nevux. Cada uno tiene su plan en Mercado Pago (Planes de suscripción).
// La página nevux.ar/suscribirme usa el plan del cliente (?c=<cliente>, campo `plan` en lib/clientes.ts) o ?plan=<id>.

export type Plan = {
  nombre: string;
  // Nombre con el que está creado en Mercado Pago (no cambiarlo: identifica los planes que ya existen)
  nombreMp: string;
  precio: number;
  link: string;
  bajada: string;
  incluye: string[];
};

export const PLANES: Record<"basico" | "premium", Plan> = {
  basico: {
    nombre: "Rediseño Esencial",
    nombreMp: "Pack Landing Page Pro",
    precio: 49900,
    link: "https://mpago.la/2u5gT97",
    bajada: "Tu ficha de producto rediseñada como las de las marcas grandes, con efectos, y tu home con secciones de confianza. Sin cambiar de plantilla y sin apps.",
    incluye: [
      "Ficha Pro clara u oscura, con tus colores",
      "Precios en escalera: transferencia y cuotas reales de tu tienda",
      "Packs Llevá 2 y Llevá 3 con descuento",
      "Problema y solución, comparativa y preguntas frecuentes",
      "Efectos: secciones que entran al bajar, botón con brillo y “Agregado ✓”",
      "Home de tu tienda con secciones de confianza",
      "Cambios y ajustes por WhatsApp sin costo extra",
    ],
  },
  premium: {
    nombre: "Rediseño Integral",
    nombreMp: "Nevux Premium",
    // Desde el 19/12 (pedido de Rodrigo) el Integral queda en $54.000 fijo (antes $69.900, link viejo https://mpago.la/2mkcebx).
    // El link va a /suscribirme/integral, que busca o crea en Mercado Pago el plan a este precio.
    precio: 54000,
    link: "https://nevux.ar/suscribirme/integral",
    bajada: "Toda tu tienda rediseñada como las marcas grandes: inicio, productos y carrito pensados para vender más. Sobre tu misma plantilla, sin apps y con mantenimiento incluido.",
    incluye: [
      "Todo lo del plan Esencial",
      "Inicio de marca grande: portada con video, logo animado en 3D y tus colecciones",
      "Fotos y videos de tus productos con texto al costado, que aparecen al bajar",
      "Tarjetas de producto con precio, cuotas y logos de pago, y aviso de stock real",
      "Avisos de urgencia reales: stock bajo, descuentos y \"¿llega antes de la fecha?\"",
      "Carrito con sugeridos, barra de compra mínima o envío gratis y formas de pago",
      "Reseñas reales, tus clientes, tu equipo y tu local con mapa",
      "Página de producto armada para vender: beneficios, qué incluye, comparativa, preguntas y garantía con tu marca",
      "Modo fechas especiales: Navidad, Día de la Madre, Black Friday, con cuenta regresiva",
      "Material de Instagram en tu tienda: reels, destacadas y fotos de clientes",
      "Cambios ilimitados por WhatsApp y atención directa conmigo",
    ],
  },
};

// Plan de sitio web (clientes con servicio: "sitio" en lib/clientes.ts). Mismo texto que el Premium de nevux.ar/sitios-web (PLANES_WEB en app/components/inicio/comun.tsx)
export const SITIO_WEB: Plan = {
  nombre: "Sitio web Premium",
  nombreMp: "",
  precio: 47900,
  link: "",
  bajada: "La experiencia completa: video, tu equipo uno por uno y pedidos o turnos que te llegan armados a tu WhatsApp.",
  incluye: [
    "Portada con video de tu marca",
    "Ficha de cada persona del equipo, con sus videos y horarios",
    "Pedidos o turnos que te llegan armados a tu WhatsApp",
    "Secciones de novedades, promos y sorteos",
    "Efectos y animaciones premium",
    "Preparada para Google y ayuda con tu perfil de Google Maps",
    "Cambios cuando quieras, sin límite",
    "Velocidad, actualizaciones y copia de seguridad",
  ],
};

// Promo de Navidad 2026 (pedido de Rodrigo, 01/12): el Premium baja de $69.900 a $54.000 hasta Nochebuena.
// Quien se suscribe en ese plazo queda con $54.000 para siempre: su plan de Mercado Pago ("Nevux Premium · Precio Navidad")
// se crea con ese monto y no cambia. Después de "hasta", todo vuelve solo al precio de lista.
export const PROMO = {
  plan: "premium" as const,
  precio: 54000,
  // Terminada el 19/12: el Integral pasó a costar $54.000 de lista, ya no hay precio tachado ni cuenta regresiva.
  hasta: "2026-12-19T00:00:00-03:00",
  nombre: "Precio Navidad",
  nota: "Queda fijo para siempre si te suscribís antes de Navidad",
};
export function promoActiva(ahora = Date.now()) {
  return ahora < Date.parse(PROMO.hasta);
}
// Precio que se cobra hoy (el de la promo mientras dura)
export function precioHoy(id: "basico" | "premium", ahora = Date.now()) {
  return id === PROMO.plan && promoActiva(ahora) ? PROMO.precio : PLANES[id].precio;
}

// Promo para un cliente puntual (campo `promo: true` en lib/clientes.ts): Premium a $54.000 mientras dura la promo.
// Su plan propio de Mercado Pago se crea con ese monto, así que le queda fijo aunque después termine la promo.
export function promoCliente(c?: { plan?: string; promo?: boolean }, ahora = Date.now()) {
  return !!c?.promo && c.plan === PROMO.plan && promoActiva(ahora);
}

export function precioTexto(n: number) {
  return "$" + n.toLocaleString("es-AR");
}

// Plan que corresponde: el del cliente, el pedido con ?plan= o el básico
export function planDe(plan?: string, clientePlan?: string): Plan {
  const id = (clientePlan || plan) as keyof typeof PLANES;
  return PLANES[id] || PLANES.basico;
}
