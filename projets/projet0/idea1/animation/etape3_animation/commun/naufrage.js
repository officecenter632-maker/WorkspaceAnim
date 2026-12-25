/* Le naufragé : bras et jambes en deux segments, visage en pièces (montage.json : dx, dy, s). */
window.Anim.creerNaufrage = function (parent, cfg) {
  var A = window.Anim, D = window.DONNEES, TAU = 2 * Math.PI;
  var PLEIN = 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;';
  function info(a, id) { var p = D.pivots[a][id], m = D.montage[a][id]; return { x: p.x + m.dx, y: p.y + m.dy, px: p.x, py: p.y, s: m.s }; }
  function img(el, a, id) {
    var k = info(a, id), i = A.el('img', PLEIN + 'transform-origin:0 0;pointer-events:none;', el);
    i.style.transform = 'translate(' + (k.x - k.s * k.px) + 'px,' + (k.y - k.s * k.py) + 'px) scale(' + k.s + ')';
    i.src = D.index[a].pieces[id]; i.alt = ''; return i;
  }
  function groupe(el, a, id) { var g = A.el('div', PLEIN, el), k = info(a, id); g.style.transformOrigin = k.x + 'px ' + k.y + 'px'; return g; }
  var C = 'naufrage_corps', V = 'naufrage_visage';
  var racine = A.el('div', PLEIN + 'transform-origin:0 0;', parent);
  racine.style.transform = 'translate(' + (cfg.x - cfg.s * 590) + 'px,' + (cfg.y - cfg.s * 420) + 'px) scale(' + cfg.s + ')';
  var jambes = {};
  (cfg.sansJambes ? [] : ['g', 'd']).forEach(function (c) { var h = groupe(racine, C, 'cuisse_' + c), b = groupe(h, C, 'jambe_' + c + '_bas'); img(b, C, 'jambe_' + c + '_bas'); img(h, C, 'cuisse_' + c); jambes[c] = [h, b]; });
  var haut = groupe(racine, C, 'torse');
  if (cfg.sansJambes) {   // le short descend derrière la coque : aucun vide sous la ceinture
    var NS = 'http://www.w3.org/2000/svg', bas = document.createElementNS(NS, 'svg');
    bas.setAttribute('viewBox', '0 0 1672 941'); bas.setAttribute('style', PLEIN + 'overflow:visible');
    bas.innerHTML = '<path fill="#1c4353" d="M489 405H653L668 760H482Z"/><path stroke="#142f3b" stroke-width="7" stroke-linecap="round" fill="none" d="M574 468L577 750"/>';
    haut.appendChild(bas);
  }
  img(haut, C, 'torse');
  var tete = groupe(haut, C, 'tete'); img(tete, C, 'tete');
  var v = {};
  Object.keys(D.index[V].pieces).forEach(function (id) { var g = groupe(tete, V, id); img(g, V, id); v[id] = g; });
  var bras = {};
  ['g', 'd'].forEach(function (c) {
    var h = groupe(haut, C, 'bras_' + c + '_haut'), b = groupe(h, C, 'bras_' + c + '_bas');
    img(b, C, 'bras_' + c + '_bas'); h.appendChild(b); img(h, C, 'bras_' + c + '_haut');
    bras[c] = [h, b];
  });
  return {
    racine: racine, bras: bras,
    /* e : tete, torse, bgh, bgb, bdh, bdb (degrés), bouche (nom), sourcils (px, vers le haut), regard (px) */
    maj: function (t, e) {
      var sin = Math.sin;
      haut.style.transform = 'rotate(' + (e.torse || 0) + 'deg) scale(1,' + (1 + 0.012 * sin(TAU * t / 3.6)) + ')';
      tete.style.transform = 'rotate(' + ((e.tete || 0) + 1.3 * sin(TAU * t / 3.6 - 0.7)) + 'deg)';
      bras.g[0].style.transform = 'rotate(' + (15 + (e.bgh || 0) + 2.5 * sin(TAU * t / 4.1 + 1)) + 'deg)';
      bras.g[1].style.transform = 'rotate(' + ((e.bgb || 0) + 3 * sin(TAU * t / 3.3 + 1.6)) + 'deg)';
      bras.d[0].style.transform = 'rotate(' + (-15 + (e.bdh || 0) + 2.5 * sin(TAU * t / 4.1 + 3)) + 'deg)';
      bras.d[1].style.transform = 'rotate(' + ((e.bdb || 0) + 3 * sin(TAU * t / 3.3 + 3.6)) + 'deg)';
      if (jambes.g) {   // jg, jgb, jd, jdb : cuisses et genoux (degrés)
        jambes.g[0].style.transform = 'rotate(' + (e.jg || 0) + 'deg)'; jambes.g[1].style.transform = 'rotate(' + (e.jgb || 0) + 'deg)';
        jambes.d[0].style.transform = 'rotate(' + (e.jd || 0) + 'deg)'; jambes.d[1].style.transform = 'rotate(' + (e.jdb || 0) + 'deg)';
      }
      var ferme = 1 - 0.9 * A.clignement(t, 3.0, 1.9);
      ['oeil_g', 'oeil_d'].forEach(function (k) { v[k].style.transform = 'translate(' + (e.regard || 0) + 'px,0) scale(1,' + ferme + ')'; });
      ['sourcil_g', 'sourcil_d'].forEach(function (k) { v[k].style.transform = 'translate(0,' + (-(e.sourcils || 0)) + 'px)'; });
      ['neutre', 'ouverte', 'sourire', 'inquiete'].forEach(function (k) { v['bouche_' + k].style.display = k === (e.bouche || 'neutre') ? '' : 'none'; });
    }
  };
};
