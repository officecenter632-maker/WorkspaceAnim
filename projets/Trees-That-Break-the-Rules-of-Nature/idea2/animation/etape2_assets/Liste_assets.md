# Idée 2 : liste des assets (étape 2)

Idée d'origine : « In 2006, two naturalists exploring a remote valley in Redwood National Park found the tallest of them all, Hyperion, named after a Titan of Greek mythology. »

Convention : gauche et droite = côtés de l'IMAGE. Instants = début du beat + rang du mot × durée par mot (beat 1 : 0,3154 s/mot ; beat 2 : 0,3222 s/mot ; beat 3 : 0,3200 s/mot), recalculés par script. Position : x et y en % de l'écran (centre pour un carton ou un décor, milieu du bas pour un personnage ou un arbre, à ±5 %), taille : hauteur en % de l'écran. Les 3 candidats retenus (02, 03, 07) viennent de `plan_scenario.md`.

## Assets à générer

| id | beats | remplace | nature | mouvements et pièces | référence | zone utile · à ne pas reprendre | détourage · fond |
|---|---|---|---|---|---|---|---|
| decor_foret_dense | 1 | la forêt dense du candidat 02 | thématique remplacé (forêt de séquoias, même forme visuelle) | aucun mouvement propre (dérive du décor en bloc) ; 1 pièce | c02 · t002076500 | toute l'image · l'explorateur et son fusil, le flou de mouvement | non · aucun (plein cadre) |
| naturaliste_1_corps | 1, 2 | l'explorateur du candidat 02 (corps) | thématique remplacé (même forme visuelle : personnage kaki en pied) | marche (cycle de pas avec genoux et coudes), arrêt, lève les yeux, montre l'arbre ; 10 pièces : torse, tete (parent torse, cou), bras_g_haut et bras_d_haut (torse, épaules), bras_g_bas et bras_d_bas (parents bras_*_haut, coudes), cuisse_g et cuisse_d (torse, hanches), jambe_g_bas et jambe_d_bas (parents cuisse_*, genoux) | c02 · t002076500 (+ c02 · t002093000 en pied) | le personnage entier · le fusil, le fond de forêt, les yeux et la bouche | oui · #00FF00 |
| naturaliste_1_visage | 1, 2 | l'explorateur du candidat 02 (visage) | thématique remplacé | clignement, stupeur ; 4 pièces : oeil_g, oeil_d, bouche_neutre, bouche_ouverte (parent tete du corps) ; générée avec l'image du corps jointe comme référence | c02 · t002076500 + naturaliste_1_corps | les traits du visage seuls · tout le reste | oui · #00FF00 |
| naturaliste_2_corps | 1, 2 | l'explorateur du candidat 02 (corps) | thématique remplacé (même forme visuelle : personnage kaki en pied) | marche (cycle de pas avec genoux et coudes), arrêt, lève les yeux, montre l'arbre ; 10 pièces : torse, tete (parent torse, cou), bras_g_haut et bras_d_haut (torse, épaules), bras_g_bas et bras_d_bas (parents bras_*_haut, coudes), cuisse_g et cuisse_d (torse, hanches), jambe_g_bas et jambe_d_bas (parents cuisse_*, genoux) | c02 · t002076500 (+ c02 · t002093000 en pied) | le personnage entier · le fusil, le fond de forêt, les yeux et la bouche | oui · #00FF00 |
| naturaliste_2_visage | 1, 2 | l'explorateur du candidat 02 (visage) | thématique remplacé | clignement, stupeur ; 4 pièces : oeil_g, oeil_d, bouche_neutre, bouche_ouverte (parent tete du corps) ; générée avec l'image du corps jointe comme référence | c02 · t002076500 + naturaliste_2_corps | les traits du visage seuls · tout le reste | oui · #00FF00 |
| decor_vallee_sequoias | 2 | le paysage de collines du candidat 03 | thématique remplacé (vallée de séquoias au lieu de la montagne) | aucun mouvement propre (zoom du groupe) ; 1 pièce | c03 · t000171000 | toute l'image sauf la montagne · la montagne rouge, le carton, le logo | non · aucun (plein cadre) |
| arbre_hyperion | 2 | la montagne rouge qui domine l'écran (candidat 03) | thématique remplacé (même rôle : la forme la plus haute) | pousse d'un bloc, balancement de la cime ; 1 pièce | c03 · t000171000 | la montagne entière (forme et aplats) · le carton, les collines, le ciel | oui · #FF00FF (l'arbre est vert et brun-rouge ; magenta est la teinte la plus éloignée, le vert serait mangé) |
| titan_hyperion | 3 | la figure assise sur son trône (panneau Phobos, candidat 07) | thématique remplacé (Titan au lieu de Phobos, même forme visuelle) | parle, hoche la tête ; 6 pièces : corps, tete (parent corps, cou), oeil_g, oeil_d, bouche_neutre, bouche_parle (parent tete) | c07 · t000226000 | la figure et son trône · le panneau bleu, les nuages, la légende, l'éclair doré | oui · #00FF00 (aucune couleur du Titan n'est proche du vert) |

