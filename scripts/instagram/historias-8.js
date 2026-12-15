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

    // Mar 15 · carrusel: el plan de 2 semanas para llegar a enero vendiendo
    { ...N, archivo: "1215-1", tipo: "portada", eyebrow: "Pregunta rápida 🎄",
      titulo: '¿Arrancaste <span class="oro">hoy</span> o esperás a enero?',
      sub: "Contestame con la encuesta 👇 A las 19:30 te paso el plan día por día." },
    { ...N, archivo: "1215-2", tipo: "punto", num: "DÍA 1 DEL PLAN",
      titulo: 'Elegí tus <span class="oro">5 productos</span> más visitados',
      texto: "No arranques por toda la tienda: arrancá por los que más miran.<br><br>Si no sabés cuáles son, empezá por los que más te preguntan por WhatsApp. <b>Esos 5 son tu prioridad</b>.",
      pie: "🎄 Día 1" },
    { ...N, archivo: "1215-3", tipo: "cta", eyebrow: "Nuevo post 🎄",
      titulo: 'El plan de <span class="oro">2 semanas</span> para llegar a enero vendiendo',
      texto: "Una cosa por día. Guardalo 📌", boton: "Miralo en el perfil", pie: "Comentá TIENDA 👇" },

    // Mié 16 · reel animado: el iceberg del emprendedor
    { ...N, archivo: "1216-1", tipo: "portada", eyebrow: "Pregunta rápida 🎄",
      titulo: '¿Alguien ve <span class="oro">todo lo que hacés</span> por tu tienda?',
      sub: "Contestame con la encuesta 👇 A las 19:30, el reel." },
    { ...N, archivo: "1216-2", tipo: "punto", num: "MENTALIDAD",
      titulo: 'La venta es <span class="oro">la punta</span>',
      texto: "Cada ficha que mejorás y cada mensaje que respondés suma, aunque hoy no se vea.<br><br><b>Lo de abajo es lo que sostiene todo</b>.",
      pie: "🎄 Seguí" },
    { ...N, archivo: "1216-3", tipo: "foto", clase: "despues", etiqueta: "NUEVO REEL 🎄",
      titulo: 'El iceberg <span class="oro">del emprendedor</span>', img: "capturas/reel-iceberg.jpg", pie: "Mandáselo a alguien 📤" },

    // Jue 17 · carrusel: caso real, así preparamos la tienda de Hogar Digital para Navidad
    { ...N, archivo: "1217-1", tipo: "portada", eyebrow: "Pregunta rápida 🎄",
      titulo: '¿Te preguntan <span class="oro">“¿llega para Navidad?”</span>?',
      sub: "Contestame con la encuesta 👇 A las 19:30 te muestro cómo lo resolvió una tienda real." },
    { ...N, archivo: "1217-2", tipo: "foto", clase: "despues", etiqueta: "ADELANTO 🎄",
      titulo: 'Se responde <span class="oro">sola</span>', img: "capturas/navidad-hd/calendario.jpg", pie: "Hoy 19:30 👀" },
    { ...N, archivo: "1217-3", tipo: "cta", eyebrow: "Nuevo post 🎄",
      titulo: 'Así preparamos la tienda de <span class="oro">Hogar Digital</span> para Navidad',
      texto: "Caso real, con capturas de su tienda.", boton: "Miralo en el perfil", pie: "Comentá TIENDA 👇" },

    // Vie 18 · reel animado: tu tienda está linda… pero nadie entra
    { ...N, archivo: "1218-1", tipo: "portada", eyebrow: "Pregunta rápida 🎄",
      titulo: '¿A tu tienda <span class="oro">le entra gente</span>?',
      sub: "Contestame con la encuesta 👇 A las 19:30, el reel." },
    { ...N, archivo: "1218-2", tipo: "punto", num: "LO QUE NADIE TE DICE",
      titulo: 'Publicar sin pagar <span class="oro">no trae gente nueva</span>',
      texto: "Lo que publicás sin pagar lo ve, sobre todo, quien ya te sigue.<br><br><b>Sirve para que confíen. Para que llegue gente nueva, hace falta publicidad</b>.",
      pie: "🎄 Las dos cosas" },
    { ...N, archivo: "1218-3", tipo: "foto", clase: "despues", etiqueta: "NUEVO REEL 🎄",
      titulo: 'Tu tienda está linda… <span class="oro">pero nadie entra</span>', img: "capturas/reel-calle.jpg", pie: "Mandáselo a alguien 📤" },
  ],
};
