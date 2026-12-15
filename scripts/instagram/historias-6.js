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

    // Mié 2/12 · reel animado: tienda novata vs. tienda pro
    { ...N, archivo: "1202-1", tipo: "portada", eyebrow: "Sé sincero 🎄",
      titulo: '¿Tu tienda es <span class="oro">novata o pro</span>?',
      sub: "Contestame con la encuesta 👇 A las 19:30 te muestro las 5 rondas que las separan." },
    { ...N, archivo: "1202-2", tipo: "punto", num: "LO QUE PASA DESPUÉS DEL CLIC",
      titulo: 'Más anuncios <span class="oro">no arreglan</span> una ficha que no convence',
      texto: "Si de 100 visitas no compra nadie, con 200 visitas pagás el doble… y el problema sigue.<br><br>Primero, <b>que la ficha convenza</b>. Después, más tráfico.",
      pie: "🎄 Antes de pagar más anuncios" },
    { ...N, archivo: "1202-3", tipo: "foto", clase: "despues", etiqueta: "NUEVO REEL 🎄",
      titulo: 'Novata <span class="oro">vs. pro</span>', img: "capturas/reel-novata-vs.jpg", pie: "Comentá TIENDA 👇" },

    // Jue 3/12 · carrusel: 5 frases de la ficha que espantan compras
    { ...N, archivo: "1203-1", tipo: "portada", eyebrow: "Confesá 🎄",
      titulo: '¿Tu ficha dice <span class="oro">“Consultar envío”</span>?',
      sub: "Contestame con la encuesta 👇 A las 19:30 te paso 5 frases para cambiar hoy." },
    { ...N, archivo: "1203-2", tipo: "punto", num: "PSICOLOGÍA DE VENTA",
      titulo: 'Si tiene que preguntar, <span class="oro">ya dudó</span>',
      texto: "Cada pregunta que responde tu ficha es un mensaje menos… y una duda menos.<br><br>La claridad <b>también vende</b>.",
      pie: "🎄 Claridad" },
    { ...N, archivo: "1203-3", tipo: "cta", eyebrow: "Nuevo post 🎄",
      titulo: '5 frases de tu ficha que <span class="oro">espantan compras</span>',
      texto: "Y cómo cambiarlas hoy mismo. Guardalo para revisar la tuya 📌", boton: "Miralo en el perfil", pie: "Comentá TIENDA 👇" },

    // Vie 4/12 · reel animado: así arma su tienda el que no vende vs. el que sí (orden contrario)
    { ...N, archivo: "1204-1", tipo: "portada", eyebrow: "Pregunta rápida 🎄",
      titulo: '¿Qué hiciste primero: <span class="oro">anuncios o la ficha</span>?',
      sub: "Contestame con la encuesta 👇 A las 19:30 te muestro por qué el orden importa." },
    { ...N, archivo: "1204-2", tipo: "punto", num: "LO QUE PASA DESPUÉS DEL CLIC",
      titulo: 'Primero la ficha, <span class="oro">después el tráfico</span>',
      texto: "Un anuncio trae gente. La ficha es la que vende.<br><br>Si la ficha no convence, cada visita que pagás <b>se va igual</b>.",
      pie: "🎄 El orden importa" },
    { ...N, archivo: "1204-3", tipo: "foto", clase: "despues", etiqueta: "NUEVO REEL 🎄",
      titulo: '¿Vos <span class="oro">cuál sos</span>?', img: "capturas/reel-orden.jpg", pie: "Comentá TIENDA 👇" },

    // Sáb 5/12 · carrusel: ¿tienda online o página web?
    { ...N, archivo: "1205-1", tipo: "portada", eyebrow: "Pregunta rápida 🎄",
      titulo: '¿Tu negocio tiene <span class="oro">página web</span>?',
      sub: "Contestame con la encuesta 👇 A las 19:30 te muestro cuál te conviene: tienda o web." },
    { ...N, archivo: "1205-2", tipo: "punto", num: "PSICOLOGÍA DE VENTA",
      titulo: 'Un link prolijo <span class="oro">da confianza</span>',
      texto: "“Pasame precio por privado” hace esperar.<br><br>Un link con tus productos, precios y horarios <b>responde antes de que pregunten</b>.",
      pie: "🎄 Confianza" },
    { ...N, archivo: "1205-3", tipo: "cta", eyebrow: "Nuevo post 🎄",
      titulo: '¿Tienda online o <span class="oro">página web</span>?',
      texto: "Cuál necesita tu negocio, según cómo vendés. Con los precios de Nevux 📌", boton: "Miralo en el perfil", pie: "Comentá WEB o TIENDA 👇" },

    // Dom 6/12 · reel animado: el portero de Google (sitios web)
    { ...N, archivo: "1206-1", tipo: "portada", eyebrow: "Probá esto 🎄",
      titulo: 'Buscá tu negocio <span class="oro">en Google</span>. ¿Aparece?',
      sub: "Contestame con la encuesta 👇 A las 19:30 te muestro las 6 preguntas que te hace Google." },
    { ...N, archivo: "1206-2", tipo: "punto", num: "UN DATO PARA TU NEGOCIO",
      titulo: 'Tu ficha de Google <span class="oro">es gratis</span>',
      texto: "Con fotos, horario, dirección y WhatsApp, te encuentran cuando te buscan cerca.<br><br>Si todavía no la reclamaste, <b>es lo primero</b>.",
      pie: "🎄 Perfil de empresa en Google" },
    { ...N, archivo: "1206-3", tipo: "foto", clase: "despues", etiqueta: "NUEVO REEL 🎄",
      titulo: '¿Cuántas <span class="oro">pasás vos</span>?', img: "capturas/reel-portero.jpg", pie: "Comentá WEB 👇" },
  ],
};
