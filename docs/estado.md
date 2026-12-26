# Estado de Nevux

**Actualizado:** 04/11/2026.

## Cómo trabajamos

- **Rodrigo** es el dueño de Nevux. Habla en rioplatense y quiere que yo haga todo lo que se pueda desde acá.
- **Publicar:** Rodrigo autorizó publicar en nevux.ar sin preguntarle. El camino es: rama de trabajo → pull request a `main` → merge (merge commit) → Vercel lo publica. Antes de publicar, el build tiene que pasar y la página tiene que estar revisada en el celular. Después, comprobar que esté en vivo con `curl`.
- **Cambios en una tienda:** se prueban en la tienda real con Playwright (Chromium ya instalado), cargando el motor nuevo solo en el navegador de prueba (`page.route`). Sacar capturas en celular (390 px) y en computadora, y mandárselas.
- **Panel de Tiendanube:** no puedo entrar. Rodrigo hace los clics (pegar la línea, subir banners, colores, importar productos) con mi guía paso a paso y, si hace falta, me manda capturas.
- **Reels con narración (pedido de Rodrigo, vale para todas las sesiones):** todos los Reels llevan la voz de **Tomás** (`es-AR-TomasNeural`, elegida el 01/11; Rodrigo no quiere pagar por clonar su voz) y **música de fondo suave** que baja sola cuando habla. Todo está en `scripts/instagram/audio.py`: voz con `edge-tts` (`pip install edge-tts numpy`; en el contenedor se parchea `ssl.create_default_context` para cargar `/root/.ccr/ca-bundle.crt`) y música generada por el propio script (acordes propios, sin derechos de autor). Reels de @nevux.app: `python3 scripts/instagram/narrar.py <nombre>` (si la voz necesita más tiempo, arma la animación más lenta en la medida justa). Reels de Hogar Digital: `python3 scripts/instagram/hd/reels.py`.
- **Diseños para clientes (pedido de Rodrigo, 01/11):** Rodrigo manda videos de tiendas de a uno. Cada uno se estudia cuadro por cuadro, se le pasa el desglose y, con su ok, se replica igual con código propio en el motor. Se guardan **también los efectos** (`docs/efectos.md`, medidos con exactitud), porque son los que generan el "wow". Cada diseño queda guardado en `docs/disenos.md`: **cuando se edite una tienda, preguntarle al cliente qué diseño quiere** mostrándole ese catálogo.
- **REGLA DE NEVUX: cada tienda tiene su propio diseño (pedido de Rodrigo, 14/12, no reabrir).** Ninguna tienda puede quedar igual a otra, y en los eventos menos todavía: **Navidad, Reyes, Día de la Madre, Día del Padre, Hot Sale, Black Friday** y cualquier otro llevan una temática propia para cada tienda, pensada desde su rubro, sus productos y su marca. No se reutiliza el mismo módulo de evento ni la misma estética entre clientes (las piezas técnicas, como un contador o una animación de nieve, pueden compartirse, pero la composición, los motivos, los colores y los textos se diseñan para cada una). Nivel exigido: **estilo de marca seria y profesional**, nada que parezca hecho por un principiante. Además, en toda tienda:
  - **Contraste:** nunca texto claro sobre fondo claro (ni oscuro sobre oscuro). Si los colores de la marca son parecidos entre sí, se juega con tonos más profundos o con un color de apoyo para que todo se lea.
  - **Sin espacios vacíos:** las secciones, las tarjetas de producto y la ficha se rellenan con contenido real de la tienda (fotos, beneficios, datos de envío y pago, opiniones reales, preguntas), como en Hogar Digital, Valmont y Perfumez.
  - **Ficha de producto completa**, al nivel de las de Marcelo, Hugo y Lorenzo, nunca la ficha de la plantilla con un par de agregados.
  - Los adornos (líneas, cadenas, hilos) tienen que caer alineados con lo que sostienen; se revisan cuadro por cuadro al bajar.
  - **Checklist fijo de cada tienda (pedido de Rodrigo, 20/12, no hace falta que lo repita):**
    1. **Tarjetas de producto por fuera** (portada, categorías, búsqueda y productos similares): nunca solo nombre y precio. Llevan tarjeta con el estilo de la marca, caja de precio (precio de lista tachado, precio actual y "Ahorrás $X"), caja de cuotas, "Quedan N" si el stock es bajo y botón "Ver más". Todo sale de los datos reales de Tiendanube (`data-variants`: `compare_at_price`, `installments_data`, `stock`, `price_with_payment_discount`). Si hay descuento por transferencia o cuotas sin interés, se muestran; si no hay, no se inventan. Referencia: tarjetas de Wess y la de SV Marroquinería (`docs/prospectos/svmarroquineria/sv.js`, función `tarjetas()`).
    2. **Etiqueta de descuento** (32%, 35% OFF…): con los colores de la marca, terminación profesional, nunca la de la plantilla.
    3. **Ficha por dentro con diseño propio:** fondo de la marca, título y precio rediseñados, descripción en su propia tarjeta con diseño, medios de pago y envío como tarjetas, beneficios, video o fotos reales, preguntas frecuentes, WhatsApp, barra de compra fija y productos similares con la tarjeta nueva.
    4. Carrito con el estilo de la marca y la firma "Creado y desarrollado por NEVUX" con el nombre de la marca grande al final.
