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
    // Mar 22 · carrusel: 5 cosas para dejar lista tu tienda para Reyes
    { ...N, archivo: "1222-1", tipo: "portada", eyebrow: "Pregunta rápida 👑",
      titulo: '¿Tu tienda vende <span class="oro">para Reyes</span>?',
      sub: "Contestame con la encuesta 👇 A las 19:30, las 5 cosas para dejarla lista." },
    { ...N, archivo: "1222-2", tipo: "punto", num: "ADELANTO 👑",
      titulo: 'Lo primero que pregunta <span class="oro">quien regala</span>',
      texto: "“¿Llega para el 6?”<br><br><b>Si tu tienda lo dice arriba de todo, no hace falta que lo pregunten.</b>",
      pie: "👑 Hoy 19:30, las otras 4" },
    { ...N, archivo: "1222-3", tipo: "cta", eyebrow: "Nuevo post 👑",
      titulo: '5 cosas para dejar lista tu tienda <span class="oro">para Reyes</span>',
      texto: "Guardalo para hacerlo esta semana.", boton: "Miralo en el perfil", pie: "Comentá TIENDA 👇" },
    // Mié 23 · reel animado: contestar mañana vs. contestar ya (parte 4 del formato de los dos que cavan)
    { ...N, archivo: "1223-1", tipo: "portada", eyebrow: "Sé sincero 🎄",
      titulo: '¿Cuánto tardás <span class="oro">en contestar un mensaje</span>?',
      sub: "Contestame con la encuesta 👇 A las 19:30, el reel." },
    { ...N, archivo: "1223-2", tipo: "punto", num: "TRUCO DE 5 MINUTOS",
      titulo: 'Mensajes <span class="oro">guardados</span>',
      lista: ["“¡Hola! Sí, hay. ¿Qué talle/color buscás?”", "“Te llega en ___ días a tu ciudad.”", "“Te paso el link para comprarlo: ___”"],
      pie: "🎄 Contestás en segundos" },
    { ...N, archivo: "1223-3", tipo: "foto", clase: "despues", etiqueta: "NUEVO REEL 🎄",
      titulo: '¿Contestar mañana <span class="oro">o ya?</span>', img: "capturas/reel-responde.jpg", pie: "Mandáselo a alguien 📤" },
    // Jue 24 · Nochebuena · carrusel: Gracias 2026 (trabajos reales del año)
    { ...N, archivo: "1224-1", tipo: "portada", eyebrow: "Nochebuena 🎄",
      titulo: '¿Cómo cerró el año <span class="oro">tu negocio</span>?',
      sub: "Contestame con la encuesta 👇 A las 19:30, mi resumen del año." },
    { ...N, archivo: "1224-2", tipo: "punto", num: "ÚLTIMO DÍA DE COMPRAS 🎁",
      titulo: 'Hoy tu tienda <span class="oro">sigue vendiendo</span>',
      lista: ["Avisá hasta qué hora despachás", "Ofrecé gift card o retiro en el local", "Contestá los mensajes rápido: hoy compran apurados"],
      pie: "🎄 Último empujón del año" },
    { ...N, archivo: "1224-3", tipo: "cta", eyebrow: "Nuevo post 🎄",
      titulo: 'Gracias por confiar <span class="oro">este 2026</span>',
      texto: "Las tiendas y páginas que hicimos este año. ¡Feliz Navidad!", boton: "Miralo en el perfil", pie: "Comentá 2027 👇" },
    // Vie 25 · Navidad · reel corto: las 4 lecciones del año
    { ...N, archivo: "1225-1", tipo: "portada", eyebrow: "¡Feliz Navidad! 🎄",
      titulo: 'Que hoy sea <span class="oro">para descansar</span>',
      sub: "Gracias por estar este año. Mañana seguimos 🎁" },
    { ...N, archivo: "1225-2", tipo: "punto", num: "UNA SOLA COSA HOY",
      titulo: 'Contestá los mensajes <span class="oro">de anoche</span>',
      texto: "Hay gente que aprovecha el feriado para mirar tiendas y escribir.<br><br><b>Un “¡Hola! Sí, hay” a tiempo puede ser tu primera venta de Reyes.</b>",
      pie: "🎄 Y después, a descansar" },
    { ...N, archivo: "1225-3", tipo: "foto", clase: "despues", etiqueta: "NUEVO REEL 🎄",
      titulo: '4 lecciones <span class="oro">del año</span>', img: "capturas/reel-lecciones.jpg", pie: "Guardalo para enero 📌" },
    // Sáb 26 · carrusel: checklist de enero. Historias del día: las páginas web (d3-webs-0..2, con mención y enlace)
    { ...N, archivo: "1226-3", tipo: "cta", eyebrow: "Nuevo post ✅",
      titulo: 'El checklist para que tu tienda <span class="oro">venda en enero</span>',
      texto: "5 cosas para tildar antes del 1/1. Guardalo.", boton: "Miralo en el perfil", pie: "Comentá TIENDA 👇" },
  ],
};
