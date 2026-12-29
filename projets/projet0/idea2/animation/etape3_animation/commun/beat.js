/* Lancement d'un beat : la page commence à 0 s, maj(g) reçoit l'instant dans le speech. */
(function () {
  var A = window.Anim;
  A.beat = function (c) {
    A.ajouterScene({ fin: c.fin - c.debut + (c.queue || 0), monter: c.monter, maj: function (t) { c.maj(c.debut + t); } });
  };
})();
