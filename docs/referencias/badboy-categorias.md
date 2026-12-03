# Bad Boy Style · categorías que aparecen al bajar (video de Rodrigo, 03/12)

Guardado a pedido de Rodrigo para usarlo **tal cual** más adelante. Va junto con [badboy-cortina.md](badboy-cortina.md) (misma home: cortina → beneficios → categorías).
Video: [video/badboy-categorias.mp4](video/badboy-categorias.mp4) · cuadros (8 por segundo): [img/badboy-categorias-1.jpg](img/badboy-categorias-1.jpg), [img/badboy-categorias-2.jpg](img/badboy-categorias-2.jpg).
Demo funcionando hecha desde cero: [demos/categorias-aparecen.html](demos/categorias-aparecen.html).

## Cómo se ve

- Título **"CATEGORÍAS"** en mayúsculas, negro, muy grueso, alineado a la izquierda.
- Grilla de **2 columnas**: foto vertical (≈4:5) con esquinas apenas redondeadas, modelo de cuerpo entero sobre fondo de la sesión (gris de estudio o calle).
- Debajo de cada foto: **nombre en mayúsculas chico y grueso a la izquierda y una flecha "→" a la derecha**. Sin cajas ni fondos: limpio, blanco.
- Orden del video: Remeras, Buzos / Pantalones, Camisas / Conjuntos, Nuevos ingresos. Después "PRODUCTOS DESTACADOS" con el mismo título.

## El movimiento (medido cuadro a cuadro)

1. **Título:** cuando entra a la pantalla aparece **subiendo un poco y pasando de gris claro a negro** (~0,5 s).
2. **Cada fila de tarjetas aparece cuando asoma**, no todas juntas: al bajar, la fila nueva arranca **chica (~84 %), transparente y un poco más abajo**, y **crece hasta su tamaño** mientras se vuelve opaca (~0,45–0,6 s, frena suave al final).
3. **Escalonado:** la tarjeta de la **izquierda llega primero** y la de la **derecha ~0,12 s después** (en el video se ve "Conjuntos" casi lista y "Nuevos ingresos" todavía blanca).
4. Pasa **una sola vez**: si volvés a subir quedan quietas.
5. El encabezado negro sigue fijo arriba y la barra de anuncios sigue rotando mientras tanto.

## Cómo se arma en Nevux (ver la demo)

- `IntersectionObserver` con `threshold .12` y `rootMargin` abajo de −6 %: agrega `.vis` y deja de observar.
- Tarjeta: `opacity:0; transform: translateY(22px) scale(.84)` → `.vis { opacity:1; transform:none }` con `transition: opacity .45s ease, transform .6s cubic-bezier(.2,.8,.2,1)`; `:nth-child(2n) { transition-delay: .12s }`.
- Título: `opacity 0 → 1`, `translateY(14px) → 0` y `color #bbb → negro`.
- En Tiendanube va en las categorías de la home del motor (`home.categorias`, `.nvh-cats`) con fotos reales de la tienda del cliente y nombre + flecha abajo.
