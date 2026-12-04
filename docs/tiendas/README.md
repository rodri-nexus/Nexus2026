# Material de cada tienda (rediseños de tiendas online)

Pedido de Rodrigo (02/12/2026): cada tienda que rediseñamos tiene esta carpeta con su material, para trabajar siempre con lo real.

```
docs/tiendas/<tienda>/pagina-producto/
├── fotos/
│   ├── 1-principal.jpg   foto principal del producto (la portada en Tiendanube)
│   ├── 2-detalle.jpg     un detalle de cerca
│   ├── 3-en-uso.jpg      el producto en uso o una pieza clave
│   └── 4-caja.jpg        cómo llega (caja, bolso o empaque)
└── marca/
    ├── logo.png
    ├── captura-inicio.png    inicio de la tienda en celular, como está hoy
    └── captura-producto.png  página del producto en celular, como está hoy
```

Tiendas cargadas:
- `hogar-digital` (Marcelo, hogardigital.com.ar): producto Equipo Matero Completo con Bolso. Su inicio redirige al producto
  (`inicioAProducto`), por eso las dos capturas muestran la página del combo. 4-caja es el bolso, que es donde llega el equipo.
