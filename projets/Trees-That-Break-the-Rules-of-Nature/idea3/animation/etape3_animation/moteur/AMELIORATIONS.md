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

### 2026-12-19 - trait de niveau et cote verticale (beat 2)
- **Fichier / fonction** : `elements.js`, `Anim.creerNiveau` et `Anim.creerCote`
- **Pourquoi** : le beat 2 compare la cime de l'arbre à la statue : un trait de niveau horizontal et une cote verticale « 305 feet » sont nécessaires ; le moteur commun n'a ni l'un ni l'autre.
- **Ce qui change** : ajout de deux fonctions (rien d'existant modifié). `creerNiveau` : trait sombre qui se trace de x1 vers x2, pastille de départ, trait de fin, scintillement ±5 %. `creerCote` : trait vertical tracé de bas en haut, flèche à chaque bout, traits d'appel clairs, texte tourné dans une pastille claire, scintillement ±5 %.
- **Utilisation** : `A.creerNiveau(monde, { x1: 1132, x2: 234, y: 113, t0: 5.74, d: 0.9 })` ; `A.creerCote(monde, { x: 267, yBas: 866, yHaut: 264, appelBas: { x: 430 }, appelHaut: { x: 480 }, texte: '305 feet', t0: 7.11, d: 0.45, texteT0: 7.5, texteD: 0.25 })`, puis `.maj(t)`. Ils se posent dans le monde (pas dans la couche code) quand ils mesurent un objet du décor, pour rester alignés avec lui pendant l'oscillation de la caméra.
- **Compatible avec les autres idées** : oui (ajout seul).
- **Commit** : (voir le commit « Animation : beat 2 »)

### 2026-12-19 - eau ondulée (beat 3)
- **Fichier / fonction** : `elements.js`, `Anim.creerEau`
- **Pourquoi** : l'eau du décor de l'aube est dans une image fixe ; elle doit avoir un peu de mouvement.
- **Ce qui change** : ajout d'une fonction (rien d'existant modifié) : l'image du décor est recopiée en bandes horizontales sous la ligne d'eau, chaque bande glisse latéralement de quelques pixels (sinusoïdes de périodes différentes, fonction de t, sans hasard).
- **Utilisation** : `eau = A.creerEau(bloc, { src: 'decors/decor_aube.svg', yHaut: 0.62 * A.H, bandes: 6, amp: 7, periode: 4.2 })` après l'image du décor, puis `eau.maj(t)`.
- **Compatible avec les autres idées** : oui (ajout seul).
- **Commit** : (voir le commit « Beat 3 : eau animée »)
