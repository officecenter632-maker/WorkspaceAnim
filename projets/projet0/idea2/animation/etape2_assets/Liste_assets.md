# Idée 2 : liste des assets

## Assets à générer

| id | beats | remplace | nature | mouvements | référence | zone utile | détourage |
|---|---|---|---|---|---|---|---|
| decor_ciel_calme | 1 | ciel clair | thématique remplacé | dérive | c01 · t240500 | ciel seul | non, plein cadre |
| decor_ciel_orage | 2, 3, 4, 5 | ciel gris | structurel conservé | dérive | c01 · t276500 | ciel seul | non, plein cadre |
| mer_calme | 1 | mer | structurel conservé | houle | c01 · t242500 | mer seule | oui, #FF00FF |
| mer_orage | 2, 3, 4, 5 | vagues | structurel conservé | roulis | c02 · t318000 | vagues seules | oui, #FF00FF |
| barque | 1, 2, 3, 4, 5 | bateau | structurel conservé | tangage | c01 · t242500 | coque et glacière | oui, #00FF00 |
| objets | 1, 2, 3, 4, 5 | moteur, canne, radio | structurel conservé | 3 pièces en bloc | c01 · t244500 | les trois objets | oui, #FF00FF |
| cote_phare | 1, 2, 3 | phare | structurel conservé | parallaxe, effacement | c01 · t288500 | îlot seul | oui, #FF00FF |
| pecheur_corps | 1, 2, 3, 4, 5 | second pêcheur | structurel conservé | 10 pièces (voir pieces.json) | c01 · t244500 | personnage sans canne | oui, #00FF00 |
| pecheur_visage | 1, 2, 3, 4, 5 | visage | structurel conservé | 8 traits (voir pieces.json) | c01 · t244500 | traits seuls | oui, #00FF00 |

## Mise en place par beat

### Beat 1 · départ

**Cadrage** : plan moyen, barque au centre, côte à droite à l'horizon

decor_ciel_calme (fond), cote_phare (x 80, y 58, h 35), mer_calme (bas), barque (x 45, y 68, h 28), pecheur (x 55, y 52, h 42, derrière la coque), objets

### Beat 2 · la tempête

**Cadrage** : même cadre, la caméra secoue

decor_ciel_orage, cote_phare, mer_orage devant et derrière la barque, barque, pecheur, objets ; pluie, eclair, fumee_moteur

### Beat 3 · radio et côte perdue

**Cadrage** : plan rapproché sur le pêcheur et la radio

decor_ciel_orage, cote_phare, mer_orage, barque, pecheur, objets ; pluie

### Beat 4 · ni voile ni rames

**Cadrage** : plan moyen, barque nue au centre

decor_ciel_orage, mer_orage, barque, pecheur, objets ; cartons_manques (x 18 et x 82, y 25), pluie

### Beat 5 · seul au large

**Cadrage** : recul vers un plan large

decor_ciel_orage, mer_orage, barque, pecheur, objets ; repere_perdu (x 50, y 22), pluie

## Éléments faits en code

| élément | beat | type | données | référence de style | style repris | animation | emplacement |
|---|---|---|---|---|---|---|---|
| pluie | 2 à 5 | traits | aucune | N1 · c01 · t288500 | traits fins clairs | chute continue | plein écran |
| eclair | 2 | ligne brisée | aucune | N1 · c01 · t288500 | blanc | flash | ciel |
| fumee_moteur | 2 | volutes | aucune | N1 · c02 · t304000 | gris clair arrondi | monte | poupe |
| cartons_manques | 4 | cartes | NO SAIL, NO OAR | N1 · c02 · t304000 | bulle blanche, texte sombre | rebond | haut, côtés |
| repere_perdu | 5 | repère | « ? » | N1 · c02 · t354000 | orange | pulsation | au-dessus de la barque |

## Décisions

- Un seul pêcheur (« you »), modèle : le jeune homme en tee-shirt brun du candidat 01.
- Aucune voile ni rame à générer : leur absence est dite par la barque nue et deux cartes.
- Les jambes ne sont visibles sur aucune frame : jean et chaussures brunes décrits dans le prompt.
