# Procédure de réalisation de l'animation

> **Où sont les idées.** Chaque idée est dans un projet : `projets/<projet>/ideaN/` (exemple : `projets/Ancien/idea1/`).
> Partout dans ce document, `ideaN` veut dire ce chemin complet, y compris dans les commandes (`python3 outils/detourer.py projets/Ancien/idea1 <asset>`) et dans les liens `github:`.
> Les commandes se lancent depuis la racine du dépôt. `projet_images.py` et `projet_svg.py` prennent le dossier du projet : `python3 outils/projet_svg.py projets/Ancien`.
> Un agent ne touche jamais au dossier d'un autre projet.


## Démarrage rapide (à suivre avant tout, pour ne pas perdre de temps)

1. **Identité git, une fois** : `git config user.name Claude && git config user.email claude@anthropic.com`. Sans cela, un `pull --rebase` reste bloqué en plein milieu.
2. **Clone partiel, pas le dépôt entier** (il contient des milliers de fichiers) : `git clone --depth 1 --filter=blob:none --sparse <url> && cd WorkspaceAnim && git sparse-checkout set outils projets/<projet>/ideaN`. Les fichiers à la racine (dont cette procédure) sont inclus. Le jeton passe par un en-tête (`git -c http.extraheader="Authorization: Basic <base64 de x-access-token:JETON>" ...`) : il n'est ni affiché ni écrit dans `.git/config`.
3. **Ne lire que la section de l'étape en cours** (étape 1 : « Étape 1 » ; étape 2 : « Étape 2 » jusqu'à 2.12 ; étape 3 : « Étape 3 »). Cette procédure est longue : ne pas la relire en entier à chaque session. Les principes (« Principe directeur ») se lisent une fois.
4. **Pousser sans conflit** : d'autres agents poussent sur `main` en même temps. Avant chaque push : `git pull --rebase origin main`, puis `git push origin main`. On ne modifie que le dossier de son idée.
5. **Écrire tous les fichiers d'un bloc en un seul appel** (script ou plusieurs `create_file` d'affilée), puis lancer le contrôle automatique de 2.10 au lieu de réécrire des vérifications à la main.

Une idée du JSON devient une animation en plusieurs étapes. Chaque étape produit un fichier qui sert d'entrée à la suivante. On avance idée par idée, en commençant par l'idée 1.

## Données de départ

Dépôt `officecenter632-maker/workspaceanim`, branche **`main`**. Pour chaque idée :

```
ideaN/scenario_candidats/
  idea.json            l'idée d'origine : {"numero", "id", "texte"} + éventuellement "duree_speech_secondes" (durée cible du speech de l'étape 1, en secondes ; si le champ est absent, elle est calculée comme en 1.3)
  resultats.json       les 10 candidats classés (rang, score, vidéo, titre, debut, fin)
  candidat01 ... 10/
    segment.json       score, vidéo, debut/fin (secondes), titre, résumé, mots-clés, texte exact du speech, nombre et pas des frames
    frames.axz         frames du passage (zip de WebP, tNNNNNNNNN.webp = instant en millisecondes)
```

## Principe directeur (valable pour toutes les étapes)