## Éléments faits en code

| élément | beat | type | données | référence de style (niveau · candidat · frame) | style repris (hex, forme, trait, police) | animation | emplacement |
|---|---|---|---|---|---|---|---|
| calendrier_2006 | 1 | carton de date (feuille de calendrier) | « 2006 » | N1 · c02 · t002095500 | feuille #FCFCF7, bandeau rouge #DA4742 à coins arrondis, chiffres sombres gras sans empattement | tombe d'en haut et rebondit au mot « 2006 », balance ±2° | haut gauche, x 9 %, y 12 %, hauteur 15 % |
| bandeau_parc | 1 | bandeau de texte | « Redwood National Park » | N1 · c02 · t002095500 | bandeau #FCFCF7 à coins arrondis, texte sombre gras centré | glisse d'en haut à « Redwood », texte lettre par lettre | haut centre, x 55 %, y 8 %, hauteur 7 % |
| carton_hauteur | 2 | carton de texte | « REDWOOD: » puis « Taller than any known tree » | N1 · c03 · t000171000 | carton #FCFFFC à coins arrondis, petite ligne de titre, grande ligne gras #08071B | glisse depuis la gauche à « taller », texte mot par mot | haut gauche, x 27 %, y 11 %, hauteur 12 % |
| panneau_couleur | 3 | forme (panneau + base de nuage) | aucune | N1 · c07 · t000226000 | panneau #3098D7, nuage #D1D2CF, liseré blanc | monte du bas au début du beat 3, le nuage ondule | centre, x 50 %, y 50 %, hauteur 100 %, largeur 34 % |
| carton_hyperion | 3 | carton de texte | « Hyperion » | N1 · c03 · t000171000 | carton #FCFFFC à coins arrondis, texte gras #08071B | tombe d'en haut à « Hyperion », écrit lettre par lettre | haut centre, x 50 %, y 10 %, hauteur 11 % |
| legende_titan | 3 | légende (bande de panneau) | « A Titan from Greek mythology » | N1 · c07 · t000226000 | bande #D1D2CF, texte sombre gras centré | glisse du bas à « Titan », texte mot par mot | bas du panneau, x 50 %, y 91 %, hauteur 14 % |
| fond_uni_beat3 | 3 | fond uni | aucune | N1 · c07 · t000226000 | #1E0B2A | présent dès la coupe, oscillation de caméra | plein cadre |
| transition_1_2 | 1 → 2 | transition (glissement vertical flou) | aucune | N1 · c02 · t002087500 | défilement vertical flou | le plan du beat 1 glisse vers le bas, celui du beat 2 arrive d'en haut | plein cadre, démarre à 4,10 s |
| transition_2_3 | 2 → 3 | transition (coupe franche) | aucune | N1 · c07 · t000223000 | coupe franche, puis le panneau monte | coupe à 7,00 s | plein cadre |

## Récapitulatif et mise en place par beat

