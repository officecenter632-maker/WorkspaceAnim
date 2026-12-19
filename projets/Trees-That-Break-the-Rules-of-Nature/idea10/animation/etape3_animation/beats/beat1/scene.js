/* Beat 1 : 0,0 à 4,45 s. « Sequoias are made for fire. Their bark can be more than a foot thick, »
   Placements : Liste_assets.md (« Mise en place par beat »), gestes : pieces.json et elements_code.json (étape 2).
   Instants des mots : début du beat + rang du mot x 0,318 s (fire 1,27 ; bark 1,91 ; more than a foot 2,86 ; thick 4,13).
   Mesures sur l'image générée de decor_ecorce : disque centré (836 ; 444), bord extérieur x = 406, bois à x = 536. */
(function () {
  var A = window.Anim, F = A.facile, TAU = 2 * Math.PI;
  var T_FIRE = 1.27, T_BARK = 1.91, T_MORE = 2.86, T_THICK = 4.13;
  var CX = 836, CY = 444, X_EXT = 406, X_BOIS = 536;
  var grpForet, grpEcorce, flForet = [], flEcorce = [], acc, carte, ligne1, ligne2, tige, pointeG, pointeD;
  var TXT1 = 'MORE THAN', TXT2 = 'A FOOT';

  function img(parent, src) {
    var e = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;', parent);
    e.src = src; e.draggable = false; return e;
  }

  A.beat({
    debut: 0, fin: 4.45, queue: 0,
    monter: function (monde, code) {
      var L = A.L, H = A.H;
      /* couche 0 + 1 : décor forêt et ses 4 flammes, groupés pour zoomer en bloc */
      grpForet = A.el('div', 'position:absolute;left:0;top:0;width:' + L + 'px;height:' + H + 'px;transform-origin:830px 560px;', monde);
      img(grpForet, 'decors/decor_foret.svg');
      [['flamme_grande', .14, .30, false, 0.0], ['flamme_moyenne', .38, .22, false, 1.9], ['flamme_fine', .60, .30, false, 3.7], ['flamme_grande', .84, .28, true, 5.1]]
        .forEach(function (f) {
          flForet.push(A.commun.flamme(grpForet, { nom: f[0], x: f[1] * L, base: 0.77 * H, h: f[2] * H, inv: f[3], phase: f[4] }));
        });
      /* décor écorce, petite rangée de flammes au bord bas, accolade (suit la caméra avec le décor) */
      grpEcorce = A.el('div', 'position:absolute;left:0;top:0;width:' + L + 'px;height:' + H + 'px;', monde);
      img(grpEcorce, 'decors/decor_ecorce.svg');
      flEcorce.push(A.commun.flamme(grpEcorce, { nom: 'flamme_moyenne', x: .18 * L, base: H, h: .20 * H, inv: false, phase: 0.8, t0: T_BARK }));
      flEcorce.push(A.commun.flamme(grpEcorce, { nom: 'flamme_grande', x: .82 * L, base: H, h: .22 * H, inv: true, phase: 2.6, t0: T_BARK }));
      acc = A.el('div', 'position:absolute;left:0;top:0;width:' + L + 'px;height:' + H + 'px;pointer-events:none;', grpEcorce);
      acc.innerHTML = '<svg width="' + L + '" height="' + H + '" viewBox="0 0 ' + L + ' ' + H + '" style="position:absolute;left:0;top:0">' +
        '<line id="acc_trait" x1="' + X_EXT + '" y1="' + CY + '" x2="' + X_EXT + '" y2="' + CY + '" stroke="#E41205" stroke-linecap="butt"/>' +
        '<polygon id="acc_g" fill="#E41205"/><polygon id="acc_d" fill="#E41205"/></svg>';
      tige = acc.querySelector('#acc_trait'); pointeG = acc.querySelector('#acc_g'); pointeD = acc.querySelector('#acc_d');

      /* couche 5 : étiquette (calque code, stable) */
      var cx = 0.04 * L, cy = 0.22 * H, cw = 0.20 * L, ch = 0.15 * H;
      carte = A.el('div', 'position:absolute;left:' + cx + 'px;top:' + cy + 'px;width:' + cw + 'px;height:' + ch + 'px;box-sizing:border-box;background:#FAFDF8;border:2px solid #C9CCC6;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#242624;font-family:Inter,"Segoe UI","Helvetica Neue",Arial,sans-serif;font-weight:800;letter-spacing:1px;text-align:center;opacity:0;box-shadow:0 8px 22px rgba(0,0,0,.25);', code);
      carte._x = cx; carte._w = cw;
      ligne1 = A.el('div', 'font-size:' + (0.04 * H) + 'px;line-height:' + (0.05 * H) + 'px;white-space:pre;', carte);
      ligne2 = A.el('div', 'font-size:' + (0.04 * H) + 'px;line-height:' + (0.05 * H) + 'px;white-space:pre;', carte);
    },
    maj: function (t) {
      var coupe = t >= T_BARK;
      /* caméra : oscillation continue (fonction de t) sur le groupe décor, base 105 % */
      A.camera(t, 1.05 + 0.02 * A.clamp(t / 4.45, 0, 1));

      /* forêt : dérive très lente, puis poussée vers le tronc central de 1,27 s jusqu'à la coupe (100 % -> environ 220 %) */
      var p = A.prog(t, T_FIRE, T_BARK - T_FIRE);
      var zoom = 1 + 0.03 * A.prog(t, 0, T_FIRE) + 1.17 * p * p;
      grpForet.style.display = coupe ? 'none' : 'block';
      grpForet.style.transform = 'scale(' + zoom + ')';
      /* « fire » : les flammes grandissent de 15 % puis retombent avec un rebond */
      var u = A.prog(t, T_FIRE, 0.6), gonfle = 1 + 0.15 * Math.sin(Math.PI * u) * (1 - 0.25 * u);
      flForet.forEach(function (f) { f.maj(t, gonfle); });

      /* écorce : coupe franche à « bark » ; petite rangée de flammes qui lèchent le bas, montée rapide */
      grpEcorce.style.display = coupe ? 'block' : 'none';
      flEcorce.forEach(function (f) { f.maj(t, 1, F.sortie3(A.prog(t, T_BARK, 0.25))); });

      /* accolade : se dessine du bord extérieur vers le bois à « more than a foot », s'épaissit à « thick », pointes qui pulsent */
      var d = F.sortie3(A.prog(t, T_MORE, 0.55));
      var ins = A.prog(t, T_THICK, 0.5), epais = 0.01 * A.H * (1 + 0.5 * Math.sin(Math.PI * ins) * (1 - 0.2 * ins));
      var pul = 1 + 0.04 * Math.sin(TAU * t / 1.6), xe = X_EXT + (X_BOIS - X_EXT) * d, tp = 2.2 * epais * pul;
      acc.style.display = (t >= T_MORE) ? 'block' : 'none';
      tige.setAttribute('x2', xe); tige.setAttribute('stroke-width', epais);
      pointeG.setAttribute('points', (X_EXT - 2) + ',' + CY + ' ' + (X_EXT + tp * 1.6) + ',' + (CY - tp) + ' ' + (X_EXT + tp * 1.6) + ',' + (CY + tp));
      pointeD.setAttribute('points', (xe + 2) + ',' + CY + ' ' + (xe - tp * 1.6) + ',' + (CY - tp) + ' ' + (xe - tp * 1.6) + ',' + (CY + tp));

      /* étiquette : glisse depuis la gauche et se pose avec un léger rebond ; lettres une à une au rythme des mots */
      var ent = F.rebond(A.prog(t, T_MORE, 0.4)), flotte = t > T_MORE + 0.4 ? 0.005 * A.H * Math.sin(TAU * t / 3.8) : 0;
      carte.style.opacity = t < T_MORE ? 0 : 1;
      carte.style.transform = 'translate(' + (-(carte._x + carte._w + 20) * (1 - ent)) + 'px,' + flotte + 'px)';
      var n1 = Math.floor(TXT1.length * A.prog(t, T_MORE, 0.64) + 1e-6), n2 = Math.floor(TXT2.length * A.prog(t, T_MORE + 0.64, 0.63) + 1e-6);
      ligne1.textContent = TXT1.slice(0, n1) || ' '; ligne2.textContent = TXT2.slice(0, n2) || ' ';
    }
  });
})();
