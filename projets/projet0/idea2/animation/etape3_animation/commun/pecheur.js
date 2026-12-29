/* Pêcheur (pecheur_corps + pecheur_visage). Coordonnées : personnage assemblé, pieds à (605, 1078). */
(function () {
  var A = window.Anim, D = window.DONNEES;
  var PLEIN = 'position:absolute;left:0;top:0;width:1672px;height:941px;';
  /* place des traits sur la tête (coordonnées de la planche du corps) et échelle */
  var TRAITS = { oeil_g: [247, 212, 0.24], oeil_d: [298, 212, 0.21], sourcil_g: [243, 174, 0.22], sourcil_d: [301, 174, 0.19],
    bouche_neutre: [272, 300, 0.22], bouche_ouverte: [272, 303, 0.22], bouche_inquiete: [272, 302, 0.22], bouche_sourire: [272, 300, 0.22] };
  A.pecheur = function (parent, place) {
    var piv = D.pivots.pecheur_corps, mon = D.montage.pecheur_corps, s = place.h / 1304;
    function pv(id) { return { x: piv[id].x + mon[id].dx, y: piv[id].y + mon[id].dy }; }
    function groupe(p, o) { var g = A.el('div', PLEIN, p); g.style.transformOrigin = o.x + 'px ' + o.y + 'px'; return g; }
    function image(p, src, css) { var i = A.el('img', PLEIN + (css || ''), p); i.src = src; i.alt = ''; return i; }
    function corps(p, id) { return image(p, D.index.pecheur_corps.pieces[id], 'transform:translate(' + mon[id].dx + 'px,' + mon[id].dy + 'px);'); }
    var racine = A.el('div', PLEIN + 'transform-origin:0 0;transform:translate(' + (place.x - 605 * s) + 'px,' + (place.y - 1078 * s) + 'px) scale(' + s + ');', parent);
    var bgh = groupe(racine, pv('bras_gauche_haut')), bgb = groupe(bgh, pv('bras_gauche_bas'));
    corps(bgb, 'bras_gauche_bas'); corps(bgh, 'bras_gauche_haut');
    ['jambe_gauche', 'cuisse_gauche', 'jambe_droite', 'cuisse_droite'].forEach(function (id) { corps(racine, id); });
    var haut = groupe(racine, { x: 605, y: 420 }); corps(haut, 'torse');
    var tete = groupe(haut, pv('tete')); corps(tete, 'tete');
    var visage = {};
    Object.keys(TRAITS).forEach(function (k) {
      var c = D.pivots.pecheur_visage[k], t = TRAITS[k];
      var x = t[0] + mon.tete.dx, y = t[1] + mon.tete.dy, g = groupe(tete, { x: x, y: y });
      image(g, D.index.pecheur_visage.pieces[k], 'transform-origin:' + c.x + 'px ' + c.y + 'px;transform:translate(' + (x - c.x) + 'px,' + (y - c.y) + 'px) scale(' + t[2] + ');');
      visage[k] = g;
    });
    var bdh = groupe(haut, pv('bras_droit_haut')), bdb = groupe(bdh, pv('bras_droit_bas'));
    var canne = groupe(bdb, { x: 840, y: 670 });
    image(canne, D.index.objets.pieces.canne, 'transform-origin:650px 840px;transform:translate(190px,-170px) scale(0.95);');
    corps(bdb, 'bras_droit_bas'); corps(bdh, 'bras_droit_haut');
    return { maj: function (t, e) {
      var w = Math.sin(2 * Math.PI * t / 3.6);
      haut.style.transform = 'scale(1,' + (1 + 0.008 * w) + ')';
      tete.style.transform = 'rotate(' + 1.5 * Math.sin(2 * Math.PI * t / 3.1) + 'deg)';
      bgh.style.transform = 'rotate(' + (8 + 2 * w) + 'deg)'; bgb.style.transform = 'rotate(' + (-6 + 3 * w) + 'deg)';
      bdh.style.transform = 'rotate(' + e.epaule + 'deg)'; bdb.style.transform = 'rotate(' + e.coude + 'deg)';
      canne.style.transform = 'rotate(' + e.canne + 'deg)';
      var oeil = 'scale(1,' + (1 - 0.9 * A.clignement(t, 3, 2)) + ')';
      visage.oeil_g.style.transform = oeil; visage.oeil_d.style.transform = oeil;
      ['bouche_neutre', 'bouche_ouverte', 'bouche_inquiete', 'bouche_sourire'].forEach(function (k) { visage[k].style.display = k === 'bouche_' + e.bouche ? '' : 'none'; });
    } };
  };
})();
