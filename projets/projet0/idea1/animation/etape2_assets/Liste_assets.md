# Idée 1 : liste des assets

## Assets à générer
| id | beats | remplace | nature | mouvements et pièces | référence | zone utile | détourage |
|---|---|---|---|---|---|---|---|
| decor_ocean | 1, 2, 3 | mer du candidat | structurel conservé | dérive | c02 · t001232000 | ciel et mer seuls | non, plein cadre |
| barque | 1, 2, 3 | barque | structurel conservé | tangage | c02 · t001232000 | coque et coffres | oui, vert |
| naufrage_corps | 1, 2, 3, 4, 5 | naufragé | thématique remplacé | 10 pièces (pieces.json) | c02 · t001244000 | personnage | oui, vert |
| naufrage_visage | 1, 2, 3, 4, 5 | visage | thématique remplacé | 8 pièces (pieces.json) | c02 · t001240000 | visage | oui, vert |
| mouette | 2, 3 | oiseau Pancho | structurel conservé | 5 pièces | c02 · t001232000 | oiseau sans halo | oui, vert |
| petits_objets | 2 | poissons | thématique remplacé | 3 objets | c05 · t000376000 | style du poisson | oui, vert |
| decor_banque | 4, 5 | bureau | thématique remplacé | poussée | c05 · t000407500 | mur, bois, sans personnages | non, plein cadre |

## Mise en place par beat (x, y = centre en % ; taille = hauteur en %)

### Beat 1 · seul sur l'océan
**Cadrage** : plan large, barque au centre

decor_ocean plein cadre ; naufragé x30 y58 h38 derrière la barque ; barque x50 y72 h30 devant ; compteur_jours x78 y22 h24, à 0 s

### Beat 2 · poisson et pluie
**Cadrage** : même plan, un peu resserré

nuage x30 y16 h14 à 3,9 s ; poisson dans la main droite à 3,06 s ; gobelet dans la main gauche à 5,02 s ; pluie sous le nuage ; mouette x68 y50 h16 posée sur le coffre

### Beat 3 · confidences
**Cadrage** : même plan, resserré sur les deux

mouette x68 y50 h16 ; bulle_secret x48 y26 h18 à 6,97 s

### Beat 4 · retour à la banque
**Cadrage** : plan moyen devant le guichet

decor_banque plein cadre ; naufragé entier x32 y62 h68 ; carte_solde x73 y24 h24 à 9,75 s

### Beat 5 · au fait, cet argent
**Cadrage** : même plan, petit zoom

point_interrogation x88 y18 h16 à 13,12 s

## Éléments faits en code
| élément | beat | type | données | référence de style | style repris | animation | emplacement |
|---|---|---|---|---|---|---|---|
| compteur_jours | 1 | compteur | 400 DAYS | N1 · references_code/c02_t001222000.webp | feuille de calendrier blanche à bandeau rouge, grand chiffre sombre | elements_code.json | x78 y22 |
| pluie | 2 | traits | aucune | N4 · references_code/c05_t000386500.webp | traits d'eau clairs et fins (aucune référence de pluie trouvée, niveaux cherchés : candidats retenus) | elements_code.json | sous le nuage |
| bulle_secret | 3 | bulle | cadenas | N1 · references_code/c05_t000414500.webp | bulle blanche arrondie à pointe | elements_code.json | x48 y26 |
| carte_solde | 4, 5 | carte | BANK $40,000 | N1 · references_code/c05_t000376000.webp | carte claire à bord bleu, grand texte sombre gras | elements_code.json | x73 y24 |
| point_interrogation | 5 | signe | ? | N4 · references_code/c05_t000414500.webp | blanc gras à bord sombre (style décidé, aucune référence trouvée) | elements_code.json | x88 y18 |
| transitions | 3 → 4 | coupe | aucune | N1 · references_code/c02_t001242000.webp | changement net de plan | elements_code.json | plein cadre |

## Décisions fermées
- Un seul personnage, même tenue à la banque (le gag : il rentre tel quel).
- Coupe franche entre la mer et la banque ; fin ouverte.
- Fond vert partout : aucune couleur d'asset n'est proche (jean #234459 très désaturé).
