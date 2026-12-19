/* Éléments faits en code (cartes, compteurs, pictogrammes) : HTML / CSS / SVG dessinés ici, jamais en images.
   Ils ne zooment pas avec le décor : ils sont placés sur l'écran (calque « code »). */
(function () {
  var A = window.Anim, F = A.facile, TAU = 2 * Math.PI;
  var POLICE = "font-family:'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif;font-weight:800;";

  /* compteur_menages : carte blanche, grand chiffre qui défile, 3e ligne qui se déplie.
     o = { x, y, w (px), entree {t0,d}, compte {t0,d,vers}, ligne3 {t0}, sortie {t0,d} } */
  A.creerCompteur = function (parent, o) {
    var carte = A.el('div', 'position:absolute;left:' + o.x + 'px;top:' + o.y + 'px;width:' + o.w + 'px;box-sizing:border-box;padding:12px 28px 12px;background:#fff;border-radius:24px;color:#1b2433;opacity:0;' + POLICE, parent);
    var nombre = A.el('div', 'font-size:76px;line-height:80px;letter-spacing:-1px;font-variant-numeric:tabular-nums;', carte);
    var unite = A.el('div', 'font-size:24px;line-height:28px;color:#4a5568;letter-spacing:.5px;', carte);
    unite.textContent = 'MILLION RENTER HOUSEHOLDS';
    var pli = A.el('div', 'overflow:hidden;height:0;', carte);
    var ligne3 = A.el('div', 'font-size:24px;line-height:30px;color:#d63a3a;padding-top:6px;letter-spacing:.3px;white-space:nowrap;', pli);
    ligne3.textContent = 'MORE THAN HALF OF INCOME ON RENT';
    var hLigne3 = 36;
    return {
      maj: function (t) {
        var ent = F.rebond(A.prog(t, o.entree.t0, o.entree.d)), sor = F.entree3(A.prog(t, o.sortie.t0, o.sortie.d));
        /* la carte glisse depuis le bord gauche, se pose avec un léger rebond ; à la sortie elle repart à gauche */
        var dx = -(o.x + o.w + 40) * (1 - ent) - (o.x + o.w + 40) * sor;
        /* vie : flotte d'environ 0,5 % de la hauteur de l'écran, lentement */
        var flotte = t > o.entree.t0 + o.entree.d ? 0.005 * A.H * Math.sin(TAU * t / 3.8) : 0;
        carte.style.opacity = t < o.entree.t0 ? 0 : 1 - sor;
        carte.style.transform = 'translate(' + dx + 'px,' + flotte + 'px)';
        carte.style.boxShadow = '0 ' + (10 + flotte) + 'px ' + (28 + flotte) + 'px rgba(0,0,0,.28)';
        /* le nombre défile vite puis ralentit, et s'arrête net sur la valeur */
        var c = F.sortie4(A.prog(t, o.compte.t0, o.compte.d));
        nombre.textContent = (o.compte.vers * c).toFixed(1);
        /* 3e ligne : la carte s'allonge vers le bas, le texte apparaît de gauche à droite */
        var u = A.prog(t, o.ligne3.t0, 0.9), pliP = F.sortie3(A.clamp(u / 0.4, 0, 1)), txt = A.clamp((u - 0.35) / 0.65, 0, 1);
        pli.style.height = (hLigne3 * pliP) + 'px';
        ligne3.style.clipPath = 'inset(0 ' + (100 - 100 * txt) + '% 0 0)';
      }
    };
  };

  /* icones_menages : pictogrammes maison, entrée en cascade de gauche à droite, balancement et pulsation.
     o = { x, y, pas, taille, t0, ecart, rouges:[indices], sortie {t0,d} } */
  var MAISON = '<svg viewBox="0 0 100 100" width="100%" height="100%"><path d="M50 8 L94 46 L84 46 L84 92 L16 92 L16 46 L6 46 Z" fill="FOND" stroke="#1b2433" stroke-width="6" stroke-linejoin="round"/><rect x="40" y="60" width="20" height="32" rx="3" fill="#1b2433"/><rect x="66" y="16" width="10" height="22" fill="FOND" stroke="#1b2433" stroke-width="6" stroke-linejoin="round"/></svg>';
  A.creerIcones = function (parent, o) {
    var n = o.n, items = [];
    for (var i = 0; i < n; i++) {
      var rouge = o.rouges.indexOf(i) >= 0;
      var cell = A.el('div', 'position:absolute;left:' + (o.x + i * o.pas) + 'px;top:' + o.y + 'px;width:' + o.taille + 'px;height:' + o.taille + 'px;opacity:0;transform-origin:50% 100%;', parent);
      cell.innerHTML = MAISON.replace(/FOND/g, rouge ? '#e0443e' : '#f5a623');
      items.push({ el: cell, rouge: rouge, i: i });
    }
    return {
      maj: function (t) {
        var sor = F.entree3(A.prog(t, o.sortie.t0, o.sortie.d));
        items.forEach(function (it) {
          var t0 = o.t0 + it.i * o.ecart, e = F.rebond(A.prog(t, t0, 0.5));
          var vu = t >= t0 ? 1 : 0;
          /* poussé du bas avec un petit rebond ; ensuite balancement de ±3° à son propre rythme */
          var y = (1 - e) * (o.taille * 0.7);
          var rot = t > t0 + 0.5 ? 3 * Math.sin(TAU * t / (2.6 + it.i * 0.37) + it.i * 1.3) : 0;
          var pulse = it.rouge && t > t0 + 0.5 ? 1 + 0.02 * Math.sin(TAU * t / 1.1 + it.i) : 1;
          /* à la sortie : tous se réduisent vers leur centre */
          var sc = pulse * (1 - sor);
          it.el.style.opacity = vu ? Math.min(1, e * 4) : 0;
          it.el.style.transform = 'translateY(' + y + 'px) rotate(' + rot + 'deg) scale(' + sc + ')';
          it.el.style.transformOrigin = sor > 0 ? '50% 50%' : '50% 100%';
        });
      }
    };
  };

  /* carton : carte blanche à coins arrondis, texte sombre en gras qui s'écrit lettre par lettre.
     o = { x, y (centre, px), h (hauteur px), texte, entree {t0,d,de:'haut'|'droite'|'gauche'}, ecriture {t0,d}, sortie {t0} (facultatif) }
     Ajout de l'idée (compatible : n'existe pas dans le moteur commun 1.1). */
  A.creerCarton = function (parent, o) {
    var fs = Math.round(o.h * 0.56), padx = Math.round(o.h * 0.42);
    var carte = A.el('div', 'position:absolute;left:0;top:0;height:' + o.h + 'px;box-sizing:border-box;padding:0 ' + padx + 'px;display:flex;align-items:center;background:#F8F8FC;border-radius:' + Math.round(o.h * 0.26) + 'px;color:#000007;white-space:nowrap;font-size:' + fs + 'px;letter-spacing:-0.5px;opacity:0;' + POLICE, parent);
    var lettres = [];
    for (var i = 0; i < o.texte.length; i++) {
      var c = o.texte.charAt(i), sp = A.el('span', 'opacity:0;white-space:pre;', carte);
      sp.textContent = c; lettres.push(sp);
    }
    var dim = null;
    return {
      maj: function (t) {
        if (!dim) { dim = { w: carte.offsetWidth }; }
        var e = F.rebond(A.prog(t, o.entree.t0, o.entree.d));
        var gauche = o.x - dim.w / 2, haut = o.y - o.h / 2, dx = 0, dy = 0;
        if (o.entree.de === 'haut') dy = -(haut + o.h + 30) * (1 - e);
        else if (o.entree.de === 'droite') dx = (A.L - gauche + 30) * (1 - e);
        else dx = -(gauche + dim.w + 30) * (1 - e);
        var flotte = t > o.entree.t0 + o.entree.d ? 0.005 * A.H * Math.sin(TAU * (t - o.entree.t0) / 3.6) : 0;
        var visible = t >= o.entree.t0 && (o.sortie === undefined || t < o.sortie.t0);
        carte.style.opacity = visible ? 1 : 0;
        carte.style.transform = 'translate(' + (gauche + dx) + 'px,' + (haut + dy + flotte) + 'px)';
        carte.style.boxShadow = '0 ' + (8 + flotte) + 'px 24px rgba(0,0,0,.28)';
        var n = o.texte.length, u = A.prog(t, o.ecriture.t0, o.ecriture.d) * n;
        for (var i = 0; i < n; i++) lettres[i].style.opacity = i < Math.floor(u + 0.0001) ? 1 : 0;
      }
    };
  };

  /* trait_niveau : trait horizontal fin qui se trace de x1 vers x2 à la hauteur y (px), pastille au départ, léger scintillement.
     o = { x1, x2, y, t0, d, sortie {t0} (facultatif) }
     Ajout de l'idée (compatible : n'existe pas dans le moteur commun). */
  var lisse = function (u) { return u * u * (3 - 2 * u); };
  A.creerNiveau = function (parent, o) {
    var svg = A.el('div', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;opacity:0;filter:drop-shadow(0 1px 2px rgba(248,248,252,.9));', parent);
    svg.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="' + A.L + '" height="' + A.H + '" viewBox="0 0 ' + A.L + ' ' + A.H + '">' +
      '<line x1="' + o.x1 + '" y1="' + o.y + '" x2="' + o.x1 + '" y2="' + o.y + '" stroke="#000007" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="' + o.x1 + '" cy="' + o.y + '" r="7" fill="#000007"/><line class="fin" x1="' + o.x1 + '" y1="' + (o.y - 14) + '" x2="' + o.x1 + '" y2="' + (o.y + 14) + '" stroke="#000007" stroke-width="4" stroke-linecap="round"/></svg>';
    var ligne = svg.querySelector('line'), fin = svg.querySelector('.fin');
    return {
      maj: function (t) {
        var u = lisse(A.prog(t, o.t0, o.d)), x = o.x1 + (o.x2 - o.x1) * u;
        ligne.setAttribute('x2', x); fin.setAttribute('x1', x); fin.setAttribute('x2', x);
        fin.style.opacity = u > 0.98 ? 1 : 0;
        var vu = t >= o.t0 && (o.sortie === undefined || t < o.sortie.t0);
        svg.style.opacity = vu ? 0.95 + 0.05 * Math.sin(TAU * (t - o.t0) / 1.7) : 0;
      }
    };
  };

  /* cote_verticale : trait vertical sombre avec une flèche à chaque bout, traits d'appel clairs, texte tourné dans une pastille claire.
     o = { x, yBas, yHaut, appelBas {x}, appelHaut {x}, texte, t0, d (tracé de bas en haut), texteT0, texteD, sortie {t0} (facultatif) }
     Ajout de l'idée (compatible : n'existe pas dans le moteur commun). */
  A.creerCote = function (parent, o) {
    var cadre = A.el('div', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;opacity:0;', parent);
    var g = 18, w = 11;
    cadre.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="' + A.L + '" height="' + A.H + '" viewBox="0 0 ' + A.L + ' ' + A.H + '">' +
      '<g style="filter:drop-shadow(0 1px 3px rgba(0,0,0,.45))" stroke="#F8F8FC" stroke-width="3" stroke-linecap="round">' +
      '<line class="ab" x1="' + (o.x - 14) + '" y1="' + o.yBas + '" x2="' + o.appelBas.x + '" y2="' + o.yBas + '"/>' +
      '<line class="ah" x1="' + (o.x - 14) + '" y1="' + o.yHaut + '" x2="' + o.appelHaut.x + '" y2="' + o.yHaut + '"/></g>' +
      '<g style="filter:drop-shadow(0 0 2px rgba(248,248,252,.9))"><line class="v" x1="' + o.x + '" y1="' + o.yBas + '" x2="' + o.x + '" y2="' + o.yBas + '" stroke="#000007" stroke-width="4"/>' +
      '<polygon class="fb" fill="#000007" points="' + o.x + ',' + o.yBas + ' ' + (o.x - w) + ',' + (o.yBas - g) + ' ' + (o.x + w) + ',' + (o.yBas - g) + '"/>' +
      '<polygon class="fh" fill="#000007" points="0,0"/></g></svg>';
    var v = cadre.querySelector('.v'), fh = cadre.querySelector('.fh'), ab = cadre.querySelector('.ab'), ah = cadre.querySelector('.ah');
    var h = Math.round(0.052 * A.H);
    var pastille = A.el('div', 'position:absolute;left:0;top:0;padding:4px 18px;background:#F8F8FC;border-radius:' + Math.round(h * 0.3) + 'px;color:#000007;white-space:nowrap;font-size:' + Math.round(h * 0.6) + 'px;line-height:' + h + 'px;opacity:0;box-shadow:0 4px 14px rgba(0,0,0,.28);' + POLICE, cadre);
    pastille.textContent = o.texte;
    var ym = (o.yBas + o.yHaut) / 2, dim = null;
    return {
      maj: function (t) {
        var u = lisse(A.prog(t, o.t0, o.d)), y = o.yBas + (o.yHaut - o.yBas) * u;
        v.setAttribute('y2', y);
        fh.setAttribute('points', o.x + ',' + y + ' ' + (o.x - w) + ',' + (y + g) + ' ' + (o.x + w) + ',' + (y + g));
        fh.style.opacity = u > 0.02 ? 1 : 0;
        ab.style.opacity = A.clamp(u * 6, 0, 1); ah.style.opacity = A.clamp((u - 0.8) * 5, 0, 1);
        if (!dim) dim = { w: pastille.offsetWidth, h: pastille.offsetHeight };
        pastille.style.transform = 'translate(' + (o.x - dim.w / 2) + 'px,' + (ym - dim.h / 2) + 'px) rotate(-90deg)';
        pastille.style.transformOrigin = dim.w / 2 + 'px ' + dim.h / 2 + 'px';
        pastille.style.opacity = A.prog(t, o.texteT0, o.texteD);
        var vu = t >= o.t0 && (o.sortie === undefined || t < o.sortie.t0);
        cadre.style.opacity = vu ? 0.95 + 0.05 * Math.sin(TAU * (t - o.t0) / 1.7) : 0;
      }
    };
  };

  /* eau_ondulee : fait onduler l'eau d'un décor SVG fixe. L'image du décor est recopiée en bandes horizontales (de yHaut au bas de l'écran),
     chaque bande glisse latéralement (sinusoïde, période et phase propres) : les reflets semblent bouger, sans hasard (fonction de t).
     o = { src, yHaut (px), bandes (6), amp (px, 7), periode (s, 4.2) }
     À poser dans le monde, juste après l'image du décor et avant les objets posés dessus.
     Ajout de l'idée (compatible : n'existe pas dans le moteur commun). */
  A.creerEau = function (parent, o) {
    var n = o.bandes || 6, amp = o.amp === undefined ? 7 : o.amp, per = o.periode || 4.2, h = (A.H - o.yHaut) / n, bandes = [];
    for (var i = 0; i < n; i++) {
      var y0 = o.yHaut + i * h, haut = Math.round(y0), bas = Math.round(A.H - (y0 + h) - 0);
      var b = A.el('img', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;clip-path:inset(' + haut + 'px 0 ' + Math.max(0, bas) + 'px 0);', parent);
      b.src = o.src; b.draggable = false; bandes.push(b);
    }
    return {
      maj: function (t) {
        for (var i = 0; i < n; i++) {
          var k = 0.6 + 0.4 * (i + 1) / n;   /* plus fort vers le premier plan */
          var dx = amp * k * (0.65 * Math.sin(TAU * t / (per + 0.37 * i) + 1.3 * i) + 0.35 * Math.sin(TAU * t / (per * 0.6 + 0.2 * i) + 2.1 * i));
          bandes[i].style.transform = 'translateX(' + dx.toFixed(2) + 'px)';
        }
      }
    };
  };
})();