Aucun élément n'en cache un autre sans que ce soit voulu : les éléments en code restent dans les 20 % du haut (les personnages en pied sont dessous) ; au beat 3 la légende (y 84 à 98 %) couvre la base du trône voulue, pas le visage.

### Beat 1 · la découverte dans la vallée (0,0 à 4,1 s)

**Cadrage** : plan large de forêt de séquoias, deux naturalistes en pied marchent vers la droite sur le sentier, un calendrier 2006 en haut à gauche puis un bandeau « Redwood National Park » en haut.

Décor : decor_foret_dense. Assets : naturaliste_1 et naturaliste_2 (chacun corps + visage). Éléments en code : calendrier_2006, bandeau_parc. Données : « 2006 », « Redwood National Park ».

| élément | instant (s) | x % | y % | hauteur % | couche | notes |
|---|---|---|---|---|---|---|
| decor_foret_dense | 0,00 | 50 | 50 | 100 | derrière | plein cadre, ligne de sol à 88 % ; mesuré sur la frame : l'explorateur occupe 74 % de la hauteur, pieds à 98 % ; ici deux personnages en pied à 0,84 de cette échelle |
| naturaliste_1 | 0,00 | 52 | 90 | 62 | devant (2) | entre par la gauche, marche vers la droite, mène le duo |
| naturaliste_2 | 0,00 | 36 | 88 | 58 | devant (1) | suit naturaliste_1, légèrement derrière et plus petit |
| calendrier_2006 | 0,32 | 9 | 12 | 15 | devant | texte « 2006 » sur la feuille, parent : aucun |
| bandeau_parc | 3,15 | 55 | 8 | 7 | devant | texte « Redwood National Park » (hauteur de texte au moins 3,5 %), complet à « Park » (3,78 s) |

### Beat 2 · le plus haut (4,1 à 7,0 s)

**Cadrage** : plan de la vallée à l'aube, les deux naturalistes en bas à gauche lèvent les yeux, un séquoia plus haut que tous les autres pousse à droite de l'écran ; carton en haut à gauche.

Décor : decor_vallee_sequoias. Assets : naturaliste_1 et naturaliste_2 (réutilisés, aucune génération de plus), arbre_hyperion. Éléments en code : carton_hauteur, transition_1_2. Données : « REDWOOD: », « Taller than any known tree ».

