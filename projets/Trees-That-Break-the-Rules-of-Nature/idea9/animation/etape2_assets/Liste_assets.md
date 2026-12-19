# Idée 9 : liste des assets

Idée : le tronc du General Sherman pèse près de 1 400 tonnes (environ trois jumbo jets chargés) et l'arbre a environ 2 200 ans.
Candidats retenus : candidat05 (référence, style de grand décor, cartes de statistiques, chercheurs) et candidat06 (comparaison de masses). Speech : `../etape1_speech/speech_adapte.md` (3 beats, 9,7 s).
Caméra : oscillation douce et continue du premier au dernier instant, sans arrêt ni saut aux frontières de beats (principe 12, 3.3 ter).

## Assets à générer

| id | beats | remplace | nature | mouvements et pièces | référence | zone utile et à ne pas reprendre | détourage et fond |
|----|-------|----------|--------|----------------------|-----------|----------------------------------|-------------------|
| decor_foret_sequoias | 1, 2, 3 | le grand décor de savane et de rivière | thématique remplacé | un seul bloc : suit le recul puis le retour du groupe (beat 1 → 2, beat 2 → 3) ; dérive lente du feuillage | c05 · t141000 (style de forêt) et c05 · t114000 (cadrage large) | la partie verte du trapèze de t141000 ; ignorer l'eau bleue, le trapèze, le crocodile et le titre blanc | non, fond : aucun (plein cadre) |
| arbre_general_sherman | 1, 2, 3 | l'arbre de la frame (tronc brun et feuillage vert) | thématique remplacé | un seul bloc : balancement de 0,3° autour de la base ; suit le recul et le retour du groupe | c05 · t141000 | troncs bruns et feuillage ; ignorer le sol, l'eau, le trapèze et le crocodile | oui, fond #FF00FF (aucun magenta dans le brun et le vert de l'arbre) |
| jumbo_jet | 2 | le cargo et le sous-marin de la comparaison de masses | thématique remplacé | un seul bloc, réutilisé trois fois (aucune génération de plus) : roule depuis la droite, freine, rebond de suspension | c06 · t192500 | palette et aplats de la coque et du sous-marin ; ignorer la mer, les poissons, le câble et les nuages | oui, fond #00FF00 (aucun vert vif dans le blanc, le vert-bleu sombre, le rouge et le gris) |
| chercheurs | 1, 2, 3 | les deux chercheurs en blouse blanche de la frame | structurel conservé | deux blocs entiers (chercheur_1, chercheur_2) et deux bouches ouvertes (bouche_ouverte_1, bouche_ouverte_2, parent : le bloc du même numéro, articulation : bouche) ; yeux et bouche fermée isolés à l'étape 3 | c05 · t121500 | tenue, blouse, silhouette ; ignorer le décor, le soleil, la carte blanche, le crocodile et le bloc-notes tenu | oui, fond #FF00FF (aucun magenta dans les blouses, les peaux et les cheveux) |

