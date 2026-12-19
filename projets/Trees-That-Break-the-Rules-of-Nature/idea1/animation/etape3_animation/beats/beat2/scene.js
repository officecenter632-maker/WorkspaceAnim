/* Beat 2 (1,8 a 4,8 s) : « The coast redwoods growing there often tower beyond 300 feet. »
   Foret de sequoias ; « tower » (3,6 s) : le tronc s'etire, la cime le suit, les deux nappes du fond s'ecartent ;
   « beyond » (3,9 s) : la cime se balance de 1,2 deg et la camera se resserre sur elle ;
   « 300 » (4,2 s) : la regle se remplit de bas en haut ; « feet » (4,5 s) : le trait pointille se dessine et la carte « 300 feet » jaillit. */
(function () {
  var A = window.Anim, F = A.facile, S = A.S, D = window.DONNEES, TAU = 2 * Math.PI, L = A.L, H = A.H;
  var PN = D.pivots.nappes_brume, PS = D.pivots.sequoia_geant, MC = D.montage.sequoia_geant.cime;
  var DEBUT = 1.8, FIN = 4.8;
  var ECH = 1.2;
  /* nappes : y en % ; les deux du fond s'ecartent a 3,6 s, celle de devant reste en bas */
  var NAPPES = [
    { id: 'nappe_1', y: 0.40, ecart: -520 },
    { id: 'nappe_2', y: 0.55, ecart: 520 },
    { id: 'nappe_3', y: 0.80, ecart: 0 }
  ];
  /* arbre : pied a (62 %, 88 %) ; hauteur du tronc 38 % au debut, 61 % a pleine hauteur ; cime = 21 % de l'ecran, posee sur le haut du tronc */
  var PIED_X = 0.62 * L, PIED_Y = 0.88 * H;
  var HAUT_NATIF = 780;                              /* hauteur du tronc dans l'image (de y 80 a y 862) */
  var SX = 1.8, SY0 = (0.38 * H) / HAUT_NATIF, SYF = 0.683; /* tronc large (~13 % de l'ecran a la base) pour lire un geant ; etirement vertical : seul sy change */
  var CIME = 0.414;
  var JX = PS.cime.x + MC.dx, JY = PS.cime.y + MC.dy;     /* jonction cime / tronc dans l'image d'origine (532, 90) */
  /* regle : x 9 %, du sol (88 %) a 300 pieds (16 %) */
  var RX = 0.09 * L, RBAS = 0.88 * H, RHAUT = 0.16 * H, RLONG = RBAS - RHAUT;
  var els = {}, tronc, cime, regle, remplissage, graduations = [], trait, carte;

  A.beat({
    debut: DEBUT, fin: FIN, queue: 0.7,
    monter: function (monde, code) {
      S.img('decors/decor_foret_sequoias.svg', monde);
      ['nappe_1', 'nappe_2'].forEach(function (id) { els[id] = S.img('assets/nappes_brume/' + id + '.svg', monde); S.origine(els[id], PN[id]); });
      tronc = S.img('assets/sequoia_geant/tronc.svg', monde); S.origine(tronc, PS.tronc);
      cime = S.img('assets/sequoia_geant/cime.svg', monde); S.origine(cime, PS.cime);
      els.nappe_3 = S.img('assets/nappes_brume/nappe_3.svg', monde); S.origine(els.nappe_3, PN.nappe_3);

      /* regle graduee (6 graduations, une tous les 50 pieds, sans chiffres) */
      regle = A.el('div', 'position:absolute;left:' + (RX - 9) + 'px;top:' + RHAUT + 'px;width:18px;height:' + RLONG + 'px;box-sizing:border-box;border-radius:9px;background:rgba(251,254,252,.28);border:2px solid #FBFEFC;opacity:0;box-shadow:0 0 6px rgba(0,0,0,.35);', code);
      remplissage = A.el('div', 'position:absolute;left:0;bottom:0;width:100%;height:0;border-radius:7px;background:#9BB21B;', regle);
      for (var k = 1; k <= 6; k++) {
        var y = RBAS - k * RLONG / 6;
        graduations.push(A.el('div', 'position:absolute;left:' + (RX - 20) + 'px;top:' + (y - 2) + 'px;width:40px;height:4px;border-radius:2px;background:#FBFEFC;box-shadow:0 0 0 1px rgba(39,48,27,.55);opacity:0;', code));
      }
      /* trait pointille a y 16 %, de la regle au bord droit */
      trait = A.el('div', 'position:absolute;left:' + RX + 'px;top:' + (RHAUT - 2) + 'px;width:' + (0.95 * L - RX) + 'px;height:5px;background:repeating-linear-gradient(90deg,#FBFEFC 0 16px,transparent 16px 30px);filter:drop-shadow(0 0 2px rgba(0,0,0,.6));clip-path:inset(0 100% 0 0);', code);
      /* carte « 300 feet » : bord bas gauche a (14 %, 15 %), au-dessus du trait */
      carte = S.carte(code, { texte: '300 feet', taille: 46 });
      carte.cadre.style.left = (0.14 * L) + 'px'; carte.cadre.style.bottom = (H - 0.15 * H) + 'px';
      carte.cadre.style.transformOrigin = 'left bottom';
      carte.live.textContent = carte.texte;
    },
    maj: function (g) {
      /* nappes */
      var ec = F.sortie3(A.prog(g, 3.6, 0.9));
      NAPPES.forEach(function (n, i) {
        var x = n.ecart * ec + 8 * Math.sin(TAU * g / (5.2 + i * 0.9) + i * 1.7);
        els[n.id].style.transform = 'translate(' + x + 'px,' + (n.y * H - PN[n.id].y) + 'px) scale(' + ECH + ')';
      });
      /* tronc : s'etire de 38 % a 61 % de l'ecran, pied ancre au sol */
      var sy = SY0 + (SYF - SY0) * F.sortie3(A.prog(g, 3.6, 0.9));
      var resp = 1 + 0.003 * Math.sin(TAU * g / 3.6);
      tronc.style.transform = 'translate(' + (PIED_X - PS.tronc.x) + 'px,' + (PIED_Y - PS.tronc.y) + 'px) scale(' + (SX * resp) + ',' + sy + ')';
      /* cime : suit le haut du tronc ; balancement 0,6 deg puis 1,2 deg a « beyond » (3,9 s) */
      var jx = PIED_X, jy = PIED_Y - (PS.tronc.y - JY) * sy;
      var amp = 0.6 + 0.6 * F.sortie3(A.prog(g, 3.9, 0.3));
      var rot = amp * Math.sin(TAU * g / 3.4);
      cime.style.transform = 'translate(' + (jx - PS.cime.x) + 'px,' + (jy - PS.cime.y) + 'px) rotate(' + rot + 'deg) scale(' + (CIME * 1.5) + ',' + (CIME * 1.15) + ')';

      /* regle : se remplit de bas en haut a « 300 » (4,2 s), atteint le haut a « feet » (4,5 s) */
      var rem = F.sortie3(A.prog(g, 4.2, 0.3));
      var vu = g >= 4.2;
      regle.style.opacity = vu ? 0.85 + 0.15 * Math.sin(TAU * g / 2.4) * 0.5 + 0.075 : 0;
      remplissage.style.height = (100 * rem) + '%';
      graduations.forEach(function (e, i) {
        e.style.opacity = rem >= (i + 1) / 6 - 0.01 && vu ? 1 : 0;
      });
      /* trait pointille : se dessine de gauche a droite a « feet » */
      trait.style.clipPath = 'inset(0 ' + (100 - 100 * F.sortie3(A.prog(g, 4.5, 0.3))) + '% 0 0)';
      /* carte « 300 feet » : echelle 0 -> 1,08 -> 1 avec rebond, puis flotte de 3 px */
      var e = A.prog(g, 4.5, 0.35), sc = e <= 0 ? 0 : (e < 0.6 ? 1.08 * F.sortie3(e / 0.6) : 1.08 - 0.08 * F.sortie3((e - 0.6) / 0.4));
      var fl = g > 4.85 ? 3 * Math.sin(TAU * g / 3.2) : 0;
      carte.cadre.style.opacity = g >= 4.5 ? 1 : 0;
      carte.cadre.style.transform = 'translateY(' + fl + 'px) scale(' + sc + ')';

      /* camera : legere poussee, puis resserree sur la cime a « beyond » */
      A.camera(g, 1.05 + 0.01 * A.prog(g, DEBUT, 2.1) + 0.035 * F.sortie3(A.prog(g, 3.9, 0.9)));
    }
  });
})();
