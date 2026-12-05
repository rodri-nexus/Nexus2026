// Diciembre completo de @hogardigitaltiendaonline (línea matera). Pedido de Rodrigo (05/12): "dejarle armado todo diciembre".
// Un carrusel por día a las 19:48 (sáb 5 al jue 31) y 3 historias por día (10:12 · 14:42 · 21:12) para los días que no tenían.
// Las historias del 4 y del 7 al 14 están en matero-historias.js (rehacen las destacadas). Los fijados, en matero-fijados.js.
// Reglas: datos de la tienda al 04/12 (ver matero-fijados.js): sin "envío gratis" (se calcula con el código postal), cuotas CON interés
// (nunca "sin interés"), nada de reseñas ni "el más vendido". Para Nochebuena: pedir antes del martes 15/12 a las 18 h (lo dice la tienda);
// después del 15 no se promete fecha: solo "llega en 5 a 6 días hábiles". Los consejos de mate son generales y los del curado son los de la tienda.
// Uso: node scripts/instagram/hd/matero.js matero-diciembre
const F = "public/clientes/hogar-digital/matero/", C2 = "public/media/hogar-digital/combo2/";
const HT = "#equipomatero #mate #matero #yerbamate #regalos #navidad2026 #argentina #hogardigital";
const PIE = `\n\n💲 $98.982 con transferencia (10% OFF) · $109.980 de lista · hasta 12 cuotas\n📦 Envíos a todo el país por Correo Argentino\n🛒 hogardigital.com.ar (link en el perfil)\n💬 ¿Dudas? Escribinos por WhatsApp\n\n${HT}`;

const tapa = (eyebrow, titulo, sub, img, o = {}) => ({ tipo: "portada", eyebrow, titulo, sub, img, ...o });
const lista = (eyebrow, titulo, items) => ({ tipo: "lista", eyebrow, titulo, items: items.map((x) => (Array.isArray(x) ? { t: x[0], d: x[1], n: x[2] } : x)) });
const foto = (chip, titulo, sub, img, o = {}) => ({ tipo: "foto", chip, titulo, sub, img, ...o });
const qa = (eyebrow, pregunta, respuesta) => ({ tipo: "qa", eyebrow, pregunta, respuesta });
const cierre = (eyebrow, titulo, sub, boton = "Link en el perfil") => ({ tipo: "portada", oscuro: true, ultima: true, eyebrow, titulo, sub, boton });
const precio = (titulo = 'Todo el equipo, <em>un solo pedido</em>') => ({ tipo: "precio", eyebrow: "El precio", titulo, lista: "$109.980", precio: "$98.982", bajo: "pagando con transferencia (10% OFF)", cuotas: "o hasta 12 cuotas de $16.277,04" });
const CAL = (titulo, sub) => ({ tipo: "calendario", eyebrow: "🎄 Para Nochebuena", titulo, sub, dias: [
  { d: "LUN", n: 7, c: "pas" }, { d: "MAR", n: 8, c: "pas" }, { d: "MIÉ", n: 9, c: "pas" }, { d: "JUE", n: 10, c: "pas" }, { d: "VIE", n: 11, c: "pas" }, { d: "SÁB", n: 12 }, { d: "DOM", n: 13 },
  { d: "LUN", n: 14 }, { d: "MAR", n: 15, c: "ult" }, { d: "MIÉ", n: 16 }, { d: "JUE", n: 17 }, { d: "VIE", n: 18 }, { d: "SÁB", n: 19 }, { d: "DOM", n: 20 },
  { d: "LUN", n: 21 }, { d: "MAR", n: 22 }, { d: "MIÉ", n: 23 }, { d: "JUE", n: 24, c: "nb" }, { d: "VIE", n: 25 }, { d: "SÁB", n: 26 }, { d: "DOM", n: 27 } ] });

