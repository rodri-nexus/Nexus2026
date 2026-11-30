# Reel "Una compra real en Hogar Digital": grabación de la tienda en vivo + voz de Tomás + música suave + rótulos de Nevux.
# NAVIDAD=1: estilo festivo (guirnalda, nieve, rótulos dorados, progreso en bolitas) y MUSICA=navidad: cascabeles y celesta.
# Uso: python3 scripts/instagram/grabacion/compra.py [piezas|compra|movimiento|home|corte|computadora|preguntas|perfumez|perfumez-ficha|catalogo] (RELOJ=... para fijar el reloj del navegador)   (necesita Playwright, edge-tts, numpy, Pillow y ffmpeg)
# Sale en public/ig/reels/compra.mp4 (+ .jpg). La portada va integrada como primer cuadro.
import json, os, subprocess, sys, tempfile, shutil
from PIL import Image, ImageDraw, ImageFont, ImageFilter
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, ".."))
from audio import tts, dur, mezclar

RAIZ = os.path.join(AQUI, "..", "..", "..")
SALIDA = os.path.join(RAIZ, "public", "ig", "reels")
FUENTES = os.path.join(AQUI, "..", "hd", "fuentes")
W, H, FPS = 1080, 1920, 30
VERDE, VERDE2, BG = (52, 211, 153), (110, 231, 183), (7, 8, 10)
F = lambda n, s: ImageFont.truetype(os.path.join(FUENTES, n), s)
HOME = "https://hogardigital.com.ar/"
OVNI = "https://hogardigital.com.ar/productos/humidificador-ovni-267/"

