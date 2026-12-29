# Page unique d'un beat (images WebP et points lumineux intégrés). Usage : python3 embarquer_png.py 1 sortie.html
import sys,os,re,base64
d=os.path.dirname(os.path.abspath(__file__))
page=open(f'{d}/beats/beat{sys.argv[1]}/index.html',encoding='utf8').read()
page=page.replace('<script src="../../points.js"></script>','<script>'+open(f'{d}/points.js').read()+'</script>')
page=re.sub(r'"\.\./\.\./(assets/[^"]+\.webp)"',lambda m:'"data:image/webp;base64,'+base64.b64encode(open(f'{d}/{m[1]}','rb').read()).decode()+'"',page)
open(sys.argv[2],'w',encoding='utf8').write(page)
