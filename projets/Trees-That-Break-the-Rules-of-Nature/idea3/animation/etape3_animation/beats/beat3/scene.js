/* Beat 3 : 7,8 à 11,5 s. « Experts estimate it has been growing for 600 to 800 years. »
   Placements : Liste_assets.md (Mise en place, beat 3) ; gestes : pieces.json et elements_code.json (étape 2).
   Instants : « growing » 9,48 s, « 600 » 10,15 s, fin de « years » 11,16 s. Coupe franche à 7,8 s (la page du beat commence au plan 3). */
(function () {
  var A = window.Anim, F = A.facile;
  var bloc, arbre, carton, eau;
  /* arbre_hyperion : image 1672 x 941, base à x 837, y 929, hauteur 920 px.
     Cible : base à x 72 %, y 57 % (bord de la rive d'herbe du décor réel : herbe de 49 à 57 %, rivière dessous) ; hauteur 52 % de l'écran
     à 100 % de sa taille (cime à 5 %, reste dans le cadre), 85 % de cela au début. Écart assumé avec Liste_assets (74-82 %, 62 %) : le décor généré a la rive plus haut. */
  var T_BX = 837, T_BY = 929, K100 = 0.52 * A.H / 920;
  var T_CX = 0.72 * A.L, T_CY = 0.57 * A.H;
  A.beat({
    debut: 7.8, fin: 11.5, queue: 0,
    monter: function (monde, code) {
      /* décor et arbre dérivent ensemble : un seul bloc */
      bloc = A.el('div', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;', monde);
      var decor = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;', bloc);
      decor.src = 'decors/decor_aube.svg'; decor.draggable = false;
      /* l'eau ondule : bandes de l'image du décor sous la rive (rive à 59 %), glissement latéral de quelques pixels */
      eau = A.creerEau(bloc, { src: 'decors/decor_aube.svg', yHaut: 0.62 * A.H, bandes: 6, amp: 7, periode: 4.2 });
      arbre = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;transform-origin:' + T_BX + 'px ' + T_BY + 'px;', bloc);
      arbre.src = 'assets/arbre_hyperion/arbre_hyperion.svg'; arbre.draggable = false;
      /* carton de l'âge : x 24 %, y 14 %, hauteur 14 % ; texte complet à la fin de « years » (11,16 s) */
      carton = A.creerCarton(code, { x: 0.24 * A.L, y: 0.14 * A.H, h: 0.14 * A.H, texte: '600 to 800 years',
        entree: { t0: 10.15, d: 0.6, de: 'haut' }, ecriture: { t0: 10.15, d: 1.01 } });
    },
    maj: function (t) {
      A.camera(t, 1.05);
      /* dérive lente du décor (avec l'arbre) vers la droite : 1 % de la largeur sur le beat */
      bloc.style.transform = 'translateX(' + (0.01 * A.L * A.clamp((t - 7.8) / 3.7, 0, 1)) + 'px)';
      /* grandit au mot « growing » : 85 % -> 100 % de la hauteur, base immobile, petit rebond ; balancement de la cime de ±0,6° */
      var p = F.rebond(A.prog(t, 9.48, 0.9)), k = K100 * (0.85 + 0.15 * p);
      var vent = 0.6 * Math.sin(2 * Math.PI * t / 4.3);
      arbre.style.transform = 'translate(' + (T_CX - T_BX) + 'px,' + (T_CY - T_BY) + 'px) rotate(' + vent + 'deg) scale(' + k + ')';
      eau.maj(t); carton.maj(t);
    }
  });
})();
