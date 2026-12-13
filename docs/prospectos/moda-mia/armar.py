import json
M='https://nevux.ar/media/moda-mia/'
AC='#c8a27c'; NG='#111111'; SU='#f3eee8'
def desc(eti, t1, t1em, intro, puntos, preguntas, cierre):
    h='<div style="text-align:left;color:#1a1a1a;line-height:1.55;font-size:15px;">'
    h+=f'<div style="background:{NG};color:#fff;border-radius:18px;padding:22px 16px;margin:0 0 20px 0;"><p style="margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:{AC};">— {eti}</p><h2 style="margin:0 0 8px 0;font-size:28px;line-height:1.1;color:#fff;">{t1} <em style="color:{AC};">{t1em}</em></h2><p style="margin:0;color:#d6d0ca;">{intro}</p></div>'
    h+=f'<div style="padding:0 0 20px 0;"><p style="margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#9a7551;">— Lo que tenés que saber</p><ul style="margin:0;padding:0 0 0 18px;">'
    h+=''.join(f'<li style="margin:0 0 10px 0;"><strong>{a}</strong> <span style="color:#5b5b5b;">{b}</span></li>' for a,b in puntos)+'</ul></div>'
    h+=f'<div style="padding:0 0 20px 0;"><p style="margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#9a7551;">— Preguntas</p>'
    h+=''.join(f'<p style="margin:0 0 4px 0;"><strong>{p}</strong></p><p style="margin:0 0 14px 0;color:#5b5b5b;">{r}</p>' for p,r in preguntas)+'</div>'
    h+=f'<div style="background:{SU};border-radius:18px;padding:20px 16px;text-align:center;"><h2 style="margin:0 0 6px 0;font-size:24px;line-height:1.1;color:{NG};">{cierre}</h2><p style="margin:0;color:#3a3a3a;">6 cuotas sin interés · 15% OFF por transferencia · Envío gratis desde $94.999</p></div></div>'
    return h
