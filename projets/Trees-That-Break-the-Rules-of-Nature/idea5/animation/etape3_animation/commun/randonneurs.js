/* Les deux randonneurs (randonneur_1, randonneur_2) et la tache de sol piétiné, communs aux beats 2 à 4 (pieces.json, étape 2).
   Personnages de face, une pièce par bras et par jambe : le moteur commun (creerPersonnage) attend d'autres noms de pièces, on monte donc ici
   un petit gréement propre à cette idée. Tout est fonction du temps g (instant dans le speech) : aucun hasard, le curseur peut aller partout.
   Pas de marche vu de face : chaque jambe se lève et se pose en alternance (levée + petite rotation à la hanche), le corps monte et descend,
   les bras font un balancier inverse. La phase du pas est calculée à partir de la distance parcourue : les pieds ne glissent pas. */
(function () {
  var A = window.Anim, D = window.DONNEES, TAU = 2 * Math.PI;
  var PLEIN = 'position:absolute;left:0;top:0;width:' + A.L + 'px;height:' + A.H + 'px;';

  /* interpolation douce entre des images clés [[t, valeur], ...] (temps croissants) */
  A.commun.cles = function (cles, g) {
    if (g <= cles[0][0]) return cles[0][1];
    for (var i = 1; i < cles.length; i++) {
      if (g <= cles[i][0]) {
        var u = (g - cles[i - 1][0]) / (cles[i][0] - cles[i - 1][0]);
        u = u * u * (3 - 2 * u);
        return cles[i - 1][1] + (cles[i][1] - cles[i - 1][1]) * u;
      }
    }
    return cles[cles.length - 1][1];
  };

  /* cfg : asset, ancre {x,y} (milieu des pieds dans l'image assemblée), hauteurSource (hauteur du personnage dans l'image assemblée),
     h (hauteur à l'écran, px), clignement {periode, phase}, phase (décale la vie), pas (px parcourus par cycle de marche) */
  A.commun.randonneur = function (parent, cfg) {
    var pieces = D.index[cfg.asset].pieces, piv = D.pivots[cfg.asset], mon = D.montage[cfg.asset] || {};
    function m(id) { return mon[id] || { dx: 0, dy: 0 }; }
    function pv(id) { return { x: piv[id].x + m(id).dx, y: piv[id].y + m(id).dy }; }
    function img(p, id) {
      var i = A.el('img', PLEIN + 'transform:translate(' + m(id).dx + 'px,' + m(id).dy + 'px);pointer-events:none;', p);
      i.src = pieces[id]; i.draggable = false; i.alt = ''; return i;
    }
    function groupe(p, id) { var g = A.el('div', PLEIN, p); var o = pv(id); g.style.transformOrigin = o.x + 'px ' + o.y + 'px'; return g; }
    var s = cfg.h / cfg.hauteurSource;
    var racine = A.el('div', PLEIN + 'transform-origin:0 0;', parent);
    var sway = A.el('div', PLEIN + 'transform-origin:' + cfg.ancre.x + 'px ' + cfg.ancre.y + 'px;', racine);
    var jg = groupe(sway, 'jambe_g'); img(jg, 'jambe_g');
    var jd = groupe(sway, 'jambe_d'); img(jd, 'jambe_d');
    var haut = groupe(sway, 'torse');
    if (pieces.sac) img(haut, 'sac');
    img(haut, 'torse');
    var tete = groupe(haut, 'tete'); img(tete, 'tete');
    var oeilG = groupe(tete, 'oeil_g'); img(oeilG, 'oeil_g');
    var oeilD = groupe(tete, 'oeil_d'); img(oeilD, 'oeil_d');
    var bN = groupe(tete, 'bouche_neutre'); img(bN, 'bouche_neutre');
    var bO = groupe(tete, 'bouche_ouverte'); img(bO, 'bouche_ouverte');
    var bg = groupe(haut, 'bras_g'); img(bg, 'bras_g');
    var bd = groupe(haut, 'bras_d'); img(bd, 'bras_d');
    var cli = cfg.clignement, ph = cfg.phase || 0;
    return {
      racine: racine,
      /* st : x, y (pieds, px écran), marche (0..1, amplitude du pas), piet (0..1, piétinement sur place), tete (deg, positif = vers la droite),
         bouche (0 neutre .. 1 ouverte), vu (opacité) */
      maj: function (g, st) {
        racine.style.transform = 'translate(' + (st.x - s * cfg.ancre.x) + 'px,' + (st.y - s * cfg.ancre.y) + 'px) scale(' + s + ')';
        racine.style.opacity = st.vu === undefined ? 1 : st.vu;
        var w = st.marche || 0, pi = st.piet || 0;
        var phi = TAU * st.x / cfg.pas, ps = TAU * g / 0.34 + ph;      /* phase du pas (distance) ; phase du piétinement (temps) */
        var sg = Math.sin(phi), sd = -sg, tg = Math.sin(ps), td = -tg;
        var lev = 52, lvP = 40;                                          /* levée du pied, en px de l'image source */
        var yg = -w * lev * Math.max(0, sg) - pi * lvP * Math.max(0, tg);
        var yd = -w * lev * Math.max(0, sd) - pi * lvP * Math.max(0, td);
        jg.style.transform = 'translateY(' + yg + 'px) rotate(' + (w * 8 * sg + pi * 6 * tg) + 'deg)';
        jd.style.transform = 'translateY(' + yd + 'px) rotate(' + (w * 8 * sd + pi * 6 * td) + 'deg)';
        /* le corps monte à chaque pas, s'écrase de 2 % à chaque frappe ; respiration de 1 % ; penché vers l'avant (droite) en marchant */
        var bond = -w * 24 * Math.abs(sg) + pi * 21 * Math.abs(tg);
        var resp = 1 + 0.01 * Math.sin(TAU * g / 3.6 + ph);
        haut.style.transform = 'translateY(' + bond + 'px) scale(1,' + resp + ') rotate(' + (w * 3) + 'deg)';
        var rebond = pi * 1.6 * Math.sin(ps - 0.8);
        tete.style.transform = 'rotate(' + ((st.tete || 0) + 1.2 * Math.sin(TAU * g / 3.6 + ph - 0.7) + rebond) + 'deg)';
        sway.style.transform = 'rotate(' + (1 * Math.sin(TAU * g / 5.5 + ph * 1.7) + w * 1.2 * sg) + 'deg)';
        /* bras : balancier inverse des jambes en marchant ; sinon léger balancement d'inertie */
        bg.style.transform = 'rotate(' + (w * 10 * sd + pi * 3 * td + 2 * Math.sin(TAU * g / 4.1 + ph + 1)) + 'deg)';
        bd.style.transform = 'rotate(' + (w * 10 * sg + pi * 3 * tg + 2 * Math.sin(TAU * g / 4.1 + ph + 3)) + 'deg)';
        /* visage : clignement régulier (yeux écrasés vers leur centre), bouche neutre <-> ouverte */
        var sy = 1 - 0.9 * A.clignement(g, cli.periode, cli.phase);
        oeilG.style.transform = oeilD.style.transform = 'scale(1,' + sy + ')';
        var b = st.bouche || 0;
        bO.style.opacity = b > 0.5 ? 1 : 0; bN.style.opacity = b > 0.5 ? 0 : 1;
      }
    };
  };

  /* sol_pietine : tache de terre au pied de l'arbre, s'étale vers la gauche et la droite. o = { cx, cy (centre, px), larg (px), t0, d } */
  A.commun.solPietine = function (parent, o) {
    var BX0 = 1025, BX1 = 1645, BY0 = 520, BY1 = 715;                    /* boîte de la tache dans l'image 1672 x 941 */
    var k = o.larg / (BX1 - BX0), cx0 = (BX0 + BX1) / 2, cy0 = (BY0 + BY1) / 2;
    var i = A.el('img', PLEIN + 'transform-origin:' + cx0 + 'px ' + cy0 + 'px;pointer-events:none;opacity:0;', parent);
    i.src = D.index.objets_zone.pieces.sol_pietine; i.draggable = false; i.alt = '';
    return {
      maj: function (g) {
        var e = A.facile.sortie3(A.prog(g, o.t0, o.d));
        i.style.opacity = g < o.t0 ? 0 : 1;
        i.style.transform = 'translate(' + (o.cx - cx0) + 'px,' + (o.cy - cy0) + 'px) scale(' + (k * e) + ',' + (k * (0.3 + 0.7 * e)) + ')';
      }
    };
  };
})();
