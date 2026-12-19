# Idée 8 : liste des assets (étape 2)

Idée : General Sherman, séquoia géant de 275 feet, base de plus de 36 feet, 52,500 cubic feet de bois, plus grand arbre à tronc unique de la Terre en volume.
Candidats retenus (plan_scenario.md) : candidat06 (référence, guide beat 1), candidat01 (guide beat 2), candidat09 (guide beat 3).
Aucun personnage dans cette idée : aucun visage à animer. Aucune pièce détachée : le décor et l'arbre sont chacun une seule pièce.

## Assets à générer

| id | beats | remplace | nature | mouvements | image de référence | zone utile / à ne pas reprendre | détourage / fond |
|----|-------|----------|--------|------------|--------------------|---------------------------------|------------------|
| decor_foret_large | 1, 3 | le décor de forêt de la frame (ciel, colline, petits arbres, soleil), sans le grand arbre ni les animaux | thématique remplacé (même forme visuelle, forêt de séquoias vide) | bloc unique : bascule vers le haut (beat 1), plan qui s'élargit (beat 3), halo du soleil qui pulse | c06 · t005019500 | tout le cadre ; ne pas reprendre le rhinocéros, l'éléphant, le grand arbre central, les palmiers, la fiche | détourage : non, fond : aucun (plein cadre) |
| arbre_sherman | 1, 3 | le grand arbre à canopées arrondies de la frame | thématique remplacé (même style, séquoia géant très haut) | bloc unique : balancement de la cime, montée de caméra (beat 1), grandit de 3 % (beat 3) | c06 · t005035000 | 2e référence : c06 · t005019500 (arbre entier, proportions du feuillage) ; ne pas reprendre le rhinocéros, l'éléphant, les palmiers, le décor | détourage : oui, fond #FF00FF (le feuillage est vert, ce qui exclut le vert ; aucune couleur proche du magenta dans l'arbre) |
| decor_base_tronc | 2 | le gros tronc rouge au pied évasé à gauche de la frame | thématique remplacé (même idée de gros plan sur un tronc, style plat du candidat 06) | bloc unique : poussée lente, se cale sur « 36 », glisse vers le bas sur « 52,500 » | c01 · t000127000 | 2e référence : c06 · t005035000 (style plat et texture du tronc) ; ne pas reprendre le gorille, l'ours, les étiquettes orange, le texte, les dégradés | détourage : non, fond : aucun (plein cadre) |

Réutilisation : decor_foret_large et arbre_sherman servent aux beats 1 et 3 avec la même forme, aucune génération de plus. Points à vérifier après génération : sur la frame de référence du décor, le décor est caché derrière le grand arbre et les animaux ; le modèle doit inventer les parties masquées (piège 9).

## Éléments faits en code

| élément | beat | type | données | référence de style (niveau · candidat · frame) | style repris (hex, forme, trait, police) | animation | emplacement |
|---------|------|------|---------|-----------------------------------------------|-------------------------------------------|-----------|-------------|
| cote_hauteur | 1 | cote verticale (trait avec deux repères) | aucune valeur écrite ; le nombre est dans fiche_hauteur | N1 · c01 · t000127000 | orange #D28F0B, aplat sans ombre, coins droits, trait 0,5 % de la hauteur de l'écran | se dessine du pied vers la cime à « roughly » ; repères qui palpitent ; disparaît à la coupe | x 51 %, y de 94 % (pied) à 4 % (cime) |
| fiche_hauteur | 1 | compteur dans une carte | « Height: roughly 275 feet » ; le nombre défile de 0 à 275 | N1 · c06 · t005022000 | carte blanche #FCFFFC, coins arrondis, ombre légère, texte noir #0C0F0E en gras, collée au bord gauche de l'écran | glisse depuis la gauche à « 275 », le nombre défile, flotte en continu, disparaît à la coupe | x de 0 à 34 %, y de 9 à 19 %, hauteur du texte 4,5 % de l'écran |
| cote_largeur | 2 | cote horizontale avec étiquette | étiquette « over 36 feet » | N1 · c01 · t000127000 | trait crème #FDF7D1, étiquette orange #D28F0B avec texte crème #FDF7D1 en gras, coins droits | trait qui s'étire depuis le centre à « 36 », étiquette qui grossit avec rebond, flèches qui palpitent, disparaît à la coupe | trait à y 72 %, de bord à bord du pied du tronc (mesuré à l'étape 3, environ x 44 % à 90 %), étiquette centrée à y 64 %, hauteur du texte 3,5 % |
| fiche_volume | 2 | compteur dans une carte | « Wood volume: » puis « about 52,500 cubic feet » ; le nombre défile de 0 à 52,500 | N1 · c06 · t005022000 | idem fiche_hauteur | glisse depuis la gauche à « 52,500 », le nombre défile, flotte, disparaît à la coupe | x de 0 à 32 %, y de 9 à 27 %, hauteur du texte 4 % |
| fiche_record | 3 | carte de titre | « Largest single-stem tree on Earth » puis « by volume » ; soulignement de « single-stem » | N1 · c09 · t005131000 | carte blanche #FCFFFC, coins arrondis, texte noir en gras ; trait orange #D28F0B | glisse à « volume », texte lettre par lettre, soulignement à « single-stem », tampon à « bigger », flotte | x de 0 à 44 %, y de 9 à 27 %, hauteur du texte 4 % |
| transition_1_2 | 1 → 2 | coupe franche | aucune | N1 · c06 · t005032500 et t005033000 | coupe sèche sans fondu | instantanée à 3,8 s | plein écran |
| transition_2_3 | 2 → 3 | coupe franche | aucune | N1 · c06 · t005032500 et t005033000 | coupe sèche sans fondu | instantanée à 9,8 s | plein écran |

