/* Hyperion : arbre d'un seul bloc, partagé par les beats 1, 2 et 3 (écrit une seule fois ici).
   Placement : pied sur la ligne du sol (x 48 %, y 81 %), cime à y 163 px dans le monde (hauteur 599 px).
   Le monde est agrandi de 105 % à 109 % autour de (836, 560) : à 105,5 % la cime se voit à y 15 % de l'écran (sous la bande de la limite, y 11 %).
   Le pied du tronc est à (838, 921) dans l'image source (pivots.json) ; la cime à y 19. */
(function () {
  var A = window.Anim, TAU = 2 * Math.PI;
  var PLEIN = 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;';
  var PIED_SRC = { x: 838, y: 921 }, CIME_SRC_Y = 19;
  var PIED = { x: 0.48 * A.L, y: 0.81 * A.H }, CIME_Y = 163;
  A.commun.hyperion = function (parent) {
    var h = PIED.y - CIME_Y, s = h / (PIED_SRC.y - CIME_SRC_Y);
    var racine = A.el('div', PLEIN + 'transform-origin:0 0;transform:translate(' + (PIED.x - s * PIED_SRC.x) + 'px,' + (PIED.y - s * PIED_SRC.y) + 'px) scale(' + s + ');', parent);
    var corps = A.el('div', PLEIN + 'transform-origin:' + PIED_SRC.x + 'px ' + PIED_SRC.y + 'px;', racine);
    var img = A.el('img', PLEIN + 'pointer-events:none;', corps);
    img.src = 'assets/hyperion/hyperion.svg'; img.draggable = false; img.alt = '';
    return {
      pied: PIED, hauteur: h,
      /* e.etire : allongement en fraction de la hauteur (autour du pied) ; e.rot : degrés en plus du balancement très lent (±0,5°, période 9,3 s) */
      maj: function (t, e) {
        e = e || {};
        var rot = 0.5 * Math.sin(TAU * t / 9.3 + 0.6) + (e.rot || 0);
        corps.style.transform = 'rotate(' + rot + 'deg) scale(1,' + (1 + (e.etire || 0)) + ')';
        return rot;  /* rotation du moment, pour les éléments attachés à l'arbre (eau) */
      }
    };
  };
})();
