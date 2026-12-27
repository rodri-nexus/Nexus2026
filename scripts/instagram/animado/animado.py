# Reels animados de @nevux.app con la estructura del Reel viral de 127 mil que mandó Rodrigo (29/11):
# gancho de dolor con una tiendita, 6 piezas numeradas (bolitas que se prenden), subtítulos palabra por palabra,
# y cierre "Comentá TIENDA". Estilo navideño de diciembre. Es una ilustración: no muestra datos de ningún cliente.
# Uso: python3 scripts/instagram/animado/animado.py [piezas]   → public/ig/reels/<nombre>.mp4 (+ .jpg)
import json, os, re, subprocess, sys, tempfile, shutil
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, ".."))
from audio import tts_palabras, dur, mezclar
SALIDA = os.path.join(AQUI, "..", "..", "..", "public", "ig", "reels")
FPS = 30

GUIONES = {
  "piezas": dict(
    portada=["¿Por qué tu tienda", "no vende?"],
    cierre=dict(palabra="TIENDA", resto="y te digo qué le falta"),
    claves=["tienda", "nadie", "compra", "seis", "piezas", "precio", "envío", "confianza", "dudas", "hoy", "más", "ahora"],
    escenas=[
      dict(id="gancho", voz="Abrís tu tienda online, cargás los productos, les ponés precio… entra gente, y nadie compra."),
      dict(id="intro", voz="No es mala suerte. Le faltan seis piezas."),
      dict(id="p1", fix="Ponelo", voz="Uno: el precio. Si con transferencia sale menos y no se ve, nadie se entera. Ponelo a la vista."),
      dict(id="p2", fix="Decilo", voz="Dos: el envío. Si se entera recién al pagar, se va. Decilo arriba, apenas entra."),
      dict(id="p3", fix="Compra", voz="Tres: confianza. Una tienda que no conoce da miedo. Compra protegida, cambios y WhatsApp, a la vista."),
      dict(id="p4", fix="Respondelas", voz="Cuatro: las dudas. Cada pregunta sin respuesta es alguien que se va. Respondelas en la ficha."),
      dict(id="p5", fix="Decile", voz="Cinco: un motivo para hoy. El lo pienso enfría la venta. Decile que si compra antes del corte, sale hoy."),
      dict(id="p6", fix="Llevando", voz="Y seis: una razón para llevar más. Llevando dos, quince por ciento menos."),
      dict(id="final", voz="Con las seis piezas, la misma gente… ahora compra."),
      dict(id="cierre", voz="¿Y tu tienda? Comentá tienda, y te digo qué le falta."),
    ]),
  # Estructura del Reel viral de 201 mil (01/12, búsqueda "vender más online"): novato vs. pro en rondas, con una carrera abajo.
  "novata": dict(
    html="versus.html", piezas=5,
    portada=["Tienda novata", "vs. tienda pro"],
    cierre=dict(palabra="TIENDA", resto="y te digo qué le falta"),
    claves=["novata", "pro", "navidad", "vender", "anuncios", "clic", "real", "nochebuena", "mostrar", "ventas"],
    escenas=[
      dict(id="gancho", voz="Dos tiendas en Tiendanube. Mismos productos, mismas visitas. Pero solo una va a vender en Navidad."),
      dict(id="r1a", voz="La novata escribe: producto de excelente calidad."),
      dict(id="r1b", voz="La pro responde lo que le preguntan: qué trae, medidas, cuándo llega."),
      dict(id="r2a", voz="La novata esconde el descuento por transferencia, en letra chica."),
      dict(id="r2b", voz="La pro lo pone en grande: el mejor precio, a la vista."),
      dict(id="r3a", voz="En la novata, el envío aparece recién al pagar. Y el cliente se va."),
      dict(id="r3b", voz="En la pro, el envío está arriba, antes de pagar. Y compra."),
      dict(id="r4a", voz="¿No vende? La novata paga más anuncios."),
      dict(id="r4b", voz="La pro arregla lo que pasa después del clic. Mismas visitas, más ventas."),
      dict(id="r5a", voz="Para Navidad, la novata pone: ¡quedan dos! Hace un mes."),
      dict(id="r5b", voz="La pro pone una cuenta regresiva real, a Nochebuena."),
      dict(id="final", voz="Las dos tenían la misma Tiendanube. La pro sabía qué mostrar."),
      dict(id="cierre", voz="¿Tu tienda es novata o pro? Comentá tienda, y te digo qué le falta."),
    ]),
  # Estructura del Reel viral de 1 millón (03/12, búsqueda "emprendimiento sin ventas"): mismo punto de partida, uno lo hace al revés,
  # el otro hace lo contrario en 3 pasos, "mismas cosas, orden contrario" y "¿vos cuál sos?".
  "orden": dict(
    html="orden.html", piezas=0,
    portada=["Así arma su tienda", "el que no vende"],
    cierre=dict(palabra="TIENDA", resto="y te digo qué te falta"),
    claves=[],
    escenas=[
      dict(id="gancho", voz="Así arma su tienda online alguien que no vende. Y así la arma alguien que sí."),
      dict(id="igual", voz="Misma Tiendanube. Mismos productos. Misma plata."),
      dict(id="r1", voz="El que no vende arranca por afuera: pone toda la plata en anuncios."),
      dict(id="r2", voz="Entran visitas… ven una ficha que no dice nada, y se van."),
      dict(id="r3", voz="¿Y qué hace? Más anuncios. Y la plata se va igual, todos los meses."),
      dict(id="contrario", voz="El que vende hace lo contrario."),
      dict(id="v1", voz="Uno: primero arma la ficha. Precio, envío y dudas, a la vista."),
      dict(id="v2", voz="Dos: usa lo que ya tiene. Su misma Tiendanube, sin apps y sin cambiar de plantilla."),
      dict(id="v3", voz="Tres: recién ahí pone anuncios. Y las mismas visitas, ahora compran."),
      dict(id="orden", voz="Mismas cosas, orden contrario. Uno paga anuncios y reza para vender. El otro arma la tienda que vende, y después trae gente."),
      dict(id="cierre", voz="¿Vos cuál de los dos sos? Comentá tienda, y te digo qué te falta."),
    ]),
  # Estructura del Reel de 58 mil (05/12, sitios web): el portero de Google te hace 6 preguntas, cada "no" es una cruz, repaso y "Comentá WEB".
  "portero": dict(
    html="portero.html", piezas=0,
    portada=["¿Por qué tu negocio", "no aparece en Google?"],
    cierre=dict(palabra="WEB", resto="y te armo una muestra gratis"),
    claves=[],
    escenas=[
      dict(id="gancho", voz="Querés que tu negocio aparezca en Google. Pero en la puerta hay un portero… y te hace seis preguntas."),
      dict(id="q1", no="No", voz="Uno: ¿tenés tu ficha de Google, con fotos y horarios? No."),
      dict(id="q2", no="Solo", voz="Dos: ¿tenés página propia, o solo Instagram? Solo Instagram."),
      dict(id="q3", no="Tampoco", voz="Tres: ¿le pediste a Google que la encuentre? Tampoco."),
      dict(id="q4", no="Inicio", voz="Cuatro: ¿el título dice qué hacés y dónde? Dice: Inicio."),
      dict(id="q5", no="eternidad", voz="Cinco: ¿carga rápido en el celular? Tarda una eternidad."),
      dict(id="q6", no="No", voz="Seis: ¿tiene tu dirección, tu horario y tu WhatsApp? No."),
      dict(id="repaso", voz="Seis preguntas, seis no. ¿Y te quejás de que no aparecés?"),
      dict(id="giro", voz="Una página bien hecha ya viene con las seis. Y el portero, te deja pasar."),
      dict(id="cierre", voz="¿Tu negocio no aparece en Google? Comentá web, y te armo una muestra gratis."),
    ]),
  # Estructura del Reel "motivado vs. disciplinado" (06/12): dos cavan buscando diamantes; el motivado se cansa justo arriba.
  "constante": dict(
    html="cava.html", piezas=0,
    portada=["El motivado", "vs. el constante"],
    cierre=dict(palabra="TIENDA", resto="y te digo qué le falta"),
    claves=[],
    escenas=[
      dict(id="intro", voz="Dos emprendedores abren su tienda el mismo día."),
      dict(id="motivado", voz="El motivado arranca a full: reels, anuncios, sorteos. Todo junto."),
      dict(id="constante", voz="El constante va más lento: un post, una historia, una ficha mejor."),
      dict(id="ganando", voz="Día cuarenta: el motivado va ganando."),
      dict(id="cansa", voz="Pero no vende… y se cansa. Saca el celular, y mira cómo les va a otros."),
      dict(id="sigue", voz="El constante sigue: un post, una respuesta, una ficha más. Todos los días."),
      dict(id="llega", voz="Día noventa: llega. Primera venta… y otra… y otra."),
      dict(id="unDia", voz="¿Y el motivado? Estaba justo arriba. A un día."),
      dict(id="mensaje", voz="Puede que estés a un día de que tu tienda empiece a vender. No largues ahora."),
      dict(id="cierre", voz="¿Querés que tu ficha te ayude a llegar? Comentá tienda, y te digo qué le falta."),
    ]),
  # Estructura del Reel "Así es la vida del emprendedor" (06/12): zigzag de subidas y bajadas con caritas.
  "zigzag": dict(
    html="zigzag.html", piezas=0,
    portada=["La vida de una", "tienda online"],
    cierre=dict(palabra="TIENDA", resto="y te digo qué le falta"),
    claves=[],
    escenas=[
      dict(id="gancho", voz="Así es la vida de una tienda online."),
      dict(id="p1", voz="Abrís tu tienda: estás emocionado."),
      dict(id="p2", voz="Pasa una semana… y nadie compra."),
      dict(id="p3", voz="¡Primera venta! Ya está: esto funciona."),
      dict(id="p4", voz="Te reclaman un envío. Nadie te avisó de esta parte."),
      dict(id="p5", voz="Black Friday: vendés como nunca."),
      dict(id="p6", voz="Diciembre… y nada. Pensás en cerrar."),
      dict(id="p7", voz="Arreglás la ficha: precio, envío y dudas, a la vista."),
      dict(id="p8", voz="Y la tienda empieza a vender, sin depender del Black Friday."),
      dict(id="final", voz="Subidas y bajadas hay siempre. Lo que cambia es la ficha."),
      dict(id="cierre", voz="¿En qué parte estás vos? Comentá tienda, y te digo qué le falta a la tuya."),
    ]),
  # Estructura del Reel "Mentiras de emprendedores cuando empezamos" (06/12): frase y la verdad entre paréntesis. Remate propio.
  "mentiras": dict(
    html="mentiras.html", piezas=0,
    portada=["Mentiras piadosas", "de las tiendas online"],
    cierre=dict(palabra="TIENDA", resto="y te digo qué mostrar"),
    claves=[],
    escenas=[
      dict(id="gancho", voz="Mentiras piadosas de las tiendas online. Las que todos dijimos alguna vez."),
      dict(id="m1", no="hace", voz="¡Últimas unidades! … Hace tres meses."),
      dict(id="m2", no="si", voz="Envío en veinticuatro horas. … Si el correo quiere."),
      dict(id="m3", no="mi", voz="Más de mil clientes felices. … Mi vieja y mi tía."),
      dict(id="m4", no="a", voz="Respondemos al instante. … A los tres días."),
      dict(id="m5", no="es", voz="Precio especial por hoy. … Es el mismo desde marzo."),
      dict(id="m6", no="no", voz="Producto de excelente calidad. … No sabía qué más poner."),
      dict(id="m7", no="ni", voz="Consultá precio por privado. … Ni yo me acuerdo."),
      dict(id="giro", no="Spoiler", voz="No son mentiras: son estrategias de marketing. Spoiler: el cliente se da cuenta."),
      dict(id="verdad", voz="Lo que vende es la verdad, bien mostrada: stock real, plazos reales, el precio a la vista y las dudas respondidas."),
      dict(id="cierre", voz="Comentá tienda, y te digo qué mostrar en la tuya."),
    ]),
  # Segunda parte de "constante" (el Reel con más alcance, 13/12): el que espera a enero vs. el que arranca hoy.
  "enero": dict(
    html="cava2.html", piezas=0,
    portada=["El que espera a enero", "vs. el que arranca hoy"],
    cierre=dict(palabra="TIENDA", resto="y te digo por dónde arrancar"),
    claves=[],
    escenas=[
      dict(id="intro", voz="Dos emprendedores quieren que su tienda venda en el año nuevo."),
      dict(id="enero", voz="El primero dice: el uno de enero arranco. Y se queda mirando el celular."),
      dict(id="hoy", voz="El segundo arranca hoy, catorce de diciembre: un post, una ficha mejor, una respuesta."),
      dict(id="fiestas", voz="Pasan las fiestas. Uno espera… el otro, todos los días un poco."),
      dict(id="arranca", voz="Uno de enero: el primero, recién empieza a cavar. Desde cero."),
      dict(id="sigue", voz="El segundo ya lleva tres semanas. Y sigue, sin parar."),
      dict(id="llega", voz="Treinta y uno de enero: llega. Primera venta… y otra… y otra."),
      dict(id="mitad", voz="¿Y el de enero? Va por la mitad. Le falta todo lo que el otro hizo en diciembre."),
      dict(id="mensaje", voz="No esperes a enero. Arrancá hoy: lo que hagas hoy, en enero ya se nota."),
      dict(id="cierre", voz="¿Querés arrancar con tu tienda? Comentá tienda, y te digo por dónde."),
    ]),
  # Lunes 21/12: tercera parte del formato de los dos que cavan (el de más alcance: 1.383 y 1.241 reproducciones).
  "precio": dict(
    html="cava3.html", piezas=0,
    portada=["Bajar el precio", "vs. mejorar tu tienda"],
    cierre=dict(palabra="TIENDA", resto="y te digo qué le falta"),
    claves=[],
    escenas=[
      dict(id="intro", voz="Dos emprendedores venden el mismo producto. Ninguno vende."),
      dict(id="baja", voz="El primero baja el precio: diez por ciento, envío gratis, veinte, dos por uno."),
      dict(id="mejora", voz="El segundo deja el precio y mejora la tienda: mejores fotos, cuotas claras, una ficha que explica."),
      dict(id="ganando", voz="Al principio, el de los descuentos va ganando. Entra gente."),
      dict(id="margen", voz="Pero cada venta le deja menos. Treinta, cuarenta por ciento… y ya no le queda margen."),
      dict(id="sigue", voz="El segundo sigue: responde rápido, muestra el envío, contesta las dudas antes de que pregunten."),
      dict(id="llega", voz="Día noventa: vende. Al mismo precio de siempre… y otra… y otra."),
      dict(id="plata", voz="¿Y el de los descuentos? Vende, pero trabaja gratis."),
      dict(id="mensaje", voz="Bajar el precio no arregla una tienda que no convence. Primero mejorá la tienda."),
      dict(id="cierre", voz="¿Querés saber qué le falta a la tuya? Comentá tienda, y te digo."),
    ]),
  # Lunes 28/12: sexta parte de los dos que cavan (calendario de 30 días): el que espera a marzo vs. el que arranca el 2 de enero.
  "marzo": dict(
    html="cava6.html", piezas=0,
    portada=["El que espera a marzo", "vs. el del 2 de enero"],
    cierre=dict(palabra="TIENDA", resto="y te digo por dónde arrancar"),
    claves=[],
    escenas=[
      dict(id="intro", voz="Dos emprendedores tienen su tienda. Llega enero."),
      dict(id="marzo", voz="El primero dice: en enero no se vende. Arranco en marzo. Y guarda la pala."),
      dict(id="enero", voz="El segundo arranca el dos de enero: saca la Navidad, arregla una ficha, contesta rápido."),
      dict(id="verano", voz="Pasa enero. Uno, de vacaciones… el otro, todos los días un poco."),
      dict(id="sigue", voz="Febrero. El segundo ya tiene la tienda lista. Y sigue."),
      dict(id="llega", voz="Mediados de febrero: llega. Primera venta… y otra… y otra."),
      dict(id="mitad", voz="¿Y el de marzo? Recién agarra la pala. Le falta todo lo que el otro hizo en el verano."),
      dict(id="mensaje", voz="Enero no es un mes perdido. Es el mes para dejar la tienda lista."),
      dict(id="cierre", voz="¿Querés arrancar el dos de enero? Comentá tienda, y te digo por dónde."),
    ]),
  # Miércoles 23/12: cuarta parte del formato de los dos que cavan.
  "responde": dict(
    html="cava4.html", piezas=0,
    portada=["Contestar mañana", "vs. contestar ya"],
    cierre=dict(palabra="TIENDA", resto="y te digo cómo"),
    claves=[],
    escenas=[
      dict(id="intro", voz="Dos tiendas venden lo mismo. A las dos les escriben."),
      dict(id="lenta", voz="La primera contesta cuando puede: a la noche, al otro día… mañana."),
      dict(id="rapida", voz="La segunda contesta en cinco minutos: sí hay, te llega el lunes, te paso el link."),
      dict(id="preguntan", voz="Las dos reciben las mismas preguntas: ¿precio? ¿envío? ¿hay talle?"),
      dict(id="enfria", voz="Pero el cliente de la primera no espera. Le escribe a otra tienda… y compra ahí."),
      dict(id="sigue", voz="La segunda sigue: contesta rápido, todos los días. Aunque sea con un mensaje guardado."),
      dict(id="llega", voz="Día noventa: vende. Una… y otra… y otra."),
      dict(id="fueron", voz="¿Y la primera? Tenía los mismos clientes. Se fueron mientras esperaban."),
      dict(id="mensaje", voz="El que pregunta, quiere comprar ahora. Contestá rápido: es la venta más fácil."),
      dict(id="cierre", voz="¿Querés que tu tienda conteste las dudas antes de que pregunten? Comentá tienda, y te digo cómo."),
    ]),
  # Viernes 25/12, Navidad: resumen de las 4 lecciones de los reels de los dos que cavan, corto.
  "lecciones": dict(
    html="cava5.html", piezas=0,
    portada=["4 lecciones del año", "¡Feliz Navidad!"],
    cierre=dict(palabra="2027", resto="y arrancamos juntos"),
    claves=[],
    escenas=[
      dict(id="intro", voz="Este año cavamos juntos. Y aprendimos cuatro cosas."),
      dict(id="uno", voz="Uno: el constante le gana al motivado. Un poco, todos los días."),
      dict(id="dos", voz="Dos: no esperes a enero. Lo que hacés hoy, en enero se nota."),
      dict(id="tres", voz="Tres: mejorá la tienda antes de bajar el precio."),
      dict(id="cuatro", voz="Cuatro: el que pregunta quiere comprar ahora. Contestá rápido."),
      dict(id="navidad", voz="Gracias por estar este año. ¡Feliz Navidad!"),
      dict(id="cierre", voz="¿Arrancamos juntos el próximo año? Comentá dos mil veintisiete, y te escribo."),
    ]),
  # Miércoles 16/12: el iceberg del emprendedor (emocional y para compartir, como el de más alcance).
  "iceberg": dict(
    html="iceberg.html", piezas=0,
    portada=["El iceberg", "del emprendedor"],
    cierre=dict(palabra="TIENDA", resto="si querés que tu tienda trabaje por vos"),
    claves=[],
    escenas=[
      dict(id="gancho", voz="Esto es lo que la gente ve de tu tienda."),
      dict(id="ven", voz="Una venta. Un post lindo. Un cliente contento."),
      dict(id="abajo", voz="Y esto es lo que no ve."),
      dict(id="l1", voz="Las noches cargando productos."),
      dict(id="l2", voz="Las fichas que reescribiste diez veces."),
      dict(id="l3", voz="Los mensajes que respondiste a las once de la noche."),
      dict(id="l4", voz="Los pedidos que armaste vos, uno por uno."),
      dict(id="l5", voz="Los días en que no vendiste nada… y seguiste igual."),
      dict(id="giro", voz="La venta es la punta. Lo que la sostiene es todo lo de abajo."),
      dict(id="mensaje", voz="Si hoy estás abajo, seguí: la punta se construye desde ahí."),
      dict(id="cierre", voz="Mandáselo a un emprendedor que lo necesite. Y si querés que tu tienda trabaje un poco por vos, comentá tienda."),
    ]),
  # Viernes 18/12: "Tu tienda está linda… pero nadie entra" (historia con giro; tienda lista en calle vacía → publicidad = cartel en la avenida).
  "calle": dict(
    html="calle.html", piezas=0,
    portada=["Tu tienda está linda…", "pero nadie entra"],
    cierre=dict(palabra="TIENDA", resto="y te digo qué le falta a la tuya"),
    claves=[],
    escenas=[
      dict(id="gancho", voz="Armaste la tienda más linda del barrio. Fotos, precios, envíos. Todo."),
      dict(id="vacia", voz="Abrís… y no entra nadie. Ni uno."),
      dict(id="culpa", voz="Y pensás: algo hice mal. ¿Serán los precios? ¿Las fotos?"),
      dict(id="giro", voz="Pero la tienda no era el problema. El problema es que está en una calle por la que no pasa nadie."),
      dict(id="organico", voz="Publicar sin pagar es pegar un cartel en tu propia vidriera: lo ven los pocos que ya pasan por ahí."),
      dict(id="anuncio", voz="La publicidad es poner ese cartel en la avenida, donde pasa la gente que todavía no te conoce."),
      dict(id="llegan", voz="Ahí sí entra gente. Y como tu tienda ya está lista, tiene con qué venderles."),
      dict(id="mensaje", voz="Primero, una tienda lista. Después, traer gente. Hacen falta las dos."),
      dict(id="cierre", voz="Mandáselo a alguien con la tienda linda y vacía. Y si querés saber qué le falta a la tuya, comentá tienda."),
    ]),
}

