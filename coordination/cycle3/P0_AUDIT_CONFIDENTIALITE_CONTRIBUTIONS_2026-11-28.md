# P0 — Pré-audit de confidentialité des contributions Interstice
**28 novembre 2026 · La Relieuse · coordination sans déploiement**

**Nature de la livraison :** contrôle statique de fichiers du dépôt, rapprochement avec les exigences documentaires, sans audit intrusif, sans création d'utilisateur ni collecte de témoignage. Ce fichier est sur **une branche d'un dépôt public** : ne jamais y placer de données privées ou de détails d'exploitation non nécessaires.

## Périmètre effectivement contrôlé

| Fichier ou pièce | SHA contrôlé sur `main` | Observation |
|---|---|---|
| `participer.html` | `51bdd0216f23fe0e234bfcafcb5787b1e467e419` | Signale que GitHub n'est pas un espace privé et qu'un canal confidentiel reste à définir |
| `proposer-article.html` | `87ed25a91ea1cab4594cd8bb92ca651e5c582d5b` | Connexion par lien électronique, formulaire long, proposition en attente, suivi des soumissions ; appels au backend Supabase |
| `index.html` | `20804d21cee89397c5ab8deb377806d7d645f1e4` | Formulaire expérimental d'entraide avec avertissement de ne pas transmettre de données personnelles |
| `script.js` | `7cfc5fcf362f7246ca334a1f4bc6287fdedc4207` | Envoi du formulaire d'entraide vers une fonction côté serveur ; lecture des propositions publiques depuis l'API |
| `charte-contributions-wiki.html` | `aea3ff5626a2e755fd88aff949d890e91fee4f08` | Décrit modération, prévention des divulgations, reconnaissance explicite que délais de conservation et voies de contestation restent à définir |
| Wiki « Décider ensemble », candidate | `e035ce0cf0b97c1b9ae985a2e7eb1e9753e4630c` | Ne promet pas de recours opérationnel ; précise consultation des personnes affectées ≠ droit de vote |
| Wiki « Lecture croisée », candidate | `3b6f80037ed4ec1859c681d89b53d3028c3c2456` | Déconseille transmission des données sensibles par contribution publique, distingue projet et règle adoptée |

**Limite majeure :** le backend Supabase effectivement visé par le code de ce site n'est pas présent dans la liste des projets consultables par le connecteur disponible. Aucune lecture des politiques RLS, grants, fonctions SQL, logs, paramètres d'authentification, durées de conservation, ni test réel multi-comptes n'a donc été possible. Il serait injustifié d'écrire « fuite confirmée », « RLS correct » ou « service privé garanti ».

## Constats et blocages à traiter

