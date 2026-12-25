/* Décor de la banque (beats 4 et 5) : l'image, enrichie en code (enseigne, courbe, horloge, plantes, sol). */
window.Anim.creerBanque = function (monde) {
  var A = window.Anim, D = window.DONNEES, NS = 'http://www.w3.org/2000/svg';
  var PLEIN = 'position:absolute;left:0;top:0;width:1672px;height:941px;';
  var fond = A.el('img', PLEIN, monde); fond.src = D.index.decor_banque.pieces.decor_banque; fond.alt = '';
  var svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 1672 941'); svg.setAttribute('style', PLEIN); monde.appendChild(svg);
  function plante(x, y, s) {
    var f = '';
    [-62, -36, -12, 14, 40, 66].forEach(function (a, i) {
      f += '<ellipse cx="0" cy="' + (-78 - (i % 2) * 22) + '" rx="22" ry="68" fill="' + (i % 2 ? '#3f8f5f' : '#2f7750') + '" transform="rotate(' + a + ' 0 -20)"/>';
    });
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cy="92" rx="80" ry="13" fill="#000" opacity=".18"/>' + f + '<path d="M-55 -5H55L40 92H-40Z" fill="#b8633d"/><rect x="-62" y="-18" width="124" height="24" rx="6" fill="#cf7449"/></g>';
  }
  var sol = '';
  for (var i = -8; i <= 8; i++) sol += 'M' + (836 + i * 130) + ' 655L' + (836 + i * 330) + ' 941';
  svg.innerHTML = '<path d="' + sol + 'M0 735H1672M0 840H1672" stroke="#ffffff" stroke-width="3" opacity=".09" fill="none"/>' +
    '<text x="762" y="199" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="84" letter-spacing="14" fill="#6b4a33">BANK</text>' +
    '<path d="M1402 150L1440 132L1466 143L1508 104L1548 90" fill="none" stroke="#2f9e63" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="1180" cy="150" r="58" fill="#f4efe6" stroke="#6b4a33" stroke-width="12"/><path id="aig" d="M1180 150V108" stroke="#2b2f38" stroke-width="7" stroke-linecap="round"/><path d="M1180 150H1208" stroke="#2b2f38" stroke-width="9" stroke-linecap="round"/>' +
    plante(435, 620, 1.15) + plante(1610, 735, 1.45);
  var aig = svg.querySelector('#aig');
  return { maj: function (t) { aig.setAttribute('transform', 'rotate(' + 60 * t + ' 1180 150)'); } };
};