1. **L'idée d'origine fait foi.** Le speech parle de CETTE idée : mêmes affirmations, même angle, même conclusion. On ne dévie pas, même légèrement, vers le sujet d'un candidat.
2. **Les scénarios candidats sont un guide, pas une source.** Ils servent à ne pas écrire le scénario de zéro : ils donnent un squelette (structure, rythme) et indiquent quelles images existent déjà. Le **style d'écriture** ne vient pas d'eux : il vient de la vidéo de référence du projet (1.6), pour que les 77 idées aient la même voix.
3. **En cas de conflit, l'idée gagne.** Si un candidat aborde un point que l'idée ne contient pas, on n'en tient pas compte. Si l'idée contient un point que le candidat ne couvre pas, on l'écrit quand même.
4. **On ne recopie pas** les phrases des candidats, **ni celles de l'idée.** Le speech est une **réécriture** de l'idée dans le style de la vidéo de référence : le fond est gardé (affirmations, chiffres, noms, lieux, ordre logique), la formulation est refaite avec d'autres mots, un autre rythme et d'autres tournures. Le texte de `idea.json` n'est jamais collé tel quel dans le speech, même s'il est court et déjà complet.
5. **On peut enrichir l'idée par des recherches.** Un speech complet dit forcément des choses que l'idée ne contient pas directement (explications, exemples, chiffres). On les cherche, on les vérifie et on les cite, mais elles servent toujours l'idée : elles la précisent ou l'illustrent, elles ne la remplacent pas.
6. **L'agent décide seul.** Il choisit les candidats et écrit le speech dans le même mouvement, sans s'arrêter pour demander. Ses choix importants sont notés dans « Décisions prises ».
7. **L'agent tranche lui-même tout ce qu'il peut trancher, à toutes les étapes.** Il ne pose pas de question à l'utilisateur quand il peut décider seul (réutilisation d'un asset, type de transition, couleur de fond, amplitude d'un mouvement, nom de fichier, ordre de travail, passer à l'étape suivante). Il choisit l'option la plus raisonnable, l'inscrit dans le registre (« décisions fermées ») avec sa raison, puis continue. Il ne demande JAMAIS « veux-tu que je continue ? » ni « confirmes-tu ? » : il continue. L'utilisateur corrige après coup s'il n'est pas d'accord. Une question n'est permise que pour une information qu'il est impossible de deviner ou de trouver (accès, mot de passe, choix purement personnel), et alors une seule question, jamais une liste. Exceptions : la validation de la disposition d'un personnage (3.2) et la règle 8 ci-dessous ne se discutent pas.
8. **Un asset mal généré se refait, il ne se répare JAMAIS.** Si une image générée a un défaut de forme, **elle est refusée et regénérée**, quel que soit le temps déjà passé dessus. Sont des défauts qui imposent la regénération : un membre dont une extrémité d'articulation est **coupée à plat** (bord droit, marche, bloc rectangulaire) au lieu d'être arrondie ; des pièces qui **ne se recouvrent pas** à l'articulation ; un torse généré **avec ses manches** ; une manche qui n'enveloppe pas le bras ; un avant-bras qui ne sort pas du centre de la manche ; des pièces de largeurs différentes à la jointure ; toute pièce qui, une fois pivotée, laisse voir un vide, un bord plat ou un doublon. **Interdit sur un asset défectueux** : déplacer des formes d'une pièce à l'autre, ajouter des formes de même couleur, redessiner ou reconstruire en vectoriel, compenser par un décalage de montage ou un pivot déplacé. Ces rustines cachent le défaut dans l'image fixe et le montrent dans l'animation. On renforce le prompt avec la phrase qui interdit le défaut observé, on regénère, on revectorise, on redétoure (3.1, contrôle d'acceptation).
9. **Les images pour l'utilisateur sont des cartes fixes, en WebP, légères.** Toute image montrée à l'utilisateur pour contrôle (assemblage, articulations, comparaison) est une **image fixe**, jamais une animation, en **WebP** (jamais PNG), à l'échelle 1 et sans surcharge : de l'ordre de 1000 px de large et moins de 30 Ko. Pas de capture à double densité.
10. **On ne touche pas à l'animation avant validation de la disposition** (3.2). Tant que l'utilisateur n'a pas validé la carte de montage, `donnees.js`, les scènes et le moteur ne sont pas modifiés.
11. **Les visages sont vivants.** Un personnage dont le visage reste figé tout le plan paraît mort, même si son corps respire. **Tous** les personnages sans exception (parents, enfants, personnage secondaire ou au fond, personnage d'un seul bloc comme les enfants) : un seul visage figé à l'écran suffit à ruiner la vie de la scène. Tout personnage visible plus de 2 secondes a donc un visage animé : au minimum le **clignement des yeux** et une **bouche** qui suit le speech sur les mots clés ; l'**expression** (sourcils, bouche, regard) suit l'émotion de chaque beat (inquiétude, stupeur, soulagement, colère) ; la tête **hoche ou s'incline** légèrement sur les mots appuyés. Pour que ce soit possible, **le visage est découpé en pièces** (2.4, point 8) : c'est une pièce animée, donc la règle « on ne découpe que ce qui bouge » la couvre. Les expressions sont des **pièces générées** (variantes de bouche et de sourcils), jamais des traits redessinés en code.
12. **La caméra oscille toujours.** Pendant tout le film, du premier au dernier instant, la caméra bouge légèrement, comme tenue à la main : c'est un effet voulu, présent dans tous les plans, y compris pendant les transitions. Elle ne s'arrête jamais, ne fait jamais de saut à la frontière entre deux beats, et reste assez douce pour ne jamais gêner la lecture. Les détails et les valeurs sont en 3.3 ter.
13. **Le moteur d'animation n'est jamais réécrit : on copie `moteur_commun/`.** Une idée installe le moteur avec `python3 outils/installer_moteur.py ideaN`, qui le place dans `ideaN/animation/etape3_animation/moteur/`. Toute amélioration se fait **sur cette copie**, jamais dans `moteur_commun/`, et chaque modification est **notée dans `moteur/AMELIORATIONS.md`**, à côté de la copie (section « Moteur commun », étape 3).
14. **Un asset généré avant une règle est revérifié avant d'être utilisé, et un prompt de personnage dit le sens et les proportions.** Quand une règle d'asset est ajoutée (articulations, torse sans manches, visage en pièces...), tous les assets déjà générés repassent le test d'acceptation (2.4 point 7) avant détourage ou montage : on ne suppose pas qu'un ancien asset convient. Et tout prompt de personnage ou de planche dit explicitement le sens du regard du personnage, la forme des bras (droits, coupés au coude, bouts arrondis) et les proportions entre le personnage et ses accessoires (2.4 point 9).
15. **L'agent ne génère jamais une image : il écrit une requête JSON, l'utilisateur lance la génération.** Quand une image est à créer ou à refaire, l'agent écrit dans sa réponse une requête au format de 2.12 (bloc de code `json`, une commande par image, prompt de `assets.json` recopié tel quel). L'application affiche un bouton et c'est l'utilisateur qui le clique. L'agent attend ensuite le message « La génération d'images … est terminée », qui donne les liens exacts, puis regarde chaque image avant de l'accepter (2.12). Le jeton GitHub n'est jamais écrit dans une requête ni dans un fichier du dépôt.
16. **Un asset qui sert dans plusieurs idées est identifié avant toute génération, et chaque idée le reprend comme image de référence.** Quand un projet compte plusieurs idées, une passe globale (2.11 bis) compare les listes d'assets de toutes les idées et repère les **assets précis** communs (le même arbre, le même personnage, le même objet). L'asset commun est généré une seule fois ; l'autre idée génère quand même son propre asset (cadrage, pose, contexte propres), mais avec l'image commune jointe comme référence. Les idées restent isolées : elles ne partagent pas de fichier, seulement une image de référence.
17. **Chaque idée se traite seule, avec ses seules entrées.** L'agent d'une idée ne connaît ni le speech, ni le scénario, ni les assets, ni les choix des autres idées, et ne s'y réfère jamais : pas de reprise de décor « pour faire suite » à l'idée précédente, pas d'écho de formulation ou d'ouverture, pas de transition prévue vers l'idée suivante, pas de scène pensée comme la suite d'une autre. Ses seules entrées sont : `idea.json`, ses propres candidats (`segment.json`, frames), la vidéo de référence du projet (`reference/speech.json`) et cette procédure. La cohérence entre les idées vient de deux mécanismes seulement : le **style de la vidéo de référence** (1.6) et la **passe globale 2.11 bis**, qui repère après coup les assets communs. Deux agents différents, travaillant chacun sur une idée, doivent pouvoir produire leurs scénarios sans se consulter ni se contredire.

---

## Structure lue par l'application de coordination (obligatoire)

L'application de coordination (CoordAnim) lit ces fichiers **automatiquement**. Un nom, un titre ou une colonne changés ne provoquent pas toujours une erreur : l'information **disparaît de l'écran sans prévenir**. Ne rien renommer, déplacer ou reformater de ce qui suit. Si un changement est nécessaire, le **demander à l'utilisateur** : l'application devra être modifiée en même temps.

| Fichier (dans `ideaN/`) | Format à respecter |
|---|---|
| `scenario_candidats/idea.json` | clé `texte` |
| `animation/etape1_speech/speech_adapte.md` | tableau des beats : `\| # \| Début (s) \| Fin (s) \| Candidat (frames) \| Point \| Texte \|`. Numéro entier, temps avec un **point** (`5.3`), texte du beat en **dernière** colonne, sans `\|` dedans. Aucun autre tableau de 6 colonnes ou plus commençant par un nombre |
| `animation/etape2_assets/Liste_assets.md` | titre `## Assets à générer` suivi du tableau : **1re** colonne `id` (minuscules, chiffres, `_`), **2e** les beats (`1, 2`), **6e** la référence (`c10 · t009000`) |
| `animation/etape2_assets/Liste_assets.md` | un titre `### Beat N · …` par beat ; le résumé de la scène sur une ligne `**Cadrage** : …` |
| `animation/etape2_assets/pieces.json` | par asset : `animation.mouvements[]` avec `declencheur` et `description` |
| `animation/etape2_assets/elements_code.json` | par élément : `mouvements[]` avec `declencheur` et `description` |
| (les deux JSON) | `declencheur` = `beat N, « mot » (7,3 s)` ; transition : `beat 2 → 3, 10,0 s` |
| `animation/etape2_assets/assets.json` et `generes/` | présence des fichiers ; une image s'appelle exactement comme son `id` |
| `animation/etape3_animation/index_assets.json` | `etat` = `fait` quand l'asset est détouré |
| `animation/etape3_animation/beats/beatN/index.html` | sa présence signifie « beat animé ». Garder `<base href="../../">` et les balises sous la forme exacte `<script src="…"></script>` |
| `animation/etape3_animation/beats/beatN/`, `commun/` | code partagé dans `commun/` ; chemins des SVG écrits en entier entre guillemets (`'decors/x.svg'`) |
| `statut.json` (à la racine de `ideaN/`) | JSON décrit dans « Fichier de statut » ci-dessous : `etapes`, et par beat `n`, `debut`, `fin`, `etat`, `speech`, `scenario`, `gestes`, `reference`, `assets`. L'application l'utilise en priorité |

**Avant chaque push** qui touche un de ces fichiers : vérifier que les JSON se relisent et que le format ci-dessus est respecté.

---

## Fichier de statut (`ideaN/statut.json`)

Un petit fichier que l'application lit pour afficher l'avancement, au lieu de le deviner dans les autres fichiers. L'agent le tient à jour.

```json
{
 "etapes": { "speech": "fait", "assets": "fait", "images": "fait", "detourage": "" },
 "beats": [
  { "n": 1, "debut": 0.0, "fin": 5.3, "etat": "a_valider",
    "speech": "texte du beat",
    "scenario": "ce qu'on voit à l'écran, une ou deux phrases",
    "gestes": [ { "t": 0.66, "mot": "12.1", "qui": "compteur menages", "quoi": "une ligne" } ],
    "reference": { "candidat": 10, "frame": "t000009000.webp" },
    "assets": ["decor_maison_rose", "pere_locataire"] }
 ]
}
```

- **Étapes** : `"fait"` ou `""` (vide) pour `speech`, `assets`, `images`, `detourage`.
- **`etat` d'un beat** : `a_faire`, `a_valider` (la page du beat existe, l'utilisateur ne l'a pas encore validée) ou `valide`.
- **Règle essentielle : l'agent n'écrit jamais `valide` de lui-même.** Il l'écrit seulement quand l'utilisateur dit, dans le chat, que le beat est bon. Si l'utilisateur demande une correction, le beat revient à `a_valider`.
- **Quand** : l'agent crée le fichier à la fin de l'étape 1 (tous les beats en `a_faire`), puis le met à jour **dans le même commit** que le travail qu'il décrit (beat animé : `a_valider`).
- **Format** : temps avec un point, `n` entier, un seul beat par entrée, texte du beat identique à `speech_adapte.md`. `gestes` : une ligne chacun, avec l'instant et le mot.
- **Avant chaque push** : relire le fichier, vérifier que le JSON est valide et qu'il contient **tous** les beats.

---

## Étape 1 : planifier le scénario, puis écrire le speech de l'idée

**But :** à partir d'un ou de plusieurs candidats, construire le plan du scénario de l'idée, puis écrire un speech fidèle à l'idée, dont la **durée cible est celle de l'idée d'origine, à une marge près (1.3)**, dont la structure s'inspire des candidats (pour que leurs frames puissent illustrer le texte) et dont le style suit la vidéo de référence du projet (1.6). Le speech n'est jamais écrit au hasard.

Deux temps : **A. planifier** (1.1 à 1.4), **B. écrire** (1.5 à 1.10).

### A. Planifier le scénario

#### 1.1 Décomposer l'idée

Lire `idea.json` et la découper en **points** numérotés (chaque affirmation ou étape du raisonnement). Cette liste sert de référence pour tout le reste : le speech final doit tous les contenir, dans un ordre logique, et rien qui ne serve pas l'idée.

#### 1.2 Choisir les candidats

1. Ouvrir `resultats.json` de l'idée.
2. Pour chaque candidat envisagé, lire le résumé, les mots-clés et le `texte` de `segment.json` : le candidat doit parler de la même chose que l'idée, pas seulement avoir un bon score.
3. Comparer ensuite le score, la durée (`fin - debut`) et la présence de frames (`frames: true`).
4. Écarter tout candidat qui ferait dériver le speech hors de l'idée, même s'il est bien classé.
5. Retenir **1 à N candidats guides** (ils inspirent le plan : structure, ordre) et désigner parmi eux **un candidat de référence** (il fournit le débit pour calculer le nombre de mots, voir 1.3).
6. Noter pour chaque candidat retenu : son dossier (`candidatNN`), son score, les points de l'idée qu'il illustre, son rôle (guide ou référence) et la raison du choix.

Le candidat de référence ne doit pas faire dériver le sujet. Sa durée n'a pas à être proche de la durée cible : il ne fournit que le débit (voir 1.3).

#### 1.3 Fixer la durée et le nombre de mots

1. **Durée cible** : lire le champ **`duree_speech_secondes` de `idea.json`**, exprimé **en secondes** (exemple : `"duree_speech_secondes": 45`). C'est la durée cible du speech de l'étape 1. **Si le champ est absent, la durée cible est celle de l'idée d'origine** : nombre de mots du `texte` de l'idée ÷ débit de la vidéo de référence (mots de `projets/<projet>/reference/speech.json` ÷ durée de la vidéo, c'est-à-dire la `fin` de la dernière ligne), arrondie à la seconde. **La durée cible n'est pas à atteindre à la seconde près** : une marge de ± 15 % est tolérée (point 5).
2. **Candidat de référence** : on choisit, parmi les candidats retenus, celui qui parle le mieux du même sujet que l'idée, quelle que soit sa durée. Il fournit seulement le débit.
3. **Débit** : nombre de mots du `texte` du candidat de référence ÷ sa durée, en mots par seconde.
4. **Mots visés, plafond et plancher** : mots visés = durée cible × débit. Le **plafond** est de 115 % des mots visés et le **plancher** de 85 %. Le speech reste entre les deux ; il ne cherche pas à tomber pile sur les mots visés.
5. **Durée du speech** : mots obtenus ÷ débit. Elle doit être comprise entre 85 % et 115 % de la durée cible (± 15 %). Une durée qui n'est pas exactement la durée cible est normale et conforme.
6. **Frames** : relever leur nombre et leur pas en secondes pour savoir quand l'image change.

La durée remplace l'ancienne règle « 100 % à 130 % des mots du candidat ». Les autres candidats guides n'influencent pas le nombre de mots.

#### 1.4 Construire le plan du scénario

1. Pour chaque candidat guide, repérer la structure de son texte (accroche, développement, chute) et ses instants approximatifs.
2. Répartir les points de l'idée (1.1) dans cette structure : quel point à quel moment, dans quel ordre. L'ordre logique de l'idée prime sur l'ordre des candidats.
3. Répartir le budget de mots (plafond de 1.3) entre les parties du plan, au prorata de leur importance dans l'idée.
4. Repérer les points trop minces : ce sont eux qui demandent des recherches (1.5).

Résultat : un plan court (parties, points couverts, mots alloués, candidat qui inspire chaque partie).

### B. Écrire le speech

#### 1.5 Recherche complémentaire (quand l'idée ne suffit pas)

À faire seulement si un point de l'idée est trop mince pour être traité dans la durée visée, ou manque d'explications, d'exemples ou de chiffres. Ce n'est pas systématique.

1. **Cibler par point** : pour chaque point faible (1.4), noter ce qui manque, puis faire quelques recherches ciblées sur le web (2 à 3 par point), pas une recherche encyclopédique.
2. **Sources fiables** : publications scientifiques ou institutionnelles, sites officiels, presse sérieuse. Noter pour chaque information le titre, le site et la date.
3. **Recouper** : toute donnée clé (chiffre, date, nom, fait précis) doit être confirmée par au moins deux sources.
4. **Respecter le degré de certitude** : une hypothèse ou un sujet débattu est présenté comme tel (« des physiciens suggèrent… »), pas comme un fait établi.
5. **Servir les images** : à valeur égale, préférer les informations que les frames des candidats peuvent illustrer.
6. **Reformuler** : aucune phrase recopiée d'une source. Pas de citation, sauf une courte phrase si le mot exact est indispensable.
7. **Garder le plus fort** : la durée est limitée (1.3). On retient les chiffres et les faits les plus marquants, on écarte le reste.
8. **Trancher soi-même** : si les recherches contredisent l'idée ou la nuancent, l'agent ne s'arrête pas pour demander. Il garde l'angle de l'idée, écrit ce qui est exact, et n'affirme jamais quelque chose de faux. Il note sa décision en une ligne dans « Décisions prises ».

Résultat : une courte liste de faits retenus, chacun rattaché à un point de l'idée et accompagné de sa source.

#### 1.6 Relever le style de la vidéo de référence

Lire les sous-titres de la vidéo de référence du projet (`projets/<projet>/reference/speech.json`), surtout les passages proches de l'idée, et relever ses procédés : type d'ouverture, longueur des phrases, contractions, usage de chiffres, métaphores, chute. Le style est celui de cette vidéo, le même pour toutes les idées du projet : les candidats guides, qui viennent de chaînes différentes, ne donnent ni le ton ni les phrases (principe 4).

#### 1.7 Écrire le speech

1. Suivre le plan (1.4), partie par partie.
2. Respecter le plafond de mots (1.3), la structure prévue et le style relevé (1.6).
3. S'appuyer sur les faits retenus en 1.5 pour développer les points minces.
4. Soigner les transitions pour que le texte se lise d'un seul tenant.
5. La langue est celle de `idea.json`.
6. **Réécrire, ne pas recopier.** Chaque phrase du speech est reformulée : on garde le sens, les chiffres, les noms propres et les lieux exacts, on change les mots, la construction et le rythme pour suivre le style de la vidéo de référence (1.6). Une phrase de l'idée recopiée mot pour mot est une erreur, même si le reste du speech est reformulé.
7. **Atteindre la longueur en reformulant, pas en ajoutant.** Le plancher et le plafond de mots (1.3) se respectent en choisissant la formulation (tournure plus développée ou plus ramassée, connecteurs, verbes plus imagés), sur les **mêmes points** que l'idée. Il est interdit d'atteindre le plancher en laissant la phrase de l'idée intacte et en lui collant devant ou derrière une accroche, une chute ou une phrase de plus. Un fait nouveau n'entre que par la recherche (1.5), avec sa source. Une idée courte donne un speech court : la longueur reste proche de celle de l'idée, dans la marge de 1.3.
8. **Choisir seul la bonne formulation, sans proposer de variantes.** L'agent peut rédiger plusieurs versions pour lui-même, mais il n'en livre **qu'une** : il juge lui-même et garde celle qui (a) garde tous les points et le sens de l'idée, (b) tombe dans la fenêtre de mots de 1.3, (c) suit le mieux le style de la vidéo de référence (1.6), (d) se découpe le mieux en beats et s'illustre le mieux avec les frames du candidat. Il ne présente jamais « version A / B / C » à l'utilisateur, ne demande jamais « laquelle préfères-tu ? » et n'attend aucune validation avant de passer à la suite. Son choix et sa raison tiennent en une ligne dans « Décisions prises ». L'utilisateur corrige après coup s'il le souhaite (principe 7).

#### 1.8 Découper en beats

Découper le speech en beats (une idée courte par beat). Chaque beat reçoit une fenêtre de temps calculée avec le débit du candidat de référence, indique le point de l'idée qu'il couvre et le candidat dont les frames l'illustrent le mieux.

#### 1.9 Produire les fichiers de sortie

Le travail de l'étape 1 est rangé dans un dossier à part, à côté de `scenario_candidats/` qu'on ne modifie jamais :

```
ideaN/
  scenario_candidats/        (inchangé)
  animation/
    etape1_speech/
      speech_adapte.md       speech, beats, décisions
      plan_scenario.md       plans choisis (référence + guides), candidats rejetés, plan du speech
      recherches.md          faits retenus et sources
```

`plan_scenario.md` mentionne obligatoirement les plans (candidats) choisis avec leur rôle (référence ou guide), les candidats non retenus avec la raison, la structure du candidat de référence et la répartition des mots par partie. Les étapes suivantes iront dans `animation/etape2_…`, etc.

`speech_adapte.md` a ce contenu :

```
# Idée N : speech adapté

Idée d'origine : « … »
Durée cible : XX s (champ `duree_speech_secondes` de idea.json ; durée de l'idée d'origine si absent ; marge ± 15 %) | Candidat de référence : candidatNN (score 0.xxx, vidéo « … », debut–fin, débit X.XX mots/s)
Mots maximum : NNN (115 %) | Mots minimum : NNN (85 %) | Mots obtenus : NNN | Durée du speech : XX s

## Points de l'idée
1. …
2. …

## Plan du scénario
| Partie | Points couverts | Mots alloués | Mots écrits | Candidat qui inspire |
|--------|-----------------|--------------|-------------|----------------------|
| P1     | 1               | …            | …           | 01                   |

## Beats
| # | Début (s) | Fin (s) | Candidat (frames) | Point de l'idée | Texte |
|---|-----------|---------|-------------------|-----------------|-------|
| 1 | 0.0       | 6.5     | 01                | 1               | …     |

## Décisions prises
(une ligne par choix important : candidat écarté, point nuancé ou adapté après recherche…)

## Informations ajoutées et sources
| Point de l'idée | Information ajoutée | Source (titre, site, date) |
|-----------------|---------------------|----------------------------|
| 2               | …                   | …                          |

## Speech complet
(le texte d'un seul bloc, prêt à être lu)
```

#### 1.10 Vérifications avant de passer à l'étape 2

- [ ] Une seule version du speech est livrée, choisie par l'agent (1.7, point 8) : ni variantes A/B/C, ni question à l'utilisateur sur la formulation.
- [ ] Tous les points de l'idée sont présents et le sens n'a pas changé.
- [ ] **Aucune phrase de l'idée n'est recopiée mot pour mot** : le speech est une réécriture dans le style de la vidéo de référence (1.7, points 6 et 7), sans phrase d'accroche ou de chute collée au texte de l'idée pour atteindre le plancher.
- [ ] Le plan du scénario existe et le speech le suit.
- [ ] Le nombre de mots est entre le plancher et le plafond (durée cible × débit, de 85 % à 115 %) et la durée du speech est à ± 15 % de la durée cible (durée de l'idée d'origine si le champ est absent).
- [ ] Chaque information ajoutée vient de la recherche (1.5), sert un point de l'idée et figure dans « Informations ajoutées et sources ».
- [ ] Aucune information ajoutée ne change l'angle de l'idée, le degré de certitude des sources est respecté, et rien de faux n'est affirmé.
- [ ] Les candidats retenus parlent bien du même sujet que l'idée.
- [ ] Les beats se suivent sans trou ni chevauchement, et le dernier se termine à la durée du speech.
- [ ] Aucune phrase n'est recopiée à l'identique du speech d'un candidat.

---

## Étape 2 : lister les assets et écrire leurs prompts

**But :** à partir du speech et des frames des candidats, obtenir la liste des images à générer (les assets), chacune avec son image de référence, son fond (ou l'absence de fond) et son **prompt complet**. Tout ce qui doit bouger est généré **en pièces détachées**, pour que l'animation en code soit fluide. Aucune validation humaine : l'agent fait tout et livre les fichiers, après **deux passes de vérification complètes** notées dans un registre (2.10).

**Principes**
- **Les assets sont des images fixes.** Il n'y a ni GIF ni vidéo. Le mouvement est fait en code à l'étape suivante, en déplaçant et en faisant pivoter des pièces.
- **Ce qui bouge est généré en pièces détachées**, dans une seule image par élément (un personnage, une porte, un ventilateur, une balance…). On ne génère ni planches de poses ni élément entier à plusieurs poses : la pose se calcule en code.
- **Rien d'inventé.** Un asset existe seulement si un beat du speech en a besoin et s'il correspond à un élément visible dans les frames d'un candidat retenu. On n'emprunte rien à un candidat non retenu.
- **Deux passes de vérification.** Une fois les fichiers produits, l'agent les vérifie en entier deux fois de suite (contenu, puis simulation et technique) et note à chaque passe ce qu'il a mis à jour. Les agents oublient des détails : une seule relecture ne suffit pas. L'étape 3 ne commence que si les trois passes sont faites.
- **Deux push, pas plus.** Un commit et un push sur `main` après les fichiers de 2.8, puis un seul après les deux passes de vérification (pas un par passe). L'agent ne pousse pas plus souvent, pour ne pas perdre de temps ; si le travail s'interrompt, il reprend depuis le dernier push.
- **Mêmes références.** Les images de référence viennent uniquement des frames des candidats listés dans `plan_scenario.md`.

Entrées : `speech_adapte.md` (beats), `plan_scenario.md` (candidats retenus), et pour chaque candidat retenu `segment.json` et `frames.axz`.

### 2.1 Regarder les frames

Pour chaque candidat retenu : extraire `frames.axz` (zip de WebP, `tNNNNNNNNN.webp` = instant en millisecondes), faire une planche-contact pour situer les passages, puis ouvrir en pleine taille **seulement 1 à 2 frames par beat** (instant du beat dans le candidat), et seulement si le candidat montre vraiment un élément à reprendre. Quand aucun candidat ne montre le sujet (cas fréquent : le candidat ne sert alors qu'au style), la planche-contact suffit pour le style et on ouvre au plus 1 frame par candidat. Une frame qu'on n'a pas regardée ne peut pas être citée. **Les couleurs (hex) se mesurent sur 1 ou 2 frames clés par candidat**, pas sur toutes.

**En regardant les frames, relever aussi les éléments graphiques** (compteurs, chiffres animés, barres, courbes, flèches, jauges, cadres, bandeaux, formes, icônes simples, transitions visibles). Ils ne sont pas des assets, mais ils servent de **références de style** pour les infographies faites en code (2.2 bis). On ne part jamais de zéro : un graphique du speech est dessiné en s'inspirant d'un élément réellement vu dans les frames d'un candidat retenu.

### 2.2 Décider ce qui est un asset

Pour chaque élément visible dans les frames d'un beat :
- **Est un asset** : un décor, un personnage, un objet ou une icône qui doit exister comme fichier image.
- **N'est jamais un asset** (fait en code ou au montage) : les textes et chiffres, les cartons et badges, le logo de la chaîne du projet (celui qui est fourni, jamais celui des frames de référence), les bandeaux de narrateur, et tout ce qui est géométrique ou graphique (barres, courbes, flèches, jauges, compteurs, traits, formes simples).

Ces éléments en code sont quand même notés dans une section « Éléments faits en code » de `Liste_assets.md`, sans prompt, pour que l'étape suivante sache les dessiner.

### 2.2 bis Fiche de chaque élément fait en code

Chaque élément fait en code (compteur, barre, jauge, courbe, flèche, icône, cadre…) reçoit une fiche **courte** : une ligne du tableau ci-dessous, avec les hex mesurés et l'animation en une phrase, sans description longue. L'étape suivante dessine l'élément d'après cette fiche, sans deviner.

1. **Chercher une référence de style, dans cet ordre, et s'arrêter au premier niveau qui en donne une.** L'agent ne décide lui-même qu'en dernier.
   - **Niveau 1 : les candidats retenus** de l'idée (ceux de `plan_scenario.md`). Prendre l'élément graphique le plus proche de l'élément voulu (un compteur pour un compteur, des barres pour des barres).
   - **Niveau 2 : les autres candidats de la même idée** (`scenario_candidats/`, non retenus). Ouvrir leur planche-contact et leurs frames. Ils ne fournissent ici que du **style graphique**, jamais d'assets ni de contenu.
   - **Niveau 3 : les candidats des autres idées de la même recherche** (même chaîne, donc même univers visuel). Même usage : style graphique seulement.
   - **Niveau 4 : décision de l'agent**, seulement si les niveaux 1 à 3 ne montrent aucun élément graphique utilisable. L'agent définit alors un style sobre, **dérivé de ce qui existe déjà** : la palette hex et les aplats des frames des candidats retenus et des assets générés, sans ombre, formes simples. Il écrit dans la fiche « style décidé par l'agent, aucune référence trouvée » et indique **quels niveaux il a cherchés**.
   La frame choisie est copiée dans `references_code/`, avec son niveau noté dans la fiche.
2. **Décrire ce qui est repris** de cette référence : palette (hex mesurée sur la frame), forme (barre pleine ou contour, coins droits ou arrondis), épaisseur des traits, police ou allure des chiffres, position à l'écran, ombre ou non, façon d'apparaître et de bouger.
3. **Choisir le type** adapté à la donnée : compteur pour un total, jauge ou barre pour une part, barres côte à côte pour comparer deux valeurs, courbe pour une évolution, icônes répétées pour une proportion (« un sur treize »). Le type doit pouvoir se lire en quelques secondes.
4. **Donner les données exactes** de `speech_adapte.md` (chiffres, unités, étiquettes), **sans en ajouter** : un chiffre qui est dans `recherches.md` mais pas dans le speech n'est pas affiché. Les textes affichés (titres, étiquettes) sont écrits en toutes lettres dans la fiche. Quand le speech dit un mot (« nearly half »), l'écran affiche ce mot ; le dessin (la part d'un donut) peut suivre le chiffre exact de `recherches.md`, mais le chiffre exact n'est pas écrit.
7. **Les transitions entre beats** (volet, glissement, fondu) vues dans les frames sont aussi des éléments en code, avec leur fiche (frame de référence, durée).
5. **Dire l'animation** : ce qui entre, comment (compte, grandit, se dessine), à quel beat, pour quelle durée.
6. **Ne pas reprendre** le logo, les badges, les textes et les chiffres de la frame de référence : seul le style est repris.

Les fiches sont écrites dans `Liste_assets.md`, section « Éléments faits en code », au format :

```
| élément | beat | type | données | référence de style (niveau · candidat · frame) | style repris (hex, forme, trait, police) | animation | emplacement |
```

### 2.3 Prévoir les mouvements de chaque asset

À partir des beats, noter pour chaque asset les mouvements qu'il doit faire (marcher, lever le bras, hocher la tête, ouvrir une porte, tourner, se balancer…). Trois cas :
- **Il ne bouge pas par lui-même** (il peut être déplacé, zoomé ou apparaître en code) : une image unique.
- **Il bouge d'un seul bloc** (glisse, tourne, grossit) : une image unique.
- **Il a des parties qui bougent les unes par rapport aux autres** : il est décomposé en **pièces détachées** (2.4).

### 2.4 Décomposer en pièces détachées

Pour un asset à parties mobiles :
1. **Découper selon les mouvements voulus, pas plus.** Mais un mouvement qui **plie** un membre (croiser les bras, se prendre la tête, taper au clavier, se gratter) exige **deux segments** (le bras, de l'épaule au coude, et l'avant-bras, du coude au bout des doigts) : un bras en un seul bloc ne sait que pivoter droit. **Un bras = 2 pièces, jamais 3** : la main fait partie de l'avant-bras, elle n'est pas une pièce à part (sauf si un beat anime vraiment les doigts ou le poignet). Même règle pour la jambe : cuisse + jambe basse avec le pied, et seulement si elle est animée. **On ne découpe une pièce que si elle sera utilisée par un mouvement des beats** : un personnage qui ne fait que lever le bras n'a pas besoin de jambes en deux segments, et un personnage immobile reste entier. Exemple complet (le maximum, jamais le minimum) : tête, torse, bras en deux segments × 2, jambes en deux segments × 2 si elles marchent. Ajouter des variantes (bouche ouverte, yeux fermés…) seulement si les beats les demandent.
2. **Gauche et droite = côtés gauche et droit de l'image** (pas ceux du personnage). Cette convention est écrite dans le prompt et dans `pieces.json`.
   **Pour chaque pièce, noter** : son id, sa **pièce parent** (l'avant-bras a pour parent le haut du bras) et son **articulation** (le coude, l'épaule…). Les coordonnées exactes du pivot sont mesurées à l'étape 3, après découpage.
3. **Une seule génération par asset**, qui contient toutes ses pièces. **Un personnage = un asset** : un groupe (une famille, une équipe) est découpé par personnage, une génération chacun, et les personnages qui ne bougent pas par membre (des enfants immobiles) sont regroupés entiers dans une même image. **Maximum 10 pièces par génération** : au-delà, les modèles d'image mélangent ou oublient des pièces. Elles sont **séparées les unes des autres** dans l'image, **à la même échelle**, vues dans une **pose neutre** (debout, bras écartés, pièces posées à plat), avec un **même style et un même fond**.
4. **Chaque pièce dépasse un peu sur l'articulation suivante** (le haut du bras se prolonge sous l'épaule, l'avant-bras sous le coude), pour qu'aucun trou n'apparaisse quand la pièce pivote. Les pièces restent séparées dans l'image, mais chacune porte sa partie de recouvrement.
5. **Les petits éléments qui ne bougent pas** (petits objets, icônes) sont regroupés dans une même image de 4 à 6 éléments, séparés, avec une référence par élément et un fond commun.
6. **Le torse est généré sans manches (épaule nue, emmanchure).** La manche appartient à la pièce du haut du bras, jamais au torse. Un torse qui garde un bout de manche (T-shirt dessiné avec ses manches courtes) laisse ce bout visible et immobile quand le bras pivote : la manche apparaît en double et l'épaule se décroche. Le torse s'arrête donc à l'emmanchure, sans tissu qui dépasse. Le haut du bras, avec sa manche arrondie à l'épaule, **passe devant le torse** et recouvre l'emmanchure ; il se prolonge sous elle pour qu'aucun trou n'apparaisse quand il tourne. Même principe à la hanche : le bas du torse ne porte aucune partie de la cuisse. Un vêtement qui dépasse d'une articulation est coupé sur la pièce qui reste fixe, et dessiné sur la pièce qui tourne.
7. **Forme exigée des extrémités à chaque articulation animée (test d'acceptation).** Une pièce qui plie ne peut pas se terminer par un bord droit : elle ne tourne pas, elle bascule et laisse un vide. Chaque pièce doit donc avoir :
   - **une extrémité arrondie** (demi-cercle ou bout bien convexe) du côté de l'articulation, de la **même largeur** que la pièce voisine à cet endroit ;
   - **une partie de recouvrement** qui se prolonge sous l'autre pièce : l'épaule arrondie du bras entre sous la manche et le torse, le bout arrondi de l'avant-bras entre dans le bras, au centre ;
   - **le vêtement continu autour du bras** : la manche enveloppe le haut du bras jusqu'à son bord ; l'avant-bras sort du centre de la manche, sans marche ni décalage sur les côtés ;
   - **aucun bord plat visible** à une jointure, ni au repos ni pivotée.
   Si une pièce générée ne respecte pas ces points, l'asset est refusé (principe 8). Le prompt (2.7) demande ces formes en toutes lettres ; il n'est pas laissé au hasard de la génération.
8. **Le visage est découpé en pièces animables** (principe 11). Pour chaque personnage vu de face ou de trois quarts :
   - **tête** : peau, cheveux, barbe, oreilles, cou, **sans yeux, sans sourcils, sans bouche**. La peau sous les traits est **continue** : aucun trou à l'emplacement des yeux ou de la bouche, sinon un clignement les laisse voir ;
   - **yeux** : une pièce par œil, ouverts, chacune avec un centre bien défini (le clignement la écrase vers son centre) ; si l'œil n'est pas un simple aplat (paupière, cils, reflet), une variante **œil fermé** est demandée en plus ;
   - **sourcils** : une pièce par sourcil, si le personnage doit exprimer une émotion ; s'il n'en a pas de dessinés, on n'en invente pas, l'expression passe alors par la bouche et l'inclinaison de la tête ;
   - **bouche** : une pièce neutre, plus **une variante par expression utile aux beats** (ouverte pour parler ou s'étonner, inquiète, souriante). Même largeur, même position d'ancrage que la neutre, pour qu'on puisse échanger les pièces sans décalage.
   Les traits du visage sont des **aplats nets** (pas de dégradé) pour se vectoriser proprement. Les variantes de bouche et de sourcils sont **générées dans la même image**, avec les autres pièces, à la même échelle. Un visage qui n'a pas ces pièces (yeux et bouche peints dans la tête) est **refusé** si un beat demande de l'expression, comme tout asset défectueux (principe 8), sauf si les traits sont déjà des aplats séparés et que la peau sous eux est continue : le détourage peut alors les isoler tels quels sans rien redessiner (`python3 outils/isoler_traits.py ideaN <asset> "oeil_g=N;oeil_d=N;bouche=N"` : les traits deviennent des pièces séparées, les trous qu'ils laissaient dans la peau ou la barbe sont refermés, puis on relance `detourer.py` et `generer_donnees.py`). Les variantes d'expression (bouche inquiète, ouverte, sourcils) restent à générer. Cette règle vaut pour TOUS les personnages visibles, enfants et figurants compris : pour un personnage en un seul bloc, passer le nom du bloc en 4e argument (`isoler_traits.py ideaN enfants_locataires "oeil_g=N;oeil_d=N;bouche=N" garcon`). Le clignement est régulier : un seul par période (environ 3 s), pas de double clignement, avec une période et une phase propres à chaque personnage pour qu'ils ne clignent jamais ensemble.

9. **Sens et proportions dans le prompt (personnage avec accessoires, planche).** Un prompt qui laisse le modèle choisir produit des pièces incompatibles. Il dit : **le sens** (« le personnage regarde à droite : tête de trois quarts vers la droite, cuisses et chaussures vers la droite ; l'ordinateur est dessiné pour un utilisateur assis à sa gauche, clavier à gauche, écran à droite ; le dossier de la chaise est à gauche »), **la forme des membres** (« chaque bras est droit, jamais plié, en deux pièces : le haut du bras s'arrête au coude par un bout entièrement arrondi, l'avant-bras avec la main commence au coude par un haut arrondi de même largeur ; aucun bord droit à une articulation ») et **les proportions** (« la hauteur d'assise de la chaise égale la longueur des jambes du genou à la semelle ; le dessus du bureau fait environ 1,3 fois la hauteur d'assise »). Ne pas copier la pose de la référence si elle plie un membre animé : demander la pose neutre, bras droits. Un montage ne règle ni un sens contraire (retourner une pièce reste un contournement) ni des tailles incompatibles.

### 2.5 Une ligne par asset

Un asset qui revient d'un beat à l'autre n'est listé qu'une fois, avec la même forme partout. Chaque ligne contient :
- **id** : nom court, lettres, chiffres, `_`, `.` et `-` seulement (c'est aussi le nom du fichier généré) ;
- **beats** : les numéros de beats où il apparaît ;
- **remplace** : l'élément de la frame de référence qu'il remplace ;
- **nature** : *structurel conservé* (même rôle, même place, même taille) ou *thématique remplacé* (nouveau contenu du sujet, même forme visuelle) ;
- **mouvements** : ceux prévus en 2.3, et la liste des **pièces** si l'asset est décomposé (id, parent, articulation) ;
- **image de référence** : le candidat et la frame choisie (nom du fichier) ;
- **zone utile** et **à ne pas reprendre** (logo, badge, texte) ;
- **détourage** : oui ou non, et le **fond** (2.6).
- **commun** (facultatif, ajouté par la passe globale de 2.11 bis dans la tâche de `assets.json`, jamais dans le tableau de `Liste_assets.md`) : voir 2.11 bis.

### 2.5 bis Mise en place par beat

Pour chaque beat, `Liste_assets.md` note **où et quand** chaque asset et chaque élément en code apparaît, pour que l'étape 3 n'ait rien à deviner :
- **instant d'apparition**, en secondes : début du beat + rang du mot-clé × durée par mot (durée du beat divisée par son nombre de mots) ;
- **position** (x et y en % de l'écran, à ±5 %), **taille** (hauteur en % de l'écran) et **couche** (derrière ou devant), **mesurées sur la frame de référence** du même beat, pas devinées ;
- **cadrage** : si l'écran est partagé en panneaux plus étroits que l'image (deux panneaux côte à côte), dire quelle partie de l'image reste visible, et placer les assets dans cette partie ;
- **objet parent** : un avis posé sur une porte suit la rotation du battant ;
- **éléments à séparer après génération** (deux objets dans une même image, plusieurs personnages entiers) : listés pour l'étape 3 ;
- aucun élément n'en cache un autre sans que ce soit voulu (un compteur ne cache pas un visage).

### 2.5 ter Animation de chaque asset (obligatoire)

**Chaque asset a une consigne d'animation écrite, sans exception.** Sans elle, l'étape 3 oublie ou invente le mouvement. Il n'existe pas d'asset « fixe » : un décor, un objet, un personnage qui ne fait rien pendant le beat reçoivent quand même un mouvement de vie, écrit.

Elle est écrite dans `pieces.json`, dans un bloc `animation` par asset généré, et dans `elements_code.json` pour **chaque élément fait en code** (compteurs, étiquettes, flèches, cercles, donuts, textes sur objets, formes) **et chaque transition**, avec la même structure. Chaque entrée de `elements_code.json` porte aussi un champ `reference_style` (fichier de `references_code/`, niveau, à reprendre, à ne pas reprendre) : la frame que l'étape 3 doit regarder avant de dessiner l'élément. Un élément en code sans bloc d'animation ni référence de style est une erreur, comme un asset sans bloc :
- **`entree`** : comment il arrive (présent dès la première image, glisse, tombe, fondu, après quelle transition).
- **`vie`** : le mouvement **continu** tant qu'il est à l'écran (respiration, balancement, pulsation, oscillation et poussée de caméra, défilement derrière un autre élément). Jamais « immobile ».
- **`mouvements`** : un par geste voulu par le speech, avec `id`, les `pieces` concernées (ids de `pieces.json`), le `declencheur` (beat et mot-clé du speech, avec l'instant de 2.5 bis) et la `description` exacte du geste : quelle pièce, autour de quelle articulation, vers où (gauche et droite = côtés de l'image), de combien (angle ou fraction de l'écran), ce qui bouge avec elle (la tête suit, l'objet attaché suit), ce qui se passe après (tenu, retour à la pose neutre, rebond).
- **`sortie`** : comment il disparaît ou ce qui le recouvre.

**Les durées ne sont pas écrites.** L'animateur (étape 3) les calcule à partir des instants du speech. L'agent décrit le geste, pas sa durée.

Règles :
1. Un mouvement qui plie un membre est décrit avec ses deux segments (2.4).
2. Un décor ou un groupe qui zoome zoome **en bloc** avec ce qui est posé dessus, jamais seul ; les éléments en code ne zooment pas.
3. Un objet attaché à une pièce mobile le dit (« l'avis suit le battant »).
4. Un asset qui apparaît dans plusieurs beats a une consigne par beat.
5. Le geste correspond au sens du mot du speech (un « record » ne se mime pas en souriant).
6. Un élément en code est animé aussi : arrivée (glisse, se dessine, compte, apparaît lettre par lettre), vie continue (flottaison, pulsation), changement de valeur au mot du speech, sortie. Il est décrit par ce qui bouge (le nombre défile de 0 à X, la part se dessine dans le sens des aiguilles d'une montre depuis le haut), jamais par « il apparaît » seul. Un texte posé sur un objet est attaché à lui (parent).
7. Quand le mouvement est visible dans les frames des candidats, l'amplitude est mesurée dessus ; sinon une valeur de départ est écrite et notée « à ajuster à l'étape 3 » dans `Liste_assets.md`.

### 2.6 Choisir l'image de référence et le fond

- **Référence** : parmi les frames du candidat concerné, celle où l'élément est le plus entier, le plus net et le moins caché. Si aucune frame ne montre l'élément, prendre la frame du même candidat la plus proche par sa nature (décor, objet, matière) comme **référence de style**. Il y a toujours une référence. **Si l'élément est coupé dans la frame** (personnage en plan serré dont on ne voit pas les jambes ni les chaussures), ajouter une **deuxième référence** : une frame du même candidat où il est en pied. Le prompt dit à quoi sert chaque référence (« la première pour le visage et les vêtements, la deuxième pour les jambes et les chaussures »), et les couleurs de ce qui n'est visible que dans la deuxième sont mesurées sur elle.
- **Le fond dépend de l'image, il est décidé pour chaque génération :**
  - **Image à détourer** (personnage ou pièces détachées, objet, icône, décor qui sera posé sur un autre fond) : un **fond uni détourable**, dont la couleur est **écrite explicitement en hexadécimal dans le prompt**. **La couleur se choisit sur des mesures, pas à l'œil** : mesurer les couleurs dominantes de la référence (médiane sur de petites zones, ou couleur la plus fréquente de chaque vêtement ou partie), les écrire en hexadécimal, puis choisir parmi vert `#00FF00`, magenta `#FF00FF` et bleu `#0000FF` celle dont la teinte est la plus éloignée de toutes les couleurs de l'asset (vert par défaut). Un violet-magenta ou un rose vif exclut le magenta ; un vert, un jaune-vert ou un turquoise très saturé exclut le vert ; un bleu vif exclut le bleu. Un bleu-teal désaturé (jean) n'exclut pas le vert. La couleur n'apparaît nulle part dans l'asset, même approchée. Une seule couleur pour toutes les pièces d'un même élément. On note en une demi-ligne pourquoi cette couleur.
  - **Image qui n'a pas besoin d'être détourée** (décor plein cadre, fond de scène, contenu d'écran rectangulaire) : **aucun fond uni**. Le prompt ne mentionne aucune couleur de fond et demande une image complète de bord à bord, et la liste note « détourage : non, fond : aucun (plein cadre) ».

### 2.7 Écrire le prompt de chaque génération

Le prompt demande à l'IA de transformer l'image de référence en l'asset voulu. Il contient, dans cet ordre :
1. **le fond** : pour une image à détourer, « fond uni #XXXXXX, aplat parfait, aucun dégradé, aucune ombre, aucun sol, chaque élément entier avec de la marge » ; pour une image qui n'est pas détourée, « image pleine de bord à bord, sans fond uni » ;
2. **ce qui est conservé** de la référence (cadrage, forme, proportions, style) et **ce qui est remplacé** (tenue, icône, contenu) ;
3. **la description de l'asset** (forme, taille, détails) ;
4. **les couleurs** en hexadécimal, **mesurées sur la frame** (jamais estimées ni recopiées d'un autre élément : un hex de mur rose n'est pas celui d'un haut rouge) ; chaque couleur nommée dans le texte a son hex ;
5. **le style** (aplats, sans ombre portée) ;
6. **la pose** : immobile, sans flou de mouvement ; pour des pièces détachées, la pose neutre de 2.4, **cohérente avec l'asset** (un personnage assis garde ses jambes en position assise, avec la chaise et le bureau en pièces séparées ; ne pas écrire « assis » et « debout » dans le même prompt) ; mains vides : ne pas reprendre les objets tenus dans la référence ;
6 bis. **le format** : « 16:9 paysage (1920x1080) » pour un décor plein cadre ; « grande image 16:9 » pour une planche de pièces ou de petits éléments ;
7. **les pièces**, quand l'asset est décomposé : la liste exacte des pièces, leur séparation (aucune pièce ne touche une autre), la même échelle, et le recouvrement aux articulations (2.4, point 4) ; **le torse est demandé sans manches ni bras, épaules nues et coupées net à l'emmanchure, la manche étant dessinée sur le haut du bras** (2.4, point 6) ; la main est dessinée au bout de l'avant-bras, pas comme pièce à part ; **le visage en pièces séparées** : tête sans yeux, sans sourcils ni bouche (peau continue dessous), yeux, sourcils, et la bouche neutre plus ses variantes (2.4, point 8) ; **la forme des extrémités à l'articulation, demandée en toutes lettres** : extrémité arrondie (demi-cercle), même largeur que la pièce voisine, partie de recouvrement qui se prolonge sous l'autre pièce, manche continue autour du bras, « jamais coupée à plat, aucun bord droit à l'articulation » (2.4, point 7) ;
8. **les interdits** : ne pas reprendre le logo de la chaîne, les badges, les bandeaux ni le texte de la référence ; aucun logo réel ; aucune ressemblance avec une personne réelle ; **aucun texte, lettre ni chiffre dans l'image** (les modèles d'image les orthographient mal) : les panneaux, documents et étiquettes sont dessinés **vides** (panneau blanc, bande unie, lignes grises) et leur texte est ajouté en code, noté dans les fiches de 2.2 bis. Les objets qui doivent être reconnus sans texte (un avis d'expulsion, une fiche de paie) se distinguent par la forme et la couleur (bande rouge ou bleue, sceau, pièce).

### 2.8 Produire les fichiers de sortie

Dans `ideaN/animation/etape2_assets/` :

```
etape2_assets/
  assets.json          les images à générer (id, prompt, références) : source des requêtes de 2.12
  Liste_assets.md      la liste en tableau lisible, un récapitulatif par beat (décor, assets, éléments en code), la mise en place par beat (2.5 bis), les fiches des éléments en code, les décisions
  pieces.json          pour **chaque** asset : pièces, parents, articulations et bloc `animation` (2.5 ter)
  elements_code.json   pour **chaque** élément en code et chaque transition : bloc `animation` (2.5 ter)
  references/          les frames de référence choisies, copiées (png, jpg ou webp)
  references_code/    les frames qui servent de référence de style pour les éléments faits en code
  registre_verification.json   le registre des deux passes de vérification (2.10), créé avec les deux passes à false
```

`assets.json` est un seul objet JSON valide :

```json
{
  "type": "imgen",
  "projet": "Idée N : assets",
  "dossier": "ideaN/animation/etape2_assets/generes",
  "taches": [
    {
      "id": "<id de l'asset>",
      "titre": "<nom lisible>",
      "prompt": "<prompt complet de 2.7>",
      "references": ["ideaN/animation/etape2_assets/references/<fichier>"],
      "depend_de": [],
      "desactive": false
    }
  ]
}
```

`pieces.json` donne, pour **chaque asset** (un décor ou un objet entier compte comme une seule pièce), la liste des pièces et sa consigne d'animation :

```json
{
  "<id de l'asset>": {
    "fond": "#00FF00",
    "pieces": [
      {"id": "torse", "parent": null, "articulation": null},
      {"id": "bras_droit_haut", "parent": "torse", "articulation": "épaule droite"},
      {"id": "bras_droit_bas", "parent": "bras_droit_haut", "articulation": "coude droit"}
    ],
    "animation": {
      "entree": "présent dès la première image",
      "vie": "respiration en continu : torse +1 %, tête qui suit",
      "mouvements": [
        {"id": "leve_le_bras", "pieces": ["bras_droit_haut", "bras_droit_bas"], "declencheur": "beat 2, « record » (9,67 s)", "description": "le bras monte autour de l'épaule d'environ 80° vers l'extérieur de l'image, l'avant-bras se déplie, tenu puis retombée avec rebond"}
      ],
      "sortie": "s'efface avec le reste du beat"
    }
  }
}
```

`elements_code.json` donne, pour **chaque élément fait en code et chaque transition** (même liste que les fiches de `Liste_assets.md`), la référence de style et la consigne d'animation. C'est un objet JSON valide, une clé par élément (`_convention` en tête) :

```json
{
  "compteur_menages": {
    "reference_style": {
      "fichier": "references_code/rc_n1_c05_t000988000_pilules_prix.webp",
      "niveau": "N1",
      "a_reprendre": "carte blanche à coins arrondis, grand chiffre sombre en gras",
      "a_ne_pas_reprendre": "le logo de la chaîne et tout texte ou donnée de la frame"
    },
    "entree": "comment l'élément arrive, avec le mot du speech",
    "vie": "mouvement continu tant qu'il est à l'écran",
    "mouvements": [
      { "id": "...", "declencheur": "beat, « mot » (instant)", "description": "ce qui bouge, comment, dans quel sens" }
    ],
    "sortie": "comment il disparaît"
  }
}
```

Le fichier est produit pendant l'étape 2, au même moment que `pieces.json`, et vérifié dans les deux passes. Il n'y a aucune durée dans ses blocs.

Une tâche d'`assets.json` = une génération (un asset avec toutes ses pièces, ou une image de petits éléments). Chaque tâche a au moins une référence. Les images générées prennent le nom de l'`id`. Les chemins sont relatifs au dépôt et le restent ; dans les requêtes de 2.12 ils sont écrits au format `github:officecenter632-maker/WorkspaceAnim/<chemin>@main`.

### 2.9 Checklist de vérification

Cette checklist est déroulée **en entier à chaque passe** de 2.10 (deux fois), pas une seule fois. Une case n'est cochée que si l'agent a rouvert les fichiers et les frames pour la vérifier.

- [ ] Toutes les frames citées ont été regardées.
- [ ] Chaque asset renvoie à au moins un beat et à un élément d'une frame d'un candidat retenu.
- [ ] Chaque objet, personnage ou décor visible dans les beats est dans la liste, dans une image de petits éléments ou dans « Éléments faits en code ».
- [ ] Aucun asset n'est un texte, un badge, un logo ou une forme géométrique.
- [ ] Aucun GIF ni animation n'est demandé dans les prompts : images fixes uniquement.
- [ ] Chaque asset à parties mobiles est décomposé en pièces, avec parent et articulation pour chaque pièce, et seulement les pièces utiles aux mouvements des beats.
- [ ] Les prompts de pièces demandent des pièces séparées, à la même échelle, avec recouvrement aux articulations.
- [ ] **Bras = 2 pièces** (bras + avant-bras avec la main), jamais 3 ; aucune pièce n'est découpée si aucun beat ne l'anime.
- [ ] **Le torse est demandé sans manches** (emmanchure nue) et la manche est sur le haut du bras (2.4, point 6).
- [ ] **Les prompts imposent des extrémités arrondies avec recouvrement à chaque articulation animée**, « jamais coupées à plat » (2.4, point 7).
- [ ] **La caméra oscille dans tous les plans**, sans arrêt ni saut entre deux beats (principe 12, 3.3 ter), et aucun bord de l'image n'apparaît aux extrêmes.
- [ ] **TOUS les personnages ont un visage en pièces, enfants et secondaires compris** (un personnage d'un seul bloc a quand même ses yeux et sa bouche isolés : `isoler_traits.py` avec le nom du bloc) (tête sans traits, yeux, sourcils si besoin, bouche neutre et variantes) et `pieces.json` décrit pour lui clignement, bouche et expression de chaque beat (2.4, point 8).
- [ ] Chaque génération a un « détourage » oui ou non. S'il est oui, le prompt donne une couleur de fond en hexadécimal, identique pour toutes les pièces d'un élément, qui n'apparaît pas dans l'asset. S'il est non, le prompt ne mentionne aucune couleur de fond.
- [ ] Le JSON est valide, les `id` sont uniques et valides, chaque tâche a au moins une référence existante.
- [ ] Chaque prompt contient les interdits (logo, badges, bandeaux, texte).
- [ ] **Récapitulatif par beat** : chaque beat a un décor (ou un fond uni noté), ses assets, ses éléments en code et ses données. Aucun beat sans fond ; aucun asset ou élément absent du récapitulatif.
- [ ] **Chaque donnée affichée est dans `speech_adapte.md`** (pas seulement dans `recherches.md`).
- [ ] Aucun prompt ne contient de texte à écrire dans l'image ; les textes sont dans les fiches.
- [ ] Les hex des prompts sont mesurés sur la frame ; la couleur de fond est choisie sur ces mesures (2.6).
- [ ] Aucune contradiction dans un prompt (assis/debout, entier/partiel, avec/sans fond) ; au plus 10 pièces par génération ; les mouvements qui plient un membre ont deux segments.
- [ ] Les références identiques (même frame pour plusieurs assets) sont voulues ; une génération n'a pas deux fois la même référence.
- [ ] **Mise en place** : chaque beat a, pour chaque asset et chaque élément en code, un instant, une position, une taille, une couche (2.5 bis) ; les parents, les panneaux et les éléments à séparer sont notés.
- [ ] Un asset coupé dans sa frame de référence a une deuxième référence en pied.
- [ ] Gauche et droite sont définis (côtés de l'image) dans les prompts et dans `pieces.json`.
- [ ] Les transitions entre beats ont une fiche.
- [ ] **Les instants** de la mise en place sont recalculés par script et concordent avec le speech.
- [ ] **Aucun recouvrement involontaire** : chaque élément en code est placé hors des visages et des pieds ; décor et personnages viennent du même plan de caméra.
- [ ] **Taille minimale d'un texte** : 2,5 % de la hauteur de l'écran.
- [ ] Un asset réutilisé dans un autre beat est noté (réutilisation, aucune génération de plus).
- [ ] **Animation (2.5 ter)** : chaque asset a un bloc `animation` dans `pieces.json` avec `entree`, `vie`, `mouvements` et `sortie` ; aucun asset « fixe » ; chaque geste du speech a sa description exacte (pièce, articulation, sens, amplitude, déclencheur) ; aucune durée écrite.
- [ ] Chaque élément fait en code a une fiche complète (type, données, référence de style, style repris, animation, emplacement).
- [ ] **`elements_code.json` (2.5 ter)** : chaque élément en code et chaque transition de `Liste_assets.md` y a une entrée avec `reference_style` (le fichier existe dans `references_code/`), `entree`, `vie`, `mouvements` et `sortie` ; aucune durée, aucun « fixe », aucun « ou » (choix tranché).
- [ ] Chaque référence de style est une frame réellement regardée, copiée dans `references_code/`, avec son niveau (1 à 3). Un style décidé par l'agent (niveau 4) n'est accepté que si les niveaux 1 à 3 ont été cherchés et sont cités dans la fiche.
- [ ] Les couleurs et formes des fiches viennent des frames, pas d'une invention ; les chiffres viennent du speech.
- [ ] Le style des éléments en code est cohérent avec celui des assets générés (mêmes aplats, mêmes couleurs).

### 2.10 Deux passes de vérification et registre

Une fois les fichiers de 2.8 produits, l'agent **ne passe pas à l'étape 3**. Il fait **deux passes de vérification complètes, l'une après l'autre**, et note chacune dans `registre_verification.json`. La première passe trouve des oublis ; la deuxième trouve ce que la première a manqué et confirme que les fichiers sont cohérents et prêts.

**Règles communes aux deux passes**
- **Complète.** Chaque passe déroule toute la checklist 2.9 sur tous les fichiers, relit `speech_adapte.md` beat par beat et ne rouvre les frames de référence que pour lever un doute précis (une référence ou une couleur citée). Une passe faite de mémoire ne compte pas.
- **Chaque passe a son angle**, en plus de la checklist :
  - **Passe 1, contenu** : le listing face au speech et aux frames. Chaque beat, chaque élément visible, chaque asset et élément en code, chaque donnée, chaque référence, chaque couleur mesurée. **Et l'animation et les références de style, un par un** : pour chaque asset de `pieces.json` et chaque élément en code et chaque transition de `elements_code.json`, (a) le bloc `entree`, `vie`, `mouvements`, `sortie` existe et chaque champ est rempli ; (b) chaque geste correspond au sens du mot du speech et a son déclencheur exact (beat, mot-clé, instant de `Liste_assets.md`) ; (c) la description dit ce qui bouge, comment, dans quel sens et de combien, pas seulement « apparaît » ; (d) aucune durée, aucun « fixe » ni « immobile », aucun « ou » (choix non tranché) ; (e) les pièces citées existent dans `pieces.json` ; (f) la `reference_style` pointe une frame **rouverte et regardée pendant la passe**, dont le fichier existe, et ce qu'elle dit de reprendre et de ne pas reprendre est exact.
  - **Passe 2, simulation et technique** : pour chaque beat, dérouler l'animation seconde par seconde en pensée, avec l'instant de chaque mot-clé du speech. Vérifier que l'étape 3 pourra construire l'écran **sans rien deviner** : le décor ; la position, la taille et la couche de chaque asset (2.5 bis) ; les pièces de chaque mouvement ; chaque élément en code avec sa fiche et son instant d'apparition ; les textes et chiffres affichés (tous dans le speech) ; l'accord de style entre assets et éléments en code ; ce qui se recouvre à l'écran ; les objets attachés à une pièce mobile ; les éléments à séparer après génération ; les transitions entre beats. **Pour l'animation** : à l'instant de chaque mot-clé, dérouler l'arrivée, la vie continue et la sortie de chaque élément en code et de chaque asset, et vérifier que (a) un élément qui glisse ou grossit ne couvre aucun visage pendant son arrivée, pas seulement une fois posé ; (b) deux mouvements successifs d'un même personnage s'enchaînent (retour à la pose neutre ou geste suivant écrit) et ne demandent pas la même pièce au même instant ; (c) chaque élément qui apparaît a sa sortie au changement de beat ; (d) un élément attaché (texte d'avis, panneau, étiquette de source) suit bien son parent ; (e) les mouvements de vie de deux éléments voisins ne les font pas se chevaucher ; (f) le beat le plus court (beat 5) peut contenir tous ses gestes sans que l'ordre écrit soit impossible. Tout ce qui manque est ajouté. **Puis la partie technique** : JSON valides, `id` uniques, chemins existants, cohérence entre `Liste_assets.md`, `assets.json`, `pieces.json`, `elements_code.json`, `references/` et `references_code/` (chaque élément en code et chaque transition de `Liste_assets.md` a une entrée dans `elements_code.json` et inversement ; chaque asset de `assets.json` a un bloc `animation` dans `pieces.json` ; chaque `reference_style.fichier` existe ; **contrôle par script** : quatre champs présents partout ; aucune durée (« en 0,8 s », « pendant 2 s », « durée », « secondes ») ; aucun asset ou élément « fixe » ou « immobile » (« pieds fixes » décrit un point d'ancrage et reste permis) ; aucun « ou » entre deux choix ; **chaque instant cité « mot-clé (T s) » est recalculé** (début du beat + rang du mot × durée du beat ÷ nombre de mots) et doit tomber sur ce mot à 0,02 s près ; les instants de déclenchement sont permis, ce ne sont pas des durées), relecture mot à mot de chaque prompt (2.7) et des pièges de 2.11 un par un (contradictions, format, hex, couleur de fond, texte dans l'image), et tout ce que la passe 1 a noté dans `non_verifie`.

- **Chaque passe corrige tout de suite** ce qu'elle trouve, dans les fichiers, et **note chaque mise à jour dans le registre** (fichier, changement, raison). Une passe qui ne trouve rien l'écrit (« aucune mise à jour ») : ce n'est pas une raison de la bâcler.
- **Ordre strict.** La passe 2 commence seulement quand la passe 1 est à `true`. Une passe passe à `true` seulement quand toutes ses corrections sont faites et sauvegardées. Une correction faite pendant la passe 2 est revérifiée aussitôt (relire la partie modifiée et les fichiers liés) et notée.
- **Un fichier, un bloc ou une fiche ajouté après une passe n'est couvert par aucune passe.** Il est vérifié avec les mêmes contrôles (angle de la passe 1 et de la passe 2) et le registre le dit, ligne par ligne, dans `mises_a_jour` (« revérification animation : ... ») ; sinon la passe concernée repasse à `false`. Un fichier non vérifié est noté dans `non_verifie`.
- **Contrôle automatique (obligatoire, gain de temps).** La partie technique de la passe 2 (JSON valides, `id` uniques, chemins, cohérence entre fichiers, blocs d'animation complets, mots interdits, recalcul de chaque instant « mot (T s) ») est faite par `python3 outils/check_etape2.py projets/<projet>/ideaN`. L'agent ne réécrit pas ces contrôles : il lance le script, corrige chaque ERREUR, relance jusqu'à `OK` et note le résultat dans le registre. Le script ne remplace pas la relecture du contenu (passe 1), la simulation beat par beat, la relecture mot à mot des prompts ni les pièges de 2.11.
- **Un seul commit et push après les deux passes**, avec le message « Idée N : vérification passes 1 et 2 ».
- **L'étape 3 ne commence que si `passe_1` et `passe_2` sont à `true`.**

**Format de `registre_verification.json`.** Il est créé en 2.8, avec les deux passes à `false`. L'agent met `faite` à `true` à la fin de chaque passe, renseigne la date, liste les mises à jour et ce qui n'a pas pu être vérifié (par exemple le rendu des images, qui n'existent pas encore) :

```json
{
  "idee": N,
  "passe_1": {
    "faite": false,
    "angle": "contenu : listing face au speech et aux frames",
    "date": null,
    "mises_a_jour": [
      {"fichier": "assets.json", "changement": "...", "raison": "..."}
    ],
    "non_verifie": []
  },
  "passe_2": {"faite": false, "angle": "simulation beat par beat et technique", "date": null, "mises_a_jour": [], "non_verifie": []}
}
```

### 2.10 bis Décisions fermées

Quand un choix reste ouvert (réutiliser un asset dans un autre beat, type d'ouverture ou de fermeture, couleur de fond d'un détourage), Claude le tranche seul (voir principe 7), l'inscrit dans le registre sous « décisions fermées » avec sa raison, et ne pose jamais la question à l'utilisateur, ni ne la repose si elle est déjà tranchée. L'utilisateur corrige s'il n'est pas d'accord.

Idée 1 : (D1) la famille revient au beat 4 devant la porte avec les assets du beat 1, sans génération de plus ; (D2) ouverture et fermeture en coupe franche ; (D3) fond vert pour la mère malgré son jean teal #23868F, tolérance de détourage réglée à l'étape 3.

### 2.11 Pièges à anticiper (erreurs de dernière minute)

1. **Un beat sans décor** : les éléments détourés flottent dans le vide. Vérifier le décor de chaque beat.
2. **Un chiffre ou un nom qui n'est pas dans le speech** (venu de `recherches.md`) : ne pas l'afficher.
3. **Un mouvement impossible avec les pièces prévues** (croiser les bras avec des bras d'un seul bloc).
4. **Une couleur de fond trop proche d'un vêtement** (haut violet et fond magenta) : le détourage mange le vêtement.
5. **Un hex faux** (recopié d'un autre élément, estimé à l'œil) : l'image sort d'une autre couleur que celle voulue.
6. **Du texte dans l'image** (« FOR RENT », « PAYCHECK ») : orthographe fausse ; mettre le texte en code.
7. **Une pose contradictoire** (« assis » puis « pose debout bras écartés »).
8. **Un objet tenu dans la référence repris par erreur** (papiers dans les mains du père).
9. **Une référence qui montre un élément caché** (décor derrière des personnages) : le modèle doit inventer les parties masquées ; le dire dans « à vérifier ».
10. **Le logo ou les badges de la chaîne des frames** repris dans l'image ou dans le code.
11. **Une référence qui n'existe pas dans le dépôt** : les chemins de `assets.json` restent relatifs et sont convertis en références `github:...@main` dans la requête (2.12) ; un chemin faux fait échouer la génération. Les vérifier avant de pousser.
12. **Aucun format** précisé : l'image sort carrée ; toujours écrire le format.
13. **Des jambes ou des chaussures inventées** parce que la frame de référence est en plan serré : deuxième référence en pied.
14. **Un chiffre exact affiché alors que le speech dit un mot** (« nearly half » écrit « 49 % »).
15. **Un panneau plus étroit que l'image** : l'asset est placé hors du champ visible.
16. **Un objet posé sur une pièce mobile qui ne la suit pas** (l'avis reste en l'air quand la porte tourne).
17. **Un élément en code qui cache un visage** ou un asset.
18. **Gauche et droite ambigus** : côté du personnage ou côté de l'image.
19. **Deux objets dans une même image** sans noter qu'il faudra les séparer à l'étape 3.
20. **Une transition oubliée** entre deux beats.
21. **Décor et personnages tirés de plans de caméra différents** (un plan zoomé et un plan large) : les échelles ne s'accordent pas. Même plan pour le décor et les personnages en pied.
22. **Une couleur mesurée sur une frame zoomée ou sur une zone mélangée au décor** (un jean « teal » mesuré clair alors qu'il est saturé) : mesurer sur le plan large, par médiane des pixels de la pièce.
23. **Un élément en code posé sur des personnages en pied** (icônes en bas, étiquette sur les jambes) : réserver le haut de l'écran (20 %) aux éléments en code quand les personnages sont en pied, et placer chaque élément en vérifiant les visages et les pieds.
24. **Un décor ou une référence qui contient un objet que l'asset refait** (fauteuil dans le décor et chaise dans l'asset) : deux objets pour un seul, retirer l'un des deux.
25. **Une référence qui montre d'autres éléments que celui à redessiner** (une frame à trois panneaux) : le prompt dit lesquels ignorer.
26. **Un beat très court** (moins de 3 s) : le noter dans la mise en place ; l'animateur règle les durées pour tenir dans la fenêtre.
27. **Un asset qui doit revenir dans un autre beat sans être listé** : le noter dans le récapitulatif par beat (réutilisation, aucune génération de plus).
28. **Un instant noté à l'œil** : calculer chaque instant par script (début du beat + rang du mot × durée par mot) et comparer.
29. **Un texte d'accessoire (« FOR RENT » sur un panneau) pris pour une donnée** : le noter comme texte d'accessoire, présent seulement là où il est lisible.
30. **Un asset sans consigne d'animation**, ou un asset marqué « fixe » : l'étape 3 l'oublie ou l'invente. Tous ont un bloc `animation` (2.5 ter).
31. **Une durée écrite à la place du geste** : l'agent décrit le mouvement, l'animateur calcule les durées.
32. **Un décor qui zoome seul** alors que des personnages sont posés dessus : ils glissent dans le décor ; zoomer le groupe.

33. **Un torse généré avec ses manches** : le bout de manche reste immobile quand le bras pivote et dépasse de l'épaule. Demander le torse sans manches, la manche sur le haut du bras (2.4, point 6).
34. **Une main découpée à part** : un bras en trois pièces (bras, avant-bras, main) multiplie les jointures à caler pour rien. La main fait partie de l'avant-bras.
35. **Une pièce découpée sans être animée** : chaque pièce en plus est une jointure en plus à caler. On ne découpe que ce qui bouge.
36. **Des membres coupés à plat** (le bras est un bloc de manche, l'avant-bras commence par un bord droit avec une marche) : aucun pivot ne peut réparer ça, les pièces ne se recouvrent pas. Asset refusé et regénéré (principe 8, 2.4 point 7), jamais rustiné.
40. **Une caméra figée**, ou qui s'arrête ou saute au changement de beat : l'image paraît morte. L'oscillation est continue sur tout le film (principe 12).
38. **Un visage figé** : yeux et bouche peints dans la tête, aucun clignement, aucune expression. Le corps respire mais le personnage est mort. Visage en pièces et animé (principe 11, 2.4 point 8).
39. **Des clignements synchrones** entre deux personnages : ça se voit tout de suite. Chaque personnage a sa phase et sa période (3.3 bis). À l'inverse, **des clignements irréguliers, rares ou doubles au hasard** paraissent désordonnés : le rythme d'un personnage est régulier (un clignement par période, toujours le même intervalle).
41. **Un visage animé pour certains personnages seulement** (parents oui, enfants non) : tous les personnages à l'écran ont yeux et bouche en pièces et clignent, enfants et personnages secondaires compris (principe 11).
42. **Réécrire le moteur au lieu de copier `moteur_commun/`, ou améliorer le moteur sans le noter dans `AMELIORATIONS.md`** : on refait 6 fois le même travail, et les améliorations se perdent. Installer avec `installer_moteur.py`, modifier la copie seulement, noter chaque modification (principe 13).
43. **Utiliser un ancien asset sans le repasser au test d'acceptation** : le travailleur de bureau, généré avant la règle des bras en deux pièces, avait des bras d'une seule manche coudée (coupés au poignet), des jambes et une chaise tournées à gauche alors que la tête et l'ordinateur regardaient à droite, et une chaise deux fois trop petite. Il a fallu le regénérer. Revérifier tout asset antérieur à une règle (principe 14) et dire sens, bras et proportions dans le prompt (2.4 point 9).
37. **Réparer au lieu de regénérer** (déplacer des formes, ajouter un recouvrement, reconstruire les bras en vectoriel, décaler le montage pour cacher un défaut de forme) : le défaut revient dans l'animation. Interdit.
44. **Un speech qui recopie la phrase de l'idée et lui ajoute une phrase** pour atteindre le plancher de mots : c'est une copie augmentée, pas une réécriture. Reformuler toute la phrase dans le style de la vidéo de référence, sur les mêmes points (1.7, points 6 et 7).
45. **Proposer plusieurs formulations du speech et demander à l'utilisateur de choisir** : c'est à l'agent de choisir et de continuer (principe 7, 1.7 point 8). Une seule version, sa raison dans « Décisions prises ».
46. **Un speech ou un scénario qui dépend d'une autre idée** (ouverture qui fait écho à l'idée précédente, décor repris « parce qu'il est déjà fait », fin qui prépare l'idée suivante) : un autre agent, qui traite l'idée seule, ne peut pas le reproduire. Chaque idée se justifie par ses seules entrées (principe 17) ; les assets communs sont trouvés après coup par 2.11 bis.

### 2.11 bis Passe globale : identifier les assets communs entre idées

**But.** Repérer les **assets précis** qui reviennent dans plusieurs idées d'un même projet (le même arbre, la même silhouette d'échelle, le même objet), pour que chaque idée les génère avec la même image de référence. Cette passe ne définit ni style ni charte : elle identifie seulement ce qui est commun.

**Quand.** Après l'étape 2 de **toutes** les idées du projet (listes d'assets finies, deux passes de 2.10 faites) et **avant** toute requête de génération (2.12). Un projet d'une seule idée n'a pas de passe globale.

**Entrée, condensée.** L'agent ne lit pas les fichiers complets (prompts, pièces, mouvements). Pour chaque idée, il lit seulement :
- le **scénario** en 3 ou 4 phrases (lieu, sujet, ce qui est à l'écran beat par beat), tiré de `speech_adapte.md` et du récapitulatif par beat de `Liste_assets.md` ;
- la liste des assets : **id, description en une phrase, nature, beats**, tirés du tableau de `Liste_assets.md`.

Le scénario est indispensable : deux assets aux noms différents (`sequoia_geant`, `tronc_brume`) peuvent montrer le même sujet, et seul le scénario le dit.

**Méthode : cumulative, en séquence.**
1. Découper les idées en **groupes de 10, dans l'ordre du script** (idées 1 à 10, 11 à 20, etc.). Les passes se font **l'une après l'autre**, jamais en parallèle : chaque passe a besoin du registre des précédentes.
2. Chaque passe lit son groupe et le **registre** des assets déjà vus.
3. Pour **chaque asset** du groupe, elle tranche :
   - **nouveau** : il entre au registre ;
   - **même asset précis que X** (X est dans le registre) : elle note la référence et la **variation** (« vu de dessous, brume plus dense »). X devient **commun** dès cette première reprise.
4. La passe écrit le registre mis à jour et note le groupe terminé.

**Critère « même asset ».** Même objet ou personnage précis, reconnaissable, même sous un autre nom ou un autre cadrage. Ne sont pas le même asset : un type générique (« un arbre », « un fond uni »), ou un sujet dont la variation serait si grande que l'image de référence n'aiderait pas. Dans le doute, **ne pas lier** : un faux lien impose une référence qui gêne l'idée.

**Registre** : `projets/<projet>/assets_communs/registre.json`, mis à jour à chaque passe.

```json
{
  "groupes_faits": [1, 2],
  "assets": [
    {"id": "redwood_cote", "idee": 1, "asset": "redwood_cote", "description": "séquoia côtier entier, vu de côté", "idees_reprises": [3, 7]},
    {"id": "silhouette_echelle", "idee": 2, "asset": "humain_echelle", "description": "silhouette humaine pour l'échelle", "idees_reprises": []}
  ]
}
```

Pour garder le registre léger, un asset vu une seule fois (`idees_reprises` vide) est réduit à son id et à 5 mots de description ; la fiche complète est gardée pour les assets communs.

**Sortie finale**, une fois tous les groupes faits : `projets/<projet>/assets_communs/assets_communs.json`, qui ne contient que les assets **communs** (présents dans au moins 2 idées) :

```json
{
  "terminee": true,
  "communs": [
    {
      "id": "redwood_cote",
      "description": "séquoia côtier entier, vu de côté",
      "proprietaire": {"idee": 1, "asset": "redwood_cote"},
      "reprises": [
        {"idee": 3, "asset": "tronc_brume", "variation": "vu de dessous, brume plus dense"},
        {"idee": 7, "asset": "sequoia_geant", "variation": "plan large, avec la silhouette d'échelle"}
      ]
    }
  ]
}
```

Le **propriétaire** est la première idée où l'asset apparaît. Son image est la **référence commune** : on ne génère pas d'image supplémentaire pour la référence.

**Report dans chaque idée.** Pour chaque asset concerné, la tâche de `assets.json` de l'idée reçoit un champ `commun` et une dépendance :

```json
{"id": "tronc_brume", "commun": {"asset": "redwood_cote", "proprietaire": "idea1", "variation": "vu de dessous, brume plus dense"}, "depend_de": ["idea1:redwood_cote"]}
```

- La tâche de l'asset **propriétaire** reçoit `"commun": {"role": "proprietaire", "id": "redwood_cote"}`.
- L'asset reprend **sa propre ligne de génération** : on ne supprime et ne fusionne rien. Son prompt dit la variation et ajoute une phrase : « Même sujet que l'image de référence commune : mêmes proportions, mêmes détails reconnaissables ; seuls changent {variation} ».
- Les références de la tâche sont : l'image commune (ajoutée en **première** référence quand elle existe) et la frame du candidat comme avant. Le prompt dit le rôle de chacune.
- Rien n'est changé dans le tableau de `Liste_assets.md` (colonnes lues par l'application, voir plus haut). `Liste_assets.md` peut seulement mentionner la reprise dans les décisions fermées.

**Ordre de génération.** D'abord les assets propriétaires des communs, ensuite toutes les idées, en parallèle si besoin, avec l'image commune jointe. Une idée ne dépend d'une autre que par ses images communes.

**Ce que fait l'agent d'une idée.** Il ne refait pas cette passe. Il lit son `assets.json` : une tâche avec `commun` se génère après le propriétaire, avec la référence jointe (2.12). Une idée dont les assets n'ont aucun lien avec un asset commun s'écrit comme avant.

### 2.12 Générer les images : l'agent écrit une requête, l'utilisateur lance la génération

**Principe.** L'agent ne génère jamais une image lui-même et ne lance aucun script de génération. Il fournit la **liste des images à créer** sous forme d'une **requête JSON**, dans un bloc de code `json` de sa réponse. L'application affiche un bouton : **c'est l'utilisateur qui lance la génération**. Les images arrivent directement dans le dépôt, sur `main`. Le projet IngXAi et `outils/projet_images.py` ne servent plus pour les images.

**Quand.** Dès qu'une idée a fini ses étapes 1 et 2 (speech, `assets.json`, deux passes de 2.10 à `true`) **et, dans un projet de plusieurs idées, que la passe globale de 2.11 bis est terminée** (`assets_communs.json` avec `"terminee": true`), et qu'il lui manque des images dans `ideaN/animation/etape2_assets/generes/`, ou qu'une image refusée doit être refaite (principe 8). Hors cette condition, l'agent n'attend pas que toutes les idées aient fini et ne demande rien : il écrit la requête.

**Quelles images.** Les tâches de `assets.json` non désactivées dont l'`id` n'a **aucun fichier** dans `generes/` (quelle que soit l'extension). Une image déjà présente n'est jamais redemandée. Pour en refaire une, on retire d'abord son fichier de `generes/` (ainsi que son SVG et son détourage).

**Format de la requête.**

```json
{
  "imagegen": 1,
  "titre": "idea1, beat 3 : nom précis de la demande",
  "commandes": [
    {
      "prompt": "description complète de l'image",
      "generations": 1,
      "refs": ["github:officecenter632-maker/WorkspaceAnim/projets/Ancien/idea1/animation/etape2_assets/references/ref_exemple.webp@main"],
      "destination": "officecenter632-maker/WorkspaceAnim/projets/Ancien/idea1/animation/etape2_assets/generes@main"
    }
  ]
}
```

**Règles**
- **Une commande par image différente.** Plusieurs versions de la même image : augmenter `generations` (1 par défaut).
- **`prompt`** : celui de `assets.json`, **recopié tel quel**, jamais réécrit ni raccourci. Chaque génération part d'une **conversation vierge** : le prompt doit se suffire à lui-même (sujet, style, cadrage, fond) et respecter 2.7.
- **`refs`** (facultatif) : les références de la tâche, converties au format `github:officecenter632-maker/WorkspaceAnim/<chemin du dépôt>@main`. Elles doivent déjà être poussées sur `main`.
- **Asset avec `commun`** : l'image du propriétaire (`projets/<projet>/<idee propriétaire>/animation/etape2_assets/generes/<id>.<ext>`) est la **première** référence. La requête d'un asset qui reprend un commun n'est écrite qu'**après** l'acceptation de l'image du propriétaire (étape 3 de « Après la génération »). Les propriétaires se demandent en premier.
- **`destination`** : le dossier du dépôt où les images sont poussées, ici `officecenter632-maker/WorkspaceAnim/projets/<projet>/ideaN/animation/etape2_assets/generes@main`.
- **`titre`** : « ideaN, beat B : nom précis de la demande ».
- **Jamais le jeton** dans la requête, ni dans un fichier du dépôt.
- Les noms des fichiers poussés changent : l'agent ne suppose aucun nom et attend le message de fin.

**Après la génération.** L'agent ne fait rien tant que le message « La génération d'images … est terminée » n'est pas arrivé : il contient les liens exacts. Les fichiers sont nommés `AAAAMMJJ_HHMMSS_xxxxxx_image_cN_vM_K.ext` (N = numéro de la commande, M = numéro de la version). Puis, pour chaque image :
1. récupérer le fichier (`git fetch`) et **l'ouvrir** : une image qu'on n'a pas regardée n'est pas acceptée ;
2. la contrôler : conforme au prompt, fond uni demandé, aucun texte, aucun élément ajouté ou oublié, et, pour un personnage à pièces, le test d'acceptation de 2.4 point 7 ;
3. **image acceptée** : la renommer exactement `<id>.<ext>` dans `generes/` (`git mv`), supprimer les autres versions, commit « Idée N : image générée {id} » et push, **une image par commit** (règle de crédit de 3.1) ;
4. **image refusée** : principe 8. Ajouter au prompt de `assets.json` la phrase qui interdit le défaut observé, supprimer le fichier, écrire une nouvelle requête pour cette seule image. Jamais de réparation.

Aucun fichier de test ou refusé ne reste dans `generes/`.

**Vérifications avant d'envoyer la requête** (l'agent les fait, sans demander) :
- [ ] Le bloc JSON est valide et suit le format ci-dessus.
- [ ] Chaque commande correspond à une tâche de `assets.json`, avec son prompt identique.
- [ ] Chaque référence existe sur `main` et est écrite au format `github:...@main`.
- [ ] Aucune image déjà présente dans `generes/` n'est redemandée.
- [ ] Aucun jeton dans la requête.

### 2.13 Vectoriser les images générées : le projet ImageVectorizer

**Quand.** Dès qu'il y a des images dans `ideaN/animation/etape2_assets/generes/`. On n'attend ni que toutes les images d'une idée soient générées, ni que toutes les idées aient fini : la vectorisation **part toujours de l'étape 2**, parce que les assets sont encore en préparation. Le script est incrémental, on le relance à chaque nouvelle série d'images. L'agent ne demande rien : il lance le script, vérifie son résultat et livre le JSON.

**Comment.** Depuis la racine du dépôt :

```
python3 outils/projet_svg.py projets/<projet>
```

Le script assemble le projet sans erreur de copie. Il :
1. **ignore une idée** dont les étapes 1 et 2 ne sont pas finies (speech, `assets.json`, deux passes à `true`) et affiche pourquoi ; les autres idées sont traitées ;
2. **ne garde que les assets** non désactivés dont l'image **est déjà** dans `generes/` (un fichier a pour nom l'`id` de l'asset, quelle que soit l'extension) et dont le **SVG n'est pas déjà** dans `svg/`. Une image pas encore générée est comptée « pas encore générée » et sera prise au passage suivant ; un SVG déjà fait n'est jamais redemandé ;
3. si un même asset a deux fichiers (`decor_champ.png` et `decor_champ.webp`, par exemple après une régénération), **retient le plus récemment commité** et le signale ;
4. **refuse d'écrire quoi que ce soit** si un `id` n'est pas utilisable comme nom de fichier, si un nom est en double, ou si le fichier de l'image n'est pas une image (png, jpg, jpeg, webp, gif, bmp) ;
5. écrit les fichiers ci-dessous (et ne les écrit pas du tout s'il n'y a rien à vectoriser).

**Fichiers produits**

```
generation_svg/projet_svg_global.json                    toutes les idées, tous les SVG restants, un seul projet
ideaN/animation/etape2_assets/projet_svg.json            le même projet pour une seule idée (écrit seulement s'il a des lignes)
ideaN/animation/etape2_assets/svg/<id>.svg               les SVG, poussés par le bot (jamais écrits à la main)
```

`projet_svg_global.json` est le JSON à coller dans ImageVectorizer (bouton « + », nouveau projet) :

```json
{
  "projet": "Toutes les idées : SVG des assets",
  "depot_references": "officecenter632-maker/WorkspaceAnim",
  "branche_references": "main",
  "branche_sortie": "main",
  "images": [
    {
      "nom": "idea2__pere_locataire",
      "source": "idea2/animation/etape2_assets/generes/pere_locataire.webp",
      "chemin_sauvegarde": "idea2/animation/etape2_assets/svg/pere_locataire.svg"
    }
  ]
}
```

- **`nom`** : `ideaN__<id de l'asset>`, unique dans le projet. Dans `projet_svg.json` (une seule idée), `nom` est l'`id` seul et `dossier_sortie` donne le dossier des SVG (voir l'exemple ci-dessous).
- **`source`** : le chemin **réel** de l'image dans le dépôt, extension comprise (lue dans `generes/`, jamais déduite de l'`id`). C'est une référence git : ImageVectorizer refuse tout chemin local.
- **`chemin_sauvegarde`** : où le SVG est poussé dans le dépôt, toujours dans `svg/` de l'idée, sur la branche `main`.
- **Rien n'est écrit sur le PC.** Dès qu'un SVG est généré, le notebook `ImageVectorizer.py` (sAutoniax) le pousse sur `main` en un commit « SVG vectorisé : {nom} ». ImageVectorizer ne garde que l'état de chaque ligne (générée, en cours, échec) et un clic sur une ligne générée ouvre le SVG sur GitHub.

**Projet d'une seule idée** (`ideaN/animation/etape2_assets/projet_svg.json`). Ici il n'y a pas de `chemin_sauvegarde` par ligne : `nom` est l'`id` seul et `dossier_sortie` donne le dossier des SVG (le SVG est poussé dans `dossier_sortie/<nom>.svg`) :

```json
{
  "projet": "Idée 2 : SVG des assets",
  "depot_references": "officecenter632-maker/WorkspaceAnim",
  "branche_references": "main",
  "branche_sortie": "main",
  "dossier_sortie": "idea2/animation/etape2_assets/svg",
  "images": [
    { "nom": "pere_locataire", "source": "idea2/animation/etape2_assets/generes/pere_locataire.webp" }
  ]
}
```

**Écrire le JSON à la main** (si le script est indisponible, ou pour ajouter une seule ligne avec le bouton « + ») : reprendre exactement les champs ci-dessus.
- Projet global : chaque ligne a `nom` (`ideaN__<id>`), `source` (chemin réel, extension comprise) et `chemin_sauvegarde` (`ideaN/animation/etape2_assets/svg/<id>.svg`).
- Projet d'une idée : chaque ligne a `nom` (l'`id`) et `source` ; le dossier vient de `dossier_sortie`.
- Toujours `depot_references` et `branche_references` / `branche_sortie` = `main`, jamais de chemin local.
- Vérifier d'abord que le SVG n'existe pas déjà dans `svg/` (un SVG déjà fait n'est jamais redemandé) et que `nom` est unique.

**Fond uni à retirer (avant l'étape 3).** vectorizer.ai garde le fond uni de l'image : la première forme du SVG est un rectangle plein (vert proche de `#00FF00`, ou magenta pour `maison_a_louer`). Constaté sur 7 SVG sur 11 : `pere_locataire`, `enfants_locataires`, `mere_locataire`, `papiers`, `porte_avis`, `travailleur_bureau`, `maison_a_louer`. Les décors n'en ont pas. Ce rectangle doit être supprimé avant d'animer les personnages et les objets.

**Projets déjà créés.** Un projet sans `dossier_sortie` (ni `branche_sortie`) créé avant ce changement reste en mode PC. Il faut repartir d'un projet neuf, produit par `projet_svg.py`.

**Vérifications avant de livrer** (l'agent les fait, sans demander) :
- [ ] Le script s'est terminé sans erreur, et le total affiché est égal à la somme des SVG à générer de chaque idée.
- [ ] Les JSON sont valides, et aucune ligne ne correspond à un SVG déjà présent dans `svg/`.
- [ ] Le résultat est commité et poussé sur `main` (« Projet de vectorisation : N SVG »).
- [ ] Le registre de chaque idée n'est pas modifié : cette section ne rouvre pas les passes de 2.10.

---

## Étape 3 : l'animation

L'animation est une page HTML qui **appelle des fichiers par leur chemin**. Elle ne contient jamais le code SVG brut : seulement des chemins (`<img src="...">`) et la logique d'animation. Pas de serveur, pas de `fetch()` : la page s'ouvre par double-clic. Tout ce qui sert à l'animation est rangé dans un dossier dédié, séparé de l'étape 2 :

```
ideaN/animation/etape3_animation/
  assets/<asset>/<piece>.svg     un fichier par pièce détourée (personnages, objets articulés)
  decors/<id>.svg                décors et objets non articulés, un fichier chacun
  pivots.json                    point d'articulation de chaque pièce
  index_assets.json              chemin de chaque pièce et de chaque décor, état (fait / à faire)
```

### 3.1 Détourer les assets (première étape de l'animation)

**Rien n'est animé avant que tous les assets de l'idée soient détourés.** Le détourage part des SVG de `etape2_assets/svg/` et de `pieces.json`.

0. **Contrôle d'acceptation, avant tout détourage.** Pour chaque asset à pièces articulées, l'agent regarde l'image générée (`generes/<asset>`) **agrandie sur chaque articulation** (épaules, coudes, et genoux ou hanches s'ils sont animés) et déroule le test de 2.4, point 7 : extrémités arrondies, même largeur, recouvrement, manche continue, aucun bord plat, torse sans manches. Il écrit le verdict dans `registre_verification.json` (`acceptation: ok` ou `refuse` avec le défaut). **Un seul défaut = refus, sans exception et sans réparation** (principe 8). Un asset refusé est refait ainsi : le fichier est retiré de `generes/` (ainsi que son SVG et son détourage), la phrase qui interdit le défaut est ajoutée au prompt dans `assets.json`, et une requête de génération est écrite (2.12 : une image présente n'est jamais redemandée, une image retirée l'est), puis vectorisation (2.13) et détourage. Le détourage ne commence qu'après un verdict `ok`.
1. **Retirer le fond uni** (rectangle plein vert ou magenta, voir 2.13).
2. **Détourer chaque élément** : un personnage ou un objet articulé est découpé en une pièce par entrée de `pieces.json`, **un fichier SVG par pièce**. Toutes les pièces d'un même asset gardent le **même cadre (`viewBox`)** que le SVG d'origine : empilées, elles se remettent exactement en place. Un décor, ou un objet sans pièces, reste un seul fichier.
3. **Écrire le pivot** de chaque pièce dans `pivots.json` (l'articulation notée dans `pieces.json`).
4. **Ranger** chaque fichier à son chemin ci-dessus et **le déclarer** dans `index_assets.json`.

**Progressif.** Comme la vectorisation (2.13), le détourage est incrémental : il traite les assets dont le SVG existe et qui ne sont pas encore détourés, puis **pousse chaque asset sur `main` dès qu'il est fini** (un commit par asset, « Détourage : {asset} »), sans attendre les autres. Un asset déjà détouré n'est jamais refait, sauf si son SVG d'étape 2 a changé ou s'il a été refusé au contrôle d'acceptation. **Règle de crédit : on ne regroupe jamais les pushs.** Chaque asset est poussé **dès qu'il passe ses vérifications**, avant de commencer le suivant, pour que rien ne soit perdu si la session s'arrête (crédits épuisés, coupure) : ce qui est déjà détouré est déjà sur `main`.

**L'agent détoure lui-même, et c'est lui qui nomme.** L'utilisateur n'intervient pas : l'agent décide quelle forme appartient à quelle pièce, nomme chaque fichier, vérifie, pousse. Il ne demande rien.

**Comment l'agent détoure un asset.** Le SVG de vectorizer.ai est une liste de formes (`<path>`) à plat, sans groupes ni noms : il n'y a rien à « retrouver », tout est à décider.
1. **Regarder** l'image d'origine (`generes/<asset>.png`) et le SVG rendu, pour voir où est chaque pièce.
2. **Inventorier les formes** du SVG (script) : numéro, couleur, trait ou remplissage, boîte englobante. L'agent lit cet inventaire, **jamais le SVG brut** (trop long).
3. **Attribuer chaque forme à une seule pièce** de `pieces.json`, d'après sa position, sa couleur et ce qu'elle représente (zone de la tête, de la manche, de la main…). Aucune forme ne reste sans pièce, aucune n'est dans deux pièces. Une forme qui ne correspond à rien (ombre, liseré) va à la pièce la plus proche, et l'agent le note. Le résultat est écrit dans `attribution.json` (numéro de forme → id de pièce).
4. **Générer les fichiers par script** à partir de `attribution.json` : un SVG par pièce, même `viewBox`, avec un groupe racine `<g id="<id de la pièce>">`. Le fichier porte le nom de la pièce (`pere_bras_g_haut.svg`). L'agent n'écrit jamais un SVG à la main.
5. **Contrôler en images** : un rendu où chaque pièce a une couleur vive distincte, et un rendu des pièces empilées comparé à l'original. L'agent regarde les deux. Si une forme est mal attribuée, il corrige `attribution.json` et regénère. Il ne pousse que quand l'empilement redonne l'original.
6. **Articulations.** Là où deux pièces se rejoignent (épaule, coude, cou, taille), la pièce qui tourne ne doit pas laisser de vide visible. Si la coupe en laisse un, ou si une pièce articulée se termine par un bord plat, **l'asset est refusé et regénéré** (principe 8) : on n'ajoute pas de recouvrement, on ne déplace pas de forme d'une pièce à l'autre, on ne redessine pas. Seule exception : une articulation **non animée** (par exemple la taille d'un personnage dont le torse ne pivote jamais) tolère un petit recouvrement de la même couleur, noté. Les parties cachées derrière une autre pièce n'existent pas dans l'image : on ne les invente pas. **Contrôler l'épaule en particulier** : un torse détouré qui garde un bout de manche, ou une manche coupée entre le torse et le haut du bras, est un défaut de génération : regénérer avec un torse sans manches (2.4, points 6 et 7).
7. **Pivots.** L'agent place le pivot de chaque pièce (à l'articulation décrite dans `pieces.json`) dans `pivots.json`, en coordonnées du `viewBox`.

**Fichiers de détourage d'un asset**

```
ideaN/animation/etape3_animation/
  assets/<asset>/<piece>.svg          une pièce par fichier
  assets/<asset>/attribution.json     forme → pièce (sert à refaire le détourage sans tout relire)
  decors/<id>.svg                     décor, sans découpe
```

**Vérifications avant de pousser un asset** (l'agent les fait, sans demander)
- [ ] Le fond uni a disparu.
- [ ] Chaque forme du SVG est dans une seule pièce (rien d'oublié, rien en double), et toutes les pièces de `pieces.json` ont leur fichier, déclaré dans `index_assets.json`.
- [ ] Le rendu des pièces empilées reproduit l'image d'origine.
- [ ] Aucun vide visible aux articulations quand on pense à la rotation (recouvrements notés).
- [ ] Le commit est poussé sur `main` (« Détourage : {asset} »).

### 3.1 bis Assets à une seule pièce (décors, objets)

`python3 outils/detourer.py ideaN <asset> --entier` : un décor ou un objet sans pièces est copié dans `decors/<id>.svg` (ou `assets/<asset>/<asset>.svg`). Le script retire le fond uni quand il existe, y compris les petits morceaux de fond tracés comme formes séparées (même couleur exacte que le fond).

### 3.2 Monter les personnages

Beaucoup d'images sont des **planches** : les pièces d'un personnage sont déjà séparées et loin les unes des autres (mère, travailleur de bureau). Avant d'animer, l'agent écrit un `montage.json` par asset : pour chaque pièce, le décalage `{dx, dy}` (en coordonnées du `viewBox`) qui la remet à sa place dans le personnage assemblé. Il vérifie en ouvrant l'assemblage. Les pivots de `pivots.json` sont donnés dans les coordonnées de la planche : le moteur les décale avec la pièce.

**Fichiers du montage.** `assets/<asset>/montage.json` (décalages `{dx, dy}` par pièce). Contrôle visuel obligatoire : on regarde l'assemblage. Le décalage ne sert qu'à **caler de quelques pixels des pièces correctes** ; un vide, un bord plat ou un décalage de forme à une articulation animée n'est **pas** corrigé par décalage ni en redessinant : c'est un asset à refaire (principe 8). **Carte de montage avant toute animation** : l'agent produit une **carte image fixe en WebP** (principe 9) du personnage assemblé en pose de repos, épaules et coudes marqués, et la montre à l'utilisateur. **L'animation n'est touchée qu'après sa validation** (principe 10). Comme la page ne peut pas lire de JSON en double-clic, `python3 outils/generer_donnees.py ideaN` regroupe `index_assets.json`, `pivots.json` et les `montage.json` dans `etape3_animation/donnees.js` : **à relancer après chaque modification de ces fichiers.**

### 3.3 L'animation : une page HTML vectorielle

**Le livrable est la page HTML animée, en vectoriel. Aucun rendu vidéo (pas de MP4, pas d'enregistrement), aucun audio à cette étape.** L'agent ne produit pas de vidéo.

```
ideaN/animation/etape3_animation/
  index.html            la page : une scène de 1672 x 941 mise à l'échelle de la fenêtre, avec lecture / pause / curseur de temps
  moteur/               COPIE de moteur_commun/ (horloge, pièces, gestes, éléments en code), sans bibliothèque externe ; + BASE.json et AMELIORATIONS.md (voir « Moteur commun »)
  commun/               ce qui sert à plusieurs beats : beat.js (lancement d'un beat), un fichier par personnage ou groupe partagé
  beats/beatN/          UN DOSSIER PAR BEAT : index.html (la page du beat seul) + scene.js (ce qui est placé, quand, et les gestes)
```

**Un beat = une animation séparée.** On travaille, on regarde et on fait valider **un seul beat à la fois**. Aucune page ne combine plusieurs beats : la fusion viendra plus tard (3.4).
- **N'ouvrir que le dossier du beat en cours**, `commun/` et les lignes de ce beat dans les fichiers de l'étape 2. Ne pas relire les scènes des autres beats (crédits).
- **Temps.** La page d'un beat commence à 0 s. La scène s'écrit avec `A.beat({ debut, fin, queue, monter, maj })` : `maj(g)` reçoit l'instant **dans le speech** (`debut` + temps de la page). Les instants écrits dans la scène sont donc ceux de `Liste_assets.md`, sans conversion. `queue` : secondes après `fin` pour la sortie des éléments.
- **Partage.** Un personnage, un groupe ou une fonction utilisé par plusieurs beats est écrit **une seule fois** dans `commun/` (ex. `commun/famille.js`), jamais copié d'un beat à l'autre. Une scène ne dépend **jamais** d'une autre scène. Si on modifie un fichier de `commun/`, on revérifie les beats qui le chargent.
- **La page d'un beat** contient `<base href="../../">` : tous les chemins (scripts, assets, décors) partent de `etape3_animation/`. Partir du modèle de « Contrôles de lecture » ci-dessous (ou d'un beat existant) : aucun style ni bouton dans la page.

- **Que des chemins.** Chaque pièce est une balise `<img src="assets/...svg">`. Aucun SVG brut dans la page, aucun serveur, aucune bibliothèque téléchargée : la page s'ouvre par double-clic.
- **Les instants** sont en secondes, calés sur ceux du speech (`speech_adapte.md`).
- **Les données viennent de l'étape 2** : placements par beat (`Liste_assets.md`, « Mise en place par beat »), gestes (`pieces.json`), éléments en code (`elements_code.json`). L'agent n'invente ni position ni geste qui y figure déjà. Les durées des gestes, que l'étape 2 ne fixe pas, sont calculées à partir des instants des mots.
- **Un beat à la fois, poussé dès qu'il fonctionne** (« Animation : beat N »). On ouvre `beats/beatN/index.html`, on regarde, on passe au suivant.
- **Éléments en code** (cartes, compteurs, flèches, étiquettes) : dessinés en HTML/CSS ou SVG dans le moteur, jamais en images.

### Contrôles de lecture : standard obligatoire

Tous les beats de toutes les idées ont **exactement** les mêmes contrôles, avec le même style (thème Anthropic). Ils sont écrits **une seule fois**, dans `moteur/controles.js` (copie de `moteur_commun/controles.js`). Une page de beat **ne contient ni `<style>` ni bouton** : `controles.js` injecte le style de la page et construit la barre quand `Anim.demarrer()` est appelé.

| Contrôle | Identifiant | Apparence | Comportement |
|---|---|---|---|
| **Lecture / Stop** | `#bouton` | carré arrondi de 40 px, orange `#D97757`, icône SVG : triangle (▶) à l'arrêt, carré (■) pendant la lecture | un clic lance la lecture ; pendant la lecture, le même bouton devient **Stop** : il arrête et revient au début du beat (`Anim.depart`, sinon 0). Touche Espace |
| **Boucle** | `#boucle` | même taille, gris et **coupée par défaut** ; activée : fond brun foncé `#3A2A22`, bordure et icône orange | activée, le beat recommence seul à sa fin ; coupée, il s'arrête sur la dernière image. Touche L. Dans le code : `Anim.boucle` (booléen), `Anim.basculerBoucle(true/false)` |
| **Curseur** | `#curseur` | trait de 4 px rempli en orange jusqu'à l'instant, pastille crème de 14 px | glisser met en pause et va à l'instant. Flèches ← → : 0,1 s |
| **Temps** | `#temps` | gris, chiffres de largeur fixe | `3.20 / 5.30 s` |

**Style.** Barre de 56 px. Couleurs : fond de page `#141413`, barre `#1F1E1D`, texte crème `#FAF9F5`, gris `#B0AEA5`, trait `#3D3D3A`, accent `#D97757`. Icônes SVG, jamais d'émoticône ni de texte sur les boutons.

**Modèle de page d'un beat** (le seul à utiliser, en changeant le numéro et le titre) :

```html
<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<base href="../../">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Idée N : beat B</title>
</head>
<body>
<div id="fenetre"><div id="scene"></div></div>
<script src="donnees.js"></script>
<script src="moteur/moteur.js"></script>
<script src="moteur/controles.js"></script>
<script src="moteur/personnage.js"></script>
<script src="moteur/elements.js"></script>
<script src="commun/beat.js"></script>
<script src="commun/famille.js"></script>
<script src="beats/beatB/scene.js"></script>
<script>Anim.demarrer();</script>
</body>
</html>
```

**Interdits.** Ajouter un `<style>` ou un bouton dans une page de beat ; écrire dans `#bouton` à la main (son contenu est géré par `controles.js`) ; changer les couleurs, la taille ou les icônes dans une idée. Si le style ou un comportement doit changer, **l'utilisateur décide** : la modification se fait dans `moteur_commun/controles.js` (et `VERSION`), jamais dans une page. `controles.js` se charge **juste après** `moteur.js`.

**Contrôle visuel.** La barre fait 56 px : la fenêtre de capture de `controler_raccords.py` est de 1672 x 997 (941 de scène + 56).

### Moteur commun : copier, améliorer sur la copie, noter

Le moteur est écrit une seule fois dans `moteur_commun/` à la racine du dépôt (voir son `LISEZ-MOI.md`). Un agent qui anime une idée **ne le réécrit pas** :

1. **Installer au début de l'étape 3** : `python3 outils/installer_moteur.py ideaN`. Les fichiers vont dans **`ideaN/animation/etape3_animation/moteur/`**, à cet endroit précis et nulle part ailleurs. L'outil écrit aussi `BASE.json` (version et empreintes du moteur copié) et crée `AMELIORATIONS.md`. Il refuse d'écraser une copie déjà modifiée (`--force` seulement si l'utilisateur le demande).
2. **Ne jamais modifier `moteur_commun/`** depuis une idée : une idée ne touche que sa copie. Une fonction manquante ou un défaut se corrige **dans la copie**, pas dans une scène, pas par un contournement de scène.
3. **Noter chaque modification dans `ideaN/animation/etape3_animation/moteur/AMELIORATIONS.md`, au moment où elle est faite** (une entrée : fichier et fonction, pourquoi, ce qui change, exemple d'appel, compatible avec les autres idées oui ou non, commit). Une modification non notée sera perdue : personne ne saura la reporter.
4. **Rendre les modifications compatibles** : ajouter des options et des fonctions, ne pas changer le comportement existant, pour que le moteur commun puisse les reprendre sans casser une autre idée.
5. **Contrôler** : `python3 outils/diff_moteur.py ideaN` donne le patch exact entre le moteur commun et la copie, et signale un moteur modifié sans entrée dans `AMELIORATIONS.md`.
6. **À la fin**, l'utilisateur et une autre IA relisent les `AMELIORATIONS.md` et les patchs de toutes les idées, choisissent ce qui est retenu et le reportent dans `moteur_commun/` (en changeant `VERSION`). L'agent d'une idée ne fait pas ce report.

**État du moteur (idée 1, beats 1 et 2 faits).** `moteur/moteur.js` (horloge, échelle de la scène, lecture / pause / curseur, flèches ← → pour avancer de 0,1 s), `moteur/personnage.js` (personnage articulé : jambes, haut du corps autour de la taille, bras haut > bras bas imbriqués, tête ; respiration, poids, balancement des bras ; `creerBloc` pour une image entière), `moteur/elements.js` (compteur, pictogrammes). Tout est fonction du temps `t` : on peut glisser le curseur n'importe où. La sortie des éléments en code se fait à l'instant du changement de beat : elle est dans la `queue` du beat (beat 1 : 5,3 + 0,4 s). Les pictogrammes de `icones_menages` : 7 maisons dont 4 rouges (choix de l'agent, l'étape 2 ne précise pas le nombre).

**Deux versions de la page d'un beat : l'agent travaille sur l'une, l'utilisateur regarde l'autre.**
- **Version de travail** : `etape3_animation/beats/beatN/index.html`, qui n'appelle que des chemins (aucun SVG brut). Avec `scene.js` et `commun/`, c'est la seule que l'agent lit, modifie et commite. Elle reste légère en jetons.
- **Version à regarder** : une page unique **d'un seul beat**, avec scripts et SVG embarqués en base64. Elle se fabrique par script : `python3 outils/embarquer.py ideaN <beat> <fichier_sortie.html>`. Le fichier va **hors du dépôt**, n'est **jamais lu** par l'agent (le relire coûterait des jetons pour rien) et **jamais commité**. Seuls les assets cités par le beat y sont embarqués.
- **Qui la fabrique.** L'application de coordination la fabrique elle-même à partir du dépôt : l'agent n'a alors qu'à pousser. **Tant que l'application n'existe pas**, l'agent la fabrique à la fin de chaque beat qui fonctionne, et chaque fois que l'utilisateur demande à voir, puis la **publie en artifact** (même artifact pour un même beat).
- Dans la version de travail, on peut ouvrir `index.html#t=SECONDES` (temps de la page, à partir de 0).

**Animation des visages (3.3 bis).** Tout est fonction du temps `t`, donc sans hasard : le clignement est calculé à partir de `t`, pas tiré au sort, et on peut glisser le curseur sans que ça change.
- **Clignement** : **régulier**, exactement un clignement par période, toujours le même intervalle, d'environ 3 s (2,8 à 3,4 s selon le personnage : période propre à chacun), phase décalée pour que deux personnages ne clignent jamais ensemble (au moins 0,3 s d'écart entre deux clignements). Durée totale 0,2 s : fermeture 0,06 s, yeux clos 0,04 s, réouverture 0,10 s (assez visible, pas fugitif). **Pour tous les personnages**, enfants compris. Par écrasement des yeux vers leur centre (`scaleY` autour du centre de l'œil, jusqu'à environ 0,1) ou par échange avec la pièce « œil fermé ». **Pas de double clignement ni de variation au hasard** : la régularité est voulue.
- **Bouche** : elle bouge sur les mots clés du speech (instant exact du mot, comme pour les éléments en code), pas en continu : ouverte quand le personnage parle ou s'étonne, neutre ensuite. Un échange de pièces, ou une légère mise à l'échelle verticale de la pièce, jamais un redessin.
- **Expression** : à chaque beat émotionnel, le changement se fait **un peu avant** le mot (0,2 à 0,3 s) : sourcils qui montent ou se rapprochent, bouche qui change, tête qui s'incline de 2 à 4°. L'expression tient jusqu'au beat suivant, puis revient à la neutre en 0,3 s.
- **Regard** : si les yeux sont des pièces séparées, un déplacement de 2 à 4 px vers ce qui est important (le compteur qui apparaît, l'autre personnage) suffit.
- **Rien d'excessif** : le but est que le visage soit vivant, pas qu'il grimace. Un personnage secondaire (enfant au fond) a quand même le clignement régulier, plus une expression par beat au plus.

**Caméra : oscillation continue (3.3 ter).** Elle s'applique au groupe décor + personnages, **pas** aux éléments en code (compteurs, icônes, étiquettes), qui restent stables pour rester lisibles.
- **Une seule fonction pour tout le film** : `Anim.camera(t, zoom)` du moteur, calculée à partir du temps **global** `t`. Elle ne dépend pas du beat : il n'y a donc ni saut ni redémarrage à la frontière entre deux beats, ni pendant une transition. Aucun hasard (on peut glisser le curseur sans que ça change).
- **Mouvement** : somme de 2 à 3 sinusoïdes de périodes différentes (entre 2 et 7 s), pour ne jamais voir de répétition : translation horizontale de l'ordre de ±12 px (9 + 3) et verticale de ±9 px (7 + 2,5) sur une scène de 1672 px, rotation de ±0,35°. **L'effet doit se voir nettement**, sans jamais devenir une secousse : mouvement lent et ample, plus lent que le balancement des personnages.
- **Marge d'échelle** : l'échelle de base est d'**au moins 105 %**, pour que les bords ne se découvrent jamais pendant l'oscillation. Le point de pivot de la caméra est à y = 560 (et non plus près des pieds) pour que la marge du bas reste suffisante. La poussée de caméra lente d'un beat s'ajoute à cette base (par exemple 105 % à 109 %). Si une scène change la marge, on revérifie les extrêmes.
- **Contrôle** : mesurer, sur toute la durée, que le groupe décor + personnages couvre toujours la scène entière.
- **Dans le plan** : `pieces.json` décrit seulement la poussée ou la dérive propre à chaque beat ; l'oscillation est commune et n'est pas répétée.

### 3.4 et suivantes : à définir

Voix, **fusion des beats** (enchaînement et transitions dans une seule page). Rien de tout cela ne se fait avant que les beats soient validés séparément.

---

## Étapes suivantes

- Génération des images : dès qu'une idée a fini l'étape 2, l'agent écrit la requête JSON des images manquantes et l'utilisateur la lance (2.12).
- Vectorisation : dès que des images sont dans `generes/`, `python3 outils/projet_svg.py` produit le projet ImageVectorizer des SVG (2.13), toujours à partir de l'étape 2.
- Étape 3 (détourage 3.1) : commence quand `registre_verification.json` a ses deux passes à `true` et que les SVG de l'idée sont dans `svg/`.
