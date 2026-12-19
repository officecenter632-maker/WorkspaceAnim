/* Étiquette nominative blanche (style c02) : boîte #FCFCFC à coins arrondis, texte gras sombre #0D0E0D, sans bordure.
   Posée dans le groupe « monde » (elle suit l'arbre et la caméra).
   o = { texte, x, y (centre, fractions de L et H), w, h (fractions), police (fraction de H), t0 (instant d'apparition), phase } */
(function () {
  var A = window.Anim, F = A.facile, TAU = 2 * Math.PI;
  A.commun = A.commun || {};
  A.commun.etiquette = function (parent, o) {
    var w = o.w * A.L, h = o.h * A.H;
    var boite = A.el('div', 'position:absolute;left:' + (o.x * A.L - w / 2) + 'px;top:' + (o.y * A.H - h / 2) + 'px;width:' + w + 'px;height:' + h + 'px;' +
      'background:#FCFCFC;border-radius:12px;box-shadow:0 4px 12px rgba(0,0,0,.18);color:#0D0E0D;display:flex;align-items:center;justify-content:center;opacity:0;' +
      "font-family:'Nunito','Varela Round','Trebuchet MS','Segoe UI',Arial,sans-serif;font-weight:800;font-size:" + (o.police * A.H) + 'px;white-space:nowrap;', parent);
    boite.textContent = o.texte;
    return {
      /* t : instant dans le speech. Pop de 60 % à 100 % avec dépassement, puis flotte de 0,5 % de H ; dy, dx : décalage facultatif en px (étiquette qui suit son arbre) */
      maj: function (t, dy, dx) {
        var p = A.prog(t, o.t0, 0.4), e = F.rebond(p);
        var flotte = t > o.t0 + 0.4 ? 0.005 * A.H * Math.sin(TAU * t / 3.4 + (o.phase || 0)) : 0;
        boite.style.opacity = t < o.t0 ? 0 : Math.min(1, p * 4);
        boite.style.transform = 'translate(' + (dx || 0) + 'px,' + (flotte + (dy || 0)) + 'px) scale(' + (0.6 + 0.4 * e) + ')';
      }
    };
  };
})();
