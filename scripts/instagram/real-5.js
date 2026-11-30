// Carrusel del martes 1/12 (@nevux.app): checklist navideño con las 6 piezas del Reel del lunes, en la tienda real de Hogar Digital (Marcelo dio permiso).
// Capturas en celular de hogardigital.com.ar con el reloj en el martes 1/12 a las 19 h (capturas/matero/). Estilo navideño.
// Uso: node scripts/instagram/generar.js real-5
const HASHTAGS = "#tiendanube #emprendedoresargentinos #tiendaonline #ecommerceargentina #ventasonline #navidad";
const C = "capturas/matero/";
const N = { navidad: true };
const pieza = (n, etq, titulo, img) => ({ ...N, tipo: "foto", clase: "despues", etiqueta: `${n} · ${etq}`, titulo, img: C + img });

module.exports = [
  {
    carpeta: "20-checklist-navidad",
    nombre: "Checklist navideño: las 6 piezas en una tienda real",
    placas: [
      { ...N, tipo: "portada", eyebrow: "Checklist navideño 🎄",
        titulo: 'Antes del 24/12, revisá estas <span class="oro">6 piezas</span> en tu tienda',
        sub: "Con ejemplos reales de la tienda de Hogar Digital. Guardalo y revisá la tuya." },
      pieza(1, "EL PRECIO", "El mejor precio, a la vista", "precio.jpg"),
      pieza(2, "EL ENVÍO", "El envío, antes de pagar", "envio.jpg"),
      pieza(3, "LA CONFIANZA", "Compra protegida, cambios y WhatsApp", "confianza.jpg"),
      pieza(4, "LAS DUDAS", "Respondidas antes de que pregunten", "dudas.jpg"),
      pieza(5, "UN MOTIVO PARA HOY", "La cuenta regresiva a Nochebuena", "regalo.jpg"),
      pieza(6, "LLEVAR MÁS", "Una razón para llevar 2", "cantidad.jpg"),
      { ...N, tipo: "cta", ultima: true, eyebrow: "Sin apps · En tu Tiendanube",
        titulo: '¿Cuántas tiene <span class="oro">tu tienda</span>?',
        texto: 'Si le falta alguna, todavía llegás a las fiestas.<br><br>Comentá <span class="palabra">TIENDA</span> y te digo cuál le falta a la tuya.' },
    ],
    caption: `🎄 Checklist navideño: antes del 24/12, revisá estas 6 piezas en tu tienda (guardalo 📌)

1️⃣ El mejor precio, a la vista: si pagando con transferencia sale menos, que se vea en grande.
2️⃣ El envío, antes de pagar: que no se entere recién en el checkout.
3️⃣ La confianza: compra protegida, cambios y WhatsApp a un toque.
4️⃣ Las dudas, respondidas en la ficha (¿trae yerba?, ¿cuánto tarda?).
5️⃣ Un motivo para comprar hoy: la cuenta regresiva a Nochebuena.
6️⃣ Una razón para llevar más: descuento llevando 2 o 3.

Todo lo que ves es la tienda real de Hogar Digital (@hogardigitaltiendaonline), en Tiendanube y sin apps.

¿Cuántas tiene la tuya? 👇
Comentá TIENDA y te digo cuál le falta.

${HASHTAGS}`,
  },
];
