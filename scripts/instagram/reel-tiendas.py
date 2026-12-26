# Reel del domingo 27/12: recorrido por las tiendas rediseñadas (los videos reales de cada tienda adentro del celular).
# Usa r27-t*.mp4 (placas de historias-9 con el video adentro, vía destacadas-2-video.py) + placas r27-intro y r27-fin (historias-9), con música navideña sin voz.
# Uso: MUSICA=navidad python3 scripts/instagram/reel-tiendas.py → public/ig/reels/tiendas-recorrido.mp4
import os, subprocess, sys, tempfile
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI)
from audio import musica
H = os.path.join(AQUI, "..", "..", "public", "ig", "historias"); OUT = os.path.join(AQUI, "..", "..", "public", "ig", "reels", "tiendas-recorrido.mp4")
tmp = tempfile.mkdtemp(); partes = []
def placa(nombre, seg):
    o = os.path.join(tmp, nombre + ".mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-loop", "1", "-framerate", "30", "-i", os.path.join(H, nombre + ".jpg"), "-t", str(seg),
                    "-vf", "format=yuv420p", "-c:v", "libx264", "-crf", "18", "-r", "30", o], check=True); partes.append(o)
placa("r27-intro", 3)
for i in range(1, 7):
    o = os.path.join(tmp, f"t{i}.mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", "2", "-i", os.path.join(H, f"r27-t{i}.mp4"), "-t", "5", "-an",
                    "-vf", "fps=30,format=yuv420p", "-c:v", "libx264", "-crf", "18", o], check=True); partes.append(o)
placa("r27-fin", 4)
lista = os.path.join(tmp, "l.txt"); open(lista, "w").write("".join(f"file '{p}'\n" for p in partes))
v = os.path.join(tmp, "v.mp4"); subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lista, "-c", "copy", v], check=True)
total = 3 + 30 + 4; mus = os.path.join(tmp, "m.wav"); musica(total, mus)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", v, "-i", mus, "-filter_complex", f"[1:a]volume=0.8,afade=t=in:d=0.6,afade=t=out:st={total-1.5}:d=1.5[a]",
                "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-t", str(total), "-movflags", "+faststart", OUT], check=True)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(H, "r27-intro.jpg"), "-q:v", "2", OUT.replace(".mp4", ".jpg")], check=True)
print(OUT)