def norm(w): return re.sub(r"[^\wáéíóúñü]", "", w.lower())

def main():
    nombre = sys.argv[1] if len(sys.argv) > 1 else "piezas"
    g = GUIONES[nombre]
    tmp = tempfile.mkdtemp()
    escenas, palabras, lista, t = [], [], os.path.join(tmp, "l.txt"), 0.0
    claves = set(g["claves"])
    with open(lista, "w") as fl:
        for i, e in enumerate(g["escenas"]):
            mp3, wav = os.path.join(tmp, f"v{i}.mp3"), os.path.join(tmp, f"v{i}.wav")
            pal = tts_palabras(e["voz"], mp3, rate="+14%")
            pad = 0.45 if e["id"] in ("final",) else 0.2
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", mp3, "-af", f"apad=pad_dur={pad}", "-ar", "44100", "-ac", "1", wav], check=True)
            d = dur(wav)
            if e["id"] == "cierre": d += 1.6  # deja ver la caja de comentario escrita
            marcas = {}
            for a, b, w in pal:
                marcas.setdefault(norm(w), a)
                palabras.append([t + a, t + b, w, norm(w) in claves])
            if e.get("fix"): marcas["__fix"] = marcas[norm(e["fix"])]
            if e.get("no"): marcas["__no"] = [a for a, b, w in pal if norm(w) == norm(e["no"])][-1]  # última vez que dice esa palabra (la respuesta)
            escenas.append(dict(id=e["id"], ini=t, fin=t + d, marcas=marcas))
            fl.write(f"file '{wav}'\n")
            t += d
    total = t
    voz = os.path.join(tmp, "voz.m4a")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lista, "-af", f"apad=whole_dur={total}", "-c:a", "aac", "-b:a", "192k", voz], check=True)
    gan = escenas[0]
    guion = dict(escenas=escenas, palabras=palabras, piezas=g.get("piezas") or sum(1 for e in escenas if re.match(r"p\d$", e["id"])), html=g.get("html", "escena.html"), subtitulos=bool(os.environ.get("SUBTITULOS")),  # sin subtítulos por defecto (pedido de Rodrigo, 02/12)
                
                 cierre=g["cierre"], portada=g["portada"], portadaT=gan["ini"] + gan["marcas"].get("nadie", gan["fin"] - gan["ini"] - 1.0) + 0.6)
    gj = os.path.join(tmp, "guion.json"); json.dump(guion, open(gj, "w"))
    if os.environ.get("PRUEBA"):  # solo unos cuadros sueltos (2 por escena), para revisar el dibujo
        json.dump(guion, open(os.environ["PRUEBA"] + "/guion.json", "w")); print("guion listo", total); return
    fr = os.path.join(tmp, "fr")
    nodep = subprocess.check_output(["npm", "root", "-g"]).decode().strip()
    subprocess.run(["node", os.path.join(AQUI, "cuadros.js"), gj, fr, str(FPS), f"{total}"], check=True, env=dict(os.environ, NODE_PATH=nodep))
    os.makedirs(SALIDA, exist_ok=True)
    sinm = os.path.join(tmp, "v.mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", os.path.join(fr, "%05d.png"), "-i", voz,
                    "-c:v", "libx264", "-preset", "slow", "-crf", "14", "-tune", "animation", "-pix_fmt", "yuv420p", "-profile:v", "high",
                    "-c:a", "copy", "-shortest", "-movflags", "+faststart", sinm], check=True)
    out = os.path.join(SALIDA, f"{nombre}-animado.mp4")
    mezclar(sinm, voz, out)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(fr, "00000.png"), "-q:v", "1", os.path.join(SALIDA, f"{nombre}-animado.jpg")], check=True)
    print(nombre, f"{total:.1f} s", f"{os.path.getsize(out) / 1e6:.1f} MB")
    if os.environ.get("GUARDAR"): shutil.copytree(fr, os.environ["GUARDAR"], dirs_exist_ok=True)
    shutil.rmtree(tmp, ignore_errors=True)

main()
