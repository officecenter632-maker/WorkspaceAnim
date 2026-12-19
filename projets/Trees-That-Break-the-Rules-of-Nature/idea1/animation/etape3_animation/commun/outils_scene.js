/* Petites fonctions partagees par les scenes de cette idee (images pleines pages, carte blanche a texte). */
(function () {
  var A = window.Anim, L = A.L, H = A.H;
  var S = A.S = {};
  S.img = function (src, parent) {
    var e = document.createElement('img');
    e.src = src;
    e.style.cssText = 'position:absolute;left:0;top:0;width:' + L + 'px;height:' + H + 'px;pointer-events:none;';
    parent.appendChild(e);
    return e;
  };
  S.origine = function (e, p) { e.style.transformOrigin = p.x + 'px ' + p.y + 'px'; };
  var POLICE = "font-family:'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif;font-weight:800;";
  /* carte blanche #FBFEFC, texte sombre #27301B (style de la reference c09).
     o = { x, y (centre, ou bord bas gauche si ancre='bg'), texte, taille } ; retourne { cadre, carte, live, texte } */
  S.carte = function (parent, o) {
    var cadre = A.el('div', 'position:absolute;opacity:0;', parent);
    var carte = A.el('div', 'position:relative;display:inline-block;box-sizing:border-box;padding:14px 32px;background:#FBFEFC;border-radius:24px;color:#27301B;white-space:nowrap;letter-spacing:.4px;font-size:' + o.taille + 'px;line-height:' + Math.round(o.taille * 1.15) + 'px;box-shadow:0 8px 22px rgba(0,0,0,.28);' + POLICE, cadre);
    var ghost = A.el('span', 'visibility:hidden;', carte); ghost.textContent = o.texte;
    var live = A.el('span', 'position:absolute;left:32px;top:14px;', carte);
    return { cadre: cadre, carte: carte, live: live, texte: o.texte };
  };
})();
