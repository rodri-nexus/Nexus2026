# Arma config.descripcionHtml de Thelma & Louise: la descripción diseñada de cada producto (como la de Hogar Digital).
# Todo sale de la descripción que ellos cargaron en su tienda (textos, medidas, talles, cuidados) y de sus propias fotos.
# Uso: python3 docs/prospectos/thelma-louise/descripciones.py  (escribe en config.json)
import json, os, collections, html

AQUI = os.path.dirname(os.path.abspath(__file__))
OS, AC, SU, TX, BD, CL = '#2d231d', '#a8613e', '#f4efe8', '#6a5d52', '#e6dccf', '#f4efe8'
SERIF = "'Cormorant Garamond',Georgia,serif"
CDN = 'https://acdn-us.mitiendanube.com/stores/007/953/026/products/'
e = html.escape

# ---------- Datos de cada familia (copiados de su tienda) ----------
TALLES_LOMA = (['Talle', 'Medidas', 'Peso', 'Razas de referencia'], [
    ['S', '60 × 40 × 10 cm', 'Hasta 10 kg', 'Salchicha, Caniche Toy, Jack Russell, Pug, Bulldog Francés chico, Schnauzer Mini'],
    ['M', '85 × 60 × 12 cm', 'Hasta 20 kg', 'Beagle, Cocker Spaniel, Border Collie, Bulldog Francés, Boston Terrier, mestizos medianos'],
    ['L (a pedido)', '110 × 80 × 15 cm', 'Hasta 35 kg', 'Golden Retriever, Labrador, Ovejero, Boxer, Weimaraner, mestizos grandes']])
TALLES_NIDO = (['Talle', 'Medidas', 'Peso', 'Razas de referencia'], [
    ['S', 'Ø 55 × 16 cm', 'Hasta 7–8 kg', 'Caniche Toy, Salchicha, Yorkshire, Chihuahua, Pomerania, cachorros y gatos'],
    ['M', 'Ø 75 × 20 cm', 'Hasta 16–18 kg', 'Bulldog Francés, Pug, Boston Terrier, Beagle, Cocker Spaniel, Jack Russell, mestizos medianos']])
TALLES_MADERA = (['Talle', 'Medidas', 'Peso', 'Razas de referencia'], [
    ['Estándar (S)', '60 × 40 × 20 cm', 'Hasta 10 kg', 'Salchicha, Caniche Toy, Jack Russell, Pug, Bulldog Francés chico, Schnauzer Mini'],
    ['A medida', 'Personalizadas', 'A definir', 'Únicamente por encargo: escribinos para cotizar y fabricarla en el tamaño ideal para tu perro y tu espacio']])
TALLES_SIERRA = (['Talle', 'Medidas', 'Peso', 'Razas de referencia'], [
    ['S', '60 × 40 × 25 cm', 'Hasta 10 kg', 'Salchicha, Caniche Toy, Jack Russell, Pug, Bulldog Francés chico, Schnauzer Mini'],
    ['M', '90 × 60 × 25 cm', 'Hasta 20–22 kg', 'Beagle, Cocker Spaniel, Border Collie, Bulldog Francés, Boston Terrier, mestizos medianos']])
CUID_TELA = [('Funda exterior', 'Apta para lavarropas con agua fría.'), ('Funda interior impermeable', 'Se limpia fácilmente pasando un paño húmedo.')]
CUID_MADERA = [('Funda de tela', 'Retirar con el cierre y lavar en lavarropas con agua fría (programa delicado).'), ('Funda impermeable', 'Limpiar con un paño húmedo.'),
               ('Estructura de madera', 'Limpiar el polvo con paño de microfibra seco o apenas húmedo (no usar productos abrasivos ni solventes).')]
TIP = 'Si a tu perro le gusta dormir estirado por completo o está en el límite de peso, te sugerimos elegir un talle más para su mayor comodidad.'

