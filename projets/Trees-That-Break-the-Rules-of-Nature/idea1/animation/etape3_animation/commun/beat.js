/* Lancement d'un beat : A.beat({ debut, fin, queue, monter(monde, code), maj(g) }).
   La page du beat commence a 0 s ; maj(g) recoit l'instant DANS LE SPEECH (debut + temps de la page).
   queue : secondes apres `fin` pour laisser la sortie des elements. */
(function () {
  var A = window.Anim;
  A.beat = function (o) {
    A.ajouterScene({
      fin: o.fin - o.debut + (o.queue || 0),
      monter: function (monde, code) { o.monter(monde, code); },
      maj: function (t) { o.maj(o.debut + t); }
    });
  };
  /* ouvrir index.html#t=SECONDES (temps de la page) : se place a cet instant, en pause */
  var d = A.demarrer;
  A.demarrer = function () {
    d();
    var m = /t=([0-9.]+)/.exec(location.hash);
    if (m) { A.pause(); A.aller(parseFloat(m[1])); }
  };
})();
