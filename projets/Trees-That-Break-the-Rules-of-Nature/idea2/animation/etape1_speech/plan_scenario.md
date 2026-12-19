# Idée 2 : plan du scénario

Idée d'origine : « In 2006, two naturalists exploring a remote valley in Redwood National Park found the tallest of them all, Hyperion, named after a Titan of Greek mythology. »

## Points de l'idée (1.1)
1. En 2006.
2. Deux naturalistes explorent une vallée isolée.
3. Cette vallée est dans le parc national de Redwood.
4. Ils y trouvent l'arbre le plus haut de tous.
5. Cet arbre s'appelle Hyperion.
6. Son nom vient d'un Titan de la mythologie grecque.

## Plans (candidats) choisis (1.2)
Aucun candidat ne traite le même sujet que l'idée : les dix parlent d'autre chose (Mars, tigres, volcans, hyènes, refuges d'apocalypse). Ils ne servent donc pas de source, seulement de guides pour la structure, le rythme et les images déjà existantes.

| Candidat | Score | Rôle | Points illustrés | Raison |
|---|---|---|---|---|
| candidat02 | 0.569 | **référence** (débit) et guide du beat 1 | 1, 2, 3 | Frames (56, pas 0.5 s) : forêt dense avec un explorateur en tenue de brousse, carton de date (calendrier « 1955 »), carton de nom de parc national (« Jim Corbett National Park »). C'est le cadre le plus proche de l'idée : un naturaliste dans un parc national. |
| candidat03 | 0.5687 | guide du beat 2 | 4 | Frames (43) : un grand carton « TALLEST MOUNTAIN » et une forme qui monte et domine l'écran. Même idée visuelle que « le plus haut de tous ». |
| candidat07 | 0.5406 | guide du beat 3 | 5, 6 | Frames (45) : figures de la mythologie grecque sur des panneaux de couleur, avec légende en bas. Même forme visuelle que « Hyperion, nommé d'après un Titan ». |

## Candidats non retenus (1.2, point 4)
| Candidat | Raison |
|---|---|
| candidat01 | Sujet : Olympus Mons et l'âge du système solaire ; pas de frames. |
| candidat04 | Sujet : le plus grand parc national des États-Unis (Wrangell-St. Elias) ; pas de frames, et le sujet ferait dériver vers la taille des parcs. |
| candidat05 | Sujet : chercheurs pris dans une coulée pyroclastique ; la date et les chercheurs sont proches du beat 1 mais le ton est un récit de catastrophe, les frames sont en basse résolution (640 x 360) avec un logo de chaîne, et le candidat 02 couvre déjà ce beat. |
| candidat06 | Sujet : hyènes géantes ; hors sujet. |
| candidat08 | Sujet : le plateau bolivien comme refuge ; pas de frames. |
| candidat09 | Sujet : la théorie de Corbett sur les tigres mangeurs d'hommes ; hors sujet (le 02 est pris pour son cadre visuel, pas pour ce texte). |
| candidat10 | Sujet : supervolcans et Yellowstone ; hors sujet. |

## Structure du candidat de référence (candidat02)
Texte de 88 mots en 27.92 s, soit 3.152 mots/s. Trois temps : (1) accroche : fin de la carrière de chasseur de Corbett ; (2) développement : il devient protecteur de la nature et aide à créer le premier parc national de l'Inde ; (3) chute : sa mort en 1955 et le parc qui porte son nom. Côté image : plan de forêt avec l'explorateur, puis un défilement flou qui sert de raccord, puis cartons de date et de nom de parc sur fond de ciel.

## Durée et mots (1.3)
- Durée cible : `duree_speech_secondes` absent de `idea.json`. 26 mots ÷ 2.8558 mots/s (vidéo de référence du projet : 2824 mots, 988.87 s) = 9.1 s, arrondi à 9 s. Marge ± 15 % : 7.65 à 10.35 s.
- Débit du candidat de référence : 88 mots (hors deux « [music] ») ÷ 27.92 s = 3.152 mots/s.
- Mots visés : 9 × 3.152 = 28.4. Plafond (115 %) : 32.6, soit 32 mots. Plancher (85 %) : 24.1, soit 25 mots.
- Frames : pas de 0.5 s dans les trois candidats guides.

## Plan du speech (1.4)
| Partie | Points couverts | Mots alloués | Candidat qui inspire | Beat |
|---|---|---|---|---|
| P1 : la découverte sur le terrain | 1, 2, 3 | 14 | 02 | 1 |
| P2 : le plus haut | 4 | 9 | 03 | 2 |
| P3 : le nom | 5, 6 | 9 | 07 | 3 |

Total alloué : 32 (plafond). L'ordre est celui de l'idée. Aucun point n'est trop mince pour la durée visée : la recherche (1.5) ne sert qu'à vérifier les faits et à nuancer « le plus haut de tous ».

## Style relevé (1.6)
Vidéo de référence (`reference/speech.json`) : phrases courtes de 3 à 4 secondes, une idée par phrase ; l'année ou le chiffre en tête de phrase ; verbes concrets ; le nom propre arrive après une courte mise en place ; pas de métaphore longue. Le speech suit ce rythme sans reprendre ses phrases.
