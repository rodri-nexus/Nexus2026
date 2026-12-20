// Historias de @nevux.app, semana del 21 al 27/12 (navideñas). 9:47 pregunta · 13:17 concepto · 20:17 aviso del post de las 19:30.
// Uso: node scripts/instagram/generar.js historias-9
const N = { navidad: true, pie: "🎄 @nevux.app" };

module.exports = {
  historias: [
    // Lun 21 · reel animado: bajar el precio vs. mejorar tu tienda (parte 3 del formato de los dos que cavan)
    { ...N, archivo: "1221-1", tipo: "portada", eyebrow: "Pregunta rápida 🎄",
      titulo: 'Si tu tienda no vende, <span class="oro">¿qué hacés primero?</span>',
      sub: "Contestame con la encuesta 👇 A las 19:30, la parte 3 del reel del motivado." },
    { ...N, archivo: "1221-2", tipo: "punto", num: "ANTES DE BAJAR EL PRECIO",
      titulo: 'Fijate si tu ficha <span class="oro">responde esto</span>',
      lista: ["¿Las fotos muestran bien el producto?", "¿Se ven las cuotas y el envío sin buscar?", "¿Contesta las dudas antes de que pregunten?"],
      pie: "🎄 Si alguna es no, empezá por ahí" },
    { ...N, archivo: "1221-3", tipo: "foto", clase: "despues", etiqueta: "NUEVO REEL 🎄",
      titulo: '¿Bajar el precio <span class="oro">o mejorar?</span>', img: "capturas/reel-precio.jpg", pie: "Mandáselo a alguien 📤" },
  ],
};
