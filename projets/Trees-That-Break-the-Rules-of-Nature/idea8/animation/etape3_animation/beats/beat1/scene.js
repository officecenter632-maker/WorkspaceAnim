/* Beat 1 : 0,0 à 3,8 s (+ 0,3 s de sortie des éléments en code).
   « General Sherman is a giant sequoia that climbs roughly 275 feet. »  11 mots, 0,3455 s par mot.
   Placements : Liste_assets.md, « Mise en place par beat » ; gestes : pieces.json et elements_code.json (étape 2).
   Mots : « climbs » 2,42 s, « roughly » 2,76 s, « 275 » 3,11 s. */
(function () {
  var A = window.Anim, F = A.facile, TAU = 2 * Math.PI;
  /* Repère du décor : pied de l'arbre P = (62 % de la largeur, ligne d'herbe). Le groupe décor + arbre se met à l'échelle autour de P. */
  var PX = 0.62 * A.L, PY = 840;
  /* l'image de l'arbre est centrée en x 836, son pied est à y 912 : on la décale pour que son pied soit en P */
  var ARBRE_DX = PX - 836, ARBRE_DY = PY - 912;
  var KT = 0.75;                      /* échelle propre de l’arbre (75 % de celle du décor) : cime entière en fin de bascule */
  var groupe, arbre;
  var cote, fiche;
  A.beat({
    debut: 0, fin: 3.8, queue: 0.3,
    monter: function (monde, code) {
      groupe = A.el('div', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;transform-origin:' + PX + 'px ' + PY + 'px;', monde);
      var decor = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;', groupe);
      decor.src = 'decors/decor_foret_large.svg'; decor.draggable = false;
      arbre = A.el('img', 'position:absolute;left:' + ARBRE_DX + 'px;top:' + ARBRE_DY + 'px;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;transform-origin:' + PX + 'px ' + PY + 'px;', groupe);
      arbre.src = 'assets/arbre_sherman/arbre_sherman.svg'; arbre.draggable = false;
      /* couche 2 : cote (x 51 %, du pied y 94 % à la cime y 4 %) ; couche 3 : fiche (x 0 à 34 %, y 9 à 19 %) */
      cote = A.commun.coteVerticale(code, { x: 0.51 * A.L, yBas: 0.95 * A.H, yHaut: 0.065 * A.H, epaisseur: 0.005 * A.H, repere: 0.03 * A.L,
        t0: 2.76, d: 0.9, sortie: { t0: 3.8, d: 0.3 } });
      fiche = A.commun.fiche(code, { x: 0, y: 0.09 * A.H, avant: 'Height:', petit: 'roughly', apres: 'feet', haut: Math.round(0.045 * A.H * 1.9),
        entree: { t0: 3.11, d: 0.3 }, compte: { t0: 3.11, d: 0.55, vers: 275 }, sortie: { t0: 3.8, d: 0.3 } });
    },
    maj: function (t) {
      /* bascule de la caméra à « climbs » (2,42 s) : le groupe décor + arbre descend de 6 % de la hauteur de l'écran, l'échelle passe de 1,31 à 1,2 ; puis tient */
      var b = F.sortie3(A.prog(t, 2.42, 0.9));
      var Sg = 1.31 - 0.11 * b, dY = -12 + 0.06 * A.H * b;
      groupe.style.transform = 'translate(0px,' + dY + 'px) scale(' + Sg + ')';
      /* l'arbre : échelle propre KT autour de son pied, balancement de la cime de ±0,7° autour du pied */
      var rot = 0.7 * Math.sin(TAU * t / 4.4);
      arbre.style.transform = 'rotate(' + rot + 'deg) scale(' + KT + ')';
      A.camera(t, 1.05);
      cote.maj(t); fiche.maj(t);
    }
  });
})();
