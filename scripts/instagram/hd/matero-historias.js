// Historias de @hogardigitaltiendaonline del lunes 7 al lunes 14/12 (línea matera). Pedido de Rodrigo (04/12): que sirvan para rehacer
// las historias destacadas, que todavía muestran el combo viejo. Cada historia lleva su destacada; después de subirla se agrega ahí
// y se borran las viejas. Portadas de las 6 destacadas: dest-*.jpg. Datos: la tienda al 04/12 (ver matero-fijados.js).
// Uso: node scripts/instagram/hd/matero.js matero-historias
const F = "public/clientes/hogar-digital/matero/", C2 = "public/media/hogar-digital/combo2/";

// [archivo, destacada, placa]
const H = [
  // Vie 4 (arranca antes, con los fijados)
  ["1204-1", "Equipo", { tipo: "portada", eyebrow: "Equipo matero completo", titulo: 'Todo tu mate, <em>en un solo bolso</em>', sub: "Bolso, termo, mate, bombilla, yerbera y azucarera.", img: F + "f1.jpg", pos: "center 40%" }],
  ["1204-2", "Equipo", { tipo: "foto", chip: "El bolso", titulo: "Eco cuero, con lugar para todo", sub: "Negro con costura blanca, solapa con remaches y correa de tela. 33 × 24 × 11 cm.", img: C2 + "bolso.jpg" }],
  ["1204-3", "Equipo", { tipo: "foto", chip: "El termo", titulo: "1 litro, con pico cebador", sub: "Negro mate, con manija y tapa de acero.", img: C2 + "termo-abierto.jpg" }],
  // Lun 7
  ["1207-1", "Equipo", { tipo: "foto", chip: "Para llevar a todos lados", titulo: "En casa, en la plaza o de viaje", sub: "El termo: negro mate, con tapa y base de acero, y manija para llevarlo cómodo.", img: C2 + "termo-exterior.jpg", pos: "center 55%" }],
  ["1207-2", "Equipo", { tipo: "foto", chip: "En la mano", titulo: "Así es el mate imperial", sub: "De calabaza, forrado en cuero. Cada uno es único.", img: C2 + "mate-mano.jpg", pos: "center 45%" }],
  ["1207-3", "Equipo", { tipo: "piezas", eyebrow: "Qué trae", titulo: 'Seis piezas, <em>un solo equipo</em>', fotos: [[C2 + "bolso.jpg", "Bolso"], [C2 + "termo.jpg", "Termo"], [C2 + "mate.jpg", "Mate"], [C2 + "bombilla.jpg", "Bombilla"], [C2 + "latas.jpg", "Yerbera y azucarera"], [C2 + "combo.jpg", "Todo junto"]], sub: "Solo te falta la yerba 🧉" }],
  // Mar 8
  ["1208-1", "Curado", { tipo: "portada", eyebrow: "Antes de la primera ronda", titulo: 'Cómo curar <em>tu mate</em>', sub: "Es de calabaza: curalo antes de usarlo. Son 3 pasos 👉", img: C2 + "mate.jpg" }],
  ["1208-2", "Curado", { tipo: "lista", eyebrow: "Paso a paso", titulo: 'Curado, <em>en 3 pasos</em>', items: [
    { t: "Llenalo con yerba usada", d: "Y agua caliente, no hirviendo, sin pasar la virola." },
    { t: "Dejalo 24 horas", d: "Que descanse un día entero." },
    { t: "Raspá suave y repetí", d: "Raspá el interior con cuidado y hacelo una vez más." } ] }],
  ["1208-3", "Curado", { tipo: "portada", oscuro: true, eyebrow: "¡Y listo!", titulo: 'Ya podés <em>empezar a matear</em>', sub: "¿Te quedó alguna duda del curado? Escribinos por WhatsApp." }],
  // Mié 9
  ["1209-1", "Equipo", { tipo: "foto", chip: "El mate", titulo: "Imperial, forrado en cuero", sub: "De calabaza, con pie y virola cincelada. Es artesanal: el dibujo puede variar.", img: C2 + "mate.jpg" }],
  ["1209-2", "Equipo", { tipo: "foto", chip: "La bombilla", titulo: "Alpaca cincelada", sub: "Tamaño mediano, con cuchara para que no se tape.", img: C2 + "bombilla.jpg" }],
  ["1209-3", "Equipo", { tipo: "foto", chip: "Las latas", titulo: "Yerbera y azucarera", sub: "Forradas en eco cuero, con tapa de acero y dosificador.", img: C2 + "latas.jpg" }],
  // Jue 10
  ["1210-1", "Precio", { tipo: "precio", eyebrow: "El precio", titulo: 'Todo el equipo, <em>un solo pedido</em>', lista: "$109.980", precio: "$98.982", bajo: "pagando con transferencia (10% OFF)", cuotas: "o hasta 12 cuotas de $16.277,04" }],
  ["1210-2", "Precio", { tipo: "lista", eyebrow: "Medios de pago", titulo: 'Elegí cómo <em>pagar</em>', items: [
    { n: "💸", t: "Transferencia o depósito", d: "10% OFF: te queda en $98.982." },
    { n: "💳", t: "Tarjeta", d: "Hasta 12 cuotas de $16.277,04." },
    { n: "🔒", t: "Compra protegida", d: "Tus datos cuidados durante toda la compra." } ] }],
  ["1210-3", "Precio", { tipo: "qa", eyebrow: "Lo que más nos preguntan", pregunta: "¿Por qué cuesta más que armarlo por separado?", respuesta: "Porque el mate es de <b>calabaza forrado en cuero</b>, la bombilla es de <b>alpaca cincelada</b> y todo viene en un <b>bolso de eco cuero</b>, combinado en el mismo estilo." }],
  // Vie 11
  ["1211-1", "Preguntas", { tipo: "qa", eyebrow: "Preguntas frecuentes", pregunta: "¿Trae yerba?", respuesta: "No. Trae <b>bolso, termo, mate, bombilla, yerbera y azucarera</b>. La yerba la elegís vos." }],
  ["1211-2", "Preguntas", { tipo: "qa", eyebrow: "Preguntas frecuentes", pregunta: "¿El mate es igual al de la foto?", respuesta: "Es <b>artesanal</b>: no hay dos iguales y el dibujo de la virola puede variar levemente." }],
  ["1211-3", "Equipo", { tipo: "foto", chip: "Foto real", chipColor: "oro", titulo: "Lo que ves es lo que recibís", sub: "El combo tal cual lo enviamos, con cada pieza que trae.", img: C2 + "combo.jpg" }],
  // Sáb 12
  ["1212-1", "Envíos", { tipo: "portada", eyebrow: "Envíos a todo el país", titulo: 'De tu compra <em>a tu casa</em>', sub: "Cómo te llega tu equipo matero 👉", img: C2 + "bolso-foto.jpg", pos: "center 60%" }],
  ["1212-2", "Envíos", { tipo: "lista", eyebrow: "Cómo te llega", titulo: 'En <em>3 pasos</em>', items: [
    { t: "Pedís antes de las 18 h", d: "Y sale ese mismo día." },
    { t: "Viaja por Correo Argentino", d: "Con número de seguimiento." },
    { t: "Llega en 5 a 6 días hábiles", d: "A cualquier lugar del país." } ] }],
  ["1212-3", "Envíos", { tipo: "qa", eyebrow: "Envíos", pregunta: "¿Cuánto sale el envío?", respuesta: "Depende de dónde vivas: el costo se calcula <b>en el carrito, con tu código postal</b>, antes de pagar." }],
  // Dom 13
  ["1213-1", "Garantía", { tipo: "portada", eyebrow: "Comprá tranquilo", titulo: 'Si algo no está bien, <em>lo resolvemos</em>', sub: "Garantía, cambios y atención por WhatsApp 👉" }],
  ["1213-2", "Garantía", { tipo: "lista", eyebrow: "Garantía y devoluciones", titulo: 'Tus <em>respaldos</em>', items: [
    { n: "🛡️", t: "30 días de garantía", d: "Por falla de fabricación, daño o error en el envío. En esos casos, la devolución es gratis." },
    { n: "↩️", t: "10 días para arrepentirte", d: "Sin uso y con su embalaje original." } ] }],
  ["1213-3", "Garantía", { tipo: "portada", oscuro: true, eyebrow: "Atención directa", titulo: 'Escribinos <em>por WhatsApp</em>', sub: "Antes y después de comprar, te respondemos cualquier duda." }],
  // Lun 14
  ["1214-1", "Envíos", { tipo: "calendario", eyebrow: "🎄 Para Nochebuena", titulo: 'Pedilo antes del <em>martes 15</em>, a las 18 h', dias: [
    { d: "LUN", n: 14 }, { d: "MAR", n: 15, c: "ult" }, { d: "MIÉ", n: 16 }, { d: "JUE", n: 17 }, { d: "VIE", n: 18 }, { d: "SÁB", n: 19 }, { d: "DOM", n: 20 },
    { d: "LUN", n: 21 }, { d: "MAR", n: 22 }, { d: "MIÉ", n: 23 }, { d: "JUE", n: 24, c: "nb" }, { d: "VIE", n: 25 }, { d: "SÁB", n: 26 }, { d: "DOM", n: 27 } ],
    sub: "<b>En rojo, el último día para pedir. En verde, Nochebuena.</b>" }],
  ["1214-2", "Preguntas", { tipo: "qa", eyebrow: "Preguntas frecuentes", pregunta: "¿Sirve para regalar?", respuesta: "Sí: <b>llega en su bolso, listo para usar</b>. Para Navidad, cumpleaños, Día del Padre o egresados." }],
  ["1214-3", "Preguntas", { tipo: "qa", eyebrow: "Preguntas frecuentes", pregunta: "¿Cómo lo pido?", respuesta: "En <b>hogardigital.com.ar</b> (link en el perfil), o escribinos por WhatsApp y te ayudamos." }],
];

const DESTACADAS = [["Equipo", "equipo"], ["Precio", "precio"], ["Envíos", "envios"], ["Garantía", "garantia"], ["Curado", "curado"], ["Preguntas", "preguntas"]];

const historias = [
  ...H.map(([archivo, destacada, placa]) => ({ archivo, ...placa, pie: `Destacada: ${destacada}` })),
  ...DESTACADAS.map(([n, icono]) => ({ archivo: `dest-${icono}`, tipo: "destacada", icono })),
];
// La columna "destacada" no se dibuja (el pie dice cuál es solo como ayuda). Para el reparto, ver docs/instagram-hogar-digital.md.
for (const h of historias) if (h.pie) h.pie = "🎄 Link en el perfil";

module.exports = { carruseles: [], historias, reparto: H.map(([a, d]) => [a, d]) };
