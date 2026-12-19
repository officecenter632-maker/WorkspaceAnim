/* Beat 1 : 0,0 à 3,97 s (+ 0,4 s de sortie des éléments en code).
   « Hyperion, the tallest known tree on Earth, rises 380 feet in Redwood National Park. »
   Placements : Liste_assets.md ; gestes : pieces.json et elements_code.json (étape 2).
   Étiquette du lieu à droite de l'arbre (cx 1300) : centrée, elle couvrirait la cime. Pas de poussée de fin : elle couperait la cime.
   Instants des mots : début du beat + rang du mot x 0,2836 s (14 mots) :
   Hyperion 0,00 ; rises 1,99 ; 380 2,27 ; Redwood 3,12. */
(function () {
  var A = window.Anim;
  var foret, cote, lieu;
  A.beat({
    debut: 0, fin: 3.97, queue: 0.4,
    monter: function (monde, code) {
      foret = A.commun.foret(monde);
      cote = A.commun.coteHauteur(code, { x: 570, y1: 870, y2: 70, t0: 2.27, d: 0.55,
        texte: '380 feet', texteT0: 2.82, sortie: { t0: 3.97, d: 0.4 } });
      lieu = A.commun.etiquetteLieu(code, { y: 38, cx: 1300, t0: 3.12, pas: 0.038, sortie: { t0: 3.97, d: 0.4 } });
    },
    maj: function (g) {
      /* « rises » (1,99 s) : la caméra monte vers la cime. Le décor ne fait que 941 px : le basculement est donc accompagné
         d'un dézoom (1,40 -> 1,05) qui garde toujours l'écran couvert (décision de l'agent, voir Liste_assets.md). */
      var monte = A.facile.sortie3(A.prog(g, 1.99, 1.1));
      A.camera(g, 1.05 + 0.35 * (1 - monte));
      foret.maj(g, { decalY: -0.1 * A.H * (1 - monte), entree: { t0: 0, d: 0.7 } });
      cote.maj(g); lieu.maj(g);
    }
  });
})();
