# Idée 4 : liste des assets

Conventions : gauche et droite = côtés de l'image. Positions en % de l'écran (x depuis la gauche, y depuis le haut), ±5 %. Les instants sont calculés par script : début du beat + rang du mot (le premier mot a le rang 0) × durée du beat ÷ nombre de mots. Les frames de référence font 854 x 480 ; la scène de l'animation fait 1672 x 941.

## Assets à générer

| id | beats | remplace | nature | mouvements et pièces | référence | zone utile et à ne pas reprendre | détourage |
|----|-------|----------|--------|----------------------|-----------|----------------------------------|-----------|
| decor_foret | 1, 2, 3 | le fond de forêt de la frame (sans les arbres à visage) | thématique remplacé | une seule image, poussée de caméra en bloc avec l'arbre ; aucune pièce | c07 · t238000 | toute l'image ; ne pas reprendre les visages des arbres, la bulle « This is it. We're dying. », le texte | non, fond : aucun (plein cadre) |
| hyperion | 1, 2, 3 | l'arbre central de la frame | thématique remplacé | d'un seul bloc : s'étire vers le plafond, balancement, frémissement, arrêt sous la barre ; une pièce : hyperion | c07 · t242500 | l'arbre entier ; ne pas reprendre le visage, les arbres voisins, la bulle | oui, fond #FF00FF (arbre vert et brun, le magenta en est le plus éloigné) |
| racines_coupe_sol | 2 | rien dans la frame (référence de style : troncs bruns de la frame) | thématique remplacé | d'un seul bloc : se dévoile par un volet descendant au mot « roots » ; une pièce : racines_coupe_sol | c07 · t238000 | la bande de sol et les racines ; ne pas reprendre les arbres, les visages, la bulle | oui, fond #FF00FF (terre brune, le magenta en est le plus éloigné) |

Réutilisation : `decor_foret` et `hyperion` reviennent aux beats 2 et 3 (même image, aucune génération de plus).

## Récapitulatif par beat

### Beat 1 · Hyperion sous un plafond invisible

**Cadrage** : plan large de la forêt, Hyperion seul au centre, un plafond de verre se dessine au-dessus de sa cime.
- Décor : decor_foret (plein cadre).
- Assets : hyperion.
- Éléments en code : plafond_physique.
- Données affichées : aucune (aucun texte).

### Beat 2 · L'eau monte contre la gravité

**Cadrage** : même plan ; une règle de hauteur pousse à droite du tronc, la coupe de sol se dévoile en bas avec les racines, une file de gouttes monte du pied jusqu'à la cime en ralentissant.
- Décor : decor_foret (plein cadre).
- Assets : hyperion, racines_coupe_sol.
- Éléments en code : regle_hauteur, eau_montee, transition_1_2.
- Données affichées : aucune (aucun texte ni chiffre).

### Beat 3 · La limite de 400 à 425 pieds

**Cadrage** : même plan ; une barre de mesure verticale monte à droite de l'arbre jusqu'à la cime, la bande de la limite se remplit au-dessus, l'arbre s'arrête sous cette bande.
- Décor : decor_foret (plein cadre).
- Assets : hyperion.
- Éléments en code : barre_mesure, transition_2_3.
- Données affichées : « 400 to 425 feet » (dans le speech).

## Mise en place par beat

Plan unique pour les trois beats : la ligne du sol est à y 81 % ; le pied d'Hyperion est sur cette ligne à x 48 % ; sa cime est à y 15 % (hauteur 66 % de l'écran), ce qui fait 400 pieds sur l'échelle de la barre ; la limite de 425 pieds est à y 11 %. Les mesures viennent de la frame c07 t238000 (ligne du sol vers 81 %, arbre central entre x 42 % et 52 %) et sont à ajuster à l'étape 3 après génération. Couche 0 = derrière, 1 = arbre, 2 = devant.

| beat | élément | instant d'apparition (s) | x (%) | y (%) | taille (hauteur, % de l'écran) | couche | parent |
|------|---------|--------------------------|-------|-------|--------------------------------|--------|--------|
| 1 | decor_foret | 0,00 | 50 | 50 | 100 | 0 | aucun |
| 1 | hyperion | 0,00 | 48 | 81 (pied) | 66 | 1 | aucun |
| 1 | plafond_physique | 1,38 (« ceiling ») | 50 | 11 | 3 (bande) | 2 | aucun |
| 2 | decor_foret | 3,30 | 50 | 50 | 100 | 0 | aucun |
| 2 | hyperion | 3,30 | 48 | 81 (pied) | 66 | 1 | aucun |
| 2 | regle_hauteur | 4,39 (« climb ») | 62 | de 81 à 15 | 66 | 2 | aucun |
| 2 | racines_coupe_sol | 5,20 (« roots ») | 50 | de 81 à 100 | 19 | 1 (sous le tronc) | aucun |
| 2 | eau_montee | 5,20 (« roots ») | 48 | de 88 à 18 | 70 | 2 | hyperion |
| 3 | decor_foret | 9,00 | 50 | 50 | 100 | 0 | aucun |
| 3 | hyperion | 9,00 | 48 | 81 (pied) | 66 | 1 | aucun |
| 3 | barre_mesure | 9,82 (« cutoff ») | 64 | de 81 à 11 | 70 | 2 | aucun |

Instants des mots clés :
- Beat 1 : « Hyperion » 0,00 s, « ceiling » 1,38 s, « physics » 1,93 s.
- Beat 2 : « Water » 3,57 s, « climb » 4,39 s, « roots » 5,20 s, « leaves » 6,29 s, « gravity » 6,83 s, « foot » 7,91 s, « tougher » 8,73 s.
- Beat 3 : « cutoff » 9,82 s, « 400 » 10,64 s, « 425 » 11,19 s, « Past » 11,74 s, « growing » 13,93 s.

