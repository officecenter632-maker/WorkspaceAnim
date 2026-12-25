/* Lancement d'un beat : la page commence à 0 s, la scène reçoit l'instant du speech. */
window.Anim.beat = function (o) {
  var A = window.Anim, maj;
  A.ajouterScene({
    fin: o.fin - o.debut + (o.queue || 0),
    monter: function (monde, code) { maj = o.monter(monde, code); },
    maj: function (t) { maj(o.debut + t); }
  });
};
