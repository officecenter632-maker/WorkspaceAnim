/* Beat 1 : 0,0 à 4,5 s (+ 0,3 s de sortie des éléments en code).
   « Height isn't bulk. General Sherman is about a hundred feet shorter than Hyperion, »
   Placements : Liste_assets.md ; gestes : pieces.json et elements_code.json (étape 2). Instants des mots : statut.json (Sherman 1,38 ; hundred 2,77 ; feet 3,12 ; Hyperion 4,15). */
(function () {
  var A = window.Anim, C = A.commun, F = A.facile;
  var arbres, carteH, carteS, carteE, ecart;
  var FIN = 4.5, SORTIE = { t0: 4.5, d: 0.3 };
  A.beat({
    debut: 0, fin: FIN, queue: 0.3,
    monter: function (monde, code) {
      arbres = C.arbres(monde);
      /* cartes : Hyperion à gauche de l'arbre (x 26 %, y 42 %) ; Sherman posée sur le tronc (x 63 %, y 72 %), elle suit la respiration de l'arbre */
      carteH = C.carte(code, { texte: 'Hyperion', x: 0.26 * A.L, y: 0.42 * A.H, taille: 36, t0: 4.15, sortie: SORTIE, phase: 0 });
      var ancre = { x: 0.63 * A.L, y: 0.72 * A.H }, Z = 1.05;
      /* point du monde qui est à cet endroit de l'écran au repos (zoom de base, sans oscillation) */
      var mondeAncre = { x: 836 + (ancre.x - 836) / Z, y: 560 + (ancre.y - 560) / Z };
      carteS = C.carte(code, { texte: 'General Sherman', taille: 34, t0: 1.38, sortie: SORTIE, phase: 1.7,
        suit: function () {
          /* le point visé du tronc bouge avec la respiration et le « grossit » de l'arbre ; la carte garde l'échelle de l'écran */
          var q = arbres.pointSherman(mondeAncre);
          return { x: ancre.x + (q.x - mondeAncre.x) * Z, y: ancre.y + (q.y - mondeAncre.y) * Z };
        } });
      /* écart de hauteur : pointillés depuis les cimes vers x 86 %, flèche à deux pointes entre eux (0,6 % de la largeur) */
      ecart = C.ecart(code, { xFin: 0.86 * A.L, lignes: { t0: 2.77, d: 0.35 }, fleche: { t0: 3.05, d: 0.5 }, epaisseur: 0.006 * A.L, sortie: SORTIE,
        sommets: function () { return { h: C.versEcran(arbres.sommetHyperion()), s: C.versEcran(arbres.sommetSherman()) }; } });
      carteE = C.carte(code, { texte: 'about 100 feet', x: 0.72 * A.L, y: 0.16 * A.H, taille: 0.04 * A.H, t0: 3.12, sortie: SORTIE, phase: 3.1 });
    },
    maj: function (t) {
      /* caméra : oscillation continue + poussée lente de 105 % à 109 % sur le groupe décor + arbres */
      A.camera(t, 1.05 + 0.04 * A.clamp(t / FIN, 0, 1));
      /* Sherman grossit de 2 % à « Sherman » (1,38 s) puis revient ; Hyperion penche de 1,5° vers la droite à « Hyperion » (4,15 s) */
      var monte = F.sortie3(A.prog(t, 1.38, 0.3)), retour = F.sortie3(A.prog(t, 1.78, 0.5));
      arbres.maj(t, { grossit: 0.02 * monte * (1 - retour), inclinaison: 1.5 * F.sortie3(A.prog(t, 4.15, 0.5)) });
      carteH.maj(t); carteS.maj(t); ecart.maj(t); carteE.maj(t);
    }
  });
})();
