// Historias de @nevux.app desde el 30/11, con estilo navideño (pedido de Rodrigo, 29/11: "que los contenidos adopten el efecto festivo").
// Pensadas para empujar el Reel del día: 9:47 encuesta (interacción), 13:17 quiz que adelanta el Reel, 20:17 el Reel con "Comentá TIENDA".
// Uso: node scripts/instagram/generar.js historias-6
const N = { navidad: true, pie: "🎄 @nevux.app" };

module.exports = {
  historias: [
    // Lun 30/11 · reel animado: las 6 piezas
    { ...N, archivo: "1130-1", tipo: "portada", eyebrow: "Pregunta rápida 🎄",
      titulo: '¿Tu tienda vendió <span class="oro">lo que esperabas</span> en noviembre?',
      sub: "Contestame con la encuesta 👇 A las 19:30 te muestro las 6 piezas que suelen faltar." },
    { ...N, archivo: "1130-2", tipo: "portada", eyebrow: "Quiz navideño 🎁",
      titulo: '¿Cuál de estas <span class="oro">NO es</span> una de las 6 piezas?',
      sub: "Elegí en el quiz 👇 La respuesta, hoy a las 19:30." },
    { ...N, archivo: "1130-3", tipo: "foto", clase: "despues", etiqueta: "NUEVO REEL 🎄",
      titulo: '¿Por qué tu tienda <span class="oro">no vende</span>?', img: "capturas/reel-piezas-0ventas.jpg", pie: "Comentá TIENDA 👇" },

    // Mar 1/12 · carrusel: checklist navideño (las 6 piezas en Hogar Digital)
    { ...N, archivo: "1201-1", tipo: "portada", eyebrow: "Pregunta rápida 🎄",
      titulo: '¿Ya preparaste <span class="oro">tu tienda</span> para las fiestas?',
      sub: "Contestame con la encuesta 👇 A las 19:30 te paso el checklist para revisarla." },
    { ...N, archivo: "1201-2", tipo: "punto", num: "PSICOLOGÍA DE VENTA",
      titulo: 'La urgencia <span class="oro">tiene que ser real</span>',
      texto: "Una cuenta regresiva a Nochebuena es real: el 24 llega igual.<br><br>Un “¡quedan 2!” que nunca se termina <b>se nota, y espanta</b>.",
      pie: "🎄 Urgencia real" },
    { ...N, archivo: "1201-3", tipo: "foto", clase: "despues", etiqueta: "NUEVO POST 🎄",
      titulo: 'Checklist <span class="oro">navideño</span>', img: "capturas/matero/regalo.jpg", pie: "Guardalo 📌" },
  ],
};
