# Idée 5 : assets

## Assets à générer
| id | beats | remplace | nature | mouvements | image de référence | zone utile | détourage |
|---|---|---|---|---|---|---|---|
| decor_mer | 1, 2, 3, 4 | mer et ciel du candidat | structurel conservé | zoom en bloc | c01 · t518000 | ciel et mer, sans le navire | non (plein cadre) |
| cargo | 1, 2, 4 | cargo | structurel conservé | avance puis s'éloigne | c01 · t518000 | navire seul | oui, vert |
| barque | 1, 2, 4 | barque | structurel conservé | tangage | c01 · t558500 | coque seule | oui, vert |
| naufrage_corps | 1, 2, 4 | les deux hommes | thématique remplacé | 10 pièces : tête, torse, bras et jambes en 2 segments | c01 · t543500 | un seul homme, sans flamme | oui, vert |
| naufrage_visage | 1, 2, 4 | visage | thématique remplacé | yeux, sourcils, 4 bouches | c01 · t543500 | visage seul | oui, vert |
| tshirt | 2, 4 | bâton enflammé | thématique remplacé | ondule, tournoie avec la main | c01 · t558500 | couleur du t-shirt | oui, vert |
| main_miroir | 3 | main au miroir | structurel conservé | incline | c01 · t552500 | sans le fond flou | oui, vert |

Fond vert #00FF00 partout : aucune couleur mesurée (peau, bleus, bruns, rouges) n'en est proche.

## Mise en place par beat (x, y = centre, % de l'écran ; h = hauteur)

### Beat 1 · Le cargo à l'horizon
**Cadrage** : plan large ; barque et naufragé à gauche, cargo à droite sur l'horizon (75 %).
decor_mer plein cadre (0,0 s) ; barque x 22, y 91, h 12, devant ; naufrage x 20, y 68, h 44, derrière la barque ; cargo x 76, y 70, h 11 (0,83 s), avec sillage_navire.

### Beat 2 · Cris et t-shirt
**Cadrage** : plan rapproché sur le naufragé, cargo petit au fond à droite.
naufrage x 36, y 66, h 80 ; tshirt au poing droit, h 22, au-dessus de la tête ; traits_cri à droite de la bouche (3,33 s), hors du visage ; cargo x 85, y 70, h 9 ; barque en bas, devant.

### Beat 3 · Le miroir
**Cadrage** : gros plan ; main au miroir au centre droit, mer derrière.
decor_mer zoomé ; main_miroir x 56, y 62, h 76 ; soleil x 14, y 18, h 18 (5,54 s) ; eclat_miroir sur le verre puis rayon (6,63 s).

### Beat 4 · Le navire passe
**Cadrage** : retour au plan large ; le cargo sort par la droite.
decor_mer ; barque et naufrage comme au beat 1 ; tshirt au poing droit, retombe ; cargo de x 76 à x 98 (7,47 s), avec sillage_navire.

## Éléments faits en code
| élément | beat | type | données | référence de style (niveau · candidat · frame) | style repris | animation | emplacement |
|---|---|---|---|---|---|---|---|
| sillage_navire | 1, 2, 4 | traits | aucune | N1 · c01 · t518000 | #4ABEE6, #D8F1F4 | ondule | poupe du cargo |
| traits_cri | 2 | traits | aucune | N1 · c01 · t531500 | blanc, bouts ronds | pulse | près de la bouche |
| soleil | 3 | disque et rayons | aucune | N4 · c01 · t558500 | #FBF8E3 | pulse | haut gauche |
| eclat_miroir | 3 | rayon | aucune | N1 · c01 · t555500 | blanc translucide | scintille | miroir |
| transition_1_2 | 1, 2 | poussée | aucune | N1 · c01 · t543500 | zoom | 2,5 s | plein cadre |
| transition_2_3 | 2, 3 | filé | aucune | N1 · c01 · t546500 | flou vertical | 5,0 s | plein cadre |
| transition_3_4 | 3, 4 | voile blanc | aucune | N1 · c01 · t555500 | blanc | 6,9 s | plein cadre |

## Décisions
- Un seul naufragé, torse nu sur tout le film ; le t-shirt est un objet séparé.
- Ni bulle « HELP » ni flamme : absents du speech.
- La passe globale 2.11 bis (assets communs) n'est pas faite, les autres idées n'étant pas prêtes : les images sont demandées sans l'attendre.
