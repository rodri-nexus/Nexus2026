# Subtítulos sincronizados para un Reel animado al que Rodrigo le cambió la voz (pedido del 07/12).
# Como no hay reconocedor de voz instalado, se "calza" la voz de Tomás (mismo guion, tiempos conocidos palabra por palabra) sobre la
# voz nueva comparando cómo suenan (DTW sobre el espectro), y así se sabe en qué momento dice cada palabra la voz nueva.
# Frases de hasta 3 palabras, cortadas en la puntuación del guion. Se queman en el video con el audio tal cual.
# Uso: python3 scripts/instagram/animado/subtitular.py <guion> <video con la voz nueva> <salida.mp4>
#   ALINEA=8 MARGEN=440 los pone arriba (por defecto, abajo a 250 px del borde).
import json, os, re, subprocess, sys, tempfile, wave
import numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, ".."))
from audio import tts_palabras, dur

nombre, video, salida = sys.argv[1:4]
src = open(os.path.join(AQUI, "animado.py")).read().replace("\nmain()", "\n")
g = {"__file__": os.path.join(AQUI, "animado.py"), "__name__": "x"}; exec(src, g)
G = g["GUIONES"][nombre]
tmp = tempfile.mkdtemp()

# 1) la voz de Tomás sola, con los mismos tiempos que el video original (igual que animado.py)
lista = os.path.join(tmp, "l.txt"); t = 0.0; pal = []; toks = []
with open(lista, "w") as fl:
    for i, e in enumerate(G["escenas"]):
        mp3, wav = os.path.join(tmp, f"v{i}.mp3"), os.path.join(tmp, f"v{i}.wav")
        p = tts_palabras(e["voz"], mp3, rate="+14%")
        pad = 0.45 if e["id"] == "final" else 0.2
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", mp3, "-af", f"apad=pad_dur={pad}", "-ar", "16000", "-ac", "1", wav], check=True)
        d = dur(wav) + (1.6 if e["id"] == "cierre" else 0)
        pal += [[t + a, t + b, w] for a, b, w in p]
        tt = e["voz"].split(); toks += [(x, k == len(tt) - 1) for k, x in enumerate(tt)]
        fl.write(f"file '{wav}'\n"); t += d
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lista, "-af", f"apad=whole_dur={t}", "-ar", "16000", "-ac", "1", os.path.join(tmp, "tts.wav")], check=True)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", video, "-ac", "1", "-ar", "16000", os.path.join(tmp, "nueva.wav")], check=True)

# 2) alineación por sonido (DTW con banda)
def leer(f):
    w = wave.open(f); return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float)
def feats(x, sr=16000):
    win, hop = 400, 160; n = (len(x) - win) // hop
    fr = x[np.arange(win)[None, :] + hop * np.arange(n)[:, None]] * np.hanning(win)
    sp = np.abs(np.fft.rfft(fr, 512)) ** 2; f = np.fft.rfftfreq(512, 1 / sr); ed = np.geomspace(100, 4000, 31)
    L = np.log(np.stack([sp[:, (f >= ed[i]) & (f < ed[i + 1])].sum(1) for i in range(30)], 1) + 1e-6)
    L -= L.mean(0); L /= L.std(0) + 1e-6
    return L / np.linalg.norm(L, axis=1, keepdims=True)
