# Altessa (perfumería) · todos los movimientos, medidos (06/12/2026)

Pedido de Rodrigo: copiar cada movimiento y efecto de `altessa.store` para **Perfumez (Lorenzo)**, que vende lo mismo (perfumes árabes y de diseñador).
Se replica **el movimiento y la estructura con código propio**: las fotos, los textos, el logo y la textura de mármol son de ellos y no se usan. En Perfumez va todo con sus fotos, su logo y sus datos reales.

- Video del recorrido en celular (390 px): [video/altessa.mp4](video/altessa.mp4)
- Cuadros: [img/altessa-portada.jpg](img/altessa-portada.jpg) (primeros 9 s) y [img/altessa-recorrido.jpg](img/altessa-recorrido.jpg) (bajando)
- Demo hecha desde cero con las fotos de Perfumez: [demos/perfumeria-altessa.html](demos/perfumeria-altessa.html)

**Qué es:** una sola página hecha a mano (no es Tiendanube): portada animada → cabecera fija con buscador y marcas → "Destacado" que pasa solo → catálogo en grilla de 2 → panel "Tu pedido" que arma el mensaje y lo manda por WhatsApp. Fondo casi negro, dorado y letra con serifa.

## Paleta y letras

| Uso | Valor |
|---|---|
| Fondo | `#171717` |
| Tarjetas | `#201F1D` (con brillo: `linear-gradient(155deg, rgba(242,237,227,.07), transparent 45%)`) |
| Texto | `#F2EDE3`, secundario `#A8A296` |
| Líneas | `#3A3732` |
| Dorado (botones, precio, marca activa) | `#C5A04B`, al tocar `#D6B766` |
| Champagne (marca del perfume, bordes) | `#B69A6A`, bordes de tarjeta `rgba(182,154,106,.28)` |
| Brillo dorado (chispas, reflejo) | `#E9D79B` |
| Títulos | Cormorant Garamond 500/600 |
| Texto | Hanken Grotesk 400 a 700 |

## 1. Portada (pantalla completa, 4,1 s hasta que aparece el texto)

Alto exacto de lo que se ve (`visualViewport.height`, mínimo 540 px; se vuelve a medir a los 300, 900, 2000 y 4000 ms porque el navegador de Instagram informa tarde).

1. **Carga:** logo de 76 px en el centro (46 % de alto) que **late**: escala .94 → 1 → .94 y opacidad .45 → .95, 1,4 s, `ease-in-out`, sin fin. Se apaga en 300 ms cuando arrancan las fotos.
2. **Fotos en franjas (el efecto principal):** 4 fotos de producto a pantalla completa (versión vertical en celular). Cada foto está cortada en **7 franjas verticales**; las impares entran **desde abajo** y las pares **desde arriba** (`translateY(±100%)` → 0), **750 ms** con `cubic-bezier(.76,0,.2,1)` y **45 ms de demora entre franja y franja** (de izquierda a derecha). Las 4 tandas arrancan a los **150, 1050, 1950 y 2850 ms**: cada foto tapa a la anterior. La última queda fija. Arranca cuando las 4 fotos están descargadas (o a los 4 s igual).
3. **Final (4100 ms):**
   - Degradé oscuro abajo y arriba (opacidad 0 → 1 en 1,1 s).
   - Arriba: emblema + nombre de la marca en mayúsculas con letra separada: aparece en 0,9 s (demora 0,15 s) y el nombre se **cierra** de `letter-spacing .7em` a `.2em` en 1,5 s (`cubic-bezier(.2,.7,.2,1)`). Después tiene un **reflejo dorado que lo cruza** cada 3,6 s (degradé `#B69A6A → #E9D79B → #C5A04B → #F2EDE3 → #C5A04B → #B69A6A` recortado al texto).
   - Abajo, de a uno, suben 18 px y aparecen (0,8 s): frase (demora 0,25 s), bajada (0,5 s), botón dorado "Ver catálogo" (0,75 s) y línea de confianza (0,95 s).
   - **Aro de luz del botón:** borde dorado que se agranda (1 → 1,1 × 1,34) y se desvanece, 2,2 s, sin fin, desde 1,8 s.
   - **12 chispitas doradas** de 3 a 5 px que suben 14 px, se prenden y se apagan (4,2 s, demoras distintas entre 0,2 y 3,8 s).
4. El botón baja con desplazamiento suave hasta la cabecera.

## 2. Cabecera fija

`position: sticky`, fondo `rgba(23,23,23,.9)` con desenfoque de 10 px y **línea inferior en degradé dorado** (transparente → champagne → dorado → champagne → transparente). Logo redondo de 40 px, buscador en pastilla de 42 px y carrito con contador que **salta** al agregar (escala 1,25 a mitad, 0,3 s).
Debajo, **fila de marcas** que se desliza de costado: pastillas de 36 px (Todas, Lattafa, Armaf, Valentino…); la elegida en dorado.

## 3. Destacado (pasa solo cada 5 s)

Foto cuadrada grande (80 % del ancho) con **marco dorado separado 6 px** (`outline: 1px solid rgba(197,160,75,.6); outline-offset: 6px`) y halo (`box-shadow: 0 0 60px rgba(197,160,75,.10)`). Sobre la foto: pastilla "Destacado" y flechas redondas esmeriladas.
Debajo: nombre grande con serifa (≈10 vw), marca en champagne, género y mililitros a la derecha, precio dorado con el anterior tachado y "−10 %", y botón dorado "Agregar al pedido".
**Cambio:** el actual se va hacia el costado y se apaga (260 ms); entra el siguiente: el texto renglón por renglón desde 32 px (0,75 s, 50 ms entre renglones) y la foto desde 40 px (0,95 s), `cubic-bezier(.2,.7,.2,1)`. Tocar una flecha reinicia la cuenta de 5 s.

## 4. Catálogo

Título "Catálogo" con serifa, bajada, ordenar. Grilla de 2 (3 en tablet, 4 en compu), separación 14 px. Tarjeta oscura con brillo, borde champagne finito, foto cuadrada con línea dorada abajo, etiqueta "−10 %" dorada arriba a la izquierda, marca en champagne, nombre con serifa, precio y tachado, aviso "Últimas unidades disponibles" y botón dorado "Agregar" a lo ancho. Sin stock: foto en gris y botón apagado.

## 5. Pedido

Barra dorada fija abajo "Ver mi pedido · total" cuando hay algo en el pedido. Panel que entra desde la derecha (0,28 s) con fondo que se oscurece (0,25 s): lista, total, datos (nombre, provincia, localidad, entrega) y botón que abre WhatsApp con el pedido escrito.

## Cómo se pasa a Perfumez (Tiendanube)

- Portada en franjas con 4 fotos reales de sus perfumes, su logo en la carga y su nombre con el reflejo dorado.
- Cabecera y fila de **marcas** (Armaf, Afnan, Lattafa…) que llevan a sus categorías reales.
- Destacado con productos reales de su tienda (precio y foto leídos de la tienda), y "Agregar" que lleva al producto.
- Tarjetas de la tienda con el estilo de arriba. El carrito y el pago siguen siendo los de Tiendanube.
- Nada inventado: descuentos, "últimas unidades" y envíos solo si son reales.
