// Carrusel del martes 8/12 (@nevux.app): 6 cosas que aprendí rediseñando tiendas este año. Lecciones de los trabajos reales
// (Hogar Digital: tienda de un solo producto; Perfumez: perfumes). Sin cifras. Valmont no se nombra. Estilo navideño.
// Uso: node scripts/instagram/generar.js aprendi
const HASHTAGS = "#tiendanube #emprendedoresargentinos #tiendaonline #ecommerceargentina #ventasonline #navidad";
const N = { navidad: true };
const leccion = (n, titulo, texto, caso) => ({ ...N, tipo: "punto", num: `LECCIÓN ${n}`, titulo, texto, ...(caso ? { bien: caso } : {}) });

module.exports = [
  {
    carpeta: "23-lo-que-aprendi",
    nombre: "6 cosas que aprendí rediseñando tiendas este año",
    placas: [
      { ...N, tipo: "portada", eyebrow: "Cierre de año 🎄",
        titulo: '6 cosas que aprendí <span class="oro">rediseñando tiendas</span> este año',
        sub: "Trabajando con tiendas reales en Tiendanube. Guardalo para arrancar el 2027." },
      leccion(1, 'Lo que no tenés, <span class="oro">no se muestra</span>', "Nada de reseñas inventadas ni “el más vendido” sin serlo.<br><br><b>La confianza se pierde una sola vez.</b>"),
      leccion(2, 'Si sale menos con transferencia, <span class="oro">que se vea</span>', "El mejor precio escondido en letra chica no vende. Tiene que estar arriba y en grande.", "En la tienda de mates, el precio con transferencia está en un recuadro propio, al lado del de lista."),
      leccion(3, 'Las dudas de WhatsApp <span class="oro">van a la ficha</span>', "Cada pregunta que te repiten es una pregunta que la ficha no respondió.", "“¿Trae yerba?” “¿Hay que curar el mate?”: hoy están respondidas antes de comprar."),
      leccion(4, 'Lo que no se puede probar, <span class="oro">hay que contarlo</span>', "Online no se toca ni se huele. Las palabras tienen que hacer ese trabajo.", "En la tienda de perfumes que estamos armando, cada ficha cuenta cómo huele: salida, corazón y fondo."),
      leccion(5, 'Un solo producto puede ser <span class="oro">toda la tienda</span>', "Si vendés uno, armalo como una página que lo cuenta de punta a punta.", "La tienda de mates hoy abre directo en su equipo matero, pieza por pieza."),
      leccion(6, 'El envío, <span class="oro">antes de pagar</span>', "Que se entere en el carrito, con su código postal, y no en el último paso."),
      { ...N, tipo: "cta", ultima: true, eyebrow: "Para tu tienda",
        titulo: '¿Cuál le falta <span class="oro">a la tuya</span>?',
        texto: 'Contame en los comentarios.<br><br>Comentá <span class="palabra">TIENDA</span> y te digo por dónde empezar.' },
    ],
    caption: `🎄 6 cosas que aprendí rediseñando tiendas este año (guardalo para arrancar el 2027 📌)

1️⃣ Lo que no tenés, no se muestra: nada de reseñas inventadas ni "el más vendido" sin serlo.
2️⃣ Si sale menos con transferencia, que se vea: arriba y en grande.
3️⃣ Las dudas de WhatsApp van a la ficha: cada pregunta repetida es algo que la ficha no respondió.
4️⃣ Lo que no se puede probar, hay que contarlo: en la tienda de perfumes que estamos armando, cada ficha cuenta cómo huele (salida, corazón y fondo).
5️⃣ Un solo producto puede ser toda la tienda: armada como una página que lo cuenta de punta a punta.
6️⃣ El envío, antes de pagar: en el carrito, con el código postal.

¿Cuál le falta a la tuya? 👇
Comentá TIENDA y te digo por dónde empezar.

${HASHTAGS}`,
  },
];