Remarques de mise en place :
- Aucun élément en code ne couvre un visage ni un pied : il n'y a aucun personnage. Le texte « 400 to 425 feet » est aligné à gauche dès x 66 %, y 13 %, hauteur 4 % de l'écran (au-dessus du minimum de 2,5 %), à droite de la barre, hors du feuillage et hors de la bande translucide (x 36 à 64 %).
- Les gouttes d'eau sont attachées à Hyperion (elles suivent son balancement). La règle et la barre sont attachées à la scène.
- Éléments à séparer après génération : aucun (une image par asset). Le fond uni #FF00FF est retiré à l'étape 3.
- Les racines doivent tomber sous le pied du tronc (x 48 %) : calage fin à l'étape 3.
- Beat le plus court : le beat 1 (3,3 s) ne contient que deux gestes (plafond, éclat) et un étirement de l'arbre, sans chevauchement.

## Éléments faits en code

| élément | beat | type | données | référence de style (niveau · candidat · frame) | style repris (hex, forme, trait, police) | animation | emplacement |
|---------|------|------|---------|-----------------------------------------------|------------------------------------------|-----------|-------------|
| plafond_physique | 1 | ligne pointillée et bande de verre | aucune | N1 · c02 · t213000 | blanc #FDFDFB, trait de 1 % de la hauteur, bouts droits, sans ombre | se dessine au mot « ceiling », s'éclaire au mot « physics » | y 11 %, de x 15 % à x 85 %, devant l'arbre |
| regle_hauteur | 2 | règle graduée verticale | aucune (segments sans chiffres) | N1 · c01 · t046000 | lime #9FBB01, tige étroite en segments réguliers, sans ombre | pousse au mot « climb », s'éclaire de haut en bas au mot « foot », s'assombrit au mot « tougher » | x 62 %, de y 81 % à y 15 % |
| eau_montee | 2 | file de gouttes rondes | aucune | N1 · c02 · t213000 | bleu #22C0E3, ronds pleins de 1,2 % de la hauteur, sans contour | sort des racines au mot « roots », atteint les feuilles au mot « leaves », ralentit aux mots « gravity » et « tougher » | axe du tronc, x 48 %, de y 88 % à y 18 % |
| barre_mesure | 3 | crochet vertical gradué et bande | « 400 to 425 feet » | N1 · c02 · t213000 | blanc #FDFDFB, trait de 1 %, repère au milieu, texte en gras blanc, police sans empattement | se dessine au mot « cutoff », repères aux mots « 400 » et « 425 », éclats aux mots « Past » et « growing » | x 64 %, de y 81 % à y 11 % ; bande de x 36 % à x 64 % ; texte aligné à gauche dès x 66 %, y 13 % |
| transition_1_2 | 1 → 2 | coupe franche, décor continu | aucune | N1 · c07 · t246500 | aucun style repris | éléments du beat 1 en fondu, éléments du beat 2 en entrée | plein écran |
| transition_2_3 | 2 → 3 | coupe franche, décor continu | aucune | N1 · c07 · t246500 | aucun style repris | éléments du beat 2 en sortie, éléments du beat 3 en entrée | plein écran |

Le rendu de la police des textes (« 400 to 425 feet ») reprend l'allure grasse et blanche du texte de la frame c02 t213000, sans reprendre ses mots.

## Décisions fermées

- D1 : Hyperion est dessiné sans visage. Le speech n'a aucune émotion à jouer, les visages des arbres de la frame c07 sont de l'humour de la vidéo d'origine, et un visage ajouterait au moins six pièces à générer et à caler pour rien. Le style plat et les couleurs de la frame sont gardés.
- D2 : les trois beats utilisent le même décor et le même arbre (un seul plan). Les candidats ne sont qu'un guide ; l'idée est une seule scène continue. Les transitions sont des coupes franches avec changement des éléments en code (la frame c07 t246500 montre un volet circulaire, non repris : le décor ne change pas).
- D3 : fond de détourage #FF00FF pour l'arbre et les racines (feuillage vert et tronc brun excluent le vert ; le magenta est le plus éloigné).
- D4 : l'arbre est à l'échelle 400 pieds = cime à y 15 % ; la limite de 425 pieds est à y 11 %. Hyperion mesure environ 380 pieds mais ce chiffre n'est pas dans l'idée, il n'est pas affiché ; l'écran montre l'arbre qui s'arrête sous la bande, comme le dit le scénario.
- D5 : les racines sont un asset à part (racines_coupe_sol), généré avec la frame de troncs comme référence de style, parce qu'aucune frame ne montre de racines.
- D6 : les gouttes d'eau, la règle et la barre sont faites en code ; l'eau n'est pas un asset parce qu'elle est géométrique.

- D7 : la poussée de caméra est continue sur les trois beats (105 % → 106 % → 107,5 % → 109 %) ; la cime d'Hyperion a une hauteur de repos à y 15 % (400 pieds) et ne dépasse jamais le bas de la bande de mesure à l'arrêt.

## À vérifier à l'étape 3

- Le pied de l'arbre généré doit tomber sur la ligne du sol à 81 % du décor généré (la ligne du sol demandée dans le prompt peut dériver de quelques %).
- Les racines générées : la racine centrale doit se trouver au milieu du bord supérieur, sous le pied du tronc.
- Les valeurs des gestes (3 %, 1,5 %, ±0,5°, ±1°) sont des valeurs de départ, à ajuster à l'étape 3.
