from PIL import Image,ImageDraw
import numpy as np,glob,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
G='../etape2_assets/generes/'
noms='surface_dessous diatomee chaine dino nuage banc siphonophore cteno'.split()
fonds=dict(diatomee='m',chaine='m',dino='m',nuage='m',banc='g',siphonophore='g',cteno='g')
s=Image.new('RGB',(1280,480),(70,70,90))
for i,n in enumerate(noms,1):
    f=G+n+'.png'
    if not os.path.exists(f): os.system(f'git mv "{glob.glob(G+f"*_image_c{i}_v1_1*.png")[0]}" {f}')
    a=np.array(Image.open(f).convert('RGB')).astype(float); k=fonds.get(n)
    if k:
        r,g,b=a[...,0],a[...,1],a[...,2]
        d=g-np.maximum(r,b) if k=='g' else np.minimum(r,b)-g
        al=np.clip(1-(d-30)/110,0,1)
        if k=='g': g[:]=np.minimum(g,np.maximum(r,b)+25)
        else:
            e=np.maximum(0,np.minimum(r,b)-g); r-=e; b-=e
        im=Image.fromarray(np.dstack([a,al*255]).astype(np.uint8),'RGBA')
        im=im.crop(im.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox())
    else: im=Image.fromarray(a.astype(np.uint8))
    im.save(f'assets/{n}.webp',quality=82,method=6)
    t=im.convert('RGBA'); t.thumbnail((320,240)); s.paste(t,(((i-1)%4)*320,((i-1)//4)*240),t)
s.save('/tmp/d2.jpg')
