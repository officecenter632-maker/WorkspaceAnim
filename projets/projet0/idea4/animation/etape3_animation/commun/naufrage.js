/* Naufragé (jambes en 2 segments, visage en pièces), barque, tortue. Coordonnées : planche 1672 x 941. */
(function(){var A=window.Anim,P='position:absolute;left:0;top:0;width:1672px;height:941px;';
var C={tete:['assets/naufrage_corps/tete.svg',358,-280],torse:['assets/naufrage_corps/torse.svg',0,0],
bgh:['assets/naufrage_corps/bras_g_haut.svg',-390,-32],bgb:['assets/naufrage_corps/bras_g_bas.svg',-819,183],
bdh:['assets/naufrage_corps/bras_d_haut.svg',-404,-32],bdb:['assets/naufrage_corps/bras_d_bas.svg',-822,183],
cg:['assets/naufrage_corps/cuisse_g.svg',135,-120],cd:['assets/naufrage_corps/cuisse_d.svg',-114,-120],
jg:['assets/naufrage_corps/jambe_g.svg',-521,170],jd:['assets/naufrage_corps/jambe_d.svg',-674,170]};
function grp(p,x,y){var g=A.el('div',P,p);g.style.transformOrigin=x+'px '+y+'px';return g}
function img(p,src,css){var i=A.el('img',P+(css||''),p);i.src=src;i.alt='';return i}
function pc(p,k){return img(p,C[k][0],'transform:translate('+C[k][1]+'px,'+C[k][2]+'px);')}
/* pièce de visage : centre (cx,cy) de la planche posé en (x,y), échelle k */
function trait(p,src,cx,cy,x,y,k){var g=grp(p,x,y);img(g,src,'transform-origin:0 0;transform:translate('+(x-k*cx)+'px,'+(y-k*cy)+'px) scale('+k+');');return g}
A.racine=function(p,x,y,s,ox,oy){return A.el('div',P+'transform-origin:0 0;transform:translate('+(x-s*ox)+'px,'+(y-s*oy)+'px) scale('+s+');',p)};
/* avant = true : seulement les bras (devant la coque) */
A.naufrage=function(parent,avant){var r=A.racine(parent,970,700,.55,590,430);
 if(!avant){[['cg','jg',545],['cd','jd',640]].forEach(function(j){var h=grp(r,j[2],430),g=grp(h,j[2],710);pc(g,j[1]);pc(h,j[0])})}
 var haut=grp(r,590,430),V={};
 function bras(sx,h,b){var u=grp(haut,sx,95),f=grp(u,sx,313);pc(u,h);pc(f,b);return[u,f]}
 var bg,bd;
 if(!avant){pc(haut,'torse');V.tete=grp(haut,590,45);pc(V.tete,'tete');
  V.og=trait(V.tete,'assets/naufrage_visage/oeil_g.svg',215,268,620,-120,0.16);
  V.od=trait(V.tete,'assets/naufrage_visage/oeil_d.svg',589,267,666,-120,0.15);
  V.sg=trait(V.tete,'assets/naufrage_visage/sourcil_g.svg',1002,260,617,-150,0.15);
  V.sd=trait(V.tete,'assets/naufrage_visage/sourcil_d.svg',1442,262,670,-150,0.14);
  V.neutre=trait(V.tete,'assets/naufrage_visage/bouche_neutre.svg',218,626,648,-52,0.2);
  V.ouverte=trait(V.tete,'assets/naufrage_visage/bouche_ouverte.svg',614,624,648,-50,0.2);
  V.sourire=trait(V.tete,'assets/naufrage_visage/bouche_sourire.svg',1026,628,648,-52,0.2);
  V.inquiete=trait(V.tete,'assets/naufrage_visage/bouche_inquiete.svg',1446,624,648,-48,0.2);
  V.degout=trait(V.tete,'assets/naufrage_visage/bouche_degout.svg',1040,630,648,-52,0.2);}
 bg=bras(490,'bgh','bgb');bd=bras(685,'bdh','bdb');
 if(!avant){bg[0].style.visibility=bd[0].style.visibility='hidden'}
 return function(t,e){haut.style.transform='rotate('+e.torse+'deg)';
  [bg,bd].forEach(function(b,i){b[0].style.transform='rotate('+(e.bh+(i?0:6))+'deg)';b[1].style.transform='rotate('+e.bb+'deg)'});
  if(V.tete){V.tete.style.transform='rotate('+e.tete+'deg)';var y=1-.9*A.clignement(t,3.1,1.4);
   V.og.style.transform=V.od.style.transform='scale(1,'+y+')';
   V.sg.style.transform='translateY('+e.sourcil+'px) rotate('+e.fronce+'deg)';V.sd.style.transform='translateY('+e.sourcil+'px) rotate('+(-e.fronce)+'deg)';
   ['neutre','ouverte','sourire','inquiete','degout'].forEach(function(n){V[n].style.display=n===e.bouche?'':'none'})}}};
/* position écran du milieu des mains (cinématique directe) */
A.mains=function(e){function rot(p,c,a){a*=Math.PI/180;var x=p[0]-c[0],y=p[1]-c[1];return[c[0]+x*Math.cos(a)-y*Math.sin(a),c[1]+x*Math.sin(a)+y*Math.cos(a)]}
 var p=rot(rot(rot([592,575],[590,313],e.bb),[590,95],e.bh),[590,430],e.torse);return[970+.55*(p[0]-590),700+.55*(p[1]-430)]};
A.barque=function(p){var r=A.racine(p,836,725,.8,828,525);img(r,'assets/barque/barque.svg')};
A.tortue=function(p){var r=A.el('div',P,p),s=grp(r,850,400);
 var l=grp(s,1000,420);img(l,'assets/tortue/nageoire_loin.svg','transform:translate(-60px,-100px);');img(s,'assets/tortue/corps.svg');
 var n=grp(s,1000,420);img(n,'assets/tortue/nageoire_proche.svg','transform:translate(150px,-100px);');
 return function(t,x,y,a,v,vis){r.style.opacity=vis;r.style.transform='translate('+(x-850)+'px,'+(y-400)+'px)';r.style.transformOrigin='850px 400px';
  s.style.transformOrigin='850px 400px';s.style.transform='scale(.27) rotate('+a+'deg)';
  n.style.transform='rotate('+25*Math.sin(t*v)+'deg)';l.style.transform='rotate('+20*Math.sin(t*v+2)+'deg)'}};
})();
