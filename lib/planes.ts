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
    precio: 69900,
    link: "https://mpago.la/2mkcebx",
    bajada: "Tu tienda como las marcas grandes de ropa: home con video, categorías que rotan, comunidad, números que suben y carrito con envío gratis. Sin apps.",
    incluye: [
      "Todo lo del plan Básico",
      "Home de marca grande: portada en video con tus productos",
      "Categorías que rotan, tira de categorías y comunidad",
      "Números que suben, reseñas y locales con mapa",
      "Carrito con barra de envío gratis",
      "Cabecera con tu logo animado y pie de página a medida",
      "Cambios y ajustes por WhatsApp sin costo extra",
    ],
  },
};

// Promo de Navidad 2026 (pedido de Rodrigo, 01/12): el Premium baja de $69.900 a $54.000 hasta Nochebuena.
// Quien se suscribe en ese plazo queda con $54.000 para siempre: su plan de Mercado Pago ("Nevux Premium · Precio Navidad")
// se crea con ese monto y no cambia. Después de "hasta", todo vuelve solo al precio de lista.
export const PROMO = {
  plan: "premium" as const,
  precio: 54000,
  hasta: "2026-12-24T23:59:59-03:00",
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

export function precioTexto(n: number) {
  return "$" + n.toLocaleString("es-AR");
}

// Plan que corresponde: el del cliente, el pedido con ?plan= o el básico
export function planDe(plan?: string, clientePlan?: string): Plan {
  const id = (clientePlan || plan) as keyof typeof PLANES;
  return PLANES[id] || PLANES.basico;
}
