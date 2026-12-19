# Idée 1 : liste des assets

## Assets à générer

| id | beats | remplace | nature | mouvements | image de référence | zone utile | à ne pas reprendre | détourage |
|---|---|---|---|---|---|---|---|---|
| decor_cote_brume | 1 | l'île-prison dans la baie (c04) | thématique remplacé | pièce unique `decor` : poussée de caméra lente en bloc, avec les nappes posées dessus | c04 · t000055000 | mer, ciel, ligne de côte | bâtiments, soleil et reflets, tour, logo | non, fond : aucun (plein cadre) |
| nappes_brume | 1, 2 | le nuage plat blanc (c09) | thématique remplacé | 3 pièces sans parent : `nappe_1`, `nappe_2`, `nappe_3` ; glissent, dérivent, s'écartent | c09 · t000387000 | le nuage blanc arrondi en haut à gauche | personnage, ciel bleu, collines, volet blanc, logo | oui, fond #00FF00 (aucun vert dans les nappes blanches) |
| decor_foret_sequoias | 2 | la forêt de conifères dans la brume (c09) | thématique remplacé | pièce unique `decor` : poussée de caméra lente en bloc, avec l'arbre et les nappes posés dessus | c09 · t000380000 | arbres sombres, ciel pâle, sol brun-gris | personnage, logo | non, fond : aucun (plein cadre) |
| sequoia_geant | 2 | le conifère au tronc brun (c09) | thématique remplacé | 2 pièces : `tronc` (sans parent) et `cime` (parent `tronc`, articulation sommet du tronc) ; grandit, se balance | c09 · t000368000 | conifère vert sombre au tronc brun | flammes, pompiers, logo | oui, fond #FF00FF (tronc brun #643414 et feuillage vert sombre : le magenta est le plus éloigné) |

Instants : début du beat + rang du mot × durée par mot, rang 0 pour le premier mot, 0,3 s par mot dans les deux beats (beat 1 : 1,8 s ÷ 6 mots ; beat 2 : 3,0 s ÷ 10 mots). Beat 1 : Fog 0,0 · blankets 0,3 · the 0,6 · Northern 0,9 · California 1,2 · shoreline 1,5. Beat 2 : The 1,8 · coast 2,1 · redwoods 2,4 · growing 2,7 · there 3,0 · often 3,3 · tower 3,6 · beyond 3,9 · 300 4,2 · feet 4,5.

### Beat 1 · Brume sur la côte du nord de la Californie
**Cadrage** : une côte sauvage vue de la mer, une pointe boisée à l'horizon, trois nappes de brume qui glissent pour la couvrir, et la carte « Northern California » en haut à gauche.

- Décor : `decor_cote_brume`.
- Assets : `nappes_brume` (nappe_1, nappe_2, nappe_3).
- Éléments en code : `etiquette_lieu`.
- Données affichées : « Northern California » (dans le speech).
- Frame de référence : c04 · t000055000.

### Beat 2 · Des séquoias qui dépassent 300 pieds
**Cadrage** : une forêt de séquoias dans la brume, un grand arbre à droite qui s'étire vers le haut, une règle graduée à gauche qui monte jusqu'à 300 pieds et un trait pointillé qui montre la cime au-dessus.

- Décor : `decor_foret_sequoias`.
- Assets : `sequoia_geant` (tronc, cime), `nappes_brume` (réutilisation, aucune génération de plus).
- Éléments en code : `repere_hauteur`, `etiquette_300_feet`.
- Transition d'entrée : `transition_1_2` (coupe franche à 1,8 s).
- Données affichées : « 300 feet » (dans le speech).
- Frame de référence : c09 · t000380000.

## Éléments faits en code

| élément | beat | type | données | référence de style (niveau · candidat · frame) | style repris (hex, forme, trait, police) | animation | emplacement |
|---|---|---|---|---|---|---|---|
| etiquette_lieu | 1 | étiquette de texte | « Northern California » | N1 · c09 · t000374000 | carte #FBFEFC à coins arrondis, texte #27301B en gras, police sans empattement | s'écrit lettre par lettre à « Northern » (0,9 s) ; flottaison continue ; disparaît à la coupe de 1,8 s | x 22 %, y 12 %, hauteur 8 %, devant tout |
| repere_hauteur | 2 | jauge verticale graduée | 6 graduations (une tous les 50 pieds, sans chiffres), de 0 à 300 pieds | N1 · c06 · t000042000 | règle fine #9BB21B, graduations régulières, posée au sol | se remplit de bas en haut à « 300 » (4,2 s) ; trait pointillé à « feet » (4,5 s) ; pulsation d'opacité continue | x 9 %, de y 88 % (sol) à y 16 % (300 pieds), trait jusqu'à x 95 % |
| etiquette_300_feet | 2 | étiquette de texte | « 300 feet » | N1 · c09 · t000374000 | carte #FBFEFC, texte #27301B en gras, même police que l'étiquette du lieu | jaillit à « feet » (4,5 s) avec un rebond ; flottaison continue | x 21 %, y 11 %, hauteur 8 % ; parent : repere_hauteur |
| transition_1_2 | 1 → 2 | coupe franche | aucune | N1 · c06 · t000041000 (avant : t000040000) | coupe nette, sans fondu ni volet | remplacement instantané à 1,8 s ; l'oscillation de caméra ne saute pas | tout l'écran |

