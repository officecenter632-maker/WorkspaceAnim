/* Beat 1 (0,0 a 1,8 s) : « Fog blankets the Northern California shoreline. »
   Decor de cote ; trois nappes de brume glissent depuis les bords (« blankets », 0,3 s) ; la carte du lieu s'ouvre
   (« Northern », 0,9 s) et s'ecrit jusqu'a « shoreline » (1,5 s) ; la nappe de devant avance et la camera se resserre (1,5 s). */
(function () {
  var A = window.Anim, F = A.facile, S = A.S, P = window.DONNEES.pivots.nappes_brume, TAU = 2 * Math.PI, L = A.L, H = A.H;
  var DEBUT = 0.0, FIN = 1.8;
  var ECH = 1.2; /* echelle des nappes : hauteur ~17 % de l'ecran, largeur ~110 % */
  /* y d'arrivee (en % de l'ecran) et sens d'arrivee de chaque nappe */
  var NAPPES = [
    { id: 'nappe_1', y: 0.56, depuis: -1, t0: 0.30, x: 0 },
    { id: 'nappe_2', y: 0.66, depuis: 1, t0: 0.35, x: 0 },
    { id: 'nappe_3', y: 0.78, depuis: -1, t0: 0.40, x: 0.055 * L } /* 55 % de l'ecran, puis 61 % a 1,5 s */
  ];
  var els = {}, carte;

  A.beat({
    debut: DEBUT, fin: FIN, queue: 0,
    monter: function (monde, code) {
      S.img('decors/decor_cote_brume.svg', monde);
      NAPPES.forEach(function (n) {
        var e = S.img('assets/nappes_brume/' + n.id + '.svg', monde);
        S.origine(e, P[n.id]); els[n.id] = e;
      });
      carte = S.carte(code, { texte: 'Northern California', taille: 40 });
      carte.cadre.style.left = (0.22 * L) + 'px'; carte.cadre.style.top = (0.12 * H) + 'px';
      carte.cadre.style.transform = 'translate(-50%,-50%)';
      carte.carte.style.transformOrigin = 'left center';
    },
    maj: function (g) {
      NAPPES.forEach(function (n, i) {
        var p = F.sortie4(A.prog(g, n.t0, 0.9));
        var x = n.depuis * 1500 * (1 - p) + n.x;
        if (n.id === 'nappe_3') x += 0.06 * L * F.sortie3(A.prog(g, 1.5, 0.3));
        /* vie : derive lente de quelques pixels une fois en place */
        x += (g > n.t0 + 0.9 ? 6 * Math.sin(TAU * g / (4.6 + i * 0.7) + i) : 0);
        var dy = n.y * H - P[n.id].y;
        els[n.id].style.transform = 'translate(' + x + 'px,' + dy + 'px) scale(' + ECH + ')';
      });
      /* carte du lieu : s'ouvre depuis son bord gauche (0,9 a 1,1 s), puis le texte s'ecrit (1,1 a 1,5 s) */
      var ouv = F.sortie3(A.prog(g, 0.9, 0.2)), ecr = A.prog(g, 1.1, 0.4);
      var vu = g >= 0.9;
      carte.cadre.style.opacity = vu ? 1 : 0;
      var flotte = 3 * Math.sin(TAU * g / 3.2);
      carte.cadre.style.transform = 'translate(-50%,calc(-50% + ' + flotte + 'px))';
      carte.carte.style.transform = 'scaleX(' + ouv + ')';
      carte.live.textContent = carte.texte.substring(0, Math.round(carte.texte.length * ecr));
      /* camera : poussee lente, puis resserree sur la cote a « shoreline » */
      A.camera(g, 1.05 + 0.02 * A.prog(g, 0, FIN) + 0.02 * F.sortie3(A.prog(g, 1.5, 0.3)));
    }
  });
})();
