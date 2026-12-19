/* Flammes : trois pièces détourées (flamme_grande, flamme_moyenne, flamme_fine) sur une planche 1672 x 941.
   Boîtes mesurées au détourage [x, y, largeur, hauteur] ; chaque flamme est recadrée, ancrée par sa base au sol,
   et vacille en continu (étirement, cisaillement, pulsation) avec sa propre phase. Écrit une seule fois pour les deux beats. */
(function () {
  var A = window.Anim, TAU = 2 * Math.PI;
  var BOITES = {
    flamme_grande: [28, 83, 760, 781],
    flamme_moyenne: [859, 215, 460, 648],
    flamme_fine: [1405, 135, 226, 727]
  };
  /* o = { nom, x (centre, px), base (y du sol, px), h (hauteur, px), inv (bool), phase, t0 (apparition, s) } */
  A.commun = A.commun || {};
  A.commun.flamme = function (parent, o) {
    var b = BOITES[o.nom], k = o.h / b[3], w = b[2] * k;
    var cadre = A.el('div', 'position:absolute;left:' + (o.x - w / 2) + 'px;top:' + (o.base - o.h) + 'px;width:' + w + 'px;height:' + o.h + 'px;overflow:hidden;transform-origin:50% 100%;pointer-events:none;', parent);
    var img = A.el('img', 'position:absolute;left:' + (-b[0] * k) + 'px;top:' + (-b[1] * k) + 'px;width:' + (A.L * k) + 'px;height:' + (A.H * k) + 'px;max-width:none;', cadre);
    img.src = 'assets/flammes/' + o.nom + '.svg'; img.draggable = false;
    var ph = o.phase || 0;
    return {
      /* gonfle : facteur de hauteur supplémentaire (1 = rien) ; ent : 0..1 apparition depuis la base */
      maj: function (t, gonfle, ent) {
        var e = ent === undefined ? 1 : ent;
        var vu = t >= (o.t0 || 0);
        var sy = (1 + 0.08 * Math.sin(TAU * t / 1.3 + ph)) * (gonfle || 1) * e;
        var sx = (1 + 0.05 * Math.sin(TAU * t / 1.7 + ph * 1.7)) * (o.inv ? -1 : 1);
        var sk = 4 * Math.sin(TAU * t / 2.1 + ph * 0.6);
        cadre.style.display = vu ? 'block' : 'none';
        cadre.style.transform = 'skewX(' + sk + 'deg) scale(' + sx + ',' + sy + ')';
      }
    };
  };
})();