// [fecha MMDD, carpeta, nombre, placas, caption (sin el pie)]
const D = [
  ["1205", "1205-mateada-perfecta", "La mateada perfecta en 5 pasos", [
    tapa("Guardalo 📌", 'La mateada perfecta, <em>en 5 pasos</em>', "Para que el mate salga rico desde el primero.", C2 + "mate-mano.jpg", { pos: "center 45%" }),
    lista("Paso a paso", 'Cómo <em>cebar</em>', [["Yerba hasta las ¾ partes", "Tapá con la mano, sacudí y dejala inclinada."], ["Un chorrito de agua tibia", "En el hueco, para que la yerba se hidrate."], ["Bombilla en el hueco", "Tapala con el dedo, metela y no la muevas más."]]),
    lista("Paso a paso", 'Y para <em>la ronda</em>', [["Agua caliente, no hirviendo", "El agua hirviendo quema la yerba y amarga el mate."], ["Cebá siempre en el mismo lugar", "Así la yerba dura más ronda."]]),
    foto("Para cebar", "Termo con pico cebador", "Sacás la tapa y cebás directo del pico, sin derramar.", C2 + "termo-abierto.jpg"),
    cierre("Equipo matero completo", 'Todo para tu ronda, <em>en un solo bolso</em>', "Bolso, termo, mate, bombilla, yerbera y azucarera."),
  ], `🧉 La mateada perfecta, en 5 pasos (guardalo 📌)

1. Yerba hasta las ¾ partes del mate: tapá con la mano, sacudí y dejala inclinada.
2. Un chorrito de agua tibia en el hueco, para que se hidrate.
3. Bombilla en el hueco, tapada con el dedo. Y no la muevas más.
4. Agua caliente, no hirviendo: el agua hirviendo quema la yerba.
5. Cebá siempre en el mismo lugar, así dura más.

¿Vos cómo lo tomás? Contanos 👇`],
  ["1206", "1206-amargo-o-dulce", "¿Amargo o dulce?", [
    tapa("El gran debate", '¿Amargo <em>o dulce</em>?', "Votá en los comentarios 👇 (este equipo trae para los dos bandos)", C2 + "latas.jpg"),
    foto("Team amargo", "Yerbera con dosificador", "Forrada en eco cuero, con tapa de acero. La yerba siempre a mano.", C2 + "latas-foto.jpg"),
    foto("Team dulce", "Y su azucarera", "Del mismo estilo, para el que le pone azúcar (sin culpa).", C2 + "latas.jpg"),
    lista("Para todos", 'Un equipo, <em>todas las rondas</em>', [["Bolso de eco cuero", "Para llevarlo a donde vayas."], ["Termo de 1 litro", "Con pico cebador."], ["Mate imperial y bombilla de alpaca", "Para cebar como se debe."]]),
    cierre("¿Vos de qué equipo sos?", 'Contanos <em>en los comentarios</em>', "Y si querés el tuyo, está en el link del perfil."),
  ], `🧉 ¿Amargo o dulce? Votá en los comentarios 👇

El Equipo Matero Completo trae para los dos bandos: yerbera y azucarera forradas en eco cuero, con tapa de acero y dosificador.

Más bolso, termo de 1 litro con pico cebador, mate imperial y bombilla de alpaca.`],
  ["1207", "1207-5-motivos", "5 motivos para regalar un equipo matero", [
    tapa("🎄 Regalos de Navidad", '5 motivos para regalar <em>un equipo matero</em>', "Deslizá 👉", F + "f1.jpg", { pos: "center 35%", chip: "Navidad 2026", chipColor: "rojo" }),
    lista("Motivos 1 y 2", 'Se usa <em>todos los días</em>', [["Es para todos los días", "No queda guardado en un cajón: se usa en cada ronda."], ["Se comparte", "Un regalo que se disfruta en grupo."]]),
    lista("Motivos 3 y 4", 'Llega <em>resuelto</em>', [["Viene completo", "Bolso, termo, mate, bombilla, yerbera y azucarera."], ["Todo combina", "Las seis piezas, en el mismo estilo negro."]]),
    foto("Motivo 5", "Listo para regalar", "Llega en su bolso de eco cuero. Solo falta la yerba.", C2 + "bolso-foto.jpg", { pos: "center 60%" }),
    precio(),
    cierre("Para que llegue a Nochebuena", 'Pedilo antes del <em>martes 15</em>', "A las 18 h. Sale ese mismo día y llega en 5 a 6 días hábiles."),
  ], `🎁 5 motivos para regalar un equipo matero esta Navidad

1. Se usa todos los días, no queda en un cajón.
2. Se comparte en cada ronda.
3. Viene completo: bolso, termo, mate, bombilla, yerbera y azucarera.
4. Todo combina, en el mismo estilo negro.
5. Llega listo para regalar, en su bolso.

🎄 Para que llegue antes de Nochebuena, pedilo antes del martes 15 a las 18 h.`],
  ["1208", "1208-curar-el-mate", "Cómo curar un mate de calabaza", [
    tapa("Antes de la primera ronda", 'Cómo curar <em>tu mate de calabaza</em>', "Paso a paso. Guardalo 📌", C2 + "mate.jpg"),
    lista("Paso 1", 'Llenalo con <em>yerba usada</em>', [["Yerba usada y agua caliente", "No hirviendo."], ["Sin pasar la virola", "Que el agua no llegue al metal."]]),
    lista("Paso 2", 'Dejalo <em>24 horas</em>', [["Un día entero", "Que la calabaza se impregne bien."]]),
    lista("Paso 3", 'Raspá y <em>repetí</em>', [["Raspá suave el interior", "Con una cuchara, sin lastimar la calabaza."], ["Repetí una vez más", "Después, ya está listo para usar."]]),
    foto("El mate imperial", "De calabaza, forrado en cuero", "Con pie y virola cincelada. Viene en el Equipo Matero Completo.", C2 + "mate-2.jpg"),
    cierre("¿Te quedó alguna duda?", 'Escribinos <em>por WhatsApp</em>', "Te ayudamos con el curado."),
  ], `🧉 Cómo curar un mate de calabaza (guardalo 📌)

1. Llenalo con yerba usada y agua caliente (no hirviendo), sin pasar la virola.
2. Dejalo 24 horas.
3. Raspá suave el interior y repetí una vez más.

Y listo: ya podés empezar a matear. El mate imperial del Equipo Matero Completo es de calabaza, forrado en cuero, con pie y virola cincelada.`],
  ["1209", "1209-vs-armarlo-barato", "Este equipo vs. armarlo barato", [
    tapa("Antes de comprar", 'Este equipo <em>vs. armarlo barato</em>', "Lo barato sale caro cuando hay que comprarlo dos veces.", C2 + "combo.jpg", { pos: "center 70%" }),
    { tipo: "tabla", eyebrow: "La comparativa", titulo: 'Pieza <em>por pieza</em>', cols: ["Este equipo", "Genérico"], filas: [
      ["Estilo", "Todo combina en negro", "Piezas sueltas de distintos colores"], ["Mate", "Calabaza forrada en cuero", "Plástico o vidrio"],
      ["Bombilla", "Alpaca cincelada", "Metal común que se tapa"], ["Para llevarlo", "Bolso con lugar para todo", "Todo suelto en la mochila"], ["Compra", "Un pedido, una entrega", "Varias compras y envíos"] ] },
    foto("La bombilla", "Alpaca cincelada, con cuchara", "Para que no se tape.", C2 + "bombilla.jpg"),
    precio(),
    cierre("Un solo pedido", 'Todo tu mate, <em>en un solo bolso</em>', "Envíos a todo el país."),
  ], `⚖️ Este equipo vs. armarlo barato

✅ Todo combina en negro · ❌ piezas sueltas de distintos colores
✅ Mate de calabaza forrado en cuero · ❌ plástico o vidrio
✅ Bombilla de alpaca cincelada · ❌ metal común que se tapa
✅ Bolso con lugar para todo · ❌ todo suelto en la mochila
✅ Un pedido, una entrega · ❌ varias compras y envíos

Lo barato sale caro cuando hay que comprarlo dos veces.`],
  ["1210", "1210-a-quien-regalarselo", "¿A quién se lo regalo?", [
    tapa("🎄 Ideas de regalo", '¿A quién le regalo <em>un equipo matero</em>?', "Etiquetalo en los comentarios 👇", C2 + "bolso-foto.jpg", { pos: "center 60%" }),
    lista("Ideas", 'Para los que <em>no lo sueltan</em>', [["Al que se lleva el mate a todos lados", "El bolso tiene lugar para todo."], ["Al que ceba en la oficina", "Termo de 1 litro con pico cebador."], ["Al que siempre se olvida la yerba", "Yerbera con dosificador, siempre en el bolso."]], ),
    lista("Más ideas", 'Para los que <em>arrancan</em>', [["Al que se muda solo", "Un equipo completo para su primera ronda."], ["Al que recién se recibe", "Un regalo de los que duran."], ["Al amigo invisible", "Un regalo que no falla."]]),
    precio(),
    cierre("Para que llegue a Nochebuena", 'Pedilo antes del <em>martes 15</em>', "A las 18 h. Envíos a todo el país."),
  ], `🎁 ¿A quién le regalás un equipo matero? Etiquetalo 👇

• Al que se lleva el mate a todos lados
• Al que ceba en la oficina
• Al que siempre se olvida la yerba
• Al que se muda solo
• Al que recién se recibe
• Al amigo invisible

🎄 Para que llegue antes de Nochebuena, pedilo antes del martes 15 a las 18 h.`],
  ["1211", "1211-errores-que-arruinan-el-mate", "4 errores que arruinan tu mate", [
    tapa("Guardalo 📌", '4 errores que <em>arruinan tu mate</em>', "¿Cuántos hacés? Contanos 👇", C2 + "mate-mano.jpg", { pos: "center 45%" }),
    lista("Error 1 y 2", 'En <em>la ronda</em>', [["Agua hirviendo", "Quema la yerba y amarga el mate."], ["Mover la bombilla", "Se tapa y se lava la yerba."]].map((x) => ({ t: x[0], d: x[1], c: "no", n: "✕" }))),
    lista("Error 3 y 4", 'Después de <em>matear</em>', [["Dejar la yerba adentro", "Vacialo y enjuagalo después de usarlo."], ["Guardarlo mojado", "Dejalo secar boca abajo, al aire."]].map((x) => ({ t: x[0], d: x[1], c: "no", n: "✕" }))),
    foto("Bombilla con cuchara", "Que no se tape", "La bombilla de alpaca del equipo tiene cuchara para que no se tape.", C2 + "bombilla.jpg"),
    cierre("Equipo matero completo", 'Todo para cebar <em>como se debe</em>', "Termo con pico cebador, mate imperial y bombilla de alpaca."),
  ], `🧉 4 errores que arruinan tu mate (guardalo 📌)

❌ Agua hirviendo: quema la yerba.
❌ Mover la bombilla: se tapa y se lava la yerba.
❌ Dejar la yerba adentro después de usarlo.
❌ Guardarlo mojado: dejalo secar boca abajo, al aire.

¿Cuántos hacés? Contanos 👇`],
  ["1212", "1212-quedan-3-dias", "Quedan 3 días para pedirlo a tiempo", [
    tapa("🎄 Cuenta regresiva", 'Quedan <em>3 días</em> para pedirlo a tiempo', "Para que llegue antes de Nochebuena.", F + "f1.jpg", { pos: "center 35%", chip: "Navidad", chipColor: "rojo" }),
    CAL('Último día: <em>martes 15</em>, 18 h', "<b>En rojo, el último día para pedir. En verde, Nochebuena.</b> Sale ese mismo día y llega en 5 a 6 días hábiles."),
    lista("Cómo te llega", 'De tu compra <em>a tu casa</em>', [["Pedís antes de las 18 h", "Y sale ese mismo día."], ["Correo Argentino", "Con número de seguimiento."], ["5 a 6 días hábiles", "A todo el país."]]),
    precio(),
    cierre("Navidad 2026", 'Este año, <em>regalá un equipo matero</em>', "Pedilo antes del martes 15 a las 18 h.", "Pedilo hoy"),
  ], `⏳ Quedan 3 días para pedir tu equipo matero y que llegue antes de Nochebuena.

📅 Último día: martes 15 de diciembre, a las 18 h.
Sale ese mismo día y llega en 5 a 6 días hábiles, por Correo Argentino con seguimiento.`],
  ["1213", "1213-todo-entra-en-el-bolso", "Todo entra en el bolso", [
    tapa("A la plaza, al trabajo o de viaje", 'Todo entra <em>en el bolso</em>', "Mirá cómo se arma 👉", C2 + "bolso-foto.jpg", { pos: "center 60%" }),
    foto("El bolso", "Eco cuero, 33 × 24 × 11 cm", "Rígido, con costura blanca, solapa con remaches y correa de tela para llevarlo al hombro.", C2 + "bolso.jpg"),
    { tipo: "piezas", eyebrow: "Adentro va", titulo: 'Todo <em>el equipo</em>', fotos: [[C2 + "termo.jpg", "Termo 1 L"], [C2 + "mate.jpg", "Mate"], [C2 + "bombilla.jpg", "Bombilla"], [C2 + "latas.jpg", "Yerbera y azucarera"], [C2 + "termo-abierto.jpg", "Pico cebador"], [C2 + "combo.jpg", "Todo junto"]], sub: "Lo cargás, te lo colgás al hombro y salís en un minuto." },
    foto("Para llevar a todos lados", "En casa, en la plaza o de viaje", "Sin olvidarte nada.", C2 + "termo-exterior.jpg", { pos: "center 55%" }),
    cierre("Equipo matero completo", 'Salís de casa <em>en un minuto</em>', "Pedilo antes del martes 15 para que llegue a Nochebuena."),
  ], `👜 Todo entra en el bolso: termo de 1 litro, mate, bombilla, yerbera y azucarera.

El bolso es de eco cuero, rígido, con costura blanca, solapa con remaches y correa de tela (33 × 24 × 11 cm).
Lo cargás, te lo colgás al hombro y salís a la plaza, al trabajo o de viaje.

🎄 Para que llegue antes de Nochebuena, pedilo antes del martes 15 a las 18 h.`],
  ["1214", "1214-manana-ultimo-dia", "Mañana es el último día", [
    tapa("⏰ Último aviso", 'Mañana es <em>el último día</em>', "Para que tu equipo matero llegue antes de Nochebuena.", C2 + "mate-mano.jpg", { pos: "center 45%", chip: "Navidad", chipColor: "rojo" }),
    CAL('Pedilo hasta el <em>martes 15</em>, 18 h', "<b>Sale ese mismo día</b> y llega en 5 a 6 días hábiles, por Correo Argentino con seguimiento."),
    lista("Para pedirlo", 'En <em>3 pasos</em>', [["Elegí tu equipo", "En hogardigital.com.ar."], ["Agregalo al carrito", "Ahí ves el envío con tu código postal."], ["Pagá", "Con transferencia tenés 10% OFF."]]),
    precio(),
    cierre("Hasta mañana a las 18 h", 'Que llegue <em>a Nochebuena</em>', "Link en el perfil o escribinos por WhatsApp.", "Pedilo hoy"),
  ], `⏰ Mañana es el último día para pedir tu equipo matero y que llegue antes de Nochebuena.

📅 Martes 15 de diciembre, hasta las 18 h.
Sale ese mismo día y llega en 5 a 6 días hábiles.`],
  ["1215", "1215-hoy-ultimo-dia", "Hoy es el último día", [
    tapa("🎄 Hoy hasta las 18 h", 'Hoy es <em>el último día</em>', "Para que llegue antes de Nochebuena.", F + "f1.jpg", { pos: "center 35%", chip: "Último día", chipColor: "rojo" }),
    lista("Si lo pedís hoy", 'Antes de <em>las 18 h</em>', [["Sale hoy mismo", "Por Correo Argentino, con seguimiento."], ["Llega en 5 a 6 días hábiles", "Antes de Nochebuena."]]),
    precio(),
    cierre("Hoy hasta las 18 h", 'Que llegue <em>a Nochebuena</em>', "Pedilo en hogardigital.com.ar o escribinos por WhatsApp.", "Pedilo ahora"),
  ], `🎄 HOY es el último día: pedí tu equipo matero antes de las 18 h y llega antes de Nochebuena.

Sale hoy mismo por Correo Argentino, con número de seguimiento, y llega en 5 a 6 días hábiles.`],
  ["1216", "1216-regala-igual", "¿No llegaste para Navidad? Regalá igual", [
    tapa("¿Se te pasó la fecha?", 'Regalalo <em>igual</em>', "Un regalo que se usa todo el año no tiene fecha de vencimiento.", C2 + "bolso-foto.jpg", { pos: "center 60%" }),
    lista("Ideas", 'Para regalar <em>después</em>', [["Para Año Nuevo", "Empezar el año con su propio equipo."], ["Para Reyes", "El 6 de enero también se regala."], ["Para un cumpleaños", "Se usa todos los días."]]),
    lista("Cómo te llega", 'Si lo pedís <em>hoy</em>', [["Antes de las 18 h", "Sale ese mismo día."], ["5 a 6 días hábiles", "Por Correo Argentino, con seguimiento."]]),
    precio(),
    cierre("Equipo matero completo", 'Un regalo <em>de todo el año</em>', "Envíos a todo el país."),
  ], `🎁 ¿Se te pasó la fecha para Navidad? Regalalo igual.

Un equipo matero se usa todo el año: para Año Nuevo, para Reyes o para un cumpleaños.

📦 Si lo pedís hoy antes de las 18 h, sale ese mismo día y llega en 5 a 6 días hábiles.`],
  ["1217", "1217-regalo-para-vos", "Este año, el regalo es para vos", [
    tapa("Date un gusto", 'Este año, <em>el regalo es para vos</em>', "Porque tu termo viejo ya cumplió.", C2 + "termo-exterior.jpg", { pos: "center 55%" }),
    lista("Si te pasa esto", 'Es <em>tu señal</em>', [["Tu termo no tiene pico cebador", "Y cebás derramando."], ["Tu bombilla se tapa", "Y la ronda se corta."], ["Llevás todo suelto en la mochila", "El termo por un lado, la yerba por otro."]].map((x) => ({ t: x[0], d: x[1], c: "no", n: "✕" }))),
    lista("Con el equipo", 'Se <em>resuelve</em>', [["Termo de 1 litro con pico cebador", "Negro mate, con tapa de acero."], ["Bombilla de alpaca con cuchara", "Para que no se tape."], ["Bolso de eco cuero", "Con lugar para todo."]]),
    precio(),
    cierre("Date el gusto", 'Tu próxima ronda <em>empieza acá</em>', "Envíos a todo el país."),
  ], `🧉 Este año, el regalo es para vos.

¿Tu termo no tiene pico cebador? ¿Tu bombilla se tapa? ¿Llevás todo suelto en la mochila?

El Equipo Matero Completo trae termo de 1 litro con pico cebador, mate imperial, bombilla de alpaca con cuchara, yerbera, azucarera y un bolso de eco cuero para llevar todo junto.`],
  ["1218", "1218-preguntas-frecuentes", "Las preguntas que más nos hacen", [
    tapa("Antes de comprar", 'Las preguntas que <em>más nos hacen</em>', "Deslizá 👉", C2 + "combo.jpg", { pos: "center 70%" }),
    qa("Pregunta 1", "¿Trae yerba?", "No. Trae <b>bolso, termo, mate, bombilla, yerbera y azucarera</b>."),
    qa("Pregunta 2", "¿El mate es igual al de la foto?", "Es <b>artesanal</b>: no hay dos iguales y el dibujo de la virola puede variar levemente."),
    qa("Pregunta 3", "¿Cuánto sale el envío?", "Se calcula <b>en el carrito, con tu código postal</b>. Enviamos a todo el país por Correo Argentino."),
    qa("Pregunta 4", "¿Tiene garantía?", "Sí: <b>30 días</b> por falla de fabricación, daño o error en el envío. Y tenés <b>10 días para arrepentirte</b>."),
    cierre("¿Otra duda?", 'Escribinos <em>por WhatsApp</em>', "Te respondemos antes y después de comprar."),
  ], `❓ Las preguntas que más nos hacen sobre el Equipo Matero Completo:

¿Trae yerba? No: trae bolso, termo, mate, bombilla, yerbera y azucarera.
¿El mate es igual al de la foto? Es artesanal: el dibujo de la virola puede variar levemente.
¿Cuánto sale el envío? Se calcula en el carrito con tu código postal.
¿Tiene garantía? Sí, 30 días por falla, daño o error en el envío. Y 10 días para arrepentirte.

¿Te quedó otra? Escribila en los comentarios 👇`],
  ["1219", "1219-cuidar-tu-equipo", "Cómo cuidar tu equipo matero", [
    tapa("Guardalo 📌", 'Cómo cuidar <em>tu equipo matero</em>', "Para que te dure muchas rondas.", C2 + "latas-foto.jpg"),
    lista("El mate", 'Después de <em>cada ronda</em>', [["Vacialo enseguida", "No dejes la yerba adentro."], ["Enjuagalo con agua", "Sin detergente."], ["Secalo boca abajo", "Al aire, nunca guardado mojado."]]),
    lista("La bombilla y el termo", 'Limpios y <em>secos</em>', [["Bombilla", "Enjuagala con agua caliente después de usarla."], ["Termo", "Dejalo destapado para que se seque bien por dentro."]]),
    lista("Las latas y el bolso", 'Siempre <em>en orden</em>', [["Yerbera y azucarera", "Bien tapadas, para que no entre humedad."], ["Bolso", "Guardá las piezas secas."]]),
    cierre("Equipo matero completo", 'Un equipo <em>para muchas rondas</em>', "Envíos a todo el país."),
  ], `🧉 Cómo cuidar tu equipo matero (guardalo 📌)

Mate: vacialo enseguida, enjuagalo con agua y secalo boca abajo, al aire.
Bombilla: enjuagala con agua caliente después de usarla.
Termo: dejalo destapado para que se seque bien.
Latas: bien tapadas, para que no entre humedad.
Bolso: guardá las piezas secas.`],
  ["1220", "1220-detalles", "Los detalles que hacen la diferencia", [
    tapa("De cerca", 'Los detalles que <em>hacen la diferencia</em>', "Mirá cada pieza 👉", C2 + "mate.jpg"),
    foto("La virola", "Cincelada, una por una", "Es artesanal: el dibujo puede variar levemente.", C2 + "mate-2.jpg"),
    foto("El pico cebador", "Cebás sin derramar", "Sacás la tapa y cebás directo del pico.", C2 + "termo-abierto.jpg"),
    foto("El dosificador", "En la yerbera y la azucarera", "Con tapa de acero y forradas en eco cuero.", C2 + "latas.jpg"),
    foto("La costura", "Blanca, sobre eco cuero negro", "El bolso, con solapa con remaches y correa de tela.", C2 + "bolso.jpg"),
    cierre("Equipo matero completo", 'Todo combina, <em>pieza por pieza</em>', "Envíos a todo el país."),
  ], `🔍 Los detalles que hacen la diferencia:

✨ La virola cincelada del mate imperial (es artesanal, el dibujo puede variar).
🔥 El pico cebador del termo: sacás la tapa y cebás sin derramar.
🫙 El dosificador de la yerbera y la azucarera.
👜 La costura blanca sobre el eco cuero negro del bolso.`],
  ["1221", "1221-ronda-de-las-fiestas", "La ronda de las fiestas", [
    tapa("🎄 Se vienen las fiestas", 'La ronda <em>de las fiestas</em>', "Lo que no puede faltar cuando se junta la familia.", F + "f1.jpg", { pos: "center 35%" }),
    lista("No puede faltar", 'En la mesa <em>(y en la ronda)</em>', [["El que ceba", "Y no suelta el termo en toda la tarde."], ["El que lo quiere dulce", "Para eso está la azucarera."], ["El que pide “el último”", "Y nunca es el último."]]),
    lista("Y para que no se corte", 'La ronda <em>sigue</em>', [["Termo de 1 litro", "Para que no te levantes a cada rato."], ["Yerbera a mano", "Con dosificador, en el bolso."]]),
    cierre("¿Quién ceba en tu familia?", 'Etiquetalo <em>en los comentarios</em>', "Y si necesita equipo nuevo, está en el link del perfil."),
  ], `🎄 La ronda de las fiestas: ¿quién ceba en tu familia? Etiquetalo 👇

No puede faltar:
• El que ceba y no suelta el termo
• El que lo quiere dulce
• El que pide "el último"… y nunca es el último

Para que la ronda no se corte: termo de 1 litro, yerbera y azucarera, todo en el bolso.`],
  ["1222", "1222-como-comprar", "Cómo comprar en 3 pasos", [
    tapa("Fácil y seguro", 'Cómo comprar <em>en 3 pasos</em>', "Desde el celular, en un par de minutos.", C2 + "combo.jpg", { pos: "center 70%" }),
    lista("Paso a paso", 'En <em>hogardigital.com.ar</em>', [["Elegí tu equipo", "Link en el perfil."], ["Agregalo al carrito", "Ahí ves el envío con tu código postal."], ["Elegí cómo pagar", "Transferencia (10% OFF) o tarjeta, hasta 12 cuotas."]]),
    lista("Después", 'Lo <em>seguís</em>', [["Antes de las 18 h, sale ese día", "Por Correo Argentino."], ["Número de seguimiento", "Para saber dónde está."], ["5 a 6 días hábiles", "Y lo tenés en tu casa."]]),
    precio(),
    cierre("¿Preferís que te ayudemos?", 'Escribinos <em>por WhatsApp</em>', "Te guiamos en la compra."),
  ], `🛒 Cómo comprar tu equipo matero en 3 pasos:

1. Entrá a hogardigital.com.ar (link en el perfil) y elegí tu equipo.
2. Agregalo al carrito: ahí ves el envío con tu código postal.
3. Elegí cómo pagar: transferencia con 10% OFF o tarjeta, hasta 12 cuotas.

Si pedís antes de las 18 h, sale ese mismo día por Correo Argentino, con seguimiento.`],
  ["1223", "1223-regalo-de-todo-el-año", "Un regalo que se usa todo el año", [
    tapa("Regalos que duran", 'Un regalo que se usa <em>todo el año</em>', "No es para un día: es para cada mañana.", C2 + "mate-mano.jpg", { pos: "center 45%" }),
    lista("Todo el año", 'En cada <em>estación</em>', [["En verano", "A la plaza, la playa o la pileta, en el bolso."], ["En invierno", "Termo de 1 litro, para la ronda larga."], ["Todos los días", "En casa, en el trabajo o de viaje."]]),
    foto("Listo para usar", "Llega completo", "Bolso, termo, mate, bombilla, yerbera y azucarera. Solo falta la yerba.", C2 + "combo.jpg"),
    cierre("Equipo matero completo", 'El regalo <em>que no se guarda</em>', "Envíos a todo el país."),
  ], `🧉 Un regalo que se usa todo el año.

En verano, a la plaza o la playa en su bolso. En invierno, termo de 1 litro para la ronda larga. Y todos los días, en casa o en el trabajo.

Llega completo y listo para usar: solo falta la yerba.`],
  ["1224", "1224-feliz-nochebuena", "Feliz Nochebuena", [
    tapa("🎄 24 de diciembre", '¡Feliz <em>Nochebuena</em>!', "Que esta noche haya ronda, mesa larga y gente que querés.", C2 + "mate-mano.jpg", { pos: "center 45%" }),
    cierre("De parte de Hogar Digital", 'Gracias por <em>elegirnos</em>', "Felices fiestas 🎄", "Felices fiestas"),
  ], `🎄 ¡Feliz Nochebuena!

Que esta noche haya ronda, mesa larga y gente que querés. Gracias por elegirnos este año.

— Hogar Digital`],
  ["1225", "1225-feliz-navidad", "Feliz Navidad", [
    tapa("25 de diciembre", '¡Feliz <em>Navidad</em>!', "Para la ronda de hoy: termo lleno y mate rico.", F + "f1.jpg", { pos: "center 35%" }),
    cierre("De parte de Hogar Digital", 'Felices <em>fiestas</em>', "Gracias por acompañarnos.", "🎄"),
  ], `🎄 ¡Feliz Navidad!

Para la ronda de hoy: termo lleno y mate rico. Gracias por acompañarnos.

— Hogar Digital`],
  ["1226", "1226-te-regalaron-plata", "¿Te regalaron plata? Date este gusto", [
    tapa("Después de las fiestas", '¿Te regalaron plata? <em>Date este gusto</em>', "Un equipo nuevo, para vos.", C2 + "bolso-foto.jpg", { pos: "center 60%" }),
    { tipo: "piezas", eyebrow: "Qué trae", titulo: 'Seis piezas, <em>un solo equipo</em>', fotos: [[C2 + "bolso.jpg", "Bolso"], [C2 + "termo.jpg", "Termo 1 L"], [C2 + "mate.jpg", "Mate"], [C2 + "bombilla.jpg", "Bombilla"], [C2 + "latas.jpg", "Yerbera y azucarera"], [C2 + "combo.jpg", "Todo junto"]], sub: "Solo te falta la yerba 🧉" },
    precio(),
    cierre("Para vos", 'Tu próxima ronda <em>empieza acá</em>', "Si lo pedís hoy, llega en 5 a 6 días hábiles."),
  ], `🎁 ¿Te regalaron plata para Navidad? Date este gusto.

El Equipo Matero Completo: bolso de eco cuero, termo de 1 litro con pico cebador, mate imperial, bombilla de alpaca, yerbera y azucarera.`],
  ["1227", "1227-mateadas-de-verano", "Mateadas de verano", [
    tapa("☀️ Se viene el verano", 'Mateadas <em>de verano</em>', "Plaza, playa, río o pileta: todo entra en el bolso.", C2 + "termo-exterior.jpg", { pos: "center 55%" }),
    lista("Checklist", 'Para salir <em>en un minuto</em>', [["Termo lleno", "De 1 litro, con manija."], ["Yerbera cargada", "Con dosificador."], ["Mate y bombilla", "Bien secos y listos."], ["Todo en el bolso", "Correa al hombro y listo."]]),
    foto("El bolso", "Te lo colgás al hombro", "Eco cuero, 33 × 24 × 11 cm, con lugar para todo.", C2 + "bolso-foto.jpg", { pos: "center 60%" }),
    cierre("¿A dónde lo llevás?", 'Contanos <em>en los comentarios</em>', "Plaza, playa, río o pileta."),
  ], `☀️ Mateadas de verano: plaza, playa, río o pileta.

Checklist para salir en un minuto:
✅ Termo lleno
✅ Yerbera cargada
✅ Mate y bombilla
✅ Todo en el bolso, y al hombro

¿A dónde lo llevás vos? 👇`],
  ["1228", "1228-precio-claro", "El precio, claro", [
    tapa("Sin vueltas", 'El precio, <em>claro</em>', "Cuánto sale, cómo pagás y cuánto ahorrás.", C2 + "combo.jpg", { pos: "center 70%" }),
    precio(),
    lista("Medios de pago", 'Elegí cómo <em>pagar</em>', [["Transferencia o depósito", "10% OFF: te queda en $98.982.", "💸"], ["Tarjeta", "Hasta 12 cuotas de $16.277,04.", "💳"], ["Compra protegida", "Tus datos cuidados durante toda la compra.", "🔒"]]),
    lista("El envío", 'A todo <em>el país</em>', [["Correo Argentino", "Con número de seguimiento."], ["El costo", "Se calcula en el carrito con tu código postal."]]),
    cierre("Equipo matero completo", 'Todo el equipo, <em>un solo pedido</em>', "Link en el perfil."),
  ], `💲 El precio, claro:

Equipo Matero Completo con Bolso: $109.980.
Con transferencia o depósito: $98.982 (10% OFF).
Con tarjeta: hasta 12 cuotas de $16.277,04.

📦 Envío a todo el país por Correo Argentino, con seguimiento. El costo se calcula en el carrito con tu código postal.`],
  ["1229", "1229-año-nuevo-equipo-nuevo", "Año nuevo, equipo nuevo", [
    tapa("🥂 Se termina el año", 'Año nuevo, <em>equipo nuevo</em>', "Arrancá el 2027 con todo tu mate en un solo bolso.", F + "f1.jpg", { pos: "center 35%" }),
    lista("Para el 2027", 'Tus <em>propósitos</em>', [["Matear más al aire libre", "Todo entra en el bolso."], ["Dejar de cargar todo suelto", "Cada pieza tiene su lugar."], ["Un mate que da gusto mostrar", "Todo combina en negro."]]),
    precio(),
    cierre("Para el año nuevo", 'Tu próxima ronda <em>empieza acá</em>', "Si lo pedís hoy, llega en 5 a 6 días hábiles."),
  ], `🥂 Año nuevo, equipo nuevo.

Propósitos para el 2027:
• Matear más al aire libre
• Dejar de cargar todo suelto
• Un mate que da gusto mostrar

Todo tu mate, en un solo bolso.`],
  ["1230", "1230-6-razones", "6 razones para elegirlo", [
    tapa("En resumen", '6 razones para elegir <em>este equipo</em>', "Deslizá 👉", C2 + "combo.jpg", { pos: "center 70%" }),
    lista("Razones 1 a 3", 'Lo que <em>trae</em>', [["Seis piezas en un solo equipo", "Bolso, termo, mate, bombilla, yerbera y azucarera."], ["Mate imperial de calabaza", "Forrado en cuero, con virola cincelada."], ["Termo de 1 litro con pico cebador", "Negro mate, con tapa de acero."]]),
    lista("Razones 4 a 6", 'Cómo lo <em>comprás</em>', [["10% OFF con transferencia", "Te queda en $98.982."], ["Envíos a todo el país", "Por Correo Argentino, con seguimiento."], ["30 días de garantía", "Y 10 días para arrepentirte."]]),
    cierre("Equipo matero completo", 'Todo tu mate, <em>en un solo bolso</em>', "Link en el perfil."),
  ], `✅ 6 razones para elegir el Equipo Matero Completo:

1. Seis piezas en un solo equipo.
2. Mate imperial de calabaza, forrado en cuero.
3. Termo de 1 litro con pico cebador.
4. 10% OFF pagando con transferencia.
5. Envíos a todo el país, con seguimiento.
6. 30 días de garantía y 10 días para arrepentirte.`],
  ["1231", "1231-feliz-año-nuevo", "Feliz año nuevo", [
    tapa("🥂 31 de diciembre", '¡Feliz <em>año nuevo</em>!', "Gracias por cada ronda compartida en este 2026.", C2 + "mate-mano.jpg", { pos: "center 45%" }),
    cierre("De parte de Hogar Digital", 'Nos vemos <em>en el 2027</em>', "Que el año nuevo venga con muchas mateadas.", "¡Feliz 2027!"),
  ], `🥂 ¡Feliz año nuevo!

Gracias por cada ronda compartida en este 2026. Que el 2027 venga con muchas mateadas.

— Hogar Digital`],
];

