// Carrusel del jueves 17/12 (@nevux.app): caso real, así preparamos la tienda de Hogar Digital para Navidad (Marcelo dio permiso).
// Capturas en celular de hogardigital.com.ar con el reloj en el sábado 12/12 (antes del último día para Nochebuena): capturas/navidad-hd/.
// Uso: node scripts/instagram/generar.js navidad-hd
const HASHTAGS = "#tiendanube #emprendedoresargentinos #tiendaonline #ecommerceargentina #navidad";
const C = "capturas/navidad-hd/";
const N = { navidad: true };
const f = (etq, titulo, img) => ({ ...N, tipo: "foto", clase: "despues", etiqueta: etq, titulo, img: C + img });

module.exports = [
  {
    carpeta: "26-navidad-hogar-digital",
    nombre: "Así preparamos la tienda de Hogar Digital para Navidad",
    placas: [
      f("CASO REAL 🎄", 'Así preparamos la tienda de <span class="oro">Hogar Digital</span> para Navidad', "portada.jpg"),
      f("1 · LA PREGUNTA DEL MES", '“¿Llega antes de Nochebuena?” <span class="oro">se responde sola</span>', "calendario.jpg"),
      f("2 · PRECIO Y FECHA", 'El mejor precio y <span class="oro">cuándo llega</span>, juntos', "precio.jpg"),
      f("3 · UN MOTIVO PARA HOY", 'Una cuenta regresiva <span class="oro">real</span> a Nochebuena', "regalo.jpg"),
      f("4 · POR QUÉ CUESTA LO QUE CUESTA", 'Este equipo vs. <span class="oro">armarlo barato</span>', "comparativa.jpg"),
      f("5 · LAS DUDAS", 'Respondidas <span class="oro">antes de comprar</span>', "dudas.jpg"),
      { ...N, tipo: "cta", ultima: true, eyebrow: "Sin apps · En su Tiendanube",
        titulo: '¿Tu tienda está lista <span class="oro">para las fiestas</span>?',
        texto: 'Todavía estás a tiempo para enero.<br><br>Comentá <span class="palabra">TIENDA</span> y te digo qué le sumaría a la tuya.' },
    ],
    caption: `🎄 Caso real: así preparamos la tienda de Hogar Digital (@hogardigitaltiendaonline) para Navidad

📅 "¿Llega antes de Nochebuena?" se responde sola: un calendario con el último día para pedir y una cuenta regresiva.
💸 El mejor precio y cuándo llega, juntos y arriba.
⏳ Una sección de regalo con cuenta regresiva real a Nochebuena.
⚖️ Una tabla que explica por qué cuesta lo que cuesta.
❓ Las dudas respondidas antes de comprar: si trae yerba, cómo curar el mate, si es igual a la foto.

Todo en su misma Tiendanube, sin apps. Las capturas son del sábado 12, cuando corría el calendario para Nochebuena.

👉 ¿Tu tienda está lista para las fiestas? Comentá TIENDA y te digo qué le sumaría a la tuya.

${HASHTAGS}`,
  },
];
