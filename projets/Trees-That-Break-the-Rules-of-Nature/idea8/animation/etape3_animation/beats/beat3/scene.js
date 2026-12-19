/* Beat 3 : 9,8 à 13,2 s (+ 0,3 s de sortie des éléments en code).
   « By volume, no other single-stem tree on Earth is bigger. »  10 mots, 0,34 s par mot.
   Placements : Liste_assets.md ; décor et arbre du beat 1 (mêmes fichiers). Les temps sont ceux du speech (la page du beat commence à 9,8 s).
   Mots : « volume » 10,14 s, « single-stem » 11,16 s, « bigger » 12,86 s. */
(function () {
  var A = window.Anim, F = A.facile, TAU = 2 * Math.PI;
  var PX = 0.62 * A.L, PY = 840, ARBRE_DX = PX - 836, ARBRE_DY = PY - 912, KT = 0.75;
  var groupe, arbre, fiche;
  A.beat({
    debut: 9.8, fin: 13.2, queue: 0.3,
    monter: function (monde, code) {
      groupe = A.el('div', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;transform-origin:' + PX + 'px ' + PY + 'px;', monde);
      var decor = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;', groupe);
      decor.src = 'decors/decor_foret_large.svg'; decor.draggable = false;
      arbre = A.el('img', 'position:absolute;left:' + ARBRE_DX + 'px;top:' + ARBRE_DY + 'px;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;transform-origin:' + PX + 'px ' + PY + 'px;', groupe);
      arbre.src = 'assets/arbre_sherman/arbre_sherman.svg'; arbre.draggable = false;
      fiche = A.commun.ficheRecord(code, { x: 0, y: 0.09 * A.H, haut: Math.round(0.036 * A.H),
        ligne1: ['Largest ', 'single-stem', ' tree on Earth'], ligne2: 'by volume',
        entree: { t0: 10.14, d: 0.3 }, ecrit: { t0: 10.3, d: 1.2 }, ecrit2: { t0: 11.5, d: 0.5 }, souligne: { t0: 11.16, d: 0.45 }, tampon: { t0: 12.86, d: 0.35 },
        sortie: { t0: 13.2, d: 0.3 } });
    },
    maj: function (t) {
      /* le plan s'élargit : on part du cadrage de fin du beat 1 (échelle 1,2) et on recule jusqu'à 1,08 ; l'arbre grandit de 3 % */
      var w = F.sortie3(A.prog(t, 9.8, 3.4));
      var Sg = 1.2 - 0.12 * w, dY = (-12 + 0.06 * A.H) - 14 * w;
      groupe.style.transform = 'translate(0px,' + dY + 'px) scale(' + Sg + ')';
      var rot = 0.7 * Math.sin(TAU * t / 4.4);
      arbre.style.transform = 'rotate(' + rot + 'deg) scale(' + (KT * (1 + 0.03 * w)) + ')';
      A.camera(t, 1.05);
      fiche.maj(t);
    }
  });
})();
