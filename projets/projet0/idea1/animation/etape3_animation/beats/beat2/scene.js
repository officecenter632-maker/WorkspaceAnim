/* Beat 2 (2,5 - 5,3 s) : poisson cru, pluie bue au gobelet, la mouette se pose. */
(function () {
  var A = window.Anim, D = window.DONNEES, F = A.facile, NS = 'http://www.w3.org/2000/svg';
  A.beat({ debut: 2.5, fin: 5.3, queue: 0, monter: function (monde, code) {
    var PLEIN = 'position:absolute;left:0;top:0;width:1672px;height:941px;';
    function image(el, a, id) { var i = A.el('img', PLEIN, el); i.src = D.index[a].pieces[id]; i.alt = ''; return i; }
    function poser(el, px, py, x, y, s) { el.style.transformOrigin = '0 0'; el.style.transform = 'translate(' + (x - s * px) + 'px,' + (y - s * py) + 'px) scale(' + s + ')'; }
    function vague(y, ampli, longueur, vitesse, decalage, couleur, reflet, ecume) {
      return A.creerVague(monde, { y: y, ampli: ampli, longueur: longueur, vitesse: vitesse, decalage: decalage, couleur: couleur, reflet: reflet, ecume: ecume });
    }
    image(monde, 'decor_ocean', 'decor_ocean').style.background = 'linear-gradient(#47bdf0 43%,#1c99da 43%,#1c99da 60%,#0668bd 75%)';
    var mer = [vague(545, 15, 270, 130, 0, '#178fd6', '#3fb0ea', 9), vague(665, 34, 440, 260, 2.1, '#0a77c6', '#2599dd', 20)];
    var bateau = A.el('div', PLEIN + 'transform-origin:836px 690px', monde);
    var homme = A.creerNaufrage(bateau, { x: 520, y: 650, s: 0.45, sansJambes: true });
    function objet(cote, id, x, y, s) {                       // objet tenu au bout de l'avant-bras
      var g = A.el('div', PLEIN + 'transform-origin:' + x + 'px ' + y + 'px', homme.bras[cote][1]);
      var p = D.pivots.petits_objets[id];
      poser(image(g, 'petits_objets', id), p.x, p.y, x, y, s);
      return g;
    }
    var poisson = objet('d', 'poisson', 673, 668, 0.68), gobelet = objet('g', 'gobelet', 508, 672, 0.62);
    var coque = image(bateau, 'barque', 'barque');
    poser(coque, 849, 470, 836, 690, 0.78);
    /* mouette : corps et aile retournés pour regarder vers le naufragé */
    var oiseau = A.el('div', PLEIN + 'transform-origin:1075px 606px', bateau);
    var pos = A.el('div', PLEIN, oiseau); poser(pos, 850, 880, 1075, 606, 0.22);
    var dos = A.el('div', PLEIN + 'transform-origin:0 0;transform:translate(1380px,0) scale(-1,1)', pos);
    image(dos, 'mouette', 'corps');
    var aile = A.el('div', PLEIN + 'transform-origin:640px 470px', dos);
    poser(image(aile, 'mouette', 'aile'), 1223, 698, 420, 520, 0.85);
    var cou = A.el('div', PLEIN + 'transform-origin:690px 340px', pos);
    var tete = A.el('div', PLEIN + 'transform:translate(-435px,-30px)', cou);
    image(tete, 'mouette', 'tete');
    var bec = A.el('div', PLEIN + 'transform-origin:965px 158px', tete);
    image(bec, 'mouette', 'bec_bas').style.transform = 'translate(-165px,-322px)';
    image(tete, 'mouette', 'oeil').style.transform = 'translate(-300px,-50px)';
    /* pluie (code) et nuage */
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 1672 941'); svg.setAttribute('style', PLEIN); monde.appendChild(svg);
    var pluie = document.createElementNS(NS, 'path');
    pluie.setAttribute('stroke', '#e8f8ff'); pluie.setAttribute('stroke-width', '6'); pluie.setAttribute('stroke-linecap', 'round'); svg.appendChild(pluie);
    var nuage = image(monde, 'petits_objets', 'nuage'), pn = D.pivots.petits_objets.nuage;
    mer.push(vague(808, 40, 560, 360, 4.0, '#0562b0', '#1a83cc', 30), vague(915, 42, 700, 470, 1.0, '#034c92', '#0d6ab4', 34));
    var carte = A.el('div', "position:absolute;left:1180px;top:90px;width:250px;height:236px;background:#fff;border-radius:22px;overflow:hidden;text-align:center;font-family:'Inter','Segoe UI',Arial,sans-serif;font-weight:800;color:#1b2433;box-shadow:0 12px 30px rgba(0,0,0,.25)", code);
    A.el('div', 'height:52px;background:#d63a3a', carte);
    A.el('div', 'font-size:112px;line-height:128px', carte).textContent = '400';
    A.el('div', 'font-size:38px;line-height:44px;letter-spacing:4px', carte).textContent = 'DAYS';
    function mix(a, b, u) { return a + (b - a) * u; }
    return function (t) {
      var pres = F.sortie3(A.prog(t, 2.5, 0.6)), roulis = A.tangage(t);
      A.camera(t, mix(1.075, 1.13, pres));
      mer.forEach(function (v) { v.maj(t); });
      bateau.style.transform = 'translate(0,' + (roulis.y - 12 * (1 - pres)) + 'px) rotate(' + roulis.angle + 'deg) scale(' + mix(0.93, 1, pres) + ')';
      var mange = F.sortie3(A.prog(t, 2.9, 0.3)), ciel = F.sortie3(A.prog(t, 3.85, 0.3)), boit = F.sortie3(A.prog(t, 4.15, 0.45));
      var bdh = -38 * mange, bdb = -85 * mange + (t > 3.3 && t < 3.85 ? 9 * Math.sin((t - 3.3) * 17) : 0);
      var bgh = 55 * boit, bgb = 88 * boit;
      homme.maj(t, { bdh: bdh, bdb: bdb, bgh: bgh, bgb: bgb,
        regard: ciel > 0.5 ? -5 : 14 * mange, sourcils: 9 * ciel - 3 * (1 - mange),
        tete: mix(4, 7, mange) * (1 - ciel) - 9 * ciel,
        bouche: t < 3.35 ? 'inquiete' : t < 3.85 ? (Math.sin(t * 22) > 0 ? 'ouverte' : 'inquiete') : t < 4.6 ? 'ouverte' : 'sourire' });
      poisson.style.transform = 'rotate(' + (15 - bdh - bdb) + 'deg) scale(' + F.rebond(A.prog(t, 2.95, 0.35)) + ')';
      gobelet.style.transform = 'rotate(' + (-15 - bgh - bgb) + 'deg) scale(' + F.rebond(A.prog(t, 4.1, 0.35)) + ')';
      var arrive = F.sortie3(A.prog(t, 2.75, 0.75)), vol = 1 - arrive;
      oiseau.style.transform = 'translate(' + 640 * vol + 'px,' + (-330 * vol - 70 * Math.sin(Math.PI * arrive)) + 'px) rotate(' + -roulis.angle * 0.35 + 'deg)';
      aile.style.transform = 'rotate(' + (vol > 0.03 ? 45 + 45 * Math.sin(t * 34) : 0) + 'deg)';
      var guette = F.sortie3(A.prog(t, 3.5, 0.2)) * (1 - ciel);
      cou.style.transform = 'rotate(' + (-20 * guette + 3 * Math.sin(t * 5)) + 'deg)';
      bec.style.transform = 'rotate(' + (t > 3.55 && t < 3.85 ? -16 * Math.abs(Math.sin(t * 20)) : 0) + 'deg)';
      var chute = A.prog(t, 3.85, 0.4);
      poser(nuage, pn.x, pn.y, mix(-200, 390, F.sortie3(chute)), 175 + 6 * Math.sin(t * 3), 0.62);
      var d = '', actif = A.prog(t, 4.1, 0.2);
      for (var i = 0; i < 26 * actif; i++) {
        var u = (t * 1.9 + i * 0.373) % 1, x = 255 + (i * 97) % 280 - 30 * u, y = 240 + 290 * u;
        d += 'M' + x + ' ' + y + 'l-5 30';
      }
      pluie.setAttribute('d', d);
      var sortie = A.prog(t, 2.5, 0.25);
      carte.style.transform = 'scale(' + (1 - sortie) + ') rotate(' + 2 * Math.sin(t * 2.6) + 'deg)';
    };
  } });
})();