| élément | instant (s) | x % | y % | hauteur % | couche | notes |
|---|---|---|---|---|---|---|
| decor_vallee_sequoias | 4,10 | 50 | 50 | 100 | derrière | plein cadre, ligne de sol à 90 %, droite dégagée |
| arbre_hyperion | 5,39 | 78 | 92 | 82 | devant le décor, derrière les personnages | mesuré sur la frame : la montagne couvre x 61 à 98 %, de 19 à 95 % de la hauteur ; zoome avec le groupe |
| naturaliste_1 | 4,10 | 36 | 90 | 40 | devant | arrêté, regarde vers la droite puis lève les yeux ; reprend l'asset du beat 1 |
| naturaliste_2 | 4,10 | 24 | 88 | 37 | devant | arrêté à gauche du premier ; reprend l'asset du beat 1 |
| carton_hauteur | 5,39 | 27 | 11 | 12 | devant | placé en haut à gauche (la frame le met en haut à droite, là où se dresse l'arbre), ne cache ni la cime ni un visage |

### Beat 3 · le nom (7,0 à 10,2 s)

**Cadrage** : fond violet nuit, un panneau bleu vertical au centre avec le Titan assis, un carton « Hyperion » en haut et une légende « A Titan from Greek mythology » au bas du panneau.

Décor : fond uni #1E0B2A (code). Assets : titan_hyperion. Éléments en code : fond_uni_beat3, panneau_couleur, carton_hyperion, legende_titan, transition_2_3. Données : « Hyperion », « A Titan from Greek mythology ».

| élément | instant (s) | x % | y % | hauteur % | couche | notes |
|---|---|---|---|---|---|---|
| fond_uni_beat3 | 7,00 | 50 | 50 | 100 | derrière | fond uni noté, aucun beat sans fond |
| panneau_couleur | 7,00 | 50 | 50 | 100 | devant le fond | largeur 34 % (x 33 à 67 %) ; mesuré sur la frame : un panneau couvre 32 % de la largeur ; parent de titan_hyperion et de legende_titan |
| titan_hyperion | 7,00 | 50 | 82 | 62 | devant le panneau | tête entre 20 et 37 % de la hauteur, base du trône à 82 % ; monte avec le panneau |
| carton_hyperion | 7,96 | 50 | 10 | 11 | devant | au-dessus de la tête du Titan (la tête commence à 20 %) |
| legende_titan | 8,92 | 50 | 91 | 14 | devant (parent panneau) | bande y 84 à 98 %, ne cache pas le visage |

## Décisions fermées

- D1 : naturaliste_1 et naturaliste_2 (corps et visage) sont réutilisés au beat 2 sans génération de plus (même forme, mêmes pièces).
- D2 : le beat 1 s'ouvre sur le plan déjà en marche (pas de fondu) ; le film se termine sur le beat 3 tenu, sans sortie.
- D3 : transition 1 → 2 par glissement vertical flou (la caméra lève les yeux, raccord vu dans le candidat 02) ; transition 2 → 3 par coupe franche, puis le panneau monte (raccord vu dans le candidat 07).
- D4 : fond #00FF00 pour les naturalistes et le Titan (aucune de leurs couleurs n'est verte) ; fond #FF00FF pour l'arbre, qui est vert et brun-rouge.
- D5 (remplacée) : chaque naturaliste est UN asset en DEUX images, `<id>_corps` (10 pièces : tête sans visage, torse, 2 bras × 2 segments, 2 jambes × 2 segments, coudes et genoux arrondis) et `<id>_visage` (4 pièces : yeux, bouches), générée avec l'image du corps en référence. Raison : un membre en une pièce rend la marche et les gestes faux (principe 18) ; la limite de 10 pièces s'applique par image. Pas de sourcils dessinés, donc pas de pièce de sourcils (2.4, point 8).
- D6 : pas de moustache ni de barbe sur les naturalistes (elles recouvriraient la bouche animée) ; en revanche la barbe du Titan est continue sous sa bouche.
- D7 : le carton du beat 2 écrit « REDWOOD: » puis « Taller than any known tree », mots du speech ; le mot « tallest » de `statut.json` n'est pas dans le speech, donc il n'est pas affiché.
- D8 : un seul panneau au beat 3 (la frame en montre trois) : l'idée n'a qu'un Titan. Le nuage de base et le panneau sont faits en code, donc le prompt du Titan les interdit.
- D9 : texte de la légende « A Titan from Greek mythology » et non un nom : tous les mots sont dans le speech, aucun mot de `recherches.md`.

## À vérifier à l'étape 3 et à ajuster

- Valeurs de départ « à ajuster à l'étape 3 » (aucun mouvement de marche n'est visible dans les frames des candidats) : jambes ±25°, bras ±20°, rebond 1,5 %, tête levée 25°, bras tendu 70°, recul 6°, zoom du groupe 1,00 à 1,06, balancement de la cime ±0,6°.
- Référence du décor du beat 1 : la frame montre l'explorateur et son fusil, que le modèle doit retirer ; elle est aussi en mouvement flou. Vérifier à la génération qu'aucun personnage ne reste.
- Référence des naturalistes : sur la frame, les bottes touchent le bas de l'image ; la deuxième référence (c02 · t002093000) donne le personnage en pied.
- L'arbre est demandé dans une image 16:9 à marge large ; le détourage le recadrera.
- Un seul clignement par période : naturaliste_1 3,0 s (phase 0,4 s), naturaliste_2 3,4 s (phase 1,7 s), Titan 3,2 s (phase 1,0 s) : jamais synchrones.
- Caméra : oscillation continue du premier au dernier instant, sans saut au changement de beat (principe 12).
