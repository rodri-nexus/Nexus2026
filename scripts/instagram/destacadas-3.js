// Destacadas Tiendas y Webs, versión abierta (pedido de Rodrigo, 21/12): una portada que cuenta y después un trabajo por historia,
// SIN cierre, así se suman los próximos clientes al final sin que quede raro. En cada historia Rodrigo agrega en Instagram
// la mención al dueño (@) y el sticker de enlace al sitio; abajo del celular queda lugar libre para el enlace.
// Uso: node scripts/instagram/generar.js destacadas-3 && python3 scripts/instagram/destacadas-2-video.py '<json de VIDEOS abajo>'
const C = "../../public/casos/";
const trabajo = (archivo, etiqueta, titulo, caso) => ({ archivo, tipo: "foto", clase: "despues", etiqueta, titulo, img: `${C}${caso}/recorrido.jpg`, pie: "Tocá el link 👆" });

module.exports = {
  historias: [
    // ── Tiendas ──
    { archivo: "d3-tiendas-0", tipo: "portada", eyebrow: "Tiendas reales",
      titulo: 'Así quedan las <span class="verde">Tiendanube</span> que rediseño',
      sub: "Recorridos reales, en celular. En cada una te dejo el link para que la visites →" },
    trabajo("d3-tiendas-1", "HOGAR DIGITAL · TIENDANUBE", "Equipos materos", "hogar-digital"),
    trabajo("d3-tiendas-2", "MODA MÍA · TIENDANUBE", "Ropa de mujer", "moda-mia"),
    trabajo("d3-tiendas-3", "NAZARENA · TIENDANUBE", "Accesorios por mayor", "nazarena"),
    trabajo("d3-tiendas-4", "GEMA SPORT · TIENDANUBE", "Camisetas importadas", "gema-sport"),
    trabajo("d3-tiendas-5", "PERFUMEZ · TIENDANUBE", "Perfumes árabes", "perfumez"),
    // Valmont (21/12, pedido de Rodrigo): solo el diseño, sin mención ni enlace; las marcas de terceros salen tapadas en el video.
    { ...trabajo("d3-tiendas-6", "VALMONT · TIENDANUBE", "Relojería", "valmont"), pie: "Diseño Nevux ✨" },
    // ── Webs ──
    { archivo: "d3-webs-0", tipo: "portada", eyebrow: "Páginas web para negocios",
      titulo: 'Páginas propias, <span class="verde">con su marca</span>',
      sub: "Servicios, horarios y pedidos o turnos directo a WhatsApp. En cada una te dejo el link →" },
    trabajo("d3-webs-1", "POWER GYM · PÁGINA WEB", "Gimnasio en Diamante", "power-gym"),
    trabajo("d3-webs-2", "CHERRY · PÁGINA WEB", "Ropa informal", "cherry"),
  ],
};