REELS = {}
REELS["compra"] = [
    dict(accion="abrir", url=HOME, et="CASO REAL · EN VIVO", tit="Una compra real en Hogar Digital", voz="Así compra un cliente en Hogar Digital. Es su tienda real, en vivo."),
    dict(accion="bajar", texto="ATENCIÓN POR WHATSAPP", margen=330, et="1 · LA HOME", tit="La confianza, primero", voz="Apenas entra, ve envíos a todo el país, garantía y atención por WhatsApp."),
    dict(accion="bajar", texto="DESTACADOS", margen=120, et="2 · LOS PRODUCTOS", tit="Precio y descuento a la vista", voz="Baja, y cada producto tiene el precio y el descuento a la vista."),
    dict(accion="tocar", texto="HUMIDIFICADOR OVNI", url=OVNI, et="3 · LA FICHA", tit="Toca el humidificador OVNI", voz="Toca el humidificador OVNI, y entra a la ficha."),
    dict(accion="bajar", texto="Pagando con transferencia", margen=330, et="3 · LA FICHA", tit="Cuánto paga y cuánto ahorra", voz="Ve cuánto paga con transferencia, y cuánto ahorra."),
    dict(accion="bajar", texto="Sale hoy", margen=200, et="3 · LA FICHA", tit="Cuándo sale su pedido", voz="Y cuándo sale su pedido, con la hora de corte."),
    dict(accion="carrito", et="4 · EL CARRITO", tit="Envío gratis, confirmado", voz="Lo agrega, y el carrito le confirma que tiene envío gratis."),
    dict(accion="panel", texto="TOTAL", margen=60, et="4 · EL CARRITO", tit="Elige cómo pagar", voz="Elige cómo pagar, y con transferencia ve el descuento antes de pagar."),
    dict(accion="cierre", voz="Todo con los datos reales de su tienda. ¿Querés la tuya así? Comentá ficha."),
]
REELS["movimiento"] = [
    dict(accion="abrir", url=HOME, et="CASO REAL · EN VIVO", tit="Sus Reels, dentro de su tienda", voz="¿Tenés videos de tus productos en Instagram? Mirá dónde los puso Hogar Digital."),
    dict(accion="bajar", texto="en movimiento", margen=150, vivo=True, et="EN MOVIMIENTO", tit="Sus videos, en la home", voz="En su home hay una sección con sus propios Reels."),
    dict(accion="vivo", et="EN MOVIMIENTO", tit="Se reproducen solos", voz="Se reproducen solos, sin sonido, y van pasando como en Instagram."),
    dict(accion="vivo", et="EN MOVIMIENTO", tit="Productos funcionando", voz="Quien entra a la tienda ve los productos funcionando, y a Marcelo explicándolos."),
    dict(accion="vivo", et="EN MOVIMIENTO", tit="Cada uno abre su Reel", voz="Y si toca uno, se abre ese Reel en su Instagram."),
    dict(accion="cierre", voz="¿Tenés videos en Instagram? Pueden estar en tu tienda. Comentá ficha."),
]
REELS["home"] = [
    dict(accion="abrir", url=HOME, et="CASO REAL · EN VIVO", tit="La home de Hogar Digital", voz="Esta es la home de Hogar Digital, en vivo. Mirá todo lo que tiene."),
    dict(accion="bajar", texto="ATENCIÓN POR WHATSAPP", margen=330, vivo=True, et="1 · BENEFICIOS", tit="Lo primero que se ve", voz="Envíos, garantía y WhatsApp, apenas entrás."),
    dict(accion="bajar", texto="DESTACADOS", margen=120, vivo=True, et="2 · DESTACADOS", tit="Precio y descuento a la vista", voz="Destacados, con el precio y el descuento."),
    dict(accion="bajar", texto="en movimiento", margen=150, vivo=True, et="3 · EN MOVIMIENTO", tit="Sus Reels, andando", voz="Sus propios videos, andando."),
    dict(accion="bajar", texto="ENCONTRÁ LO TUYO", margen=40, vivo=True, et="4 · CATEGORÍAS", tit="Cambian mientras bajás", voz="Categorías que cambian mientras bajás."),
    dict(accion="bajar", texto="EN NÚMEROS", margen=260, vivo=True, et="5 · NÚMEROS", tit="Sus números reales", voz="Sus números reales."),
    dict(accion="bajar", texto="CONOCER EL LOCAL", margen=120, vivo=True, et="6 · EL LOCAL", tit="Mapa y horario", voz="Y su local en Campana, con mapa y horario."),
    dict(accion="cierre", voz="Todo en una sola home. ¿Querés la tuya así? Comentá ficha."),
]
REELS["corte"] = [
    dict(accion="abrir", url=OVNI, et="CASO REAL · EN VIVO", tit="La cuenta regresiva del despacho", voz="Mirá esta cuenta regresiva. Es real, y está en la ficha de Hogar Digital."),
    dict(accion="bajar", texto="Sale hoy", margen=250, vivo=True, et="EN LA FICHA", tit="Sale hoy, antes de las 18 h", voz="Le dice a quien compra que su pedido sale hoy, si compra antes de las seis de la tarde."),
    dict(accion="vivo", et="EN LA FICHA", tit="Cuenta en tiempo real", voz="Y cuenta, en tiempo real, cuánto falta para el corte."),
    dict(accion="carrito", vivo=True, et="EN EL CARRITO", tit="Se lo recuerda otra vez", voz="Cuando lo agrega, el carrito se lo recuerda otra vez."),
    dict(accion="vivo", et="EN EL CARRITO", tit="Un motivo real para hoy", voz="Así tiene un motivo real para no dejarlo para mañana."),
    dict(accion="cierre", voz="Es la hora de corte real de su tienda, nada inventado. ¿Querés la tuya así? Comentá ficha."),
]
REELS["computadora"] = [  # correr con ESCRITORIO=1
    dict(accion="abrir", url=HOME, et="CASO REAL · EN COMPUTADORA", tit="Hogar Digital, en computadora", voz="Esta es la tienda de Hogar Digital, en computadora. La misma tienda, adaptada a la pantalla grande."),
    dict(accion="bajar", texto="ATENCIÓN POR WHATSAPP", margen=420, vivo=True, et="1 · LA HOME", tit="Los beneficios, a la vista", voz="Los beneficios, a la vista apenas entrás."),
    dict(accion="bajar", texto="DESTACADOS", margen=140, vivo=True, et="2 · DESTACADOS", tit="Precio y descuento", voz="Los destacados, con el precio y el descuento."),
    dict(accion="bajar", texto="ENCONTRÁ LO TUYO", margen=60, vivo=True, et="3 · CATEGORÍAS", tit="Cambian mientras bajás", voz="Las categorías, que cambian mientras bajás."),
    dict(accion="bajar", texto="CONOCER EL LOCAL", margen=140, vivo=True, et="4 · EL LOCAL", tit="Con el mapa al costado", voz="Y el local, con el mapa al costado."),
    dict(accion="cierre", voz="En el celular o en la computadora, la tienda vende igual. ¿Querés la tuya así? Comentá ficha."),
]
REELS["preguntas"] = [
    dict(accion="abrir", url=OVNI, et="CASO REAL · EN VIVO", tit="Las dudas, respondidas en la ficha", voz="¿Cuántas veces por día te preguntan lo mismo por WhatsApp? Mirá cómo lo resuelve Hogar Digital."),
    dict(accion="bajar", texto="tarda en llegar", margen=220, vivo=True, et="EN LA FICHA", tit="Las preguntas de siempre", voz="En cada ficha tiene las preguntas que más le hacen."),
    dict(accion="pregunta", texto="tarda en llegar", margen=160, et="PREGUNTA 1", tit="¿Cuánto tarda en llegar?", voz="¿Cuánto tarda en llegar? Respondido."),
    dict(accion="pregunta", texto="tiene garant", margen=160, et="PREGUNTA 2", tit="¿Tiene garantía?", voz="¿Tiene garantía? Respondido."),
    dict(accion="pregunta", texto="devolverlo", margen=160, et="PREGUNTA 3", tit="¿Y si me arrepiento?", voz="¿Y si me arrepiento? También."),
    dict(accion="vivo", et="SIN ESCRIBIR", tit="La respuesta ya está ahí", voz="Así, quien compra no tiene que escribir y esperar: la respuesta ya está ahí."),
    dict(accion="cierre", voz="Cada duda resuelta en la ficha es una venta que no se frena. Comentá ficha."),
]
PZ = "https://perfumes405.mitiendanube.com/"
REELS["perfumez"] = [  # correr con CLIENTE=perfumez CFG=<config de lib/clientes.ts en JSON> (la tienda todavía está apagada)
    dict(accion="abrir", url=PZ, et="CLIENTE NUEVO", tit="Perfumez, así va a quedar", voz="Este es Perfumez, nuestro cliente nuevo: perfumes árabes. Así va a quedar su tienda."),
    dict(accion="bajar", texto="MARCAS ÁRABES", margen=150, vivo=True, et="1 · CONFIANZA", tit="Marcas reales y envío", voz="Arriba, lo que da confianza: marcas árabes reales, envío a todo el país y listos para regalar."),
    dict(accion="bajar", texto="ENCONTRÁ TU PRÓXIMA", margen=120, vivo=True, et="2 · POR ESTILO", tit="Hombre, mujer o unisex", voz="Después, elegís por estilo: hombre, mujer o unisex."),
    dict(accion="bajar", texto="MÁS VENDIDOS", margen=60, vivo=True, et="3 · MÁS VENDIDOS", tit="En vitrina", voz="Los más vendidos, en una vitrina."),
    dict(accion="bajar", texto="tres tiempos", margen=190, vivo=True, et="4 · CÓMO HUELE", tit="Salida, corazón y fondo", voz="Y como un perfume no se puede oler por internet, la tienda te cuenta cómo huele: salida, corazón y fondo."),
    dict(accion="bajar", texto="RESOLVÉ TUS DUDAS", margen=100, vivo=True, et="5 · LAS DUDAS", tit="Respondidas antes", voz="Al final, las dudas de siempre, ya respondidas."),
    dict(accion="cierre", voz="Otro rubro, la misma idea. ¿Querés tu tienda así? Comentá ficha."),
]
PZF = "https://perfumes405.mitiendanube.com/productos/lattafa-khamrah-qahwa-100ml/"
REELS["perfumez-ficha"] = [  # CLIENTE=perfumez CFG=... RELOJ=<jueves 11 h>
    dict(accion="abrir", url=PZF, et="PERFUMEZ · LA FICHA", tit="Un perfume, de punta a punta", voz="Esta es la ficha de un perfume en Perfumez. Mirá todo lo que cuenta."),
    dict(accion="bajar", texto="Despachamos", margen=330, vivo=True, et="1 · PRECIO Y ENVÍO", tit="Cuánto paga y cuándo llega", voz="El precio, cuánto ahorra, cuándo despacha y entre qué días le llega."),
    dict(accion="bajar", texto="MIRALO DE CERCA", margen=100, vivo=True, et="2 · DE CERCA", tit="El frasco original", voz="Fotos del frasco original, de cerca."),
    dict(accion="bajar", texto="UNA FRAGANCIA EN TRES", margen=100, vivo=True, et="3 · CÓMO HUELE", tit="Salida, corazón y fondo", voz="Cómo huele: las notas de salida, de corazón y de fondo."),
    dict(accion="bajar", texto="VIENE LISTO PARA REGALAR", margen=100, vivo=True, et="4 · PARA REGALAR", tit="En su caja original", voz="Que llega en su caja, listo para regalar."),
    dict(accion="bajar", texto="LO QUE NOS PREGUNTAN", margen=100, vivo=True, et="5 · LAS DUDAS", tit="Respondidas en la ficha", voz="Y las preguntas de siempre, ya respondidas."),
    dict(accion="cierre", voz="Cuando no se puede oler, hay que contarlo bien. ¿Querés tu ficha así? Comentá ficha."),
]
REELS["catalogo"] = [
    dict(accion="abrir", url=HOME, et="CASO REAL · EN VIVO", tit="Todo el catálogo, en la home", voz="En la home de Hogar Digital ahora está todo el catálogo, con filtros."),
    dict(accion="bajar", texto="lo que buscás", margen=140, vivo=True, et="TODO EL CATÁLOGO", tit="Encontrá lo que buscás", voz="Una sección con todos sus productos, en una grilla."),
    dict(accion="boton", texto="Humidificadores", margen=230, et="FILTRO", tit="Humidificadores", voz="Tocás un filtro, y ves solo los humidificadores."),
    dict(accion="boton", texto="Smartwatches", margen=230, et="FILTRO", tit="Smartwatches", voz="Otro toque, y ves los smartwatches."),
    dict(accion="boton", texto="Todos", margen=230, et="TODOS", tit="De vuelta a todo", voz="Con todos, volvés al catálogo completo."),
    dict(accion="boton", texto="Ver más productos", margen=520, et="VER MÁS", tit="Sin salir de la home", voz="Y con ver más, se cargan más productos, sin salir de la home."),
    dict(accion="cierre", voz="Así nadie se pierde un producto. ¿Querés tu tienda así? Comentá ficha."),
]
MATERO = "https://hogardigital.com.ar/productos/equipo-matero-completo/"
REELS["piezas"] = [  # RELOJ=<día del post> NAVIDAD=1. Estructura de un Reel viral (127 mil): gancho de dolor + 6 piezas numeradas + "Comentá TIENDA"
    dict(accion="abrir", url=MATERO, pieza=0, et="CASO REAL · EN VIVO", tit="¿Visitas, pero nadie compra?", voz="Pagás anuncios, te entran visitas… y nadie compra. Casi siempre le falta una de estas seis piezas."),
    dict(accion="bajar", texto="15% OFF", margen=200, pieza=1, et="PIEZA 1", tit="Una razón para llevar más", voz="Uno: una razón para llevar más. Quince por ciento llevando dos, veinticinco llevando tres."),
    dict(accion="bajar", texto="Mejor precio", margen=120, pieza=2, et="PIEZA 2", tit="El mejor precio, a la vista", voz="Dos: el mejor precio, a la vista. Cuánto paga con transferencia, sin hacer cuentas."),
    dict(accion="bajar", texto="Envío gratis", margen=330, pieza=3, et="PIEZA 3", tit="El envío, antes de pagar", voz="Tres: el envío, antes de pagar. Que no se entere recién al final."),
    dict(accion="bajar", texto="Compra protegida", margen=260, pieza=4, et="PIEZA 4", tit="Confianza, sin buscarla", voz="Cuatro: confianza. Compra protegida, cambios, y WhatsApp a un toque."),
    dict(accion="bajar", texto="Faltan para Nochebuena", margen=140, vivo=True, pieza=5, et="PIEZA 5", tit="Un motivo para comprar hoy", voz="Cinco: un motivo para comprar hoy. La cuenta regresiva a Nochebuena, y el botón siempre a mano."),
    dict(accion="pregunta", texto="Trae yerba", margen=200, pieza=6, et="PIEZA 6", tit="Las dudas, respondidas", voz="Y seis: las dudas, respondidas antes de que te escriban."),
    dict(accion="cierre", pieza=6, voz="Así quedó la tienda de Hogar Digital: Tiendanube, sin apps. ¿Y la tuya? Comentá tienda, y te digo qué pieza le falta."),
]
# Cierre propio por Reel (si no, el de "Comentá FICHA")
CIERRES = {"piezas": dict(sobre="SIN APPS · EN TU TIENDANUBE", l1="¿Y tu", l2="tienda?", palabra="TIENDA", resto="y te digo qué pieza le falta.")}
PIEZAS = {"piezas": 6}
NOMBRE = sys.argv[1] if len(sys.argv) > 1 else "compra"
ESCENAS = REELS[NOMBRE]

