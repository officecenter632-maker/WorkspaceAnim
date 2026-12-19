# Idée 10 : liste des assets (étape 2)

Candidats utilisés pour les références d'assets : **02** (frames 347–387 s, forêt de conifères en feu) et **01** (frames 597–634 s, plan final de forêt en flammes). Aucun candidat ne montre de séquoia, d'écorce ni de cône : les frames ne donnent que le cadrage, la palette et le style plat ; les sujets (séquoia, coupe d'écorce, cône) sont dessinés d'après l'idée. Images fixes uniquement : le mouvement se fait en code. Prompts complets dans `assets.json`, pièces et animations dans `pieces.json`, éléments en code dans `elements_code.json`, frames de référence dans `references/` (assets) et `references_code/` (style des éléments en code).

## Assets à générer (5 générations)
| id | Beats | Remplace (frame de référence) | Nature | Mouvements / pièces | Référence | Détourage / fond |
|---|---|---|---|---|---|---|
| decor_foret | 1 | la forêt de conifères du candidat 02, sans feu ni personnages, sapins remplacés par des séquoias géants | THÉMATIQUE | aucun par pièce ; le groupe décor + flammes zoome vers le tronc central | c02 · t000365000 | non : plein cadre 16:9, fond : aucun |
| decor_ecorce | 1 | le tronc de la frame c02 t000367000 (style seulement) : coupe d'un tronc, couronne d'écorce épaisse | THÉMATIQUE | aucun ; sans zoom (l'accolade doit rester alignée) | c02 · t000367000 (style) | non : plein cadre 16:9, fond : aucun |
| decor_brume_foret | 2 | la forêt brumeuse, la branche de conifère et le sous-bois (fougères, sentier) du candidat 01, sans flammes | STRUCTUREL | aucun ; monte avec la chaleur au beat 2 | c01 · t000624500 | non : plein cadre 16:9, fond : aucun |
| flammes | 1, 2 | les flammes du candidat 02 (forme) et du candidat 01 (couleurs) : 3 flammes détachées | STRUCTUREL | vacille ; 3 pièces : flamme_grande, flamme_moyenne, flamme_fine | c02 · t000367000 + c01 · t000630000 | oui : #0000FF |
| cone_graines | 2 | rien dans les frames (branche de conifère du candidat 01 pour le style) : 4 petits éléments, cône fermé, cône ouvert, 2 graines | THÉMATIQUE | balancement, ouverture, chute ; 4 éléments séparés | c01 · t000630000 (style) | oui : #0000FF |

**Choix du fond (mesuré sur les frames)** : flammes rouge #E41205, orange #F83704, jaune #FBFD00 ; cônes et graines brun #5F381C, #261F0A, #74571A, ailes #CACD7A. Le vert #00FF00 est à 60° du jaune des flammes et à 90° du brun des cônes (teinte 25°), le magenta #FF00FF à 60° du rouge ; le bleu #0000FF est à 180° du jaune, 120° du rouge et 150° du brun, c'est le plus éloigné de toutes les couleurs des deux images. Même fond pour les deux générations à fond uni.

## Récapitulatif par beat
| Beat | Temps (s) | Décor | Assets | Éléments en code (fiches plus bas) |
|---|---|---|---|---|
| 1 | 0,0–4,45 | decor_foret (0,0–1,91) puis decor_ecorce (1,91–4,45) | flammes (rangée dans la forêt, petite rangée sur l'écorce) | accolade_ecorce, etiquette_epaisseur, transition_foret_ecorce |
| 2 | 4,45–8,27 | decor_brume_foret | flammes (rangée neuve), cone_graines | ondes_chaleur, transition_beat1_beat2 |

Réutilisation : `flammes` sert aux deux beats sans génération de plus. Aucun personnage dans cette idée : la règle des visages vivants ne s'applique pas.

## Fiches des éléments faits en code (aucun prompt)
Niveau = niveau de recherche de la référence de style (2.2 bis). Toutes les données viennent de `speech_adapte.md`. **Style commun** (mesuré sur c02 t000357000) : carte blanche #FAFDF8, texte #242624 gras en capitales, flèches rouges (le rouge #E41205 des flammes est repris pour rester accordé aux assets).

| élément | beat | type | données | référence de style (niveau · candidat · frame) | style repris (hex, forme, trait, police) | animation | emplacement |
|---|---|---|---|---|---|---|---|
| accolade_ecorce | 1 | flèche à deux pointes (mesure d'épaisseur) | aucun chiffre ; mesure la couronne d'écorce | N1 · c02 · t000357000 | rouge #E41205, trait plein épais de 1 % de la hauteur, pointes pleines, sans ombre | se dessine de l'extérieur vers le bois à « more than a foot », s'épaissit à « thick » | rayon horizontal côté gauche du disque, y 48 %, x 29,7 % à 37,4 % (à mesurer sur l'image générée) |
| etiquette_epaisseur | 1 | carte de texte | « MORE THAN » / « A FOOT » (mots du speech, pas de chiffre) | N1 · c02 · t000357000 | carte #FAFDF8, bord fin, texte #242624 gras capitales, coins légèrement arrondis | glisse depuis la gauche, mots lettre par lettre à « more than a foot » | x 6–26 %, y 22–37 % |
| ondes_chaleur | 2 | lignes ondulées | aucune donnée | N1 · c01 · t000630000 | jaune #FBFD00, traits courbes en S, aplat sans contour | montent de la rangée de flammes vers le cône à « heat » | bande x 45–80 %, y 40–70 % |
| transition_foret_ecorce | 1 | transition | aucune | N1 · c02 · t000363000 | zoom avant puis coupe franche | zoom du décor déjà en cours, coupe à « bark » (1,91 s) | plein cadre |
| transition_beat1_beat2 | 1 → 2 | transition | aucune | N1 · c01 · t000624500 | coupe franche, sans fondu | une image à 4,45 s | plein cadre |

## Mise en place par beat (2.5 bis)
Les instants sont calculés : début du beat + rang du mot (à partir de 0) × durée du beat ÷ nombre de mots.

### Beat 1 · 0,0–4,45 s · 14 mots · 0,318 s par mot
**Cadrage** : plein cadre 16:9, un seul plan sans panneau ; forêt de séquoias avec flammes au sol, puis coupe sur la couronne d'écorce d'un tronc.
| quoi | instant (s) | x, y | taille | couche | note |
|---|---|---|---|---|---|
| decor_foret | 0,0 | plein cadre | 100 % | 0 | zoom du groupe (décor + flammes) vers le tronc central de 1,27 s à 1,91 s |
| flammes (grande, moyenne, fine, grande inversée) | 0,0 ; gonflent à 1,27 (« fire ») | x 14 %, 38 %, 60 %, 84 % ; base à y 77 % | hauteur 30 %, 22 %, 30 %, 28 % | 1 | posées sur le sol, de part et d'autre du tronc central ; vacillent |
| decor_ecorce | 1,91 (« bark ») | plein cadre, disque centré x 50 %, y 48 % | 100 % | 0 | disque de diamètre 72 % de la hauteur ; couronne d'écorce épaisse de 38 % du rayon |
| flammes (moyenne, grande inversée) | 1,91 | x 18 % et 82 % ; base à y 100 % (bord bas) | hauteur 20 % et 22 % | 1 | lèchent le bas de l'écran, hors du disque (x 29,7–70,3 %) |
| accolade_ecorce | 2,86 (« more than a foot ») ; insiste à 4,13 (« thick ») | y 48 %, x 29,7–37,4 % | épaisseur 1 % | 5 | sur la couronne d'écorce |
| etiquette_epaisseur | 2,86 (« more than a foot ») | x 6–26 %, y 22–37 % | carte 15 % de hauteur ; texte 4 % | 5 | au-dessus de l'accolade, ne couvre pas le disque (bord du disque à x 32,5 % à y 30 %) |

Beat 1 → 2 : transition **transition_beat1_beat2** à 4,45 s.

### Beat 2 · 4,45–8,27 s · 12 mots · 0,318 s par mot
**Cadrage** : plein cadre 16:9, un seul plan ; la forêt dans la brume, la branche de conifère en haut à droite, le feu en bas de l'écran.
| quoi | instant (s) | x, y | taille | couche | note |
|---|---|---|---|---|---|
| decor_brume_foret | 4,45 | plein cadre | 100 % → 110 % à partir de 5,41 | 0 | montée de caméra du groupe (décor + flammes + cône + graines) à 5,41 (« heat ») |
| flammes (5 : grande, moyenne, fine, moyenne inversée, grande inversée) | 4,45 ; grandissent de 20 % à 5,41 (« heat ») | x 8 %, 28 %, 50 %, 72 %, 92 % ; base à y 100 % | hauteur 26 %, 20 %, 30 %, 22 %, 28 % | 1 | tiers bas de l'écran réservé aux flammes |
| cone_ferme | 4,45 | tige accrochée à la branche, x 74 %, y 22 % | hauteur 12 % | 2 | se balance ; frissonne à 5,72 (« helps ») |
| cone_ouvert | 7,00 (« open ») | même tige, même place que cone_ferme | hauteur 12 % | 2 | prend la place de cone_ferme |
| graine_a, graine_b (6 graines) | 7,31 (« freeing ») ; dernières à 7,95 (« seeds ») | départ sous le cône x 74 %, y 34 % ; arrivée y 62 % | hauteur 3 % chacune | 4 | tombent devant les lignes de chaleur (couche 4 > 3) et s'effacent avant les flammes |
| ondes_chaleur | 5,41 (« heat ») ; huit lignes à 6,68 (« cones ») | bande x 45–80 %, y 40–70 % | lignes de 12 % de hauteur | 3 | montent sous le cône, ne le couvrent pas |

**Beat le plus court : 3,82 s**, tous les gestes tiennent dans l'ordre des mots (chaleur, cône qui chauffe, ouverture, graines).

## Transitions entre beats (fiches)
- **transition_foret_ecorce** (dans le beat 1, 1,91 s) : voir `elements_code.json`.
- **transition_beat1_beat2** (4,45 s) : coupe franche.
Le film commence sur le premier plan sans transition et s'arrête sur le dernier plan à 8,27 s.

## Éléments à séparer après génération (étape 3)
- `flammes` : 3 flammes (flamme_grande, flamme_moyenne, flamme_fine) à découper puis à dupliquer et inverser gauche-droite pour les rangées.
- `cone_graines` : 4 éléments (cone_ferme, cone_ouvert, graine_a, graine_b) ; la tige de cone_ferme et celle de cone_ouvert doivent être alignées au montage (même point d'accroche).

## Objets attachés à une pièce mobile
- L'accolade suit l'oscillation de caméra de decor_ecorce, mais pas de zoom (il n'y en a pas).
- Le cône (ferme puis ouvert) est accroché à la branche du décor : il zoome et dérive avec le groupe décor au beat 2.
- Les flammes sont posées sur le sol du décor : elles zooment avec lui. L'accolade, l'étiquette et les ondes de chaleur ne zooment pas.

## Décisions fermées
- **D1** : les décors sont générés sans feu et les flammes sont des pièces séparées, pour qu'elles vacillent (un feu peint dans un décor serait immobile).
- **D2** : aucune frame ne montre d'écorce ; elle est montrée par une coupe de tronc (couronne d'écorce épaisse autour d'un cœur de bois pâle), la plus lisible pour « plus d'un pied d'épaisseur ». Les couleurs d'écorce viennent des troncs mesurés sur c02 t000365000 et c01 t000630000.
- **D3** : beat 2 sur le décor brumeux du candidat 01 (frame t000624500, la plus nette ; la frame t000630000 est cachée par les flammes) avec une branche de conifère visible pour accrocher le cône, pas sur la forêt du candidat 02 ; les deux décors ont des palettes différentes mais la coupe franche les sépare.
- **D4** : fond #0000FF pour les deux planches détourées (calcul ci-dessus).
- **D5** : ouverture et fermeture en coupe franche ; transitions du film en coupe franche.
- **D6** : le texte de l'étiquette reprend les mots du speech (« MORE THAN A FOOT »), aucun chiffre ajouté.
- **D7** : six graines au total, générées en deux modèles et dupliquées en code.

## À vérifier à la première génération
- Que decor_foret montre bien des séquoias (la référence montre des épicéas) et un tronc central net.
- Que la couronne d'écorce de decor_ecorce fait environ 38 % du rayon et que le disque est centré (l'accolade est placée d'après l'image réelle, mesurée à l'étape 3).
- Que cone_ouvert a la même taille et la même tige que cone_ferme.
- Que decor_brume_foret n'a aucune flamme, que sa branche est en haut à droite et que le sous-bois du bas reste calme ; la position exacte du cône sur la branche est mesurée sur l'image générée à l'étape 3 (x 74 %, y 22 % est une valeur de départ).
