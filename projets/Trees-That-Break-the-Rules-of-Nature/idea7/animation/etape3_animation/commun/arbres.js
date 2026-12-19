/* Arbre d'un seul bloc (idée 7) : une image 1672 x 941 posée par son pied, qui se balance, respire, s'incline et grossit autour du centre du pied.
   cfg : { src, ancre {x,y} (centre du pied dans l'image), hauteurSource (hauteur de l'arbre dans l'image), place {x,y,h} (pied à l'écran en fraction de L et H, hauteur en fraction de H),
           balancement {deg, periode, phase}, respiration (fraction, 0 si aucune) }
   maj(t, e) : e = { rot (degrés), sx, sy (échelles autour du pied) } ; renvoie rien. */
(function () {
  var A = window.Anim, TAU = 2 * Math.PI;
  var PLEIN = 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;';
  A.commun = A.commun || {};
  A.commun.arbre = function (parent, cfg) {
    var s = cfg.place.h * A.H / cfg.hauteurSource;
    var racine = A.el('div', PLEIN + 'transform-origin:0 0;transform:translate(' + (cfg.place.x * A.L - s * cfg.ancre.x) + 'px,' + (cfg.place.y * A.H - s * cfg.ancre.y) + 'px) scale(' + s + ');', parent);
    var corps = A.el('div', PLEIN + 'transform-origin:' + cfg.ancre.x + 'px ' + cfg.ancre.y + 'px;', racine);
    var img = A.el('img', PLEIN + 'pointer-events:none;', corps); img.src = cfg.src; img.draggable = false; img.alt = '';
    var b = cfg.balancement || { deg: 1, periode: 5, phase: 0 };
    return {
      maj: function (t, e) {
        e = e || {};
        var rot = (e.rot || 0) + b.deg * Math.sin(TAU * t / b.periode + b.phase);
        var resp = 1 + (cfg.respiration || 0) * Math.sin(TAU * t / 3.8 + b.phase);
        corps.style.transform = 'translate(' + ((e.dx || 0) / s) + 'px,' + ((e.dy || 0) / s) + 'px) rotate(' + rot + 'deg) scale(' + ((e.sx || 1) * resp) + ',' + ((e.sy || 1) * resp) + ')';
      }
    };
  };
})();
