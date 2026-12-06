// Historias de @nevux.app, semana del 7 al 13/12 (navideñas). 9:47 pregunta · 13:17 concepto · 20:17 aviso del post de las 19:30.
// Uso: node scripts/instagram/generar.js historias-7
const N = { navidad: true, pie: "🎄 @nevux.app" };

module.exports = {
  historias: [
    // Lun 7 · reel animado: el motivado vs. el constante
    { ...N, archivo: "1207-1", tipo: "portada", eyebrow: "Sé sincero 🎄",
      titulo: '¿Pensaste en <span class="oro">largar tu tienda</span> este año?',
      sub: "Contestame con la encuesta 👇 A las 19:30 te muestro por qué no conviene." },
    { ...N, archivo: "1207-2", tipo: "punto", num: "MENTALIDAD",
      titulo: 'La motivación arranca. <span class="oro">La constancia llega.</span>',
      texto: "Un post, una ficha mejor, una respuesta a tiempo.<br><br>Todos los días, aunque no se note: <b>así se construye una tienda que vende</b>.",
      pie: "🎄 Constancia" },
    { ...N, archivo: "1207-3", tipo: "foto", clase: "despues", etiqueta: "NUEVO REEL 🎄",
      titulo: '¿Motivado <span class="oro">o constante</span>?', img: "capturas/reel-constante.jpg", pie: "Comentá TIENDA 👇" },
  ],
};
