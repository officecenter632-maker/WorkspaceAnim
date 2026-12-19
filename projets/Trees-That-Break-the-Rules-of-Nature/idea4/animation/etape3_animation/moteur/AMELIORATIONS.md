# Ameliorations du moteur faites dans projets/Trees-That-Break-the-Rules-of-Nature/idea4

Base : moteur commun version 1.1 (empreintes dans `BASE.json`).
Ce fichier est relu a la fin par l'utilisateur et une autre IA pour decider quoi reporter dans `moteur_commun/`.
**Une entree par modification, ecrite au moment ou elle est faite.** Le patch exact : `python3 outils/diff_moteur.py projets/Trees-That-Break-the-Rules-of-Nature/idea4`.

## Modele d'entree

### AAAA-MM-JJ - titre court
- **Fichier / fonction** : `personnage.js`, `Anim.creerPersonnage`
- **Pourquoi** : le probleme rencontre dans cette idee (une phrase)
- **Ce qui change** : le comportement, en une ou deux phrases
- **Utilisation** : comment une scene l'appelle (exemple d'une ligne)
- **Compatible avec les autres idees** : oui / non (si non, ce qui casse)
- **Commit** : hash

## Entrees

### 2026-12-19 - plafond_physique (ligne pointillée + bande de verre)
- **Fichier / fonction** : `elements.js`, `Anim.creerPlafond`
- **Pourquoi** : le moteur n'avait aucun élément « plafond » ; le beat 1 de l'idée 4 en a besoin.
- **Ce qui change** : ajout d'une fonction ; rien d'existant n'est modifié.
- **Utilisation** : `A.creerPlafond(code, { x1, x2, y, t0, d, allume, sortie: { t0, d } })` puis `.maj(t)`
- **Compatible avec les autres idées** : oui (ajout seul)
- **Commit** : voir le commit « Animation : beat 1 »

### 2026-12-19 - regle_hauteur (tige en segments qui pousse, s'éclaire, s'assombrit)
- **Fichier / fonction** : `elements.js`, `Anim.creerRegle`
- **Pourquoi** : le moteur n'avait aucune règle graduée ; le beat 2 de l'idée 4 en a besoin.
- **Ce qui change** : ajout d'une fonction (plus des petits utilitaires internes `lisse`, `melange`) ; rien d'existant n'est modifié.
- **Utilisation** : `A.creerRegle(code, { x, yBas, yHaut, n, w, t0, d, eclaire: { t0, d }, lourd: { t0, d }, sortie: { t0, d } })` puis `.maj(t)`
- **Compatible avec les autres idées** : oui (ajout seul)
- **Commit** : voir le commit « Animation : beat 2 »

### 2026-12-19 - eau_montee (file de gouttes qui monte en ralentissant, attachée à un arbre)
- **Fichier / fonction** : `elements.js`, `Anim.creerEau`
- **Pourquoi** : le beat 2 de l'idée 4 a besoin d'une file de gouttes qui monte le long du tronc, ralentit et s'arrête presque.
- **Ce qui change** : ajout d'une fonction. La distance parcourue est intégrée une fois dans une table, donc tout reste fonction du temps `t` (le curseur peut aller n'importe où).
- **Utilisation** : `A.creerEau(monde, { x, yBas, yHaut, pied, d, t0, feuilles, gravite, difficile, sortie: { t0, d }, fin })` puis `.maj(t, rotationArbre)`
- **Compatible avec les autres idées** : oui (ajout seul)
- **Commit** : voir le commit « Animation : beat 2 »

### 2026-12-19 - barre_mesure (crochet gradué, bande translucide, texte, placés dans le monde)
- **Fichier / fonction** : `elements.js`, `Anim.creerBarreMesure`
- **Pourquoi** : le beat 3 de l'idée 4 a besoin d'une barre de mesure avec deux repères, une bande qui se remplit et un texte, qui suivent le zoom de la caméra.
- **Ce qui change** : ajout d'une fonction ; rien d'existant n'est modifié.
- **Utilisation** : `A.creerBarreMesure(monde, { x, yBas, y1, y2, bx1, texte, tx, ty, taille, t0, d, t1, t2, pulses: [t, t], tremble, sortie: { t0, d } })` puis `.maj(t)`
- **Compatible avec les autres idées** : oui (ajout seul)
- **Commit** : voir le commit « Animation : beat 3 »
