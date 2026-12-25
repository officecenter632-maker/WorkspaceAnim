# Idée 3 : liste des assets

## Assets à générer

| id | beats | remplace | nature | mouvements et pièces | image de référence | zone utile / à ne pas reprendre | détourage |
|---|---|---|---|---|---|---|---|
| decor_mer | 1, 2, 3 | ciel et mer | structurel conservé | bloc unique, recul de caméra | c01 · t000600000 | ciel et mer / bateau | non, fond : aucun (plein cadre) |
| barque | 1, 2, 3 | barque | structurel conservé | bloc unique, roulis | c01 · t000622000 | barque / personnes, bulles | oui, #00FF00 (aucun vert dans l'asset) |
| naufrage_corps | 1, 2, 3 | naufragé | structurel conservé | tête, torse, bras et jambes en deux segments (10 pièces) | c01 · t000608000 | homme / pochette, montre | oui, #00FF00 |
| naufrage_visage | 1, 2, 3 | visage | structurel conservé | yeux, sourcils, trois bouches (7 pièces) | c01 · t000608000 | traits | oui, #00FF00 |
| pluie_et_bouteilles | 3 | nuage et bouteilles | structurel conservé | nuage et trois bouteilles | c01 · t000616000 | nuage, bouteilles / panneau de texte | oui, #00FF00 |

## Récapitulatif par beat

### Beat 1 · La soif
**Cadrage** : gros plan sur le naufragé assoiffé dans sa barque, sous le soleil.
- Assets : decor_mer, barque, naufrage_corps, naufrage_visage
- En code : halo_soleil, vagues_avant
- Mise en place : barque au centre, x 50, y 72, hauteur 45 ; naufragé x 48, y 55, hauteur 55, derrière la coque

### Beat 2 · La mer imbuvable
**Cadrage** : la caméra recule, barque minuscule sur la mer, il tend la main puis renonce.
- Assets : decor_mer, barque, naufrage_corps, naufrage_visage
- En code : transition_1_2, vagues_avant, croix_interdit
- Mise en place : barque x 50, y 76, hauteur 14 ; croix x 74, y 74, hauteur 12, devant

### Beat 3 · La pluie
**Cadrage** : le nuage arrive, il remplit toutes ses bouteilles sous l'averse.
- Assets : decor_mer, barque, naufrage_corps, naufrage_visage, pluie_et_bouteilles
- En code : transition_2_3, gouttes_pluie, eau_bouteilles, vagues_avant
- Mise en place : barque x 50, y 74, hauteur 38 ; nuage x 50, y 16, hauteur 28 ; bouteilles sur le bord, x 58 à 76, hauteur 14, devant

## Éléments faits en code

| élément | beat | type | données | référence de style (niveau · candidat · frame) | style repris | animation | emplacement |
|---|---|---|---|---|---|---|---|
| halo_soleil | 1 | anneaux | aucune | N4 · c01 · t000600000 | jaune pâle #FCFCC5, anneaux ronds | voir elements_code.json | voir beats |
| vagues_avant | 1, 2, 3 | bandes | aucune | N1 · c01 · t000622000 | bandes ondulées #26C3E2 et #28A9D9 devant la coque | voir elements_code.json | voir beats |
| croix_interdit | 2 | pastille | aucune | N4 · aucune référence trouvée | pastille ronde rouge #D8342F à barre blanche, aucune référence trouvée, niveaux cherchés : N1 | voir elements_code.json | voir beats |
| gouttes_pluie | 3 | particules | aucune | N1 · c01 · t000622000 | traits fins blancs inclinés, semi-transparents | voir elements_code.json | voir beats |
| eau_bouteilles | 3 | jauge | aucune | N4 · c01 · t000622000 | aplat #26C3E2 à surface ondulée, découpé dans la forme de la bouteille | voir elements_code.json | voir beats |
| transition_1_2 | 1, 2 | recul | aucune | N1 · c01 · t000600000 | recul de caméra continu, sans coupe | voir elements_code.json | voir beats |
| transition_2_3 | 2, 3 | arrivée | aucune | N1 · c01 · t000616000 | le nuage entre dans le ciel, sans coupe | voir elements_code.json | voir beats |

## Décisions
- Un seul plan continu et un seul décor pour les trois beats.
- La passe globale 2.11 bis n'est pas faite : l'agent est limité à l'idée 3 (consigne de l'utilisateur), les images sont demandées sans attendre.
