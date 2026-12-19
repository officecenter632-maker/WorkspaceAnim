# Idée 6 : liste des assets

Instants = début du beat + rang du mot (le premier mot a le rang 0) × temps du beat ÷ nombre de mots. Beat 1 : 13 mots, 4,5 s, 0,3462 s par mot. Beat 2 : 12 mots, 4,1 s, 0,3417 s par mot.

## Assets à générer

| id | beats | remplace | nature | mouvements | référence | zone utile | à ne pas reprendre | détourage · fond |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| decor_foret | 1, 2 | décor de marais rocheux de la frame (relief, buissons, herbe, eau) | thématique remplacé : clairière de séquoias vide, même plans et même style | passe en bloc au plan serré à la coupe du beat 2 ; poussée et oscillation avec le groupe | c05 · t004790500 | toute l'image : ciel, buissons, collines, bande d'herbe | squelette, serpent, fleurs roses, carte de texte, plante en éventail, eau | non · aucun (plein cadre) |
| hyperion | 1, 2 | sujet principal de la frame (premier plan) | thématique remplacé : arbre très haut et fin | 1 image unique ; balancement autour de la base ; penche à « Hyperion » et à « slender » | c05 · t004790500 | style des formes en aplats (plante en éventail, slime lime, collines brunes) | squelette, serpent, fleurs, carte de texte | oui · #FF00FF (le feuillage lime et le vert profond excluent le vert, aucun magenta dans l'arbre) |
| general_sherman | 1, 2 | sujet principal de la frame du beat 2 (grand animal qui remplit le bas de l'écran) | thématique remplacé : arbre massif au tronc colossal | 1 image unique ; grossit à « Sherman » et à « enormous » | c08 · t004971000 | grandes masses brunes lourdes, slime lime, style en aplats | crocodile, carte de texte, gouttes blanches | oui · #FF00FF (même raison que hyperion) |

## Récapitulatif par beat

### Beat 1 · Grand n'est pas gros

**Cadrage** : plan large fixe de la clairière, Hyperion à gauche, très haut et fin, General Sherman à droite, plus court mais très massif ; l'écart de hauteur est marqué entre les deux cimes.

- Décor : decor_foret. Assets : hyperion, general_sherman. Éléments en code : etiquette_hyperion, etiquette_sherman, ecart_hauteur. Données affichées : « Hyperion », « General Sherman », « about 100 feet » (tous dans le speech).
- Cadrage de l'écran : un seul panneau plein écran, pas de partage.

### Beat 2 · Le tronc écrase Hyperion

**Cadrage** : coupe franche sur un gros plan du même décor, le tronc de General Sherman occupe environ deux cinquièmes de la largeur de l'écran, à droite, Hyperion reste entièrement visible, fin, à gauche.

- Décor : decor_foret (réutilisation, aucune génération de plus). Assets : hyperion, general_sherman (réutilisation). Éléments en code : etiquette_hyperion (seconde apparition), transition_beat1_2. Données affichées : « Hyperion ».

## Mise en place par beat

| élément | beat | instant (s) | mot | x (%) | y (%) | taille (hauteur % écran) | couche | parent |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| decor_foret | 1 | 0,00 | Height | 50 | 50 | 100 | derrière tout | aucun |
| hyperion | 1 | 0,00 | Height | 40 | base 88 | 84 | milieu, derrière General Sherman | aucun |
| general_sherman | 1 | 0,00 | Height | 63 | base 88 | 61 | devant Hyperion | aucun |
| etiquette_sherman | 1 | 1,38 | Sherman | 63 | 72 | 4 | devant | general_sherman |
| ecart_hauteur (traits et flèche) | 1 | 2,77 | hundred | 86 | 5 à 27 | 22 | devant | aucun |
| ecart_hauteur (texte « about 100 feet ») | 1 | 3,12 | feet | 72 | 16 | 4 | devant | ecart_hauteur |
| etiquette_hyperion | 1 | 4,15 | Hyperion | 26 | 42 | 4 | devant | aucun |
| transition_beat1_2 | 2 | 4,50 | yet | centre 52 | centre 70 | ×2,8 | tout le groupe | aucun |
| etiquette_hyperion | 2 | 6,89 | Hyperion | 29 | 45 | 4 | devant | aucun |

Mesures sur la frame de référence du beat 1 (c05 · t004790500) : ligne de sol à 83 % de la hauteur, eau à partir de 88 % ; le sujet de la frame est en bas à droite (x 55 à 91 %, y 87 à 95 %). Les arbres remplacent ce sujet en prenant le sol à 88 %. Les tailles et les x des arbres sont des valeurs de départ, à ajuster à l'étape 3 (±5 %). Le gros plan du beat 2 (×2,8) suit le cadrage serré de c08 · t004971000 (le sujet remplit le bas de l'écran).

