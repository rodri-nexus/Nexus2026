import json
c=json.load(open('config.json'))
fab=c.pop('fabrica')
M='https://nevux.ar/media/moda-mia/'
cat=lambda n:open('catimg/'+n+'.url').read().strip()
res=fab['home']['resenas']['items']
c['calle']={
 'acento':'#c8a27c','acentoSuave':'#ecdcc9','cuotas':6,
 'marquesina':['Liquidación Navidad hasta el 24/12','6 cuotas sin interés','15% OFF por transferencia','Envío gratis desde $94.999','Talles reales del S al 10'],
 'home':{
  'portada':{'video':M+'portada.mp4','poster':M+'portada.jpg','etiqueta':'Moda mujer · Talles del S al 10','titulo':['Este verano','tu talle','existe'],
    'texto':'Mallas, vestidos y remerones en talles reales. Envíos a todo el país por Correo Argentino.',
    'botones':[{'texto':'Ver mallas','url':'/mallas/'},{'texto':'Ver todo','url':'/productos/'}]},
  'beneficios':[{'icono':'camion','titulo':'Envío gratis','texto':'En compras desde $94.999'},{'icono':'tarjeta','titulo':'6 cuotas sin interés','texto':'Con tarjeta de crédito'},
    {'icono':'flechas','titulo':'15% OFF','texto':'Pagando con transferencia'},{'icono':'cambio','titulo':'Cambios','texto':'Dentro de los 5 días'}],
  'encontra':{'titulo':'Encontrá lo tuyo','items':[
    {'nombre':'Mallas','url':'/mallas/','foto':M+'portada.jpg'},
    {'nombre':'Vestidos','url':'/vestido/','foto':M+'r3.jpg'},
    {'nombre':'Remerones','url':'/remerones/','foto':M+'r5.jpg'},
    {'nombre':'Abrigos','url':'/abrigos/','foto':M+'c-monica.jpg'},
    {'nombre':'Mía Deco','url':'/deco-home/','foto':M+'r6.jpg'}]},
  'destacados':{'etiqueta':'Verano 2026','titulo':'Mallas','url':'/mallas/','cantidad':6},
  'look':{'etiqueta':'Elegí tu vestido','titulo':'Armá tu look','url':'/vestido/','cantidad':8,'cardTitulo':'En este look'},
  'pack':{'video':M+'r2.mp4','poster':M+'r2.jpg','cartel':'Vestidos <em>3x2</em>','etiqueta':'Promo','titulo':'Pack vestidos 3x2','texto':'Elegí 3 vestidos del pack y pagás 2. Combiná modelos y colores como quieras.','boton':'Armá tu pack','url':'/pack-vestido-3-x-2-qq6p1/'},
  'segunda':{'etiqueta':'Liquidación hasta el 24/12','titulo':'Mía Navidad','url':'/navidad/','cantidad':8},
  'opiniones':{'etiqueta':'Clientas felices','titulo':'Lo que dicen','items':[{'nombre':r['nombre'],'detalle':r.get('detalle',''),'foto':(r.get('fotos') or [r.get('foto')])[0] if (r.get('fotos') or r.get('foto')) else '','texto':r['texto']} for r in res]},
  'movimiento':{'logo':M+'logo-blanco.png','titulo':'en movimiento','instagram':'https://www.instagram.com/moda_mia_arg/','videos':[{'video':M+'r%d.mp4'%i,'poster':M+'r%d.jpg'%i} for i in (1,3,4,5,6,2)]},
  'marca':'Moda Mía'},
 'ficha':{'cajas':[{'icono':'tarjeta','titulo':'6 cuotas sin interés','texto':'Con tarjeta de crédito'},{'icono':'cambio','titulo':'Cambios dentro de los 5 días','texto':'Con cupón de crédito para tu próxima compra'}],
   'tarjetas':[{'icono':'camion','titulo':'Envío gratis','texto':'Desde $94.999 a todo el país'},{'icono':'escudo','titulo':'Compra segura','texto':'Tarjeta o transferencia'},{'icono':'regla','titulo':'Talles reales','texto':'Del S al 10'}]}
}
json.dump(c,open('config-calle.json','w'),ensure_ascii=False)
print('ok')
