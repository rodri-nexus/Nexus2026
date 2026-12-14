# Moda Mía (moda_mia_arg · modamia.ar) — vista previa

Prospecto: dijo que sí a ver la vista previa (13/12/2026). **No publicado:** la config y los medios quedan acá, no en `public/`.

- Tienda Tiendanube, plantilla **Rio**. WhatsApp 5491134842967. MC Moda / Moda Chic es su nombre anterior.
- Estilo fábrica (`fabrica`). Usa el motor de la rama de trabajo (`nevux-motor.js`, copia de `public/nevux.js` de `ccr-aacae2fe-pg8b5d`) porque `fabrica.home.resenas` todavía no está en main.
- `armar.py` genera `config.json` (corre desde esta carpeta con `../catimg` → acá es `catimg/`). `ver.js` saca capturas; `grabar.js` graba `vista-previa.mp4`.
- Medios propios de su Instagram en `media/moda-mia/` (videos en `webm/` para Playwright). Reseñas: textos tal cual de la destacada CLIENTAS.
- Se ocultan los agregados de la tienda que tapan el diseño (slots de Nube SDK, popup de cupón `.p-layer`).

## Versión "calle" (diciembre 2026)

Rediseño pedido con la estructura y el movimiento de damelosiempre.com.ar, escrito desde cero en `nevux-calle.js` (módulo propio que corre después del motor y lee `NEVUX_CFG.calle`).

- Inicio: marquesina, portada con fotos que pasan con zoom y título que entra por líneas, beneficios 2x2, "Encontrá lo tuyo" (tarjeta fija que cambia de categoría al bajar), mallas, "Armá tu look" (carrusel con costados desenfocados y talles reales), pack vestidos 3x2, Mía Navidad, opiniones de clientas, reels "en movimiento" y la marca gigante.
- Ficha: precio grande, barra de transferencia con lo que se ahorra, cuotas, caja con barra de envío gratis, talles en pestañas y productos similares.
- `armar-calle.py` arma `config-calle.json` desde `config.json`. `ver-calle.js` saca capturas y `grabar-calle.js` graba `vista-previa-calle.mp4`.
- Precios, talles y colores salen de la tienda en vivo. Las opiniones son las de clientas reales que pasó Rodrigo.

### Evento navideño (calle.navidad)

Activo entre `desde` y `hasta`. Nieve fina con destellos dorados en la portada, guirnalda de luces bajo la marquesina, sección "Ofertas de Navidad" envuelta como regalo (se desata al quedar centrada en pantalla) con cuenta regresiva a Nochebuena, y sello "Especial Navidad" en la ficha. Textos tomados de la tienda ("Especial Navidad", "Ofertas de Navidad", "Liquidación especial Navidad").

## Navidad completa (nevux-calle-nav.js)

Módulo aparte que se carga después de `nevux-calle.js` y solo actúa entre `calle.navidad.desde` y `hasta`. Cada pantalla tiene su propio efecto, con la misma paleta (dorado #d9b779 y bordó #7a1f1f) y la letra Pinyon Script:

- **Home, "Noche dorada"**: guirnalda de pino con luces y esferas MM que se hamacan con el scroll, "Feliz Navidad" escrito a mano, luces bokeh, trineo dorado que cruza el hero, nieve, lluvia de estrellas en Encontrá lo tuyo, estallido de estrellas al abrir el regalo, cielo estrellado en opiniones, etiquetas "Navidad" colgando en Mía Navidad y wordmark dorado.
- **Producto, "Regalo dorado"**: cinta de raso en la esquina de la foto, esferas, polvo de estrellas, la caja de transferencia atada con cinta y moño, sello con cuenta regresiva en vivo y estallido de estrellas al agregar al carrito.
- **Pie de la tienda**: sigue el fondo noche del wordmark, con una tira de luces, "Felices Fiestas", íconos y títulos en dorado, medios de pago sobre una tarjeta crema y nieve.
- **Carrito, "Tu bolsa de Navidad"**: cabecera bordó con luces, foto del producto envuelta con cinta y moño, barra de envío gratis a rayas con un regalito, cuenta regresiva a Nochebuena, total dorado y nieve dentro del carrito.

Opcional: `calle.navidad.frase` (por defecto "Feliz Navidad").
