// Carrusel del sábado 26/12 (@nevux.app): checklist para que la tienda venda en enero. Práctico, para guardar. Sin cifras.
// Uso: node scripts/instagram/generar.js checklist-enero
const HASHTAGS = "#tiendanube #emprendedoresargentinos #tiendaonline #emprender #enero";
const N = { navidad: true };

module.exports = [
  {
    carpeta: "29-checklist-enero",
    nombre: "Checklist para que tu tienda venda en enero",
    placas: [
      { ...N, tipo: "portada", eyebrow: "Antes del 1 de enero ✅",
        titulo: 'El checklist para que tu tienda <span class="oro">venda en enero</span>',
        sub: "Tildá lo que ya tenés. Guardalo 📌" },
      { ...N, tipo: "punto", num: "1 · SACÁ LA NAVIDAD", titulo: 'Que no quede <span class="oro">nada viejo</span>',
        lista: ["Banners y textos de Navidad", "Cuentas regresivas vencidas", "Promos que ya terminaron"] },
      { ...N, tipo: "punto", num: "2 · PONÉ EL VERANO", titulo: 'Lo que se busca <span class="oro">en enero</span>',
        lista: ["Arriba, lo que se usa en vacaciones", "Fotos con luz de verano", "Una sección de temporada"] },
      { ...N, tipo: "punto", num: "3 · REVISÁ TUS 5 MÁS VISTOS", titulo: 'La ficha que <span class="oro">más se mira</span>',
        lista: ["¿Las fotos muestran bien el producto?", "¿Precio, cuotas y envío a la vista?", "¿Contesta las dudas de siempre?"] },
      { ...N, tipo: "punto", num: "4 · STOCK Y ENVÍOS", titulo: 'Que no te agarre <span class="oro">sin nada</span>',
        lista: ["Sacá lo que no tenés o marcalo agotado", "Avisá si cerrás algún día de enero", "Revisá los tiempos de envío"] },
      { ...N, tipo: "punto", num: "5 · LOS MENSAJES", titulo: 'Tené listas <span class="oro">las respuestas</span>',
        lista: ["“¡Hola! Sí, hay. ¿Qué talle buscás?”", "“Te llega en ___ días.”", "“Te paso el link: ___”"] },
      { ...N, tipo: "cta", ultima: true, eyebrow: "¿Te falta alguno?",
        titulo: '¿Querés que lo revise <span class="oro">con vos</span>?',
        texto: 'Te digo qué tildar primero en tu tienda, gratis.<br><br>Comentá <span class="palabra">TIENDA</span> y te escribo.' },
    ],
    caption: `✅ El checklist para que tu tienda venda en enero (guardalo 📌)

🎄 1. Sacá la Navidad: banners, cuentas regresivas vencidas y promos que ya terminaron.
☀️ 2. Poné el verano: arriba lo que se usa en vacaciones, fotos con luz de verano y una sección de temporada.
🔍 3. Revisá tus 5 productos más vistos: fotos, precio, cuotas, envío y las dudas de siempre.
📦 4. Stock y envíos: marcá lo agotado, avisá si cerrás algún día y revisá los tiempos.
💬 5. Mensajes guardados: las respuestas de siempre, listas para mandar.

Una tienda que en enero sigue diciendo “Feliz Navidad” parece abandonada. Con una tarde alcanza para dejarla al día.

👉 Comentá TIENDA y te digo qué tildar primero en la tuya.

${HASHTAGS}`,
  },
];
