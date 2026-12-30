// Historias de @nevux.app, semana del 28/12 al 3/1. Se publican por API (sin stickers): las opciones van dibujadas y piden respuesta por mensaje.
// Uso: node scripts/instagram/generar.js historias-10
const R = "../../public/ig/reels/";
const N = { pie: "@nevux.app" };
const op = (...l) => `<span style="display:flex;flex-direction:column;gap:22px;margin-top:14px">${l.map((t, i) => `<span style="display:flex;align-items:center;gap:26px;background:#14211d;border:3px solid #34d399;border-radius:30px;padding:24px 30px;color:#fff;font-weight:700;font-size:50px;line-height:1.2"><span style="flex:none;width:74px;height:74px;border-radius:50%;background:#34d399;color:#052e1f;display:flex;align-items:center;justify-content:center;font-weight:800">${"ABC"[i]}</span>${t}</span>`).join("")}</span><span style="display:block;margin-top:44px;color:#d4d4d8">`;
const pide = (t) => `${t}</span>`;
const reel = (archivo, img, titulo, pie) => ({ archivo, tipo: "foto", clase: "despues", etiqueta: "NUEVO REEL", titulo, img: R + img, pie });
module.exports = { historias: [
  // Lun 28 · reel: marzo vs. enero
  { ...N, archivo: "1228-1", tipo: "portada", eyebrow: "Pregunta rápida", titulo: 'En enero, <span class="verde">¿se vende o no?</span>', sub: op("Se vende igual", "Está muerto") + pide("Respondeme con A o B 💬") },
  { ...N, archivo: "1228-2", tipo: "punto", num: "SI ENERO VIENE TRANQUILO", titulo: 'Aprovechalo para <span class="verde">dejar la tienda lista</span>', lista: ["Mejorá la ficha de tu producto más visto", "Sacá fotos nuevas con luz de día", "Guardá las respuestas que más repetís"], pie: "Hoy 19:30, el reel" },
  reel("1228-3", "marzo-voz.jpg", '¿Marzo <span class="verde">o enero?</span>', "Está en el perfil 👆"),
  // Mar 29 · sin post
  { ...N, archivo: "1229-1", tipo: "portada", eyebrow: "Balance del mes", titulo: '¿Cómo cerró <span class="verde">tu diciembre?</span>', sub: op("Mejor que el año pasado", "Más o menos igual", "Peor") + pide("Respondeme con A, B o C 💬") },
  { ...N, archivo: "1229-2", tipo: "punto", num: "PRUEBA DE 1 MINUTO", titulo: 'Entrá a tu tienda <span class="verde">como si fueras un cliente</span>', lista: ["¿Se ve el precio sin buscar?", "¿Dice cuánto tarda el envío?", "¿Encontrás rápido cómo pagar?"], pie: "Si alguna es no, empezá por ahí" },
  { ...N, archivo: "1229-3", tipo: "cta", eyebrow: "Pensando en 2027", titulo: 'Si pudieras cambiar <span class="verde">una sola cosa</span> de tu tienda, ¿cuál sería?', texto: "Contámela respondiendo esta historia. Las leo todas 💬" },
  // Mié 30 · reel: sacá estas 3 cosas
  { ...N, archivo: "1230-1", tipo: "portada", eyebrow: "Sé sincero", titulo: 'Tu tienda, <span class="verde">¿sigue vestida de Navidad?</span>', sub: op("Sí, todavía", "Ya la cambié") + pide("Respondeme con A o B 💬") },
  { ...N, archivo: "1230-2", tipo: "punto", num: "CAMBIO RÁPIDO", titulo: 'Qué poner <span class="verde">en lugar de la Navidad</span>', mal: "“¡Felices fiestas!”", bien: "“Listo para tus vacaciones. Mirá qué día te llega.”", pie: "Hoy 19:30, qué sacar primero" },
  reel("1230-3", "sacar-voz.jpg", 'Sacá 3 cosas <span class="verde">antes del 1/1</span>', "Está en el perfil 👆"),
  // Jue 31 · solo historias
  { ...N, archivo: "1231-1", tipo: "portada", eyebrow: "Último día del año", titulo: 'Tu 2026 <span class="verde">en una palabra</span>', sub: "Mandámela por acá 💬" },
  { ...N, archivo: "1231-2", tipo: "punto", num: "ANTES DE BRINDAR", titulo: 'Dejá avisado <span class="verde">en tu tienda</span>', lista: ["Qué días no despachás", "Cuándo volvés a contestar", "Que se puede comprar igual, a cualquier hora"], pie: "Y después, a festejar 🥂" },
  { ...N, archivo: "1231-3", tipo: "portada", eyebrow: "Gracias por estar", titulo: '¡Feliz <span class="verde">2027!</span> 🥂', sub: "Que sea un año de mucho trabajo, buenas ventas y tiempo para los tuyos.<br><br><b>Rodrigo · Nevux</b>" },
  // Vie 1 · reel: misma pala
  { ...N, archivo: "0101-1", tipo: "portada", eyebrow: "1 de enero", titulo: '¿Qué prometiste <span class="verde">anoche</span> para tu negocio?', sub: "Contámelo respondiendo esta historia. Escribirlo ya es empezar 💬" },
  { ...N, archivo: "0101-2", tipo: "punto", num: "PARA EMPEZAR CHIQUITO", titulo: 'Tres cosas que <span class="verde">entran en una tarde</span>', lista: ["Subir un producto", "Cambiar una foto", "Contestar un mensaje pendiente"], pie: "Hoy 19:30, el reel" },
  reel("0101-3", "pala-voz.jpg", 'Año nuevo, <span class="verde">misma pala</span>', "Está en el perfil 👆"),
  // Sáb 2 · sin post
  { ...N, archivo: "0102-1", tipo: "cta", eyebrow: "¿Las viste?", titulo: 'Las tiendas que rediseñé <span class="verde">están en mi perfil</span>', texto: "Son tiendas reales, grabadas desde el celular. Buscalas en las historias destacadas." },
  { ...N, archivo: "0102-2", tipo: "foto", clase: "despues", etiqueta: "TIENDA REAL · TIENDANUBE", titulo: "Perfumes árabes", img: "../../public/casos/perfumez/recorrido.jpg" },
  { ...N, archivo: "0102-3", tipo: "cta", eyebrow: "La próxima", titulo: '¿Querés saber <span class="verde">qué le falta</span> a la tuya?', texto: 'Respondé esta historia con <span class="palabra">TIENDA</span> y te hago un análisis gratis.' },
  // Dom 3 · reel: diez pozos (el caso Hogar Digital pasó al martes 5; sus historias son 0105-1 a 3)
  { ...N, archivo: "0103-1", tipo: "portada", eyebrow: "Sé sincero", titulo: '¿Cuántas veces <span class="verde">cambiaste de rubro?</span>', sub: op("Nunca", "Una o dos", "Perdí la cuenta 😅") + pide("Respondeme con A, B o C 💬") },
  { ...N, archivo: "0103-2", tipo: "punto", num: "ANTES DE CAMBIAR DE PRODUCTO", titulo: 'Fijate si <span class="verde">probaste esto</span>', lista: ["Mejorar las fotos y la ficha", "Mostrar el precio y el envío", "Publicar seguido, al menos un mes"], pie: "Hoy 19:30, el reel" },
  reel("0103-3", "pozos-voz.jpg", '¿10 pozos <span class="verde">o uno solo?</span>', "Mandáselo a un amigo 📤"),
] };
