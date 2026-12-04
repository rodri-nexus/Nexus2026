# Bad Boy Style · efecto "cortina + beneficios" (video de Rodrigo, 03/12)

Guardado a pedido de Rodrigo para usarlo **tal cual** más adelante.
Video de referencia: [video/badboy-cortina.mp4](video/badboy-cortina.mp4) · cuadros: [img/badboy-cortina-1.jpg](img/badboy-cortina-1.jpg), [img/badboy-cortina-2.jpg](img/badboy-cortina-2.jpg).
Demo funcionando hecha desde cero: [demos/cortina-beneficios.html](demos/cortina-beneficios.html).

Tienda: `badboyindustry.com.ar` (mayorista de streetwear, celular). Se replica la idea y el movimiento, no sus textos ni fotos.

## Qué pasa, en orden (medido en el video, 7,6 s)

1. **Arriba de todo:** barra negra de anuncios con texto chico en mayúsculas que **rota** (cada ~3,5 s entra el siguiente de abajo hacia arriba): "Compra mínima $150.000 · sin envío" → "Envíos a todo el país · en 24 a 48 h" → "Venta mayorista por curva".
2. **Apenas bajás**, esa barra **se achica y desaparece**; queda solo el encabezado negro (menú, logo centrado, buscar, carrito) **fijo arriba**.
3. **Efecto cortina:** la portada (foto del modelo sobre gris + título gigante en mayúsculas "STREETWEAR / DIRECTO DE FÁBRICA" + subtítulo + botón blanco "Explorá la colección →") **queda quieta** pegada bajo el encabezado, y la **sección blanca de abajo sube y la va tapando** como una cortina. El título queda cortado por el borde blanco mientras sube. No hay zoom ni fundido: es tapar en seco.
4. **Lo primero que trae la cortina:** una **barra de progreso** finita (negra, con un tramo beige que marca en qué beneficio vas) y debajo el **carrusel de beneficios**:
   - Tarjetas **negras**, esquinas apenas redondeadas, **borde superior beige**, ícono de línea beige arriba, título en mayúsculas blanco muy grueso y bajada gris chica.
   - Una tarjeta **centrada** (~72 % del ancho) y las vecinas **asomando** a los costados, separadas por un hueco blanco.
   - **Pasan solas** (~4 s cada una) con un deslizamiento horizontal suave (~0,5 s, con frenado al final), y el tramo beige de la barra se corre al mismo tiempo. Orden en el video: Stock real → Envíos a todo el país → Retiro sin costo → Pre…
5. Después siguen **Categorías** (título en mayúsculas y grilla de 2 columnas con fotos y nombre + flecha).

## Cómo se arma en Nevux (ver la demo)

- Encabezado `position: sticky; top: 0`. Barra de anuncios con `height` que pasa a 0 cuando `scrollY > 10`.
- Portada `position: sticky; top: <alto del encabezado>; z-index: 1`. Sección siguiente `position: relative; z-index: 2; background: #fff` (más una sombra suave hacia arriba): eso es la cortina, sin JS.
- Carrusel: fila `display:flex` con `translateX` y `transition: transform .55s cubic-bezier(.65,0,.35,1)`; tarjeta `flex: 0 0 72%`, padding izquierdo para centrarla; `setInterval` de 4 s; deslizar con el dedo también lo mueve y reinicia el tiempo.
- Barra de progreso: pista negra de 4 px y tramo beige de ancho `100/n %` que se corre con el mismo `transition`.
- Colores del cliente: negro de su marca para tarjetas y encabezado, y su color de acento en lugar del beige. Beneficios solo reales (envío, retiro, stock, pago) con sus datos.
- En una tienda Tiendanube va sobre `.nvh` (home del motor): el `cabecera`/portada del motor hace de portada fija y `beneficios` pasa a este formato de carrusel.
