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

  /* plafond_physique : ligne pointillée blanche qui se dessine de gauche à droite, puis s'allume (trait plein, bande de verre qui s'épaissit).
     o = { x1, x2, y (px), t0, d (dessin), allume (instant), sortie {t0,d} } */
  A.creerPlafond = function (parent, o) {
    var L = o.x2 - o.x1, ep = 0.01 * A.H, BLANC = '253,253,251';
    var cont = A.el('div', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;opacity:0;pointer-events:none;', parent);
    var bande = A.el('div', 'position:absolute;left:' + o.x1 + 'px;top:' + (o.y + ep / 2) + 'px;width:' + L + 'px;height:0;background:linear-gradient(to bottom,rgba(' + BLANC + ',.42),rgba(' + BLANC + ',0));', cont);
    var svg = A.el('div', 'position:absolute;left:' + o.x1 + 'px;top:' + (o.y - ep / 2) + 'px;width:' + L + 'px;height:' + ep + 'px;', cont);
    svg.innerHTML = '<svg width="' + L + '" height="' + ep + '" viewBox="0 0 ' + L + ' ' + ep + '"><line x1="0" y1="' + ep / 2 + '" x2="' + L + '" y2="' + ep / 2 + '" stroke="#FDFDFB" stroke-width="' + ep + '" stroke-linecap="butt"/></svg>';
    var ligne = svg.querySelector('line');
    return {
      maj: function (t) {
        var p = F.sortie3(A.prog(t, o.t0, o.d)), u = F.sortie3(A.prog(t, o.allume, 0.3)), sor = F.entree3(A.prog(t, o.sortie.t0, o.sortie.d));
        var clip = 'inset(0 ' + (100 - 100 * p) + '% 0 0)';
        bande.style.clipPath = clip; svg.style.clipPath = clip;
        /* trait : pointillé qui devient plein ; pulse (50 % à 90 %) puis plein à l'allumage ; glisse de 4 px */
        ligne.setAttribute('stroke-dasharray', u >= 1 ? 'none' : (24 + 400 * u) + ' ' + (16 * (1 - u)));
        var pulse = 0.7 + 0.2 * Math.sin(TAU * t / 1.6);
        svg.style.opacity = pulse + (1 - pulse) * u;
        var glisse = 4 * Math.sin(TAU * t / 3.2);
        svg.style.transform = 'translateY(' + glisse + 'px)';
        /* éclat à l'allumage */
        var eclat = u > 0 && u < 1 ? 26 * Math.sin(Math.PI * u) : 0;
        svg.style.filter = eclat > 0 ? 'drop-shadow(0 0 ' + eclat + 'px rgba(' + BLANC + ',.95))' : 'none';
        /* bande de verre : de 1 % à 3 % de la hauteur de l'écran, scintille doucement */
        bande.style.height = (A.H * (0.01 + 0.02 * u) - ep / 2) + 'px';
        bande.style.opacity = 0.85 + 0.15 * Math.sin(TAU * t / 1.9 + 1);
        bande.style.transform = 'translateY(' + glisse + 'px)';
        cont.style.opacity = t < o.t0 ? 0 : 1 - sor;
      }
    };
  };
  /* --- Idée 4, beat 2 : règle de hauteur et file de gouttes (ajouts, voir AMELIORATIONS.md) --- */
  function lisse(x) { return x * x * (3 - 2 * x); }
  function hex(c) { return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; }
  function melange(a, b, k) {
    var x = hex(a), y = hex(b);
    return '#' + [0, 1, 2].map(function (i) { return ('0' + Math.round(x[i] + (y[i] - x[i]) * k).toString(16)).slice(-2); }).join('');
  }

  /* regle_hauteur : tige verticale en segments réguliers, qui pousse du bas vers le haut, s'éclaire de haut en bas, puis s'assombrit.
     o = { x, yBas, yHaut (px), n, w (px), t0, d (pousse), eclaire {t0, d}, lourd {t0, d}, sortie {t0, d} } */
  A.creerRegle = function (parent, o) {
    var n = o.n || 14, w = o.w || 14, gap = 5, L = o.yBas - o.yHaut, h = (L - (n - 1) * gap) / n;
    var CLAIR = '#9FBB01', ECLAT = '#D3EC3C', SOMBRE = '#6E8200';
    var segs = [];
    for (var i = 0; i < n; i++) {
      var e = A.el('div', 'position:absolute;left:' + (o.x - w / 2) + 'px;top:' + (o.yBas - (i + 1) * h - i * gap) + 'px;width:' + w + 'px;height:' + h + 'px;transform-origin:50% 100%;opacity:0;pointer-events:none;', parent);
      segs.push(e);
    }
    return {
      maj: function (t) {
        var p = F.sortie3(A.prog(t, o.t0, o.d)), lourd = lisse(A.prog(t, o.lourd.t0, o.lourd.d));
        segs.forEach(function (e, i) {
          var vu = A.clamp(p * n - i, 0, 1);
          var pas = o.eclaire.d / n;
          var lit = lisse(A.prog(t, o.eclaire.t0 + (n - 1 - i) * pas, 0.15));
          var sor = F.entree3(A.prog(t, o.sortie.t0 + (n - 1 - i) * (o.sortie.d * 0.6 / n), o.sortie.d * 0.4));
          var largeur = w * (1 + 0.5 * lit);
          e.style.width = largeur + 'px'; e.style.left = (o.x - largeur / 2) + 'px';
          e.style.background = melange(melange(CLAIR, ECLAT, lit), SOMBRE, 0.85 * lourd);
          e.style.transform = 'scaleY(' + vu + ')';
          e.style.opacity = vu > 0 ? 1 - sor : 0;
        });
      }
    };
  };

  /* eau_montee : file de gouttes rondes qui monte le long d'un axe en ralentissant, attachée à un arbre qui se balance.
     La distance parcourue D(t) est intégrée une fois (table), chaque goutte j est née quand D = j * ecart : tout reste fonction de t.
     o = { x, yBas, yHaut, pied {x,y}, d (px), t0 (naissance), feuilles (1re goutte en haut), gravite, difficile, sortie {t0, d}, fin } */
  A.creerEau = function (parent, o) {
    var cont = A.el('div', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;pointer-events:none;transform-origin:' + o.pied.x + 'px ' + o.pied.y + 'px;', parent);
    var BLEU = '#22C0E3', ecart = 0.11, v0 = 1 / (o.feuilles - o.t0), pas = 1 / 240, tmax = o.fin + 1, N = Math.ceil(tmax / pas) + 1;
    var D = new Array(N), k;
    D[0] = 0;
    for (k = 1; k < N; k++) {
      var tt = k * pas, m = 1 - 0.75 * lisse(A.prog(tt, o.gravite, 0.4)) - 0.21 * lisse(A.prog(tt, o.difficile, 0.3));
      D[k] = D[k - 1] + (tt > o.t0 ? v0 * m * pas : 0);
    }
    function dist(t) { var f = A.clamp(t / pas, 0, N - 1), i = Math.floor(f); return i >= N - 1 ? D[N - 1] : D[i] + (D[i + 1] - D[i]) * (f - i); }
    function quand(cible) { for (var i = 0; i < N; i++) if (D[i] >= cible) return i * pas; return 1e9; }
    var M = Math.ceil(D[N - 1] / ecart) + 1, gouttes = [];
    function rond(taille) {
      return A.el('div', 'position:absolute;left:0;top:0;width:' + taille + 'px;height:' + taille + 'px;margin:' + (-taille / 2) + 'px 0 0 ' + (-taille / 2) + 'px;border-radius:50%;background:' + BLEU + ';opacity:0;', cont);
    }
    for (var j = 0; j < M; j++) {
      var g = { j: j, el: rond(o.d), ta: quand(1 + j * ecart), eclats: [] };
      for (var c = 0; c < 3; c++) g.eclats.push(rond(o.d * 0.55));
      gouttes.push(g);
    }
    var DIR = [[-16, 6], [0, -9], [16, 6]];
    return {
      /* rot : rotation (degrés) de l'arbre à cet instant, pour que la file le suive */
      maj: function (t, rot) {
        cont.style.transform = 'rotate(' + rot + 'deg)';
        var Dt = dist(t), b = lisse(A.prog(t, o.difficile, 0.25)), sor = F.entree3(A.prog(t, o.sortie.t0, o.sortie.d));
        var retour = 0.01 * A.H * Math.sin(Math.PI * A.prog(t, o.gravite, 0.5));
        var tremble = lisse(A.prog(t, o.difficile, 0.2));
        gouttes.forEach(function (g) {
          var pos = Dt - g.j * ecart, vu = pos > 0 && pos < 1;
          if (!vu) { g.el.style.opacity = 0; } else {
            var p2 = 1 - (1 - pos) * (1 - 0.3 * b), tw = tremble * A.clamp((pos - 0.55) / 0.3, 0, 1);
            var x = o.x + 3 * Math.sin(TAU * t * 8 + g.j * 1.7) * tw;
            var y = o.yBas - (o.yBas - o.yHaut) * p2 + retour * (1 - pos * 0.5) + 1.5 * Math.sin(TAU * t * 10 + g.j) * tw - sor * 80;
            var fin = A.clamp((1 - pos) / 0.07, 0, 1), deb = A.clamp(pos / 0.04, 0, 1);
            g.el.style.opacity = Math.min(fin, deb) * (1 - sor);
            g.el.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + (0.5 + 0.5 * fin) + ')';
          }
          /* la goutte arrivée dans le feuillage s'étale en trois petites gouttes */
          var q = A.prog(t, g.ta, 0.4);
          g.eclats.forEach(function (e, c) {
            if (q <= 0 || q >= 1) { e.style.opacity = 0; return; }
            var u = F.sortie3(q);
            e.style.opacity = (1 - q) * (1 - sor);
            e.style.transform = 'translate(' + (o.x + DIR[c][0] * u) + 'px,' + (o.yHaut + DIR[c][1] * u) + 'px) scale(' + (1 - 0.5 * u) + ')';
          });
        });
      }
    };
  };

  /* --- Idée 4, beat 3 : barre de mesure (ajout, voir AMELIORATIONS.md) --- */
  /* barre_mesure : crochet vertical blanc qui se dessine du bas vers le haut, deux repères (bas et haut de la bande), bande translucide qui se remplit,
     texte en gras à droite. Se place dans le « monde » pour suivre le zoom de la caméra.
     o = { x, yBas, y1 (repère du bas), y2 (repère du haut), bx1 (gauche de la bande), texte, tx (gauche du texte), ty (centre du texte), taille (px),
           t0, d (dessin), t1 (repère bas + texte), t2 (repère haut + remplissage), pulses: [t, t, ...], tremble (instant), sortie {t0, d} } */
  A.creerBarreMesure = function (parent, o) {
    var BLANC = '253,253,251', ep = 0.01 * A.H, rep = 0.045 * A.H;
    var cont = A.el('div', 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;opacity:0;pointer-events:none;', parent);
    var tige = A.el('div', 'position:absolute;left:' + (o.x - ep / 2) + 'px;top:' + o.y1 + 'px;width:' + ep + 'px;height:' + (o.yBas - o.y1) + 'px;background:#FDFDFB;transform-origin:50% 100%;', cont);
    function repere(y) { return A.el('div', 'position:absolute;left:' + (o.x - rep) + 'px;top:' + (y - ep / 2) + 'px;width:' + (rep + ep / 2) + 'px;height:' + ep + 'px;background:#FDFDFB;transform-origin:100% 50%;opacity:0;', cont); }
    var r1 = repere(o.y1), r2 = repere(o.y2);
    var bande = A.el('div', 'position:absolute;left:' + o.bx1 + 'px;top:' + o.y2 + 'px;width:' + (o.x - o.bx1) + 'px;height:' + (o.y1 - o.y2) + 'px;background:rgba(' + BLANC + ',1);opacity:0;', cont);
    var txt = A.el('div', 'position:absolute;left:' + o.tx + 'px;top:' + (o.ty - o.taille * 0.6) + 'px;height:' + (o.taille * 1.2) + 'px;line-height:' + (o.taille * 1.2) + 'px;font-size:' + o.taille + 'px;color:#FDFDFB;white-space:nowrap;opacity:0;transform-origin:0 50%;' + POLICE, cont);
    txt.textContent = o.texte;
    return {
      maj: function (t) {
        var p = F.sortie3(A.prog(t, o.t0, o.d)), a1 = F.sortie3(A.prog(t, o.t1, 0.25)), a2 = F.sortie3(A.prog(t, o.t2, 0.25));
        var rempl = F.sortie3(A.prog(t, o.t2, 0.6)), sor = F.entree3(A.prog(t, o.sortie.t0, o.sortie.d));
        tige.style.transform = 'scaleY(' + p + ')';
        r1.style.opacity = a1; r1.style.transform = 'scaleX(' + a1 + ')';
        r2.style.opacity = a2 * (0.9 + 0.1 * Math.sin(TAU * t / 1.7)); r2.style.transform = 'scaleX(' + a2 + ')';
        /* bande : se remplit de bas en haut ; éclats (25 % -> 60 % -> 25 %) aux instants de o.pulses */
        bande.style.clipPath = 'inset(' + (100 * (1 - rempl)) + '% 0 0 0)';
        var op = 0.25 * (t >= o.t2 ? 1 : 0);
        (o.pulses || []).forEach(function (tp) { op += 0.35 * Math.sin(Math.PI * A.clamp(A.prog(t, tp, 0.6), 0, 1)); });
        bande.style.opacity = op;
        /* texte : apparaît avec un petit rebond ; tressaille de 2 px vers le haut à o.tremble */
        var e = A.prog(t, o.t1, 0.45), sc = e <= 0 ? 0.6 : 0.6 + 0.4 * F.rebond(e);
        var tr = -2 * Math.sin(Math.PI * A.clamp(A.prog(t, o.tremble, 0.35), 0, 1));
        txt.style.opacity = A.clamp(e * 3, 0, 1);
        txt.style.transform = 'translateY(' + tr + 'px) scale(' + sc + ')';
        cont.style.opacity = t < o.t0 ? 0 : 1 - sor;
      }
    };
  };
})();