const SALUDO = new Set(["1224", "1225", "1231"]);
const carruseles = D.map(([f, carpeta, nombre, placas, cap]) => ({ carpeta: "dic/" + carpeta, nombre, placas, caption: cap + (SALUDO.has(f) ? `\n\n${HT}` : PIE) }));

// Historias de los días que no tienen (sáb 5, dom 6 y del 15 al 31): 1) pregunta para la encuesta, 2) un dato del equipo, 3) aviso del post.
const FOTOS = [["El bolso", "Eco cuero, con lugar para todo", C2 + "bolso.jpg"], ["El termo", "1 litro, con pico cebador", C2 + "termo-abierto.jpg"], ["El mate", "Imperial, forrado en cuero", C2 + "mate.jpg"],
  ["La bombilla", "Alpaca cincelada, con cuchara", C2 + "bombilla.jpg"], ["Las latas", "Yerbera y azucarera", C2 + "latas.jpg"], ["Foto real", "Así llega a tu casa", C2 + "combo.jpg"]];
const PREG = {
  "1205": ["¿Cuántos mates tomás <em>por día</em>?", "Menos de 5 · Perdí la cuenta 🧉"], "1206": ["¿Amargo <em>o dulce</em>?", "Amargo · Dulce"],
  "1215": ["¿Ya tenés el regalo <em>de Navidad</em>?", "Sí · Todavía no 😬"], "1216": ["¿Regalás <em>en Reyes</em>?", "Sí · No"],
  "1217": ["¿Tu termo <em>ya cumplió</em>?", "Sí, está pidiendo reemplazo · Todavía aguanta"], "1218": ["¿Qué querés saber <em>del equipo</em>?", "Preguntanos en la caja 👇"],
  "1219": ["¿Secás el mate <em>boca abajo</em>?", "Siempre · Nunca lo pensé"], "1220": ["¿Qué pieza te gusta <em>más</em>?", "El mate · El termo"],
  "1221": ["¿Quién ceba <em>en tu familia</em>?", "Yo · Otro 👀"], "1222": ["¿Comprás <em>online</em>?", "Siempre · A veces"],
  "1223": ["¿Matear en verano <em>también</em>?", "Todo el año · Solo en invierno"], "1224": ["¿Hay ronda <em>esta noche</em>?", "Obvio · Este año no"],
  "1225": ["¿Cómo arrancás <em>la Navidad</em>?", "Con mate · Con sidra 🥂"], "1226": ["¿Te regalaron <em>algo matero</em>?", "Sí · No 😢"],
  "1227": ["¿A dónde llevás <em>el mate</em>?", "Plaza o playa · Pileta"], "1228": ["¿Cómo preferís <em>pagar</em>?", "Transferencia · Tarjeta"],
  "1229": ["¿Tu propósito <em>para el 2027</em>?", "Matear más · Ordenarme"], "1230": ["¿Cómo fue tu año <em>en mates</em>?", "Muchos · Demasiados 🧉"],
  "1231": ["¿Último mate <em>del año</em>?", "Ya lo tomé · Me falta"],
};
const historias = [];
let k = 0;
for (const [f, carpeta, nombre] of D) {
  if (!PREG[f]) continue;
  const [p, r] = PREG[f];
  const ft = FOTOS[k++ % FOTOS.length];
  historias.push({ archivo: `${f}-1`, tipo: "portada", eyebrow: SALUDO.has(f) ? "🎄 Felices fiestas" : "Pregunta rápida", titulo: p, sub: `Respondé en la encuesta 👇<br><b>${r}</b>`, pie: "🎄 @hogardigitaltiendaonline" });
  historias.push({ archivo: `${f}-2`, tipo: "foto", chip: ft[0], chipColor: ft[0] === "Foto real" ? "oro" : "", titulo: ft[1], sub: "Equipo Matero Completo · $98.982 con transferencia", img: ft[2], pie: "🎄 Link en el perfil" });
  historias.push({ archivo: `${f}-3`, tipo: "foto", chip: SALUDO.has(f) ? "🎄 Nuevo post" : "Nuevo post", titulo: nombre, sub: "Miralo en el perfil 👀", img: `public/ig/hd/dic/${carpeta}/1.jpg`, pie: "🎄 @hogardigitaltiendaonline" });
}

module.exports = { carruseles, historias };
