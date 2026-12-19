/* Beat 2 : 3,8 à 9,8 s (+ 0,3 s de sortie des éléments en code).
   « Its base measures over 36 feet across, and its trunk holds about 52,500 cubic feet of wood. »  17 mots, 0,3529 s par mot.
   Placements : Liste_assets.md, « Mise en place par beat » ; gestes : pieces.json et elements_code.json (étape 2).
   Mots : « 36 » 5,21 s, « 52,500 » 8,04 s. Les temps de cette scène sont ceux du speech (la page du beat commence à 3,8 s).
   Bords du pied du tronc, mesurés sur decor_base_tronc.svg à y = 480 px : x 824 à 1480. */
(function () {
  var A = window.Anim, F = A.facile;
  var PX = 1100, PY = 480;             /* point autour duquel le décor pousse (milieu du tronc, hauteur de la cote) */
  var groupe, cote, fiche;
  A.beat({
    debut: 3.8, fin: 9.8, queue: 0.3,
    monter: function (monde, code) {
      groupe = A.el('div', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;transform-origin:' + PX + 'px ' + PY + 'px;', monde);
      var decor = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;', groupe);
      decor.src = 'decors/decor_base_tronc.svg'; decor.draggable = false;
      /* couche 1-2 : la cote est dans le groupe du décor, ses bouts restent sur les bords du tronc pendant la poussée et le glissement */
      cote = A.commun.coteHorizontale(groupe, { xG: 824, xD: 1480, y: PY, epaisseur: 0.005 * A.H, texte: 'over 36 feet', haut: Math.round(0.035 * A.H),
        t0: 5.21, d: 0.5, etiquette: { t0: 5.55, d: 0.5 }, sortie: { t0: 9.8, d: 0.3 } });
      /* couche 3 : fiche du volume (devant, stable) */
      fiche = A.commun.fiche(code, { x: 0, y: 0.09 * A.H, avant: 'Wood volume:', petit: 'about', apres: 'cubic feet', haut: Math.round(0.034 * A.H * 1.9),
        entree: { t0: 8.04, d: 0.3 }, compte: { t0: 8.04, d: 0.8, vers: 52500 }, sortie: { t0: 9.8, d: 0.3 } });
    },
    maj: function (t) {
      /* poussée lente sur tout le beat (1,10 à 1,16) ; à « 52,500 » le décor glisse vers le bas (la caméra monte le long du tronc) */
      var push = A.prog(t, 3.8, 6.0);
      var glisse = F.sortie3(A.prog(t, 8.04, 0.9));
      var S = 1.10 + 0.06 * push;
      groupe.style.transform = 'translate(0px,' + (0.035 * A.H * glisse) + 'px) scale(' + S + ')';
      A.camera(t, 1.05);
      cote.maj(t); fiche.maj(t);
    }
  });
})();
