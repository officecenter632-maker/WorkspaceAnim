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

  /* cote_horizontale : trait crème qui s'étire depuis le centre vers les deux bords, flèche à chaque bout, étiquette orange qui grossit avec rebond.
     Se pose dans le repère du décor (parent = groupe du décor) : elle suit donc la poussée et le glissement de la caméra.
     o = { xG, xD, y (px, repère du décor), epaisseur, texte, haut (px du texte), t0, d, etiquette {t0,d}, sortie {t0,d} } */
  A.commun.coteHorizontale = function (parent, o) {
    var NS = 'http://www.w3.org/2000/svg', cx = (o.xG + o.xD) / 2, fl = o.epaisseur * 4.2;
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', A.L); svg.setAttribute('height', A.H);
    svg.style.cssText = 'position:absolute;left:0;top:0;overflow:visible;pointer-events:none;';
    parent.appendChild(svg);
    function el(n, a) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); svg.appendChild(e); return e; }
    var trait = el('rect', { fill: '#FDF7D1' }), fG = el('polygon', { fill: '#FDF7D1' }), fD = el('polygon', { fill: '#FDF7D1' });
    var eti = A.el('div', 'position:absolute;left:' + cx + 'px;top:' + (o.y - o.haut * 2.1) + 'px;transform-origin:50% 100%;opacity:0;white-space:nowrap;box-sizing:border-box;padding:' + Math.round(o.haut * 0.3) + 'px ' + Math.round(o.haut * 0.7) + 'px;background:#D28F0B;color:#FDF7D1;font:800 ' + o.haut + 'px/1.1 \'Inter\',\'Segoe UI\',\'Helvetica Neue\',Arial,sans-serif;', parent);
    eti.textContent = o.texte;
    var demi = 0;
    return {
      maj: function (t) {
        var p = F.sortie3(A.prog(t, o.t0, o.d)), sor = F.entree3(A.prog(t, o.sortie.t0, o.sortie.d));
        var vu = t >= o.t0 && sor < 1 ? 1 : 0;
        svg.style.opacity = vu * (1 - sor);
        var h = (o.xD - o.xG) / 2 * p, pal = 1 + (t > o.t0 + o.d ? 0.04 * Math.sin(TAU * t / 0.9) : 0), f = fl * pal;
        trait.setAttribute('x', cx - h); trait.setAttribute('width', 2 * h);
        trait.setAttribute('y', o.y - o.epaisseur / 2); trait.setAttribute('height', o.epaisseur);
        var g = cx - h, d = cx + h, a = f * 0.9;
        fG.setAttribute('points', g + ',' + o.y + ' ' + (g + f * 1.4) + ',' + (o.y - a) + ' ' + (g + f * 1.4) + ',' + (o.y + a));
        fD.setAttribute('points', d + ',' + o.y + ' ' + (d - f * 1.4) + ',' + (o.y - a) + ' ' + (d - f * 1.4) + ',' + (o.y + a));
        var e = F.rebond(A.prog(t, o.etiquette.t0, o.etiquette.d));
        eti.style.opacity = (t < o.etiquette.t0 ? 0 : 1) * (1 - sor);
        eti.style.transform = 'translateX(-50%) scale(' + Math.max(0, e) + ')';
      }
    };
  };

  /* fiche_record : carte blanche collée au bord gauche ; le texte s'écrit lettre par lettre, « single-stem » se souligne en orange, un tampon (rond orange, coche) tombe à la fin.
     o = { x, y, haut (px), ligne1:['Largest ', 'single-stem', ' tree on Earth'], ligne2:'by volume', entree {t0,d}, ecrit {t0,d}, ecrit2 {t0,d}, souligne {t0,d}, tampon {t0,d}, sortie {t0,d} } */
  A.commun.ficheRecord = function (parent, o) {
    var carte = A.el('div', 'position:absolute;left:' + o.x + 'px;top:' + o.y + 'px;box-sizing:border-box;padding:16px 36px 18px 30px;background:#FCFFFC;border-radius:0 26px 26px 0;opacity:0;white-space:nowrap;' + POLICE, parent);
    var h = o.haut, lettres = [], ligne1 = A.el('div', 'font-size:' + h + 'px;line-height:' + Math.round(h * 1.25) + 'px;', carte), souligne;
    o.ligne1.forEach(function (mot, i) {
      var sp = A.el('span', 'position:relative;display:inline-block;white-space:pre;', ligne1);
      for (var k = 0; k < mot.length; k++) { var c = A.el('span', 'visibility:hidden;white-space:pre;', sp); c.textContent = mot[k]; lettres.push(c); }
      if (i === 1) souligne = A.el('div', 'position:absolute;left:0;right:0;bottom:-2px;height:' + Math.max(4, Math.round(h * 0.13)) + 'px;background:#D28F0B;transform-origin:0 50%;transform:scaleX(0);', sp);
    });
    var ligne2 = A.el('div', 'font-size:' + Math.round(h * 1.5) + 'px;line-height:' + Math.round(h * 1.7) + 'px;letter-spacing:-.5px;', carte), l2 = [];
    for (var k = 0; k < o.ligne2.length; k++) { var c2 = A.el('span', 'visibility:hidden;white-space:pre;', ligne2); c2.textContent = o.ligne2[k]; l2.push(c2); }
    var tampon = A.el('div', 'position:absolute;right:-18px;top:-22px;width:' + Math.round(h * 1.9) + 'px;height:' + Math.round(h * 1.9) + 'px;border-radius:50%;background:#D28F0B;opacity:0;', carte);
    tampon.innerHTML = '<svg viewBox="0 0 40 40" width="100%" height="100%"><path d="M10 21 L17 28 L30 12" fill="none" stroke="#FDF7D1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var largeur = 0;
    function reveler(tab, t, d, t0) { var n = Math.floor(tab.length * A.prog(t, t0, d) + 1e-6); for (var i = 0; i < tab.length; i++) tab[i].style.visibility = i < n ? 'visible' : 'hidden'; }
    return {
      maj: function (t) {
        var ent = F.rebond(A.prog(t, o.entree.t0, o.entree.d)), sor = F.entree3(A.prog(t, o.sortie.t0, o.sortie.d));
        if (!largeur) largeur = carte.offsetWidth;
        var dx = -(largeur + 40) * (1 - ent) - (largeur + 40) * sor;
        var flotte = t > o.entree.t0 + o.entree.d ? 0.004 * A.H * Math.sin(TAU * t / 3.6) : 0;
        carte.style.opacity = t < o.entree.t0 ? 0 : 1;
        carte.style.transform = 'translate(' + dx + 'px,' + flotte + 'px)';
        carte.style.boxShadow = '0 ' + (8 + flotte) + 'px 24px rgba(0,0,0,.22)';
        reveler(lettres, t, o.ecrit.d, o.ecrit.t0); reveler(l2, t, o.ecrit2.d, o.ecrit2.t0);
        souligne.style.transform = 'scaleX(' + F.sortie3(A.prog(t, o.souligne.t0, o.souligne.d)) + ')';
        var tp = A.prog(t, o.tampon.t0, o.tampon.d), e = F.rebond(tp);
        tampon.style.opacity = t < o.tampon.t0 ? 0 : 1;
        tampon.style.transform = 'rotate(' + (-14 + 14 * F.sortie3(tp)) + 'deg) scale(' + (3 - 2 * e) + ')';
      }
    };
  };
})();
