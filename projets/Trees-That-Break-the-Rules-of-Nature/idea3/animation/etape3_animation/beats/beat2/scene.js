/* Beat 2 : 3,0 à 7,8 s. « The Statue of Liberty, pedestal and torch included, tops out at only 305 feet. »
   Placements : Liste_assets.md (Mise en place, beat 2) ; gestes : pieces.json et elements_code.json (étape 2).
   Instants : « Statue » 3,34 s, « tops » 5,74 s, « 305 » 7,11 s. Coupe franche à 3,0 s (la page du beat commence au plan 2). */
(function () {
  var A = window.Anim, F = A.facile;
  var bloc, arbre, statue, niveau, cote;
  /* arbre_hyperion : image 1672 x 941, base à x 837, y 929, hauteur 920 px, cime à x 831.
     Cible : base à x 68 %, y 92 %, hauteur 80 % de l'écran. */
  var T_BX = 837, T_BY = 929, T_K = 0.80 * A.H / 920;
  var T_CX = 0.68 * A.L, T_CY = 0.92 * A.H;
  /* statue_liberte : image 1672 x 941, mesurée à x 693-978, y 23-917 (894 px, du bas du piédestal à la flamme ; flamme à x 742).
     Hauteur 64 % de l'écran (305 / 380 x 80 %), base à x 32 %, y 92 %. */
  var S_BX = 835.5, S_BY = 917, S_K = 0.64 * A.H / 894;
  var S_CX = 0.32 * A.L, S_CY = 0.92 * A.H;
  var cimeY = T_CY - 0.80 * A.H;                       /* 12 % : niveau de la cime */
  var cimeX = T_CX + (831 - T_BX) * T_K;
  var statueHaut = S_CY - 0.64 * A.H;                  /* 28 % */
  var flammeX = S_CX + (742 - S_BX) * S_K;
  var gaucheStatueX = S_CX + (693 - S_BX) * S_K;
  A.beat({
    debut: 3.0, fin: 7.8, queue: 0,
    monter: function (monde, code) {
      /* décor, arbre, statue, trait et cote dérivent ensemble : un seul bloc */
      bloc = A.el('div', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;', monde);
      var decor = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;', bloc);
      decor.src = 'decors/decor_clairiere.svg'; decor.draggable = false;
      arbre = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;transform-origin:' + T_BX + 'px ' + T_BY + 'px;', bloc);
      arbre.src = 'assets/arbre_hyperion/arbre_hyperion.svg'; arbre.draggable = false;
      statue = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;transform-origin:' + S_BX + 'px ' + S_BY + 'px;opacity:0;', bloc);
      statue.src = 'assets/statue_liberte/statue_liberte.svg'; statue.draggable = false;
      /* trait de niveau : de la cime vers la gauche, jusqu'à x 14 % */
      niveau = A.creerNiveau(bloc, { x1: cimeX, x2: 0.14 * A.L, y: cimeY, t0: 5.74, d: 0.9 });
      /* cote de la statue : x 16 %, de y 28 % à y 92 % ; traits d'appel jusqu'à la flamme et au bord du piédestal */
      cote = A.creerCote(bloc, { x: 0.16 * A.L, yBas: S_CY, yHaut: statueHaut, appelBas: { x: gaucheStatueX - 10 }, appelHaut: { x: flammeX - 14 },
        texte: '305 feet', t0: 7.11, d: 0.45, texteT0: 7.5, texteD: 0.25 });
    },
    maj: function (t) {
      A.camera(t, 1.05);
      /* même dérive que le beat 1 : 1 % de la largeur sur les beats 1 et 2 (7,8 s), sans saut à la coupe */
      bloc.style.transform = 'translateX(' + (-0.01 * A.L * A.clamp(t / 7.8, 0, 1)) + 'px)';
      /* arbre à 100 % de sa taille, balancement de la cime de ±0,6° autour de la base */
      var vent = 0.6 * Math.sin(2 * Math.PI * t / 4.3);
      arbre.style.transform = 'translate(' + (T_CX - T_BX) + 'px,' + (T_CY - T_BY) + 'px) rotate(' + vent + 'deg) scale(' + T_K + ')';
      /* statue : monte d'un bloc depuis sous le bord bas au mot « Statue », petit rebond, puis gonflement continu 1,00 -> 1,02 */
      var e = F.rebond(A.prog(t, 3.34, 0.9)), decal = (A.H - statueHaut + 30) * (1 - e);
      var vie = t > 4.24 ? 1 + 0.01 * (1 + Math.sin(2 * Math.PI * (t - 4.24) / 4.0 - Math.PI / 2)) : 1;
      statue.style.opacity = t >= 3.34 ? 1 : 0;
      statue.style.transform = 'translate(' + (S_CX - S_BX) + 'px,' + (S_CY - S_BY + decal) + 'px) scale(' + (S_K * vie) + ')';
      niveau.maj(t); cote.maj(t);
    }
  });
})();
