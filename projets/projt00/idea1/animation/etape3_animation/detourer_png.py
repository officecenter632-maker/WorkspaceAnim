from PIL import Image,ImageDraw
import numpy as np,glob,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
G='../etape2_assets/generes/'
noms='ciel vagues eau_claire eau_moyenne abysse parois_loin parois_pres fond sonde navire meduse_rose meduse_cyan gerbe'.split()
fonds={'vagues':'m','parois_loin':'g','parois_pres':'g','fond':'g','sonde':'g','navire':'g','meduse_rose':'g','meduse_cyan':'m','gerbe':'m'}
for i,n in enumerate(noms,1):
    f=G+n+'.png'
    if not os.path.exists(f):
        src=[x for x in glob.glob(G+f'*_image_c{i}_v1_1*.png') if os.path.basename(x)>'20261229_1054']
        os.system(f'git mv "{src[0]}" {f}')
    a=np.array(Image.open(f).convert('RGB')).astype(float); k=fonds.get(n)
    if k:
        r,g,b=a[...,0],a[...,1],a[...,2]
        d=g-np.maximum(r,b) if k=='g' else np.minimum(r,b)-g
        al=np.clip(1-(d-30)/110,0,1)
        if k=='g': g[:]=np.minimum(g,np.maximum(r,b)+25)
        else:
            e=np.maximum(0,np.minimum(r,b)-g); r-=e; b-=e
        im=Image.fromarray(np.dstack([a,al*255]).astype(np.uint8),'RGBA')
        if not n.startswith('parois') and n!='fond':
            im=im.crop(im.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox())
    else: im=Image.fromarray(a.astype(np.uint8))
    im.save(f'assets/{n}.webp',quality=84,method=6)
s=Image.new('RGB',(1600,720),(90,90,90))
for i,n in enumerate(noms):
    im=Image.open(f'assets/{n}.webp').convert('RGBA'); im.thumbnail((320,240)); s.paste(im,((i%5)*320,(i//5)*240),im)
s.save('/tmp/detour.jpg')