T, A = feats(leer(os.path.join(tmp, "tts.wav"))), feats(leer(os.path.join(tmp, "nueva.wav")))
n, m = len(T), len(A); W = 300; INF = 1e18
D = np.full((n, m), INF, dtype=np.float32); P = np.zeros((n, m), dtype=np.int8)
for i in range(n):
    j0 = max(0, int(i * m / n) - W); j1 = min(m, int(i * m / n) + W)
    c = 1 - (A[j0:j1] @ T[i])
    if i == 0:
        D[0, j0] = c[0]
        for j in range(j0 + 1, j1): D[0, j] = D[0, j - 1] + c[j - j0]; P[0, j] = 2
        continue
    diag = np.concatenate(([INF], D[i - 1, j0:j1 - 1])) if j0 == 0 else D[i - 1, j0 - 1:j1 - 1]
    up = D[i - 1, j0:j1]; best = np.minimum(diag, up); arg = np.where(diag <= up, 0, 1)
    row = np.empty(j1 - j0); pr = np.empty(j1 - j0, dtype=np.int8); left = INF
    for k in range(j1 - j0):
        v, a_ = best[k], arg[k]
        if left < v: v, a_ = left, 2
        row[k] = c[k] + v; pr[k] = a_; left = row[k]
    D[i, j0:j1] = row; P[i, j0:j1] = pr
i, j = n - 1, m - 1; camino = {}
while i > 0 or j > 0:
    camino.setdefault(i, j); p = P[i, j]
    if p == 0: i -= 1; j -= 1
    elif p == 1: i -= 1
    else: j -= 1
    if i < 0 or j < 0: break
mp = np.array([camino.get(k, np.nan) for k in range(n)], dtype=float); ok = ~np.isnan(mp)
mp = np.interp(np.arange(n), np.arange(n)[ok], mp[ok])
nueva = [(mp[min(n - 1, int(a * 100))] / 100, mp[min(n - 1, int(b * 100))] / 100, w) for a, b, w in pal]

# 3) frases cortas con la puntuación del guion
norm = lambda w: re.sub(r"[^\wáéíóúñü¿?]", "", w.lower()).strip("¿?")
k = 0; marcadas = []
for a, b, w in nueva:
    while k < len(toks) and norm(toks[k][0]) != norm(w) and not norm(toks[k][0]).startswith(norm(w)): k += 1
    tok, fin = toks[k] if k < len(toks) else (w, False)
    marcadas.append((a, b, tok, fin or bool(re.search(r"[.,:?!…]$", tok)))); k += 1
frases, cur = [], []
for a, b, tok, corte in marcadas:
    cur.append((a, b, tok))
    if corte or len(cur) >= 3: frases.append(cur); cur = []
if cur: frases.append(cur)
# cada frase arranca al menos 0,35 s después de la anterior (si dos caen en el mismo instante, la segunda no se vería)
inis = [c[0][0] for c in frases]
for q in range(1, len(inis)):
    if inis[q] < inis[q - 1] + 0.35: inis[q] = inis[q - 1] + 0.35
frases = [[(inis[q] if z == 0 else a, b, w) for z, (a, b, w) in enumerate(c)] for q, c in enumerate(frases)]
ts = lambda x: f"{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}"
lineas = []
for q, c in enumerate(frases):
    ini = c[0][0] - 0.05
    fin = max(ini + 0.3, min(frases[q + 1][0][0] - 0.05 if q + 1 < len(frases) else c[-1][1] + 0.6, max(c[-1][1], ini) + 0.7))
    txt = re.sub(r"[.,:…]+", "", " ".join(w for _, _, w in c)).upper()
    lineas.append(f"Dialogue: 0,{ts(max(0, ini))},{ts(fin)},Sub,,0,0,0,,{txt}")
ass = salida.replace(".mp4", ".ass")
open(ass, "w").write("""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,Montserrat Black,84,&H00FFFFFF,&H00FFFFFF,&H00180D07,&H64000000,0,0,0,0,100,100,0,0,1,9,3,""" + os.environ.get("ALINEA", "2") + """,60,60,""" + os.environ.get("MARGEN", "250") + """,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
""" + "\n".join(lineas) + "\n")
fuentes = os.path.join(AQUI, "..", "hd", "fuentes")
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", video, "-vf", f"subtitles={ass}:fontsdir={fuentes}", "-c:v", "libx264", "-preset", "slow", "-crf", "16",
                "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", salida], check=True)
print(salida, len(lineas), "frases")
for l in lineas: print(l.split(",", 2)[1], l.split(",,")[-1])
