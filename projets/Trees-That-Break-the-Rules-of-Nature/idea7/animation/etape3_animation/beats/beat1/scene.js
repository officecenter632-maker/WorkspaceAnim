/* Beat 1 : 0,0 à 4,5 s.
   « Giant sequoias of the high Sierra Nevada lose the height contest to redwoods, »
   Placements : Liste_assets.md, « Mise en place par beat » ; gestes : pieces.json et elements_code.json (étape 2).
   Instants des mots : début du beat + rang du mot x 0,346 s (13 mots) : sequoias 0,35 s, height 3,12 s, redwoods 4,15 s. */
(function () {
  var A = window.Anim, F = A.facile, TAU = 2 * Math.PI;
  var decor, sequoia, redwood, etSeq, etRed, decorImg;
  /* mesures sur les images générées : séquoia = pied (838, 893), hauteur 855 ; redwood = pied (836, 916), hauteur 892 */
  A.beat({
    debut: 0, fin: 4.5, queue: 0,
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
      /* caméra : oscillation continue + poussée lente 105 % -> 107 % */
      A.camera(t, 1.05 + 0.02 * A.clamp(t / 4.5, 0, 1));
      /* vie du décor : dérive de 0,5 % de la largeur, en boucle */
      decorImg.style.transform = 'translateX(' + (-0.005 * A.L * (0.5 - 0.5 * Math.cos(TAU * t / 9))) + 'px)';
      /* « sequoias » (0,35 s) : le séquoia s'incline de 2° vers la droite de l'image puis revient */
      var salut = 2 * Math.sin(Math.PI * A.prog(t, 0.35, 0.9));
      sequoia.maj(t, { rot: salut });
      /* « height » (3,12 s) : le redwood s'étire de 100 % à 104 % en hauteur, largeur inchangée, et tient */
      redwood.maj(t, { sy: 1 + 0.04 * F.sortie3(A.prog(t, 3.12, 0.5)) });
      etSeq.maj(t, 0); etRed.maj(t, 0);
    }
  });
})();