Couleur de fond : mesurée sur les frames (blouses #E7E6DD et #EBE4D9, peaux #594A44 et #573835, cheveux #AC938B et #291806, pantalon #2E3D1B, bois #775B28 et #554322, feuillage #9AB359 et #41562C, coque #014857, quille #B23B2E, gris #525552, mer #70B8E8) ; le magenta et le vert vif sont absents de ces teintes.

## Récapitulatif par beat

### Beat 1 · Le poids du tronc (0,0 à 4,0 s)

**Cadrage** : grand plan du General Sherman au centre-droit de la clairière de séquoias, avec les deux chercheurs minuscules à son pied pour l'échelle, et une carte de statistique en haut à gauche qui annonce le poids du tronc.
- Décor : decor_foret_sequoias. Assets : arbre_general_sherman, chercheurs. Éléments en code : carte_poids.
- Données affichées : « Trunk weight » (étiquette), « Close to 1,400 tons » (valeur, le nombre défile jusqu'à 1,400).

### Beat 2 · Trois jumbo jets (4,0 à 6,0 s)

**Cadrage** : le plan recule, l'arbre passe à gauche de l'écran, et trois jumbo jets arrivent un par un et se rangent en trois rangées à droite, à côté de l'arbre.
- Décor : decor_foret_sequoias (réutilisation). Assets : arbre_general_sherman (réutilisation), chercheurs (réutilisation), jumbo_jet (trois exemplaires, une seule génération). Éléments en code : carte_jets, transition_1_2.
- Données affichées : « Fully loaded jumbo jets » (étiquette), « About three » (valeur).

### Beat 3 · L'âge de l'arbre (6,0 à 9,7 s)

**Cadrage** : retour sur l'arbre entier au centre-droit, les chercheurs l'observent de loin, les avions sortent par la droite, et une carte d'âge estimé en haut à gauche.
- Décor : decor_foret_sequoias (réutilisation). Assets : arbre_general_sherman (réutilisation), chercheurs (réutilisation). Éléments en code : carte_age, transition_2_3.
- Données affichées : « Estimated age » (étiquette), « 2,200 years » (valeur, le nombre défile jusqu'à 2,200).

## Mise en place par beat

Instants : début du beat + (rang du mot - 1) × durée du beat ÷ nombre de mots, calculés par script. x et y en % de l'écran (±5 %), hauteur en % de la hauteur de l'écran.

| élément | beat | instant | position (centre x, bas y) | taille (hauteur) | couche | notes |
|---------|------|---------|----------------------------|------------------|--------|-------|
| decor_foret_sequoias | 1 | 0,00 s | plein cadre | 100 % | 0, derrière tout | zone centrale et droite dégagée pour l'arbre |
| arbre_general_sherman | 1 | 0,00 s | x 62 %, y 97 % | 96 % | 1, devant le décor, derrière les chercheurs | mesuré sur le style de c05 t141000 (tronc plein cadre) |
| chercheurs | 1 | 0,00 s | chercheur_1 x 40 %, chercheur_2 x 43 %, pieds à y 95 % | 6 % | 2, devant l'arbre | taille réduite par rapport à c05 t121500 (13,5 %) pour garder l'échelle ; deux blocs à séparer après génération |
| carte_poids | 1 | 1,00 s (« trunk ») | x 1 % à 38 %, y 2 % à 22 % | 20 % | 3, au-dessus de tout | hors du feuillage (feuillage de x 47 % à 77 %) |
| decor, arbre, chercheurs | 2 | 4,00 s | groupe à l'échelle 0,8 autour du bas de l'image, arbre à x 30 % | arbre 77 % | 0 à 2 | chercheurs vers x 12 % et 15 % |
| jumbo_jet exemplaire 1 | 2 | 4,33 s (« three ») | x 70 % à 96 %, bas y 62 % | 13,6 % (longueur 26 % de la largeur) | 2, rangée du fond | nez à gauche |
| jumbo_jet exemplaire 2 | 2 | 5,00 s (« loaded ») | x 67 % à 96 %, bas y 75 % | 15,2 % (longueur 29 %) | 3, devant le 1 | recouvre le bas du 1 de 2 % |
| jumbo_jet exemplaire 3 | 2 | 5,67 s (« jets ») | x 64 % à 96 %, bas y 88 % | 16,7 % (longueur 32 %) | 4, devant le 2 | recouvre le bas du 2 de 4 % |
| carte_jets | 2 | 4,00 s (« about ») | x 60 % à 99 %, y 2 % à 22 % | 20 % | 5, au-dessus de tout | en haut à droite pour ne pas couvrir la couronne de l'arbre (x 24 % à 37 %) ; reste au-dessus des avions (le plus haut est à y 48 %) |
| decor, arbre, chercheurs | 3 | 6,00 s | retour à l'échelle 1,0, arbre à x 62 % | arbre 96 % | 0 à 2 | mêmes positions qu'au beat 1 |
| carte_age | 3 | 7,35 s (« believed ») | x 1 % à 38 %, y 2 % à 22 % | 20 % | 3 | même place que carte_poids |

Taille minimale d'un texte : 4 % de la hauteur de l'écran (minimum exigé : 2,5 %). Beat 2 : le plus court (2,0 s), il contient trois arrivées d'avions (4,33 s, 5,00 s, 5,67 s) et le recul de caméra à 4,00 s ; l'animateur règle les durées pour que chaque avion ait fini de freiner avant l'arrivée du suivant. Le recul de caméra de 4,00 s doit être terminé avant l'arrivée du premier avion (4,33 s).
Éléments à séparer après génération : les deux chercheurs et leurs deux bouches (une seule image, magenta). Les trois avions sont trois copies du même fichier. Texte d'accessoire : aucun. Objet parent : les cartes ne sont attachées à aucun objet ; les avions arrivent sur le sol du décor et suivent le groupe seulement pendant le recul de caméra.

## Éléments faits en code

| élément | beat | type | données | référence de style (niveau · candidat · frame) | style repris (hex, forme, trait, police) | animation | emplacement |
|---------|------|------|---------|-----------------------------------------------|-------------------------------------------|-----------|-------------|
| carte_poids | 1 | compteur dans une carte | « Trunk weight » puis « Close to 1,400 tons » | N1 · c05 · t121500 (carte de statistiques) | carte #F6FAFD à coins droits, texte sombre #1F2937 en gras, police sans empattement arrondie, deux lignes, aucune ombre | glisse depuis la gauche à « trunk » (1,00 s) ; le nombre défile de 0 à 1,400 et s'arrête à « 1,400 » (3,33 s) ; sort à gauche à la frontière 1 → 2 | haut gauche, x 1 à 38 %, y 2 à 22 % |
| carte_jets | 2 | étiquette de valeur | « Fully loaded jumbo jets » puis « About three » | N1 · c06 · t194500 (étiquette de poids) | étiquette #F6FAFD rectangulaire, texte sombre centré #1F2937, même police que carte_poids, aucune ombre | glisse depuis la droite à « about » (4,00 s) ; la valeur s'écrit lettre par lettre jusqu'à « three » (5,67 s) ; sort à droite à la frontière 2 → 3 | haut droit, x 60 à 99 %, y 2 à 22 % |
| carte_age | 3 | compteur dans une carte | « Estimated age » puis « 2,200 years » | N1 · c05 · t121500 (carte de statistiques) | même style que carte_poids | glisse depuis la gauche à « believed » (7,35 s) ; le nombre défile de 0 à 2,200 et s'arrête à « 2,200 » (8,69 s) ; reste jusqu'à la fin | haut gauche, x 1 à 38 %, y 2 à 22 % |
| transition_1_2 | 1 → 2 | changement de cadrage | aucune | N1 · c05 · t141000 (changement de plan sans fond uni) | aucun élément graphique : le groupe décor, arbre et chercheurs recule en bloc | échelle de 1,0 à 0,8 et arbre de 62 % à 30 % de la largeur, à 4,0 s ; les cartes sortent | tout l'écran |
| transition_2_3 | 2 → 3 | changement de cadrage | aucune | N1 · c05 · t141000 | aucun élément graphique : le groupe revient en bloc | échelle de 0,8 à 1,0 et arbre de 30 % à 62 %, à 6,0 s ; les avions sortent par la droite | tout l'écran |

Les références de style sont dans `references_code/`. Le texte des frames de référence (« Length », « Weight », « over two tons », « Gustav's alleged attacks ») n'est jamais repris. Les chiffres affichés (1,400, three, 2,200) sont tous dans `speech_adapte.md`.

## Décisions fermées

- D1 : l'arbre, le décor et les chercheurs sont réutilisés dans les trois beats, sans génération de plus ; le jumbo jet est généré une fois et posé trois fois.
- D2 : pas de transition graphique : le cadrage recule puis revient en continu sur le même décor, qui est du même plan de caméra que l'arbre.
- D3 : fond magenta #FF00FF pour l'arbre et les chercheurs, fond vert #00FF00 pour le jet.
- D4 : le décor est généré sans le General Sherman, qui est un asset séparé, pour qu'il puisse suivre le recul et laisser la place aux avions.
- D5 : les chercheurs sont deux blocs entiers avec deux bouches ouvertes ; yeux et bouche fermée sont isolés à l'étape 3 ; aucun sourcil n'est dessiné dans la référence, donc aucun n'est inventé.
- D6 : échelle exagérée des chercheurs (6 % de la hauteur de l'écran) pour la lisibilité ; les avions sont à l'échelle comparable à l'arbre (747 de 70 m, arbre de 83 m).
- D7 : « plus de trois jets » est écrit « about three » dans le speech (voir `speech_adapte.md`) ; la carte affiche « About three ».

## À ajuster à l'étape 3

- Amplitudes de départ : balancement de l'arbre 0,3°, penché des chercheurs 3° et 2°, rebond des avions 0,3 %, flottaison des cartes 0,3 %, dérive du feuillage 0,5 %.
- À vérifier sur les images générées : la zone centrale et droite du décor est bien dégagée ; le pantalon des chercheurs (#2E3D1B, mesuré sur une zone de 3 pixels) ; l'intérieur de la bouche (#3B1F1F, non mesurable, dérivé de la peau #573835 assombrie) ; la référence c05 · t141000 montre un tronc coupé par le trapèze, le modèle doit inventer l'arbre entier.