def fondo():
    im = Image.new("RGB", (W, H), BG)
    g = Image.new("L", (W, H), 0); d = ImageDraw.Draw(g)
    d.ellipse((W - 500, -500, W + 500, 400), fill=110)
    g = g.filter(ImageFilter.GaussianBlur(180))
    im.paste(Image.new("RGB", (W, H), (16, 94, 66)), (0, 0), g)
    return im
BASE = fondo()

# NAVIDAD=1: estilo festivo de diciembre (guirnalda de luces, nieve, rótulos dorados y el progreso en bolitas de árbol)
NAV = bool(os.environ.get("NAVIDAD"))
ROJO, ORO, AZUL = (225, 29, 72), (245, 197, 66), (96, 165, 250)
ETQ = ORO if NAV else VERDE
NPZ = PIEZAS.get(NOMBRE, 0)

def fondo_nav():
    im = Image.new("RGB", (W, H), BG)
    for cx, cy, r, col, a in [(W - 80, -120, 620, (16, 94, 66), 120), (-60, 260, 560, (122, 18, 36), 115), (W // 2, H + 260, 760, (16, 70, 46), 80)]:
        g = Image.new("L", (W, H), 0); ImageDraw.Draw(g).ellipse((cx - r, cy - r, cx + r, cy + r), fill=a)
        im.paste(Image.new("RGB", (W, H), col), (0, 0), g.filter(ImageFilter.GaussianBlur(190)))
    return im

def y_cable(x):  # guirnalda en ondas de 270 px
    import math
    return 26 + 30 * math.sin(math.pi * ((x % 270) / 270))

def guirnaldas():
    capas = []
    cols = [ROJO, ORO, VERDE, AZUL]
    for estado in range(3):
        c = Image.new("RGBA", (W, 130), (0, 0, 0, 0)); d = ImageDraw.Draw(c)
        d.line([(x, y_cable(x)) for x in range(0, W + 1, 6)], fill=(60, 66, 58, 255), width=4)
        brillo = Image.new("RGBA", (W, 130), (0, 0, 0, 0)); db = ImageDraw.Draw(brillo)
        for i, x in enumerate(range(30, W, 68)):
            y = y_cable(x) + 12; col = cols[i % 4]
            prendida = (i + estado) % 3 != 0
            if prendida: db.ellipse((x - 22, y - 20, x + 22, y + 24), fill=col + (150,))
            d.rectangle((x - 5, y - 13, x + 5, y - 6), fill=(90, 96, 88, 255))
            d.ellipse((x - 9, y - 8, x + 9, y + 14), fill=(col if prendida else tuple(v // 3 for v in col)) + (255,))
        capas.append(Image.alpha_composite(brillo.filter(ImageFilter.GaussianBlur(9)), c))
    return capas

if NAV:
    BASE = fondo_nav(); GUIRN = guirnaldas()
    import random
    _r = random.Random(12)
    COPOS = [(_r.uniform(0, W), _r.uniform(0, H), _r.uniform(1.2, 3.2), _r.uniform(3, 9), _r.uniform(0, 6.28), _r.randint(110, 230)) for _ in range(85)]

def festivo(im, t, pieza):
    """Nieve, guirnalda y bolitas de progreso sobre el fondo (va antes de pegar la pantalla, así la nieve no la tapa)."""
    import math
    if not NAV:
        return im
    nieve = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dn = ImageDraw.Draw(nieve)
    for x0, y0, v, r, f, a in COPOS:
        y = (y0 + v * t) % (H + 40) - 20; x = x0 + 22 * math.sin(t * 0.035 + f)
        dn.ellipse((x - r, y - r, x + r, y + r), fill=(255, 255, 255, a))
    im = Image.alpha_composite(im.convert("RGBA"), nieve)
    im.alpha_composite(GUIRN[(t // 14) % 3], (0, 0))
    if NPZ:
        d = ImageDraw.Draw(im); fn = F("inter800.ttf", 22)
        cols = [ROJO, ORO, VERDE, AZUL, ROJO, ORO]
        for i in range(NPZ):
            x = W - 80 - (NPZ - 1 - i) * 56; y = 104
            d.line((x, y_cable(x) + 4, x, y - 22), fill=(120, 120, 110), width=2)
            d.rectangle((x - 6, y - 26, x + 6, y - 18), fill=(200, 170, 80))
            hecho = i < pieza
            if hecho:
                d.ellipse((x - 20, y - 20, x + 20, y + 20), fill=cols[i])
                d.ellipse((x - 11, y - 13, x - 3, y - 5), fill=(255, 255, 255, 170))
            else:
                d.ellipse((x - 20, y - 20, x + 20, y + 20), fill=(30, 32, 36), outline=(90, 92, 98), width=3)
            if i == pieza - 1:
                g = 3 + int(2 * (1 + math.sin(t * 0.25)))
                d.ellipse((x - 20 - g - 3, y - 20 - g - 3, x + 20 + g + 3, y + 20 + g + 3), outline=ORO, width=3)
            num = str(i + 1); d.text((x - d.textlength(num, font=fn) / 2, y - 13), num, font=fn, fill=(255, 255, 255) if hecho else (140, 140, 150))
    return im.convert("RGB")

def marca(d, y=None):
    y = (84 if NAV else 70) if y is None else y
    d.text((80, y), "Nevux", font=F("inter800.ttf", 40), fill=(255, 255, 255))
    d.text((80 + d.textlength("Nevux", font=F("inter800.ttf", 40)) + 14, y + 8), "@nevux.app", font=F("inter800.ttf", 30), fill=(161, 161, 170))

def cuadro(png, esc, t=0):
    im = festivo(BASE.copy(), t, esc.get("pieza", 0)); d = ImageDraw.Draw(im); marca(d)
    et, tit = esc["et"], esc["tit"]
    s = Image.open(png).convert("RGB")
    if s.width > s.height:
        # computadora: notebook grande y centrada, con el rótulo abajo en letra grande
        sw = 1040; sh = int(sw * s.height / s.width)
        s = s.resize((sw, sh), Image.LANCZOS)
        x, y = (W - sw) // 2, 520
        d.rounded_rectangle((x - 16, y - 16, x + sw + 16, y + sh + 16), radius=22, fill=(28, 28, 31))
        im.paste(s, (x, y))
        d.rounded_rectangle((x - 30, y + sh + 16, x + sw + 30, y + sh + 44), radius=12, fill=(48, 48, 52))
        d.rounded_rectangle((W // 2 - 90, y + sh + 16, W // 2 + 90, y + sh + 28), radius=6, fill=(32, 32, 35))
        fe = F("inter800.ttf", 36); tam = 72
        while d.textlength(tit, font=F("mont900.ttf", tam)) > W - 160 and tam > 40: tam -= 2
        ft = F("mont900.ttf", tam)
        yy = y + sh + 130
        w = d.textlength(et, font=fe) + 52
        d.rounded_rectangle((80, yy, 80 + w, yy + 62), radius=16, fill=ETQ)
        d.text((106, yy + 9), et, font=fe, fill=BG)
        d.text((80, yy + 92), tit, font=ft, fill=(255, 255, 255))
        return im
    fe = F("inter800.ttf", 30); tam = 54
    while d.textlength(tit, font=F("mont900.ttf", tam)) > W - 160 and tam > 34: tam -= 2
    ft = F("mont900.ttf", tam)
    w = d.textlength(et, font=fe) + 44
    d.rounded_rectangle((80, 150, 80 + w, 202), radius=14, fill=ETQ)
    d.text((102, 158), et, font=fe, fill=BG)
    d.text((80, 222), tit, font=ft, fill=(255, 255, 255))
    # pantalla real del celular, achicada y con bordes redondeados
    sw = 860; sh = int(sw * s.height / s.width)
    s = s.resize((sw, sh), Image.LANCZOS)
    x, y = (W - sw) // 2, 330
    m = Image.new("L", (sw, sh), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, sw, sh), radius=48, fill=255)
    marco = Image.new("L", (sw + 28, sh + 28), 0); ImageDraw.Draw(marco).rounded_rectangle((0, 0, sw + 28, sh + 28), radius=60, fill=255)
    im.paste((28, 28, 31), (x - 14, y - 14), marco)
    im.paste(s, (x, y), m)
    return im

def cierre(t=0, pieza=0):
    c = CIERRES.get(NOMBRE, dict(sobre="SIN APPS · SIN CAMBIAR DE PLANTILLA", l1="¿Querés tu", l2="tienda así?", palabra="FICHA", resto="y te digo qué le falta a la tuya."))
    acento = ORO if NAV else VERDE2
    im = festivo(BASE.copy(), t, pieza); d = ImageDraw.Draw(im); marca(d)
    d.text((80, 640), c["sobre"], font=F("inter800.ttf", 30), fill=acento)
    d.text((80, 710), c["l1"], font=F("mont900.ttf", 104), fill=(255, 255, 255))
    d.text((80, 828), c["l2"], font=F("mont900.ttf", 104), fill=acento)
    f52 = F("inter800.ttf", 52)
    d.text((80, 1000), "Comentá", font=f52, fill=(228, 228, 231))
    x = 80 + d.textlength("Comentá ", font=f52)
    d.rounded_rectangle((x, 992, x + d.textlength(c["palabra"], font=f52) + 36, 1068), radius=16, fill=(255, 255, 255))
    d.text((x + 18, 1000), c["palabra"], font=f52, fill=BG)
    d.text((80, 1090), c["resto"], font=f52, fill=(228, 228, 231))
    # caja de comentario de Instagram que se va escribiendo sola
    yb = 1260; d.rounded_rectangle((80, yb, W - 80, yb + 110), radius=55, fill=(255, 255, 255))
    letras = c["palabra"][: max(0, min(len(c["palabra"]), (t - 20) // 5))] if t >= 20 else ""
    d.text((130, yb + 28), letras or "Agregá un comentario…", font=F("inter800.ttf", 46), fill=BG if letras else (161, 161, 170))
    if letras and (t // 15) % 2: d.line((130 + d.textlength(letras, font=F("inter800.ttf", 46)) + 6, yb + 26, 130 + d.textlength(letras, font=F("inter800.ttf", 46)) + 6, yb + 82), fill=BG, width=4)
    fb = F("inter800.ttf", 36); bw = d.textlength("Publicar", font=fb) + 56
    d.rounded_rectangle((W - 80 - bw - 18, yb + 18, W - 98, yb + 92), radius=37, fill=(0, 149, 246) if letras == c["palabra"] else (178, 223, 252))
    d.text((W - 80 - bw - 18 + 28, yb + 32), "Publicar", font=fb, fill=(255, 255, 255))
    d.text((80, 1760), "nevux.ar", font=F("inter800.ttf", 36), fill=(161, 161, 170))
    return im

def main():
    tmp = tempfile.mkdtemp()
    durs = []
    for i, e in enumerate(ESCENAS):
        a = os.path.join(tmp, f"v{i}.mp3"); tts(e["voz"], a); durs.append(dur(a) + 0.3)
    lista = os.path.join(tmp, "l.txt")
    with open(lista, "w") as f:
        for i in range(len(ESCENAS)):
            sil = os.path.join(tmp, f"s{i}.wav")
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(tmp, f"v{i}.mp3"), "-af", "apad=pad_dur=0.3", "-ar", "44100", "-ac", "1", sil], check=True)
            f.write(f"file '{sil}'\n")
    voz = os.path.join(tmp, "voz.m4a")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lista, "-c:a", "aac", "-b:a", "192k", voz], check=True)
    cuadros = [int(round(d * FPS)) for d in durs]
    plan = [dict({k: v for k, v in e.items() if k not in ("voz",)}, cuadros=c) for e, c in zip(ESCENAS, cuadros) if e["accion"] != "cierre"]
    pj = os.path.join(tmp, "plan.json"); json.dump(plan, open(pj, "w"))
    crudo = os.path.join(tmp, "crudo")
    subprocess.run(["node", os.path.join(AQUI, "grabar.js"), pj, crudo], check=True, env=dict(os.environ, NODE_PATH=subprocess.check_output(["npm", "root", "-g"]).decode().strip()))
    pngs = sorted(os.listdir(crudo))
    fr = os.path.join(tmp, "fr"); os.makedirs(fr)
    n = 0; idx = 0
    for e, c in zip(ESCENAS, cuadros):
        if e["accion"] == "cierre":
            if NAV:
                for j in range(c): cierre(n, e.get("pieza", 0)).save(os.path.join(fr, f"{n:05d}.png")); n += 1
            else:
                cimg = cierre(0, e.get("pieza", 0))
                for j in range(c): cimg.save(os.path.join(fr, f"{n:05d}.png")); n += 1
            continue
        ult = None
        for j in range(c):
            src = os.path.join(crudo, pngs[min(idx, len(pngs) - 1)]); idx += 1
            if NAV or src != ult: im = cuadro(src, e, n); ult = src
            im.save(os.path.join(fr, f"{n:05d}.png")); n += 1
    # Portada integrada: los 2 primeros cuadros son la portada (la home con el rótulo), así Business Suite la toma sola
    portada = Image.open(os.path.join(fr, f"{int(cuadros[0] * 0.6):05d}.png")).copy()
    for j in range(2): portada.save(os.path.join(fr, f"{j:05d}.png"))
    os.makedirs(SALIDA, exist_ok=True)
    sinmusica = os.path.join(tmp, "video.mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", os.path.join(fr, "%05d.png"), "-i", voz,
        "-c:v", "libx264", "-preset", "slow", "-crf", "14", "-tune", "animation", "-pix_fmt", "yuv420p", "-profile:v", "high", "-c:a", "copy", "-shortest", "-movflags", "+faststart", sinmusica], check=True)
    out = os.path.join(SALIDA, f"{NOMBRE}.mp4")
    mezclar(sinmusica, voz, out)
    portada.convert("RGB").save(os.path.join(SALIDA, f"{NOMBRE}.jpg"), quality=97, subsampling=0)
    print(NOMBRE, f"{sum(durs):.1f} s", f"{os.path.getsize(out) / 1e6:.1f} MB", n, "cuadros")
    shutil.rmtree(tmp, ignore_errors=True)

main()
