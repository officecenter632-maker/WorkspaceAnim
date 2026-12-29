# Détourage des images du beat 2 (lancer depuis n'importe où ; la commande 4, grenadier raté, n'est pas utilisée)
from PIL import Image
from scipy import ndimage
import numpy as np,glob,os,subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
G='../etape2_assets/generes/'
for i,n in {1:'fosse',2:'gobelets',3:'miettes',5:'holothurie',6:'roches'}.items():
    f=G+n+'.png'
    if not os.path.exists(f): subprocess.run(['git','mv',glob.glob(G+f'*_1[2]????_*_image_c{i}_v1_1*.png')[-1],f],check=True)
def cle(n,mag=False):
    a=np.array(Image.open(G+n+'.png').convert('RGB')).astype(float)
    r,g,b=a[...,0],a[...,1],a[...,2]
    d=np.minimum(r,b)-g if mag else g-np.maximum(r,b)
    al=np.clip(1-(d-30)/110,0,1)
    if mag:
        e=np.maximum(0,np.minimum(r,b)-g); r-=e; b-=e
    else: g[:]=np.minimum(g,np.maximum(r,b)+12)
    return Image.fromarray(np.dstack([a,al*255]).astype(np.uint8),'RGBA')
def rogne(im): return im.crop(im.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox())
def sauve(im,n): im.save(f'assets/{n}.webp',quality=86,method=6); print(n,im.size)
sauve(Image.open(G+'fosse.png').convert('RGB'),'fosse')
c=cle('gobelets',True); lab,k=ndimage.label(np.array(c)[...,3]>60)
gros=sorted(sorted(range(1,k+1),key=lambda j:-(lab==j).sum())[:3],key=lambda j:ndimage.center_of_mass(lab==j)[1])
for m,j in enumerate(gros): sauve(rogne(c.crop((*[0,0],c.width,c.height)) if False else Image.fromarray(np.array(c)*np.dstack([ndimage.binary_dilation(lab==j,iterations=2)]*4),'RGBA')),f'gobelet{m}')
f=cle('miettes')
for m in range(6):
    x,y=(m%3)*f.width//3,(m//3)*f.height//2
    sauve(rogne(f.crop((x,y,x+f.width//3,y+f.height//2))),f'miette{m}')
sauve(rogne(cle('holothurie')),'holothurie')
sauve(rogne(cle('roches')),'roches')
