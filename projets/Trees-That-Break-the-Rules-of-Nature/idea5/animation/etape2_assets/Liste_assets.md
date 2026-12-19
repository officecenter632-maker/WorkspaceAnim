# Idée 5 : liste des assets (étape 2)

Format de l'écran : 16:9 (1920x1080). Le candidat 06 est une vidéo verticale : il ne sert que de référence de style (grillage, repère et rayons).
Aucun candidat ne montre un séquoia : les références ne donnent que le style (aplats, herbes, personnages, cartons).

## Assets (images à générer)

| id | beats | remplace | nature | mouvements et pièces | image de référence | zone utile / à ne pas reprendre | détourage et fond |
|---|---|---|---|---|---|---|---|
| decor_foret | 1, 2, 3, 4 | décor de savane et de ciel de brume (candidat 04) | thématique remplacé (forêt de séquoias, même style) | un seul bloc : oscillation, inclinaison, zoom en bloc | candidat 04 `t000121000.webp` (herbes) et `t000116500.webp` (ciel) | herbes, ciel, bandes de brume / texte « APRIL 2019 » et nom du parc | non, fond : aucun (plein cadre) |
| arbre_hyperion | 1, 2, 3, 4 | rien (objet thématique, forme libre) | thématique remplacé | un seul bloc : balancement, grandit, descend avec la caméra | candidat 04 `t000121000.webp` (style des végétaux) | aplats de feuillage / personnages, texte | oui, fond #FF00FF |
| randonneur_1 | 2 | femme accroupie et garde du candidat 04 (personnage sur le sol) | thématique remplacé | 10 pièces : torse, tete, bras_g, bras_d, jambe_g, jambe_d, oeil_g, oeil_d, bouche_neutre, bouche_ouverte | candidat 04 `t000121000.webp` (style) et `t000119000.webp` (corps entier) | silhouette, proportions / chapeau et tenue du garde, loupe | oui, fond #00FF00 |
| randonneur_2 | 2 | idem randonneur_1 (autre tenue) | thématique remplacé | 10 pièces, mêmes ids que randonneur_1 | candidat 04 `t000121000.webp` et `t000119000.webp` | idem | oui, fond #00FF00 |
| objets_zone | 2, 3, 4 | grillage du candidat 06 et herbes du candidat 04 | thématique remplacé | 3 éléments séparés après génération : barriere, panneau, sol_pietine | candidat 06 `t000001500.webp` (grillage) et candidat 04 `t000121000.webp` (terre, herbes) | losanges du grillage, terre / personnage, tuyau, texte | oui, fond #00FF00 |

Les frames provisoires du statut (06 `t000001500`, 04 `t000125500`, 06 `t000006500`, 09 `t000588500`) ont été regardées : 04 `t000125500` (poste de police) ne montre aucun randonneur, il est remplacé par 04 `t000121000` pour le beat 2 ; 06 `t000006500` (carte « ZONE OF DEATH ») ne sert que de style pour la cote et le symbole ; 09 `t000588500` sert de style pour le carton de la peine.

## Récapitulatif par beat

| beat | décor | assets | éléments en code |
|---|---|---|---|
| 1 (0 à 3,97 s) | decor_foret | arbre_hyperion | etiquette_lieu, cote_hauteur |
| 2 (3,97 à 8,78 s) | decor_foret | arbre_hyperion, randonneur_1, randonneur_2, objets_zone (sol_pietine) | transition_iris_1_2 |
| 3 (8,78 à 11,33 s) | decor_foret | arbre_hyperion, objets_zone (barriere, panneau) | carton_annee, symbole_interdit, transition_iris_2_3 |
| 4 (11,33 à 15,3 s) | decor_foret (zoom sur l'entrée) | arbre_hyperion, objets_zone (barriere, panneau) | carton_amende, carton_peine, transition_iris_3_4 |

## Mise en place par beat (2.5 bis)

Position en % de l'écran (centre de l'élément, à ±5 %), taille = hauteur en % de l'écran, couche 0 = derrière, 1 = devant. Mesures prises sur les frames de référence du même type d'élément.

| beat | élément | instant d'apparition | x ; y | taille | couche | parent / remarque |
|---|---|---|---|---|---|---|
| 1 | decor_foret | 0,00 s | 50 ; 50 | 100 % | 0 | plein cadre |
| 1 | arbre_hyperion | 0,00 s (« Hyperion ») | 50 ; 55 | 115 % (la cime sort du cadre) | 1 | pied à 95 % de la hauteur |
| 1 | cote_hauteur | 2,27 s (« 380 ») | 36 ; 50 | 85 % | 2 | à gauche de l'arbre |
| 1 | etiquette_lieu | 3,12 s (« Redwood ») | 50 ; 10 | 12 % | 2 | en haut, centré |
| 2 | transition_iris_1_2 | 3,97 s (« Its ») | 50 ; 90 | plein écran | 3 | centre : pied de l'arbre |
| 2 | randonneur_1 | 3,97 s | 22 ; 82 | 24 % | 1 | marche vers la droite |
| 2 | randonneur_2 | 3,97 s | 32 ; 84 | 24 % | 1 | derrière randonneur_1 de 8 % en x |
| 2 | sol_pietine | 6,80 s (« wore ») | 50 ; 92 | 8 % | 0 | au pied de l'arbre, parent : arbre |
| 3 | transition_iris_2_3 | 8,78 s (« By ») | 50 ; 90 | plein écran | 3 | centre : pied de l'arbre |
| 3 | carton_annee | 9,06 s (« 2022 ») | 12 ; 10 | 10 % | 2 | en haut à gauche |
| 3 | barriere | 9,91 s (« sealed ») | 50 ; 85 | 20 % | 1 | devant le pied de l'arbre ; cache sol_pietine voulu |
| 3 | panneau | 9,91 s (« sealed ») | 68 ; 78 | 28 % | 1 | à droite de la barrière |
| 3 | symbole_interdit | 9,91 s (« sealed ») | 68 ; 72 | 12 % | 2 | parent : panneau |
| 4 | transition_iris_3_4 | 11,33 s (« Step ») | 50 ; 90 | plein écran | 3 | centre : pied de l'arbre |
| 4 | carton_amende | 13,60 s (« $5,000 ») | 38 ; 40 | 18 % | 2 | ne cache ni l'arbre ni la barrière |
| 4 | carton_peine | 14,17 s (« six ») | 66 ; 40 | 18 % | 2 | à droite de la carte de l'amende |

