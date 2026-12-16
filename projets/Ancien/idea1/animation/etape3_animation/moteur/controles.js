/* Contrôles de lecture : STANDARD UNIQUE (style Anthropic). À charger juste après moteur.js.
   Il injecte le style de la page et construit la barre : une page de beat n'a ni <style> ni bouton, rien à écrire à la main.
   Boutons : Lecture / Stop (un seul bouton qui change d'icône), Boucle (activable / désactivable), curseur de temps, instant.
   Les identifiants #bouton, #curseur, #temps sont ceux que moteur.js branche. Voir procedure_animation.md, « Contrôles de lecture ». */
(function () {
  var A = window.Anim;
  var H = 56;                                   /* hauteur de la barre, en px */
  var C = {                                     /* palette Anthropic */
    fond: '#141413', barre: '#1F1E1D', creme: '#FAF9F5', gris: '#B0AEA5', trait: '#3D3D3A',
    accent: '#D97757', accentFonce: '#3A2A22', bouton: '#2B2A27'
  };
  var css =
    'html,body{margin:0;height:100%;background:' + C.fond + ';color:' + C.creme + ';overflow:hidden;font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Arial,sans-serif}' +
    '#fenetre{position:absolute;left:0;top:0;right:0;bottom:' + H + 'px;overflow:hidden}' +
    '#scene{position:absolute;left:0;top:0;width:1672px;height:941px;transform-origin:0 0;overflow:hidden;background:#000}' +
    '#barre{position:absolute;left:0;right:0;bottom:0;height:' + H + 'px;box-sizing:border-box;display:flex;align-items:center;gap:12px;padding:0 18px;background:' + C.barre + ';border-top:1px solid ' + C.trait + '}' +
    '#barre button{width:40px;height:40px;padding:0;border:1px solid transparent;border-radius:10px;display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none;transition:background .15s,border-color .15s,color .15s}' +
    '#barre button:focus{outline:none}#barre button:focus-visible{box-shadow:0 0 0 2px ' + C.creme + '}' +
    '#barre svg{width:18px;height:18px;fill:currentColor;display:block}' +
    '#bouton{background:' + C.accent + ';color:' + C.fond + '}#bouton:hover{background:#E58A6B}' +
    '#boucle{background:' + C.bouton + ';color:' + C.gris + '}#boucle:hover{border-color:' + C.gris + '}' +
    '#boucle[aria-pressed="true"]{background:' + C.accentFonce + ';border-color:' + C.accent + ';color:' + C.accent + '}' +
    '#curseur{flex:1;min-width:0;height:20px;margin:0 6px;background:transparent;-webkit-appearance:none;appearance:none;cursor:pointer;--p:0%}' +
    '#curseur::-webkit-slider-runnable-track{height:4px;border-radius:2px;background:linear-gradient(to right,' + C.accent + ' var(--p),' + C.trait + ' var(--p))}' +
    '#curseur::-moz-range-track{height:4px;border-radius:2px;background:' + C.trait + '}' +
    '#curseur::-moz-range-progress{height:4px;border-radius:2px;background:' + C.accent + '}' +
    '#curseur::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;margin-top:-5px;border-radius:50%;background:' + C.creme + ';border:0}' +
    '#curseur::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:' + C.creme + ';border:0}' +
    '#temps{font-variant-numeric:tabular-nums;font-size:13px;min-width:112px;text-align:right;color:' + C.gris + '}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var I = {                                     /* icônes SVG : aucune émoticône, aucun texte sur les boutons */
    lecture: '<svg viewBox="0 0 24 24"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z"/></svg>',
    stop: '<svg viewBox="0 0 24 24"><rect x="5.5" y="5.5" width="13" height="13" rx="2"/></svg>',
    boucle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="fill:none"><path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>'
  };

  A.boucle = false;                             /* boucle coupée par défaut */

  /* appelé par Anim.demarrer, avant le branchement */
  A.construireControles = function () {
    var b = document.createElement('div'); b.id = 'barre';
    b.innerHTML =
      '<button id="bouton" type="button" title="Lecture (espace)" aria-label="Lecture"></button>' +
      '<button id="boucle" type="button" title="Boucle (L)" aria-label="Boucle" aria-pressed="false">' + I.boucle + '</button>' +
      '<input id="curseur" type="range" min="0" value="0" aria-label="Temps">' +
      '<span id="temps"></span>';
    document.body.appendChild(b);
    var bo = document.getElementById('boucle');
    A.basculerBoucle = function (v) {
      A.boucle = (typeof v === 'boolean') ? v : !A.boucle;
      bo.setAttribute('aria-pressed', A.boucle ? 'true' : 'false');
      bo.title = A.boucle ? 'Boucle activée (L)' : 'Boucle (L)';
    };
    bo.onclick = function () { A.basculerBoucle(); bo.blur(); };
    document.addEventListener('keydown', function (e) { if (e.code === 'KeyL' && !e.ctrlKey && !e.metaKey) { A.basculerBoucle(); } });
    document.addEventListener('keyup', function (e) { if (e.code === 'Space') e.preventDefault(); });
    A.surEtat();
  };

  /* appelés par le moteur : l'icône suit l'état, le trait se remplit avec le temps */
  A.surEtat = function () {
    var b = document.getElementById('bouton'); if (!b) return;
    b.innerHTML = A.lecture ? I.stop : I.lecture;
    b.title = A.lecture ? 'Stop (espace)' : 'Lecture (espace)';
    b.setAttribute('aria-label', A.lecture ? 'Stop' : 'Lecture');
  };
  A.surTemps = function () {
    var c = document.getElementById('curseur'); if (!c) return;
    c.style.setProperty('--p', (A.duree > 0 ? 100 * A.t / A.duree : 0) + '%');
  };
})();
