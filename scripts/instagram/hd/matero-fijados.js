// Los 3 carruseles para fijar en @hogardigitaltiendaonline (diciembre 2026, línea matera). Pedido de Rodrigo (04/12): sin videos,
// buenos carruseles sacados de la tienda tal como está hoy (hogardigital.com.ar, revisada el 04/12).
// Datos de la tienda: Equipo Matero Completo con Bolso, $109.980 de lista, $98.982 con transferencia (10% OFF), 12 cuotas de $16.277,04
// (con interés: nunca decir "sin interés"); envío a todo el país por Correo Argentino con seguimiento, costo según código postal
// (ya no es gratis); antes de las 18 h sale ese día; llega en 5 a 6 días hábiles; 30 días de garantía; 10 días para arrepentirse;
// para Nochebuena: pedir antes del martes 15/12 a las 18 h. Fotos: las de su tienda (public/clientes/hogar-digital/matero/) y las del
// combo (public/media/hogar-digital/combo2/). Uso: node scripts/instagram/hd/matero.js matero-fijados
const H = "#equipomatero #mate #regalosnavidad #navidad2026 #matero #yerbamate #regalos #argentina #hogardigital";
const F = "public/clientes/hogar-digital/matero/", C2 = "public/media/hogar-digital/combo2/";

