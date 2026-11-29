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
            escenas.append(dict(id=e["id"], ini=t, fin=t + d, marcas=marcas))
            fl.write(f"file '{wav}'\n")
            t += d
    total = t
    voz = os.path.join(tmp, "voz.m4a")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lista, "-af", f"apad=whole_dur={total}", "-c:a", "aac", "-b:a", "192k", voz], check=True)
    gan = escenas[0]
    guion = dict(escenas=escenas, palabras=palabras, piezas=sum(1 for e in escenas if re.match(r"p\d$", e["id"])),
                 cierre=g["cierre"], portada=g["portada"], portadaT=gan["ini"] + gan["marcas"].get("nadie", 3) + 0.6)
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
