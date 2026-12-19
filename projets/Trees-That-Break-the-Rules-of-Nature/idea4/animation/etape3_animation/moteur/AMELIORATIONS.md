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
