/* Beat 2 : 3,3 à 9,0 s (+ 0,4 s de sortie des éléments en code).
   « Why? Water has to climb from the roots to the topmost leaves, against gravity, and every extra foot makes it tougher. »
   Placements : Liste_assets.md, « Mise en place par beat » ; gestes : pieces.json et elements_code.json (étape 2).
   Instants des mots : « Water » 3,57 s, « climb » 4,39, « roots » 5,20, « leaves » 6,29, « gravity » 6,83, « foot » 7,91, « tougher » 8,73. */
(function () {
  var A = window.Anim, F = A.facile, TAU = 2 * Math.PI;
  var arbre, racines, regle, eau;
  A.beat({
    debut: 3.3, fin: 9.0, queue: 0.4,
    monter: function (monde, code) {
      var decor = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;', monde);
      decor.src = 'decors/decor_foret.svg'; decor.draggable = false; decor.alt = '';
      /* couche 1 : racines sous le tronc, puis l'arbre ; couche 2 : eau devant le tronc (dans le monde, elle suit l'arbre) */
      racines = A.commun.racines(monde, { t0: 5.20, d: 0.9, sortie: { t0: 9.0, d: 0.4 } });
      arbre = A.commun.hyperion(monde);
      eau = A.creerEau(monde, { x: arbre.pied.x, yBas: 0.88 * A.H, yHaut: 0.18 * A.H, pied: arbre.pied, d: 0.012 * A.H,
        t0: 5.20, feuilles: 6.29, gravite: 6.83, difficile: 8.73, sortie: { t0: 9.0, d: 0.4 }, fin: 9.0 });
      /* couche 2 : règle de hauteur dans le calque « code » (ne zoome pas), x 62 %, du sol (vu à y 82 %) à la hauteur de la cime (y 15 %) */
      regle = A.creerRegle(code, { x: 0.62 * A.L, yBas: 0.82 * A.H, yHaut: 0.15 * A.H, n: 14, w: 0.015 * A.H,
        t0: 4.39, d: 0.9, eclaire: { t0: 7.91, d: 0.6 }, lourd: { t0: 8.73, d: 0.25 }, sortie: { t0: 9.0, d: 0.4 } });
    },
    maj: function (t) {
      /* caméra : oscillation continue + poussée 106 % -> 107,5 % pendant le beat 2 (le beat 1 finit à 106 %, le beat 3 repart de 107,5 %) */
      A.camera(t, 1.06 + 0.015 * A.clamp((t - 3.3) / 5.7, 0, 1));
      /* « leaves » (6,29 s) : la cime frémit, ±1° autour du pied, trois allers-retours qui s'amortissent */
      var s = Math.max(0, t - 6.29);
      var frisson = s > 0 ? Math.sin(TAU * s / 0.3) * Math.exp(-2.2 * s) * 1.0 : 0;
      var rot = arbre.maj(t, { rot: frisson });
      racines.maj(t);
      eau.maj(t, rot);
      regle.maj(t);
    }
  });
})();
