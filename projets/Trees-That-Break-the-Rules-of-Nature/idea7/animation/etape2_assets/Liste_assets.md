# Idée 7 : liste des assets

Speech (3 beats, 11,1 s) : « Giant sequoias of the high Sierra Nevada lose the height contest to redwoods, / but they win on sheer mass. / The heavyweight champion is General Sherman, with roughly 52,500 cubic feet of wood. »
Candidats retenus : candidat02 (référence, frames de l'illustration plate : décor, arbre central, étiquettes blanches, coupe recadrée) et candidat04 (guide, cartes orange de chiffres).
Gauche et droite = côtés de l'image. Instants = début du beat + rang du mot (premier mot = rang 0) × (durée du beat ÷ nombre de mots du beat).

## Assets à générer

| id | beats | remplace | nature | mouvements (pièces) | référence | zone utile | à ne pas reprendre | détourage · fond |
|----|-------|----------|--------|---------------------|-----------|------------|--------------------|------------------|
| decor_sierra | 1, 2, 3 | le décor de savane (collines, ciel, soleil, sol) | thématique remplacé (montagnes à la place des collines, même style, même ciel, même soleil) | décor d'un seul bloc ; dérive lente, recadrage en bloc au beat 3 (1 pièce : `decor`) | c02 · t005017000 | ciel, soleil avec halo et nuage, collines, bandes de sol, touffes d'herbe | le grand arbre, les palmiers, l'éléphant, l'animal clair | non · aucun (plein cadre) |
| sequoia_geant | 1, 2, 3 | l'arbre central de la frame (au premier plan) | thématique remplacé (même style de cimes et de tronc, forme d'un séquoia massif) | arbre d'un seul bloc : s'incline, grossit à 115 %, rebondit, s'écrase, balance (1 pièce : `arbre`) | c02 · t005017000 | cimes en blocs arrondis, tronc brun texturé | les animaux, les palmiers, le soleil, les collines, tout texte | oui · #FF00FF |
| redwood_cotier | 1, 2 | l'arbre central de la frame, version haute et élancée | thématique remplacé (même style, forme d'un redwood côtier étroit et plus haut) | arbre d'un seul bloc : s'étire, recule (1 pièce : `arbre`) | c02 · t005017000 | cimes en blocs arrondis, tronc texturé | les animaux, les palmiers, le soleil, les collines, tout texte | oui · #FF00FF |

Choix du fond de détourage : couleurs mesurées sur la frame de référence (médianes sur des zones de 7×7 pixels) : olive #A5AC40, olive clair #C0C254, olive sombre #97A035, brun #90664D, brun d'écorce #8C644C, vert sombre #68885C. Le vert #00FF00 est exclu (olive et jaune-vert saturés très proches), le bleu #0000FF et le magenta #FF00FF sont tous deux éloignés de toutes ces teintes ; magenta retenu, identique pour les deux arbres.

Les deux arbres et le décor utilisent la même frame de référence (c02 · t005017000), voulu : c'est la seule frame qui montre à la fois le style du décor et du grand arbre ; chaque prompt dit ce qu'il garde et ce qu'il ignore. Les couleurs du décor et des arbres viennent des mêmes mesures, pour que décor et arbres s'accordent.

### Beat 1 · Séquoias et redwoods (0,0 → 4,5 s)

**Cadrage** : plan large de la Sierra Nevada, le séquoia massif au premier plan au centre-gauche, le redwood côtier un peu plus haut et plus étroit à sa droite, légèrement derrière.

- Décor : `decor_sierra` (plein cadre).
- Assets : `sequoia_geant`, `redwood_cotier`.
- Éléments en code : `etiquette_sequoia`, `etiquette_redwood`.
- Caméra : oscillation continue (principe 12, 3.3 ter).
- Données affichées : « Giant sequoia », « Redwood » (mots du speech).

### Beat 2 · La masse (4,5 → 6,6 s)

**Cadrage** : même plan qu'au beat 1, sans coupe ; le séquoia grossit et son tronc massif prend visuellement le dessus sur le redwood fin.

- Décor : `decor_sierra` (le même, aucune génération de plus).
- Assets : `sequoia_geant` et `redwood_cotier` (réutilisés du beat 1, aucune génération de plus).
- Éléments en code : `etiquette_sequoia`, `etiquette_redwood` (toujours posées sur leurs arbres), `transition_beat_1_2`.
- Beat très court (2,1 s) : l'animateur règle les durées pour tenir dans la fenêtre ; trois gestes seulement (« win », « sheer », « mass »).

