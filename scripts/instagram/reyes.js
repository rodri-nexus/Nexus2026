// Carrusel del martes 22/12 (@nevux.app): 5 cosas para dejar lista la tienda para Reyes (6/1). Práctico, para guardar.
// Sin cifras inventadas. Estilo navideño.
// Uso: node scripts/instagram/generar.js reyes
const HASHTAGS = "#tiendanube #emprendedoresargentinos #tiendaonline #reyesmagos #emprender";
const N = { navidad: true };

module.exports = [
  {
    carpeta: "27-reyes",
    nombre: "5 cosas para dejar lista tu tienda para Reyes",
    placas: [
      { ...N, tipo: "portada", eyebrow: "Después de Navidad, viene Reyes 👑",
        titulo: '5 cosas para dejar lista tu tienda <span class="oro">antes del 6 de enero</span>',
        sub: "Hacelas esta semana. Guardalo 📌" },
      { ...N, tipo: "punto", num: "1 · LA FECHA", titulo: 'Decí hasta cuándo <span class="oro">llega a tiempo</span>',
        texto: "“Pedí antes del ___ y te llega para Reyes.”<br><br>Calculala con tu envío real y ponela arriba de todo. <b>Es lo primero que se pregunta quien compra un regalo.</b>" },
      { ...N, tipo: "punto", num: "2 · EL INICIO", titulo: 'Una sección <span class="oro">“Regalos de Reyes”</span>',
        lista: ["Por edad: bebés, chicos, grandes", "O por precio: tus regalos más económicos primero", "Con los productos que más se venden, no con todos"] },
      { ...N, tipo: "punto", num: "3 · LA FICHA", titulo: 'Que diga <span class="oro">para quién es</span>',
        lista: ["Para qué edad o qué talle", "Medidas y qué incluye la caja", "Si necesita pilas o algo aparte"] },
      { ...N, tipo: "punto", num: "4 · LOS CAMBIOS", titulo: '“Si no le gusta, <span class="oro">se cambia</span>”',
        texto: "Quien regala tiene miedo de errarle.<br><br>Escribí tu política de cambios clara y cerca del botón de compra. <b>Ese miedo es una venta que se pierde.</b>" },
      { ...N, tipo: "punto", num: "5 · EL PAGO", titulo: 'Después de las fiestas, <span class="oro">la plata está justa</span>',
        lista: ["Cuotas a la vista, sin tener que buscarlas", "El precio con transferencia, bien grande", "El envío calculado antes de pagar"] },
      { ...N, tipo: "cta", ultima: true, eyebrow: "¿Te doy una mano?",
        titulo: '¿Querés que revise <span class="oro">tu tienda para Reyes</span>?',
        texto: 'Te digo qué le falta, gratis.<br><br>Comentá <span class="palabra">TIENDA</span> y te escribo.' },
    ],
    caption: `👑 Después de Navidad, viene Reyes. 5 cosas para dejar lista tu tienda antes del 6 de enero (guardalo 📌)

📅 1. La fecha: “Pedí antes del ___ y te llega para Reyes”. Calculala con tu envío real y ponela arriba de todo.

🎁 2. El inicio: una sección “Regalos de Reyes”, por edad o por precio, con los que más se venden.

📝 3. La ficha: para qué edad o talle, medidas, qué incluye y si necesita algo aparte.

🔄 4. Los cambios: “si no le gusta, se cambia”. Quien regala tiene miedo de errarle.

💳 5. El pago: cuotas a la vista, precio con transferencia grande y envío antes de pagar.

Son cambios chicos que se hacen en una tarde, y llegan justo para la última fecha de regalos del año.

👉 Comentá TIENDA y te digo qué le falta a la tuya para Reyes.

${HASHTAGS}`,
  },
];
