/* Beat 2 : 4,5 à 6,6 s.
   « but they win on sheer mass. »
   Même plan que le beat 1, sans coupe (transition_beat_1_2) : l'état de fin du beat 1 est recréé ici (redwood tenu à 104 %, étiquettes en place).
   Instants des mots : début du beat + rang du mot x 0,35 s (6 mots) : win 5,20 s, sheer 5,90 s, mass 6,25 s. */
(function () {
  var A = window.Anim, F = A.facile, TAU = 2 * Math.PI;
  var sequoia, redwood, etSeq, etRed, decorImg;
  A.beat({
    debut: 4.5, fin: 6.6, queue: 0,
    monter: function (monde, code) {
      decorImg = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;', monde);
      decorImg.src = 'decors/decor_sierra.svg'; decorImg.draggable = false; decorImg.alt = '';
      redwood = A.commun.arbre(monde, { src: 'assets/redwood_cotier/redwood_cotier.svg', ancre: { x: 836, y: 916 }, hauteurSource: 892,
        place: { x: 0.76, y: 0.93, h: 0.78 }, balancement: { deg: 0.8, periode: 3.9, phase: 1.0 }, respiration: 0 });
      sequoia = A.commun.arbre(monde, { src: 'assets/sequoia_geant/sequoia_geant.svg', ancre: { x: 838, y: 893 }, hauteurSource: 855,
        place: { x: 0.48, y: 0.95, h: 0.64 }, balancement: { deg: 1, periode: 5.2, phase: 0 }, respiration: 0.005 });
      etSeq = A.commun.etiquette(monde, { texte: 'Giant sequoia', x: 0.48, y: 0.238, w: 0.20, h: 0.065, police: 0.034, t0: 0.35, phase: 0 });
      etRed = A.commun.etiquette(monde, { texte: 'Redwood', x: 0.76, y: 0.088, w: 0.16, h: 0.065, police: 0.034, t0: 4.15, phase: 1.7 });
    },
    maj: function (t) {
      /* caméra : même fonction que le beat 1, la poussée lente continue (107 % -> 109 %) */
      A.camera(t, 1.07 + 0.02 * A.clamp((t - 4.5) / 2.1, 0, 1));
      decorImg.style.transform = 'translateX(' + (-0.005 * A.L * (0.5 - 0.5 * Math.cos(TAU * t / 9))) + 'px)';
      /* « win » (5,20 s) : le séquoia grossit de 100 % à 115 % autour de son pied ; « mass » (6,25 s) : rebond jusqu'à 118 % puis retour à 115 % */
      var g = 1 + 0.15 * F.sortie3(A.prog(t, 5.20, 0.65)) + 0.03 * Math.sin(Math.PI * A.prog(t, 6.25, 0.35));
      sequoia.maj(t, { rot: 0, sx: g, sy: g });
      /* « sheer » (5,90 s) : le redwood rétrécit à 96 % de sa taille du moment (104 % tenu depuis « height ») et glisse de 3 % de L vers la droite */
      var r = F.sortie3(A.prog(t, 5.90, 0.4)), f = 1 - 0.04 * r;
      redwood.maj(t, { sx: f, sy: 1.04 * f, dx: 0.03 * A.L * r });
      /* étiquettes attachées à leur arbre : « Giant sequoia » monte avec le sommet (même écart), « Redwood » descend de 3 % de H et glisse de 3 % de L */
      etSeq.maj(t, -(g - 1) * 0.64 * A.H, 0);
      etRed.maj(t, 0.03 * A.H * r, 0.03 * A.L * r);
    }
  });
})();
