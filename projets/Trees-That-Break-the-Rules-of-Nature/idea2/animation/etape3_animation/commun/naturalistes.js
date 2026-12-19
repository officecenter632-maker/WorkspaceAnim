/* Naturalistes de l'idée 2 : personnages à pièces simples (jambe_g, jambe_d, torse, bras_g, bras_d, tete, oeil_g, oeil_d, bouche_neutre,
   bouche_ouverte). Écrit une seule fois ici, utilisé par les beats 1 et 2. Chaque pièce est une balise <img src="...svg">.
   montage.json : { dx, dy, s } par pièce (s = échelle autour du pivot, pour les yeux et les bouches de la planche, trop grands).
   Tout est fonction du temps t. */
(function () {
  var A = window.Anim, D = window.DONNEES, TAU = 2 * Math.PI;
  var PLEIN = 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;';
  function origine(e, p) { e.style.transformOrigin = p.x + 'px ' + p.y + 'px'; }
  function lisse(x) { return x * x * (3 - 2 * x); }

  /* cfg : asset, ancre {x,y} (pieds dans l'image assemblée), place {x,y,h} (pieds à l'écran en fractions, hauteur en fraction de l'écran),
     hauteurSource, phase, clignement {periode, phase} */
  A.creerNaturaliste = function (parent, cfg) {
    var idx = D.index[cfg.asset], piv = D.pivots[cfg.asset], mon = D.montage[cfg.asset] || {};
    function m(id) { var o = mon[id] || {}; return { dx: o.dx || 0, dy: o.dy || 0, s: o.s || 1 }; }
    function pv(id) { return { x: piv[id].x + m(id).dx, y: piv[id].y + m(id).dy }; }
    /* image d'une pièce, montée (décalage + échelle autour du pivot de la planche) */
    function img(parentEl, id) {
      var i = A.el('img', PLEIN + 'pointer-events:none;', parentEl), o = m(id);
      i.style.transformOrigin = piv[id].x + 'px ' + piv[id].y + 'px';
      i.style.transform = 'translate(' + o.dx + 'px,' + o.dy + 'px) scale(' + o.s + ')';
      i.src = idx.pieces[id]; i.draggable = false; i.alt = ''; return i;
    }
    function groupe(parentEl, id) { var g = A.el('div', PLEIN, parentEl); origine(g, pv(id)); return g; }
    var s = cfg.place.h * A.H / cfg.hauteurSource;
    var racine = A.el('div', PLEIN + 'transform-origin:0 0;transform:translate(' + (cfg.place.x * A.L - s * cfg.ancre.x) + 'px,' + (cfg.place.y * A.H - s * cfg.ancre.y) + 'px) scale(' + s + ');', parent);
    var sway = A.el('div', PLEIN, racine); origine(sway, cfg.ancre);
    var jg = groupe(sway, 'jambe_g'); img(jg, 'jambe_g');
    var jd = groupe(sway, 'jambe_d'); img(jd, 'jambe_d');
    var haut = groupe(sway, 'torse');
    img(haut, 'torse');
    var bg = groupe(haut, 'bras_g'); img(bg, 'bras_g');
    var bd = groupe(haut, 'bras_d'); img(bd, 'bras_d');
    var tete = groupe(haut, 'tete'); img(tete, 'tete');
    var og = groupe(tete, 'oeil_g'); img(og, 'oeil_g');
    var od = groupe(tete, 'oeil_d'); img(od, 'oeil_d');
    var bn = groupe(tete, 'bouche_neutre'); img(bn, 'bouche_neutre');
    var bo = groupe(tete, 'bouche_ouverte'); img(bo, 'bouche_ouverte');
    var cli = cfg.clignement || { periode: 3.2, phase: 0 }, ph = cfg.phase || 0;
    var hSrc = cfg.hauteurSource;
    return {
      /* e : marche (0..1 : amplitude de la marche), tete (deg, négatif = lève la tête), torse (deg, négatif = penche en arrière),
         bras_g, bras_d (deg ajoutés, négatif = lève le bras vers l'avant), bouche (0 fermée .. 1 ouverte), regard {x,y} en px de planche */
      maj: function (t, e) {
        e = e || {};
        var k = e.marche || 0, cyc = TAU * t / 1.0 + ph;
        var resp = 1 + 0.01 * Math.sin(TAU * t / 3.6 + ph);
        /* marche : jambes en opposition (±15°), bras en contre-balancement (±14°), rebond du corps de 1,5 % de la hauteur */
        var bond = -Math.abs(Math.sin(cyc / 2)) * 0.015 * hSrc * k;
        sway.style.transform = 'translate(0,' + bond + 'px) rotate(' + (1 * Math.sin(TAU * t / 5.5 + ph * 1.7)) + 'deg)';
        jg.style.transform = 'rotate(' + (15 * k * Math.sin(cyc)) + 'deg)';
        jd.style.transform = 'rotate(' + (-15 * k * Math.sin(cyc)) + 'deg)';
        haut.style.transform = 'scale(1,' + resp + ') rotate(' + (e.torse || 0) + 'deg)';
        var repos = 1.6 * Math.sin(TAU * t / 4.1 + ph + 1);
        bg.style.transform = 'rotate(' + ((e.bras_g || 0) + (-14 * k * Math.sin(cyc)) + (1 - k) * repos) + 'deg)';
        bd.style.transform = 'rotate(' + ((e.bras_d || 0) + (14 * k * Math.sin(cyc)) + (1 - k) * repos * -1) + 'deg)';
        tete.style.transform = 'rotate(' + ((e.tete || 0) + 1.2 * Math.sin(TAU * t / 3.6 + ph - 0.7) + 1.5 * k * Math.sin(cyc * 2)) + 'deg)';
        /* visage : clignement régulier (yeux écrasés vers leur centre) et bouche (échange de pièces) */
        var sy = 1 - 0.9 * A.clignement(t, cli.periode, cli.phase);
        var rx = (e.regard && e.regard.x) || 0, ry = (e.regard && e.regard.y) || 0;
        og.style.transform = 'translate(' + rx + 'px,' + ry + 'px) scale(1,' + sy + ')';
        od.style.transform = 'translate(' + rx + 'px,' + ry + 'px) scale(1,' + sy + ')';
        var ouv = e.bouche || 0;
        bn.style.opacity = ouv > 0.5 ? 0 : 1; bo.style.opacity = ouv > 0.5 ? 1 : 0;
      }
    };
  };

  /* Courbe d'un geste : va de a à b entre t0 et t0+d (adouci), sinon garde la valeur. */
  A.geste = function (t, t0, d, a, b) { return a + (b - a) * lisse(A.prog(t, t0, d)); };
})();
