import re,wave,json,numpy as np
from guiones_voz import G
def syl(w):
    w=re.sub(r"[^a-záéíóúüñ]","",w.lower()); w=re.sub(r"qu","k",w); w=re.sub(r"gu([eéií])",r"g\1",w)
    n=0
    for g in re.findall(r"[aeiouáéíóúü]+|y$",w):
        s=[c for c in g if c in "aeoáéóíú"]; n+=max(1,len(s))
    return max(1,n)
def segs(f):
    w=wave.open(f);sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.;h=sr//100
    e=np.array([np.sqrt((x[i:i+h]**2).mean()+1e-12) for i in range(0,len(x)-h,h)]);db=20*np.log10(e);on=db>-40
    S=[];i=0
    while i<len(on):
        if on[i]:
            j=i
            while j<len(on) and on[j:j+13].any(): j+=1
            if j-i>4:S.append([i/100,j/100])
            i=j
        else:i+=1
    return S,len(x)/sr
res={}
for k,P in G.items():
    S,d=segs(k+".wav"); W=[]
    for p,l in enumerate(P):
        t=l.split()
        for q,w in enumerate(t): W.append((w,p,3 if q==len(t)-1 else 2 if re.search(r"[.?!…]$",w) else 1 if re.search(r"[,:]$",w) else 0))
    sy=np.array([syl(w[0]) for w in W]);cs=np.r_[0,np.cumsum(sy)]
    rate=sum(b-a for a,b in S)/cs[-1]; n=len(W);m=len(S);INF=1e9
    D=np.full((m+1,n+1),INF);B=np.zeros((m+1,n+1),int);D[0,0]=0
    miss=np.r_[0,np.cumsum([{0:0,1:.15,2:.8,3:3}[w[2]] for w in W])]
    for s in range(1,m+1):
        L=S[s-1][1]-S[s-1][0]; gap=(S[s][0]-S[s-1][1]) if s<m else 1
        for j in range(1,n+1):
            endc={0:.5+3*gap,1:.0+max(0,gap-.6),2:max(0,.3-gap)*2,3:max(0,.4-gap)*3}[W[j-1][2]]
            for i in range(max(0,j-22),j):
                if D[s-1,i]>=INF: continue
                ex=(cs[j]-cs[i])*rate+.05
                c=D[s-1,i]+((L-ex)/(.12+.13*ex))**2*.35+endc+miss[j-1]-miss[i]
                if c<D[s,j]:D[s,j]=c;B[s,j]=i
    cuts=[];j=n
    for s in range(m,0,-1): i=B[s,j];cuts.append((i,j));j=i
    cuts.reverse(); out=[]
    print("==",k,"dur",d,"rate",round(rate,3),"costo",round(D[m,n],1),"segs",m)
    for (i,j),(a,b) in zip(cuts,S):
        ex=(cs[j]-cs[i])*rate
        print(f"{a:6.2f}-{b:6.2f} {(b-a)/ex:4.2f} "+" ".join(w[0] for w in W[i:j]))
        t=a
        for q in range(i,j):
            u=(b-a)*sy[q]/(cs[j]-cs[i]);out.append([round(t,3),round(t+u,3),W[q][0],W[q][1]]);t+=u
    res[k]=dict(dur=d,pal=out)
json.dump(res,open("tiempos.json","w"),ensure_ascii=False)
