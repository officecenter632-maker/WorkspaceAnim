/* Mer agitée en code, par-dessus le décor. Sans hasard : tout dépend de t (global).
   Réutilisable aux beats 2 et 3 : creerVague(monde, réglages).maj(t) ; tangage(t) pour la barque. */
(function () {
  var A = window.Anim, NS = 'http://www.w3.org/2000/svg';
  function chemin(svg, couleur, opacite) {
    var p = document.createElementNS(NS, 'path');
    p.setAttribute('fill', couleur); if (opacite) p.setAttribute('opacity', opacite);
    svg.appendChild(p); return p;
  }
  A.creerVague = function (parent, o) {
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 1672 941');
    svg.setAttribute('style', 'position:absolute;left:0;top:0;width:1672px;height:941px;overflow:visible');
    parent.appendChild(svg);
    var eau = chemin(svg, o.couleur), reflet = chemin(svg, o.reflet, 0.8), ecume = chemin(svg, '#f4fbff'), gouttes = chemin(svg, '#f4fbff');
    var k = 2 * Math.PI / o.longueur;
    return { maj: function (t) {
      var phase = k * o.vitesse * t + o.decalage;
      var houle = 1 + 0.22 * Math.sin(t * 2.9 + o.decalage);   // les vagues gonflent et retombent
      function y(x) {                                          // crêtes pointues, creux larges
        var s = (1 + Math.sin(k * x + phase)) / 2;
        return o.y - o.ampli * houle * (2.4 * Math.pow(s, 2.2) - 0.8) + 5 * Math.sin(k * 3.1 * x + phase * 1.7);
      }
      function bande(x0, x1, haut, epais) {
        var a = '', b = '', i, x, u;
        for (i = 0; i <= 14; i++) {
          u = i / 14; x = x0 + (x1 - x0) * u;
          a += (i ? 'L' : 'M') + x + ' ' + (y(x) + haut);
          b = 'L' + x + ' ' + (y(x) + haut + epais * Math.sin(Math.PI * u) * (i % 2 ? 1 : 0.6)) + b;
        }
        return a + b + 'Z';
      }
      var d = 'M-200 1100', x, n, r = '', e = '', g = '';
      for (x = -200; x <= 1880; x += 16) d += 'L' + x + ' ' + y(x).toFixed(1);
      eau.setAttribute('d', d + 'L1880 1100Z');
      for (n = Math.floor((k * -300 + phase) / (2 * Math.PI)); ; n++) {
        var c = (Math.PI / 2 + 2 * Math.PI * n - phase) / k;    // position d'une crête
        if (c > 1950) break;
        r += bande(c - o.longueur * 0.3, c + o.longueur * 0.22, 30, 14);
        if (!o.ecume) continue;
        e += bande(c - o.longueur * 0.2, c + o.longueur * 0.13, -3, o.ecume);
        for (var j = 0; j < 4; j++) {                            // embruns qui sautent de la crête
          var v = (((t * 1.7 + j * 0.27 + n * 0.13) % 1) + 1) % 1, rayon = o.ecume * 0.22 * (1 - v);
          var gx = c - 10 - v * (60 + 25 * j), gy = y(c) - 8 - Math.sin(Math.PI * v) * (30 + 14 * j);
          g += 'M' + (gx - rayon) + ' ' + gy + 'a' + rayon + ' ' + rayon + ' 0 1 0 ' + 2 * rayon + ' 0a' + rayon + ' ' + rayon + ' 0 1 0 ' + -2 * rayon + ' 0';
        }
      }
      reflet.setAttribute('d', r); ecume.setAttribute('d', e); gouttes.setAttribute('d', g);
    } };
  };
  A.tangage = function (t) {
    return { y: 30 * Math.sin(t * 4.3) + 8 * Math.sin(t * 7.1), angle: 5.5 * Math.sin(t * 4.3 + 1.4) + 1.2 * Math.sin(t * 2.3) };
  };
})();
