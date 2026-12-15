# Cahier des charges

**Projet :** Gestion de projets et des feuilles de temps avec circuit de validation et facturation
**Auteur :** Amine Boulila
**Version :** 0.1 (brouillon)

## 1. Contexte

NovaDev Studio est une agence de développement fictive de 6 employés. Elle facture ses clients au temps passé.
Aujourd'hui, les heures sont suivies dans des fichiers Excel : les oublis de saisie sont fréquents, la validation par les chefs de projet se fait par email, et la facturation prend du retard. La direction ne sait pas si un projet est rentable avant sa clôture.

## 2. Objectifs

- Centraliser la saisie des heures dans une base métier centralisée (Microsoft Dataverse, à la place de Dynamics NAV).
- Permettre la saisie depuis un mobile ou une tablette (Power Apps).
- Mettre en place un circuit de validation traçable par le chef de projet.
- Imputer automatiquement les heures approuvées aux projets.
- Facturer uniquement les heures approuvées et facturables.
- Relancer automatiquement les employés et alerter en cas de dépassement de budget (Power Automate).
- Suivre la rentabilité par projet (rapport Rentabilité projet, tableau de bord Power BI).

## 3. Acteurs

![Cas d'utilisation](diagrammes/images/uml-cas-utilisation.png)

| Acteur | Description |
|---|---|
| Employé | Ressource qui travaille sur un ou plusieurs projets |
| Chef de projet | Responsable d'un ou plusieurs projets, valide les heures |
| Comptable / Admin | Gère les données de base et la facturation |
| Système (Power Automate) | Envoie relances, alertes et notifications |

## 4. Besoins fonctionnels

| Réf. | Besoin | Acteur |
|---|---|---|
| BF01 | Créer et modifier les clients, projets, tâches et budgets en heures | Comptable |
| BF02 | Affecter des ressources à un projet avec un chef de projet | Comptable |
| BF03 | Saisir une ligne de temps (projet, tâche, date, heures, description, facturable) | Employé |
| BF04 | Modifier ou supprimer une saisie au statut Brouillon ou Rejeté | Employé |
| BF05 | Soumettre une ou plusieurs saisies pour validation | Employé |
| BF06 | Consulter les saisies à valider de ses projets | Chef de projet |
| BF07 | Approuver ou rejeter une saisie, avec un commentaire obligatoire en cas de rejet | Chef de projet |
| BF08 | Imputer les heures approuvées au projet (cumul des heures consommées) | Système |
| BF09 | Être notifié du résultat de la validation | Employé |
| BF10 | Générer la facture client à partir des heures approuvées et facturables | Comptable |
| BF11 | Consulter l'avancement d'un projet (heures consommées / budget) | Chef de projet, Comptable |
| BF12 | Éditer l'état « Rentabilité projet » | Comptable, Chef de projet |
| BF13 | Recevoir une relance si les heures de la semaine ne sont pas soumises | Employé |
| BF14 | Recevoir une alerte quand un projet dépasse 80 % de son budget | Chef de projet |

## 5. Règles de gestion

| Réf. | Règle |
|---|---|
| RG01 | Une saisie ne peut pas dépasser 12 heures par jour et par employé. |
| RG02 | Le nombre d'heures doit être strictement positif, par pas de 0,25 h. |
| RG03 | Une saisie n'est modifiable ou supprimable qu'au statut Brouillon ou Rejeté. |
| RG04 | Seul le chef de projet du projet concerné peut approuver ou rejeter. |
| RG05 | Un rejet exige un commentaire. |
| RG06 | Une saisie approuvée est comptée dans les heures consommées du projet et n'est plus modifiable. |
| RG07 | Seules les saisies Approuvées et facturables peuvent être facturées ; elles passent alors au statut Facturé. |
| RG08 | On ne peut pas saisir d'heures sur un projet clôturé ou bloqué. |
| RG09 | Un employé ne voit que ses saisies ; un chef de projet ne voit que celles de ses projets. |

## 6. Statuts d'une saisie

![Cycle de vie](diagrammes/images/etats-cycle-de-vie.png)

| Statut | Signification | Transitions possibles |
|---|---|---|
| Brouillon | En cours de saisie | → Soumis |
| Soumis | En attente de validation | → Approuvé, → Rejeté |
| Rejeté | Refusé avec commentaire | → Brouillon (correction) → Soumis |
| Approuvé | Validé et imputé au projet | → Facturé |
| Facturé | Inclus dans une facture | (final) |

## 7. Modèle de données (table personnalisée)

Modèle complet (5 tables) : [`diagrammes/03-modele-donnees.md`](diagrammes/03-modele-donnees.md).

![Modèle de données](diagrammes/images/modele-donnees.png)

**Table `tps_saisietemps` « Saisie de temps »**

| Champ | Type | Remarque |
|---|---|---|
| N° | Numérotation automatique | `TPS-0001` |
| Ressource | Recherche | Lien vers Ressource |
| Projet | Recherche | Lien vers Projet |
| Tâche | Recherche | Lien vers Tâche |
| Date | Date uniquement | |
| Heures | Décimal | RG01, RG02 |
| Description | Texte (100) | |
| Facturable | Oui / Non | |
| Statut | Choix | Brouillon, Soumis, Approuvé, Rejeté, Facturé |
| Approbateur | Recherche (Utilisateur) | Chef de projet qui a décidé |
| Date de décision | Date et heure | |
| Commentaire | Texte (250) | Obligatoire si rejet |
| Propriétaire | Utilisateur (standard) | Créateur de la saisie, sert au filtrage par utilisateur |

## 8. Besoins non fonctionnels

- Application utilisable sur mobile et tablette.
- Accès selon le rôle (rôles de sécurité Dataverse et affichage conditionnel dans Power Apps).
- Flux robustes : gestion des erreurs avec « run after » et notification de l'administrateur.
- Données exclusivement fictives.
- Documentation et versionnement sur GitHub.

## 9. Périmètre

**Inclus :** saisie, validation, imputation, facturation, relances, alertes, rentabilité.
**Exclus :** paie, notes de frais, planification fine des ressources, gestion des congés.

## 10. Livrables

Voir le [README](../README.md) : dépôt GitHub, solution fonctionnelle, guides, rapport PDF, présentation, vidéo de démonstration de 5 à 8 minutes.