Les frames de style sont dans `references_code/` (niveau N1 : candidats retenus). Les textes des cartes viennent du speech : « Height », « Wood volume », « Largest single-stem tree on Earth » et « by volume » sont des étiquettes, les chiffres et unités sont ceux du speech. Aucun chiffre de recherches.md n'est affiché (le diamètre exact, 274.9 ft, n'est pas affiché).

## Caméra

Dans les trois beats, la caméra oscille légèrement en continu, sans arrêt ni saut aux coupes de 3,8 s et 9,8 s (principe 12, section 3.3 ter). Marge de zoom : le décor est toujours affiché à l'échelle 1,05 ou plus, de sorte que ses bords ne sont jamais visibles, même aux extrémités de l'oscillation.

## Mise en place par beat

Durée par mot : beat 1 = 3,8 s ÷ 11 mots = 0,3455 s ; beat 2 = 6,0 s ÷ 17 mots = 0,3529 s ; beat 3 = 3,4 s ÷ 10 mots = 0,34 s. Instant = début du beat + rang du mot (à partir de 0) × durée par mot.

### Beat 1 · la hauteur (0,0 à 3,8 s)

**Cadrage** : grande scène de forêt en aplats, le séquoia géant occupe le cadre du sol à la cime, la caméra remonte le long du tronc, une cote et une fiche affichent 275 feet.

Texte : « General Sherman is a giant sequoia that climbs roughly 275 feet. » Beat court (3,8 s) : la bascule, la cote et le compteur s'enchaînent dans 1,4 s ; l'animateur règle les durées pour que le nombre atteigne 275 avant la coupe.

