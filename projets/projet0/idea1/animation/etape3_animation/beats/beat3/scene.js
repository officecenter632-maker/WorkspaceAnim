/* Beat 3 (5,3 - 7,8 s) : il se penche vers la mouette et lui confie ses secrets. */
(function () {
  var A = window.Anim, D = window.DONNEES, F = A.facile, NS = 'http://www.w3.org/2000/svg';
  A.beat({ debut: 5.3, fin: 7.8, queue: 0, monter: function (monde, code) {
    var PLEIN = 'position:absolute;left:0;top:0;width:1672px;height:941px;';
    function image(el, a) { var i = A.el('img', PLEIN, el); i.src = D.index[a].pieces[a]; i.alt = ''; return i; }
    function vague(y, ampli, longueur, vitesse, decalage, couleur, reflet, ecume) {
      return A.creerVague(monde, { y: y, ampli: ampli, longueur: longueur, vitesse: vitesse, decalage: decalage, couleur: couleur, reflet: reflet, ecume: ecume });
    }
    monde.style.transformOrigin = '880px 540px';              // plan rapproché sur les deux
    image(monde, 'decor_ocean').style.background = 'linear-gradient(#47bdf0 43%,#1c99da 43%,#1c99da 60%,#0668bd 75%)';
    var mer = [vague(545, 15, 270, 130, 0, '#178fd6', '#3fb0ea', 9), vague(665, 34, 440, 260, 2.1, '#0a77c6', '#2599dd', 20)];
    var bateau = A.el('div', PLEIN + 'transform-origin:836px 690px', monde);
    var homme = A.creerNaufrage(bateau, { x: 660, y: 640, s: 0.45, sansJambes: true });
    var coque = image(bateau, 'barque');
    coque.style.transformOrigin = '0 0';
    coque.style.transform = 'translate(' + (836 - 0.78 * 849) + 'px,' + (690 - 0.78 * 470) + 'px) scale(.78)';
    var mouette = A.creerMouette(bateau);
    mer.push(vague(808, 40, 560, 360, 4.0, '#0562b0', '#1a83cc', 30), vague(915, 42, 700, 470, 1.0, '#034c92', '#0d6ab4', 34));
    /* bulle de confidences (code) */
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 1672 941'); svg.setAttribute('style', PLEIN + 'overflow:visible'); code.appendChild(svg);
    function noeud(tag, att, parent) { var e = document.createElementNS(NS, tag); for (var k in att) e.setAttribute(k, att[k]); parent.appendChild(e); return e; }
    var bulle = noeud('g', {}, svg);
    noeud('path', { d: 'M-190 -85H190Q225 -85 225 -50V50Q225 85 190 85H-60L-125 145L-118 85H-190Q-225 85 -225 50V-50Q-225 -85 -190 -85Z', fill: '#fff' }, bulle);
    var icones = [-135, 0, 135].map(function (x) { return noeud('g', {}, bulle); });
    noeud('path', { d: 'M0 34C-30 14 -44 -4 -36 -22C-28 -40 -8 -36 0 -20C8 -36 28 -40 36 -22C44 -4 30 14 0 34Z', fill: '#e5484d' }, icones[0]);
    noeud('path', { d: 'M-22 -6V-18A22 22 0 0 1 22 -18V-6', fill: 'none', stroke: '#1b2433', 'stroke-width': 10 }, icones[1]);
    noeud('rect', { x: -34, y: -8, width: 68, height: 50, rx: 9, fill: '#f2b430' }, icones[1]);
    noeud('circle', { cx: 0, cy: 14, r: 8, fill: '#1b2433' }, icones[1]);
    noeud('text', { y: 34, 'text-anchor': 'middle', 'font-size': 100, 'font-weight': 800, 'font-family': 'Inter,Arial,sans-serif', fill: '#2c6fd1' }, icones[2]).textContent = '?!';
    function mix(a, b, u) { return a + (b - a) * u; }
    return function (t) {
      var roulis = A.tangage(t), pres = F.sortie3(A.prog(t, 5.3, 0.9));
      A.camera(t, mix(1.3, 1.45, pres));
      mer.forEach(function (v) { v.maj(t); });
      bateau.style.transform = 'translate(0,' + roulis.y * 0.7 + 'px) rotate(' + roulis.angle * 0.7 + 'deg)';
      var penche = F.sortie3(A.prog(t, 5.45, 0.55)), main = F.sortie3(A.prog(t, 5.9, 0.4));
      var parle = t > 6.1 && t < 7.55;
      homme.maj(t, { torse: 15 * penche + (parle ? 1.5 * Math.sin(t * 9) : 0), tete: 6 * penche, regard: 14 * penche,
        bdh: -30 * main, bdb: -125 * main, bgh: -8 * penche, sourcils: parle ? 6 + 4 * Math.sin(t * 8) : 2,
        bouche: parle ? (Math.sin(t * 24) > 0 ? 'ouverte' : 'neutre') : t >= 7.55 ? 'sourire' : 'neutre' });
      var ecoute = F.sortie3(A.prog(t, 6.2, 0.35)), choc = F.rebond(A.prog(t, 7.3, 0.3));
      mouette.cou.style.transform = 'rotate(' + (-14 * ecoute + 24 * choc + 3 * Math.sin(t * 5)) + 'deg)';
      mouette.ouvrir(18 * choc);
      var saut = Math.sin(Math.PI * A.prog(t, 7.3, 0.3));
      mouette.oiseau.style.transform = 'translate(0,' + -30 * saut + 'px) rotate(' + -roulis.angle * 0.25 + 'deg)';
      mouette.aile.style.transform = 'rotate(' + 55 * saut + 'deg)';
      var b = F.rebond(A.prog(t, 6.2, 0.35));
      bulle.setAttribute('transform', 'translate(790,' + (135 + 7 * Math.sin(t * 3.2)) + ') scale(' + b + ')');
      icones.forEach(function (g, i) {
        var k = F.rebond(A.prog(t, [6.4, 6.75, 7.15][i], 0.3));
        g.setAttribute('transform', 'translate(' + (-135 + 135 * i) + ',0) scale(' + k + ')');
      });
    };
  } });
})();
