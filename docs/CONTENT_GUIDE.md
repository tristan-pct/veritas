# Guide éditorial : écrire une carte de vérité

Ce document explique comment ajouter ou améliorer une carte Veritas. Le contenu
est le cœur du projet : la rigueur prime sur le volume.

## Le contrat (type `TruthCard`)

Chaque carte est un objet JSON avec les champs suivants :

| Champ             | Rôle                                                        |
| ----------------- | ----------------------------------------------------------- |
| `id`              | Identifiant unique `categorie-sujet` en kebab-case           |
| `category`        | `economie` \| `sante` \| `ecologie` \| `technologie`         |
| `myth`            | L'idée reçue, entre guillemets français « »                  |
| `title`           | Titre court, sans point d'exclamation                        |
| `hook`            | Une phrase qui reformule le problème avec une nuance         |
| `mechanism`       | 2 à 4 paragraphes courts, sans jargon                        |
| `figures`         | 3 chiffres : `value`, `label`, `source` (institution, année) |
| `established`     | 2-3 faits au fort niveau de certitude                        |
| `debated`         | 1-3 incertitudes ou désaccords honnêtes                      |
| `takeaway`        | Une phrase de synthèse nuancée                               |
| `sources`         | Institutions citables, en toutes lettres                     |
| `readingMinutes`  | 2 ou 3, jamais plus                                         |

## Règles éditoriales

1. **Chaque chiffre a une source nommée et datée.** Pas de « selon des
   études », mais « OCDE, International Migration Outlook, 2024 ».
2. **La nuance est une fonctionnalité.** Une carte qui ne dit jamais ce qui
   reste débattu est une carte ratée : le champ `debated` est obligatoire et
   non décoratif.
3. **Pas de ton polémique.** On démonte l'idée reçue, pas les personnes qui
   la partagent.
4. **Sources institutionnelles et études évaluées par les pairs en priorité** :
   OCDE, INSEE, OMS, GIEC, ANSES, EFSA, revues scientifiques nommées.
5. **Chiffres pré-formatés pour l'affichage** : `~12 %`, `1 000 Mds`, `x3`.
6. **Aucune carte ne « gagne » un débat de société.** Si le sujet est un
   choix politique (taux d'imposition optimal, mix électrique), la carte
   expose les termes du débat, elle ne tranche pas.

## Processus

1. Copier `content-template.json`.
2. Rédiger la carte dans le fichier de catégorie correspondant
   (`src/data/<categorie>.json`).
3. Vérifier le JSON : `jq . src/data/<categorie>.json`.
4. Ouvrir une pull request avec, dans la description, les liens vers les
   sources des chiffres.
5. Une relecture croisée (chiffres + sources) est requise avant fusion.

## Checklist avant ouverture de PR

- [ ] L'idée reçue est réellement répandue (pas un homme de paille).
- [ ] Chaque chiffre a sa source dans le champ `source` ET dans `sources`.
- [ ] Le champ `debated` contient au moins une vraie incertitude.
- [ ] Le JSON est valide et l'`id` est unique.
- [ ] Le takeaway n'exagère pas la certitude.