F = {
 'loma': dict(nombre='Cama Loma', eb='Por qué la vas a elegir', h='Soporte real, ', em='que no se hunde',
   intro='Diseñamos la Cama Loma para integrar dos mundos: el bienestar y descanso ergonómico de tu mascota, y la armonía estética de tus espacios.',
   items=[('Relleno con soporte real', 'Placa entera de goma espuma recubierta en guata: no se deforma ni se hunde con el tiempo.'),
          ('Interior 100% impermeable', 'Protege el colchón contra humedad, accidentes y olores.'),
          ('Funda desmontable y lavable', 'Tapizados de alta resistencia para el uso diario, fáciles de retirar con cierre y lavar a máquina.')],
   tabla=TALLES_LOMA, tip=TIP, cuid=CUID_TELA, talle=True, lavable=True),
 'nido': dict(nombre='Cama Nido', eb='Por qué la vas a elegir', h='Un lugar para ', em='enroscarse',
   intro='Diseñamos la Cama Nido para integrar dos mundos: un espacio envolvente que brinda calma y contención a tu perro, y la armonía estética de tus espacios.',
   items=[('Refugio y descanso mullido', 'Relleno de vellón siliconado de alta densidad, con bordes elevados que dan soporte cervical para descansar enroscados.'),
          ('Interior 100% impermeable', 'Tela técnica interior que protege por completo el relleno de humedad, manchas y olores.'),
          ('Funda desmontable y lavable', 'Tapizados de alta resistencia para el día a día, fáciles de sacar con cierre y aptos para lavarropas.')],
   tabla=TALLES_NIDO, cuid=CUID_TELA, talle=True, lavable=True),
 'origen': dict(nombre='Cama Origen', eb='Por qué la vas a elegir', h='Un mueble de diseño, ', em='y su lugar para descansar',
   intro='Diseñamos la Cama Origen para integrar dos mundos: la nobleza de un mueble de diseño en madera maciza que eleva cualquier ambiente y un descanso ergonómico pensado para el bienestar de tu mascota.',
   items=[('Base en madera de Kiri maciza', 'Liviana, resistente y con vetas naturales únicas, con terminación en laca poliuretánica de fácil mantenimiento.'),
          ('Descanso elevado y ergonómico', 'Lo separa del suelo, evitando el frío y la humedad, con una placa entera de goma espuma recubierta en guata que no se deforma.'),
          ('Interior 100% impermeable', 'Funda técnica interior que sella y protege el colchón de líquidos, humedad y olores.'),
          ('Funda desmontable y lavable', 'Tapicería de alta resistencia, con cierre oculto para retirarla y lavarla en el lavarropas.')],
   tabla=TALLES_MADERA, cuid=CUID_MADERA, talle=True, lavable=True, medida=True),
 'refugio': dict(nombre='Cama Refugio', eb='Por qué la vas a elegir', h='Madera de Kiri, ', em='descanso elevado',
   intro='Diseñamos la Cama Refugio para integrar dos mundos: la nobleza de un mueble de diseño en madera maciza que eleva cualquier ambiente y un descanso ergonómico pensado para el bienestar de tu mascota.',
   items=[('Base en madera de Kiri maciza', 'Liviana, resistente y con vetas naturales únicas, con terminación en laca poliuretánica de fácil mantenimiento.'),
          ('Descanso elevado y ergonómico', 'Lo separa del suelo, evitando el frío y la humedad, con una placa entera de goma espuma recubierta en guata que no se deforma.'),
          ('Interior 100% impermeable', 'Funda técnica interior que sella y protege el colchón de líquidos, humedad y olores.'),
          ('Funda desmontable y lavable', 'Tapicería de alta resistencia, con cierre oculto para retirarla y lavarla en el lavarropas.')],
   tabla=TALLES_MADERA, cuid=CUID_MADERA, talle=True, lavable=True, medida=True),
 'sierra': dict(nombre='Cama Sierra', eb='Por qué la vas a elegir', h='Líneas puras, ', em='descanso mullido',
   intro='Diseñamos la Cama Sierra para integrar dos mundos: la calidez de un mueble de líneas puras en madera maciza que armoniza con tu hogar y un refugio elevado, suave y contenedor para el descanso diario de tu perro.',
   items=[('Estructura en madera maciza de Kiri', 'Base elevada que aísla del frío y la humedad del suelo, con laca poliuretánica satinada, resistente y fácil de limpiar.'),
          ('Descanso mullido y contenedor', 'Almohadón relleno de vellón siliconado de alta densidad, para la máxima suavidad y confort.'),
          ('Interior 100% impermeable', 'Funda técnica interna que protege el relleno contra humedad, accidentes y olores.'),
          ('Funda desmontable y lavable', 'Tapicería resistente al roce y al uso diario, con cierre para retirarla y lavarla en el lavarropas.')],
   tabla=TALLES_SIERRA, cuid=CUID_MADERA, talle=True, lavable=True),
 'funda-loma': dict(nombre='Funda Cama Loma', eb='Por qué la vas a elegir', h='Renová el look, ', em='sin cambiar la cama',
   intro='Diseñamos nuestras fundas de recambio para integrar dos mundos: renovar la estética de tus espacios las veces que quieras y mantener la higiene de su descanso de forma simple y práctica.',
   items=[('Renová el look', 'Cambiá el color o la estampa según la temporada o tu deco, sin comprar una cama nueva.'),
          ('Fácil colocación y lavado', 'Cierre reforzado de apertura amplia para sacarla y ponerla en segundos.'),
          ('Tapizados seleccionados', 'Géneros de alta resistencia y texturas nobles, que mantienen su calidad tras los lavados.')],
   tabla=(['Talle', 'Medidas', 'Compatibilidad'], [['S', '60 × 40 × 10 cm', 'Colchón Cama Loma talle S'], ['M', '85 × 60 × 12 cm', 'Colchón Cama Loma talle M'], ['L (a pedido)', '110 × 80 × 15 cm', 'Colchón Cama Loma talle L']]),
   cuid=[('Lavado', 'En lavarropas con agua fría (programa suave) y jabón neutro.')], lavable=True, funda=True),
 'funda-nido': dict(nombre='Funda Cama Nido', eb='Por qué la vas a elegir', h='Renová el look, ', em='sin cambiar la cama',
   intro='Diseñamos nuestras fundas de recambio para integrar dos mundos: renovar la estética de tus espacios las veces que quieras y mantener la higiene de su descanso de forma simple y práctica.',
   items=[('Renová el look', 'Cambiá el color o la estampa según la temporada o tu deco, sin comprar una cama nueva.'),
          ('Fácil colocación y lavado', 'Cierre reforzado de apertura amplia para sacarla y ponerla en segundos.'),
          ('Tapizados seleccionados', 'Géneros de alta resistencia y texturas nobles, que mantienen su calidad tras los lavados.')],
   tabla=(['Talle', 'Medidas', 'Compatibilidad'], [['S', 'Ø 55 × 16 cm', 'Cama Nido talle S'], ['M', 'Ø 75 × 20 cm', 'Cama Nido talle M']]),
   cuid=[('Lavado', 'En lavarropas con agua fría (programa suave) y jabón neutro.')], lavable=True, funda=True),
 'manta': dict(nombre='Manta', eb='Por qué la vas a elegir', h='Abrigo para él, ', em='cuidado para tu casa',
   intro='Diseñamos nuestra manta para integrar dos mundos: un abrigo suave para tu mascota y un accesorio textil que protege tus espacios cuidando la estética del hogar.',
   items=[('Doble textura', 'Cara superior de corderito cálido y ultrasuave; cara inferior en tela de trama resistente al uso diario.'),
          ('Protección del hogar', 'Cuida sillones, tapizados del auto y camas de pelos y suciedad.'),
          ('Versátil y práctica', 'Liviana, fácil de doblar y de llevar para sumar confort en cualquier rincón o viaje.')],
   tabla=(['Talle', 'Medidas', 'Usos'], [['Único', '80 × 120 cm', 'Perros de todos los tamaños; cubre sillones individuales, asientos de auto y camas Thelma & Louise']]),
   cuid=[('Lavado', 'En lavarropas con agua fría (programa suave).'), ('Secado', 'Al aire libre, extendida. No usar secadora de calor, para cuidar el corderito.')], lavable=True),
 'mat': dict(nombre='Mat de Viaje', eb='Por qué lo vas a elegir', h='Su lugar, ', em='en cualquier destino',
   intro='Diseñamos nuestro Mat de Viaje para integrar dos mundos: un espacio propio y confortable para tu perro en cualquier destino, y la practicidad de un accesorio liviano y estético para llevar con vos.',
   items=[('Base 100% impermeable', 'Cara inferior técnica que aísla la humedad del pasto, los pisos fríos o la arena.'),
          ('Acolchado y térmico', 'Cara superior de peluchito ultrasuave con interior de espuma que amortigua y aísla del piso.'),
          ('Portátil, estilo yoga mat', 'Se enrolla en segundos, con correas ajustables y manija para llevarlo a paseos, cafés, el auto o escapadas.')],
   tabla=(['Talle', 'Medidas', 'Usos'], [['Único', '80 × 53 × 2,5 cm', 'Salidas pet friendly, baúl o asientos del auto, parques, días de campo o colchoneta extra en casa']]),
   cuid=[('Base impermeable', 'Pasar un paño húmedo.'), ('Limpieza profunda', 'A mano o en lavarropas con agua fría (programa delicado), y secar al aire libre extendido.')], lavable=True),
 'huesito': dict(nombre='Juguete Huesito', eb='Por qué lo va a amar', h='Para jugar, ', em='con estilo',
   intro='Un juguete suave y divertido para acompañar los momentos de juego de tu perro. Confeccionado en pana y gabardina, combina distintas texturas y un diseño cuidado.',
   items=[('Suave y liviano', 'Su forma de huesito le permite agarrarlo, llevarlo y jugar cómodamente.'),
          ('Sonido interactivo', 'Suena al presionarlo: despierta la curiosidad y estimula el juego.'),
          ('Combinación de texturas', 'Pana y gabardina, dos telas suaves y agradables al tacto.')],
   lista=[('Medidas', '20 × 10 cm'), ('Materiales', 'Pana y gabardina'), ('Diseño', 'Forma de hueso con sonido incorporado'), ('Colores', 'Chocolate liso y chocolate con estampa líneas')],
   cuid=[('Limpieza', 'Con un paño húmedo y jabón suave. Dejar secar completamente al aire libre.'), ('Seguridad', 'Usarlo bajo supervisión y revisarlo seguido. Retirarlo si tiene roturas o partes sueltas.')]),
 'plato': dict(nombre='Plato Plegable', eb='Por qué lo vas a elegir', h='Agua a mano, ', em='en cada salida',
   intro='Un accesorio práctico, liviano y funcional para acompañar a tu perro en cada salida. Se pliega para llevarlo cómodo y tener siempre a mano un recipiente para agua o alimento.',
   items=[('Plegable', 'Se despliega fácil y se pliega cuando no lo usás, ocupando el mínimo espacio.'),
          ('Versátil', 'Para agua o alimento en paseos, viajes y actividades al aire libre.'),
          ('Práctico y liviano', 'Te acompaña en cualquier salida sin sumar peso.')],
   lista=[('Material', 'Silicona flexible'), ('Color', 'Negro'), ('Diseño', 'Plegable, con argolla metálica y detalle T&L')],
   cuid=[('Lavado', 'A mano, con agua tibia y jabón suave, después de cada uso. Enjuagar y dejar secar bien antes de plegarlo.')]),
 'porta': dict(nombre='Porta Bolsitas', eb='Por qué lo vas a elegir', h='Las bolsitas, ', em='siempre a mano',
   intro='Diseñamos nuestro Porta Bolsitas para acompañarte en cada paseo: práctico, liviano y de diseño minimalista, para sumar un detalle de estilo a tus salidas.',
   items=[('Se engancha fácil', 'Tira elástica y cierre metálico para sujetarlo a la correa, un bolso o una mochila.'),
          ('Recarga sencilla', 'Se abre a rosca para cambiar el rollo de bolsitas en segundos.'),
          ('Listo para usar', 'Incluye un rollo de bolsitas para estrenarlo desde el primer paseo.')],
   lista=[('Diámetro', '4,4 cm'), ('Alto', '8,9 cm'), ('Material', 'Plástico de acabado suave al tacto'), ('Sujeción', 'Tira elástica con cierre de hierro')],
   cuid=[('Lavado', 'A mano con jabón suave y agua tibia. Secar con una toalla o al aire libre.')]),
}

