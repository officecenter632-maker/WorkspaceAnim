/* Éléments en code de l'idée 5 (elements_code.json). Calque « code » : ils ne zooment pas avec le décor.
   Les instants t0 sont ceux du speech (g). Données affichées : uniquement celles du speech. */
(function () {
  var A = window.Anim, F = A.facile, TAU = 2 * Math.PI, NS = 'http://www.w3.org/2000/svg';
  var POLICE = "font-family:'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif;font-weight:800;";
  var FOND = '#A4E6D6', TEXTE = '#2F3E3A', TRAIT = '#6E9D38', CLAIR = '#B7D66E';

  /* etiquette_lieu : « REDWOOD NATIONAL PARK » en capitales, deux lignes, centré en haut, écrit lettre par lettre.
     o = { y, cx (centre en px, 836 par défaut), t0, pas, sortie {t0,d} } */
  A.commun.etiquetteLieu = function (code, o) {
    var ligne = A.el('div', 'position:absolute;left:' + ((o.cx === undefined ? A.L / 2 : o.cx) - A.L / 2) + 'px;top:' + o.y + 'px;width:' + A.L + 'px;display:flex;justify-content:center;opacity:0;pointer-events:none;', code);
    var carte = A.el('div', 'box-sizing:border-box;padding:12px 40px;text-align:center;background:' + FOND + ';border:4px solid ' + TEXTE + ';border-radius:22px;color:' + TEXTE + ';font-size:40px;line-height:46px;letter-spacing:4px;box-shadow:0 8px 20px rgba(0,0,0,.25);' + POLICE, ligne);
    var lettres = [];
    ['REDWOOD', 'NATIONAL PARK'].forEach(function (mot, i) {
      var l = A.el('div', 'white-space:pre;', carte);
      mot.split('').forEach(function (c) {
        var s = A.el('span', 'opacity:0;', l); s.textContent = c;
        if (c !== ' ') lettres.push(s);
      });
    });
    return {
      maj: function (g) {
        var ent = F.rebond(A.prog(g, o.t0, 0.3)), sor = F.entree3(A.prog(g, o.sortie.t0, o.sortie.d));
        var flotte = g > o.t0 + 0.3 ? 0.005 * A.H * Math.sin(TAU * g / 3.8) : 0;
        ligne.style.opacity = g < o.t0 ? 0 : 1 - sor;
        ligne.style.transform = 'translateY(' + (flotte - 30 * (1 - ent)) + 'px)';
        lettres.forEach(function (s, k) { s.style.opacity = g >= o.t0 + k * o.pas ? 1 : 0; });
      }
    };
  };

  /* cote_hauteur : flèche verticale à double pointe, dessinée du pied vers la cime, puis « 380 feet » à côté.
     o = { x, y1 (pied), y2 (cime), t0, d, texte, texteT0, sortie {t0,d} } */
  A.commun.coteHauteur = function (code, o) {
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', A.L); svg.setAttribute('height', A.H);
    svg.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;overflow:visible;';
    code.appendChild(svg);
    function n(tag, at) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); svg.appendChild(e); return e; }
    var fonce = n('line', { stroke: TEXTE, 'stroke-linecap': 'round' });
    var clair = n('line', { stroke: TRAIT, 'stroke-linecap': 'round' });
    var pointeBas = n('polygon', { fill: CLAIR, stroke: TEXTE, 'stroke-width': 5, 'stroke-linejoin': 'round' });
    var pointeHaut = n('polygon', { fill: CLAIR, stroke: TEXTE, 'stroke-width': 5, 'stroke-linejoin': 'round' });
    var pastille = n('circle', { r: 11, fill: TEXTE });
    var etiq = A.el('div', 'position:absolute;box-sizing:border-box;padding:8px 24px;background:' + CLAIR + ';border:4px solid ' + TEXTE + ';border-radius:18px;color:' + TEXTE + ';font-size:46px;line-height:54px;white-space:nowrap;opacity:0;box-shadow:0 6px 16px rgba(0,0,0,.25);' + POLICE, code);
    etiq.textContent = o.texte;
    var T = 36;   /* demi-largeur des pointes */
    return {
      maj: function (g) {
        var e = F.sortie3(A.prog(g, o.t0, o.d)), sor = F.entree3(A.prog(g, o.sortie.t0, o.sortie.d));
        var yh = o.y1 + (o.y2 - o.y1) * e;
        var pulse = 1 + 0.03 * Math.sin(TAU * g / 1.2);    /* vie : l'épaisseur pulse de 3 % */
        var vu = g >= o.t0 ? 1 - sor : 0;
        svg.style.opacity = vu;
        [fonce, clair].forEach(function (l, i) {
          l.setAttribute('x1', o.x); l.setAttribute('x2', o.x); l.setAttribute('y1', o.y1 - 6); l.setAttribute('y2', yh + 6);
          l.setAttribute('stroke-width', (i ? 7 : 13) * pulse);
        });
        pointeBas.setAttribute('points', (o.x - T) + ',' + (o.y1 - 18) + ' ' + (o.x + T) + ',' + (o.y1 - 18) + ' ' + o.x + ',' + (o.y1 + 14));
        pointeHaut.setAttribute('points', (o.x - T) + ',' + (yh + 18) + ' ' + (o.x + T) + ',' + (yh + 18) + ' ' + o.x + ',' + (yh - 14));
        pastille.setAttribute('cx', o.x); pastille.setAttribute('cy', o.y1 - 2);
        pointeHaut.style.opacity = e > 0.02 ? 1 : 0;
        var te = F.rebond(A.prog(g, o.texteT0, 0.35));
        etiq.style.opacity = g < o.texteT0 ? 0 : 1 - sor;
        var w = etiq.offsetWidth || 300, h = etiq.offsetHeight || 70;
        etiq.style.left = (o.x - 44 - w) + 'px'; etiq.style.top = ((o.y1 + o.y2) / 2 - h / 2) + 'px';
        etiq.style.transformOrigin = '100% 50%';
        etiq.style.transform = 'scale(' + (0.6 + 0.4 * te) + ')';
      }
    };
  };
})();
