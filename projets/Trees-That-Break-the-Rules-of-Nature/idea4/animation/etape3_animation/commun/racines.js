/* racines_coupe_sol : bande de terre avec les racines, sous le tronc (beat 2).
   L'image fait 1672 x 941 (planche pleine largeur). Elle est calée pour que sa ligne de sol (y 666) tombe sur la ligne du sol de la scène (y 81 %)
   et que sa racine centrale (x 836) tombe sous le pied d'Hyperion (x 48 %). L'échelle 1,03 couvre toute la largeur, même avec le zoom et l'oscillation de la caméra.
   Un volet descend depuis la ligne du sol et découvre les racines de gauche à droite ; à la sortie il remonte. */
(function () {
  var A = window.Anim, F = A.facile;
  var SOL_SRC = { x: 836, y: 666 }, SOL = { x: 0.48 * A.L, y: 0.81 * A.H }, K = 1.03;
  A.commun.racines = function (parent, o) {
    var racine = A.el('div', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;transform-origin:0 0;transform:translate(' + (SOL.x - K * SOL_SRC.x) + 'px,' + (SOL.y - K * SOL_SRC.y) + 'px) scale(' + K + ');display:none;pointer-events:none;', parent);
    var img = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;', racine);
    img.src = 'assets/racines_coupe_sol/racines_coupe_sol.svg'; img.draggable = false; img.alt = '';
    return {
      maj: function (t) {
        var p = F.sortie3(A.prog(t, o.t0, o.d)) * (1 - F.entree3(A.prog(t, o.sortie.t0, o.sortie.d)));
        racine.style.display = p > 0 ? 'block' : 'none';
        var bas = SOL_SRC.y + p * (A.H - SOL_SRC.y), droite = p * A.L;
        img.style.clipPath = 'inset(0 ' + (A.L - droite) + 'px ' + (A.H - bas) + 'px 0)';
      }
    };
  };
})();