# Producto → familia, foto grande y par de fotos (índices de su propia galería)
P = {
 'cama-loma-boucle-liso-vx6x2': ('loma', 0, (3, 4)), 'cama-loma-pana-lineas-1tmu9': ('loma', 0, (1, 2)),
 'cama-loma-pana-lunares-1hghk': ('loma', 1, (2, 3)), 'cama-loma-pana-rayas-clasicas-10fpt': ('loma', 0, (1, 3)),
 'cama-loma-pana-trama-verde-1gn9p': ('loma', 0, (1, 2)), 'cama-nido-boucle-liso-1eqy7': ('nido', 1, (3, 7)),
 'cama-nido-pana-lunares-1c0m2': ('nido', 0, (2, 3)), 'cama-nido-pana-lunares-nxkqi': ('nido', 0, (1, 3)),
 'cama-origen-7mcfj': ('origen', 2, (1, 4)), 'cama-refugio-18gsw': ('refugio', 0, (4, 5)), 'cama-sierra-1sj28': ('sierra', 2, (0, 1)),
 'fundas-cama-loma-lmuf6': ('funda-loma', 1, (0, 5)), 'fundas-cama-nido-copia-1l1qy': ('funda-nido', 1, (0, 2)),
 'juguete-huesito-19dzp': ('huesito', 0, (1, 3)), 'manta-lineas-187y1': ('manta', 4, (1, 2)), 'manta-lunares-1ffot': ('manta', 4, (0, 3)),
 'mat-paseo-124rr': ('mat', 2, (0, 4)), 'mat-viaje-verde-8i3hm': ('mat', 2, (0, 5)),
 'plato-plegable-de-paseo-1pixp': ('plato', 2, (0, 1)), 'porta-boslitas-xfli5': ('porta', 0, (3, 4)),
}

