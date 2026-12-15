# Video anuncio de Hogar Digital (Equipo Matero Completo), pedido de Rodrigo (13/12): "las mismas ediciones que el video de referencia
# (anuncio de páginas web de Pampas Solutions) pero con la estética y el nicho de Marcelo".
# Ediciones de la referencia: gancho con título grande, tomas reales cortas, cortes a fondos de color plenos donde el producto aparece
# de golpe, rótulo chico arriba + título grande, subtítulos cortos abajo y cierre con el logo. Estética de Marcelo: crema, verde, cuero,
# títulos en serif (Playfair). Tomas: videos del equipo en la mano que mandó Rodrigo (WhatsApp 02/12). Precio: el de la tienda (13/12).
# Uso: python3 scripts/instagram/hd/anuncio.py <video de latas, bombilla, mate y termo> <video del bolso>   → public/ig/hd/anuncio-matero.mp4
import os, subprocess, sys, tempfile, shutil, glob, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter
AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.join(AQUI, "..", "..", "..")
sys.path.insert(0, os.path.join(AQUI, ".."))
from audio import tts_palabras, dur, mezclar

V_PIEZAS, V_BOLSO = sys.argv[1], sys.argv[2]
W, H, FPS = 1080, 1920, 30
FU = os.path.join(AQUI, "fuentes")
F = lambda n, s: ImageFont.truetype(os.path.join(FU, n), s)
CREMA, VERDE, OSC, CUERO, ORO, ROJO, TEXTO = (251, 246, 236), (47, 81, 34), (27, 49, 18), (122, 77, 43), (201, 162, 74), (185, 28, 28), (42, 28, 16)
C2 = os.path.join(RAIZ, "public", "media", "hogar-digital", "combo2")
LOGO_B = os.path.join(RAIZ, "public", "clientes", "hogar-digital", "logo-mate-blanco.png")

# escena: voz, y "toma" (video, desde, hasta) o "fondo" (color + qué se dibuja); titulo grande arriba, rotulo chico, chip abajo
ESC = [
    dict(voz="¿No sabés qué regalar esta Navidad?", toma=(V_BOLSO, 0.0, 2.6), titulo="¿Qué regalás\nesta Navidad?", gancho=True),
    dict(voz="Todo tu mate, en un solo bolso.", toma=(V_BOLSO, 8.0, 10.3), rotulo="EQUIPO MATERO COMPLETO", titulo="Todo tu mate,\nen un solo bolso"),
    dict(voz="Trae seis piezas.", fondo=VERDE, piezas=True, rotulo="LO QUE TRAE", titulo="6 piezas"),
    dict(voz="Termo de un litro, con pico cebador.", toma=(V_PIEZAS, 36.0, 40.5), chip="Termo 1 L · pico cebador"),
    dict(voz="Mate imperial, forrado en cuero.", toma=(V_PIEZAS, 27.0, 30.4), chip="Mate imperial forrado en cuero"),
    dict(voz="Bombilla de alpaca.", toma=(V_PIEZAS, 18.0, 21.6), chip="Bombilla de alpaca"),
    dict(voz="Yerbera y azucarera.", toma=(V_PIEZAS, 1.0, 5.4), chip="Yerbera y azucarera"),
    dict(voz="Y todo entra en el bolso.", toma=(V_BOLSO, 5.4, 7.6), chip="Todo entra en el bolso"),
    dict(voz="Noventa y ocho mil novecientos ochenta y dos pesos, con transferencia.", fondo=CUERO, precio=True, rotulo="EL PRECIO", titulo="Un solo pedido"),
    dict(voz="Envíos a todo el país, y treinta días de garantía.", fondo=CREMA, sellos=True, rotulo="COMPRÁ TRANQUILO", titulo="Envíos a\ntodo el país"),
    dict(voz="Pedilo en hogardigital punto com punto ar.", fondo=OSC, cierre=True),
]

GRAD = Image.new("L", (1, H))
for _y in range(H): GRAD.putpixel((0, _y), int(170 * max(0, 1 - _y / 620)) if _y < 620 else int(190 * max(0, (_y - 1300) / 620)))
GRAD = GRAD.resize((W, H))

def cover(im):
    r = max(W / im.width, H / im.height)
    im = im.resize((int(im.width * r + .5), int(im.height * r + .5)), Image.LANCZOS)
    x, y = (im.width - W) // 2, (im.height - H) // 2
    return im.crop((x, y, x + W, y + H))

def texto_centrado(d, y, txt, fuente, fill, sombra=True, borde=0, col_borde=(0, 0, 0)):
    for i, l in enumerate(txt.split("\n")):
        w = d.textlength(l, font=fuente); x = (W - w) / 2; yy = y + i * int(fuente.size * 1.08)
        if sombra: d.text((x + 4, yy + 5), l, font=fuente, fill=(0, 0, 0, 110))
        d.text((x, yy), l, font=fuente, fill=fill, stroke_width=borde, stroke_fill=col_borde)

