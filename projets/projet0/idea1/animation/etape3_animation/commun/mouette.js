/* La mouette (beats 2 et 3), perchée en (1075, 606) et tournée vers la gauche. Bec du bas dessiné en code, ajusté sous celui du haut. */
window.Anim.creerMouette = function (parent) {
  var A = window.Anim, D = window.DONNEES, NS = 'http://www.w3.org/2000/svg';
  var PLEIN = 'position:absolute;left:0;top:0;width:1672px;height:941px;';
  function image(el, id) { var i = A.el('img', PLEIN, el); i.src = D.index.mouette.pieces[id]; i.alt = ''; return i; }
  function poser(el, px, py, x, y, s) { el.style.transformOrigin = '0 0'; el.style.transform = 'translate(' + (x - s * px) + 'px,' + (y - s * py) + 'px) scale(' + s + ')'; }
  var oiseau = A.el('div', PLEIN + 'transform-origin:1075px 606px', parent);
  var pos = A.el('div', PLEIN, oiseau); poser(pos, 850, 880, 1075, 606, 0.22);
  var dos = A.el('div', PLEIN + 'transform-origin:0 0;transform:translate(1380px,0) scale(-1,1)', pos);
  image(dos, 'corps');
  var aile = A.el('div', PLEIN + 'transform-origin:640px 470px', dos);
  poser(image(aile, 'aile'), 1223, 698, 420, 520, 0.85);
  var cou = A.el('div', PLEIN + 'transform-origin:690px 340px', pos);
  var tete = A.el('div', PLEIN + 'transform:translate(-435px,-30px)', cou);
  var svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 1672 941'); svg.setAttribute('style', PLEIN + 'overflow:visible'); tete.appendChild(svg);
  var bec = document.createElementNS(NS, 'path');   // mandibule inférieure, charnière à la commissure (962,156)
  bec.setAttribute('d', 'M968 150C930 145 880 148 834 154C850 167 882 178 915 178C940 178 958 171 970 165Z');
  bec.setAttribute('fill', '#d4823a'); svg.appendChild(bec);
  image(tete, 'tete');
  image(tete, 'oeil').style.transform = 'translate(-300px,-50px)';
  return { oiseau: oiseau, aile: aile, cou: cou,
    ouvrir: function (deg) { bec.setAttribute('transform', 'rotate(' + -deg + ' 962 156)'); } };
};
