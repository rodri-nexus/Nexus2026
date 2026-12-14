# Nazarena Accesorios (nazarenaaccesoriosmayorista.com) — vista previa con Navidad

Tienda manejada por Nicole. Base: la vista previa Wess del 03/12 (config del commit `4700adb`), pasada a los colores que mandó Nicole el 14/12 (los mismos de su Tiendanube):

- Fondo `#daf2f4`, acento `#ff00e5`, texto negro, etiquetas de promoción blanco con letra `#ea4dcb`.
- Cabecera `#00c1ff` con texto `#ff00b0`, anuncios `#ec00b6`, pie `#efabe7`.
- Letras: títulos Domine, textos Roboto.

`nazarena.js` es un módulo propio que corre después del motor (`public/nevux.js` de main) y lee `NEVUX_CFG.nazarena`:
1. Paleta clara: las secciones oscuras de Wess pasan a celeste agua con texto negro y detalles fucsia; títulos en Domine (se fuerzan en línea porque el motor los pone en Anton).
2. Navidad (entre `navidad.desde` y `hasta`): luces bajo la cabecera y en el pie, chip "Felices Fiestas" en la portada, nieve de colores de la marca, moñitos fucsia en las fotos de producto y "Felices Fiestas" en el pie.

No publicado. Para darla de alta: entrada en `lib/clientes.ts` con esta config y un motor que sea `nevux.js` + `nazarena.js` (campo `motor`, como Moda Mía).
`grabar.js` oculta el popup "Jugá y ganá" de la tienda solo para el video.
