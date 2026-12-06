# Estilo perfumería (`config.perfumeria`)

Movimientos medidos en [referencias/altessa.md](referencias/altessa.md), hechos con código propio en `public/nevux.js` (`initPerfumeria`).
Todo sale de la tienda: productos, fotos, precios, precio tachado, stock y carrito son los de Tiendanube. No inventa descuentos ni stock.

- **Home:** portada con 4 fotos en franjas (logo latiendo mientras carga, nombre con reflejo dorado, botón con aro de luz, chispitas) → cabecera fija → "Destacado" que pasa solo cada 5 s → catálogo oscuro en grilla de 2 (3 en tablet, 4 en compu).
- **Cabecera (todas las páginas):** reemplaza la de la plantilla. Logo, buscador (Enter busca en la tienda; en la home además filtra el catálogo mientras se escribe), carrito con contador que salta, fila de marcas. En la home las marcas filtran el catálogo en el lugar; si no hay productos reconocidos de esa marca, llevan a su `url`.
- **Barra dorada abajo** "Ver mi carrito · N perfumes" cuando hay algo en el carrito (abre el carrito de la plantilla).
- **Fondo:** mármol oscuro propio (`public/media/perfumeria/marmol.webp`, hecho por código, no es la imagen de la referencia). Se cambia con `fondo`.
- **Ficha:** foto con marco dorado separado y halo, marca y ml arriba del nombre, "−X %" solo si hay precio anterior, botón dorado, tarjetas de confianza (`ficha.confianza`, solo datos reales) y botón de WhatsApp.
- **Descripción rediseñada:** lee la descripción de la tienda y la separa sola en bloques: primera oración grande, Acordes (chips), Notas (salida, corazón y fondo en línea dorada), Ficha (cualquier otra línea "Etiqueta: valor", por ejemplo Ocasiones, Dupe, Presentación) y el resto del texto. Si no hay líneas para separar, deja el texto en una tarjeta con la misma tipografía.
- **Categorías, producto y búsqueda:** la plantilla con la misma paleta (fondo `#171717`, dorado `#C5A04B`, títulos Cormorant Garamond).

```js
perfumeria: {
  nombre: 'PERFUMEZ', logo: 'https://…/logo.png',
  fotos: ['…/hero-1v.webp', '…2', '…3', '…4'],   // verticales, la última queda fija
  frase: 'Perfumes árabes de 100 ml', bajada: 'Armaf, Afnan y Lattafa', boton: 'Ver catálogo', confianza: '',  // confianza: solo si es real
  marcas: [{ nombre: 'Armaf', url: '/armaf/', claves: ['club de nuit'] }],  // la marca se reconoce por el nombre del producto (+ claves)
  destacados: { url: '', cantidad: 6, etiqueta: 'Destacado', boton: 'Ver el perfume' },  // sin url: los primeros con stock del catálogo
  catalogo: { titulo: 'Catálogo', texto: '', url: '/productos/', cantidad: 60, boton: 'Ver todo el catálogo', botonTarjeta: 'Comprar' },
  ficha: { confianza: [{ icono: 'envio' | 'chat' | 'caja' | 'pago', titulo, texto }], whatsappTexto, etiqueta: 'Sobre el perfume', fichaTitulo: 'Ficha', textoTitulo: 'Descripción' },
  fondo: 'https://…/marmol.webp', buscador: 'Buscar perfume o marca', barra: 'Ver mi carrito', franjas: 7
}
```

Con este estilo la ficha la arma `initPerfumeria` (no se suman urgencia ni packs) y conviene `ventas: false` (son datos que no salen de la tienda). Config de Perfumez: [prospectos/perfumez/perfumeria.json](prospectos/perfumez/perfumeria.json).

## Ficha: galería, video y relacionados

- La galería de la ficha toma las fotos que la tienda tiene cargadas en el producto y suma el video del perfume desde `ficha.medios`: `[{ "claves": ["9pm rebel"], "video": "https://…/video.mp4", "poster": "https://…/video-poster.jpg" }]`. El video va como segunda imagen, mudo y con botón de sonido.
- Cuando el botón de compra queda fuera de la pantalla, aparece abajo una barra con la foto, el nombre y "Agregar al carrito" (`ficha.botonBarra`), que toca el botón real de la tienda.
- Abajo de la descripción, "Te puede interesar" (`ficha.relacionados`): perfumes del catálogo real, primero los de la misma marca.
- El carrito lateral de la plantilla (`#modal-cart`) toma la misma paleta, el mármol y el botón dorado.
