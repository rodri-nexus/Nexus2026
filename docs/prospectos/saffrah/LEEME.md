# Saffrah (Lorenzo, antes Perfumez) · intro de perfumería

Tienda nueva: saffrah.mitiendanube.com (plantilla Baires). La tienda vieja perfumes405 se dio de baja.

- `nevux-intro.js`: intro a pantalla completa en la home, un "mundo" por perfume (fondo, frasco real recortado, nombre gigante de fondo, notas, botón con el precio real de la ficha, lista de perfumes a la derecha o tira abajo en celular, destello de luz al cambiar, partículas). Lee `NEVUX_CFG.intro`.
- `config-intro.json`: los 8 perfumes. `fondo` y `fondoMovil` vacíos: van las imágenes de ingredientes generadas con IA (pendiente: clave del AI Gateway de Vercel). Sin imagen usa un degradé del color del perfume.
- `notas.json`: notas públicas de Fragrantica (salida, corazón, fondo).
- `media/`: frascos recortados (fondo transparente) desde las fotos de catálogo.
- `ver.js`: capturas en celular y computadora cargando el módulo solo en el navegador.

No está publicado. La entrada de Lorenzo en `lib/clientes.ts` sigue con el dominio viejo.