Éléments à séparer après génération : objets_zone en barriere, panneau, sol_pietine (3.1).
Le beat 3 dure 2,55 s : l'année, la barrière, le panneau et le symbole arrivent en 1,1 s (instants du speech) ; amplitudes à ajuster à l'étape 3.

## Éléments faits en code

| élément | beat | type | données | référence de style (niveau · candidat · frame) | style repris (hex, forme, trait, police) | animation | emplacement |
|---|---|---|---|---|---|---|---|
| etiquette_lieu | 1 | texte de lieu | « REDWOOD NATIONAL PARK » | N1 · 04 · t000116500 | texte #2F3E3A en gras, majuscules, sur brume #A4E6D6 | s'écrit lettre par lettre au mot « Redwood » | haut, centré |
| cote_hauteur | 1 | flèche de mesure | « 380 feet » | N1 · 06 · t000006500 | trait #6E9D38, bouts arrondis, repère sombre | se dessine de bas en haut au mot « 380 » | à gauche de l'arbre |
| carton_annee | 3 | carton | « 2022 » | N1 · 04 · t000116500 | carton blanc #FDFFFD, coins arrondis, texte sombre gras, ombre légère | tombe du haut avec rebond au mot « 2022 » | haut, à gauche |
| symbole_interdit | 3 | icône | cercle barré rouge | N1 · 06 · t000006500 | rouge #F16B4C, trait épais, rayons courts | se dessine sur le panneau au mot « sealed » | sur le panneau |
| carton_amende | 4 | carte et compteur | « $5,000 » | N1 · 04 · t000134000 | carte blanche #FDFFFD arrondie, texte sombre gras, ombre #8C84A2 | grandit puis le nombre défile de 0 à « $5,000 » | centre gauche |
| carton_peine | 4 | carte calendrier | « SIX MONTHS » | N1 · 09 · t000588500 | fond #F6D1B6, bandeau #F16B4C, texte #4E2125 | glisse depuis la droite au mot « six » | centre droit |
| transition_iris_1_2 | 1 → 2 | transition | aucune | N1 · 04 · t000135000 | cercle à bord net qui grandit | iris depuis le pied de l'arbre | plein écran |
| transition_iris_2_3 | 2 → 3 | transition | aucune | N1 · 04 · t000135000 | idem | idem | plein écran |
| transition_iris_3_4 | 3 → 4 | transition | aucune | N1 · 04 · t000135000 | idem | idem | plein écran |

Les chiffres affichés viennent du speech : 380 feet, 2022, $5,000, six months. Rien d'autre n'est affiché.

## Décisions (fermées)

- L'entrée de la zone au beat 4 est le même décor avec la barrière et le panneau, zoomé de 8 % : aucun décor de plus.
- Les randonneurs marchent sans plier les membres (bras et jambes d'une pièce) : le speech ne demande que marcher et piétiner ; 10 pièces au plus par génération.
- Aucun sourcil généré : les randonneurs n'ont pas de sourcils dessinés dans la référence ; l'expression passe par la bouche et l'inclinaison de la tête (2.4, point 8).
- Les couleurs de fond : #FF00FF pour l'arbre (feuillage vert), #00FF00 pour les randonneurs et les objets (aucun vert dans leurs couleurs).
- Transition entre beats : iris (seule transition vue dans les frames retenues), centré au pied de l'arbre.
- Les 4 frames provisoires du statut ont été remplacées pour le beat 2 (voir plus haut) ; les autres restent.

Décisions étape 3, beat 1 (agent) : (D4) le décor ne fait que 941 px de haut, donc le basculement de 10 % vers la cime (« rises ») est accompagné d'un dézoom de 1,40 à 1,05, sans quoi un bord vide apparaîtrait ; (D5) etiquette_lieu placée en haut à droite de l'arbre (centre x = 1300 px) au lieu du centre, car centrée elle recouvrirait la cime ; (D6) pas de poussée de caméra en fin de beat 1 : elle couperait la cime ; (D7) cote_hauteur à x = 34 % (et non 36 %) pour rester à gauche du pied de l'arbre pendant le dézoom.
