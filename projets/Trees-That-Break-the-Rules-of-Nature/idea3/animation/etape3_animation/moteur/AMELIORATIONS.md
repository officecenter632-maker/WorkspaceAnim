# Ameliorations du moteur faites dans projets/Trees-That-Break-the-Rules-of-Nature/idea3

Base : moteur commun version 1.1 (empreintes dans `BASE.json`).
Ce fichier est relu a la fin par l'utilisateur et une autre IA pour decider quoi reporter dans `moteur_commun/`.
**Une entree par modification, ecrite au moment ou elle est faite.** Le patch exact : `python3 outils/diff_moteur.py projets/Trees-That-Break-the-Rules-of-Nature/idea3`.

## Modele d'entree

### AAAA-MM-JJ - titre court
- **Fichier / fonction** : `personnage.js`, `Anim.creerPersonnage`
- **Pourquoi** : le probleme rencontre dans cette idee (une phrase)
- **Ce qui change** : le comportement, en une ou deux phrases
- **Utilisation** : comment une scene l'appelle (exemple d'une ligne)
- **Compatible avec les autres idees** : oui / non (si non, ce qui casse)
- **Commit** : hash

## Entrees



### 2026-12-19 - carton de texte (carte blanche, texte écrit lettre par lettre)
- **Fichier / fonction** : `elements.js`, `Anim.creerCarton`
- **Pourquoi** : le moteur commun n'a que le compteur et les pictogrammes ; les beats 1 et 3 de cette idée ont des cartons « Hyperion », « 380 feet », « 600 to 800 years ».
- **Ce qui change** : ajout d'une fonction (rien d'existant modifié) : carte #F8F8FC à coins arrondis, texte #000007 en gras, entrée par le haut, la droite ou la gauche avec rebond, écriture lettre par lettre, flottaison de ±0,5 % de la hauteur.
- **Utilisation** : `A.creerCarton(code, { x: 368, y: 113, h: 94, texte: 'Hyperion', entree: { t0: 0.33, d: 0.55, de: 'haut' }, ecriture: { t0: 0.33, d: 0.6 } })` puis `carton.maj(t)`.
- **Compatible avec les autres idées** : oui (ajout seul).
- **Commit** : (voir le commit « Animation : beat 1 »)
