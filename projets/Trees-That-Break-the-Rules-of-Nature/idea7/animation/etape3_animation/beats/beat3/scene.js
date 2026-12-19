/* Beat 3 : 6,6 à 11,1 s.
   « The heavyweight champion is General Sherman, with roughly 52,500 cubic feet of wood. »
   Coupe franche recadrée (transition_beat_2_3) : décor et séquoia zooment en bloc à 1,18 autour du point (50 % L, 95 % H), décalés de 5 % de L vers la droite ;
   le redwood et les deux étiquettes sont retirés. Le séquoia représente General Sherman (décision D1).
   Instants des mots : début du beat + rang du mot x 0,346 s (13 mots) : heavyweight 6,95 s, General 7,98 s, Sherman 8,33 s, roughly 9,02 s, 52,500 9,37 s, feet 10,06 s, wood 10,75 s. */
(function () {
  var A = window.Anim, F = A.facile, TAU = 2 * Math.PI;
  var sequoia, decorImg, rec, carteNom, carteVol;
  A.beat({
    debut: 6.6, fin: 11.1, queue: 0.5,
    monter: function (monde, code) {
      /* « rec » : le recadrage, un seul groupe pour le décor et l'arbre (ils zooment ensemble) */
      rec = A.el('div', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;transform-origin:' + (A.L / 2) + 'px ' + (0.95 * A.H) + 'px;', monde);
      decorImg = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;', rec);
      decorImg.src = 'decors/decor_sierra.svg'; decorImg.draggable = false; decorImg.alt = '';
      sequoia = A.commun.arbre(rec, { src: 'assets/sequoia_geant/sequoia_geant.svg', ancre: { x: 838, y: 893 }, hauteurSource: 855,
        place: { x: 0.48, y: 0.95, h: 0.64 }, balancement: { deg: 1, periode: 5.2, phase: 0 }, respiration: 0.005 });
      carteNom = A.commun.carte(code, { titre: 'Tree:', valeur: 'General Sherman', x: 0, y: 0.07, w: 0.27, h: 0.10, t0: 7.98, phase: 0 });
      carteVol = A.commun.carte(code, { titre: 'Wood volume:', suffixe: 'cubic feet', x: 0, y: 0.19, w: 0.27, h: 0.11, t0: 9.02, phase: 0.8,
        compte: { t0: 9.37, t1: 10.06, vers: 52500 } });
    },
    maj: function (t) {
      /* caméra : oscillation continue du film, poussée lente qui continue (109 % -> 111 %) */
      A.camera(t, 1.09 + 0.02 * A.clamp((t - 6.6) / 4.5, 0, 1));
      /* coupe franche à 6,6 s : échelle 1,18 autour du pied de l'arbre, décalage de 5 % de L vers la droite, tenu jusqu'à la fin */
      var k = t >= 6.6 ? 1.18 : 1;
      rec.style.transform = 'translate(' + (t >= 6.6 ? 0.05 * A.L : 0) + 'px,0px) scale(' + k + ')';
      decorImg.style.transform = 'translateX(' + (-0.005 * A.L * (0.5 - 0.5 * Math.cos(TAU * t / 9))) + 'px)';
      /* le séquoia reste à 115 % (tenu depuis « mass ») ;
         « heavyweight » (6,95 s) : s'écrase de 2 % en hauteur en s'élargissant de 2 %, petit rebond, retour à la taille ;
         « wood » (10,75 s) : la couronne balance de 3° vers la gauche de l'image puis de 3° vers la droite, puis reprend le balancement lent */
      var pc = A.prog(t, 6.95, 0.5), choc = Math.sin(TAU * pc) * (1 - pc);
      var pw = A.prog(t, 10.75, 0.75), balance = -3 * Math.sin(TAU * pw) * Math.sin(Math.PI * pw) * 1.3;
      sequoia.maj(t, { rot: balance, sx: 1.15 * (1 + 0.02 * choc), sy: 1.15 * (1 - 0.02 * choc) });
      /* cartes : pulse sur « Sherman » (8,33 s) et sur « wood » (10,75 s) */
      carteNom.maj(t, { t0: 8.33, d: 0.4, k: 0.06 });
      carteVol.maj(t, { t0: 10.75, d: 0.45, k: 0.06 });
    }
  });
})();
