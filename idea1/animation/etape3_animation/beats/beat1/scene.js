/* Beat 1 : 0,0 à 5,3 s (+ 0,4 s de sortie des éléments en code).
   « Right now, 12.1 million American renter households spend more than half of their income on rent. »
   Placements : Liste_assets.md, « Mise en place par beat » ; gestes : pieces.json et elements_code.json (étape 2).
   Instants des mots : début du beat + rang du mot x 0,331 s. */
(function () {
  var A = window.Anim;
  var famille, compteur, icones;
  A.beat({
    debut: 0, fin: 5.3, queue: 0.4,
    monter: function (monde, code) {
      var decor = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;', monde);
      decor.src = 'decors/decor_maison_rose.svg'; decor.draggable = false;
      famille = A.commun.famille(monde);
      /* couche 5 : éléments en code (haut gauche : x 3 à 33 %, y 4 % ; haut droite : x 55 à 97 %, y 4 %) */
      compteur = A.creerCompteur(code, { x: 0.03 * A.L, y: 0.04 * A.H, w: 540,
        entree: { t0: 0.05, d: 0.61 },      /* arrive au mot « 12.1 » (0,66 s) */
        compte: { t0: 0.66, d: 1.8, vers: 12.1 },
        ligne3: { t0: 2.65 },               /* « more than half » */
        sortie: { t0: 5.3, d: 0.4 } });
      icones = A.creerIcones(code, { n: 7, x: 0.55 * A.L, y: 0.04 * A.H, pas: 100, taille: 96,
        t0: 1.99, ecart: 0.18,              /* premier picto au mot « households » (1,99 s) */
        rouges: [0, 1, 3, 5],
        sortie: { t0: 5.3, d: 0.3 } });
    },
    maj: function (t) {
      /* caméra : oscillation continue + poussée lente 105 % -> 109 %, sur le groupe décor + personnages */
      A.camera(t, 1.05 + 0.04 * A.clamp(t / 10, 0, 1));
      /* à « more than half » (2,65 s) l'inquiétude monte (0,2 s avant le mot) : tête qui s'incline de 3°, bouche qui se resserre */
      famille.maj(t, A.facile.sortie3(A.prog(t, 2.45, 0.35)));
      compteur.maj(t); icones.maj(t);
    }
  });
})();