### Beat 3 · General Sherman (6,6 → 11,1 s)

**Cadrage** : plan recadré plus serré, General Sherman seul à l'écran, au centre-droit, avec deux cartes orange empilées au bord gauche (nom, volume de bois).

- Décor : `decor_sierra` (le même, recadré en bloc avec l'arbre).
- Assets : `sequoia_geant` (réutilisé : c'est lui qui représente General Sherman, aucune génération de plus).
- Éléments en code : `carte_nom_arbre`, `carte_volume`, `transition_beat_2_3`.
- Données affichées : « General Sherman », « 52,500 cubic feet » (toutes dans le speech).

## Éléments faits en code

| élément | beat | type | données | référence de style (niveau · candidat · frame) | style repris (hex, forme, trait, police) | animation | emplacement |
|---------|------|------|---------|------------------------------------------------|------------------------------------------|-----------|-------------|
| etiquette_sequoia | 1, 2 | étiquette nominative | titre : « Giant sequoia » | N1 · c02 · t005022000 | boîte blanche #FCFCFC, coins légèrement arrondis, texte gras #0D0E0D sans empattement arrondi, sans bordure | pop au mot « sequoias », flotte, suit l'arbre qui grossit | centre à 48 % de la largeur, 23,8 % de la hauteur au beat 1 (monte à 14,2 % au beat 2) ; boîte de 20 % de large sur 6,5 % de haut, texte de 3,4 % de haut ; parent : `sequoia_geant` |
| etiquette_redwood | 1, 2 | étiquette nominative | titre : « Redwood » | N1 · c02 · t005022000 | idem | pop au mot « redwoods », flotte, suit l'arbre qui recule | centre à 76 % de la largeur, 6,7 % de la hauteur au beat 1 (9,7 % et 79 % de la largeur au beat 2) ; boîte de 16 % de large sur 6,5 % de haut, texte de 3,4 % de haut ; parent : `redwood_cotier` |
| carte_nom_arbre | 3 | carte de donnée | petit titre : « TREE: » ; valeur : « General Sherman » | N1 · c04 · t000124500 | carte orange #D48C00, collée au bord gauche, coins droits, petit titre blanc en capitales, valeur blanche en gras plus grande | glisse depuis le bord gauche au mot « General », pulse au mot « Sherman » | x de 0 % à 27 % de la largeur, y de 7 % à 17 % de la hauteur ; texte du titre 2,8 % de haut, valeur 3,9 % de haut |
| carte_volume | 3 | carte de donnée avec compteur | petit titre : « WOOD VOLUME: » ; valeur : compteur de 0 à « 52,500 » suivi de « cubic feet » | N1 · c04 · t000124500 | carte orange #D48C00, collée au bord gauche, coins droits, petit titre blanc en capitales, valeur blanche en gras plus grande | glisse depuis le bord gauche au mot « roughly », compte de 0 à 52,500 entre « 52,500 » et « feet », pulse au mot « wood » | x de 0 % à 27 % de la largeur, y de 19 % à 30 % de la hauteur, sous la carte du nom ; texte du titre 2,8 % de haut, valeur 3,9 % de haut |
| transition_beat_1_2 | 1 → 2 | transition | aucune | N1 · c02 · t005021000 | continuité du même plan et du même décor, sans coupe | aucune coupe, l'oscillation de caméra continue | tout l'écran |
| transition_beat_2_3 | 2 → 3 | transition | aucune | N1 · c02 · t005033000 (avant : t005032500) | coupe franche vers un plan recadré plus serré, même décor | coupe franche, recadrage à 1,18 décalé de 5 % vers la droite | tout l'écran |

Textes affichés écrits en toutes lettres : « Giant sequoia », « Redwood », « TREE: », « General Sherman », « WOOD VOLUME: », « 52,500 », « cubic feet ». Le chiffre vient du speech ; le chiffre en mètres cubes (1 487 m³) et les hauteurs des arbres de `recherches.md` ne sont pas affichés.

## Mise en place par beat

Instants calculés par script (convention en tête de fichier). Positions en % de l'écran (x puis y du centre), tolérance ± 5 % ; hauteurs en % de la hauteur de l'écran. Mesures de base sur la frame de référence c02 · t005017000 (854×480) : bande de sol crème à y ≈ 95 %, bande brune à y ≈ 97–100 %, soleil à x ≈ 74 % (déplacé à 90 % dans notre décor pour libérer l'espace des étiquettes), tronc de l'arbre central de 7,5 % de la largeur environ.

| beat | élément | instant | position (x, y du pied ou du centre) | taille | couche |
|------|---------|---------|---------------------------------------|--------|--------|
| 1 | decor_sierra | 0,00 s | plein cadre | 100 % × 100 % (posé à 1,04) | 0 (derrière tout) |
| 1 | redwood_cotier | 0,00 s | pied à x 76 %, y 93 % | hauteur 78 % (largeur 0,31 fois sa hauteur, soit environ 14 % de la largeur de l'écran) | 1 |
| 1 | sequoia_geant | 0,00 s | pied à x 48 %, y 95 % | hauteur 64 % (largeur 0,8 fois sa hauteur, soit environ 29 % de la largeur de l'écran) | 2 (devant le redwood) |
| 1 | etiquette_sequoia | 0,35 s (« sequoias ») | x 48 %, y 23,8 % | 20 % × 6,5 % | 3 |
| 1 | etiquette_redwood | 4,15 s (« redwoods ») | x 76 %, y 6,7 % (après l'étirement à 104 %) | 16 % × 6,5 % | 3 |
| 2 | sequoia_geant | 5,20 s (« win ») | même pied, hauteur de 64 % à 73,6 % | 115 % | 2 |
| 2 | redwood_cotier | 5,90 s (« sheer ») | pied de x 76 % à x 79 % | de 81 % à 78 % de hauteur (104 % puis 96 %, soit 81,1 % puis 77,9 %) | 1 |
| 2 | etiquette_sequoia | 5,20 s | monte de y 23,8 % à y 14,2 % | inchangée | 3 |
| 2 | etiquette_redwood | 5,90 s | descend de y 6,7 % à y 9,7 % et passe à x 79 % | inchangée | 3 |
| 3 | transition_beat_2_3 | 6,60 s | coupe franche | échelle 1,18 autour du point (50 % de la largeur, 95 % de la hauteur), décalage + 5 % | tout l'écran |
| 3 | sequoia_geant | 6,60 s | pied vers x 53 %, y 95 % après recadrage | hauteur environ 87 % | 2 |
| 3 | carte_nom_arbre | 7,98 s (« General ») | x 0 à 27 %, y 7 à 17 % | 27 % × 10 % | 3 |
| 3 | carte_volume | 9,02 s (« roughly ») | x 0 à 27 %, y 19 à 30 % | 27 % × 11 % | 3 |

Cadrage : aucun panneau partagé, l'image reste visible en entier. Aucun objet attaché à une pièce mobile en dehors des deux étiquettes (parents : leurs arbres). Aucun élément à séparer après génération : une image = un asset. Aucun visage ni pied de personnage à l'écran ; au beat 3 les cartes (x 0 à 27 %) ne recouvrent pas l'arbre (qui commence vers x 33 %). Les valeurs d'amplitude sont des valeurs de départ, à ajuster à l'étape 3.

## Décisions fermées

- D1 : `sequoia_geant` est réutilisé au beat 3 pour représenter General Sherman (même espèce, même arbre au centre), au lieu d'un asset de plus : l'idée présente un arbre unique, et un second asset ajouterait un doublon.
- D2 : le décor est unique pour les 3 beats (zoom en bloc au beat 3) : aucune génération de plus et même plan de caméra pour le décor et les arbres.
- D3 : transition 1 → 2 sans coupe (même scène, le séquoia grossit sur « win ») ; transition 2 → 3 en coupe franche avec recadrage, comme la coupe recadrée de c02 entre t005032500 et t005033000.
- D4 : fond de détourage magenta #FF00FF pour les deux arbres (vert exclu par l'olive des cimes).
- D5 : le nom et le volume sont deux cartes orange empilées (style c04) ; les noms d'arbres des beats 1 et 2 sont des étiquettes blanches (style c02, celles du décor de c02).
- D6 : les hauteurs des arbres (275 ft, 380 ft) ne sont pas affichées, car absentes du speech ; la hauteur est montrée par la forme (le redwood dépasse le séquoia).
- D7 : chaque arbre est un seul bloc, car aucun beat ne plie ni ne fait pivoter une partie d'arbre ; pas de visage, donc aucune pièce de visage.

## À vérifier à la génération

- Le décor ne doit contenir aucun arbre ni animal (la référence en montre) : l'image est refusée sinon.
- Les proportions des arbres (séquoia trapu de largeur 0,8 fois la hauteur, redwood élancé de 0,31 fois) sont demandées dans le prompt ; une image qui s'en écarte nettement est refusée et regénérée (principe 8).
- Aucune couleur #FF00FF dans les arbres.