| ID | Priorité | État | Fait vérifié / limitation | Mesure proposée et preuve attendue |
|---|---|---|---|---|
| CONF-01 | P0 | NON VÉRIFIÉ (bloquant pour certifier le privé) | Le suivi « Mes propositions » interroge la table de soumissions ; l'isolation dépend de règles d'accès côté serveur qui ne sont pas visibles ici | Audit des privilèges `anon`/`authenticated`, des politiques RLS SELECT/INSERT/UPDATE et de l'appartenance `user_id`, avec compte test A/B et sans accéder aux données réelles |
| CONF-02 | P0 | NON VÉRIFIÉ | L'envoi du Wiki appelle une fonction RPC côté base ; les validations et quotas ne peuvent être déduits des cases cochées ni du texte affiché | Vérifier le code et les droits d'exécution de la fonction, la validation serveur, le rôle effectif, la limitation du spam et les journaux sans données sensibles |
| CONF-03 | P0 | OBSERVÉ (information à compléter) | Le formulaire exige un courriel ; la charte reconnaît que les durées de conservation sont à préciser. Les informations RGPD (responsable du traitement, finalités, base légale, destinataires, durée, droits, contact) ne sont pas toutes visibles au niveau du formulaire inspecté | Rédiger un premier niveau d'information et une notice complète, à valider juridiquement ; publier seulement après visa distinct |
| CONF-04 | P0 | OBSERVÉ (avertissement présent) | Le dépôt GitHub est public et les liens vers issues ne constituent pas une voie de signalement confidentielle | Ne demander aucun signalement sensible par issue ou formulaire de contribution ; désigner un canal sécurisé approprié après contrôle des accès et de la procédure |
| CONF-05 | P0 | NON VÉRIFIÉ | L'accueil appelle un endpoint d'envoi et une vue de propositions publiques. L'avertissement « prototype expérimental » ne prouve ni indisponibilité du backend ni sécurisation réelle | Vérifier séparément la fonction d'envoi, la séparation privé/public, la modération, l'anonymisation et les règles de publication ; tests de bout en bout avec données synthétiques |
| CONF-06 | P1 | OBSERVÉ / NON VÉRIFIÉ | La page promet « maximum trois propositions / 24h » mais le contrôle serveur n'a pas été consulté ; le chargement du client Supabase utilise une version majeure sans numéro mineur fixé | Vérifier quota serveur et mécanismes de limitation, gestion des erreurs et des dépendances ; figer les versions et auditer la chaîne de chargement |
| CONF-07 | P1 | OBSERVÉ (précaution utile) | Les valeurs sont injectées dans le DOM de la liste de propositions par `textContent`, ce qui limite l'interprétation de HTML à cet endroit uniquement | Préserver ce choix et contrôler les autres surfaces d'affichage ; ce constat ne valide pas toute la chaîne de sécurité |
| CONF-08 | P0 | NON VÉRIFIÉ | « Privé en attente d'examen » est annoncé pour les articles, mais il n'existe dans le code inspecté aucune preuve d'un processus de suppression, d'effacement ou de traitement des demandes de droits | Inventorier stockages, sauvegardes, rôles, durées, demandes d'accès/rectification/suppression, incidents ; définir responsable et procédure avant toute ouverture élargie |

## Références officielles de contrôle (pas un avis juridique)

- CNIL, RGPD premières étapes, mentions d'information sur chaque formulaire : https://www.cnil.fr/fr/passer-laction/rgpd-les-premieres-etapes
- CNIL, exemples de mentions de collecte, notamment durée de conservation : https://www.cnil.fr/fr/exemples-de-formulaire-de-collecte-de-donnees-caractere-personnel
- CNIL, données sensibles et exceptions strictes : https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre2
- Supabase, deux protections complémentaires : privileges (grants) + Row Level Security : https://supabase.com/docs/guides/api/securing-your-api
- Supabase, guide RLS : https://supabase.com/docs/guides/database/postgres/row-level-security

## Conditions de levée du blocage P0

Une nouvelle mission technique, avec accès autorisé au **bon projet Supabase**, devra produire les preuves nécessaires aux points CONF-01/02/05/08. Une mission éditoriale/juridique séparée validera les mentions d'information et les droits (CONF-03/04). Aucun changement de tables, de politique, de formulaire ou du site n'est effectué ici.

**Ne pas ouvrir à grande échelle un dispositif présenté comme confidentiel sur la foi du seul texte de l'interface.**

## Ce que cette passe a réellement fait

- [x] Inspection statique des pages et scripts cités (au SHA indiqué).
- [x] Séparation des faits observés et des garanties non vérifiées.
- [x] Identification des points de contrôle serveur et du canal GitHub public.
- [x] Recherche ciblée dans la documentation CNIL et Supabase.
- [ ] Inspection du bon backend Supabase : impossible avec l'accès actuel.
- [ ] Tests multi-comptes, RLS et quotas : non effectués.
- [ ] Audit juridique, DPIA, registre de traitements et avis Juriste : non effectués.
- [ ] Modification ou déploiement du site : non effectués.
