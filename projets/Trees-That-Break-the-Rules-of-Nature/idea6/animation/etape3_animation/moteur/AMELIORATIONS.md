# Ameliorations du moteur faites dans projets/Trees-That-Break-the-Rules-of-Nature/idea6

Base : moteur commun version 1.1 (empreintes dans `BASE.json`).
Ce fichier est relu a la fin par l'utilisateur et une autre IA pour decider quoi reporter dans `moteur_commun/`.
**Une entree par modification, ecrite au moment ou elle est faite.** Le patch exact : `python3 outils/diff_moteur.py projets/Trees-That-Break-the-Rules-of-Nature/idea6`.

## Modele d'entree

### AAAA-MM-JJ - titre court
- **Fichier / fonction** : `personnage.js`, `Anim.creerPersonnage`
- **Pourquoi** : le probleme rencontre dans cette idee (une phrase)
- **Ce qui change** : le comportement, en une ou deux phrases
- **Utilisation** : comment une scene l'appelle (exemple d'une ligne)
- **Compatible avec les autres idees** : oui / non (si non, ce qui casse)
- **Commit** : hash

## Entrees

### 2026-12-19 - Caméra : plan serré décentré
- **Fichier / fonction** : `moteur.js`, `Anim.camera(t, zoom, centre)`
- **Pourquoi** : le beat 2 passe à un plan serré x2,8 sur une zone qui n'est pas au centre de l'image ; la caméra ne savait que zoomer autour d'un point fixe.
- **Ce qui change** : un 3e argument facultatif `centre {x, y}` (point du monde ramené au milieu de l'écran) ; sans lui, le comportement est identique.
- **Utilisation** : `Anim.camera(t, 2.8, { x: 869, y: 659 })`
- **Compatible avec les autres idées** : oui (argument facultatif)
- **Commit** : voir l'historique du dossier