## Mise en place par beat

| lieu | élément | instant (s) | x (%) | y (%) | hauteur (%) | couche | parent et notes |
|---|---|---|---|---|---|---|---|
| B1 | decor_cote_brume | 0,0 | 50 | 50 | 100 | fond | plein cadre ; mesuré sur c04 : horizon à y 58 %, côte entre y 44 % et 60 % |
| B1 | nappes_brume · nappe_1 | 0,3 | 50 | 56 | 17 | devant le décor | posée sur le décor, suit sa poussée ; arrive par la gauche ; largeur 108 % de l'écran |
| B1 | nappes_brume · nappe_2 | 0,3 | 50 | 66 | 17 | devant nappe_1 | arrive par la droite |
| B1 | nappes_brume · nappe_3 | 0,3 | 55 puis 61 | 78 | 17 | devant nappe_2 | arrive par la gauche ; avance de 6 % à 1,5 s |
| B1 | etiquette_lieu | 0,9 | 22 | 12 | 8 | devant tout | dans le ciel, hors de la côte et des nappes |
| B2 | decor_foret_sequoias | 1,8 | 50 | 50 | 100 | fond | plein cadre ; sol demandé à y 88 %, bande libre entre x 54 % et 70 % |
| B2 | nappes_brume · nappe_1 | 1,8 | 50 | 40 | 17 | devant le décor, derrière l'arbre | s'écarte à gauche à 3,6 s |
| B2 | nappes_brume · nappe_2 | 1,8 | 50 | 55 | 17 | devant le décor, derrière l'arbre | s'écarte à droite à 3,6 s |
| B2 | nappes_brume · nappe_3 | 1,8 | 50 | 80 | 17 | devant l'arbre | reste en bas |
| B2 | sequoia_geant · tronc | 1,8 | 62 | pied à 88 | 61 à pleine hauteur (38 au début) | devant le décor | ancré au sol ; grandit à 3,6 s |
| B2 | sequoia_geant · cime | 1,8 | 62 | sommet du tronc | 21 | devant le tronc | parent : tronc ; sommet de l'arbre entier à y 9 % |
| B2 | repere_hauteur | 4,2 | 9 | 16 à 88 | 72 | devant tout | trait pointillé de x 9 % à x 95 % à y 16 % |
| B2 | etiquette_300_feet | 4,5 | 21 | 11 | 8 | devant tout | au-dessus du trait pointillé, hors de la cime (x 62 %) |

Éléments à séparer après génération : `nappes_brume` (3 nappes dans une image) et `sequoia_geant` (tronc et cime dans une image).
Beat très court : le beat 1 dure 1,8 s ; l'animateur règle les durées pour que les trois nappes y arrivent et que l'étiquette soit lisible.
Valeurs de départ « à ajuster à l'étape 3 » : amplitude des nappes (18 % de la largeur d'écran), échelle de départ du tronc (0,62), balancement de la cime (0,6° et 1,2°).

## Décisions fermées

Idée 1 : (D1) les nappes de brume du beat 1 reviennent au beat 2, sans génération de plus ; (D2) coupe franche entre les beats 1 et 2 ; (D3) la brume est un asset en 3 pièces, car aucune frame retenue ne montre une brume dessinée en code ; (D4) aucun personnage, donc aucune règle de visage ni de torse ; (D5) le grand arbre grandit par étirement vertical du tronc, la cime ne se déforme pas ; (D6) couleurs du décor de côte mesurées sur c04, conifères et sol mesurés sur c09 ; (D7) sol du décor de forêt à y 88 % pour laisser la place à un arbre qui dépasse 300 pieds ; (D8) une seule référence par génération, aucun champ `commun` avant la passe globale 2.11 bis.
