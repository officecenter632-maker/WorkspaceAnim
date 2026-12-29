(function(){var A=window.Anim,F=A.facile,D=2.8,corps,bras,tortue,gite,gouttes=[],mer;
function k(t,l){if(t<=l[0][0])return l[0][1];for(var i=1;i<l.length;i++)if(t<l[i][0]){var u=(t-l[i-1][0])/(l[i][0]-l[i-1][0]);u=u*u*(3-2*u);return l[i-1][1]+(l[i][1]-l[i-1][1])*u}return l[l.length-1][1]}
A.ajouterScene({fin:D,monter:function(m){
 mer=A.el('img','position:absolute;left:0;top:0;width:1672px;height:941px',m);mer.src='decors/decor_mer.svg';
 gite=A.el('div','position:absolute;left:0;top:0;width:1672px;height:941px;transform-origin:836px 760px',m);
 var fond=A.el('div','position:absolute;left:0;top:0;width:1672px;height:941px;clip-path:inset(-400px -400px 141px -400px)',gite);corps=A.naufrage(fond,false);A.barque(gite);bras=A.naufrage(gite,true);tortue=A.tortue(m);
 for(var i=0;i<14;i++)gouttes.push(A.el('div','position:absolute;width:16px;height:22px;border-radius:50%;background:'+(i%2?'#FCFFFC':'#B4E4EC'),m))},
maj:function(t){
 var e={torse:k(t,[[0,0],[.5,5],[1.2,0],[1.5,-5],[2.15,35],[2.4,35],[2.75,-4]]),
  bh:k(t,[[0,4],[.45,-20],[1,4],[1.5,20],[2.15,-85],[2.4,-85],[2.75,-72]]),
  bb:k(t,[[0,-4],[.45,-85],[1,-4],[1.5,-40],[2.15,-5],[2.4,-10],[2.75,-72]]),
  tete:k(t,[[0,0],[.5,12],[1.2,0],[1.45,8],[2.2,-8],[2.75,-6]]),
  sourcil:k(t,[[.3,0],[.55,-3],[1.2,-3],[1.4,-8],[1.7,2]]),fronce:k(t,[[.3,0],[.55,-8],[1.2,0],[1.7,10]]),
  bouche:t<.35?'neutre':t<1.27?'inquiete':t<1.65?'ouverte':t<1.9?'neutre':'ouverte'};
 corps(t,e);bras(t,e);
 gite.style.transform='translateY('+4*Math.sin(t*2.4)+'px) rotate('+(Math.sin(t*1.9)+k(t,[[1.78,0],[2.2,3],[2.75,.5]]))+'deg)';
 var h=A.mains(e),sx=1375,sy=780,m=A.prog(t,2.15,.15),u=F.rebond(A.prog(t,1.27,.45));
 var x=sx,y=sy+190*(1-u)+6*Math.sin(t*9);x+=(h[0]+30-x)*m;y+=(h[1]-y)*m;
 tortue(t,x,y,k(t,[[1.27,-30],[1.7,0],[2.4,0],[2.75,-18]]),t>2.4?26:13,t<1.27?0:1);
 gouttes.forEach(function(g,i){var v=A.prog(t,1.27,.7),a=Math.PI*(1.05+.9*i/13),r=40+150*F.sortie3(v)*(1+(i%3)*.25);
  g.style.opacity=t<1.27||v>=1?0:1-v*v;g.style.left=(sx+r*Math.cos(a))+'px';g.style.top=(815+r*Math.sin(a)+120*v*v)+'px'});
 A.camera(t,1.06+.02*t/D)}});
})();
