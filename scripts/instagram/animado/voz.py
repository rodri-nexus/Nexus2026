# Reels con la voz que manda Rodrigo: el audio va tal cual (sin cortes ni cambio de velocidad) y el dibujo se acomoda a él.
# Uso: python3 voz.py <nombre> <tiempos.json> <audio.wav> [prueba:carpeta]   (tiempos.json sale de alinear.py)
import json,os,re,subprocess,sys,types,tempfile
sys.modules.setdefault("edge_tts",types.ModuleType("edge_tts"))
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[A,os.path.join(A,"..")]
from audio import musica
R={"marzo":dict(html="cava-voz.html",tipo="marzo",ids="intro marzo enero verano sigue llega mitad mensaje cierre",portada=["El que espera a marzo","vs. el del 2 de enero"],pt=8.2),
"pala":dict(html="cava-voz.html",tipo="pala",ids="brindis plan pala logo sube termina mensaje cierre",portada=["Año nuevo,","misma pala"],pt=16.0),
"sacar":dict(html="sacar.html",ids="gancho uno dos tres cambio vidriera cierre",portada=["Sacá estas 3 cosas","de tu tienda"],pt=3.0),
"pozos":dict(html="pozos.html",ids="gancho ropa perfumes otros fijo igual siempre manda",portada=["10 pozos","o uno solo"],pt=1.0,cola=.5,py=960),
"ficha":dict(html="ficha-voz.html",ids="gancho mira precio llega trae dudas solo cierre",portada=["¿Contestás siempre","lo mismo?"],pt=1.0)}
n,tj,au=sys.argv[1:4];r=R[n];d=json.load(open(tj))[n];pal=d["pal"];ids=r["ids"].split();total=round(d["dur"]+r.get("cola",1.7),2);FPS=30
ini=[0.0]+[min(p[0] for p in pal if p[3]==i)-.12 for i in range(1,len(ids))]
esc=[dict(id=x,ini=ini[i],fin=ini[i+1] if i+1<len(ids) else total) for i,x in enumerate(ids)]
fr=[];cur=[]
for k,p in enumerate(pal):
    cur.append(p);corte=re.search(r"[.,:?!…]$",p[2]);sig=pal[k+1] if k+1<len(pal) else None
    quedan=0
    for q in pal[k+1:]:
        quedan+=1
        if re.search(r"[.,:?!…]$",q[2]): break
    if corte or not sig or len(cur)>=3 and quedan>1 or len(cur)>=4 or sig[0]-p[1]>.12 and len(cur)>1: fr.append(cur);cur=[]
fr=[[c[0][0],c[-1][1]," ".join(w[2] for w in c)] for c in fr]
j=0
while j<len(fr):  # frases de menos de 0,45 s se juntan con la siguiente
    if j+1<len(fr) and fr[j+1][0]-fr[j][0]<.45 and len(fr[j][2]+fr[j+1][2])<26: fr[j:j+2]=[[fr[j][0],fr[j+1][1],fr[j][2]+" "+fr[j+1][2]]]
    else:j+=1
for j,f in enumerate(fr): f[1]=min(fr[j+1][0]-.03 if j+1<len(fr) else 99,f[1]+.6);f[2]=re.sub(r"[.,:…]","",f[2]).upper()
g=dict(html=r["html"],tipo=r.get("tipo"),escenas=esc,pal=pal,frases=fr,portada=r["portada"],portadaT=r["pt"],portadaY=r.get("py"))
tmp=tempfile.mkdtemp();gj=tmp+"/g.json";json.dump(g,open(gj,"w"))
env=dict(os.environ,NODE_PATH=subprocess.check_output(["npm","root","-g"]).decode().strip())
if len(sys.argv)>4:
    c=sys.argv[4];os.makedirs(c,exist_ok=True);ts=[]
    for e in esc: L=e["fin"]-e["ini"];ts+=[e["ini"]+L*.3,e["ini"]+L*.62,e["fin"]-.35]
    env.update(PRUEBA=c,TIEMPOS=",".join(f"{t:.2f}" for t in ts));subprocess.run(["node",A+"/cuadros-voz.js",gj,"30","0","0"],env=env,check=True);print("\n".join(f"{a:.2f} {t}" for a,b,t in fr));sys.exit()
N=round(total*FPS);mitad=N//2;ps=[]
for i,(a,b) in enumerate([(0,mitad),(mitad,N)]):
    ps.append(subprocess.Popen(f"node {A}/cuadros-voz.js {gj} {FPS} {a} {b} | ffmpeg -y -loglevel error -f image2pipe -c:v mjpeg -framerate {FPS} -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -preset medium -crf 16 -tune animation -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 {tmp}/p{i}.mp4",shell=True,env=env))
assert all(p.wait()==0 for p in ps)
open(tmp+"/l","w").write("".join(f"file 'p{i}.mp4'\n" for i in range(2)));musica(total,tmp+"/m.wav")
S=os.path.join(A,"..","..","..","public","ig","reels");out=f"{S}/{n}-voz.mp4"
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","concat","-safe","0","-i",tmp+"/l","-i",au,"-i",tmp+"/m.wav","-filter_complex",
 f"[1:a]aresample=44100,aformat=channel_layouts=stereo,volume=2.6dB,apad=whole_dur={total},asplit=2[v][k];[2:a]volume=0.26,afade=t=in:d=0.6,afade=t=out:st={total-1.4}:d=1.4[m];[m][k]sidechaincompress=threshold=0.02:ratio=5:attack=20:release=450[d];[v][d]amix=inputs=2:normalize=0,alimiter=limit=0.84:level=0[a]",
 "-map","0:v","-map","[a]","-c:v","copy","-c:a","aac","-b:a","192k","-ar","44100","-t",str(total),"-movflags","+faststart",out],check=True)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i",out,"-frames:v","1","-q:v","2",out[:-4]+".jpg"],check=True)
print(out,total,os.path.getsize(out)//1000,"KB")