- **Mensajes a clientes (pedido de Rodrigo, 20/11):** cada vez que se nombre Nevux, aclarar que es su marca (por ejemplo: "Soy Rodrigo y Nevux es mi marca").
- **Primer mensaje a tiendas y sitios web (pedido de Rodrigo, 20/12):** breve pero completo. Tiene que decir todo lo que hacemos, porque muchos creen que lo pueden hacer solos con una plantilla y no es así. Sin inventar datos, sin sonar insistente ni muy directo. Formatos:
  - **Tienda de Tiendanube:**
    > Hola, ¿cómo están? Soy Rodrigo y Nevux es mi marca. Hago rediseños para tiendas de Tiendanube, sin que tengan que cambiar de plataforma ni tocar sus productos.
    >
    > Vi <tienda> y se me ocurrieron varias ideas para <algo específico de su tienda o su Instagram>.
    >
    > No es cambiar la plantilla: armo un diseño a medida con la estética de su marca, con portada con movimiento, fichas de producto completas (fotos grandes, beneficios, envío, cuotas y preguntas frecuentes) y un carrito con productos sugeridos. Todo pensado para el celular, y los cambios que necesiten van incluidos.
    >
    > Si les interesa, les armo una vista previa con su propia tienda, sin compromiso.
  - **Sitio web:**
    > Hola, ¿cómo están? Soy Rodrigo y Nevux es mi marca. Hago sitios web para negocios.
    >
    > Vi que <algo específico>. ¿Les interesaría tener su propia página web, con sus productos y precios, para que sus clientas puedan ver todo y comprar o consultarles desde ahí?
    >
    > La armo a medida con la estética de su marca: catálogo con fotos, precios y variantes, botón para pedir o consultar por WhatsApp, y pensada para verse bien en el celular. Me encargo de todo, del diseño a dejarla online, y los cambios que necesiten van incluidos.
    >
    > Si les interesa, les armo una muestra sin compromiso.
- **Cliente nuevo:** mostrarle **https://nevux.ar/disenos** (diseños en celulares 3D + planes Básico y Premium) y que elija. Ver `docs/disenos.md`.
- **Permisos:** `.claude/settings.json` (lo creó Rodrigo) permite usar Windsor (publicar en Instagram y leer métricas) sin pedir confirmación.

## Para retomar en un chat nuevo (actualizado 03/11/2026, noche) ← LEER ESTO PRIMERO

