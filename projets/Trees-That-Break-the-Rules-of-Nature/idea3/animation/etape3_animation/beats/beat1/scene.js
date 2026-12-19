/* Beat 1 : 0,0 à 3,0 s. « Meet Hyperion, a coast redwood roughly 380 feet tall. »
   Placements : Liste_assets.md (Mise en place, beat 1) ; gestes : pieces.json et elements_code.json (étape 2).
   Instants : « Hyperion » 0,33 s, « 380 » 2,00 s, « tall » 2,67 s. */
(function () {
  var A = window.Anim, F = A.facile;
  var bloc, arbre, nom, hauteur;
  /* arbre_hyperion : image 1672 x 941, arbre mesuré à x 630-1044, y 9-929 (base à x 837, y 929, hauteur 920 px).
     Cible : base à x 50 %, y 92 % ; hauteur 88 % de l'écran à 100 % de sa taille. */
  var BASE_X = 837, BASE_Y = 929, K100 = 0.88 * A.H / 920;
  var CIBLE_X = 0.50 * A.L, CIBLE_Y = 0.92 * A.H;
  A.beat({
    debut: 0, fin: 3.0, queue: 0,
    monter: function (monde, code) {
      /* le décor et l'arbre dérivent ensemble : un seul bloc */
      bloc = A.el('div', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;', monde);
      var decor = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;', bloc);
      decor.src = 'decors/decor_clairiere.svg'; decor.draggable = false;
      arbre = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;transform-origin:' + BASE_X + 'px ' + BASE_Y + 'px;', bloc);
      arbre.src = 'assets/arbre_hyperion/arbre_hyperion.svg'; arbre.draggable = false;
      /* couche code : carton du nom (x 22 %, y 12 %, hauteur 10 %), carton de la hauteur (x 80 %, y 30 %, hauteur 11 %) */
      nom = A.creerCarton(code, { x: 0.22 * A.L, y: 0.12 * A.H, h: 0.10 * A.H, texte: 'Hyperion',
        entree: { t0: 0.33, d: 0.6, de: 'haut' }, ecriture: { t0: 0.33, d: 0.6 } });
      hauteur = A.creerCarton(code, { x: 0.80 * A.L, y: 0.30 * A.H, h: 0.11 * A.H, texte: '380 feet',
        entree: { t0: 2.00, d: 0.6, de: 'droite' }, ecriture: { t0: 2.00, d: 0.67 } });  /* complet à la fin de « feet » */
    },
    maj: function (t) {
      A.camera(t, 1.05);
      /* dérive lente du décor (avec l'arbre) vers la gauche : 1 % de la largeur sur les beats 1 et 2 (7,8 s) */
      bloc.style.transform = 'translateX(' + (-0.01 * A.L * A.clamp(t / 7.8, 0, 1)) + 'px)';
      /* pousse au mot « Hyperion » : 60 % -> 100 % de la hauteur, base immobile, petit rebond */
      var p = F.rebond(A.prog(t, 0.33, 0.9)), k = K100 * (0.6 + 0.4 * (1 + (p - 1) * 0.5));
      /* vie : balancement de la cime de ±0,6° ; au mot « tall » (2,67 s) la cime part de 2° vers la droite puis revient */
      var vent = 0.6 * Math.sin(2 * Math.PI * t / 4.3) + 2.0 * Math.sin(Math.PI * A.prog(t, 2.67, 1.2));
      arbre.style.transform = 'translate(' + (CIBLE_X - BASE_X) + 'px,' + (CIBLE_Y - BASE_Y) + 'px) rotate(' + vent + 'deg) scale(' + k + ')';
      nom.maj(t); hauteur.maj(t);
    }
  });
})();
