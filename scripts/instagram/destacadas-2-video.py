# Arma las historias de video de destacadas-2.js: el recorrido real adentro del celular de la placa "foto".
# Pantalla del celular en la plantilla de historia: x 238, y 498, 604x1144, esquinas de 56 px.
# Uso: python3 scripts/instagram/destacadas-2-video.py  → public/ig/historias/d2-*.mp4 (máx. 59 s, lo que entra en una historia)
import os, subprocess, tempfile
from PIL import Image, ImageDraw
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
H = os.path.join(R, "public", "ig", "historias")
import json, sys
# Con argumentos: python3 destacadas-2-video.py '{"d3-webs-2": "power-gym", ...}'
VIDEOS = json.loads(sys.argv[1]) if len(sys.argv) > 1 else {"d2-tiendas-2": "hogar-digital", "d2-tiendas-5": "perfumez", "d2-webs-2": "power-gym", "d2-webs-3": "cherry"}
X, Y, W, AL, RAD, MAX = 238, 498, 604, 1144, 56, 59
tmp = tempfile.mkdtemp()
mask = os.path.join(tmp, "m.png")
m = Image.new("L", (W, AL), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, W - 1, AL - 1), RAD, fill=255); m.save(mask)
for arch, caso in VIDEOS.items():
    fondo, vid, out = os.path.join(H, arch + ".jpg"), os.path.join(R, "public", "casos", caso, "recorrido.mp4"), os.path.join(H, arch + ".mp4")
    d = min(MAX, float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", vid]).decode()))
    f = (f"[1:v]scale={W}:-2,crop={W}:{AL}:0:0,fps=30,format=rgba[v];[2:v]format=gray[m];[v][m]alphamerge[vm];"
         f"[0:v][vm]overlay={X}:{Y}:shortest=1,format=yuv420p[o]")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-loop", "1", "-framerate", "30", "-i", fondo, "-t", str(MAX), "-i", vid, "-loop", "1", "-i", mask,
                    "-filter_complex", f, "-map", "[o]", "-map", "1:a?", "-t", f"{d:.2f}", "-c:v", "libx264", "-preset", "slow", "-crf", "18",
                    "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", out], check=True)
    print(arch, out)
