# Détourage des images de l'idée 4
from PIL import Image
from scipy import ndimage
import numpy as np,glob,os,subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
G='../etape2_assets/generes/'
for c,n in {'c1_v1':'gouffre','c2_v1':'falaises','c3_v1':'vase','c4_v1':'nuage','c5_v1':'macro','c6_v1':'cellule','c7_v1':'cellules','c8_v1_1':'grains'}.items():
    f=G+n+'.png'
    if not os.path.exists(f): subprocess.run(['git','mv',glob.glob(G+f'*_image_{c}*.png')[0],f],check=True)
def cle(n,mag=False):
    a=np.array(Image.open(G+n+'.png').convert('RGB')).astype(float)
    r,g,b=a[...,0],a[...,1],a[...,2]
    d=np.minimum(r,b)-g if mag else g-np.maximum(r,b)
    al=np.clip(1-(d-30)/110,0,1)
    if mag:
        e=np.maximum(0,np.minimum(r,b)-g-40); r-=e; b-=e
    else: g[:]=np.minimum(g,np.maximum(r,b)+25)
    return Image.fromarray(np.dstack([a,al*255]).astype(np.uint8),'RGBA')
def rogne(im): return im.crop(im.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox())
def sauve(im,n): im.save(f'assets/{n}.webp',quality=85,method=6); print(n,im.size)
for n in ('gouffre','vase','macro'): sauve(Image.open(G+n+'.png').convert('RGB'),n)
sauve(cle('falaises'),'falaises'); sauve(rogne(cle('nuage',True)),'nuage'); sauve(rogne(cle('cellule')),'cellule'); sauve(rogne(cle('grains')),'grains')
q=cle('cellules')
for m in range(4):
    x,y=(m%2)*q.width//2,(m//2)*q.height//2
    sauve(rogne(q.crop((x,y,x+q.width//2,y+q.height//2))),f'cellule{m}')
