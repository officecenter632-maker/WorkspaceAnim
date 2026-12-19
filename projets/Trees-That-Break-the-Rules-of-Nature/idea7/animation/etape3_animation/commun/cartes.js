/* Carte de donnée orange (style c04) : bandeau #D48C00 collé au bord gauche, coins droits, petit titre blanc en capitales, valeur blanche en gras.
   Posée dans le calque « code » (elle ne zoome pas avec le décor).
   o = { titre, valeur (texte fixe), suffixe (texte après la valeur, facultatif), x, y, w, h (fractions de L et H ; x = 0 : collée au bord), t0 (début de l'entrée),
         compte { t0, t1, vers } (facultatif : la valeur défile de 0 à « vers »), phase }
   maj(t, pulse) : pulse = { t0, d, k } facultatif, la carte grossit de 100 % à 100 % + k autour de son centre puis revient. */
(function () {
  var A = window.Anim, F = A.facile, TAU = 2 * Math.PI;
  var POLICE = "font-family:'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif;";
  A.commun = A.commun || {};
  A.commun.carte = function (parent, o) {
    var w = o.w * A.L, h = o.h * A.H;
    var boite = A.el('div', 'position:absolute;left:' + (o.x * A.L) + 'px;top:' + (o.y * A.H) + 'px;width:' + w + 'px;height:' + h + 'px;box-sizing:border-box;padding:0 ' + (0.016 * A.L) + 'px;' +
      'background:#D48C00;color:#FFFFFF;display:flex;flex-direction:column;justify-content:center;opacity:0;transform-origin:50% 50%;box-shadow:0 3px 8px rgba(0,0,0,.18);' + POLICE, parent);
    var titre = A.el('div', 'font-weight:600;letter-spacing:.06em;text-transform:uppercase;font-size:' + (0.028 * A.H) + 'px;line-height:1.15;', boite);
    titre.textContent = o.titre;
    var ligne = A.el('div', 'font-weight:800;font-size:' + (0.039 * A.H) + 'px;line-height:1.2;white-space:nowrap;font-variant-numeric:tabular-nums;', boite);
    var nombre = A.el('span', '', ligne), suffixe = null;
    if (o.suffixe) { suffixe = A.el('span', 'font-size:' + (0.034 * A.H) + 'px;margin-left:.3em;', ligne); suffixe.textContent = o.suffixe; }
    nombre.textContent = o.compte ? '0' : o.valeur;
    return {
      maj: function (t, pulse) {
        var p = A.prog(t, o.t0, 0.35), glisse = F.sortie4(p);
        var vie = t > o.t0 + 0.35 ? 0.004 * A.L * (0.5 - 0.5 * Math.cos(TAU * t / 4.1 + (o.phase || 0))) : 0;
        var k = 1;
        if (pulse) k = 1 + pulse.k * Math.sin(Math.PI * A.prog(t, pulse.t0, pulse.d)) * (1 + 0.25 * (1 - A.prog(t, pulse.t0, pulse.d)));
        boite.style.opacity = t < o.t0 ? 0 : 1;
        boite.style.transform = 'translateX(' + ((glisse - 1) * (w + 4) + vie) + 'px) scale(' + k + ')';
        if (o.compte) {
          var n = Math.round(o.compte.vers * F.sortie3(A.prog(t, o.compte.t0, o.compte.t1 - o.compte.t0)));
          nombre.textContent = n.toLocaleString('en-US');
        }
      }
    };
  };
})();
