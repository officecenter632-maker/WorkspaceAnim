/* Beat 1 (0 à 2,8 s) : départ par temps calme, lancer de ligne sur « fishing » (2,49 s). */
(function () {
  var A = window.Anim, D = window.DONNEES;
  var PLEIN = 'position:absolute;left:0;top:0;width:1672px;height:941px;';
  var ciel, phare, mer, bateau, devant, pecheur;
  function img(p, src, css) { var i = A.el('img', PLEIN + (css || ''), p); i.src = src; i.alt = ''; return i; }
  /* place le point (cx, cy) de l'image au point (x, y) de l'écran */
  function pose(p, src, cx, cy, x, y, s) { return img(p, src, 'transform-origin:' + cx + 'px ' + cy + 'px;transform:translate(' + (x - cx) + 'px,' + (y - cy) + 'px) scale(' + s + ');'); }
  /* interpolation douce entre instants [t, valeur] */
  function cle(g, k) {
    if (g <= k[0][0]) return k[0][1];
    for (var i = 1; i < k.length; i++) if (g <= k[i][0]) {
      var u = (g - k[i - 1][0]) / (k[i][0] - k[i - 1][0]); u = u * u * (3 - 2 * u);
      return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * u;
    }
    return k[k.length - 1][1];
  }
  A.beat({ debut: 0, fin: 2.8,
    monter: function (monde) {
      ciel = img(monde, D.index.decor_ciel_calme.pieces.decor_ciel_calme);
      phare = pose(monde, D.index.cote_phare.pieces.cote_phare, 1054, 278, 1338, 405, 0.657);
      mer = img(monde, D.index.mer_calme.pieces.mer_calme);
      bateau = A.el('div', PLEIN + 'transform-origin:752px 750px;', monde);
      pecheur = A.pecheur(bateau, { x: 930, y: 750, h: 400 });
      pose(bateau, D.index.barque.pieces.barque, 833, 510, 752, 720, 0.62);
      pose(bateau, D.index.objets.pieces.moteur, 420, 300, 1240, 672, 0.3);
      devant = img(monde, D.index.mer_calme.pieces.mer_calme);
    },
    maj: function (g) {
      var w = 2 * Math.PI * g;
      ciel.style.transform = 'translate(' + (-6 * g) + 'px,0) scale(1.03)';
      mer.style.transform = 'translate(' + (7 * Math.sin(w / 3.4)) + 'px,' + (4 * Math.sin(w / 2.6)) + 'px) scale(1.03)';
      devant.style.transform = 'translate(' + (-9 * Math.sin(w / 3)) + 'px,' + (140 + 4 * Math.sin(w / 2.2)) + 'px) scale(1.04)';
      /* la barque glisse depuis la gauche puis tangue */
      var x = cle(g, [[0, -260], [1.5, 0]]);
      bateau.style.transform = 'translate(' + x + 'px,' + (6 * Math.sin(w / 2.4)) + 'px) rotate(' + (1.2 * Math.sin(w / 3.1)) + 'deg)';
      pecheur.maj(g, {
        epaule: cle(g, [[0, -20], [1.9, -20], [2.3, -65], [2.49, -70], [2.7, -45]]),
        coude: cle(g, [[0, -35], [1.9, -35], [2.3, -95], [2.49, -80], [2.7, -20]]),
        canne: cle(g, [[0, 0], [1.9, 0], [2.3, -15], [2.49, 20], [2.7, 75]]),
        bouche: g >= 2.29 ? 'sourire' : 'neutre'
      });
      A.camera(g, 1.05 + 0.02 * g / 2.8);
    }
  });
})();
