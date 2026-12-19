/* Beat 3 : 9,0 à 14,2 s (+ 0,4 s de sortie des éléments en code).
   « Scientists calculate the cutoff at around 400 to 425 feet. Past that, no tree is likely to keep growing. »
   Placements : Liste_assets.md, « Mise en place par beat » ; gestes : pieces.json et elements_code.json (étape 2).
   Instants des mots : « cutoff » 9,82 s, « 400 » 10,64, « 425 » 11,19, « Past » 11,74, « growing » 13,93.
   La barre est dans le monde (elle suit le zoom) : repère bas = cime à l'arrêt (monde y 154, juste sous la bande), bande de 4 % de la hauteur au-dessus. */
(function () {
  var A = window.Anim, F = A.facile;
  var arbre, barre;
  A.beat({
    debut: 9.0, fin: 14.2, queue: 0.4,
    monter: function (monde, code) {
      var decor = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;', monde);
      decor.src = 'decors/decor_foret.svg'; decor.draggable = false; decor.alt = '';
      arbre = A.commun.hyperion(monde);
      var y1 = 154, y2 = y1 - 0.04 * A.H;
      barre = A.creerBarreMesure(monde, { x: 0.64 * A.L, yBas: 0.81 * A.H, y1: y1, y2: y2, bx1: 0.36 * A.L,
        texte: '400 to 425 feet', tx: 0.66 * A.L, ty: (y1 + y2) / 2, taille: 0.04 * A.H,
        t0: 9.82, d: 0.8, t1: 10.64, t2: 11.19, pulses: [11.74, 13.93], tremble: 13.93, sortie: { t0: 14.2, d: 0.4 } });
    },
    maj: function (t) {
      /* caméra : oscillation continue + poussée 107,5 % -> 109 % pendant le beat 3 (le beat 2 finit à 107,5 %) */
      A.camera(t, 1.075 + 0.015 * A.clamp((t - 9.0) / 5.2, 0, 1));
      /* « cutoff » (9,82 s) : l'arbre s'étire de 1,5 % puis se tasse avec un rebond, et s'arrête au bas de la bande ;
         « growing » (13,93 s) : la cime tressaille vers le haut de 0,8 % sans pouvoir monter */
      var monte = F.sortie3(A.prog(t, 9.82, 0.35)), tasse = F.rebond(A.prog(t, 10.17, 0.5));
      var tress = 0.008 * Math.sin(Math.PI * A.clamp(A.prog(t, 13.93, 0.35), 0, 1));
      arbre.maj(t, { etire: 0.015 * monte * (1 - tasse) + tress });
      barre.maj(t);
    }
  });
})();
