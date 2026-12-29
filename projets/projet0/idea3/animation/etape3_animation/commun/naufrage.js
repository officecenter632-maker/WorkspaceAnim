/* Naufragé articulé en segments (10 pièces de corps + visage), partagé par les beats.
   Hiérarchie : jambes (cuisse > jambe), torse > [tête > visage], [bras haut > bras bas]. */
(function () {
  var A = window.Anim, D = window.DONNEES;
  var PLEIN = 'position:absolute;left:0;top:0;width:1672px;height:941px;';
  var C = 'naufrage_corps', V = 'naufrage_visage';
  var HANCHE = { x: 588, y: 430 };
  function m(a, id) { return (D.montage[a] || {})[id] || { dx: 0, dy: 0, s: 1 }; }
  function pv(a, id) { var p = D.pivots[a][id], d = m(a, id); return { x: p.x + d.dx, y: p.y + d.dy }; }
  function img(parent, a, id) {
    var d = m(a, id), p = D.pivots[a][id];
    var i = A.el('img', PLEIN + 'pointer-events:none;transform-origin:' + p.x + 'px ' + p.y + 'px;transform:translate(' + d.dx + 'px,' + d.dy + 'px) scale(' + (d.s || 1) + ');', parent);
    i.src = D.index[a].pieces[id]; i.alt = ''; return i;
  }
  function groupe(parent, a, id) {
    var g = A.el('div', PLEIN, parent), p = pv(a, id);
    g.style.transformOrigin = p.x + 'px ' + p.y + 'px'; return g;
  }
  function rot(e, deg) { e.style.transform = 'rotate(' + deg + 'deg)'; }

  /* cfg : x, y (hanche à l'écran, en px), s (échelle) */
  A.creerNaufrage = function (parent, cfg) {
    var racine = A.el('div', PLEIN + 'transform-origin:0 0;transform:translate(' + (cfg.x - cfg.s * HANCHE.x) + 'px,' + (cfg.y - cfg.s * HANCHE.y) + 'px) scale(' + cfg.s + ');', parent);
    var g = {};
    function membre(nom, p, haut, bas) {
      g[nom + 'h'] = groupe(p, C, haut); img(g[nom + 'h'], C, haut);
      g[nom + 'b'] = groupe(g[nom + 'h'], C, bas); img(g[nom + 'b'], C, bas);
      /* le haut recouvre l'articulation */
      g[nom + 'h'].appendChild(g[nom + 'h'].firstChild);
    }
    membre('jg', racine, 'cuisse_gauche', 'jambe_gauche');
    membre('jd', racine, 'cuisse_droite', 'jambe_droite');
    if (cfg.sansJambes) ['jgh', 'jdh'].forEach(function (k) { g[k].style.display = 'none'; });
    g.torse = A.el('div', PLEIN, racine); g.torse.style.transformOrigin = HANCHE.x + 'px ' + HANCHE.y + 'px';
    g.bdh = groupe(g.torse, C, 'bras_droit_haut'); img(g.bdh, C, 'bras_droit_haut');
    g.bdb = groupe(g.bdh, C, 'bras_droit_bas'); img(g.bdb, C, 'bras_droit_bas');
    g.bdh.style.filter = 'brightness(.87)';
    img(g.torse, C, 'torse');
    g.tete = groupe(g.torse, C, 'tete'); img(g.tete, C, 'tete');
    var v = {};
    ['oeil_g', 'oeil_d', 'sourcil_g', 'sourcil_d', 'bouche_neutre', 'bouche_ouverte', 'bouche_sourire'].forEach(function (k) {
      v[k] = groupe(g.tete, V, k); img(v[k], V, k);
    });
    g.bgh = groupe(g.torse, C, 'bras_gauche_haut');
    var ombre = A.el('div', PLEIN + 'clip-path:inset(175px 0 0 0);filter:drop-shadow(0 0 4px rgba(140,58,34,.8));', g.bgh);
    var cache = A.el('div', PLEIN + 'clip-path:inset(175px 0 0 0);', ombre); img(cache, C, 'bras_gauche_haut');
    img(g.bgh, C, 'bras_gauche_haut');
    g.bgb = groupe(g.bgh, C, 'bras_gauche_bas'); img(g.bgb, C, 'bras_gauche_bas');

    g.bgb.style.filter = 'drop-shadow(0 0 4px rgba(140,58,34,.8))';

    return {
      /* t : secondes ; e : angles (degrés) torse, tete, bgh, bgb, bdh, bdb ; yeux (1 = ouverts) ; bouche ('neutre'|'ouverte'|'sourire'),
         ouverture (facteur vertical) ; sourcils (inclinaison de détresse, degrés), sourcilsY (px) */
      maj: function (t, e) {
        var sin = Math.sin, T = 2 * Math.PI, r = sin(T * t / 2.4);
        /* assis : cuisses vers l'avant, jambes allongées au fond de la barque (cachées par la coque) */
        rot(g.jgh, -88); rot(g.jgb, 0); rot(g.jdh, -82); rot(g.jdb, -6);
        g.torse.style.transform = 'rotate(' + (e.torse || 0) + 'deg) scale(1,' + (1 + 0.012 * r) + ')';
        rot(g.tete, (e.tete || 0) + 1.2 * sin(T * t / 2.4 - 0.7));
        rot(g.bgh, (e.bgh || 0) + 2 * sin(T * t / 3.1 + 1)); rot(g.bgb, (e.bgb || 0) + 3 * sin(T * t / 2.7 + 1.6));
        g.bdh.style.transform = 'rotate(' + ((e.bdh || 0) + 1.2 * sin(T * t / 3.1 + 3)) + 'deg) scale(.93)'; rot(g.bdb, (e.bdb || 0) + 1.5 * sin(T * t / 2.7 + 3.6));
        var yeux = (e.yeux == null ? 1 : e.yeux) * (1 - 0.9 * A.clignement(t, 3, 2.2));
        v.oeil_g.style.transform = v.oeil_d.style.transform = 'scale(1,' + yeux + ')';
        var sy = e.sourcilsY || 0, a = e.sourcils || 0;
        v.sourcil_g.style.transform = 'translate(0,' + sy + 'px) rotate(' + (-a) + 'deg)';
        v.sourcil_d.style.transform = 'translate(0,' + sy + 'px) rotate(' + a + 'deg)';
        var b = e.bouche || 'neutre';
        ['neutre', 'ouverte', 'sourire'].forEach(function (k) { v['bouche_' + k].style.display = k === b ? 'block' : 'none'; });
        v['bouche_' + b].style.transform = 'scale(1,' + (e.ouverture == null ? 1 : e.ouverture) + ')';
      }
    };
  };
})();
