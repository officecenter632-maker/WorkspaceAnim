/* Beat 4 (7,8 - 11,7 s) : il entre à la banque, réfléchit, puis savoure ses 40 000 $. */
(function () {
  var A = window.Anim, F = A.facile;
  A.beat({ debut: 7.8, fin: 11.7, queue: 0, monter: function (monde, code) {
    var PLEIN = 'position:absolute;left:0;top:0;width:1672px;height:941px;';
    var banque = A.creerBanque(monde);
    var ombre = A.el('div', 'position:absolute;left:-110px;top:842px;width:220px;height:30px;border-radius:50%;background:rgba(0,0,0,.25)', monde);
    var porteur = A.el('div', PLEIN, monde);
    var homme = A.creerNaufrage(porteur, { x: 0, y: 590, s: 0.47 });
    var police = "font-family:'Inter','Segoe UI',Arial,sans-serif;font-weight:800;text-align:center;";
    var carte = A.el('div', police + 'position:absolute;left:910px;top:215px;width:430px;background:#fff;border-radius:26px;overflow:hidden;box-shadow:0 16px 40px rgba(0,0,0,.3);transform-origin:50% 50%', code);
    A.el('div', 'background:#1f6f4a;color:#fff;font-size:34px;line-height:72px;letter-spacing:5px', carte).textContent = 'MY ACCOUNT';
    var solde = A.el('div', 'color:#1b2433;font-size:96px;line-height:150px', carte);
    var billets = [0, 1, 2, 3, 4, 5].map(function (i) {
      var b = A.el('div', police + 'position:absolute;width:92px;height:50px;line-height:44px;border:3px solid #2f7750;background:#8fd6a3;color:#1f6f4a;font-size:34px;border-radius:8px;left:0;top:0', code);
      b.textContent = '$'; return b;
    });
    function mix(a, b, u) { return a + (b - a) * u; }
    return function (t) {
      banque.maj(t);
      A.camera(t, mix(1.06, 1.14, F.sortie3(A.prog(t, 7.8, 3.9))));
      /* marche d'entrée */
      var u = A.prog(t, 7.8, 1.25), x = mix(120, 720, 1 - Math.pow(1 - u, 1.6)), pas = 1 - A.prog(t, 8.8, 0.3), p = (t - 7.8) * 10;
      var rebond = -12 * Math.abs(Math.cos(p)) * pas;
      porteur.style.transform = 'translate(' + x + 'px,' + rebond + 'px)';
      ombre.style.transform = 'translate(' + x + 'px,0)';
      var pense = F.sortie3(A.prog(t, 9.0, 0.35)) * (1 - F.sortie3(A.prog(t, 9.5, 0.25)));
      var hey = F.rebond(A.prog(t, 9.5, 0.35)) * (1 - F.sortie3(A.prog(t, 10.45, 0.3)));
      var fier = F.sortie3(A.prog(t, 10.6, 0.4));
      var sourit = t >= 9.5;
      homme.maj(t, {
        jg: 24 * Math.sin(p) * pas, jd: -24 * Math.sin(p) * pas,
        jgb: 26 * Math.max(0, -Math.cos(p)) * pas, jdb: 26 * Math.max(0, Math.cos(p)) * pas,
        bgh: -16 * Math.sin(p) * pas + 22 * fier, bgb: -48 * fier,
        bdh: 16 * Math.sin(p) * pas - 30 * pense - 62 * hey - 22 * fier,
        bdb: -135 * pense - 85 * hey + 48 * fier,
        torse: -4 * fier, tete: -8 * pense + 5 * hey - 7 * fier + (t > 11.05 ? 4 * Math.sin((t - 11.05) * 12) : 0),
        regard: 12 * A.prog(t, 9.9, 0.2) * (1 - A.prog(t, 10.6, 0.2)),
        sourcils: 9 * pense + 8 * hey + 4 * fier,
        bouche: t < 9.5 ? 'neutre' : t < 9.85 ? 'ouverte' : sourit ? 'sourire' : 'neutre'
      });
      var c = F.rebond(A.prog(t, 9.85, 0.4));
      carte.style.transform = 'scale(' + c + ') rotate(' + 1.5 * Math.sin(t * 3) + 'deg)';
      var n = Math.round(400 * F.sortie3(A.prog(t, 9.95, 0.65))) * 100;
      solde.textContent = '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      var actif = A.prog(t, 10.6, 0.3);
      billets.forEach(function (b, i) {
        var v = ((t - 10.6) * 0.55 + i * 0.29) % 1;
        b.style.opacity = t > 10.6 ? actif : 0;
        b.style.transform = 'translate(' + (880 + i * 92 + 18 * Math.sin(t * 4 + i)) + 'px,' + (430 + 380 * v) + 'px) rotate(' + 25 * Math.sin(t * 3 + i * 2) + 'deg)';
      });
    };
  } });
})();