const carruseles = [
  {
    carpeta: "fijado-1-conoce-el-equipo",
    nombre: "Fijado 1 · Conocé el equipo, pieza por pieza",
    placas: [
      { tipo: "portada", chip: "🎄 Navidad 2026", chipColor: "rojo", eyebrow: "Equipo matero completo",
        titulo: 'Todo tu mate, <em>en un solo bolso</em>', sub: "Deslizá y miralo pieza por pieza.", img: F + "f1.jpg", pos: "center 35%" },
      { tipo: "foto", chip: "1 · El bolso", titulo: "Eco cuero, con lugar para todo", sub: "Negro con costura blanca, solapa con remaches y correa de tela. 33 × 24 × 11 cm.", img: C2 + "bolso.jpg" },
      { tipo: "foto", chip: "2 · El termo", titulo: "1 litro, con pico cebador", sub: "Negro mate, con manija y tapa de acero. Sacás la tapa y cebás directo del pico.", img: C2 + "termo-abierto.jpg" },
      { tipo: "foto", chip: "3 · El mate", titulo: "Imperial, forrado en cuero", sub: "De calabaza, con pie y virola cincelada. Es artesanal: el dibujo puede variar levemente.", img: C2 + "mate.jpg" },
      { tipo: "foto", chip: "4 · La bombilla", titulo: "Alpaca cincelada", sub: "Tamaño mediano, con cuchara para que no se tape.", img: C2 + "bombilla.jpg" },
      { tipo: "foto", chip: "5 y 6 · Las latas", titulo: "Yerbera y azucarera", sub: "Forradas en eco cuero, con tapa de acero y dosificador.", img: C2 + "latas.jpg" },
      { tipo: "precio", eyebrow: "El precio", titulo: 'Todo el equipo, <em>un solo pedido</em>', lista: "$109.980", precio: "$98.982",
        bajo: "pagando con transferencia (10% OFF)", cuotas: "o hasta 12 cuotas de $16.277,04", sub: "Solo te falta la yerba 🧉" },
      { tipo: "portada", oscuro: true, ultima: true, eyebrow: "Envíos a todo el país", titulo: 'Tu próxima ronda <em>empieza acá</em>',
        sub: "Pedilo en hogardigital.com.ar o escribinos por WhatsApp.", boton: "Link en el perfil" },
    ],
    caption: `🧉 Todo tu mate, en un solo bolso. El Equipo Matero Completo, pieza por pieza 👇

👜 Bolso de eco cuero: negro con costura blanca, solapa con remaches y correa de tela (33 × 24 × 11 cm).
🔥 Termo de 1 litro: negro mate, con manija, tapa de acero y pico cebador.
🧉 Mate imperial: de calabaza, forrado en cuero, con pie y virola cincelada (es artesanal, el dibujo puede variar).
✨ Bombilla de alpaca cincelada, con cuchara para que no se tape.
🫙 Yerbera y azucarera forradas en eco cuero, con tapa de acero y dosificador.

💲 $109.980 · $98.982 pagando con transferencia (10% OFF) · o hasta 12 cuotas
📦 Envíos a todo el país
Solo te falta la yerba.

🛒 hogardigital.com.ar (link en el perfil)
💬 ¿Dudas? Escribinos por WhatsApp

${H}`,
  },
  {
    carpeta: "fijado-2-compra-tranquilo",
    nombre: "Fijado 2 · Comprá tranquilo",
    placas: [
      { tipo: "portada", eyebrow: "Antes de comprar", titulo: 'Comprá <em>tranquilo</em>', sub: "Cómo pagás, cómo te llega y qué pasa si algo no está bien. Guardalo 📌", img: C2 + "combo.jpg", pos: "center 70%" },
      { tipo: "lista", eyebrow: "1 · Cómo pagás", titulo: 'Elegí cómo <em>pagar</em>', items: [
        { n: "💸", t: "Transferencia o depósito", d: "10% OFF: te queda en $98.982." },
        { n: "💳", t: "Tarjeta", d: "Hasta 12 cuotas de $16.277,04." },
        { n: "🔒", t: "Compra protegida", d: "Tus datos cuidados durante toda la compra." } ] },
      { tipo: "lista", eyebrow: "2 · Cómo te llega", titulo: 'De tu compra <em>a tu casa</em>', items: [
        { n: "1", t: "Pedís antes de las 18 h", d: "Y sale ese mismo día." },
        { n: "2", t: "Viaja por Correo Argentino", d: "Con número de seguimiento. El costo se calcula en el carrito con tu código postal." },
        { n: "3", t: "Llega en 5 a 6 días hábiles", d: "A cualquier lugar del país." } ] },
      { tipo: "lista", eyebrow: "3 · Si algo no está bien", titulo: 'Lo <em>resolvemos</em>', items: [
        { n: "🛡️", t: "30 días de garantía", d: "Por falla de fabricación, daño o error en el envío. En esos casos, la devolución es gratis." },
        { n: "↩️", t: "10 días para arrepentirte", d: "Sin uso y con su embalaje original." },
        { n: "💬", t: "WhatsApp, antes y después", d: "Te respondemos cualquier duda." } ] },
      { tipo: "foto", chip: "Foto real", chipColor: "oro", titulo: "Lo que ves es lo que recibís", sub: "El combo tal cual lo enviamos, con cada pieza que trae.", img: C2 + "combo.jpg" },
      { tipo: "portada", oscuro: true, ultima: true, eyebrow: "¿Te quedó alguna duda?", titulo: 'Escribinos <em>por WhatsApp</em>', sub: "O pedilo directo en hogardigital.com.ar.", boton: "Link en el perfil" },
    ],
    caption: `🛡️ Comprá tranquilo: todo lo que necesitás saber antes de pedir tu equipo matero (guardalo 📌)

💳 Cómo pagás
• Transferencia o depósito: 10% OFF ($98.982)
• Tarjeta: hasta 12 cuotas de $16.277,04
• Compra protegida

📦 Cómo te llega
• Pedís antes de las 18 h y sale ese mismo día
• Por Correo Argentino, con número de seguimiento (el costo se calcula en el carrito con tu código postal)
• Llega en 5 a 6 días hábiles, a todo el país

↩️ Si algo no está bien
• 30 días de garantía por falla, daño o error en el envío
• 10 días para arrepentirte, sin uso y con el embalaje original
• Atención por WhatsApp antes y después de comprar

🛒 hogardigital.com.ar (link en el perfil)

${H}`,
  },
  {
    carpeta: "fijado-3-llega-para-nochebuena",
    nombre: "Fijado 3 · ¿Llega antes de Nochebuena?",
    placas: [
      { tipo: "portada", chip: "🎄 Navidad", chipColor: "rojo", eyebrow: "La pregunta del mes", titulo: '¿Llega antes de <em>Nochebuena</em>?', sub: "Sí, si lo pedís a tiempo. Mirá el calendario 👉", img: C2 + "mate-mano.jpg", pos: "center 40%" },
      { tipo: "calendario", eyebrow: "El calendario", titulo: 'Pedilo antes del <em>martes 15</em>, a las 18 h', dias: [
        { d: "LUN", n: 14 }, { d: "MAR", n: 15, c: "ult" }, { d: "MIÉ", n: 16 }, { d: "JUE", n: 17 }, { d: "VIE", n: 18 }, { d: "SÁB", n: 19 }, { d: "DOM", n: 20 },
        { d: "LUN", n: 21 }, { d: "MAR", n: 22 }, { d: "MIÉ", n: 23 }, { d: "JUE", n: 24, c: "nb" }, { d: "VIE", n: 25 }, { d: "SÁB", n: 26 }, { d: "DOM", n: 27 } ],
        sub: "<b>En rojo, el último día para pedir. En verde, Nochebuena.</b> Sale ese mismo día y llega en 5 a 6 días hábiles." },
      { tipo: "lista", eyebrow: "Por qué es buen regalo", titulo: 'Un regalo que <em>se usa todos los días</em>', items: [
        { t: "Salís de casa en un minuto", d: "Todo entra en el bolso: a la plaza, al trabajo o de viaje." },
        { t: "Un equipo que da gusto mostrar", d: "Cada pieza combina con la otra, en el mismo estilo negro." },
        { t: "El regalo, resuelto", d: "Llega completo y listo para usar." } ] },
      { tipo: "foto", chip: "Listo para regalar", titulo: "Llega en su bolso", sub: "Bolso, termo, mate, bombilla, yerbera y azucarera. Solo falta la yerba.", img: C2 + "bolso-foto.jpg", pos: "center 60%" },
      { tipo: "portada", oscuro: true, ultima: true, eyebrow: "Navidad 2026", titulo: 'Este año, <em>regalá un equipo matero</em>',
        sub: "$98.982 con transferencia · Envíos a todo el país. Pedilo antes del martes 15 a las 18 h.", boton: "Pedilo hoy" },
    ],
    caption: `🎄 ¿Llega antes de Nochebuena? Sí, si lo pedís a tiempo 👇

📅 Pedilo antes del martes 15 de diciembre a las 18 h.
Sale ese mismo día y llega en 5 a 6 días hábiles, por Correo Argentino con seguimiento.

🎁 Por qué es buen regalo:
• Se usa todos los días y se comparte en cada ronda
• Todo entra en el bolso: a la plaza, al trabajo o de viaje
• Llega completo y listo para usar (solo falta la yerba)

💲 $98.982 pagando con transferencia (10% OFF) · Precio de lista $109.980
📦 Envíos a todo el país

🛒 hogardigital.com.ar (link en el perfil)

${H}`,
  },
];

module.exports = { carruseles, historias: [] };
