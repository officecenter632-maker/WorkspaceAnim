/* Beat 2 : 4,5 à 8,6 s (dernier beat : les éléments restent jusqu'à la fin du film).
   « yet its trunk is so enormous that Hyperion looks slender beside it. »
   Placements : Liste_assets.md ; gestes : pieces.json et elements_code.json (étape 2). Instants des mots : statut.json (yet 4,50 ; enormous 6,21 ; Hyperion 6,89 ; slender 7,58). */
(function () {
  var A = window.Anim, C = A.commun, F = A.facile;
  var arbres, carteH;
  var DEBUT = 4.5, FIN = 8.6, JAMAIS = 9999;
  /* plan serré : x 2,8 centré sur x 52 %, y 70 % du plan large (valeurs à ajuster) ; poussée lente de 2,8 à 2,9 jusqu'à la fin */
  var CENTRE = { x: 0.52 * A.L, y: 0.70 * A.H };
  A.beat({
    debut: DEBUT, fin: FIN, queue: 0,
    monter: function (monde, code) {
      arbres = C.arbres(monde);
      /* « Hyperion » réapparaît à droite du tronc fin (x 29 %, y 45 %), sans recouvrir le tronc de Sherman ; elle reste jusqu'à la fin du film */
      carteH = C.carte(code, { texte: 'Hyperion', x: 0.29 * A.L, y: 0.45 * A.H, taille: 36, t0: 6.89, sortie: { t0: JAMAIS, d: 1 }, phase: 0 });
    },
    maj: function (t) {
      /* coupe franche à 4,50 s : le groupe décor + arbres passe d'un coup au plan serré (aucune interpolation) ; l'oscillation continue de la caméra reste celle du film */
      A.camera(t, 2.8 + 0.1 * A.clamp((t - DEBUT) / (FIN - DEBUT), 0, 1), CENTRE);
      /* Sherman : le tronc grossit de 4 % à « enormous » (6,21 s) autour de sa base et reste à cette taille ;
         Hyperion : penche de 1,5° vers la gauche de l'image à « slender » (7,58 s), puis revient à la verticale */
      var enorme = F.sortie3(A.prog(t, 6.21, 0.45));
      var penche = F.sortie3(A.prog(t, 7.58, 0.35)) * (1 - F.sortie3(A.prog(t, 7.93, 0.6)));
      arbres.maj(t, { grossit: 0.04 * enorme, inclinaison: -1.5 * penche });
      carteH.maj(t);
    }
  });
})();