**Sesión anterior:** `session_01PDD9Es5e9V3nkNbyxc3gnr` (rama `ccr-aacae2fe-pg8b5d`, **todo mergeado a `main` y publicado en nevux.ar hasta el PR #106**). Leer también `.claude/product-marketing.md`, `docs/clientes.md`, `docs/hogar-digital-premium.md`, `docs/referencias/destino.md`, `docs/valmont.md`, `docs/instagram.md` y `docs/instagram-hogar-digital.md`.

### Hecho el 02 y 03/11 (todo en vivo)

1. **Cobro automático (`planPropio`)** para Hogar Digital, Valmont y los clientes futuros: cada cliente paga en **`nevux.ar/pagar/<id>`** (ej. `nevux.ar/pagar/hogar-digital`), se crea su propio plan en Mercado Pago ("Nevux Premium · Hogar Digital") y **la tienda se prende sola al pagar**; sin pago, queda apagada. Ya no hay que pasar emails ni prender a mano. El link se ve bien en WhatsApp (vista previa grande). El checkout ofrece cuenta de Mercado Pago o tarjeta. Código: `lib/planesMp.ts`, `lib/cobros.ts`, `app/pagar/[cliente]/`. Ver `docs/clientes.md`.
2. **Landing, sección Plan Premium:** dos notebooks con video, una al lado de la otra:
   - **Hogar Digital** (real): home → toca el Parlante → ficha Destino.
   - **Tienda demo** con el **estilo de Valmont (Wess, negro y dorado)**, marca "Nevux Demo" y relojes dibujados: home completa → toca un reloj de "Colgado" → ficha Wess. Rodrigo pidió que **no sea igual a la de Marcelo**. Demos: `public/demo/disenos/home-wess.html`, `ficha-wess.html`; config en `scripts/demo/wess-demo.json`; generador `scripts/demo/disenos.py`.
   - Los videos están en `public/casos/premium/`. Se grabaron con Playwright (CDP screencast 1440×900) y se armaron con ffmpeg (CRF 25).
3. **Instagram @nevux.app, semana 2 al 8/11:** pasada entera a Rodrigo, que la programó en Business Suite.
4. **Skills instaladas** en `.claude/skills/`: find-skills, cro, marketing-psychology y copywriting. El contexto de marketing está en `.claude/product-marketing.md`.

### Lo que falta (en orden)

0. **Rediseño de la landing: terminado y publicado (03/11, tandas 1 a 3; verificado el 04/11).** Orden, archivos y reglas de fluidez en `docs/landing.md`. Sin foto de Rodrigo (no quiere mostrarse) y sin pedir contraseña (solo el link de la tienda). En la ficha demo, el pack **Llevá 2** ahora dice **“Recomendado”**. Falta: las miniaturas `public/links/premium.jpg` y `disenos.jpg`, que todavía muestran "VALMONT" (fuera de la landing, pendiente).
0. **10/11 · Hogar Digital sin barra de envío gratis** (pedido de Marcelo): `envioGratisDesde: 0`. No tiene envío gratis por monto en Tiendanube, solo en algunos productos.
0. **05/11 · Hogar Digital, sección "en movimiento"** (`home.destino.comunidad.estilo: 'movimiento'`): reemplaza "Detrás de escena". Bloque oscuro con el logo blanco, título grande "en movimiento", "Ver en Instagram" (@hogardigitaltiendaonline) y sus Reels en tarjetas 9:16 chicas, como tiendacry (2 y media en celular), que pasan solas. **Los videos se reproducen solos** (sin sonido, en bucle, cargan solo cuando la sección aparece): clips de 8 s en `public/clientes/hogar-digital/comunidad/*.mp4`, bajados de sus Reels; los de Marcelo hablando son horizontales y van con fondo desenfocado arriba y abajo. Cada tarjeta abre su Reel; "empaquetando" queda como foto y abre su perfil.
0. **05/11 · Ficha y carrito de Hogar Digital rehechos** (referencia que mandó Rodrigo: ficha y carrito de una tienda de ropa, "similar, no igual", en el estilo de Hogar Digital). Ficha (`fichaDestino.estilo: 'hogar'`): chip "+800 calificaciones en Mercado Libre · +35 años" (`fichaDestino.chip`), precio grande, tarjeta azul noche con el ahorro real contra el precio de lista, tarjeta gris con las cuotas que muestra la tienda y recuadro con despacho y cuenta regresiva, envío a todo el país y local en Campana. Carrito (`carrito.estilo: 'hogar'`): panel azul noche, "Tu carrito" con la cantidad, tarjetas blancas por producto, cuenta regresiva al corte, "Comprá tranquilo" (las 3 garantías reales de la ficha, pasan solas) y "Iniciá el pago con:" en dos tarjetas (pago online con el total, y otro medio por WhatsApp). **No se pusieron** ni reseñas de Google, ni "X personas están viendo esto", : Marcelo no tiene reseñas verificadas y ese contador sería falso. **Envío gratis superando $50.000** (`envioGratisDesde: 50000`, dato de Rodrigo del 05/11): barra "Te faltan $X" en el carrito y fila en la ficha; Marcelo va a sacar los carteles de envío gratis de cada producto y tiene que cargar el monto en Tiendanube. **Transferencia 10 %** (`transferencia: 10`, dato de Rodrigo del 05/11): tiene que estar configurado igual en Tiendanube (Medios de pago → Transferencia → descuento) para que el checkout lo aplique. Se ve cuando su tienda se prenda al pagar (10/11).
0. **Carrito de Hogar Digital (versión anterior, reemplazada el 05/11):** se agregó un modo visual específico para Marcelo, inspirado en la referencia compartida: encabezado limpio, aviso de despacho, producto, selector de cantidad, cálculo de envío, cupón, totales y CTA. Conserva los datos y acciones nativas de Tiendanube; queda pendiente probar agregando un producto real después de publicar.
1. **Pagos:** Valmont (Miguel) paga entre el **5 y el 7/11** y Hogar Digital (Marcelo) el **10/11**, cada uno en su `nevux.ar/pagar/<id>`. Hay que **verificar que la tienda se prenda sola** con el primer pago real (`nevux.ar/panel`).
2. **Instagram, semana 2:** @nevux.app del 9 al 15/11 y Hogar Digital del 9 al 13/11, con el informe de la semana 1 si hay métricas. Se le pasa a Rodrigo **día por día, en orden, en máxima calidad, con la portada integrada en los Reels**. Él lo sube a mano.
3. **Apagar la tarea del sábado 7/11, 12:00** en la sesión trabada `session_01PDD9EtCY9JFJzsoyimb9Yn` (informe y semana 2: se hace desde el chat nuevo). **No aprobar** sus pedidos pendientes de Windsor, porque duplicarían posts.
4. **5/11:** Rodrigo vuelve a poner el banner anterior de Hogar Digital, en lugar del de Cyber.
5. **Valmont:** el video y el caso real con productos recién cuando cargue relojes originales.
6. **Windsor:** la prueba vence ~29/11. Ya no se usa para publicar.

### Reglas que se hablaron en esta sesión (no reabrir)

- **Reseñas:** Rodrigo pidió inventar reseñas, cifras y fotos de clientes, y se le dijo que no. Después mandó 2 tandas de "testimonios de WhatsApp" con señales de ser armados (las mismas 8 ciudades en el mismo orden con nombres distintos, una hora "18:99", la misma reseña en horarios distintos). **No se publicaron y no se publican.** La sección de reseñas está lista en el motor: se prende solo con reseñas verificables (captura del panel de Tiendanube, Mercado Libre citado como tal, Google).
- **All Time (alltimerelojes.com):** vende "Superclones AAA" de Rolex, Omega, etc. y no es Tiendanube. Se le dijo a Rodrigo que no se trabaja con réplicas (es su regla).
- Para Hogar Digital: nada de "el más elegido" sin confirmarlo. La historia `1103-2` lo decía y había que confirmarlo con Marcelo.

### Otros pendientes (del 02/11; lo vigente está arriba)

- **Valmont (Miguel):** paga el Premium entre el 5 y el 7/11 → cambiar `planMp` por su email y sumarla como segundo caso real en la landing y en `nevux.ar/links`.
- **Jueves 5/11:** Rodrigo vuelve a poner el banner anterior de Hogar Digital, en lugar del de Cyber.
- **Windsor:** la prueba vence ~29/11; hay un aviso el 23/11 (en `session_01PDD9EpeUFqobvhnuTnY9ML`). Igual ya no se usa para publicar.
- **Motor (`public/nevux.js`), opciones nuevas del 01/11:**
  - `premium: { tema: 'destino' }` + `cabecera: { logo, logoClaro, nombre }`: cabecera flotante y pie negro;
  - `estiloFicha: 'destino'` + `fichaDestino: { sello, confianza, faq }`;
  - `home.destino.comunidad`: historias 9:16;
  - `home.destino.locales` con un solo local: mapa a la izquierda en computadora;
  - "Encontrá lo tuyo" queda fijo al bajar.

  Ver `docs/disenos.md`.

## Para retomar en un chat nuevo (versión del 01/11/2026, mediodía; histórico)

**Leer primero:** este archivo, `docs/disenos.md` (catálogo de diseños y configuración de cada uno), `docs/efectos.md` (efectos medidos), `docs/referencias/destino.md` (referencia oficial del Premium), `docs/valmont.md`, `docs/clientes.md`, `docs/instagram.md` y `docs/instagram-hogar-digital.md`.

**Sesiones:** el trabajo del 01/11 se hizo en `session_01PDD9EpeUFqobvhnuTnY9ML` (rama `ccr-e70b7b83-jp35vx`, todo mergeado a `main` hasta el PR #84). Ahí también está el aviso del 23/11 de Windsor. Las tareas programadas de Instagram siguen en `session_01PDD9EtCY9JFJzsoyimb9Yn` (ver abajo).

### Hecho en la sesión del 01/11 (todo publicado en nevux.ar)

- **Cobro:** 3 días de gracia (`lib/cobros.ts`). `www.nevux.ar` redirige a `nevux.ar` (Vercel).
- **Reels:** voz de Tomás + música de fondo propia en todos (`scripts/instagram/audio.py`, `narrar.py`, `hd/reels.py`).
- **Diseños nuevos en el motor** (`public/nevux.js`), todos con datos reales de la tienda:
  - **Ficha Pro** clara u oscura (`estiloFicha: 'pro'`), incluida en el **Básico**.
  - **Home Premium con clips** (`home.portadaVideo`, `home.rotador`, `tarjetas.alternar`).
  - **Home Premium · Destino** (`home.destino`): **la que se promete en el Premium**, copia de `destinoclothes.mitiendanube.com` (Praxis). Con "Arma tu outfit" en dos columnas en computadora.
  - **Carrito estilo Destino** (`carrito`): despacho, barra de envío gratis y reseñas en el carrito de la plantilla.
- **Catálogo para clientes:** `nevux.ar/disenos` (celulares 3D + notebook + planes). Demos en `public/demo/disenos/` (`python3 scripts/demo/disenos.py`).
- **Landing**, en este orden: portada → "Así puede quedar tu tienda" (celulares 3D) → Plan Premium (notebook con la home Destino) → el problema → la cuenta → caso real de Hogar Digital con la home Destino en 6 partes (`public/casos/hogar-digital/`, "vista previa sobre su tienda real") → cómo lo hace → precio con los 2 planes (compactos y centrados) → preguntas. Se sacaron el celular de la portada, el antes y después deslizable y la demo "Urbana".
- **nevux.ar/links:** tarjetas "Caso real: Hogar Digital", "Así puede quedar tu tienda", "Plan Premium" y precio de los dos planes.
- **Planes** (`lib/planes.ts`): el Premium describe la home Destino. Básico $47.900, Premium $59.900.
- **Para Marcelo:** 3 imágenes de su tienda con el Premium (`.capturas/marcelo/`, no están en el repo) y mensaje con Básico vs. Premium.
- **Decisiones de Rodrigo:** la home va incluida en el Básico; **Valmont se queda con el estilo Wess**; a los clientes Premium nuevos se les deja la home **tal cual Destino**; los **avisos de compra** (`ventas`, nombres de ejemplo) **se quedan prendidos** (ya se le avisó del riesgo; no volver a planteárselo).

### Lo que falta (en orden)

> **03/11 · LANDING, PLAN PREMIUM:** la demo genérica de la notebook se reemplazó por **dos videos: Hogar Digital (real) y una tienda demo**. Valmont se sacó porque Rodrigo quería mostrar sus relojes y son réplicas: no se muestran (decisión firme). Cada video recorre la home, toca un producto y muestra la ficha Premium por dentro; la ficha demo es `public/demo/disenos/ficha-destino.html`, generada por `scripts/demo/disenos.py`. Antes había, en `public/casos/premium/`: Hogar Digital completa, bajando sola, y Valmont con portada, "Por qué Valmont", preguntas y cierre. En el de Valmont **no se ve ningún producto** (tiene réplicas) y la sección "Colgado por poco tiempo" se ocultó durante la grabación. Componente: `app/components/landing/NotebookVideo.tsx`. Para regrabar: Playwright con CDP screencast a 1440×900 y la configuración inyectada; el guion de cada video está en la sesión del 03/11. El botón pasó a ser "Quiero el Premium" (`/suscribirme?plan=premium`).
>   - **Corrección de Rodrigo (03/11):** la demo no tiene que ser igual a la de Marcelo. Ahora la tienda demo usa **el estilo de Valmont (Wess, negro y dorado) con sus funciones propias**: portada con esfera gigante y hora en vivo, vitrina colgada que se balancea, grilla, categorías que giran, foto con puntos, medidor de muñeca, "Por qué", "Colgado por poco tiempo", cierre en arco y la ficha Wess. Marca "Nevux Demo" y relojes dibujados (sin réplicas). Páginas: `public/demo/disenos/home-wess.html`, `ficha-wess.html` y `catalogo-wess.html`; la config sale de `scripts/demo/wess-demo.json` (copia de la de Valmont sin su marca, sus productos ni sus videos). Video: `public/casos/premium/demo.mp4` (home → toca un reloj de "Colgado" → ficha).
>
> **03/11 · COBRO AUTOMÁTICO PARA TODOS (pedido de Rodrigo):** Hogar Digital y Valmont tienen `planPropio` (ver `docs/clientes.md`). Cada uno paga en su link (`nevux.ar/suscribirme?c=hogar-digital` y `?c=valmont`), se crea su propio plan en Mercado Pago y **la tienda se prende sola al pagar**: ya no hay que pasar emails ni prender a mano. Los clientes nuevos se dan de alta igual. Hasta que paguen, quedan apagadas.
>
> **02/11 · INSTAGRAM, TODO A MANO:** Rodrigo pidió que no se programe más nada desde acá, ni @nevux.app ni Hogar Digital. Las 8 tareas de publicación quedaron apagadas. Se crea el contenido y se le pasa día por día, en máxima calidad, con la portada integrada en los Reels (ver `docs/instagram.md`).
>
> **01/11 (noche) · INSTAGRAM DE HOGAR DIGITAL A MANO:** Rodrigo programa los posts en Business Suite. Las tareas automáticas de Hogar Digital están apagadas; ver `docs/instagram-hogar-digital.md`. La sesión `session_01PDD9EtCY9JFJzsoyimb9Yn`, donde corren las tareas de @nevux.app, **se traba esperando permiso para Windsor** y tiene el contexto casi lleno: el 01/11 se publicaron desde otra sesión el carrusel "La cuenta que nadie hace" y la historia de las 20:17, y sus pedidos pendientes **no hay que aprobarlos** porque duplicarían. Conviene mover esas tareas a una sesión nueva.
>
> **01/11 (noche) · TIENDA DE MARCELO APAGADA (`activo: false`)** a pedido de Rodrigo, hasta que pague el Premium el **10/11**. Link de pago: `nevux.ar/suscribirme?c=hogar-digital` ($59.900/mes, `mpago.la/2mkcebx`). Cuando pague: `activo: true` y `cobro: { tipo: 'mercadopago', email: '<su email>', gracia: 3 }`. La configuración Premium queda guardada tal cual.
>
> **01/11 (noche) · PUBLICADO: Hogar Digital con el Premium tal cual Destino, en azul** (pedido de Rodrigo: "mandale hasta que quede completo al 100% como Destino"). Home y ficha de producto con las medidas reales de Destino (`docs/referencias/destino.md`). Detalle y lo que falta en `docs/hogar-digital-premium.md`.
> **Lo que sigue:** Rodrigo lo revisa y le avisa a Marcelo. **Si Marcelo da el ok → apagarla (`activo: false` en `lib/clientes.ts`, hogar-digital) hasta el 10/11, que cobra y paga.** Cuando pague el Premium (`nevux.ar/suscribirme?c=hogar-digital`) → `activo: true` y `cobro: { tipo: 'mercadopago', email: '<su email>', gracia: 3 }` (no `planMp`: lo usa Valmont). Local de Campana publicado (falta el horario). Reseñas en espera de verificación (ver `docs/hogar-digital-premium.md`). Faltan de Marcelo: reseñas verificables con producto y foto, si tiene local con atención al público, envío gratis desde algún monto y videos verticales limpios para la portada.
>
> **INTENTO DEL 01/11 (tarde), REVERTIDO:** se prendió la home Destino en la tienda de Marcelo (PR #87) y Rodrigo dijo que **"no se parece nada a la tienda de Destino"**. Se revirtió (Marcelo vuelve a su home anterior y al plan Básico). Por qué no se parecía, comparando con `docs/referencias/img/destino-*.jpg`:
> 1. **Cabecera y pie** seguían siendo los de Brasilia (barra azul, buscador ancho, menú azul, pie azul). Destino: cabecera blanca con el logo grande y la lupa roja, cinta debajo y pie negro.
> 2. **Portada:** foto gigante de producto sobre fondo negro y título en 3 renglones. Destino: video de gente real, título mediano.
> 3. **Fotos:** renders con fondo negro (quedan como cajas oscuras en la tira y las tarjetas). Destino: prendas recortadas sobre gris claro y fotos de gente en "Arma tu outfit".
> 4. **Faltaban 4 secciones** (comunidad, números, reseñas y locales) por no tener datos reales: la home quedaba corta.
> 5. **Colores:** el azul de Brasilia mezclado con la base blanca y negra de Destino.
>
> **Plan acordado con Rodrigo:** (a) en el motor, **cabecera blanca y pie negro estilo Destino** para todos los clientes Premium; (b) portada con video de persona o ambiente; (c) fotos recortadas sobre gris claro para la tira y las tarjetas; (d) pedirle a Marcelo material real para comunidad, números y reseñas. Recién después volver a prenderlo, **mostrándole capturas a Rodrigo antes de publicar**. La configuración del intento está en el commit `b0aa694` (y el clip real del Parlante RGB, sacado de su Reel `DcRbx7esRZI`, en `public/clientes/hogar-digital/parlante-rgb.mp4` de ese commit). Sus otros Reels no sirven para la portada: tienen texto o marca de agua, están en horizontal o muestran productos que no vende.
>
> **LO QUE SIGUE (pedido de Rodrigo, 01/11): pasar a Marcelo (Hogar Digital) al plan Premium.**
> El Premium se arma **tal cual la tienda Destino** (`destinoclothes.mitiendanube.com`, ver `docs/referencias/destino.md`): mismas secciones, mismo orden, mismos diseños y **mismos efectos** que prometemos en el plan (`lib/planes.ts`, la landing y `nevux.ar/disenos`). **Nada inventado**: no agregar secciones ni efectos que no estén en Destino o en el plan, y solo con datos reales de su tienda. Partir de `docs/hogar-digital-premium.md` (ya probado en su tienda) y completar lo que falte de Destino con material real de Marcelo (videos, fotos, reseñas, números) si lo tiene.

1. **Contestarle a Marcelo** (preguntó si debe algo, cuánto sale por mes y las fechas de pago). Hay un borrador en el chat del 01/11 que espera dos datos de Rodrigo: **si Marcelo ya pagó algo** (plan o Instagram de noviembre) y **cómo cobra el Instagram** ($85.000/mes: aparte por transferencia o junto). Totales: Básico + Instagram **$124.900/mes**; Premium + Instagram **$154.900/mes**. La suscripción de Mercado Pago se debita sola el mismo día de cada mes en que se suscribe. Links: Básico `nevux.ar/suscribirme?c=hogar-digital`, Premium `nevux.ar/suscribirme?plan=premium`.
2. **Si Marcelo elige el Premium:** en `lib/clientes.ts` (hogar-digital) poner `plan: 'premium'`, pasar a cobro automático con su email y activar `home.destino` + `home.rotador` con la configuración ya probada en su tienda (**`docs/hogar-digital-premium.md`**: cinta azul `#3498db`, portada con el OVNI, beneficios reales, tira de categorías, destacados de humidificadores y audio, preguntas y banner "Tu rincón relax"; sin comunidad, números ni reseñas porque no tiene reales). Probar con Playwright y una compra real antes de dejarlo.
3. **Si se queda en Básico:** proponerle la **Ficha Pro** (hoy tiene `estiloFicha: 'oscuro'`) y prenderla con su ok.
4. **Miguel (Valmont)** paga el Premium entre el 5 y el 7/11 → cambiar `planMp` por su email en `lib/clientes.ts` y sumar Valmont como **segundo caso real** en la landing (`#solucion`) y en `nevux.ar/links`.
5. **Banner del Cyber de Hogar Digital:** Rodrigo vuelve al banner anterior el jueves 5/11 (lo tiene anotado).
6. **Sábado 7/11:** informe de la semana 1 y semana 2 de las dos cuentas de Instagram (tarea programada).
7. **Windsor:** vence ~29/11; aviso el 23/11. Después, publicación manual paso a paso (primero @nevux.app, después Hogar Digital).
8. **Carrito estilo Destino:** probarlo con una compra real la primera vez que se prenda en un cliente.
9. Perfil de Instagram de Hogar Digital (bio, destacadas, dejar de seguir de a 50 por día).

### Tareas programadas y lo anterior

**Tareas programadas:** todas corren en la sesión `session_01PDD9EtCY9JFJzsoyimb9Yn` ("Nexus2026" del 30/10 al 01/11). **No archivar esa sesión**: si se archiva, dejan de publicarse. Para pasarlas a otra sesión: `list_triggers`, crear las mismas con `create_trigger` desde la sesión nueva y apagar las viejas con `update_trigger enabled=false`.

| Tarea | Horario (Argentina) | Cuenta |
|---|---|---|
| Historias de @nevux.app | 9:47 · 13:17 · 20:17, todos los días | 17841439255112405 |
| Post de @nevux.app | 19:30, todos los días (agenda hasta el 6/11) | 17841439255112405 |
| Historias de Hogar Digital | 10:12 · 14:42 · 21:12, lunes a viernes | 17841448464906393 |
| Post de Hogar Digital | 19:48, lunes a viernes (agenda del 2 al 6/11) | 17841448464906393 |
| Informe y semana 2 de las dos cuentas | Sábado 7/11, 12:00 | las dos |

**Hecho en la sesión del 30/10 al 01/11:**
- Valmont & Co.: tienda terminada (home y ficha estilo Wess, plantilla Recife, videos de los 5 relojes). Miguel dio el ok; está apagada hasta que se suscriba al Premium y se prende sola al cobrar (`cobro.planMp`). Ver `docs/valmont.md`.
- Planes de Mercado Pago: Básico $47.900/mes `mpago.la/2u5gT97` y Premium $59.900/mes `mpago.la/2mkcebx` (`lib/planes.ts`). Links para clientes: `nevux.ar/suscribirme?c=<id>`.
- Instagram de Hogar Digital: conectado a Windsor, diagnóstico y semana 1 programada. Servicio de contenido: $85.000/mes. Ver `docs/instagram-hogar-digital.md`.
- Regla: todos los Reels con narración en voz argentina (ver "Cómo trabajamos").

**Falta:**
1. ~~Voz de los Reels~~: Tomás + música de fondo (01/11). Ya están hechos así los Reels de esta semana de las dos cuentas.
2. Miguel paga el Premium **entre el 5 y el 7/11** (cuando cobra; ya lo acordó con Rodrigo). Hasta entonces la tienda sigue apagada. Cuando pague → pasar su email a `cobro` en `lib/clientes.ts` (valmont). Además, **sumar Valmont como segundo caso real** en la landing (al lado de Hogar Digital, sección `#solucion`) y una tarjeta en `nevux.ar/links` (pedido de Rodrigo del 01/11).
3. Rodrigo habla con Marcelo el 2/11 para pasarlo del pago viejo a la suscripción nueva. Marcelo se suscribe al Básico mensual (`nevux.ar/suscribirme?c=hogar-digital`) → pasarlo a cobro automático con su email. El link viejo `mpago.la/1LqFYin` ya lo borró Rodrigo (01/11).
4. Perfil de Instagram de Hogar Digital: nueva bio y destacadas (desde la app); dejar de seguir cuentas sin relación, de a 50 por día como máximo.
5. Sábado 7/11: informe de la semana 1 y semana 2 de @nevux.app (7 al 13/11) y de Hogar Digital (9 al 13/11).
6. **Windsor:** plan de prueba de 30 días desde el ~30/10 (vence ~29/11). Rodrigo **no va a pagar**: cuando venza, publica él a mano (ver `docs/instagram.md`, "Si vence Windsor"). Hay un aviso programado para el 23/11 en la sesión `session_01PDD9EpeUFqobvhnuTnY9ML`.
7. Pendientes técnicos y decisiones de abajo.
8. Proponerle a Marcelo la Ficha Pro (su plan Básico ya la incluye; hoy tiene la ficha oscura con olas).

## App de gestión para Power Gym (SORPRESA, Leila no sabe nada) (23/12/2026)
- Demo privada en **nevux.ar/app-gym** (no indexada, sin enlaces). Código: `app/app-gym/` y `lib/gym/`.
- Modelo: Titan Fit Manager, sin acceso por huella. Panel del equipo (inicio, socios, cobros con recargos del 11 y del 16, ingresos por DNI y modo recepción, clases con cupo, rutinas generales y personalizadas, ejercicios, evaluaciones, reportes, avisos, ajustes) y app del socio (rutina con registro de pesos y cronómetro, reservas, progreso, cuota).
- Planes, precios, profes y horarios salen de powergym.net.ar. Los socios son de ejemplo. Demo: equipo con PIN 1234, socia de prueba DNI 38456123.
- La demo (`/app-gym`) guarda en el navegador. **Versión real (fase 2, 23/12): nevux.ar/app-gym/power-gym**, con base Neon gratis (`powergym`, conexión `GYM_DATABASE_URL`, región Washington), claves propias por persona (equipo desde Ajustes, socios desde su ficha), permisos por rol y sincronización cada 15 s. API en `app/api/gym/[gym]/[accion]`. Variables: `GYM_SESION_SECRETO`, `GYM_CODIGO_INSTALACION`.
- Falta fase 3: pasarla a powergym.net.ar/app, instalable en el celular, y cargar el Excel real de Leila.
- **Sin conexión (24/12):** la app guarda en el celular la última copia de los datos y los cambios sin enviar (`powergym-copia-<gym>` y `powergym-cola-<gym>` en localStorage). Sin internet abre igual (el service worker `public/app-gym/sw.js` guarda páginas y código), muestra un aviso arriba y los cambios se envían solos cuando vuelve la conexión. Hay que abrirla una vez con internet. Iniciar sesión por primera vez sí necesita internet.
- **Señal débil (25/12):** si el servidor tarda, la app abre al instante con la copia del celular (el service worker espera 3 s la página y los pedidos al servidor se cortan a los 9 s). Los celulares con el service worker viejo (pg-app-v1) se actualizan solos la primera vez que abren la app con internet.
- **Descanso en la rutina (24/12):** al tildar una serie se bloquea la pantalla con el reloj grande en el medio (y lo que sigue). Al terminar vibra, suena y pasa sola a la serie siguiente, que queda marcada con borde lima. Se puede sumar +15 s o saltar el descanso.
- **Superseries (24/12):** un ejercicio con descanso 0 va pegado al siguiente: la rutina alterna las series (A1 → B1 → descanso → A2 → B2) y el descanso cuenta después del segundo. En el editor de rutinas, "Descanso para toda la rutina" (1, 1,5, 2 o 3 min) cambia todos los descansos menos los que están en 0.

## Qué está funcionando

- **Landing (nevux.ar):** ver `docs/landing.md`.
  - CTA "Quiero mi análisis gratis" a WhatsApp 3434163999.
  - Orden: portada → diseños (celulares 3D) → Plan Premium (notebook) → el problema → la cuenta → caso real de Hogar Digital **con el Premium en partes** (`public/casos/hogar-digital/`, vista previa sobre su tienda real) → cómo lo hace → precio con los dos planes → preguntas.
  - Sin el celular de la portada, sin el antes y después deslizable y sin la demo "Urbana" (pedido de Rodrigo, 01/11).
  - Calculadora, testimonio de Marcelo y precio sin tachado.
  - Vista previa de marca al compartir: `public/compartir.jpg`.
- **Página de links:** `nevux.ar/links`, para la bio de Instagram. Miniaturas en `public/links/`. Tiene las tarjetas "Así puede quedar tu tienda" → `nevux.ar/disenos` y "Plan Premium" → `nevux.ar/#premium`.
- **Suscripción:**
  - Planes: Básico $47.900/mes (`mpago.la/2u5gT97`; el viejo `1LqFYin` era pago único y ya está borrado) y **Premium $59.900/mes** (`mpago.la/2mkcebx`, creado el 31/10). Ver `lib/planes.ts` y `docs/clientes.md`.
  - Página de pago: `nevux.ar/suscribirme?c=<cliente>`.
  - Página de gracias: `nevux.ar/gracias`.
  - Mercado Pago: plan Básico `mpago.la/2u5gT97` ($47.900/mes) y plan Premium `mpago.la/2mkcebx` ($59.900/mes).
- **Home Premium · Destino (01/11):** referencia oficial del Premium (`home.destino`). Pedido de Rodrigo: a los clientes Premium nuevos se les deja la home tal cual Destino, con sus productos. **Valmont se queda con el estilo Wess** (decisión de Rodrigo). Ver `docs/disenos.md`.
- **Diseños nuevos (01/11):** Ficha Pro clara y oscura (`estiloFicha: 'pro'`), Home Premium (`home.portadaVideo`, `home.rotador`, `tarjetas.alternar`) y la página `nevux.ar/disenos`. Ver `docs/disenos.md` y `docs/efectos.md`.
- **Motor (`public/nevux.js`)**, con todas las piezas que se configuran por cliente en `lib/clientes.ts`:
  - **Ficha:** packs, precio por transferencia, bloque de precios (`precios`), cuotas reales, entrega estimada, cuenta regresiva, envío gratis, urgencia, avisos de venta, botón fijo, WhatsApp, cinta, talles, antes y después, pasos, comparativa animada, reseñas, preguntas frecuentes, Combiná con, videos, colores, medios de pago (`mediosDePago`), antes vs. después en lista (`problemaSolucion`), ficha oscura con olas (`estiloFicha: 'oscuro'`), ficha estilo Wess (`estiloFicha: 'wess'` con textos en `ficha`), especificaciones, medidor de muñeca (`muneca`), qué incluye (`incluye`) y para regalar (`regalo`).
  - **Home:** portada estilo Wess (`home.portada`), portada de lujo (`home.hero`), beneficios (con íconos de línea si `icono` es `cuotas`, `descuento`, `envio`, `garantia`, `original`, `regalo` o `factura`), categorías, foto con puntos (`home.puntos`), vitrinas (`home.vitrinas`; con `estilo: 'wess'` cuelgan de una barra y avanzan solas), grilla estilo Wess con categorías que giran (`home.grilla`, una o varias), foto con puntos y líneas estilo Wess (`home.puntos` con `estilo: 'wess'`), medidor de reloj en pasos (`home.medidor`), "Colgado por poco tiempo" (`home.colgado`), por qué elegirnos, números, reseñas, preguntas frecuentes, locales y cierre.
  - **Toda la tienda:** pie estilo Wess (`pie`, con `premium.tema: 'wess'`), secciones de la plantilla ocultas (`ocultar`), barra de anuncios que rota (`anuncios`), modo evento con fechas (`evento`: Cyber, Hot Sale, etc.; se prende y se apaga solo), tarjetas de producto (`tarjetas.estilo`: `'destacado'` o `'wess'`) y plan Premium (`premium`: tipografías, entrada animada y `tema: 'wess'`).
- **Cobro automático:** `lib/cobros.ts` (Mercado Pago) y el panel en `nevux.ar/panel?clave=<PANEL_CLAVE>`.

## Navidad 2026 (publicado el 01/12, PR #170)

- **Portada navideña** en el inicio (`app/components/navidad/`): pueblo nevado, trineo, Papá Noel por la chimenea, nieve, guirnalda, cuenta regresiva y regalo. Se apaga sola el 7/1/2027 (`FIN_NAVIDAD` en `piezas.tsx`).
- **Precio Navidad:** Premium de Tiendanube a $54.000 (lista $69.900) hasta el 24/12 23:59 (`PROMO` en `lib/planes.ts`). Quien se suscribe en ese plazo queda con $54.000 para siempre: plan "Nevux Premium · Precio Navidad" en Mercado Pago, creado por `/suscribirme/navidad`. El 25/12 todo vuelve solo a $69.900.
- **Casos en nevux.ar (con permiso):** sitios web: Power Gym (Leila) y Cherry (Yari). Tiendas: Hogar Digital (Marcelo) y Perfumez (Lorenzo, se muestra como se veía: se rehace con su dominio nuevo cuando pague). Valmont (Miguel) cuando pague y se rehaga su tienda.
- **Nombres de los planes de tiendas (01/12):** Básico = **Rediseño Esencial**, Premium = **Rediseño Integral**. En Mercado Pago siguen los nombres viejos (`nombreMp` en `lib/planes.ts`) para no duplicar los planes que ya existen.
- **Gorro navideño** en el logo (`NevuxLogo`) hasta Reyes, solo.
- **Nazarena y Global Ross:** vistas previas en pausa, no publicadas (`docs/prospectos/README-pausados.md`).

## Estructura de nevux.ar (18/11/2026)

- **`/` (inicio):** presenta los dos servicios con su precio y un botón a cada página, casos reales (Hogar Digital, Power Gym y el estilo de Valmont en la tienda demo), "No te cobro la creación", cómo trabajo, preguntas y cierre con WhatsApp. Código: `app/components/inicio/Inicio.tsx`.
- **`/tiendanube`:** la landing de siempre (planes Básico $47.900 y Premium $59.900). Código: `app/components/landing/`.
- **`/sitios-web`:** sitios web a medida a **$55.000/mes**, sin costo de creación y con mantenimiento: para quién es, qué incluye, pedido por WhatsApp, caso Power Gym, precio vs. "lo común" ($500.000 a $800.000 + mantenimiento), preguntas. Código: `app/components/inicio/SitiosWeb.tsx`. Video del caso: `public/casos/power-gym/landing.mp4`.
- Piezas comunes (cabecera, pie, celular, links de WhatsApp por servicio): `app/components/inicio/comun.tsx`. Los links viejos a `/#premium`, `/#cuenta`, etc. ahora van a `/tiendanube#...`.

## Clientes

### Hogar Digital (Marcelo) · hogardigital.com.ar · plantilla Brasilia · plan Básico · prendido, cobro manual

- **Diseño:** azul #3498db y negro. Tiene barra de anuncios, tarjetas destacadas, comparativa animada, medios de pago, ficha oscura, antes vs. después, foto con puntos del Humidificador OVNI y vitrinas de Humidificadores y Audio.
- **Semana Cyber (2 al 4/11):** modo evento con barra, cuenta regresiva y cinta. Se apaga solo el 4/11 a las 23:59.
- **Banner de Semana Cyber** subido por Rodrigo. **Hay que sacarlo el jueves 5/11:** no se apaga solo.
- **Permisos y contenido:**
  - Dio permiso para su nombre, su foto y su testimonio, que ya están en la landing y en la destacada Clientes.
  - Instagram: @hogardigitaltiendaonline.
- **Pendiente:**
  - Que confirme los descuentos del Cyber, para sumarlos a la barra y la cinta.
  - Que active descuento por transferencia y cuotas sin interés: el bloque de precios aparece solo cuando los tenga.
  - Que se suscriba en `nevux.ar/suscribirme?c=hogar-digital` para pasarlo a cobro automático.

### Valmont & Co. · valmontrelojes.mitiendanube.com · plantilla Recife (desde el 31/10; antes Morelia) · plan Premium (estilo Wess)

**Terminada el 31/10: Rodrigo dijo que no se toca más.** Falta solo el ok del cliente (Miguel), apagarla hasta que pague y pasarla a cobro automático. Ver `docs/valmont.md`.

## Instagram

- **@nevux.app:** Windsor conectado. La semana 1 está programada del 30/10 al 6/11:
  - un post por día a las ~19:30;
  - historias a las 9:47, 13:17 y 20:17.

  Las tareas programadas corren desde el 31/10 en la sesión `session_01PDD9EtCY9JFJzsoyimb9Yn` (las de la sesión "Nexus2026 docs review" quedaron apagadas porque se trababan esperando permiso). Ver `docs/instagram.md` y `public/ig/agenda.json`.
- **Informe y semana 2:** el sábado 7/11 hay que hacer el informe de la semana 1 y armar la semana 2 con la misma estructura.
- **@hogardigitaltiendaonline (Marcelo):** conectado a Windsor el 01/11 (account 17841448464906393). Diagnóstico y plan en `docs/instagram-hogar-digital.md`.
- **@valmont.relojes:** creado y con 3 publicaciones de marca. De ahora en más lo maneja el cliente.

## Decisiones de Rodrigo (01/11/2026)

- La home **va incluida** en los $47.900 del plan Básico (ya figura en `lib/planes.ts`).
- **Avisos de compra en vivo** (`ventas`, nombres y ciudades de ejemplo sobre productos reales): Rodrigo decidió **dejarlos prendidos** (01/11) porque generan urgencia y confianza. Ya se le avisó del riesgo legal (publicidad engañosa); no volver a planteárselo. Alternativa con datos reales si cambia de idea: pedidos reales de Tiendanube o stock real.
- **3 días de gracia** antes de apagar por falta de pago (`lib/cobros.ts`, valor por defecto, y `gracia: 3` en cada cliente).
- Banner del Cyber de Hogar Digital: el jueves 5/11 Rodrigo vuelve al banner anterior (ya lo tiene anotado).

## Pendientes técnicos

- ~~`www.nevux.ar`~~: agregado en Vercel el 01/11 con redirección 308 a `nevux.ar` (proyecto `nexus2026-gx7e`, DNS en Vercel).
- Windsor en plan de prueba hasta ~29/11: después, publicación manual (no se paga).
- La barra de urgencia "84% vendido" es fija. Rodrigo decidió dejarla.
