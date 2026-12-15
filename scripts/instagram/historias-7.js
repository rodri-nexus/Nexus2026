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

    // Mar 8 · carrusel: 6 cosas que aprendí rediseñando tiendas
    { ...N, archivo: "1208-1", tipo: "portada", eyebrow: "Pregunta rápida 🎄",
      titulo: '¿Qué aprendiste <span class="oro">de tu tienda</span> este año?',
      sub: "Contame en la caja de preguntas 👇 A las 19:30 te cuento lo que aprendí yo." },
    { ...N, archivo: "1208-2", tipo: "punto", num: "LO QUE APRENDÍ",
      titulo: 'Lo que no tenés, <span class="oro">no se muestra</span>',
      texto: "Reseñas inventadas, “el más vendido”, “quedan 2” eterno…<br><br>El cliente se da cuenta. <b>La confianza se pierde una sola vez.</b>",
      pie: "🎄 Confianza" },
    { ...N, archivo: "1208-3", tipo: "cta", eyebrow: "Nuevo post 🎄",
      titulo: '6 cosas que aprendí <span class="oro">rediseñando tiendas</span>',
      texto: "Lecciones reales de este año, para arrancar el 2027 📌", boton: "Miralo en el perfil", pie: "Comentá TIENDA 👇" },

    // Mié 9 · reel animado: la vida de una tienda online (zigzag)
    { ...N, archivo: "1209-1", tipo: "portada", eyebrow: "Pregunta rápida 🎄",
      titulo: '¿Cómo viene <span class="oro">diciembre</span> en tu tienda?',
      sub: "Contestame con la encuesta 👇 A las 19:30 te muestro la vida de una tienda en un gráfico." },
    { ...N, archivo: "1209-2", tipo: "punto", num: "LO QUE PASA DESPUÉS DEL CLIC",
      titulo: 'Las ventas suben y bajan. <span class="oro">La ficha queda.</span>',
      texto: "Un Black Friday no se repite todos los meses.<br><br>Una ficha que responde precio, envío y dudas <b>trabaja todos los días</b>.",
      pie: "🎄 La ficha" },
    { ...N, archivo: "1209-3", tipo: "foto", clase: "despues", etiqueta: "NUEVO REEL 🎄",
      titulo: '¿En qué parte <span class="oro">estás vos</span>?', img: "capturas/reel-zigzag.jpg", pie: "Comentá TIENDA 👇" },

    // Jue 10 · carrusel: 6 cosas que tiene que tener la página de tu negocio
    { ...N, archivo: "1210-1", tipo: "portada", eyebrow: "Pregunta rápida 🎄",
      titulo: '¿Cuántas veces por día <span class="oro">te preguntan el precio</span>?',
      sub: "Contestame con la encuesta 👇 A las 19:30 te muestro cómo dejar de responder lo mismo." },
    { ...N, archivo: "1210-2", tipo: "punto", num: "PSICOLOGÍA DE VENTA",
      titulo: 'Si tiene que preguntar, <span class="oro">ya dudó</span>',
      texto: "Precio, horario, dónde estás: si no está a la vista, te escribe… o se va con otro.<br><br><b>Una página clara responde antes</b>.",
      pie: "🎄 Claridad" },
    { ...N, archivo: "1210-3", tipo: "cta", eyebrow: "Nuevo post 🎄",
      titulo: '6 cosas que tiene que tener <span class="oro">la página de tu negocio</span>',
      texto: "Guardalo y revisá la tuya 📌", boton: "Miralo en el perfil", pie: "Comentá WEB 👇" },

    // Vie 11 · reel animado: mentiras piadosas de las tiendas online
    { ...N, archivo: "1211-1", tipo: "portada", eyebrow: "Confesá 🤫",
      titulo: '¿Alguna vez pusiste <span class="oro">“¡últimas unidades!”</span> sin que fuera cierto?',
      sub: "Contestame con la encuesta 👇 (nadie se entera). A las 19:30, el reel." },
    { ...N, archivo: "1211-2", tipo: "punto", num: "PSICOLOGÍA DE VENTA",
      titulo: 'La urgencia falsa <span class="oro">se nota</span>',
      texto: "Un “quedan 2” que nunca se termina espanta más de lo que vende.<br><br>Una fecha real, en cambio, <b>da un motivo de verdad para comprar hoy</b>.",
      pie: "🎄 Urgencia real" },
    { ...N, archivo: "1211-3", tipo: "foto", clase: "despues", etiqueta: "NUEVO REEL 🎄",
      titulo: '¿Cuál <span class="oro">dijiste vos</span>?', img: "capturas/reel-mentiras.jpg", pie: "Comentá TIENDA 👇" },
  ],
};
