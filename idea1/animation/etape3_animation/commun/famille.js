/* La famille locataire (père, mère, garçon, fille), partagée par les beats 1, 2 et 4.
   var f = A.commun.famille(monde);  f.maj(g, inquietude, gestes) ; inquietude de 0 à 1 ; gestes (facultatif) = { pere, mere, garcon, fille }. */
(function () {
  var A = window.Anim;
  A.commun.famille = function (monde) {
    var pere, mere, garcon, fille;
    /* couche 1 : père (x 26 %, pieds à y 99 %, 78 % de l'écran) et mère (x 54 %, pieds à y 97 %, 72 %) */
    pere = A.creerPersonnage(monde, { asset: 'pere_locataire', prefixe: 'pere_', ancre: { x: 836, y: 886 }, hauteurSource: 874,
      place: { x: 0.26, y: 0.99, h: 0.78 }, repos: { bras_g: -38, bras_d: 38, coude_g: 6, coude_d: -6 }, phase: 0, clignement: { periode: 3.0, phase: 0.9 } });
    mere = A.creerPersonnage(monde, { asset: 'mere_locataire', prefixe: 'mere_', ancre: { x: 837, y: 897 }, hauteurSource: 880,
      place: { x: 0.54, y: 0.97, h: 0.72 }, repos: { bras_g: -16, bras_d: 16, coude_g: -8, coude_d: 8 }, phase: 2.1, clignement: { periode: 3.2, phase: 2.3 } });
    /* couche 2 : les enfants, devant la mère (garçon x 60 %, fille x 66 %, pieds à y 100 %) */
    garcon = A.creerBloc(monde, { asset: 'enfants_locataires', piece: 'garcon', ancre: { x: 628, y: 868 }, hauteurSource: 800,
      place: { x: 0.60, y: 1.0, h: 0.53 }, phase: 0.8, clignement: { periode: 2.8, phase: 0.2 } });
    fille = A.creerBloc(monde, { asset: 'enfants_locataires', piece: 'fille', ancre: { x: 1055, y: 868 }, hauteurSource: 798,
      place: { x: 0.66, y: 1.0, h: 0.56 }, phase: 3.4, clignement: { periode: 3.4, phase: 0.1 } });
    function fus(base, x) { var r = {}, k; x = x || {}; for (k in x) r[k] = x[k]; r.tete = (base.tete || 0) + (x.tete || 0); r.bouche = (base.bouche == null ? 1 : base.bouche) * (x.bouche == null ? 1 : x.bouche); return r; }
    return {
      maj: function (t, inq, g) {
        g = g || {};
        pere.maj(t, fus({ tete: 3 * inq, bouche: 1 - 0.35 * inq }, g.pere)); mere.maj(t, fus({ tete: -3 * inq, bouche: 1 - 0.35 * inq }, g.mere));
        garcon.maj(t, fus({ bouche: 1 - 0.35 * inq }, g.garcon)); fille.maj(t, fus({ bouche: 1 - 0.35 * inq }, g.fille));
      }
    };
  };
})();
