# Vidéo complète de projt00 en une seule page autonome. Usage : python3 video_complete.py sortie.html
import sys,os,re,json,base64
P=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))
BEATS=[(1,1,12),(2,1,14),(3,1,11),(3,2,15),(4,1,12),(4,2,13)]
idees={i['id']:i['texte'] for i in json.load(open(f'{P}/idees.json',encoding='utf8'))['idees']}
imgs,mods,subs,t0={},[],[],0
for idee,n,d in BEATS:
    b=f'{P}/idea{idee}/animation/etape3_animation'
    page=open(f'{b}/beats/beat{n}/index.html',encoding='utf8').read()
    js=''.join(open(f'{b}/{s[6:]}',encoding='utf8').read()+'\n' for s in re.findall(r'<script src="([^"]+)"></script>',page))
    code=page.split('<script>\n')[-1].split('</script>')[0]
    code,fin=code[:code.index('\nlet T=0')],code[code.index('\nPromise.all'):]
    def ref(m):
        k=f'idea{idee}/{m[1]}'
        imgs[k]='data:image/webp;base64,'+base64.b64encode(open(f'{b}/assets/{m[1]}','rb').read()).decode()
        return f'A["{k}"]'
    code=re.sub(r'"\.\./\.\./assets/([^"]+\.webp)"',ref,code)
    init='init();' if 'init();' in fin else ''
    mods.append(f'(()=>{{{js}{code}\nreturn{{d:{d},draw,load:()=>Promise.all(Object.entries(srcs).map(([n,u])=>new Promise((ok,ko)=>{{const i=new Image();i.onload=ok;i.onerror=ko;i.src=u;I[n]=i}}))).then(()=>{{{init}}})}}}})()')
# sous-titres français, dans l'ordre des phrases anglaises (le minutage suit la voix, qui reste en anglais)
FR={1:["Qu’est-ce qui attend tout au fond de l’océan ?","À près de onze kilomètres, dans le noir total, peut-il y avoir de la vie ?","Envoyons une sonde pour le découvrir."],
2:["Ici, la lumière du soleil nourrit de minuscules plantes à la dérive.","Mais passé deux cents mètres, elle s’affaiblit vite.","À mille mètres, le soleil a disparu.","Alors pourquoi y a-t-il encore des lumières ?"],
3:["Parce que les animaux fabriquent la leur.","Des étincelles, des lueurs, des éclairs dans le noir.","Continuons à descendre.","L’eau est à environ quatre degrés.","À quatre mille mètres, la pression est environ quatre cents fois celle que l’on ressent à la surface.","La nourriture est rare : surtout des restes qui tombent comme de la neige.","Rien ne peut vivre plus bas, n’est-ce pas ?"],
4:["Puis, le fond.","Challenger Deep.","Plus de mille fois la pression de la surface.","Et dans la vase, il y a de la vie : de minuscules êtres faits d’une seule cellule.","L’endroit qui devrait tout écraser est leur maison."]}
# sous-titres : phrases réparties au prorata de leur longueur (durées estimées, pas d'audio)
for idee in (1,2,3,4):
    total=sum(d for i,_,d in BEATS if i==idee)
    ph=[p.strip() for p in re.findall(r'[^.?!]+[.?!]',idees[idee])]
    L=sum(map(len,ph))
    assert len(ph)==len(FR[idee]),idee
    for p,fr in zip(ph,FR[idee]):
        d=total*len(p)/L; subs.append([round(t0,2),round(t0+d,2),fr]); t0+=d
