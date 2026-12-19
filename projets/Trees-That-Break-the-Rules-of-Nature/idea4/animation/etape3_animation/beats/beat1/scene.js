/* Beat 1 : 0,0 à 3,3 s (+ 0,4 s de sortie des éléments en code).
   « Hyperion is flirting with a ceiling that physics sets for every tree. »
   Placements : Liste_assets.md, « Mise en place par beat » ; gestes : pieces.json et elements_code.json (étape 2).
   Instants des mots : « Hyperion » 0,00 s, « ceiling » 1,38 s, « physics » 1,93 s. */
(function () {
  var A = window.Anim, F = A.facile;
  var arbre, plafond;
  A.beat({
    debut: 0, fin: 3.3, queue: 0.4,
    monter: function (monde, code) {
      var decor = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;', monde);
      decor.src = 'decors/decor_foret.svg'; decor.draggable = false; decor.alt = '';
      arbre = A.commun.hyperion(monde);
      /* couche 2 : plafond, devant l'arbre, dans le calque « code » (ne zoome pas) : y 11 %, de x 15 % à x 85 % */
      plafond = A.creerPlafond(code, { x1: 0.15 * A.L, x2: 0.85 * A.L, y: 0.11 * A.H,
        t0: 1.38, d: 0.55,            /* se dessine au mot « ceiling » */
        allume: 1.93,                 /* s'allume au mot « physics » */
        sortie: { t0: 3.3, d: 0.4 } });
    },
    maj: function (t) {
      /* caméra : oscillation continue + poussée 105 % -> 106 % pendant le beat 1 (le beat 2 repart de 106 %) */
      A.camera(t, 1.05 + 0.01 * A.clamp(t / 3.3, 0, 1));
      /* « ceiling » (1,38 s) : l'arbre s'étire jusqu'à presque toucher la ligne (cime de y 15 % à y 12 %), puis redescend avec un petit rebond */
      var monte = F.sortie3(A.prog(t, 1.38, 0.5)), descend = F.rebond(A.prog(t, 1.9, 0.7));
      arbre.maj(t, { etire: 0.044 * monte * (1 - descend) });
      plafond.maj(t);
    }
  });
})();
