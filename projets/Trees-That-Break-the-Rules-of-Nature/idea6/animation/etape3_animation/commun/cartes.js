/* Éléments en code des arbres : cartes de nom et repère d'écart de hauteur (beats 1 et 2). Placés sur l'écran (calque « code »). */
(function () {
  var A = window.Anim, C = A.commun, F = A.facile, TAU = 2 * Math.PI;
  var POLICE = "font-family:'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif;font-weight:800;";
  var ENCRE = '#292D29', CARTE = '#FBFDFA';

  /* Carte blanche, coins arrondis, ombre douce, texte gras sur une ligne. Apparition : fondu + glissement de 24 px vers le haut.
     o = { texte, x, y (centre, en px écran), taille (px), t0, sortie {t0,d}, phase, suit(t) -> {x,y} (centre courant, facultatif) } */
  C.carte = function (parent, o) {
    var c = A.el('div', 'position:absolute;left:0;top:0;white-space:nowrap;box-sizing:border-box;padding:' + Math.round(o.taille * 0.34) + 'px ' + Math.round(o.taille * 0.72) + 'px;background:' + CARTE + ';border-radius:' + Math.round(o.taille * 0.5) + 'px;color:' + ENCRE + ';font-size:' + o.taille + 'px;line-height:' + Math.round(o.taille * 1.2) + 'px;opacity:0;' + POLICE, parent);
    c.textContent = o.texte;
    return {
      maj: function (t) {
        var e = F.sortie3(A.prog(t, o.t0, 0.35)), sor = A.prog(t, o.sortie.t0, o.sortie.d);
        var flotte = t > o.t0 ? 0.004 * A.H * Math.sin(TAU * t / 3.2 + (o.phase || 0)) : 0;
        var p = o.suit ? o.suit(t) : { x: o.x, y: o.y };
        c.style.opacity = t < o.t0 ? 0 : e * (1 - sor);
        c.style.boxShadow = '0 ' + (6 + flotte) + 'px 18px rgba(41,45,41,.18)';
        c.style.transform = 'translate(' + p.x + 'px,' + (p.y + flotte + 24 * (1 - e)) + 'px) translate(-50%,-50%)';
      }
    };
  };

  /* Repère d'écart : deux pointillés horizontaux partant des cimes vers la droite, puis flèche verticale à deux pointes entre eux.
     o = { xFin (px écran), lignes {t0,d}, fleche {t0,d}, epaisseur (px), sortie {t0,d}, sommets(t) -> { h:{x,y}, s:{x,y} } } (cimes en px écran) */
  C.ecart = function (parent, o) {
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + A.L + ' ' + A.H); svg.setAttribute('width', A.L); svg.setAttribute('height', A.H);
    svg.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;overflow:visible;opacity:0;';
    parent.appendChild(svg);
    function n(tag, at) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); svg.appendChild(e); return e; }
    var pt = { stroke: ENCRE, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-dasharray': '0.1 15', fill: 'none' };
    var l1 = n('line', pt), l2 = n('line', pt);
    var corps = n('line', { stroke: ENCRE, 'stroke-linecap': 'butt' });
    var teteH = n('polygon', { fill: ENCRE }), teteB = n('polygon', { fill: ENCRE });
    return {
      maj: function (t) {
        var s = o.sommets(t), x = o.xFin, sor = A.prog(t, o.sortie.t0, o.sortie.d);
        var pl = F.sortie3(A.prog(t, o.lignes.t0, o.lignes.d)), pf = F.sortie3(A.prog(t, o.fleche.t0, o.fleche.d));
        svg.style.opacity = t < o.lignes.t0 ? 0 : 1 - sor;
        l1.setAttribute('x1', s.h.x); l1.setAttribute('y1', s.h.y); l1.setAttribute('x2', s.h.x + (x - s.h.x) * pl); l1.setAttribute('y2', s.h.y);
        l2.setAttribute('x1', s.s.x); l2.setAttribute('y1', s.s.y); l2.setAttribute('x2', s.s.x + (x - s.s.x) * pl); l2.setAttribute('y2', s.s.y);
        var yT = s.h.y, yB = s.s.y, yF = yT + (yB - yT) * pf;
        var ep = o.epaisseur * (1 + 0.08 * (t > o.fleche.t0 + o.fleche.d ? Math.sin(TAU * t / 1.4) : 0)), L = ep * 3.4, W = ep * 1.7;
        var vis = pf > 0.001 ? 'visible' : 'hidden';
        corps.style.visibility = teteH.style.visibility = teteB.style.visibility = vis;
        corps.setAttribute('stroke-width', ep);
        corps.setAttribute('x1', x); corps.setAttribute('x2', x);
        corps.setAttribute('y1', yT + L * 0.6); corps.setAttribute('y2', Math.max(yT + L * 0.6, yF - L * 0.6));
        teteH.setAttribute('points', x + ',' + yT + ' ' + (x - W) + ',' + (yT + L) + ' ' + (x + W) + ',' + (yT + L));
        teteB.setAttribute('points', x + ',' + yF + ' ' + (x - W) + ',' + (yF - L) + ' ' + (x + W) + ',' + (yF - L));
      }
    };
  };
})();