def pop(x):
    x = max(0, min(1, x)); c1 = 1.70158; c3 = c1 + 1
    return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2

def tarjeta_foto(path, lado, radio=40):
    im = Image.open(path).convert("RGB"); s = min(im.size)
    im = im.crop(((im.width - s) // 2, (im.height - s) // 2, (im.width + s) // 2, (im.height + s) // 2)).resize((lado, lado), Image.LANCZOS)
    m = Image.new("L", (lado, lado), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, lado, lado), radio, fill=255)
    return im, m

FOTOS = [("bolso.jpg", "Bolso"), ("termo-abierto.jpg", "Termo 1 L"), ("mate.jpg", "Mate"), ("bombilla.jpg", "Bombilla"), ("latas.jpg", "Yerbera"), ("latas-foto.jpg", "Azucarera")]

def dibujar(e, lt, d_esc, base, palabras_vis):
    """base: frame de la toma (o None para fondo). lt: segundos dentro de la escena."""
    im = base.copy() if base is not None else Image.new("RGB", (W, H), e["fondo"])
    o = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(o)
    if base is not None:
        # degradé arriba y abajo para que se lean los textos
        im.paste((10, 8, 6), (0, 0), GRAD)
    claro = e.get("fondo") == CREMA
    col_t = TEXTO if claro else (255, 255, 255)
    k = min(1, lt / .35)
    if e.get("rotulo"):
        f = F("inter800.ttf", 34); w = d.textlength(e["rotulo"], font=f)
        d.rounded_rectangle(((W - w) / 2 - 26, 250, (W + w) / 2 + 26, 312), 31, fill=ORO + (255,))
        d.text(((W - w) / 2, 259), e["rotulo"], font=f, fill=OSC)
    if e.get("titulo"):
        tam = 118 if e.get("gancho") else 104
        texto_centrado(d, 350 if not e.get("gancho") else 300, e["titulo"], F("playfair.ttf", int(tam * (0.85 + .15 * pop(k)))), col_t, sombra=not claro)
    if e.get("chip"):
        f = F("playfair.ttf", 64); w = d.textlength(e["chip"], font=f); a = pop(k)
        x0, y0 = (W - w) / 2 - 40, 300
        d.rounded_rectangle((x0, y0, x0 + w + 80, y0 + 110), 30, fill=CREMA + (245,))
        d.text((x0 + 40, y0 + 12), e["chip"], font=f, fill=OSC)
    if e.get("piezas"):
        lado = 300
        for i, (fn, nom) in enumerate(FOTOS):
            a = pop(min(1, max(0, (lt - .15 - i * .12) / .3)))
            if lado * a < 8: continue
            ft, m = tarjeta_foto(os.path.join(C2, fn), int(lado * a))
            cx, cy = 230 + (i % 3) * 310, 760 + (i // 3) * 420
            im.paste(ft, (int(cx - ft.width / 2), int(cy - ft.height / 2)), m)
            f = F("inter800.ttf", 34); w = d.textlength(nom, font=f); d.text((cx - w / 2, cy + lado / 2 + 18), nom, font=f, fill=(255, 255, 255))
    if e.get("precio"):
        a = pop(k); f = F("playfair.ttf", int(190 * a) or 1)
        d.rounded_rectangle((110, 700, 970, 1260), 44, fill=CREMA + (255,))
        d.text((180, 760), "Precio de lista $109.980", font=F("inter800.ttf", 40), fill=(140, 120, 100))
        d.line((180, 790, 640, 790), fill=(140, 120, 100), width=4)
        d.text((170, 830), "$98.982", font=f, fill=VERDE)
        d.text((180, 1060), "pagando con transferencia (10% OFF)", font=F("inter800.ttf", 40), fill=VERDE)
        d.text((180, 1130), "o 12 cuotas de $16.277,04", font=F("inter800.ttf", 38), fill=(110, 90, 70))
    if e.get("sellos"):
        for i, (t, s) in enumerate([("Envíos a todo el país", "Por Correo Argentino, con seguimiento"), ("30 días de garantía", "Por falla, daño o error en el envío"), ("Compra protegida", "Pago seguro")]):
            a = pop(min(1, max(0, (lt - .2 - i * .25) / .3)))
            if a <= 0: continue
            y = 760 + i * 200; x0 = 110 + (1 - a) * 200
            d.rounded_rectangle((x0, y, x0 + 860, y + 160), 34, fill=(255, 255, 255, 255), outline=VERDE + (255,), width=4)
            d.ellipse((x0 + 40, y + 45, x0 + 110, y + 115), fill=VERDE); d.line((x0 + 58, y + 82, x0 + 72, y + 96, x0 + 95, y + 64), fill=(255, 255, 255), width=8)
            d.text((x0 + 140, y + 30), t, font=F("playfair.ttf", 54), fill=OSC); d.text((x0 + 140, y + 100), s, font=F("inter800.ttf", 30), fill=(110, 90, 70))
    if e.get("cierre"):
        lg = Image.open(LOGO_B).convert("RGBA"); r = 560 / lg.width; lg = lg.resize((560, int(lg.height * r)))
        o.alpha_composite(lg, ((W - 560) // 2, 560))
        texto_centrado(d, 980, "Todo tu mate,\nen un solo bolso", F("playfair-italica.ttf", 84), ORO, sombra=False)
        f = F("inter800.ttf", 52); t = "hogardigital.com.ar"; w = d.textlength(t, font=f)
        d.rounded_rectangle(((W - w) / 2 - 40, 1260, (W + w) / 2 + 40, 1360), 50, fill=ORO + (255,)); d.text(((W - w) / 2, 1280), t, font=f, fill=OSC)
        texto_centrado(d, 1420, "Envíos a todo el país · 10% OFF con transferencia", F("inter800.ttf", 34), (230, 220, 200), sombra=False)
    # subtítulos cortos (como la referencia): abajo, blancos con borde
    if palabras_vis:
        f = F("mont900.ttf", 66); t = palabras_vis.upper(); w = d.textlength(t, font=f)
        d.text(((W - w) / 2, 1620), t, font=f, fill=(255, 255, 255), stroke_width=8, stroke_fill=(20, 14, 8))
    im = im.convert("RGBA"); im.alpha_composite(o)
    return im.convert("RGB")

def main():
    tmp = tempfile.mkdtemp(); lista = os.path.join(tmp, "l.txt"); t = 0.0; tiempos = []
    with open(lista, "w") as fl:
        for i, e in enumerate(ESC):
            mp3, wav = os.path.join(tmp, f"v{i}.mp3"), os.path.join(tmp, f"v{i}.wav")
            pal = tts_palabras(e["voz"], mp3, rate="+10%")
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", mp3, "-af", "apad=pad_dur=0.15", "-ar", "44100", "-ac", "1", wav], check=True)
            d = dur(wav) + (0.9 if e.get("cierre") else 0)
            tiempos.append((t, d, pal)); fl.write(f"file '{wav}'\n"); t += d
    total = t
    voz = os.path.join(tmp, "voz.m4a")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lista, "-af", f"apad=whole_dur={total}", "-c:a", "aac", "-b:a", "192k", voz], check=True)
    fr = os.path.join(tmp, "fr"); os.makedirs(fr); n = 0
    for i, (e, (t0, d, pal)) in enumerate(zip(ESC, tiempos)):
        k = int(round(d * FPS)); src = []
        if e.get("toma"):
            v, a, b = e["toma"]; sd = os.path.join(tmp, f"s{i}"); os.makedirs(sd)
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", str(a), "-t", str(b - a), "-i", v, "-vf",
                            f"scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{H},unsharp=5:5:0.8,eq=contrast=1.06:saturation=1.08,fps={FPS}",
                            os.path.join(sd, "%04d.png")], check=True)
            src = sorted(glob.glob(os.path.join(sd, "*.png")))
        # subtítulos: de a 3 palabras
        grupos = [pal[j:j + 3] for j in range(0, len(pal), 3)]
        for j in range(k):
            lt = j / FPS
            base = Image.open(src[min(len(src) - 1, int(j * len(src) / k))]).convert("RGB") if src else None
            vis = ""
            for g in grupos:
                if g[0][0] - .05 <= lt <= g[-1][1] + .25: vis = " ".join(x[2] for x in g).replace(",", "").replace(".", "").replace("¿", "").replace("?", "")
            if e.get("gancho") or e.get("cierre") or e.get("precio") or e.get("sellos"): vis = ""  # el número ya está en pantalla
            dibujar(e, lt, d, base, vis).save(os.path.join(fr, f"{n:05d}.png")); n += 1
    # portada integrada: el gancho
    shutil.copy(os.path.join(fr, f"{int(tiempos[0][1] * FPS * .7):05d}.png"), os.path.join(fr, "00000.png"))
    shutil.copy(os.path.join(fr, f"{int(tiempos[0][1] * FPS * .7):05d}.png"), os.path.join(fr, "00001.png"))
    out_dir = os.path.join(RAIZ, "public", "ig", "hd"); sinm = os.path.join(tmp, "v.mp4"); out = os.path.join(out_dir, "anuncio-matero.mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", os.path.join(fr, "%05d.png"), "-i", voz, "-c:v", "libx264", "-preset", "slow",
                    "-crf", "16", "-pix_fmt", "yuv420p", "-c:a", "copy", "-shortest", "-movflags", "+faststart", sinm], check=True)
    mezclar(sinm, voz, out)
    shutil.copy(os.path.join(fr, "00000.png"), os.path.join(tmp, "p.png")); Image.open(os.path.join(tmp, "p.png")).save(os.path.join(out_dir, "anuncio-matero.jpg"), quality=95)
    print(out, f"{total:.1f} s", n, "cuadros")
    shutil.rmtree(tmp, ignore_errors=True)

main()