D=sum(d for *_,d in BEATS)
html='''<!doctype html><meta charset="utf-8"><title>projt00 : vidéo complète</title>
<style>body{margin:0;background:#000;color:#fff;font:14px system-ui}#v{display:flex;flex-direction:column;justify-content:center;background:#000}canvas{display:block;margin:auto;width:min(100vw,calc((100vh - 52px)*16/9))}#k{display:flex;gap:10px;padding:10px;align-items:center}input[type=range]{flex:1}button{padding:4px 14px}</style>
<div id="v"><canvas id="c" width="1920" height="1080"></canvas>
<div id="k"><button id="p">Pause</button><input id="s" type="range" min="0" max="%D%" step="0.01" value="0" aria-label="Temps"><span id="h"></span><label><input id="st" type="checkbox" checked> Sous-titres</label><button id="f">Plein écran</button></div></div>
<script>
const A=%IMGS%,SUBS=%SUBS%,D=%D%;
const B=[%MODS%];
const gc=c.getContext('2d');let T=0,on=true,last;
// raccords par plongée dans un point : beat d'arrivée -> [durée, point dans l'image quittée, point dans la nouvelle]
const TR={4:[1.3,[1143,694],[899,553]]},V=document.createElement('canvas');V.width=1920;V.height=1080;let vk=-1;
function clean(){gc.setTransform(1,0,0,1,0,0);gc.globalAlpha=1;gc.globalCompositeOperation='source-over';gc.shadowBlur=0}
function frame(t){let a=0,k=0;while(k<B.length-1&&t>=a+B[k].d)a+=B[k++].d;
 const r=TR[k],u=t-a,fondu=r&&u<r[0];
 if(fondu&&vk!==k){clean();gc.save();B[k-1].draw(B[k-1].d-.01);gc.restore();V.getContext('2d').drawImage(c,0,0);vk=k}
 clean();gc.save();B[k].draw(u);gc.restore();
 if(fondu){clean();const e=u/r[0],m=e*e*(3-2*e),z=1+1.5*m,[x0,y0]=r[1],[x1,y1]=r[2];gc.save();gc.globalAlpha=1-m;gc.translate(x0+(x1-x0)*m,y0+(y1-y0)*m);gc.scale(z,z);gc.drawImage(V,-x0,-y0);gc.restore()}gc.setTransform(1,0,0,1,0,0);gc.globalAlpha=1;gc.globalCompositeOperation='source-over';gc.shadowBlur=0;
 const x=st.checked&&SUBS.find(q=>t>=q[0]&&t<q[1]);if(x){gc.save();gc.font='600 44px system-ui';gc.textAlign='center';gc.lineJoin='round';gc.lineWidth=9;gc.strokeStyle='#000c';gc.fillStyle='#fff';const L=[x[2]];if(gc.measureText(x[2]).width>1500){const m=x[2].split(" "),n=Math.ceil(m.length/2);L.splice(0,1,m.slice(0,n).join(" "),m.slice(n).join(" "))}L.forEach((q,i)=>{const y=1045-(L.length-1-i)*54;gc.strokeText(q,960,y);gc.fillText(q,960,y)});gc.restore()}}
function ui(){s.value=T;h.textContent=T.toFixed(1)+' / '+D+' s'}
function loop(n){if(on)T=(T+Math.min(.1,(n-(last??n))/1000))%D;last=n;frame(T);ui();requestAnimationFrame(loop)}
p.onclick=()=>{on=!on;p.textContent=on?'Pause':'Lecture'};s.oninput=()=>{T=+s.value;if(on)p.onclick()};
f.onclick=()=>v.requestFullscreen&&v.requestFullscreen();
onkeydown=e=>{const d={ArrowLeft:-.1,ArrowRight:.1}[e.key];if(d){e.preventDefault();T=Math.max(0,Math.min(D-.01,T+d));if(on)p.onclick()}else if(e.key===' '){e.preventDefault();p.onclick()}};
(async()=>{for(const b of B)await b.load();window.PRET=true;requestAnimationFrame(loop)})();
</script>
'''
for k,val in (('%D%',str(D)),('%SUBS%',json.dumps(subs,ensure_ascii=False)),('%IMGS%',json.dumps(imgs)),('%MODS%',',\n'.join(mods))):
    html=html.replace(k,val)
open(sys.argv[1],'w',encoding='utf8').write(html)
print(len(html)/1e6,'Mo')
