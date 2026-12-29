# Détourage des images de l'idée 3 et relevé des points lumineux (points.js)
from PIL import Image
from scipy import ndimage
import numpy as np,glob,os,json
os.chdir(os.path.dirname(os.path.abspath(__file__)))
G='../etape2_assets/generes/'
noms='fond_froid baudroie calmar crevette nuage_bleu lanternes dragon parois_froides'.split()
pts={}
for i,n in enumerate(noms,1):
    f=G+n+'.png'
    if not os.path.exists(f): os.system(f'git mv "{glob.glob(G+f"*_image_c{i}_v1_1*.png")[0]}" {f}')
    a=np.array(Image.open(f).convert('RGB')).astype(float)
    if n=='fond_froid': Image.fromarray(a.astype(np.uint8)).save(f'assets/{n}.webp',quality=84,method=6); continue
    r,g,b=a[...,0],a[...,1],a[...,2]
    mag=n=='nuage_bleu'
    d=np.minimum(r,b)-g if mag else g-np.maximum(r,b)
    al=np.clip(1-(d-30)/110,0,1)
    if mag:
        e=np.maximum(0,np.minimum(r,b)-g); r-=e; b-=e
    else: g[:]=np.minimum(g,np.maximum(r,b)+25)
    im=Image.fromarray(np.dstack([a,al*255]).astype(np.uint8),'RGBA')
    if n!='parois_froides': im=im.crop(im.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox())
    im.save(f'assets/{n}.webp',quality=84,method=6)
    if n in('baudroie','calmar','dragon','lanternes'):
        c=np.array(im).astype(int); R,Gr,B,A=[c[...,k] for k in range(4)]
        m=(A>250)&(R<170)&(Gr>190)&(B>210)
        if n=='lanternes': m|=(A>250)&(R>220)&(Gr>190)&(B<150)
        lab,k=ndimage.label(m); h,w=m.shape
        sl=[(j+1,(lab==j+1).sum()) for j in range(k)]
        sl=sorted([s for s in sl if 12<=s[1]<=900],key=lambda s:-s[1])[:60]
        pts[n]=[[round(x/w,4),round(y/h,4)] for y,x in ndimage.center_of_mass(m,lab,[s[0] for s in sl])]
    if n=='baudroie':
        c=np.array(im).astype(int); m=(c[...,3]>250)&(c[...,0]>235)&(c[...,1]>170)&(c[...,2]<190)&(np.arange(c.shape[1])<c.shape[1]*.1)
        y,x=np.nonzero(m); pts['leurre']=[round(float(x.mean())/c.shape[1],4),round(float(y.mean())/c.shape[0],4)]
open('points.js','w').write('const PTS='+json.dumps(pts)+';')
print({k:len(v) for k,v in pts.items()},pts['leurre'])
