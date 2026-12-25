# Idée 4 : liste des assets

## Assets à générer

| id | beats | remplace | nature | mouvements | référence | détourage |
|---|---|---|---|---|---|---|
| decor_mer | 1, 2, 3 | mer et ciel | structurel conservé | poussée douce | c02 · t000700500 | non, fond : aucun (plein cadre) |
| barque | 1, 2, 3 | barque | structurel conservé | tangage, gîte | c02 · t000745500 | oui, #00FF00 (ni bleu ni orange ne sont verts) |
| naufrage_corps | 1, 2, 3 | homme torse nu | structurel conservé | 10 pièces, voir pieces.json | c02 · t000733000 | oui, #00FF00 (peau et short loin du vert) |
| naufrage_visage | 1, 2, 3 | visage | structurel conservé | yeux, sourcils, bouches | c02 · t000733000 | oui, #00FF00 |
| tortue | 1 | tortue | structurel conservé | corps, 2 nageoires | c02 · t000695500 | oui, #FF00FF (carapace verte) |
| mouette | 2 | mouette | structurel conservé | corps, 2 ailes | c04 · t000803000 | oui, #00FF00 |
| petits_elements | 2, 3 | aliment tenu, contenu de bulle | thématique remplacé (pizza au lieu de la bouteille) | apparition, suivi | c02 · t000760500 | oui, #00FF00 |

## Récapitulatif et mise en place par beat
Positions en % de l'écran (x, y du centre ; h = hauteur). Couches : décor, mouette et naufragé, barque devant.

### Beat 1 · La faim et la tortue (0,0 à 2,8 s)
**Cadrage** : le naufragé affamé se penche hors de la barque et hisse une tortue à mains nues.
- decor_mer plein cadre, barque (50, 77, h 30), naufrage_corps et naufrage_visage (58, 60, h 58, derrière la barque).
- tortue (82, 80, h 20, devant la barque) à « Turtles » (1.27 s), avec eclaboussures.

### Beat 2 · La mouette et le repas cru (2,8 à 5,9 s)
**Cadrage** : une mouette se pose sur le bord, il la saisit puis mord dans un morceau cru.
- mêmes décor, barque et naufragé ; mouette (80, 56, h 16, sur le bord) à « Birds » (2.8 s), plumes à « Snatched » (4.35 s).
- petits_elements : morceau_cru dans la main droite à « Every » (4.61 s).

### Beat 3 · La pizza froide (5,9 à 8,2 s)
**Cadrage** : il rêve d'une part de pizza froide dans une bulle de pensée.
- mêmes décor, barque et naufragé ; bulle_pensee (74, 20, h 26) à « cold » (6.41 s), pizza (74, 19, h 15) dedans, flocons autour.

## Éléments faits en code
| élément | beat | type | données | référence de style (niveau · candidat · frame) | style repris | animation | emplacement |
|---|---|---|---|---|---|---|---|
| bulle_pensee | 3 | bulle | aucune | N1 · c02 · t000760500 | blanc #FCFFFC, coins arrondis | gonfle | au-dessus de la tête |
| flocons | 3 | particules | aucune | N4 · style agent | #A4D4F4 | éclosent | autour de la pizza |
| eclaboussures | 1 | particules | aucune | N4 · c02 · t000700500 | #FCFFFC, #B4E4EC | gerbe | proue, au ras de l'eau |
| plumes | 2 | particules | aucune | N4 · style agent | #F5F4ED, #CAD1D1 | éventail | autour de la mouette |
| transition_1_2 | 1 vers 2 | transition | aucune | N4 · style agent | coupe franche | continuité | plein cadre |
| transition_2_3 | 2 vers 3 | transition | aucune | N4 · style agent | coupe franche | continuité | plein cadre |

## Décisions fermées
- Une seule barque et un seul naufragé pour les 3 beats, même plan continu, transitions en coupe franche.
- La passe globale 2.11 bis n'est pas faite : seule l'idée 4 est confiée à cet agent.
