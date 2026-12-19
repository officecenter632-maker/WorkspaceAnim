# Idée 3 : liste des assets (étape 2)

Idée d'origine : « Hyperion stands around 380 feet tall, higher than the Statue of Liberty from the ground to the tip of its torch, and is estimated to be 600 to 800 years old. »

Convention : gauche et droite = côtés de l'IMAGE. Instants = début du beat + rang du mot × temps par mot (beat 1 : 0,3333 s/mot ; beat 2 : 0,3429 s/mot ; beat 3 : 0,3364 s/mot), recalculés par script. Position : x et y en % de l'écran (centre pour un carton ou un décor, milieu du bas pour un personnage, un arbre ou une statue, à ±5 %), taille : hauteur en % de l'écran. Les 3 candidats retenus (07, 02, 05) viennent de `plan_scenario.md`.

## Assets à générer

| id | beats | remplace | nature | mouvements et pièces | référence | zone utile · à ne pas reprendre | détourage · fond |
|---|---|---|---|---|---|---|---|
| decor_clairiere | 1, 2 | le paysage de savane du candidat 07 | thématique remplacé (clairière de forêt, même forme visuelle : fond jaune pâle, collines ocre, bandes d'herbe) | aucun mouvement propre (dérive du décor en bloc) ; 1 pièce | c07 · t005019000 | toute l'image sauf l'animal et l'éléphant · la bête géante, l'éléphant, le panneau de texte | non · aucun (plein cadre) |
| arbre_hyperion | 1, 2, 3 | la bête géante qui domine l'écran (candidat 07) | thématique remplacé (même rôle : la forme la plus haute) | pousse d'un bloc, balancement de la cime ; 1 pièce | c07 · t005037000 | la bête entière (forme massive et aplats) · les arbres de fond, le décor | oui · #FF00FF (écorce brune et feuillage vert ; le magenta est la teinte la plus éloignée) |
| statue_liberte | 2 | la Statue de la Liberté du candidat 02 | structurel conservé (même statue, même style) | monte d'un bloc ; 1 pièce | c02 · t000161500 | la statue et son piédestal · le hangar blanc, la ville, les lignes de cote, les textes | oui · #FF00FF (statue vert-bleu, piédestal brun, flamme orange : aucune de ces couleurs n'est proche du magenta) |
| decor_aube | 3 | la rive et la rivière du candidat 05 | thématique remplacé (rive à l'aube avec séquoias lointains) | aucun mouvement propre (dérive du décor en bloc) ; 1 pièce | c05 · t000115000 | ciel, soleil, rive, rivière · le crocodile, les deux scientifiques, l'arbre isolé, le carton de texte | non · aucun (plein cadre) |

## Éléments faits en code

| élément | beat | type | données | référence de style (niveau · candidat · frame) | style repris (hex, forme, trait, police) | animation | emplacement |
|---|---|---|---|---|---|---|---|
| carton_nom_hyperion | 1 | carton de texte | « Hyperion » | N1 · c05 · t000115000 | carton #F8F8FC à coins arrondis, texte gras sombre #000007 aligné à gauche | tombe d'en haut au mot « Hyperion », texte lettre par lettre | haut gauche, x 22 %, y 12 %, hauteur 10 % |
| carton_hauteur_380 | 1 | carton de texte | « 380 feet » | N1 · c05 · t000115000 | carton #F8F8FC à coins arrondis, texte gras sombre #000007 | glisse depuis la droite au mot « 380 », texte lettre par lettre | droite, x 80 %, y 30 %, hauteur 11 % |
| ligne_niveau_arbre | 2 | trait de niveau (géométrique) | aucune | N1 · c02 · t000159500 | trait fin horizontal sombre #000007, sans texte | se trace de la cime vers la gauche au mot « tops » | de x 14 % à x 68 %, y 12 % |
| cote_statue | 2 | cote verticale avec flèches | « 305 feet » | N1 · c02 · t000159500 | trait sombre #000007 avec flèche à chaque bout, texte gras sombre tourné le long du trait | se trace de bas en haut au mot « 305 », puis le texte apparaît | gauche, x 16 %, de y 28 % à y 92 % |
| carton_age | 3 | carton de texte | « 600 to 800 years » | N1 · c05 · t000115000 | carton #F8F8FC à coins arrondis, texte gras sombre #000007 aligné à gauche | tombe d'en haut au mot « 600 », texte lettre par lettre | haut gauche, x 24 %, y 14 %, hauteur 14 % |
| transition_1_2 | 1 → 2 | transition (coupe franche) | aucune | N1 · c02 · t000153500 | coupe franche | coupe à 3,00 s | plein cadre |
| transition_2_3 | 2 → 3 | transition (coupe franche) | aucune | N1 · c02 · t000153500 | coupe franche | coupe à 7,80 s | plein cadre |

## Récapitulatif et mise en place par beat

Aucun élément n'en cache un autre sans que ce soit voulu : aucun personnage dans cette idée (donc aucun visage couvert) ; les cartons restent dans les 30 % du haut, au-dessus de la ligne de sol, et à l'écart du tronc.

### Beat 1 · le géant (0,0 à 3,0 s)

**Cadrage** : plan large d'une clairière, un séquoia géant au centre qui s'élève jusqu'en haut de l'écran, un carton « Hyperion » en haut à gauche puis un carton « 380 feet » à droite.

Décor : decor_clairiere. Assets : arbre_hyperion. Éléments en code : carton_nom_hyperion, carton_hauteur_380. Données : « Hyperion », « 380 feet ».

| élément | instant (s) | x % | y % | hauteur % | couche | notes |
|---|---|---|---|---|---|---|
| decor_clairiere | 0,00 | 50 | 50 | 100 | derrière | plein cadre, ligne de sol à 90 % ; mesuré sur la frame : le sol herbeux commence à 84 % de la hauteur |
| arbre_hyperion | 0,00 | 50 | 92 | 88 | devant le décor | présent à 60 % de sa hauteur dès 0,00 s, pousse à 100 % au mot « Hyperion » (0,33 s) ; mesuré sur la frame : la bête géante occupe 90 % de la hauteur |
| carton_nom_hyperion | 0,33 | 22 | 12 | 10 | devant | texte « Hyperion » |
| carton_hauteur_380 | 2,00 | 80 | 30 | 11 | devant | texte « 380 feet », complet à la fin de « feet » |

### Beat 2 · la statue (3,0 à 7,8 s)

**Cadrage** : même clairière, un séquoia à droite et la Statue de la Liberté à gauche, plus petite que l'arbre ; un trait de niveau part de la cime de l'arbre vers la statue, une cote verticale « 305 feet » longe la statue.

Décor : decor_clairiere (réutilisé, aucune génération de plus). Assets : arbre_hyperion (réutilisé), statue_liberte. Éléments en code : ligne_niveau_arbre, cote_statue, transition_1_2. Données : « 305 feet ».

| élément | instant (s) | x % | y % | hauteur % | couche | notes |
|---|---|---|---|---|---|---|
| decor_clairiere | 3,00 | 50 | 50 | 100 | derrière | plein cadre, ligne de sol à 90 % |
| arbre_hyperion | 3,00 | 68 | 92 | 80 | devant le décor | taille relative : 380 pieds ; reprend l'asset du beat 1 |
| statue_liberte | 3,34 | 32 | 92 | 64 | devant le décor | 305 / 380 × 80 % = 64 % ; du bas du piédestal à la flamme ; monte au mot « Statue » |
| ligne_niveau_arbre | 5,74 | 41 | 12 | 0 | devant | trait horizontal de x 14 % à x 68 %, au niveau de la cime (92 % − 80 %) |
| cote_statue | 7,11 | 16 | 60 | 64 | devant | trait vertical de y 28 % à y 92 %, texte « 305 feet » tourné ; ne cache pas la statue |

### Beat 3 · l'âge (7,8 à 11,5 s)

**Cadrage** : rive d'un fleuve à l'aube, soleil bas à gauche, le séquoia géant à droite qui grandit encore ; un carton « 600 to 800 years » en haut à gauche.

Décor : decor_aube. Assets : arbre_hyperion (réutilisé). Éléments en code : carton_age, transition_2_3. Données : « 600 to 800 years ».

| élément | instant (s) | x % | y % | hauteur % | couche | notes |
|---|---|---|---|---|---|---|
| decor_aube | 7,80 | 50 | 50 | 100 | derrière | plein cadre, rive d'herbe de 74 à 82 %, soleil à x 25 % et y 42 % |
| arbre_hyperion | 7,80 | 72 | 80 | 62 | devant le décor | présent à 85 % de sa hauteur, grandit à 100 % au mot « growing » (9,48 s) ; pied sur la rive d'herbe |
| carton_age | 10,15 | 24 | 14 | 14 | devant | texte « 600 to 800 years », complet à la fin de « years » (11,16 s) ; à l'écart du tronc et du soleil |

## Décisions fermées

- D1 : arbre_hyperion sert aux trois beats sans génération de plus (même asset, taille et position différentes par beat).
- D2 : les deux transitions sont des coupes franches (le décor change net, comme dans le candidat 02).
- D3 : aucun personnage n'est montré : « Experts » est porté par le carton d'âge, ce qui évite les règles de visage et de pièces.
- D4 : decor_clairiere sert aux beats 1 et 2 sans génération de plus.
- D5 : la statue est générée avec un fond magenta #FF00FF, aucune de ses couleurs n'étant proche du magenta.
