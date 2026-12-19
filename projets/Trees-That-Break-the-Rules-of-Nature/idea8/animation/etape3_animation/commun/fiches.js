/* Éléments en code partagés par les beats de l'idée 8 : fiche de chiffre (carte blanche) et cote.
   Style repris de references_code/ (carte blanche #FCFFFC, texte noir #0C0F0E en gras, trait orange #D28F0B). Aucune image. */
(function () {
  var A = window.Anim, F = A.facile, TAU = 2 * Math.PI;
  var POLICE = "font-family:'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif;font-weight:800;color:#0C0F0E;";

  /* fiche_nombre : carte blanche à coins arrondis collée au bord gauche ; le nombre défile de 0 à `vers`.
     o = { x, y (px, coin haut gauche final), avant:'Height:', petit:'roughly', apres:'feet', haut (px, hauteur du grand nombre),
           entree {t0,d}, compte {t0,d,vers}, sortie {t0,d} } */
  A.commun.fiche = function (parent, o) {
    var carte = A.el('div', 'position:absolute;left:' + o.x + 'px;top:' + o.y + 'px;box-sizing:border-box;padding:14px 34px 14px 30px;background:#FCFFFC;border-radius:0 26px 26px 0;opacity:0;white-space:nowrap;' + POLICE, parent);
    var h = o.haut;
    var l1 = A.el('div', 'font-size:' + Math.round(h * 0.5) + 'px;line-height:' + Math.round(h * 0.6) + 'px;letter-spacing:.3px;', carte);
    l1.textContent = o.avant;
    var l2 = A.el('div', 'display:flex;align-items:baseline;gap:' + Math.round(h * 0.22) + 'px;', carte);
    var petit = A.el('span', 'font-size:' + Math.round(h * 0.45) + 'px;', l2); petit.textContent = o.petit;
    var nombre = A.el('span', 'font-size:' + h + 'px;line-height:' + Math.round(h * 1.1) + 'px;font-variant-numeric:tabular-nums;letter-spacing:-1px;', l2);
    var unite = A.el('span', 'font-size:' + Math.round(h * 0.5) + 'px;', l2); unite.textContent = o.apres;
    var largeur = 0;
    return {
      maj: function (t) {
        var ent = F.rebond(A.prog(t, o.entree.t0, o.entree.d)), sor = F.entree3(A.prog(t, o.sortie.t0, o.sortie.d));
        if (!largeur) largeur = carte.offsetWidth;
        var dx = -(largeur + 40) * (1 - ent) - (largeur + 40) * sor;
        var flotte = t > o.entree.t0 + o.entree.d ? 0.004 * A.H * Math.sin(TAU * t / 3.6) : 0;
        carte.style.opacity = t < o.entree.t0 ? 0 : 1;
        carte.style.transform = 'translate(' + dx + 'px,' + flotte + 'px)';
        carte.style.boxShadow = '0 ' + (8 + flotte) + 'px 24px rgba(0,0,0,.22)';
        var c = F.sortie4(A.prog(t, o.compte.t0, o.compte.d));
        nombre.textContent = Math.round(o.compte.vers * c).toLocaleString('en-US');
      }
    };
  };

  /* cote_verticale : trait orange qui se dessine de bas en haut, repère horizontal à chaque bout, repères qui palpitent.
     o = { x, yBas, yHaut (px écran), epaisseur, repere (px), t0, d, sortie {t0,d} } */
  A.commun.coteVerticale = function (parent, o) {
    var NS = 'http://www.w3.org/2000/svg', w = o.repere * 1.6;
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', A.L); svg.setAttribute('height', A.H);
    svg.style.cssText = 'position:absolute;left:0;top:0;overflow:visible;pointer-events:none;';
    parent.appendChild(svg);
    function r(x, y, w2, h2) { var e = document.createElementNS(NS, 'rect'); e.setAttribute('fill', '#D28F0B'); svg.appendChild(e); return e; }
    var trait = r(), bas = r(), haut = r();
    return {
      maj: function (t) {
        var p = F.sortie3(A.prog(t, o.t0, o.d)), sor = F.entree3(A.prog(t, o.sortie.t0, o.sortie.d));
        var vu = t >= o.t0 && sor < 1 ? 1 : 0;
        svg.style.opacity = vu * (1 - sor);
        var yPointe = o.yBas + (o.yHaut - o.yBas) * p;
        trait.setAttribute('x', o.x - o.epaisseur / 2); trait.setAttribute('width', o.epaisseur);
        trait.setAttribute('y', yPointe); trait.setAttribute('height', Math.max(0, o.yBas - yPointe));
        var pal = 1 + (t > o.t0 + o.d ? 0.04 * Math.sin(TAU * t / 0.9) : 0);
        var lg = o.repere * pal;
        bas.setAttribute('x', o.x - lg / 2); bas.setAttribute('width', lg); bas.setAttribute('y', o.yBas - o.epaisseur / 2); bas.setAttribute('height', o.epaisseur);
        haut.setAttribute('x', o.x - lg / 2); haut.setAttribute('width', lg); haut.setAttribute('y', yPointe - o.epaisseur / 2); haut.setAttribute('height', o.epaisseur);
      }
    };
  };
})();
