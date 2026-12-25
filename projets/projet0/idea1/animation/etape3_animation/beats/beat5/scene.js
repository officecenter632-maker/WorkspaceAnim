/* Beat 5 (11,7 - 13,4 s) : le sourire tombe, le solde devient un point d'interrogation. */
(function () {
  var A = window.Anim, F = A.facile;
  A.beat({ debut: 11.7, fin: 13.4, queue: 0.5, monter: function (monde, code) {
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
    var titre = carte.firstChild;
    var point = A.el('div', police + 'position:absolute;left:1375px;top:185px;width:160px;font-size:220px;line-height:240px;color:#ffd23f;-webkit-text-stroke:8px #1b2433;transform-origin:50% 90%', code);
    point.textContent = '?';
    function mix(a, b, u) { return a + (b - a) * u; }
    return function (t) {
      banque.maj(t);
      var chute = F.sortie3(A.prog(t, 12.25, 0.4)), gratte = F.sortie3(A.prog(t, 12.6, 0.35)), perdu = t >= 13.0;
      A.camera(t, mix(1.14, 1.22, F.sortie3(A.prog(t, 12.25, 0.9))));
      porteur.style.transform = 'translate(720px,0)';
      ombre.style.transform = 'translate(720px,0)';
      homme.maj(t, {
        bgh: mix(mix(22, 0, chute), 32, gratte), bgb: mix(mix(-48, 0, chute), 62, gratte),
        bdh: mix(mix(-22, 0, chute), -32, gratte), bdb: mix(mix(48, 0, chute), -62, gratte),
        torse: mix(-4, 2, chute), tete: mix(-7, 9, chute),
        regard: 12 * chute, sourcils: mix(4, 10, chute),
        bouche: t < 12.25 ? 'sourire' : t < 12.6 ? 'neutre' : 'inquiete'
      });
      var secousse = 14 * Math.sin(t * 55) * (1 - A.prog(t, 13.0, 0.35)) * (perdu ? 1 : 0);
      carte.style.transform = 'translate(' + secousse + 'px,0) rotate(' + 1.5 * Math.sin(t * 3) + 'deg) scale(' + (1 + 0.12 * Math.sin(Math.PI * A.prog(t, 13.0, 0.3))) + ')';
      titre.style.background = perdu ? '#c0392b' : '#1f6f4a';
      solde.style.color = perdu ? '#c0392b' : '#1b2433';
      solde.textContent = perdu ? '$ ???' : '$40,000';
      var p = F.rebond(A.prog(t, 12.75, 0.35));
      point.style.transform = 'scale(' + p + ') rotate(' + 7 * Math.sin(t * 6) + 'deg)';
      billets.forEach(function (b, i) {
        var v = ((t - 10.6) * 0.55 + i * 0.29) % 1;
        b.style.opacity = 1 - A.prog(t, 12.25, 0.3);
        b.style.transform = 'translate(' + (880 + i * 92 + 18 * Math.sin(t * 4 + i)) + 'px,' + (430 + 380 * v) + 'px) rotate(' + 25 * Math.sin(t * 3 + i * 2) + 'deg)';
      });
    };
  } });
})();
