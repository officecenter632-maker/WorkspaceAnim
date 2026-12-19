/* Beat 1 : 0,0 à 4,1 s (+ 0,5 s de transition vers le beat 2). « In 2006, two naturalists trekked through a secluded valley of Redwood National Park »
   Placements : Liste_assets.md (Mise en place, beat 1) ; gestes : pieces.json et elements_code.json (étape 2).
   Instants (0,3154 s par mot) : « 2006 » 0,32 s, « naturalists » 0,95 s, « trekked » 1,26 s, « Redwood » 3,15 s, « Park » 3,78 s. */
(function () {
  var A = window.Anim, F = A.facile;
  var bloc, n1, n2, c1, c2, calendrier, bandeau;
  /* Hauteur et pieds dans l'image assemblée (mesurés sur les pièces montées) : naturaliste_1 pieds (794, 770), haut -207 ; naturaliste_2 pieds (605, 810), haut -136. */
  var T_TRANS = 4.10, D_TRANS = 0.5;
  A.beat({
    debut: 0, fin: 4.1, queue: D_TRANS,
    monter: function (monde, code) {
      bloc = A.el('div', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;', monde);
      var decor = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;', bloc);
      decor.src = 'decors/decor_foret_dense.svg'; decor.draggable = false; decor.alt = '';
      /* naturaliste_2 derrière (suit, plus petit), naturaliste_1 devant (mène le duo) */
      var PL = 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;';
      c2 = A.el('div', PL, bloc); c1 = A.el('div', PL, bloc);
      n2 = A.creerNaturaliste(c2, { asset: 'naturaliste_2', ancre: { x: 605, y: 810 }, hauteurSource: 946,
        place: { x: 0.36, y: 0.88, h: 0.58 }, phase: 2.1, clignement: { periode: 3.4, phase: 1.7 } });
      n1 = A.creerNaturaliste(c1, { asset: 'naturaliste_1', ancre: { x: 794, y: 770 }, hauteurSource: 977,
        place: { x: 0.52, y: 0.90, h: 0.62 }, phase: 0, clignement: { periode: 3.0, phase: 0.4 } });
      /* couche code : calendrier (x 9 %, y 12 %, hauteur 15 %) puis bandeau (x 55 %, y 8 %, hauteur 7 %) */
      calendrier = A.creerCalendrier(code, { cx: 0.09 * A.L, cy: 0.12 * A.H, h: 0.15 * A.H, texte: '2006',
        t0: 0.32, d: 0.7, sortie: { t0: T_TRANS, d: D_TRANS } });
      bandeau = A.creerCarton(code, { cx: 0.55 * A.L, cy: 0.08 * A.H, fond: '#FCFCF7', rayon: 20, pad: '8px 30px',
        lignes: [{ texte: 'Redwood National Park', taille: 44, couleur: '#14141C', t0: 3.15, d: 0.63 }],
        entree: { t0: 3.15, d: 0.5, de: 'haut' }, sortie: { t0: T_TRANS, d: D_TRANS, vers: 'bas' } });
    },
    maj: function (t) {
      /* poussée lente : 105 % -> 108 % sur le beat (la caméra oscille en plus, sans saut) */
      A.camera(t, 1.05 + 0.03 * A.clamp(t / 4.1, 0, 1));
      A.transitionVerticale(bloc, t, T_TRANS, D_TRANS, 'sortie');
      /* marche vers la droite : les deux naturalistes avancent d'environ 9 % de la largeur sur le beat ; ils marchent déjà à l'ouverture */
      var av = A.clamp(t / 4.1, 0, 1);
      c1.style.transform = 'translateX(' + (0.09 * A.L * (av - 0.5)) + 'px)';
      c2.style.transform = 'translateX(' + (0.09 * A.L * (av - 0.5)) + 'px)';
      /* « trekked » (1,26 s) : la marche s'affirme (amplitude 0,75 -> 1) ; « Redwood » (3,15 s) : la tête de naturaliste_2 se lève un peu et sa bouche s'ouvre */
      var marche = 0.75 + 0.25 * A.clamp((t - 1.26) / 0.4, 0, 1);
      n1.maj(t, { marche: marche, tete: -2 * A.clamp((t - 3.15) / 0.4, 0, 1) });
      n2.maj(t, { marche: marche, tete: A.geste(t, 3.0, 0.4, 0, -10), bouche: t >= 3.15 && t < 3.8 ? 1 : 0 });
      calendrier.maj(t); bandeau.maj(t);
    }
  });
})();
