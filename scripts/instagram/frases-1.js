// Carrusel del jueves 3/12 (@nevux.app): 5 frases de la ficha que espantan compras, con "así no / así sí". Estilo navideño.
// Educativo (para guardar): no muestra tiendas de clientes. Los ejemplos son genéricos, con [corchetes] donde va el dato de cada tienda.
// Uso: node scripts/instagram/generar.js frases-1
const HASHTAGS = "#tiendanube #emprendedoresargentinos #tiendaonline #ecommerceargentina #ventasonline #navidad";
const N = { navidad: true };
const frase = (n, titulo, mal, bien, texto) => ({ ...N, tipo: "punto", num: `FRASE ${n}`, titulo, mal, bien, texto });

module.exports = [
  {
    carpeta: "21-frases-que-espantan",
    nombre: "5 frases de tu ficha que espantan compras",
    placas: [
      { ...N, tipo: "portada", eyebrow: "Revisalo antes de Navidad 🎄",
        titulo: '5 frases de tu ficha que <span class="oro">espantan compras</span>',
        sub: "Y cómo cambiarlas hoy mismo, sin apps. Guardalo para revisar la tuya." },
      frase(1, "No dice nada", "Producto de excelente calidad.", "Termo de acero de 1 litro, con pico cebador. Mantiene el agua caliente."),
      frase(2, "Obliga a escribir", "Consultar envío.", "Envío a todo el país. Llega en [X] a [Y] días hábiles."),
      frase(3, "Esconde el precio", "Precio por privado.", "$25.000 · <b>$22.500 con transferencia</b>."),
      frase(4, "Urgencia que nadie cree", "¡Últimas unidades! (hace un mes)", "Comprá antes del [día] y te llega antes de Navidad."),
      frase(5, "Pasa la duda a WhatsApp", "Cualquier duda, escribinos.", "¿Trae yerba? No: trae bolso, termo, mate y bombilla."),
      { ...N, tipo: "cta", ultima: true, eyebrow: "Sin apps · En tu Tiendanube",
        titulo: '¿Cuál de estas <span class="oro">tiene tu ficha</span>?',
        texto: 'Contame en los comentarios.<br><br>Comentá <span class="palabra">TIENDA</span> y te reescribo la tuya.' },
    ],
    caption: `🎄 5 frases de tu ficha que espantan compras (y cómo cambiarlas hoy) 📌

1️⃣ "Producto de excelente calidad" → no dice nada. Decí qué es y para qué sirve.
2️⃣ "Consultar envío" → obliga a escribir. Decí a dónde llega y en cuántos días.
3️⃣ "Precio por privado" → el que no ve el precio, se va. Mostralo, y el de transferencia también.
4️⃣ "¡Últimas unidades!" hace un mes → nadie la cree. Usá una fecha real: "comprá antes del [día] y llega antes de Navidad".
5️⃣ "Cualquier duda, escribinos" → la duda se va a WhatsApp, y muchas veces no vuelve. Respondela en la ficha.

¿Cuál tiene la tuya? 👇
Comentá TIENDA y te la reescribo.

${HASHTAGS}`,
  },
];