envio=('Envíos a todo el país.','Por Correo Argentino, a tu domicilio o a la sucursal más cercana. Gratis en compras desde $94.999.')
pago=('Como quieras pagar.','6 cuotas sin interés con tarjeta de crédito, débito, efectivo en Rapipago o Pago Fácil, o 15% OFF por transferencia.')
D={
 '/productos/malla-bali-6klw7/':desc('Nueva colección · Verano 2026','La malla que vas a querer','llevarte a todas partes',
   'Malla vedetina negra con detalle metálico en el escote. Máxima calidad que evita transparencias y un calce increíble.',
   [('Talles reales del S al 10.','S, M, L, XL, XXL y del 6 al 10. Todos los talles en stock.'),('Sin transparencias.','Tela de máxima calidad, pensada para la playa y la pileta.'),('Revisada antes de salir.','Cada prenda pasa por inspectores de calidad antes de enviarse.'),envio,pago],
   [('¿Qué talle pido?','Verificá la tabla de talles antes de comprar: en esta malla no se realizan cambios por talle. Si tenés dudas, escribinos por WhatsApp y te asesoramos.'),('¿Cuándo me llega?','Despachamos por Correo Argentino. Elegís envío a domicilio o retiro en sucursal, y el costo se calcula con tu código postal.')],
   'Tu malla del verano'),
 '/productos/vestido-ivy-1xfga/':desc('Verano 2026','Vestido','Ivy',
   'Un diseño versátil y moderno en morley rayado, con calce oversize y bolsillos. Cómodo para el día y lindo para la noche.',
   [('Talle único: abarca hasta XXL.','Ancho de sisa 46 cm (contorno 92 cm) y largo 89 cm.'),('Modelo oversize con bolsillos.','Libertad de movimiento y un detalle práctico.'),('Tela morley rayado.','Textura suave y caída liviana.'),envio,pago],
   [('¿Me va a quedar?','Revisá las medidas antes de comprar, porque no se realizan cambios por talle. Ante la duda, escribinos por WhatsApp.'),('¿Lo puedo combinar en el pack?','Sumalo al Pack 3x2 de vestidos y uno te sale gratis.')],
   'Fresco, liviano y con onda'),
 '/productos/remeron-gia-kl18g/':desc('Remerones','Remerón','Gia',
   'Remerón de morley estampado animal print, con cuello en V, manga corta y tajos a los costados.',
   [('Talle único: abarca hasta XXL.','Ancho de sisa 73 cm (contorno 146 cm) y largo 72 cm.'),('Morley estampado.','Animal print, cómodo para todos los días.'),('Cuello V y tajos costados.','Cae suelto y estiliza.'),envio,pago],
   [('¿Qué talle es?','Es talle único y abarca hasta XXL. Revisá las medidas antes de comprar.'),('¿Hay promos en remerones?','Mirá los packs de la tienda: se arman con tus favoritos.')],
   'Tu básico con estilo'),
}
faq=[
 {'p':'¿Hacen envíos?','r':'Sí, a todo el país por Correo Argentino. Elegís si lo recibís en tu domicilio o en la sucursal más cercana. Envío gratis en compras desde $94.999.'},
 {'p':'¿Cómo puedo pagar?','r':'Con tarjeta de crédito en 6 cuotas sin interés, con débito, en efectivo por Rapipago o Pago Fácil, o por transferencia con 15% OFF.'},
 {'p':'¿Qué talles tienen?','r':'Talles reales: las mallas van del S al 10 (S, M, L, XL, XXL y del 6 al 10). Muchos vestidos y remerones son talle único y abarcan hasta XXL. Cada producto tiene sus medidas.'},
 {'p':'¿Puedo cambiar una prenda?','r':'Dentro de los 5 días de recibida, sin uso y en condiciones. Por falla o si te llegó otro talle, lo resolvemos nosotros; por cambio de talle o color, el envío corre por tu cuenta. Te damos un cupón de crédito por el valor de la prenda. Algunos productos no tienen cambio por talle: está aclarado en su ficha.'},
 {'p':'¿Venden cosas para la casa?','r':'Sí: Mía Deco Home y Mía Navidad, con vajilla y decoración para tu casa, con las mismas cuotas y envíos.'},
]
cats=[('Mallas','/mallas/','mallas_0'),('Vestidos','/vestido/','vestido_4'),('Remerones','/remerones/','remerones_3'),('Remeras','/remeras/','remerones_6'),('Abrigos','/abrigos/','abrigos_6'),('Verano 2026','/new-verano-2024/','new-verano-2024_1'),('Mía Deco Home','/deco-home/','deco-home_4'),('Mía Navidad','/navidad/','navidad_1')]
CAT=[{'nombre':n,'url':u,'foto':open(f'catimg/{k}.url').read().strip()} for n,u,k in cats]
res=[
 {'nombre':'Silvia L.','detalle':'Malla enteriza','fotos':[M+'c-silvia-malla.jpg',M+'c-silvia-paquete.jpg'],'texto':'Genial!!! Excelente calidad y talles reales. Llegó todo bien, en tiempo y forma. Precio y calidad, excelente!!!'},
 {'nombre':'Mónica O.','detalle':'Villa Carlos Paz','foto':M+'c-monica.jpg','texto':'Abrigadito con mi tapado… Gracias!! Llegó perfecto.'},
 {'nombre':'Luján E.','detalle':'Enterito','fotos':[M+'c-lujan.jpg',M+'c-lujan2.jpg'],'texto':'Totalmente enamorada'},
 {'nombre':'Andrea P.','detalle':'Córdoba','texto':'Llegó mi malla! Me quedó genial! Soy de Córdoba y llegó en un par de días, rapidísimo! Muchas gracias! Súper recomendable!'},
 {'nombre':'Julieta R.','detalle':'Vestido','foto':M+'c-julieta.jpg','texto':'Clienta feliz ❤️'},
 {'nombre':'Lucía M.','detalle':'Buzo','texto':'Recién llegó mi buzo, es muy lindo, perfecto el talle, buena tela y confección... seguiré comprando 😀'},
 {'nombre':'Paula J.','texto':'Me llegó en tiempo y forma! Muy linda!! Tal cual como en la foto! Muy conforme!!!. Gracias!!'},
 {'nombre':'Valeria A.','detalle':'Resistencia, Chaco','texto':'Excelente calidad y responsabilidad'},
]
cfg={
 'color':NG,'marca':{'oscuro':NG,'noche':'#1a1a1a','pie':NG,'fondo':SU},
 'whatsapp':'5491134842967',
 'pie':{'logo':M+'logo-blanco.png','titulo':'Moda Mía','texto':'Ropa de mujer · Talles reales del S al 10 · Envíos a todo el país','instagram':'https://www.instagram.com/moda_mia_arg/','newsletter':'Registrate y enterate primero de la nueva colección.'},
 'credito':{'texto':'Tienda diseñada por','marca':'Nevux','url':'https://nevux.ar'},
 'carrito':{'estilo':'hogar','acento':AC,'sugeridos':True,'sugeridosTitulo':'Completá tu look','marcador':'MM','despacho':False},
 'envioGratisDesde':94999,
 'ocultar':['[data-store="home-slider"]','[data-store="home-products-featured"]','[data-store="home-products-sale"]','[data-store="home-banner-horizontal"]','[data-store="home-banner-promotional"]','[data-store="banner-services"]','[data-store="home-welcome-message"]','[data-store="home-video"]','[data-store="home-facebook-page"]','[data-store="home-instagram-feed"]','.js-addbar','.section-adbar','#nube-sdk-slot-before_product_detail_name','#nube-sdk-slot-before_main_content','#nube-sdk-slot-before_line_items','#nube-sdk-slot-after_cart_summary','.p-layer','#nube-sdk-slot-after_product_detail_price','#nube-sdk-slot-after_product_detail_shipping_options','#nube-sdk-slot-before_product_detail_related_products','.social-widgets-mobile','.js-pinterest-share','#ajax-cart-minumum-div','[data-store="home-newsletter"]'],
 'faq':faq,'mediosDePago':['VISA','MASTER','AMEX','NARANJA'],'transferencia':15,
 'css':':is([data-store^="product-description"] .user-content,.product-description,.js-product-description) h2{font-family:Archivo,Inter,sans-serif!important;font-stretch:118%;text-transform:uppercase;letter-spacing:-.01em}:is([data-store^="product-description"] .user-content,.product-description,.js-product-description) h2 em{font-style:normal}',
 'descripcionHtml':D,
 'fabrica':{
  'acento':AC,'oscuro':NG,'suave':SU,
  'anuncios':[{'texto':'Liquidación especial Navidad','detalle':'hasta el 24/12','desde':'2026-12-01T00:00:00-03:00','hasta':'2026-12-24T23:59:59-03:00'},{'texto':'6 cuotas sin interés','detalle':'con tarjeta de crédito'},{'texto':'15% OFF','detalle':'pagando por transferencia'},{'texto':'Envío gratis','detalle':'en compras desde $94.999'}],
  'verDetalles':'Ver detalles',
  'home':{
   'portada':{'video':M+'portada.mp4','poster':M+'portada.jpg','titulo':'Talles','titulo2':'reales','texto':'Verano 2026 · Del S al 10','boton':'Ver mallas','url':'/mallas/'},
   'beneficios':[{'icono':'remera','titulo':'Talles reales','texto':'Del S al 10'},{'icono':'cuotas','titulo':'6 cuotas sin interés','texto':'Con tarjeta de crédito'},{'icono':'descuento','titulo':'15% OFF','texto':'Pagando por transferencia'},{'icono':'envio','titulo':'Envío gratis','texto':'En compras desde $94.999'}],
   'categoriasTitulo':'Categorías','categorias':CAT,
   'destacados':{'titulo':'Mallas Verano 2026','url':'/mallas/','cantidad':6,'sub':'Talles del S al 10'},
   'calidad':{'video':M+'talles.mp4','poster':M+'talles.jpg','rotulo':'Talles reales','pregunta':'¿Me va a quedar bien?','titulo':'Sí. Talles reales, del S al 10.','texto':'Cada prenda se revisa antes de salir, para que te llegue en perfectas condiciones. Si tenés dudas con el talle, te asesoramos por WhatsApp.',
     'items':[{'titulo':'Del S al 10','texto':'Las mallas vienen en S, M, L, XL, XXL y del 6 al 10.'},{'titulo':'Sin transparencias','texto':'Mallas de máxima calidad, con un calce increíble.'},{'titulo':'Revisadas antes de salir','texto':'Inspectores de calidad revisan cada prenda antes del envío.'}]},
   'numeros':[{'valor':140000,'texto':'Ventas en la tienda','mas':True},{'valor':6,'texto':'Cuotas sin interés'},{'valor':10,'texto':'Talles, del S al 10'}],
   'porQue':{'etiqueta':'Por qué Moda Mía','titulo':'Ropa que te queda, de verdad.','texto':'Más de 140.000 ventas, envíos a todo el país y atención directa por WhatsApp.','items':[{'icono':'remera','titulo':'Talles reales','texto':'Del S al 10'},{'icono':'envio','titulo':'Envíos','texto':'A todo el país'},{'icono':'chat','titulo':'Atención','texto':'Por WhatsApp'}]},
   'resenas':{'etiqueta':'Clientas felices','titulo':'Lo que dicen nuestras clientas','texto':'Fotos y mensajes reales que nos mandaron.','items':res},
   'faqEtiqueta':'Ayuda','faqTitulo':'Preguntas frecuentes',
   'pedido':{'etiqueta':'Para el verano','titulo':'Vestidos frescos y livianos.','texto':'Muchos son talle único y abarcan hasta XXL. Armá tu Pack 3x2 y uno te sale gratis.','url':'/vestido/','cantidad':10,'botonTodos':'Ver todos los productos','urlTodos':'/productos/','botonWhatsapp':'Consultanos por WhatsApp','whatsappTexto':'Hola Moda Mía! Tengo una consulta'}
  },
  'ficha':{'chip':'Moda Mía','precioTexto':'Precio','caja':{'etiqueta':'Transferencia','titulo':'15% OFF pagando por transferencia','texto':'Y 6 cuotas sin interés con tarjeta de crédito.'},
   'confianza':[{'icono':'envio','titulo':'Envío gratis desde $94.999','texto':'A todo el país por Correo Argentino'},{'icono':'cuotas','titulo':'6 cuotas sin interés','texto':'Y 15% OFF por transferencia'},{'icono':'chat','titulo':'Atención directa','texto':'Te asesoramos por WhatsApp'}],
   'whatsappTexto':'¿Dudas con el talle?','descripcionTitulo':'Descripción','descripcionAbierta':True,
   'acordeon':[{'titulo':'Talles','texto':'Talles reales: las mallas van del S al 10 (S, M, L, XL, XXL y del 6 al 10). Muchos vestidos y remerones son talle único y abarcan hasta XXL. Revisá las medidas de cada producto antes de comprar.'},{'titulo':'Envíos y pagos','texto':'Envíos a todo el país por Correo Argentino, a domicilio o sucursal. Gratis desde $94.999. 6 cuotas sin interés con tarjeta de crédito, débito, efectivo en Rapipago o Pago Fácil, o 15% OFF por transferencia.'},{'titulo':'Cambios','texto':'Dentro de los 5 días de recibida la prenda, sin uso y en condiciones. Te damos un cupón de crédito por el valor de la prenda. Algunos productos no tienen cambio por talle: está aclarado en su descripción.'}],
   'barraTexto':'Tu prenda','barraBoton':'Comprar'},
  'logo':M+'logo-blanco.png','logoAlto':40,
  'precios':{'transferencia':15,'cuotas':6,'etiquetaPrecio':'Precio','boton':'Ver más'}
 },
 'ventas':False,'packs':[]
}
json.dump(cfg,open('config.json','w'),ensure_ascii=False,indent=1)
print('ok')
