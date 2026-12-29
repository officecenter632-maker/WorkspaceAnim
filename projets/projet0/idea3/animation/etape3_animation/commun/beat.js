/* Lancement d'un beat : la page commence à 0 s, la scène reçoit l'instant dans le speech. */
(function () {
  var A = window.Anim;
  A.beat = function (b) {
    A.ajouterScene({ fin: b.fin - b.debut + (b.queue || 0), monter: b.monter, maj: function (t) { b.maj(b.debut + t); } });
  };
  /* courbe par points [[t, v], ...], interpolation douce */
  A.courbe = function (t, pts) {
    if (t <= pts[0][0]) return pts[0][1];
    for (var i = 1; i < pts.length; i++) if (t <= pts[i][0]) {
      var u = (t - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]);
      return pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u * u * (3 - 2 * u);
    }
    return pts[pts.length - 1][1];
  };
})();
