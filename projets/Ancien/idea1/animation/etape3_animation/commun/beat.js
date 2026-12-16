/* Un beat = une page. La page a son propre temps, qui commence à 0.
   Le code du beat reçoit g = l'instant dans le speech (debut + temps de la page) : les instants écrits dans la scène sont ceux de
   Liste_assets.md, la caméra et les clignements restent continus d'un beat à l'autre, et la fusion future n'aura rien à recalculer.
   queue : secondes après la fin du beat, pour la sortie de ses éléments (elles chevaucheront le beat suivant à la fusion). */
(function () {
  var A = window.Anim;
  A.commun = {};
  A.beat = function (s) {
    A.ajouterScene({
      debut: 0, fin: s.fin - s.debut + (s.queue || 0),
      monter: s.monter,
      maj: function (t) { s.maj(s.debut + t); }
    });
  };
})();
