import sys,numpy as np
from PIL import Image
from rembg import remove,new_session
from scipy import ndimage
s=new_session('isnet-general-use')
for f in sys.argv[1:]:
  im=Image.open(f).convert('RGBA')
  a0=np.array(im)[:,:,3]
  if (a0<250).mean()>0.2: out=im   # ya viene sin fondo
  else: out=remove(im.convert('RGB'),session=s,post_process_mask=True)
  A=np.array(out); al=A[:,:,3]
  m=al>40; lab,n=ndimage.label(m)
  if n>1:
    sz=ndimage.sum(m,lab,range(1,n+1)); keep=lab==(np.argmax(sz)+1)
    keep=ndimage.binary_fill_holes(ndimage.binary_dilation(keep,iterations=3))
    A[:,:,3]=np.where(keep,al,0)
  ys,xs=np.where(A[:,:,3]>20)
  c=Image.fromarray(A).crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
  n=f.split('/')[-1].rsplit('.',1)[0]; c.save('cut/'+n+'.png'); print(n,c.size)