| élément | instant | position (x, y en %) | taille | couche |
|---------|---------|----------------------|--------|--------|
| decor_foret_large | 0,0 s | plein cadre ; pied de l'arbre à x 62 %, ligne d'herbe à y 88 % du décor (échelle 1,31 autour de ce point) | plein écran | 0 (derrière) |
| arbre_sherman | 0,0 s | centré à x 62 %, pied à y 88 % avant la bascule, à y 94 % après | hauteur 90 % de l'écran ; cime coupée par le haut avant la bascule | 1 |
| bascule de caméra (décor et arbre ensemble) | 2,42 s (« climbs ») | tout le groupe descend de 6 % de la hauteur de l'écran | | |
| cote_hauteur | 2,76 s (« roughly ») | x 51 %, de y 94 % à y 4 % | trait 0,5 % ; repères 3 % de large | 2 (devant l'arbre) |
| fiche_hauteur | 3,11 s (« 275 ») | x de 0 à 34 %, y de 9 à 19 % | texte 4,5 % de la hauteur | 3 (devant) |

Aucun recouvrement : la fiche (x ≤ 34 %) est à gauche de la cote (x 51 %) et la cime fait environ 11 % de large autour de x 62 % (de 56 % à 68 %). Éléments à séparer après génération : aucun (l'arbre est détouré sur son fond #FF00FF, le décor est un fichier à part).

### Beat 2 · la base et le volume (3,8 à 9,8 s)

**Cadrage** : gros plan sur le pied du tronc, décalé à droite, une cote horizontale mesure sa largeur de plus de 36 feet, puis une fiche affiche le volume de bois.

Texte : « Its base measures over 36 feet across, and its trunk holds about 52,500 cubic feet of wood. »

| élément | instant | position (x, y en %) | taille | couche |
|---------|---------|----------------------|--------|--------|
| decor_base_tronc | 3,8 s | plein cadre ; tronc de 44 % à 90 % à y 72 % | plein écran | 0 |
| cote_largeur (trait) | 5,21 s (« 36 ») | y 72 %, de bord à bord du pied du tronc | trait 0,5 % | 1 |
| cote_largeur (étiquette « over 36 feet ») | 5,21 s (« 36 »), juste après le trait | centrée au-dessus du trait, y 64 % | texte 3,5 % | 2 |
| fiche_volume | 8,04 s (« 52,500 ») | x de 0 à 32 %, y de 9 à 27 % | texte 4 % | 3 |

Aucun recouvrement : la fiche reste à gauche du tronc (x ≤ 32 %, tronc à x ≥ 44 % en bas et ≥ 50 % en haut). Le trait et l'étiquette se posent sur le tronc, pas sur un visage (il n'y en a aucun). Les bords exacts du pied seront mesurés sur l'image générée à l'étape 3.

### Beat 3 · le record (9,8 à 13,2 s)

**Cadrage** : le plan s'élargit sur l'arbre entier dans la forêt, une carte annonce le plus grand arbre à tronc unique de la Terre en volume.

Texte : « By volume, no other single-stem tree on Earth is bigger. »

| élément | instant | position (x, y en %) | taille | couche |
|---------|---------|----------------------|--------|--------|
| decor_foret_large (réutilisé, aucune génération de plus) | 9,8 s | plein cadre, échelle de 1,15 à 1,05 autour du pied de l'arbre (x 62 %, y 88 % du décor) | plein écran | 0 |
| arbre_sherman (réutilisé) | 9,8 s | centré à x 62 %, pied à y 92 % | hauteur de 79 % à 72 % de l'écran | 1 |
| fiche_record | 10,14 s (« volume ») | x de 0 à 44 %, y de 9 à 27 % | texte 4 % | 3 |
| soulignement de « single-stem » | 11,16 s | dans la carte | trait 0,4 % | 3 |
| grandissement de l'arbre | 12,86 s (« bigger ») | pied fixe à y 92 % | +3 % d'échelle | 1 |
| tampon de la carte | 12,86 s (« bigger ») | coin haut gauche fixe | +4 % | 3 |

Aucun recouvrement : la carte (x ≤ 44 %) est à gauche de la cime (de 57 % à 67 %).

## Instants des mots-clés

| beat | mot | rang (à partir de 0) | instant |
|------|-----|----------------------|---------|
| 1 | climbs | 7 | 2,42 s |
| 1 | roughly | 8 | 2,76 s |
| 1 | 275 | 9 | 3,11 s |
| 2 | 36 | 4 | 5,21 s |
| 2 | 52,500 | 12 | 8,04 s |
| 3 | By | 0 | 9,80 s |
| 3 | volume | 1 | 10,14 s |
| 3 | single-stem | 4 | 11,16 s |
| 3 | bigger | 9 | 12,86 s |

## Décisions

- D1 : le décor de forêt et l'arbre entier reviennent au beat 3 sans génération de plus ; le beat 2 a son propre décor de gros plan.
- D2 : les deux transitions sont des coupes franches, comme celle vue dans le candidat 06 entre les frames 5032500 et 5033000.
- D3 : fond magenta #FF00FF pour l'arbre (son feuillage est vert) ; mesures des couleurs sur la frame c06 · t005019500 par médiane de petites zones.
- D4 : un seul arbre d'un bloc et deux décors, aucune pièce détachée, aucun personnage : aucune consigne de visage.
- D5 : les cartes sont faites en code ; le texte vient du speech, rien n'est écrit dans les images.
- D6 : le cadrage des beats 1 et 3 repose sur le pied de l'arbre à x 62 %, y 88 % du décor, pour que les bords du décor ne soient jamais visibles.
- Valeurs de départ à ajuster à l'étape 3 : amplitude de la bascule (6 %), du balancement (±0,7°), des palpitations (±4 %), de la poussée du beat 2 (1,0 à 1,06).
