/* Beat 1 (0 - 2,5 s) : seul sur l'océan, compteur de jours. */
(function () {
  var A = window.Anim, D = window.DONNEES, F = A.facile;
  A.beat({ debut: 0, fin: 2.5, queue: 0, monter: function (monde, code) {
    var PLEIN = 'position:absolute;left:0;top:0;width:1672px;height:941px;';
    function image(el, a, id) { var i = A.el('img', PLEIN, el); i.src = D.index[a].pieces[id]; i.alt = ''; return i; }
    image(monde, 'decor_ocean', 'decor_ocean').style.background = 'linear-gradient(#47bdf0 43%,#1c99da 43%,#1c99da 60%,#0668bd 75%)';
    function vague(y, ampli, longueur, vitesse, decalage, couleur, reflet, ecume) {
      return A.creerVague(monde, { y: y, ampli: ampli, longueur: longueur, vitesse: vitesse, decalage: decalage, couleur: couleur, reflet: reflet, ecume: ecume });
    }
    var mer = [vague(545, 15, 270, 130, 0, '#178fd6', '#3fb0ea', 9), vague(665, 34, 440, 260, 2.1, '#0a77c6', '#2599dd', 20)];
    var bateau = A.el('div', PLEIN + 'transform-origin:836px 690px', monde);
    var homme = A.creerNaufrage(bateau, { x: 520, y: 650, s: 0.45, sansJambes: true });
    var coque = image(bateau, 'barque', 'barque');
    coque.style.transformOrigin = '0 0';
    coque.style.transform = 'translate(' + (836 - 0.78 * 849) + 'px,' + (690 - 0.78 * 470) + 'px) scale(0.78)';
    mer.push(vague(808, 40, 560, 360, 4.0, '#0562b0', '#1a83cc', 30), vague(915, 42, 700, 470, 1.0, '#034c92', '#0d6ab4', 34));
    var carte = A.el('div', "position:absolute;left:1180px;top:90px;width:250px;height:236px;background:#fff;border-radius:22px;overflow:hidden;text-align:center;font-family:'Inter','Segoe UI',Arial,sans-serif;font-weight:800;color:#1b2433;box-shadow:0 12px 30px rgba(0,0,0,.25)", code);
    A.el('div', 'height:52px;background:#d63a3a', carte);
    var n = A.el('div', 'font-size:112px;line-height:128px;font-variant-numeric:tabular-nums', carte);
    A.el('div', 'font-size:38px;line-height:44px;letter-spacing:4px', carte).textContent = 'DAYS';
    return function (t) {
      var large = F.sortie3(A.prog(t, 2.22, 0.28));
      A.camera(t, 1.09 - 0.035 * large + 0.008 * t);
      mer.forEach(function (v) { v.maj(t); });
      var roulis = A.tangage(t);
      bateau.style.transform = 'translate(0,' + (roulis.y - 12 * large) + 'px) rotate(' + roulis.angle + 'deg) scale(' + (1 - 0.07 * large) + ')';
      var parle = (t > 0.05 && t < 0.4) || (t > 2.2 && t < 2.45);
      var vu = t > 0.35 && t < 1.7;
      var seul = F.sortie3(A.prog(t, 1.45, 0.35));
      homme.maj(t, { regard: vu ? 16 : 0, sourcils: vu ? 6 : -3 * seul, tete: (vu ? -3 : 0) + 4 * seul,
        bouche: parle ? 'ouverte' : (seul > 0.5 ? 'inquiete' : 'neutre') });
      var ent = F.rebond(A.prog(t, 0, 0.45));
      var p = F.sortie3(A.prog(t, 0.05, 0.51));
      n.textContent = Math.round(400 * p);
      carte.style.transform = 'scale(' + ent + ') rotate(' + 2 * Math.sin(t * 2.6) + 'deg)';
    };
  } });
})();
