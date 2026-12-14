# Données de test

Ces données ont été saisies le 14/12/2026 dans l'environnement **Gestion des temps - Dev**, avec l'éditeur de grille de Power Apps.
Elles sont fictives : noms inventés et adresses en `.example`.

## Clients (`tps_client`)

| Nom | Email | Téléphone | Ville |
|---|---|---|---|
| Alpha Conseil | contact@alpha-conseil.example | 71 000 001 | Tunis |
| Beta Industries | info@beta-industries.example | 74 000 002 | Sfax |
| Gamma Santé | contact@gamma-sante.example | 73 000 003 | Sousse |

## Ressources (`tps_ressource`)

Toutes les ressources sont actives. Les montants sont en TND.

| Nom | Email | Fonction | Coût horaire | Taux horaire facturé |
|---|---|---|---|---|
| Sami Trabelsi | sami.trabelsi@societe.example | Chef de projet | 45 | 90 |
| Leila Ben Salah | leila.bensalah@societe.example | Développeuse | 30 | 65 |
| Karim Jaziri | karim.jaziri@societe.example | Développeur | 28 | 60 |
| Nour Mejri | nour.mejri@societe.example | Consultante fonctionnelle | 35 | 75 |
| Youssef Haddad | youssef.haddad@societe.example | Testeur QA | 25 | 50 |
| Ines Gharbi | ines.gharbi@societe.example | Cheffe de projet | 45 | 90 |

## Projets (`tps_projet`)

Tous les projets sont au statut « En cours ». Le numéro PRJ-xxxx est attribué automatiquement.

| Projet | Client | Chef de projet | Début | Fin prévue | Budget (h) |
|---|---|---|---|---|---|
| Refonte du site web | Alpha Conseil | Sami Trabelsi | 01/11/2026 | 31/01/2027 | 200 |
| Application mobile RH | Beta Industries | Ines Gharbi | 15/10/2026 | 28/02/2027 | 350 |
| Migration ERP | Gamma Santé | Sami Trabelsi | 01/09/2026 | 31/12/2026 | 120 |
| Audit sécurité | Alpha Conseil | Ines Gharbi | 01/12/2026 | 15/01/2027 | 60 |

## Tâches (`tps_tache`)

| Tâche | Projet | Heures prévues | Facturable |
|---|---|---|---|
| Maquettes UX | Refonte du site web | 40 | Oui |
| Développement front-end | Refonte du site web | 120 | Oui |
| Développement API | Application mobile RH | 150 | Oui |
| Tests et recette | Application mobile RH | 80 | Oui |
| Reprise des données | Migration ERP | 50 | Oui |
| Formation utilisateurs | Migration ERP | 30 | Oui |
| Analyse des vulnérabilités | Audit sécurité | 40 | Oui |
| Réunions internes | Audit sécurité | 10 | **Non** |

## Saisies de temps (`tps_saisietemps`)

Chaque statut du circuit est représenté au moins une fois, pour tester les vues, les flux et la facturation.
Le numéro TPS-xxxx est attribué automatiquement.

| # | Ressource | Projet | Tâche | Date | Heures | Statut |
|---|---|---|---|---|---|---|
| 1 | Leila Ben Salah | Refonte du site web | Développement front-end | 01/12/2026 | 7 | Approuvé |
| 2 | Leila Ben Salah | Refonte du site web | Développement front-end | 02/12/2026 | 8 | Approuvé |
| 3 | Sami Trabelsi | Refonte du site web | Maquettes UX | 03/12/2026 | 4 | Facturé |
| 4 | Karim Jaziri | Application mobile RH | Développement API | 07/12/2026 | 8 | Soumis |
| 5 | Youssef Haddad | Application mobile RH | Tests et recette | 08/12/2026 | 6 | Soumis |
| 6 | Nour Mejri | Migration ERP | Reprise des données | 09/12/2026 | 7,5 | Rejeté |
| 7 | Ines Gharbi | Audit sécurité | Analyse des vulnérabilités | 10/12/2026 | 5 | Brouillon |
| 8 | Ines Gharbi | Audit sécurité | Réunions internes | 11/12/2026 | 2 | Brouillon |

Les saisies 1, 2 et 3 sont les seules qui pourront entrer dans la facturation : 1 et 2 sont à facturer, la 3 l'est déjà.
La saisie 8 porte sur une tâche non facturable, utile pour tester la règle qui l'exclut de la facture.

> L'approbateur et la date de décision des saisies 1, 2, 3 et 6 restent vides pour l'instant.
> Ils seront remplis par le flux d'approbation (Issue #9).

## Remarques sur la saisie dans la grille

- Dans l'éditeur de grille, les dates se tapent au format américain **MM/JJ/AAAA**, même si elles s'affichent en JJ/MM/AAAA.
- La grille de « Saisie de temps » affiche deux colonnes « Statut » :
  - **Statut** (sans astérisque) : notre choix `tps_statut`, avec les valeurs Brouillon, Soumis, Approuvé, Rejeté et Facturé ;
  - **Statut \*** : la colonne système `statecode` (Actif / Inactif).
