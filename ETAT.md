# État d'Interstice

*Dernière mise à jour : 5 décembre 2026. Ce fichier est la seule page à lire pour savoir où en est le dépôt. Il remplace, pour l'état courant, `coordination/JOURNAL_COMMUN.md` (arrêté au 1er novembre) et les registres de cycles, qui restent comme historique.*

## Qu'est-ce que c'est ?
Interstice est un projet de plateforme libre d'entraide, de documentation et d'organisation, lié à la réflexion de La Faille noire. Pas de publicité, pas de compteur de popularité, pas de mécanisme addictif.

Le projet est porté pour l'instant par une seule personne, Zout, qui prend les décisions. Les « ateliers » et « rôles » cités dans le dépôt (La Relieuse, La Lectrice, La Juriste…) sont des **fonctions de travail**, tenues en partie par des assistants IA. Ce ne sont pas des membres d'un collectif. Les règles de décision collective seront construites avec les personnes qui participeront réellement (décision R08).

## Ce qui est en ligne
- Branche `main` (`80ce56a`, 13 nov. 2026), publiée par GitHub Pages : un site statique V0, avec Accueil, Wiki, Médiathèque, Atlas, Parcours et le Manifeste V2.5 (non adopté collectivement).
- Les formulaires ne collectent rien. Aucune automatisation IA n'est active (le pont C12 est coupé, le Facteur C10 est désactivé).
- `main` est protégée : on n'y entre que par une PR, sans push forcé ni suppression.

## Ce qui est en préparation (pas en ligne)
**Une seule ligne de travail : la chaîne d'intégration.**

| Ordre | PR | Contenu |
|---|---|---|
| 1 | #197 | Convergence C07 × NAV7 : six portes, 31 rubriques (vise `main`) |
| 2–5 | #198 à #201 | Corrections CI, réception Android, pré-réception, régression R6 |
| 6 | #202 | Intégration technique (décision C25 du 14 nov.) |
| 7 | **#204** | Circuit éditorial privé C28 : **tête de la chaîne, elle contient tout** |
| à part | #203 | Outils participatifs : **fermés**, en attente de revue Juriste et de vérification Supabase |

Rien de cette chaîne n'est fusionné dans `main`. Le site reste privé (décision C25-PUB-01). Une mise en ligne demandera une décision à part.

## L'architecture retenue : NAV7
Décision de Zout, confirmée le 5 décembre 2026 : **six portes et le Manifeste à part.**
1. Faire Ensemble
2. Encyclopédie des communs
3. Archives des communs
4. Médiathèque des communs
5. Atlas des communs
6. La Vigie de la Faille
7. Manifeste (à part)

Les sept Parcours (PAR-001 à PAR-007) sont secondaires ; PAR-005 est bloqué. Les versions à quatre portes (3 et 5 novembre) sont remplacées et restent dans l'historique. Prototype : `nav7-candidate.html` dans la chaîne. L'ordre de cette liste n'est pas une hiérarchie ; la position de chaque porte à l'écran est fixée par le contrat de navigation de la chaîne.

## Où trouver quoi
| Besoin | Fichier |
|---|---|
| Les décisions de Zout, datées | `coordination/REGISTRE_DECISIONS.md` (dans la chaîne) |
| Méthode éditoriale et règle Wikipédia | `METHODE_EDITORIALE_SOURCES.md` |
| Historique avant le 1er nov. | `coordination/JOURNAL_COMMUN.md` (archive, ne plus y écrire) |

## Les branches
- **À utiliser :** `main` et les branches de la chaîne ci-dessus.
- **Toutes les autres** sont des travaux passés : doublons, étapes intermédiaires ou pistes abandonnées. Un rangement (index des branches, tags d'archive, fermeture des PR remplacées, sans rien supprimer) est proposé mais **pas encore décidé**. Ne pas partir de ces branches pour un nouveau travail : elles partent d'un ancien `main` et pourraient réintroduire des fichiers retirés pour la sécurité.

## Comment contribuer (pour l'instant)
1. Partir de la tête de la chaîne, pas de `main` ni d'une vieille branche.
2. Une PR par sujet, en brouillon, posée sur la chaîne.
3. Ne jamais mettre dans le dépôt : secret, clé, adresse personnelle, lien vers un document privé (Google Docs, Drive, Supabase…).
4. Une source, une image ou une citation sans provenance vérifiable n'entre pas.
5. Rien n'est fusionné, publié ou activé sans l'accord explicite de Zout.

## Statuts : ne pas les confondre
conservé ≠ réécrit ≠ techniquement testé ≠ hébergé en privé ≠ publiable ≠ publié. Une CI verte n'est pas une validation éditoriale ou juridique.

## Prochaines étapes
1. Inscrire NAV7 au registre des décisions.
2. Reprendre dans la chaîne les 4 commits Vigie restés dans #186.
3. Ranger les branches et PR (tags d'archive, fermeture des PR remplacées).
4. Recette Android et accessibilité de NAV7 sur appareil réel.
5. Reprendre, dossier par dossier, les contenus encore hors chaîne (Vigie, Médiathèque, Atlas, Juriste).

## Licence
Aucune licence libre définitive pour l'instant. Un dépôt public n'est pas à lui seul une licence libre.
