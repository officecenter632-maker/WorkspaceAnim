/* Beat 1 (0,0 - 1,5 s) « Thirst comes for you first. » : gros plan, la tête retombe, la main monte à la gorge. */
(function () {
  var A = window.Anim, plan;
  A.beat({
    debut: 0, fin: 1.5,
    monter: function (monde) { plan = A.creerPlan(monde); },
    maj: function (g) {
      var k = function (pts) { return A.courbe(g, pts); };
      plan.maj(g, {
        torse: k([[0, 1], [0.45, 6], [1.5, 4]]),
        tete: k([[0, 0], [0.4, 13], [0.7, 12], [1.15, -7], [1.5, -5]]),
        /* le bras proche (devant) monte à la gorge, coude sorti ; le bras éloigné pend derrière le torse */
        bgh: k([[0, 14], [0.15, 14], [0.85, 24], [1.5, 24]]),
        bgb: k([[0, -6], [0.15, -6], [0.95, -170], [1.15, -165], [1.3, -170], [1.5, -167]]),
        bdh: k([[0, -14], [1.5, -17]]), bdb: -62,
        yeux: k([[0, 0.75], [0.4, 0.3], [0.75, 0.3], [1.15, 0.7], [1.5, 0.65]]),
        bouche: 'ouverte',
        ouverture: 0.62 + 0.28 * Math.sin(2 * Math.PI * g / 0.55),
        sourcils: k([[0, 6], [0.4, 16], [1.5, 15]])
      }, k([[0, 0.4], [0.5, 1], [1.5, 0.8]]));
      A.camera(g, k([[0, 1.05], [1.5, 1.08]]));
    }
  });
})();
