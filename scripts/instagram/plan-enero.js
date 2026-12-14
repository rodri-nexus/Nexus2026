// Carrusel del martes 15/12 (@nevux.app): el plan de 2 semanas para llegar a enero vendiendo. Parte práctica del Reel
// "el que espera a enero vs. el que arranca hoy" (segunda parte del Reel con más alcance). Sin cifras. Estilo navideño.
// Uso: node scripts/instagram/generar.js plan-enero
const HASHTAGS = "#tiendanube #emprendedoresargentinos #tiendaonline #emprender #añonuevo #navidad";
const N = { navidad: true };

module.exports = [
  {
    carpeta: "25-plan-2-semanas",
    nombre: "El plan de 2 semanas para llegar a enero vendiendo",
    placas: [
      { ...N, tipo: "portada", eyebrow: "No esperes a enero 🎄",
        titulo: 'El plan de <span class="oro">2 semanas</span> para que tu tienda llegue a enero vendiendo',
        sub: "Una cosa por día, 15 minutos. Guardalo y arrancá hoy 📌" },
      { ...N, tipo: "punto", num: "SEMANA 1 · LA FICHA", titulo: 'Días <span class="oro">1 a 4</span>',
        lista: ["Día 1: elegí tus 5 productos más visitados", "Día 2: un título que diga qué es y para qué sirve", "Día 3: el precio con transferencia, a la vista", "Día 4: el envío, antes de pagar"] },
      { ...N, tipo: "punto", num: "SEMANA 1 · LAS DUDAS", titulo: 'Días <span class="oro">5 a 7</span>',
        lista: ["Día 5: anotá las 5 preguntas que más te hacen", "Día 6: respondelas en la ficha", "Día 7: revisá todo desde el celular, como un cliente"] },
      { ...N, tipo: "punto", num: "SEMANA 2 · QUE TE VEAN", titulo: 'Días <span class="oro">8 a 11</span>',
        lista: ["Día 8: un post con tu producto estrella", "Día 9: una historia con encuesta", "Día 10: respondé todos los mensajes en la primera hora", "Día 11: un reel mostrando el producto en uso"] },
      { ...N, tipo: "punto", num: "SEMANA 2 · LA CONFIANZA", titulo: 'Días <span class="oro">12 a 14</span>',
        lista: ["Día 12: pedile una opinión real a 3 clientes", "Día 13: mostrá cómo armás y mandás un pedido", "Día 14: armá una promo de enero con fecha real"] },
      { ...N, tipo: "punto", num: "LA REGLA", titulo: 'Un poco, <span class="oro">todos los días</span>',
        texto: "No hace falta hacer todo junto.<br><br>Lo que hagas estas dos semanas <b>es con lo que arrancás enero</b>." },
      { ...N, tipo: "cta", ultima: true, eyebrow: "¿Arrancamos?",
        titulo: '¿Querés ayuda con <span class="oro">el día 1</span>?',
        texto: 'Te digo cuáles son los 5 productos para empezar.<br><br>Comentá <span class="palabra">TIENDA</span> y te escribo.' },
    ],
    caption: `🎄✨ El plan de 2 semanas para que tu tienda llegue a ENERO vendiendo 🚀
(guardalo 📌 y arrancá hoy, no el 1° 😉)

🛍️ SEMANA 1 · LA FICHA
1️⃣ Elegí tus 5 productos más visitados 👀
2️⃣ Un título que diga qué es y para qué sirve ✍️
3️⃣ El precio con transferencia, bien a la vista 💸
4️⃣ El envío, antes de pagar 🚚
5️⃣ Anotá las 5 preguntas que más te hacen 📝
6️⃣ Respondelas en la ficha ✅
7️⃣ Revisá todo desde el celu, como si fueras cliente 📱

📣 SEMANA 2 · QUE TE VEAN
8️⃣ Un post con tu producto estrella ⭐
9️⃣ Una historia con encuesta 🗳️
🔟 Respondé todos los mensajes en la primera hora ⏱️
1️⃣1️⃣ Un reel mostrando el producto en uso 🎬
1️⃣2️⃣ Pedile una opinión real a 3 clientes 💬
1️⃣3️⃣ Mostrá cómo armás y mandás un pedido 📦
1️⃣4️⃣ Armá una promo de enero con fecha real 🗓️

🐢 Un poco, todos los días. Lo que hagas estas dos semanas es con lo que arrancás enero 💪🔥

👉 Comentá TIENDA y te digo cuáles son tus 5 productos para empezar 🛒

${HASHTAGS}`,
  },
];
