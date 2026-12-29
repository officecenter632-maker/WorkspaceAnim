/* Plan commun de l'idée 3 : décor, soleil et halo, barque avec le naufragé derrière la coque, vagues de premier plan. */
(function () {
  var A = window.Anim;
  var PLEIN = 'position:absolute;left:0;top:0;width:1672px;height:941px;';
  var NS = 'http://www.w3.org/2000/svg';
  function svg(parent) {
    var s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 1672 941'); s.style.cssText = PLEIN + 'overflow:visible';
    parent.appendChild(s); return s;
  }
  function forme(s, nom, attr) { var e = document.createElementNS(NS, nom); for (var k in attr) e.setAttribute(k, attr[k]); s.appendChild(e); return e; }
  /* bande ondulée : niveau y, amplitude a, longueur d'onde l, décalage d */
  function vague(y, a, l, d) {
    var p = 'M-200 1100 L-200 ' + y;
    for (var x = -200; x <= 1880; x += 26) p += ' L' + x + ' ' + (y + a * Math.sin((x + d) * 2 * Math.PI / l)).toFixed(1);
    return p + ' L1880 1100 Z';
  }

  A.creerPlan = function (monde) {
    var decor = A.el('img', PLEIN, monde); decor.src = 'decors/decor_mer.svg'; decor.alt = '';
    var halo = svg(monde), SX = 1272, SY = 121;
    var anneaux = [0, 1, 2].map(function () { return forme(halo, 'circle', { cx: SX, cy: SY, fill: 'none', stroke: '#FCFCC5' }); });
    var bateau = A.el('div', PLEIN + 'transform-origin:836px 800px', monde);
    var homme = A.creerNaufrage(bateau, { x: 1010, y: 735, s: 0.8, sansJambes: true });
    var coque = A.el('img', PLEIN + 'transform-origin:844px 540px;transform:translate(-210px,250px) scale(1.2);', bateau);
    coque.src = 'assets/barque/barque.svg'; coque.alt = '';
    var eau = svg(monde);
    var v1 = forme(eau, 'path', { fill: '#26C3E2' }), v2 = forme(eau, 'path', { fill: '#28A9D9' });
    return {
      maj: function (t, gestes, chaleur) {
        anneaux.forEach(function (c, i) {
          var u = (t / 1.5 + i / 3) % 1;
          c.setAttribute('r', (62 + 95 * u).toFixed(1));
          c.setAttribute('stroke-width', (16 * (1 - u) + 3).toFixed(1));
          c.setAttribute('opacity', ((1 - u) * (0.55 + 0.45 * chaleur)).toFixed(2));
        });
        bateau.style.transform = 'translate(0,' + (7 * Math.sin(2 * Math.PI * t / 2.8)).toFixed(2) + 'px) rotate(' + (1.1 * Math.sin(2 * Math.PI * t / 3.4 + 0.5)).toFixed(2) + 'deg)';
        homme.maj(t, gestes);
        v1.setAttribute('d', vague(862, 10, 260, t * 90));
        v2.setAttribute('d', vague(905, 12, 320, -t * 70));
      }
    };
  };
})();
