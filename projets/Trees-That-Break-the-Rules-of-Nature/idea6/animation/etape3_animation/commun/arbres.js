/* Les deux arbres (Hyperion, General Sherman) et le décor, partagés par les beats 1 et 2.
   Les SVG sont des images pleine scène (1672 x 941) : on les recale par une transformation autour de la base du tronc.
   Tout est fonction du temps ; la caméra (Anim.camera) s'applique au groupe « monde » qui les contient. */
(function () {
  var A = window.Anim, C = A.commun, TAU = 2 * Math.PI;
  /* base = pied du tronc dans l'image d'origine ; cible = où il se pose dans la scène ; s = échelle ; haut = cime dans l'image d'origine */
  var HYP = { base: [835, 916], cible: [640, 892], s: 0.90, haut: [832, 23] };
  var SHE = { base: [834, 920], cible: [1060, 915], s: 0.665, haut: [879, 10] };

  function image(parent, src, d) {
    var e = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;transform-origin:' + d.base[0] + 'px ' + d.base[1] + 'px;', parent);
    e.src = src; e.draggable = false; return e;
  }
  function poser(e, d, rot, sx, sy) {
    e.style.transform = 'translate(' + (d.cible[0] - d.base[0]) + 'px,' + (d.cible[1] - d.base[1]) + 'px) rotate(' + rot + 'deg) scale(' + (d.s * sx) + ',' + (d.s * sy) + ')';
  }
  /* point p (coordonnées de l'image d'origine) -> coordonnées du monde, après rotation et échelle de l'arbre */
  function monde(d, p, rot, sx, sy) {
    var a = rot * Math.PI / 180, X = (p[0] - d.base[0]) * d.s * sx, Y = (p[1] - d.base[1]) * d.s * sy;
    return { x: d.cible[0] + X * Math.cos(a) - Y * Math.sin(a), y: d.cible[1] + X * Math.sin(a) + Y * Math.cos(a) };
  }
  /* monde -> écran, avec la caméra courante (à appeler après Anim.camera) */
  C.versEcran = function (p) {
    var M = new DOMMatrix(A.monde.style.transform), q = M.transformPoint(new DOMPoint(p.x - 836, p.y - 560));
    return { x: q.x + 836, y: q.y + 560 };
  };
  C.HYP = HYP; C.SHE = SHE; C.mondeArbre = monde;

  C.arbres = function (parent) {
    var decor = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;', parent);
    decor.src = 'decors/decor_foret.svg'; decor.draggable = false;
    var hyp = image(parent, 'assets/hyperion/hyperion.svg', HYP);
    var she = image(parent, 'assets/general_sherman/general_sherman.svg', SHE);
    var etat = { h: { rot: 0, sx: 1, sy: 1 }, s: { rot: 0, sx: 1, sy: 1 } };
    return {
      /* o.inclinaison : degrés ajoutés à Hyperion (+ = vers la droite de l'image) ; o.grossit : part ajoutée à l'échelle de Sherman (0,02 = +2 %) */
      maj: function (t, o) {
        o = o || {};
        /* Hyperion : balancement très doux de ±0,8° autour de la base */
        etat.h = { rot: 0.8 * Math.sin(TAU * t / 5.1) + (o.inclinaison || 0), sx: 1, sy: 1 };
        /* Sherman : respiration lente (+0,5 % en hauteur) et balancement presque imperceptible de ±0,3° */
        var g = 1 + (o.grossit || 0), resp = 1 + 0.005 * (0.5 - 0.5 * Math.cos(TAU * t / 4.4));
        etat.s = { rot: 0.3 * Math.sin(TAU * t / 6.3 + 1.0), sx: g, sy: g * resp };
        poser(hyp, HYP, etat.h.rot, 1, 1); poser(she, SHE, etat.s.rot, etat.s.sx, etat.s.sy);
      },
      sommetHyperion: function () { return monde(HYP, HYP.haut, etat.h.rot, etat.h.sx, etat.h.sy); },
      sommetSherman: function () { return monde(SHE, SHE.haut, etat.s.rot, etat.s.sx, etat.s.sy); },
      /* point du tronc de Sherman (monde, au repos) suivi dans sa respiration */
      pointSherman: function (p) {
        var q = [SHE.base[0] + (p.x - SHE.cible[0]) / SHE.s, SHE.base[1] + (p.y - SHE.cible[1]) / SHE.s];
        return monde(SHE, q, etat.s.rot, etat.s.sx, etat.s.sy);
      }
    };
  };
})();
