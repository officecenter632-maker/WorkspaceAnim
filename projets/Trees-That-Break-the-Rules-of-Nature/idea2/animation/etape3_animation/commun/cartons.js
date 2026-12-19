/* Éléments faits en code de l'idée 2 (jamais en images) : feuille de calendrier, bandeau / carton de texte, transition verticale floue.
   Écrits une seule fois ici ; placés dans la couche « code » (ils ne zooment pas avec le décor). Tout est fonction du temps t. */
(function () {
  var A = window.Anim, F = A.facile, TAU = 2 * Math.PI;
  var POLICE = "font-family:'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif;font-weight:800;";
  var OMBRE = 'box-shadow:0 10px 26px rgba(0,0,0,.28);';

  /* texte écrit progressivement : chaque caractère est un <span> dont l'opacité dépend de l'instant.
     mode 'lettres' : un caractère à intervalle régulier ; 'mots' : un mot entier à l'instant donné (instants = liste, un par mot). */
  function texteEcrit(parent, css, texte, o) {
    var ligne = A.el('div', css + 'white-space:pre;', parent), car = [];
    texte.split('').forEach(function (c, i) {
      var s = A.el('span', 'opacity:0;', ligne); s.textContent = c; car.push(s);
    });
    var mots = []; var n = 0;
    texte.split(' ').forEach(function (w, wi) { mots.push({ a: n, b: n + w.length }); n += w.length + 1; });
    return {
      el: ligne,
      maj: function (t) {
        car.forEach(function (s, i) {
          var vu;
          if (o.instants) { var wi = 0; mots.forEach(function (w, k) { if (i >= w.a && i <= w.b) wi = k; }); vu = t >= o.instants[wi] ? 1 : 0; }
          else vu = t >= o.t0 + (i / texte.length) * o.d ? 1 : 0;
          s.style.opacity = vu;
        });
      }
    };
  }

  /* décalage d'entrée depuis un bord : de = haut | bas | gauche | droite, cx, cy = centre, w, h = taille de l'élément */
  function hors(de, cx, cy, w, h) {
    if (de === 'haut') return { x: 0, y: -(cy + h) };
    if (de === 'bas') return { x: 0, y: A.H - cy + h };
    if (de === 'gauche') return { x: -(cx + w), y: 0 };
    return { x: A.L - cx + w, y: 0 };
  }

  /* calendrier_2006 : feuille blanche, bandeau rouge avec deux anneaux, année en gras. Tombe d'en haut et rebondit à o.t0, puis se balance de ±2°.
     o = { cx, cy, h (px), texte, t0, d, sortie {t0,d} } */
  A.creerCalendrier = function (parent, o) {
    var w = Math.round(o.h * 0.9);
    var boite = A.el('div', 'position:absolute;left:' + (o.cx - w / 2) + 'px;top:' + (o.cy - o.h / 2) + 'px;width:' + w + 'px;height:' + o.h + 'px;opacity:0;transform-origin:50% 0;', parent);
    var feuille = A.el('div', 'position:absolute;inset:0;background:#FCFCF7;border-radius:16px;overflow:hidden;' + OMBRE, boite);
    var bande = A.el('div', 'position:absolute;left:0;top:0;right:0;height:' + Math.round(o.h * 0.30) + 'px;background:#DA4742;', feuille);
    [0.28, 0.72].forEach(function (f) {
      A.el('div', 'position:absolute;top:' + Math.round(o.h * 0.07) + 'px;left:' + Math.round(w * f - o.h * 0.035) + 'px;width:' + Math.round(o.h * 0.07) + 'px;height:' + Math.round(o.h * 0.07) + 'px;border-radius:50%;background:#FCFCF7;', bande);
    });
    var an = A.el('div', 'position:absolute;left:0;right:0;top:' + Math.round(o.h * 0.30) + 'px;bottom:0;display:flex;align-items:center;justify-content:center;color:#15151C;font-size:' + Math.round(o.h * 0.27) + 'px;letter-spacing:-1px;' + POLICE, feuille);
    an.textContent = o.texte;
    var dist = o.cy + o.h;
    return {
      maj: function (t) {
        var e = F.rebond(A.prog(t, o.t0, o.d)), sor = F.entree3(A.prog(t, o.sortie.t0, o.sortie.d));
        var y = -dist * (1 - e) + A.H * 1.2 * sor;
        var bal = t > o.t0 + o.d ? 2 * Math.sin(TAU * (t - o.t0 - o.d) / 2.6 + 0.6) * Math.min(1, (t - o.t0 - o.d) / 0.5) : 0;
        boite.style.opacity = t < o.t0 ? 0 : 1;
        boite.style.transform = 'translate(0,' + y + 'px) rotate(' + bal + 'deg)';
      }
    };
  };

  /* carton de texte (bandeau d'une ligne ou carton à plusieurs lignes). Entre depuis un bord avec un rebond, texte écrit lettre par lettre ou mot par mot,
     flotte de ±0,5 % de la hauteur de l'écran. o = { cx, cy (centre, px), fond, rayon, pad, lignes:[{texte, taille, couleur, t0, d | instants}],
     entree {t0, d, de}, sortie {t0, d, vers} } */
  A.creerCarton = function (parent, o) {
    var boite = A.el('div', 'position:absolute;left:' + o.cx + 'px;top:' + o.cy + 'px;opacity:0;box-sizing:border-box;padding:' + (o.pad || '12px 30px') + ';background:' + (o.fond || '#FCFCF7') + ';border-radius:' + (o.rayon || 18) + 'px;text-align:center;' + OMBRE + POLICE, parent);
    var ecr = [];
    o.lignes.forEach(function (l) {
      var cadre = A.el('div', 'font-size:' + l.taille + 'px;line-height:' + Math.round(l.taille * 1.22) + 'px;color:' + l.couleur + ';letter-spacing:' + (l.ls || 0) + 'px;', boite);
      ecr.push(texteEcrit(cadre, '', l.texte, l));
    });
    var w = 0, h = 0;
    return {
      maj: function (t) {
        if (!w) { w = boite.offsetWidth; h = boite.offsetHeight; }
        var ent = F.rebond(A.prog(t, o.entree.t0, o.entree.d)), sor = F.entree3(A.prog(t, o.sortie ? o.sortie.t0 : 9999, o.sortie ? o.sortie.d : 1));
        var a = hors(o.entree.de, o.cx, o.cy, w, h), b = hors(o.sortie ? o.sortie.vers : 'haut', o.cx, o.cy, w, h);
        var flotte = t > o.entree.t0 + o.entree.d ? 0.005 * A.H * Math.sin(TAU * t / 3.8 + o.cx) : 0;
        boite.style.opacity = t < o.entree.t0 ? 0 : 1;
        boite.style.transform = 'translate(-50%,-50%) translate(' + (a.x * (1 - ent) + b.x * sor) + 'px,' + (a.y * (1 - ent) + b.y * sor + flotte) + 'px)';
        ecr.forEach(function (e) { e.maj(t); });
      }
    };
  };

  /* Transition « glissement vertical flou » (1 -> 2) : le plan sortant glisse vers le bas en se floutant dans le sens vertical, le plan entrant
     arrive d'en haut en se précisant. bloc = div du plan (dans le monde, donc la caméra continue d'osciller par-dessus).
     A.transitionVerticale(bloc, t, t0, d, 'sortie' | 'entree') : un filtre propre à chaque bloc. */
  var NS = 'http://www.w3.org/2000/svg', nf = 0;
  function filtreDe(bloc) {
    if (bloc._flou) return bloc._flou;
    var id = 'flouV' + (nf++), svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', 0); svg.setAttribute('height', 0); svg.style.position = 'absolute';
    var f = document.createElementNS(NS, 'filter'); f.setAttribute('id', id);
    f.setAttribute('x', '-5%'); f.setAttribute('y', '-30%'); f.setAttribute('width', '110%'); f.setAttribute('height', '160%');
    var g = document.createElementNS(NS, 'feGaussianBlur'); g.setAttribute('stdDeviation', '0 0');
    f.appendChild(g); svg.appendChild(f); document.body.appendChild(svg);
    bloc._flou = { id: id, g: g }; return bloc._flou;
  }
  A.transitionVerticale = function (bloc, t, t0, d, sens) {
    var p = A.prog(t, t0, d), dec, fl;
    if (sens === 'sortie') { dec = F.entree3(p) * A.H; fl = 18 * Math.sin(Math.PI * Math.min(1, p * 1.15)); if (p >= 1) fl = 0; }
    else { var r = 1 - F.sortie3(p); dec = -r * A.H; fl = 18 * r; }
    bloc.style.transform = 'translateY(' + dec + 'px)';
    if (fl > 0.05) { var f = filtreDe(bloc); f.g.setAttribute('stdDeviation', '0 ' + fl.toFixed(2)); bloc.style.filter = 'url(#' + f.id + ')'; }
    else bloc.style.filter = 'none';
  };
})();