def eb(t, c=AC): return f'<p style="margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:{c};">— {e(t)}</p>'
def h2(t, em, c=OS, ce=AC, size=32): return f'<h2 style="margin:0 0 10px 0;font-family:{SERIF};font-weight:600;font-size:{size}px;line-height:1.05;color:{c};">{e(t)}<em style="font-weight:500;color:{ce};">{e(em)}</em></h2>'
def foto(u, alt): return f'<div style="margin:0 0 22px 0;"><img src="{u}" alt="{e(alt)}" loading="lazy" style="width:100%;height:auto;border-radius:16px;display:block;"></div>'

def armar(slug, nombre_prod, gal):
    fam, ig, (a, b) = P[slug]; d = F[fam]
    url = lambda i: CDN + gal[min(i, len(gal) - 1)].split('/products/')[-1] + '-1024-1024.webp'
    tela = nombre_prod.split(' - ', 1)[1] if ' - ' in nombre_prod else ''
    h = [f'<div style="color:{OS};line-height:1.55;font-size:15px;max-width:100%;">']
    # 1) Por qué
    h.append('<div style="padding:6px 0 22px 0;">' + eb(d['eb']) + h2(d['h'], d['em']) +
             (f'<p style="display:inline-block;margin:0 0 12px 0;background:{SU};border:1px solid {BD};border-radius:999px;padding:6px 12px;font-size:12px;font-weight:600;color:{OS};">Tela: {e(tela)}</p>' if tela else '') +
             f'<p style="margin:0 0 18px 0;color:{TX};">{e(d["intro"])}</p>')
    for i, (t, x) in enumerate(d['items']):
        h.append(f'<div style="background:#ffffff;border:1px solid {BD};border-radius:16px;padding:16px;margin:0 0 10px 0;">'
                 f'<p style="margin:0 0 4px 0;font-size:12px;font-weight:700;color:{AC};">0{i + 1}</p>'
                 f'<h3 style="margin:0 0 6px 0;font-family:{SERIF};font-weight:600;font-size:22px;line-height:1.1;color:{OS};">{e(t)}</h3>'
                 f'<p style="margin:0;color:{TX};">{e(x)}</p></div>')
    h.append('</div>')
    h.append(foto(url(ig), nombre_prod))
    # 2) Medidas (oscuro)
    h.append(f'<div style="background:{OS};color:{CL};border-radius:18px;padding:22px 16px;margin:0 0 22px 0;">' + eb('Medidas', '#d9a07c'))
    if d.get('tabla'):
        cab, filas = d['tabla']
        h.append(h2('Elegí ' if d.get('talle') else 'Medidas ', 'su talle' if d.get('talle') else 'y usos', CL, '#d9a07c', 28))
        for f in filas:
            h.append(f'<div style="border-top:1px solid rgba(244,239,232,.18);padding:12px 0;">'
                     f'<p style="margin:0 0 4px 0;"><strong style="color:{CL};font-size:16px;">{e(f[0])}</strong> <span style="color:#d9a07c;">· {e(f[1])}</span>' +
                     (f' <span style="color:{CL};">· {e(f[2])}</span>' if len(f) > 3 else '') + '</p>'
                     f'<p style="margin:0;color:#cdbfb2;font-size:13.5px;">{e(f[-1])}</p></div>')
        if d.get('tip'):
            h.append(f'<p style="margin:10px 0 0 0;background:rgba(244,239,232,.08);border-radius:12px;padding:12px;color:{CL};font-size:13.5px;"><strong>Tip:</strong> {e(d["tip"])}</p>')
    else:
        h.append(h2('Medidas ', 'y materiales', CL, '#d9a07c', 28) + '<ul style="margin:0;padding:0 0 0 18px;">' +
                 ''.join(f'<li style="margin:0 0 8px 0;"><strong style="color:{CL};">{e(k)}:</strong> <span style="color:#cdbfb2;">{e(v)}</span></li>' for k, v in d['lista']) + '</ul>')
    h.append('</div>')
    # 3) Par de fotos
    h.append('<div style="margin:0 0 22px 0;"><table style="width:100%;border-collapse:collapse;"><tbody><tr>'
             f'<td style="width:50%;padding:0 4px 0 0;vertical-align:top;"><img src="{url(a)}" alt="{e(nombre_prod)}" loading="lazy" style="width:100%;height:auto;border-radius:12px;display:block;"></td>'
             f'<td style="width:50%;padding:0 0 0 4px;vertical-align:top;"><img src="{url(b)}" alt="{e(nombre_prod)}" loading="lazy" style="width:100%;height:auto;border-radius:12px;display:block;"></td>'
             '</tr></tbody></table></div>')
    # 4) Cuidados
    h.append(f'<div style="background:{SU};border-radius:18px;padding:20px 16px;margin:0 0 22px 0;">' + eb('Cuidados') + h2('Fácil de ', 'mantener', size=28) +
             ''.join(f'<p style="margin:0 0 10px 0;"><strong style="color:{OS};">{e(k)}.</strong> <span style="color:{TX};">{e(v)}</span></p>' for k, v in d['cuid']) + '</div>')
    # 5) Preguntas (solo con lo que dice su tienda)
    q = []
    if d.get('talle'): q.append(('¿Qué talle elijo?', 'Guiate por el peso y las medidas de la tabla. Si tenés dudas, escribinos por WhatsApp y te asesoramos.'))
    if d.get('medida'): q.append(('¿La hacen en otra medida?', 'Sí. Para perros medianos o grandes, o un espacio específico, la fabricamos a medida y por encargo. Escribinos para cotizar.'))
    if d.get('funda'): q.append(('¿Sirve para mi cama?', 'Es exclusiva para la ' + ('Cama Loma' if fam == 'funda-loma' else 'Cama Nido') + ': elegí el mismo talle que tu cama.'))
    if fam in ('loma', 'nido', 'origen', 'refugio', 'sierra'):
        q.append(('¿Puedo cambiarle la funda después?', 'Sí. Las fundas se venden por separado, así renovás el look sin cambiar la cama.'))
    q.append(('¿Cómo puedo pagar?', 'Con 15% OFF pagando por transferencia o efectivo, o en 3 cuotas sin interés.'))
    h.append('<div style="padding:0 0 22px 0;">' + eb('Preguntas') + h2('Antes de ', 'comprar', size=28) +
             ''.join(f'<p style="margin:0 0 4px 0;"><strong style="color:{OS};">{e(k)}</strong></p><p style="margin:0 0 14px 0;color:{TX};">{e(v)}</p>' for k, v in q) + '</div>')
    # 6) Cierre
    h.append(f'<div style="background:{OS};border-radius:18px;padding:24px 16px;text-align:center;">'
             f'<p style="margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#d9a07c;">Thelma &amp; Louise</p>'
             f'<h2 style="margin:0 0 8px 0;font-family:{SERIF};font-weight:600;font-size:34px;line-height:1;color:{CL};">For homes <em style="font-weight:500;color:#d9a07c;">with dogs</em></h2>'
             f'<p style="margin:0;color:#cdbfb2;">15% OFF por transferencia o efectivo · 3 cuotas sin interés</p></div>')
    h.append('</div>')
    return ''.join(h)

if __name__ == '__main__':
    import sys
    prod = json.load(open(sys.argv[1] if len(sys.argv) > 1 else os.path.join(AQUI, 'productos.json')))
    cfg_p = os.path.join(AQUI, 'config.json')
    cfg = json.load(open(cfg_p), object_pairs_hook=collections.OrderedDict)
    cfg['descripcionHtml'] = collections.OrderedDict((f'/productos/{k}/', armar(k, prod[k]['nombre'], prod[k]['gal'])) for k in P)
    json.dump(cfg, open(cfg_p, 'w'), ensure_ascii=False, indent=2); open(cfg_p, 'a').write('\n')
    print(len(cfg['descripcionHtml']), 'productos')
