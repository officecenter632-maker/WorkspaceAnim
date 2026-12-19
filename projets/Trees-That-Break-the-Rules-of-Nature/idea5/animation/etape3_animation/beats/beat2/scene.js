/* Beat 2 : 3,97 à 8,78 s (+ 0,3 s de sortie).
   « Its whereabouts stayed unannounced, but hikers tracked it down and wore away the ground around its roots. »
   Instants des mots (4,81 s pour 17 mots, 0,2829 s par mot) : Its 3,97 ; hikers 5,38 ; tracked 5,67 ; wore 6,80 ; ground 7,65.
   Iris : un cercle part du pied de l'arbre et grandit jusqu'à dépasser l'écran. À l'intérieur : la scène du beat 2 (les randonneurs, le sol piétiné).
   À l'extérieur : la fin du beat 1, dont les étiquettes (calque code) s'effacent en 0,4 s avec l'iris. Le décor et l'arbre sont les mêmes des deux côtés.
   Décisions de l'agent : randonneurs à 14 % et 12,5 % de la hauteur de l'écran (et non 24 %), pieds sur l'herbe devant le tronc, pour que l'arbre garde
   son échelle de géant ; ils entrent par la gauche en marchant (de face, le pas = levée des jambes en alternance) ; le sol piétiné fait 25 % de la largeur. */
(function () {
  var A = window.Anim, F = A.facile, K = A.commun.cles;
  var IRIS_X = 836, IRIS_Y = 880, RMAX = 2100;
  var foret, cote, lieu, clip, anneau, sol, h1, h2;
  A.beat({
    debut: 3.97, fin: 8.78, queue: 0.3,
    monter: function (monde, code) {
      foret = A.commun.foret(monde);
      /* fin du beat 1 : mêmes étiquettes, mêmes paramètres, elles repartent à l'instant 3,97 */
      cote = A.commun.coteHauteur(code, { x: 570, y1: 870, y2: 70, t0: 2.27, d: 0.55, texte: '380 feet', texteT0: 2.82, sortie: { t0: 3.97, d: 0.4 } });
      lieu = A.commun.etiquetteLieu(code, { y: 38, cx: 1300, t0: 3.12, pas: 0.038, sortie: { t0: 3.97, d: 0.4 } });
      clip = A.el('div', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;', monde);
      sol = A.commun.solPietine(clip, { cx: 836, cy: 890, larg: 420, t0: 6.8, d: 0.9 });
      h2 = A.commun.randonneur(clip, { asset: 'randonneur_2', ancre: { x: 600, y: 833 }, hauteurSource: 788, h: 0.125 * A.H, pas: 130,
        clignement: { periode: 3.6, phase: 1.7 }, phase: 2.1 });
      h1 = A.commun.randonneur(clip, { asset: 'randonneur_1', ancre: { x: 1095, y: 760 }, hauteurSource: 1057, h: 0.14 * A.H, pas: 125,
        clignement: { periode: 3.2, phase: 0.4 }, phase: 0 });
      anneau = A.el('div', 'position:absolute;box-sizing:border-box;border-radius:50%;border:10px solid #FDFFFD;box-shadow:0 0 0 4px #2F3E3A, inset 0 0 0 4px #2F3E3A;pointer-events:none;display:none;', monde);
    },
    maj: function (g) {
      A.camera(g, 1.05 + 0.02 * A.prog(g, 3.97, 4.81));
      foret.maj(g, { decalY: 0 });
      cote.maj(g); lieu.maj(g);

      /* iris */
      var q = A.prog(g, 3.97, 1.1), e = q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2, r = RMAX * e;
      clip.style.clipPath = e >= 1 ? 'none' : 'circle(' + r + 'px at ' + IRIS_X + 'px ' + IRIS_Y + 'px)';
      if (e > 0 && e < 1) {
        anneau.style.display = 'block';
        anneau.style.left = (IRIS_X - r) + 'px'; anneau.style.top = (IRIS_Y - r) + 'px';
        anneau.style.width = anneau.style.height = (2 * r) + 'px';
      } else anneau.style.display = 'none';

      /* marche : de la gauche (hors écran) jusqu'au pied de l'arbre, arrêt à « wore » (6,8 s) */
      var p = A.prog(g, 3.97, 2.83), ease = 0.6 * p + 0.4 * Math.sin(p * Math.PI / 2);
      var w = p < 1 ? Math.min(1, 1.15 * Math.cos(p * Math.PI / 2)) : 0;
      /* piétinement : monte en 0,2 s, tient jusqu'à 7,9 s, retombe à 35 % */
      var pi = F.sortie3(A.prog(g, 6.8, 0.2)) * (1 - 0.65 * A.prog(g, 7.9, 0.88));
      /* tête : « tracked » (5,67 s) elle s'incline de 10° vers l'avant ; « ground » (7,65 s) elle plonge de 15° vers le sol et y reste */
      function tete(d) { return K([[0, 0], [5.47 + d, 0], [5.77 + d, 10], [6.5 + d, 10], [6.9 + d, 2], [7.4 + d, 2], [7.75 + d, 15], [99, 15]], g); }
      function bouche(a, b) { return g >= a && g < b ? 1 : 0; }
      sol.maj(g);
      h2.maj(g, { x: (-0.05 + 0.51 * ease) * A.L, y: 868, marche: w, piet: pi, tete: tete(0.15), bouche: bouche(5.82, 6.5) });
      h1.maj(g, { x: (-0.05 + 0.45 * ease) * A.L, y: 880, marche: w, piet: pi, tete: tete(0), bouche: bouche(5.67, 6.35) });
    }
  });
})();
