// Historias de @nevux.app, semana del 14 al 20/12 (navideñas). 9:47 pregunta · 13:17 concepto · 20:17 aviso del post de las 19:30.
// Uso: node scripts/instagram/generar.js historias-8
const N = { navidad: true, pie: "🎄 @nevux.app" };

module.exports = {
  historias: [
    // Lun 14 · reel animado: el que espera a enero vs. el que arranca hoy (parte 2 del Reel con más alcance)
    { ...N, archivo: "1214-1", tipo: "portada", eyebrow: "Sé sincero 🎄",
      titulo: '¿Cuántas veces dijiste <span class="oro">“en enero arranco”</span>?',
      sub: "Contestame con la encuesta 👇 A las 19:30, la parte 2 del reel del motivado." },
    { ...N, archivo: "1214-2", tipo: "punto", num: "MENTALIDAD",
      titulo: 'Enero no tiene nada <span class="oro">de mágico</span>',
      texto: "Lo que hagas estas dos semanas es lo que vas a tener el 1 de enero.<br><br>Un post, una ficha mejor, una respuesta: <b>empezá hoy, aunque sea chiquito</b>.",
      pie: "🎄 Arrancá hoy" },
    { ...N, archivo: "1214-3", tipo: "foto", clase: "despues", etiqueta: "PARTE 2 🎄",
      titulo: '¿Esperás a enero <span class="oro">o arrancás hoy</span>?', img: "capturas/reel-enero.jpg", pie: "Comentá TIENDA 👇" },
  ],
};
