// Carrusel del jueves 10/12 (@nevux.app): 6 cosas que tiene que tener la página web de tu negocio. Sale de lo que incluyen los planes
// de sitios web (app/components/inicio/comun.tsx y SitiosWeb.tsx). Sin clientes (Leila no dio permiso). Estilo navideño.
// Uso: node scripts/instagram/generar.js web-6-cosas
const HASHTAGS = "#paginaweb #emprendedoresargentinos #negociolocal #emprender #sitioweb #navidad";
const N = { navidad: true };
const cosa = (n, titulo, texto, bien) => ({ ...N, tipo: "punto", num: `${n} DE 6`, titulo, texto, ...(bien ? { bien } : {}) });

module.exports = [
  {
    carpeta: "24-web-6-cosas",
    nombre: "6 cosas que tiene que tener la página web de tu negocio",
    placas: [
      { ...N, tipo: "portada", eyebrow: "Para tu negocio 🎄",
        titulo: '6 cosas que tiene que tener <span class="oro">la página de tu negocio</span>',
        sub: "Si te falta alguna, la gente te escribe para preguntar… o se va. Guardalo 📌" },
      cosa(1, 'Lo que hacés, <span class="oro">a la vista</span>', "Tus servicios o productos, con fotos y precios. Que nadie tenga que escribirte para saber cuánto sale.", "“Corte y barba · $X” en vez de “consultar precio por privado”."),
      cosa(2, 'Quién te <span class="oro">atiende</span>', "Tu equipo, uno por uno: foto, qué hace y sus horarios. La gente elige personas, no logos."),
      cosa(3, 'El turno o el pedido, <span class="oro">ya armado</span>', "El cliente elige y te llega el mensaje completo a tu WhatsApp. Sin idas y vueltas.", "“Hola, quiero reservar el martes a las 8 con…” en un toque."),
      cosa(4, 'Dónde y <span class="oro">cuándo</span>', "Mapa, cómo llegar y tus horarios. Lo primero que buscan antes de ir."),
      cosa(5, 'Tus trabajos y <span class="oro">opiniones reales</span>', "Tus fotos y videos de Instagram, ordenados. Y los mensajes reales que te mandan tus clientes."),
      cosa(6, 'Que Google <span class="oro">te encuentre</span>', "Preparada para Google y con tu perfil de Google Maps, para aparecer cuando te buscan cerca."),
      { ...N, tipo: "cta", ultima: true, eyebrow: "Sin costo de creación",
        titulo: '¿Querés ver cómo quedaría <span class="oro">la tuya</span>?',
        texto: 'Te armo una muestra gratis con tu material.<br><br>Comentá <span class="palabra">WEB</span> y te escribo.' },
    ],
    caption: `🎄 6 cosas que tiene que tener la página web de tu negocio (guardalo 📌)

1️⃣ Lo que hacés, a la vista: servicios o productos con fotos y precios.
2️⃣ Quién te atiende: tu equipo, uno por uno, con sus horarios.
3️⃣ El turno o el pedido, ya armado: te llega el mensaje completo a tu WhatsApp.
4️⃣ Dónde y cuándo: mapa, cómo llegar y horarios.
5️⃣ Tus trabajos y opiniones reales: tus fotos y videos, y los mensajes de tus clientes.
6️⃣ Que Google te encuentre: preparada para Google y con tu perfil de Google Maps.

¿A la tuya le falta alguna? 👇
Comentá WEB y te armo una muestra gratis, sin costo de creación.

${HASHTAGS}`,
  },
];
