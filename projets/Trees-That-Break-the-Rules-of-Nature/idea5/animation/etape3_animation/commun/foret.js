/* Décor de forêt + arbre Hyperion, communs aux beats 1 à 4 (Liste_assets.md, « Mise en place par beat »).
   Tout est fonction de g, l'instant dans le speech : le beat ne fait que dire de combien le bloc est décalé. */
(function () {
  var A = window.Anim, TAU = 2 * Math.PI;
  var PIED_X = 836, PIED_Y = 915;           /* pied de l'arbre dans l'image 1672 x 941 */
  A.commun.foret = function (monde) {
    var plein = 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;';
    var bloc = A.el('div', plein, monde);   /* décor + arbre bougent en bloc */
    var decor = A.el('img', plein, bloc); decor.src = 'decors/decor_foret.svg'; decor.draggable = false;
    var arbre = A.el('img', plein + 'transform-origin:' + PIED_X + 'px ' + PIED_Y + 'px;', bloc);
    arbre.src = 'assets/arbre_hyperion/arbre_hyperion.svg'; arbre.draggable = false;
    return {
      /* p = { decalY : décalage du bloc en px, entree : { t0, d } (« se dresse » : 95 % -> 100 % de la taille, pied au sol, rebond) } */
      maj: function (g, p) {
        p = p || {};
        bloc.style.transform = 'translateY(' + (p.decalY || 0) + 'px)';
        /* vie du décor : la brume dérive très lentement vers la gauche (0,5 % de l'écran, aller simple sur 15,3 s) */
        decor.style.transform = 'translateX(' + (-0.005 * A.L * Math.sin(Math.PI * A.clamp(g / 15.3, 0, 1))) + 'px)';
        var e = p.entree ? A.facile.rebond(A.prog(g, p.entree.t0, p.entree.d)) : 1;
        var s = 0.95 + 0.05 * e;
        /* vie de l'arbre : balancement de 0,5 deg autour du pied, frémissement du feuillage (léger cisaillement rapide) */
        var rot = 0.5 * Math.sin(TAU * g / 5.7), sk = 0.25 * Math.sin(TAU * g / 1.3 + 0.8);
        arbre.style.transform = 'rotate(' + rot + 'deg) skewX(' + sk + 'deg) scale(' + s + ')';
      }
    };
  };
})();