## Éléments faits en code

| élément | beat | type | données | référence de style (niveau · candidat · frame) | style repris (hex, forme, trait, police) | animation | emplacement |
| --- | --- | --- | --- | --- | --- | --- | --- |
| etiquette_hyperion | 1, 2 | étiquette | « Hyperion » | N1 · c05 · t004781500 | carte blanche #FBFDFA, coins légèrement arrondis, ombre douce, texte gras sans empattement #292D29 | fondu et glissement vers le haut au mot ; flottaison légère ; fondu à la coupe, puis réapparition au beat 2 | beat 1 x 26 %, y 42 % ; beat 2 x 29 %, y 45 % |
| etiquette_sherman | 1 | étiquette | « General Sherman » | N1 · c05 · t004781500 | même carte que ci-dessus | fondu et glissement vers le haut au mot ; attachée au tronc ; fondu à la coupe | x 63 %, y 72 % |
| ecart_hauteur | 1 | flèche de mesure avec carte de texte | « about 100 feet » (le speech dit « a hundred feet ») | N2 · c03 · t000048000 | traits fins droits #292D29, flèche à deux pointes, carte blanche #FBFDFA, texte gras #292D29, aplats sans ombre | deux pointillés se tracent depuis les cimes, la flèche se dessine de haut en bas, le texte apparaît à « feet », pulse à « shorter » | flèche à x 86 %, y 5 à 27 % ; texte à x 72 %, y 16 % |
| transition_beat1_2 | 1 → 2 | transition | aucune | N1 · c05 · t004802000 → t004802500 | coupe franche, sans fondu ni volet | coupe à 4,50 s vers le plan serré ×2,8 du groupe | plein écran |

Niveaux de recherche pour ecart_hauteur : N1 (candidats 05 et 08) ne montre aucune flèche ni repère de mesure ; N2 (autres candidats de l'idée) donne le repère vertical de c03, retenu. N3 et N4 non nécessaires.

## Décisions fermées

- D1 : décor et arbres du beat 1 réutilisés au beat 2, aucune génération de plus.
- D2 : transition en coupe franche (c05 · t004802000 → t004802500).
- D3 : fond #FF00FF pour les deux arbres (le vert #00FF00 est exclu par le feuillage #89C43A et #009576).
- D4 : chaque arbre est une image unique, sans pièces détachées.
- D5 : l'étiquette « Hyperion » est affichée aux mots « Hyperion » du speech (4,15 s puis 6,89 s).
- D6 : « about 100 feet » affiché pour « a hundred feet » ; 275 ft et 380 ft ne sont pas affichés.

## À vérifier après génération

- decor_foret : les zones cachées derrière le sujet de la référence sont inventées par le modèle ; vérifier qu'aucun arbre ni objet n'apparaît.
- hyperion et general_sherman : vérifier le rapport de largeur du tronc (Sherman nettement plus épais) et que le magenta n'apparaît pas dans l'arbre.
- Amplitudes des mouvements (balancement, grossissement, zoom ×2,8) : valeurs de départ, à ajuster à l'étape 3.
- D5 (étape 3) : retrait des traits de contour violets restés du fond magenta dans les SVG de hyperion (12) et general_sherman (3) ; ce sont des liserés de fond, pas des formes de l'arbre.
